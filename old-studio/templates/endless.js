// What moves without an end moves only while it is in view (observation 476, step SP4: "Animations without end run only for what is in
// view, and move without laying the page out"). One watcher, `PORTAL.endless`, for the page and every shadow root in it, in the app and
// in a downloaded file: an animation with no end runs while its thing is in view and the page shows, stands still otherwise, and goes on
// where it stood. It names no surface, no page and no animation.
//
// In view is the PLACE a thing moves in, never where its own movement has it at this moment: one that leaves its slide by itself comes back.
// So what is watched is the frame that cuts it off (the nearest that hides what leaves it: a slide, a small copy, a tile, a drawing); with
// no such frame, or in one that scrolls, the thing itself, with as much room round the window as its own movement carries it.
//
//   an endless animation of a stylesheet   is found as it begins (`animationstart`, heard on the page and on every root as it is made):
//                                          nothing is asked of whoever writes the rule
//   take(a)            the same for one a script began (`el.animate`, iterations Infinity)
//   sees(n, tell?, reach?)   whether `n` is in view with the page shown; `tell` is called whenever that changes (once kept, however often
//                      asked); `reach`: how far (pixels, [across, down]) whoever asks moves it itself. For whoever moves things frame by frame on a clock
//                      of its own (the canvas's mover)
//   loop(n, draw)      draw(ms) each frame while `n` is in view: `ms` stands still while it is not; ended by draw saying false, by `n`
//                      leaving the page, or by the function it gives back
//
// Reduced motion, the presenter's hold and a slide's Play are not asked here and win: what they stop is not running, and only what this
// watcher itself paused is ever let go on. A picture and a web page's frame (an animated logo) are the browser's own to pause: it does.
(function () {
  "use strict";
  var G = window, D = document, P = G.PORTAL = G.PORTAL || {}, HAS = typeof G.IntersectionObserver === "function", SEEN = new WeakMap(), PLACE = new WeakMap(), all = [], ios = {}, roots = [], due = 0;
  function shows() { return D.visibilityState !== "hidden"; }
  // ---- the place a thing moves in: what is watched for it
  function up(n) { return n.assignedSlot || n.parentElement || (n.parentNode && n.parentNode.host) || null; }
  function placeOf(n) {
    if (n.ownerSVGElement) { while (n.ownerSVGElement) n = n.ownerSVGElement; return n; }      // a part of a drawing: its drawing (a part has no box of its own the browser watches)
    for (var e = up(n); e && e !== D.body && e !== D.documentElement; e = up(e)) {
      var c = G.getComputedStyle(e), o = c.overflowX + " " + c.overflowY; if (/auto|scroll/.test(o)) return n;
      if (/hidden|clip/.test(o) || c.clipPath !== "none" || /paint|strict|content/.test(c.contain)) return e;
    }
    return n;
  }
  // how far each of these animations carries its thing, in pixels, [across, down]: its box read along one round, all of them at the same
  // moments so that the page is asked once a moment, not once a thing (each clock is put back where it stood)
  var MOVES = /^(transform|translate|scale|rotate|offset[A-Z]|left|right|top|bottom|inset|margin|width|height)/;
  function reachOf(l) {
    var out = l.map(function () { return [0, 0]; }), R = [];
    l.forEach(function (a, i) { var T = a.effect.getComputedTiming(), d = +T.duration; if (a.currentTime != null && d > 0 && a.effect.getKeyframes().some(function (k) { return Object.keys(k).some(function (p) { return MOVES.test(p); }); })) R.push({ a: a, i: i, t: a.currentTime, d: d, w: +T.delay || 0, x: [1e9, -1e9, 1e9, -1e9, 1e9, -1e9, 1e9, -1e9] }); });
    for (var s = 0; s <= 16 && R.length; s++) {
      R.forEach(function (q) { q.a.currentTime = q.w + q.d * s / 16.01; });
      R.forEach(function (q) { var r = q.a.effect.target.getBoundingClientRect(); [r.left, r.right, r.top, r.bottom].forEach(function (v, k) { q.x[2 * k] = Math.min(q.x[2 * k], v); q.x[2 * k + 1] = Math.max(q.x[2 * k + 1], v); }); });
    }
    R.forEach(function (q) { var x = q.x; q.a.currentTime = q.t; out[q.i] = [1.25 * Math.max(x[1] - x[0], x[3] - x[2]), 1.25 * Math.max(x[5] - x[4], x[7] - x[6])]; });
    return out;
  }
  function inside(n, m) { var r = n.getBoundingClientRect(); return n.getClientRects().length > 0 && r.bottom >= -m[1] && r.right >= -m[0] && r.top <= G.innerHeight + m[1] && r.left <= G.innerWidth + m[0]; }
  // one watcher a width of room; the room is counted from this document's own window (`root`), also where the page stands in another's frame
  function ioOf(m) {
    var k = m[1] + "px " + m[0] + "px"; if (ios[k]) return ios[k];
    var told = function (es) { es.forEach(function (e) {
      var x = SEEN.get(e.target); if (!x || ioOf(x.m) !== ios[k]) return; if (!e.target.isConnected) { drop(x); return; }
      if (x.at !== e.isIntersecting) { x.at = e.isIntersecting; put(x); }
    }); };
    return (ios[k] = new G.IntersectionObserver(told, m[0] || m[1] ? { root: D, rootMargin: k, scrollMargin: k } : {}));
  }
  function drop(w) { if (HAS) ioOf(w.m).unobserve(w.n); SEEN.delete(w.n); w.off = 1; var i = all.indexOf(w); if (i >= 0) all.splice(i, 1);
    w.an.forEach(function (a) { if (a.effect && a.effect.target && a.effect.target.isConnected) take(a); }); w.tell.forEach(function (x) { if (x.n.isConnected) x.f(); }); }      // its frame gone, but not the thing: asked again where it stands now
  function watch(n, reach, anew) {
    var p = PLACE.get(n), b = p && !p.off && !anew ? p.n : placeOf(n), w = SEEN.get(b), m = [0, 1].map(function (i) { return b === n && reach && reach[i] > 0 ? Math.min(5000, Math.ceil(reach[i] / 50) * 50) : 0; });
    if (!w) { w = { n: b, m: m, at: !HAS || inside(b, m), an: [], tell: [] }; SEEN.set(b, w); all.push(w); later(); if (HAS) ioOf(m).observe(b); }
    else if (m[0] > w.m[0] || m[1] > w.m[1]) { m = [Math.max(m[0], w.m[0]), Math.max(m[1], w.m[1])]; if (HAS) ioOf(w.m).unobserve(b); w.m = m; w.at = !HAS || inside(b, m); if (HAS) ioOf(m).observe(b); }
    PLACE.set(n, w); return w;
  }
  function put(w) {
    var on = w.at && shows(), fs = [];
    w.an = w.an.filter(function (a) {
      if (a.playState === "idle" || a.playState === "finished") return false;
      if (!on) { if (a.playState === "running") { a.pause(); a._still = 1; } } else if (a._still) { a._still = 0; a.play(); }
      return true;
    });
    w.tell.forEach(function (x) { if (fs.indexOf(x.f) < 0) fs.push(x.f); }); fs.forEach(function (f) { f(); });
  }
  // what has left the page is let go of: a place, and what moved in a place that stays
  function tidy() {
    all.slice().forEach(function (w) {
      if (!w.n.isConnected) { drop(w); return; }
      w.an = w.an.filter(function (a) { var e = a.effect; return a.playState !== "idle" && !!e && !!e.target && e.target.isConnected; });
      w.tell = w.tell.filter(function (x) { return x.n.isConnected; });
    });
  }
  function take(a) { takeAll([a]); }
  function takeAll(l) {
    l = l.filter(function (a) { var e = a && a.effect; return !!e && !!e.target && e.getComputedTiming().iterations === Infinity && !(a._at && !a._at.off && a._at.an.indexOf(a) >= 0); });
    l.forEach(function (a) { a._at = watch(a.effect.target, null, true); });
    var own = l.filter(function (a) { return a._at.n === a.effect.target; }); reachOf(own).forEach(function (r, i) { own[i]._at = watch(own[i].effect.target, r); });
    l.forEach(function (a) { var w = a._at; w.an.push(a); if (!w.at || !shows()) put(w); else if (a._still) { a._still = 0; a.play(); } });
  }
  // what began in this moment is read once a root, however many things began together
  function later() { if (!due) due = setTimeout(read, 0); }
  function read() { due = 0; tidy(); var rs = roots; roots = []; rs.forEach(function (r) { if (r.getAnimations) takeAll(r.getAnimations()); }); }
  function hear(r) { r.addEventListener("animationstart", function () { if (roots.indexOf(r) < 0) roots.push(r); later(); }, true); }

  function sees(n, tell, reach) { var w = watch(n, reach); if (tell && !w.tell.some(function (x) { return x.f === tell && x.n === n; })) w.tell.push({ n: n, f: tell }); return w.at && shows(); }
  function loop(n, draw) {
    var ms = 0, last = 0, raf = 0, over = false;
    function next() { if (!over && !raf) raf = G.requestAnimationFrame(step); }
    function told() { if (!sees(n)) last = 0; next(); }              // out of view, or the page put away: the clock stands; back: it goes on from there
    function stop() { over = true; if (raf) G.cancelAnimationFrame(raf); raf = 0; }
    function step(ts) {
      raf = 0; if (over) return; if (!n.isConnected) { stop(); return; }
      if (!sees(n, told)) { last = 0; return; }
      if (last) ms += ts - last; last = ts;
      if (draw(ms) === false) stop(); else next();
    }
    next(); return stop;
  }

  D.addEventListener("visibilitychange", function () { tidy(); all.forEach(put); });
  hear(D);
  var own = Element.prototype.attachShadow;
  if (own) Element.prototype.attachShadow = function (init) { var r = own.call(this, init); hear(r); return r; };
  P.endless = { take: take, sees: sees, loop: loop };
})();
