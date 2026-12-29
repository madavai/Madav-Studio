"""The one list of the page's scripts, engine/scripts.json, and every list that is made from it (step 9 of the move).

The list names each script of the page once: where it is, which script of the page or which joined script it is a part of and at
which place, and whether a downloaded file carries it. What each field means stands at its top. It is read by the page
builder (Python) and by the tools of the move (Node) alike, and lies beside the builder: whatever stands in templates/ is the page's own.

Made from it, never changed by hand:

  templates/<folder>/parts.txt   the parts of the five joined scripts, in their order
  templates/shell.html           the /*@include*/ lines of the scripts, `viewer-src` (a downloaded file's own text) among them
  engine/build/slice.py          PARTS, SCRIPTS, ASKED and REFUSED, what a downloaded file carries and never carries

    python3 -m engine.scripts --write     writes them anew, after a change of the list
    python3 -m engine.scripts --check     says what does not agree: the list, the files on the disk, and what is made from it

The build stops with the same sentences (`hold`), so a page is never built from lists that do not agree.
"""
import json
import posixpath
import re
import sys

from .pages import write
from .paths import ROOT, TEMPLATES

LIST = ROOT / "engine" / "scripts.json"
SLICE = ROOT / "engine" / "build" / "slice.py"
PAGE = TEMPLATES / "shell.html"
VIEWER = "viewer-src"      # the text block of the page that a downloaded file takes: the files with a place under `viewer`, in that order
MADE = "# Made from engine/scripts.json by `python3 -m engine.scripts --write`, never changed by hand."
ROWS = {"script": {"script", "files", "handed", "asked", "by", "why"}, "file": {"file", "parts", "state", "stateBy", "through", "door", "note", "viewer", "never", "why"}}
INCLUDE = re.compile(r"/\*@include ([\w./-]+)\*/")
BLOCK = re.compile(r'(<script\b[^>]*?\bid="([\w-]+)"[^>]*>)([\s\S]*?)(</script>)')


class Unfit(Exception):
    """The list cannot be read, or a list cannot be made from it: the sentences say why."""


def load():
    return json.loads(LIST.read_text(encoding="utf-8"))


def rows(data):
    """Every row that names a file: the page's, the parts of a joined script right after it, and what stands beside the page."""
    for f in [f for s in data["page"] for f in s["files"]] + data["beside"]:
        yield f
        for p in f.get("parts", ()):
            yield p


def joined(data=None):
    """{a script kept in parts: its parts in their order}, all by their paths in templates/."""
    return dict((f["file"], [p["file"] for p in f["parts"]]) for f in rows(data or load()) if "parts" in f)


def folder(name):
    """Where the parts of a joined script stand: a folder beside where the script would, named as it is."""
    return name[:-3] if name.endswith(".js") else name


def placed(of, place):
    """The rows that hold a place of this kind, in the order of their places."""
    return sorted((r for r in of if place in r), key=lambda r: r[place])


def refused(data):
    """What never goes into a file, as slice.py names it: a joined script by its folder, so that every part of it is refused with it."""
    return [folder(r["file"]) if "parts" in r else r["file"] for r in placed(rows(data), "never")]


# what is made from the list

def parts_text(name, of):
    out = [MADE, "# The parts of templates/%s, in their order (step RS7; engine/parts.py joins them as they are)." % name]
    for p in of:
        out += ["# " + l for l in p.get("note", "").split("\n") if l]
        out.append(posixpath.relpath(p["file"], folder(name)))
    return "\n".join(out) + "\n"


def page_text(data, text):
    """shell.html with the files of each script as the list has them. What else stands in a script stays where it is."""
    want = dict((s["script"], [f["file"] for f in s["files"]]) for s in data["page"])
    if VIEWER in want:
        want[VIEWER] = [r["file"] for r in placed(rows(data), "viewer")]

    def fill(m):
        names = want.get(m.group(2))
        if names is None:
            return m.group(0)
        marks, body = list(INCLUDE.finditer(m.group(3))), m.group(3)
        if len(marks) == len(names):      # one for one, whatever stands between them
            for at, name in reversed(list(zip(marks, names))):
                body = body[:at.start(1)] + name + body[at.end(1):]
        elif marks and not INCLUDE.sub("", body[marks[0].start():marks[-1].end()]).strip():      # one run of lines: written whole
            body = body[:marks[0].start()] + "\n".join("/*@include %s*/" % n for n in names) + body[marks[-1].end():]
        else:
            raise Unfit("templates/shell.html: the script %s has %d files on the page and %d in the list, with code of its own between them. "
                        "Add or take away the line there by hand." % (m.group(2), len(marks), len(names)))
        return m.group(1) + body + m.group(4)
    return BLOCK.sub(fill, text)


def slice_text(data, text):
    """slice.py with its four tuples as the list has them, each entry with its reason."""
    q = json.dumps

    def lines(entries, wide=0):
        out = []
        for entry, why in entries:
            code = "    %s," % entry
            out.append(code if not why else (code + "       " if len(code) + 2 > wide else code.ljust(wide)) + "# " + why)
        return "".join(l + "\n" for l in out)
    first = [(s, s["files"][0]["file"]) for s in placed(data["page"], "handed")]
    asked = [(s, ", ".join(q(f["file"]) for f in s["files"])) for s in placed(data["page"], "asked")]
    never = zip(refused(data), placed(rows(data), "never"))
    made = {
        "PARTS": lines([(q(r["file"]), r.get("why")) for r in placed(rows(data), "viewer")], 39),
        "SCRIPTS": lines([("(%s, %s)" % (q(s["script"]), q(f)), s.get("why")) for s, f in first], 43),
        "ASKED": lines([("(%s, (%s%s), %s)" % (q(s["script"]), held, "," if len(s["files"]) == 1 else "", q(s["by"]) if s.get("by") else "None"), s.get("why")) for s, held in asked]),
        "REFUSED": lines([(q(name), r.get("why")) for name, r in never], 39),
    }
    for name, body in made.items():
        text, n = re.subn(r"(^%s = \(\n)[\s\S]*?(^\)$)" % name, lambda m: m.group(1) + body + m.group(2), text, count=1, flags=re.M)
        if not n:
            raise Unfit("engine/build/slice.py: the list %s is not there" % name)
    return text


def made(data):
    """Every list made from the one list: [(its file, its text)]."""
    out = [(TEMPLATES / folder(n) / "parts.txt", parts_text(n, f["parts"])) for f in rows(data) if "parts" in f for n in [f["file"]]]
    return out + [(PAGE, page_text(data, PAGE.read_text(encoding="utf-8"))), (SLICE, slice_text(data, SLICE.read_text(encoding="utf-8")))]


# what does not agree

def wrong(data):
    """The sentences on the list itself, on the files on the disk and on the page's scripts. Without one, the other lists can be made from it."""
    out, seen, places = [], {}, {}
    for kind, all_ in (("script", data["page"]), ("file", list(rows(data)))):
        for r in all_:
            if set(r) - ROWS[kind]:
                out.append("%s: the list knows no field %s" % (r.get(kind), ", ".join(sorted(set(r) - ROWS[kind]))))
            if r[kind] in seen:
                out.append("%s stands in the list twice" % r[kind])
            seen[r[kind]] = r
            for k in ("viewer", "handed", "asked", "never"):
                if k in r and places.setdefault((k, r[k]), r[kind]) != r[kind]:
                    out.append("%s and %s have the same place under %s: %s" % (places[(k, r[k])], r[kind], k, r[k]))
    for r in rows(data):
        f = r["file"]
        if "parts" in r:
            if (TEMPLATES / f).exists():
                out.append("templates/%s stands as a file, and the list says that it is joined from parts" % f)
        elif not (TEMPLATES / f).exists():
            out.append("the list names templates/%s, which is not there" % f)
    have = set(r["file"] for r in rows(data))
    for p in sorted(TEMPLATES.rglob("*.js")):
        if p.relative_to(TEMPLATES).as_posix() not in have:
            out.append("templates/%s stands in no row of the list" % p.relative_to(TEMPLATES).as_posix())
    folders = [folder(n) for n in joined(data)]
    for p in sorted(TEMPLATES.rglob("parts.txt")):
        if p.parent.relative_to(TEMPLATES).as_posix() not in folders:
            out.append("templates/%s is left over: the list joins no script from that folder" % p.relative_to(TEMPLATES).as_posix())
    # what a file carries is never what is refused, and a script handed by its id holds what slice.py can say of it
    no = refused(data)
    carried = [r["file"] for r in rows(data) if "viewer" in r] + [f["file"] for s in data["page"] if "handed" in s or "asked" in s for f in s["files"]]
    for f in carried:
        if any(f == n or f == n + ".js" or f.startswith(n + "/") for n in no):
            out.append("%s goes into a downloaded file, and the list says never" % f)
    for s in data["page"]:
        if "handed" in s and ("asked" in s or len(s["files"]) != 1):
            out.append("%s is handed to every file: one file, and not asked as well" % s["script"])
        if s["script"] == VIEWER and any("viewer" not in f for f in s["files"]):
            out.append("%s: each of its files has a place under viewer" % VIEWER)
    # the page: the same scripts in the same order
    want = [s["script"] for s in data["page"]]
    here = [m.group(2) for m in BLOCK.finditer(PAGE.read_text(encoding="utf-8")) if any(not n.endswith(".css") for n in INCLUDE.findall(m.group(3)))]
    out += ["templates/shell.html has no script %s with a file in it, and the list names it" % s for s in want if s not in here]
    out += ["templates/shell.html has the script %s, and the list does not name it" % s for s in here if s not in want]
    if not out and want != here:
        at = next(i for i, (a, b) in enumerate(zip(want, here)) if a != b)
        out.append("the page and the list have their scripts in another order: %s in the list, %s on the page" % (want[at], here[at]))
    return out


def behind(data):
    """The files whose list is not what the one list gives, with their texts."""
    return [(p, t) for p, t in made(data) if not p.exists() or p.read_text(encoding="utf-8") != t]


def said(p):
    return "%s is not what the one list gives: python3 -m engine.scripts --write" % p.relative_to(ROOT).as_posix()


def unread(e):
    return str(e) if isinstance(e, Unfit) else "engine/scripts.json cannot be read: %r" % e


def faults():
    try:
        data = load()
        return wrong(data) or [said(p) for p, _ in behind(data)]
    except (Unfit, ValueError, KeyError) as e:
        return [unread(e)]


def hold():
    """Stops the build where the lists do not agree."""
    out = faults()
    if out:
        raise SystemExit("The one list of scripts (engine/scripts.json):\n  " + "\n  ".join(out))


def main(argv):
    if argv == ["--write"]:
        try:
            data = load()
            bad = wrong(data)
            late = [] if bad else behind(data)      # all made before the first is written
        except (Unfit, ValueError, KeyError) as e:
            bad, late = [unread(e)], []
        for p, t in late:
            write(p, t)
            print("written: " + p.relative_to(ROOT).as_posix())
        if bad:
            print("Nothing is written.\n  " + "\n  ".join(bad))
            return 1
    elif argv != ["--check"]:
        print(__doc__.strip())
        return 2
    out = faults()
    data = [] if out else list(rows(load()))
    print("  " + "\n  ".join(out) if out else "The one list of scripts: %d files, and every list made from it is what it gives." % len(data))
    return 1 if out else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
