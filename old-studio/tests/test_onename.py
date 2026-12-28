"""No name given twice in one scope of a script (step WK-A, the walk's fault A1; decision 10040: functions of a script joined from parts;
step FM1, F556: any name, a `var` and a function's own parts too, in every script).

The five largest scripts are folders of parts, joined as they are (engine/parts.py). Many parts share one closure, so a function
declared in one part and again, by the same name, in another takes the first one's place without a word: both callers then get the
later one. That is how "Edit the figures in Data Factory" left a chart's three dots: `figsOf(key)` of widgets/window.js was replaced
by `figsOf(it)` of widgets/handon.js.

A `var` does the same: `WHOLE` of templates/formula.js was a list of functions, and 500 lines on a pattern, so the list was never
found and SUMPRODUCT walked its columns again for every cell (F560).

The rule is read from the script's own text, scope by scope: a name given twice in the body of one function (or at the top of the
script), by `function name(`, by `var` (in a loop and in a block too: a `var` belongs to the whole function) or as a part the
function is handed, fails; the same name in a function inside another is a name of its own there (`tableRules` of
templates/cells.js) and is no fault. A function written as a value (`var a = function name() {}`, `x(function name() {})`) names
nothing outside itself and is not counted. `let`, `const` and `class` need no rule here: the browser refuses a script that gives
one twice in a block, and in two blocks they are two names."""
import re
import unittest

from engine import parts
from engine.paths import TEMPLATES

WORD = re.compile(r"[A-Za-z_$][\w$]*")
NUMBER = re.compile(r"\.?\d[\w.]*")
# after one of these words a slash begins a pattern, never a division
BEFORE_PATTERN = {"return", "typeof", "case", "in", "of", "delete", "void", "throw", "new", "else", "do", "instanceof", "yield", "await"}
# a round bracket after one of these is followed by a block, never by a function's body
BLOCKS = {"if", "for", "while", "switch", "catch", "with"}
# `function name(` after one of these (or at the very start) is a declaration: it names the function in the scope it stands in
DECLARES = {None, ";", "{", "}", ")", "else"}
# A pair another step is mending at this moment may be named here with that step, so that one mend is made in one place: (the script,
# the name) -> the step. It held the pair of A1 itself until step OP1-2a gave `figsOf(it)` of widgets/handon.js its own name. An entry
# whose pair is no longer there fails the check: nothing waits here longer than it must, and nothing is added without its step.
WAITS = {}
# before `function` these carry an expression on: what follows names nothing outside itself, also at the start of a line
CARRIES = set("=(,:?+-*/%&|!<>[~^.") | {"=>"}
CARRY_WORDS = {"return", "typeof", "new", "void", "delete", "throw", "in", "of", "instanceof", "yield", "await", "case", "do"}
# at the start of a line these go on with the line before it: a `var` statement with no semicolon has not ended there
GOES_ON = set("=(,:?+-*/%&|!<>[^.);]}") | {"=>", "in", "of", "instanceof"}
OPEN, SHUT = set("([{"), set(")]}")


def tokens(text):
    """The script as (kind, text, line): words, numbers, signs; "str" for a text, a pattern and each piece of a text in backticks.
    Notes are left out. What stands in `${ }` of a text in backticks is read as script, between round brackets of its own."""
    out, i, n, line = [], 0, len(text), 1
    ticks = []          # the depth of curly brackets at which each open `${` ends
    depth = 0

    def last():
        return out[-1] if out else None

    def tick(i, line):          # from inside a text in backticks to its end or to its next `${`: where it stops, the line there, whether script follows
        while i < n:
            c = text[i]
            if c == "\\":
                i += 2
                continue
            if c == "`":
                return i + 1, line, False
            if c == "$" and text[i + 1:i + 2] == "{":
                return i + 2, line, True
            if c == "\n":
                line += 1
            i += 1
        return i, line, False

    while i < n:
        c = text[i]
        if c == "\n":
            line += 1
            i += 1
        elif c in " \t\r":
            i += 1
        elif c == "/" and text[i + 1:i + 2] == "/":
            j = text.find("\n", i)
            i = n if j < 0 else j
        elif c == "/" and text[i + 1:i + 2] == "*":
            j = text.find("*/", i + 2)
            j = n if j < 0 else j + 2
            line += text.count("\n", i, j)
            i = j
        elif c in "\"'":
            j = i + 1
            while j < n and text[j] != c:
                j += 2 if text[j] == "\\" else 1
            out.append(("str", "", line))
            line += text.count("\n", i, j)
            i = j + 1
        elif c == "`":
            out.append(("str", "", line))
            i, line, script = tick(i + 1, line)
            if script:
                ticks.append(depth)
                out.append(("sign", "(", line))
        elif c == "/":
            p = last()
            pattern = p is None or p[0] == "sign" and p[1] not in (")", "]", "}") or p[0] == "word" and p[1] in BEFORE_PATTERN
            if not pattern:
                out.append(("sign", "/", line))
                i += 1
                continue
            j, group = i + 1, False
            while j < n and (text[j] != "/" or group) and text[j] != "\n":
                if text[j] == "\\":
                    j += 1
                elif text[j] == "[":
                    group = True
                elif text[j] == "]":
                    group = False
                j += 1
            j += 1
            while j < n and text[j].isalpha():
                j += 1
            out.append(("str", "", line))
            i = j
        elif WORD.match(text, i):
            m = WORD.match(text, i)
            out.append(("word", m.group(0), line))
            i = m.end()
        elif c.isdigit() or c == "." and text[i + 1:i + 2].isdigit():
            m = NUMBER.match(text, i)
            out.append(("num", m.group(0), line))
            i = m.end()
        elif c == "}" and ticks and ticks[-1] == depth:
            ticks.pop()
            out.append(("sign", ")", line))
            out.append(("str", "", line))
            i, line, script = tick(i + 1, line)
            if script:
                ticks.append(depth)
                out.append(("sign", "(", line))
        else:
            if c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
            if c == "=" and text[i + 1:i + 2] == ">":
                out.append(("sign", "=>", line))
                i += 2
            else:
                out.append(("sign", c, line))
                i += 1
    return out


def past(T, k, ends):
    """The place of the first token from k on that is one of `ends` outside every bracket opened since, or that shuts a bracket opened before."""
    deep = 0
    while k < len(T):
        kind, t, _ = T[k]
        if kind == "sign":
            if not deep and (t in ends or t in SHUT):
                return k
            deep += 1 if t in OPEN else -1 if t in SHUT else 0
        k += 1
    return k


def given(T, k):
    """The names one part of a list gives, from its first token on: `a`, `a = 1`, `...a`, `{ a, b: c, d = 1 }`, `[a, , b]` -> [(name, line)]."""
    while k < len(T) and T[k][:2] == ("sign", "."):
        k += 1
    if k >= len(T):
        return []
    kind, t, line = T[k]
    if kind == "word":
        return [(t, line)]
    out = []
    if kind == "sign" and t in "{[":
        k += 1
        while k < len(T) and T[k][1] not in ("}", "]"):
            if T[k][:2] == ("sign", ","):
                k += 1
                continue
            end = past(T, k, {","})
            colon = past(T, k, {",", ":", "="}) if t == "{" else end
            out += given(T, colon + 1 if colon < end and T[colon][1] == ":" else k)
            k = end
    return out


def listed(T, k):
    """The names a function is handed: what stands between its round brackets, from the token after the first on."""
    out = []
    while k < len(T) and T[k][:2] != ("sign", ")"):
        out += given(T, k)
        k = past(T, k, {","})
        if k < len(T) and T[k][1] == ",":
            k += 1
    return out


def twice(text):
    """Every name given a second time in the scope it stands in: (name, the first one's line, the later one's line)."""
    T = tokens(text)
    found = []
    scopes = [{}]           # a function's body each, the script's own first: name -> line
    curly = []              # each open curly bracket: True where it is a function's body
    rounds = []             # each open round bracket: the token before it, and its own place
    closed = None           # the token before the round bracket that has just closed
    handed = 0              # and the place of the first token after that bracket
    deep = 0                # how many brackets of any kind are open
    says = []               # each `var` statement not yet ended: [the brackets open round it, whether a name comes next]

    def name(word, line):
        if word in scopes[-1]:
            found.append((word, scopes[-1][word], line))
        scopes[-1][word] = line

    for k, (kind, t, line) in enumerate(T):
        before = T[k - 1] if k else None
        while says and deep < says[-1][0]:
            says.pop()
        if says and deep == says[-1][0]:
            ended = kind == "sign" and (t == ";" or t in SHUT) or kind == "word" and t in ("in", "of")
            broken = before[2] < line and t not in GOES_ON and kind != "str" and not (before[1] in CARRIES if before[0] == "sign" else before[1] in CARRY_WORDS or before[1] == "var")
            if says[-1][1]:
                for word, at in given(T, k):
                    name(word, at)
                says[-1][1] = False
            elif ended or broken:
                says.pop()
            elif kind == "sign" and t == ",":
                says[-1][1] = True
        if kind == "sign" and t in OPEN:
            deep += 1
        elif kind == "sign" and t in SHUT:
            deep -= 1
        if kind == "word" and t == "var" and not (before and before[:2] == ("sign", ".")) and k + 1 < len(T) and (T[k + 1][0] == "word" or T[k + 1][1] in ("{", "[")):
            says.append([deep, True])
        elif kind == "word" and t == "function":
            j, at = k + 1, k - 1
            if j < len(T) and T[j][0] == "sign" and T[j][1] == "*":              # function* name: a generator is declared as any function
                j += 1
            if at >= 0 and T[at][0] == "word" and T[at][1] == "async" and T[at][2] == line:      # async function name
                at -= 1
            before = T[at] if at >= 0 else None
            named = T[j] if j < len(T) else None
            # a declaration: after what ends a statement, or first on its line after a line that carries nothing on (no semicolon written)
            starts = before is None or before[0] != "str" and before[1] in DECLARES or (
                before[2] < T[at + 1][2] and not (before[0] == "sign" and before[1] in CARRIES) and not (before[0] == "word" and before[1] in CARRY_WORDS))
            if named and named[0] == "word" and starts:
                name(named[1], line)
        elif kind == "sign" and t == "(":
            rounds.append((before, k + 1))
        elif kind == "sign" and t == ")":
            closed, handed = rounds.pop() if rounds else (None, k)
            continue
        elif kind == "sign" and t == "{":
            arrow = bool(before) and before[:2] == ("sign", "=>")
            body = arrow or bool(before) and before[:2] == ("sign", ")") and not (closed and closed[0] == "word" and closed[1] in BLOCKS)
            curly.append(body)
            if body:
                scopes.append({})
                one = T[k - 2] if arrow and k > 1 else None
                for word, at in [(one[1], one[2])] if one and one[0] == "word" else listed(T, handed):
                    name(word, at)
        elif kind == "sign" and t == "}":
            if curly and curly.pop() and len(scopes) > 1:
                scopes.pop()
    return found


def every():
    """Every script of the page: those joined from parts, and each file of templates/ that is no part of one."""
    joined = parts.scripts()
    inside = {(parts.folder(s) / p).resolve() for s in joined for p in parts.names(s)}
    return joined + sorted(p.relative_to(TEMPLATES).as_posix() for p in TEMPLATES.rglob("*.js") if p.resolve() not in inside)


def where(name, line):
    """The part a line of a joined script stands in, and its line there; of a script of one file its line."""
    for p in parts.names(name) if name in parts.scripts() else []:
        n = (parts.folder(name) / p).read_text(encoding="utf-8").count("\n")
        if line <= n:
            return "%s line %d" % (p, line)
        line -= n
    return "line %d" % line


class OneName(unittest.TestCase):
    def test_the_reader_tells_a_scope_from_the_one_around_it(self):
        self.assertEqual(twice("(function () {\n  function a() {}\n  function b() {}\n  function a(x) {}\n})();"), [("a", 2, 4)])
        self.assertEqual(twice("function a() {}\nfunction own() {\n  function a() {}\n}\n"), [], "a scope inside another has names of its own")
        self.assertEqual(twice("function a() {}\nvar b = function a() {}; x(function a() {}); var o = { k: function a() {} };"), [], "a function as a value names nothing outside")
        self.assertEqual(twice("function a() {}\nif (x) { function a() {} }"), [("a", 1, 2)], "a block is no scope of a function")
        self.assertEqual(twice("function a() {}\nvar f = (x) => { function a() {} };\nvar o = { m() { function a() {} } };"), [])
        self.assertEqual(twice("var s = 'function a() {} function a() {}', r = /function a\\(\\) {}[/]/g; // function a() {}\nfunction a() {}\n/* function a() {} */"), [])
        self.assertEqual(twice("var t = `x ${ y ? `function a() {}` : '}' } function a() {}`;\nfunction a() { return 1 / 2 / 3; }\nfunction a() {}"), [("a", 2, 3)])
        self.assertEqual(twice("function a() {}\nasync function a() {}"), [("a", 1, 2)], "an async function is declared as any other")
        self.assertEqual(twice("function* a() {}\nasync function* a() {}\nvar g = function* a() {};"), [("a", 1, 2)], "a generator too")
        self.assertEqual(twice("var x = 1\nfunction a() {}\nvar y = 'so'\nfunction a() {}\nb()\nfunction a() {}"), [("a", 2, 4), ("a", 4, 6)], "a line that ends without a semicolon ends its statement")
        self.assertEqual(twice("function a() {}\nvar f =\n  function a() {};\nrun(\n  function a() {},\n  function a() {});\nreturn\nasync function a() {}"), [], "a value written on the next line names nothing outside")

    def test_the_reader_sees_a_name_given_by_var_and_by_a_function_s_parts(self):
        two = "(function () {\n  var DEEP = 200, WHOLE = { SUMPRODUCT: 1, LOOKUP: 1 };\n  function ask(x) { return WHOLE[x.n]; }\n  var MARK = /_xl/gi, WHOLE = /(^|[^A-Z,;])[A-Z]{1,3}:/;\n})();"
        self.assertEqual(twice(two), [("WHOLE", 2, 4)], "the pair of F560 as it stood")
        self.assertEqual(twice("var a = 1;\nfunction a() {}"), [("a", 1, 2)], "a var and a function are one kind of name")
        self.assertEqual(twice("var a;\nvar b = f(a, function (x, y) { var c, a; }), c = [1, a], d = { a: 1, b: 2 }, e = `${ a, b }`;"), [], "what stands in a value gives no name")
        self.assertEqual(twice("var a = 1,\n  b = a\n    + 2,\n  a = 3"), [("a", 1, 4)], "a statement of several lines")
        self.assertEqual(twice("var a = 1\na = 2, b = 3\nvar b = 4"), [], "a line that ends without a semicolon ends its statement")
        self.assertEqual(twice("function f() { for (var i = 0; i < 2; i++) g(i);\n  for (var i in o) g(i); }"), [("i", 1, 2)], "a var of a loop belongs to the whole function")
        self.assertEqual(twice("function f(a, b) {\n  if (b) { var a = 1; }\n}\nvar g = (c, { d, e: [h] } = {}, ...i) => {\n  var d, h, i, e; };\nvar j = c => { var c; };"), [("a", 1, 2), ("d", 4, 5), ("h", 4, 5), ("i", 4, 5), ("c", 6, 6)], "a part a function is handed is a name of its own")
        self.assertEqual(twice("var { a, b: c, d = 1 } = o, [e, , g] = l;\nvar b, a, c, e;"), [("a", 1, 2), ("c", 1, 2), ("e", 1, 2)], "names taken out of a value")
        self.assertEqual(twice("var a = o.var, b = { var: 1, function: 2 };\nif (a) { let x = 1; } else { let x = 2; }\ntry { a(); } catch (e) { b(e); }\ntry { a(); } catch (e) { b(e); }"), [], "a key named var, a let in each of two blocks, a caught fault each")

    def test_what_is_named_as_waiting_still_waits(self):
        def over(waits):
            """The entries whose pair is no longer there."""
            return [k for k in waits if k[1] not in [x[0] for x in twice(parts.read(k[0]))]]
        for (name, fn), step in WAITS.items():
            self.assertTrue(step and name in every(), "a pair waits for a step that is named")
        self.assertEqual(over(WAITS), [], "these no longer wait: take them out of WAITS")
        a1 = ("views/lib/widgets.js", "figsOf")
        self.assertEqual(over({a1: "step OP1-2a"}), [a1], "the pair of A1 is mended: named as waiting again, it fails here")

    def test_no_name_of_a_script_takes_the_place_of_another(self):
        self.assertEqual(parts.scripts(), ["canvas.js", "editor.js", "present.js", "shell.js", "views/lib/widgets.js"], "a new script in parts is held here too: it is read by itself")
        scripts = every()
        self.assertTrue({"canvas.js", "shell.js", "blocks.js", "views/home.js", "sources.js"} <= set(scripts) and "formula.js" not in scripts, "each script once: the formulas are a part of the canvas")
        off = ["templates/%s: %s is given twice in one scope (%s and %s)" % (name[:-3], fn, where(name, first), where(name, later))
               for name in scripts for fn, first, later in twice(parts.read(name)) if (name, fn) not in WAITS]
        self.assertFalse(off, "the later one takes the place of the first without a word: give one a name of its own\n" + "\n".join(off))


if __name__ == "__main__":
    unittest.main()
