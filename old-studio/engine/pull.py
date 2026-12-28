"""Connectors: data pulled from a tool's web address instead of a file someone uploads.

    python3 -m engine pull        fetches what connectors.json lists, then loads everything as `inbox` does and builds

A connector is a description in connectors.json, never code: which kind of data it brings (chargeback, people,
projects, chrs, run-support), the address to ask, how to sign in and, for an answer in JSON, where the rows are.
What comes back is saved as a file and read by the same reader as an uploaded file of that kind, so every rule
of that reader holds (untidy headers, other names, figures written any way) and the pages cannot tell the difference.

    { "connectors": [ {
        "kind": "run-support",                     which data it replaces
        "name": "ITSM tickets by month",           shown as where the figures came from
        "url": "https://tool.example.com/api/tickets?year=2026",
        "format": "json",                          json, csv or xlsx: what the address answers with (default: from the address, else json)
        "auth": { "type": "bearer", "secret": "ITSM_TOKEN" },
                                                   bearer: Authorization: Bearer <secret>;  basic: "user": "USER_SECRET" and "secret";
                                                   header: "header": "X-Api-Key" and "secret";  none
        "rows": "result.items",                    json only: the way to the list of rows inside the answer ("" when the answer is the list)
        "next": "links.next",                      json only, optional: the way to the address of the next part of the answer
        "headers": { "Accept": "application/json" }   optional, never a secret
    } ] }

Secrets are never written in that file or anywhere in the repository: "secret" is the NAME of an environment variable.
In the refresh job each is a secret of the repository under that name (Settings > Secrets and variables > Actions).

Rules, so that no one has to decide anything:
  * A kind that has a connector takes its data from the connector; the files of that kind's folder are then not read.
  * What a connector brings REPLACES that kind's data, as a new file does.
  * A connector that cannot be reached, is refused or answers with something its reader cannot use stops everything
    with a message that says which one and why; the data and the pages stay as they were.
  * Only https addresses (http only for this computer itself, for the tests). No address is followed to another host.

Standard library only. No model is involved.
"""
import base64
import json
import os
import re
import shutil
import urllib.error
import urllib.parse
import urllib.request

from .paths import ROOT

CONFIG = ROOT / "connectors.json"
PULLED = ROOT / "pulled"                                             # what the connectors brought, one folder per kind; never committed
KINDS = ("chargeback", "people", "projects", "chrs", "run-support")
FORMATS = ("json", "csv", "xlsx")
PARTS = 500                                                          # the most parts of one answer that are followed


class Refused(Exception):
    pass


def _secrets(env=None):
    """The environment alone: the refresh job names each connector's secret on its step, never all of them together (S7)."""
    return dict(os.environ if env is None else env)


def connectors(path=None):
    path = CONFIG if path is None else path
    if not path.exists():
        return []
    try:
        doc = json.loads(path.read_text(encoding="utf-8"))
    except ValueError as e:
        raise Refused("connectors.json cannot be read: %s" % e)
    found = doc.get("connectors") if isinstance(doc, dict) else None
    if not isinstance(found, list):
        raise Refused('connectors.json must hold { "connectors": [ ... ] }')
    seen = set()
    for i, c in enumerate(found):
        who = "Connector %d" % (i + 1)
        if not isinstance(c, dict) or c.get("kind") not in KINDS:
            raise Refused("%s: its kind must be one of %s" % (who, ", ".join(KINDS)))
        who = "The %s connector" % c["kind"]
        if c["kind"] in seen:
            raise Refused("%s is listed twice: one connector per kind" % who)
        seen.add(c["kind"])
        _address(c.get("url"), who)
        if _format(c) not in FORMATS:
            raise Refused("%s: its format must be one of %s" % (who, ", ".join(FORMATS)))
        auth = c.get("auth") or {"type": "none"}
        if auth.get("type") not in ("none", "bearer", "basic", "header"):
            raise Refused("%s: auth type must be none, bearer, basic or header" % who)
        for key in ("secret", "user"):
            v = auth.get(key)
            if v is not None and not re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", str(v)):
                raise Refused('%s: "%s" must be the NAME of a secret (letters, digits, _), never the secret itself' % (who, key))
    return found


def _address(url, who):
    p = urllib.parse.urlsplit(str(url or ""))
    local = p.hostname in ("127.0.0.1", "localhost")
    if not p.hostname or not (p.scheme == "https" or (p.scheme == "http" and local)):
        raise Refused("%s: its address must start with https://" % who)
    return p


def _format(c):
    f = str(c.get("format") or "").lower()
    if f:
        return f
    ext = urllib.parse.urlsplit(str(c.get("url") or "")).path.rsplit(".", 1)[-1].lower()
    return ext if ext in FORMATS else "json"


def _walk(doc, way):
    for step in [s for s in str(way or "").split(".") if s]:
        doc = doc.get(step) if isinstance(doc, dict) else None
    return doc


def _headers(c, env):
    who = "The %s connector" % c["kind"]
    head = {"User-Agent": "portal-connector", "Accept": "*/*"}
    for k, v in (c.get("headers") or {}).items():
        head[str(k)] = str(v)
    auth = c.get("auth") or {"type": "none"}
    kind = auth.get("type")

    def secret(key):
        name = auth.get(key)
        if not name or not env.get(name):
            raise Refused("%s needs the secret %s, which is not set (in GitHub: Settings > Secrets and variables > Actions)" % (who, name or '"%s"' % key))
        return env[name]
    if kind == "bearer":
        head["Authorization"] = "Bearer " + secret("secret")
    elif kind == "basic":
        head["Authorization"] = "Basic " + base64.b64encode((secret("user") + ":" + secret("secret")).encode("utf-8")).decode("ascii")
    elif kind == "header":
        head[str(auth.get("header") or "X-Api-Key")] = secret("secret")
    return head


class _Stay(urllib.request.HTTPRedirectHandler):
    """An answer that sends the request to another host is not followed: the sign-in would go with it."""
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        a, b = urllib.parse.urlsplit(newurl), urllib.parse.urlsplit(req.full_url)
        # the same host, scheme and port alone: a move to plain http or to another port would carry the sign-in too (step SEC, S12.11)
        if (a.hostname, a.scheme, a.port) != (b.hostname, b.scheme, b.port):
            raise urllib.error.HTTPError(req.full_url, code, "sent to another host: not followed", headers, fp)
        return urllib.request.HTTPRedirectHandler.redirect_request(self, req, fp, code, msg, headers, newurl)


MOST = 200000000


def _get(url, head, who):
    try:
        with urllib.request.build_opener(_Stay).open(urllib.request.Request(url, headers=head), timeout=90) as r:
            data = r.read(MOST + 1)                                       # an answer has a limit, as an uploaded file has
            if len(data) > MOST:
                raise Refused("%s answered with more than %d MB, which is not taken" % (who, MOST // 1000000))
            return data
    except urllib.error.HTTPError as e:
        why = {401: "the sign-in was refused", 403: "the sign-in may not read this", 404: "nothing is at that address", 429: "too many requests: try later"}.get(e.code, e.reason)
        raise Refused("%s was answered with %s (%s)" % (who, e.code, why))
    except (urllib.error.URLError, OSError) as e:
        raise Refused("%s could not be reached: %s" % (who, getattr(e, "reason", e)))


def fetch(c, env=None):
    """What one connector brings -> (file name, bytes), in the form its reader takes."""
    env = _secrets(env)
    who = "The %s connector" % c["kind"]
    head, fmt, url = _headers(c, env), _format(c), c["url"]
    name = re.sub(r"[^A-Za-z0-9]+", "-", str(c.get("name") or c["kind"])).strip("-") or c["kind"]
    if fmt != "json":
        return name + "." + fmt, _get(url, head, who)
    rows, host = [], _address(url, who).hostname
    for _ in range(PARTS):
        try:
            doc = json.loads(_get(url, head, who).decode("utf-8-sig"))
        except ValueError:
            raise Refused("%s did not answer with JSON" % who)
        part = _walk(doc, c.get("rows"))
        if not isinstance(part, list):
            raise Refused('%s: no list of rows at "%s" in the answer' % (who, c.get("rows") or ""))
        rows.extend(part)
        nxt = _walk(doc, c.get("next")) if c.get("next") else None
        if not nxt:
            break
        url = urllib.parse.urljoin(url, str(nxt))
        if _address(url, who).hostname != host:
            raise Refused("%s: the next part of the answer is at another host, which is not followed" % who)
    else:
        raise Refused("%s: more than %d parts, which is taken for a loop" % (who, PARTS))
    if not rows or not all(isinstance(r, dict) for r in rows):
        raise Refused("%s brought no rows" % who)
    return name + ".json", json.dumps(rows, ensure_ascii=False).encode("utf-8")


def run(config=None, env=None):
    from . import inbox
    try:
        found = connectors(config)
        got = [(c, fetch(c, env)) for c in found]                    # everything is fetched before anything is changed
    except Refused as e:
        raise SystemExit("Nothing was changed. %s" % e)
    if PULLED.exists():
        shutil.rmtree(str(PULLED))
    for c, (name, data) in got:
        folder = PULLED / c["kind"]
        folder.mkdir(parents=True, exist_ok=True)
        (folder / name).write_bytes(data)
        print("Pulled %s from the %s connector (%d KB)" % (name, c["kind"], len(data) // 1024))
    if not found:
        print("No connectors in connectors.json: the files are read as before")
    return inbox.run(pulled={c["kind"]: c for c in found})
