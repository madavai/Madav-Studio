import sys, pathlib, re
WRITE = "write" in sys.argv; here = pathlib.Path(__file__).parent
T = pathlib.Path("/home/user/Madav-Studio/old-studio/templates"); src = open(here / "cut1.py").read(); exec(src[src.index("HEAD = "):src.index("# row 6")])
L = read("sources.js") if not (here / "sources.before.js").exists() else open(here / "sources.before.js", encoding="utf-8").read().split("\n")
if not (here / "sources.before.js").exists(): (here / "sources.before.js").write_text("\n".join(L), encoding="utf-8", newline="\n")
def at(s, after=0): n = [i for i, x in enumerate(L) if i >= after and x.startswith(s)]; assert n, s; return n[0]
def end(i):
    j = i
    while L[j] != "  }": j += 1
    return j + 1
A = (at("  // ---- the reader's own columns and the links, in words"), end(at("  function links(d, at) {")))
B = (at("  // two lists of words set side by side"), at("  function editedSaid(n)") + 1)
C = (at("  //   brief(d) -> { rows, by, figs"), end(at("  function healthOf(v) {")))
assert [A[0] + 1, A[1], B[0] + 1, B[1], C[0] + 1, C[1]] == [406, 515, 600, 779, 1388, 1446] or print("lines", A[0] + 1, A[1], B[0] + 1, B[1], C[0] + 1, C[1])
a, b, c = ([*L[x:y]] for x, y in (A, B, C))
# perLaid writes into the record it is handed: it stays
p0 = next(i for i, x in enumerate(a) if x.startswith("  // a look laid on a record: the acts of the look")); p1 = next(i for i, x in enumerate(a) if i > p0 and x == "  }") + 1; perLaid = a[p0:p1]; assert "function perLaid(" in "".join(perLaid); a[p0:p1] = []
t = "\n".join(a + ["  // ---- what a save of the sheet changed, its headings, and an answer that fills several cells"] + b + ["  // ---- a short summary of a source, and its health"] + c)
def put(x, y):
    global t; assert t.count(x) == 1, (x, t.count(x)); t = t.replace(x, y)
put("var IN = P.ingest && P.ingest.page, own = chosen", "var IN = ask.page(), own = chosen"); put("return !!IN && IN.rated(", "return !!IN && ask.rated(")
put("return P.names && !!P.names.sign(c.map[v]); })", "return ask.signed(c.map[v]); })"); put("return P.ingest && P.ingest.page && P.ingest.page.namesAt ? P.ingest.page.namesAt(t.slice(0, 25)) : 0;", "return ask.namesAt(t.slice(0, 25));")
put(", F = P.formula, w, out = [], fa = []; if", ", w, out = [], fa = []; if"); put("!Array.isArray(k.fm) || !F || !F.wide) return null;", "!Array.isArray(k.fm) || !ask.wides()) return null;"); put("!F.wide(q[2])", "!ask.wide(q[2])"); put("F.before(q[2])", "ask.before(q[2])")
put("P.formula.colAZ(n++)", "ask.colAZ(n++)"); put("P.inserts.first(", "ask.first("); put("var DR = P.datarules, L = P.ledger; if (!DR ||", "var DR = ask.datarules(); if (!DR ||"); put("return (L && L.once ? L.once(d.rows, \"checks:\" + JSON.stringify([checks, d.calc || 0]), f) : f()).issues;", "return ask.once(d.rows, \"checks:\" + JSON.stringify([checks, d.calc || 0]), f).issues;")
put("var DR = P.datarules; if (!DR || !d", "var DR = ask.datarules(); if (!DR || !d")
code = "\n".join(re.sub(r"\s//.*$", "", x) for x in t.split("\n") if not x.strip().startswith("//")); assert not re.search(r"(?<![\w.])P\.", code), re.findall(r".{20}(?<![\w.])P\.\w+", code)
for n in ("ownKey", "keyNow", "renamed", "fmStands", "perKept", "written"): t = "\n".join(x if x.strip().startswith("//") else re.sub(r"(?<![\w.\"'`])%s\(" % n, "ask.%s(" % n, x.split("      // ")[0]) + ("      // " + x.split("      // ", 1)[1] if "      // " in x else "") for x in t.split("\n"))
OFF = "ranges chosen hand perOf perMade handKind isRate ratio divided derive links beside alike edits labelled piled piledSaid PILED PILED_ADD PILED_DOWN twins anewHolds twinsSaid headLow rowsAt headAt laidOver fillsKept refilled sameFormula headFirst headRow headless editsKept editsSaid edited KEEP_MINE replaceSaid editedSaid brief briefOf rowsOf issuesOf health healthOf".split()
for n in OFF: assert re.search(r"(function %s\(|var %s = )" % (n, n), t), n
helpers = [L[at("  function holds(o, k)")], L[at("  function text(v, n)")], L[at("  function isCut(v)")], L[at("  var TOTS = ")]]
body = ["  function sourcesRules(ask) {"] + ["  " + x for x in helpers + t.split("\n")] + ["    return { %s };" % ", ".join("%s: %s" % (n, n) for n in OFF), "  }"]
N = "cutSourcesColumnsChangesHeadings"
make("sources-columns-changes-headings.js", "sources.js", "own columns, changes, headings, health", body, "  SHARED_NAME.%s = { sourcesRules: sourcesRules };" % N)
if WRITE:
    new = ["  // these rules stand in sources-columns-changes-headings.js (step 39), reached through the bridge; what they need of this file and of the page is handed to them, and asked each time",
      "  var RULES = P.%s.sourcesRules({" % N,
      "    ownKey: ownKey, keyNow: keyNow, renamed: renamed, fmStands: fmStands, perKept: perKept, written: written,",
      "    page: function () { return !!(P.ingest && P.ingest.page); }, rated: function (name, o) { return P.ingest.page.rated(name, o); }, signed: function (t) { return P.names && !!P.names.sign(t); },",
      "    namesAt: function (l) { return P.ingest && P.ingest.page && P.ingest.page.namesAt ? P.ingest.page.namesAt(l) : 0; }, wides: function () { return !!(P.formula && P.formula.wide); }, wide: function (t) { return P.formula.wide(t); },",
      "    before: function (t) { return P.formula.before(t); }, colAZ: function (n) { return P.formula.colAZ(n); }, first: function (l, n) { return P.inserts.first(l, n); }, once: function (rows, key, f) { return P.ledger && P.ledger.once ? P.ledger.once(rows, key, f) : f(); },",
      "    datarules: function () { return P.datarules ? { check: P.datarules.check, clean: P.datarules.clean, health: P.datarules.health } : null; }",
      "  });"]
    line = "  var " + ", ".join("%s = RULES.%s" % (n, n) for n in OFF) + ";"
    M = L[:A[0]] + new + [line] + perLaid + L[A[1]:B[0]] + L[B[1]:C[0]] + L[C[1]:]
    write("sources.js", M)
print("cut", len(L), "->", sum(1 for _ in read("sources.js")))
