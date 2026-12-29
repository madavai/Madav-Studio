"""The reader of tools/move.mjs: what stands in a stretch of an old script, and what it shares with the rest of its script.

It reads as the doors do (old-studio/engine/doors.py, by its own reader of names), so a stretch and its door never disagree. It writes
nothing. It runs in old-studio/ and is handed, as JSON, the texts of one script in their order:

    {"files": [[<what it is>, <its text>], ...]}      "piece": the stretch, or its several places;  "rest": the file it stands in;  "other"

It answers what is true, and decides nothing: which of it is refused, tools/move.mjs says.
"""
import json
import sys

from engine import doors
from engine.build import lean, shrink

OPENS, SHUTS = ("(", "[", "{"), (")", "]", "}")
# calls that answer the same whenever they are made, and touch nothing
PURE = {"Object.keys", "Object.freeze", "Date.UTC", "String.fromCharCode"}
# after one of these signs, or before one, a statement is not at its end
ON = {",", ".", "?.", "?", ":", "=", "+", "-", "*", "/", "%", "&&", "||", "??", "&", "|", "^", "<", ">", "<=", ">=", "==", "===", "!=", "!==", "(", "[", "+=", "-="}


def read(files):
    toks, own = [], []
    for i, (what, text) in enumerate(files):
        some = doors._ended(shrink.tokens(lean.js(text))[:-1])
        if some:
            some[0].nl = True
        toks += some
        own += [i] * len(some)
    toks.append(shrink.Tok("end", "", True, ""))
    own.append(len(files))
    top, refs = shrink._read(toks)
    kind = [f[0] for f in files] + ["end"]
    at = dict((id(t), i) for i, t in enumerate(toks))

    def p(i, *signs):
        return 0 <= i < len(toks) and toks[i].k == "p" and toks[i].v in signs

    # the brackets open before each token, whether a mark of a downloaded file (/*app<*/) is open there, and each bracket's other end
    stack, opened, ends, cut, marked = [], [], {}, False, []
    for i, t in enumerate(toks):
        opened.append(tuple(stack))
        marked.append(cut)
        if t.k == "mark":
            cut = t.v == lean.KEEP[0]
        elif p(i, *OPENS):
            stack.append(i)
        elif p(i, *SHUTS):
            ends[stack.pop()] = i

    # each name: the scope that declares it, and the files that do
    homes, scopes, where = {}, [top], {}
    while scopes:
        s = scopes.pop()
        scopes += s.kids
        for name, places in s.names.items():
            homes[(id(s), name)] = set(own[at[id(t)]] for t in places)
            for t in places:
                where[at[id(t)]] = (id(s), name)
    whose = {}
    for t, s in refs:
        while s is not None and t.v not in s.names:
            s = s.up
        whose[at[id(t)]] = (id(s), t.v) if s is not None else None

    mine = [i for i in range(len(toks) - 1) if kind[own[i]] == "piece"]
    out = {"problems": [], "offers": [], "uses": [], "gives": [], "given": [], "twice": [], "odd": [], "dynamic": [], "hangs": []}
    if not mine:
        out["problems"].append("holds no line of code")
        return out
    # whole statements, all in the same function
    runs, base = [], opened[mine[0]]
    for i in mine:
        if runs and runs[-1][1] == i:
            runs[-1][1] = i + 1
        else:
            runs.append([i, i + 1])
    for a, b in runs:
        first, last, before, after = toks[a], toks[b - 1], toks[a - 1] if a else None, toks[b]
        if opened[a] != base:
            out["problems"].append("lies in several functions")
        elif opened[b] != base or any(opened[i][:len(base)] != base for i in range(a, b)):
            out["problems"].append("begins or ends inside a function or a list")
        elif before is not None and not (before.k == "mark" or p(a - 1, ";", "{", "}")) or first.k == "p" and first.v not in ("(", "[", "{") or first.k == "id" and first.v in ("else", "catch", "finally"):
            out["problems"].append("begins in the middle of a statement (at `%s`)" % first.v)
        elif not (last.k == "mark" or p(b - 1, ";", "}")) or after.k == "p" and after.v in ON or after.k == "id" and after.v in ("else", "catch", "finally", "in", "instanceof"):
            out["problems"].append("ends in the middle of a statement (at `%s`)" % last.v)
    if any(toks[i].k == "mark" for i in mine):
        out["problems"].append("holds a mark of what a downloaded file leaves out (%s or %s)" % lean.KEEP)
    if base and not p(base[-1], "{"):
        out["problems"].append("lies inside brackets, not in a function")
    if out["problems"]:
        return out
    # is the function it stands in still open where its own file ends, or open already where that file begins?
    rest = [i for i in range(len(toks) - 1) if kind[own[i]] in ("rest", "piece")]
    foot, head = rest[-1] + 1, rest[0]
    out["openAfter"], out["openBefore"] = opened[foot] == base, opened[head] == base
    out["markedHere"], out["markedAfter"], out["markedBefore"] = marked[mine[0]], marked[foot], marked[head]
    wrap = base[-1] if base else None
    out["strict"] = wrap is not None and toks[wrap + 1].v[1:-1] == "use strict" or bool(toks) and toks[0].v[1:-1] == "use strict"
    out["deep"] = len(base)

    def statements(lo, hi):
        """The statements at the piece's own depth between two places, each as its first token and the one after its last."""
        found, i = [], lo
        while i < hi:
            if toks[i].k == "mark" or p(i, ";"):
                i += 1
                continue
            j = i
            if toks[i].k == "id" and toks[i].v == "function":
                while not p(j, "{"):
                    j = ends[j] + 1 if p(j, "(") else j + 1
                j = ends[j] + 1
            else:
                while j < hi and not p(j, ";"):
                    if j > i and toks[j].nl and toks[j].k == "id" and toks[j].v not in ("in", "instanceof") and (toks[j - 1].k in ("num", "str", "re") or toks[j - 1].k == "id" and toks[j - 1].v not in doors.GOES_ON or p(j - 1, *SHUTS)):
                        break
                    if p(j, *SHUTS) and j not in ends.values():
                        break
                    if p(j, *SHUTS) and opened[j] == base:
                        break       # the end of the function itself
                    j = ends[j] + 1 if p(j, *OPENS) and ends[j] < hi else j + 1
            found.append((i, max(j, i + 1)))
            i = max(j, i + 1)
        return found

    def loads(lo, hi):
        """The tokens of a statement that run as the script loads: all but the bodies of its functions."""
        i = lo
        while i < hi:
            if toks[i].k == "id" and toks[i].v == "function" and not p(i - 1, ".", "?."):
                while not p(i, "{"):
                    i = ends[i] + 1 if p(i, "(") else i + 1
                i = ends[i] + 1
                if p(i, "(", ".") or p(i, ")") and p(i + 1, "(", "."):
                    yield i, True   # a function that runs at once
                continue
            yield i, False
            i += 1

    def still(s):
        """Whether a statement only says what something is: a function, a value, a field given. It calls nothing, so when it runs does not matter."""
        lo, hi = s
        if toks[lo].k == "id" and toks[lo].v == "function":
            return True
        if toks[lo].k != "id" or toks[lo].v in shrink.WORDS and toks[lo].v != "var":
            return toks[lo].k == "str" and hi - lo == 1
        for i, runs_ in loads(lo, hi):
            if runs_ or toks[i].k == "id" and toks[i].v in ("new", "delete", "throw", "this", "arguments") and not p(i - 1, ".", "?.") and not p(i + 1, ":"):
                return False
            if p(i, "++", "--"):
                return False
            if p(i, "(") and (toks[i - 1].k in ("id", "str") and toks[i - 1].v not in shrink.WORDS or p(i - 1, *SHUTS)):
                name = "".join(t.v for t in toks[i - 3:i])
                if not (name in PURE and not p(i - 4, ".")) and not (toks[i - 1].v == "split" and p(i - 2, ".") and toks[i - 3].k == "str"):
                    return False
        return True

    def names_at_load(some):
        return set(i for lo, hi in some for i, _ in loads(lo, hi) if toks[i].k == "id" and not (toks[lo].v == "function" and i == lo + 1))

    parts = [s for a, b in runs for s in statements(a, b)]
    functions = dict((toks[lo + 1].v, 1) for lo, _ in parts if toks[lo].k == "id" and toks[lo].v == "function")
    piece = set(mine)
    held = dict((where[i], i) for i in mine if i in where and opened[i] == base)      # what the stretch declares in the function it stands in
    # what it offers, uses, gives and is given
    offers, uses = {}, {}
    for i, w in sorted(whose.items()):
        name = toks[i].v
        if w in held:
            if i not in piece:
                offers.setdefault(name, []).append(i)
            if doors._gives(toks, i) and where.get(i) != w:
                out["given"].append({"name": name, "outside": i not in piece})
        elif i in piece and w is not None and not any(toks_i in piece for toks_i in [x for x, y in where.items() if y == w]):
            uses.setdefault(name, set()).update(homes[w])
            if doors._gives(toks, i):
                out["gives"].append(name)
    for w in held:
        if any(kind[f] != "piece" for f in homes[w]):
            out["twice"].append({"name": w[1], "files": sorted(f for f in homes[w] if kind[f] != "piece")})
    for name, places in sorted(offers.items()):
        out["offers"].append({"name": name, "function": name in functions, "files": sorted(set(own[i] for i in places))})
        for i in places:
            before, after = toks[i - 1], toks[i + 1]
            if before.k == "id" and before.v == "new" or name in functions and p(i + 1, ".", "?.", "[") and toks[i + 2].v not in ("call", "apply", "bind"):
                out["odd"].append({"name": name, "how": "made with `new`" if before.v == "new" else "asked for a field of its own (`%s%s%s`)" % (name, after.v, toks[i + 2].v)})
    out["uses"] = [{"name": n, "files": sorted(f)} for n, f in sorted(uses.items())]
    # what it hangs as it loads, and a name put together while the page runs
    second = {}
    for i in where:
        if p(i + 1, "="):
            j, some = i + 2, []
            while not (p(j, ",", ";") or toks[j].k == "end") and len(some) < 40:
                some.append(toks[j])
                j += 1
            if any(t.v == "PORTAL" for t in some) and all(t.k in ("id", "str") or t.v in "(){}.=||&&?:!==" for t in some) and not any(a.k == "id" and a.v not in shrink.WORDS and b.v == "(" for a, b in zip(some, some[1:])):
                k = max(x for x, t in enumerate(some) if t.v == "PORTAL")
                path = []
                while k + 2 < len(some) and some[k + 1].v == "." and some[k + 2].k == "id":
                    path.append(some[k + 2].v)
                    k += 2
                second[where[i]] = path
    for i in mine:
        if not (toks[i].k == "id" and (toks[i].v == "PORTAL" or whose.get(i) in second)) or p(i - 1, ".", "?.") and toks[i].v != "PORTAL":
            continue
        j = i
        while p(j + 1, ".", "?.") and toks[j + 2].k == "id":
            j += 2
        if p(j + 1, "[") and not (toks[j + 2].k == "str" and p(j + 3, "]")):
            path = ([] if toks[i].v == "PORTAL" else second[whose[i]]) + [toks[k].v for k in range(i + 2, j + 1, 2)]
            out["dynamic"].append({"text": "".join(t.v for t in toks[i:min(j + 12, ends[j + 1] + 1)]), "under": ".".join(path), "given": p(ends[j + 1] + 1, "=")})
    for lo, hi in parts:
        for i, _ in loads(lo, hi):
            if p(i - 1, ".") and toks[i].k == "id" and p(i + 1, "="):
                out["hangs"].append(toks[i].v)
    # may it stand behind the rest of its file, or before it, and nothing notice?
    after = [s for lo, hi in spans(kind, own, mine[0], len(toks) - 1, base, opened) for s in statements(lo, hi)]
    before = [s for lo, hi in spans(kind, own, 0, mine[-1], base, opened) for s in statements(lo, hi)]
    only = len(functions) == len(parts)
    calm = all(still(s) for s in parts)

    def named(some):
        return any(whose.get(i) in held and toks[i].v not in functions or p(i - 1, ".") and toks[i].v in out["hangs"] for i in names_at_load(some))
    asks = any(whose.get(i) is not None and whose[i] not in held and any(kind[f] == "rest" for f in homes[whose[i]]) for i in names_at_load(parts))
    out["calm"], out["only"] = calm, only
    out["behind"] = only or calm and all(still(s) for s in after) and not named(after)
    out["ahead"] = only or calm and all(still(s) for s in before) and not named(before) and not asks
    return out


def spans(kind, own, lo, hi, base, opened):
    """The runs of the rest of its file between two places, at the depth of the piece."""
    found, i = [], lo
    while i < hi:
        if kind[own[i]] == "rest" and opened[i] == base:
            j = i
            while j < hi and kind[own[j]] == "rest" and opened[j][:len(base)] == base:
                j += 1
            found.append((i, j))
            i = j
        else:
            i += 1
    return found


if __name__ == "__main__":
    try:
        print(json.dumps(read(json.load(sys.stdin)["files"])))
    except shrink.Unknown as e:
        print(json.dumps({"problems": ["cannot be followed by the reader of the doors (%s)" % e]}))
