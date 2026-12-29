  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: ways, wyClean, WYF, wyG, wyKey, wyKnow, wyNot, wyOf, wyPivot, wyVals, wyWhy, wyWord
  offers on PORTAL: nothing
  uses model.js: C, D, DIM, has, MEAS, X
  uses lines.js: fits, formWhy
  uses times.js: tmOwn
  uses pivots.js: pvFig
  uses on PORTAL figures.js: figures
  */
  // ---- a value as a sum, an average, a count, how many different ones, the smallest or the largest (step CP1b, point C3; the pivot's own ways). What a chart keeps
  // beside its values:   ag   { <a value of it: a measure's key, or a grouping's of words>: "avg" | "count" | "diff" | "min" | "max" }
  // only where it is not what the value is by itself: a measure's sum, a field of words counted. Kept beside the real key, so whoever reads which columns a chart needs
  // reads true. The figures are PORTAL.figures.way's, the pivot's and a downloaded page's rule: an empty cell is no value, so it is in no average and no count, and every
  // total is worked out from its own lines, never from the figures of its parts.
  //   wyOf(k)       what a value can be worked out as: "fig" (a line has a figure of its own), "word" (a grouping, counted), "" (a rate, a formula's part, people: its own rule; a division of one's own is worked out of its two totals by itself, and any other way asked for, step R-Total-3)
  //   wyG(d, k)     the way the value `k` of a chart stands by      wyKey(d, k)  the measure it is then ("m0~avg"), which MEAS knows but no list of the page's measures offers
  //   ways(d)       the description with its values under those measures, so every form counts and draws them as any measure; the very same where nothing is chosen
  var WYF = { figure: 1, spark: 1, columns: 1, bars: 1, line: 1, area: 1, radar: 1, pie: 1, ring: 1, pie2: 1, treemap: 1, sun: 1, table: 1, heat: 1, map: 1, fmap: 1, scatter: 1, bubble: 1, combo: 1, mix: 1, waterfall: 1, funnel: 1, pareto: 1, gauge: 1, bullet: 1, score: 1, hist: 1, slicer: 1, timeline: 1 };
  function wyWord(k) { return !!DIM[k] && !DIM[k].tm && k !== "month" && !tmOwn(k); }
  function wyOf(k) { var m = MEAS[k]; if (m && !m.way) return m.one || k === "rows" || (m.ratio && !m.over) || !pvFig(m) ? "" : "fig"; return wyWord(k) ? "word" : ""; }
  function wyG(d, k) { var o = wyOf(k), g = d.ag && has(d.ag, k) ? String(d.ag[k]) : ""; return o === "word" ? (g === "diff" ? g : "count") : o === "fig" && PORTAL.figures.way(g) ? g : ""; }
  function wySaid(g, b, f, far) { return g !== "avg" || b.cur ? f : function (v) { var t = PORTAL.figures.mid(v, far); return t === null ? f(v) : f(v).replace(X.grouped(v), t); }; }      // an average of small figures keeps its decimals, as the pivot writes it
  function wyMake(k, g) {
    var v = k + "~" + g, W = PORTAL.figures.way(g), b = MEAS[k] && !MEAS[k].way ? MEAS[k] : null, c = C[k], of, m, n = g === "count" || g === "diff"; if (has(MEAS, v)) return v;
    if (b) of = pvFig(b); else { var none = {}; (D.dims && D.dims[k] || []).forEach(function (x, i) { var nm = String(X.label(k, i)); if (nm === "" || nm === "Not given (empty)" || (nm === "Not given" && x !== PORTAL.filters.TYPED)) none[i] = 1; }); of = function (r) { var x = r[c]; return x == null || x === "" || none[x] ? null : W.word ? W.word(x) : 1; }; }
    m = { label: W.name + (b || DIM[k]).label, way: g, base: k, sum: g === "count", ratio: !n, add: function (a, r) { return W.add(a, of(r)); }, val: W.val, fmt: n ? X.grouped : wySaid(g, b, b.fmt), full: n ? X.grouped : wySaid(g, b, b.full, 1), cur: !n && b.cur, tail: n ? "" : b.tail, mixed: n ? undefined : b.mixed };
    Object.defineProperty(MEAS, v, { value: m }); if (!b && g === "count" && !has(MEAS, k)) Object.defineProperty(MEAS, k, { value: m }); return v;
  }
  function wyKey(d, k) { var g = k && WYF[d.form] ? wyG(d, k) : ""; return g ? wyMake(k, g) : k; }
  function ways(d) {
    if (!d || d.form === "text" || d.form === "pivot" || (!d.ag && !wyVals(d).some(function (k) { return k && MEAS[k] && MEAS[k].way && MEAS[k].base === k; }))) return d;
    var o = {}, K = function (k) { return wyKey(d, k); }; Object.keys(d).forEach(function (k) { if (k !== "ag") o[k] = d[k]; }); if (!d.op && !d.per) o.m = K(d.m);
    ["m2", "mz"].forEach(function (k) { if (d[k]) o[k] = K(d[k]); }); if (d.xm) o.xm = d.xm.map(K); if (d.more) o.more = d.more.map(function (L) { var q = {}; Object.keys(L).forEach(function (k) { q[k] = L[k]; }); q.m = K(L.m); return q; }); return o;
  }
  function wyKnow(d) { wyVals(d).forEach(function (k) { k = String(k || ""); if (k && !has(MEAS, k) && has(DIM, k) && wyWord(k)) wyMake(k, "count"); }); }      // a field of words that stands as a value: known as its count before the description is cleaned
  // the values of a chart, as they are kept
  function wyVals(d) { var l = function (x) { return Array.isArray(x) ? x : []; }; return [d.m].concat(l(d.xm), d.m2 || [], d.form === "bubble" ? d.mz || [] : [], l(d.more).map(function (L) { return L && L.m; })); }
  // what is kept of the ways: those of its own values alone, and a field of words that stands as a value known to be one
  function wyClean(out, d) {
    var o = {}; wyVals(out).forEach(function (k) { if (!k) return; var g = d.ag && typeof d.ag === "object" && has(d.ag, k) ? String(d.ag[k]) : ""; if (PORTAL.figures.way(g) && wyG({ ag: d.ag }, k) === g && !(g === "count" && wyOf(k) === "word")) o[k] = g; });
    if (Object.keys(o).length) out.ag = o;
  }
  // why a value is not worked out that way here, "" where it is
  function wyWhy(d, k, g) {
    var o = wyOf(k); if (g === (o === "word" ? "count" : "sum") && o) return ""; if (!o || (k === d.m && (d.op || d.per))) return "This measure is worked out by its own rule, the same for every total.";
    if (o === "word" && g !== "diff") return "A grouping is counted: how many rows, or how many different ones."; return "";
  }
  // why this very chart cannot show it so (an average is no slice of a pie), "" where it can
  function wyNot(d, k, g) {
    if (k !== d.m || g === (wyG(d, k) || (wyOf(k) === "word" ? "count" : "sum")) || d.op || d.per) return ""; var q = {}; Object.keys(d).forEach(function (x) { q[x] = d[x]; }); q.ag = Object.assign({}, d.ag); q.ag[k] = g;
    if (g === "sum") delete q.ag[k]; q.calc = ""; if (q.form === "columns" && q.split && !q.sy) q.mode = "side"; return formWhy(q.form, q) || fits(q);
  }
  // a chart turned into a pivot: a field of words that stood as a value is counted there too
  function wyPivot(pv) { if (pv) pv.v = pv.v.map(function (x) { return x.m && wyOf(x.m) === "word" ? (x.ag === "diff" ? { k: x.m, ag: "diff" } : { k: x.m }) : x; }); return pv; }
