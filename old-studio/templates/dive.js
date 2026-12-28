// A dashboard you dive into (group FR-O: plan row F24; the owner's observation 163, "A dashboard you dive into: zoom into a tile for more
// detail, again and again"). One rule for a dashboard and a slide (observation 274). Read or presented, a chart is opened on a stage over
// the page, large; a click on one of its marks zooms into that member: the same measure for it alone, by the page's next grouping; again
// and again, down to its months and then to every line behind the figure. A trail leads back up. Every level is the page engine's own
// drawing of a description made by the fixed rules here; nothing is kept but for the visit.
//
//   start(d, A)               the grouping a chart opens at: its own one grouping, else its first, else the page's first, else its months
//                             A: { dims: [[key, label]], months: [..] }
//   order(d, A, used)         what a level deeper is tried by, in order: the page's groupings not used yet (the chart's own first), then
//                             "month", then "" (every line)
//   level(d, g, path, view)   -> { d, view }: the description of a level (one grouping `g`, "month", or "" every line) narrowed by the
//                             steps taken (path: [{ k, n }]); a description with filters of its own is narrowed there, else its view is
//   trail(name, path)         the names from the top down
//   said(g, more)             the line under the trail
// Allowed by the core engine's row `dive`. tools/check-dive.mjs runs the pure rules in Node; tests/test_dive.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var KEEP = { columns: 1, bars: 1, pie: 1, ring: 1, treemap: 1, funnel: 1, pareto: 1, table: 1 }, TIME = { line: 1, area: 1, columns: 1 }, TOP = 20, DEEP = 8;
  var STILL = ["tn", "hd", "sl", "what", "wa", "wb", "shows", "se", "pk", "co", "mo", "rc", "on", "fx", "memo", "sk", "bd", "lit", "tab", "at", "over", "zn", "hide", "win"];
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function txt(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120); }
  function keys(A) { return (isObj(A) && Array.isArray(A.dims) ? A.dims : []).map(function (x) { return Array.isArray(x) ? String(x[0]) : ""; }).filter(function (k) { return k && k !== "month"; }); }
  function own(d) { return (isObj(d) && Array.isArray(d.dims) ? d.dims : []).map(String).filter(function (k) { return k !== "month"; }); }
  function hasMonths(A) { return isObj(A) && Array.isArray(A.months) && A.months.length > 1; }
  function start(d, A) {
    var o = own(d), ks = keys(A);
    if (o.length) return ks.length && ks.indexOf(o[0]) < 0 ? ks[0] : o[0];
    if (ks.length) return ks[0];
    return hasMonths(A) ? "month" : "";
  }
  function order(d, A, used) {
    used = Array.isArray(used) ? used : []; var ks = keys(A), o = own(d).filter(function (k) { return ks.indexOf(k) >= 0; });
    var out = o.concat(ks).filter(function (k, i, a) { return used.indexOf(k) < 0 && a.indexOf(k) === i; });
    if (hasMonths(A) && used.indexOf("month") < 0) out.push("month");
    if (used.indexOf("") < 0) out.push("");
    return out;
  }
  function apart(d) { return isObj(d) && !!d.ap && isObj(d.f) && Object.keys(d.f).length > 0; }
  function level(d, g, path, view) {
    var o = copy(d), v = { months: [], F: {} }; STILL.forEach(function (k) { delete o[k]; });
    if (isObj(view)) { if (Array.isArray(view.months)) v.months = view.months.map(String); if (isObj(view.F)) Object.keys(view.F).forEach(function (k) { if (Array.isArray(view.F[k])) v.F[k] = view.F[k].map(String); else if (isObj(view.F[k])) v.F[k] = copy(view.F[k]); }); }
    g = typeof g === "string" ? g : "";
    o.dims = g ? [g] : []; o.split = ""; o.multi = ""; o.drill = false; o.slice = ""; o.trend = ""; o.more = []; o.title = ""; o.size = "w12"; o.mode = ""; o.rank = false; o.calc = "";
    o.form = g === "month" ? (TIME[d.form] ? d.form : "line") : g ? (KEEP[d.form] ? d.form : "bars") : "lines";
    o.top = g && g !== "month" ? TOP : 0; o.sort = g === "month" ? "name" : "value"; o.hpx = g ? 420 : 0;
    var inF = apart(d); o.f = isObj(d.f) ? copy(d.f) : {};
    (Array.isArray(path) ? path : []).slice(0, DEEP).forEach(function (p) {
      if (!isObj(p) || typeof p.k !== "string" || !p.k || p.n == null) return; var n = String(p.n);
      if (inF || o.f[p.k]) o.f[p.k] = [n]; else if (p.k === "month") { v.months = [n]; delete v.F.month; } else v.F[p.k] = [n];
    });
    return { d: o, view: v };
  }
  function trail(name, path) { return [txt(name, 80) || "The chart"].concat((Array.isArray(path) ? path : []).map(function (p) { return txt(p && (p.s || p.n), 80); })); }
  function said(g, more) { return g === "" ? "The finest level: every line behind the figure." : more ? "Click a mark to dive into it." : "Nothing deeper under this: it is the finest the data has."; }
  var api = { TOP: TOP, DEEP: DEEP, start: start, order: order, level: level, trail: trail, said: said };

  // ---- the drawing: the stage over the page, its trail, the menu of the charts to dive into (asked by the page that shows)
  var ST = null;
  function mk(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function btn(cls, text, tip) { var b = mk("button", cls, text); b.type = "button"; if (tip) { b.title = tip; b.setAttribute("aria-label", tip); } return b; }
  function can(l) { return !!l && (!G.PORTAL.core || G.PORTAL.core.allowed("dive", l.where === "slides" ? "slides" : "dashboards")); }
  function shut() {
    if (!ST) return; var s = ST; ST = null; document.removeEventListener("keydown", s.key, true); s.win.close(); s.host.remove();
    if (s.back && s.back.focus && s.back.isConnected) { try { s.back.focus(); } catch (e) {} }
  }
  function levelOf(s, i) { return level(s.d0, s.gs[i], s.path.slice(0, i), s.view0); }
  // the first grouping, in order, that shows more than one thing under the steps taken ("" every line: where the page can draw it)
  function deeper(s, used, path) {
    var c = order(s.d0, s.A, used), i, lv, F;
    for (i = 0; i < c.length; i++) {
      lv = level(s.d0, c[i], path, s.view0);
      if (c[i] === "") { var why = "x"; try { why = s.e.fits ? s.e.fits(lv.d) : "x"; } catch (e) { why = "x"; } if (!why) return c[i]; continue; }
      F = null; try { var L = s.e.lens(); L.put(lv.view); F = s.e.figs({ kpi: lv.d }, L); } catch (e) { F = null; }
      if (!F) { if (c[i] !== "month") return c[i]; continue; }
      if (c[i] === "month" ? F.months.filter(function (m, j) { return F.tot.v[j] != null && F.tot.v[j] !== 0; }).length > 1 : F.rows.length > 1) return c[i];
    }
    return null;
  }
  function draw(s, from) {
    var i = s.gs.length - 1, g = s.gs[i], lv = levelOf(s, i), L = s.e.lens(), node = null; L.put(lv.view); s.L = L;
    try { node = s.e.pin({ id: "dive-" + i, kpi: lv.d }, L); } catch (e) { node = null; }
    var names = trail(s.t.name, s.path.slice(0, i)), nav = mk("nav", "dvs-trail"); nav.setAttribute("aria-label", "Where you are");
    names.forEach(function (nm, j) {
      if (j) nav.appendChild(mk("span", "dvs-sep", "\u203a"));
      var b = btn("dvs-crumb" + (j === i ? " on" : ""), nm); b.setAttribute("data-i", String(j)); if (j ? s.gs[j - 1] !== "month" : s.t.name) { var L9 = G.PORTAL.shell && G.PORTAL.shell.lang; if (L9 && L9.named) L9.named(b, nm); } if (j === i) b.setAttribute("aria-current", "step"); else b.title = "Back up to here";
      b.addEventListener("click", function () { if (j < s.gs.length - 1) { s.gs.length = j + 1; s.path.length = j; draw(s, "up"); } }); nav.appendChild(b);
    });
    var up = btn("dvs-up", "Up a level"); up.id = "dvs-up"; up.hidden = i === 0; up.addEventListener("click", function () { rise(s); });
    var head = mk("div", "dvs-head"); head.appendChild(nav); head.appendChild(up);
    var body = mk("div", "dvs-body" + (from === "up" ? " dvs-out" : " dvs-in")); body.id = "dvs-body"; body.setAttribute("data-g", g); body.setAttribute("data-level", String(i));
    if (from && typeof from === "object") body.style.transformOrigin = from.x + "% " + from.y + "%";
    if (node) { node.classList.add("dvs-chart"); body.appendChild(node); } else body.appendChild(mk("p", "dvs-none", "This level could not be drawn."));
    var line = mk("p", "dvs-said", s.end ? "Nothing deeper under this: it is the finest the data has." : said(g, i < DEEP)); line.id = "dvs-said"; line.setAttribute("role", "status"); s.end = false;
    body.addEventListener("click", function (ev) {
      if (g === "" || !s.L) return; var ns = []; try { ns = s.L.names(g) || []; } catch (e) { ns = []; }
      if (ns.length !== 1) return; var n = ns[0], r = s.card.getBoundingClientRect();
      var at = { x: Math.round(Math.max(0, Math.min(100, (ev.clientX - r.left) / (r.width || 1) * 100))), y: Math.round(Math.max(0, Math.min(100, (ev.clientY - r.top) / (r.height || 1) * 100))) };
      sink(s, g, n, at);
    });
    s.win.line(line); s.win.body.textContent = ""; s.win.body.appendChild(head); s.win.body.appendChild(body); s.card.setAttribute("data-depth", String(i));
    setTimeout(function () { if (ST === s && !s.card.contains(s.sr.activeElement)) s.win.x.focus(); }, 0);
  }
  function sink(s, g, n, at) {
    var i = s.gs.length - 1; if (i >= DEEP) return;
    var s9 = g === "month" && s.A && typeof s.A.monthName === "function" ? txt(s.A.monthName(n), 40) : txt(n, 80), path = s.path.slice(0, i).concat([{ k: g, n: n, s: s9 }]);
    var nx = deeper(s, s.gs.slice(), path);
    if (nx == null) { try { s.L.drop(g); } catch (e) {} s.end = true; draw(s, null); return; }
    s.path = path; s.gs.push(nx); draw(s, at);
  }
  function rise(s) { if (s.gs.length < 2) { shut(); return; } s.gs.pop(); s.path.length = s.gs.length - 1; draw(s, "up"); }
  // lend: { where, things(), view(from), eng(from) }; t: one of its things; o: { back: what takes the focus again }
  function open(lend, t, o) {
    shut(); if (!can(lend) || !t) return false; o = o || {};
    var e = null, A = null; try { e = lend.eng(t.from); A = e && e.about ? e.about({ id: t.id, kpi: t.kpi || undefined, std: t.std || undefined }, true) : null; } catch (x) { A = null; }
    if (!A || !A.d || !e.pin || !e.lens) return false;
    var host = mk("div", "dvs"), sr = host.attachShadow({ mode: "open" }), css = document.getElementById("css-portal"), st = mk("style"); host.id = "dive-stage"; host.setAttribute("data-look", "brand");
    st.textContent = css ? css.textContent : ""; sr.appendChild(st);
    document.body.appendChild(host);
    var win = G.PORTAL.win.open({ root: sr, cls: "dvs-card", x: "dvs-x", title: "Dive in", body: [], esc: shut }), card = win.el;      // the one maker's window; Escape comes up a level first (`key` below)
    var view0 = { months: [], F: {} }; try { view0 = lend.view(t.from) || view0; } catch (x) {}
    var s = { lend: lend, t: { id: t.id, from: t.from, name: t.name || (A.d.title || "") }, e: e, A: A, d0: A.d, view0: view0, gs: [start(A.d, A)], path: [], host: host, sr: sr, win: win, card: card, back: o.back || null, L: null, end: false };
    s.key = function (ev) {
      if (ST !== s) return;
      if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); rise(s); }
      else if (!ev.composedPath || ev.composedPath().indexOf(host) < 0) { if (ev.key === "Tab") { ev.preventDefault(); var b = card.querySelector("#dvs-x"); if (b) b.focus(); } else if (!ev.ctrlKey && !ev.metaKey && !ev.altKey) ev.stopPropagation(); }
    };
    ["pointerdown", "click", "dblclick", "wheel"].forEach(function (k) { host.addEventListener(k, function (ev) { ev.stopPropagation(); }); });
    host.addEventListener("keydown", function (ev) { if (ev.key !== "Escape") ev.stopPropagation(); });
    document.addEventListener("keydown", s.key, true);
    if (G.PORTAL.shell && G.PORTAL.shell.lang && G.PORTAL.shell.lang.root) { try { G.PORTAL.shell.lang.root(sr); } catch (x) {} }
    ST = s;
    draw(s, { x: 50, y: 50 }); return true;
  }
  function things(lend) { var ts = []; try { ts = can(lend) ? lend.things() || [] : []; } catch (e) { ts = []; } return ts.filter(function (t) { return t && t.id && t.from && (t.kpi || t.std); }); }
  // the menu of the charts to dive into; o: { done(), back }
  function menu(lend, o) {
    o = o || {}; var box = mk("div", "dvs-menu"), ts = things(lend);
    if (!ts.length) { box.appendChild(mk("p", "dvs-nonem", "Nothing to dive into here: add a chart of your figures.")); return box; }
    box.appendChild(mk("p", "dvs-hint", "Choose a chart, then click its marks to go deeper, again and again."));
    ts.forEach(function (t) { var b = btn("dvs-m", txt(t.name, 80) || "A chart"); b.setAttribute("data-id", t.id); if (t.name) b.setAttribute("translate", "no"); b.addEventListener("click", function (e) { e.stopPropagation(); if (o.done) o.done(); open(lend, t, { back: o.back }); }); box.appendChild(b); });
    return box;
  }
  // a double click on a chart dives into it where the spotlight does not take the gesture (Admin Control's Spotlight row off on that
  // surface: PORTAL.spotbox.takes); a page read; presented, a click moves the show on: the show's bar has the tool. `root`
  // stays while the page is drawn again (a view's own root): the second click of two is read from the click itself, since a first click
  // may draw the chart again under the pointer
  function watch(root, lend) {
    if (!root) return; root._dvL = lend || null; if (root._dvW) return; root._dvW = 1;
    root.addEventListener("click", function (ev) {
      var l = root._dvL, H = document.documentElement; if (ev.detail !== 2 || !l || !can(l) || G.PORTAL.presenting() || H.hasAttribute("data-ed")) return;
      if (G.PORTAL.spotbox && G.PORTAL.spotbox.takes(l.where === "slides" ? "slides" : "dashboards")) return;      // the double click is the spotlight's where it is on (plan step Y3, observation 158; WF5, decision 4870)
      if (ev.target && ev.target.closest && ev.target.closest("button, a, input, select, textarea, [contenteditable]")) return;
      var path = ev.composedPath ? ev.composedPath() : [ev.target], t = things(l).filter(function (x) { return x.node && path.indexOf(x.node) >= 0; })[0];
      if (t) { ev.preventDefault(); open(l, t, {}); }
    });
  }
  api.open = open; api.shut = shut; api.menu = menu; api.watch = watch; api.on = function () { return !!ST; }; api.count = function (lend) { return things(lend).length; };
  api.ICON = ["M12 3v12", "M7 10l5 5 5-5", "M5 19h14", "M8 21h8"];
  G.PORTAL.dive = api;
})();
