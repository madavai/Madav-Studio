// The rules of a pivot table: every total worked out from its lines, its order and shares, its columns and rows as they stand. Values in, values out. Who draws it hands the lines as columns.
// What is kept of a pivot (cleaned elsewhere), the four boxes:
//   { r: [field] Rows, c: [field] Columns (two at most), v: [value] Values, f: [field] Filters,
//     lay: "side" (each row field a column of its own; none: one column), tot: 0 (the totals hidden), xv: "tot" (the further values beside the total alone), st: "shut" (it starts with its
//     groups shut), sub: 0 (the sub-totals hidden, apart from the totals of all), op: [a row's id] (the groups that stand the other way than `st` says),
//     so: { name: 1, dir } | { c: a column's id, v, dir } (the order a heading was pressed into) }
//   field: { k: a grouping's key, a day's, or a figure's used as a group; g: y|q|m|w|d how its days are grouped; w: a figure's step; top: the n largest of each group; min: those of at least
//            so much; out: the names left out; rest: 0 with top or min: "All others" not shown }. What `top` and `min` leave out stands together as one row, "All others", in every total.
//   cut: n, on a pivot kept before with several groupings: the n largest combinations of all its rows, the others not shown and counted in every total
//   value: { m: a measure's key (op, mb, per, uname, unit: a measure of one's own) or k: a grouping, counted; ag: sum|avg|count|diff|min|max|med|sd how a line's own figure is worked out;
//            as: row|col|tot|par|run|rup|dif|pdf|rank|rnk|idx how it is shown }
import type * as Words from '@madav-studio/ground-words';

type Loose = Record<string, any>;
export interface PivotField { k: string; g?: string; w?: number; top?: number; min?: number; out?: string[]; rest?: number }
export interface PivotValue { m?: string; op?: string; mb?: string; per?: string; uname?: string; unit?: string; k?: string; ag?: string; as?: string }
export interface Pivot { r: PivotField[]; c: PivotField[]; v: PivotValue[]; f: PivotField[]; lay?: string; tot?: number; xv?: string; st?: string; sub?: number; op?: string[]; so?: any; cut?: number }

type Lines = Int32Array;                                              // the numbers of the lines that count
export interface Column { v: Float64Array; has: Uint8Array; unit: boolean; gaps: boolean }      // a figure's column: whole ten-thousandths where `unit`, which lines hold one, whether some hold none
export interface Group { at: Int32Array; keys: string[]; kind?: string; names?: (key: string) => any; sheet?: unknown; whole?: boolean }      // each line's member (-1: none), and the members
export type Value = any;                                              // { v, has, unit } a line's own figure as a column, { g } a grouping counted, or null: asked of `ask`
export interface WorkAsk {
  ln: Lines; fields: Group[]; vals: Value[]; byName?: unknown; add?: (a: number, b: number) => number; on?: any;      // the lines, the fields as columns (rows, then columns), the values
  ask?: (value: number, row: number, col: number, keptRows: any, keptCols: any, sig: string) => any;                   // a measure that is no line's own figure -> { v: { path: figure }, total }
}
// Every total is worked out from the lines under it; an average, a middle or a count of different ones afresh, never added up. An open, a shut, an order or a look walks no line.
//   cols(view), rows(view)      the columns and the rows as they stand, opened and shut, searched
//   raw(value, row, col)        a figure as it is;  shown(value, row, col, cols) as it is shown: { v, as: "" | "pct" | "idx" | "rank", signed }
//   what(row, col)              what a figure is made of: how many lines, the members of its row and its column;  lines(row, col) those lines' numbers
//   folded(across, depth)       did a field's "the largest only" leave members out?  was(across, depth): how many it held before
export type Work = Record<string, any>;
export interface FieldsAsk {
  every: readonly any[]; once(key: string, work: () => any): any;                               // the lines; kept with that list
  kind(k: string): string; raw(k: string): (line: any) => any; fig(k: string): (line: any) => any;      // "day", "word" or "fig"; a line's value as kept; its figure
  groups?: (k: string) => Group | null; name(k: string, value: any): any; day?: (k: string) => ((line: any) => number | null) | null; fmt(k: string, v: number): any; month?: (key: string) => any; sheet?: (k: string) => unknown;
}
export interface Fields { group(e: PivotField): Group; line(e: PivotField, value?: any): (line: any) => string | null; path(fs: readonly PivotField[], sets: readonly any[], value?: any): any; column(k: string): Column; step(e: PivotField): number; narrow(ln: Lines, pv: Pivot): Lines }
export interface PivotAsk {
  words: Pick<typeof Words, 'pivotNarrows' | 'pivotNotes' | 'pivotSays'>;      // a pivot said in sentences
  exact(): { S: number; add(a: number, b: number): number };          // the exact adding, asked each time
  sorter(names: string[], sheet: unknown): ((a: string, b: string) => number) | null;            // how names that are amounts stand in order; null: as ever
  periods(): { key(day: any, group: any): string; day(n: number): any; name(key: string): string };      // a day's week, month, quarter and year
}

export function pivotRules(ask: PivotAsk) {
  var SEP = "\u0002", CUT = "\u0001", REST = "~", DENSE = 1048576, PCT: Record<string, number> = { row: 1, col: 1, tot: 1, par: 1, rup: 1, pdf: 1 };      // between the members of a path; between a row's and a column's; what is left together; how many cells stand as a table
  // ---- the lines as columns
  // a list of figures as a column: `v` the figures (as whole ten-thousandths where every one is such a decimal and their sum stays
  // exact: `unit`, the engine's own test), `has` which lines hold one (an empty cell is no value)
  function column(vals: ArrayLike<any>): Column {
    var n: number = vals.length, v = new Float64Array(n), has = new Uint8Array(n), S = ask.exact().S, unit = true, most = 0, held = 0, i: any, x: any, u: any;
    for (i = 0; i < n; i++) { x = vals[i]; if (typeof x !== "number" || !isFinite(x)) continue; has[i] = 1; held++; v[i] = x; if (unit) { u = Math.round(x * S); most += Math.abs(u); if (u / S !== x || most > 9007199254740991) unit = false; } }
    if (unit) for (i = 0; i < n; i++) v[i] = Math.round(v[i] * S);
    return { v: v, has: has, unit: unit, gaps: held < n };      // gaps: some cell holds no figure (a sum of such cells alone is no figure)
  }
  // the two figures of each line of a column that is one division, as columns: `pair(line)` -> [what stands over the line, what stands under it], null where that line has no figure
  function pairs(every: readonly any[], pair: (line: any) => [any, any] | null): [Column, Column] { var a: any = new Array(every.length), b: any = new Array(every.length), i: any, p: any; for (i = 0; i < a.length; i++) { p = pair(every[i]); a[i] = p ? p[0] : null; b[i] = p ? p[1] : null; } return [column(a), column(b)]; }
  // a grouping's column under other names: each member's key through fn (a month to its quarter, a member's number to its name)
  function regroup(G: Group, fn: (key: string) => unknown): Group {
    var to = new Int32Array(G.keys.length), keys: string[] = [], at: Record<string, number> = {}, i: any, k: any;
    for (i = 0; i < G.keys.length; i++) { k = String(fn(G.keys[i])); if (!Object.prototype.hasOwnProperty.call(at, k)) { at[k] = keys.length; keys.push(k); } to[i] = at[k]; }
    var out: any = new Int32Array(G.at.length); for (i = 0; i < out.length; i++) out[i] = G.at[i] < 0 ? -1 : to[G.at[i]];
    return { at: out, keys: keys };
  }
  // a figure used as a group: in steps of w, each named by where it begins
  function bins(col: Column, w: number): Group {
    var n = col.v.length, at: any = new Int32Array(n), keys: any[] = [], seen: any = new Map(), s = col.unit ? ask.exact().S : 1, whole = true, i: any, b: any, g: any, x: any;
    for (i = 0; i < n; i++) { if (!col.has[i]) { g = seen.get(""); if (g === undefined) { g = keys.length; seen.set("", g); keys.push(""); } at[i] = g; continue; } x = col.v[i] / s;      /* (an empty cell: a member of its own, named Not given by who draws it; no line vanishes) */ if (whole && x % 1) whole = false; b = Math.floor(x / w); g = seen.get(b); if (g === undefined) { g = keys.length; seen.set(b, g); keys.push(String(Math.round(b * w * 1e6) / 1e6)); } at[i] = g; }
    return { at: at, keys: keys, whole: whole && w % 1 === 0 };      // whole: whole figures in whole steps, so a step is named by its first and its last (0 to 9, 10 to 19)
  }
  function step(lo: number, hi: number): number { var span = (hi - lo) || Math.abs(hi) || 1, p = Math.pow(10, Math.floor(Math.log(span / 8) / Math.LN10)), f = span / 8 / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }
  function narrow(ln: Lines, tests: readonly { at: Int32Array; drop: Uint8Array }[]): Lines {
    if (!tests.length) return ln; var out: any = new Int32Array(ln.length), n = 0, i: any, j: any, t: any, m: any, ok: any;
    for (i = 0; i < ln.length; i++) { ok = true; for (j = 0; j < tests.length; j++) { t = tests[j]; m = t.at[ln[i]]; if (m >= 0 && t.drop[m]) { ok = false; break; } } if (ok) out[n++] = ln[i]; }
    return out.subarray(0, n);
  }

  // ---- a Change between two periods counted from lines of its own: under a filter that ranks each period is ranked by itself, every other value keeps
  // the lines it has. periods(pv, timed) the date fields across such a change runs over, or null where none stands (its last field across is no date); two(pv, ln, each, n) the
  // lines of both lists together, and which of them each value counts (`on`: a mark a line for each value; `on.all`: the lines of the pivot as it is), of n lines in all
  function moves(x: PivotValue): boolean { return x.as === "dif" || x.as === "pdf"; }
  function periods(pv: Pivot, timed: (field: PivotField) => unknown): PivotField[] | null { var e = pv.c[pv.c.length - 1]; return e && timed(e) && pv.v.some(moves) ? pv.c.filter(timed) : null; }
  function two(pv: Pivot, ln: Lines, each: Lines, n: number): { ln: Lines; on: any } {
    if (pv.v.every(moves)) return { ln: each, on: null }; var a: any = new Uint8Array(n), b: any = new Uint8Array(n), out: any = [], i: any; for (i = 0; i < ln.length; i++) a[ln[i]] = 1; for (i = 0; i < each.length; i++) b[each[i]] = 1;
    for (i = 0; i < n; i++) if (a[i] || b[i]) out.push(i); var on: any = pv.v.map(function (x: any) { return moves(x) ? b : a; }); on.all = a; return { ln: Int32Array.from(out), on: on };
  }
  // a value over some of the lines alone (`m`: a mark a line): as if the others were not there
  function some(v: Value, m: Uint8Array): Value {
    var n = m.length, o: any = Object.assign({}, v, { on: m }), i: any; if (v.g) { var no = v.none == null || v.none < 0 ? v.g.keys.length : v.none, at: any = new Int32Array(n); for (i = 0; i < n; i++) at[i] = m[i] ? v.g.at[i] : no; o.g = { at: at, keys: v.g.keys }; o.none = no; return o; }
    o.has = new Uint8Array(n); if (v.v) o.v = new Float64Array(n); for (i = 0; i < n; i++) if (m[i]) { o.has[i] = v.has ? v.has[i] : 1; if (v.v) o.v[i] = v.v[i]; } o.gaps = true; return o;
  }

  // ---- the working out
  function work(pv: Pivot, S: WorkAsk): Work {
    var nr = pv.r.length, nc = pv.c.length, F = S.fields, add = S.add || ask.exact().add, X = ask.exact().S, V = S.vals, ln = S.ln, N: any, x: any, f: any, ON = S.on || null; if (ON) V = V.map(function (v: any, i: number) { return v && some(v, ON[i]); });
    // a line with no member under one of the fields is counted nowhere, the total included (the engine's rule of a line of no person)
    if (F.length) { var keep = new Int32Array(ln.length), kn = 0; for (x = 0; x < ln.length; x++) { for (f = 0; f < F.length; f++) if (F[f].at[ln[x]] < 0) break; if (f === F.length) keep[kn++] = ln[x]; } ln = keep.subarray(0, kn); }
    N = ln.length;
    var sig = JSON.stringify([pv.r, pv.c, pv.v[0] || 0]);
    function root() { return { n: 1, par: [-1], key: [""], at: null, F: null, up: null, paths: [""] }; }
    function paths(L: any): string[] { if (!L.paths || L.paths.length < L.n) { var up = paths(L.up), a: any = L.paths || (L.paths = []), i: any; for (i = a.length; i < L.n; i++) a.push((L.up.up ? up[L.par[i]] + SEP : "") + L.key[i]); L.find = null; } return L.paths; }
    function find(L: any, p: any): number { if (!L.find) { var a: any = paths(L), m: any = L.find = new Map(), i: any; for (i = 0; i < a.length; i++) m.set(a[i], i); } var id = L.find.get(p); return id === undefined ? -1 : id; }
    function kids(L: any) { if (!L.kids || L.kn !== L.n) { var k: any = L.kids = [], i: any; for (i = 0; i < L.up.n; i++) k.push([]); for (i = 0; i < L.n; i++) k[L.par[i]].push(i); L.kn = L.n; } return L.kids; }
    // the cells of one level of rows by one level of columns: each counted line's cell, and how many lines each cell holds
    function pairOf(A: any, B: any) {
      var nB = B.n, size = A.n * nB, at: any = new Int32Array(N), n = 0, idx: any = null, ka: any = null, kb: any = null, i: any, k: any, s: any, a: any, b: any;
      if (size <= DENSE) { n = size; for (i = 0; i < N; i++) at[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0); }
      else { idx = new Map(); ka = []; kb = []; for (i = 0; i < N; i++) { a = A.at ? A.at[i] : 0; b = B.at ? B.at[i] : 0; k = a * nB + b; s = idx.get(k); if (s === undefined) { s = n++; idx.set(k, s); ka.push(a); kb.push(b); } at[i] = s; } }
      var lines: any = new Int32Array(n); for (i = 0; i < N; i++) lines[at[i]]++;
      return { at: at, n: n, nA: A.n, nB: nB, idx: idx, ka: ka, kb: kb, lines: lines, vals: [], A: A, B: B };
    }
    // the cells of a pair that hold a line
    function occOf(Pr: any) { if (!Pr.occ) { var o: any = [], s: any; for (s = 0; s < Pr.n; s++) if (Pr.lines[s]) o.push(s); Pr.occ = Int32Array.from(o); } return Pr.occ; }
    // a pair one level up, rolled up from the cells of the one under it (`Fp`), never from the lines again: `par` each member's own
    // member one level up (none: the level of all), of the rows, or of the columns where `cols`
    function rolled(Fp: any, A: any, B: any, par: any, cols: any) {
      var nB = B.n, size = A.n * nB, dense = size <= DENSE, occ: any = occOf(Fp), m: any = occ.length, to = new Int32Array(m), lines: any = dense ? new Int32Array(size) : [], idx: any = dense ? null : new Map(), ka: any = dense ? null : [], kb: any = dense ? null : [], mine: any = [], n = dense ? size : 0, x: any, s: any, a: any, b: any, k: any, t: any;
      for (x = 0; x < m; x++) {
        s = occ[x]; if (Fp.idx) { a = Fp.ka[s]; b = Fp.kb[s]; } else { a = (s / Fp.nB) | 0; b = s - a * Fp.nB; }
        if (cols) b = par ? par[b] : 0; else a = par ? par[a] : 0;
        if (dense) t = a * nB + b; else { k = a * nB + b; t = idx.get(k); if (t === undefined) { t = n++; idx.set(k, t); lines.push(0); ka.push(a); kb.push(b); } }
        if (!lines[t]) mine.push(t); lines[t] += Fp.lines[s]; to[x] = t;
      }
      return { at: null, n: n, nA: A.n, nB: nB, idx: idx, ka: ka, kb: kb, lines: dense ? lines : Int32Array.from(lines), vals: [], A: A, B: B, from: Fp, to: to, occ: Int32Array.from(mine) };
    }
    // each counted line's cell of a pair, for what cannot be rolled up (the different ones, the middle, the spread): made when asked
    function atOf(Pr: any) {
      if (Pr.at) return Pr.at; var A: any = Pr.A, B = Pr.B, nB = Pr.nB, at: any = Pr.at = new Int32Array(N), i: any;
      if (!Pr.idx) for (i = 0; i < N; i++) at[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0); else for (i = 0; i < N; i++) at[i] = Pr.idx.get((A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0));
      return at;
    }
    function slot(Pr: any, a: any, b: any): number { if (a >= Pr.nA || b >= Pr.nB) return -1; if (!Pr.idx) return a * Pr.nB + b; var s = Pr.idx.get(a * Pr.nB + b); return s === undefined ? -1 : s; }
    // one value in every cell of a pair: a pass down its column in the lines' own order
    function fill(Pr: any, v: any, vi?: number) {
      var o: any = fill0(Pr, v, vi), a: any, i: any; if (v.on && !o.l) { a = atOf(Pr); o.l = new Int32Array(Pr.n); for (i = 0; i < N; i++) if (v.on[ln[i]]) o.l[a[i]]++; } return o;      // (`l`: how many of its own lines a cell holds)
    }
    function fill0(Pr: any, v: any, vi?: number) {
      var n = Pr.n, at: any = null, col = v.v, has = v.has, ag = v.ag, o: any = { ag: ag }, i: any, j: any, s: any, y: any, d: any;
      if (v.g) {                                                       // a grouping counted: its lines, or its different members
        var none = v.none == null ? -1 : v.none;                        // the member that says nothing (an empty cell): never counted, never one of the different ones
        if (ag !== "diff") {
          o.ag = "count"; if (none < 0) { o.c = Pr.lines; return o; } if (Pr.from && vi != null) return up(Pr, filled(Pr.from, vi));
          at = atOf(Pr); o.c = new Int32Array(n); for (i = 0; i < N; i++) if (v.g.at[ln[i]] !== none) o.c[at[i]]++; return o;
        }
        at = atOf(Pr); o.set = new Array(n); for (i = 0; i < N; i++) { j = v.g.at[ln[i]]; if (j === none) continue; s = at[i]; (o.set[s] || (o.set[s] = new Set())).add(j); } return o;
      }
      if ((ag === "count" || !col) && !has) { o.ag = "count"; o.c = Pr.lines; return o; }
      // what adds up exactly, a count, a smallest and a largest are rolled up from the pair under this one: its cells, not the lines
      if (Pr.from && vi != null && (ag === "count" || !col || ag === "min" || ag === "max" || ((ag === "sum" || ag === "avg") && v.unit))) return up(Pr, filled(Pr.from, vi));
      at = atOf(Pr);
      if (ag === "count" || !col) { o.ag = "count"; o.c = new Int32Array(n); for (i = 0; i < N; i++) if (has[ln[i]]) o.c[at[i]]++; return o; }
      if (ag === "sum" || ag === "avg") {
        o.s = new Float64Array(n); if (ag === "avg" || (has && v.gaps)) o.c = new Int32Array(n);      // (with empty cells: how many figures a cell holds, so that a sum of none is no figure)
        if (v.unit) { o.u = new Float64Array(n); for (i = 0; i < N; i++) { j = ln[i]; o.u[at[i]] += col[j]; } for (s = 0; s < n; s++) o.s[s] = o.u[s] / X; }      // whole ten-thousandths: exact in any order
        else for (i = 0; i < N; i++) { j = ln[i]; if (!has || has[j]) o.s[at[i]] = add(o.s[at[i]], col[j]); }
        if (o.c) for (i = 0; i < N; i++) if (!has || has[ln[i]]) o.c[at[i]]++;
        return o;
      }
      if (ag === "div") {      // its two totals, over the lines in which the column itself has a figure; the one by the other as it is read (`rawOf`), never the figures of its parts
        o.s = new Float64Array(n); o.c = new Float64Array(n); o.k = v.by || 1; [[v.two[0], o.s], [v.two[1], o.c]].forEach(function (q: any) { var w = q[0], to = q[1], i: any, j: any; for (i = 0; i < N; i++) { j = ln[i]; if (has[j]) to[at[i]] = w.unit ? to[at[i]] + w.v[j] : add(to[at[i]], w.v[j]); } if (w.unit) for (i = 0; i < n; i++) to[i] /= X; }); return o;
      }
      d = v.unit ? X : 1;
      if (ag === "min" || ag === "max") { o.x = new Float64Array(n).fill(ag === "min" ? Infinity : -Infinity); for (i = 0; i < N; i++) { j = ln[i]; if (has && !has[j]) continue; y = col[j] / d; s = at[i]; if (ag === "min" ? y < o.x[s] : y > o.x[s]) o.x[s] = y; } return o; }
      if (ag === "diff") { o.set = new Array(n); for (i = 0; i < N; i++) { j = ln[i]; if (has && !has[j]) continue; s = at[i]; (o.set[s] || (o.set[s] = new Set())).add(col[j]); } return o; }
      o.list = new Array(n); for (i = 0; i < N; i++) { j = ln[i]; if (has && !has[j]) continue; s = at[i]; (o.list[s] || (o.list[s] = [])).push(col[j] / d); }      // the middle and the spread read every figure of the cell
      return o;
    }
    // a value in every cell of a pair, once: the same figure worked out the same way a second time (shown another way) is the first's
    function filled(Pr: any, vi: number) {
      if (Pr.vals[vi]) return Pr.vals[vi]; var v = V[vi], ag = agOf(vi), w: any;
      for (w = 0; w < vi; w++) if (V[w] && Pr.vals[w] && V[w].on === v.on && agOf(w) === ag && (v.g ? V[w].g === v.g : !V[w].g && V[w].v === v.v && V[w].has === v.has && !!V[w].unit === !!v.unit)) return (Pr.vals[vi] = Pr.vals[w]);
      return (Pr.vals[vi] = fill(Pr, Object.assign({}, v, { ag: ag }), vi));
    }
    function up(Pr: any, f: any) {
      var n = Pr.n, occ: any = Pr.from.occ, to = Pr.to, m: any = occ.length, o: any = { ag: f.ag }, x: any, t: any, y: any;
      if (f.c) { o.c = new Int32Array(n); for (x = 0; x < m; x++) o.c[to[x]] += f.c[occ[x]]; }
      if (f.u) { o.u = new Float64Array(n); for (x = 0; x < m; x++) o.u[to[x]] += f.u[occ[x]]; o.s = new Float64Array(n); for (t = 0; t < n; t++) o.s[t] = o.u[t] / X; }
      if (f.l) { o.l = new Int32Array(n); for (x = 0; x < m; x++) o.l[to[x]] += f.l[occ[x]]; }
      if (f.x) { o.x = new Float64Array(n).fill(f.ag === "min" ? Infinity : -Infinity); for (x = 0; x < m; x++) { y = f.x[occ[x]]; t = to[x]; if (f.ag === "min" ? y < o.x[t] : y > o.x[t]) o.x[t] = y; } }
      return o;
    }
    function rawOf(o: any, Pr: any, s: any): number | null {
      var a: any, n: any, h: any, m: any, t: any, i: any, L: any = o.l || Pr.lines;
      switch (o.ag) {
        case "count": return L[s] ? o.c[s] : null;
        case "sum": return (o.c ? o.c[s] : L[s]) ? o.s[s] : null;
        case "avg": return o.c[s] ? o.s[s] / o.c[s] : null; case "div": return o.c[s] ? o.s[s] * o.k / o.c[s] : null;
        case "min": case "max": return isFinite(o.x[s]) ? o.x[s] : null;
        case "diff": return L[s] && o.set[s] ? o.set[s].size : null;      // (a cell whose every line is empty counted nothing: empty, never 0)
      }
      a = o.list[s]; if (!a || !a.length) return null; n = a.length;
      if (o.ag === "med") { if (!a.sorted) { a.sort(function (p: any, q: any) { return p - q; }); a.sorted = 1; } h = n >> 1; return n % 2 ? a[h] : (a[h - 1] + a[h]) / 2; }
      if (n < 2) return null; for (m = 0, i = 0; i < n; i++) m += a[i]; m /= n; for (t = 0, i = 0; i < n; i++) t += (a[i] - m) * (a[i] - m); return Math.sqrt(t / (n - 1));
    }
    function agOf(vi: number): string { var v = V[vi], x = pv.v[vi]; return v.g ? (x.ag === "diff" ? "diff" : "count") : x.ag || v.own || "sum"; }
    // a measure that is not a line's own figure: asked of the engine level by level, its answers found by their members' names
    var ASKED: any = {}, PAIRS: any = {};
    function asked(vi: number, i: number, j: any) {
      var id = vi + ":" + i + ":" + j; if (ASKED[id]) return ASKED[id];
      var m: any = ASKED[id] = new Map(), A: any = S.ask ? S.ask(vi, i, j, keptOf(W.R, i), keptOf(W.C, j), sig) : null; if (!A) return m;
      if (!i && !j) { if (A.total != null) m.set("0|0", A.total); return m; }
      Object.keys(A.v || {}).forEach(function (k: any) { var cut = i && j ? k.indexOf(CUT) : -1, a: any = i ? node(W.R, i, cut < 0 ? k : k.slice(0, cut)) : 0, b: any = j ? node(W.C, j, cut < 0 ? k : k.slice(cut + 1)) : 0; if (a >= 0 && b >= 0 && A.v[k] != null) m.set(a + "|" + b, A.v[k]); });
      return m;
    }
    // the node of a path, made where the lines' own members do not hold it (a person counted under the one member they stand under)
    function node(Ls: any, i: number, p: any): number {
      var L: any = Ls[i], id = find(L, p); if (id >= 0 || !i) return id;
      var cut = p.lastIndexOf(SEP), up = node(Ls, i - 1, cut < 0 ? "" : p.slice(0, cut)); if (up < 0) return -1;
      id = L.n++; L.par.push(up); L.key.push(cut < 0 ? p : p.slice(cut + 1)); L.paths.push(p); L.find.set(p, id); return id;
    }
    function keptOf(Ls: any, i: number) { var out: any = [], d: any; for (d = 1; d <= i; d++) out.push(Ls[d].kept || null); return out; }
    function raw(vi: number, i: number, a: any, j: any, b: any) {
      if (!V[vi]) { var q = asked(vi, i, j).get(a + "|" + b); return q === undefined ? null : q; }
      var Pr: any = PAIRS[i + ":" + j], s = slot(Pr, a, b); if (s < 0) return null;
      return rawOf(filled(Pr, vi), Pr, s);
    }
    // the next level under one: every member of the field that holds a line there. Where the field keeps the largest only, or those
    // of at least so much, what is left of each group stands together as "All others", counted as one member
    function grow(Ls: any, d: any, e: any, G: any, cols: any) {
      var prev = Ls[d - 1], at: any = new Int32Array(N), par: any = [], key: any = [], n1 = G.keys.length + 1, tab = prev.n * n1 <= DENSE ? new Int32Array(prev.n * n1).fill(-1) : null, idx: any = tab ? null : new Map(), i: any, p: any, m: any, k: any, id: any;
      if (tab) for (i = 0; i < N; i++) { p = prev.at ? prev.at[i] : 0; m = G.at[ln[i]]; k = p * n1 + m; id = tab[k]; if (id < 0) { id = tab[k] = par.length; par.push(p); key.push(G.keys[m]); } at[i] = id; }      // (a table where it fits: no look-up a line)
      else for (i = 0; i < N; i++) { p = prev.at ? prev.at[i] : 0; m = G.at[ln[i]]; k = p * n1 + m; id = idx.get(k); if (id === undefined) { id = par.length; idx.set(k, id); par.push(p); key.push(G.keys[m]); } at[i] = id; }
      var L: any = Ls[d] = { n: par.length, par: par, key: key, at: at, F: G, up: prev, e: e };
      var cut = !cols && d === nr && nr > 1 && pv.cut ? pv.cut : 0;      // a pivot kept before: the largest combinations of all its rows, the rest not shown
      if (!(e.top || e.min != null || cut) || !pv.v.length || (cut && L.n <= cut + 1)) return;
      var val: any = new Array(L.n), rootL = root(), Pr: any, o: any;
      if (V[0]) { Pr = cols ? pairOf(rootL, L) : pairOf(L, rootL); o = fill(Pr, Object.assign({}, V[0], { ag: agOf(0) })); for (i = 0; i < L.n; i++) val[i] = rawOf(o, Pr, i); }
      else { var before = keptOf(Ls, d - 1).concat([null]), A: any = S.ask ? (cols ? S.ask(0, 0, d, [], before, sig + "?") : S.ask(0, d, 0, before, [], sig + "?")) : null, ps = paths(L); for (i = 0; i < L.n; i++) val[i] = A && A.v && A.v[ps[i]] != null ? A.v[ps[i]] : null; }
      var ks: any = kids(L), to = new Int32Array(L.n).fill(-1), np: any = [], nk: any = [], kept = new Map(), ups = paths(prev), big: any = null, hid: any = [];
      if (cut) { big = new Uint8Array(L.n); Array.from({ length: L.n }, function (x: any, a: any) { return a; }).sort(function (a: any, b: any) { return (val[b] || 0) - (val[a] || 0) || a - b; }).slice(0, cut).forEach(function (a: any) { big[a] = 1; }); }
      ks.forEach(function (list: any, pa: any) {
        var s = list.slice().sort(function (a: any, b: any) { return (val[b] == null ? -Infinity : val[b]) - (val[a] == null ? -Infinity : val[a]); }), stay = s;
        if (big) stay = s.filter(function (a: any) { return big[a]; });
        if (e.min != null) stay = stay.filter(function (a: any) { return val[a] != null && val[a] >= e.min; });
        if (e.top && stay.length > e.top + (stay.length === s.length ? 1 : 0)) stay = stay.slice(0, e.top);      // one left over is shown as itself, never as "All others" of one
        if (stay.length === s.length) { list.forEach(function (a: any) { to[a] = np.length; np.push(pa); nk.push(key[a]); }); return; }
        var on: any = {}; stay.forEach(function (a: any) { on[a] = 1; }); var set = new Set();
        list.forEach(function (a: any) { if (on[a]) { to[a] = np.length; np.push(pa); nk.push(key[a]); set.add(key[a]); } });
        var rest = np.length; np.push(pa); nk.push(REST); list.forEach(function (a: any) { if (!on[a]) to[a] = rest; }); kept.set(ups[pa], set); if (big) hid.push(rest);
      });
      for (i = 0; i < N; i++) at[i] = to[at[i]];
      L.was = L.n; L.n = np.length; L.par = np; L.key = nk; L.kids = null; L.paths = null; L.find = null; if (kept.size) L.kept = kept;
      if (hid.length) { L.hid = new Uint8Array(L.n); hid.forEach(function (a: any) { L.hid[a] = 1; }); }
    }
    var W: any = { pv: pv, n: N, F: F, nr: nr, nc: nc, R: [root()], C: [root()] }, d: any;
    for (d = 1; d <= nr; d++) grow(W.R, d, pv.r[d - 1], F[d - 1], false);
    for (d = 1; d <= nc; d++) grow(W.C, d, pv.c[d - 1], F[nr + d - 1], true);
    // every figure worked out now, once: nothing walks the lines at an open, a shut, an order or a look
    var vi: any, i0: any, j0: any;
    // the finest pair by one pass down the lines; every other rolled up from the one under it (its rows' level, else its columns')
    for (i0 = nr; i0 >= 0; i0--) for (j0 = nc; j0 >= 0; j0--) PAIRS[i0 + ":" + j0] = i0 === nr && j0 === nc ? pairOf(W.R[nr], W.C[nc]) : i0 < nr ? rolled(PAIRS[(i0 + 1) + ":" + j0], W.R[i0], W.C[j0], i0 ? W.R[i0 + 1].par : null, false) : rolled(PAIRS[i0 + ":" + (j0 + 1)], W.R[i0], W.C[j0], j0 ? W.C[j0 + 1].par : null, true);
    for (vi = 0; vi < pv.v.length; vi++) for (i0 = 0; i0 <= nr; i0++) for (j0 = 0; j0 <= nc; j0++) { if (V[vi]) raw(vi, i0, 0, j0, 0); else asked(vi, i0, j0); }
    // what a pivot kept before never showed: the combinations past its largest, and a group that holds none of the largest (their
    // figures stay in every total, as they were)
    var vis: any = null, a0: any;
    if (nr > 1 && W.R[nr].hid) { vis = []; for (d = 1; d <= nr; d++) vis[d] = new Uint8Array(W.R[d].n); for (a0 = 0; a0 < W.R[nr].n; a0++) vis[nr][a0] = W.R[nr].hid[a0] ? 0 : 1; for (d = nr; d > 1; d--) for (a0 = 0; a0 < W.R[d].n; a0++) if (vis[d][a0]) vis[d - 1][W.R[d].par[a0]] = 1; }
    W.R.concat(W.C).forEach(function (L: any) { if (L.up) kids(L); }); Object.keys(PAIRS).forEach(function (k: any) { var Pr: any = PAIRS[k]; Pr.at = Pr.from = Pr.to = Pr.occ = Pr.ka = Pr.kb = Pr.A = Pr.B = null; Pr.vals.forEach(function (o: any) { if (o) o.u = null; }); });

    // ---- what stands on screen: the order, the columns, the rows
    function kind(L: any): string { return L.F && L.F.kind ? L.F.kind : "word"; }
    function label(L: any, id: any) { var k: any = L.key[id]; if (k === REST) return "All others"; var nm = L.F && L.F.names; return nm ? nm(k) : k; }
    // siblings in order: days and steps as they run, words by the first value's total, largest first (or by name, where the tile
    // says so); a heading pressed orders by its figure; "All others" always last
    var ORD: any = {};      // an order worked out is kept: the same group under the same heading pressed is not ordered again
    function order(Ls: any, i: number, list: any, so: any, cols: any) {
      var id = (cols ? "c" : "r") + i + "|" + (list.length ? Ls[i].par[list[0]] : -1) + "|" + (so ? so.name ? "n" + so.dir : so.v + ":" + so.j + ":" + so.b + ":" + so.dir : ""); if (!ORD[id] || ORD[id].n !== list.length) { ORD[id] = order0(Ls, i, list, so, cols); ORD[id].n = list.length; } return ORD[id];
    }
    function order0(Ls: any, i: number, list: any, so: any, cols: any) {
      var L: any = Ls[i], kd = kind(L), by = "v", dir = -1, val: any = null;
      if (so && !so.name) { dir = so.dir; val = function (a: any) { return raw(so.v, i, a, so.j, so.b); }; }
      else if (kd === "day") by = "k"; else if (kd === "fig") by = "f";
      else if (so || S.byName || !pv.v.length) by = "n";
      else val = function (a: any) { return cols ? raw(0, 0, 0, i, a) : raw(0, i, a, 0, 0); };
      if (by !== "v") dir = so && so.name ? so.dir : 1;
      var memo: Loose = {}, q: any, e: any; for (q = 0; q < list.length; q++) { e = list[q]; memo[e] = by === "v" ? val(e) : by === "f" ? +L.key[e] : by === "k" ? L.key[e] : String(label(L, e)); }      // what each is ordered by, read once: a comparison asks nothing
      var byN = by === "n" && ask.sorter(list.map(function (z: any) { return memo[z]; }), L.F && L.F.sheet);      // amounts by their figure: 5% before 10%
      return list.slice().sort(function (a: any, b: any) {
        var ra = L.key[a] === REST, rb = L.key[b] === REST; if (ra || rb) return ra === rb ? 0 : ra ? 1 : -1;
        if (by === "f" && (L.key[a] === "" || L.key[b] === "")) return L.key[a] === L.key[b] ? 0 : L.key[a] === "" ? 1 : -1;      // a figure's empty cells: after its steps
        var x = memo[a], y = memo[b];
        if (by === "v" && (x == null || y == null)) return x == null ? (y == null ? a - b : 1) : -1;      // what has no figure stands last, whichever way the order runs
        if (by === "k") return (x < y ? -1 : x > y ? 1 : 0) * dir; if (by === "f") return (x - y) * dir; if (by === "n") return (byN ? byN(x, y) : x.localeCompare(y)) * dir || a - b;
        return (x - y) * dir || a - b;
      });
    }
    // the columns: every member of the first field, under it the second's with its total, then the total of all
    W.cols = function () {
      var out: any = [], C = W.C;
      var away = function (j: any, a: any) { return pv.c[j - 1].rest === 0 && C[j].key[a] === REST; };
      if (nc) order(C, 1, kids(C[1])[0], null, true).forEach(function (a: any) {
        if (away(1, a)) return;
        if (nc > 1) { order(C, 2, kids(C[2])[a], null, true).forEach(function (b: any) { if (!away(2, b)) out.push({ j: 2, b: b, up: a }); }); if (pv.sub !== 0) out.push({ j: 1, b: a, sub: true }); }
        else out.push({ j: 1, b: a, up: 0 });
      });
      if (!nc || pv.tot !== 0) out.push({ j: 0, b: 0, grand: true });
      return out;
    };
    W.colId = function (c: any) { return c.grand ? "*" : c.j + ":" + paths(W.C[c.j])[c.b]; };
    W.col = function (id: any) { if (id === "*") return { j: 0, b: 0, grand: true }; var cut = id.indexOf(":"), j = +id.slice(0, cut), b: any = j >= 1 && j <= nc ? find(W.C[j], id.slice(cut + 1)) : -1; return b < 0 ? null : { j: j, b: b }; };
    W.folded = function (cols: any, d: any) { return !!(cols ? W.C : W.R)[d + 1].kept; };      // a field's largest only, or those of at least so much, left something out
    W.was = function (cols: any, d: any) { var L: any = (cols ? W.C : W.R)[d + 1]; return L.was || L.n; };      // how many members a field held before the largest only gathered the rest
    W.rowId = function (r: any) { return r.i + ":" + paths(W.R[r.i])[r.a]; };
    // is a group open: a visit's own word first (`open`), then what is kept (`op`: those that stand the other way than `st` says)
    W.opens = function (id: any, open: any) { return open && id in open ? !!open[id] : (pv.st === "shut") === ((pv.op || []).indexOf(id) >= 0); };
    // the look of the same pivot changed (totals, sub-totals, how rows stand, what is open): nothing is worked out again
    W.look = function (p: any) { pv = p; return W; };
    W.label = function (cols: any, i: number, id: any) { return label((cols ? W.C : W.R)[i], id); };
    W.keyOf = function (cols: any, i: number, id: any) { return (cols ? W.C : W.R)[i].key[id]; };
    // the rows in order: view { open: { a row's id: true | false }, sort: { name, dir } | { c: a column's id, v, dir }, hit(i, a): a
    // search }. One column (a group's row, then what is under it) or side by side (what is under it, then its total's row)
    W.rows = function (view: any) {
      view = view || {}; var R = W.R, out: any = [], side = pv.lay === "side" && nr > 1, so: any = null, open = view.open || {}, hit = view.hit || null, seen: any = null, i: any, a: any, nosub = pv.sub === 0;
      if (view.sort && view.sort.name) so = { name: 1, dir: view.sort.dir || 1 };
      else if (view.sort) { var c = W.col(view.sort.c); if (c && pv.v[view.sort.v]) so = { v: view.sort.v, j: c.j, b: c.b, dir: view.sort.dir || -1 }; }
      if (hit) {                                                       // a search: 1 the row itself says it, 2 a row under it does
        seen = []; for (i = 1; i <= nr; i++) { seen[i] = new Uint8Array(R[i].n); for (a = 0; a < R[i].n; a++) if (hit(i, a)) seen[i][a] = 1; }
        for (i = nr; i > 1; i--) for (a = 0; a < R[i].n; a++) if (seen[i][a]) seen[i - 1][R[i].par[a]] |= 2;
      }
      (function walk(i: number, pa: any, lead: any, under: any) {
        if (i > nr) return;
        order(R, i, kids(R[i])[pa], so, false).forEach(function (a: any) {
          if ((vis && !vis[i][a]) || (hit && !under && !seen[i][a]) || (pv.r[i - 1].rest === 0 && R[i].key[a] === REST)) return;
          var own: any = !!hit && !!(seen[i][a] & 1), grp = i < nr, id = i + ":" + paths(R[i])[a], op = grp && (hit ? true : W.opens(id, open));
          if (!side || !op) { out.push({ i: i, a: a, d: i - 1, open: grp ? op : null, lead: side ? lead : null, bare: nosub && op }); if (op) walk(i + 1, a, null, under || own); }      // bare: an open group with sub-totals hidden says its name alone
          else { walk(i + 1, a, lead.concat([{ i: i, a: a }]), under || own); if (!nosub) out.push({ i: i, a: a, d: i - 1, sub: true }); }
          if (side) lead = [];
        });
      })(1, 0, side ? [] : null, false);
      if (!nr || pv.tot !== 0) out.push({ i: 0, a: 0, d: 0, total: true });
      return out;
    };
    W.groups = function () { var out: any = [], i: any, a: any; for (i = 1; i < nr; i++) for (a = 0; a < W.R[i].n; a++) out.push(i + ":" + paths(W.R[i])[a]); return out; };
    W.raw = function (vi: number, r: any, c: any) { return raw(vi, r.i, r.a, c.j, c.b); };
    // whether a column of the last field holds a line of its own for a value counted from some of them: a period none of whose lines it counts is no period before another
    var HELD: any = {}; function held(vi: number, b: any) { var h = HELD[vi], x: any; if (!h) { h = HELD[vi] = {}; for (x = 0; x < N; x++) if (ON[vi][ln[x]]) h[W.C[nc].at[x]] = 1; } return !!h[b]; }
    // a figure as it is shown. `cols`: the columns as they stand (a running figure and a change read the columns beside it)
    W.shown = function (vi: number, r: any, c: any, cols: any) {
      var as = pv.v[vi].as || "", q = raw(vi, r.i, r.a, c.j, c.b), out: any = { v: q, as: PCT[as] ? "pct" : as === "idx" ? "idx" : as === "rank" || as === "rnk" ? "rank" : "", signed: as === "dif" || as === "pdf" };
      if (!as || (q == null && as !== "run" && as !== "rup")) return out;
      var of: any = function (t: any) { return t ? q / t * 100 : null; }, sib: any, at: any, t: any, k: any, b: any, y: any, any: any;
      if (as === "row") out.v = of(raw(vi, r.i, r.a, 0, 0));
      else if (as === "col") out.v = of(raw(vi, 0, 0, c.j, c.b));
      else if (as === "tot") out.v = of(raw(vi, 0, 0, 0, 0));
      else if (as === "par") out.v = of(r.i ? raw(vi, r.i - 1, W.R[r.i].par[r.a], c.j, c.b) : q);
      else if (as === "idx") { var ra = raw(vi, r.i, r.a, 0, 0), cb = raw(vi, 0, 0, c.j, c.b), g = raw(vi, 0, 0, 0, 0); out.v = ra && cb ? q * g / (ra * cb) : null; }
      else if (as === "rank" || as === "rnk") {
        if (!r.i || W.R[r.i].key[r.a] === REST) { out.v = null; return out; }      // the total and "All others" have no rank, and are ranked against by none
        sib = kids(W.R[r.i])[W.R[r.i].par[r.a]]; for (t = 1, k = 0; k < sib.length; k++) { if (W.R[r.i].key[sib[k]] === REST) continue; y = raw(vi, r.i, sib[k], c.j, c.b); if (y != null && (as === "rank" ? y > q : y < q)) t++; } out.v = t;
      } else {                                                         // along the columns that stand beside it: running, and the change on the one before
        sib = (cols || []).filter(function (z: any) { return !z.sub && !z.grand && z.j === c.j && z.up === c.up && (!ON || !moves(pv.v[vi]) || held(vi, z.b)); }); at = -1; sib.forEach(function (z: any, n: any) { if (z.b === c.b) at = n; });
        if (at < 0 || c.sub || c.grand) { out.v = null; return out; }
        if (as === "dif" || as === "pdf") { b = at ? raw(vi, r.i, r.a, c.j, sib[at - 1].b) : null; out.v = b == null ? null : as === "dif" ? q - b : b > 0 ? (q - b) / b * 100 : null; if (as === "pdf" && b != null && b <= 0) out.dash = true; }      // from nought or below a change in percent says nothing: a dash
        else { for (t = 0, any = false, k = 0; k <= at; k++) { y = raw(vi, r.i, r.a, c.j, sib[k].b); if (y != null) any = true; t += y || 0; } if (!any) { out.v = null; return out; }      /* (a period with no lines keeps what ran up to it) */ if (as === "run") out.v = t; else { for (y = t, k = at + 1; k < sib.length; k++) y += raw(vi, r.i, r.a, c.j, sib[k].b) || 0; out.v = y ? t / y * 100 : null; } }
      }
      return out;
    };
    // what a figure is made of: its lines, and the members that name it, a row's then a column's ([a field's place in rows then columns, the member])
    // (`vi`: a value counted from lines of its own; none: the pivot's)
    W.what = function (r: any, c: any, vi: number) {
      var Pr: any = PAIRS[r.i + ":" + c.j], s = Pr ? slot(Pr, r.a, c.b) : -1, own: any = [], i: any, a: any;
      for (i = r.i, a = r.a; i >= 1; a = W.R[i].par[a], i--) own.unshift([i - 1, W.R[i].key[a]]);
      var across: any = []; for (i = c.j, a = c.b; i >= 1; a = W.C[i].par[a], i--) across.unshift([nr + i - 1, W.C[i].key[a]]);
      return { n: s < 0 ? null : ON ? (vi == null ? null : W.lines(r, c, vi).length) : Pr.lines[s], row: own, col: across };
    };
    // the lines behind a figure, by their numbers (walked when they are asked for, never before)
    W.lines = function (r: any, c: any, vi: number) { var M = ON && (ON[vi] || ON.all), A: any = W.R[r.i].at, B = W.C[c.j].at, out: any = [], x: any; for (x = 0; x < N; x++) if ((!M || M[ln[x]]) && (!A || A[x] === r.a) && (!B || B[x] === c.b)) out.push(ln[x]); return out; };
    return W;
  }
  // a list's column as groups, where the engine's own columns are switched off: { at: each line's group (-1 none), keys }
  function group(every: readonly any[], c: any): Group {
    var at: any = new Int32Array(every.length), keys: any[] = [], seen: any = new Map(), i: any, v: any, k: any, g: any, f = typeof c === "function" ? c : null;
    for (i = 0; i < every.length; i++) { v = every[i] ? f ? f(every[i]) : every[i][c] : undefined; if (v == null) { at[i] = -1; continue; } k = String(v); g = seen.get(k); if (g === undefined) { g = keys.length; seen.set(k, g); keys.push(k); } at[i] = g; }
    return { at: at, keys: keys };
  }

  // ---- the fields of a pivot over a list of lines, for the app and a downloaded file alike. Who holds the lines says what they hold:
  //   A { every: the lines, once(key, work): kept with that list, kind(k) -> "day" | "word" | "fig", raw(k) -> fn(line) -> the value as kept,
  //       groups(k)? -> the lines as groups of that value, name(k, value) -> a member's words (a date's: "2026-03" or a day), day(k) -> fn(line) ->
  //       its day's number or null (none: the column holds months alone), fig(k) -> fn(line) -> its figure, fmt(k, v), month(key)? -> in words }
  //   -> { group(e) -> { at, keys, kind, names } a field as a column, line(e, value?) -> fn(line) -> its member, path(fs, sets, value?) -> fn(line) ->
  //        the members of several fields as one key, column(k), step(e), narrow(ln, pv) -> the lines the pivot's own filters let through }
  function fields(A: FieldsAsk): Fields {
    var PE = ask.periods(), every = A.every;
    function nice(x: number) { x = Math.round(x * 1e6) / 1e6; return x; }
    function col(k: string) { return A.once("pvc|" + k, function () { var of: any = A.fig(k), a: any = new Array(every.length), i: any; for (i = 0; i < a.length; i++) a[i] = of(every[i]); return column(a); }); }
    function stepOf(e: PivotField) {
      if (e.w) return e.w;
      return A.once("pvw|" + e.k, function () { var c = col(e.k), s = c.unit ? ask.exact().S : 1, lo = Infinity, hi = -Infinity, i: any; for (i = 0; i < c.v.length; i++) if (c.has[i]) { lo = Math.min(lo, c.v[i] / s); hi = Math.max(hi, c.v[i] / s); } return isFinite(lo) ? step(lo, hi) : 1; });
    }
    function member(e: PivotField, v: any) { var n = A.name(e.k, v); return A.kind(e.k) === "day" ? PE.key(n, e.g || "m") : String(n); }
    // a date by its week or its day : the period its day stands in, its month where the line has no day
    function byDay(e: PivotField) { return e.g === "w" || e.g === "d" ? (A.kind(e.k) === "day" && A.day && A.day(e.k)) || null : null; }
    function line(e: PivotField, value?: ((line: any) => any) | null) {
      if (A.kind(e.k) === "fig") { var of: any = A.fig(e.k), w = stepOf(e); return function (r: any) { var x = of(r); return typeof x === "number" && isFinite(x) ? String(nice(Math.floor(x / w) * w)) : ""; }; }      // (an empty cell: the member of its own, as `bins` makes it)
      var d = byDay(e), f = value || A.raw(e.k); return function (r: any) { var n = d ? d(r) : null, v: any; if (n != null) return PE.key(PE.day(n), e.g); v = f(r); return v == null ? null : member(e, v); };
    }
    function days(e: PivotField, d: (line: any) => number | null) {
      var at: any = new Int32Array(every.length), keys: any[] = [], ix: Loose = {}, seen: any = new Map(), f = A.raw(e.k), i: any, n: any, m: any, k: any, w: any;
      for (i = 0; i < at.length; i++) { n = d(every[i]); m = n == null ? "m" + f(every[i]) : Math.floor(n); k = seen.get(m); if (k === undefined) { w = n == null ? member(e, f(every[i])) : PE.key(PE.day(m), e.g); if (!Object.prototype.hasOwnProperty.call(ix, w)) { ix[w] = keys.length; keys.push(w); } seen.set(m, k = ix[w]); } at[i] = k; }
      return { at: at, keys: keys };
    }
    function groupOf(e: PivotField) {
      return A.once("pvg|" + e.k + "|" + (e.g || "") + "|" + (e.w || ""), function () {
        var kd = A.kind(e.k), G: any, d: any;
        if (kd === "fig") { var w = stepOf(e), say = function (x: any) { x = nice(x); return x % 1 ? String(x) : A.fmt(e.k, x); }; G = bins(col(e.k), w); G.kind = "fig";      // a step that is not whole says its own places (0 to 7.5), never rounded to the next whole
          G.names = function (k: any) { return k === "" ? "Not given" : G.whole ? (w === 1 ? A.fmt(e.k, +k) : A.fmt(e.k, +k) + " to " + A.fmt(e.k, +k + w - 1)) : say(+k) + " to " + say(+k + w); }; return G; }      // whole figures: 0 to 9, 10 to 19; others: 0 to 0.5, 0.5 to 1
        d = byDay(e); G = d ? days(e, d) : regroup((A.groups && A.groups(e.k)) || group(every, A.raw(e.k)), function (v: any) { return member(e, v); }); G.kind = kd; if (kd === "word" && A.sheet) G.sheet = A.sheet(e.k);      // named as a workbook's sheet shows its figures: ordered by them
        if (kd === "day") G.names = function (k: any) { return (/^\d{4}-\d\d$/.test(k) && A.month && A.month(k)) || PE.name(k); };
        return G;
      });
    }
    function path(fs: readonly PivotField[], sets: readonly any[], value?: any) {
      return function (rs: any, m: any) {
        var fns = fs.map(function (e: any) { return line(e, value ? value(e, rs, m) : null); });
        return function (r: any) { var p = "", k: any, s: any, d: any; for (d = 0; d < fns.length; d++) { k = fns[d](r); if (k == null) return null; s = sets[d] && sets[d].get(p); if (s && !s.has(k)) k = REST; p += (d ? SEP : "") + k; } return p; };
      };
    }
    function own(ln: Lines, pv: Pivot) {
      var tests: { at: Int32Array; drop: Uint8Array }[] = []; pv.f.concat(pv.r, pv.c).forEach(function (e: any) {
        if (!(e.out || []).length) return; var G: any = groupOf(e), drop = new Uint8Array(G.keys.length), any = false;
        G.keys.forEach(function (k: any, x: any) { if (e.out.indexOf(k) >= 0) { drop[x] = 1; any = true; } }); if (any) tests.push({ at: G.at, drop: drop });
      });
      return narrow(ln, tests);
    }
    return { group: groupOf, line: line, path: path, column: col, step: stepOf, narrow: own };
  }
  // the members of a field in the order a list of them stands in: steps by their figure, days as they run, words by their letters
  function listed(G: Group): string[] { var keys = G.keys.slice(); return G.kind === "day" ? keys.sort() : keys.sort(G.kind === "fig" ? function (a: any, b: any) { return a === "" || b === "" ? (a === b ? 0 : a === "" ? 1 : -1) : a - b; } : ask.sorter(keys, G.sheet) || function (a: any, b: any) { return a.localeCompare(b); }); }
  // what a pivot's working out depends on: its fields, values and filters, never its look (so a look changed works nothing out again)
  function core(pv: Pivot): Pivot { var f = function (e: PivotField) { var o: any = Object.assign({}, e); delete o.rest; return o; }; return { r: pv.r.map(f), c: pv.c.map(f), v: pv.v, f: pv.f, cut: pv.cut || 0 }; }
  return { REST: REST, SEP: SEP, CUT: CUT, group: group, column: column, pairs: pairs, regroup: regroup, bins: bins, step: step, narrow: narrow, fields: fields, listed: listed, notes: ask.words.pivotNotes, periods: periods, two: two, work: work, says: ask.words.pivotSays, narrows: ask.words.pivotNarrows, core: core };
}
