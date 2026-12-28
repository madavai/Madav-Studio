"""The inbox: files put in the repository to be loaded into the portal without anyone running a command.

    python3 -m engine inbox       reads the newest file of each inbox folder (chargeback, people, projects, chrs, run-support), replaces that section's
                                  data and builds

The files live in a repository of their own, DTCKit/OpsData (folders Chargeback, CHRs, People, Projects, RunSupport), so that
the people who upload them never see this one. A job (.github/workflows/refresh-data.yml) checks that repository out
into opsdata/ and runs this; the portal on `main` then shows the new figures. Without opsdata/ (a plain clone), the files
in this repository's own inbox/ are read instead.

Rules, so that no one has to decide anything:
  * The newest file wins: the one committed last (by name when two were committed together). Without git, the one
    changed last.
  * A new file REPLACES the section's data. Nothing is added to what was there before (the owner: "a new file should
    always replace existing data. I don't want to amend existing data").
  * README files and files whose name starts with a dot are not data.
  * A file that cannot be read stops everything with the reader's message; the data and the pages stay as they were.
  * An empty folder changes nothing.
  * Which file is newest is asked of the checkout that holds the folder, by name; git is never started inside an uploaded
    folder, and a folder that carries git's own files stops everything with a message (plan step PF0).
  * A page that arrives here is read for its rows and never published: only the command run by hand
    (`python3 -m engine ingest chargeback <export>`) keeps a source page as the line-detail page (plan step PF0).

Standard library only.
"""
import subprocess
import sys

from .paths import ROOT

INBOX = ROOT / "inbox"
# The data files have a repository of their own, OpsData, which the people who upload can reach without seeing this one
# (the owner: "I don't want to give access to code to anyone"). The refresh job checks it out here, beside the code. Each
# kind of file: its folder there, its folder in the old in-repository inbox, what it is, and the adapter that reads it.
OPSDATA = ROOT / "opsdata"
KINDS = (
    ("People", "people", "Resources data", "resources"),
    ("Projects", "projects", "project plan", "projectplan"),
    ("CHRs", "chrs", "CHR data", "chr"),
    ("RunSupport", "run-support", "Run Support data", "incidents"),
    ("Chargeback", "chargeback", "chargeback data", "chargeback"),      # last: it stops with the reader's message when the file cannot be used
)


class Refused(SystemExit):
    """A folder that is not taken: everything stops with these words; the data and the pages stay as they were."""


# git's own files: a folder that carries them would be taken by git as a repository of its own, whose settings git obeys.
GIT_OWN = ("HEAD", "config", "objects", "refs", "hooks", "packed-refs", "index", ".git")


def _checkout(path, first=None):
    """The checkout a file belongs to, by name: the data repository checked out in opsdata/ (`first`: where a caller says
    it is), else this repository. Never the file's own folder: which repository is asked is decided here, not by what an
    uploaded folder holds."""
    for root in ([first] if first is not None else []) + [OPSDATA, ROOT]:
        try:
            path.resolve().relative_to(root.resolve())
        except ValueError:
            continue
        if (root / ".git").exists():
            return root
    return None


def _when(path, root=None):
    """When a file was last committed (seconds); when it was last changed if git cannot say. The checkout that holds the
    file is asked by name (its own .git, its own folder), from the code's folder: git never looks for a repository in the
    folder the file was uploaded to, so nothing that folder holds is taken as git's settings."""
    root = root or _checkout(path)
    try:
        if root is None:
            raise OSError("no checkout")
        rel = path.resolve().relative_to(root.resolve()).as_posix()
        out = subprocess.run(["git", "--git-dir=" + str(root / ".git"), "--work-tree=" + str(root), "-c", "safe.bareRepository=explicit",
                              "-c", "core.fsmonitor=false", "log", "-1", "--format=%ct", "--", rel], cwd=str(root),
                             stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, universal_newlines=True).stdout.strip()
        if out:
            return int(out)
    except (OSError, ValueError):
        pass
    return int(path.stat().st_mtime)


def _plain(folder):
    """Refuses a folder that carries git's own files (a HEAD beside a config, objects or refs; a .git of its own)."""
    names = set(f.name for f in folder.iterdir())
    if ".git" in names or ("HEAD" in names and names & set(("config", "objects", "refs"))):
        raise Refused("The folder %s holds git's own files (%s): it is not read. Remove them from the data folder."
                      % (folder.name, ", ".join(sorted(names & set(GIT_OWN)))))


def newest(folder, checkout=None):
    """The file to load from an inbox folder, or None when it holds no data file. `checkout`: the data repository's
    folder when it is not opsdata/."""
    if not folder.is_dir():
        return None
    _plain(folder)
    files = [f for f in sorted(folder.iterdir()) if f.is_file() and not f.is_symlink() and not f.name.startswith(".") and f.stem.lower() != "readme"]
    root = _checkout(folder, checkout)
    return max(files, key=lambda f: (_when(f, root), f.name)) if files else None


def _folder(root, name):
    """A folder of the data repository by its name, whatever its capitals (RunSupport, runsupport, Run-Support)."""
    want = "".join(c for c in name.lower() if c.isalnum())
    if root.is_dir():
        for d in sorted(root.iterdir()):
            if d.is_dir() and "".join(c for c in d.name.lower() if c.isalnum()) == want:
                return d
    return root / name


def source(kind_folder, old_folder, opsdata=None, inbox=None):
    """The file to load for one kind: the newest in the data repository's folder when that repository is here and holds
    one; failing that, the newest in this repository's own inbox (kept for a clone without the data repository)."""
    f = newest(_folder(OPSDATA if opsdata is None else opsdata, kind_folder), opsdata)
    return f if f is not None else newest((INBOX if inbox is None else inbox) / old_folder)


def run(pulled=None):
    """`pulled`: the kinds a connector brought (engine/pull.py), by their inbox folder's name -> the connector. Such a kind
    is read from pulled/<kind>/ and from nowhere else, and its data file says that it came from that connector."""
    import importlib
    import json
    from .build import portal
    from .pages import write
    from .paths import DATA
    for folder, old, what, module in KINDS:
        via = (pulled or {}).get(old)
        f = newest(ROOT / "pulled" / old) if via else source(folder, old)
        if f is None:
            print("No file for the %s (OpsData/%s): it stays as it is" % (what, folder))
            continue
        print("Loading %s (it replaces the %s)" % (f.relative_to(ROOT), what))
        reader = importlib.import_module("engine.ingest." + module)
        if module == "chargeback":
            reader.run(f, detail=False)                               # an uploaded page is never published as a page of the app
        else:
            reader.run(f)                                             # stops with the reader's message when the file cannot be used
        if via:
            out = DATA / (module + ".json")
            doc = json.loads(out.read_text(encoding="utf-8"))
            if isinstance(doc.get("source"), dict):
                doc["source"]["kind"] = "connector"
                doc["source"]["name"] = str(via.get("name") or doc["source"].get("name") or old)
                write(out, json.dumps(doc, ensure_ascii=False, separators=(",", ":")) + "\n")
    portal.run()
    return 0


if __name__ == "__main__":
    sys.exit(run())
