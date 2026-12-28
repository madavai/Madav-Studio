// The pivot table's rules (step PT1; the owner, 23 December 2026: "the pivot table is not dynamic in our dashboards"; on the mock: "This is
// great"; "drag, drop, click options. The user should not use their brain"). Pure: values in, values out; nothing here names a page, a
// screen or a store, and nothing goes by the clock. The engine (widgets/forms.js) hands the lines as columns and draws what this answers;
// the right panel (PT1b) sets what is kept through the same rules.
//
// WHAT IS KEPT, one value of a pivot's description (`pv`), the four boxes:
//   { r: [field] Rows, c: [field] Columns (two at most), v: [value] Values, f: [field] Filters,
//     lay: "side" (each row field a column of its own; none: one column), tot: 0 (the totals hidden), xv: "tot" (the further values
//     beside the total alone, as a pivot kept before had them), st: "shut" (it starts with its groups shut),
//     sub: 0 (the sub-totals hidden, apart from the totals of all), op: [a row's id] (the groups that stand the other way than `st` says),
//     so: { name: 1, dir } | { c: a column's id, v, dir } (the order a heading was pressed into on the editing screen) }
//   field: { k: a grouping's key, a day's, or a figure's used as a group; g: y|q|m|w|d how its days are grouped (PORTAL.periods);
//            w: a figure's step; top: the n largest of each group; min: those of at least so much; out: the names left out;
//            rest: 0 with top or min: "All others" not shown (they stay in every total) }
//          what `top` and `min` leave out stands together as one row, "All others", so the rows always add up to their total
//   cut: n, only on a pivot kept before this step with several groupings and "the largest only": the n largest combinations of all its
//        rows, the others not shown and counted in every total, as it drew them; it leaves when a row field is given its own largest
//   value: { m: a measure's key (op, mb, per, uname, unit: a measure of one's own, as a description names it) or k: a grouping, counted;
//            ag: sum|avg|count|diff|min|max|med|sd how a line's own figure is worked out (none: as the measure is);
//            as: row|col|tot|par|run|rup|dif|pdf|rank|rnk|idx how it is shown (none: as it is) }
//
//   clean(pv, K)        what is kept, made safe; K (optional) says what the data holds: { dim(k), day(k) -> "" | "m" | "d", fig(k): a
//                       line's own figure, meas(k) }: a field or a value the data does not hold is left out
//   read(def)           the pivot of a description kept before this step (its dims, split, m, more, pas, top), as it looked
//   of(def)             the pivot of a description, whichever way it is kept; null where it is another chart
//   slots(pv, K)        the engine's own slots written from it ({ m, op, mb, per, uname, unit, dims, split, more, pas, top }), so every
//                       rule that reads a description by its keys reads true values
//   merge(pv, def)      a pivot read again from slots that were changed by their own keys, what they cannot say kept
//   fields(A)           a pivot's fields over a list of lines, for the app and a downloaded file alike; listed(G) the members in a list's order;
//                       notes(pv, W) what the largest only left out, in words
//   narrow(ln, tests)   the lines a pivot's filters let through; column(list), group(list, c), regroup(G, fn), bins(col, w), step(lo, hi): the lines as columns
//   work(pv, S)         the working out, once per list of lines and pivot: S { ln: the counted lines' numbers, fields: [{ at: each line's
//                       member number (-1 none), keys: [member], kind: "word"|"day"|"fig", names? }] rows then columns, vals: [{ v, has,
//                       unit } a line's own figure as a column, { g } a grouping counted, or null: asked of S.ask(vi, i, j, keptR, keptC,
//                       sig) -> { v: { path: figure }, total }], byName, add }. Every total is worked out from the lines under it, an
//                       average, a middle or a count of different ones afresh, never added up. Answers W:
//     W.cols(view)      the columns as they stand; W.rows(view) the rows in order, opened and shut, searched (no line is walked)
//     W.folded(cols, d) whether a field's "the largest only" left members out (they stand as All others)
//     W.raw(vi, row, col) a figure as it is; W.shown(vi, row, col, cols) as it is shown: { v, as: "" | "pct" | "idx" | "rank", signed }
//     W.what(row, col)  what a figure is made of: how many lines, and the members of its row and its column; W.lines(row, col) those lines' numbers
//   says(pv, N)         the sentence of what it shows, as parts: [[words, a name?]]
//   ready(F)            the ready pivots that fit a source's columns: by place, over time, the best, year on year; two ways where fewer than three fit
PORTAL.pivot = (function () {
  var P = PORTAL, SEP = "\u0002", CUT = "\u0001", REST = "~", DENSE = 1048576;
  var LIM = { r: 6, c: 2, v: 8, f: 8, out: 500, op: 200 }, KEY = /^[\w.:@-]{1,40}$/;
  var BOXES = [["f", "Filters", "Only some of the rows"], ["c", "Columns", "Across the top"], ["r", "Rows", "Down the side"], ["v", "Values", "What is worked out"]];
  var AGS = [["sum", "Sum"], ["avg", "Average"], ["count", "Count"], ["diff", "Different"], ["min", "Smallest"], ["max", "Largest"], ["med", "Middle"], ["sd", "Spread"]];
  var SHOWS = [["", "As it is"], ["row", "Share of row"], ["col", "Share of column"], ["tot", "Share of all"], ["par", "Share of its group"], ["run", "Running"], ["rup", "Running %"], ["dif", "Change"], ["pdf", "Change %"],
    ["rank", "Rank, high first"], ["rnk", "Rank, low first"], ["idx", "Weight in the whole"]];
  var OPS = { sub: 1, mul: 1, pct: 1 }, PCT = { row: 1, col: 1, tot: 1, par: 1, rup: 1, pdf: 1 }, AG = {}, SH = {};
  AGS.forEach(function (x) { AG[x[0]] = x[1]; }); SHOWS.forEach(function (x) { SH[x[0]] = x[1]; });
  function line(t, n) { return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function low(t) { return P.exact && P.exact.word ? P.exact.word(t) : String(t); }
  function fid(e) { return e.k + "|" + (e.g || "") + "|" + (e.w || ""); }
  function vid(x) { return [x.m || "", x.k || "", x.op || "", x.mb || "", x.per || "", x.ag || "", x.as || ""].join("|"); }

  // ---- what is kept
  function field(e, K) {
    if (!e || typeof e !== "object" || !KEY.test(String(e.k == null ? "" : e.k))) return null;
    var k = String(e.k), day = K ? K.day(k) || "" : "m", fig = K ? !!K.fig(k) && !K.dim(k) && !day : true, o = { k: k };
    if (K && !day && !fig && !K.dim(k)) return null;
    if (day && P.periods.offers(!K || day === "d").indexOf(e.g) >= 0) o.g = e.g;
    if (fig && +e.w > 0 && isFinite(+e.w)) o.w = +e.w;
    if (+e.top >= 1 && +e.top <= 60 && Math.round(+e.top) === +e.top) o.top = +e.top;
    if (e.min !== "" && e.min != null && isFinite(+e.min)) o.min = +e.min;
    if (e.rest === 0 && (o.top || o.min != null)) o.rest = 0;      // "All others" left out of view (they stay in every total)
    if (Array.isArray(e.out)) { var seen = {}, out = []; e.out.forEach(function (n) { n = String(n).slice(0, 120); if (!seen[n] && out.length < LIM.out) { seen[n] = 1; out.push(n); } }); if (out.length) o.out = out; }
    return o;
  }
  function value(x, K) {
    if (!x || typeof x !== "object") return null; var o;
    if (x.m != null && x.m !== "") {
      if (!KEY.test(String(x.m)) || (K && !K.meas(String(x.m)))) return null; o = { m: String(x.m) };
      if (OPS[x.op] && x.mb && KEY.test(String(x.mb)) && String(x.mb) !== o.m && (!K || K.meas(String(x.mb)))) { o.op = String(x.op); o.mb = String(x.mb); }
      else if (x.per && KEY.test(String(x.per)) && String(x.per) !== o.m && (!K || K.meas(String(x.per)))) o.per = String(x.per);
      var un = line(x.uname, 30), ut = line(x.unit, 8); if (un) o.uname = un; if (ut && (o.op || o.per)) o.unit = ut;
      if (!o.op && !o.per && AG[x.ag] && (!K || K.fig(o.m))) o.ag = x.ag;
    } else if (x.k != null && KEY.test(String(x.k))) { if (K && !K.dim(String(x.k))) return null; o = { k: String(x.k) }; if (x.ag === "diff") o.ag = "diff"; }
    else return null;
    if (x.as && SH[x.as]) o.as = x.as;
    return o;
  }
  function list(a, n, one, K, id) { var seen = {}, out = []; (Array.isArray(a) ? a : []).forEach(function (e) { var o = one(e, K); if (!o || seen[id(o)] || out.length >= n) return; seen[id(o)] = 1; out.push(o); }); return out; }
  function clean(pv, K) {
    if (!pv || typeof pv !== "object") return null;
    var out = { r: list(pv.r, LIM.r, field, K, fid), c: list(pv.c, LIM.r + LIM.c, field, K, fid), v: list(pv.v, LIM.v, value, K, vid), f: list(pv.f, LIM.f, field, K, fid) }, inR = {};
    out.r.forEach(function (e) { inR[fid(e)] = 1; }); out.c = out.c.filter(function (e) { return !inR[fid(e)]; }).slice(0, LIM.c);      // a field stands down the side or across, never both
    out.f.forEach(function (e) { delete e.top; delete e.min; delete e.rest; });
    if (out.r.length > 1 && +pv.cut >= 1 && +pv.cut <= 60 && Math.round(+pv.cut) === +pv.cut && !out.r.some(function (e) { return e.top || e.min != null; })) out.cut = +pv.cut;      // gone once a row field keeps its own largest
    if (pv.lay === "side") out.lay = "side"; if (pv.tot === 0 || pv.tot === "0" || pv.tot === false) out.tot = 0; if (pv.xv === "tot") out.xv = "tot"; if (pv.st === "shut") out.st = "shut";
    if ((out.r.length > 1 || out.c.length > 1) && (pv.sub === 0 || pv.sub === "0" || pv.sub === false)) out.sub = 0;      // sub-totals hidden, apart from the totals of all
    var so = pv.so && typeof pv.so === "object" ? pv.so : null, sd = so && (so.dir === 1 || so.dir === -1) ? so.dir : 0;      // the order a heading was pressed into on the editing screen
    if (sd && so.name) out.so = { name: 1, dir: sd }; else if (sd && typeof so.c === "string" && so.c.length <= 400 && so.v >= 0 && so.v < out.v.length && Math.round(so.v) === so.v) out.so = { c: so.c, v: so.v, dir: sd };
    if (out.r.length > 1 && Array.isArray(pv.op)) {                    // the groups that stand the other way than `st` says: opened one by one, or shut
      var ops = {}, ol = []; pv.op.forEach(function (s) { s = String(s); if (/^\d:/.test(s) && s.length <= 400 && !ops[s] && ol.length < LIM.op) { ops[s] = 1; ol.push(s); } }); if (ol.length) out.op = ol;
    }
    return out;
  }
  // a pivot kept before this step: its groupings down the side, the one it was split by across (its twelve largest, as it drew them),
  // its measure as it was shown, its further measures beside the total alone, its groups shut
  function read(d) {
    d = d && typeof d === "object" ? d : {};
    var split = d.split ? String(d.split) : d.by2 ? String(d.by2) : "", r = [], v = [];
    (Array.isArray(d.dims) ? d.dims : d.by ? [d.by] : []).forEach(function (k) { k = String(k); if (k !== split && !r.some(function (e) { return e.k === k; })) r.push({ k: k }); });
    if (r.length === 1 && +d.top) r[0].top = +d.top;
    var ways = d.ag && typeof d.ag === "object" ? d.ag : {};      // a chart's values as an average, a count ... (step CP1b)
    if (d.m) { var v0 = { m: String(d.m), ag: ways[d.m], op: d.op, mb: d.mb, per: d.per, uname: d.uname, unit: d.unit }; if (d.pas) v0.as = String(d.pas); v.push(v0); }
    (Array.isArray(d.more) ? d.more : []).forEach(function (L) { if (L && L.m) v.push({ m: String(L.m), ag: ways[L.m] }); });
    return clean({ r: r, c: split ? [{ k: split, top: 12 }] : [], v: v, f: [], st: "shut", xv: split && v.length > 1 ? "tot" : "", cut: r.length > 1 ? +d.top : 0 });
  }
  // the pivot a chart's description holds, one kept before its boxes read too; null: it is another chart
  function of(d) { return d && typeof d === "object" && d.form === "pivot" ? clean(d.pv && typeof d.pv === "object" ? d.pv : read(d)) : null; }
  function slots(pv, K) {
    var o = { m: "", op: "", mb: "", per: "", uname: "", unit: "", dims: [], split: "", more: [], pas: "", top: 0 }, real = function (k) { return !K || !!K.dim(k) || !!K.day(k); };
    var v0 = pv.v.filter(function (x) { return x.m; })[0];
    if (v0) { o.m = v0.m; o.op = v0.op || ""; o.mb = v0.mb || ""; o.per = v0.per || ""; o.uname = v0.uname || ""; o.unit = v0.unit || ""; o.pas = { row: 1, col: 1, tot: 1, run: 1 }[v0.as] ? v0.as : ""; }
    pv.r.forEach(function (e) { if (real(e.k) && o.dims.indexOf(e.k) < 0) o.dims.push(e.k); });
    pv.c.forEach(function (e) { if (!o.split && real(e.k) && o.dims.indexOf(e.k) < 0) o.split = e.k; });
    pv.v.forEach(function (x) { if (x.m && x.m !== o.m && !o.more.some(function (L) { return L.m === x.m; })) o.more.push({ m: x.m }); });
    pv.v.forEach(function (x) { if (x.m && !x.op && !x.per && x.ag && x.ag !== "sum" && !(o.ag || {})[x.m]) (o.ag = o.ag || {})[x.m] = x.ag; });
    if (pv.cut) o.top = pv.cut; else if (pv.r[0] && pv.r[0].top) o.top = pv.r[0].top;
    return o;
  }

  // ---- the lines as columns
  // a list of figures as a column: `v` the figures (as whole ten-thousandths where every one is such a decimal and their sum stays
  // exact: `unit`, the engine's own test, PORTAL.exact), `has` which lines hold one (an empty cell is no value)
  function column(vals) {
    var n = vals.length, v = new Float64Array(n), has = new Uint8Array(n), S = P.exact.S, unit = true, most = 0, held = 0, i, x, u;
    for (i = 0; i < n; i++) { x = vals[i]; if (typeof x !== "number" || !isFinite(x)) continue; has[i] = 1; held++; v[i] = x; if (unit) { u = Math.round(x * S); most += Math.abs(u); if (u / S !== x || most > 9007199254740991) unit = false; } }
    if (unit) for (i = 0; i < n; i++) v[i] = Math.round(v[i] * S);
    return { v: v, has: has, unit: unit, gaps: held < n };      // gaps: some cell holds no figure (a sum of such cells alone is no figure)
  }
  // (step R-Total-3, F421) the two figures of each line of a column that is one division, as columns: `pair(line)` -> [what stands over the line, what stands under it], null where that line has no figure
  function pairs(every, pair) { var a = new Array(every.length), b = new Array(every.length), i, p; for (i = 0; i < a.length; i++) { p = pair(every[i]); a[i] = p ? p[0] : null; b[i] = p ? p[1] : null; } return [column(a), column(b)]; }
  // a grouping's column under other names: each member's key through fn (a month to its quarter, a member's number to its name)
  function regroup(G, fn) {
    var to = new Int32Array(G.keys.length), keys = [], at = {}, i, k;
    for (i = 0; i < G.keys.length; i++) { k = String(fn(G.keys[i])); if (!Object.prototype.hasOwnProperty.call(at, k)) { at[k] = keys.length; keys.push(k); } to[i] = at[k]; }
    var out = new Int32Array(G.at.length); for (i = 0; i < out.length; i++) out[i] = G.at[i] < 0 ? -1 : to[G.at[i]];
    return { at: out, keys: keys };
  }
  // a figure used as a group: in steps of w, each named by where it begins
  function bins(col, w) {
    var n = col.v.length, at = new Int32Array(n), keys = [], seen = new Map(), s = col.unit ? P.exact.S : 1, whole = true, i, b, g, x;
    for (i = 0; i < n; i++) { if (!col.has[i]) { g = seen.get(""); if (g === undefined) { g = keys.length; seen.set("", g); keys.push(""); } at[i] = g; continue; } x = col.v[i] / s;      /* (an empty cell: a member of its own, named Not given by who draws it; no line vanishes) */ if (whole && x % 1) whole = false; b = Math.floor(x / w); g = seen.get(b); if (g === undefined) { g = keys.length; seen.set(b, g); keys.push(String(Math.round(b * w * 1e6) / 1e6)); } at[i] = g; }
    return { at: at, keys: keys, whole: whole && w % 1 === 0 };      // whole: whole figures in whole steps, so a step is named by its first and its last (0 to 9, 10 to 19)
  }
  function step(lo, hi) { var span = (hi - lo) || Math.abs(hi) || 1, p = Math.pow(10, Math.floor(Math.log(span / 8) / Math.LN10)), f = span / 8 / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }
  function narrow(ln, tests) {
    if (!tests.length) return ln; var out = new Int32Array(ln.length), n = 0, i, j, t, m, ok;
    for (i = 0; i < ln.length; i++) { ok = true; for (j = 0; j < tests.length; j++) { t = tests[j]; m = t.at[ln[i]]; if (m >= 0 && t.drop[m]) { ok = false; break; } } if (ok) out[n++] = ln[i]; }
    return out.subarray(0, n);
  }

  // ---- a Change between two periods counted from lines of its own (step R-Filter-3, F684): under a filter that ranks each period is ranked by itself, every other value keeps
  // the lines it has. periods(pv, timed) the date fields across such a change runs over, or null where none stands (its last field across is no date); two(pv, ln, each, n) the
  // lines of both lists together, and which of them each value counts (`on`: a mark a line for each value; `on.all`: the lines of the pivot as it is), of n lines in all
  function moves(x) { return x.as === "dif" || x.as === "pdf"; }
  function periods(pv, timed) { var e = pv.c[pv.c.length - 1]; return e && timed(e) && pv.v.some(moves) ? pv.c.filter(timed) : null; }
  function two(pv, ln, each, n) {
    if (pv.v.every(moves)) return { ln: each, on: null }; var a = new Uint8Array(n), b = new Uint8Array(n), out = [], i; for (i = 0; i < ln.length; i++) a[ln[i]] = 1; for (i = 0; i < each.length; i++) b[each[i]] = 1;
    for (i = 0; i < n; i++) if (a[i] || b[i]) out.push(i); var on = pv.v.map(function (x) { return moves(x) ? b : a; }); on.all = a; return { ln: Int32Array.from(out), on: on };
  }
  // a value over some of the lines alone (`m`: a mark a line): as if the others were not there
  function some(v, m) {
    var n = m.length, o = Object.assign({}, v, { on: m }), i; if (v.g) { var no = v.none == null || v.none < 0 ? v.g.keys.length : v.none, at = new Int32Array(n); for (i = 0; i < n; i++) at[i] = m[i] ? v.g.at[i] : no; o.g = { at: at, keys: v.g.keys }; o.none = no; return o; }
    o.has = new Uint8Array(n); if (v.v) o.v = new Float64Array(n); for (i = 0; i < n; i++) if (m[i]) { o.has[i] = v.has ? v.has[i] : 1; if (v.v) o.v[i] = v.v[i]; } o.gaps = true; return o;
  }

  // ---- the working out
  function work(pv, S) {
    var nr = pv.r.length, nc = pv.c.length, F = S.fields, add = S.add || P.exact.add, X = P.exact.S, V = S.vals, ln = S.ln, N, x, f, ON = S.on || null; if (ON) V = V.map(function (v, i) { return v && some(v, ON[i]); });
    // a line with no member under one of the fields is counted nowhere, the total included (the engine's rule of a line of no person)
    if (F.length) { var keep = new Int32Array(ln.length), kn = 0; for (x = 0; x < ln.length; x++) { for (f = 0; f < F.length; f++) if (F[f].at[ln[x]] < 0) break; if (f === F.length) keep[kn++] = ln[x]; } ln = keep.subarray(0, kn); }
    N = ln.length;
    var sig = JSON.stringify([pv.r, pv.c, pv.v[0] || 0]);
    function root() { return { n: 1, par: [-1], key: [""], at: null, F: null, up: null, paths: [""] }; }
    function paths(L) { if (!L.paths || L.paths.length < L.n) { var up = paths(L.up), a = L.paths || (L.paths = []), i; for (i = a.length; i < L.n; i++) a.push((L.up.up ? up[L.par[i]] + SEP : "") + L.key[i]); L.find = null; } return L.paths; }
    function find(L, p) { if (!L.find) { var a = paths(L), m = L.find = new Map(), i; for (i = 0; i < a.length; i++) m.set(a[i], i); } var id = L.find.get(p); return id === undefined ? -1 : id; }
    function kids(L) { if (!L.kids || L.kn !== L.n) { var k = L.kids = [], i; for (i = 0; i < L.up.n; i++) k.push([]); for (i = 0; i < L.n; i++) k[L.par[i]].push(i); L.kn = L.n; } return L.kids; }
    // the cells of one level of rows by one level of columns: each counted line's cell, and how many lines each cell holds
    function pairOf(A, B) {
      var nB = B.n, size = A.n * nB, at = new Int32Array(N), n = 0, idx = null, ka = null, kb = null, i, k, s, a, b;
      if (size <= DENSE) { n = size; for (i = 0; i < N; i++) at[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0); }
      else { idx = new Map(); ka = []; kb = []; for (i = 0; i < N; i++) { a = A.at ? A.at[i] : 0; b = B.at ? B.at[i] : 0; k = a * nB + b; s = idx.get(k); if (s === undefined) { s = n++; idx.set(k, s); ka.push(a); kb.push(b); } at[i] = s; } }
      var lines = new Int32Array(n); for (i = 0; i < N; i++) lines[at[i]]++;
      return { at: at, n: n, nA: A.n, nB: nB, idx: idx, ka: ka, kb: kb, lines: lines, vals: [], A: A, B: B };
    }
    // the cells of a pair that hold a line
    function occOf(Pr) { if (!Pr.occ) { var o = [], s; for (s = 0; s < Pr.n; s++) if (Pr.lines[s]) o.push(s); Pr.occ = Int32Array.from(o); } return Pr.occ; }
    // a pair one level up, rolled up from the cells of the one under it (`Fp`), never from the lines again: `par` each member's own
    // member one level up (none: the level of all), of the rows, or of the columns where `cols`
    function rolled(Fp, A, B, par, cols) {
      var nB = B.n, size = A.n * nB, dense = size <= DENSE, occ = occOf(Fp), m = occ.length, to = new Int32Array(m), lines = dense ? new Int32Array(size) : [], idx = dense ? null : new Map(), ka = dense ? null : [], kb = dense ? null : [], mine = [], n = dense ? size : 0, x, s, a, b, k, t;
      for (x = 0; x < m; x++) {
        s = occ[x]; if (Fp.idx) { a = Fp.ka[s]; b = Fp.kb[s]; } else { a = (s / Fp.nB) | 0; b = s - a * Fp.nB; }
        if (cols) b = par ? par[b] : 0; else a = par ? par[a] : 0;
        if (dense) t = a * nB + b; else { k = a * nB + b; t = idx.get(k); if (t === undefined) { t = n++; idx.set(k, t); lines.push(0); ka.push(a); kb.push(b); } }
        if (!lines[t]) mine.push(t); lines[t] += Fp.lines[s]; to[x] = t;
      }
      return { at: null, n: n, nA: A.n, nB: nB, idx: idx, ka: ka, kb: kb, lines: dense ? lines : Int32Array.from(lines), vals: [], A: A, B: B, from: Fp, to: to, occ: Int32Array.from(mine) };
    }
    // each counted line's cell of a pair, for what cannot be rolled up (the different ones, the middle, the spread): made when asked
    function atOf(Pr) {
      if (Pr.at) return Pr.at; var A = Pr.A, B = Pr.B, nB = Pr.nB, at = Pr.at = new Int32Array(N), i;
      if (!Pr.idx) for (i = 0; i < N; i++) at[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0); else for (i = 0; i < N; i++) at[i] = Pr.idx.get((A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0));
      return at;
    }
    function slot(Pr, a, b) { if (a >= Pr.nA || b >= Pr.nB) return -1; if (!Pr.idx) return a * Pr.nB + b; var s = Pr.idx.get(a * Pr.nB + b); return s === undefined ? -1 : s; }
    // one value in every cell of a pair: a pass down its column in the lines' own order
    function fill(Pr, v, vi) {
      var o = fill0(Pr, v, vi), a, i; if (v.on && !o.l) { a = atOf(Pr); o.l = new Int32Array(Pr.n); for (i = 0; i < N; i++) if (v.on[ln[i]]) o.l[a[i]]++; } return o;      // (`l`: how many of its own lines a cell holds)
    }
    function fill0(Pr, v, vi) {
      var n = Pr.n, at = null, col = v.v, has = v.has, ag = v.ag, o = { ag: ag }, i, j, s, y, d;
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
        o.s = new Float64Array(n); o.c = new Float64Array(n); o.k = v.by || 1; [[v.two[0], o.s], [v.two[1], o.c]].forEach(function (q) { var w = q[0], to = q[1], i, j; for (i = 0; i < N; i++) { j = ln[i]; if (has[j]) to[at[i]] = w.unit ? to[at[i]] + w.v[j] : add(to[at[i]], w.v[j]); } if (w.unit) for (i = 0; i < n; i++) to[i] /= X; }); return o;
      }
      d = v.unit ? X : 1;
      if (ag === "min" || ag === "max") { o.x = new Float64Array(n).fill(ag === "min" ? Infinity : -Infinity); for (i = 0; i < N; i++) { j = ln[i]; if (has && !has[j]) continue; y = col[j] / d; s = at[i]; if (ag === "min" ? y < o.x[s] : y > o.x[s]) o.x[s] = y; } return o; }
      if (ag === "diff") { o.set = new Array(n); for (i = 0; i < N; i++) { j = ln[i]; if (has && !has[j]) continue; s = at[i]; (o.set[s] || (o.set[s] = new Set())).add(col[j]); } return o; }
      o.list = new Array(n); for (i = 0; i < N; i++) { j = ln[i]; if (has && !has[j]) continue; s = at[i]; (o.list[s] || (o.list[s] = [])).push(col[j] / d); }      // the middle and the spread read every figure of the cell
      return o;
    }
    // a value in every cell of a pair, once: the same figure worked out the same way a second time (shown another way) is the first's
    function filled(Pr, vi) {
      if (Pr.vals[vi]) return Pr.vals[vi]; var v = V[vi], ag = agOf(vi), w;
      for (w = 0; w < vi; w++) if (V[w] && Pr.vals[w] && V[w].on === v.on && agOf(w) === ag && (v.g ? V[w].g === v.g : !V[w].g && V[w].v === v.v && V[w].has === v.has && !!V[w].unit === !!v.unit)) return (Pr.vals[vi] = Pr.vals[w]);
      return (Pr.vals[vi] = fill(Pr, Object.assign({}, v, { ag: ag }), vi));
    }
    function up(Pr, f) {
      var n = Pr.n, occ = Pr.from.occ, to = Pr.to, m = occ.length, o = { ag: f.ag }, x, t, y;
      if (f.c) { o.c = new Int32Array(n); for (x = 0; x < m; x++) o.c[to[x]] += f.c[occ[x]]; }
      if (f.u) { o.u = new Float64Array(n); for (x = 0; x < m; x++) o.u[to[x]] += f.u[occ[x]]; o.s = new Float64Array(n); for (t = 0; t < n; t++) o.s[t] = o.u[t] / X; }
      if (f.l) { o.l = new Int32Array(n); for (x = 0; x < m; x++) o.l[to[x]] += f.l[occ[x]]; }
      if (f.x) { o.x = new Float64Array(n).fill(f.ag === "min" ? Infinity : -Infinity); for (x = 0; x < m; x++) { y = f.x[occ[x]]; t = to[x]; if (f.ag === "min" ? y < o.x[t] : y > o.x[t]) o.x[t] = y; } }
      return o;
    }
    function rawOf(o, Pr, s) {
      var a, n, h, m, t, i, L = o.l || Pr.lines;
      switch (o.ag) {
        case "count": return L[s] ? o.c[s] : null;
        case "sum": return (o.c ? o.c[s] : L[s]) ? o.s[s] : null;
        case "avg": return o.c[s] ? o.s[s] / o.c[s] : null; case "div": return o.c[s] ? o.s[s] * o.k / o.c[s] : null;
        case "min": case "max": return isFinite(o.x[s]) ? o.x[s] : null;
        case "diff": return L[s] && o.set[s] ? o.set[s].size : null;      // (a cell whose every line is empty counted nothing: empty, never 0; F267)
      }
      a = o.list[s]; if (!a || !a.length) return null; n = a.length;
      if (o.ag === "med") { if (!a.sorted) { a.sort(function (p, q) { return p - q; }); a.sorted = 1; } h = n >> 1; return n % 2 ? a[h] : (a[h - 1] + a[h]) / 2; }
      if (n < 2) return null; for (m = 0, i = 0; i < n; i++) m += a[i]; m /= n; for (t = 0, i = 0; i < n; i++) t += (a[i] - m) * (a[i] - m); return Math.sqrt(t / (n - 1));
    }
    function agOf(vi) { var v = V[vi], x = pv.v[vi]; return v.g ? (x.ag === "diff" ? "diff" : "count") : x.ag || v.own || "sum"; }
    // a measure that is not a line's own figure: asked of the engine level by level, its answers found by their members' names
    var ASKED = {}, PAIRS = {};
    function asked(vi, i, j) {
      var id = vi + ":" + i + ":" + j; if (ASKED[id]) return ASKED[id];
      var m = ASKED[id] = new Map(), A = S.ask ? S.ask(vi, i, j, keptOf(W.R, i), keptOf(W.C, j), sig) : null; if (!A) return m;
      if (!i && !j) { if (A.total != null) m.set("0|0", A.total); return m; }
      Object.keys(A.v || {}).forEach(function (k) { var cut = i && j ? k.indexOf(CUT) : -1, a = i ? node(W.R, i, cut < 0 ? k : k.slice(0, cut)) : 0, b = j ? node(W.C, j, cut < 0 ? k : k.slice(cut + 1)) : 0; if (a >= 0 && b >= 0 && A.v[k] != null) m.set(a + "|" + b, A.v[k]); });
      return m;
    }
    // the node of a path, made where the lines' own members do not hold it (a person counted under the one member they stand under)
    function node(Ls, i, p) {
      var L = Ls[i], id = find(L, p); if (id >= 0 || !i) return id;
      var cut = p.lastIndexOf(SEP), up = node(Ls, i - 1, cut < 0 ? "" : p.slice(0, cut)); if (up < 0) return -1;
      id = L.n++; L.par.push(up); L.key.push(cut < 0 ? p : p.slice(cut + 1)); L.paths.push(p); L.find.set(p, id); return id;
    }
    function keptOf(Ls, i) { var out = [], d; for (d = 1; d <= i; d++) out.push(Ls[d].kept || null); return out; }
    function raw(vi, i, a, j, b) {
      if (!V[vi]) { var q = asked(vi, i, j).get(a + "|" + b); return q === undefined ? null : q; }
      var Pr = PAIRS[i + ":" + j], s = slot(Pr, a, b); if (s < 0) return null;
      return rawOf(filled(Pr, vi), Pr, s);
    }
    // the next level under one: every member of the field that holds a line there. Where the field keeps the largest only, or those
    // of at least so much, what is left of each group stands together as "All others", counted as one member
    function grow(Ls, d, e, G, cols) {
      var prev = Ls[d - 1], at = new Int32Array(N), par = [], key = [], n1 = G.keys.length + 1, tab = prev.n * n1 <= DENSE ? new Int32Array(prev.n * n1).fill(-1) : null, idx = tab ? null : new Map(), i, p, m, k, id;
      if (tab) for (i = 0; i < N; i++) { p = prev.at ? prev.at[i] : 0; m = G.at[ln[i]]; k = p * n1 + m; id = tab[k]; if (id < 0) { id = tab[k] = par.length; par.push(p); key.push(G.keys[m]); } at[i] = id; }      // (a table where it fits: no look-up a line)
      else for (i = 0; i < N; i++) { p = prev.at ? prev.at[i] : 0; m = G.at[ln[i]]; k = p * n1 + m; id = idx.get(k); if (id === undefined) { id = par.length; idx.set(k, id); par.push(p); key.push(G.keys[m]); } at[i] = id; }
      var L = Ls[d] = { n: par.length, par: par, key: key, at: at, F: G, up: prev, e: e };
      var cut = !cols && d === nr && nr > 1 && pv.cut ? pv.cut : 0;      // a pivot kept before: the largest combinations of all its rows, the rest not shown
      if (!(e.top || e.min != null || cut) || !pv.v.length || (cut && L.n <= cut + 1)) return;
      var val = new Array(L.n), rootL = root(), Pr, o;
      if (V[0]) { Pr = cols ? pairOf(rootL, L) : pairOf(L, rootL); o = fill(Pr, Object.assign({}, V[0], { ag: agOf(0) })); for (i = 0; i < L.n; i++) val[i] = rawOf(o, Pr, i); }
      else { var before = keptOf(Ls, d - 1).concat([null]), A = S.ask ? (cols ? S.ask(0, 0, d, [], before, sig + "?") : S.ask(0, d, 0, before, [], sig + "?")) : null, ps = paths(L); for (i = 0; i < L.n; i++) val[i] = A && A.v && A.v[ps[i]] != null ? A.v[ps[i]] : null; }
      var ks = kids(L), to = new Int32Array(L.n).fill(-1), np = [], nk = [], kept = new Map(), ups = paths(prev), big = null, hid = [];
      if (cut) { big = new Uint8Array(L.n); Array.from({ length: L.n }, function (x, a) { return a; }).sort(function (a, b) { return (val[b] || 0) - (val[a] || 0) || a - b; }).slice(0, cut).forEach(function (a) { big[a] = 1; }); }
      ks.forEach(function (list, pa) {
        var s = list.slice().sort(function (a, b) { return (val[b] == null ? -Infinity : val[b]) - (val[a] == null ? -Infinity : val[a]); }), stay = s;
        if (big) stay = s.filter(function (a) { return big[a]; });
        if (e.min != null) stay = stay.filter(function (a) { return val[a] != null && val[a] >= e.min; });
        if (e.top && stay.length > e.top + (stay.length === s.length ? 1 : 0)) stay = stay.slice(0, e.top);      // one left over is shown as itself, never as "All others" of one
        if (stay.length === s.length) { list.forEach(function (a) { to[a] = np.length; np.push(pa); nk.push(key[a]); }); return; }
        var on = {}; stay.forEach(function (a) { on[a] = 1; }); var set = new Set();
        list.forEach(function (a) { if (on[a]) { to[a] = np.length; np.push(pa); nk.push(key[a]); set.add(key[a]); } });
        var rest = np.length; np.push(pa); nk.push(REST); list.forEach(function (a) { if (!on[a]) to[a] = rest; }); kept.set(ups[pa], set); if (big) hid.push(rest);
      });
      for (i = 0; i < N; i++) at[i] = to[at[i]];
      L.was = L.n; L.n = np.length; L.par = np; L.key = nk; L.kids = null; L.paths = null; L.find = null; if (kept.size) L.kept = kept;
      if (hid.length) { L.hid = new Uint8Array(L.n); hid.forEach(function (a) { L.hid[a] = 1; }); }
    }
    var W = { pv: pv, n: N, F: F, nr: nr, nc: nc, R: [root()], C: [root()] }, d;
    for (d = 1; d <= nr; d++) grow(W.R, d, pv.r[d - 1], F[d - 1], false);
    for (d = 1; d <= nc; d++) grow(W.C, d, pv.c[d - 1], F[nr + d - 1], true);
    // every figure worked out now, once: nothing walks the lines at an open, a shut, an order or a look
    var vi, i0, j0;
    // the finest pair by one pass down the lines; every other rolled up from the one under it (its rows' level, else its columns')
    for (i0 = nr; i0 >= 0; i0--) for (j0 = nc; j0 >= 0; j0--) PAIRS[i0 + ":" + j0] = i0 === nr && j0 === nc ? pairOf(W.R[nr], W.C[nc]) : i0 < nr ? rolled(PAIRS[(i0 + 1) + ":" + j0], W.R[i0], W.C[j0], i0 ? W.R[i0 + 1].par : null, false) : rolled(PAIRS[i0 + ":" + (j0 + 1)], W.R[i0], W.C[j0], j0 ? W.C[j0 + 1].par : null, true);
    for (vi = 0; vi < pv.v.length; vi++) for (i0 = 0; i0 <= nr; i0++) for (j0 = 0; j0 <= nc; j0++) { if (V[vi]) raw(vi, i0, 0, j0, 0); else asked(vi, i0, j0); }
    // what a pivot kept before never showed: the combinations past its largest, and a group that holds none of the largest (their
    // figures stay in every total, as they were)
    var vis = null, a0;
    if (nr > 1 && W.R[nr].hid) { vis = []; for (d = 1; d <= nr; d++) vis[d] = new Uint8Array(W.R[d].n); for (a0 = 0; a0 < W.R[nr].n; a0++) vis[nr][a0] = W.R[nr].hid[a0] ? 0 : 1; for (d = nr; d > 1; d--) for (a0 = 0; a0 < W.R[d].n; a0++) if (vis[d][a0]) vis[d - 1][W.R[d].par[a0]] = 1; }
    W.R.concat(W.C).forEach(function (L) { if (L.up) kids(L); }); Object.keys(PAIRS).forEach(function (k) { var Pr = PAIRS[k]; Pr.at = Pr.from = Pr.to = Pr.occ = Pr.ka = Pr.kb = Pr.A = Pr.B = null; Pr.vals.forEach(function (o) { if (o) o.u = null; }); });

    // ---- what stands on screen: the order, the columns, the rows
    function kind(L) { return L.F && L.F.kind ? L.F.kind : "word"; }
    function label(L, id) { var k = L.key[id]; if (k === REST) return "All others"; var nm = L.F && L.F.names; return nm ? nm(k) : k; }
    // siblings in order: days and steps as they run, words by the first value's total, largest first (or by name, where the tile
    // says so); a heading pressed orders by its figure; "All others" always last
    var ORD = {};      // an order worked out is kept: the same group under the same heading pressed is not ordered again
    function order(Ls, i, list, so, cols) {
      var id = (cols ? "c" : "r") + i + "|" + (list.length ? Ls[i].par[list[0]] : -1) + "|" + (so ? so.name ? "n" + so.dir : so.v + ":" + so.j + ":" + so.b + ":" + so.dir : ""); if (!ORD[id] || ORD[id].n !== list.length) { ORD[id] = order0(Ls, i, list, so, cols); ORD[id].n = list.length; } return ORD[id];
    }
    function order0(Ls, i, list, so, cols) {
      var L = Ls[i], kd = kind(L), by = "v", dir = -1, val = null;
      if (so && !so.name) { dir = so.dir; val = function (a) { return raw(so.v, i, a, so.j, so.b); }; }
      else if (kd === "day") by = "k"; else if (kd === "fig") by = "f";
      else if (so || S.byName || !pv.v.length) by = "n";
      else val = function (a) { return cols ? raw(0, 0, 0, i, a) : raw(0, i, a, 0, 0); };
      if (by !== "v") dir = so && so.name ? so.dir : 1;
      var memo = {}, q, e; for (q = 0; q < list.length; q++) { e = list[q]; memo[e] = by === "v" ? val(e) : by === "f" ? +L.key[e] : by === "k" ? L.key[e] : String(label(L, e)); }      // what each is ordered by, read once: a comparison asks nothing
      var byN = by === "n" && P.names ? P.names.sorter(list.map(function (z) { return memo[z]; }), L.F && L.F.sheet) : null;      // amounts by their figure: 5% before 10% (step KN1)
      return list.slice().sort(function (a, b) {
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
      var out = [], C = W.C;
      var away = function (j, a) { return pv.c[j - 1].rest === 0 && C[j].key[a] === REST; };
      if (nc) order(C, 1, kids(C[1])[0], null, true).forEach(function (a) {
        if (away(1, a)) return;
        if (nc > 1) { order(C, 2, kids(C[2])[a], null, true).forEach(function (b) { if (!away(2, b)) out.push({ j: 2, b: b, up: a }); }); if (pv.sub !== 0) out.push({ j: 1, b: a, sub: true }); }
        else out.push({ j: 1, b: a, up: 0 });
      });
      if (!nc || pv.tot !== 0) out.push({ j: 0, b: 0, grand: true });
      return out;
    };
    W.colId = function (c) { return c.grand ? "*" : c.j + ":" + paths(W.C[c.j])[c.b]; };
    W.col = function (id) { if (id === "*") return { j: 0, b: 0, grand: true }; var cut = id.indexOf(":"), j = +id.slice(0, cut), b = j >= 1 && j <= nc ? find(W.C[j], id.slice(cut + 1)) : -1; return b < 0 ? null : { j: j, b: b }; };
    W.folded = function (cols, d) { return !!(cols ? W.C : W.R)[d + 1].kept; };      // a field's largest only, or those of at least so much, left something out
    W.was = function (cols, d) { var L = (cols ? W.C : W.R)[d + 1]; return L.was || L.n; };      // how many members a field held before the largest only gathered the rest
    W.rowId = function (r) { return r.i + ":" + paths(W.R[r.i])[r.a]; };
    // is a group open: a visit's own word first (`open`), then what is kept (`op`: those that stand the other way than `st` says)
    W.opens = function (id, open) { return open && id in open ? !!open[id] : (pv.st === "shut") === ((pv.op || []).indexOf(id) >= 0); };
    // the look of the same pivot changed (totals, sub-totals, how rows stand, what is open): nothing is worked out again
    W.look = function (p) { pv = p; return W; };
    W.label = function (cols, i, id) { return label((cols ? W.C : W.R)[i], id); };
    W.keyOf = function (cols, i, id) { return (cols ? W.C : W.R)[i].key[id]; };
    // the rows in order: view { open: { a row's id: true | false }, sort: { name, dir } | { c: a column's id, v, dir }, hit(i, a): a
    // search }. One column (a group's row, then what is under it) or side by side (what is under it, then its total's row)
    W.rows = function (view) {
      view = view || {}; var R = W.R, out = [], side = pv.lay === "side" && nr > 1, so = null, open = view.open || {}, hit = view.hit || null, seen = null, i, a, nosub = pv.sub === 0;
      if (view.sort && view.sort.name) so = { name: 1, dir: view.sort.dir || 1 };
      else if (view.sort) { var c = W.col(view.sort.c); if (c && pv.v[view.sort.v]) so = { v: view.sort.v, j: c.j, b: c.b, dir: view.sort.dir || -1 }; }
      if (hit) {                                                       // a search: 1 the row itself says it, 2 a row under it does
        seen = []; for (i = 1; i <= nr; i++) { seen[i] = new Uint8Array(R[i].n); for (a = 0; a < R[i].n; a++) if (hit(i, a)) seen[i][a] = 1; }
        for (i = nr; i > 1; i--) for (a = 0; a < R[i].n; a++) if (seen[i][a]) seen[i - 1][R[i].par[a]] |= 2;
      }
      (function walk(i, pa, lead, under) {
        if (i > nr) return;
        order(R, i, kids(R[i])[pa], so, false).forEach(function (a) {
          if ((vis && !vis[i][a]) || (hit && !under && !seen[i][a]) || (pv.r[i - 1].rest === 0 && R[i].key[a] === REST)) return;
          var own = !!hit && !!(seen[i][a] & 1), grp = i < nr, id = i + ":" + paths(R[i])[a], op = grp && (hit ? true : W.opens(id, open));
          if (!side || !op) { out.push({ i: i, a: a, d: i - 1, open: grp ? op : null, lead: side ? lead : null, bare: nosub && op }); if (op) walk(i + 1, a, null, under || own); }      // bare: an open group with sub-totals hidden says its name alone
          else { walk(i + 1, a, lead.concat([{ i: i, a: a }]), under || own); if (!nosub) out.push({ i: i, a: a, d: i - 1, sub: true }); }
          if (side) lead = [];
        });
      })(1, 0, side ? [] : null, false);
      if (!nr || pv.tot !== 0) out.push({ i: 0, a: 0, d: 0, total: true });
      return out;
    };
    W.groups = function () { var out = [], i, a; for (i = 1; i < nr; i++) for (a = 0; a < W.R[i].n; a++) out.push(i + ":" + paths(W.R[i])[a]); return out; };
    W.raw = function (vi, r, c) { return raw(vi, r.i, r.a, c.j, c.b); };
    // whether a column of the last field holds a line of its own for a value counted from some of them: a period none of whose lines it counts is no period before another
    var HELD = {}; function held(vi, b) { var h = HELD[vi], x; if (!h) { h = HELD[vi] = {}; for (x = 0; x < N; x++) if (ON[vi][ln[x]]) h[W.C[nc].at[x]] = 1; } return !!h[b]; }
    // a figure as it is shown. `cols`: the columns as they stand (a running figure and a change read the columns beside it)
    W.shown = function (vi, r, c, cols) {
      var as = pv.v[vi].as || "", q = raw(vi, r.i, r.a, c.j, c.b), out = { v: q, as: PCT[as] ? "pct" : as === "idx" ? "idx" : as === "rank" || as === "rnk" ? "rank" : "", signed: as === "dif" || as === "pdf" };
      if (!as || (q == null && as !== "run" && as !== "rup")) return out;
      var of = function (t) { return t ? q / t * 100 : null; }, sib, at, t, k, b, y, any;
      if (as === "row") out.v = of(raw(vi, r.i, r.a, 0, 0));
      else if (as === "col") out.v = of(raw(vi, 0, 0, c.j, c.b));
      else if (as === "tot") out.v = of(raw(vi, 0, 0, 0, 0));
      else if (as === "par") out.v = of(r.i ? raw(vi, r.i - 1, W.R[r.i].par[r.a], c.j, c.b) : q);
      else if (as === "idx") { var ra = raw(vi, r.i, r.a, 0, 0), cb = raw(vi, 0, 0, c.j, c.b), g = raw(vi, 0, 0, 0, 0); out.v = ra && cb ? q * g / (ra * cb) : null; }
      else if (as === "rank" || as === "rnk") {
        if (!r.i || W.R[r.i].key[r.a] === REST) { out.v = null; return out; }      // the total and "All others" have no rank, and are ranked against by none
        sib = kids(W.R[r.i])[W.R[r.i].par[r.a]]; for (t = 1, k = 0; k < sib.length; k++) { if (W.R[r.i].key[sib[k]] === REST) continue; y = raw(vi, r.i, sib[k], c.j, c.b); if (y != null && (as === "rank" ? y > q : y < q)) t++; } out.v = t;
      } else {                                                         // along the columns that stand beside it: running, and the change on the one before
        sib = (cols || []).filter(function (z) { return !z.sub && !z.grand && z.j === c.j && z.up === c.up && (!ON || !moves(pv.v[vi]) || held(vi, z.b)); }); at = -1; sib.forEach(function (z, n) { if (z.b === c.b) at = n; });
        if (at < 0 || c.sub || c.grand) { out.v = null; return out; }
        if (as === "dif" || as === "pdf") { b = at ? raw(vi, r.i, r.a, c.j, sib[at - 1].b) : null; out.v = b == null ? null : as === "dif" ? q - b : b > 0 ? (q - b) / b * 100 : null; if (as === "pdf" && b != null && b <= 0) out.dash = true; }      // from nought or below a change in percent says nothing: a dash
        else { for (t = 0, any = false, k = 0; k <= at; k++) { y = raw(vi, r.i, r.a, c.j, sib[k].b); if (y != null) any = true; t += y || 0; } if (!any) { out.v = null; return out; }      /* (a period with no lines keeps what ran up to it) */ if (as === "run") out.v = t; else { for (y = t, k = at + 1; k < sib.length; k++) y += raw(vi, r.i, r.a, c.j, sib[k].b) || 0; out.v = y ? t / y * 100 : null; } }
      }
      return out;
    };
    // what a figure is made of: its lines, and the members that name it, a row's then a column's ([a field's place in rows then columns, the member])
    // (`vi`: a value counted from lines of its own; none: the pivot's)
    W.what = function (r, c, vi) {
      var Pr = PAIRS[r.i + ":" + c.j], s = Pr ? slot(Pr, r.a, c.b) : -1, own = [], i, a;
      for (i = r.i, a = r.a; i >= 1; a = W.R[i].par[a], i--) own.unshift([i - 1, W.R[i].key[a]]);
      var across = []; for (i = c.j, a = c.b; i >= 1; a = W.C[i].par[a], i--) across.unshift([nr + i - 1, W.C[i].key[a]]);
      return { n: s < 0 ? null : ON ? (vi == null ? null : W.lines(r, c, vi).length) : Pr.lines[s], row: own, col: across };
    };
    // the lines behind a figure, by their numbers (walked when they are asked for, never before)
    W.lines = function (r, c, vi) { var M = ON && (ON[vi] || ON.all), A = W.R[r.i].at, B = W.C[c.j].at, out = [], x; for (x = 0; x < N; x++) if ((!M || M[ln[x]]) && (!A || A[x] === r.a) && (!B || B[x] === c.b)) out.push(ln[x]); return out; };
    return W;
  }
  // a pivot whose slots were changed by their own keys (a measure, a grouping, the split of a description): read again from them, and
  // what the slots cannot say kept where the same field or measure still stands (its days' group, its names left out, how it is worked
  // out and shown), with the Filters box and its look
  function merge(old, d) {
    var pv = read(d); if (!old) return pv; pv.v = values(old, d, pv.v);
    var take = function (list, was, id, keys) { var used = {}; list.forEach(function (e) { was.some(function (w, i) { if (used[i] || id(w) !== id(e)) return false; used[i] = 1; keys.forEach(function (k) { if (w[k] != null && e[k] == null) e[k] = w[k]; }); return true; }); }); };
    // the largest only: the slot says one number (the first row field's, or the combinations' of a pivot kept before). Where it was not
    // changed, every field keeps its own as it stood; where it was, the slot's word stands for the first field or the combinations
    var same = (+d.top || 0) === (old.cut || (old.r[0] && old.r[0].top) || 0);
    if (same) { delete pv.cut; pv.r.forEach(function (e) { delete e.top; }); if (old.cut) pv.cut = old.cut; }
    take(pv.r, old.r.concat(old.c), function (e) { return e.k; }, ["g", "w", "min", "out", "rest"]); take(same ? pv.r : pv.r.slice(1), old.r.concat(old.c), function (e) { return e.k; }, ["top"]); take(pv.c, old.c.concat(old.r), function (e) { return e.k; }, ["g", "w", "min", "out", "top", "rest"]);
    pv.f = old.f; ["lay", "tot", "sub", "op", "so"].forEach(function (k) { if (old[k] != null) pv[k] = old[k]; }); if (old.st) pv.st = old.st; else delete pv.st; if (old.xv) pv.xv = old.xv; else delete pv.xv;
    return clean(pv);
  }
  // the Values box after a measure of the slots was changed (a chart's head, Measure; Further measures): only the value that was changed
  // changes, worked out and shown as it was; every other stays as it stood, a share of the same measure among them (F269)
  function values(old, d, now) {
    var was = slots(old), v = JSON.parse(JSON.stringify(old.v)), own = ["m", "op", "mb", "per", "uname", "unit"], at = -1, more = (Array.isArray(d.more) ? d.more : []).map(function (L) { return L && String(L.m || ""); }).filter(Boolean), had = was.more.map(function (L) { return L.m; });
    v.forEach(function (x, i) { if (at < 0 && x.m) at = i; });
    if (at < 0) return now;                                            // no measure stood in Values: as the slots say
    if (own.some(function (k) { return String(d[k] || "") !== String(was[k] || ""); }) && now[0]) { var y = {}; own.concat(["ag", "as"]).forEach(function (k) { var z = own.indexOf(k) < 0 ? v[at][k] : now[0][k]; if (z) y[k] = z; }); v[at] = y; }
    if (String(d.pas || "") !== String(was.pas || "")) { if (d.pas) v[at].as = String(d.pas); else delete v[at].as; }
    if (more.join("|") !== had.join("|")) {
      if (more.length === had.length) had.forEach(function (m, i) { if (m !== more[i]) v.some(function (x, j) { if (j === at || x.m !== m) return false; x.m = more[i]; return true; }); });
      else { v = v.filter(function (x, j) { return j === at || !x.m || had.indexOf(x.m) < 0 || more.indexOf(x.m) >= 0; }); more.forEach(function (m) { if (had.indexOf(m) < 0) v.push({ m: m }); }); }
    }
    return v;
  }
  // a list's column as groups, where the engine's own columns are switched off: { at: each line's group (-1 none), keys }
  function group(every, c) {
    var at = new Int32Array(every.length), keys = [], seen = new Map(), i, v, k, g, f = typeof c === "function" ? c : null;
    for (i = 0; i < every.length; i++) { v = every[i] ? f ? f(every[i]) : every[i][c] : undefined; if (v == null) { at[i] = -1; continue; } k = String(v); g = seen.get(k); if (g === undefined) { g = keys.length; seen.set(k, g); keys.push(k); } at[i] = g; }
    return { at: at, keys: keys };
  }

  // ---- the fields of a pivot over a list of lines, for the app and a downloaded file alike. Who holds the lines says what they hold:
  //   A { every: the lines, once(key, work): kept with that list, kind(k) -> "day" | "word" | "fig", raw(k) -> fn(line) -> the value as kept,
  //       groups(k)? -> the lines as groups of that value, name(k, value) -> a member's words (a date's: "2026-03" or a day), day(k) -> fn(line) ->
  //       its day's number or null (none: the column holds months alone), fig(k) -> fn(line) -> its figure, fmt(k, v), month(key)? -> in words }
  //   -> { group(e) -> { at, keys, kind, names } a field as a column, line(e, value?) -> fn(line) -> its member, path(fs, sets, value?) -> fn(line) ->
  //        the members of several fields as one key, column(k), step(e), narrow(ln, pv) -> the lines the pivot's own filters let through }
  function fields(A) {
    var PE = P.periods, every = A.every;
    function nice(x) { x = Math.round(x * 1e6) / 1e6; return x; }
    function col(k) { return A.once("pvc|" + k, function () { var of = A.fig(k), a = new Array(every.length), i; for (i = 0; i < a.length; i++) a[i] = of(every[i]); return column(a); }); }
    function stepOf(e) {
      if (e.w) return e.w;
      return A.once("pvw|" + e.k, function () { var c = col(e.k), s = c.unit ? P.exact.S : 1, lo = Infinity, hi = -Infinity, i; for (i = 0; i < c.v.length; i++) if (c.has[i]) { lo = Math.min(lo, c.v[i] / s); hi = Math.max(hi, c.v[i] / s); } return isFinite(lo) ? step(lo, hi) : 1; });
    }
    function member(e, v) { var n = A.name(e.k, v); return A.kind(e.k) === "day" ? PE.key(n, e.g || "m") : String(n); }
    // a date by its week or its day (F74): the period its day stands in, its month where the line has no day
    function byDay(e) { return e.g === "w" || e.g === "d" ? (A.kind(e.k) === "day" && A.day && A.day(e.k)) || null : null; }
    function line(e, value) {
      if (A.kind(e.k) === "fig") { var of = A.fig(e.k), w = stepOf(e); return function (r) { var x = of(r); return typeof x === "number" && isFinite(x) ? String(nice(Math.floor(x / w) * w)) : ""; }; }      // (an empty cell: the member of its own, as `bins` makes it)
      var d = byDay(e), f = value || A.raw(e.k); return function (r) { var n = d ? d(r) : null, v; if (n != null) return PE.key(PE.day(n), e.g); v = f(r); return v == null ? null : member(e, v); };
    }
    function days(e, d) {
      var at = new Int32Array(every.length), keys = [], ix = {}, seen = new Map(), f = A.raw(e.k), i, n, m, k, w;
      for (i = 0; i < at.length; i++) { n = d(every[i]); m = n == null ? "m" + f(every[i]) : Math.floor(n); k = seen.get(m); if (k === undefined) { w = n == null ? member(e, f(every[i])) : PE.key(PE.day(m), e.g); if (!Object.prototype.hasOwnProperty.call(ix, w)) { ix[w] = keys.length; keys.push(w); } seen.set(m, k = ix[w]); } at[i] = k; }
      return { at: at, keys: keys };
    }
    function groupOf(e) {
      return A.once("pvg|" + e.k + "|" + (e.g || "") + "|" + (e.w || ""), function () {
        var kd = A.kind(e.k), G, d;
        if (kd === "fig") { var w = stepOf(e), say = function (x) { x = nice(x); return x % 1 ? String(x) : A.fmt(e.k, x); }; G = bins(col(e.k), w); G.kind = "fig";      // a step that is not whole says its own places (0 to 7.5), never rounded to the next whole
          G.names = function (k) { return k === "" ? "Not given" : G.whole ? (w === 1 ? A.fmt(e.k, +k) : A.fmt(e.k, +k) + " to " + A.fmt(e.k, +k + w - 1)) : say(+k) + " to " + say(+k + w); }; return G; }      // whole figures: 0 to 9, 10 to 19; others: 0 to 0.5, 0.5 to 1
        d = byDay(e); G = d ? days(e, d) : regroup((A.groups && A.groups(e.k)) || group(every, A.raw(e.k)), function (v) { return member(e, v); }); G.kind = kd; if (kd === "word" && A.sheet) G.sheet = A.sheet(e.k);      // named as a workbook's sheet shows its figures: ordered by them (PORTAL.names)
        if (kd === "day") G.names = function (k) { return (/^\d{4}-\d\d$/.test(k) && A.month && A.month(k)) || PE.name(k); };
        return G;
      });
    }
    function path(fs, sets, value) {
      return function (rs, m) {
        var fns = fs.map(function (e) { return line(e, value ? value(e, rs, m) : null); });
        return function (r) { var p = "", k, s, d; for (d = 0; d < fns.length; d++) { k = fns[d](r); if (k == null) return null; s = sets[d] && sets[d].get(p); if (s && !s.has(k)) k = REST; p += (d ? SEP : "") + k; } return p; };
      };
    }
    function own(ln, pv) {
      var tests = []; pv.f.concat(pv.r, pv.c).forEach(function (e) {
        if (!(e.out || []).length) return; var G = groupOf(e), drop = new Uint8Array(G.keys.length), any = false;
        G.keys.forEach(function (k, x) { if (e.out.indexOf(k) >= 0) { drop[x] = 1; any = true; } }); if (any) tests.push({ at: G.at, drop: drop });
      });
      return narrow(ln, tests);
    }
    return { group: groupOf, line: line, path: path, column: col, step: stepOf, narrow: own };
  }
  // what a pivot left out by the largest only, in words, as a pivot always said it: ["the 5 largest of 12, the rest together"]
  function notes(pv, W) {
    var out = []; if (pv.cut && W.folded(false, pv.r.length - 1)) out.push("the " + pv.cut + " largest of " + W.was(false, pv.r.length - 1) + ", the rest together");
    pv.r.forEach(function (e, d) { if (e.top && W.folded(false, d)) out.push((d ? "the " + e.top + " largest of each group" : "the " + e.top + " largest of " + W.was(false, d)) + (e.rest === 0 ? ", the rest not shown" : ", the rest together")); });
    return out;
  }
  // the members of a field in the order a list of them stands in: steps by their figure, days as they run, words by their letters
  function listed(G) { var keys = G.keys.slice(); return G.kind === "day" ? keys.sort() : keys.sort(G.kind === "fig" ? function (a, b) { return a === "" || b === "" ? (a === b ? 0 : a === "" ? 1 : -1) : a - b; } : (P.names && P.names.sorter(keys, G.sheet)) || function (a, b) { return a.localeCompare(b); }); }

  // ---- in words
  function valueName(x, label) {
    if (x.uname) return x.uname; var ag = x.k ? x.ag || "count" : x.ag || "";
    var base = ag === "avg" ? "Average " + low(label) : ag === "count" ? "Count of " + low(label) : ag === "diff" ? "Different " + low(label) : ag === "min" ? "Smallest " + low(label) : ag === "max" ? "Largest " + low(label) : ag === "med" ? "Middle " + low(label) : ag === "sd" ? "Spread of " + low(label) : label;
    return x.as ? base + ", " + low(SH[x.as]) : base;
  }
  function fieldName(e, label) { var g = e.g ? P.periods.word(e.g) : ""; return label + (g && g.toLowerCase() !== String(label).toLowerCase() ? ", " + low(g) : "") + (e.w ? ", in steps of " + e.w : ""); }      // "Order date, quarter"; a column named Month by month is "Month"
  // "Shows Revenue for each Region, then Country, across Quarter, only 2026.": N { field(e) -> its name, value(x) -> its name, only(e) -> what
  // a filter keeps, in words, or "" where it keeps everything, words(t)? -> the app's own words in the reader's language, num(n)? -> a figure
  // written, own()? -> the tile's own filters in words, cuts(e)? -> whether a field's largest only can leave anything out (it holds more members) }
  function says(pv, N) {
    var out = [], put = function (t, b) { out.push(b ? [t, 1] : [t]); }, join = function (list, name, sep) { list.forEach(function (e, i) { if (i) put(sep); put(name(e), true); }); };
    if (!pv.v.length) put("Nothing to work out yet"); else { put("Shows "); join(pv.v, N.value, " and "); }
    if (pv.r.length) { put(" for each "); join(pv.r, N.field, ", then "); }
    if (pv.c.length) { put(", across "); join(pv.c, N.field, ", then "); }
    out = out.concat(narrows(pv, N)); put("."); return out;
  }
  // all that narrows the figures, the sentence's own words (", only Shop", ", keeping the 5 largest of Product"): under a picture of the table too
  function narrows(pv, N) {
    var out = [], put = function (t, b) { out.push(b ? [t, 1] : [t]); };
    var only = pv.f.concat(pv.r, pv.c).map(function (e) { return N.only ? N.only(e) : ""; }).filter(Boolean);
    if (only.length) { put(", only "); only.forEach(function (t, i) { if (i) put(" and "); put(t, true); }); }
    // what else narrows the figures is said too (the reviewer's F81): a field that keeps its largest or those of at least so much, and the tile's own filter
    pv.r.concat(pv.c).forEach(function (e) {
      if (e.top && (!N.cuts || N.cuts(e))) { put(", keeping "); put(N.words ? N.words("the " + e.top + " largest") : "the " + e.top + " largest", true); put(" of "); put(N.field(e), true); }
      if (e.min != null) { put(", keeping "); put(N.field(e), true); put(" of at least "); put(N.num ? N.num(e.min) : String(e.min), true); }
    });
    (N.own ? N.own() : []).forEach(function (t) { put(", where "); put(t, true); });
    return out;
  }
  // ---- the ready pivots, worked out from the source's own columns: F [{ k, label, kind: "word"|"day"|"fig"|"own", n: its different
  // members, years (a day), place: it names places }] -> [{ id, name, pv }], only those that fit
  var PLACE = /(^|[^a-z])(countr(y|ies)|region|city|cities|state|province|market|territor(y|ies)|site|location|place|area|zone|continent|pays|pa[i\u00ed]s|r[e\u00e9]gi[o\u00f3]n|ville|ciudad)([^a-z]|$)/i;
  function ready(F) {
    F = F || []; var words = F.filter(function (c) { return c.kind === "word" && c.n > 1; }), day = F.filter(function (c) { return c.kind === "day"; })[0], fig = F.filter(function (c) { return c.kind === "fig" || c.kind === "own"; })[0], out = [];
    if (!fig) return out;
    var val = function (as) { var v = Object.assign({}, fig.v || { m: fig.k }); if (as) v.as = as; return v; }, few = function (a, b) { return a.n - b.n; }, f = function (c, g) { var e = { k: c.k }; if (g) e.g = g; return e; };
    var places = words.filter(function (c) { return c.place || PLACE.test(c.label); }).sort(few).slice(0, 2), fine = words.filter(function (c) { return c.n <= 200; }).sort(function (a, b) { return b.n - a.n; })[0], small = words.filter(function (c) { return c.n <= 8; }).sort(few)[0];
    var broad = words.slice().sort(few).slice(0, 2);
    if (places.length) out.push({ id: "place", name: "By place", pv: { r: places.map(function (c) { return f(c); }), c: day ? [f(day, "q")] : [], v: [val()], f: [] } });
    if (day) out.push({ id: "time", name: "Over time", pv: { r: [f(day, "y"), f(day, "q")], c: small ? [f(small)] : [], v: small ? [val(), val("row")] : [val()], f: [] } });
    if (fine) out.push({ id: "best", name: "The best", pv: { r: [f(fine)], c: [], v: [val(), val("tot"), val("rank")], f: [] } });
    if (day && day.years > 1 && broad.length) out.push({ id: "two", name: "Year on year", pv: { r: broad.map(function (c) { return f(c); }), c: [f(day, "y")], v: [val(), val("pdf")], f: [] } });
    // a source with neither places nor days would offer one alone: two of its groupings, the smaller across
    var over = words.filter(function (c) { return c.n <= 8 && places.indexOf(c) < 0; }).sort(few)[0], down = over ? words.filter(function (c) { return c !== over && c.n <= 200; }).sort(function (a, b) { return b.n - a.n; })[0] : null;      // (never a place across its own places)
    if (out.length < 3 && down) out.push({ id: "cross", name: "Two ways", pv: { r: [f(down)], c: [f(over)], v: [val()], f: [] } });
    return out.map(function (o) { o.pv = clean(o.pv); return o; });
  }
  // ---- a part moved, by a drag, a press or the keys alike: one rule of where it may stand and what it becomes there.
  //   what: { box, ix } a part that stands in a box, or { field: { k, kind: "word" | "day" | "fig" | "own", v: a named measure's value } } one
  //         of the source's fields, added;  K: what the data holds (as `clean` asks it);  days: the day groups the source offers
  //   why(pv, what, box, K) -> "" or the words of why it cannot stand there (a limit, a kind that does not fit: said, never silent)
  //   move(pv, what, box, at, K, days) -> { pv, ix: where it stands now } or { why }
  //   out(pv, box, ix) -> the pivot without it
  var FULL = { r: "Rows holds six fields at most.", c: "Columns holds two fields at most.", v: "Values holds eight at most.", f: "Filters holds eight at most." };
  function partOf(pv, what, box, K, days) {
    var src = what.field ? null : (pv[what.box] || [])[what.ix], f = what.field, same = !f && what.box === box, k, kind, o;
    if (!f && !src) return { why: "It is no longer there." };
    if (same) return { part: src };
    if (f) { k = f.k; kind = f.kind; }
    else if (what.box === "v") { if (src.k) { k = src.k; kind = "word"; } else if (!src.op && !src.per && K.fig(src.m)) { k = src.m; kind = "fig"; } else { k = src.m; kind = "own"; } }
    else { k = src.k; kind = K.day(k) ? "day" : K.dim(k) ? "word" : "fig"; }
    if (box === "v") {
      if (kind === "day") return { why: "A date groups the rows or the columns: it is not worked out as a value." };
      if (f && f.v) return { part: Object.assign({}, f.v) };
      return { part: kind === "word" ? { k: k } : { m: k } };
    }
    if (kind === "own") return { why: "This measure is worked out from the rows: it cannot group them." };
    if (src && what.box !== "v") { o = { k: src.k }; ["g", "w", "out"].forEach(function (n) { if (src[n] != null) o[n] = src[n]; }); if (box !== "f") ["top", "min", "rest"].forEach(function (n) { if (src[n] != null) o[n] = src[n]; }); }
    else o = { k: k };
    // a field stands once down the side or across, and once among the filters: a date a second time takes the next group that is free
    var there = (box === "f" ? pv.f : pv.r.concat(pv.c)).filter(function (e) { return e !== src; }), has = function (e) { return there.some(function (t) { return fid(t) === fid(e); }); };
    if (kind === "day" && !o.g) o.g = "y";
    if (has(o) && kind === "day") { var g = P.periods.offers(K.day(k) === "d").filter(function (x) { return !has({ k: o.k, g: x }); })[0]; if (g) o.g = g; }
    if (has(o)) return { why: box === "f" ? "It already filters this pivot." : "It already stands in Rows or Columns." };
    return { part: o };
  }
  function why(pv, what, box, K, days) {
    var p = partOf(pv, what, box, K, days); if (p.why) return p.why;
    if (!(what.box === box && !what.field) && pv[box].length >= LIM[box]) return FULL[box];
    return "";
  }
  function move(pv, what, box, at, K, days) {
    var w = why(pv, what, box, K, days); if (w) return { why: w };
    var p2 = JSON.parse(JSON.stringify(pv)), part = JSON.parse(JSON.stringify(partOf(pv, what, box, K, days).part)), l = p2[box], id, ix = -1;
    if (!what.field) p2[what.box].splice(what.ix, 1); if (box === "r" || what.box === "r") delete p2.op;      // other rows: what was open one by one is no more
    if (box === "v" && (what.field || what.box !== "v")) {      // a figure a second time comes shown another way (its share of all, of its row...), the first that is free
      var free = ["", "tot", "row", "col", "rank"].filter(function (as) { var t = Object.assign({}, part); if (as) t.as = as; else delete t.as; return !l.some(function (x) { return vid(x) === vid(t); }); });
      if (!free.length) return { why: "It already stands in Values, shown every way that is offered at once." }; if (free[0]) part.as = free[0]; else delete part.as;
    }
    at = at == null || at > l.length ? l.length : Math.max(0, at); l.splice(at, 0, part); id = box === "v" ? vid(part) : fid(part);
    var out = clean(p2, K); out[box].forEach(function (e, i) { if ((box === "v" ? vid(e) : fid(e)) === id) ix = i; });
    return ix < 0 ? { why: "It cannot stand there." } : { pv: out, ix: ix };
  }
  // a pivot as a visit left it, as what is kept of it (a saved view, step SV2): the order pressed (`so`) and the groups opened or shut (`op`); its search is no part of it
  function stand(pv, st) {
    var p2 = JSON.parse(JSON.stringify(pv)), shut = p2.st === "shut", open = (st && st.open) || {}, by = {}, op; if (st && st.own) { if (st.sort) p2.so = JSON.parse(JSON.stringify(st.sort)); else delete p2.so; }
    (p2.op || []).forEach(function (id) { by[id] = 1; }); Object.keys(open).forEach(function (id) { if (!!open[id] === shut) by[id] = 1; else delete by[id]; });
    op = Object.keys(by); if (op.length > LIM.op) { if (shut) delete p2.st; else p2.st = "shut"; op = Object.keys(open).filter(function (id) { return !by[id]; }); }      // nearly all of them turned: it starts the other way
    if (op.length) p2.op = op; else delete p2.op; return p2;
  }
  function out(pv, box, ix) { var p2 = JSON.parse(JSON.stringify(pv)); p2[box].splice(ix, 1); if (box === "r") delete p2.op; return clean(p2); }
  // what a pivot's working out depends on: its fields, values and filters, never its look (so a look changed works nothing out again)
  function core(pv) { var f = function (e) { var o = Object.assign({}, e); delete o.rest; return o; }; return { r: pv.r.map(f), c: pv.c.map(f), v: pv.v, f: pv.f, cut: pv.cut || 0 }; }
  return { LIM: LIM, BOXES: BOXES, AGS: AGS, SHOWS: SHOWS, REST: REST, SEP: SEP, CUT: CUT, clean: clean, read: read, of: of, slots: slots, merge: merge, group: group, column: column, pairs: pairs, regroup: regroup, bins: bins, step: step, narrow: narrow, fields: fields, listed: listed, notes: notes, periods: periods, two: two, work: work,
    valueName: valueName, fieldName: fieldName, says: says, narrows: narrows, ready: ready, why: why, move: move, stand: stand, out: out, core: core };
})();
