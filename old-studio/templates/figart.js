// Art made from the figures and a living miniature (group FR-J: plan rows F13 and F14; the owner's observation 163, "something that no
// other tool provides": "Art made from the figures" (covers and backdrops from the data), "A living miniature" (a small drawn world of
// the business moving with the figures)). Two more ways a chart is drawn, kept as the chart's `mt` beside FR-I's (one value, one way:
// PORTAL.matter cleans and lays it, and hands these two kinds here), on a slide's chart and a dashboard's chart tile alike:
//   F13: { k: "art", a: rings | ribbons | rays | field, bd?: 1 }. Every drawing is a true reading of the figures: an arc's sweep and a
//        ray's length a member's share of the largest, a band's thickness its share of the whole, a member's dots its figure in round
//        units. `bd`: a backdrop (no head, no words, soft, filling its box).
//   F14: { k: "world" }. A small town: a house a member, as tall as its figure against a round full height; a flag on the largest; a
//        crane where it grew on the month before, dark windows where it fell; a cart a member, faster the larger its figure.
// Fixed rules, nothing by chance: what differs from one drawing to another comes from the figures and from the names' letters (`seed`).
// Allowed by the core engine's rows `art` and `mini`; a switch off removes the controls to add or change, never what was made.
//
//   KINDS, ARTS, W, H          the two kinds; the art's drawings; the drawing's own width and height
//   clean(mt)                  -> { k: "art", a, bd? } or { k: "world" } cleaned, or null
//   seed(names)                -> a whole number from the names' letters
//   rnd(seed, i)               -> a number from 0 to 1 that is always the same for the same seed and place
//   shares(values)             -> { max, sum, of: [each over the largest], part: [each over the whole] } (nothing or less counts as none)
//   dots(values, most)         -> { unit, per: [a member's dots], count }: the largest figure `most` dots at most, one at least for any figure
//   art(a, values, o)          -> the drawing o { seed, k (how far it is drawn in, 0 to 1) }: [{ i (whose), t: "p" (a path `d`) | "c" (a dot
//                                 x, y, r), s (a line's width, 0: filled), o (strength) }], one or more a member, in the members' order
//   town(values, o)            -> o { w (the drawing's width where it is not W), seed, prev and last (the figures of the month before the last and of the last, by place; no `last`: the values) }: { full, houses: [{ i, x, w, h, lv, floors,
//                                 cols, flag, crane, fell }], carts: [{ i, lane, dir, v, x0, len }] }
//   lit(seed, i, f, c, fell)   -> whether the window of a house's floor f and column c is lit
//   cartAt(c, t)               -> where a cart is t milliseconds on (it leaves one side and comes back at the other)
//   cloudAt(j, t, seed, w)     -> where the cloud j is at that moment: { x, y, s }
//   lay(box, o)                the drawing (impure, after "// ---- the drawing"), called by PORTAL.matter.lay
// tools/check-figart.mjs runs the pure rules in Node; tests/test_figart.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var KINDS = ["art", "world"], ARTS = ["rings", "ribbons", "rays", "field"], W = 480, H = 270;
  var GY = 206, HT = 150, ROAD = 30, MOST = 60, TAU = Math.PI * 2;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function lim(v, a, b) { v = +v; return !isFinite(v) ? a : Math.max(a, Math.min(b, v)); }
  function MT() { return G.PORTAL.matter || null; }
  function clean(mt) {
    if (typeof mt === "string") mt = { k: mt };
    if (!isObj(mt) || KINDS.indexOf(mt.k) < 0) return null;
    if (mt.k === "world") return { k: "world" };
    var o = { k: "art", a: ARTS.indexOf(mt.a) >= 0 ? mt.a : ARTS[0] }; if (mt.bd === 1 || mt.bd === true) o.bd = 1; return o;
  }
  function seed(names) {
    var h = 2166136261, s = (Array.isArray(names) ? names : [names]).map(function (n) { return String(n == null ? "" : n); }).join("\n");
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  function rnd(sd, i) {
    var x = ((sd >>> 0) ^ Math.imul((Math.round(+i || 0) + 1) | 0, 2654435761)) >>> 0;
    x ^= x >>> 16; x = Math.imul(x, 2246822507) >>> 0; x ^= x >>> 13; x = Math.imul(x, 3266489909) >>> 0; x ^= x >>> 16;
    return (x >>> 0) / 4294967296;
  }
  function vals(values) { return (Array.isArray(values) ? values : []).map(function (v) { v = +v; return isFinite(v) && v > 0 ? v : 0; }); }
  function shares(values) {
    var v = vals(values), max = v.reduce(function (a, b) { return Math.max(a, b); }, 0), sum = v.reduce(function (a, b) { return a + b; }, 0);
    return { max: max, sum: sum, of: v.map(function (x) { return max > 0 ? x / max : 0; }), part: v.map(function (x) { return sum > 0 ? x / sum : 0; }) };
  }
  function unitOf(max, most) {
    var M = MT(); if (M && M.unit) return M.unit(max, most);
    max = +max; if (!isFinite(max) || max <= 0) return 1; return +(max / Math.max(1, most)).toPrecision(12);
  }
  function dots(values, most) {
    var v = vals(values), max = v.reduce(function (a, b) { return Math.max(a, b); }, 0), u = unitOf(max, Math.max(1, Math.round(+most || MOST)));
    var per = v.map(function (x) { return x > 0 ? Math.max(1, Math.round(x / u)) : 0; });
    return { unit: u, per: per, count: per.reduce(function (a, b) { return a + b; }, 0) };
  }
  function strength(i, n) { return r2(0.95 - 0.62 * (n > 1 ? i / (n - 1) : 0)); }

  // ---- art made from the figures
  function art(a, values, o) {
    o = isObj(o) ? o : {}; a = ARTS.indexOf(a) >= 0 ? a : ARTS[0];
    var v = vals(values), n = v.length, S = shares(v), sd = (+o.seed || 0) >>> 0, k = o.k == null ? 1 : lim(o.k, 0, 1), out = [];
    if (!n) return out;
    if (a === "rings") {
      // an arc a member, the first innermost: its sweep is its share of the largest (the largest: 340 degrees); where it starts comes from the names
      var R0 = 20, step = Math.min(18, (124 - R0) / n);
      v.forEach(function (x, i) {
        var r = R0 + (i + 0.5) * step, sw = S.of[i] * 340 * k, a0 = -90 + rnd(sd, i) * 360, a1 = a0 + sw, d = "";
        if (sw > 0.2) { var p = function (g) { return r2(W / 2 + r * Math.cos(g * Math.PI / 180)) + " " + r2(H / 2 + r * Math.sin(g * Math.PI / 180)); }; d = "M" + p(a0) + "A" + r2(r) + " " + r2(r) + " 0 " + (sw > 180 ? 1 : 0) + " 1 " + p(a1); }
        out.push({ i: i, t: "p", d: d, s: r2(step * 0.62), o: strength(i, n), sweep: r2(sw) });
      });
    } else if (a === "ribbons") {
      // a band a member, one over the other: its thickness is its share of the whole, the same all the way across; the wave comes from the names
      var T = H * 0.62 * k, y0 = (H - T) / 2, N = 24, p1 = rnd(sd, 1) * TAU, p2 = rnd(sd, 2) * TAU, cum = 0;
      var wave = function (x) { return 20 * Math.sin(TAU * x / W + p1) + 9 * Math.sin(2 * TAU * x / W + p2); };
      v.forEach(function (x, i) {
        var t = S.part[i] * T, a1 = y0 + cum, b1 = a1 + t, up = [], dn = []; cum += t;
        for (var j = 0; j <= N; j++) { var xx = W * j / N, w = wave(xx); up.push((j ? "L" : "M") + r2(xx) + " " + r2(a1 + w)); dn.unshift("L" + r2(xx) + " " + r2(b1 + w)); }
        out.push({ i: i, t: "p", d: t > 0.05 ? up.join("") + dn.join("") + "Z" : "", s: 0, o: strength(i, n), thick: r2(t) });
      });
    } else if (a === "rays") {
      // a ray a member, fanned from the foot of the drawing, the first at the left: its length is its share of the largest
      var L = 236, ox = W / 2, oy = H * 0.96, half = Math.min(90 / n * 0.64, 7) * Math.PI / 180;
      v.forEach(function (x, i) {
        var g = Math.PI - (i + 0.5) * Math.PI / n, len = S.of[i] * L * k, d = "";
        if (len > 0.5) { var q = function (gg, l) { return r2(ox + l * Math.cos(gg)) + " " + r2(oy - l * Math.sin(gg)); }; d = "M" + r2(ox) + " " + r2(oy) + "L" + q(g - half, len) + "L" + q(g, len * 1.03) + "L" + q(g + half, len) + "Z"; }
        out.push({ i: i, t: "p", d: d, s: 0, o: strength(i, n), len: r2(len) });
      });
    } else {
      // a seed head of dots: a member's dots are its figure in round units, the first member at the heart, the next around it
      var D = dots(v, o.most), tot = D.count, c = tot ? 122 / Math.sqrt(tot) : 0, rr = Math.min(6, c * 0.46), rot = rnd(sd, 3) * TAU, j = 0, show = Math.round(tot * k);
      D.per.forEach(function (cnt, i) {
        for (var q = 0; q < cnt; q++, j++) { if (j >= show) continue; var rad = c * Math.sqrt(j + 0.5), th = j * 2.399963229728653 + rot; out.push({ i: i, t: "c", x: r2(W / 2 + rad * Math.cos(th)), y: r2(H / 2 + rad * Math.sin(th)), r: r2(rr), s: 0, o: strength(i, n) }); }
      });
    }
    return out;
  }

  // ---- a living miniature
  // the full height of a house: the largest figure or a little more, a round figure (a whole or a half step of its power of ten)
  function fullOf(max) { max = +max; if (!isFinite(max) || max <= 0) return 1; var st = Math.pow(10, Math.floor(Math.log(max) / Math.LN10)) / 2; return +(Math.ceil(max / st - 1e-9) * st).toPrecision(12); }
  function wide(w) { w = +w; return isFinite(w) && w > 0 ? Math.round(lim(w, 320, 760)) : W; }
  function town(values, o) {
    o = isObj(o) ? o : {}; var v = vals(values), n = v.length, S = shares(v), sd = (+o.seed || 0) >>> 0, prev = Array.isArray(o.prev) ? o.prev : null, last = Array.isArray(o.last) ? o.last : null;
    var Ww = wide(o.w), full = fullOf(S.max), cw = n ? Ww / n : Ww, big = S.max > 0 ? v.indexOf(S.max) : -1, houses = [], carts = [];
    v.forEach(function (x, i) {
      var lv = lim(x / full, 0, 1), w = r2(Math.min(cw * 0.62, 56)), was = prev && prev[i] != null && isFinite(+prev[i]) ? +prev[i] : null, now = last ? (last[i] != null && isFinite(+last[i]) ? +last[i] : null) : x;
      var crane = was != null && now != null && now > was * 1.02 && now > 0 ? 1 : 0, fell = was != null && now != null && now < was * 0.98 ? 1 : 0;
      houses.push({ i: i, x: r2(cw * i + cw / 2), w: w, h: r2(lv * HT), lv: r2(lv), floors: x > 0 ? Math.max(1, Math.round(lv * 10)) : 0, cols: w < 20 ? 1 : w < 36 ? 2 : 3, flag: i === big ? 1 : 0, crane: crane, fell: fell });
      if (x > 0) { var lane = i % 2; carts.push({ i: i, lane: lane, dir: lane ? -1 : 1, v: Math.round((0.018 + 0.05 * S.of[i]) * 1e5) / 1e5, x0: r2(rnd(sd, 500 + i) * Ww), len: 16, span: Ww + 16 }); }
    });
    return { full: full, n: n, w: Ww, houses: houses, carts: carts };
  }
  function lit(sd, i, f, c, fell) { return rnd(sd, 1000 + i * 97 + f * 7 + c) < (fell ? 0.22 : 0.82); }
  function cartAt(c, t) { var span = c.span || W + c.len, x = (c.x0 + c.dir * c.v * (+t || 0)) % span; if (x < 0) x += span; return r2(x - c.len); }
  function cloudAt(j, t, sd, w) { var span = wide(w) + 80, x = (rnd(sd, 700 + j) * span + (0.004 + 0.002 * j) * (+t || 0)) % span; return { x: r2(x - 80), y: r2(16 + j * 17 + rnd(sd, 710 + j) * 8), s: r2(0.8 + rnd(sd, 720 + j) * 0.5) }; }

  // ---- the drawing
  var D = G.document || null, NS = "http://www.w3.org/2000/svg", LV = {};
  function calm() { try { return !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } }
  function el(t, c, kids) { var n = D.createElement(t); if (c) n.className = c; (kids || []).forEach(function (k) { n.appendChild(typeof k === "string" ? D.createTextNode(k) : k); }); return n; }
  function sv(t, at) { var n = D.createElementNS(NS, t); Object.keys(at || {}).forEach(function (k) { n.setAttribute(k, at[k]); }); return n; }
  function numOf(v) { try { return (+v).toLocaleString((D.documentElement && D.documentElement.lang) || undefined, { maximumFractionDigits: 2 }); } catch (e) { return String(v); } }
  function short(s, n) { s = String(s == null ? "" : s); return s.length > n ? s.slice(0, Math.max(1, n - 1)) + "…" : s; }
  function ease(k) { k = lim(k, 0, 1); return 1 - Math.pow(1 - k, 3); }
  function capOf(lead, bold) { var c = el("div", "mt-cap"); c.appendChild(el("span", "", [lead])); if (bold) { c.appendChild(D.createTextNode(": ")); var b = el("b", "", [bold]); b.setAttribute("translate", "no"); c.appendChild(b); } return c; }
  // o { F: the chart's figures { m, rows: [{ n, v, s }] }, before(): the figures of the month before by name (or null), mt, id, host, still }
  function lay(box, o) {
    if (!D || !box || !o || !o.F || !o.F.rows || !o.F.rows.length) return false; var mt = clean(o.mt); if (!mt) return false;
    box.classList.add("fa-box"); if (o.host) o.host.classList.toggle("fa-bare", mt.k === "art" && !!mt.bd);
    return mt.k === "art" ? layArt(box, o, mt) : layTown(box, o);
  }
  function layArt(box, o, mt) {
    var F = o.F, n = F.rows.length, values = F.rows.map(function (r) { return r.v; }), sd = seed(F.rows.map(function (r) { return r.n; })), still = !!o.still || calm();
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, preserveAspectRatio: mt.bd ? "xMidYMid slice" : "xMidYMid meet", "class": "mt-svg fa-svg fa-" + mt.a, role: "img" }), g = sv("g");
    svg.setAttribute("aria-label", F.rows.map(function (r) { return r.n + " " + r.s; }).join(", ")); svg.appendChild(g); box.appendChild(svg); if (mt.bd) box.classList.add("fa-bd");
    var end = art(mt.a, values, { seed: sd, k: 1 }), nodes = end.map(function (s) {
      var m = s.t === "c" ? sv("circle", { cx: s.x, cy: s.y, r: s.r, "class": "fa-a" }) : sv("path", { d: s.d, "class": s.s ? "fa-l" : "fa-a" });
      if (s.s) m.setAttribute("stroke-width", s.s); m.setAttribute("opacity", s.o); m.setAttribute("data-i", s.i);
      if (s.t !== "c" && F.rows[s.i]) { var tt = sv("title"); tt.textContent = F.rows[s.i].n + ": " + F.rows[s.i].s; m.appendChild(tt); }
      g.appendChild(m); return m;
    });
    if (!mt.bd) {
      var D0 = mt.a === "field" ? dots(values) : null;
      box.appendChild(mt.a === "field" ? capOf("One dot", numOf(D0.unit) + (F.m ? " " + F.m : "")) : capOf(mt.a === "ribbons" ? "A band: a figure's share of the whole" : mt.a === "rays" ? "A ray: a figure's share of the largest" : "An arc: a figure's share of the largest"));
    }
    function draw(k) {
      if (mt.a === "field") { var show = Math.round(nodes.length * k); nodes.forEach(function (m, j) { m.style.visibility = j < show ? "" : "hidden"; }); return; }
      var now = k >= 1 ? end : art(mt.a, values, { seed: sd, k: k }); now.forEach(function (s, j) { if (nodes[j]) nodes[j].setAttribute("d", s.d); });
    }
    box._mtAt = function () { return { kind: "art", a: mt.a, bd: mt.bd ? 1 : 0, n: n, marks: nodes.length, per: F.rows.map(function (r, i) { return end.filter(function (s) { return s.i === i; }).length; }), sweep: end.map(function (s) { return s.sweep; }), thick: end.map(function (s) { return s.thick; }), len: end.map(function (s) { return s.len; }), unit: mt.a === "field" ? dots(values).unit : 0 }; };
    draw(1); if (still) return true;
    // it draws itself in once, when it is first seen
    var DUR = 1100, tries = 0; draw(0);
    (function start() { G.requestAnimationFrame(function (ts) {
      if (!svg.isConnected) { if (++tries < 40) G.setTimeout(start, 120); else draw(1); return; }
      var t0 = ts; (function f(t) { if (!svg.isConnected) return; var k = (t - t0) / DUR; draw(k >= 1 ? 1 : ease(k)); if (k < 1) G.requestAnimationFrame(f); })(ts);
    }); })();
    return true;
  }
  function layTown(box, o) {
    var F = o.F, n = F.rows.length, id = String(o.id || ""), values = F.rows.map(function (r) { return r.v; }), sd = seed(F.rows.map(function (r) { return r.n; })), still = !!o.still || calm();
    var was = null; try { was = typeof o.before === "function" ? o.before() : null; } catch (e) { was = null; }
    var pick = function (by) { return F.rows.map(function (r) { return Object.prototype.hasOwnProperty.call(by, r.n) ? by[r.n] : null; }); }, prev = was ? pick(was.by) : null, last = was ? pick(was.now) : null;
    var old = LV[id] || {}, svg = sv("svg", { preserveAspectRatio: "xMidYMid meet", "class": "mt-svg fa-svg fa-town", role: "img" }), T = null, hs = [], carts = [], clouds = [], Ww = W, RISE = 900;
    // the town is built for the width its box gives it (a wide tile: a long street), and built again when that changes
    function build(w) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      T = town(values, { seed: sd, prev: prev, last: last, w: w }); Ww = T.w; svg.setAttribute("viewBox", "0 0 " + Ww + " " + H);
      var cw = Ww / n, fs = cw < 40 ? 8.5 : cw < 68 ? 10 : 12;
      svg.setAttribute("aria-label", F.rows.map(function (r, i) { var h = T.houses[i]; return r.n + " " + r.s + (h.crane ? " ↑" : h.fell ? " ↓" : ""); }).join(", "));
      svg.appendChild(sv("path", { d: "M3 " + GY + "v-" + HT + "M1 " + (GY - HT) + "h4", "class": "mt-tick" }));
      svg.appendChild(sv("circle", { cx: Ww - 56, cy: 40, r: 15, "class": "fa-sun" }));
      clouds = [0, 1, 2].map(function () { var c = sv("path", { d: "M0 12a7 7 0 0 1 7-7a9 9 0 0 1 17-2a8 8 0 0 1 12 9z", "class": "fa-cloud" }); svg.appendChild(c); return c; });
      svg.appendChild(sv("rect", { x: 0, y: GY, width: Ww, height: ROAD, "class": "fa-road" })); svg.appendChild(sv("path", { d: "M0 " + (GY + ROAD / 2) + "H" + Ww, "class": "fa-dash" })); svg.appendChild(sv("path", { d: "M0 " + (GY + 0.5) + "H" + Ww, "class": "mt-ground" }));
      hs = T.houses.map(function (h, i) {
        var r = F.rows[i], g = sv("g", { "class": "fa-hs" + (h.fell ? " fa-fell" : ""), "data-i": i }), body = sv("rect", { x: r2(h.x - h.w / 2), width: h.w, rx: 1.5, "class": "fa-house" }), topG = sv("g"), wins = [], tt = sv("title");
        tt.textContent = r.n + ": " + r.s + (was && prev[i] != null ? " (" + was.name + " " + (h.crane ? "↑" : h.fell ? "↓" : "=") + " " + was.last + ")" : ""); g.appendChild(tt); g.appendChild(body);
        var fh = h.floors ? h.h / h.floors : 0, ww = Math.min(6, h.w / (h.cols * 2 + 1)), wh = Math.min(7, fh * 0.5), gapx = (h.w - h.cols * ww) / (h.cols + 1);
        for (var f = 0; f < h.floors && fh >= 4; f++) for (var c = 0; c < h.cols; c++) { var y = GY - (f + 1) * fh + (fh - wh) / 2, wn = sv("rect", { x: r2(h.x - h.w / 2 + gapx + c * (ww + gapx)), y: r2(y), width: r2(ww), height: r2(wh), "class": "fa-win" + (lit(sd, i, f, c, h.fell) ? " fa-lit" : "") }); g.appendChild(wn); wins.push({ n: wn, y: y }); }
        if (!h.floors) g.appendChild(sv("path", { d: "M" + r2(h.x - 6) + " " + GY + "v-9h12v9M" + r2(h.x - 6) + " " + (GY - 9) + "h12", "class": "fa-lot" }));
        if (h.flag) { topG.appendChild(sv("path", { d: "M" + r2(h.x) + " 0v-15", "class": "fa-pole" })); topG.appendChild(sv("path", { d: "M" + r2(h.x) + " -15l9 3.5l-9 3.5z", "class": "fa-flag" })); }
        if (h.crane) { var cx = r2(h.x + h.w / 2 - 4); topG.appendChild(sv("path", { d: "M" + cx + " 0v-13M" + r2(cx + 5) + " -13H" + r2(cx - Math.min(18, h.w * 0.6)) + "M" + r2(cx - Math.min(13, h.w * 0.45)) + " -13v6", "class": "fa-crane" })); }
        var fig = sv("text", { x: h.x, y: -(h.flag ? 19 : h.crane ? 17 : 5), "class": "mt-fig", "text-anchor": "middle", translate: "no" }); fig.style.fontSize = fs + "px"; fig.textContent = short(r.s, Math.max(4, Math.floor(cw / (fs * 0.6)))); topG.appendChild(fig); g.appendChild(topG);
        var nm = sv("text", { x: h.x, y: H - 9, "class": "mt-nm", "text-anchor": "middle", translate: "no" }); nm.style.fontSize = fs + "px"; nm.textContent = short(r.n, Math.max(3, Math.floor(cw / (fs * 0.56)) - 1)); svg.appendChild(nm);
        svg.appendChild(g); return { h: h, body: body, top: topG, wins: wins, from: still || old[r.n] == null ? h.h : +old[r.n] || 0, at: h.h };
      });
      carts = T.carts.map(function (c) { var g = sv("g", { "class": "fa-cart", "data-i": c.i }); g.appendChild(sv("rect", { x: 0, y: -8, width: c.len, height: 6, rx: 1.5, "class": "fa-cart-b" })); g.appendChild(sv("circle", { cx: 4, cy: -1.5, r: 1.8, "class": "fa-wheel" })); g.appendChild(sv("circle", { cx: c.len - 4, cy: -1.5, r: 1.8, "class": "fa-wheel" })); g.setAttribute("opacity", strength(c.i, n)); svg.appendChild(g); return { c: c, g: g, x: 0 }; });
    }
    function draw(t) {
      hs.forEach(function (x) { var hh = still || t >= RISE ? x.h.h : x.from + (x.h.h - x.from) * ease(t / RISE), y = GY - hh; x.at = hh; x.body.setAttribute("y", r2(y)); x.body.setAttribute("height", r2(Math.max(0, hh))); x.top.setAttribute("transform", "translate(0 " + r2(y) + ")"); x.wins.forEach(function (w) { w.n.style.visibility = w.y >= y - 0.01 ? "" : "hidden"; }); });
      carts.forEach(function (k) { k.x = cartAt(k.c, still ? 0 : t); k.g.setAttribute("transform", "translate(" + k.x + " " + (GY + (k.c.lane ? ROAD - 3 : ROAD / 2 - 3)) + ")"); });
      clouds.forEach(function (c, j) { var p = cloudAt(j, still ? 0 : t, sd, Ww); c.setAttribute("transform", "translate(" + p.x + " " + p.y + ") scale(" + p.s + ")"); });
    }
    build(W); LV[id] = {}; F.rows.forEach(function (r, i) { LV[id][r.n] = T.houses[i].h; });
    box.appendChild(svg); box.appendChild(capOf("A house this tall", numOf(T.full) + (F.m ? " " + F.m : "")));
    box._mtAt = function () { return { kind: "world", full: T.full, w: Ww, levels: T.houses.map(function (h) { return h.lv; }), now: hs.map(function (x) { return r2(x.at / HT); }), floors: T.houses.map(function (h) { return h.floors; }), cranes: T.houses.map(function (h) { return h.crane; }), fell: T.houses.map(function (h) { return h.fell; }), flag: T.houses.map(function (h) { return h.flag; }), carts: carts.map(function (k) { return k.x; }), speeds: T.carts.map(function (c) { return c.v; }), before: was ? was.name : "" }; };
    var tries = 0, nowT = 0;
    draw(0);
    try { if (G.ResizeObserver) new G.ResizeObserver(function (es) { var r = es[0] && es[0].contentRect; if (!r || r.height < 40 || r.width < 40) return; var w = wide(H * r.width / r.height); if (Math.abs(w - Ww) > 24) { build(w); draw(nowT); } }).observe(svg); } catch (e) {}
    if (still) return true;
    // its time starts when it is seen; it moves only while it is in view, and goes on where it stood (the app's one watcher, step SP4)
    (function start() { G.requestAnimationFrame(function () { if (!svg.isConnected) { if (++tries < 40) G.setTimeout(start, 120); return; } G.PORTAL.endless.loop(svg, function (t) { nowT = t; draw(t); }); }); })();
    return true;
  }
  G.PORTAL.figArt = { KINDS: KINDS, ARTS: ARTS, W: W, H: H, HT: HT, clean: clean, seed: seed, rnd: rnd, shares: shares, dots: dots, art: art, town: town, lit: lit, cartAt: cartAt, cloudAt: cloudAt, lay: lay };
})();
