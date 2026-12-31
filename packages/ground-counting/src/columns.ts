// The lines of a page as columns, added in the same order: a great many lines are summed down a column of plain numbers, without a function a line. Values in, values out.
// The page's list of every line is read once into columns (a figure's as 64-bit numbers, a grouping's as small whole numbers), and a filter's lines are a list of line numbers into it.
// Each running sum takes its lines in the order they stand in the list asked, with the engine's own step `(a || 0) + x`, so every figure is the same number by Object.is as line by line.
// A column of whole ten-thousandths is added exactly, in any order, and given back as figures.
// A column is remembered by the very list it was read from, so the same list has to be handed in again; one set of columns a page (`columnsRules` is asked once).

type Lines = readonly any[];                                          // the lines, each a row of values
type Figures = Float64Array | null;
export interface Group { at: Int32Array; keys: string[]; n: number }  // each line's group (-1: no value), the groups' keys in the order they were first met
interface Kept { f: Record<string, Figures>; g: Record<string, Group | null>; u: Record<string, Figures> }
export interface Asked {
  ln: ArrayLike<number>; v: ArrayLike<number> | null;                 // the line numbers, and a column (none: 1 a line)
  a1?: ArrayLike<number> | null; n1?: number; a2?: ArrayLike<number> | null; n2?: number;      // each line's group on either side
  rest1?: ArrayLike<unknown> | null; rest2?: ArrayLike<unknown> | null;                        // a group's number -> 1 where it is counted by itself, the others together
  unit?: number;                                                      // where `v` is a column of whole ten-thousandths: how many make one
}
export interface Sums { all: number; seen: boolean; s1: Float64Array; t1: Uint8Array; o1: number[]; s2: Float64Array; t2: Uint8Array; o2: number[]; cell: Map<number, number>; co: number[]; n2: number; n1seen: Uint8Array; R1: number; R2: number }
export interface Columns {
  on: boolean;                                                        // false turns the columns off: the check of every figure with and without
  counts: { sums: number };                                           // how many sums ran down the columns
  lines(every: Lines, rows: Lines): Int32Array | null;                // the line numbers of `rows` in `every`; null: a line is not one of them, count line by line
  figure(every: Lines, c: number): Figures;                           // column `c` as numbers; null: a line holds something else there
  units(every: Lines, c: number): Figures;                            // the same as whole ten-thousandths; null: a figure is finer, or all together pass what is held exactly
  group(every: Lines, c: number): Group | null;
  sums(o: Asked): Sums;                                               // the sums of a figure over the lines, by either side and by cell; `o1`, `o2`, `co`: the order each was first touched
}
// How many units make one, from the exact adding: asked each time, for it may be missing.
export interface ColumnsAsk { exact(): { S: number } | null }

export function columnsRules(ask: ColumnsAsk): Columns {
  var K = { on: true, counts: { sums: 0 } } as Columns, WM = typeof WeakMap === "function";
  var IDX: WeakMap<Lines, Map<unknown, number>> = WM ? new WeakMap() : null!, LN: WeakMap<Lines, { every: Lines; ln: Int32Array | null }> = WM ? new WeakMap() : null!, COLS: WeakMap<Lines, Kept> = WM ? new WeakMap() : null!;
  function index(every: Lines): Map<unknown, number> {
    var m = IDX.get(every); if (m) return m;
    m = new Map<unknown, number>(); for (var i = 0; i < every.length; i++) if (!m.has(every[i])) m.set(every[i], i);
    IDX.set(every, m); return m;
  }
  function lines(every: Lines, rows: Lines): Int32Array | null {
    if (!K.on || !WM || !Array.isArray(every) || !Array.isArray(rows)) return null;
    var got = LN.get(rows); if (got && got.every === every) return got.ln;
    var ln: Int32Array | null = new Int32Array(rows.length), i;
    if (rows === every) { for (i = 0; i < rows.length; i++) ln![i] = i; }
    else { var m = index(every), j; for (i = 0; i < rows.length; i++) { j = m.get(rows[i]); if (j === undefined) { ln = null; break; } ln![i] = j; } }
    LN.set(rows, { every: every, ln: ln }); return ln;
  }
  function cols(every: Lines): Kept { var c = COLS.get(every); if (!c) { c = { f: {}, g: {}, u: {} }; COLS.set(every, c); } return c; }
  function figure(every: Lines, c: number): Float64Array | null {
    if (!K.on || !WM || !Array.isArray(every) || typeof c !== "number") return null;
    var per = cols(every).f; if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
    var out: Float64Array | null = new Float64Array(every.length), r, v;
    for (var i = 0; i < every.length; i++) { r = every[i]; v = r ? r[c] : undefined; if (typeof v !== "number") { out = null; break; } out![i] = v; }
    per[c] = out; return out;
  }
  // column `c` as whole ten-thousandths, or null where a line holds anything but such a
  // decimal there, or the column's figures together pass what a 64-bit number holds exactly (the caller then counts line by line)
  function units(every: Lines, c: number): Float64Array | null {
    var E = ask.exact(); if (!K.on || !WM || !E || !Array.isArray(every) || typeof c !== "number") return null;
    var per = cols(every).u; if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
    var out: Float64Array | null = new Float64Array(every.length), S = E.S, r, v, n, most = 0;
    for (var i = 0; i < every.length; i++) {                          // E.units written out: one pass, no call a line
      r = every[i]; v = r ? r[c] : undefined; if (typeof v !== "number") { out = null; break; }
      n = Math.round(v * S); if (n / S !== v) { out = null; break; }
      out![i] = n; most += Math.abs(n); if (most > 9007199254740991) { out = null; break; }
    }
    per[c] = out; return out;
  }
  function group(every: Lines, c: number): Group | null {
    if (!K.on || !WM || !Array.isArray(every) || typeof c !== "number") return null;
    var per = cols(every).g; if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
    var at: Int32Array | null = new Int32Array(every.length), keys: string[] = [], seen = new Map<string, number>(), small: number[] = [], r, v, k: string, g;
    for (var i = 0; i < every.length; i++) {
      r = every[i]; v = r ? r[c] : undefined;
      if (v == null) { at![i] = -1; continue; }
      if (typeof v === "number" && v >= 0 && v < 1e6 && v === (v | 0) && !Object.is(v, -0)) {      // a member's number (the usual): no text made per line
        g = small[v]; if (g === undefined) { k = String(v); g = seen.get(k); if (g === undefined) { g = keys.length; seen.set(k, g); keys.push(k); } small[v] = g; } at![i] = g; continue;
      }
      if (typeof v === "object" || typeof v === "symbol" || typeof v === "function") { at = null; break; }      // no plain value: line by line
      k = String(v); g = seen.get(k); if (g === undefined) { g = keys.length; seen.set(k, g); keys.push(k); } at![i] = g;
    }
    per[c] = at ? { at: at, keys: keys, n: keys.length } : null; return per[c];
  }
  // the one loop: each sum takes its lines in the order asked, `(a || 0) + x` as the engine's measures do
  function sums(o: Asked): Sums {
    K.counts.sums++;
    var ln = o.ln, v = o.v, a1 = o.a1, a2 = o.a2, n1 = (o.n1 || 0) + 1, n2 = (o.n2 || 0) + 1, R1 = n1 - 1, R2 = n2 - 1, rest1 = o.rest1, rest2 = o.rest2;
    var s1 = new Float64Array(n1), t1 = new Uint8Array(n1), o1: number[] = [], s2 = new Float64Array(n2), t2 = new Uint8Array(n2), o2: number[] = [];
    var n1seen = new Uint8Array(n1), dense = a2 && n1 * n2 <= 4194304, cv = dense ? new Float64Array(n1 * n2) : null!, ct = dense ? new Uint8Array(n1 * n2) : null!;
    var cell = new Map<number, number>(), co: number[] = [], all = 0, seen = false, i, j, x, a, b, ck, cs;
    for (i = 0; i < ln.length; i++) {
      j = ln[i]; a = a1 ? a1[j] : 0; b = a2 ? a2[j]! : 0;
      if (a < 0 || b < 0) continue;                                     // a line with no group where one is asked
      if (a1) n1seen[a] = 1;
      if (rest1 && !rest1[a]) a = R1; if (rest2 && !rest2[b]) b = R2;
      x = v ? v[j] : 1; seen = true;
      all = (all || 0) + x;
      if (a1) { if (!t1[a]) { t1[a] = 1; o1.push(a); } s1[a] = (s1[a] || 0) + x; }
      if (a2) {
        if (!t2[b]) { t2[b] = 1; o2.push(b); } s2[b] = (s2[b] || 0) + x;
        ck = a * n2 + b;
        if (dense) { if (!ct[ck]) { ct[ck] = 1; co.push(ck); } cv[ck] = (cv[ck] || 0) + x; }
        else { cs = cell.get(ck); if (cs === undefined) co.push(ck); cell.set(ck, (cs || 0) + x); }
      }
    }
    if (o.unit) {                                                       // whole ten-thousandths, added exactly in any order: back to figures
      var S = o.unit; all = all / S;
      for (i = 0; i < o1.length; i++) s1[o1[i]] = s1[o1[i]] / S;
      for (i = 0; i < o2.length; i++) s2[o2[i]] = s2[o2[i]] / S;
      if (dense) for (i = 0; i < co.length; i++) cv[co[i]] = cv[co[i]] / S;
      else for (i = 0; i < co.length; i++) cell.set(co[i], cell.get(co[i])! / S);
    }
    if (dense) for (i = 0; i < co.length; i++) cell.set(co[i], cv[co[i]]);
    return { all: all, seen: seen, s1: s1, t1: t1, o1: o1, s2: s2, t2: t2, o2: o2, cell: cell, co: co, n2: n2, n1seen: n1seen, R1: R1, R2: R2 };
  }
  K.lines = lines; K.figure = figure; K.units = units; K.group = group; K.sums = sums;
  return K;
}
