/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: figures
*/
// Wrong figures on a dashboard (plan step NF1; the owner's observation 150, "wrong figures first"; rules first, observation 108).
// Nothing here names a screen or touches a page: values in, values out, so the engine's charts, its averaged measures and a page
// made from a file all ask the same rules.
//
// The averaging rule: an empty cell is no value, never 0. A figure read from a file keeps a blank as null (templates/ingest.js);
// a sum adds nothing for it, an average leaves it out and a count of values does not count it.
//   value(v)               a figure or null: null, undefined, "", a text that is not a number and NaN are no value
//   mean(a, v)             an average's running state [sum, count of values] with v added; a blank changes nothing; v may be such a state
//                          itself (a downloaded file's rows added up: PORTAL.filecut, step SF1)
//   each(m)                    does a list of single rows show this measure, each row with its own figure (step R-Total-3)
//   over(a, p), overOf(a, k)   the same of a column that is one division: its two totals, the one by the other (step R-Total-3)
//   meanOf(a)              the average of that state, or null where no row had a value
//   way(g)                 { name, add(state, v), val(state) } of "avg", "count", "diff", "min", "max": a value worked out line by line (step CP1b)
//   had(rows, key, of)     the members that hold a figure at all, { member: 1 } (`key` a line's member, `of` its figure): one whose
//                          cells are all empty is no figure, never 0; null without `of` (a measure that is no figure of one line)
//                          (a member that has lines and none of them a figure has none: the cube and a file's `sums` say null; step HF9, point F435)
//
// The label rule: which figure a group's label shows on a chart of columns, a line or an area.
//   labels(parts, how, o)  parts: the group's figures, one per series in the series' order (null where a series has none)
//                          how: "one"   not split: the group's own figure, the total            -> [{ i: -1, total: true }]
//                               "stack" stacked columns or areas: the top of the stack is the group's total -> the same
//                               "own"   side-by-side columns or split lines: every series is a mark of its own, so each label
//                                       shows that series' figure where it stands, never the total of all series
//                          o: { max: how many labels a group may carry (default all), gap: two labels nearer than this (in
//                             figures) keep the higher only (a line's labels stand one over the other; 0: none dropped), long: the longest first, whichever
//                             side of zero it stands on (columns side by side), low: the lowest first (the lowest point of split lines) }
//                          -> [{ i: the series' place, v: its figure }], highest first
//
// One figure by another, and what a calculation makes of a chart's figures (step VF2, point F628): asked by the engine and by a downloaded page alike.
//   worked(op, a, b)       a measure worked out from two totals: "per" a divided by b, "sub" less, "mul" times, "pct" as a percent of; null where nothing divides
//   hollow(op, v, a, b)    is such a 0 no figure at all: worked out of a first part (or, of a product, either part) that has none (`a`, `b` null); a map asks it
//                          of every country (step R-Drawn-2, point F407), so that one without a figure never stands as 0
//   nice(v, whole)         how such a figure is written, without its sign: whole from ten thousand, else three figures (`whole`: how the page writes a figure)
//   derive(c, q, K)        a calculation over the members of `q` { keys1, v1, m, total }, their order as they stand: run, share, ma3, ma6, ytd, ytdy, prev, prevp, yoy, yoyp;
//                          K { pct, spct, signed(m) }: how a share, a change in percent and a change are written. It writes `v1`, `keys1`, `m` and `total` anew
//   one(c, q, all, K)      the same of one figure (`q` its months, `all` its whole, K also { at(months) -> the whole of those, year(m), mon(m) }): avg, prev, prevp, yoy, yoyp -> { v, m, sub }
PORTAL.figures = (function () {
  function value(v) {
    if (v === null || v === undefined || v === "") return null;
    var x = typeof v === "number" ? v : typeof v === "string" && /^\s*[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?\s*$/.test(v) ? +v : NaN;
    return isFinite(x) ? x : null;
  }
  // (step R-Total-3) the one question of every list of single rows (Every line, The records behind it, About this data, both also in a downloaded page): what is added up stands there, and a division that is no rate
  // by its name (`m.each`), each row with its own figure; its total there is its two totals divided. A rate, the file's own or one named so, never stood in them
  function each(m) { return !!m && !!(m.sum || m.each); }
  // (step R-Total-3, F421) a column that is one division: `over(a, p)` the running state [what stands over the line, what stands under it] with one line's pair added (null: that line has no figure and counts in neither);
  // `p` may be such a state itself, as `mean`'s. `overOf(a, k)` the one by the other, `k` the plain number the column was multiplied by; null where nothing stands under the line
  function over(a, p) { a = a || [0, 0]; if (!p) return a; var add = PORTAL.exact ? PORTAL.exact.add : function (x, y) { return x + y; }; a[0] = add(a[0], p[0]); a[1] = add(a[1], p[1]); return a; }
  function overOf(a, k) { return a && a[1] ? a[0] * (k === undefined ? 1 : k) / a[1] : null; }
  function mean(a, v) { a = a || [0, 0]; if (Array.isArray(v)) { a[0] += v[0]; a[1] += v[1]; return a; } var x = value(v); if (x !== null) { a[0] += x; a[1]++; } return a; }
  // the ways a value is worked out other than its sum (step CP1b, point C3): `add` one line's figure (null: none) to a running state, `val` its figure, the pivot's for the same lines
  var WAYS = {
    avg: { name: "Average of ", add: function (a, v) { a = a || [undefined, 0]; var x = value(v); if (x !== null) { a[0] = PORTAL.exact ? PORTAL.exact.add(a[0], x) : (a[0] || 0) + x; a[1]++; } return a; }, val: function (a) { return a && a[1] ? a[0] / a[1] : null; } },
    count: { name: "Count of ", add: function (a, v) { return (a || 0) + (value(v) === null ? 0 : 1); }, val: function (a) { return a || 0; } },
    diff: { name: "Different ", word: function (v) { return "\u0001" + v; }, add: function (a, v) { a = a || new Map(); var x = typeof v === "string" && v.charAt(0) === "\u0001" ? v : value(v); if (x !== null) a.set(x, 1); return a; }, val: function (a) { return a ? a.size : 0; } },
    min: { name: "Smallest ", add: function (a, v) { var x = value(v); return x === null ? (a === undefined ? null : a) : a == null || x < a ? x : a; }, val: function (a) { return a == null ? null : a; } },
    max: { name: "Largest ", add: function (a, v) { var x = value(v); return x === null ? (a === undefined ? null : a) : a == null || x > a ? x : a; }, val: function (a) { return a == null ? null : a; } } };
  // an average under a hundred that is no whole figure, in words: "46.7", under the pointer "46.67"; null: it is written as its measure is
  function mid(v, far) { return typeof v === "number" && Math.abs(v) < 100 && v % 1 ? (far ? v.toFixed(2).replace(/0$/, "") : v.toFixed(1)) : null; }
  function way(g) { return WAYS[g] || null; }
  function meanOf(a) { return a && a[1] ? a[0] / a[1] : null; }
  function had(rows, key, of) { if (!of) return null; var has = {}; rows.forEach(function (r) { if (value(of(r)) !== null) has[key(r)] = 1; }); return has; }
  function labels(parts, how, o) {
    if (how !== "own") return [{ i: -1, total: true }];
    o = o || {};
    var got = [];
    (parts || []).forEach(function (v, i) { var x = value(v); if (x !== null) got.push({ i: i, v: x }); });
    got.sort(function (a, b) { return (o.long ? Math.abs(b.v) - Math.abs(a.v) : o.low ? a.v - b.v : b.v - a.v) || a.i - b.i; });
    var gap = +o.gap > 0 ? +o.gap : 0, max = +o.max > 0 ? Math.floor(+o.max) : got.length, out = [];
    got.forEach(function (p) {
      if (out.length >= max) return;
      if (gap && out.some(function (q) { return Math.abs(q.v - p.v) < gap; })) return;
      out.push(p);
    });
    return out;
  }
  // a rate's or a share's own figure in words, the app's and a downloaded page's: two decimals under ten, one under a hundred, whole from there, one below one by the one rule of a small figure (`whole`: how the page writes a figure, PORTAL.exact.plain; step HF9, point F438)
  function said(v, whole) { var a = Math.abs(v); return a >= 100 || a < 1 ? whole(v) : v.toFixed(a >= 10 ? 1 : 2).replace(/\.?0+$/, ""); }
  function worked(op, a, b) { a = a || 0; b = b || 0; return op === "sub" ? PORTAL.exact.add(a, -b) : op === "mul" ? a * b : b ? (op === "pct" ? a / b * 100 : a / b) : null; }
  function hollow(op, v, a, b) { return v === 0 && (a == null || (op === "mul" && b == null)); }
  function nice(v, whole) { var a = Math.abs(v); return a >= 1e4 ? whole(a) : a >= 100 ? a.toFixed(0) : a >= 10 ? a.toFixed(1) : a && a < 1 ? whole(a) : a.toFixed(2); }
  function last(k) { return (+k.slice(0, 4) - 1) + k.slice(4); }      // the same month a year before
  // whether anything is compared at all among these periods: the one before ("prev"), the same a year before ("yoy"; of the last one alone: "lasty"), both sides of a year so far ("far": "a" and "b"; step R-Filter-3)
  function pairs(how, keys) { return how === "lasty" ? keys.length > 0 && keys.indexOf(last(keys[keys.length - 1])) >= 0 : how === "yoy" ? keys.some(function (k) { return keys.indexOf(last(k)) >= 0; }) : how === "far" ? keys.indexOf("a") >= 0 && keys.indexOf("b") >= 0 : keys.length > 1; }
  function derive(c, q, K) {
    var keys = q.keys1, v = q.v1, out = {}, m = q.m, add = PORTAL.exact.add, num = function (a) { return a || 0; }; if (!c) return q;
    if (c === "run") { var s = 0; keys.forEach(function (k) { s = add(s, num(v[k])); out[k] = s; }); }
    else if (c === "share") { keys.forEach(function (k) { out[k] = q.total && v[k] != null ? v[k] / q.total * 100 : null; }); q.m = K.pct; q.total = q.total ? 100 : null; }
    else if (c === "ma3" || c === "ma6") {
      var w = c === "ma3" ? 3 : 6;
      keys.forEach(function (k, i) { out[k] = null; if (i < w - 1) return; var t = 0, cnt = 0; for (var j = i - w + 1; j <= i; j++) if (v[keys[j]] != null) { t = add(t, v[keys[j]]); cnt++; } if (cnt) out[k] = t / cnt; });
      q.total = null; q.keys1 = keys.filter(function (k) { return out[k] != null; });
    }
    else if (c === "ytd" || c === "ytdy") {
      var run = {}, yr = "", acc = 0, so = c === "ytdy" && K.so ? K.so(keys) : null; keys.forEach(function (k) { if (k.slice(0, 4) !== yr) { yr = k.slice(0, 4); acc = 0; } acc = add(acc, num(v[k])); run[k] = so ? so[k] : acc; });
      if (c === "ytd") out = run;
      else { keys.forEach(function (k) { var was = run[last(k)]; out[k] = was == null || run[k] == null ? null : add(run[k], -was); }); q.m = K.signed(m); q.keys1 = keys.filter(function (k) { return out[k] != null; }); }
      q.total = null;
    }
    else {
      var pct = c === "prevp" || c === "yoyp";
      keys.forEach(function (k, i) {
        var was = c === "prev" || c === "prevp" ? (i ? v[keys[i - 1]] : null) : v[last(k)];
        out[k] = was == null || v[k] == null ? null : pct ? (was ? (v[k] / was - 1) * 100 : null) : add(v[k], -was);
      });
      q.m = pct ? K.spct : K.signed(m); q.total = null;
      if (c === "yoy" || c === "yoyp") q.keys1 = keys.filter(function (k) { return out[k] != null || v[last(k)] === null || (v[k] === null && v[last(k)] !== undefined); });      // months with nothing a year before have no change to show; one whose figure is blank on either side stands there and says that it has none (step HF9, point F435)
    }
    q.v1 = out; return q;
  }
  function one(c, q, all, K) {
    var m = q.m, ks = q.keys1, end = ks[ks.length - 1]; function change(a, b, pct) { return a == null || b == null ? null : pct ? (a ? (b / a - 1) * 100 : null) : b - a; }
    if (c === "avg") return { v: ks.length && all != null ? all / ks.length : null, m: m, sub: "average of " + ks.length + (ks.length === 1 ? " month" : " months") };
    if (c === "prev" || c === "prevp") {
      if (ks.length < 2) return { v: null, m: m, sub: "needs two months under these filters" };
      return { v: change(q.v1[ks[ks.length - 2]], q.v1[end], c === "prevp"), m: c === "prevp" ? K.spct : K.signed(m), sub: K.year(end) + " on " + K.mon(ks[ks.length - 2]) };
    }
    if (!end) return { v: null, m: m, sub: "" };
    var year = end.slice(0, 4), now = {}, was = {}, before = String(+year - 1); ks.forEach(function (k) { if (k.slice(0, 4) === year) { now[k] = 1; was[before + k.slice(4)] = 1; } });
    var a = K.at(was), b = K.at(now); if (a == null) return { v: null, m: m, sub: "no lines from " + before + " under these filters" };
    return { v: change(a, b, c === "yoyp"), m: c === "yoyp" ? K.spct : K.signed(m), sub: year + " to date on the same months of " + before };
  }
  function none(c, by) { return c === "yoy" || c === "yoyp" || c === "ytdy" ? "No lines from a year before under these filters, so there is no change to show." : c === "ma3" || c === "ma6" ? "A moving average of " + (c === "ma3" ? 3 : 6) + (by ? " needs that many of them under these filters." : " months needs that many months under these filters.") : ""; }      // why a calculation has nothing to show; `by`: it runs over quarters, weeks ..., not over months
  return { worked: worked, hollow: hollow, nice: nice, derive: derive, pairs: pairs, one: one, none: none, value: value, way: way, mid: mid, mean: mean, meanOf: meanOf, each: each, over: over, overOf: overOf, had: had, labels: labels, said: said };
})();
