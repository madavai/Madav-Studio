/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: figures
*/
// The rules of right figures (an empty cell is no value, never 0; averages, counts, a calculation; steps NF1 and VF2) stand in views/lib/widgets-figures-rules-right.js (step 42), reached through the
// bridge: made once, here, and handed the exact adding. The rule of a group's label stays, until the chart moves.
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
PORTAL.figures = (function () {
  var MADE = PORTAL.cutWidgetsFiguresRulesRight.figuresRules({ exact: PORTAL.exact ? { add: PORTAL.exact.add } : null }), value = MADE.value;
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
  return { worked: MADE.worked, hollow: MADE.hollow, nice: MADE.nice, derive: MADE.derive, pairs: MADE.pairs, one: MADE.one, none: MADE.none, value: MADE.value, way: MADE.way, mid: MADE.mid, mean: MADE.mean, meanOf: MADE.meanOf, each: MADE.each, over: MADE.over, overOf: MADE.overOf, had: MADE.had, labels: labels, said: MADE.said };
})();
