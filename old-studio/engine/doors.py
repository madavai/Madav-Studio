"""The doors of the files a joined script is made of (step 10 of the move).

The files of a joined script (engine/scripts.json, `parts`) share one function, so a name one file declares is seen by every other
without a word. A door says it: a note at the very top of a file, with what the file offers to the other files of its script and what
it uses from them.

    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: dashSec, dashTop
    uses head.js: E, el, HANDT (set)
    uses screen.js: say
    */

  offers            the names this file declares and another file of the script uses; "nothing" where there is none
  uses <file>       the names of that file this one uses. "(set)" after a name: this file also gives it another value
  set by <file>     in the door of the file that declares it: a name another file gives another value, one a line, and "Why: ..." by hand.
                    Such a name cannot be handed over as it stands: whoever takes one of the two files out decides how it is kept

What a file really declares and uses is read from the script itself, as the page builder reads it to shorten its names
(engine/build/shrink.py): by the functions a name stands in, never by searching words. A door is a note, so the built page does not
carry it (engine/build/lean.py). It speaks of declared names alone: what lies on an object that is handed round (`E.sel`) is not in it.

    python3 -m engine.doors                       says which files have a door, and every door that is not true
    python3 -m engine.doors --write <file> ...    writes the door of a file (editor/dash.js) as the script is today; every "Why: ..." is kept

The build stops with the same sentences (`hold`), so a doorway that is forgotten fails the build, not the user. A file with no door yet
is counted and fails nothing; from a file that has one, nobody takes a name its door does not offer.
"""
import posixpath
import re
import sys
import textwrap

from . import scripts as one
from .build import lean, shrink
from .pages import write
from .paths import TEMPLATES

HEAD = "/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py)."
DOOR = re.compile(r"\s*/\* DOOR\b[^\n]*\n([\s\S]*?)\*/[^\S\n]*\n?")
LINE = re.compile(r"(offers|uses|set by)(?: ([\w./-]+))?: *(.*)")
NAME = re.compile(r"([A-Za-z_$][\w$]*)( \(set\))?")
WIDE = 150
GIVES = {"=", "+=", "-=", "*=", "/=", "%=", "**=", "<<=", ">>=", ">>>=", "&=", "|=", "^="}


class Unread(Exception):
    """A script the reader cannot follow: no door of it can be held."""


class Door:
    """What a door says, or what is true of a file: names offered, {file: {name: is it set here}}, {(file, name): why}."""

    def __init__(self):
        self.offers, self.uses, self.set_by = set(), {}, {}


def cut(text):
    """A file's text as (its door's lines or None, the text without the door)."""
    m = DOOR.match(text)
    return (m.group(1), text[m.end():]) if m else (None, text)


def said(body, where):
    """The door as it is written, and what is wrong with its writing."""
    door, out, rows = Door(), [], []
    for raw in body.split("\n"):
        line = raw.strip()
        if LINE.fullmatch(line):
            rows.append(line)
        elif line and rows:
            rows[-1] += " " + line
        elif line:
            out.append('%s: its door has a line that is none of "offers:", "uses <file>:" and "set by <file>:": %s' % (where, line))
    seen = set()
    for row in rows:
        kind, of, rest = LINE.fullmatch(row).groups()
        if (kind == "offers") != (of is None):
            out.append("%s: its door has a line that names %s: %s" % (where, "a file and may not" if of else "no file", row))
            continue
        if (kind, of) in seen and kind != "set by":
            out.append("%s: its door has two lines %s" % (where, " ".join(x for x in (kind, of) if x)))
        seen.add((kind, of))
        why = ""
        if kind == "set by":
            rest, _, why = (x.strip() for x in rest.partition("Why:"))
            rest = rest.rstrip(".")
        if kind == "offers" and rest == "nothing":
            continue
        for word in rest.split(","):
            m = NAME.fullmatch(word.strip())
            if not m or (m.group(2) and kind != "uses"):
                out.append("%s: its door has a name that cannot be read in the line %s: %r" % (where, " ".join(x for x in (kind, of) if x), word.strip()))
                continue
            name = m.group(1)
            held = door.offers if kind == "offers" else door.uses.setdefault(of, {}) if kind == "uses" else door.set_by
            key = (of, name) if kind == "set by" else name
            if key in held:
                out.append("%s: its door names %s twice under %s" % (where, name, " ".join(x for x in (kind, of) if x)))
            if kind == "offers":
                held.add(name)
            else:
                held[key] = bool(m.group(2)) if kind == "uses" else why
    return door, out


def true(script, names, texts):
    """What each file of a joined script really offers, uses and sets: ({file: Door}, {name: the files that declare it for others})."""
    toks, own = [], []
    for f in names:
        try:
            some = shrink.tokens(lean.js(texts[f]))[:-1]
        except shrink.Unknown as e:
            raise Unread("%s: the reader of the doors cannot follow it (%s)" % (f, e))
        if some:
            some[0].nl = True       # each file starts on a line of its own
        toks += some
        own += [f] * len(some)
    toks.append(shrink.Tok("end", "", True, ""))
    try:
        top, refs = shrink._read(toks)
    except shrink.Unknown as e:
        raise Unread("%s: the reader of the doors cannot follow it (%s)" % (script, e))
    at = dict((id(t), i) for i, t in enumerate(toks))
    declared, doors, homes = set(), dict((f, Door()) for f in names), {}
    todo = [top]
    while todo:
        s = todo.pop()
        todo += s.kids
        for name, places in s.names.items():
            declared.update(id(t) for t in places)
            homes[(id(s), name)] = sorted(set(own[at[id(t)]] for t in places), key=names.index)
    many = dict((name, of) for (_, name), of in homes.items() if len(of) > 1)
    for t, s in refs:
        if id(t) in declared and not many.get(t.v):
            continue                # `var a = 1` in the file that declares it
        while s is not None and t.v not in s.names:
            s = s.up
        if s is None:
            continue                # the browser's own, or the page's
        i = at[id(t)]
        here, there = own[i], homes[(id(s), t.v)][0]
        if here == there:
            continue
        doors[there].offers.add(t.v)
        mine = doors[here].uses.setdefault(there, {})
        gives = _gives(toks, i)
        mine[t.v] = mine.get(t.v, False) or gives
        if gives:
            doors[there].set_by[(here, t.v)] = ""
    return doors, many


def _gives(toks, i):
    """Whether the name at this place is given another value there."""
    before, after = toks[i - 1], toks[i + 1]
    if after.k == "p" and (after.v in GIVES or (after.v in ("++", "--") and not after.nl)):
        return True
    if before.k == "p" and before.v in ("++", "--") and not (after.k == "p" and after.v in (".", "[", "(", "?.")):
        return True
    return after.k == "id" and after.v == "in" and before.k == "p" and before.v == "(" and toks[i - 2].k == "id" and toks[i - 2].v == "for"


_READ = {}


def look(script, names):
    """One joined script: ({file: its door as written, None without one}, {file: its door as it is}, the sentences on what does not agree)."""
    texts = dict((f, (TEMPLATES / f).read_text(encoding="utf-8")) for f in names)
    key = tuple(texts.items())
    if _READ.get(script, (None,))[0] != key:      # kept for the run: a check builds more than once
        _READ[script] = (key, _look(script, names, texts))
    return _READ[script][1]


def _look(script, names, texts):
    short = dict((f, posixpath.relpath(f, one.folder(script))) for f in names)
    out, written = [], {}
    for f in names:
        body = cut(texts[f])[0]
        written[f], bad = said(body, f) if body is not None else (None, [])
        out += bad
        if len(re.findall(r"/\* DOOR\b", texts[f])) > (body is not None):
            out.append("%s has a door that does not stand at its very top, or two doors" % f)
    if not any(written.values()):
        return written, None, out
    try:
        real, many = true(script, names, dict((f, cut(t)[1]) for f, t in texts.items()))
    except Unread as e:
        return written, None, out + [str(e)]
    of = dict((s, f) for f, s in short.items())
    for name, files in sorted(many.items()):
        if any(written[f] for f in files):
            out.append("%s is declared by %s: one name, one file" % (name, " and by ".join(files)))
    for f in names:
        door, is_ = written[f], real[f]
        for there, used in sorted(is_.uses.items(), key=lambda x: names.index(x[0])):
            for name, gives in sorted(used.items()):
                if written[there] and name not in written[there].offers:
                    out.append("%s uses %s of %s, and the door of %s does not offer it" % (f, name, there, there))
                if door and name not in door.uses.get(short[there], {}):
                    out.append("%s uses %s of %s, and its door does not list it (uses %s)" % (f, name, there, short[there]))
                elif door and gives != door.uses[short[there]][name]:
                    out.append("%s %s, and its door %s" % (f, "gives %s of %s another value" % (name, there) if gives else "never gives %s of %s another value" % (name, there),
                                                           "does not say so: %s (set)" % name if gives else "says so: %s (set)" % name))
        if not door:
            continue
        out += ["the door of %s offers %s, which no other file uses from it" % (f, n) for n in sorted(door.offers - is_.offers)]
        for s, used in sorted(door.uses.items()):
            if s not in of or of[s] == f:
                out.append("the door of %s names %s, which is no other file of %s" % (f, s, script))
                continue
            out += ["the door of %s lists %s of %s, which it does not use from there" % (f, n, of[s]) for n in sorted(set(used) - set(is_.uses.get(of[s], ())))]
        have = dict(((of.get(s, s), n), why) for (s, n), why in door.set_by.items())
        for g, n in sorted(set(is_.set_by) - set(have)):
            out.append("%s gives %s of %s another value, and the door of %s does not say so (set by %s)" % (g, n, f, f, short[g]))
        for g, n in sorted(set(have) - set(is_.set_by)):
            out.append("the door of %s says that %s is set by %s, which it is not" % (f, n, g))
        for (g, n), why in sorted(have.items()):
            if not why and (g, n) in is_.set_by:
                out.append('the door of %s says that %s is set by %s, and not why ("Why: ...")' % (f, n, g))
    return written, real, out


def text_of(door, f, names, script, old=None, indent=""):
    """A door as it is written."""
    def short(g):
        return posixpath.relpath(g, one.folder(script))

    def order(g):
        return names.index(g)

    def fold(line):
        return textwrap.fill(line, WIDE, initial_indent=indent, subsequent_indent=indent + "  ", break_long_words=False, break_on_hyphens=False)

    def by(n):
        return n.lower(), n
    why = old.set_by if old else {}
    out = [indent + HEAD, fold("offers: " + (", ".join(sorted(door.offers, key=by)) or "nothing"))]
    for g in sorted(door.uses, key=order):
        # a name and its "(set)" are never parted by the end of a line
        out.append(fold("uses %s: " % short(g) + ", ".join(n + ("\0(set)" if door.uses[g][n] else "") for n in sorted(door.uses[g], key=by))).replace("\0", " "))
    for g, n in sorted(door.set_by, key=lambda x: (order(x[0]), by(x[1]))):
        out.append(fold("set by %s: %s. Why: %s" % (short(g), n, why.get((short(g), n), ""))).rstrip())
    return "\n".join(out + [indent + "*/"]) + "\n"


def put(files):
    """Writes the doors of these files as their scripts are today: [(the file, whether it changed)]. Each script is read once."""
    sets, out = one.joined(), []
    for f in files:
        if not any(f in names for names in sets.values()):
            raise Unread("%s is no file of a joined script (engine/scripts.json)" % f)
    for script, names in sets.items():
        mine = [f for f in names if f in files]
        if not mine:
            continue
        texts = dict((n, (TEMPLATES / n).read_text(encoding="utf-8")) for n in names)
        real, _ = true(script, names, dict((n, cut(t)[1]) for n, t in texts.items()))
        for f in mine:
            body, rest = cut(texts[f])
            indent = re.match(r"[^\S\n]*", rest).group(0)
            new = text_of(real[f], f, names, script, said(body, f)[0] if body is not None else None, indent) + rest
            if new != texts[f]:
                write(TEMPLATES / f, new)
            out.append((f, new != texts[f]))
    return out


def every():
    """Every joined script looked at: [(its name, its files, those with a door, the sentences)]."""
    out = []
    for script, names in one.joined().items():
        written, _, bad = look(script, names)
        out.append((script, names, [f for f in names if written[f]], bad))
    return out


def faults():
    return [b for _, _, _, bad in every() for b in bad]


def hold():
    """Stops the build where a door is not true."""
    out = faults()
    if out:
        raise SystemExit("The doors of the joined scripts (engine/doors.py):\n  " + "\n  ".join(out))


def main(argv):
    if argv[:1] == ["--write"] and argv[1:]:
        try:
            for f, changed in put(argv[1:]):
                print(("written: " if changed else "as it was: ") + "templates/" + f)
        except Unread as e:
            print("  " + str(e))
            return 1
    elif argv:
        print(__doc__.strip())
        return 2
    bad = one.faults()      # the doors are read by the one list: it has to be true first
    found = [] if bad else every()
    for script, names, with_door, wrong in found:
        none = [posixpath.relpath(f, one.folder(script)) for f in names if f not in with_door]
        print("%s: %d of %d files have a door" % (script, len(with_door), len(names)) + (", no door yet: " + ", ".join(none) if none else ""))
        bad += wrong
    print("  " + "\n  ".join(bad) if bad else "Every door says what its file offers and uses.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
