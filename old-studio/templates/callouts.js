// Callouts on data points (plan step Y2; the owner's observation 95, idea E; observation 158, chosen "Hide, come back": "the note hides
// while its point is filtered out and reappears when the point is back; a small mark on the tile says a note is hidden"). A note
// pinned to one point of a chart (a column, a month, a slice), kept with the chart wherever it stands: a slide's chart and a dashboard's
// chart tile alike. PORTAL.callouts; what is kept is values, never code.
//
// What is kept: a chart's `co`, a list of { p, t }: the point by its part's name (the canvas's one naming rule, PORTAL.canvas.partName,
// as a step's part and a lit member are named: a member as its grouping writes it, a month by its key) and the note's words (one line or
// two). The pure rules:
//   clean(co)              -> [{ p, t }] | null    at most LIM.n notes, a point once, words of LIM.t letters on at most two lines
//   ways(co, have)         -> { on: [{ p, t, i }], hid: n }   the notes whose point the drawing holds now, and how many are hidden
//   place({ box, mark, note, taken }) -> { x, y, w, h, ax, ay, bx, by, side }   where a note stands for any chart form: above its mark
//                             (a column, a slice), to its right where the mark is a bar lying down, below where there is no room above;
//                             kept inside the chart's box, clear of the notes already placed (`taken`); its arrow from the note's
//                             nearest edge (ax, ay) to the mark (bx, by)
// The drawing (`lay`, the one impure part) finds the marks that say their part (`data-mb`) inside a chart's drawing and lays the notes
// over it, again whenever the chart is drawn again (a filter): a note whose point is filtered out hides, and the tile says how many are
// hidden. tools/check-callouts.mjs runs the pure rules in Node; tests/test_callouts.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var LIM = { n: 6, t: 80, w: 168, gap: 8 };
  function name(v) { var C = G.PORTAL.canvas; return C && C.partName ? C.partName(v) : ""; }
  function words(t) {
    if (typeof t !== "string") return "";
    var lines = t.replace(/\r\n?/g, "\n").split("\n").map(function (l) { return l.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim(); }).filter(Boolean).slice(0, 2);
    return lines.join("\n").slice(0, LIM.t);
  }
  function clean(co) {
    if (!Array.isArray(co)) return null; var out = [], seen = {};
    co.forEach(function (c) {
      if (out.length >= LIM.n || !c || typeof c !== "object") return;
      var p = name(c.p), t = words(c.t); if (!p || !t || seen[p]) return;
      seen[p] = 1; out.push({ p: p, t: t });
    });
    return out.length ? out : null;
  }
  function ways(co, have) {
    var H = {}; (Array.isArray(have) ? have : []).forEach(function (h) { var n = name(h); if (n) H[n] = 1; });
    var on = [], hid = 0; (clean(co) || []).forEach(function (c, i) { if (H[c.p]) on.push({ p: c.p, t: c.t, i: i }); else hid++; });
    return { on: on, hid: hid };
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function meets(a, b) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; }
  function place(d) {
    d = d || {}; var B = d.box || { w: 0, h: 0 }, M = d.mark || { x: 0, y: 0, w: 0, h: 0 }, N = d.note || { w: LIM.w, h: 24 }, g = LIM.gap, taken = Array.isArray(d.taken) ? d.taken : [];
    var w = Math.min(N.w, Math.max(40, B.w - 2 * 4)), h = N.h, lying = M.w > M.h * 1.6 && M.h < B.h / 4, side, x, y;
    function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
    function at(s) {
      if (s === "right") { x = M.x + M.w + g; y = M.y + M.h / 2 - h / 2; }
      else if (s === "below") { x = M.x + M.w / 2 - w / 2; y = M.y + M.h + g; }
      else { x = M.x + M.w / 2 - w / 2; y = M.y - g - h; }
      x = clamp(x, 4, Math.max(4, B.w - w - 4)); y = clamp(y, 4, Math.max(4, B.h - h - 4));
    }
    var tries = lying ? ["right", "above", "below"] : ["above", "below", "right"];
    side = tries[0]; at(side);
    if (!lying && M.y - g - h < 4) { side = "below"; at(side); }
    if (lying && M.x + M.w + g + w > B.w - 4) { side = "above"; at(side); }
    for (var k = 0; k < 8 && taken.some(function (t) { return meets({ x: x, y: y, w: w, h: h }, t); }); k++) { y = side === "below" ? y + h + 4 : y - h - 4; y = clamp(y, 4, Math.max(4, B.h - h - 4)); }
    // the arrow: from the note's edge that faces the mark to the mark's nearest point
    var bx = clamp(x + w / 2, M.x, M.x + M.w), by = clamp(y + h / 2, M.y, M.y + M.h), ax = clamp(bx, x, x + w), ay = y + h <= M.y ? y + h : y >= M.y + M.h ? y : y + h / 2;
    if (side === "right") { ax = x; ay = clamp(by, y, y + h); bx = M.x + M.w; }
    return { x: r1(x), y: r1(y), w: r1(w), h: r1(h), ax: r1(ax), ay: r1(ay), bx: r1(bx), by: r1(by), side: side };
  }
  // ---- the drawing (the one impure part): the notes laid over a chart's drawing, again whenever it is drawn again
  var SV = "http://www.w3.org/2000/svg";
  function lay(node, co, o) {
    o = o || {}; if (!node || typeof node.querySelectorAll !== "function") return null;
    var D = node.ownerDocument || G.document;
    function paint() {
      var ov = node.querySelector(":scope > .co-lay"), cl = clean(node._co);
      if (!cl) { if (ov) ov.remove(); return null; }
      var marks = Array.prototype.filter.call(node.querySelectorAll("[data-mb]"), function (m) { return !(ov && ov.contains(m)); }), have = marks.map(function (m) { return m.getAttribute("data-mb"); }), W = ways(cl, have);
      if (!ov) { ov = D.createElement("div"); ov.className = "co-lay"; ov.setAttribute("aria-hidden", "false"); node.appendChild(ov); }
      if (G.getComputedStyle && G.getComputedStyle(node).position === "static") node.style.position = "relative";
      ov.textContent = "";
      var nb = node.getBoundingClientRect(), sc = node.offsetWidth ? nb.width / node.offsetWidth : 1, box = { w: node.offsetWidth || nb.width, h: node.offsetHeight || nb.height }, taken = [];      // `sc`: a slide drawn smaller or larger than its size
      var svg = D.createElementNS(SV, "svg"); svg.setAttribute("class", "co-arrows"); svg.setAttribute("width", String(Math.round(box.w))); svg.setAttribute("height", String(Math.round(box.h))); svg.setAttribute("aria-hidden", "true"); ov.appendChild(svg);
      W.on.forEach(function (c) {
        var m = marks.filter(function (x) { return name(x.getAttribute("data-mb")) === c.p; })[0]; if (!m) return;
        var r = m.getBoundingClientRect(), mk = { x: (r.left - nb.left) / sc, y: (r.top - nb.top) / sc, w: r.width / sc, h: r.height / sc };
        var n = D.createElement("div"); n.className = "co-note"; n.setAttribute("translate", "no"); n.setAttribute("data-co", c.p); n.setAttribute("role", "note"); n.textContent = c.t; n.style.maxWidth = LIM.w + "px"; ov.appendChild(n);
        var P = place({ box: box, mark: mk, note: { w: Math.min(LIM.w, n.offsetWidth + 1), h: n.offsetHeight }, taken: taken }); taken.push(P);
        n.style.left = P.x + "px"; n.style.top = P.y + "px"; n.style.width = P.w + "px";
        var ln = D.createElementNS(SV, "line"); ln.setAttribute("x1", P.ax); ln.setAttribute("y1", P.ay); ln.setAttribute("x2", P.bx); ln.setAttribute("y2", P.by); svg.appendChild(ln);
        var dot = D.createElementNS(SV, "circle"); dot.setAttribute("cx", P.bx); dot.setAttribute("cy", P.by); dot.setAttribute("r", "2.5"); svg.appendChild(dot);
      });
      if (W.hid) { var hm = D.createElement("span"); hm.className = "co-hid"; hm.setAttribute("data-hid", String(W.hid)); hm.textContent = typeof o.hidSaid === "function" ? o.hidSaid(W.hid) : W.hid + (W.hid === 1 ? " note hidden" : " notes hidden"); hm.title = typeof o.hidWhy === "function" ? o.hidWhy() : "Its point is filtered out; it comes back with it"; ov.appendChild(hm); }
      return W;
    }
    node._co = co;
    var run = function () { var ob = node._coObs; if (ob) ob.disconnect(); var W = null; try { W = paint(); } finally { if (ob && node._co) ob.observe(node, { childList: true, subtree: true }); } return W; };
    if (clean(co) && !node._coObs && G.MutationObserver) node._coObs = new G.MutationObserver(function () { if (node._coT) return; node._coT = G.requestAnimationFrame ? G.requestAnimationFrame(function () { node._coT = 0; run(); }) : setTimeout(function () { node._coT = 0; run(); }, 16); });
    if (!clean(co) && node._coObs) { node._coObs.disconnect(); node._coObs = null; }
    return run();
  }
  G.PORTAL.callouts = { LIM: LIM, clean: clean, ways: ways, place: place, lay: lay };
})();
