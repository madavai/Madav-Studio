"""The large scripts in parts (step RS7 of docs/plan-restructure.md): one rule puts each back together.

A script too large for one file is a folder beside where the file stood, named after it without ".js" (templates/shell.js is
templates/shell/), holding its parts and `parts.txt`, the list of its parts in their order: one file name a line; an empty line
or a line starting with "#" is a note. The script is its parts' text joined as it is, nothing added and nothing taken, so the
built page is byte for byte what it was when the script was one file. Every reader goes through `read`: the build
(engine/build/portal.py), the tests and the Node checks (`python3 -m engine.parts <name>` writes the script to the standard output).

    python3 -m engine.parts shell.js            the joined script, as the build reads it
    python3 -m engine.parts --list              each script in parts, its parts and their sizes
"""
import sys

from .paths import TEMPLATES

LIST = "parts.txt"


def folder(name):
    """The folder of parts of a script named as it was (relative to templates/, e.g. "views/lib/widgets.js")."""
    return TEMPLATES / (name[:-3] if name.endswith(".js") else name)


def names(name):
    """The parts of a script, in their order, as its list names them."""
    text = (folder(name) / LIST).read_text(encoding="utf-8")
    return [l.strip() for l in text.split("\n") if l.strip() and not l.strip().startswith("#")]


def scripts():
    """Every script kept in parts: the name it is read by, relative to templates/."""
    return sorted(str(p.parent.relative_to(TEMPLATES).as_posix()) + ".js" for p in TEMPLATES.rglob(LIST))


def read(name):
    """A template's text by its name relative to templates/: the file itself, or its parts joined in the list's order."""
    whole = TEMPLATES / name
    if whole.is_file():
        return whole.read_text(encoding="utf-8")
    d = folder(name)
    if not (d / LIST).is_file():
        raise FileNotFoundError("templates/%s is neither a file nor a folder of parts with %s" % (name, LIST))
    return "".join((d / p).read_text(encoding="utf-8") for p in names(name))


def main(argv):
    if argv == ["--list"]:
        for s in scripts():
            print(s)
            for p in names(s):
                print("  %-16s %8d bytes" % (p, len((folder(s) / p).read_bytes())))
        return 0
    if len(argv) != 1:
        print(__doc__.strip().split("\n\n")[-1])
        return 2
    sys.stdout.buffer.write(read(argv[0]).encode("utf-8"))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
