"""One host project per company (step SC-co, observation 340): from one company's settings file, everything that company's own
host project needs, in a folder of its own, and the host's steps in plain words.

    python3 -m engine host <settings.json> [--out <folder>] [--dry-run]

What it writes (into <folder>, by default .hosts/<project>/):
    site/                   what the host serves: the page and its script files, the manifest, the worker, the icons, roles.json,
                            assistant.json and _headers, built from the company's own settings, data folder and roles
    functions/              the shared store and the assistant at the web address (functions/api/), as this repository has them
    objects/                the Worker that holds the store's objects, under the company's own name (objects/wrangler.toml)
    wrangler.toml           the host project: its name, what it serves and its bindings (the store's key DTC_STORE, STORE_OBJECTS,
                            STORE_FILES) and the sign-in's two plain settings, empty until the steps fill them
    signin/application.json the sign-in application's settings (its name, its address); its policy is the sign-in step's
                            (signin/policy.json, step SC-sign), never written here
    host.json               every name at the host in one place
    HOST-STEPS.md           the host steps in plain words, in order, for the owner or the company's admin

It never calls the host and never holds a secret: a value that looks like one stops it before anything is written. The ids the
host gives (the store's namespace id) are placeholders the steps say to replace. A dry run lists what it would make and writes
nothing. No company is named here: everything is read from the settings file.

The settings file is of the same form as portal.config.json, with three more entries beside "company" (docs/company-settings.md,
"A new company"):
    "data":  the company's own data folder (a path from the repository's root, or absolute); none: built empty, never from data/
    "roles": the company's own roles file (the form of roles.json); none: no list (everyone an editor until it is set)
    "host":  { "project", "store", "objects", "files", "signin" }: the names at the host; each left out is made from the
             company's short name (lower case letters, digits and hyphens)
With "signin" in "company" (the company's directory groups, step SC-sign) site/roles.json holds each group's name as its SHA-256
with its role and the token's claim, as the main build writes it (`roles.served()`; step T172), and HOST-STEPS.md says the groups
step; a "signin" the rule refuses stops it in words.
"""
import json
import re
import shutil
import tempfile
from pathlib import Path

from . import company as companies
from .paths import ROOT, DATA, SITE
from .pages import write

NAME = re.compile(r"^[a-z0-9](?:[a-z0-9-]{0,56}[a-z0-9])?$")          # a name at the host: lower case letters, digits, hyphens; 1 to 58
# what a secret looks like: an assistant's key, a drive's client secret, a private key, a cloud key, a code host's token, a chat token
SECRET = re.compile(r"sk-ant-[A-Za-z0-9_-]{8,}|GOCSPX-[A-Za-z0-9_-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{20,}|xox[abpr]-[A-Za-z0-9-]{8,}")
KINDS = ("project", "store", "objects", "files", "signin")
POLICY = "signin/policy.json"            # the sign-in policy's place: its contents are the sign-in step's (SC-sign), never this script's
PLACEHOLDER = "REPLACE-WITH-THE-ID-OF-%s"
OUT = ROOT / ".hosts"
FUNCTIONS = ("functions/package.json", "functions/api/store.js", "functions/api/assist.js")
OBJECTS = ("objects/package.json", "objects/rules.js", "objects/store-object.js")
LIMIT = 100                              # about this many host projects to one account: to confirm with the host (docs/company-settings.md)


class Refused(ValueError):
    """The settings cannot make a host project; the words say why. Nothing has been written."""


def slug(text):
    s = re.sub(r"[^a-z0-9]+", "-", str(text or "").lower()).strip("-")[:58].strip("-")
    return s


def _path(v, what):
    if v is None:
        return None
    if not isinstance(v, str) or not v.strip():
        raise Refused('"%s" must be a path (from the repository\'s root, or absolute).' % what)
    p = Path(v.strip())
    return (p if p.is_absolute() else ROOT / p).resolve()


def plan(config, out=None):
    """What would be made, read from the settings: the names at the host, the company's own files and the output folder.
    Refuses in words what cannot be made."""
    config = Path(config).resolve()
    try:
        text = config.read_text(encoding="utf-8")
        cfg = json.loads(text)
    except OSError:
        raise Refused("The settings file %s cannot be read." % config)
    except ValueError:
        raise Refused("The settings file %s is not JSON." % config)
    if not isinstance(cfg, dict):
        raise Refused("The settings file must be an object, of the same form as portal.config.json.")
    if SECRET.search(text):
        raise Refused("The settings file holds what looks like a secret. No secret belongs in it: the steps say where each is typed at the host.")
    co = cfg.get("company") if isinstance(cfg.get("company"), dict) else {}
    base = slug(co.get("short") or co.get("name") or co.get("productShort") or co.get("product") or cfg.get("title"))
    host = cfg.get("host", {})
    if not isinstance(host, dict):
        raise Refused('"host" must be an object of names: project, store, objects, files, signin.')
    unknown = sorted(k for k in host if k not in KINDS)
    if unknown:
        raise Refused('"host" knows only project, store, objects, files and signin, not %s.' % ", ".join(unknown))
    defaults = {"project": base, "store": base + "-store", "objects": base + "-store-objects", "files": base + "-files", "signin": base}
    names = {}
    for k in KINDS:
        v = host.get(k, defaults[k] if base else "")
        if not isinstance(v, str) or not NAME.match(v):
            raise Refused('The name "%s" at the host (%s) must be 1 to 58 lower case letters, digits and hyphens, starting and ending with a letter or digit%s.'
                          % (v if isinstance(v, str) else "", k, "" if base else '; the company has no name to make it from, so give "host" its names'))
        names[k] = v
    data = _path(cfg.get("data"), "data")
    if data is not None and not data.is_dir():
        raise Refused("The company's data folder %s is not there." % data)
    if data is not None and data == DATA.resolve() and config != (ROOT / "portal.config.json").resolve():
        raise Refused("This repository's data/ is the main company's. Another company's data is a folder of its own.")
    roles = _path(cfg.get("roles"), "roles")
    if roles is not None:
        if not roles.is_file():
            raise Refused("The company's roles file %s is not there." % roles)
        from .build import roles as rl
        try:
            rl.read(roles)
        except ValueError as e:
            raise Refused(str(e))
    signin = companies.signin(co.get("signin"))
    if signin is not None and "refused" in signin:
        raise Refused("The company's settings, %s." % signin["refused"])
    address = co.get("address") if isinstance(co.get("address"), str) and co.get("address").strip() else "https://%s.pages.dev" % names["project"]
    out = Path(out).resolve() if out else (OUT / names["project"]).resolve()
    for no in (ROOT, SITE.resolve(), DATA.resolve(), ROOT / "templates", ROOT / "engine", ROOT / "functions", ROOT / "objects") + ((data,) if data else ()):
        if out == no or no in out.parents and no != ROOT:
            raise Refused("The output folder %s is inside %s: choose a folder of its own." % (out, no))
    if out.exists() and not out.is_dir():
        raise Refused("The output %s is a file, not a folder." % out)
    if out.is_dir() and any(out.iterdir()):
        try:
            was = json.loads((out / "host.json").read_text(encoding="utf-8")).get("project")
        except (OSError, ValueError, AttributeError):
            was = None
        if was != names["project"]:
            raise Refused("The folder %s already holds something other than this company's host project. Choose an empty folder." % out)
    return {"config": config, "data": data, "roles": roles, "names": names, "address": address, "out": out,
            "company": co.get("name") or co.get("product") or names["project"], "signin": signin}


def files(p):
    """The files the host project is made of, in the order they are written (site/ as one line: it is the build)."""
    return (["site/ (the page, its script files, the manifest, the worker, the icons, roles.json, assistant.json, _headers)"]
            + list(FUNCTIONS) + list(OBJECTS) + ["objects/wrangler.toml", "wrangler.toml", "signin/application.json", "host.json", "HOST-STEPS.md"])


def _rel(path):
    if path is None:
        return None
    try:
        return path.relative_to(ROOT).as_posix()
    except ValueError:
        return path.as_posix()


KEPT = re.compile(r'(?m)^(id|ACCESS_TEAM_DOMAIN|ACCESS_AUD) = "([A-Za-z0-9._-]{1,120})"$')


def kept(folder):
    """What the steps put into this company's wrangler.toml before (the store's id, the sign-in's two plain settings), kept when it
    is made again: never a secret, only these three plain values."""
    try:
        text = (Path(folder) / "wrangler.toml").read_text(encoding="utf-8")
    except OSError:
        return {}
    return {k: v for k, v in KEPT.findall(text) if not v.startswith("REPLACE-WITH-")}


def pages_toml(p, was=None):
    n, was = p["names"], was or {}
    return ("# The host project of one company, made by `python3 -m engine host` (step SC-co). No secret is written here: the steps\n"
            "# (HOST-STEPS.md) say where each is typed at the host. Made again by the script: change the settings file, not this.\n"
            'name = "%s"\n'
            'pages_build_output_dir = "site"\n'
            'compatibility_date = "2026-01-01"\n\n'
            "# The sign-in's two plain settings (docs/access.md, \"The signed token\"): empty until step 7 fills them\n"
            "[vars]\n"
            'ACCESS_TEAM_DOMAIN = "%s"\n'
            'ACCESS_AUD = "%s"\n\n'
            "# The shared store's key: the namespace's id is the one step 2 prints\n"
            "[[kv_namespaces]]\n"
            'binding = "DTC_STORE"\n'
            'id = "%s"\n\n'
            "# The store's objects: the Worker of objects/ (step 4)\n"
            "[[durable_objects.bindings]]\n"
            'name = "STORE_OBJECTS"\n'
            'class_name = "StoreObject"\n'
            'script_name = "%s"\n\n'
            "# The pictures by key (step 3)\n"
            "[[r2_buckets]]\n"
            'binding = "STORE_FILES"\n'
            'bucket_name = "%s"\n') % (n["project"], was.get("ACCESS_TEAM_DOMAIN", ""), was.get("ACCESS_AUD", ""),
                                         was.get("id", PLACEHOLDER % n["store"]), n["objects"], n["files"])


def objects_toml(p):
    text = (ROOT / "objects" / "wrangler.toml").read_text(encoding="utf-8")
    return re.sub(r'(?m)^name = "[^"]*"$', 'name = "%s"' % p["names"]["objects"], text, count=1)


def application(p):
    host = re.sub(r"^https://", "", p["address"]).split("/")[0]
    return {"name": p["names"]["signin"], "type": "self_hosted", "domain": host, "session_duration": "24h",
            "app_launcher_visible": False,
            "policy": POLICY + ": who may sign in, written by the sign-in step (SC-sign), not by this script"}


def manifest(p):
    out = dict(p["names"])
    out.update({"company": p["company"], "address": p["address"], "settings": _rel(p["config"]), "data": _rel(p["data"]),
                "roles": _rel(p["roles"]), "bindings": {"DTC_STORE": p["names"]["store"], "STORE_OBJECTS": p["names"]["objects"],
                                                        "STORE_FILES": p["names"]["files"]},
                "made_by": "python3 -m engine host"})
    return out


def steps(p):
    n = p["names"]
    return """# The host project of %(company)s

Made by `python3 -m engine host %(settings)s` (step SC-co). This folder is everything the company's own host project needs. The script
called nothing at the host and wrote no secret; the steps below are done once, by the owner or the company's admin, signed in to the
host's account. Run them in this folder. Each company has a project of its own: nothing here is shared with another company.

| What | Its name |
|---|---|
| The project (the web address) | `%(project)s` (%(address)s) |
| The store's key | `%(store)s` (bound as `DTC_STORE`) |
| The store's objects | `%(objects)s` (bound as `STORE_OBJECTS`) |
| The pictures by key | `%(files)s` (bound as `STORE_FILES`) |
| The sign-in application | `%(signin)s` |

1. **Sign in to the host on this computer**: `npx wrangler login`.
2. **Make the store's key**: `npx wrangler kv namespace create %(store)s`. It prints an id: put it in `wrangler.toml` in place of
   `%(placeholder)s`.
3. **Make the file store for pictures** (optional; without it a person's pictures stay in their browser):
   `npx wrangler r2 bucket create %(files)s`. Without it, take the `[[r2_buckets]]` lines out of `wrangler.toml`.
4. **Deploy the store's objects**: in the folder `objects/`, `npx wrangler deploy`. It makes the Worker `%(objects)s`.
5. **Make the project and publish it**: `npx wrangler pages project create %(project)s --production-branch main`, then
   `npx wrangler pages deploy`. The page is served at %(address)s with the store bound.
6. **The sign-in application**: Zero Trust > Access > Applications > Add an application > Self-hosted, with the values of
   `signin/application.json` (its name, its address). Who may sign in is its policy: `%(policy)s` (the sign-in step).
   Until the application stands, the address is open to anyone who has it: do this before telling anyone the address.
7. **The sign-in's two plain settings**: the application's audience tag (its Overview, "Application Audience (AUD) Tag") into
   `ACCESS_AUD`, and the sign-in's own address (`<team>.cloudflareaccess.com`) into `ACCESS_TEAM_DOMAIN`, both in `wrangler.toml`;
   then `npx wrangler pages deploy` again. Neither is a secret (`docs/access.md`, "The signed token").
%(groups)s8. **The assistant's key** (optional): `npx wrangler pages secret put ANTHROPIC_API_KEY --project-name %(project)s`, typed at its
   prompt only, never in a file or a chat. Without it the assistant says it is not set up.
9. **Check**: open %(address)s, sign in, add an action in one browser and see it in another.

**To refresh the company's figures**: put the new files in its data folder (`%(data)s`), run the script again (it makes this folder
again and keeps the id of step 2 and the two settings of step 7 written in `wrangler.toml`) and `npx wrangler pages deploy`.

**The host's limit**: an account holds about %(limit)d projects (to confirm with the host); past that, a second account or the host's
support (`docs/company-settings.md`, "A new company").
""" % {"company": p["company"], "settings": _rel(p["config"]), "address": p["address"], "placeholder": PLACEHOLDER % n["store"],
       "policy": POLICY, "data": _rel(p["data"]) or "none named: the pages are in their empty forms", "limit": LIMIT,
       "project": n["project"], "store": n["store"], "objects": n["objects"], "files": n["files"], "signin": n["signin"],
       "groups": groups(p["signin"])}


def groups(s):
    """The groups step of HOST-STEPS.md (step T172), only when the company's settings name its directory groups (step SC-sign):
    roles then come from the groups in the signed token, so step 7 is needed before anyone can save."""
    if not s:
        return ""
    count = "%d group%s" % (len(s["groups"]), "" if len(s["groups"]) == 1 else "s")
    return ("7b. **Roles by the company's directory groups**: the settings (`signin`) name %s, read from the token's claim `%s`. Connect the\n"
            "   company's directory to the sign-in (Zero Trust > Settings > Authentication > Login methods, as %s) and have it put the\n"
            "   groups' names in that claim; the application's policy names the groups (`%s`, the sign-in step). `site/roles.json` holds\n"
            "   each group as its SHA-256 with its role, never a name. Until step 7's two settings are set, every save is refused (503,\n"
            "   in words) and everyone reads as a viewer (`docs/access.md`, \"Roles by the company's directory groups\").\n"
            % (count, s["claim"], "OpenID Connect" if s["kind"] == "oidc" else "SAML", POLICY))


def make(p, into, was=None):
    """Write the host project into the folder `into` (empty); `was`: the plain values the steps put in before (`kept`)."""
    from .build import portal
    portal.elsewhere(p["config"], p["data"], p["roles"], into / "site")
    for f in FUNCTIONS + OBJECTS:
        (into / f).parent.mkdir(parents=True, exist_ok=True)
        write(into / f, (ROOT / f).read_text(encoding="utf-8"))
    write(into / "objects" / "wrangler.toml", objects_toml(p))
    write(into / "wrangler.toml", pages_toml(p, was))
    (into / "signin").mkdir(exist_ok=True)
    write(into / "signin" / "application.json", json.dumps(application(p), ensure_ascii=False, indent=1) + "\n")
    write(into / "host.json", json.dumps(manifest(p), ensure_ascii=False, indent=1, sort_keys=True) + "\n")
    write(into / "HOST-STEPS.md", steps(p))


def secrets(folder):
    """The files under `folder` that hold something that looks like a secret."""
    found = []
    for f in sorted(folder.rglob("*")):
        if f.is_file():
            try:
                if SECRET.search(f.read_text(encoding="utf-8")):
                    found.append(f.relative_to(folder).as_posix())
            except UnicodeDecodeError:
                continue
    return found


def run(config, out=None, dry=False):
    p = plan(config, out)
    n = p["names"]
    print("The host project of %s" % p["company"])
    for k in KINDS:
        print("  %-8s %s" % (k, n[k]))
    print("  address  %s" % p["address"])
    print("  data     %s" % (_rel(p["data"]) or "none: every page in its empty form"))
    print("  roles    %s" % (_rel(p["roles"]) or "none: no list yet"))
    if dry:
        print("A dry run: nothing written. It would make, in %s:" % p["out"])
        for f in files(p):
            print("  " + f)
        return p
    with tempfile.TemporaryDirectory() as d:
        into = Path(d) / "host"
        into.mkdir()
        make(p, into, kept(p["out"]))
        bad = secrets(into)
        if bad:
            raise Refused("What would be written holds what looks like a secret (%s). Nothing was written." % ", ".join(bad))
        if p["out"].exists():
            shutil.rmtree(str(p["out"]))
        p["out"].parent.mkdir(parents=True, exist_ok=True)
        shutil.copytree(str(into), str(p["out"]))
    print("Made %s: the steps are in HOST-STEPS.md" % p["out"])
    return p


def main(argv):
    """`python3 -m engine host <settings.json> [--out <folder>] [--dry-run]`"""
    args = [a for a in argv if a != "--dry-run"]
    out = None
    if "--out" in args:
        i = args.index("--out")
        if i + 1 >= len(args):
            print("--out needs a folder.")
            return 2
        out = args[i + 1]
        del args[i:i + 2]
    if len(args) != 1:
        print(__doc__.split("\n\n")[1])
        return 2
    try:
        run(args[0], out, "--dry-run" in argv)
    except Refused as e:
        print("Not made: %s" % e)
        return 1
    return 0
