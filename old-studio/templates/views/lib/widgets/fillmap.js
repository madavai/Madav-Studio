/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: fillMap
*/
// A map whose countries are filled by their figure (step CP2b, points C37 and C28; the owner, 23 December 2026: "Chart types: I need every
// capability"): five steps of one colour with their key, on the world, a continent or the part that has figures. The borders are a public
// set's (data/borders.json, engine/ingest/borders.py), drawn as they are given. Rules and drawing in one place, asked by the engine
// (widgets/kpi.js) and by a downloaded file's viewer (templates/viewer.js) alike. No engine, no page of its own.
//
//   ready(d)            the set as it is drawn from: { list: [{ i, a2, a3, part, names, d, box }], find(name) -> its place in the list or -1 }.
//                       A name answers in English, French or Spanish, by its two- or three-letter code or an everyday name (ALSO), accents and
//                       capitals or none; a name two countries share is neither's: it is said, never guessed
//   clean(v), of(v)     the choices: { at: "figs" (as it starts) | "world" | "0" ... "5" a continent, st: "even" (else as many in each step) }
//   asked(v)            does what is kept hold a filled map: only then a file carries the borders
//   placed(rows, find, add, over)  rows [[key, name, value]] -> { on: [{ i, v, ks, names }] the countries with a figure, lost: [[key, name, value]] }: two
//                       names of one country are one country, added up; with `over`, add(their keys) answers for both (an average)
//   steps(values, even) the five steps, low to high: [[from, to]], fewer where there are fewer figures; at(steps, v): the step a value is in
//   view(R, o, on)      the box to show, [x, y, w, h] in the map's units, with the shape of a tile
//   draw(R, P, o)       o { choice, width, height, label, colour, fmt, full, tip(node, head, lines), act(node, k), on(k), lit(k), mark(node, k, v), litting,
//                       many(n): how a country with several names is said } -> its node
PORTAL.fillMap = (function () {
  var N = 5, NS = "http://www.w3.org/2000/svg", TINT = [28, 46, 64, 82, 100];
  var ALSO = { CN: "chine|mainland china|pr china|p r china|prc", VA: "vatican|holy see|cite du vatican|ciudad del vaticano|vaticano|saint siege|santa sede", HK: "hong kong sar", BA: "bosnia|bosnie", TT: "trinidad", PS: "state of palestine", IE: "republic of ireland|eire", ZA: "rsa", SA: "ksa|arabia saudi", NZ: "nueva zelandia", GR: "el", GB: "uk|u k|britain|great britain|grande bretagne|gran bretana", KR: "korea|coree|corea|republic of korea", CZ: "republique tcheque", NL: "holland|hollande|holanda", TR: "turkiye", AE: "uae|eau|emirates",
    US: "ee uu|eeuu|e e u u|etats unis d amerique|u s a|u s", CD: "dr congo|drc|dem rep congo|rd congo|congo kinshasa", CG: "congo brazzaville", MM: "burma|birmanie|birmania", SZ: "swaziland", MK: "macedonia", CV: "cape verde|cabo verde", CI: "ivory coast", VN: "viet nam", IR: "iran|islamic republic of iran", SY: "syria", RU: "russia", TW: "taiwan" };
  function plain(t) { t = String(t == null ? "" : t).toLowerCase(); try { t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) {} return t.replace(/&/g, " and ").replace(/[\u2000-\u206f\u3000]/g, " ").replace(/[^a-z0-9\u00df-\uffff]+/g, " ").trim(); }
  function ready(d) {
    var at = {}, two = {}, list = d.countries.map(function (c, i) { return { i: i, a2: c[0], a3: c[1], part: c[2], names: c.slice(3, 6), d: c[6], box: c[7].map(function (v) { return v / 10; }) }; });
    function say(name, i, sure) { var k = plain(name); if (!k) return; if (at[k] === undefined || sure) { at[k] = i; if (sure) delete two[k]; } else if (at[k] !== i) two[k] = 1; }
    d.countries.forEach(function (c, i) { c.slice(3, 6).concat(c[8] || []).forEach(function (n) { say(n, i); }); });
    list.forEach(function (c) { if (c.a2) (ALSO[c.a2] || "").split("|").forEach(function (n) { say(n, c.i, true); }); }); list.forEach(function (c) { say(c.a3, c.i, true); say(c.a2, c.i, true); });
    return { list: list, parts: d.continents, find: function (name) {      // as written; else with its last part first ("Korea, Republic of"), without its article, with "St." in full
      function one(k) { return Object.prototype.hasOwnProperty.call(at, k) && !two[k] ? at[k] : -1; }
      var k = plain(name), i = one(k), s = String(name == null ? "" : name), c = s.lastIndexOf(","); if (i >= 0 || two[k]) return i;
      if (c > 0) i = one(plain(s.slice(c + 1) + " " + s.slice(0, c)));
      return i >= 0 ? i : one(k.replace(/^(the|la|le|les|l|el|los|las) /, "").replace(/^st /, "saint "));
    } };
  }
  function of(v) { v = v && typeof v === "object" ? v : {}; return { at: v.at === "world" || /^[0-5]$/.test(String(v.at)) ? String(v.at) : "figs", st: v.st === "even" ? "even" : "" }; }
  function clean(v) { var o = of(v), out = {}; if (o.at !== "figs") out.at = o.at; if (o.st) out.st = o.st; return Object.keys(out).length ? out : null; }
  function asked(v) { return JSON.stringify(v || 0).indexOf('"form":"fmap"') >= 0; }
  function placed(rows, find, add, over) {
    var by = {}, on = [], lost = [];
    rows.forEach(function (r) { var i = find(r[1]), c; if (i < 0) { lost.push(r); return; } if (r[2] == null) return; c = by[i]; if (!c) on.push(c = by[i] = { i: i, v: null, ks: [], names: [] }); c.v = c.v === null ? r[2] : over ? null : add(c.v, r[2]); c.ks.push(r[0]); c.names.push(r[1]); });
    if (over) on.forEach(function (c) { if (c.ks.length > 1) c.v = add(c.ks); });
    return { on: on, lost: lost };
  }
  function steps(values, even) {
    var s = values.slice().sort(function (a, b) { return a - b; }), own = s.filter(function (v, i) { return !i || v !== s[i - 1]; }), out = [], i;
    if (!s.length) return out; if (own.length <= N) return own.map(function (v) { return [v, v]; });      // few figures: a step each
    if (even) { var lo = s[0], w = (s[s.length - 1] - lo) / N; for (i = 0; i < N; i++) out.push([lo + w * i, i === N - 1 ? s[s.length - 1] : lo + w * (i + 1)]); return out; }
    for (i = 0; i < N; i++) { var a = own[Math.floor(own.length * i / N)], b = own[Math.floor(own.length * (i + 1) / N) - 1]; out.push([a, b]); }      // as many different figures in each
    return out;
  }
  function at(st, v) { for (var i = st.length - 1; i > 0; i--) if (v >= st[i][0]) return i; return 0; }
  function view(R, o, on, W, H) {
    var want = o.at === "figs" ? on.map(function (c) { return R.list[c.i]; }) : o.at === "world" ? [] : R.list.filter(function (c) { return c.part === +o.at; });
    if (!want.length) return [0, 0, W, H];
    function round(l) { return l.reduce(function (a, c) { return [Math.min(a[0], c.box[0]), Math.min(a[1], c.box[1]), Math.max(a[2], c.box[2]), Math.max(a[3], c.box[3])]; }, [1e9, 1e9, -1e9, -1e9]); }
    var b = round(want);
    // a continent stands as large as its countries let it: one that by itself makes it more than half as wide again (Russia, for Europe) is drawn as far as the map goes
    if (o.at !== "figs") want.forEach(function (c) { var l = want.filter(function (x) { return x !== c; }), r = l.length ? round(l) : b; if (b[2] - b[0] > (r[2] - r[0]) * 1.5) { want = l; b = r; } });
    var w = Math.max(b[2] - b[0], 40) * 1.12, h = Math.max(b[3] - b[1], 18) * 1.12, shape = W / H; if (w / h < shape) w = h * shape; else h = w / shape; if (w >= W) return [0, 0, W, H];      // never closer than a country or two, always a tile's shape
    return [Math.max(0, Math.min(W - w, (b[0] + b[2] - w) / 2)), Math.max(0, Math.min(H - h, (b[1] + b[3] - h) / 2)), w, h];
  }
  function svg(tag, a, cls) { var e = document.createElementNS(NS, tag); if (cls) e.setAttribute("class", cls); Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; }
  function listed(l) { return l.reduce(function (a, x, i) { return a.concat(i ? [", ", x] : [x]); }, []); }      // the names of one country, each a part by itself
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function ink(o, i, n) { var t = TINT[n > 1 ? Math.round(i * (N - 1) / (n - 1)) : N - 1]; return "color-mix(in srgb," + o.colour + " " + t + "%,var(--panel))"; }
  function draw(R, P, o) {
    var c = of(o.choice), W = o.width, H = o.height, V = view(R, c, P.on, W, H), st = steps(P.on.map(function (x) { return x.v; }), c.st === "even"), has = {}, away = 0, tiny = V[2] / 90;
    P.on.forEach(function (x) { has[x.i] = x; });
    var s = svg("svg", { viewBox: V.map(function (v) { return v.toFixed(1); }).join(" "), role: "group", "aria-label": o.label }, "wg-map wg-fill" + (o.litting ? " wg-litting" : ""));
    function near(b) { return b[2] >= V[0] && b[0] <= V[0] + V[2] && b[3] >= V[1] && b[1] <= V[1] + V[3]; }
    var g = svg("g", { transform: "scale(.1)" }), dots = [];
    R.list.forEach(function (q) { if (!has[q.i]) g.appendChild(svg("path", { d: q.d }, "wg-fc")); });
    P.on.slice().sort(function (a, b) { return b.v - a.v; }).forEach(function (x) {      // the keys go from the largest figure on
      var q = R.list[x.i], i = at(st, x.v), k = x.ks[0], on = x.ks.some(o.on), b = q.box, p = svg("path", { d: q.d, tabindex: "0", style: "fill:" + ink(o, i, st.length) }, "wg-fc has" + (on ? " on" : "") + (o.lit && x.ks.some(o.lit) ? " lit" : "")), can = x.ks.length === 1 && o.act(p, k);
      p.setAttribute("role", can ? "button" : "img"); if (o.mark && x.ks.length === 1) o.mark(p, k, x.v); if (!near(b)) { away++; p.setAttribute("tabindex", "-1"); }
      o.tip(p, listed(x.names), [[o.label, " ", o.full(x.v)], x.ks.length > 1 ? "Its " + x.ks.length + " names are one country here" : can ? "Click to show only this" : ""]); g.appendChild(p);
      // a country too small to see at this size stands as a ring round its place, in its own step
      if (Math.max(b[2] - b[0], b[3] - b[1]) < tiny && near(b)) { var r = svg("circle", { cx: ((b[0] + b[2]) * 5).toFixed(0), cy: ((b[1] + b[3]) * 5).toFixed(0), r: (tiny * 4).toFixed(0), style: "fill:" + ink(o, i, st.length) }, "wg-fc has wg-fs" + (on ? " on" : "")); if (x.ks.length === 1) o.act(r, k); o.tip(r, listed(x.names), [[o.label, " ", o.full(x.v)]]); r.setAttribute("aria-hidden", "true"); r.removeAttribute("tabindex"); dots.push(r); }
    });
    dots.forEach(function (d) { g.appendChild(d); }); s.appendChild(g);
    var body = el("div", "wg-body"), box = el("div", "wg-mapbox"), key = el("div", "legend wg-fkey"); box.appendChild(s); body.appendChild(box);
    st.forEach(function (q, i) { var n = el("span"), sw = el("i"); sw.setAttribute("style", "--c:" + ink(o, i, st.length)); n.appendChild(sw); n.appendChild(document.createTextNode(q[0] === q[1] ? o.fmt(q[0]) : o.fmt(q[0]) + " \u2013 " + o.fmt(q[1]))); key.appendChild(n); });
    if (P.on.length < R.list.length) { var none = el("span"), i0 = el("i", "wg-fno"); none.appendChild(i0); none.appendChild(document.createTextNode("No figure")); key.appendChild(none); }
    body.appendChild(key);
    if (away) body.appendChild(el("p", "wg-hint", away === 1 ? "1 country with a figure stands outside this part of the map." : away + " countries with a figure stand outside this part of the map."));
    if (P.lost.length) body.appendChild(el("p", "wg-hint wg-lost", "Not on the map: " + P.lost.slice(0, 6).map(function (r) { return r[1] + (r[2] == null ? "" : " (" + o.fmt(r[2]) + ")"); }).join(", ") + (P.lost.length > 6 ? " and " + (P.lost.length - 6) + " more" : "") + "."));
    return body;
  }
  // ---- the map of bubbles (point C28): three choices, each off for a map kept before, which draws as it always did. `bm` { at: "figs" (the part
  // with figures) or none (the world), ap: 1 (bubbles that cover each other move apart, a line back to their place), nm: 1 (their names) }
  function bmClean(v) { var o = {}; if (v && typeof v === "object") { if (v.at === "figs") o.at = "figs"; if (v.ap) o.ap = 1; if (v.nm) o.nm = 1; } return Object.keys(o).length ? o : null; }
  var SMALL = 4, NEAR = 0.6, LEAST = 0.4, AIR = 1.5;      // on the screen: no bubble under 4 px, none shrunk under two fifths of its size (three fifths where they only stand far from their places), the air between two
  // list [{ x, y, r, name }] (the largest first, in the map's units), `px` how wide the map stands on the screen -> { view, z: the pixels of a map unit, fs: how
  // large a name is written there, list: [{ x, y, r, ox, oy, moved, said, out }], more }; `said`: its name finds room under it. Apart, no bubble covers another:
  // where they cannot all stand, they shrink together, and past that the smallest in the way are `out` and counted (`more`). The same figures, the same places
  function bubbles(list, bm, W, H, px) {
    bm = bm || {}; px = px > 0 ? px : 640; var V = [0, 0, W, H], out, k, z, fs = Math.max(11, Math.min(14, px * 0.012)), more = 0;
    if (bm.at === "figs" && list.length) {
      var x0 = Math.min.apply(null, list.map(function (c) { return c.x; })), x1 = Math.max.apply(null, list.map(function (c) { return c.x; })), y0 = Math.min.apply(null, list.map(function (c) { return c.y; })), y1 = Math.max.apply(null, list.map(function (c) { return c.y; }));
      var w = Math.max(x1 - x0, 60) * 1.35, h = Math.max(y1 - y0, 26) * 1.6; if (w / h < W / H) w = h * W / H; else h = w * H / W; if (w < W) V = [Math.max(0, Math.min(W - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(H - h, (y0 + y1 - h) / 2)), w, h];
    }
    k = W / V[2]; z = px / V[2];
    out = list.map(function (c) { return { x: c.x, y: c.y, ox: c.x, oy: c.y, r: c.r / k, moved: false, said: false, solid: !!bm.ap, out: false }; });
    if (bm.ap) {
      var size = list.map(function (c) { return c.r * 0.72 * Math.max(px, 480) / W; }), by = 1, ok = false, far = function () { return out.some(function (c) { return Math.abs(c.x - c.ox) + Math.abs(c.y - c.oy) > px / 16 / z; }); };
      while ((!(ok = settle(out, V, z, size, by)) && by > LEAST) || (ok && by > NEAR && far())) by = Math.max(ok ? NEAR : LEAST, by * 0.88);
      while (!ok) { out.forEach(function (c, i) { if (!c.out && out.some(function (b, j) { return j < i && !b.out && over(b, c) > -0.5 / z; })) { c.out = true; more++; } }); ok = settle(out, V, z, size, by); }
      out.forEach(function (c) { c.moved = !c.out && Math.abs(c.x - c.ox) + Math.abs(c.y - c.oy) > c.r * 0.5; });
    }
    var on = out.filter(function (c) { return !c.out; });
    if (bm.nm) { var took = on.map(function (c) { return [c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r]; }); out.forEach(function (c, n) { if (c.out) return; var w2 = String(list[n].name).length * fs * 0.3 / z, y = c.y + c.r, q = [c.x - w2, y + 1 / z, c.x + w2, y + (fs + 3) / z];
      if (q[0] < V[0] || q[2] > V[0] + V[2] || q[3] > V[1] + V[3] || took.some(function (u) { return u[0] < q[2] && u[2] > q[0] && u[1] < q[3] && u[3] > q[1]; })) return; c.said = true; took.push(q); }); }
    return { view: V, z: z, fs: fs, list: out, more: more };
  }
  function over(a, b) { return a.r + b.r - Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)); }
  // every bubble in this size from its own place on, moved off the others and held inside the map in the same step -> do they all stand apart
  function settle(out, V, z, size, by) {
    var on = out.filter(function (c, i) { if (c.out) return false; c.r = Math.max(SMALL, size[i] * by) / z; c.x = c.ox; c.y = c.oy; return true; }), i, j, t, any = true;
    function hold(c) { c.x = Math.max(V[0] + c.r, Math.min(V[0] + V[2] - c.r, c.x)); c.y = Math.max(V[1] + c.r, Math.min(V[1] + V[3] - c.r, c.y)); }
    on.forEach(hold);
    for (t = 0; t < 160 && any; t++) { any = false; for (i = 0; i < on.length; i++) for (j = i + 1; j < on.length; j++) {
      var a = on[i], b = on[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy), gap = a.r + b.r + AIR / z - d; if (gap <= 0.05 / z) continue; any = true; if (d < 1e-6) { dx = Math.cos(j); dy = Math.sin(j); d = 1; }
      var s = b.r / (a.r + b.r); a.x -= dx / d * gap * s * 0.5; a.y -= dy / d * gap * s * 0.5; b.x += dx / d * gap * (1 - s) * 0.5; b.y += dy / d * gap * (1 - s) * 0.5; hold(a); hold(b); } }
    return !on.some(function (a, i) { return on.some(function (b, j) { return j > i && over(a, b) > -0.5 / z; }); });
  }
  // the bubbles of such a map set down, and again whenever the map stands in another width, so that a name can be read on a phone as on a screen
  // (step CP2b, one rule for the app and a downloaded page). items [{ g, x, y, r, name, t: its figure's words, neg }] the largest first; `note`: the line that counts
  // the ones without room
  var RO = null;
  function stand(s, W, H, bm, items, note) {
    var under = svg("g", { "aria-hidden": "true" }), was = 0; s.insertBefore(under, items.length ? items[0].g : null);
    function lay(px) {
      if (!(px > 0) || Math.abs(px - was) < 2) return; was = px; var B = bubbles(items, bm, W, H, px), z = B.z, ff = Math.max(11, Math.min(18, px * 0.016)); under.textContent = "";
      s.setAttribute("viewBox", B.view.map(function (v) { return v.toFixed(2); }).join(" "));
      items.forEach(function (q, i) {
        var c = B.list[i], g = q.g; g.style.display = c.out ? "none" : ""; g.classList.toggle("wg-solid", c.solid); [].forEach.call(g.querySelectorAll("text"), function (t) { t.remove(); }); if (c.out) return;
        var fx = c.solid ? 2 : 1; g.setAttribute("transform", "translate(" + c.x.toFixed(fx) + " " + c.y.toFixed(fx) + ")"); [].forEach.call(g.querySelectorAll("circle"), function (o) { o.setAttribute("r", c.r.toFixed(fx)); });
        var dx = c.ox - c.x, dy = c.oy - c.y, d = Math.sqrt(dx * dx + dy * dy), t;      // no line shows through a bubble that moved apart, nor runs over its figure
        if (c.moved && d > c.r) { under.appendChild(svg("line", { x1: (c.x + dx / d * c.r).toFixed(2), y1: (c.y + dy / d * c.r).toFixed(2), x2: c.ox.toFixed(2), y2: c.oy.toFixed(2) }, "wg-bl0")); under.appendChild(svg("circle", { cx: c.ox.toFixed(2), cy: c.oy.toFixed(2), r: (1.2 / z).toFixed(2) }, "wg-bl1")); }
        if (c.r * z > (c.solid ? 0 : 12) && (q.t.length * ff * 0.56 + 3 < 2 * c.r * z)) { t = svg("text", { "text-anchor": "middle", dy: "0.35em", style: "font-size:" + (ff / z).toFixed(2) + "px;stroke-width:" + (3 / z).toFixed(2) }, "wg-hubt" + (q.neg ? " out" : "")); t.textContent = q.t; g.appendChild(t); }
        if (c.said) { t = svg("text", { "text-anchor": "middle", y: (c.r + B.fs / z).toFixed(2), style: "font-size:" + (B.fs / z).toFixed(2) + "px" }, "wg-bn"); t.textContent = q.name; g.appendChild(t); }
      });
      note.style.display = B.more ? "" : "none"; note.textContent = !B.more ? "" : B.more === 1 ? "And 1 more country, too close to the others to show here." : "And " + B.more + " more countries, too close to the others to show here.";
    }
    lay(640);
    if (typeof ResizeObserver === "function") { if (!RO) RO = new ResizeObserver(function (es) { es.forEach(function (e) { if (!e.target.isConnected) RO.unobserve(e.target); else if (e.target._bmLay) e.target._bmLay(e.contentRect.width); }); }); s._bmLay = lay; RO.observe(s); }
  }
  // does a column hold countries, whatever its heading: half at least of its names have a place (point C37)
  function holds(names, find) { var n = 0, on = 0, i, v; for (i = 0; i < names.length && n < 400; i++) { v = names[i]; if (v == null || v === "" || v === "Not given") continue; n++; if (find(v) >= 0) on++; } return on > 0 && on * 2 >= n; }
  return { bmClean: bmClean, bubbles: bubbles, stand: stand, holds: holds, ready: ready, of: of, clean: clean, placed: placed, asked: asked, steps: steps, at: at, view: view, draw: draw };
})();
