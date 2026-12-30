# Rows 8 and 7: cut by hand in the program's own form, and the TypeScript made from the very same lines (types put in, nothing else).
import re, pathlib, sys
T = pathlib.Path("/home/user/Madav-Studio/old-studio/templates"); PART = pathlib.Path("/home/user/Madav-Studio/packages/ground-counting/src")
exec(open(pathlib.Path(__file__).parent / "cut1.py").read().split("# row 6")[0].split("T = pathlib")[0])
src = open(pathlib.Path(__file__).parent / "cut1.py").read(); exec(src[src.index("HEAD = "):src.index("# row 6")])
def typed(lines, puts, rename):
    t = "\n".join(x[2:] if x.startswith("  ") else x for x in lines)
    for a, b in puts: assert t.count(a) == 1, (a, t.count(a)); t = t.replace(a, b)
    for a, b in rename.items(): t = re.sub(r"(?<![\w$.\"'])%s(?=\()" % a, b, t)
    return t
# ---- row 8
L = read("versions.js"); a = next(i for i, x in enumerate(L) if x.startswith("  // ---- what a Save changed of the rows")); b = next(i for i, x in enumerate(L) if x.startswith("  function alike(")) + 1
body = L[a:b]; C = "cutVersionsRowsColumnsTwo"
hung = {"match": "matchHeads", "rowKey": "rowKey", "inOrder": "inOrder", "formula": "ownFormula", "sorted": "sortedWay", "changed": "changedRows", "alike": "alikeFaces"}
cut = list(body); one(cut, "function match(was, now) {", "function match(was, now, labelled) {"); one(cut, "var L = P.sources.labelled, a = ", "var L = labelled, a = ")
make("versions-rows-columns-two.js", "versions.js", "rows and columns of two states matched", cut, "  SHARED_NAME.%s = { %s };" % (C, ", ".join("%s: %s" % (v, k) for k, v in hung.items())))
code = [x for x in cut if not x.strip().startswith("//")]
notes = [x[2:] for x in cut[:5]]
ts = typed(code, [
  ("function match(was, now, labelled) {", "export function match(was: readonly unknown[], now: readonly unknown[], labelled: Labelled): Matched {"),
  ("at = {}, used = {}, m = { heads: [], cols: { in: 0, out: 0 }, renamed: 0 };", "at: Record<string, number> = {}, used: Record<number, 1> = {}, m: Matched = { heads: [], cols: { in: 0, out: 0 }, renamed: 0 };"),
  ("var left = []; b.forEach(function (t, j) { if (at[t] !== undefined) { m.heads.push([at[t], j]); used[at[t]] = 1; }", "var left: number[] = []; b.forEach(function (t, j) { if (at[t] !== undefined) { m.heads.push([at[t]!, j]); used[at[t]!] = 1; }"),
  ("function rowKey(row, side, M, fx) {", "export function rowKey(row: readonly unknown[], side: 0 | 1, M: Matched, fx?: ((column: number) => string | null) | null): string {"),
  ("var c = M.heads[i][side],", "var c = M.heads[i]![side],"),
  ("function inOrder(seq) {      // the most of them that stand in their order: their places in `seq`\n  var top = [], back = new Array(seq.length), i, lo, hi, mid, out = [];", "// The most of them that stand in their order: their places in `seq`.\nexport function inOrder(seq: readonly number[]): number[] {\n  var top: number[] = [], back: number[] = new Array(seq.length), i: number, lo: number, hi: number, mid: number, out: number[] = [];"),
  ("if (seq[top[mid]] < seq[i]) lo", "if (seq[top[mid]!]! < seq[i]!) lo"), ("back[i] = lo ? top[lo - 1] : -1;", "back[i] = lo ? top[lo - 1]! : -1;"),
  ("i = top.length ? top[top.length - 1] : -1; i >= 0; i = back[i]) out", "i = top.length ? top[top.length - 1]! : -1; i >= 0; i = back[i]!) out"),
  ("function formula(t, r, whole) {", "export function formula(t: unknown, r: number, whole: unknown): string {"), ("function (m, c, d, n) { return c + (d", "function (m, c, d, n) { return c + (d"),
  ("function sorted(n, get) {", "export function sorted(n: number, get: (row: number) => unknown): number {"),
  ("a = null, num = function (t) { t = String(t)", "a: unknown = null, num = function (x: unknown): number | null { var t = String(x)"),
  ("isFinite(t) ? +t : null; };", "isFinite(t as unknown as number) ? +t : null; };"),
  ("function changed(kw, kn, cell, M) {", "export function changed(kw: readonly string[], kn: readonly string[], cell: (was: number, now: number) => number, M: Matched): Changed {"),
  ("var out = { cells: M.renamed,", "var out: Changed = { cells: M.renamed,"), ("top = 0, end = 0, by = new Map(), i, j;", "top = 0, end = 0, by = new Map<string, number[]>(), i: number, j: number;"),
  ("var l = by.get(kw[i]); if (l) l.push(i); else by.set(kw[i], [i]);", "var l = by.get(kw[i]!); if (l) l.push(i); else by.set(kw[i]!, [i]);"),
  ("var got = [], used = {}; for", "var got: [number, number][] = [], used: Record<number, 1> = {}; for"), ("var q = by.get(kn[j]); if (q && q.length) { i = q.pop();", "var q = by.get(kn[j]!); if (q && q.length) { i = q.pop()!;"),
  ("U = [], V = got", "U: number[] = [], V = got"), ("var still = {}, from = new Int32Array(kn.length).fill(-1), near = [];", "var still: Record<number, 1> = {}, from = new Int32Array(kn.length).fill(-1), near: number[] = [];"),
  ("d = cell(U[u0], j);", "d = cell(U[u0]!, j);"), ("var e = cell(U[k], j);", "var e = cell(U[k]!, j);"),
  ("function face(d) {", "function face(d: Loose): string {"), ("o = {}; Object.keys(s)", "o: Loose = {}; Object.keys(s)"), ("o.at.every(function (x, i) {", "o.at.every(function (x: unknown, i: number) {"),
  ("function alike(a, b) {", "export function alike(a: Loose, b: Loose): boolean {"),
], {})
for k, v in hung.items(): ts = re.sub(r"export function %s\(" % k, "export function %s(" % v, ts)
open(PART / "versions-rows-columns-two.ts", "w", encoding="utf-8", newline="\n").write('''// Two states of a sheet beside each other: which columns are the same, which rows were put in, taken out, changed or moved, and whether its look reads the same.
// Values in, values out. It is the one rule a Save is told by and an earlier version is compared by, so the two never say two things.

type Loose = Record<string, any>;                                    // a kept record, as it lies in the store
type Labelled = (head: string[]) => string[];                        // the names a file's reader gives a row of headings
// The columns both states have, [its place before, its place now], how many are new or gone, and how many were given another name.
export interface Matched { heads: [number, number][]; cols: { in: number; out: number }; renamed: number }
// `rows`: `from` the row before each row now was (-1: none), `near` the rows now whose cells changed, `gone` the rows before that are no more, `moved` the rows now that were dragged.
export interface Changed {
  cells: number; sorted: boolean; moved: number; in: { rows: number; cols: number }; out: { rows: number; cols: number };
  rows?: { from: Int32Array; near: number[]; gone: number[]; moved: number[] };
}

''' + ts + "\n")
if "write" in sys.argv:
    sig = {n: re.search(r"function %s\(([^)]*)\)" % n, "\n".join(body)).group(1) for n in hung}
    L[a:b] = body[:5] + ["  // (these rules stand in versions-rows-columns-two.js, step 39, reached through the bridge)", "  function match(was, now) { return PORTAL.%s.matchHeads(was, now, P.sources.labelled); }" % C] + \
        ["  function %s(%s) { return PORTAL.%s.%s.apply(this, arguments); }" % (n, sig[n], C, v) for n, v in hung.items() if n != "match"]
    write("versions.js", L)
print("row 8")
