// Sketch to slide (plan step F17 of docs/plan-editor.md, section 22; the owner's observation 163, second round: "Sketch to slide"
// (rough finger drawings become real, filled blocks and charts; a limited set of simple shapes)). The pure rule: strokes in, readings
// out. Values in, values out; no page, no screen, no store, no clock and no chance: the same strokes always give the same reading, and
// no model reads anything. The editing screen (templates/editor/sketch.js) hands it what was drawn and makes what it says, on a slide
// and on a dashboard alike (observation 274). tools/check-sketch.mjs runs it in Node, tests/test_sketch.py runs that.
//
// A stroke is a list of points [x, y] in inches, as the pointer drew it. A drawing is the strokes whose boxes touch.
//
//   KINDS                  the thirteen readings, in the order they are tried
//   CHARTS                 those that are a chart (filled with figures)
//   NAMES                  each reading's words (English; the screen says them in the language in use)
//   BLOCK                  the living block that stands for a chart where no page has figures (the sample's figures)
//   what(stroke)           one stroke: { k: "h" | "v" | "d" | "round" | "box" | "tri" | "dia" | "ell" | "vee" | "wave" | "open" | "dot",
//                          box: { x, y, w, h }, len, a: [x, y], b: [x, y] }
//   groups(strokes)        [[index, ...]] the drawings: strokes whose boxes touch
//   read(strokes)          { things: [{ as: KINDS, box, ids: [stroke indices], n? (columns, bars), rows?, cols? (table),
//                          fh?, fv? (a line's or an arrow's way) }], left: [stroke indices not read] }
//   fill(as, about)        the description a chart is filled with, from a page's measures, groupings and months: { form, m, dims } | null
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var KINDS = ["table", "text", "columns", "bars", "line", "pie", "ring", "oval", "rect", "triangle", "diamond", "arrow", "straight"];
  var CHARTS = ["columns", "bars", "line", "pie", "ring"];
  var NAMES = { table: "A table", text: "A text", columns: "A column chart", bars: "A bar chart", line: "A line chart", pie: "A pie chart", ring: "A ring chart",
    oval: "An oval", rect: "A rectangle", triangle: "A triangle", diamond: "A diamond", arrow: "An arrow", straight: "A line" };
  var BLOCK = { columns: "race", bars: "race", line: "line", pie: "waffle", ring: "rings" };
  var N = 48, PAD = 0.15, GROW = 0.08;
  function r2(v) { return Math.round(v * 100) / 100; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function pts(s) {
    var out = []; (Array.isArray(s) ? s : []).forEach(function (p) { if (Array.isArray(p) && fin(p[0]) && fin(p[1])) { var l = out[out.length - 1]; if (!l || l[0] !== p[0] || l[1] !== p[1]) out.push([p[0], p[1]]); } });
    return out.slice(0, 4000);
  }
  function boxOf(P) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    P.forEach(function (p) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  function lenOf(P) { var l = 0; for (var i = 1; i < P.length; i++) l += dist(P[i - 1], P[i]); return l; }
  // the same stroke as N points spaced evenly along it (a pointer is slow at a corner and fast along a side: its own points crowd the corners)
  function even(P, len, n) {
    if (P.length < 2 || !(len > 0)) return P.slice();
    var out = [P[0].slice()], step = len / (n - 1), need = step, i = 1, a = P[0].slice();
    while (i < P.length && out.length < n - 1) {
      var b = P[i], d = dist(a, b);
      if (d >= need && d > 0) { var t = need / d; a = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; out.push(a.slice()); need = step; }
      else { need -= d; a = b.slice(); i++; }
    }
    out.push(P[P.length - 1].slice());
    return out;
  }
  // the points that keep a stroke's way within `eps` of it (the fewest corners that still say it)
  function corners(P, eps) {
    if (P.length < 3) return P.slice();
    var keep = [0, P.length - 1], stack = [[0, P.length - 1]];
    while (stack.length) {
      var s = stack.pop(), a = P[s[0]], b = P[s[1]], best = 0, at = -1, L = dist(a, b);
      for (var i = s[0] + 1; i < s[1]; i++) {
        var p = P[i], d = L > 0 ? Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L : dist(p, a);
        if (d > best) { best = d; at = i; }
      }
      if (at >= 0 && best > eps) { keep.push(at); stack.push([s[0], at]); stack.push([at, s[1]]); }
    }
    return keep.sort(function (x, y) { return x - y; }).map(function (i) { return P[i]; });
  }
  function what(stroke) {
    var P = pts(stroke), out = { k: "dot", box: { x: 0, y: 0, w: 0, h: 0 }, len: 0, a: [0, 0], b: [0, 0] };
    if (!P.length) return out;
    var B = boxOf(P), len = lenOf(P), diag = Math.sqrt(B.w * B.w + B.h * B.h), a = P[0], b = P[P.length - 1], gap = dist(a, b);
    out.box = { x: r2(B.x), y: r2(B.y), w: r2(B.w), h: r2(B.h) }; out.len = r2(len); out.a = [r2(a[0]), r2(a[1])]; out.b = [r2(b[0]), r2(b[1])];
    if (len < 0.08 || P.length < 2) return out;
    if (gap / len > 0.88) { var dx = Math.abs(b[0] - a[0]), dy = Math.abs(b[1] - a[1]); out.k = dy <= 0.4 * dx ? "h" : dx <= 0.4 * dy ? "v" : "d"; return out; }
    var E = even(P, len, N);
    if (gap <= Math.max(0.3 * diag, 0.12) && len > 1.7 * diag) {
      // closed: three corners are a triangle; else what its points lie nearest, inside its own box (a box's sides, a round, a diamond)
      var loop = E.concat([E[0]]), far = 0, fi = 0; E.forEach(function (p, i) { var d0 = dist(p, E[0]); if (d0 > far) { far = d0; fi = i; } });
      var c1 = corners(loop.slice(0, fi + 1), 0.11 * diag), c2 = corners(loop.slice(fi), 0.11 * diag), nc = c1.length + c2.length - 2;
      // the point it began at is a corner only where the stroke turns there
      var first = c1[1], last = c2[c2.length - 2], turn = first && last ? Math.abs((first[0] - E[0][0]) * (last[1] - E[0][1]) - (first[1] - E[0][1]) * (last[0] - E[0][0])) / Math.max(1e-9, dist(first, E[0]) * dist(last, E[0])) : 1;
      if (turn < 0.5) nc--;
      var cx = B.x + B.w / 2, cy = B.y + B.h / 2, hw = Math.max(B.w / 2, 1e-6), hh = Math.max(B.h / 2, 1e-6), sb = 0, so = 0, sd = 0;
      E.forEach(function (p) { var u = Math.abs((p[0] - cx) / hw), v = Math.abs((p[1] - cy) / hh); sb += Math.min(1 - u, 1 - v); so += Math.abs(Math.sqrt(u * u + v * v) - 1); sd += Math.abs(u + v - 1); });
      sb /= E.length; so /= E.length; sd /= E.length;
      if (nc === 3 && sb > 0.09) { out.k = "tri"; return out; }
      var m = Math.min(sb, so, sd);
      out.k = m > 0.17 ? "open" : m === sb ? "box" : m === so ? "round" : "dia"; return out;
    }
    var C = corners(E, 0.1 * diag);
    if (C.length === 3) {
      var l1 = dist(C[0], C[1]), l2 = dist(C[1], C[2]), near = function (p, q) { var ddx = Math.abs(q[0] - p[0]), ddy = Math.abs(q[1] - p[1]); return ddy <= 0.4 * ddx ? "h" : ddx <= 0.4 * ddy ? "v" : "d"; };
      var k1 = near(C[0], C[1]), k2 = near(C[1], C[2]);
      if (Math.min(l1, l2) > 0.25 * Math.max(l1, l2)) { if ((k1 === "h" && k2 === "v") || (k1 === "v" && k2 === "h")) { out.k = "ell"; return out; } out.k = "vee"; out.tip = [r2(C[1][0]), r2(C[1][1])]; return out; }
    }
    // a wave: it goes one way across (nine tenths of its sideways going), wider than a third of its height
    var go = 0, all = 0; for (var i = 1; i < E.length; i++) { var d1 = E[i][0] - E[i - 1][0]; go += d1; all += Math.abs(d1); }
    if (all > 0 && Math.abs(go) / all >= 0.9 && B.w >= 0.35 * B.h && B.w >= 0.3) { out.k = "wave"; return out; }
    out.k = "open"; return out;
  }
  // a line reaches further than a closed form (columns and bars are drawn apart): a quarter of its length, at most 0.7 inch
  function reach(w) { var m = Math.max(w.box.w, w.box.h); return PAD + (w.k === "h" || w.k === "v" || w.k === "d" ? Math.min(0.7, 0.25 * m) : GROW * m); }
  function touch(A, B2) {
    var a = A.box, b = B2.box, p = Math.max(reach(A), reach(B2));
    return a.x - p <= b.x + b.w && b.x - p <= a.x + a.w && a.y - p <= b.y + b.h && b.y - p <= a.y + a.h;
  }
  function groupsOf(W) {
    var par = W.map(function (x, i) { return i; }), find = function (i) { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
    for (var i = 0; i < W.length; i++) for (var j = i + 1; j < W.length; j++) if (W[i].k !== "dot" && W[j].k !== "dot" && touch(W[i], W[j])) par[find(j)] = find(i);
    var by = {}, order = [];
    W.forEach(function (w, i) { if (w.k === "dot") return; var r = find(i); if (!by[r]) { by[r] = []; order.push(r); } by[r].push(i); });
    return order.map(function (r) { return by[r]; });
  }
  function groups(strokes) { return groupsOf((Array.isArray(strokes) ? strokes : []).slice(0, 60).map(what)); }
  function union(L) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    L.forEach(function (w) { var b = w.box; x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h); });
    return { x: r2(x0), y: r2(y0), w: r2(x1 - x0), h: r2(y1 - y0) };
  }
  function inside(b, B, slack) { var s = slack || 0; return b.x >= B.x - s && b.y >= B.y - s && b.x + b.w <= B.x + B.w + s && b.y + b.h <= B.y + B.h + s; }
  function area(b) { return Math.max(b.w, 0.01) * Math.max(b.h, 0.01); }
  // one drawing read: the first of the limited set that it is, or null
  function one(L) {
    var B = union(L), of = function (k) { return L.filter(function (w) { return w.k === k; }); };
    var H = of("h"), V = of("v"), D = of("d"), R = of("round"), BX = of("box"), T = of("tri"), DI = of("dia"), EL = of("ell"), VE = of("vee"), WV = of("wave"), O = of("open");
    var n = L.length, slack = 0.12 * Math.max(B.w, B.h) + 0.05;
    // a table: a box with lines across and up inside it, or two and two lines that cross
    var outer = BX.filter(function (w) { return area(w.box) >= 0.7 * area(B); })[0] || null;
    if (outer && n === 1 + H.length + V.length && H.length >= 1 && V.length >= 1) return { as: "table", box: B, rows: Math.min(20, H.length + 1), cols: Math.min(12, V.length + 1) };
    if (!outer && n === H.length + V.length && H.length >= 2 && V.length >= 2 && H.every(function (w) { return w.box.w >= 0.6 * B.w; }) && V.every(function (w) { return w.box.h >= 0.6 * B.h; }))
      return { as: "table", box: B, rows: Math.min(20, H.length + 1), cols: Math.min(12, V.length + 1) };
    // a text: a box with lines of words across it (straight or waved), nothing up
    if (outer && n > 1 && n === 1 + H.length + WV.length && H.concat(WV).every(function (w) { return inside(w.box, outer.box, slack); })) return { as: "text", box: B };
    // columns: two or more uprights side by side, on one ground (a line across, or a corner, may be their axes)
    var tall = BX.filter(function (w) { return w.box.h > 1.15 * w.box.w; }), wide = BX.filter(function (w) { return w.box.w > 1.15 * w.box.h; });
    var up = V.concat(tall), lie = H.concat(wide);
    if (up.length >= 2 && n === up.length + H.length + EL.length && H.length + EL.length <= 1 && !wide.length) {
      var hi = Math.max.apply(null, up.map(function (w) { return w.box.h; })), feet = up.map(function (w) { return w.box.y + w.box.h; });
      if (Math.max.apply(null, feet) - Math.min.apply(null, feet) <= 0.35 * hi + 0.1) return { as: "columns", box: B, n: Math.min(12, up.length) };
    }
    // bars: two or more lying one over the other, from one side (a line up, or a corner, may be their axes)
    if (lie.length >= 2 && n === lie.length + V.length + EL.length && V.length + EL.length <= 1 && !tall.length) {
      var lo = Math.max.apply(null, lie.map(function (w) { return w.box.w; })), lefts = lie.map(function (w) { return w.box.x; });
      if (Math.max.apply(null, lefts) - Math.min.apply(null, lefts) <= 0.35 * lo + 0.1) return { as: "bars", box: B, n: Math.min(12, lie.length) };
    }
    // a line chart: a wave, alone or over its axes (a corner, or a line across and a line up)
    if (WV.length >= 1 && WV.length <= 3 && n === WV.length + EL.length + H.length + V.length && EL.length <= 1 && H.length <= 1 && V.length <= 1 && !(EL.length && (H.length || V.length))) return { as: "line", box: B };
    // a round: with a line inside it a pie, with a round inside it a ring, alone an oval
    if (R.length >= 1) {
      var big = R.slice().sort(function (a, b) { return area(b.box) - area(a.box); })[0], rest = L.filter(function (w) { return w !== big; });
      if (!rest.length) return { as: "oval", box: B };
      if (area(big.box) >= 0.7 * area(B) && rest.every(function (w) { return inside(w.box, big.box, slack); })) {
        if (rest.length === 1 && rest[0].k === "round" && area(rest[0].box) <= 0.75 * area(big.box)) return { as: "ring", box: B };
        if (rest.length <= 6 && rest.every(function (w) { return w.k === "h" || w.k === "v" || w.k === "d" || w.k === "vee" || w.k === "ell"; })) return { as: "pie", box: B };
      }
      return null;
    }
    if (n === 1 && BX.length) return { as: "rect", box: B };
    if (n === 1 && T.length) return { as: "triangle", box: B };
    if (n === 1 && DI.length) return { as: "diamond", box: B };
    // an arrow: one long line with a point (a V, or one or two short strokes) at one of its ends; a line alone a straight line
    var lines = H.concat(V, D).sort(function (a, b) { return b.len - a.len; }), shaft = lines[0] || null;
    if (shaft) {
      var way = function (o) { var a = shaft.a, b = shaft.b; o.box = union([shaft]); if ((b[0] - a[0]) * (b[1] - a[1]) < 0) o.fv = 1; return o; };
      if (n === 1) return way({ as: "straight" });
      var heads = L.filter(function (w) { return w !== shaft; }), reach = Math.max(0.25, 0.3 * shaft.len);
      if (heads.length <= 2 && heads.every(function (w) { return w.len <= 0.7 * shaft.len && (w.k === "vee" || w.k === "d" || w.k === "h" || w.k === "v" || w.k === "open"); })) {
        var mid = function (w) { return [w.box.x + w.box.w / 2, w.box.y + w.box.h / 2]; };
        var atB = heads.every(function (w) { return dist(mid(w), shaft.b) <= reach; }), atA = heads.every(function (w) { return dist(mid(w), shaft.a) <= reach; });
        if (atA || atB) {
          var o = way({ as: "arrow" }), tip = atB ? shaft.b : shaft.a, other = atB ? shaft.a : shaft.b;
          if (tip[0] < other[0] || (tip[0] === other[0] && tip[1] < other[1])) o.fh = 1;      // its point at the left (or at the top of a line straight up)
          return o;
        }
      }
    }
    void O; void VE; void D;
    return null;
  }
  function read(strokes) {
    var S = (Array.isArray(strokes) ? strokes : []).slice(0, 60), W = S.map(what), things = [], left = [];
    groupsOf(W).forEach(function (ids) {
      var t = one(ids.map(function (i) { return W[i]; }));
      if (t && t.box.w + t.box.h >= 0.2) { t.ids = ids.slice(); things.push(t); } else ids.forEach(function (i) { left.push(i); });
    });
    return { things: things.slice(0, 12), left: left.concat(things.slice(12).reduce(function (a, t) { return a.concat(t.ids); }, [])).sort(function (a, b) { return a - b; }) };
  }
  // the figures a chart is filled with, by rule: its first measure; columns and a line by month where there are months, bars and a
  // pie by the first grouping; each the other way where its own is missing
  function fill(as, A) {
    if (CHARTS.indexOf(as) < 0 || !A || typeof A !== "object" || !Array.isArray(A.measures) || !A.measures.length) return null;
    var m = String(A.measures[0][0]), dims = Array.isArray(A.dims) ? A.dims : [], g = dims.filter(function (x) { return x && x[0] !== "month"; }).map(function (x) { return String(x[0]); });
    var hasM = dims.some(function (x) { return x && x[0] === "month"; }) && (!Array.isArray(A.months) || A.months.length > 1);
    var by = as === "columns" || as === "line" ? (hasM ? "month" : g[0]) : (g[0] || (hasM ? "month" : ""));
    if (!by) return null;
    return { form: as, m: m, dims: [by] };
  }
  G.PORTAL.sketch = { KINDS: KINDS.slice(), CHARTS: CHARTS.slice(), NAMES: NAMES, BLOCK: BLOCK, what: what, groups: groups, read: read, fill: fill };
})();
