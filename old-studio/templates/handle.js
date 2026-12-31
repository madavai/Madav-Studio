// A handle on the chart, the chart as the slider, a pour between marks (plan steps CT4, CT7 and TD3 of docs/plan-editor.md, section
// 17; the owner's observations 174 (C5, C10, C11) and 176 (T2): "Drag the top of a bar: a what-if on the chart itself. The total and
// the gap to budget follow"; "move along the chart and the month under the pointer drives everything else"; "Press on a bar and drag
// onto another: money pours across while you hold. The total never changes"). Values in, values out: no page, no screen, no clock.
// The KPI engine asks it when it draws columns and bars (templates/views/lib/widgets/forms.js) and a chart's figures (kpi.js), on a
// dashboard and on a slide alike (observation 274); tools/check-handle.mjs runs it in Node, tests/test_handle.py runs that.
//
//   LIM                          the what-if's limits, the dashboard's own (PORTAL.dctl.WHAT): -50 to 50 per cent, whole
//   pct(v)                       a per cent within them
//   by(v0, v1)                   the per cent a mark of the figure v0 dragged to v1 stands for (v0 0: 0)
//   marks(m)                     { name: per cent } cleaned: at most 24 names, none empty, no zero
//   what(q, o)                   the figures with the marks moved: q { keys, v: { key: figure } }, o { name(key), f (the tile's own
//                                factor, 1), marks } -> { v: { key: what-if figure }, total, real, moved: [[name, per cent]] }
//   moves(m)                     a plan's moves cleaned: [[from, to, amount]] by the members' names, at most 40, amount above zero
//   pour(m, from, to, amt, v)    the moves with `amt` more poured from `from` into `to` (merged with the last move of the same pair),
//                                never more than `from` still holds after the plan (`v` { name: the real figure }) -> { m, got }
//   poured(v, m)                 { name: figure after the plan }: the total is the same, by rule
//   table(t)                     the plans' table cleaned: { "<page>|<chart>": moves } (at most 200 charts)
//   under(n, x, w)               the place of the period under the pointer: `n` periods side by side across `w`, the pointer at `x`
//   says(o)                      the words of a chart's legend: o { kind: "what" | "plan", total, real, n, fmt(v) } -> text
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var LIM = [-50, 50], NM = 24;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function one(t) { return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60); }
  function fin(v) { v = +v; return isFinite(v) ? v : 0; }
  function pct(v) { v = Math.round(+v); return isFinite(v) ? Math.max(LIM[0], Math.min(LIM[1], v)) : 0; }
  function by(v0, v1) { v0 = fin(v0); v1 = fin(v1); return v0 ? pct((v1 / v0 - 1) * 100) : 0; }
  function marks(m) {
    var out = {}, n = 0; if (!isObj(m)) return out;
    Object.keys(m).forEach(function (k) { var nm = one(k), p = pct(m[k]); if (!nm || !p || n >= NM || out[nm] !== undefined) return; out[nm] = p; n++; });
    return out;
  }
  // the sums of a what-if and of a plan stand in handle-sentence-if-plan.js too (step 42): made once, here, and handed how a person's marks are cleaned
  var MADE = G.PORTAL.cutHandleSentenceIfPlan.handleRules({ one: one, fin: fin, marks: marks });
  // the sentence stands in handle-sentence-if-plan.js (step 33); what is asked of it here goes through the bridge
  function says(o) { return G.PORTAL.cutHandleSentenceIfPlan.handleSays.apply(this, arguments); }
  G.PORTAL.handle = { LIM: LIM.slice(), NM: NM, NMOVE: MADE.NMOVE, pct: pct, by: by, marks: marks, what: MADE.what, moves: MADE.moves, pour: MADE.pour, poured: MADE.poured, table: MADE.table, under: MADE.under, says: says };
})();
