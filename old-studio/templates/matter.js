// Depth, weight and material (group FR-I: plan rows F15, AL1, AL2, BL1 and BL8; the owner's observations 163 and 176, "It should feel
// alive": weight, momentum, light, depth; a slide that reacts the moment it is touched). One rule for a slide and a dashboard:
//   AL2: a thing's height above the page is a value of its look (`hz`, 0 to 5). Read or presented, a raised thing casts a shadow by its
//        height, the light follows the pointer (a phone: its tilt) and the page tilts a little. A file: flat, the shadow at rest.
//   F15: a thing's material is a value of its look (`mat`: glass, paper, neon), drawn over it under the same light.
//   AL1: a chart with weight: its figures as pieces that fall, bounce, pile up and are pushed by the pointer.
//   BL1: a chart as liquid: its marks as tanks whose level is the figure, the surface moving when it changes or is stirred.
//   BL8: a walk through the year: a chart's periods standing in depth, flown through (its own track; F3's one handle of time).
// A chart keeps `mt` ({ k: "weight" | "liquid" | "walk" }). Every figure stays the true figure, written as its page writes it.
// Allowed by the core engine's rows `depth`, `matter`, `weight`, `liquid` and `walk`; a switch off removes the controls to add or
// change, never what was made.
//
//   KINDS, MATS, HZ, REST      a chart's kinds of matter; the materials; the greatest height; the light at rest (from the upper left)
//   clean(mt)                  -> { k } cleaned, or null
//   height(v)                  -> a height as a whole number from 0 to HZ
//   light(px, py)              -> the light of a pointer at that place across the page (0..1 each way): { x, y } from -1 to 1
//   fromTilt(beta, gamma)      -> the light of a phone held at that tilt (degrees)
//   tilt(L)                    -> how the page leans under that light: { rx, ry } in degrees
//   shadow(hz, L)              -> the shadow a height casts under that light, in points: { x, y, b, a (per cent) }, or null
//   flat(look)                 -> the effects a file writes for a look's height and material (the light at rest), none it already has
//   sheen(L)                   -> where glass catches that light, in per cent of its box: { x, y }
//   unit(max, most)            -> what one piece stands for: 1, 2 or 5 times a power of ten, so the largest figure is `most` pieces at most
//   pile(values, o)            -> { unit, across, count, rows, pieces: [{ i (whose), j, col, row, s (its share of a whole piece), o (its turn) }] }
//   spot(p, box)               -> where a piece lies at rest in a box { w, h, n, across, rows }: { x, y, d }
//   fall(t, H)                 -> its height above its place t milliseconds after it is let go from H: it falls, bounces, lies
//   lies(H)                    -> the milliseconds after which it lies still
//   place(p, t, box, count)    -> where a piece is at a moment: { x, y, d, in (let go yet) }
//   pushed(at, ptr, R)         -> that place shoved aside by a pointer nearer than R
//   settled(P, box)            -> the moment every piece lies still
//   top(max)                   -> what a full tank holds: 1, 2, 2.5 or 5 times a power of ten, the largest figure or more
//   level(v, top)              -> a tank's level, 0 to 1: the figure itself
//   rise(a, b, t, dur)         -> the level on its way from a to b
//   surface(w, h, lv, t, since, n) -> the surface at a moment, n + 1 points [[x, y]]: whole waves, so its mean is the level
//   walk(n, at)                -> the periods that show when the walk stands at `at`: [{ i, s (size), y (per cent up), o (strength), z }]
//   walkAt(M, view)            -> the period in front under a view's months (the last of them), the last period where it has none
//   dress(node, look, o), watch(root, o), lay(node, o)   the drawing (impure, after "// ---- the drawing")
// tools/check-matter.mjs runs the pure rules in Node; tests/test_matter.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var KINDS = ["weight", "liquid", "walk"], MATS = ["glass", "paper", "neon"], HZ = 5, REST = { x: -0.35, y: -0.6 };
  var GRAV = 0.0026, BOUNCE = 0.42, GAP = 70, DROP = 2400, MOST = 14, DEEP = 4;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function lim(v, a, b) { v = +v; return !isFinite(v) ? a : Math.max(a, Math.min(b, v)); }
  // art made from the figures and a living miniature (group FR-J) are two more ways a chart is drawn: the same value, cleaned by their own rule
  function clean(mt) { if (typeof mt === "string") mt = { k: mt }; var FA = G.PORTAL.figArt; if (FA && isObj(mt) && FA.KINDS.indexOf(mt.k) >= 0) return FA.clean(mt); return isObj(mt) && KINDS.indexOf(mt.k) >= 0 ? { k: mt.k } : null; }
  function height(v) { return typeof v === "number" && isFinite(v) ? Math.max(0, Math.min(HZ, Math.round(v))) : 0; }

  // ---- depth and light
  function light(px, py) {
    if (typeof px !== "number" || typeof py !== "number" || !isFinite(px) || !isFinite(py)) return { x: REST.x, y: REST.y };
    return { x: r2(lim(px * 2 - 1, -1, 1)), y: r2(lim(py * 2 - 1, -1, 1)) };
  }
  // a phone held upright leans back about 45 degrees: that is its rest; 30 degrees either way is the whole way
  function fromTilt(beta, gamma) {
    if (typeof beta !== "number" || typeof gamma !== "number" || !isFinite(beta) || !isFinite(gamma)) return { x: REST.x, y: REST.y };
    return { x: r2(lim(gamma / 30, -1, 1)), y: r2(lim((beta - 45) / 30, -1, 1)) };
  }
  function tilt(L) { L = isObj(L) ? L : REST; return { rx: r2(-(lim(L.y, -1, 1) - REST.y) * 0.8), ry: r2((lim(L.x, -1, 1) - REST.x) * 0.8) }; }
  function shadow(hz, L) {
    var h = height(hz); if (!h) return null; L = isObj(L) ? L : REST;
    return { x: r2(-lim(L.x, -1, 1) * h * 1.5), y: r2(-lim(L.y, -1, 1) * h * 1.5 + h * 0.5), b: r2(1 + h * 2.2), a: 14 + h * 4 };
  }
  function flat(look) {
    var out = []; if (!isObj(look)) return out;
    var has = function (t) { return look.sh && t === "drop" ? true : (Array.isArray(look.fx) ? look.fx : []).some(function (e) { return e && e.t === t; }); };
    var s = shadow(look.hz, REST);
    if (s && !has("drop")) out.push({ t: "drop", x: s.x, y: s.y, b: s.b, a: s.a });
    else if (look.mat === "paper" && !has("drop")) out.push({ t: "drop", x: 0, y: 1.5, b: 4, a: 24 });
    if (look.mat === "neon" && !has("glow")) { var g = { t: "glow", b: 10, a: 60 }, c = [look.ln, look.fill].filter(function (v) { return typeof v === "string" && v && v !== "none"; })[0]; if (c) g.c = c; out.push(g); }
    return out;
  }
  function sheen(L) { L = isObj(L) ? L : REST; return { x: Math.round(50 + lim(L.x, -1, 1) * 45), y: Math.round(50 + lim(L.y, -1, 1) * 45) }; }

  // ---- figures with weight
  function unit(max, most) {
    max = +max; most = Math.max(1, Math.round(+most || MOST)); if (!isFinite(max) || max <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log(max / most) / Math.LN10) - 1), steps = [1, 2, 5, 10, 20, 50, 100, 200, 500];
    for (var i = 0; i < steps.length; i++) if (max / (steps[i] * p) <= most + 1e-9) return +(steps[i] * p).toPrecision(12);
    return +(1000 * p).toPrecision(12);
  }
  function pile(values, o) {
    o = isObj(o) ? o : {}; var vals = (Array.isArray(values) ? values : []).map(function (v) { v = +v; return isFinite(v) && v > 0 ? v : 0; });
    var mx = vals.reduce(function (a, b) { return Math.max(a, b); }, 0), u = +o.unit > 0 ? +o.unit : unit(mx, o.most), across = Math.max(1, Math.round(+o.across || (vals.length > 8 ? 1 : 2)));
    var pieces = [], rows = 0;
    vals.forEach(function (v, i) {
      var whole = Math.floor(v / u + 1e-9), part = v / u - whole, n = whole + (part >= 0.05 ? 1 : 0);
      for (var j = 0; j < n; j++) { var row = Math.floor(j / across); pieces.push({ i: i, j: j, col: j % across, row: row, s: j < whole ? 1 : r2(part) }); rows = Math.max(rows, row + 1); }
    });
    // their turns: row by row from the ground, member by member, so the piles grow together
    pieces.slice().sort(function (a, b) { return a.row - b.row || a.i - b.i || a.col - b.col; }).forEach(function (p, k) { p.o = k; });
    return { unit: u, across: across, count: pieces.length, rows: rows, n: vals.length, pieces: pieces };
  }
  function spot(p, box) {
    var n = Math.max(1, box.n || 1), across = Math.max(1, box.across || 1), rows = Math.max(1, box.rows || 1), cw = box.w / n;
    var d = Math.max(2, Math.min(cw * 0.86 / (across + 0.5), box.h / (1 + (rows - 1) * 0.866)));
    var lean = across > 1 || rows > 1 ? (p.row % 2 ? d / 4 : -d / 4) : 0;
    return { x: r2(cw * p.i + cw / 2 + (p.col - (across - 1) / 2) * d + lean), y: r2(box.h - d / 2 - p.row * d * 0.866), d: r2(d) };
  }
  function fall(t, H) {
    t = +t; H = Math.max(0, +H || 0); if (!(t > 0)) return H; if (!H) return 0;
    var T = Math.sqrt(2 * H / GRAV); if (t < T) return H - GRAV * t * t / 2;
    var v = GRAV * T * BOUNCE, u = t - T;
    for (var b = 0; b < 4; b++) { var d = 2 * v / GRAV; if (u < d) return Math.max(0, v * u - GRAV * u * u / 2); u -= d; v *= BOUNCE; }
    return 0;
  }
  function lies(H) { H = Math.max(0, +H || 0); if (!H) return 0; var T = Math.sqrt(2 * H / GRAV), v = GRAV * T * BOUNCE, sum = T; for (var b = 0; b < 4; b++) { sum += 2 * v / GRAV; v *= BOUNCE; } return Math.ceil(sum); }
  function gap(count) { return Math.min(GAP, DROP / Math.max(1, count)); }
  function place(p, t, box, count) {
    var s = spot(p, box), H = s.y + s.d, u = +t - p.o * gap(count);
    return { x: s.x, y: r2(s.y - fall(u, H)), d: r2(s.d * Math.sqrt(p.s > 0 ? p.s : 1)), "in": u > 0 };
  }
  function pushed(at, ptr, R) {
    if (!isObj(ptr) || !isFinite(ptr.x) || !isFinite(ptr.y) || !(R > 0)) return { x: at.x, y: at.y };
    var dx = at.x - ptr.x, dy = at.y - ptr.y, far = Math.sqrt(dx * dx + dy * dy); if (far >= R) return { x: at.x, y: at.y };
    if (far < 0.001) { dx = 0; dy = -1; far = 1; }
    var by = (R - far) * 0.7; return { x: r2(at.x + dx / far * by), y: r2(at.y + dy / far * by) };
  }
  function settled(P, box) { var s = 0; (P.pieces || []).forEach(function (p) { var q = spot(p, box); s = Math.max(s, p.o * gap(P.count) + lies(q.y + q.d)); }); return Math.ceil(s); }

  // ---- figures as liquid
  function top(max) {
    max = +max; if (!isFinite(max) || max <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log(max) / Math.LN10)), steps = [1, 2, 2.5, 5, 10];
    for (var i = 0; i < steps.length; i++) if (steps[i] * p >= max - 1e-9) return +(steps[i] * p).toPrecision(12);
    return +(10 * p).toPrecision(12);
  }
  function level(v, full) { v = +v; full = +full; return !isFinite(v) || !(full > 0) ? 0 : lim(v / full, 0, 1); }
  function rise(a, b, t, dur) { var k = dur > 0 ? lim(t / dur, 0, 1) : 1, e = 1 - Math.pow(1 - k, 3); return a + (b - a) * e; }
  function surface(w, h, lv, t, since, n) {
    n = Math.max(2, Math.round(+n || 12)); lv = lim(lv, 0, 1); var y0 = h * (1 - lv), amp = lv <= 0 ? 0 : h * 0.045 * Math.exp(-Math.max(0, +since || 0) / 1100), out = [];
    amp = Math.min(amp, h * lv, lv >= 1 ? 0 : amp);
    for (var i = 0; i <= n; i++) { var x = w * i / n, a = 2 * Math.PI * i / n; out.push([r2(x), r2(y0 + amp * (0.7 * Math.sin(a + t / 260) + 0.3 * Math.sin(2 * a - t / 180)))]); }
    return out;
  }

  // ---- a walk through the year
  function walk(n, at) {
    n = Math.max(0, Math.round(+n || 0)); if (!n) return []; at = lim(at, 0, n - 1); var out = [];
    for (var i = 0; i < n; i++) {
      var d = i - at, o, s, y;
      if (d < 0) { o = 1 + d * 1.6; s = 1 - d * 0.35; y = d * 12; }      // passed: it flies by the reader and is gone
      else { o = 1 - d * 0.24; s = 1 / (1 + d * 0.16); y = d * 7; }      // ahead: smaller, higher and fainter the further it stands
      if (o <= 0.02 || d > DEEP) continue;
      out.push({ i: i, s: r2(s), y: r2(y), o: r2(Math.min(1, o)), z: 100 - Math.round(Math.abs(d) * 10) - (d < 0 ? 50 : 0) });
    }
    return out;
  }
  function walkAt(M, view) {
    var n = Array.isArray(M) ? M.length : 0; if (!n) return 0;
    var vs = (Array.isArray(view) ? view : []).map(String).filter(function (m) { return M.indexOf(m) >= 0; }).sort();
    return vs.length && vs.length < n ? M.indexOf(vs[vs.length - 1]) : n - 1;
  }

  // ---- the drawing
  var D = G.document || null, NS = "http://www.w3.org/2000/svg", AT = {}, LV = {};
  function calm() { try { return !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } }
  function el(t, c, kids) { var n = D.createElement(t); if (c) n.className = c; (kids || []).forEach(function (k) { n.appendChild(typeof k === "string" ? D.createTextNode(k) : k); }); return n; }
  function sv(t, at) { var n = D.createElementNS(NS, t); Object.keys(at || {}).forEach(function (k) { n.setAttribute(k, at[k]); }); return n; }
  function mix(c, a) { return "color-mix(in srgb, " + c + " " + Math.round(lim(a, 0, 1) * 100) + "%, transparent)"; }

  // AL2 and F15 on a thing or a tile: `look` its look (`hz`, `mat`); o { paint(colour, strength) -> a colour as the place writes it,
  // pt(points) -> a length there, glow: the neon's own colour there, shape: a drawn shape (its skin cut to its form), mini: a small copy }
  var GRAIN = "url(\"data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='7'/><feColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.5 0'/></filter><rect width='120' height='120' filter='url(#g)'/></svg>") + "\")";
  function maskOf(n) {
    var sg = n.querySelector("svg"), gg = sg ? sg.querySelector("g") : null, vb = sg ? sg.getAttribute("viewBox") || "0 0 " + (parseFloat(sg.getAttribute("width")) || 0) + " " + (parseFloat(sg.getAttribute("height")) || 0) : "";
    var fills = gg ? Array.prototype.filter.call(gg.querySelectorAll("path"), function (m) { var f = m.getAttribute("fill"); return f && f !== "none" && !m.hasAttribute("data-shade"); }) : [];
    if (!fills.length || !/^[-\d. ]+$/.test(vb || "") || / 0 | 0$/.test(vb.replace(/^0 0/, ""))) return "";
    var tr = String(gg.getAttribute("transform") || "").replace(/[^-0-9a-zA-Z., ()]/g, "");
    return "url(\"data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='" + vb + "' preserveAspectRatio='none'><g" + (tr ? " transform='" + tr + "'" : "") + ">" + fills.map(function (m) { return "<path fill-rule='evenodd' d='" + String(m.getAttribute("d") || "").replace(/[^-0-9a-zA-Z., ]/g, "") + "'/>"; }).join("") + "</g></svg>") + "\")";
  }
  function dress(n, look, o) {
    if (!D || !n) return false; o = o || {};
    var was = n._mt, hz = isObj(look) ? height(look.hz) : 0, m = isObj(look) && MATS.indexOf(look.mat) >= 0 ? look.mat : "";
    var base = was && n.style.filter === was.set ? was.base : n.style.filter || "";
    if (was) { if (was.skin) was.skin.remove(); if (n.style.filter === was.set) n.style.filter = was.base; n.removeAttribute("data-mt"); n._mt = null; }
    if (!hz && !m) return false;
    var st = n._mt = { hz: hz, m: m, o: o, base: base, set: "", skin: null };
    n.setAttribute("data-mt", (hz ? "h" + hz : "h0") + (m ? " " + m : ""));
    if (m && !o.mini) {
      var sk = st.skin = el("i", "mt-skin mt-" + m), s = sk.style, mk = o.shape ? maskOf(n) : "";
      sk.setAttribute("aria-hidden", "true"); s.position = "absolute"; s.inset = "0"; s.pointerEvents = "none"; s.borderRadius = "inherit";
      if (o.shape && !mk) st.skin = null;                              // a drawn form whose outline cannot be read wears its light alone
      else {
        if (mk) { s.maskImage = mk; s.webkitMaskImage = mk; s.maskSize = "100% 100%"; s.webkitMaskSize = "100% 100%"; s.maskRepeat = "no-repeat"; s.webkitMaskRepeat = "no-repeat"; }
        if (m === "paper") { s.backgroundImage = GRAIN; s.mixBlendMode = "multiply"; s.opacity = "0.5"; }
        if (m === "glass") { s.backdropFilter = "blur(" + (o.pt ? o.pt(4) : "5px") + ")"; s.webkitBackdropFilter = s.backdropFilter; }
        n.appendChild(sk);
      }
    }
    relight(n, REST); return true;
  }
  function relight(n, L) {
    var st = n && n._mt; if (!st) return; var o = st.o, pt = o.pt || function (v) { return r2(v * 4 / 3) + "px"; }, paint = o.paint || function (c, a) { return "rgba(0,0,0," + a + ")"; }, parts = [];
    var s = shadow(st.hz, L); if (s) parts.push("drop-shadow(" + pt(s.x) + " " + pt(s.y) + " " + pt(s.b) + " " + paint("dark", s.a / 100) + ")");
    if (st.m === "paper") parts.push("drop-shadow(0 " + pt(0.6) + " " + pt(0.9) + " " + paint("dark", 0.3) + ")");
    var near = 1 - Math.min(1, Math.sqrt(Math.pow(L.x - REST.x, 2) + Math.pow(L.y - REST.y, 2)) / 2);      // the neon burns a little brighter under the light
    if (st.m === "neon") { var g = o.glow || "currentColor"; parts.push("drop-shadow(0 0 " + pt(2) + " " + mix(g, 0.85) + ")", "drop-shadow(0 0 " + pt(7) + " " + mix(g, 0.35 + 0.3 * near) + ")"); }
    n.style.filter = (st.base ? st.base + " " : "") + parts.join(" "); st.set = n.style.filter;
    if (st.skin && st.m === "glass") { var at = sheen(L); st.skin.style.background = "radial-gradient(circle at " + at.x + "% " + at.y + "%, rgba(255,255,255,0.5), rgba(255,255,255,0.12) 38%, rgba(255,255,255,0) 64%)"; st.skin.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1px 0 rgba(0,0,0,0.12)"; }
    if (st.skin && st.m === "neon") st.skin.style.boxShadow = "inset 0 0 " + pt(5) + " " + mix(o.glow || "currentColor", 0.4);
  }
  // the light over a page: `root` holds the things dressed; o { tilt: how much the page leans (1 a slide, less a long page; 0 never) }.
  // The pointer anywhere over it moves the light (a phone: its tilt); it eases there, and back to its rest when the pointer leaves.
  // With reduced motion nothing follows: the light stays at rest.
  function watch(root, o) {
    if (!D || !root || !root.querySelector) return false; o = o || {};
    if (!root.querySelector("[data-mt]")) { if (root._mtW) root._mtW.o = o; return false; }
    if (root._mtW) { root._mtW.o = o; paintAll(root, root._mtW.L); return true; }
    if (calm()) return false;
    var W = root._mtW = { L: { x: REST.x, y: REST.y }, want: null, raf: 0, o: o };
    function step() {
      W.raf = 0; if (!root.isConnected) { off(); return; }
      var w = W.want || REST, dx = w.x - W.L.x, dy = w.y - W.L.y;
      if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) { W.L = { x: w.x, y: w.y }; paintAll(root, W.L); return; }
      W.L = { x: W.L.x + dx * 0.18, y: W.L.y + dy * 0.18 }; paintAll(root, W.L); W.raf = G.requestAnimationFrame(step);
    }
    function go(L) { W.want = L; if (!W.raf) W.raf = G.requestAnimationFrame(step); }
    function move(e) {
      if (!root.isConnected) { off(); return; }
      var r = root.getBoundingClientRect(); if (!r.width || !r.height) return;
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      go(px < 0 || px > 1 || py < 0 || py > 1 ? null : light(px, py));
    }
    function lean(e) { if (!root.isConnected) { off(); return; } if (typeof e.beta === "number" && typeof e.gamma === "number") go(fromTilt(e.beta, e.gamma)); }
    function off() { D.removeEventListener("pointermove", move, true); G.removeEventListener("deviceorientation", lean); if (W.raf) G.cancelAnimationFrame(W.raf); if (root._mtW === W) root._mtW = null; }
    D.addEventListener("pointermove", move, true); G.addEventListener("deviceorientation", lean);
    return true;
  }
  function paintAll(root, L) {
    Array.prototype.forEach.call(root.querySelectorAll("[data-mt]"), function (n) { relight(n, L); });
    var W = root._mtW, k = W && W.o && W.o.tilt != null ? +W.o.tilt : 1; if (!k) return;
    var t = tilt(L), flat0 = Math.abs(t.rx) < 0.02 && Math.abs(t.ry) < 0.02, mine = "perspective(1600px) rotateX(" + r2(t.rx * k) + "deg) rotateY(" + r2(t.ry * k) + "deg)";
    // the page may already be sized by its own transform (a scale to fit): the lean is laid after it, and taken off again at rest.
    // Turned or moved by anything else (a camera), it is never leaned over
    var cur = root.style.transform || "", base = root._mtTf != null && cur === root._mtTf ? root._mtBase || "" : cur;
    // a camera holds the stage (group FR-D: it sizes and moves the page by its own `scale` and `translate`): the page does not lean under it
    if (root._cam || root.style.scale || root.style.translate) { if (cur !== base) root.style.transform = base; root._mtBase = base; root._mtTf = root.style.transform; return; }
    if (base && !/^scale\([-\d., e]+\)$/.test(base)) return;
    root._mtBase = base; root.style.transform = flat0 ? base : (base ? base + " " : "") + mine; root._mtTf = root.style.transform;
  }

  // AL1, BL1, BL8 on a chart: o { eng (the engine of a downloaded page, else the page's own), page, spec, base (the view it stands under, false: its page's own filters), view() the months of the
  // page's month filter, mt, still, id }. Its own drawing is hidden and a stage laid in its place; the head stays.
  function eng(page) { var e = null; try { e = G.PORTAL.farWake ? G.PORTAL.farWake(page) : null; } catch (x) { e = null; } return e && e.figs && e.about ? e : null; }
  function numOf(v) { try { return (+v).toLocaleString((D.documentElement && D.documentElement.lang) || undefined, { maximumFractionDigits: 2 }); } catch (e) { return String(v); } }
  function short(s, n) { s = String(s == null ? "" : s); return s.length > n ? s.slice(0, Math.max(1, n - 1)) + "…" : s; }
  function lay(node, o) {
    if (!D || !node || !o) return false; var mt = clean(o.mt), e = mt ? o.eng || eng(o.page) : null; if (!e) return false;
    var host = node.classList && node.classList.contains("panel") ? node : node.querySelector(".panel") || node;
    var old = host.querySelector(":scope > .mt-box"); if (old) old.remove();
    var kids = Array.prototype.filter.call(host.children, function (c) { return !c.classList.contains("panel-head"); });
    var ab = null; try { ab = e.about(o.spec, true); } catch (x) { ab = null; }
    var d = (o.spec && o.spec.kpi) || (ab && ab.d) || null, box = el("div", "mt-box mt-is-" + mt.k), ok = false, id = String(o.id || (o.spec && o.spec.id) || "");
    var FA = G.PORTAL.figArt, far = !!FA && FA.KINDS.indexOf(mt.k) >= 0; host.classList.remove("fa-bare");
    try { ok = far ? FA.lay(box, { F: figsOf(e, d, o), before: function () { return before(e, d, ab, o); }, mt: mt, id: id, host: host, still: !!o.still }) : mt.k === "walk" ? layWalk(box, e, ab, o, id) : layFigs(box, e, d, o, mt.k, id); } catch (x) { ok = false; }
    if (!ok) { kids.forEach(function (c) { c.classList.remove("mt-off"); }); return false; }
    kids.forEach(function (c) { c.classList.add("mt-off"); });
    ["pointerdown", "click", "dblclick"].forEach(function (t) { box.addEventListener(t, function (ev) { if (!o.still) ev.stopPropagation(); }); });
    host.appendChild(box); return true;
  }
  // the figures of a chart as plain values: each member of its first grouping (twelve at most), else its one whole figure
  function figsOf(e, d, o) {
    if (!d) return null; var F = null; try { F = e.figs({ kpi: d }, o.base === false ? false : o.base || undefined); } catch (x) { F = null; } if (!F) return null;
    var rows = (F.rows || []).map(function (r) { return { n: String(r.n), v: r.w != null ? +r.w : +(r.v || [])[0], s: String(r.ws != null ? r.ws : (r.s || [])[0] || "") }; }).filter(function (r) { return isFinite(r.v); });
    if (!rows.length && F.all && isFinite(+F.all.v)) rows = [{ n: String(F.m || ""), v: +F.all.v, s: String(F.all.s || "") }];
    return rows.length ? { m: String(F.m || ""), rows: rows } : null;
  }
  // the same figures a month earlier (group FR-J: what grew and what fell): where the chart has months, its last month and the one before
  // it, each under a view of its own (as a walk's frames): { name: the earlier month's, last: the last month's, by: { a member's name: its figure then }, now: { its figure in the last month } }
  function before(e, d, ab, o) {
    var M = ((ab && ab.months) || []).map(String).sort(); if (M.length < 2 || !e.lens || !d) return null;
    var at = function (m) { var L = e.lens(); try { if (o.base && o.base.get && L.put) L.put(o.base.get()); L.set("month", [m]); } catch (x) { return null; } return figsOf(e, d, { base: L }); };
    var A = at(M[M.length - 2]), B = at(M[M.length - 1]); if (!A || !B) return null; var by = {}, now = {}; A.rows.forEach(function (r) { by[r.n] = r.v; }); B.rows.forEach(function (r) { now[r.n] = r.v; });
    var nm = function (m) { try { return String(ab.monthName(m)); } catch (x) { return m; } };
    return { name: nm(M[M.length - 2]), last: nm(M[M.length - 1]), by: by, now: now };
  }
  var VW = 480, VH = 270, PAD_T = 26, PAD_B = 24;
  function layFigs(box, e, d, o, kind, id) {
    var F = figsOf(e, d, o); if (!F) return false;
    var n = F.rows.length, cw = VW / n, fs = n > 9 ? 8.5 : n > 6 ? 10 : 12, vals = F.rows.map(function (r) { return r.v; }), still = !!o.still || calm();
    var svg = sv("svg", { viewBox: "0 0 " + VW + " " + VH, preserveAspectRatio: "xMidYMid meet", "class": "mt-svg", role: "img" }), cap = el("div", "mt-cap");
    svg.setAttribute("aria-label", F.rows.map(function (r) { return r.n + " " + r.s; }).join(", "));
    F.rows.forEach(function (r, i) {
      var a = sv("text", { x: r2(cw * i + cw / 2), y: 15, "class": "mt-fig", "text-anchor": "middle", translate: "no" }), b = sv("text", { x: r2(cw * i + cw / 2), y: VH - 7, "class": "mt-nm", "text-anchor": "middle", translate: "no" }), tt = sv("title");
      a.style.fontSize = fs + "px"; b.style.fontSize = fs + "px";      // in the drawing's own units: smaller where many members stand side by side
      a.textContent = short(r.s, Math.max(4, Math.floor(cw / (fs * 0.6)))); b.textContent = short(r.n, Math.max(3, Math.floor(cw / (fs * 0.56)) - 1)); tt.textContent = r.n + ": " + r.s; b.appendChild(tt); svg.appendChild(a); svg.appendChild(b);
    });
    box.appendChild(svg); box.appendChild(cap);
    function at(ev) { var m = svg.getScreenCTM && svg.getScreenCTM(); if (!m || !m.a) return null; return { x: (ev.clientX - m.e) / m.a, y: (ev.clientY - m.f) / m.d }; }
    var raf = 0, t0 = 0, ptr = null, tick = null;
    function run() { if (!raf && !still) raf = G.requestAnimationFrame(function (ts) { raf = 0; if (!svg.isConnected) return; if (!t0) t0 = ts; if (tick(ts - t0)) run(); }); }
    if (kind === "weight") {
      var P = pile(vals), bx = { w: VW, h: VH - PAD_T - PAD_B, n: n, across: P.across, rows: P.rows }, end = settled(P, bx), g = sv("g", { transform: "translate(0 " + PAD_T + ")" });
      svg.insertBefore(sv("path", { d: "M0 " + (VH - PAD_B + 0.5) + "H" + VW, "class": "mt-ground" }), svg.firstChild); svg.appendChild(g);
      var cs = P.pieces.map(function (p) { var c = sv("circle", { "class": "mt-pc" }), r = sv("circle", { "class": "mt-pc-in" }); g.appendChild(c); g.appendChild(r); return { p: p, c: c, r: r, dx: 0, dy: 0 }; });
      cap.appendChild(el("span", "", ["One piece"])); cap.appendChild(D.createTextNode(": ")); var ub = el("b", "", [numOf(P.unit) + (F.m ? " " + F.m : "")]); ub.setAttribute("translate", "no"); cap.appendChild(ub);
      tick = function (t) {
        var busy = t < end;
        cs.forEach(function (x) {
          var a = place(x.p, still ? end + 1 : t, bx, P.count), w = ptr && a["in"] ? pushed(a, { x: ptr.x, y: ptr.y - PAD_T }, a.d * 1.6) : a, tx = w.x - a.x, ty = w.y - a.y;
          x.dx += (tx - x.dx) * 0.25; x.dy += (ty - x.dy) * 0.25; if (Math.abs(x.dx - tx) > 0.2 || Math.abs(x.dy - ty) > 0.2) busy = true;
          var cx = r2(a.x + x.dx), cy = r2(Math.min(a.y + x.dy, bx.h - a.d / 2));
          x.c.setAttribute("cx", cx); x.c.setAttribute("cy", cy); x.c.setAttribute("r", r2(a.d / 2 - 0.6)); x.r.setAttribute("cx", cx); x.r.setAttribute("cy", cy); x.r.setAttribute("r", r2(Math.max(0.5, a.d / 2 * 0.62)));
          x.c.style.visibility = x.r.style.visibility = a["in"] || still ? "" : "hidden";
        });
        return busy;
      };
      box._mtAt = function () { return { kind: "weight", unit: P.unit, count: P.count, per: F.rows.map(function (r, i) { return P.pieces.filter(function (p) { return p.i === i; }).length; }), end: end }; };
    } else {
      var full = top(vals.reduce(function (a, b) { return Math.max(a, b); }, 0)), th = VH - PAD_T - PAD_B, tw = Math.min(cw * 0.62, 72), was = LV[id] || {}, RISE = 900;
      var tanks = F.rows.map(function (r, i) {
        var x0 = r2(cw * i + cw / 2 - tw / 2), cid = "mtc" + (++SEQ), cp = sv("clipPath", { id: cid }), rr = { x: x0, y: PAD_T, width: r2(tw), height: th, rx: 6, ry: 6 };
        cp.appendChild(sv("rect", rr)); svg.appendChild(cp);
        var liq = sv("path", { "class": "mt-liq", "clip-path": "url(#" + cid + ")" }), top1 = sv("path", { "class": "mt-liq-top", "clip-path": "url(#" + cid + ")" }), wall = sv("rect", Object.assign({ "class": "mt-tank" }, rr));
        svg.appendChild(liq); svg.appendChild(top1);
        [0.25, 0.5, 0.75].forEach(function (k) { svg.appendChild(sv("path", { d: "M" + x0 + " " + r2(PAD_T + th * k) + "h" + r2(tw * 0.18), "class": "mt-tick" })); });
        svg.appendChild(wall);
        return { x0: x0, liq: liq, top: top1, to: level(r.v, full), from: still ? level(r.v, full) : +was[r.n] || 0, stir: 0 };
      });
      LV[id] = {}; F.rows.forEach(function (r, i) { LV[id][r.n] = tanks[i].to; });
      cap.appendChild(el("span", "", ["A full tank"])); cap.appendChild(D.createTextNode(": ")); var fb = el("b", "", [numOf(full) + (F.m ? " " + F.m : "")]); fb.setAttribute("translate", "no"); cap.appendChild(fb);
      tick = function (t) {
        var busy = t < RISE;
        tanks.forEach(function (k) {
          var lv = still ? k.to : rise(k.from, k.to, t, RISE), since = still ? 1e6 : Math.max(0, t - Math.max(k.stir, Math.min(t, RISE))), pts = surface(tw, th, lv, t, since, 12);
          if (since < 5000 && lv > 0 && lv < 1) busy = busy || !still;
          var line = pts.map(function (p, j) { return (j ? "L" : "M") + r2(k.x0 + p[0]) + " " + r2(PAD_T + p[1]); }).join("");
          k.liq.setAttribute("d", line + "L" + r2(k.x0 + tw) + " " + (PAD_T + th) + "L" + k.x0 + " " + (PAD_T + th) + "Z"); k.top.setAttribute("d", lv > 0 ? line : "");
          k.at = lv;
        });
        return busy;
      };
      svg.addEventListener("pointermove", function (ev) { var p = at(ev); if (!p || still) return; tanks.forEach(function (k) { if (p.x >= k.x0 && p.x <= k.x0 + tw && t0) k.stir = G.performance.now() - t0; }); run(); });
      box._mtAt = function () { return { kind: "liquid", full: full, levels: tanks.map(function (k) { return r2(k.to); }), now: tanks.map(function (k) { return r2(k.at || 0); }) }; };
    }
    if (still) { tick(0); return true; }
    tick(0);
    if (kind === "weight") { svg.addEventListener("pointermove", function (ev) { ptr = at(ev); run(); }); svg.addEventListener("pointerleave", function () { ptr = null; run(); }); }
    // its time starts when it is seen: laid before it is on the page, it waits for its first frame there
    var tries = 0; (function start() { G.requestAnimationFrame(function (ts) { if (!svg.isConnected) { if (++tries < 40) G.setTimeout(start, 120); return; } t0 = ts; run(); }); })();
    return true;
  }
  var SEQ = 0;
  function layWalk(box, e, ab, o, id) {
    if (!e.pin || !e.lens) return false;
    var M = ((ab && ab.months) || []).map(String).sort(); if (M.length < 2) return false;
    var nameOf = function (m) { try { return String(ab.monthName(m)); } catch (x) { return m; } }, still = !!o.still, quiet = still || calm();
    var view = []; try { view = o.base && o.base.names ? o.base.names("month") : typeof o.view === "function" ? o.view() : []; } catch (x) { view = []; }
    var front = walkAt(M, view), led = Array.isArray(view) && view.length > 0 && view.length < M.length, from = AT[id] != null && !quiet ? lim(AT[id], 0, M.length - 1) : front;
    if (!led && AT[id] != null) front = Math.round(lim(AT[id], 0, M.length - 1));
    var stage = el("div", "mt-stage" + (still ? " mt-still" : "")), lays = {}, cur = from, raf = 0;
    function layer(i) {
      if (lays[i]) return lays[i];
      var L = e.lens(); try { if (o.base && o.base.get && L.put) L.put(o.base.get()); L.set("month", [M[i]]); } catch (x) {}
      var n = null; try { n = e.pin(o.spec, L); } catch (x) { n = null; }
      var w = el("div", "mt-lay"), tag = el("span", "mt-lay-n", [nameOf(M[i])]); tag.setAttribute("translate", "no"); if (n) w.appendChild(n); w.appendChild(tag); stage.appendChild(w); return (lays[i] = w);
    }
    function draw(at) {
      var W = still ? [{ i: Math.round(at), s: 1, y: 0, o: 1, z: 100 }] : walk(M.length, at), seen = {};
      W.forEach(function (p) { var w = layer(p.i), s = w.style; seen[p.i] = 1; s.transform = "translateY(" + (-p.y) + "%) scale(" + p.s + ")"; s.opacity = String(p.o); s.zIndex = String(p.z); s.pointerEvents = Math.abs(p.i - at) < 0.5 ? "" : "none"; w.classList.toggle("mt-front", Math.abs(p.i - at) < 0.5); });
      Object.keys(lays).forEach(function (k) { if (!seen[k]) { lays[k].remove(); delete lays[k]; } });
      cur = at;
    }
    box.appendChild(stage);
    if (still) { draw(front); if (o.said) { var at9 = el("span", "mt-lab", [nameOf(M[front])]); at9.setAttribute("translate", "no"); box.appendChild(el("div", "mt-ctl", [at9])); } AT[id] = front; return true; }      // (`said`: at rest in a downloaded page it says which month it shows, step VF2)
    var back = el("button", "mt-btn mt-back"), fwd = el("button", "mt-btn mt-fwd"), lab = el("span", "mt-lab"), rg = el("input", "mt-range");
    function ic(dd) { var s = sv("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }); s.appendChild(sv("path", { d: dd })); return s; }
    back.type = fwd.type = "button"; back.appendChild(ic("M15 6l-6 6 6 6")); fwd.appendChild(ic("M9 6l6 6-6 6")); back.setAttribute("aria-label", "A period back"); back.title = "A period back"; fwd.setAttribute("aria-label", "A period forward"); fwd.title = "A period forward";
    lab.setAttribute("translate", "no"); rg.type = "range"; rg.min = "0"; rg.max = String(M.length - 1); rg.step = "1"; rg.setAttribute("aria-label", "Walk through the year: the period");
    function paint(to) { lab.textContent = nameOf(M[to]); rg.value = String(to); rg.setAttribute("aria-valuetext", nameOf(M[to])); back.disabled = to <= 0; fwd.disabled = to >= M.length - 1; }
    function fly(to) {
      to = Math.round(lim(to, 0, M.length - 1)); AT[id] = to; front = to; paint(to); if (raf) { G.cancelAnimationFrame(raf); raf = 0; }
      if (calm() || !stage.isConnected) { draw(to); return; }
      var a = cur, t0 = 0, dur = Math.min(1400, 420 + Math.abs(to - a) * 180);
      raf = G.requestAnimationFrame(function f(ts) { raf = 0; if (!stage.isConnected) return; if (!t0) t0 = ts; var k = (ts - t0) / dur; draw(k >= 1 ? to : rise(a, to, ts - t0, dur)); if (k < 1) raf = G.requestAnimationFrame(f); });
    }
    back.addEventListener("click", function () { fly(front - 1); }); fwd.addEventListener("click", function () { fly(front + 1); }); rg.addEventListener("input", function () { fly(+rg.value); });
    box.appendChild(el("div", "mt-ctl", [back, lab, fwd, rg]));
    draw(from); paint(front); AT[id] = front;
    if (from !== front) G.setTimeout(function () { fly(front); }, 60);
    box._mtAt = function () { return { kind: "walk", n: M.length, front: front, at: r2(cur), shown: Object.keys(lays).map(Number).sort(function (a, b) { return a - b; }), led: led }; };
    box._mtFly = fly;
    return true;
  }
  G.PORTAL.matter = { KINDS: KINDS, MATS: MATS, HZ: HZ, REST: REST, clean: clean, height: height, light: light, fromTilt: fromTilt, tilt: tilt, shadow: shadow, flat: flat, sheen: sheen,
    unit: unit, pile: pile, spot: spot, fall: fall, lies: lies, place: place, pushed: pushed, settled: settled, top: top, level: level, rise: rise, surface: surface, walk: walk, walkAt: walkAt,
    dress: dress, watch: watch, lay: lay };
})();
