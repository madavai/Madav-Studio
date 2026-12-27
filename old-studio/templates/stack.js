// The parts of a stacked chart (plan step U15f; the owner's observation 136: "why is there a white line? ... all lines should look super
// professional and perfect"). Values in, values out: no page, no screen named. Read by the engine's columns, bars and areas
// (views/lib/widgets/forms.js), the pages' month chart (views/lib/explore.js) and a downloaded file's viewer (viewer.js), so a stacked
// chart is drawn by one rule in the app and in a file; checked alone, in Node, by tools/check-stack.mjs.
//
//   PORTAL.stack.parts(values) -> { total, parts: [{ i, v, top, z }] }
//     `values` the parts of one column (or bar, or one month of an area) from the base up; a figure below zero or not a number counts as
//     nothing, and a part of nothing is left out. `top` is where the part ends, as a percent of the stack's total, written to a
//     hundredth and the last one exactly 100: the cumulative edge, so a part ends exactly where the next begins. Each part is drawn from
//     the stack's base to its own top, the lower parts over the higher ones (`z`, the larger in front), so no seam can show between two
//     parts at any size, zoom or screen (two boxes that only meet at an edge are rounded to the screen's pixels one by one; a part that
//     lies under the next cannot). There is no line between parts: none, everywhere.
//   PORTAL.stack.tops(values) -> [number]   the cumulative tops of the parts in the figures' own unit (an area's upper edge per part),
//     the same counting (below zero as nothing), every part kept so the areas of a month line up.
//   PORTAL.stack.signed(values) -> { up, down, hi, lo }     the same parts where figures below zero stand too (step CP1f): `up` those above
//     zero, drawn from zero up, `down` those below it, drawn from zero down (both as `parts` gives them); `hi` and `lo` where the two ends are.
//   PORTAL.stack.order(n) -> [index]        the order an area's parts are painted in: the highest first, the base last, over it.
(function () {
  var P = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : (globalThis.PORTAL = globalThis.PORTAL || {}));
  function num(v) { v = +v; return isFinite(v) && v > 0 ? v : 0; }
  function parts(values) {
    var vs = (Array.isArray(values) ? values : []).map(num), total = vs.reduce(function (a, v) { return a + v; }, 0), out = [], run = 0;
    if (!(total > 0)) return { total: 0, parts: [] };
    var last = -1; vs.forEach(function (v, i) { if (v > 0) last = i; });
    vs.forEach(function (v, i) {
      if (!(v > 0)) return; run += v;
      out.push({ i: i, v: v, top: i === last ? 100 : Math.round(run / total * 10000) / 100 });
    });
    out.forEach(function (p, k) { p.z = out.length - k; });
    return { total: total, parts: out };
  }
  function signed(values) { var vs = Array.isArray(values) ? values : [], up = parts(vs), down = parts(vs.map(function (v) { return -v; })); return { up: up, down: down, hi: up.total, lo: down.total ? -down.total : 0 }; }
  function tops(values) { var run = 0; return (Array.isArray(values) ? values : []).map(function (v) { run += num(v); return run; }); }
  function order(n) { var o = []; for (var i = Math.max(0, Math.floor(+n || 0)) - 1; i >= 0; i--) o.push(i); return o; }
  P.stack = { parts: parts, signed: signed, tops: tops, order: order };
})();
