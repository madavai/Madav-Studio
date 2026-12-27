// The handle of time's one bar (plan step FL1; the owner's observations 349 and 350, "same view and animation" in a downloaded file).
// The bar the show opens with T (present/time.js) and the bar a downloaded dashboard file opens from its Time button are this one:
// Play, a month back and forward, a handle along the months, the label, a list to jump to a month, "Up to" and "Only", "All months",
// and the remote's Pause and Replay. It holds no state and no rule of its own: the rules are PORTAL.timePlay's (templates/timeplay.js),
// the state is the page's that shows.
//   make(cb)         -> the bar (hidden), `_x` its parts; cb { act(a, v) play | back | fwd | jump | all, way(w) "upto" | "one", hold(), again(), esc() }
//   paint(bar, v)    v { M (the months), st ({ i, on }), on, w, held, hand (the handle's rows shown), rm (the remote's shown) }
// Allowed by the core engine's rows `mh` and `remote`; the page that asks decides, this only draws.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, kids) {
    var e = G.document.createElement(tag), k;
    for (k in attrs || {}) { if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? G.document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = G.document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) { var p = G.document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  function make(cb) {
    var x = {};
    function ib(id, tip, path, fn) { var b = el("button", { type: "button", class: "ib", id: id, title: tip, "aria-label": tip }, [icon(path)]); b.addEventListener("click", function (e) { e.stopPropagation(); fn(); }); return b; }
    x.play = ib("tm-play", "Play through time", ["M7 5l12 7-12 7z"], function () { cb.act("play"); });
    x.hold = ib("tm-hold", "Pause everything (K)", ["M8 5v14", "M16 5v14"], function () { if (cb.hold) cb.hold(); });
    x.again = ib("tm-again", "Replay (R)", ["M4 12a8 8 0 1 0 2.4-5.7", "M4 4v4h4"], function () { if (cb.again) cb.again(); });
    x.back = ib("tm-back", "A month back (,)", ["M15 6l-6 6 6 6"], function () { cb.act("back"); });
    x.fwd = ib("tm-fwd", "A month forward (.)", ["M9 6l6 6-6 6"], function () { cb.act("fwd"); });
    x.range = el("input", { type: "range", class: "tm-range", id: "tm-range", min: "0", max: "1", step: "1", "aria-label": "The month the handle stands on" });
    x.range.addEventListener("input", function () { cb.act("jump", +x.range.value); });
    x.lab = el("span", { class: "tm-lab", id: "tm-lab", translate: "no" });
    x.jump = el("select", { class: "tb tm-jump", id: "tm-jump", "aria-label": "Jump to a month (J)" });
    x.jump.addEventListener("change", function () { if (x.jump.value === "") cb.act("all"); else cb.act("jump", +x.jump.value); });
    x.upto = el("button", { type: "button", class: "tb tm-way", id: "tm-upto", "aria-pressed": "true" }, [el("span", { text: "Up to" })]);
    x.one = el("button", { type: "button", class: "tb tm-way", id: "tm-one", "aria-pressed": "false" }, [el("span", { text: "Only" })]);
    [[x.upto, "upto"], [x.one, "one"]].forEach(function (p) { p[0].addEventListener("click", function (e) { e.stopPropagation(); cb.way(p[1]); }); });
    x.all = el("button", { type: "button", class: "tb", id: "tm-all" }, [el("span", { text: "All months" })]);
    x.all.addEventListener("click", function (e) { e.stopPropagation(); cb.act("all"); });
    x.hand = el("div", { class: "tm-hand" }, [x.play, x.back, x.range, x.fwd, x.lab]);
    x.more = el("div", { class: "tm-more" }, [x.jump, el("div", { class: "tm-ways", role: "group", "aria-label": "Each month shows" }, [x.upto, x.one]), x.all]);
    x.rm = el("div", { class: "tm-rm" }, [x.hold, x.again]);
    var bar = el("div", { class: "pz-time", id: "pz-timebar", role: "group", "aria-label": "Time" }, [el("b", { class: "pz-readh", text: "Time" }), x.hand, el("div", { class: "tm-row" }, [x.more, x.rm])]);
    bar._x = x; bar.hidden = true;
    bar.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); if (cb.esc) cb.esc(); } else if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === " ") e.stopPropagation(); });
    ["pointerdown", "click"].forEach(function (t) { bar.addEventListener(t, function (e) { e.stopPropagation(); }); });
    return bar;
  }
  function paint(bar, v) {
    var x = bar && bar._x, TP = G.PORTAL.timePlay; if (!x || !TP || !v) return;
    var M = v.M || [], st = v.st || { i: null, on: false }, i = st.i == null ? Math.max(0, M.length - 1) : st.i;
    x.hand.hidden = !v.hand; x.more.hidden = !v.hand; x.rm.hidden = !v.rm;
    if (v.hand && M.length) {
      x.play.textContent = ""; x.play.appendChild(icon(v.on ? ["M8 5v14", "M16 5v14"] : ["M7 5l12 7-12 7z"])); var pt = v.on ? "Pause" : "Play through time";
      x.play.title = pt; x.play.setAttribute("aria-label", pt); x.play.setAttribute("aria-pressed", v.on ? "true" : "false");
      x.range.max = String(M.length - 1); x.range.value = String(i); x.range.setAttribute("aria-valuetext", TP.name(M[i]));
      x.lab.textContent = st.i == null ? TP.name(M[0]) + " – " + TP.name(M[M.length - 1]) : (v.w === "one" ? "" : TP.name(M[0]) + " – ") + TP.name(M[i]);
      if (x.jump._sig !== M.join(",")) { x.jump._sig = M.join(","); x.jump.textContent = ""; x.jump.appendChild(el("option", { value: "", text: "All months" })); M.forEach(function (m, j) { x.jump.appendChild(el("option", { value: String(j), text: TP.name(m), translate: "no" })); }); }
      x.jump.value = st.i == null ? "" : String(st.i);
      x.upto.setAttribute("aria-pressed", v.w === "one" ? "false" : "true"); x.one.setAttribute("aria-pressed", v.w === "one" ? "true" : "false");
      x.all.disabled = st.i == null;
    }
    if (v.rm) { x.hold.classList.toggle("on", !!v.held); x.hold.setAttribute("aria-pressed", v.held ? "true" : "false"); var ht = v.held ? "Go on (K)" : "Pause everything (K)"; x.hold.title = ht; x.hold.setAttribute("aria-label", ht); }
  }
  G.PORTAL.timeBar = { make: make, paint: paint };
})();
