"""The page's code shrunk, never scrambled (step PF10, the owner's choice "Shrink, no eval").

After `lean.js` has taken the notes out, a script is shrunk by fixed rules, standard library only, so the same input always gives
the same text: the spaces between words and signs that need none go, and a name a function declares inside itself (a `var`, a
parameter, a function, a `catch`) is written shorter. A name at a script's top (the page's globals), a property, a key and every
name another script or the page asks for are left exactly as they are: only what no one outside the function can see is renamed.
A script this reader cannot follow wholly (syntax it does not know) is written with its spaces taken out alone, or as it came.
The downloaded files carry the scripts as the page has them, so every file is shrunk by this, with no `eval` and no scramble.
"""

import re

from .lean import KEEP

# the words of the language: never a name to rename, never a new name
WORDS = set("""break case catch class const continue debugger default delete do else enum export extends false finally for function
if implements import in instanceof interface let new null package private protected public return static super switch this throw
true try typeof var void while with arguments""".split())
# names a downloaded file writes over the scripts' text (`viewParts` in templates/shell/views.js turns PORTAL into VW)
NEVER = {"PORTAL", "VW", "window", "document", "self", "top", "name", "event", "status", "length"}

_BEFORE_REGEX = {"return", "typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else"}
_PUNCT = sorted(""">>>= ... === !== **= <<= >>= >>> ?. ?? => == != <= >= && || ++ -- += -= *= /= %= &= |= ^= << >> ** { } ( ) [ ] ; , < > + - * / % & | ^ ! ~ ? : = . @ #""".split(),
                key=len, reverse=True)
_ID = re.compile(r"[A-Za-z_$\u00c0-\uffff][\w$\u00c0-\uffff]*")
_NUM = re.compile(r"0[xX][0-9a-fA-F_]+n?|0[oO][0-7_]+n?|0[bB][01_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?n?")
_WS = re.compile(r"[ \t\r\n\u00a0\ufeff\u2028\u2029]+")
_PUN = re.compile("|".join(re.escape(p) for p in _PUNCT))
_IDCH = re.compile(r"[\w$\u00c0-\uffff\\]")


class Unknown(Exception):
    """Syntax this reader does not follow: the script is not renamed."""


class Tok:
    __slots__ = ("k", "v", "nl", "ws", "new")

    def __init__(self, k, v, nl, ws):
        self.k, self.v, self.nl, self.ws, self.new = k, v, nl, ws, None


def tokens(text):
    """The script as tokens: (kind, text), each with whether a line break stood before it and the space before it."""
    out, i, n, nl, ws = [], 0, len(text), False, ""
    prev = None                                   # the last token, to tell a regular expression from a division
    while i < n:
        m = _WS.match(text, i)
        if m:
            ws += m.group(0)
            nl = nl or bool(re.search(r"[\n\r\u2028\u2029]", m.group(0)))
            i = m.end()
            continue
        c = text[i]
        if text.startswith("/*", i):
            end = text.find("*/", i + 2)
            if end < 0:
                raise Unknown("comment")
            v = text[i:end + 2]
            if v not in KEEP:
                raise Unknown("a note left")
            out.append(Tok("mark", v, nl, ws))
            nl, ws, i = False, "", end + 2
            continue
        if text.startswith("//", i):
            raise Unknown("a note left")
        if c in "\"'":
            j = i + 1
            while j < n and text[j] != c:
                if text[j] == "\n":
                    raise Unknown("string")
                j += 2 if text[j] == "\\" else 1
            tok = Tok("str", text[i:j + 1], nl, ws)
            i = j + 1
        elif c == "`":
            j = i + 1
            while j < n and text[j] != "`":
                if text.startswith("${", j):
                    raise Unknown("template")
                j += 2 if text[j] == "\\" else 1
            tok = Tok("str", text[i:j + 1], nl, ws)
            i = j + 1
        elif c == "/" and _regex_may(prev):
            j, cls = i + 1, False
            while j < n:
                ch = text[j]
                if ch == "\\":
                    j += 2
                    continue
                if ch == "\n":
                    raise Unknown("regex")
                if ch == "[":
                    cls = True
                elif ch == "]":
                    cls = False
                elif ch == "/" and not cls:
                    break
                j += 1
            j += 1
            while j < n and (text[j].isalnum() or text[j] in "_$"):
                j += 1
            tok = Tok("re", text[i:j], nl, ws)
            i = j
        else:
            m = _NUM.match(text, i) if (c.isdigit() or (c == "." and i + 1 < n and text[i + 1].isdigit())) else None
            if m:
                tok = Tok("num", m.group(0), nl, ws)
            else:
                m = _ID.match(text, i)
                if m:
                    tok = Tok("id", m.group(0), nl, ws)
                else:
                    if c == "\\":
                        raise Unknown("escaped name")
                    m = _PUN.match(text, i)
                    if not m:
                        raise Unknown("character %r" % c)
                    v = m.group(0)
                    if v == "?." and i + 2 < n and text[i + 2].isdigit():
                        v = "?"
                    tok = Tok("p", v, nl, ws)
            i += len(tok.v)
        out.append(tok)
        prev, nl, ws = tok, False, ""
    out.append(Tok("end", "", nl, ws))
    return out


def _regex_may(prev):
    if prev is None:
        return True
    if prev.k == "id":
        return prev.v in _BEFORE_REGEX
    if prev.k in ("num", "str", "re"):
        return False
    return prev.v not in (")", "]", "}")


class Scope:
    __slots__ = ("up", "fn", "names", "uses", "kids", "new", "taken")

    def __init__(self, up, fn):
        self.up, self.fn = up, fn                  # fn: a function's scope (a var lands here); else a catch's
        self.names, self.uses, self.kids, self.new, self.taken = {}, set(), [], {}, set()
        if up:
            up.kids.append(self)

    def home(self):
        s = self
        while not s.fn:
            s = s.up
        return s


class Frame:
    __slots__ = ("kind", "scope", "pop", "q", "key", "var")

    def __init__(self, kind, scope=None, pop=False):
        self.kind, self.scope, self.pop = kind, scope, pop      # kind: top, fn, block, obj, paren, params, catch, brack
        self.q = 0                                # open "?" of a condition here, waiting for their ":"
        self.key = kind == "obj"                  # the next token of an object is a key
        self.var = False                          # inside a `var` list at this depth: the next name after a comma is declared


_STMT_BEFORE = {";", "{", "}", ")", ":"}


def _read(toks):
    """Every name token marked: declared in a scope, used, or not a name at all (a property, a key, a label)."""
    top = Scope(None, True)
    frames = [Frame("top", top)]
    scope = top
    refs = []                                     # (token, scope where it stands)
    pend = None                                   # a function under way: ("name"|"params"|"body", its scope)
    catch_next = False
    decl_next = False                             # the next name is declared by `var` (or a comma of its list)
    n = len(toks)
    prev = None

    i = 0
    while i < n:
        t = toks[i]
        fr = frames[-1]
        if t.k in ("mark", "end"):
            i += 1
            continue
        if fr.var and t.nl and prev is not None and fr.kind != "obj":
            # a `var` list ends at a line break unless the line before or this one carries it on
            if not (prev.k == "p" and prev.v not in (")", "]", "}", "++", "--")) and not (t.k == "p" and t.v not in ("(", "[", "{", "++", "--", "!", "~")):
                fr.var = False
        if t.k == "id":
            v = t.v
            after = toks[i + 1]
            if prev is not None and prev.k == "p" and prev.v in (".", "?."):
                pass                                                        # a property
            elif fr.kind == "obj" and fr.key:
                if v in ("get", "set") and after.k in ("id", "str", "num") and toks[i + 2].k == "p" and toks[i + 2].v == "(":
                    pend = ("params", Scope(scope, True))
                    fr.key = False
                    i += 2
                    prev = toks[i - 1]
                    continue
                if after.k == "p" and after.v == ":":
                    pass                                                    # a key
                else:
                    raise Unknown("an object written short")
                fr.key = False
            elif v == "function":
                stmt = _statement_here(frames, prev)
                fs = Scope(scope, True)
                if after.k == "id":
                    if stmt:
                        _declare(scope.home(), after)
                        refs.append((after, scope))
                    else:
                        _declare(fs, after)
                    i += 1
                pend = ("params", fs)
            elif v == "catch":
                catch_next = True
            elif v == "var":
                fr.var = True
                prev = t
                i += 1
                decl_next = True
                continue
            elif v in ("let", "const", "class", "with", "eval", "import", "export", "yield", "await") and not (after.k == "p" and after.v == ":"):
                raise Unknown(v)
            elif v in ("break", "continue") and after.k == "id" and not after.nl:
                i += 2
                prev = after
                continue
            elif v in WORDS:
                if v == "in" and fr.var and fr.kind == "paren":
                    fr.var = False
            elif after.k == "p" and after.v == ":" and fr.kind in ("top", "fn", "block") and fr.q == 0 and _statement_here(frames, prev):
                raise Unknown("label")
            elif fr.kind == "params":
                _declare(fr.scope, t)
            elif fr.kind == "catch":
                _declare(fr.scope, t)
            elif decl_next:
                _declare(scope.home(), t)
                refs.append((t, scope))
            else:
                refs.append((t, scope))
            decl_next = False
            if fr.kind == "params" and not (after.k == "p" and after.v in (",", ")")):
                raise Unknown("parameters")
        elif t.k in ("str", "num") and fr.kind == "obj" and fr.key:
            fr.key = False                                                  # a key written as text or a figure
        elif t.k == "p":
            v = t.v
            if fr.kind == "obj" and fr.key and v not in ("}",):
                raise Unknown("an object's key")
            if v in ("{", "(", "["):
                if v == "(" and pend and pend[0] == "params":
                    frames.append(Frame("params", pend[1]))
                    pend = ("body", pend[1])
                elif v == "(" and catch_next:
                    cs = Scope(scope, False)
                    frames.append(Frame("catch", cs))
                    catch_next = False
                    pend = ("catchbody", cs)
                elif v == "{" and pend and pend[0] in ("body", "catchbody"):
                    frames.append(Frame("fn" if pend[0] == "body" else "block", pend[1], pop=True))
                    scope = pend[1]
                    pend = None
                elif v == "{":
                    frames.append(Frame("block" if _statement_here(frames, prev) else "obj"))
                else:
                    frames.append(Frame("paren" if v == "(" else "brack"))
            elif v in ("}", ")", "]"):
                if len(frames) < 2:
                    raise Unknown("unbalanced")
                f = frames.pop()
                if (v == "}") != (f.kind in ("fn", "block", "obj")):
                    raise Unknown("unbalanced")
                if f.pop:
                    scope = scope.up
            elif v in ("=>", "..."):
                raise Unknown(v)
            elif v == "?":
                fr.q += 1
            elif v == ":":
                if fr.q:
                    fr.q -= 1
                    t.new = ""                                               # mark: an expression follows
            elif v == ",":
                if fr.kind == "obj":
                    fr.key = True
                if fr.var:
                    decl_next = True
            elif v == ";":
                fr.var = False
                decl_next = False
            if fr.kind == "params" and v not in (",", "(", ")"):
                raise Unknown("parameters")
        prev = t
        i += 1
    if len(frames) != 1 or pend:
        raise Unknown("unbalanced")
    return top, refs


def _statement_here(frames, prev):
    fr = frames[-1]
    if fr.kind not in ("top", "fn", "block"):
        return False
    if prev is None:
        return True
    if prev.k == "p":
        if prev.v == ":":
            return prev.new is None                # a label's or a case's ":" (a condition's is marked)
        return prev.v in (";", "{", "}", ")")
    if prev.k == "id" and prev.v in ("else", "do", "try", "finally"):
        return True
    return False


def _declare(scope, t):
    scope.names.setdefault(t.v, []).append(t)


def _names():
    """Short names in a fixed order: a, b, ... Z, $, _, aa, ab, ..."""
    first = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_"
    rest = first + "0123456789"
    for c in first:
        yield c
    for c in first:
        for d in rest:
            yield c + d
    for c in first:
        for d in rest:
            for e in rest:
                yield c + d + e


_SHORT = [x for x in _names() if x not in WORDS]


def _rename(top, refs):
    free = set()
    # each use found its scope: the nearest that declares its name; uses of an outer name are noted on every scope between
    for t, s in refs:
        here = s
        while here is not None and t.v not in here.names:
            here = here.up
        if here is None or here is top:
            free.add(t.v)
            continue
        here.names[t.v].append(t)
        x = s
        while x is not here:
            x.uses.add((id(here), t.v))
            x = x.up
    keep = free | WORDS | NEVER | set(top.names)
    byid = {}

    def walk(s):
        byid[id(s)] = s
        for k in s.kids:
            walk(k)
    walk(top)

    def lay(s):
        if s is not top:
            # names this scope must not take: those of outer scopes it (or a scope inside it) uses
            no = set(keep)
            for sid, name in s.uses:
                no.add(byid[sid].new.get(name, name))
            order = sorted(s.names, key=lambda k: (-len(s.names[k]), k))
            it = iter(_SHORT)
            for name in order:
                if name in WORDS or name in NEVER:
                    s.new[name] = name
                    no.add(name)
                    continue
                for cand in it:
                    if cand not in no:
                        break
                s.new[name] = cand
                no.add(cand)
            for name, toks in s.names.items():
                for t in toks:
                    t.new = s.new[name]
        for k in s.kids:
            lay(k)
    lay(top)


def _pad(a, b):
    """Whether two tokens written side by side need a space between them."""
    x, y = a.new if (a.k == "id" and a.new) else a.v, b.new if (b.k == "id" and b.new) else b.v
    if not x or not y:
        return False
    if _IDCH.match(x[-1]) and _IDCH.match(y[0]):
        return True
    if (x[-1] == "+" and y[0] == "+") or (x[-1] == "-" and y[0] == "-"):
        return True
    if x[-1] == "/" and y[0] in "/*":
        return True
    if x[-1] == "<" and y[0] in "!/":
        return True
    if x.endswith("--") and y[0] == ">":
        return True
    if a.k == "num" and y[0] == "." and re.fullmatch(r"\d+", x):
        return True
    return False


_KEEP_LINE = {")", "]", "}", "++", "--"}


def _write(toks):
    out = []
    prev = None
    for t in toks:
        if t.k == "end":
            break
        text = t.new if (t.k == "id" and t.new) else t.v
        if prev is None:
            pass
        elif t.k == "mark" or prev.k == "mark":
            out.append("\n" if t.nl else (" " if t.ws else ""))     # what stands round a mark stands as it stood when the file cuts it out
        elif t.nl and (((prev.k in ("id", "num", "str", "re") or prev.v in _KEEP_LINE) and not (t.k == "p" and t.v in (")", "]", "}", ",", ";", ":", "?", "."))) or (t.k == "p" and t.v in ("++", "--"))):
            out.append("\n")                     # a line break the language may read as the end of a statement stays
        elif _pad(prev, t):
            out.append(" ")
        out.append(text)
        prev = t
    return "".join(out)


_DONE = {}


def js(text, rename=True):
    """The script shrunk; the same text when the reader cannot follow it (kept for the build's run: a check builds more than once)."""
    key = (text, rename)
    if key not in _DONE:
        if len(_DONE) > 400:
            _DONE.clear()
        _DONE[key] = _js(text, rename)
    return _DONE[key]


def _js(text, rename):
    try:
        toks = tokens(text)
    except Unknown:
        return text
    if rename:
        try:
            top, refs = _read(toks)
            _rename(top, refs)
        except Unknown:
            for t in toks:
                t.new = None
            return _write(toks)
    else:
        for t in toks:
            t.new = None
    return _write(toks)


def why(text):
    """Why a script is not renamed, or None (for the checks)."""
    try:
        toks = tokens(text)
        _read(toks)
    except Unknown as e:
        return str(e)
    return None
