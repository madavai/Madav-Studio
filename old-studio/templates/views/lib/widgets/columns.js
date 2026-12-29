/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: columns
*/
// The lines as columns, added in the same order (plan step PF4; the deep review's D2, docs/history/performance-deep-review.md part 5; the
// owner's observation 276: "make this application work super fast ... keeping data 100% accurate on numbers and quality"). Pure: values
// in, values out; nothing here names a page, a screen or a store, and nothing goes by the clock. A page's list of every line is read once
// into columns (a figure's column as 64-bit numbers, a grouping's column as small whole numbers), and a filter's lines are a list of line
// numbers into it, so a sum runs down a column instead of through a function per line. Exactness is way A of part 4.2: the same additions
// in the same order. Each running sum takes its lines left to right in the order the lines stand in the list asked, with the engine's own
// step `(a || 0) + x`, so every figure is the same number by Object.is as the line-by-line way (tools/perf/columns-check.js holds it).
// Since plan step PF9 (way B, exact decimals, PORTAL.exact) a figure's column is added as whole ten-thousandths: every sum is the exact
// decimal in any order, the same number as the line-by-line way's exact steps.
//
//   lines(every, rows)         the line numbers of `rows` in `every` (an Int32Array, in the order of `rows`), or null where a line of
//                              `rows` is not one of `every`'s (the caller then counts line by line, as before); worked out once per list
//   figure(every, c)           column `c` as 64-bit numbers (a Float64Array), or null where a line holds anything but a number there (a
//                              text, a gap: added as numbers they would not be the same figure, so the caller counts line by line)
//   units(every, c)            column `c` as whole ten-thousandths (plan step PF9, PORTAL.exact), or null where a line holds anything but
//                              a decimal of at most four places there, or the column together passes what a 64-bit number holds exactly
//   group(every, c)            column `c` as groups: { at: Int32Array (each line's group, -1 for no value), keys: [the group's key as a
//                              property name, String(value)], n }; the group numbers follow the first line of each group in `every`
//   sums(o)                    the running sums of a figure over the lines `ln`: o { ln, v (a column, or null: 1 a line), a1 (each line's
//                              group, or null), n1, a2, n2, rest1, rest2 (a group's number -> 1 where it is counted under "~"),
//                              both: true when a line with no group on either side is not counted, unit: S when `v` is a column of whole ten-thousandths (PF9: added exactly, given back as figures) }; answers
//                              { all, seen, s1, t1, o1, s2, t2, o2, cell: Map, co, n1seen } where s/t are the sums and whether each was
//                              touched, o the groups in the order each was first touched, co the cells in that order
//   counts                     { sums }: how many sums ran down the columns (the check reads it: the new way was taken)
//   on                         false turns the columns off (the check of every figure with and without; nothing on screen sets it)
PORTAL.columns = (function () {
  var K = { on: true, counts: { sums: 0 } }, WM = typeof WeakMap === "function";
  var IDX = WM ? new WeakMap() : null, LN = WM ? new WeakMap() : null, COLS = WM ? new WeakMap() : null;
  function index(every) {
    var m = IDX.get(every); if (m) return m;
    m = new Map(); for (var i = 0; i < every.length; i++) if (!m.has(every[i])) m.set(every[i], i);
    IDX.set(every, m); return m;
  }
  function lines(every, rows) {
    if (!K.on || !WM || !Array.isArray(every) || !Array.isArray(rows)) return null;
    var got = LN.get(rows); if (got && got.every === every) return got.ln;
    var ln = new Int32Array(rows.length), i;
    if (rows === every) { for (i = 0; i < rows.length; i++) ln[i] = i; }
    else { var m = index(every), j; for (i = 0; i < rows.length; i++) { j = m.get(rows[i]); if (j === undefined) { ln = null; break; } ln[i] = j; } }
    LN.set(rows, { every: every, ln: ln }); return ln;
  }
  function cols(every) { var c = COLS.get(every); if (!c) { c = { f: {}, g: {}, u: {} }; COLS.set(every, c); } return c; }
  function figure(every, c) {
    if (!K.on || !WM || !Array.isArray(every) || typeof c !== "number") return null;
    var per = cols(every).f; if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
    var out = new Float64Array(every.length), r, v;
    for (var i = 0; i < every.length; i++) { r = every[i]; v = r ? r[c] : undefined; if (typeof v !== "number") { out = null; break; } out[i] = v; }
    per[c] = out; return out;
  }
  // column `c` as whole ten-thousandths (plan step PF9: exact decimals, PORTAL.exact), or null where a line holds anything but such a
  // decimal there, or the column's figures together pass what a 64-bit number holds exactly (the caller then counts line by line)
  function units(every, c) {
    var E = PORTAL.exact; if (!K.on || !WM || !E || !Array.isArray(every) || typeof c !== "number") return null;
    var per = cols(every).u; if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
    var out = new Float64Array(every.length), S = E.S, r, v, n, most = 0;
    for (var i = 0; i < every.length; i++) {                          // E.units written out: one pass, no call a line
      r = every[i]; v = r ? r[c] : undefined; if (typeof v !== "number") { out = null; break; }
      n = Math.round(v * S); if (n / S !== v) { out = null; break; }
      out[i] = n; most += Math.abs(n); if (most > 9007199254740991) { out = null; break; }
    }
    per[c] = out; return out;
  }
  function group(every, c) {
    if (!K.on || !WM || !Array.isArray(every) || typeof c !== "number") return null;
    var per = cols(every).g; if (Object.prototype.hasOwnProperty.call(per, c)) return per[c];
    var at = new Int32Array(every.length), keys = [], seen = new Map(), small = [], r, v, k, g;
    for (var i = 0; i < every.length; i++) {
      r = every[i]; v = r ? r[c] : undefined;
      if (v == null) { at[i] = -1; continue; }
      if (typeof v === "number" && v >= 0 && v < 1e6 && v === (v | 0) && !Object.is(v, -0)) {      // a member's number (the usual): no text made per line
        g = small[v]; if (g === undefined) { k = String(v); g = seen.get(k); if (g === undefined) { g = keys.length; seen.set(k, g); keys.push(k); } small[v] = g; } at[i] = g; continue;
      }
      if (typeof v === "object" || typeof v === "symbol" || typeof v === "function") { at = null; break; }      // no plain value: line by line
      k = String(v); g = seen.get(k); if (g === undefined) { g = keys.length; seen.set(k, g); keys.push(k); } at[i] = g;
    }
    per[c] = at ? { at: at, keys: keys, n: keys.length } : null; return per[c];
  }
  // the one loop: each sum takes its lines in the order asked, `(a || 0) + x` as the engine's measures do
  function sums(o) {
    K.counts.sums++;
    var ln = o.ln, v = o.v, a1 = o.a1, a2 = o.a2, n1 = (o.n1 || 0) + 1, n2 = (o.n2 || 0) + 1, R1 = n1 - 1, R2 = n2 - 1, rest1 = o.rest1, rest2 = o.rest2;
    var s1 = new Float64Array(n1), t1 = new Uint8Array(n1), o1 = [], s2 = new Float64Array(n2), t2 = new Uint8Array(n2), o2 = [];
    var n1seen = new Uint8Array(n1), dense = a2 && n1 * n2 <= 4194304, cv = dense ? new Float64Array(n1 * n2) : null, ct = dense ? new Uint8Array(n1 * n2) : null;
    var cell = new Map(), co = [], all = 0, seen = false, i, j, x, a, b, ck, cs;
    for (i = 0; i < ln.length; i++) {
      j = ln[i]; a = a1 ? a1[j] : 0; b = a2 ? a2[j] : 0;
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
    if (o.unit) {                                                       // whole ten-thousandths, added exactly in any order: back to figures (PF9)
      var S = o.unit; all = all / S;
      for (i = 0; i < o1.length; i++) s1[o1[i]] = s1[o1[i]] / S;
      for (i = 0; i < o2.length; i++) s2[o2[i]] = s2[o2[i]] / S;
      if (dense) for (i = 0; i < co.length; i++) cv[co[i]] = cv[co[i]] / S;
      else for (i = 0; i < co.length; i++) cell.set(co[i], cell.get(co[i]) / S);
    }
    if (dense) for (i = 0; i < co.length; i++) cell.set(co[i], cv[co[i]]);
    return { all: all, seen: seen, s1: s1, t1: t1, o1: o1, s2: s2, t2: t2, o2: o2, cell: cell, co: co, n2: n2, n1seen: n1seen, R1: R1, R2: R2 };
  }
  K.lines = lines; K.figure = figure; K.units = units; K.group = group; K.sums = sums;
  return K;
})();
