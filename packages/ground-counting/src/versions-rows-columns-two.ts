// Two states of a sheet beside each other: which columns are the same, which rows were put in, taken out, changed or moved, and whether its look reads the same.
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

export function matchHeads(was: readonly unknown[], now: readonly unknown[], labelled: Labelled): Matched {
  var L = labelled, a = L(was.map(String)), b = L(now.map(String)), at: Record<string, number> = {}, used: Record<number, 1> = {}, m: Matched = { heads: [], cols: { in: 0, out: 0 }, renamed: 0 }; a.forEach(function (t, i) { at[t] = i; });
  var left: number[] = []; b.forEach(function (t, j) { if (at[t] !== undefined) { m.heads.push([at[t]!, j]); used[at[t]!] = 1; } else left.push(j); });
  var gone = a.map(function (t, i) { return i; }).filter(function (i) { return !used[i]; }); left = left.filter(function (j) { var k = gone.indexOf(j); if (k < 0 || a.length !== b.length) return true; gone.splice(k, 1); m.heads.push([j, j]); m.renamed++; return false; });
  m.cols = { in: left.length, out: gone.length }; m.heads.sort(function (x, y) { return x[1] - y[1]; }); return m;
}
export function rowKey(row: readonly unknown[], side: 0 | 1, M: Matched, fx?: ((column: number) => string | null) | null): string { var t = ""; for (var i = 0; i < M.heads.length; i++) { var c = M.heads[i]![side], f = fx ? fx(c) : ""; t += (f === null ? "" : f ? "\u0002" + f : row[c] == null ? "" : row[c]) + "\u0001"; } return t; }
// The most of them that stand in their order: their places in `seq`.
export function inOrder(seq: readonly number[]): number[] {
  var top: number[] = [], back: number[] = new Array(seq.length), i: number, lo: number, hi: number, mid: number, out: number[] = []; for (i = 0; i < seq.length; i++) { lo = 0; hi = top.length; while (lo < hi) { mid = (lo + hi) >> 1; if (seq[top[mid]!]! < seq[i]!) lo = mid + 1; else hi = mid; } back[i] = lo ? top[lo - 1]! : -1; top[lo] = i; }
  for (i = top.length ? top[top.length - 1]! : -1; i >= 0; i = back[i]!) out.push(i); return out.reverse();
}
export function ownFormula(t: unknown, r: number, whole: unknown): string { return whole ? String(t).replace(/(\$?[A-Za-z]{1,3})(\$?)(\d+)/g, function (m, c, d, n) { return c + (d ? d + n : "[" + (n - 1 - r) + "]"); }) : "="; }
export function sortedWay(n: number, get: (row: number) => unknown): number {
  var up = true, down = true, a: unknown = null, num = function (x: unknown): number | null { var t = String(x).replace(/[\s,$€£%]/g, ""); return t !== "" && isFinite(t as unknown as number) ? +t : null; };
  for (var i = 0; i < n && (up || down); i++) { var b = get(i); if (b == null || b === "") continue; if (a !== null) { var x = num(a), y = num(b), d = x !== null && y !== null ? x - y : String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" }); if (d > 0) up = false; if (d < 0) down = false; } a = b; } return up === down ? 0 : up ? 1 : -1;
}
export function changedRows(kw: readonly string[], kn: readonly string[], cell: (was: number, now: number) => number, M: Matched): Changed {
  var out: Changed = { cells: M.renamed, sorted: false, moved: 0, in: { rows: 0, cols: M.cols.in }, out: { rows: 0, cols: M.cols.out } }, n = Math.min(kw.length, kn.length), top = 0, end = 0, by = new Map<string, number[]>(), i: number, j: number;
  while (top < n && kw[top] === kn[top]) top++; while (end < n - top && kw[kw.length - 1 - end] === kn[kn.length - 1 - end]) end++;
  for (i = kw.length - end - 1; i >= top; i--) { var l = by.get(kw[i]!); if (l) l.push(i); else by.set(kw[i]!, [i]); }
  var got: [number, number][] = [], used: Record<number, 1> = {}; for (j = top; j < kn.length - end; j++) { var q = by.get(kn[j]!); if (q && q.length) { i = q.pop()!; got.push([i, j]); used[i] = 1; } else got.push([-1, j]); }
  var stood = got.filter(function (x) { return x[0] >= 0; }), kept = inOrder(stood.map(function (x) { return x[0]; })), U: number[] = [], V = got.filter(function (x) { return x[0] < 0; }).map(function (x) { return x[1]; }); for (i = top; i < kw.length - end; i++) if (!used[i]) U.push(i);
  out.moved = stood.length - kept.length; var still: Record<number, 1> = {}, from = new Int32Array(kn.length).fill(-1), near: number[] = []; kept.forEach(function (x) { still[x] = 1; }); for (j = 0; j < kn.length; j++) if (j < top) from[j] = j; else if (j >= kn.length - end) from[j] = j + kw.length - kn.length; stood.forEach(function (x) { from[x[1]] = x[0]; });
  var few = U.length * V.length <= 40000, all = M.heads.length, u0 = 0;
  V.forEach(function (j) { if (u0 >= U.length) { out.in.rows++; return; } var best = u0, d = cell(U[u0]!, j); if (few) for (var k = 1; k < U.length && d > 1; k++) { var e = cell(U[k]!, j); if (e < d) { d = e; best = k; } } if (d >= all && all > 1) { out.in.rows++; return; } out.cells += d; near.push(j); from[j] = U[best]; if (few) U.splice(best, 1); else u0++; }); if (u0) U = U.slice(u0); out.out.rows = U.length;
  out.rows = { from: from, near: near, gone: U, moved: stood.filter(function (x, i) { return !still[i]; }).map(function (x) { return x[1]; }) }; return out;
}
function face(d: Loose): string {
  var s = d.sheet || {}, o: Loose = {}; Object.keys(s).forEach(function (k) { var v = s[k]; if (k === "v" || k === "n" || k === "m" || v == null || (Array.isArray(v) && (!v.length || (k === "cw" && !v.some(Boolean)))) || (typeof v === "object" && !Object.keys(v).length)) return; o[k] = Array.isArray(v) && k !== "cw" && k !== "at" && k !== "tw" ? v.map(function (x) { return JSON.stringify(x); }).sort() : v; });
  if (o.at && o.at.every(function (x: unknown, i: number) { return x === i; })) delete o.at; var ks = Object.keys(o).sort(), l = d.look && Object.keys(d.look).length ? d.look : null; return JSON.stringify([ks.map(function (k) { return [k, o[k]]; }), l, d.checks || null, d.kinds ? Object.keys(d.kinds).sort().map(function (k) { return [k, d.kinds[k]]; }) : null]);      // (the kinds in one order: the same choices are no change)
}
export function alikeFaces(a: Loose, b: Loose): boolean { return face(a) === face(b); }
