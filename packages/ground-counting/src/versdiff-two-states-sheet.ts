// What was changed from one version of a data source to the next: two kept records in, a difference out. No page, no store, no clock.
// The rows are told apart by the one rule a Save is told by (`versions-rows-columns-two.ts`), so the marks and the words of the list never say two things.
import { changedRows, inOrder, matchHeads, ownFormula, rowKey, sortedWay, type Changed, type Matched } from './versions-rows-columns-two.ts';

type Loose = Record<string, any>;                                    // a kept record, or a look, as it lies in the store
// What stays with the data source and the formulas is handed in, and asked each time.
export interface Ask {
  sources: {
    ownKey(column: Loose): string; rowsOf(d: Loose): number; headAt(d: Loose): number; rowsAt(d: Loose): number[] | null; labelled(head: string[]): string[]; look: { clean(look: Loose, keys: string[]): Loose };
    renamed(d: Loose): Loose; cells(d: Loose, o: { from: number; to: number; head: boolean }): unknown[][]; laidOver(sheet: Loose): (row: number, column: number) => unknown; formula(d: Loose, key: string): Loose | null;
  };
  formula: { addr(row: number, column: number): string; spoken(text: string): string };
}
// Works through many rows a run at a time, the page keeping its turn between them.
export type Slices = (n: number, size: number, step: (from: number, to: number) => void) => Promise<unknown>;
export interface Box { r0: number; r1: number; c0: number; c1: number }
// What the look differs in: the names ("Bold"), whether it was taken off, and the columns, boxes and rows it stands on, in the sheet as it is laid.
export interface Look { names: string[]; off: boolean; cols: string[]; boxes: Box[]; rows: number[]; where: string }
export interface Step { k: string; r: number; key?: string; n?: number; look?: Look }
export interface Row { in?: number; moved?: number; cells?: Record<string, number>; names?: Record<string, string>; look?: Record<string, Look[]>; looks?: Look[]; out?: number[]; end?: number }
export interface Column { in?: number; out?: string[]; end?: number; was?: unknown; look?: Look[] }
export interface Difference {
  counts: Changed & { calc?: number }; looks: Look[]; steps: Step[]; row(r: number): Row | null; col(key: string): Column | null; name(key: string): string; gone(row: number): string[]; before(r: number, key: string): string;
}
// A record as its sheet: its rows of words with their places, its columns by key, what they wear.
interface Frame {
  d: Loose; k: Loose; T: unknown[][] | null; n: number; h: number; look: Loose; at: number[] | null; head: string[]; file: string[]; keys: string[]; place: Record<string, number>; order: string[]; shown: Record<string, number>;
  row(i: number): number; name(key: string): string; words(from: number, to: number): unknown[][]; over(row: number, column: number): unknown; fills: boolean; fm: Record<number, Record<number, string>>; rows: number; total: boolean;
}
interface Worn { W: Record<string, Loose>; C: Map<string, Loose>; eff(row: number, key: string): Loose }
// What one name of a look differs in, gathered; a merged cell: its row, its column's key, how many rows, how many columns.
interface Item { name: string; off: boolean; cols: string[]; cells: [number, number][]; rows: number[]; more: unknown[] }
type Merge = [number, string, number, number];

var NAMES: Record<string, string> = { b: "Bold", i: "Italic", u: "Underline", s: "Strikethrough", font: "Font", pt: "Text size", fw: "Weight", c: "Text colour", hl: "Highlight", "case": "Case", al: "Align", an: "Align", lh: "Line height", fill: "Fill colour", fill2: "Fill colour", ga: "Fill colour", dir: "Direction", list: "Bullets", wrap: "Wrap", ind: "Indent" };
var TABLE: Record<string, string> = { total: "Total row", head: "Header row", band: "Banded rows", bcol: "Banded columns", fcol: "First column", lcol: "Last column", st: "Table style", cv: "Colour by value", fl: "Filters", dv: "In cells", gb: "Groups", og: "Groups", fzr: "Freeze", fzc: "Freeze" }, QUIET: Record<string, number> = { hc: 1, hr: 1, fr: 1, ln: 1 };
function low(t: unknown): string { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase(); }
function list(v: unknown): any[] { return Array.isArray(v) ? v : []; }
function js(v: any): string { return v && typeof v === "object" && !Array.isArray(v) ? "{" + Object.keys(v).sort().map(function (k) { return k + ":" + js(v[k]); }).join() + "}" : JSON.stringify(v === undefined ? null : v); }
function none(v: unknown): boolean { return v == null || v === 0 || v === "" || v === false || v === "none" || (typeof v === "object" && !Object.keys(v).length); }
function own(c: Loose, P: Ask): string { return P.sources.ownKey(c); }
// a record as its sheet: its rows of words with their places, its columns by key, what they wear
function frame(d: Loose, P: Ask): Frame {
  var S = P.sources, k = d.sheet && typeof d.sheet === "object" ? d.sheet : {}, T = Array.isArray(d.typed) && d.typed.length ? d.typed : null, L = d.labels || {}, by: Record<string, string> = {}, had: Record<string, number> = {}, f = { d: d, k: k, T: T, n: T ? T.length : S.rowsOf(d) + 1, h: T ? S.headAt(d) : 0, look: d.look || {} } as Frame;
  f.at = T ? S.rowsAt(d) : null; f.head = T ? list(T[f.h]).map(String) : d.cols.map(function (c: string) { return String(L[c] == null ? c : L[c]); });
  d.cols.forEach(function (c: string) { by[low(L[c] == null ? c : L[c]).slice(0, 60)] = c; }); f.file = T ? S.labelled(f.head).map(function (t, i) { var c = by[low(t)]; if (c === undefined || had[c]) return "#" + i; had[c] = 1; return c; }) : d.cols.slice();
  f.keys = f.file.concat(list(d.calc).map(function (z: Loose) { return own(z, P); })); f.place = {}; f.file.forEach(function (c, i) { f.place[c] = i; }); f.row = function (i) { return f.at ? f.at[i] : i; };
  f.order = (S.look.clean({ order: f.look.order }, f.keys).order || f.keys).slice(); f.shown = {}; f.order.forEach(function (c, i) { f.shown[c] = i; });
  var R = S.renamed(d).labels || {}; f.name = function (c) { var i = f.place[c], q; if (R[c] != null && d.cols.indexOf(c) >= 0) return String(R[c]); q = list(d.calc).filter(function (x) { return own(x, P) === c; })[0]; return q ? String(q.name) : (i === undefined ? "" : String(f.head[i] || "").trim()) || "Column " + ((i || 0) + 1); };
  f.words = function (a, b) { return T ? T.slice(a, b) : S.cells(d, { from: Math.max(0, a - 1), to: b - 1, head: a === 0 }); };
  f.over = S.laidOver(k); f.fills = !!list(k.ov).length;      // (step FN2) the cells an answer lies over hold nothing typed
  f.fm = {}; list(k.fm).forEach(function (x: [number, number, string]) { (f.fm[x[0]] = f.fm[x[0]] || {})[x[1]] = x[2]; }); f.rows = Math.max(+k.n || 0, f.n ? f.row(f.n - 1) + 1 : 0); f.total = !!(k.tb && k.tb.total) || !!(f.look.tb && f.look.tb.total);
  return f;
}
// the rows of `B` those of `A` stand in now; an empty row, which is no row of words, by the one over it
function rowsTo(A: Frame, B: Frame, from: readonly number[]): (row: number) => number {
  var to: Record<number, number> = {}; from.forEach(function (i, j) { if (i >= 0) to[A.row(i)] = B.row(j); }); to[A.row(A.h)] = B.row(B.h);
  return function (r) { if (to[r] !== undefined) return to[r]!; if (A.total && B.total && r === A.rows - 1) return B.rows - 1; for (var q = r - 1, n = 1; q >= 0 && n < 200; q--, n++) if (to[q] !== undefined) { r = to[q]! + n; return r < B.rows ? r : -1; } return -1; };
}
// ---- the look
function worn(f: Frame): Worn {      // what whole columns wear, and the cells that say otherwise, by their places
  var o = { W: {}, C: new Map(), runs: {} } as unknown as Worn, l = f.look, put = function (r: number, c: number, k: string, v: unknown) { var id = r + "|" + f.file[c], x: Loose | undefined; if (f.file[c] === undefined) return; x = o.C.get(id); if (!x) o.C.set(id, x = { r: r, c: f.file[c] }); x[k] = v; };
  list(f.k.wr).forEach(function (q) { if (f.file[q[0]] !== undefined) o.W[f.file[q[0]]!] = Object.assign({}, q[1]); }); ["f", "nf", "bd", "runs"].forEach(function (k) { list(f.k[k]).forEach(function (q) { put(q[0], q[1], k, q[2]); }); });
  Object.keys(l.wear || {}).forEach(function (c) { var nf = (o.W[c] || {}).nf, w = o.W[c] = Object.assign({}, l.wear[c]); if (nf && !w.nf) w.nf = nf; });
  ([["top", 0], ["end", f.rows - 1]] as [string, number][]).forEach(function (q) { var at = l[q[0]] || {}; if (q[1] < 0) return; Object.keys(at).forEach(function (c) { var id = q[1] + "|" + c; o.C.set(id, Object.assign(o.C.get(id) || {}, { r: q[1], c: c, f: at[c].f || 0, nf: at[c].nf || (o.W[c] || {}).nf || 0, bd: at[c].bd || 0 })); }); });
  o.eff = function (r, c) { var w = o.W[c] || {}, x = o.C.get(r + "|" + c) || {}, y: Loose = {}; ["f", "nf", "bd", "runs"].forEach(function (k) { y[k] = x[k] !== undefined ? x[k] || null : w[k] || null; }); return y; }; return o;
}
// the names two looks differ in: { name: [whether it is off now, what it is now] }
function apart(a: Loose, b: Loose): Record<string, [boolean, string]> {
  var o: Record<string, [boolean, string]> = {}, x = a.f || {}, y = b.f || {}, put = function (n: string, p: unknown, q: unknown) { if (js(none(p) ? null : p) !== js(none(q) ? null : q)) o[n] = [none(q), js(q)]; };
  Object.keys(Object.assign({}, x, y)).forEach(function (k) { put(NAMES[k] || "Style", x[k], y[k]); }); put("Number format", a.nf, b.nf); put("Borders", a.bd, b.bd); put("Words in a cell", a.runs, b.runs); return o;
}
function boxes(cells: readonly [number, number][]): Box[] {      // [[r, c]] as few boxes: runs on a line, then lines of the same run under each other
  var L: Box[] = [], up: Record<string, Box> = {}, l = cells.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), i: number, q: Box | undefined, k: string, z: Box[] = []; for (i = 0; i < l.length; i++) { q = L[L.length - 1]; if (q && q.r0 === l[i]![0] && q.c1 === l[i]![1] - 1) q.c1++; else L.push({ r0: l[i]![0], r1: l[i]![0], c0: l[i]![1], c1: l[i]![1] }); }
  L.forEach(function (b) { k = b.c0 + ":" + b.c1; q = up[k]; if (q && q.r1 === b.r0 - 1) q.r1 = b.r1; else { up[k] = b; z.push(b); } }); return z;
}
function span(b: Box, P: Ask): string { var A = P.formula.addr; return b.r0 === b.r1 && b.c0 === b.c1 ? A(b.r0, b.c0) : A(b.r0, b.c0) + ":" + A(b.r1, b.c1); }
function short(l: readonly string[]): string { return l.slice(0, 3).join(", ") + (l.length > 3 ? "\u2026" : ""); }
export function diffLooks(was: Loose | null | undefined, now: Loose | null | undefined, M: Matched | null | undefined, from: number[] | null | undefined, P: Ask): Look[] {
  if (!was || !now || !Array.isArray(was.cols) || !Array.isArray(now.cols)) return [];
  var S = P.sources, A = frame(was, P), B = frame(now, P), a = worn(A), b = worn(B), to: (row: number) => number, pair: Record<string, string> = {}, items: Record<string, Item> = {}, by: Record<string, Look> = {}, out: Look[] = []; M = M || matchHeads(A.head, B.head, P.sources.labelled);
  if (!from) { from = []; if (A.n === B.n) for (var i = 0; i < A.n; i++) from.push(i); } to = rowsTo(A, B, from); var back: Record<string, string> = {}; M.heads.forEach(function (q) { pair[A.file[q[0]]!] = B.file[q[1]]!; }); list(was.calc).forEach(function (c) { if (B.keys.indexOf(own(c, P)) >= 0) pair[own(c, P)] = own(c, P); }); Object.keys(pair).forEach(function (c) { back[pair[c]!] = c; });
  var add = function (name: string, off: boolean, kind?: "cols" | "cells" | "rows", v?: string | number | [number, number]) { var k = (off ? 1 : 0) + name, x = items[k] = items[k] || { name: name, off: !!off, cols: [], cells: [], rows: [], more: [] }; if (kind) (x[kind] as unknown[]).push(v); };
  // whole columns, then the cells that differ in another way than their column does
  var C: Record<string, Record<string, [boolean, string]>> = {}; B.keys.forEach(function (c) { var o = back[c]; if (o === undefined) return; C[c] = apart(a.W[o] || {}, b.W[c] || {}); Object.keys(C[c]!).forEach(function (n) { add(n, C[c]![n]![0], "cols", c); }); });
  var seen = new Set<string>(), cell = function (r0: number, c0: string, r: number, c: string) { var id = r + "|" + c, d: Record<string, [boolean, string]>; if (seen.has(id)) return; seen.add(id); d = apart(a.eff(r0, c0), b.eff(r, c)); Object.keys(d).forEach(function (n) { if (C[c]![n] && C[c]![n]![1] === d[n]![1]) return; add(n, d[n]![0], "cells", [r, B.shown[c]!]); }); }, rowOf = new Map<number, number>();
  a.C.forEach(function (x) { var r = to(x.r), c = pair[x.c]; rowOf.set(r, x.r); if (r >= 0 && c !== undefined) cell(x.r, x.c, r, c); }); if (b.C.size) { from.forEach(function (i, j) { if (i >= 0) rowOf.set(B.row(j), A.row(i)); }); rowOf.set(B.row(B.h), A.row(A.h)); if (A.total && B.total) rowOf.set(B.rows - 1, A.rows - 1); }
  b.C.forEach(function (x) { var r0 = rowOf.get(x.r), c0 = back[x.c]; if (r0 !== undefined && c0 !== undefined) cell(r0, c0, x.r, x.c); });
  // widths, heights, what is hidden, the order, what stays, merged cells
  var wide = function (f: Frame, c: string) { return (f.look.cw || {})[c] || (f.place[c] !== undefined && list(f.k.cw)[f.place[c]!]) || 0; }, high = function (f: Frame) { var o: Record<string, number> = Object.assign({}, f.k.rh); if (list(f.look.high)[0]) o[0] = f.look.high[0]; return o; }, hid = function (f: Frame) { var o: Record<string, number> = {}; list(f.look.hide).forEach(function (c) { o[c] = 1; }); list(f.k.tb && f.k.tb.hc).forEach(function (c) { o[f.file[c]!] = 1; }); return o; };
  var h0 = hid(A), h1 = hid(B), t0 = high(A), t1 = high(B), T1: Record<string, number> = {}, s0: Record<string, number> = {}, s1: Record<string, number> = {}; B.keys.forEach(function (c) { var o = back[c]; if (o === undefined) return; if (Math.abs(wide(A, o) - wide(B, c)) > 0.005) add("Column width", false, "cols", c); if (!h0[o] !== !h1[c]) add(h1[c] ? "Hidden now" : "Shown again", false, "cols", c); });
  Object.keys(t0).forEach(function (r) { var q = to(+r); if (q >= 0) T1[q] = t0[r]!; }); Object.keys(Object.assign({}, T1, t1)).forEach(function (r) { if ((T1[r] || 0) !== (t1[r] || 0)) add("Row height", false, "rows", +r); }); if ((A.look.rows || "") !== (B.look.rows || "") || (list(A.look.high)[1] || 0) !== (list(B.look.high)[1] || 0)) add("Row height", false);
  list(A.k.hr).forEach(function (r) { r = to(r); if (r >= 0) s0[r] = 1; }); list(B.k.hr).forEach(function (r) { s1[r] = 1; if (!s0[r]) add("Hidden now", false, "rows", r); }); Object.keys(s0).forEach(function (r) { if (!s1[r]) add("Shown again", false, "rows", +r); });
  var o0 = A.order.map(function (c) { return pair[c]; }).filter(function (c) { return c !== undefined; }), place: Record<string, number> = {}; o0.forEach(function (c, i) { place[c] = i; }); var o1 = B.order.filter(function (c) { return place[c] !== undefined; }), still: Record<number, number> = {}; inOrder(o1.map(function (c) { return place[c]!; })).forEach(function (i) { still[i] = 1; }); o1.forEach(function (c, i) { if (!still[i]) add("Column moved", false, "cols", c); });
  if ((A.look.hold || 0) !== (B.look.hold || 0)) add("Freeze", !B.look.hold);
  var g = function (f: Frame, r?: (row: number) => number) { return list(f.k.mg).map(function (q): Merge { return [r ? r(q[0]) : q[0], f.file[q[1]]!, q[2], q[3]]; }); }, g0: Record<string, Merge> = {}, g1: Record<string, Merge> = {}; g(A, to).forEach(function (q) { if (q[0] >= 0 && pair[q[1]] !== undefined) { q[1] = pair[q[1]]!; g0[q.join("|")] = q; } }); g(B).forEach(function (q) { g1[q.join("|")] = q; });
  ([[g1, g0, false], [g0, g1, true]] as [Record<string, Merge>, Record<string, Merge>, boolean][]).forEach(function (x) { Object.keys(x[0]).forEach(function (k) { if (x[1][k]) return; var q = x[0][k]!, c = B.shown[q[1]], i: number, j: number; if (c === undefined) return; for (i = 0; i < Math.min(q[2], 50); i++) for (j = 0; j < Math.min(q[3], 50); j++) add("Merged cells", x[2], "cells", [q[0] + i, c + j]); }); });
  // the table's own values; those of a column by their column
  var tb = function (f: Frame): Loose { var o: Loose = {}, x = f.k.tb || {}, y = f.look.tb || {}; Object.keys(x).forEach(function (k) { o[k] = ["cv", "fl", "dv"].indexOf(k) >= 0 ? list(x[k]).map(function (r) { return Object.assign({}, r, { c: f.file[r.c] }); }) : x[k]; }); return Object.assign(o, y); }, b0 = tb(A), b1 = tb(B);
  Object.keys(Object.assign({}, b0, b1)).forEach(function (k) {
    if (QUIET[k]) return; var n = TABLE[k] || "Table style", x = b0[k], y = b1[k]; if (["cv", "fl", "dv"].indexOf(k) < 0) { if (js(none(x) ? null : x) !== js(none(y) ? null : y)) add(n, none(y)); return; }
    var on = function (l: unknown, p?: boolean) { var o: Record<string, string[]> = {}; list(l).forEach(function (r) { var c = p ? pair[r.c] : r.c, q; if (c === undefined) return; q = Object.assign({}, r); delete q.c; (o[c] = o[c] || []).push(js(q)); }); return o; }, p = on(x, true), q = on(y); B.keys.forEach(function (c) { if (js(p[c]) !== js(q[c])) add(n, !q[c], "cols", c); });
  });
  var foot = function (f: Frame) { return f.total ? js(f.fm[f.rows - 1] || null).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1") : ""; }; if (A.total && B.total && foot(A) !== foot(B)) add("Total row", false);
  var kinds = function (d: Loose, c: string) { return d.kinds && d.kinds[c]; }; B.keys.forEach(function (c) { if (back[c] !== undefined && js(kinds(was, back[c])) !== js(kinds(now, c))) add("Column kinds", false, "cols", c); }); if (js(was.checks) !== js(now.checks)) add("Checks", false);
  // what stands at the same places is one: Bold and a colour on the same cells
  Object.keys(items).forEach(function (k) {
    var x = items[k]!, y: Look | undefined, bx = boxes(x.cells), where = x.cols.map(B.name).concat(bx.map(function (z) { return span(z, P); }), x.rows.map(function (r) { return String(r + 1); })), id = (x.off ? 1 : 0) + js([x.cols, bx, x.rows]);
    y = by[id]; if (y) { if (y.names.indexOf(x.name) < 0) y.names.push(x.name); return; } y = by[id] = { names: [x.name], off: x.off, cols: x.cols, boxes: bx, rows: x.rows, where: short(where) }; out.push(y);
  }); return out;
}
// ---- all of it
export function diffCompare(was: Loose, now: Loose, slices: Slices, P: Ask): Promise<Difference> {
  var A = frame(was, P), B = frame(now, P), M = matchHeads(A.head, B.head, P.sources.labelled), whole = !M.cols.in && !M.cols.out, kw: string[] = [], kn: string[] = [];
  var keys = function (f: Frame, side: 0 | 1, to: string[]) { return slices(f.n, 4000, function (a, b) { f.words(a, b).forEach(function (row, x) { if (a + x === f.h) return; var r = f.row(a + x), o = f.fm[r]; to.push(rowKey(row.map(function (t) { return t == null ? "" : String(t).replace(/\s+/g, " ").trim(); }), side, M, o || f.fills ? function (c) { return o && o[c] ? ownFormula(o[c], r, whole) : f.over(r, c) ? null : ""; } : null)); }); }); };
  return keys(A, 0, kw).then(function () { return keys(B, 1, kn); }).then(function () {
    var split = function (t: string) { return t.split("\u0001"); }, e: Changed & { calc?: number } = changedRows(kw, kn, function (i, j) { var a = split(kw[i]!), b = split(kn[j]!), n = 0; for (var c = 0; c < a.length; c++) if (a[c] !== b[c]) n++; return n; }, M), D = e.rows!; delete e.rows;
    if (e.moved) e.sorted = M.heads.some(function (q, x) { var z = sortedWay(kn.length, function (i) { return split(kn[i]!)[x]; }); return z && z !== sortedWay(kw.length, function (i) { return split(kw[i]!)[x]; }); });
    // (the lists above leave the row of headings out: `ra`, `rb` a row of theirs as the record counts it)
    var ra = function (i: number) { return i >= A.h ? i + 1 : i; }, rb = function (j: number) { return j >= B.h ? j + 1 : j; }, R: Record<number, Row> = {}, C: Record<string, Column> = {}, steps: Step[] = [], at = function (r: number): Row { return R[r] || (R[r] = {}); }, col = function (c: string): Column { return C[c] || (C[c] = {}); }, from: number[] = new Array(B.n), old: Record<number, number> = {}, i: number, j: number;
    for (j = 0; j < B.n; j++) from[j] = j === B.h ? A.h : D.from[j > B.h ? j - 1 : j]! < 0 ? -1 : ra(D.from[j > B.h ? j - 1 : j]!);
    D.near.forEach(function (j) { var a = split(kw[D.from[j]!]!), b = split(kn[j]!), r = B.row(rb(j)), q = at(r); M.heads.forEach(function (h, x) { if (a[x] === b[x]) return; q.cells = q.cells || {}; q.cells[B.file[h[1]]!] = 1; }); old[r] = ra(D.from[j]!); });
    // a heading typed anew, or a column given another name
    M.heads.forEach(function (h) { var c0 = A.file[h[0]]!, c = B.file[h[1]]!, n0 = A.name(c0), n1 = B.name(c); if (n0 === n1) return; var q = at(B.row(B.h)); q.cells = q.cells || {}; q.cells[c] = 1; q.names = q.names || {}; q.names[c] = n0; if (low(A.head[h[0]]) === low(B.head[h[1]])) e.cells++; });
    if (!e.sorted) D.moved.forEach(function (j) { at(B.row(rb(j))).moved = A.row(ra(D.from[j]!)) + 1; });
    for (j = 0; j < kn.length; j++) if (D.from[j]! < 0) at(B.row(rb(j))).in = 1;
    // the rows that are gone stand over the next row that stayed, else under the last
    if (D.gone.length) { var to = new Int32Array(kw.length + 1).fill(-1), dead: Record<number, number> = {}, off: Record<number, number> = {}; D.moved.forEach(function (j) { off[j] = 1; }); for (j = 0; j < kn.length; j++) if (D.from[j]! >= 0 && !off[j]) to[D.from[j]!] = j; D.gone.forEach(function (i) { dead[i] = 1; }); for (i = kw.length - 1, j = -1; i >= 0; i--) { if (to[i]! >= 0) j = to[i]!; else if (dead[i]) to[i] = -2 - j; }
      D.gone.slice().sort(function (a, b) { return a - b; }).forEach(function (i) { var j = -2 - to[i]!, q: Row; q = at(j >= 0 ? B.row(rb(j)) : B.n ? B.row(B.n - 1) : 0); if (j < 0) q.end = 1; (q.out = q.out || []).push(ra(i)); }); }
    // columns put in and taken out, the reader's own among them
    var kept: Record<string, string> = {}, stays: Record<string, string> = {}; M.heads.forEach(function (h) { kept[B.file[h[1]]!] = A.file[h[0]]!; stays[A.file[h[0]]!] = B.file[h[1]]!; }); var c0 = list(was.calc), c1 = list(now.calc), find = function (l: Loose[], k: string): Loose | undefined { return l.filter(function (c) { return own(c, P) === k; })[0]; }, def = function (c: Loose) { var o: Loose = Object.assign({}, c); delete o.name; return js(o); };
    c1.forEach(function (c) { var k = own(c, P), o = find(c0, k); if (!o) { e.in.cols++; return; } kept[k] = stays[k] = k; if (o.name !== c.name) { var q = at(B.row(B.h)); q.cells = q.cells || {}; q.cells[k] = 1; (q.names = q.names || {})[k] = String(o.name); e.cells++; } if (def(o) !== def(c)) { var s = P.sources.formula(was, k); col(k).was = s && s.say ? s.say : [{ n: String(o.name) }]; e.calc = (e.calc || 0) + 1; } });
    c0.forEach(function (c) { if (!find(c1, own(c, P))) e.out.cols++; }); B.order.forEach(function (c) { if (kept[c] === undefined) col(c).in = 1; });
    A.order.forEach(function (c, i) { if (stays[c] !== undefined) return; var z: string | null = null, x: number, q: Column; for (x = i + 1; x < A.order.length && !z; x++) z = stays[A.order[x]!] || null; q = col(z || B.order[B.order.length - 1]!); if (!z) q.end = 1; (q.out = q.out || []).push(A.name(c)); });
    var L = diffLooks(was, now, M, from, P), top = B.row(B.h);
    L.forEach(function (l) { l.boxes.forEach(function (b) { if ((b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1) > 50000) return; for (var r = b.r0; r <= b.r1; r++) for (var c = b.c0; c <= b.c1; c++) { var q = at(r), k = B.order[c]!; q.look = q.look || {}; (q.look[k] = q.look[k] || []).push(l); } }); l.cols.forEach(function (c) { (col(c).look = col(c).look || []).push(l); }); l.rows.forEach(function (r) { (at(r).looks = at(r).looks || []).push(l); }); });
    // the way through them: down the sheet and along each row; rows put in one under the other go together
    B.order.forEach(function (c) { var q = C[c]; if (!q) return; if (q.in) steps.push({ k: "colin", r: top, key: c }); if (q.out) steps.push({ k: "colout", r: top, key: c }); if (q.was) steps.push({ k: "calc", r: top, key: c }); });
    Object.keys(R).map(Number).sort(function (a, b) { return a - b; }).forEach(function (r) {
      var q = R[r]!, z = steps[steps.length - 1]; if (q.out && !q.end) steps.push({ k: "out", r: r, n: q.out.length }); if (q.in) { if (z && !q.out && z.k === "in" && z.r + z.n! === r) z.n!++; else steps.push({ k: "in", r: r, n: 1 }); }
      if (q.moved) steps.push({ k: "moved", r: r }); if (q.cells) B.order.forEach(function (c) { if (q.cells![c]) steps.push({ k: "cell", r: r, key: c }); }); if (q.out && q.end) steps.push({ k: "out", r: r, n: q.out.length });
    });
    L.forEach(function (l) { var b = l.boxes[0]; steps.push({ k: "look", look: l, r: b ? b.r0 : l.rows.length ? l.rows[0]! : l.cols.length ? top : -1, key: b ? B.order[b.c0] : l.cols[0] }); });
    return { counts: e, looks: L, steps: steps, row: function (r: number) { return R[r] || null; }, col: function (c: string) { return C[c] || null; }, name: B.name, gone: function (i: number) { return A.words(i, i + 1)[0]!.map(function (t) { return t == null ? "" : String(t); }); },
      before: function (r: number, c: string) { var q = R[r]; if (q && q.names && q.names[c] !== undefined) return q.names[c]!; if (old[r] === undefined || kept[c] === undefined) return ""; var i = old[r]!, p = A.place[kept[c]!]!, t = A.words(i, i + 1)[0]![p] as string, f = (A.fm[A.row(i)] || {})[p]; t = t == null ? "" : String(t); return f ? P.formula.spoken(f) + (t ? "  (" + t + ")" : "") : t; } };
  });
}
