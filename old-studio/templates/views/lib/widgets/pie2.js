/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: pieTwo
*/
// A pie whose small slices stand in a second one (step CP2a, point C39; the owner, 23 December 2026: "Chart types: I need every
// capability"): the first pie names the large slices and holds the rest as one, Others; a second pie, or a bar, beside it shows what Others
// is made of; two lines join the two. Every share is a share of the whole, in both. Rules and drawing in one place, asked by the engine
// (widgets/kpi.js) and by a downloaded file's viewer (templates/viewer.js) alike. No engine, no page of its own.
//
//   clean(v)          what is kept of the choices, { as: "bar", by: "n", at }: only what differs from a second pie of the slices under 5%; null: all as it starts
//   of(v)             the choices as they stand: { as: "pie" | "bar", by: "share" | "n", at: under this per cent of the whole, or this many of the smallest }
//   cut(list, v)      list [[key, value above zero]] in any order -> { sum, first: [[k, v]] the largest first, small: [[k, v]], more: { n, v } | null, others,
//                     moved, all }: `small` stand in the second, `more` what finds no room there, held together; `others` their sum with it. The first names
//                     MOST at most and always one; what is over goes to the second (`moved` how many went there for want of room alone). Fewer than two
//                     small ones make no second pie: they stand in the first, `small` is empty
//   draw(cut, o)      the chart: o { as, solid, colour(k), name(k), long(k), fmt, full, pct, tip(node, head, lines), act(node, k) (its click, true where it has one),
//                     on(k), lit(k), mark(node, k, v), swatch(k), add(a, b), litting, label } -> its node
PORTAL.pieTwo = (function () {
  var MOST = 7, SHOW = 6, NS = "http://www.w3.org/2000/svg", seq = 0;
  function of(v) {
    v = v && typeof v === "object" ? v : {}; var by = v.by === "n" ? "n" : "share", at = +v.at;
    at = by === "n" ? (at >= 2 && at <= 20 ? Math.round(at) : 3) : at > 0 && at <= 50 ? Math.round(at * 10) / 10 : 5;
    return { as: v.as === "bar" ? "bar" : "pie", by: by, at: at };
  }
  function clean(v) { var o = of(v), out = {}; if (o.as === "bar") out.as = "bar"; if (o.by === "n") out.by = "n"; if (o.at !== (o.by === "n" ? 3 : 5)) out.at = o.at; return Object.keys(out).length ? out : null; }
  function cut(list, v, add) {
    add = add || function (a, b) { return (a || 0) + b; };
    var o = of(v), L = list.filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; }), sum = L.reduce(function (t, x) { return add(t, x[1]); }, 0);
    var n = o.by === "n" ? Math.max(0, L.length - o.at) : L.filter(function (x) { return x[1] / sum * 100 >= o.at; }).length, want = Math.max(1, n), keep = Math.min(MOST, want);
    if (L.length - keep < 2) return { sum: sum, first: L, small: [], more: null, others: 0, moved: 0, all: L.length };
    var small = L.slice(keep), rest = small.length > SHOW + 1 ? small.splice(SHOW) : [], tot = function (l) { return l.reduce(function (t, x) { return add(t, x[1]); }, 0); }, more = rest.length ? { n: rest.length, v: tot(rest) } : null;
    return { sum: sum, first: L.slice(0, keep), small: small, more: more, others: add(tot(small), more ? more.v : 0), moved: Math.max(0, want - keep), all: L.length };
  }
  function svg(tag, at, cls) { var e = document.createElementNS(NS, tag); if (cls) e.setAttribute("class", cls); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); return e; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function draw(C, o) {
    var two = C.small.length > 0, F1 = { x: 50, y: 50, r: 46 }, F2 = { x: 156, y: 50, r: 31 }, B2 = { x: 138, y: 12, w: 26, h: 76 }, deep = o.solid ? 11 : 0, id = "wgp2-" + (++seq);
    var s = svg("svg", { viewBox: two ? "0 0 192 100" : "0 0 100 100", role: "group", "aria-label": o.label }, "wg-pie wg-pie2" + (o.litting ? " wg-litting" : ""));
    if (o.solid) { var df = svg("defs"), lg = svg("linearGradient", { id: id, x1: "0", y1: "0", x2: ".35", y2: "1" }); [["0", "#fff", ".34"], [".55", "#fff", ".04"], ["1", "#000", ".1"]].forEach(function (q) { lg.appendChild(svg("stop", { offset: q[0], "stop-color": q[1], "stop-opacity": q[2] })); }); df.appendChild(lg); s.appendChild(df); }
    function pt(P, f) { var a = f * 2 * Math.PI; return [P.x + P.r * Math.cos(a), P.y + P.r * Math.sin(a)]; }
    function said(p) { return p[0].toFixed(3) + " " + p[1].toFixed(3); }
    function wedge(P, a0, a1) { a1 = Math.min(a1, a0 + 0.99999); return "M" + said(pt(P, a0)) + "A" + P.r + " " + P.r + " 0 " + (a1 - a0 > 0.5 ? 1 : 0) + " 1 " + said(pt(P, a1)) + "L" + P.x + " " + P.y + "Z"; }
    // one slice, whatever its shape: its rim in 3D, its face, its light; it comes out a little under the pointer, as every pie's
    function slice(x, d, out, flat) {
      var g = svg("g", { style: "--dx:" + out[0].toFixed(2) + "px;--dy:" + (out[1] - (o.solid ? 3 : 0)).toFixed(2) + "px" }, "wg-sl"), c = x.c, z;
      for (z = flat ? 0 : deep; z >= 1; z--) g.appendChild(svg("path", { d: d, style: "fill:" + c, transform: "translate(0 " + z + ")" }, "wg-rimp"));
      var p = svg("path", { d: d, style: "fill:" + c }, "wg-slice" + (x.k !== null && o.on(x.k) ? " on" : "") + (x.k !== null && o.lit && o.lit(x.k) ? " lit" : "")), can = x.k !== null && o.act(p, x.k);
      if (x.k !== null && o.mark) o.mark(g, x.k, x.v); p.setAttribute("role", can ? "button" : "img"); p.setAttribute("tabindex", "0");
      o.tip(p, x.long, [o.full(x.v), o.pct(x.v / C.sum * 100) + " of the whole", x.why || (can ? "Click to show only this" : "")]); g.appendChild(p);
      if (o.solid) g.appendChild(svg("path", { d: d, fill: "url(#" + id + ")" }, "wg-gloss"));
      return g;
    }
    var first = C.first.map(function (x) { return { k: x[0], v: x[1], c: o.colour(x[0]), name: o.name(x[0]), long: o.long(x[0]) }; });
    var small = C.small.map(function (x) { return { k: x[0], v: x[1], c: o.colour(x[0]), name: o.name(x[0]), long: o.long(x[0]) }; });
    if (C.more) small.push({ k: null, v: C.more.v, c: "var(--c5)", name: C.more.n + " more", long: C.more.n + " more", why: "Too many to stand apart here" });
    var oth = { k: null, v: C.others, c: "var(--c5)", name: "Others", long: "Others", why: (o.as === "bar" ? "The bar" : "The second pie") + " shows what they are" };
    // the first turns so that Others looks at the second: its middle stands at three o'clock
    var f = two ? C.others / C.sum : 0, at = two ? f / 2 : -0.25, parts = [], out = C.all > 1 ? 4 : 0;
    if (two) parts.push([-f / 2, f / 2, oth]); first.forEach(function (x) { var w = x.v / C.sum; parts.push([at, at + w, x]); at += w; });
    parts.sort(function (a, b) { return Math.sin((a[0] + a[1]) * Math.PI) - Math.sin((b[0] + b[1]) * Math.PI); });      // from the back to the front, for the rims
    if (two) {      // the two lines, behind both
      var e1 = pt(F1, -Math.min(f / 2, 0.25)), e2 = pt(F1, Math.min(f / 2, 0.25)), bar = o.as === "bar";
      [[e1, bar ? [B2.x, B2.y] : [F2.x, F2.y - F2.r]], [e2, bar ? [B2.x, B2.y + B2.h] : [F2.x, F2.y + F2.r]]].forEach(function (l) { s.appendChild(svg("line", { x1: l[0][0].toFixed(2), y1: l[0][1].toFixed(2), x2: l[1][0], y2: l[1][1], "aria-hidden": "true" }, "wg-p2l")); });
    }
    parts.forEach(function (p) { var m = (p[0] + p[1]) * Math.PI, k = p[2] === oth ? 0 : out; s.appendChild(slice(p[2], wedge(F1, p[0], p[1]), [Math.cos(m) * k, Math.sin(m) * k])); });
    if (two && o.as === "bar") {
      var y = B2.y, list = small.map(function (x) { var hh = x.v / C.others * B2.h, r = [y, hh, x]; y += hh; return r; });
      list.forEach(function (r, i) { s.appendChild(slice(r[2], "M" + B2.x + " " + r[0].toFixed(3) + "h" + B2.w + "v" + r[1].toFixed(3) + "h-" + B2.w + "Z", [3, 0], i < list.length - 1)); });      // one block: the lowest alone shows its rim
    } else if (two) {
      var a = -0.25, p2 = small.map(function (x) { var w = x.v / C.others, r = [a, a + w, x]; a += w; return r; }).sort(function (u, v) { return Math.sin((u[0] + u[1]) * Math.PI) - Math.sin((v[0] + v[1]) * Math.PI); });
      p2.forEach(function (p) { var m = (p[0] + p[1]) * Math.PI; s.appendChild(slice(p[2], wedge(F2, p[0], p[1]), small.length > 1 ? [Math.cos(m) * 3, Math.sin(m) * 3] : [0, 0])); });
    }
    function row(x, cls) {
      var b = el("button", "wg-key" + (cls || "") + (x.k !== null && o.on(x.k) ? " on" : "")), sw = x.k !== null && o.swatch ? o.swatch(x.k) : null; b.type = "button"; if (!sw) { sw = el("i"); sw.setAttribute("style", "--c:" + x.c); }
      var lab = el("span", "lab", x.name); lab.title = x.long; b.appendChild(sw); b.appendChild(lab); b.appendChild(el("span", "val", o.fmt(x.v))); b.appendChild(el("span", "pct", o.pct(x.v / C.sum * 100)));
      if (x.k === null || !o.act(b, x.k)) b.disabled = true; return b;
    }
    var keys = el("div", "list wg-keys"); first.forEach(function (x) { keys.appendChild(row(x)); });
    if (two) { keys.appendChild(row(oth, " wg-p2o")); small.forEach(function (x) { keys.appendChild(row(x, " wg-p2k")); }); }
    var disc = el("div", "wg-disc" + (two ? " wg-disc2" : "")), round = el("div", "wg-round" + (two ? " wg-round2" : "")), box = el("div", "wg-rbox"), body = el("div", "wg-body");
    disc.appendChild(s); round.appendChild(disc); round.appendChild(keys); box.appendChild(round); body.appendChild(box);
    var say = !two && C.all > 1 ? "No second " + (o.as === "bar" ? "bar" : "pie") + ": fewer than two slices are small enough." : C.moved ? "The first names the " + C.first.length + " largest of " + C.all + "; the others stand in the second." : "";
    if (say) body.appendChild(el("p", "wg-hint", say));
    return body;
  }
  // the colour of the slice at a place: past the palette's end the same colours again, lighter, so no two slices look alike
  function ink(i, pal) { var c = pal[i % pal.length]; return i < pal.length ? c : "color-mix(in srgb," + c + " 55%,var(--panel))"; }
  return { ink: ink, clean: clean, of: of, cut: cut, draw: draw };
})();
