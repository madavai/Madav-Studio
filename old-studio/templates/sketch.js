// Sketch to slide: rough finger drawings become real, filled blocks and charts. How strokes are read is packages/ground-reading/src/sketch-strokes-read.ts: strokes in, readings
// out, by fixed rules. What stands here is which figures a drawn chart is filled with, and the line that hangs the rules. The editing screen (templates/editor/sketch.js) hands
// them what was drawn and makes what they say, on a slide and on a dashboard alike. Values in, values out; tools/check-sketch.mjs runs it in Node.
//
//   fill(as, about)        the description a chart is filled with, from a page's measures, groupings and months: { form, m, dims } | null
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var READS = G.PORTAL.cutSketchStrokesRead.strokesRead(), CHARTS = READS.CHARTS;
  // the figures a chart is filled with, by rule: its first measure; columns and a line by month where there are months, bars and a
  // pie by the first grouping; each the other way where its own is missing
  function fill(as, A) {
    if (CHARTS.indexOf(as) < 0 || !A || typeof A !== "object" || !Array.isArray(A.measures) || !A.measures.length) return null;
    var m = String(A.measures[0][0]), dims = Array.isArray(A.dims) ? A.dims : [], g = dims.filter(function (x) { return x && x[0] !== "month"; }).map(function (x) { return String(x[0]); });
    var hasM = dims.some(function (x) { return x && x[0] === "month"; }) && (!Array.isArray(A.months) || A.months.length > 1);
    var by = as === "columns" || as === "line" ? (hasM ? "month" : g[0]) : (g[0] || (hasM ? "month" : ""));
    if (!by) return null;
    return { form: as, m: m, dims: [by] };
  }
  G.PORTAL.sketch = { KINDS: READS.KINDS.slice(), CHARTS: CHARTS.slice(), NAMES: READS.NAMES, BLOCK: READS.BLOCK, what: READS.what, groups: READS.groups, read: READS.read, fill: fill };
})();
