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
carry it (engine/build/lean.py).

A door speaks of declared names alone. What lies on the one object every file of a script is handed (`E.sel` of the editing screen; the one
list names it, `state`) stands in a list this program makes, engine/state-<script>.txt: each field, who puts it there and who reads it.

Where the files of a script speak to each other through the page's shared name as well (the one list names it, `through`: "PORTAL" for
views/lib/widgets.js, most of whose files are functions closed in themselves), a door says that too, in lines of their own:

  offers on PORTAL         the names this file hangs on PORTAL and another file of the script asks for; "nothing" where there is none
  uses on PORTAL <file>    the names that file hangs there and this one asks for, or hangs something under

  A name is a path under PORTAL, as on the bridge's list (tools/bridge.mjs): `farNode`, and `farNode.dots`, which is hung on its own.
  What is asked belongs to the longest name that is hung: `PORTAL.exact.add(1, 2)` asks for `exact`. A second name is followed, also
  `var P = (window.PORTAL = window.PORTAL || {})`; a place where PORTAL goes anywhere else is named. What other scripts ask of a file, and what it asks of them, is on the bridge's list and not in a door.

    python3 -m engine.doors                       says which files have a door, and every door and every such list that is not true
    python3 -m engine.doors --write [<file> ...]  writes those lists anew, and the doors of the files named (editor/dash.js) as the script
                                                  is today; every "Why: ..." is kept

The build stops with the same sentences (`hold`), so a doorway that is forgotten fails the build, not the user. A file with no door yet
is counted and fails nothing; from a file that has one, nobody takes a name its door does not offer. Which files have one the one list
says too (`door`, written there by --write), so a door that is taken away or cannot be read is named, and is never taken for "no door yet".
In a script with a door a name that no file declares is named as well, unless it is the browser's own (BROWSER, below) or an old fault that is
known: the one list names those (`nobodyDeclares`), each with the step that mends it, and a line there that is no longer true is named too.
"""
import posixpath
import re
import sys
import textwrap

from . import scripts as one
from .build import lean, shrink
from .pages import write
from .paths import ROOT, TEMPLATES

HEAD = "/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py)."
DOOR = re.compile(r"\s*/\* DOOR\b[^\n]*\n([\s\S]*?)\*/[^\S\n]*\n?")
SHARED = "PORTAL"
LINE = re.compile(r"(offers on PORTAL|uses on PORTAL|offers|uses|set by)(?: ([\w./-]+))?: *(.*)")
NAME = re.compile(r"([A-Za-z_$][\w$]*)( \(set\))?")
PATH = re.compile(r"[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*")
WIDE = 150
GIVES = {"=", "+=", "-=", "*=", "/=", "%=", "**=", "<<=", ">>=", ">>>=", "&=", "|=", "^="}

# what every script may name without declaring it: the language's and the browser's own, and the page's one shared name. The check knows no
# other, so a name that is missing is not taken for one of them: a script that asks the browser for something new adds it here
BROWSER = set("""PORTAL window document globalThis undefined NaN Infinity Array Boolean Date Error Float64Array Int32Array Uint32Array Uint8Array
DataView Intl JSON Map Math Number Object Promise RegExp Set String WeakMap WeakRef WeakSet isFinite isNaN parseFloat parseInt decodeURIComponent
encodeURIComponent unescape atob btoa caches console crypto fetch history localStorage location matchMedia navigator performance screen
sessionStorage addEventListener removeEventListener setInterval setTimeout clearInterval clearTimeout requestAnimationFrame cancelAnimationFrame
requestIdleCallback cancelIdleCallback getComputedStyle Blob CSS CSSStyleSheet CompressionStream DecompressionStream CustomEvent DOMException
DOMParser Event File HTMLInputElement Image IntersectionObserver KeyboardEvent MouseEvent MutationObserver NodeFilter ResizeObserver Response
ShadowRoot Storage TextDecoder TextEncoder URL URLSearchParams XMLSerializer""".split())
# after one of these a line goes on, so a `function` on the next one is a value and declares nothing
GOES_ON = {"typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else", "try", "finally"}


class Unread(Exception):
    """A script the reader cannot follow: no door of it can be held."""


class Door:
    """What a door says, or what is true of a file: names offered, {file: {name: is it set here}}, {(file, name): why};
    and through the shared name: names hung there, {file: names asked}."""

    def __init__(self):
        self.offers, self.uses, self.set_by = set(), {}, {}
        self.hangs, self.asks = set(), {}


class State:
    """What lies on the object a script keeps its state on: {field: who puts it}, {field: who reads it}, and the places that cannot be read from the code."""

    def __init__(self, name):
        self.name, self.put, self.read, self.unseen = name, {}, {}, []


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
            out.append('%s: its door has a line that is none of "offers:", "uses <file>:", "set by <file>:" and the two "on PORTAL": %s' % (where, line))
    seen = set()
    for row in rows:
        kind, of, rest = LINE.fullmatch(row).groups()
        if kind.startswith("offers") != (of is None):
            out.append("%s: its door has a line that names %s: %s" % (where, "a file and may not" if of else "no file", row))
            continue
        if (kind, of) in seen and kind != "set by":
            out.append("%s: its door has two lines %s" % (where, " ".join(x for x in (kind, of) if x)))
        seen.add((kind, of))
        why = ""
        if kind == "set by":
            rest, _, why = (x.strip() for x in rest.partition("Why:"))
            rest = rest.rstrip(".")
        if kind.startswith("offers") and rest == "nothing":
            continue
        if kind.endswith(SHARED):
            held = door.hangs if of is None else door.asks.setdefault(of, set())
            for name in (x.strip() for x in rest.split(",")):
                if not PATH.fullmatch(name):
                    out.append("%s: its door has a name that cannot be read in the line %s: %r" % (where, " ".join(x for x in (kind, of) if x), name))
                elif name in held:
                    out.append("%s: its door names %s twice under %s" % (where, name, " ".join(x for x in (kind, of) if x)))
                held.add(name)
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


def _ended(toks):
    """The tokens with every line ended that a `function` on the next line ends without a semicolon: the reader of the page builder
    (engine/build/shrink.py) takes such a function for a value, and its name would be declared nowhere."""
    out = []
    for t in toks:
        if t.k == "id" and t.v == "function" and out and (t.nl or out[-1].k == "mark" and out[-1].nl):
            a = next((x for x in reversed(out) if x.k != "mark"), t)
            if a.k in ("num", "str", "re") or (a.k == "id" and a is not t and a.v not in GOES_ON) or (a.k == "p" and a.v in ("]", "++", "--")):
                out.append(shrink.Tok("p", ";", False, ""))
        out.append(t)
    return out


def true(script, names, texts, state=None, through=None, ways=()):
    """What each file of a joined script really offers, uses and sets: ({file: Door}, {name: the files that declare it for others},
    what lies on the object `state` names, None without one, {file: the names no file declares}, {name: the files that hang it on the
    shared name `through`, more than one}, the places where that name cannot be followed)."""
    toks, own = [], []
    for f in names:
        try:
            some = _ended(shrink.tokens(lean.js(texts[f]))[:-1])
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
    declared, doors, homes, nowhere = set(), dict((f, Door()) for f in names), {}, {}
    todo = [top]
    while todo:
        s = todo.pop()
        todo += s.kids
        for name, places in s.names.items():
            declared.update(id(t) for t in places)
            homes[(id(s), name)] = sorted(set(own[at[id(t)]] for t in places), key=names.index)
    many = dict((name, of) for (_, name), of in homes.items() if len(of) > 1)
    on = {}                         # {a scope that declares the state's name: the places where it is named}
    for t, s in refs:
        while s is not None and t.v not in s.names:
            s = s.up
        i = at[id(t)]
        if s is None:
            if t.v not in BROWSER:
                nowhere.setdefault(own[i], set()).add(t.v)
            continue
        if t.v == state:
            on.setdefault(id(s), []).append(i)
        if id(t) in declared and not many.get(t.v):
            continue                # `var a = 1` in the file that declares it
        here, there = own[i], homes[(id(s), t.v)][0]
        if here == there:
            continue
        doors[there].offers.add(t.v)
        mine = doors[here].uses.setdefault(there, {})
        gives = _gives(toks, i)
        mine[t.v] = mine.get(t.v, False) or gives
        if gives:
            doors[there].set_by[(here, t.v)] = ""
    if state and not on:
        raise Unread("engine/scripts.json: %s keeps its state on %s, and no file of it declares that name" % (script, state))
    # a function may have a name of the same letters of its own: the state is the one most files name
    twice, lost, more = _through(through, toks, own, refs, names, texts, doors, ways) if through else ({}, [], [])
    lost += ["engine/scripts.json: stateBy names %s, and no file of %s goes that way" % (w, script) for w, got in zip(ways, more) if not got]
    held = _state(state, toks, own, max(on.values(), key=lambda places: len(set(own[i] for i in places))), texts, set().union(*(x or () for x in more))) if state else None
    return doors, many, held, nowhere, twice, lost


_OPENS, _SHUTS = ("(", "[", "{"), (")", "]", "}")
_GLOBAL = ("window", "globalThis", "self", "this")
# where a value ends, and what makes it one side of a choice or what a test before it lets through (`!a && PORTAL.x`)
_ENDS, _CHOICE = (",", ";", ")", "]", "}", ":", "||"), ("&&", "||", "?", ":")
_ASKS = {"typeof", "instanceof", "in", "new", "void", "delete", "this", "null", "true", "false"}


def _through(shared, toks, own, refs, names, texts, doors, ways=()):
    """What each file hangs on the page's shared name and asks of it, inside this script, written into its door:
    ({a name hung by several files: those files}, [a sentence on each place that cannot be followed], the places where the object
    the script keeps its state on is reached by one of these `ways`, each as its first and its last token, or None for one no file goes)."""
    def p(i, *signs):
        return 0 <= i < len(toks) and toks[i].k == "p" and toks[i].v in signs

    at = dict((id(t), i) for i, t in enumerate(toks))
    whose, said, roots = {}, set(), []      # {the place of a name: the scope that declares it}; where a name is declared; where the shared name begins
    for t, s in refs:
        while s is not None and t.v not in s.names:
            s = s.up
        whose[at[id(t)]] = s and (id(s), t.v)
        if s and any(t is x for x in s.names[t.v]):
            said.add(at[id(t)])
    for i, t in enumerate(toks):
        if t.k == "id" and t.v == shared:
            if p(i - 1, ".", "?."):
                if toks[i - 2].k == "id" and toks[i - 2].v in _GLOBAL and not p(i - 3, ".", "?."):
                    roots.append((i - 2, i))
            elif whose.get(i, 0) is None:
                roots.append((i, i))

    def steps(end):
        """The path after a place, and where it ends."""
        path = []
        while True:
            if p(end + 1, ".", "?.") and toks[end + 2].k == "id":
                path.append(toks[end + 2].v)
                end += 2
            elif p(end + 1, "[") and toks[end + 2].k == "str" and p(end + 3, "]"):
                path.append(toks[end + 2].v[1:-1])
                end += 3
            else:
                return path, end

    def shut(i):
        """Where the bracket that opens here is shut."""
        depth = 1
        while depth:
            i += 1
            depth += 1 if p(i, *_OPENS) else -1 if p(i, *_SHUTS) else 0
        return i

    def goes_to(first, end=None):
        """Where the value goes that begins at `first` and ends at `end`: the name that takes it, "on" where it is handed on whole, None where
        it is only looked at. Without an end it is a whole giving, `window.PORTAL = window.PORTAL || {}`, whose value goes on as any other."""
        given = end is None
        if not (given or p(end + 1, *_ENDS) or toks[end + 1].k == "end" or toks[end + 1].nl and toks[end + 1].k == "id"):
            return None             # a test (`PORTAL.y ? a : b`), a call, or a field of it
        i, near = first - 1, True   # near: nothing stands between this sign and the value, so what is done here is done to the value itself
        if toks[i].k == "id" and toks[i].v == "in":      # `for (k in PORTAL.y)` walks over it, `"k" in PORTAL.y` only looks
            i -= 2 if toks[i - 2].k == "id" and toks[i - 2].v == "var" else 1
            return "on" if p(i - 1, "(") and toks[i - 2].k == "id" and toks[i - 2].v == "for" else None
        while i >= 0:
            t = toks[i]
            if p(i, "="):
                if p(i - 2, ".", "?."):
                    return None if toks[i - 1].v == shared else "on"      # `window.PORTAL = window.PORTAL || {}`: the giving is followed by itself
                return whose.get(i - 1) or (None if toks[i - 1].v == shared else "on")
            if p(i, "("):
                if toks[i - 1].k == "id" and toks[i - 1].v not in shrink.WORDS or p(i - 1, *_SHUTS):
                    return "on"     # what a function is handed
                if toks[i - 1].k == "id" and toks[i - 1].v in ("if", "while"):
                    return None
                after = shut(i) + 1
                if p(after, ".", "?.", "[", "("):
                    return "on"     # `(PORTAL.y || {}).z`
                if not (p(after, *_ENDS) or toks[after].k == "end" or toks[after].nl and toks[after].k == "id"):
                    return None
                i, near = i - 1, True
            elif p(i, *_CHOICE):
                i, near = i - 1, False
            elif near:
                if t.k == "id" and t.v in ("return", "throw", "case"):
                    return "on"
                if t.k == "p" and t.v not in (",", ";", "[", "{", "}", ")") or t.k == "id" and t.v in _ASKS:
                    return None     # compared, turned round, reckoned with, asked for its kind
                return None if given and not p(i, ",", "[") else "on"      # a line of its own
            elif p(i, *_SHUTS):     # what a test before it holds: `f(x) && PORTAL.y`
                if toks[i + 1].k == "id" and not toks[i + 1].v in ("in", "instanceof"):
                    return None if given else "on"
                depth = 1
                while depth:
                    i -= 1
                    depth += 1 if p(i, *_SHUTS) else -1 if p(i, *_OPENS) else 0
                i -= 1
            elif p(i, ",", ";", "[", "{") or t.k == "id" and t.v in shrink.WORDS and t.v not in _ASKS:
                return None if given and not p(i, ",", "[") and t.v not in ("return", "throw", "case") else "on"
            else:
                i -= 1
        return None

    found, starts, stands, todo = [], [], {}, [(first, end, ()) for first, end in roots]
    by = {}                         # {a declared name: the places where it is named}
    for i, w in whose.items():
        if w and i not in said:
            by.setdefault(w, []).append(i)
    while todo:
        first, start, base = todo.pop()
        more, end = steps(start)
        path = base + tuple(more)
        to = goes_to(first) if p(end + 1, "=") else None if _gives(toks, first, end) else goes_to(first, end)
        found.append((first, end, path, to))
        starts.append((first, start, base))
        if isinstance(to, tuple) and path not in stands.setdefault(to, set()):
            stands[to].add(path)
            todo += [(i, i, path) for i in by.get(to, ()) if not p(i + 1, "=")]
    hung, lost = {}, set()
    for first, end, path, to in found:
        if path and _gives(toks, first, end):
            hung.setdefault(".".join(path), set()).add(own[first])
        elif not path and (to == "on" or p(end + 1, "[", "(") or p(end + 1, "=") and p(end + 2, "{") and not p(end + 3, "}")):
            lost.add(first)
    sure = dict((n, sorted(files, key=names.index)) for n, files in hung.items())

    def ask(name, f):
        if f not in sure[name]:
            doors[sure[name][0]].hangs.add(name)
            doors[f].asks.setdefault(sure[name][0], set()).add(name)

    def home(path):
        return next((n for n in (".".join(path[:k]) for k in range(len(path), 0, -1)) if n in sure), None)
    for first, end, path, to in found:
        f = own[first]
        name = home(path[:-1] if _gives(toks, first, end) else path)     # who hangs a name under another needs that one
        if name:
            ask(name, f)
        if to == "on" or p(end + 1, "["):                               # handed on whole, or any of it: all that hangs under it
            for n in sure:
                if path and n.startswith(".".join(path) + "."):
                    ask(n, f)

    def reached(way):
        """Every place where a file is at the state by this way, `PORTAL.kpiLive` or `PORTAL.kpiLiveOf()`, or by a second name for it."""
        out, call = set(), way.endswith("()")
        to_it = tuple(way[len(shared) + 1:-2 if call else None].split("."))
        for (first, end, path, to), (_, at_, base) in zip(found, starts):
            if path[:len(to_it)] != to_it or len(base) > len(to_it):
                continue
            for _ in to_it[len(base):]:
                at_ += 2 if p(at_ + 1, ".", "?.") else 3
            if call:
                if not (p(at_ + 1, "(") and p(at_ + 2, ")")):
                    continue        # hung there, or asked whether it is there
                at_ += 2
                to = goes_to(first, at_)
                if isinstance(to, tuple):
                    out.update((i, i) for i in by.get(to, ()))
            out.add((first, at_))
        return out or None
    said_ = ["%s, line %d: %s is handed on whole, and what is asked of it there cannot be read" % (own[i], _line(texts[own[i]], toks, own, i), shared) for i in sorted(lost)]
    return dict((n, files) for n, files in sure.items() if len(files) > 1), said_, [reached(w) for w in ways]


def _state(name, toks, own, places, texts, more):
    """`more`: the places where the same object is reached another way, each as its first and its last token."""
    out = State(name)
    firsts = set(first for first, _ in more)

    def p(i, *signs):
        return toks[i].k == "p" and toks[i].v in signs

    def note(where, field, f):
        where.setdefault(field, set()).add(f)
    for first, i in sorted(set((i, i) for i in places) | more):
        f = own[first]
        if p(i + 1, ".", "?."):
            field, end = toks[i + 2].v, i + 2
        elif p(i + 1, "[") and toks[i + 2].k == "str" and p(i + 3, "]"):
            field, end = toks[i + 2].v[1:-1], i + 3
        elif p(i + 1, "=") and p(i + 2, "{"):       # `var E = { mode: ..., sel: [] }`: its first fields
            depth, j = 1, i + 3
            while depth:
                if depth == 1 and p(j - 1, "{", ",") and toks[j].k in ("id", "str"):
                    note(out.put, toks[j].v.strip("\"'"), f)
                depth += 1 if p(j, "{", "(", "[") else -1 if p(j, "}", ")", "]") else 0
                j += 1
            continue
        elif p(i + 1, "&&", "?") or p(i + 1, ";", ",") and toks[i - 1].k == "id" and toks[i - 1].v == "var":
            continue                # asked whether it is there, or only declared
        elif p(i + 1, "=") and i + 2 in firsts or p(first - 1, "=") and first in firsts and p(i + 1, ",", ";"):
            continue                # `var LIVE = PORTAL.kpiLiveOf()`: the same object by another way, and both are read
        else:
            out.unseen.append((f, _line(texts[f], toks, own, first), "a field whose name is put together" if p(i + 1, "[") else "%s handed on or given whole" % name))
            continue
        if _gives(toks, first, end):
            note(out.put, field, f)
        if not p(end + 1, "="):     # `+=` and `++` read it too, and to take a field away (`delete`) is to know of it
            note(out.read, field, f)
    return out


def _line(text, toks, own, i):
    """The line of its file a token stands on: the reader sees the script without its notes, so the lines are counted again."""
    first = i
    while first and own[first - 1] == own[i]:
        first -= 1
    nth = sum((t.ws + t.v).count("\n") for t in toks[first:i]) + toks[i].ws.count("\n")
    lines = text.split("\n")
    low, high = 1, len(lines)
    while low < high:               # the shortest beginning of the file that already gives that line
        mid = (low + high) // 2
        some = lean.js("\n".join(lines[:mid]))
        low, high = (low, mid) if some and some.count("\n") >= nth else (mid + 1, high)
    return low


def _gives(toks, i, end=None):
    """Whether the name at this place (or a field of it, whose last token is `end`) is given another value there."""
    before, after = toks[i - 1], toks[(end or i) + 1]
    if after.k == "p" and (after.v in GIVES or (after.v in ("++", "--") and not after.nl)):
        return True
    if before.k == "p" and before.v in ("++", "--") and not (after.k == "p" and after.v in (".", "[", "(", "?.")):
        return True
    return after.k == "id" and after.v == "in" and before.k == "p" and before.v == "(" and toks[i - 2].k == "id" and toks[i - 2].v == "for"


_READ = {}


def states():
    """{a joined script: the object it keeps its state on}, as the one list names it."""
    return dict((r["file"], r["state"]) for r in one.rows(one.load()) if "state" in r)


def ways_to():
    """{a joined script: the other ways by which its files reach the object it keeps its state on}, as the one list names them."""
    return dict((r["file"], tuple(r["stateBy"])) for r in one.rows(one.load()) if "stateBy" in r)


def throughs():
    """{a joined script: the shared name its files speak to each other through}, as the one list names it."""
    return dict((r["file"], r["through"]) for r in one.rows(one.load()) if "through" in r)


def listed():
    """The files the one list says have a door."""
    return set(r["file"] for r in one.rows(one.load()) if r.get("door"))


def known():
    """The names no file declares that are known old faults: {(file, name): the step that mends it}."""
    return dict(((r["in"], r["name"]), r["why"]) for r in one.load().get("nobodyDeclares", ()))


def with_doors(files):
    """The one list's text with every one of these files said to have a door. Nothing is written."""
    text, have = one.LIST.read_text(encoding="utf-8"), listed()
    for f in files:
        if f not in have:
            text, n = re.subn(r'("file":\s*"%s")' % re.escape(f), r'\1, "door": true', text)
            if n != 1:
                raise Unread("engine/scripts.json: %s stands in %d rows, and one is asked for to say that it has a door. Nothing is written" % (f, n))
    return text


def list_of(script):
    return ROOT / "engine" / ("state-%s.txt" % one.folder(script).replace("/", "-"))


def list_text(script, names, held):
    """The made list of what lies on the state of a script."""
    def short(files):
        return ", ".join(posixpath.relpath(f, one.folder(script)) for f in sorted(files, key=names.index)) or "nobody"
    fields = sorted(set(held.put) | set(held.read), key=lambda n: (n.lower(), n))
    none = set()
    many = sum(len(held.put.get(n, none)) > 1 for n in fields)
    touched = sum(len(held.put.get(n, none) | held.read.get(n, none)) > 1 for n in fields)
    out = ["# Made by `python3 -m engine.doors --write`, never changed by hand.",
           "# What lies on %s, the object every file of templates/%s is handed: each field, who puts it there, who reads it or takes it away." % (held.name, script),
           "# %d fields, %d of them touched by more than one file, %d put by several." % (len(fields), touched, many)]
    for n in fields:
        put = held.put.get(n, none)
        out.append("%s | put by %s%s | read by %s" % (n, "several: " if len(put) > 1 else "", short(put) if put else "not seen", short(held.read.get(n, none))))
    out += ["not seen: %s, line %d: %s" % x for x in held.unseen]
    return "\n".join(out) + "\n"


def look(script, names):
    """One joined script: ({file: its door as written, None without one}, what lies on its state, the sentences on what does not agree)."""
    texts = dict((f, (TEMPLATES / f).read_text(encoding="utf-8")) for f in names)
    state, through, had = states().get(script), throughs().get(script), listed() & set(names)
    old = set(x for x in known() if x[0] in names)
    ways = ways_to().get(script, ())
    key = (state, through, ways, had, old) + tuple(texts.items())
    if _READ.get(script, (None,))[0] != key:      # kept for the run: a check builds more than once
        _READ[script] = (key, _look(script, names, texts, state, through, ways, had, old))
    return _READ[script][1]


def _look(script, names, texts, state, through, ways, had, old):
    short = dict((f, posixpath.relpath(f, one.folder(script))) for f in names)
    out, written = [], {}
    for f in names:
        body = cut(texts[f])[0]
        written[f], bad = said(body, f) if body is not None else (None, [])
        out += bad
        if len(re.findall(r"/\* DOOR\b", texts[f])) > (body is not None):
            out.append("%s has a door that does not stand at its very top, or two doors" % f)
        if f in had and body is None:
            out.append("%s has a door by the one list (engine/scripts.json, `door`), and none can be read at its top: "
                       "python3 -m engine.doors --write %s" % (f, f))
        if f not in had and body is not None:
            out.append("%s has a door, and its row in the one list (engine/scripts.json) does not say so: python3 -m engine.doors --write %s" % (f, f))
    if not any(written.values()) and not state and not through and not had and not old:
        return written, None, out
    if ways and not (state and through):
        return written, None, out + ["engine/scripts.json: %s has other ways to its state (`stateBy`), and not both `state` and `through`" % script]
    if through not in (None, SHARED):
        return written, None, out + ["engine/scripts.json: %s speaks through %s, and a door knows %s alone" % (script, through, SHARED)]
    try:
        real, many, held, nowhere, twice, lost = true(script, names, texts, state, through, ways)
    except Unread as e:
        return written, None, out + [str(e)]
    of = dict((s, f) for f, s in short.items())
    if held and not held.unseen:    # where a place is not seen, a field may be put there: the list says so
        for n in sorted(set(held.read) - set(held.put)):
            out += ["%s reads %s.%s, which no file of %s puts there" % (f, state, n, script) for f in names if f in held.read[n]]
    for name, files in sorted(many.items()):
        if any(written[f] for f in files):
            out.append("%s is declared by %s: one name, one file" % (name, " and by ".join(files)))
    out += lost
    for name, files in sorted(twice.items()):
        out.append("%s is hung on %s by %s: one name, one file" % (name, SHARED, " and by ".join(files)))
    for f, n in sorted(old):
        if n not in nowhere.get(f, ()):
            out.append("engine/scripts.json: nobodyDeclares names %s of %s, and that is so no longer: the line goes out" % (n, f))
    for f in names:
        out += ["%s uses %s, which no file of %s declares and which is not the browser's own (BROWSER in engine/doors.py)" % (f, n, script) for n in sorted(nowhere.get(f, ())) if (f, n) not in old]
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
        for there, used in sorted(is_.asks.items(), key=lambda x: names.index(x[0])):
            for name in sorted(used):
                if written[there] and name not in written[there].hangs:
                    out.append("%s asks for %s.%s of %s, and the door of %s does not offer it (offers on %s)" % (f, SHARED, name, there, there, SHARED))
                if door and name not in door.asks.get(short[there], ()):
                    out.append("%s asks for %s.%s of %s, and its door does not list it (uses on %s %s)" % (f, SHARED, name, there, SHARED, short[there]))
        if not door:
            continue
        if not through and (door.hangs or door.asks):
            out.append("the door of %s speaks of %s, and the one list does not say that %s speaks through it (engine/scripts.json, `through`)" % (f, SHARED, script))
            continue
        out += ["the door of %s offers %s.%s, which this file does not hang there for another file" % (f, SHARED, n) for n in sorted(door.hangs - is_.hangs)]
        for s, used in sorted(door.asks.items()):
            if s not in of or of[s] == f:
                out.append("the door of %s names %s, which is no other file of %s" % (f, s, script))
                continue
            out += ["the door of %s lists %s.%s of %s, which it does not ask for from there" % (f, SHARED, n, of[s]) for n in sorted(used - is_.asks.get(of[s], set()))]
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
    return written, held, out


def text_of(door, f, names, script, old=None, indent="", through=None):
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
    if through:
        out.append(fold("offers on %s: " % through + (", ".join(sorted(door.hangs, key=by)) or "nothing")))
    for g in sorted(door.uses, key=order):
        # a name and its "(set)" are never parted by the end of a line
        out.append(fold("uses %s: " % short(g) + ", ".join(n + ("\0(set)" if door.uses[g][n] else "") for n in sorted(door.uses[g], key=by))).replace("\0", " "))
    for g in sorted(door.asks, key=order):
        out.append(fold("uses on %s %s: " % (through, short(g)) + ", ".join(sorted(door.asks[g], key=by))))
    for g, n in sorted(door.set_by, key=lambda x: (order(x[0]), by(x[1]))):
        out.append(fold("set by %s: %s. Why: %s" % (short(g), n, why.get((short(g), n), ""))).rstrip())
    return "\n".join(out + [indent + "*/"]) + "\n"


def put(files):
    """Writes the doors of these files as their scripts are today: [(the file, whether it changed)]. Each script is read once,
    and all is worked out before the first file is written: a door is never left without its word in the one list."""
    sets, out = one.joined(), []
    for f in files:
        if not any(f in names for names in sets.values()):
            raise Unread("%s is no file of a joined script (engine/scripts.json)" % f)
    for script, names in sets.items():
        mine = [f for f in names if f in files]
        if not mine:
            continue
        texts = dict((n, (TEMPLATES / n).read_text(encoding="utf-8")) for n in names)
        through = throughs().get(script)
        real = true(script, names, texts, None, through)[0]
        for f in mine:
            body, rest = cut(texts[f])
            indent = re.match(r"[^\S\n]*", rest).group(0)
            new = text_of(real[f], f, names, script, said(body, f)[0] if body is not None else None, indent, through) + rest
            out.append((f, new if new != texts[f] else None))
    text = with_doors(files)
    for f, new in out:
        if new:
            write(TEMPLATES / f, new)
    if text != one.LIST.read_text(encoding="utf-8"):
        write(one.LIST, text)
    return [(f, bool(new)) for f, new in out]


def put_lists():
    """Writes the made lists that are not what their scripts give: [the file]."""
    out = []
    for script, names in one.joined().items():
        held = look(script, names)[1]
        if held and (not list_of(script).exists() or list_of(script).read_text(encoding="utf-8") != list_text(script, names, held)):
            write(list_of(script), list_text(script, names, held))
            out.append(list_of(script).relative_to(ROOT).as_posix())
    return out


def every():
    """Every joined script looked at: [(its name, its files, those with a door, the sentences)]."""
    out = []
    for script, names in one.joined().items():
        written, held, bad = look(script, names)
        p = list_of(script)
        if held and (not p.exists() or p.read_text(encoding="utf-8") != list_text(script, names, held)):
            bad = bad + ["%s is not what the script gives: python3 -m engine.doors --write" % p.relative_to(ROOT).as_posix()]
        out.append((script, names, [f for f in names if written[f]], bad))
    return out


def left():
    """The known old faults of files that are no part of a joined script any more: their line has to go or to change."""
    parts = set(f for names in one.joined().values() for f in names)
    return ["engine/scripts.json: nobodyDeclares names %s, which is no file of a joined script" % f for f, _ in sorted(known()) if f not in parts]


def faults():
    return [b for _, _, _, bad in every() for b in bad] + left()


def hold():
    """Stops the build where a door is not true."""
    out = faults()
    if out:
        raise SystemExit("The doors of the joined scripts (engine/doors.py):\n  " + "\n  ".join(out))


def main(argv):
    if argv[:1] == ["--write"]:
        try:
            for f, changed in put(argv[1:]):
                print(("written: " if changed else "as it was: ") + "templates/" + f)
            for f in put_lists():
                print("written: " + f)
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
    if found:
        bad += left()
        for (f, n), why in sorted(known().items()):
            print("known: %s uses %s, which nobody declares (%s)" % (f, n, why))
    print("  " + "\n  ".join(bad) if bad else "Every door says what its file offers and uses.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
