"""The large scripts in parts (step RS7 of docs/plan-restructure.md): one rule puts each back together.

A script too large for one file is a folder beside where the file stood, named after it without ".js" (templates/shell.js is
templates/shell/), holding its parts. Which parts, and in which order, the one list of the page's scripts says (templates/scripts.json,
engine/scripts.py); the folder's `parts.txt` is made from it, for whoever reads that (one file name a line; a line starting with "#"
is a note). The script is its parts' text joined as it is, nothing added and nothing taken, so the
built page is byte for byte what it was when the script was one file. Every reader goes through `read`: the build
(engine/build/portal.py), the tests and the Node checks (`python3 -m engine.parts <name>` writes the script to the standard output).

    python3 -m engine.parts shell.js            the joined script, as the build reads it
    python3 -m engine.parts --list              each script in parts, its parts and their sizes
"""
import posixpath
import sys

from . import scripts as one
from .paths import TEMPLATES

LIST = "parts.txt"      # made from the one list (engine/scripts.py), never read here


def folder(name):
    """The folder of parts of a script named as it was (relative to templates/, e.g. "views/lib/widgets.js")."""
    return TEMPLATES / one.folder(name)


def names(name):
    """The parts of a script, in their order, as the one list names them: each as it is found from the script's folder."""
    return [posixpath.relpath(p, one.folder(name)) for p in one.joined()[name]]


def scripts():
    """Every script kept in parts: the name it is read by, relative to templates/."""
    return sorted(one.joined())


def read(name):
    """A template's text by its name relative to templates/: the file itself, or its parts joined in the list's order."""
    whole = TEMPLATES / name
    if whole.is_file():
        return whole.read_text(encoding="utf-8")
    d = folder(name)
    if name not in one.joined():
        raise FileNotFoundError("templates/%s is neither a file nor a script the one list joins from parts (templates/scripts.json)" % name)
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
