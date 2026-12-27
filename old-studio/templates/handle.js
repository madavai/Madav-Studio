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
  var LIM = [-50, 50], NM = 24, NMOVE = 40, NCHART = 200, KEY = /^[\w-]{1,60}\|[\w-]{1,60}$/;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function one(t) { return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60); }
  function fin(v) { v = +v; return isFinite(v) ? v : 0; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function pct(v) { v = Math.round(+v); return isFinite(v) ? Math.max(LIM[0], Math.min(LIM[1], v)) : 0; }
  function by(v0, v1) { v0 = fin(v0); v1 = fin(v1); return v0 ? pct((v1 / v0 - 1) * 100) : 0; }
  function marks(m) {
    var out = {}, n = 0; if (!isObj(m)) return out;
    Object.keys(m).forEach(function (k) { var nm = one(k), p = pct(m[k]); if (!nm || !p || n >= NM || out[nm] !== undefined) return; out[nm] = p; n++; });
    return out;
  }
  function what(q, o) {
    o = o || {}; var f = isFinite(+o.f) && +o.f > 0 ? +o.f : 1, mk = marks(o.marks), name = typeof o.name === "function" ? o.name : String, v = {}, total = 0, real = 0, moved = [];
    ((q && q.keys) || []).forEach(function (k) {
      var x = q.v ? q.v[k] : null; if (x == null || !isFinite(+x)) return; x = +x; var nm = one(name(k)), p = mk[nm] || 0;
      v[k] = x * f * (1 + p / 100); total += v[k]; real += x; if (p) moved.push([nm, p]);
    });
    return { v: v, total: total, real: real, moved: moved };
  }
  function moves(m) {
    var out = []; (Array.isArray(m) ? m : []).forEach(function (x) {
      if (out.length >= NMOVE || !Array.isArray(x) || x.length !== 3) return; var a = one(x[0]), b = one(x[1]), amt = r2(fin(x[2]));
      if (!a || !b || a === b || !(amt > 0)) return; out.push([a, b, amt]);
    });
    return out;
  }
  function poured(v, m) {
    var out = {}; Object.keys(isObj(v) ? v : {}).forEach(function (k) { out[k] = fin(v[k]); });
    moves(m).forEach(function (x) { if (out[x[0]] === undefined || out[x[1]] === undefined) return; out[x[0]] = r2(out[x[0]] - x[2]); out[x[1]] = r2(out[x[1]] + x[2]); });
    return out;
  }
  function pour(m, from, to, amt, v) {
    m = moves(m); from = one(from); to = one(to); amt = r2(fin(amt));
    if (!from || !to || from === to || !(amt > 0) || !isObj(v) || v[from] === undefined || v[to] === undefined) return { m: m, got: 0 };
    var left = poured(v, m)[from]; if (!(left > 0)) return { m: m, got: 0 };
    var got = r2(Math.min(amt, left)); if (!(got > 0)) return { m: m, got: 0 };
    var last = m[m.length - 1];
    if (last && last[0] === from && last[1] === to) m[m.length - 1] = [from, to, r2(last[2] + got)];
    else { if (m.length >= NMOVE) return { m: m, got: 0 }; m.push([from, to, got]); }
    return { m: m, got: got };
  }
  function table(t) {
    var out = {}, n = 0; if (!isObj(t)) return out;
    Object.keys(t).forEach(function (k) { if (n >= NCHART || !KEY.test(k)) return; var mv = moves(t[k]); if (!mv.length) return; out[k] = mv; n++; });
    return out;
  }
  function under(n, x, w) { n = Math.round(fin(n)); w = fin(w); if (n < 1 || !(w > 0)) return -1; return Math.max(0, Math.min(n - 1, Math.floor(fin(x) / w * n))); }
  function says(o) {
    o = o || {}; var fmt = typeof o.fmt === "function" ? o.fmt : function (v) { return String(Math.round(v)); }, ch = fin(o.total) - fin(o.real);
    if (o.kind === "plan") return "Plan, not data: " + (o.n === 1 ? "1 move" : fin(o.n) + " moves") + " \u00b7 the total stays " + fmt(fin(o.total));
    var t = "What if " + fmt(fin(o.total)) + " \u00b7 really " + fmt(fin(o.real)) + ", " + (ch >= 0 ? "+" : "\u2212") + fmt(Math.abs(ch));
    return t;
  }
  G.PORTAL.handle = { LIM: LIM.slice(), NM: NM, NMOVE: NMOVE, pct: pct, by: by, marks: marks, what: what, moves: moves, pour: pour, poured: poured, table: table, under: under, says: says };
})();
