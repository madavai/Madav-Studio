// A lens you drag (group FR-O: plan rows F22 and FX2; the owner's observations 163, "A lens you drag: a glass over any tile shows the same
// figures another way", and 174, X5, "a lens: another layer inside it"). One rule for a dashboard and a slide (observation 274). The
// engine's word "lens" is a chart's view, so this rule is named for the glass. Read or presented, with the glass taken from the page's
// tools, the pointer over any chart shows a second drawing of the same figures inside a circle that follows it (a finger drags it; a
// keyboard's focus stands it in the middle): the same figures a year before. One press takes the glass, the next puts it away (step
// BU1: with one way left there is no menu). The second drawing is
// the page engine's own, from the same description made the other way; nothing is kept but for the visit.
//
//   shift(months, have)       the months a year back that the page has ("2026-03" -> "2025-03")
//   stands(d, view, have)     the months a chart stands under: its own, else its view's, else the latest year the page has
//   byMonth(d)                does the chart stand on an axis of months (a line, columns, a figure with its trend ...)
//   way(d, A)                 A: { months (the page's), view { months, F } }
//                             -> { d, view } the description and the view the second drawing is made from, or { why }; a chart by
//                             month says its own months too (`_yb`): the engine draws each figure of a year before under its own
//                             month's place, a month with no year before left empty (`yearBack`, widgets/lines.js; point F135)
//   join(a, b)                one scale for both years: the scale two drawings share, from the one each keeps on its element (`_sc`); null
//                             where they are of two kinds
//   able(have)                does the page hold a month and the same month a year before
//   reach(l)                  can the glass show anything on the page that lends its charts: one of them comes from figures that are `able`,
//                             or not read yet. Where none can, the button stands greyed with `WHY`, on hover and on a press, and the
//                             glass draws nothing there; in hand it stays, for the next page that can
//   press(l)                  takes the glass, or puts it away -> whether it is in hand; taken, one line says what to do with it
// Allowed by the core engine's row `glass`. tools/check-glass.mjs runs the pure rules in Node; tests/test_glass.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var NAME = "A year before", NONE = "No year before here", TIP = "A lens: the same figures a year before, under the pointer";
  var HINT = "Move the pointer over a chart, or drag a finger on it: the lens shows the same figures a year before.";
  var WHY = "A lens needs figures of a year before.";
  var BOTH = "Both years stand in this chart already.";      // years beside each other (step CP1b, point C40)
  var STILL = ["tn", "hd", "sl", "what", "wa", "wb", "shows", "se", "pk", "co", "mo", "rc", "on", "fx", "memo", "sk", "bd", "lit", "drill"];      // what plays, steers or is pinned to the first drawing: the second is a still of the figures
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function isMonth(k) { return typeof k === "string" && /^\d{4}-\d\d$/.test(k); }
  function shift(months, have) {
    var at = {}; (Array.isArray(have) ? have : []).forEach(function (k) { at[k] = 1; });
    return (Array.isArray(months) ? months : []).filter(isMonth).map(function (k) { return (+k.slice(0, 4) - 1) + k.slice(4); }).filter(function (k, i, a) { return at[k] && a.indexOf(k) === i; });
  }
  function able(have) { var at = {}; (Array.isArray(have) ? have : []).forEach(function (k) { at[k] = 1; }); return Object.keys(at).some(function (k) { return isMonth(k) && at[(+k.slice(0, 4) - 1) + k.slice(4)]; }); }
  function reach(l) {
    var ts = []; try { ts = l.things() || []; } catch (e) { ts = []; }
    return !ts.length || ts.some(function (t) { var e = null; try { e = l.eng(t.from); } catch (x) { e = null; } return !e || !e.months || able(e.months()); });
  }
  function apart(d) { return isObj(d) && !!d.ap && isObj(d.f) && Object.keys(d.f).length > 0; }
  var AXIS = { columns: 1, line: 1, area: 1, bars: 1, combo: 1, mix: 1, table: 1, heat: 1, waterfall: 1, radar: 1, stock: 1 };
  function byMonth(d) { return isObj(d) && (d.form === "spark" || (AXIS[d.form] === 1 && ((Array.isArray(d.dims) && d.dims.indexOf("month") >= 0) || d.split === "month"))); }
  function stands(d, view, have) {
    var fm = isObj(d) && isObj(d.f) ? d.f.month : null, own = Array.isArray(fm) ? fm.filter(isMonth) : isObj(fm) ? ruled(fm, have) : [];
    if (own.length) return own;
    var vm = !apart(d) && isObj(view) && Array.isArray(view.months) ? view.months.filter(isMonth) : [];
    if (vm.length) return vm;
    var all = (Array.isArray(have) ? have : []).filter(isMonth).sort(); if (byMonth(d)) return all;      // no month chosen: an axis of months shows every one of them
    var y = all.length ? all[all.length - 1].slice(0, 4) : "";
    return all.filter(function (k) { return k.slice(0, 4) === y; });
  }
  function plain(d) { var o = copy(d); STILL.forEach(function (k) { delete o[k]; }); return o; }
  function ruled(v, have) { return G.PORTAL.filters ? G.PORTAL.filters.months(v, (Array.isArray(have) ? have : []).filter(isMonth).sort(), G.PORTAL.kpiHost && G.PORTAL.kpiHost.present()) : []; }      // the months a rule means ("the latest twelve")
  function viewOf(v, have) { var o = { months: [], F: {} }; if (!isObj(v)) return o; if (Array.isArray(v.months)) o.months = v.months.filter(isMonth); if (isObj(v.F)) Object.keys(v.F).forEach(function (k) { if (Array.isArray(v.F[k])) o.F[k] = v.F[k].map(String); else if (isObj(v.F[k]) && k === "month" && have) o.months = ruled(v.F[k], have); else if (isObj(v.F[k])) o.F[k] = copy(v.F[k]); }); return o; }
  function way(d, A) {
    A = A || {}; if (!isObj(d)) return { why: "" }; if (d.sy) return { why: BOTH };
    var d2 = plain(d), view = viewOf(A.view, A.months), on = stands(d, view, A.months), s = shift(on, A.months); if (!s.length) return { why: NONE };
    if (apart(d) || (isObj(d.f) && d.f.month)) { d2.f = d2.f || {}; d2.f.month = s; } else view.months = s;
    if (byMonth(d)) d2._yb = on;
    return { d: d2, view: view };
  }
  function join(a, b) {
    if (!isObj(a) || !isObj(b) || a.k !== b.k) return null; var o = { k: a.k };
    ["lo", "hi", "b", "l", "r", "l2", "ll", "lr", "l2l"].forEach(function (k) { var x = a[k], y = b[k]; if (typeof x === "number" || typeof y === "number") o[k] = typeof x !== "number" ? y : typeof y !== "number" ? x : k === "lo" || k.length > 1 && k.charAt(0) === "l" && k !== "l2" ? Math.min(x, y) : Math.max(x, y); });
    if (a.log !== undefined) o.log = !!a.log && !!b.log; return o;
  }
  function same(a, b) { return JSON.stringify(join(a, a)) === JSON.stringify(b); }
  var api = { NAME: NAME, NONE: NONE, TIP: TIP, WHY: WHY, shift: shift, able: able, reach: reach, stands: stands, byMonth: byMonth, join: join, way: way };

  // ---- the drawing: the glass over the chart under the pointer
  var NOW = false, ROOTS = [];
  function mk(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function can(l) { return !!l && (!G.PORTAL.core || G.PORTAL.core.allowed("glass", l.where === "slides" ? "slides" : "dashboards")); }
  function drop(root) { var g = root && root._glNow; if (!g) return; if (g.under) g.under.remove(); if (g.layer) g.layer.remove(); if (g.ring) g.ring.remove(); if (g.node) g.node.classList.remove("gl-over"); root._glNow = null; }
  function thingAt(l, ev) {
    var path = ev.composedPath ? ev.composedPath() : [ev.target], ts = []; try { ts = l.things() || []; } catch (e) { ts = []; }
    for (var i = 0; i < ts.length; i++) if (ts[i] && ts[i].node && path.indexOf(ts[i].node) >= 0) return ts[i];
    return null;
  }
  var SCALED = ".cols, .list, .wg-spbox, .wg-heat, .wg-radar, .wg-body";      // what a drawing keeps its scale on
  var BODY = ":scope > .wg-body, :scope > .list, :scope > div:has(> .tbl-wrap)", SAYS = ".v, .val, .axis small, .wg-spends, .wg-fig b, .wg-heat td";
  function scaleOf(n) { var x = n && [].filter.call(n.querySelectorAll(SCALED), function (y) { return !!y._sc; })[0]; return x ? x._sc : null; }
  function says(n) { return [].map.call(n.querySelectorAll(SAYS), function (x) { return x.textContent.replace(/\D/g, ""); }).join(); }      // the figures alone: the names may be put in the reader's language a moment later
  function make(root, l, t) {
    var e = null, A = null, w = { why: "" }, g = { id: t.id, node: t.node, layer: null, under: null, ring: mk("div", "gl-ring"), say: null }, id = ("gl-" + t.id).slice(0, 40);
    function pic(d, view) { var L2 = e.lens(); L2.put(view); try { return l.draw ? l.draw({ id: id, from: t.from, kpi: d, name: t.name || "" }, L2) : e.pin({ id: id, kpi: d }, L2); } catch (x) { return null; } }
    function on(d, sc) { d = copy(d); if (sc) d._sc = sc; return d; }
    function lay(n, cls) { var x = mk("div", "gl-layer" + (cls || "")); x.setAttribute("aria-hidden", "true"); x.setAttribute("inert", ""); n.classList.add("gl-in"); x.appendChild(n); var h0 = t.node.querySelector(":scope > .panel-head"), h1 = n.querySelector(":scope > .panel-head"); if (h0 && h1) h1.style.minHeight = h0.offsetHeight + "px"; return x; }      // the drawings start at the same height
    function stand(x) {      // laid over the chart, also under a line the page put between its name and its drawing (a record noticed)
      t.node.appendChild(x); if (l.fit) { try { l.fit(x); } catch (z) {} } var b0 = t.node.querySelector(BODY), b1 = x.firstChild.querySelector(BODY);
      if (b0 && b1 && b0.offsetTop > b1.offsetTop) b1.style.marginTop = (parseFloat(getComputedStyle(b1).marginTop) || 0) + b0.offsetTop - b1.offsetTop + "px"; return b0;
    }
    try { e = l.eng(t.from); A = e && e.about ? e.about({ id: t.id, kpi: t.kpi || undefined, std: t.std || undefined }, true) : null; } catch (x) { A = null; }
    if (A && A.d) { try { w = way(A.d, { months: A.months, view: l.view(t.from) }); } catch (x) { w = { why: "" }; } }
    if (w.d) {
      if (w.d._yb) w.d._at = "wg-" + t.id;      // the part of a long chart that shows (its pages are kept by the tile's id)
      // one scale for both years (F135, decision 6021): half the figure is half as tall. Where the year before goes past the chart's own scale,
      // the chart is drawn once more on the scale of both and laid over it while the glass is there, so that nothing is cut; only where that
      // drawing says the very figures of the chart (a chart gone a level deeper, or one another page filters, says others: then it is cut)
      var n = pic(w.d, w.view), s0 = scaleOf(t.node), s1 = scaleOf(n), both = join(s0, s1), u = null;
      if (n && both && !same(s0, both)) { u = pic(Object.assign(on(plain(A.d), both), { _at: "wg-" + t.id }), viewOf(l.view(t.from), A.months)); if (!u || says(u) !== says(t.node)) { u = null; both = s0; } }
      if (n && both && !same(s1, both)) n = pic(on(w.d, both), w.view) || n;
      if (n) { g.layer = lay(n); if (u) g.under = lay(u, " gl-under"); }
    }
    g.say = mk("span", "gl-say", g.layer ? NAME : w.why || NONE); g.ring.appendChild(g.say); if (!g.layer) g.ring.classList.add("gl-none");
    if (getComputedStyle(t.node).position === "static") t.node.style.position = "relative";
    t.node.classList.add("gl-over"); if (g.under) { var b = stand(g.under); g.under.style.clipPath = "inset(" + (b ? b.offsetTop : 0) + "px 0 0 0)"; } if (g.layer) stand(g.layer); t.node.appendChild(g.ring);
    root._glNow = g; return g;
  }
  function place(g, cx, cy) {
    var nd = g.node, r = nd.getBoundingClientRect(); if (!r.width || !r.height) return;
    var kx = nd.offsetWidth / r.width, ky = nd.offsetHeight / r.height, x = Math.max(0, Math.min(nd.offsetWidth, (cx - r.left) * kx)), y = Math.max(0, Math.min(nd.offsetHeight, (cy - r.top) * ky));
    var R = Math.round(Math.max(44, Math.min(170, Math.min(nd.offsetWidth, nd.offsetHeight) * 0.3)));
    if (g.layer) g.layer.style.clipPath = "circle(" + R + "px at " + Math.round(x) + "px " + Math.round(y) + "px)";
    g.ring.style.left = Math.round(x) + "px"; g.ring.style.top = Math.round(y) + "px"; g.ring.style.width = g.ring.style.height = 2 * R + "px";
  }
  function over(root, t, cx, cy) {
    var l = root._glL, g = root._glNow;
    if (!NOW || !can(l) || !t || (!g && !reach(l))) { drop(root); return; }
    if (!g || g.id !== t.id || !g.ring.isConnected) { drop(root); g = make(root, l, t); }
    place(g, cx, cy);
  }
  // root: what holds the charts (a dashboard's grid, a slide's layer); lend: { where, things() -> [{ id, node, from, kpi, name }],
  // view(from) -> { months, F }, eng(from), draw(it, L) (a slide draws its chart its own way), fit(el) }
  function watch(root, lend) {
    if (!root || !lend) return; root._glL = lend; root.classList.toggle("gl-on", NOW && can(lend)); if (root._glW) return; root._glW = 1;
    ROOTS = ROOTS.filter(function (r) { return r.isConnected; }); ROOTS.push(root);
    function mv(ev) { if (!NOW) return; over(root, thingAt(root._glL, ev), ev.clientX, ev.clientY); }
    root.addEventListener("pointermove", mv); root.addEventListener("pointerdown", mv);
    root.addEventListener("pointerleave", function () { drop(root); });
    root.addEventListener("focusin", function (ev) { if (!NOW) return; var t = thingAt(root._glL, ev); if (!t) return; var r = t.node.getBoundingClientRect(); over(root, t, r.left + r.width / 2, r.top + r.height / 2); });
    root.addEventListener("focusout", function () { drop(root); });
  }
  function now() { return NOW; }
  function set(on) {
    NOW = !!on;
    ROOTS = ROOTS.filter(function (r) { return r.isConnected; }); ROOTS.forEach(function (r) { drop(r); r.classList.toggle("gl-on", NOW && can(r._glL)); });
  }
  function press(l) {
    var S = G.PORTAL.said; if (l && !reach(l)) { set(false); if (S) S.say(WHY, { undo: false, here: true }); return false; }
    set(!NOW); if (S) { if (NOW) S.say(HINT, { undo: false, here: true }); else S.hush(); }
    return NOW;
  }
  // the button that takes it: lit in hand, greyed where the page cannot show a year before (`ok`)
  function wear(b, ok) {
    var lit = NOW && ok; b.classList.toggle("on", lit); b.setAttribute("aria-pressed", String(lit)); b.title = ok ? TIP : WHY;
    if (ok) b.removeAttribute("aria-disabled"); else b.setAttribute("aria-disabled", "true");
  }
  api.wear = wear; api.watch = watch; api.now = now; api.set = set; api.press = press; api.ICON = ["M10.5 17a6.5 6.5 0 1 0 0-13a6.5 6.5 0 1 0 0 13z", "M15.5 15.5L20 20", "M7.5 12.5l2-2.5 2 1.5 2-3"];
  G.PORTAL.glass = api;
})();
