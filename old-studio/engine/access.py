"""Who may sign in: one list in this repository (access.json) -> the sign-in service's list and roles.json (section 20, step M1).

    python3 -m engine access              a dry run: reads the list and the sign-in service's policy, says what would change, writes nothing
    python3 -m engine access --apply      sets the policy's emails at the sign-in service, then writes roles.json and builds the portal
    python3 -m engine access --file <f>   reads another list (for a check); --apply may be added

access.json (kept by hand, at the repository's root):
    { "people": [ { "email": "a@example.com", "role": "editor" },
                  { "email": "b@example.com", "role": "viewer", "note": "anything: ignored" } ] }

The sign-in service is Cloudflare Access, which stands before the web address and sends a one-time code to an address its policy
allows. Its account, application and policy are three repository VARIABLES (CF_ACCOUNT_ID, CF_ACCESS_APP_ID, CF_ACCESS_POLICY_ID);
the token is one repository SECRET (CF_ACCESS_TOKEN, with the one right "Access: Apps and Policies Edit"). The job
.github/workflows/access.yml hands them over; nothing secret is ever printed or written.

Fixed rules, nobody decides anything:
  * an address is one @, a dot after it, no spaces; compared lower case. An address twice, a role other than editor or viewer,
    an empty list, a list with no editor, or a file that is no JSON is refused with the line it stands on, and nothing changes.
  * of the policy's include rules only those of one email are replaced, by the list's addresses; every other rule (a domain,
    a group...) is kept and said. A policy left with no editor's email, or with no include rule, is never written.
  * an answer of the sign-in service that is no success stops the run before anything is written here.
  * roles.json is written only with --apply and only after the sign-in service took the policy: the list's editors and viewers,
    "others": "viewer". engine/build/roles.py reads it as before.

By the company's directory groups (step SC-sign, observation 340): when the company's settings name groups ("signin",
engine/company.py), the policy names those groups and never an address. access.json and roles.json are not read; the identity
provider's id is one more repository VARIABLE, CF_ACCESS_IDP_ID (a host id like the application's, no secret). Of the include
rules, those of one email and those of this provider's claim (or attribute) are replaced by one rule a group; every other rule
is kept and said. --apply sets the policy and writes nothing here: the roles come from the settings at every build.
"""
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

from .paths import ROOT

FILE = ROOT / "access.json"
ROLES = ROOT / "roles.json"
API = "https://api.cloudflare.com/client/v4"
SECRET = "CF_ACCESS_TOKEN"
VARIABLES = ("CF_ACCOUNT_ID", "CF_ACCESS_APP_ID", "CF_ACCESS_POLICY_ID")
IDP = "CF_ACCESS_IDP_ID"                  # only with the company's groups: the identity provider whose groups the policy names
BASE = "CF_API_BASE"                       # only for checks on this computer: http://127.0.0.1:<port>
ADDRESS = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
IDS = re.compile(r"^[A-Za-z0-9-]{1,64}$")
ROLE_NAMES = ("editor", "viewer")
# what may be sent back when the policy is written: everything else of what is read (its id, dates, counts) is the service's own
WRITABLE = ("name", "decision", "include", "exclude", "require", "precedence", "session_duration", "isolation_required",
            "approval_required", "approval_groups", "purpose_justification_required", "purpose_justification_prompt",
            "connection_rules", "mfa_config")


class Refused(Exception):
    pass


# ---------------------------------------------------------------- the list

def _lines(text):
    """The line each "email" key stands on, in order: a refusal names the line."""
    return [text.count("\n", 0, m.start()) + 1 for m in re.finditer(r'"email"\s*:', text)]


def read(path=None):
    """access.json -> [(email lower case, role)], in the file's order; Refused with the line when it cannot be used."""
    path = path or FILE
    name = getattr(path, "name", str(path))
    try:
        text = path.read_text(encoding="utf-8-sig")
    except OSError as e:
        raise Refused("%s cannot be read: %s" % (name, e.strerror or e))
    try:
        doc = json.loads(text)
    except ValueError as e:
        raise Refused("%s, line %s: this is not JSON (%s)" % (name, getattr(e, "lineno", "?"), getattr(e, "msg", e)))
    people = doc.get("people") if isinstance(doc, dict) else None
    if not isinstance(people, list):
        raise Refused('%s: it must be an object with a list "people"' % name)
    if not people:
        raise Refused("%s: the list is empty; at least one editor is needed" % name)
    lines, out, seen = _lines(text), [], {}
    for i, p in enumerate(people):
        where = "%s, line %s" % (name, lines[i]) if i < len(lines) else "%s, person %d" % (name, i + 1)
        if not isinstance(p, dict):
            raise Refused("%s: each person is an object with an email and a role" % where)
        email = p.get("email")
        if not isinstance(email, str) or not ADDRESS.match(email.strip()) or email.strip() != email:
            raise Refused('%s: "%s" is no email address (one @, a dot after it, no spaces)' % (where, email))
        email = email.lower()
        role = p.get("role")
        if role not in ROLE_NAMES:
            raise Refused('%s: the role of %s must be "editor" or "viewer", not "%s"' % (where, email, role))
        if email in seen:
            raise Refused("%s: %s is listed twice (also on line %s)" % (where, email, seen[email]))
        seen[email] = lines[i] if i < len(lines) else i + 1
        out.append((email, role))
    if not any(r == "editor" for _, r in out):
        raise Refused("%s: no one is an editor; at least one is needed" % name)
    return out


def roles(people):
    """roles.json as it is written from the list."""
    return {"editors": sorted(e for e, r in people if r == "editor"),
            "viewers": sorted(e for e, r in people if r == "viewer"),
            "others": "viewer"}


def roles_text(people):
    return json.dumps(roles(people), indent=1, ensure_ascii=False) + "\n"


# ---------------------------------------------------------------- the policy

def _email_of(rule):
    """The address of an include rule of one email, else None."""
    if isinstance(rule, dict) and len(rule) == 1 and isinstance(rule.get("email"), dict):
        e = rule["email"].get("email")
        if isinstance(e, str):
            return e.strip().lower()
    return None


def _say_rule(rule):
    if isinstance(rule, dict) and len(rule) == 1:
        k = next(iter(rule))
        v = rule[k]
        if isinstance(v, dict):
            bits = [str(x) for x in v.values() if isinstance(x, (str, int))]
            return "%s %s" % (k, " ".join(bits)) if bits else k
        return k
    return "a rule"


def plan(policy, people):
    """The policy as it will be written, and what changes: {policy, added, removed, staying, kept}."""
    include = policy.get("include") if isinstance(policy.get("include"), list) else []
    now = [e for e in (_email_of(r) for r in include) if e]
    others = [r for r in include if not _email_of(r)]
    want = [e for e, _ in people]
    new = dict((k, policy[k]) for k in WRITABLE if k in policy)
    new["include"] = others + [{"email": {"email": e}} for e in want]
    editors = set(e for e, r in people if r == "editor")
    emails = set(e for e in (_email_of(r) for r in new["include"]) if e)
    if not new["include"]:
        raise Refused("The policy would have no include rule: it is not written")
    if not editors & emails:
        raise Refused("The policy would leave no editor's email: it is not written")
    if not new.get("name") or not new.get("decision"):
        raise Refused("The policy read from the sign-in service has no name or decision: nothing is written")
    return {"policy": new,
            "added": [e for e in want if e not in now],
            "removed": sorted(set(now) - set(want)),
            "staying": len([e for e in want if e in now]),
            "kept": [_say_rule(r) for r in others]}


# ---------------------------------------------------------------- the policy by groups (step SC-sign)

GROUP_RULE = {"oidc": ("claim_name", "claim_value"), "saml": ("attribute_name", "attribute_value")}


def group_rule(kind, claim, name, idp):
    """The include rule of one group: the provider's claim (oidc) or attribute (saml) that holds the group's name."""
    k, v = GROUP_RULE[kind]
    return {kind: {k: claim, v: name, "identity_provider_id": idp}}


def _group_of(rule, kind, claim, idp):
    """The group's name of an include rule of this provider's claim (or attribute), else None."""
    k, v = GROUP_RULE[kind]
    if isinstance(rule, dict) and len(rule) == 1 and isinstance(rule.get(kind), dict):
        r = rule[kind]
        if r.get(k) == claim and r.get("identity_provider_id") == idp and isinstance(r.get(v), str):
            return r[v]
    return None


def plan_groups(policy, signin, idp):
    """The policy as it will be written with the company's groups, and what changes: {policy, added, removed, staying, kept}.
    The addresses of single-email rules are said as removed: with groups the policy names no address."""
    kind, claim = signin["kind"], signin["claim"]
    include = policy.get("include") if isinstance(policy.get("include"), list) else []
    now = [g for g in (_group_of(r, kind, claim, idp) for r in include) if g is not None]
    emails = [e for e in (_email_of(r) for r in include) if e]
    others = [r for r in include if not _email_of(r) and _group_of(r, kind, claim, idp) is None]
    want = [g["name"] for g in signin["groups"]]
    new = dict((k, policy[k]) for k in WRITABLE if k in policy)
    new["include"] = others + [group_rule(kind, claim, n, idp) for n in want]
    editors = set(g["name"] for g in signin["groups"] if g["role"] == "editor")
    named = set(g for g in (_group_of(r, kind, claim, idp) for r in new["include"]) if g is not None)
    if not editors & named:
        raise Refused("The policy would name no editors' group: it is not written")
    if not new.get("name") or not new.get("decision"):
        raise Refused("The policy read from the sign-in service has no name or decision: nothing is written")
    return {"policy": new,
            "added": ["the group " + n for n in want if n not in now],
            "removed": ["the group " + n for n in sorted(set(now) - set(want))] + sorted(set(emails)),
            "staying": len([n for n in want if n in now]),
            "kept": [_say_rule(r) for r in others]}


def _signin():
    """The company's groups (engine/company.py `signin`): None, or Refused when the settings name them wrongly."""
    from . import company
    s = company.settings()["signin"]
    if s is not None and "refused" in s:
        raise Refused("The company's settings, %s" % s["refused"])
    return s


# ---------------------------------------------------------------- the sign-in service

def _base(env):
    b = (env.get(BASE) or API).rstrip("/")
    p = urllib.parse.urlsplit(b)
    if b == API or (p.scheme == "http" and p.hostname in ("127.0.0.1", "localhost")):
        return b
    raise Refused("%s may only be this computer's own address (for checks)" % BASE)


def _call(method, url, token, body=None):
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers={
        "Authorization": "Bearer " + token, "Content-Type": "application/json", "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read()
    except urllib.error.HTTPError as e:
        raw, code = e.read(), e.code
        why = {401: "the token was refused", 403: "the token may not do this", 404: "no such account, application or policy",
               429: "too many requests: try later"}.get(code, e.reason)
        raise Refused("The sign-in service answered %s (%s)%s" % (code, why, _errors(raw)))
    except (urllib.error.URLError, OSError) as e:
        raise Refused("The sign-in service could not be reached: %s" % getattr(e, "reason", e))
    try:
        doc = json.loads(raw.decode("utf-8"))
    except ValueError:
        raise Refused("The sign-in service did not answer with JSON")
    if not isinstance(doc, dict) or doc.get("success") is not True or not isinstance(doc.get("result"), dict):
        raise Refused("The sign-in service did not answer with success%s" % _errors(raw))
    return doc["result"]


def _errors(raw):
    try:
        errs = json.loads(raw.decode("utf-8")).get("errors") or []
        said = ["%s %s" % (e.get("code", ""), e.get("message", "")) for e in errs if isinstance(e, dict)]
        return (": " + "; ".join(s.strip() for s in said)[:300]) if said else ""
    except Exception:
        return ""


def _url(env):
    acc, app, pol = (env.get(k, "").strip() for k in VARIABLES)
    for k, v in zip(VARIABLES, (acc, app, pol)):
        if not IDS.match(v):
            raise Refused("The variable %s is not an id (letters, digits and dashes)" % k)
    return "%s/accounts/%s/access/apps/%s/policies/%s" % (_base(env), acc, app, pol)


def missing(env, groups=False):
    return [k for k in (SECRET,) + VARIABLES + ((IDP,) if groups else ()) if not (env.get(k) or "").strip()]


# ---------------------------------------------------------------- the command

def run(argv=(), env=None, out=print, build=None, path=None, roles_path=None, signin=False):
    """Returns 0; raises SystemExit with the reason when refused. build: what builds the portal (the tests hand a stand-in).
    signin: the company's groups as engine/company.py `signin` gives them (False: read from the settings)."""
    argv = list(argv)
    env = os.environ if env is None else env
    apply = "--apply" in argv
    if "--file" in argv:
        from pathlib import Path
        path = Path(argv[argv.index("--file") + 1])
    try:
        groups = _signin() if signin is False else signin
    except Refused as e:
        raise SystemExit("Refused, nothing was changed. %s" % e)
    if groups is not None:
        return _run_groups(groups, apply, env, out)
    gone = missing(env)
    if gone:
        out("Nothing was done: add %s in GitHub > Settings > Secrets and variables > Actions (see docs/access.md)." % ", ".join(
            ("the secret " if k == SECRET else "the variable ") + k for k in gone))
        return 0
    try:
        people = read(path)
        url = _url(env)
        token = env[SECRET].strip()
        p = plan(_call("GET", url, token), people)
    except Refused as e:
        raise SystemExit("Refused, nothing was changed. %s" % e)
    for e in p["added"]:
        out("Added: %s" % e)
    for e in p["removed"]:
        out("Removed: %s" % e)
    for r in p["kept"]:
        out("Kept as it is: %s" % r)
    out("Staying: %d" % p["staying"])
    roles_path = roles_path or ROLES
    text = roles_text(people)
    old = roles_path.read_text(encoding="utf-8") if roles_path.exists() else ""
    if not apply:
        out("A dry run: nothing was written%s. Run with --apply to set the list." % (
            "" if old == text else "; roles.json would change"))
        return 0
    if p["added"] or p["removed"]:
        try:
            _call("PUT", url, token, p["policy"])
        except Refused as e:
            raise SystemExit("Refused, nothing was changed here. %s" % e)
        out("The sign-in service took the list.")
    else:
        out("The sign-in service's list is already the file's.")
    if old != text:
        from .pages import write
        write(roles_path, text)
        out("roles.json written.")
        (build or _build)()
    else:
        out("roles.json is already the file's.")
    return 0


def _run_groups(signin, apply, env, out):
    """The policy by the company's groups: access.json and roles.json are not read, nothing is written here."""
    gone = missing(env, groups=True)
    if gone:
        out("Nothing was done: add %s in GitHub > Settings > Secrets and variables > Actions (see docs/access.md)." % ", ".join(
            ("the secret " if k == SECRET else "the variable ") + k for k in gone))
        return 0
    try:
        idp = env[IDP].strip()
        if not IDS.match(idp):
            raise Refused("The variable %s is not an id (letters, digits and dashes)" % IDP)
        url = _url(env)
        token = env[SECRET].strip()
        p = plan_groups(_call("GET", url, token), signin, idp)
    except Refused as e:
        raise SystemExit("Refused, nothing was changed. %s" % e)
    out("By the company's directory groups: access.json and roles.json are not read.")
    for e in p["added"]:
        out("Added: %s" % e)
    for e in p["removed"]:
        out("Removed: %s" % e)
    for r in p["kept"]:
        out("Kept as it is: %s" % r)
    out("Staying: %d" % p["staying"])
    if not apply:
        out("A dry run: nothing was written. Run with --apply to set the groups.")
        return 0
    if p["added"] or p["removed"]:
        try:
            _call("PUT", url, token, p["policy"])
        except Refused as e:
            raise SystemExit("Refused, nothing was changed here. %s" % e)
        out("The sign-in service took the groups.")
    else:
        out("The sign-in service's groups are already the settings'.")
    return 0


def _build():
    from .build import portal
    portal.run()


if __name__ == "__main__":
    run(sys.argv[1:])
