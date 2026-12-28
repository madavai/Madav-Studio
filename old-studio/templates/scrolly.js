// Told by scrolling, a scrolling story (PORTAL.scrolly; group FR-G: plan rows ST6 and F10 of docs/plan-editor.md, one rule; the owner's
// observation 174, S8 "told by scrolling", and observation 163, "A scrolling story" (a dashboard as a page whose blocks play on scroll);
// decisions 4060 to 4065). Where a slide or a dashboard is read (not presented, not on the editing screen) and its strip says so (`sc`, the
// drawer's `data-sc`), it keeps its place on the screen while the reader scrolls on, and its steps change with the scroll: scrolling down
// walks them on, scrolling up walks them back. The same place drives the motion engine's new driver, the scroll ({ d: "scroll" }).
//
// The rule (pure: values in, values out):
//   STEP                       how much of a screen's height a step takes of the track (0.8)
//   sticks(h, view, top)       whether a drawing `h` high keeps its place under a bar `top` high in a screen `view` high (it fits)
//   len(n, view)               the track's height under a drawing of n steps: a step's share of a screen each (at least one share)
//   k(b)                       where the drawing stands in its scroll, 0 to 1: b { top, h, view, stick?, track?: { top, h }, tall? }: on
//                              a track, its way through the track while it keeps its place; a drawing taller than the screen that
//                              tells its steps (`tall`), its way from its top at the bar to its foot at the foot of the screen; else its
//                              way through the screen, 0 as it comes in at the foot, 1 as it leaves at the top
//   at(k, order)               the step a place picks: n steps give n + 1 stops, none first (the drawing as it came in), then each in order
// The live part (the one every read host calls, so a slide, a dashboard and a downloaded file ride alike):
//   ride({ host, steps(), go(id), top?() }) -> { k(), lay(), stop() }   the host keeps its place over a track laid after it while it fits
//                              (else its own way through the screen is the place); a scroll that reaches a new stop chooses that step
//                              through `go` (the one player's), once each time the stop changes; `steps()` the strip's order as it
//                              stands. Never where the page is presented, edited or being written to a file (none made: null)
//   of(node)                   the place of a drawing for the scroll driver: its ride's, else its way through the screen
//   ear(node, fn) -> off()     `fn` told on every scroll of the screen or of a box that holds `node`, and on a resize, once a frame
// tools/check-scrolly.mjs checks the rule; run by tests/test_scrolly.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var STEP = 0.8;
  function c01(v) { v = +v; return v > 0 ? (v < 1 ? v : 1) : 0; }
  function sticks(h, view, top) { h = +h || 0; view = +view || 0; top = +top || 0; return h > 0 && view > 0 && h <= view - top; }
  function len(n, view) { n = Math.max(1, Math.min(40, Math.floor(+n || 0))); return Math.round(n * STEP * Math.max(0, +view || 0)); }
  function k(b) {
    if (!b || typeof b !== "object") return 0; var h = +b.h || 0, view = +b.view || 0, top = +b.top || 0;
    if (b.track && +b.track.h > 0) return c01(((+b.stick || 0) + h - (+b.track.top || 0)) / +b.track.h);
    if (b.tall) return c01(((+b.stick || 0) - top) / Math.max(1, h - view + (+b.stick || 0)));
    return view + h > 0 ? c01((view - top) / (view + h)) : 0;
  }
  function at(kk, order) {
    var L = Array.isArray(order) ? order.filter(function (x) { return typeof x === "string" && !!x; }) : [], n = L.length; if (!n) return null;
    var i = Math.min(n, Math.floor(c01(kk) * (n + 1))); return i > 0 ? L[i - 1] : null;
  }
  // ---- the live part (a screen; nothing of it runs where there is none)
  function quiet() { var d = G.document && G.document.documentElement; return !d || G.PORTAL.presenting() || d.hasAttribute("data-ed") || d.hasAttribute("data-plain-out"); }
  function up(n) { return n.parentNode && n.parentNode.nodeType === 11 ? n.parentNode.host : n.parentNode; }
  function scrollers(n) { var out = []; for (var x = n ? up(n) : null; x && x.nodeType === 1; x = up(x)) { var s = G.getComputedStyle ? G.getComputedStyle(x) : null; if (s && /(auto|scroll)/.test(s.overflowY + s.overflow)) out.push(x); } return out; }
  function ear(node, fn) {
    if (!G.addEventListener || typeof fn !== "function") return function () {};
    var raf = 0, ons = [G].concat(scrollers(node)), go = function () { if (raf) return; raf = (G.requestAnimationFrame || G.setTimeout)(function () { raf = 0; fn(); }); };
    ons.forEach(function (x) { x.addEventListener("scroll", go, { passive: true }); }); G.addEventListener("resize", go);
    return function () { ons.forEach(function (x) { x.removeEventListener("scroll", go); }); G.removeEventListener("resize", go); };
  }
  function barTop() { var D = G.document, b = D && D.querySelector(".bar"); if (!b) return 0; var r = b.getBoundingClientRect(), s = G.getComputedStyle(b).position; return s === "sticky" || s === "fixed" ? Math.max(0, Math.round(r.bottom)) : 0; }
  function view() { return G.innerHeight || (G.document && G.document.documentElement.clientHeight) || 0; }
  function ride(o) {
    o = o || {}; var host = o.host; if (!host || !host.isConnected || quiet()) return null;
    var D = host.ownerDocument || G.document, track = null, fr = null, frO = "", last, api, off, n0 = -1;
    function steps() { var s = typeof o.steps === "function" ? o.steps() : []; return Array.isArray(s) ? s : []; }
    function top() { return typeof o.top === "function" ? +o.top() || 0 : barTop(); }
    function box() { var r = host.getBoundingClientRect(), t = track && track.isConnected ? track.getBoundingClientRect() : null; return { top: r.top, h: r.height, view: view(), stick: top(), track: t ? { top: t.top, h: t.height } : null, tall: !t }; }
    function lay() {
      if (!host.isConnected || quiet()) { stop(); return; }
      var n = steps().length, h = host.getBoundingClientRect().height, fit = n > 0 && sticks(h, view(), top());
      if (fit) {
        if (!track) { track = D.createElement("div"); track.className = "sc-track"; track.setAttribute("aria-hidden", "true"); host.parentNode.insertBefore(track, host.nextSibling); fr = host.parentNode; frO = fr.style.overflow; fr.style.overflow = "visible"; }      // its frame opened while it rides: a frame that scrolls by itself would hold the drawing to it
        if (n !== n0) { track.style.height = len(n, view()) + "px"; n0 = n; }
        host.style.position = "sticky"; host.style.top = top() + "px"; host.style.zIndex = "1"; host.setAttribute("data-sc-ride", "1");
      } else unstick();
      move();
    }
    function unstick() { if (track) { track.remove(); track = null; } if (fr) { fr.style.overflow = frO || ""; fr = null; } n0 = -1; host.style.position = ""; host.style.top = ""; host.style.zIndex = ""; host.removeAttribute("data-sc-ride"); }
    function move() { var id = at(k(box()), steps()); if (id === last) return; last = id; if (typeof o.go === "function") o.go(id); }
    function stop() { if (off) off(); off = null; unstick(); if (host._scRide === api) delete host._scRide; }
    api = { k: function () { return k(box()); }, lay: lay, stop: stop, host: host };
    host._scRide = api; off = ear(host, lay); lay();
    return api;
  }
  function of(node) {
    for (var x = node; x && x.nodeType === 1; x = up(x)) if (x._scRide) return x._scRide.k();
    if (!node || typeof node.getBoundingClientRect !== "function") return 0; var r = node.getBoundingClientRect(); return k({ top: r.top, h: r.height, view: view() });
  }
  P.scrolly = { STEP: STEP, sticks: sticks, len: len, k: k, at: at, ride: ride, of: of, ear: ear, quiet: quiet };
})();
