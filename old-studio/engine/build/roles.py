"""Who may change things in the app: roles.json (kept by hand) -> the block ro-data.

roles.json lists email addresses, the ones people sign in with at the web address:
    { "editors": ["a@example.com"], "viewers": ["b@example.com"], "others": "viewer" }
An editor has every tool (upload, edit, arrange). A viewer reads, filters and downloads. "others" says what someone in neither
list is ("editor" or "viewer"). With no file, or with both lists empty, everyone is an editor, as before.

The page never holds an address: only its SHA-256, which the page compares with that of the address the reader signed in with.
This is a convenience of the page, not a lock: a viewer still receives the page with its data. A real lock needs a server.

By the company's directory groups (step SC-sign, observation 340: "signin" in the company's settings, engine/company.py): the page
holds no list at all, only { "on": true, "by": "groups" }, and asks the shared store who it is (`/api/store?who=1`); the store reads
`served()` beside the page (site/roles.json): each group's name as its SHA-256 (lower case) with its role, and the token's claim
that lists a person's groups. roles.json is then not read.
"""
import hashlib
import json

from ..paths import ROOT

BLOCK = "ro-data"
NEEDS = ()
FILE = ROOT / "roles.json"


def digest(address):
    return hashlib.sha256(str(address).strip().lower().encode("utf-8")).hexdigest()


def read(path=None):
    path = path or FILE
    if not path.exists():
        return {"editors": [], "viewers": [], "others": "editor"}
    raw = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(raw, dict):
        raise ValueError("roles.json must be an object with \"editors\" and \"viewers\"")
    out = {}
    for key in ("editors", "viewers"):
        names = raw.get(key, [])
        if not isinstance(names, list) or any(not isinstance(n, str) or "@" not in n for n in names):
            raise ValueError("roles.json: \"%s\" must be a list of email addresses" % key)
        out[key] = sorted({digest(n) for n in names})
    others = raw.get("others", "viewer" if out["editors"] else "editor")
    if others not in ("editor", "viewer"):
        raise ValueError("roles.json: \"others\" must be \"editor\" or \"viewer\"")
    out["others"] = others
    return out


def groups():
    """The company's groups (engine/company.py `signin`), or None when it names none. A "signin" the rule refuses stops the
    build in words: a company that meant groups must never fall back to empty lists, which make everyone an editor."""
    from .. import company
    s = company.settings()["signin"]
    if s is not None and "refused" in s:
        raise ValueError("The company's settings, %s" % s["refused"])
    return s


def data(artifact=False):
    """The block ro-data: what the page holds. With groups, no list: the page asks the store."""
    if groups() is not None:
        return {"by": "groups", "on": True}
    d = read()
    d["on"] = bool(d["editors"] or d["viewers"])
    return d


def served():
    """site/roles.json: what the shared store reads beside the page (functions/api/store.js, `roleOf`). Without groups the
    page's own block, as before; with groups each group's name as its SHA-256 with its role, and the token's claim."""
    g = groups()
    if g is None:
        return data()
    return {"by": "groups", "claim": g["claim"], "groups": dict((digest(x["name"]), x["role"]) for x in g["groups"]), "on": True}
