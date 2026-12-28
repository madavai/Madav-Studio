// A chart's months as steps, a step that waits for a guess, a recorded pace (PORTAL.stepTime; group SC-H: plan rows ST5, ST9 and ST8
// of docs/plan-editor.md, section 22; the owner's observation 174, round two: S7 "A chart's months as steps: each click adds one month. The
// chart is its own step strip: no strip to build", S11 "A step that waits: the step moves on only when the room has answered", S10 "Record
// my pace: walk the steps once as you would speak. The app keeps your rhythm and replays the slide by itself at that pace"; decisions 3760
// to 3779). Pure: values in, values out; no page, no screen, no store, no clock, no chance and no model. What it makes is ordinary steps
// and values on the strip, so the one step rule (PORTAL.canvas.step), the one drawer and player (`stripDraw`, `stepper`), Y6's step view
// and the presentation file take them with no code of their own.
//
//   MAX                         the most steps a strip holds (the canvas's LIMITS.steps, 9)
//   months(M, max)              -> [{ name, upto: [months] }]: one step a month, in order; more months than `max`: dealt evenly, each
//                                  step adding a period of one or more months, named by its last month (decision 3762)
//   byMonths(strip, things, chartId, page, M, newId)
//                               -> true when the strip and the things changed: the strip's steps as many as the periods (a step keeps
//                                  its id, colour, seconds and note by its place; PORTAL.stepby.put), named by the month, each step's
//                                  view `vw` { f: { <page>: { months: upto, F: {} } } }; the chart shows in every step, nothing else
//                                  in any (so the rest shows on every step)
//   wtClean(v, ids)             -> { c, a? } | undefined: a step that waits names a controller of its place (`ids`: the ids there; none
//                                  given: any id of the canvas's form) and may keep the answer `a` (a number)
//   waits(steps, from, to, heard) -> the controller's id a move from the step `from` to the step `to` waits for, or "": only a move
//                                  forward onto a step that waits, while its controller is not in `heard`
//   close(guess, answer)        -> { g, a, off, exact } (null where either is no number): how close a guess came
//   took(times, max)            -> { r0, s: [seconds a step] } from the presses' times in ms (the first: the recording started; then one
//                                  a step taken; the last: ended), each rounded to a tenth, between 1 and `max` (60)
//   delays(strip)               -> [ms] the wait before each step's click in a file with a recorded pace (the first: r0, then the step
//                                  before's seconds); [] where the strip keeps no recorded pace
//   adv(strip)                  -> ms the slide stands before moving on by itself (r0 and every step's seconds), 0 where none recorded
// tools/check-steptime.mjs checks it; run by tests/test_steptime.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var MAX = 9, MK = /^\d{4}-\d{2}$/, ID = /^[A-Za-z0-9_-]{1,40}$/, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var SMAX = 60, S0 = 2.5;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function list(M) { return (Array.isArray(M) ? M : []).map(String).filter(function (m) { return MK.test(m); }).sort().filter(function (m, i, a) { return a.indexOf(m) === i; }); }
  function mname(m) { return (MON[+m.slice(5) - 1] || m.slice(5)) + " " + m.slice(0, 4); }
  function months(M, max) {
    M = list(M); var n = M.length, k = Math.max(1, Math.min(MAX, Math.round(+max) || MAX)); if (!n) return [];
    var st = Math.min(n, k), out = [];
    for (var i = 0; i < st; i++) { var last = Math.round((i + 1) * n / st) - 1; out.push({ name: mname(M[last]), upto: M.slice(0, last + 1) }); }
    return out;
  }
  function byMonths(strip, things, chartId, page, M, newId) {
    var SB = P.stepby, per = months(M); if (!isObj(strip) || !SB || !per.length || typeof chartId !== "string" || typeof page !== "string" || !page) return false;
    var lit = per.map(function () { return [chartId]; }), sig = function () { return canon([strip.steps, (things || []).map(function (t) { return t && t.shows; })]); }, was = sig();
    SB.put(strip, things, per.map(function (p) { return { name: p.name }; }), lit, [], newId);
    strip.steps.forEach(function (s, i) { var f = {}; f[page] = { months: per[i].upto.slice(), F: {} }; s.vw = { f: f }; });
    return sig() !== was;
  }
  function canon(v) { return Array.isArray(v) ? "[" + v.map(canon).join(",") + "]" : isObj(v) ? "{" + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ":" + canon(v[k]); }).join(",") + "}" : JSON.stringify(v === undefined ? null : v); }
  function num(v) { if (typeof v === "string" && v.trim() === "") return NaN; var n = +v; return typeof v === "boolean" || v === null ? NaN : n; }
  function wtClean(v, ids) {
    if (!isObj(v) || typeof v.c !== "string" || !ID.test(v.c)) return undefined;
    if (Array.isArray(ids) && ids.indexOf(v.c) < 0) return undefined;
    var o = { c: v.c }, a = num(v.a); if (isFinite(a)) o.a = Math.round(a * 1000) / 1000;
    return o;
  }
  function waits(steps, from, to, heard) {
    if (!Array.isArray(steps) || typeof to !== "string") return "";
    var ids = steps.map(function (s) { return s && s.id; }), j = ids.indexOf(to), i = from == null ? -1 : ids.indexOf(from); if (j < 0 || j <= i) return "";
    var w = steps[j] && steps[j].wt; if (!isObj(w) || typeof w.c !== "string") return "";
    return heard && heard[w.c] ? "" : w.c;
  }
  function close(g, a) {
    g = num(g); a = num(a); if (!isFinite(g) || !isFinite(a)) return null;
    var off = Math.round(Math.abs(g - a) * 1000) / 1000; return { g: g, a: a, off: off, exact: off === 0 };
  }
  function tenth(ms, max) { var s = Math.round((+ms || 0) / 100) / 10; return Math.max(1, Math.min(max || SMAX, s)); }
  function took(times, max) {
    var t = (Array.isArray(times) ? times : []).map(Number).filter(function (x) { return isFinite(x); });
    if (t.length < 3) return null;
    var s = []; for (var i = 2; i < t.length; i++) s.push(tenth(t[i] - t[i - 1], max));
    return { r0: tenth(t[1] - t[0], max), s: s };
  }
  function secOf(strip, st) { var v = st && +st.s > 0 ? +st.s : +strip.s > 0 ? +strip.s : S0; return v; }
  function delays(strip) {
    if (!isObj(strip) || !strip.rp || !Array.isArray(strip.steps) || !strip.steps.length) return [];
    var r0 = +strip.r0 > 0 ? +strip.r0 : 0, out = [Math.round(r0 * 1000)];
    for (var i = 1; i < strip.steps.length; i++) out.push(Math.round(secOf(strip, strip.steps[i - 1]) * 1000));
    return out;
  }
  function adv(strip) {
    if (!isObj(strip) || !strip.rp || !Array.isArray(strip.steps) || !strip.steps.length) return 0;
    var t = +strip.r0 > 0 ? +strip.r0 : 0; strip.steps.forEach(function (s) { t += secOf(strip, s); });
    return Math.round(t * 1000);
  }
  P.stepTime = { MAX: MAX, SMAX: SMAX, months: months, byMonths: byMonths, wtClean: wtClean, waits: waits, close: close, took: took, delays: delays, adv: adv };
})();
