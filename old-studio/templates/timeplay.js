// Play through time, one handle of time and the presenter's remote (group FR-B: plan rows Y4, F3 and LO2's remote; the owner's
// observation 95, idea F, and observation 158, "1 s a month, on Play"). One rule for a slide and a dashboard:
//   Y4: a monthly chart drawn month by month, its own page's engine under a view of its own (the month "up to" each month: the bars grow,
//       a ranking races), about a second a month (the speed in its card), only when Play is pressed. Kept on the chart: `tp` ({} or { s }).
//   F3: while presenting, one month handle for the whole deck or dashboard: every chart, block and figure that reads months follows it,
//       through the page's own month filter (a dashboard's filter state, a slide's views). The visit's; nothing kept.
//   The remote: pause and go on, replay, a month back and forward, jump; its keys.
// Allowed by the core engine's rows `tplay`, `mh` and `remote`; a switch off removes the controls to add or change, never what was made.
//
//   SPEEDS, S0                 the seconds a month offered (0.5, 1, 2, 3) and the one used when none is said (1)
//   clean(tp)                  -> {} | { s } cleaned, or null
//   secs(tp)                   -> the seconds a month
//   months(list)               -> the months ("2026-03") in order, once each
//   name(m)                    -> "Mar 2026"
//   frame(M, i, w)             -> the months a frame shows: "up to" the i-th (from the first), w "one" the i-th alone; null: every month
//   place(M, m)                -> where a month kept by the handle stands among these months (the last one not after it), or null
//   next(st, act, n, v)        -> the remote's rule: st { i (null: every month), on (playing) }, act play | pause | replay | back | fwd |
//                                 jump (v: where) | all | tick; n how many months
//   keyOf(key)                 -> the remote's act of a key while presenting ("k" play or pause, "r" replay, "," back, "." forward,
//                                 "j" jump, "t" the handle's bar), or ""
//   runner(o), lay(node, o), all(act)   the drawing (impure, after "// ---- the drawing")
// tools/check-timeplay.mjs runs the pure rules in Node; tests/test_timeplay.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var SPEEDS = [0.5, 1, 2, 3], S0 = 1, MK = /^\d{4}-\d{2}$/, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var KEYS = { k: "play", r: "replay", ",": "back", ".": "fwd", j: "jump", t: "bar" };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function clean(tp) {
    if (tp === 1 || tp === true) return {}; if (!isObj(tp)) return null;
    var s = +tp.s; return SPEEDS.indexOf(s) >= 0 && s !== S0 ? { s: s } : {};
  }
  function secs(tp) { var c = clean(tp); return c && c.s ? c.s : S0; }
  function months(list) { return (Array.isArray(list) ? list : []).map(String).filter(function (m) { return MK.test(m); }).sort().filter(function (m, i, a) { return a.indexOf(m) === i; }); }
  function name(m) { m = String(m || ""); return MK.test(m) ? (MON[+m.slice(5) - 1] || m.slice(5)) + " " + m.slice(0, 4) : m; }
  function frame(M, i, w) {
    if (!Array.isArray(M) || !M.length || i == null || !isFinite(+i)) return null;
    var j = Math.max(0, Math.min(M.length - 1, Math.round(+i)));
    return w === "one" ? [M[j]] : M.slice(0, j + 1);
  }
  function place(M, m) {
    if (!Array.isArray(M) || !M.length || typeof m !== "string" || !MK.test(m)) return null;
    var at = 0; for (var i = 0; i < M.length; i++) if (M[i] <= m) at = i; return at;
  }
  function next(st, act, n, v) {
    st = isObj(st) ? st : {}; n = Math.max(0, Math.round(+n || 0));
    if (n < 1) return { i: null, on: false };
    var last = n - 1, i = st.i == null || !isFinite(+st.i) ? null : Math.max(0, Math.min(last, Math.round(+st.i))), on = !!st.on;
    if (act === "play") { if (on) return { i: i, on: false }; return { i: i == null || i >= last ? 0 : i, on: n > 1 }; }
    if (act === "pause") return { i: i, on: false };
    if (act === "replay") return { i: 0, on: n > 1 };
    if (act === "back") return { i: Math.max(0, (i == null ? last : i) - 1), on: false };
    if (act === "fwd") return { i: i == null ? last : Math.min(last, i + 1), on: false };
    if (act === "jump") return { i: isFinite(+v) && v !== null && v !== "" ? Math.max(0, Math.min(last, Math.round(+v))) : i, on: false };
    if (act === "all") return { i: null, on: false };
    if (act === "tick") { if (!on) return { i: i, on: false }; if (i == null) return { i: 0, on: n > 1 }; if (i >= last) return { i: last, on: false }; return { i: i + 1, on: i + 1 < last }; }
    return { i: i, on: on };
  }
  function keyOf(key) { var k = typeof key === "string" && key.length === 1 ? key.toLowerCase() : ""; return KEYS[k] || ""; }

  // ---- the drawing
  // a runner: the remote's rule on a clock. o: { n() how many months, s() seconds a month, put(i) the frame drawn (null: every month),
  // told(st) after each change }. -> { st(), act(a, v), alive() }; every runner alive answers the remote (`all`)
  var LIVE = [];
  function runner(o) {
    var st = { i: null, on: false }, t = null;
    function stop() { if (t) { G.clearTimeout(t); t = null; } }
    function arm() { stop(); if (!st.on) return; t = G.setTimeout(function () { t = null; if (!r.alive()) { stop(); return; } go("tick"); }, Math.max(150, (+o.s() || S0) * 1000)); }
    function go(a, v) { var was = st.i; st = next(st, a, o.n(), v); if (st.i !== was || a === "all" || a === "replay") o.put(st.i); arm(); if (o.told) o.told(st); return st; }
    var r = { st: function () { return st; }, act: go, stop: function () { stop(); st = { i: st.i, on: false }; if (o.told) o.told(st); }, alive: function () { return typeof o.alive === "function" ? !!o.alive() : true; } };
    LIVE.push(r); return r;
  }
  // what the remote says to every chart that plays through time on the screen (pause, replay, go on)
  function all(act) {
    var n = 0; LIVE = LIVE.filter(function (r) { return r.alive(); });
    LIVE.forEach(function (r) { var s0 = r.st(); if (act === "pause" && !s0.on) return; if (act === "resume") { if (s0.on || s0.i == null) return; r.act("play"); n++; return; } if (act === "replay" && s0.i == null && !s0.on) return; r.act(act); n++; });
    return n;
  }
  function playing() { LIVE = LIVE.filter(function (r) { return r.alive(); }); return LIVE.some(function (r) { return r.st().on; }); }
  // Y4 on a chart: o { page, spec, base (the view it stands under), tp, still }. Still (the editing screen, a file): it stands finished,
  // nothing is added. Else a row under it: Play, the month, a track; Play draws it month by month and leaves it whole at its end
  function lay(node, o) {
    var D = G.document, P = G.PORTAL; if (!D || !node || !o || o.still) return false;
    var e = o.eng || null; try { e = e || (P.farWake ? P.farWake(o.page) : null); } catch (x) { e = null; } if (!e || !e.pin || !e.lens || !e.about) return false;
    var ab = null; try { ab = e.about(o.spec, true); } catch (x) { ab = null; }
    var M = months(ab && ab.months); if (M.length < 2) return false;
    var host = node.classList && node.classList.contains("panel") ? node : node.querySelector(".panel") || node;
    var old = host.querySelector(":scope > .tp-box"); if (old) old.remove();
    function el(t, c, kids) { var n = D.createElement(t); if (c) n.className = c; (kids || []).forEach(function (k) { n.appendChild(typeof k === "string" ? D.createTextNode(k) : k); }); return n; }
    var stage = el("div", "tp-stage"), btn = el("button", "tp-play"), lab = el("span", "tp-lab"), rg = el("input", "tp-range"), box = el("div", "tp-box", [stage, el("div", "tp-ctl", [btn, lab, rg])]);
    btn.type = "button"; lab.setAttribute("translate", "no"); rg.type = "range"; rg.min = "0"; rg.max = String(M.length - 1); rg.step = "1"; rg.value = String(M.length - 1);
    rg.setAttribute("aria-label", "Play through time: the month");
    function drawAt(i) {
      var kids = Array.prototype.filter.call(host.children, function (c) { return !c.classList.contains("panel-head") && c !== box; });
      if (i == null) { kids.forEach(function (c) { c.classList.remove("tp-off"); }); stage.textContent = ""; stage.hidden = true; return; }
      var L = e.lens(); try { if (o.base && o.base.get && L.put) L.put(o.base.get()); L.set("month", frame(M, i)); } catch (x) {}
      var n = null; try { n = e.pin(o.spec, L); } catch (x) { n = null; } if (!n) return;
      kids.forEach(function (c) { c.classList.add("tp-off"); }); stage.hidden = false; stage.textContent = ""; stage.appendChild(n);
    }
    var R = runner({ n: function () { return M.length; }, s: function () { return secs(o.tp); }, put: drawAt, alive: function () { return box.isConnected; }, told: paint });
    function paint(st) {
      st = st || R.st(); var on = !!st.on, i = st.i == null ? M.length - 1 : st.i;
      btn.textContent = ""; btn.appendChild(icon(on ? "M8 5v14M16 5v14" : "M7 5l12 7-12 7z")); btn.setAttribute("aria-label", on ? "Pause" : "Play through time"); btn.title = on ? "Pause" : "Play through time"; btn.setAttribute("aria-pressed", on ? "true" : "false");
      lab.textContent = st.i == null ? name(M[0]) + " – " + name(M[M.length - 1]) : name(M[i]); rg.value = String(i); rg.setAttribute("aria-valuetext", name(M[i]));
      box.classList.toggle("tp-on", on);
    }
    function icon(d) { var NS = "http://www.w3.org/2000/svg", s = D.createElementNS(NS, "svg"), p = D.createElementNS(NS, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", d); s.appendChild(p); return s; }
    ["pointerdown", "click", "keydown", "dblclick"].forEach(function (t) { box.addEventListener(t, function (ev) { ev.stopPropagation(); }); });
    btn.addEventListener("click", function () { R.act("play"); });
    rg.addEventListener("input", function () { R.act("jump", +rg.value); });
    stage.hidden = true; host.appendChild(box); paint(); node._tp = R;
    return true;
  }
  G.PORTAL.timePlay = { SPEEDS: SPEEDS, S0: S0, clean: clean, secs: secs, months: months, name: name, frame: frame, place: place, next: next, keyOf: keyOf, KEYS: KEYS, runner: runner, lay: lay, all: all, playing: playing };
})();
