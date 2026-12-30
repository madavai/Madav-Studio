import sys; sys.argv = [sys.argv[0]] + sys.argv[1:]; KEEP = sys.argv[1:]; import pathlib
src2 = open(pathlib.Path(__file__).parent / "cut2.py").read(); exec(src2[:src2.index("# ---- row 8")])
# ---- row 7
L = read("versdiff.js"); a = next(i for i, x in enumerate(L) if x.startswith("  var P = PORTAL, V = P.versions, NAMES")); b = next(i for i, x in enumerate(L) if x.startswith("  // ---- in words, as pieces"))
body = L[a:b]; assert body[-1] == "  }"; C = "cutVersdiffTwoStatesSheet"
cut = list(body); cut[0] = cut[0].replace("var P = PORTAL, V = P.versions, NAMES", "var NAMES", 1)
t = "\n".join(cut)
def put(a, b, n=1):
    global t; assert t.count(a) == n, (a, t.count(a)); t = t.replace(a, b)
put("function own(c) { return P.sources.ownKey(c); }", "function own(c, P) { return P.sources.ownKey(c); }")
put("function frame(d) {", "function frame(d, P) {"); put("function span(b) { var A = P.formula.addr;", "function span(b, P) { var A = P.formula.addr;")
put("function looks(was, now, M, from) {", "function looks(was, now, M, from, P) {"); put("function compare(was, now, slices) {", "function compare(was, now, slices, P) {")
put("A = frame(was), B = frame(now)", "A = frame(was, P), B = frame(now, P)", 2); put("L = looks(was, now, M, from), top", "L = looks(was, now, M, from, P), top")
put("concat(bx.map(span), ", "concat(bx.map(function (z) { return span(z, P); }), ")
put("list(d.calc).map(own)", "list(d.calc).map(function (z) { return own(z, P); })")
t = re.sub(r"(?<![\w.])own\((x|c|o)\)", r"own(\1, P)", t).replace("function own(c, P, P)", "function own(c, P)")
cutlines = t.split("\n"); V = {"V.match": "match", "V.rowKey": "rowKey", "V.formula": "ownFormula", "V.changed": "changedRows", "V.sorted": "sortedWay", "V.inOrder": "inOrder"}
v = "  var V = { match: {0}.matchHeads, rowKey: {0}.rowKey, formula: {0}.ownFormula, changed: {0}.changedRows, sorted: {0}.sortedWay, inOrder: {0}.inOrder };"
hang = "  SHARED_NAME.%s = { diffCompare: compare, diffLooks: looks };" % C
make("versdiff-two-states-sheet.js", "versdiff.js", "two states of a sheet compared", ["  var V = SHARED_NAME.versions;"] + cutlines, hang)
print(len(re.findall(r"\bP\b", t)), "uses of P;", sorted(set(re.findall(r"\bP\.\w+(?:\.\w+)*", t))), sorted(set(re.findall(r"\bS\.\w+(?:\.\w+)*", t))), "V.match with", re.findall(r"V\.match\([^)]*\)", t))
open(pathlib.Path(__file__).parent / "versdiff-body.txt", "w").write(t)
if "write" in KEEP:
    L[a:b] = ["  // two states are compared in versdiff-two-states-sheet.js (step 39), reached through the bridge; what the data sources and the formulas know is asked here, each time",
      "  var P = PORTAL, V = P.versions, ASK = {",
      "    sources: { ownKey: function (c) { return P.sources.ownKey(c); }, rowsOf: function (d) { return P.sources.rowsOf(d); }, headAt: function (d) { return P.sources.headAt(d); }, rowsAt: function (d) { return P.sources.rowsAt(d); },",
      "      labelled: function (l) { return P.sources.labelled(l); }, look: { clean: function (l, keys) { return P.sources.look.clean(l, keys); } }, renamed: function (d) { return P.sources.renamed(d); },",
      "      cells: function (d, o) { return P.sources.cells(d, o); }, laidOver: function (k) { return P.sources.laidOver(k); }, formula: function (d, key) { return P.sources.formula(d, key); } },",
      "    formula: { addr: function (r, c) { return P.formula.addr(r, c); }, spoken: function (t) { return P.formula.spoken(t); } } };",
      "  function looks(was, now, M, from) { return PORTAL.%s.diffLooks(was, now, M, from, ASK); }" % C,
      "  function compare(was, now, slices) { return PORTAL.%s.diffCompare(was, now, slices, ASK); }" % C]
    write("versdiff.js", L); print("row 7 written")
