// The front page: the reader's documents, and the pages the shell gives no view of their own (a presentation's page of slides, its cover
// and closing, a section of one's own). Mounted by the shell into its own shadow root.
PORTAL.view("home", function (root, ctx) {
  var D = ctx.data("fp-data");
  var app = root.getElementById("app");

  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) {
      if (k === "cls") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k === "style") e.style.cssText = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) { var p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  var ARROW = ["M5 12h14", "M13 6l6 6-6 6"];
  // the filters a dashboard's starred view keeps (PORTAL.saved): its tile says so (step FX15)
  function saved(id) { return PORTAL.saved ? PORTAL.saved.get(id) : null; }

  // ---- one floating card for every chart mark: the one function's (PORTAL.kpiHost.card), for a mouse and the keys alone. A finger on a
  // tile's bar opens the document at once and no card flashes (the engines' audit, row 21; the owner: "Just open it")
  var card = PORTAL.kpiHost.card(root, { finger: false }), tipOn = card.on;

  // ---- a tile's small bars: the chart engine's small chart (PORTAL.smallChart, step EN11; the engines' audit, row 22, "Dashboard's colour"),
  // in what the dashboard of this key wears: the theme of the view it opens with, as the dashboard itself wears it
  var SM = PORTAL.smallChart;
  function dressed(node, k) { var w = keptOf(k), v = w && Array.isArray(w.views) && w.star ? w.views.filter(function (x) { return x && x.id === w.star; })[0] : null; SM.dress(node, (v || w || {}).th || ""); return node; }
  // ---- a figure that keeps moving: the tile's big number steps through several facts from the same data, each
  // counting up to its value. One fact at a time; the tiles change in turn, not together. All figures are real.
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, turns = [], again = [];
  // "€12.4M": the number runs, its signs and unit stay. What a figure is at each moment of its count is the pure rule
  // PORTAL.homeplan.count / .at (plan step U15, the owner's observation 129: every figure of a home tile, the tile's own or a block
  // added, counts up by this one rule); here only when: as it comes into view (a tile below the fold counts when it is scrolled to),
  // never for a reader who asked for reduced motion
  // Since plan step U15f (observation 138: "I still don't see them getting animated"; seen in the published copy: the count ran while
  // the page was still coming in, half of it in its first tenth of a second) a figure waits at zero until it has been in view for a moment
  // with the page shown (`hold`), then runs evenly for `ms` (PORTAL.homeplan.anim); a block whose Animate switch is off stands still
  var NOANIM = false;                                               // the block being drawn has its Animate switch off
  var MOVES = false;                                                // the block being drawn holds something Animate moves: a figure to count, slides to turn (observation 460)
  var HPL = PORTAL.homeplan, runIO = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (e) {
    var n = e.target; clearTimeout(n._runT); if (!e.isIntersecting) return;
    n._runT = setTimeout(function () { if (!n._run || !n.isConnected) return; if (document.visibilityState === "hidden") { document.addEventListener("visibilitychange", function again() { if (document.visibilityState === "hidden") return; document.removeEventListener("visibilitychange", again); runIO.unobserve(n); runIO.observe(n); }); return; }
      runIO.unobserve(n); var go = n._run; n._run = null; go(); }, n._hold || 0); }); }) : null;
  function runTo(el, to, still) {
    to = String(to); var c = HPL ? HPL.count(to) : null, A = HPL && HPL.anim ? HPL.anim({ t: "fig", anim: still || NOANIM ? 0 : 1 }, calm) : { counts: !calm, hold: 0, ms: 800 };
    el.textContent = to; el._run = null; el.removeAttribute("data-count"); if (c && c.end) MOVES = true;
    if (!c || !A.counts) return;
    el.textContent = HPL.at(c, 0); el.setAttribute("data-count", to); el._hold = A.hold;
    function go() { var t0 = null; function step(t) { if (el.getAttribute("data-count") !== to) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / A.ms); el.textContent = HPL.at(c, k); if (k < 1) requestAnimationFrame(step); } requestAnimationFrame(step); }
    if (runIO) { el._run = go; runIO.unobserve(el); runIO.observe(el); } else go();
  }
  // A turning block of one's own shows several figures at once; one at a time is lit and shown large above them with its full sentence,
  // and the light moves along. A fact is [value, sentence, short label]. The pool can hold more than stand under the big one: the slots
  // then page through it. The tile is a link, so the figures themselves are not buttons.
  function vis(kids) { return h("div", { cls: "door-vis" }, kids); }     // the one small visual of a tile: the same height in every tile
  // Which figure comes next and how many stand under the big one is the one pure rule PORTAL.homeplan.turning (plan step U15b, the owner's
  // observation 130): every figure kept, up to six under the big one; `fixed`: its Animate switch off or reduced motion, nothing turns
  var TRN = HPL && HPL.turning;
  function rotating(pool, fixed) {
    pool = pool.filter(Boolean); var per = TRN ? TRN.per(pool.length, true) : 4;
    pool = pool.slice(0, TRN ? TRN.pool(pool.length, per, true) : Math.max(per, Math.floor(pool.length / per) * per));     // whole pages
    var still = NOANIM, b = h("b"), cap = h("span"), fig = h("div", { cls: "figure turning" }, [b, cap]), at = 0, page = 0, pages = Math.ceil(pool.length / per);
    var strip = h("div", { cls: "kp", style: "--n:" + per }), marks = h("i", { cls: "kp-pages", "aria-hidden": "true" }, pages > 1 ? pool.slice(0, pages).map(function () { return h("i"); }) : []);
    function fill() {                                               // the five KPIs of this page, each counting up
      strip.textContent = "";
      pool.slice(page * per, page * per + per).forEach(function (f) {
        var v = h("b"); strip.appendChild(h("div", { cls: "kp-i", title: f[1] }, [v, h("small", { text: f[2] })])); runTo(v, f[0], still);      // the figure and its name: no icon (the owner removed them, they repeated)
      });
      strip.classList.remove("flip"); void strip.offsetWidth; strip.classList.add("flip");
      Array.prototype.forEach.call(marks.children, function (d, j) { d.className = j === page ? "on" : ""; });
    }
    function show() {
      var f = pool[page * per + at];
      fig.classList.remove("in"); void fig.offsetWidth; fig.classList.add("in");
      runTo(b, f[0], still); cap.textContent = f[1];
      Array.prototype.forEach.call(strip.children, function (d, j) { d.classList.toggle("on", j === at); });
    }
    fill(); show(); again.push(function () { page = 0; at = 0; fill(); show(); });      // (plan step PF8) a return that finds the home as it was starts its figures over, as a drawing did
    if (!calm && !fixed && pool.length > 1) turns.push(function () {
      if (!PORTAL.endless.sees(strip) && !PORTAL.endless.sees(fig)) return;      // a tile out of view keeps its figure until it is back (step SP4)
      if (TRN) { var nx = TRN.next({ page: page, at: at }, pool.length, per), turned = nx.page !== page; page = nx.page; at = nx.at; if (turned) fill(); }
      else { at++; if (at >= Math.min(per, pool.length - page * per)) { at = 0; if (pages > 1) { page = (page + 1) % pages; fill(); } } }
      show();
    });
    return h("div", { cls: "kp-wrap" }, [fig, strip, marks]);
  }
  var beat = 0, beatT = 0;
  // one tile moves on each second, so each tile moves on about every 4. (plan step PF7) The beat runs only while the home shows: it stops
  // itself on any other page (no timer of the home runs there, the deep review's P12) and is started again as the home is shown
  function beatOn() {
    if (beatT || !turns.length) return;
    beatT = setInterval(function () {
      if (!turns.length || !ctx.active() || root.host.hidden) { clearInterval(beatT); beatT = 0; return; }
      if (document.hidden || root.host.hasAttribute("data-present")) return;
      turns[TRN ? TRN.beat(beat++, turns.length) : beat++ % turns.length]();
    }, TRN ? TRN.BEAT : 1000);
  }
  function count(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

  // ---- the sections: the reader's own alone. The workspace writes them into the block sx-data as it lays the folders (templates/workspace.js);
  // a downloaded file carries the folders it was saved with there. A section of one's own is a folder of the home, and at its own
  // address the page of the slides that stand in it (`section`, below).
  var SX = {}; try { SX = ctx.data("sx-data") || {}; } catch (e) { SX = {}; }
  var SEC_IC = ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M13 13h7v7h-7z"];
  var SECTIONS = (SX.sections || []).map(function (x) { return { id: x.id, name: x.name, ask: x.ask || "" }; });

  // ---- pages
  // The front page's band (the owner, 8 December 2026: "the hero section has to be fixed"): by default three things in a row, the logo
  // on the left, a text, and on the right the house's mark; nothing turns in it. Its own pencil, shown at its top right while the pointer
  // is over it (on a touch screen once the band is tapped; also the top pencil's way in while arranging, `#fa-band-pen`), opens it on THE
  // SLIDE'S EDITING SCREEN (observation 458; the owner, 21 December 2026: "It should use the same engine that is used by slides, and
  // dashboards. I don't want a separate right sidebar for each capability"; chosen "Band on the slide engine" and "Like slides"): its
  // texts, pictures, icons and lines are the canvas's own things, typed, moved, sized, lined up and dressed there with every card a
  // slide's thing has, its ground set by the editing screen's own fill rows, its height by its card and its foot. The band's own panel,
  // kit, tools, menu, keys and frames that stood here since steps N10 and U15c are deleted from the codebase. What stands here is the
  // band as it is read: a band never arranged in its row (logo, line, name, picture), a band of things drawn by the canvas's one
  // renderer on a stage of the width it was designed at, scaled to the band; on a phone its compact row. By default the app's own logo
  // on the left and its mark on the right (fp-data.band). The record is the shell's (PORTAL.shell.hero: values only, `v: 2` once it
  // holds things), carried in this page's block as `hero`; a band arranged before is carried into the new form as the app reads it
  // (templates/shell/themes.js `heroCarry`), and read here by the same pure rule where that has not happened (a file's own block).
  var HERO = PORTAL.shell.hero || null, heroCar = null;
  var BACK = ["M4 12a8 8 0 1 0 2.6-5.9", "M4 4v5h5"];
  var PEN = ["M4 20h4L19 9l-4-4L4 16z", "M13.5 6.5l4 4"], HERO_H = 124, DARK = "#101418", WHITE = "#ffffff";
  function heroOff() { return !!(D.hero && D.hero.off); }
  function heroCan() { return !!HERO && HERO.can() && onHome() && PORTAL.late.comes("shell-editor"); }      // also while the band is hidden: its pencil shows it again (step N5)
  function inkOn(hex) { return heroInk([hex]); }
  // white or dark words: whichever is read better on every colour of the ground (one colour, or each stop of its gradient)
  // (the one rule of the band, PORTAL.filelook: the front page and every dashboard file ask it, plan step U11)
  function heroInk(cs) { return PORTAL.filelook.ink(cs); }
  function hx(v) { v = String(v || "").trim(); if (/^#[0-9a-f]{3}$/i.test(v)) v = "#" + v.slice(1).split("").map(function (c) { return c + c; }).join(""); return /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : ""; }
  // the house's ground: its deep colour and its brand colour, as the page wears them now
  // (step DT2: a band that follows its theme's Basics stands on that theme's dark shade, which the shell writes into this page's
  // block as `wear`; a band that sets its own, and the built-in look's, on the house's as before)
  function heroHouse() {
    var cs = getComputedStyle(document.documentElement), co = PORTAL.company.colours || {}, W = D.wear || {};
    var d = hx(W.deep) || hx(cs.getPropertyValue("--brand-deep")) || hx(co.deep) || DARK, b = (hx(W.deep) && hx(W.brand)) || hx(cs.getPropertyValue("--brand")) || hx(co.brand) || d;
    return { deep: d, brand: b };
  }
  function heroBg(r) { return PORTAL.filelook.ground(r, heroHouse().deep); }
  function heroCols(r) { return PORTAL.filelook.cols(r, heroHouse().deep); }
  function heroLook(el, r) {
    if (!el) return;
    var own = heroBg(r), ink = own ? heroInk(heroCols(r)) : "";
    el.classList.toggle("own", !!own); el.classList.toggle("lite", !!own && ink !== WHITE);
    if (own) { el.style.setProperty("--hero-bg", own); el.style.setProperty("--hero-ink", ink); } else { el.style.removeProperty("--hero-bg"); el.style.removeProperty("--hero-ink"); }
    el.style.background = !own && hx((D.wear || {}).deep) ? hx(D.wear.deep) : "";      // the ground of the theme it follows (step DT2)
  }
  var IC_ = PORTAL.icons || null, STAR = ["M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"];
  // what the house gives a band that names none of its own (the shell's rule where the app runs; a file reads its own block)
  function heroGiven() { return PORTAL.filelook.given(D, { product: PORTAL.company.product, face: String((((PORTAL.theme || {}).fonts || {}).title || {}).family || "") }); }
  // the band's record as it is read: a band arranged before the canvas's things (its own objects, or places of its own) is read into
  // them by the one pure rule, nothing lost, where the shell has not carried it yet
  function heroRec() {
    var r = D.hero || {}; if (r.v === 2 || !(Array.isArray(r.objs) || (r.lay && +r.lay.w0 > 0))) return r;
    var key = JSON.stringify(r); if (!heroCar || heroCar.key !== key) { var c = PORTAL.filelook.carry(r, heroGiven()); heroCar = { key: key, rec: HERO ? HERO.clean(c) : c }; }
    return heroCar.rec;
  }
  // the files the house gives the band's logo boxes: the company's logo, and the house's picture or mark (drawn as a picture)
  function heroFiles(G) {
    var mk = G.art || ""; if (!mk && D.mark) { try { mk = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(/xmlns=/.test(D.mark) ? D.mark : D.mark.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"')))); } catch (e) { mk = ""; } }
    return { logo: G.logo || "", logos: [G.logo || "", mk] };      // a logo box of the band names them by their place: 0 the company's logo, 1 the house's picture or mark
  }
  function heroPaint() {                                             // the band drawn again where it stands (shown, or gone when it is switched off)
    var old = root.querySelector("header.brand.front"), show = !heroOff();
    if (old && show) old.parentNode.replaceChild(band(), old);
    else if (old) old.remove(); else if (show && onHome()) { render(true); return; }
    PORTAL.shell.refreshEdit();
  }
  // the band's pencil: the slide's editing screen opens on the band (templates/editor/, `mode: "hero"`), by the shell's one opener
  // (PORTAL.shell.hero.open, step DT2: the band is the default theme's, the one this page wears, and what is changed is saved into that
  // theme). A band never arranged is read as it stands on a computer (its logo, name and picture measured where the row puts them) and
  // becomes things there; nothing is kept until something is changed. What the screen keeps is told here (`took`); Back and Done draw
  // the band again
  function heroStart() {
    if (!heroCan()) return; if (arr) frEnd(false);
    var r = heroRec(), el = root.querySelector("header.brand.front"), wide = !(window.matchMedia && window.matchMedia("(max-width:640px)").matches);
    HERO.open({ at: r.v !== 2 && el && wide && !el.classList.contains("free") ? heroMeasure(el) : null,
      took: function (c) { if (Object.keys(c).length) D.hero = c; else delete D.hero; }, back: function () { heroPaint(); } });
  }
  // the band as it is laid out in a row, read as places and sizes: the arrangement a band never arranged becomes things from
  function heroMeasure(el) {
    var R = el.getBoundingClientRect(); if (!R.width) return null;
    var W = R.width, out = { w0: Math.round(W) }, H = (D.hero && D.hero.h) || HERO_H, k = function (v) { return Math.round(v * 10) / 10; };
    function box(n) { var b = n.getBoundingClientRect(); return { x: k(b.left - R.left), y: k(b.top - R.top), w: k(b.width), h: k(b.height) }; }
    var lg = el.querySelector(".hero-logo > :first-child"), tx = el.querySelector("#hero-text"), ar = el.querySelector(".hero-art > :first-child");
    if (lg && lg.getBoundingClientRect().width) out.logo = box(lg);
    if (ar && ar.getBoundingClientRect().width) out.art = box(ar);
    if (tx) { var rg = document.createRange(); rg.selectNodeContents(tx); var t = rg.getBoundingClientRect(), b = tx.getBoundingClientRect(), fs = parseFloat(getComputedStyle(tx).fontSize) || 28;
      out.text = { x: k((t.width ? t.left : b.left) - R.left), y: k(Math.max(0, Math.min(H - fs, b.top - R.top))), w: k(Math.max(120, Math.min(W, (t.width || b.width) + 12))), s: k(fs) }; }
    return out;
  }
  // a logo that moves is a picture of the band's own (step FX28): a browser keeps one picture for every place that names the same data, and
  // once another of them has gone (the band drawn small in a theme's Basics) its movement sleeps here too. The same data named otherwise
  // (`for=band`, a parameter no picture reads) is not shared
  function heroOwn(el) {
    PORTAL.late.ask("shell-logostill", function () {      // whether a logo moves is said by a script that may still be coming (step HF10)
      Array.prototype.forEach.call(el.querySelectorAll("img"), function (i) { if (PORTAL.logoStill && PORTAL.logoStill.moves(i.src) && i.src.indexOf(";for=band;") < 0) i.src = i.src.replace(";base64,", ";for=band;base64,"); });
    });
  }
  function band() {
    var r = heroRec(), G = heroGiven();
    // what it shows is the band's one rule (PORTAL.filelook.band), the same a dashboard's file asks (plan step U11)
    var BV = PORTAL.filelook.band(r, G, { kind: "home" });
    var H = r.h || HERO_H, el;
    // on a phone (observation 356, step PHN4; chosen "Compact band") an arranged band is read in its row too, from the band's own logo,
    // name and picture (PORTAL.filelook.band always answers them, a band of things by their roles), so it is compact
    var phoneBand = !!(window.matchMedia && window.matchMedia("(max-width:640px)").matches);
    if (r.v !== 2 || phoneBand) {                                    // a band never arranged: in a row, as it always was (and so measured once its pencil opens)
      var logo = BV.logo ? h("img", { cls: "brand-logo", src: BV.logo.src, alt: BV.logo.name || PORTAL.company.name, draggable: "false" }) : null;
      var h1 = h("h1", { cls: BV.text.length > 48 ? "long" : "", id: "hero-text", text: BV.text }); if (BV.own) h1.setAttribute("translate", "no");
      if (BV.face) h1.style.fontFamily = '"' + String(BV.face).replace(/["\\;<>]/g, "") + '",var(--font-title)';      // the band's Title font: its own, else that of the theme it follows (step DT2, observation 464)
      var A = BV.art, art = !A ? null : A.icon ? (IC_ ? h("span", { cls: "hero-icon", id: "hero-icon", role: "img", "aria-label": IC_.label(A.icon.ic) }, [IC_.node(IC_.settings(A.icon))]) : null)
        : A.pic && !A.mark ? h("img", { cls: "hero-pic", src: A.pic, alt: "", draggable: "false" }) : A.pic ? h("img", { cls: "hero-pic hero-mark", id: "hero-mark", src: A.pic, alt: "", draggable: "false" }) : null;
      if (A && A.mark && !A.pic) { art = h("span", { cls: "mark-box" }); art.innerHTML = D.mark; }
      el = h("header", { cls: "brand front" });
      el.appendChild(logo ? h("span", { cls: "hero-part hero-logo" }, [logo]) : h("span", { hidden: "" })); if (logo) el.appendChild(h("span", { cls: "divider", "aria-hidden": "true" }));
      el.appendChild(h("div", { cls: "titles" }, [h1])); if (art) el.appendChild(h("span", { cls: "hero-part hero-art" }, [art]));
      if (r.h && !phoneBand) el.style.height = r.h + "px";      // a phone's compact row keeps its own height (step PHN4); the kept height stays on the record
    } else {
      // a band of things (observation 458): drawn by the canvas's one renderer on a stage of the width it was designed at, in the app's
      // own colours; a word, an icon and a line with no colour of their own read white on a dark band (the band's one rule of its ink);
      // a word with no font of its own wears the band's (its name the Title font, every other the Reading font: observation 464)
      var w0 = +r.w0 || 1200, C = PORTAL.canvas, st = h("div", { cls: "hero-stage" }), dark = heroInk(heroBg(r) ? heroCols(r) : [heroHouse().deep]) === WHITE;
      el = h("header", { cls: "brand front free" });
      st.style.width = w0 + "px"; st.style.height = H + "px"; el.style.aspectRatio = w0 + " / " + H;
      if (C && C.draw) C.draw(st, PORTAL.filelook.faced(r, G).filter(function (q) { return !q.hide; }), { px: PORTAL.filelook.PX, colours: PORTAL.company.colours, files: heroFiles(G), ground: dark ? DARK : WHITE });
      Object.keys(r.roles || {}).forEach(function (k) { var n = st.querySelector('[data-cv="' + r.roles[k] + '"]'); if (n) { n.setAttribute("data-role", k); if (k === "name") n.id = "hero-text"; } });      // the thing that is the logo, the name, the picture's place
      el.appendChild(st); heroScale(el, st, w0);
    }
    heroOwn(el);
    if (heroCan() && !arr) {                                         // its own pencil, at its top right while the pointer is over it (observation 70)
      var pen = h("button", { type: "button", cls: "hero-pen", id: "hero-pen", title: "Change the band", "aria-label": "Change the band" }, [icon(PEN)]);
      pen.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); heroStart(); });
      el.appendChild(pen);
      // on a touch screen the pencil stands away until the band is tapped, then shows quietly for a few seconds (observation 368 (e): "Only
      // when the user clicks on the hero section, show that change button quietly")
      var penT = 0;
      el.addEventListener("click", function (e) { if (e.target === pen || pen.contains(e.target)) return; el.classList.add("pen-on"); clearTimeout(penT); penT = setTimeout(function () { el.classList.remove("pen-on"); }, 4000); });
    }
    heroLook(el, r);
    return el;
  }
  // the same arrangement at every width: the band's things stand on a stage of the width they were designed at, scaled to the band
  var heroRO = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { var st = e.target.querySelector(":scope > .hero-stage"), w0 = +(st && st.getAttribute("data-w0")); if (st && w0) st.style.transform = "scale(" + (e.target.clientWidth / w0) + ")"; }); }) : null;
  function heroScale(el, st, w0) { st.setAttribute("data-w0", String(w0)); if (heroRO) heroRO.observe(el); }
  // ---- Your documents (piece 3 of the studio). The front page is the user's documents: every presentation and dashboard
  // as a large tile with a live preview, newest first, with a search, a filter by kind and the folders. Which documents
  // there are, their kind, folder and time are the shell's to say (PORTAL.shell.documents); each is drawn by what it holds. The band
  // on top stays. Nothing is kept here but what shows (search, kind, folder: this visit).
  var DV = { q: "", kind: "all", folder: "" };
  try { var dv0 = JSON.parse(sessionStorage.getItem("portal.docs-view") || "{}"); if (dv0 && typeof dv0 === "object") { DV.kind = /^(all|dashboard|presentation|data)$/.test(dv0.kind) ? dv0.kind : "all"; DV.folder = typeof dv0.folder === "string" ? dv0.folder : ""; DV.q = typeof dv0.q === "string" ? dv0.q.slice(0, 80) : ""; if (dv0.src && typeof dv0.src.f === "string" && Array.isArray(dv0.src.had)) DV.src = dv0.src; } } catch (e) {}
  // DV.src: New data source pressed inside a folder of data sources: that folder and the sources there were (step HO2)
  function dvKeep() { try { sessionStorage.setItem("portal.docs-view", JSON.stringify(DV)); } catch (e) {} }
  var KIND_IC = { dashboard: ["M4 4h7v9H4z", "M13 4h7v5h-7z", "M13 11h7v9h-7z", "M4 15h7v5H4z"], presentation: ["M3 4h18v12H3z", "M12 16v4", "M8 20h8", "M7 12l3-3 2 2 4-4"],
    data: ["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6", "M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"] };      // a data source (step DA3b1): the drawing the New menu's line Data Factory has
  var KIND_NAME = { dashboard: "Dashboard", presentation: "Presentation", data: "Data source" };
  function keptOf(k) { var all = {}; try { all = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}; } catch (e) {} return all[k] || (D.kpis || {})[k] || null; }      // a dashboard's arrangement as it is kept
  function itemsOf(k) {                                             // what stands on a dashboard of sent tiles: the view it opens with
    var w = keptOf(k); if (!w) return [];
    if (Array.isArray(w)) return w; if (Array.isArray(w.inbox)) return w.inbox;
    if (Array.isArray(w.views)) { var v = w.views.filter(function (x) { return x && x.id === w.star; })[0] || w.views[0]; return v && Array.isArray(v.items) ? v.items : []; }
    return [];
  }
  // the tiles of a dashboard in the order they are read: the view it opens with, tab by tab; one of the standard set by what it draws. None
  // of its own: as its page makes them, from its columns alone (step FX29)
  function tilesOf(page) {
    var std = {}, P = PORTAL.shell.pages, made = P.opens ? P.opens(page) : [], its = itemsOf("page-" + page), w = keptOf("page-" + page), v = w && Array.isArray(w.views) ? w.views.filter(function (x) { return x && x.id === w.star; })[0] || w.views[0] : null, tabs = [""].concat(v && Array.isArray(v.tabs) ? v.tabs : []);
    made.forEach(function (x) { std[x.id] = x.kpi; });
    if (!its.length) return made.map(function (x) { return x.kpi; });
    return its.map(function (it, i) { var t = tabs.indexOf((it && it.tab) || ""); return [t < 0 ? tabs.length : t, i, it]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })
      .map(function (x) { var it = x[2] || {}; return it.type || !std[it.id] ? it : std[it.id]; });
  }
  function when(d) {                                                // a short line under the tile: when it was opened or made
    var t = d.when; if (!t) return "";
    var dt = new Date(t), now = new Date(), day = dt.toDateString() === now.toDateString(), yd = new Date(now.getTime() - 864e5).toDateString() === dt.toDateString();
    var at = day ? "today" : yd ? "yesterday" : dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: dt.getFullYear() === now.getFullYear() ? undefined : "numeric" }).replace("Sept", "Sep");      // the app's own short months, which its words are in every language
    return (d.opened && d.opened >= (d.made || "") ? "Opened " : "Made ") + at;
  }
  function kindChip(k) { return h("span", { cls: "doc-kind " + k, title: KIND_NAME[k] }, [icon(KIND_IC[k]), KIND_NAME[k]]); }
  // the live preview of a document of the user's own
  function ownCard(d) {
    function big(t) { var b = h("b"); runTo(b, t); return b; }      // its figure counts up by the one rule, as every figure of the home (observation 460)
    function own(n, top) { return PORTAL.shell.lang.own(n, function () { return { has: function (s) { return top.some(function (x) { return x[0] === s; }); } }; }); }      // a member's name stands as the person wrote it (step FX26)
    function fig(b, t) { return h("div", { cls: "doc-fig" }, [b, h("span", { text: t, title: t })]); }      // its line on one line, the whole of it on hover (step HO1)
    if (d.deck && !d.slide) return [fig(h("b", { text: "0" }), "slides"), vis([h("p", { cls: "vis-wait", text: "Open it and make its first slide." })])];      // a presentation with no slide left (plan step S12b)
    if (d.slide) {                                                  // its first slide, drawn from its canvas in the theme it wears (step S10a)
      var SL = PORTAL.shell.slides, its = SL && SL.canvas ? (SL.canvas(d.slide).objs || []).length : 0, frame = h("div", { cls: "doc-slide", "aria-hidden": "true", translate: "no" }), mi0 = SL && SL.mini ? SL.mini(d.slide, 266, { fluid: true }) : null;
      if (mi0) frame.appendChild(mi0);
      if (d.deck) return [fig(big(String(d.count)), d.count === 1 ? "slide" : "slides"), frame];      // a presentation: how many slides, and its first one drawn small
      return [fig(big(String(its)), its === 1 ? "component on its first slide" : "components on its first slide"), frame];
    }
    if (d.page) {
      var P = PORTAL.shell.pages, dd = P && P.data(d.page);
      if (dd && !(dd.cols && dd.cols.length)) {                    // an empty dashboard (step OL-SD): no figures of its own, so how many tiles it holds and where they come from
        var mi = itemsOf("page-" + d.page), drawnOn = {}; mi.forEach(function (it) { if (it && it.from) drawnOn[it.from] = 1; });
        var names = Object.keys(drawnOn).map(function (k) { return PORTAL.shell.title(k) || k; }).filter(Boolean);
        return [fig(big(String(mi.length)), mi.length === 1 ? "tile" : "tiles"),
          vis([h("p", { cls: names.length ? "vis-cap" : "vis-wait", text: names.length ? "From " + names.slice(0, 4).join(" · ") : "No tiles yet." })])];
      }
      if (!dd || !dd.rows) return [h("p", { cls: "vis-wait", text: "Its data is kept in this browser." })];
      // the figure its dashboard shows first (PORTAL.homeplan.lead over the tiles of the view it opens with, step FX29), its total and its
      // top three (step DA3p2b, the owner's DA3p2b-1 "Keep a small summary"): one rule (PORTAL.sources.brief), from its rows where they are
      // in, else from the summary kept beside its source's head, so no row is read as the app opens. The three are named by the first
      // grouping whose values are few and repeat, else they are its months. A source kept before the summary, or before it held each
      // figure, and not read yet in this visit says its rows counted and its file
      var B = P.brief ? P.brief(d.page) : null;
      if (!B || !B.figs) { var nr = B ? B.rows : PORTAL.sources ? PORTAL.sources.rowsOf(dd) : 0; return [fig(big(count(nr)), (nr === 1 ? "row" : "rows") + (d.file ? " from " + d.file : ""))]; }
      var fmt = function (v) { return Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(1) + "M" : Math.abs(v) >= 1e4 ? Math.round(v / 1e3) + "k" : PORTAL.exact.plain(v); };
      var k = PORTAL.homeplan.lead(tilesOf(d.page), B.figs), F = B.figs[k] || B.figs.rows, from = (B.rows === 1 ? " row" : " rows") + (d.file ? " from " + d.file : "");
      return [k === "rows" ? fig(big(count(B.rows)), from.slice(1)) : fig(big(fmt(F.total)), F.label + ", " + count(B.rows) + from),
        !F.top.length ? null : dressed(vis([B.by === "month" ? SM.columns(F.top.map(function (x) { return [PORTAL.kpiHost.monYear(x[0]), x[1]]; }), { fmt: fmt, on: tipOn, ends: true, last: true }) : own(SM.bars(F.top, { fmt: fmt, lab: "46%", on: tipOn }), F.top)]), "page-" + d.page)];
    }
    return [];
  }
  // an icon of the one picker for a document (step S11c; plan step U14, the owner's observation 119): this browser's (`portal.docicons`, a
  // part of the workspace by its name), never in a downloaded file (step SF1). What stands is the one
  // rule PORTAL.docicon.of (templates/docicon.js): the icon chosen, else the default (its kind's, a section's own on its page); "As it was" gives
  // the default back. Asked on the tile (on the home and in a folder), the folder's head, the page's head and a document put away.
  var DOCIC = "portal.docicons", DI = PORTAL.docicon;
  function docIcons() {
    var raw = null; if (!document.documentElement.hasAttribute("data-file")) try { raw = JSON.parse(localStorage.getItem(DOCIC) || "null"); } catch (e) { raw = null; }
    return DI && IC_ ? DI.clean(raw, IC_.rec) : {};
  }
  function docIconSet(key, r) {
    var all = DI ? DI.set(docIcons(), key, r) : {};
    try { if (Object.keys(all).length) localStorage.setItem(DOCIC, JSON.stringify(all)); else localStorage.removeItem(DOCIC); } catch (e) {}
    if (PORTAL.shell.trail) PORTAL.shell.trail(r ? "A document's icon chosen" : "A document's icon as it was", "home");
    if (PORTAL.shell.crumbIcon) PORTAL.shell.crumbIcon();
  }
  function docIc(key, def, within) { var o = DI ? DI.of(docIcons(), key, def) : { def: def }; return o.own && IC_ ? IC_.node(IC_.settings(o.own), within ? { within: within } : {}) : icon(o.def || def); }
  function docIconPick(key, from, then) {                            // the app's one icon picker, on the icon chosen or the default
    var mine = docIcons()[key]; if (!IC_ || !IC_.open) return;
    IC_.open({ value: mine ? IC_.settings(mine) : null, title: "Change icon", from: from }).then(function (st) { var r = st && IC_.keep(st); if (r) { docIconSet(key, r); then(); } });
  }
  function docIcCan(d) { return !!(IC_ && IC_.open && DI && !document.documentElement.hasAttribute("data-file") && !(PORTAL.shell.viewer && PORTAL.shell.viewer()) && d && d.key); }
  function badgeOf(d, ic) {
    var own = !!docIcons()[d.key], b = h("span", { cls: "badge" + (own ? " own-ic" : ""), "data-icon": own ? docIcons()[d.key].ic : "" }, [docIc(d.key, ic, ".doc-cell")]);
    if (docIcCan(d)) {                                                // a click on the icon changes it (observation 119); the tile is not opened
      b.classList.add("ic-pick"); b.setAttribute("role", "button"); b.setAttribute("tabindex", "0"); b.setAttribute("aria-label", "Change icon"); b.title = "Change icon";
      var go = function (e) { e.preventDefault(); e.stopPropagation(); docIconPick(d.key, b, function () { render(true); }); };
      b.addEventListener("click", go); b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") go(e); });
    }
    return b;
  }
  // the home's row as one row (plan step U14; since U16 the app's one helper for every row, PORTAL.rowfit, asks the one rule
  // PORTAL.barplan.fit): each control measured with its words and with its icon alone; a control drawn as its icon keeps its words for a
  // screen reader and on hover
  // what was just done on the home, said at the foot with its way back (no pop-up: "Archived · Undo", "Moved to Recently deleted ·
  // Undo"), by the one maker of messages (PORTAL.said, step EN9); it goes with the home
  function homeSay(text, undo) { PORTAL.said.say(text, { undo: undo ? function () { undo(); render(true); } : false, here: true, as: "home" }); render(true); }
  function homeAway(text, key) { homeSay(text, function () { PORTAL.shell.shelf.restore(key); }); }
  // a menu of the home: the one menu (PORTAL.menu, step EN2), by its key; a press on the key that opened it shuts it (observation 371)
  var HM = null; function shutMenu() { if (HM) HM.shut(); }
  function homeMenu(btn, rows, o) { return HM = PORTAL.menu.open(Object.assign({ by: btn, host: root, side: "end", cls: "doc-menu", line: "doc-mi", rows: rows }, o || {})); }
  // the "more" menu of a tile: open it, or put it in a folder
  function moreMenu(btn, d, folders) {
    var DOC = PORTAL.shell.documents, op = { href: d.href, ic: ARROW, t: "Open" }, rows = [op];
    // a data source's tile (step DA3b1): Open, Copy… (step DA4i), Bring back on an older one, and Remove with its second click, as
    // PORTAL.sources.menu says them; the acts are the shell's (PORTAL.shell.pages.factory, pages.copy); then the folders, as on every tile
    // (step HO2). Nothing else: a source is not renamed or put away here
    if (d.src) {
      PORTAL.sources.menu(d.src, d.may).forEach(function (a) {
        if (a.id === "open") return;
        rows.push({ k: a.id, bad: a.id === "remove", ic: a.id === "remove" ? FR_IC.bin : a.id === "copy" ? ["M9 9h11v11H9z", "M5 15H4V4h11v1"] : a.id === "versions" ? FR_IC.clock : ["M3 12a9 9 0 1 0 3-6.7", "M3 4v5h5"], t: a.name, title: a.title || null, fn: function () {
          if (a.id === "copy") { PORTAL.shell.pages.copy(d.src.id); return; }
          if (a.id === "versions") { PORTAL.shell.pages.versions(d.src.id); return; }
          var F = PORTAL.shell.pages.factory();
          if (a.id === "remove") { F.remove(d.src.id, function (key) { if (key) homeAway("Moved to Recently deleted", key); else render(true); }); } else if (F.back(d.src.id)) render(true);
        } });
      });
      intoRows(); homeMenu(btn, rows); return;
    }
    if (d.deck && d.slide && PORTAL.shell.decks)                      // a presentation of several slides: presented from its first slide
      rows.push({ k: "present", ic: ["M4 5h16v11H4z", "M12 16v4", "M8 20h8"], t: "Present", fn: function () { location.hash = "#slide-" + d.slide; setTimeout(function () { PORTAL.shell.decks.present(d.slide); }, 450); } });
    // its name, typed in place on the tile for a presentation and a dashboard of one's own (step EN4, observation 459: "Type in place"; a
    // dashboard too)
    if (DOC.name && d.own && (d.deck || d.slide || d.page)) {
      rows.push({ k: "rename", ic: ["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4"], t: "Rename…", fn: function () { docRen(btn.closest(".doc-cell"), d); } });
    }
    if (d.own && d.deck && dkFrom(d.deck))
      rows.push({ k: "about", ic: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 11v5", "M12 8h.01"], t: "About this presentation", fn: function () { PORTAL.shell.decks.about(d.deck); } });
    // Copy: the same dashboard under a new name (step CD1, the point F197); single tiles are picked in New dashboard, From an existing dashboard
    if (d.kind === "dashboard" && /^page-/.test(d.key) && PORTAL.shell.pages && PORTAL.shell.pages.can() && PORTAL.shell.pages.twin) rows.push({ k: "copy", ic: ["M9 9h11v11H9z", "M5 15H4V4h11v1"], t: "Copy", fn: function () { PORTAL.shell.pages.twin(d.key); } });
    if (docIcCan(d)) {                                                // the tile's icon, chosen in the one icon picker (step S11c; U14: "Change icon…", "As it was")
      rows.push({ k: "icon", ic: STAR, t: "Change icon…", fn: function () { docIconPick(d.key, btn, function () { render(true); }); } });
      if (docIcons()[d.key]) rows.push({ k: "icon-back", ic: BACK, t: "As it was", fn: function () { docIconSet(d.key, null); render(true); } });
    }
    // Archive and Delete (the owner's observation 28e): put away for as long as one likes, or to Recently deleted for seven days; with no
    // pop-up, the line under the tools says it and offers Undo
    var SH = PORTAL.shell.shelf;
    if (docDelCan(d)) {      // a presentation (round step R2), a dashboard of one's own (CS1, observation 399)
      if (d.own && (d.deck || d.slide))                               // Archive as before (observation 399 widened Delete alone)
        rows.push({ k: "archive", ic: ["M3 5h18v4H3z", "M5 9v10h14V9", "M10 13h4"], t: "Archive", fn: function () { if (SH.archive(d.key)) homeAway("Archived", d.key); } });
      rows.push({ k: "delete", bad: true, ic: FR_IC.bin, t: "Delete", fn: function () { docDel(d); } });
    }
    intoRows(); homeMenu(btn, rows);
    function intoRows() { rows.push({ head: "Folder", cls: "doc-mh" }); [{ id: "", name: "No folder" }].concat(folders).forEach(function (f) {
      var on = (d.folder || "") === f.id;                             // a folder inside a folder stands under it (step N9)
      rows.push({ role: "menuitemradio", on: on, at: { "data-folder": f.id }, ic: f.id ? ["M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"] : ["M5 12h14"], t: f.name, own: !!f.id, pad: f.depth ? 10 + 14 * f.depth : 0, fn: function () { if (!on) { DOC.move(d.key, f.id); render(true); } } });
    }); }
  }
  // a document as a line of the list or as a small tile (step HO1, observation 487): its icon and its name, in the list its kind and when
  // besides (a data source: what its line says); nothing moves, no figure, no bars, no picture. A small tile says its kind by its icon; where
  // the reader chose another icon, the kind's own drawing stands small after the name. The same link, name and three dots as a big tile, so
  // opening, renaming, filing by a drag, arranging and the keys are the same code
  function slimTile(d, fname) {
    var list = FR.view === "list", nm0 = frName(d), own = !d.src && !!docIcons()[d.key], said = d.src ? d.src.meta : when(d);
    return h("a", { cls: "doc own cd " + (list ? "cd-row doc-line" : "doc-mini") + (d.src ? " doc-sl" : ""), href: d.href, "data-doc": d.key }, [
      h("div", { cls: "door-head" }, [d.src ? h("span", { cls: "badge" }, [icon(KIND_IC.data)]) : badgeOf(d, KIND_IC[d.kind]), PORTAL.shell.lang.named(h("h2", { cls: "cd-n", text: nm0, title: nm0 }), nm0),
        list ? (fname ? h("span", { cls: "doc-in", translate: "no", text: fname, title: fname }) : null) : own ? h("span", { cls: "doc-kg", title: KIND_NAME[d.kind], role: "img", "aria-label": KIND_NAME[d.kind] }, [icon(KIND_IC[d.kind])]) : h("span", { cls: "doc-sr", text: KIND_NAME[d.kind] })]),
      list ? kindChip(d.kind) : null, list ? PORTAL.shell.lang.named(h("span", { cls: "doc-when", text: said, title: said }), d.src ? d.src.file : "") : null]);
  }
  function docTile(d, folders, can, fname) {
    var tile;
    if (FR.view) tile = slimTile(d, fname);
    else {
      var keeps = !!d.page && !d.src && !!saved(d.key);               // it opens with the filters its view keeps (step FX15)
      tile = h("a", { cls: "doc own cd", href: d.href, "data-doc": d.key }, [
        h("div", { cls: "door-head" + (keeps ? " dh-two" : "") }, [d.src ? h("span", { cls: "badge" }, [icon(KIND_IC.data)]) : badgeOf(d, KIND_IC[d.kind]), PORTAL.shell.lang.named(h("h2", { cls: "cd-n", text: frName(d), title: frName(d) }), frName(d)), d.own ? h("span", { cls: "pill ready", text: "Yours" }) : null,
          keeps ? h("span", { cls: "pill ready filt", text: "Saved filters", title: "This dashboard opens with the filters you saved on it" }) : null]),
        // a data source (step DA3b1): its line and, where it follows a folder or a drive, that line, as its record says them
        // and since step DA5b, where checks are kept, its health ("All checks pass", "2 checks found something" in the house's amber)
        d.src ? h("div", { cls: "door-body doc-src" }, [PORTAL.shell.lang.named(h("p", { cls: "cd-d doc-meta", text: d.src.meta, title: d.src.meta }), d.src.file), d.src.health || d.src.watch ? h("div", { cls: "doc-l2" }, [d.src.health ? h("p", { cls: "cd-d doc-health", "data-t": d.src.found ? "found" : "ok", text: d.src.health, title: d.src.health }) : null, d.src.watch ? h("p", { cls: "cd-d doc-watch", text: d.src.watch, title: d.src.watch }) : null]) : null]) : fbBody(d),
        h("div", { cls: "doc-foot cd-f" }, [kindChip(d.kind), fname ? h("span", { cls: "doc-in", translate: "no", text: fname, title: fname }) : null, h("span", { cls: "doc-when", text: when(d), title: when(d) }), h("span", { cls: "go" }, ["Open", icon(ARROW)])])]);
    }
    if (FR.names[d.key]) tile.querySelector(".door-head h2").setAttribute("translate", "no");      // a name typed on the front page is the reader's own words
    var cell = h("div", { cls: "doc-cell" + (d.src ? " src" : "") + (can ? " can" : "") + (FR.size[d.key] && !FR.view ? " sz-" + FR.size[d.key] : "") + (FR.tiles[d.key] && !FR.view ? " fb-own" : "") + (FR.hide.indexOf(d.key) >= 0 ? " fa-hid" : ""), role: "listitem", "data-key": d.key }, [tile]);
    if (can) {
      var mb = h("button", { type: "button", cls: "doc-more", "aria-label": "More for " + d.name, title: d.src ? (d.may ? "Open, or remove" : "Open") : "Open, or put in a folder", "aria-haspopup": "menu" }, [icon(["M5 12h.01", "M12 12h.01", "M19 12h.01"])]);
      mb.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); moreMenu(mb, d, folders); });
      cell.appendChild(mb);
    }
    return cell;
  }
  // ---- the front page arranged (step N8; the owner's observation 70, the mock's sections 1 to 3, "B with the side panel"): the top
  // pencil turns the whole front page into an arranging mode. A slim bar says so (Your order or Newest first, the hidden tiles, Undo,
  // Done); every tile has a grip, its size (S, M, L, Wide), a pin, a pencil that renames it here and an eye; the side panel "Your front
  // page" (PORTAL.panel, in the document: the panel's look is the shell's) switches and orders the page's blocks (the band, the pinned
  // row, recently opened, the documents), sets the density and lists the hidden tiles. The row of search, kinds and New always stands.
  // What is arranged is values (`portal.front`, this browser's, carried by the workspace under `more`, never by a
  // downloaded file: step SF1); each change is kept at once and is one step of Undo; Cancel gives back what stood when the
  // pencil was pressed. The band's switch is its record's `off` (as N5 kept it). Not for a viewer, not in a file.
  var FB_T = ["turn", "fig", "row", "vis", "far", "slides", "own", "tfig", "tchart"], FB_SZ = ["s", "h", "f"], FB_MAX = 40;      // a tile's blocks (step N11, below)
  var FR_KEY = "portal.front", FR_BLOCKS = ["band", "pinned", "recent", "docs"], FR_SIZES = ["s", "m", "l", "w"];
  var FR_BN = { band: "Band", pinned: "Pinned", recent: "Recently opened", docs: "Documents" };
  var FR_SN = { s: "Small", m: "Medium", l: "Large", w: "Wide" };
  // how the documents show (step HO1, observation 487, "One choice for all"): a list, small tiles or big tiles (as built), one choice for
  // every kind; kept as `view` ("list", "small"; none: big). Sizes, Density and what a tile holds are the big tiles' alone
  var FR_VW = [["list", "List", ["M4 6h2v2H4z", "M4 11h2v2H4z", "M4 16h2v2H4z", "M10 7h10", "M10 12h10", "M10 17h10"]], ["small", "Small tiles", ["M4 4h4v4H4z", "M10 4h4v4h-4z", "M16 4h4v4h-4z", "M4 10h4v4H4z", "M10 10h4v4h-4z", "M16 10h4v4h-4z", "M4 16h4v4H4z", "M10 16h4v4h-4z", "M16 16h4v4h-4z"]], ["big", "Big tiles", ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M13 13h7v7h-7z"]]];
  var FR_IC = { grip: ["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"], eye: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
    eyeOff: ["M3 3l18 18", "M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.2 3.8", "M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1"], pin: ["M12 17v5", "M5 17h14l-2-6V4H7v7z"],
    pen: ["M4 20h4L19 9l-4-4L4 16z"], lock: ["M5 11h14v10H5z", "M8 11V7a4 4 0 0 1 8 0v4"], up: ["M12 19V5", "M6 11l6-6 6 6"], down: ["M12 5v14", "M6 13l6 6 6-6"], undo: ["M9 14L4 9l5-5", "M4 9h11a5 5 0 0 1 0 10h-3"],
    clock: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 7v5l3 2"], bin: ["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"] };
  function frClean(v) {
    var o = { blocks: FR_BLOCKS.slice(), off: { recent: 1 }, keys: [], size: {}, hide: [], names: {}, pin: [], tiles: {} }, ok = function (k) { return typeof k === "string" && /^[\w.:-]{1,80}$/.test(k) && k !== "__proto__"; };
    if (!v || typeof v !== "object") return o;
    if (v.order === "mine") o.order = "mine";
    if (Array.isArray(v.blocks)) { var b = v.blocks.filter(function (x, i, a) { return FR_BLOCKS.indexOf(x) >= 0 && a.indexOf(x) === i; }); FR_BLOCKS.forEach(function (x) { if (b.indexOf(x) < 0) b.push(x); }); o.blocks = b; }
    if (v.off && typeof v.off === "object") ["pinned", "docs"].forEach(function (x) { if (v.off[x]) o.off[x] = 1; });
    if (v.off && v.off.recent === 0) delete o.off.recent;            // recently opened is new: off until it is switched on
    ["keys", "hide", "pin"].forEach(function (k) { if (Array.isArray(v[k])) o[k] = v[k].filter(function (x, i, a) { return ok(x) && a.indexOf(x) === i; }).slice(0, 400); });
    if (v.size && typeof v.size === "object") Object.keys(v.size).slice(0, 400).forEach(function (k) { if (ok(k) && FR_SIZES.indexOf(v.size[k]) >= 0) o.size[k] = v.size[k]; });
    if (v.names && typeof v.names === "object") Object.keys(v.names).slice(0, 400).forEach(function (k) { var n = typeof v.names[k] === "string" ? v.names[k].replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) : ""; if (ok(k) && n) o.names[k] = n; });
    if (v.dense === "compact") o.dense = "compact";
    if (v.view === "list" || v.view === "small") o.view = v.view;
    if (v.tiles && typeof v.tiles === "object") Object.keys(v.tiles).slice(0, 400).forEach(function (k) { if (ok(k) && Array.isArray(v.tiles[k])) o.tiles[k] = v.tiles[k].map(fbClean).filter(Boolean).slice(0, FB_MAX); });      // a tile's blocks (step N11)
    return o;
  }
  function frPlain(o) {                                              // what is kept: only what differs from the page as built
    var k = {}; if (o.order) k.order = o.order; if (o.blocks.join() !== FR_BLOCKS.join()) k.blocks = o.blocks;
    var off = {}; if (o.off.pinned) off.pinned = 1; if (o.off.docs) off.docs = 1; if (!o.off.recent) off.recent = 0; if (Object.keys(off).length) k.off = off;
    ["keys", "hide", "pin"].forEach(function (x) { if (o[x].length) k[x] = o[x]; }); ["size", "names", "tiles"].forEach(function (x) { if (Object.keys(o[x]).length) k[x] = o[x]; });
    if (o.dense) k.dense = o.dense; if (o.view) k.view = o.view; return k;
  }
  function frRead() { var raw = null; if (!document.documentElement.hasAttribute("data-file")) try { raw = JSON.parse(localStorage.getItem(FR_KEY) || "null"); } catch (e) { raw = null; } return frClean(raw); }
  function frKeep() { var k = frPlain(FR); try { if (Object.keys(k).length) localStorage.setItem(FR_KEY, JSON.stringify(k)); else localStorage.removeItem(FR_KEY); } catch (e) {} }
  function frView(v) { if (v !== (FR.view || "big")) frDo(function (f) { if (v === "big") delete f.view; else f.view = v; }); }
  var FR = frRead(), arr = false, frLine = PORTAL.history.make({ back: function () { frUndoLast(); } }), frWas = null, FP = null;
  // changed in another tab: taken in, so what is changed here next takes nothing back there (step HO1), by the one rule of two tabs' work (step HF13: written at one moment in both, each one's change stands, and a step of Undo here takes back its own alone)
  if (PORTAL.shell.tabs) PORTAL.shell.tabs.way(FR_KEY, { says: true, now: function () { return frPlain(FR); }, clean: function (v) { return frPlain(frClean(v)); }, take: function (v) {
    var had = frPlain(FR), J = PORTAL.join, L = frLine.all(), under = function (s) { if (s) s.f = J.three(had, s.f, v); }; L.undos.forEach(under); L.redos.forEach(under); under(frWas); FR = frClean(v);
  } }, function () { if (was) was.all = 1; if (ctx.active() && onHome() && !(PORTAL.inplace && PORTAL.inplace.wait(root, frFar))) frFar(); });
  function frFar() { if (ctx.active() && onHome()) render(true); }
  function frCan() { var DOC = PORTAL.shell.documents; return !!(DOC && DOC.can()) && onHome() && !document.documentElement.hasAttribute("data-file") && !(PORTAL.shell.viewer && PORTAL.shell.viewer()); }
  function frState() { return JSON.parse(JSON.stringify({ f: frPlain(FR), off: heroOff() })); }      // (a copy: a step keeps what stood, whatever is changed after it)
  function frBand(on) {                                              // the band shown or hidden: its record's `off`, as step N5 kept it
    if (!HERO || on === !heroOff()) return;
    if (HERO.here && !HERO.here()) return;                            // a band not read yet is never written over (step HF12)
    var h0 = D.hero || {}, c = HERO.clean(h0); if (on) delete c.off; else c.off = true;
    if (Object.keys(c).length) D.hero = c; else delete D.hero; HERO.save(c, h0);
  }
  function frBack(o) { FR = frClean(o.f); frKeep(); frBand(!o.off); }
  function frDo(fn, said) {                                          // one change: one step of Undo, kept at once, drawn at once
    frLine.push(frState());
    fn(FR); FR = frClean(frPlain(FR)); frKeep(); if (said) PORTAL.said.say(said, { here: true });      // at the foot, its Undo this line's (step EN9)
    if (PORTAL.shell.trail) PORTAL.shell.trail("The front page arranged", "home");
    render(true); PORTAL.shell.refreshEdit();
  }
  function frStart() { if (!frCan()) return; arr = true; frLine.clear(); frWas = frState(); shutMenu(); render(true); }
  function frEnd(back) { if (!arr) return; if (back && frWas) frBack(frWas); arr = false; frLine.clear(); render(true); }
  function frUndoLast() { if (!frLine.size()) return; frBack(frLine.undo(frState)); render(true); PORTAL.shell.refreshEdit(); }
  function frName(d) { return FR.names[d.key] || d.name; }
  function frSize(d) { return FR.size[d.key] || "m"; }
  // the order of the documents: newest first (the shell's), or the reader's own, the documents it does not know yet after it
  // (plan step U15: the pure rule PORTAL.homeplan.tiles, asked also by the window "Arrange Home Page")
  function frOrder(all) {
    if (FR.order !== "mine" || !HPL) return all;
    var by = {}; all.forEach(function (d) { by[d.key] = d; });
    return HPL.tiles(all, FR).map(function (t) { return by[t.key]; }).filter(Boolean);
  }
  // the documents of the home, newest first, the shell's order deciding between equals
  function homeDocs() {
    var DOC = PORTAL.shell.documents, all = DOC ? DOC.list() : [];
    all.forEach(function (d, i) { d._o = i; });
    all.sort(function (a, b) { return a.when === b.when ? a._o - b._o : a.when < b.when ? 1 : -1; });
    return all;
  }
  // what the window "Arrange Home Page" (shell/shared.js) asks of the home (plan step U15): every tile, in the
  // order it shows, its name and icon as its tile has them, and whether it is on; a tile switched on or off and moved, each one step of
  // the front page's Undo, kept at once and drawn at once. The window only draws and asks
  if (PORTAL.shell.arrange && HPL && !document.documentElement.hasAttribute("data-file")) PORTAL.shell.arrange.home = {
    tiles: function () {
      var all = homeDocs(), by = {}; all.forEach(function (d) { by[d.key] = d; });
      return HPL.tiles(all, FR).map(function (t) { var d = by[t.key]; return { key: t.key, on: t.on, name: frName(d), icon: docIc(d.key, KIND_IC[d.kind]), own: !!(FR.names[d.key] || d.own) }; });
    },
    turn: function (key, on) { frDo(function (f) { f.hide = HPL.turn(f, key, on).hide; }, on ? "Shown on the home page" : "Switched off: the document is kept"); },
    move: function (key, to) { frDo(function (f) { var n = HPL.move(homeDocs(), f, key, to); f.order = n.order; f.keys = n.keys; }, "Your order"); },
    undo: function () { frUndoLast(); }, canUndo: function () { return frLine.size() > 0; }      // the eye list's Undo (plan step U15d): the front page's own
  };
  // the documents shown in a new order: the others keep their places among them
  function frPut(shown, all) {
    var full = frOrder(all).map(function (d) { return d.key; }), slots = [];
    full.forEach(function (k, i) { if (shown.indexOf(k) >= 0) slots.push(i); });
    var q = shown.slice(); slots.forEach(function (i) { full[i] = q.shift(); });
    return full;
  }
  // a tile's Delete, one for its three dots and its tools while arranging (observation 399): to Recently deleted for seven days, the
  // shelf's one delete, said with its Undo at the foot ("Moved to Recently deleted · Undo"), no pop-up (observation 28e)
  function docDelCan(d) { var SH = PORTAL.shell.shelf; return !!(SH && SH.has(d.key) && d.own && (d.deck || d.slide || d.page)); }
  function docDel(d) { if (PORTAL.shell.shelf.remove(d.key)) homeAway(PORTAL.shell.shelf.said("Moved to Recently deleted", d.key), d.key); }
  // a tile's tools while arranging: its grip, its size, its Delete (observation 399), its pin, its name typed here and its eye
  function frTools(cell, d) {
    var hid = FR.hide.indexOf(d.key) >= 0, pinned = FR.pin.indexOf(d.key) >= 0, nm0 = frName(d);
    function tb(cls, tip, ic, fn) { var b = h("button", { type: "button", cls: "fa-tb " + cls, title: tip, "aria-label": tip + ": " + nm0 }, [icon(ic)]); b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); fn(b); }); return b; }
    var grip = h("button", { type: "button", cls: "fa-tb fa-grip", title: "Drag to put it elsewhere (Alt and an arrow)", "aria-label": "Move " + nm0 + " (Alt and an arrow)" }, [icon(FR_IC.grip)]);
    var sz = frSize(d), sg = FR.view ? null : h("div", { cls: "seg wg-seg fa-size", role: "radiogroup", "aria-label": "Size" }, FR_SIZES.map(function (x) {
      var b = h("button", { type: "button", cls: "seg-b wg-sg t" + (sz === x ? " on" : ""), role: "radio", "aria-checked": String(sz === x), "data-v": x, title: FR_SN[x], "aria-label": FR_SN[x] }, [x === "w" ? "Wide" : x.toUpperCase()]);
      b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); if (sz !== x) frDo(function (f) { if (x === "m") delete f.size[d.key]; else f.size[d.key] = x; }); });
      return b; }));
    var pin = tb("fa-pin" + (pinned ? " on" : ""), pinned ? "Unpin" : "Pin to the top", FR_IC.pin, function () { frDo(function (f) { var i = f.pin.indexOf(d.key); if (i >= 0) f.pin.splice(i, 1); else f.pin.push(d.key); }, pinned ? "Unpinned" : "Pinned to the top"); });
    var ren = tb("fa-ren", "Rename it on the front page", FR_IC.pen, function () { frRename(cell, d); });
    var eye = tb("fa-eye" + (hid ? " on" : ""), hid ? "Show it" : "Hide it", hid ? FR_IC.eye : FR_IC.eyeOff, function () { frDo(function (f) { var i = f.hide.indexOf(d.key); if (i >= 0) f.hide.splice(i, 1); else f.hide.push(d.key); }, hid ? "Shown again" : "Hidden from the front page: the document is kept"); });
    var del = docDelCan(d) ? tb("fa-del", "Delete", FR_IC.bin, function () { docDel(d); }) : null;
    var bar = h("div", { cls: "fa-tools" }, [grip, sg, h("span", { cls: "fa-sp" }), del, pin, ren, eye]);
    cell.insertBefore(bar, cell.firstChild);
    if (hid) cell.appendChild(h("div", { cls: "fa-hidnote" }, [h("span", { text: "Hidden from the front page" }), (function () { var b = h("button", { type: "button", cls: "btn fa-show", text: "Show it" }); b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); eye.click(); }); return b; })()]));
  }
  // a name typed on the home where it stands (step EN4), always by the one rule of naming in place: a tile's, a document's, a folder's;
  // ended by a key, the three dots it came from have the focus again (`back`)
  function homeName(node, o) {
    if (!node) return;
    PORTAL.inplace.edit(node, { was: o.was, max: o.max, cls: "hm-nm", id: "hm-name", label: o.label, own: o.own, keep: o.keep, empty: o.empty,
      done: function (kept, key) { o.done(kept); var b = key && o.back ? root.querySelector(o.back) : null; if (b) b.focus({ preventScroll: true }); } });
  }
  function frRename(cell, d) {                                    // the tile's name while arranging: the front page's name of it
    var own = d.name, was = frName(d), said = "";
    homeName(cell.querySelector(".door-head h2"), { was: was, max: 80, label: "The tile's name on the front page",
      keep: function (t) { frDo(function (f) { if (t === own) delete f.names[d.key]; else f.names[d.key] = t; }, t !== own ? "Renamed on the front page" : "Its own name again"); return true; },
      own: own, empty: function (w) { said = w; }, done: function (kept) { if (!kept && said) homeSay(said); } });
  }
  // the document's own name, from its tile's three dots: said with its Undo. A name the front page gave the tile goes with it, else the
  // new one would not show; Undo brings both back
  function docRen(cell, d) {
    var DOC = PORTAL.shell.documents, had = FR.names[d.key], said = null, name0 = d.slide && !d.deck ? (PORTAL.shell.slides.get(d.slide) || {}).name || "" : d.name, front = function (t) { if (t) FR.names[d.key] = t; else delete FR.names[d.key]; frKeep(); };
    homeName(cell && cell.querySelector(".door-head h2"), { was: frName(d), max: d.page ? 60 : 80, back: '.doc-cell[data-key="' + d.key + '"] .doc-more', label: d.page ? "Name of the dashboard" : "Name of the presentation",
      keep: function (t) {
        var why = t === d.name ? "" : DOC.name(d.key, t); if (why) { said = { text: why }; return false; }
        if (had) front(null);
        said = { text: "Renamed: " + t, undo: function () { DOC.name(d.key, name0); if (had) front(had); } }; return true;
      },
      empty: function (w) { said = { text: w }; },
      done: function () { if (said) homeSay(said.text, said.undo); } });
  }
  // the slim bar of the arranging mode
  function frBar(all) {
    var n = FR.hide.filter(function (k) { return all.some(function (d) { return d.key === k; }); }).length;
    var ord = h("div", { cls: "seg wg-seg fa-order", id: "fa-order", role: "radiogroup", "aria-label": "Order" }, [["mine", "Your order"], ["new", "Newest first"]].map(function (o) {
      var on = (FR.order === "mine") === (o[0] === "mine"), b = h("button", { type: "button", cls: "seg-b wg-sg t" + (on ? " on" : ""), role: "radio", "aria-checked": String(on), "data-v": o[0] }, [o[1]]);
      b.addEventListener("click", function () { if (on) return; frDo(function (f) { if (o[0] === "mine") { f.order = "mine"; if (!f.keys.length) f.keys = all.map(function (d) { return d.key; }); } else delete f.order; }, o[0] === "mine" ? "Your order" : "Newest first: new documents come first"); });
      return b; }));
    var hb = h("button", { type: "button", cls: "btn fa-hb", id: "fa-hidden", title: "The tiles hidden from the front page" }, [icon(FR_IC.eyeOff), h("span", { text: "Hidden" }), h("em", { text: String(n) })]);
    hb.addEventListener("click", function () { var c = FP && FP.querySelector("[data-sec=fa-s-hidden]"); if (c) { c.scrollIntoView({ block: "nearest", behavior: "smooth" }); var f = c.querySelector("button"); if (f) f.focus(); } });
    var ub = h("button", { type: "button", cls: "btn fa-ub", id: "fa-undo" }, [icon(FR_IC.undo), h("span", { text: "Undo" })]); ub.disabled = !frLine.size(); ub.addEventListener("click", frUndoLast);
    var db = h("button", { type: "button", cls: "btn pri fa-done", id: "fa-done", text: "Done" }); db.addEventListener("click", function () { frEnd(false); PORTAL.shell.refreshEdit(); });
    return h("div", { cls: "fa-bar", id: "fa-bar", role: "toolbar", "aria-label": "Arranging your front page" }, [h("b", { text: "Arranging your front page" }), h("span", { cls: "fa-sp" }), ord, hb, ub, db]);
  }
  // the side panel "Your front page": a panel of the one builder, in the document (beside the page, which makes room for it)
  function frPane() { PORTAL.late.ask("shell-panel", frPane0); }      // the panel's builder comes after the shell (step WL1)
  function frPane0() {
    var H = document.documentElement;
    if (!arr || !onHome()) { if (FP) { PORTAL.shell.dock("fa-pane", null); FP = null; } H.removeAttribute("data-arrange"); return; }
    var all = PORTAL.shell.documents ? PORTAL.shell.documents.list() : [], byKey = {}; all.forEach(function (d) { byKey[d.key] = d; });
    var focus = document.activeElement && FP && FP.contains(document.activeElement) ? document.activeElement.id : "";
    if (!FP) FP = PORTAL.shell.dock("fa-pane", "Your front page");
    FP.textContent = ""; H.setAttribute("data-arrange", "");
    var close = h("button", { type: "button", cls: "ib fa-x", id: "fa-pane-done", title: "Done", "aria-label": "Done" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
    close.addEventListener("click", function () { frEnd(false); PORTAL.shell.refreshEdit(); });
    FP.appendChild(h("div", { cls: "fa-ph fl-ph" }, [h("b", { cls: "fl-pn", text: "Your front page" }), close]));
    var host = h("div", { cls: "fa-pb" }); FP.appendChild(host);
    var ctx2 = { get: function (k) { if (k === "b.band") return !heroOff(); if (/^b\./.test(k)) return !FR.off[k.slice(2)]; if (k === "dense") return FR.dense || "roomy"; if (k === "view") return FR.view || "big"; return null; },
      set: function (k, v) {
        if (k === "b.band") { frLine.push(frState()); frBand(!!v); PORTAL.said.say(v ? "The band is shown" : "The band is hidden", { here: true }); render(true); PORTAL.shell.refreshEdit(); return; }
        if (/^b\./.test(k)) { var b = k.slice(2); frDo(function (f) { if (b === "recent") f.off.recent = v ? 0 : 1; else if (v) delete f.off[b]; else f.off[b] = 1; if (!f.off.recent) delete f.off.recent; }); return; }
        if (k === "view") frView(v);
        if (k === "dense") frDo(function (f) { if (v === "compact") f.dense = "compact"; else delete f.dense; });
      } };
    var order = { ctl: "custom", key: "blocks", label: "Order", wide: true, make: function () {
      var list = h("ol", { cls: "fa-blist", id: "fa-blist", "aria-label": "The order of the blocks" });
      FR.blocks.forEach(function (b, i) {
        function mv(dir) { frDo(function (f) { var j = f.blocks.indexOf(b), t = j + dir; if (t < 0 || t >= f.blocks.length) return; f.blocks.splice(j, 1); f.blocks.splice(t, 0, b); }); }
        var up = h("button", { type: "button", cls: "fa-bmv", "data-do": "up", title: "Earlier", "aria-label": "Earlier: " + FR_BN[b] }, [icon(FR_IC.up)]), dn = h("button", { type: "button", cls: "fa-bmv", "data-do": "down", title: "Later", "aria-label": "Later: " + FR_BN[b] }, [icon(FR_IC.down)]);
        up.disabled = i === 0; dn.disabled = i === FR.blocks.length - 1; up.addEventListener("click", function () { mv(-1); }); dn.addEventListener("click", function () { mv(1); });
        list.appendChild(h("li", { cls: "fa-bl", "data-key": b }, [h("button", { type: "button", cls: "fa-bgrip", title: "Drag to put it elsewhere (Alt and an arrow)", "aria-label": "Move " + FR_BN[b] + " (Alt and an arrow)" }, [icon(FR_IC.grip)]), h("span", { text: FR_BN[b] }), up, dn]));
      });
      PORTAL.reorder(list, { of: "li", grip: ".fa-bgrip", order: function (keys) { frDo(function (f) { f.blocks = keys; }, "Block moved"); } });
      return list; } };
    var hidden = { ctl: "custom", key: "hidden", label: "Hidden", wide: true, make: function () {
      var keys = FR.hide.filter(function (k) { return byKey[k]; }), box = h("div", { cls: "fa-hlist", id: "fa-hlist" });
      if (!keys.length) box.appendChild(h("p", { cls: "fa-none", text: "No tile is hidden." }));
      keys.forEach(function (k) { var d = byKey[k], b = h("button", { type: "button", cls: "tb fa-hshow", "data-key": k, text: "Show it" });
        b.addEventListener("click", function () { frDo(function (f) { f.hide = f.hide.filter(function (x) { return x !== k; }); }, "Shown again"); });
        box.appendChild(h("div", { cls: "fa-hrow" }, [h("span", { translate: "no", text: frName(d) }), b])); });
      return box; } };
    var secs = [{ id: "fa-s-blocks", title: "Blocks", summary: function () { return FR_BLOCKS.filter(function (b) { return ctx2.get("b." + b); }).length + " of 4 shown"; }, rows: [
        { ctl: "switch", key: "b.band", id: "set-hero", words: "Band", hint: "Shown on the front page, or hidden. Hidden, the front page starts at your documents." },
        { ctl: "switch", key: "b.pinned", id: "fa-b-pinned", words: "Pinned", hint: "A row at the top for the tiles you pin" },
        { ctl: "switch", key: "b.recent", id: "fa-b-recent", words: "Recently opened", hint: "The last six documents you opened, in a slim row" },
        { ctl: "switch", key: "b.docs", id: "fa-b-docs", words: "Documents", hint: "Every document as a tile. The row with search, kinds and New always stands." }] },
      { id: "fa-s-order", title: "Order of the blocks", summary: false, rows: [order] },
      { id: "fa-s-look", title: "Layout", rows: [{ ctl: "seg", key: "view", id: "fa-view", label: "View", only: true, opts: FR_VW }].concat(FR.view ? [] : [{ ctl: "seg", key: "dense", id: "fa-dense", label: "Density", opts: [["roomy", "Roomy"], ["compact", "Compact"]] }]) },
      { id: "fa-s-hidden", title: "Hidden tiles", summary: function () { var n = FR.hide.filter(function (k) { return byKey[k]; }).length; return n ? String(n) : "None"; }, rows: [hidden] }];
    var P = PORTAL.panel.build(host, secs, ctx2, { kind: "front" }); if (P && P.paint) P.paint();
    Array.prototype.forEach.call(host.querySelectorAll(".pn-sec"), function (c, i) { c.setAttribute("data-sec", secs[i] ? secs[i].id : ""); });
    if (focus) { var back = FP.querySelector("#" + (window.CSS && CSS.escape ? CSS.escape(focus) : focus)); if (back) try { back.focus(); } catch (e) {} }
  }
  // the band's contents are also changed from here (step N10 gave the band its own pencil besides): arranging ends (what was arranged
  // stays) and the band's editor opens (Save and Cancel beside the top pencil, as before)
  // the slim row of the documents opened last on this device
  function frRecent(all, folders) {
    var list = all.filter(function (d) { return d.opened && FR.hide.indexOf(d.key) < 0; }).sort(function (a, b) { return a.opened < b.opened ? 1 : -1; }).slice(0, 6);
    if (!list.length && !arr) return null;
    return h("section", { cls: "fa-blk fa-recent", id: "fr-recent", "aria-label": "Recently opened" }, [h("h3", { cls: "fa-bh" }, [icon(FR_IC.clock), "Recently opened"]),
      list.length && FR.view ? h("div", { cls: "doors docs-grid", role: "list" }, list.map(function (d) { return docTile(d, folders, false, null); }))      // in the view chosen (step HO1)
        : list.length ? h("div", { cls: "fa-rlist" }, list.map(function (d) { return h("a", { cls: "fa-rc", href: d.href, "data-doc": d.key }, [icon(KIND_IC[d.kind]), h("span", { translate: "no", text: frName(d) })]); }))
        : h("p", { cls: "fa-empty", text: "The documents you open will show here." })]);
  }
  // ---- a tile's contents chosen as blocks (step N11; the owner's observation 89 and its follow-up, the mock's section 16): every tile
  // is its heading, then a stack of blocks the reader chooses, in any number and order (none at all leaves its name and its Open line):
  // a big figure, a row of small figures, a dashboard's chart drawn by its page, figures or charts turning, for a presentation its
  // slides as a small carousel, a document's own preview as it was. A tile starts with its preview; "As it was" gives it back. While
  // the top pencil arranges, each block has a grip, a size (one line, half, full) and a cross, and "+ Add a block" opens the app's one
  // chooser on the tile's own figures and charts first, then any other dashboard's. Blocks lay themselves out in the room the tile has
  // (a 6-column grid: one line a third, half a half, full the whole; a narrow tile stacks them). What is kept is values under
  // `portal.front` (`tiles`, by the document's key): each block's kind, its source (a dashboard's page and a tile's id or a KPI's
  // description), its size and the source's name (said where its source is gone). Always live: a block is drawn afresh from its
  // source's latest data and saved filters each time the page is drawn. Not for a viewer, not in a file (they show the tiles as arranged).
  // A block kept before step CL8 may name a section of the build as its source (the kinds "turn" and "vis", a "fig" or a "row" with
  // `src`, an item of a turning block with `src`): the sections of the build are out of the code, so it is read and kept as it is
  // (fbClean) and says that its source is no longer here (fbGone), until its cross removes it.
  var FB_SN = { s: "One line", h: "Half", f: "Full" };
  var FB_IC = { s: ["M4 12h16"], h: ["M4 6h7v12H4z", "M14 6h6v12h-6z"], f: ["M4 6h16v12H4z"], x: ["M6 6l12 12", "M18 6L6 18"], plus: ["M12 5v14", "M5 12h14"],
    fig: ["M5 18V9", "M10 18V5", "M15 18v-6", "M20 18v-9"], spin: ["M20 12a8 8 0 1 1-2.34-5.66", "M20 4v4h-4"], row: ["M3 8h5v8H3z", "M10 8h4v8h-4z", "M16 8h5v8h-5z"], deck: ["M3 4h18v12H3z", "M8 20h8", "M12 16v4"], back: BACK };
  function fbOk(k) { return typeof k === "string" && /^[\w.:-]{1,80}$/.test(k) && k !== "__proto__"; }
  function fbWords(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function fbClean(b) {
    if (!b || typeof b !== "object" || FB_T.indexOf(b.t) < 0) return null;
    if (b.t === "tfig" || b.t === "tchart") return HPL && HPL.spin ? HPL.spin.clean(b) : null;      // a turning block of one's own (plan step U15b): the pure rule
    var o = { t: b.t }, at = function (v) { v = +v; return v >= 0 && v < 100 && v === Math.floor(v) ? v : null; };
    if (FB_SZ.indexOf(b.sz) >= 0) o.sz = b.sz;
    if (b.anim === 0 && HPL && (HPL.look(b.t).counts || HPL.look(b.t).turns)) o.anim = 0;      // its Animate switch off (plan step U15f); on by default
    var n = fbWords(b.n, 80); if (n) o.n = n;
    if (b.t === "fig" && b.from) { var g = HPL && HPL.spin ? HPL.spin.fig(b) : null; return g ? Object.assign(o, g) : null; }      // a dashboard's own figure (step FX13)
    if (b.t === "row" && !b.src) { o.f = (Array.isArray(b.f) ? b.f : []).map(function (x) { return HPL && HPL.spin ? HPL.spin.fig(x) : null; }).filter(Boolean).slice(0, 12); return o.f.length ? o : null; }
    if (b.t === "turn" || b.t === "vis" || b.t === "fig" || b.t === "row") { if (!fbOk(b.src)) return null; o.src = b.src; }
    if (b.t === "fig") { if (!/^\w{1,40}$/.test(b.key || "")) return null; o.key = b.key; if (at(b.at) != null) o.at = at(b.at); }
    if (b.t === "row") {
      o.f = (Array.isArray(b.f) ? b.f : []).filter(function (x) { return x && /^\w{1,40}$/.test(x.key || ""); }).slice(0, 12).map(function (x) { var y = { key: x.key }; if (at(x.at) != null) y.at = at(x.at); return y; });
      if (!o.f.length) return null;
    }
    if (b.t === "far") {
      if (!fbOk(b.from)) return null; o.from = b.from;
      if (typeof b.std === "string" && /^[\w.:-]{1,80}$/.test(b.std)) o.std = b.std;
      else if (b.kpi && typeof b.kpi === "object" && !Array.isArray(b.kpi)) { var j = ""; try { j = JSON.stringify(b.kpi); } catch (e) { j = ""; } if (!j || j.length > 6000 || /<|javascript:/i.test(j)) return null; o.kpi = JSON.parse(j); }      // a reader's KPI: its description, values only
      else return null;
      var nm = fbWords(b.name, 120); if (nm) o.name = nm;
    }
    return o;
  }
  function fbDefault() { return [{ t: "own", sz: "f" }]; }      // today's set: what the tile showed before step N11
  function fbOf(d) { return FR.tiles[d.key] ? FR.tiles[d.key] : fbDefault(); }
  function fbSize(b) { return b.sz || (b.t === "fig" || b.t === "vis" || b.t === "far" ? "h" : "f"); }
  function fbGone(b) { var n = b.n || (b.t === "far" ? b.from : b.src) || ""; return h("p", { cls: "vis-wait fb-gone", text: n ? "Its source, “" + n + "”, is no longer here." : "Its source is no longer here." }); }
  // ---- the figures of a dashboard (step FX13; observation 461 "Never remove a capability already built": until then the figures of "Add a
  // block" were the built-in pages' alone): the tiles of one figure that stand on it, in their order, by their names, each as its tile
  // writes it (the engine's `ones` and `one`: never a sum of the home's own); with no such tile, its measures' totals. What a block keeps is
  // where the figure stands, as a chart block does ({ from, std: the tile's id | kpi, name }), so it follows its dashboard and its data
  // source knows it is in use. The page's rows are made ready, never its board (step SP2)
  function fbPageId(k) { var m = /^page-([a-z0-9]{4,12})$/.exec(String(k || "")); return m ? m[1] : ""; }
  function fbReading(k) { var SP = PORTAL.shell.pages, id = fbPageId(k); return !!(id && SP && SP.state && SP.state(id) === "reading"); }
  function fbLoad(k, fn) { PORTAL.shell.pages.load(fbPageId(k)).then(fn); }
  // one of them now: { v, text, label } as a fact is, { wait: the page whose rows are being read }, or { gone: words }
  function fbOne(y) {
    var e = PORTAL.farEng ? PORTAL.farEng(y.from) : null, nm = y.name || "", dash = PORTAL.shell.title(y.from) || y.n || "";
    if (!e || !e.one) return fbReading(y.from) ? { wait: y.from } : { gone: fbGone({ n: y.n || dash }).textContent };
    var r = e.one(y); if (!r) return { gone: nm ? "“" + nm + "” is no longer on “" + dash + "”." : "Its figure is no longer on “" + dash + "”." };
    if (r.wait && fbReading(r.wait)) return { wait: r.wait };
    return { key: y.std ? "t:" + y.std : "m:" + y.kpi.m, ref: y, v: r.s || "–", text: r.name + " · " + (r.s ? r.sub : "Nothing to show under these filters."), label: r.name, line: r.s ? r.sub : "Nothing to show under these filters." };
  }
  // several of them: those that stand, the first page still being read, the words of those that are gone
  function fbOnes(list) { var o = { got: [], wait: "", gone: [] }; list.forEach(function (y) { var f = fbOne(y); if (f.wait) o.wait = o.wait || f.wait; else if (f.gone) { if (o.gone.indexOf(f.gone) < 0) o.gone.push(f.gone); } else o.got.push(f); }); return o; }
  // a block whose rows are being read: one calm line, and this block alone is drawn once they are in, never the home again
  function fbLate(k, b, draw) {
    var out = h("p", { cls: "vis-wait fb-late", role: "status", text: "Reading the figures\u2026" });
    fbLoad(k, function () { if (!out.parentNode) return; NOANIM = b.anim === 0; var n; try { n = draw(); } catch (e) { n = fbGone(b); } NOANIM = false; [].concat(n).forEach(function (x) { if (x) out.parentNode.insertBefore(x, out); }); out.remove(); beatOn(); });
    return out;
  }
  function fbGones(l) { return l.map(function (t) { return h("p", { cls: "vis-wait fb-gone", text: t }); }); }
  // what a dashboard offers "Add a block": { list: facts, tiles: it has tiles of one figure, wait }
  function fbOffer(k) {
    var e = PORTAL.farEng ? PORTAL.farEng(k) : null, r = null; if (!e || !e.ones) return { list: [], tiles: true, wait: fbReading(k) ? k : "" };
    try { r = e.ones(); } catch (x) { r = { list: [], tiles: true }; }
    var wait = "", l = r.list.map(function (y) { var ref = { from: k, name: y.name }; if (y.std) ref.std = y.std; else ref.kpi = y.kpi; var f = fbOne(ref); if (f.wait) { wait = wait || f.wait; return null; } return f.gone ? null : f; }).filter(Boolean);
    return { list: l, tiles: r.tiles, wait: wait };
  }
  function fbAgain() { clearTimeout(fbAgain.t); fbAgain.t = setTimeout(function () { if (onHome()) render(true); }, 80); }
  // a chart of a dashboard on a tile, drawn bare (fbBare); where that dashboard's rows are not in yet the tile says so, and once they are
  // this chart alone is drawn in its place (step SP2, observation 476), never the home again
  function fbFar(id, y) {
    var out = null, nd = PORTAL.farNode ? PORTAL.farNode({ id: id, type: "far", from: y.from, std: y.std, kpi: y.kpi, name: y.name }, fbAgain, { came: function () { var n2 = out && out.parentNode ? fbFar(id, y) : null; if (n2) out.parentNode.replaceChild(n2, out); } }) : null;
    return nd ? (out = fbBare(nd, y)) : null;
  }
  function fbBig(f) { var v = h("b"); runTo(v, String(f.v)); return h("div", { cls: "fb-fig" }, [v, h("span", { text: f.text })]); }
  function fbRow(got) { return h("div", { cls: "fb-row", style: "--n:" + got.length }, got.map(function (y) { var v = h("b"); runTo(v, String(y.v)); return h("div", { cls: "kp-i", title: y.text }, [v, h("small", { text: y.label })]); })); }
  // one block drawn: a node or a list of nodes; a block whose source is a section of the build (kept before step CL8) falls to the last line
  function fbDraw(b, d) {
    if (b.t === "own") return ownCard(d);
    if (b.t === "tfig") {                                          // turning figures of one's own (plan step U15b): from any dashboards, in the block's order
      var pg = fbOnes(b.f.filter(function (y) { return y.from; })); if (pg.wait) return fbLate(pg.wait, b, function () { return fbDraw(b, d); });
      var pool = b.f.map(function (y) { if (!y.from) return null; var g = fbOne(y); return g.gone ? null : [String(g.v), g.text, g.label]; }).filter(Boolean);      // (a figure of a section of the build, `src`: gone)
      if (!pool.length) return pg.gone.length ? fbGones(pg.gone) : fbGone(b);
      var rw = rotating(pool, !(HPL && HPL.anim(b, calm).turns)); rw.classList.add("fb-tf"); return pg.gone.length ? [rw].concat(fbGones(pg.gone)) : rw;
    }
    if (b.t === "tchart") return fbCharts(b, d);
    if (b.t === "fig" && b.from || b.t === "row" && !b.src) {        // a dashboard's own figures (step FX13)
      var P9 = fbOnes(b.t === "fig" ? [b] : b.f); if (P9.wait) return fbLate(P9.wait, b, function () { return fbDraw(b, d); });
      return (!P9.got.length ? [] : [b.t === "fig" ? fbBig(P9.got[0]) : fbRow(P9.got)]).concat(fbGones(P9.gone));
    }
    if (b.t === "far") {
      return fbFar("fb-" + d.key + "-" + (b.std || "k"), b) || fbGone(b);
    }
    if (b.t === "slides") {
      var DK = PORTAL.shell.decks, dk = d.deck && DK && DK.get ? DK.get(d.deck) : null, SL = PORTAL.shell.slides, ids = dk ? (dk.slides || []).slice(0, 12) : d.slide ? [d.slide] : [];
      if (!ids.length || !SL || !SL.mini) return h("p", { cls: "vis-wait", text: "Open it and make its first slide." });
      var at = 0, frames = ids.map(function (id, i) { var fr = h("div", { cls: "doc-slide fb-sl" + (i ? "" : " on"), "aria-hidden": "true", translate: "no" }), mi = SL.mini(id, 266, { fluid: true }); if (mi) fr.appendChild(mi); return fr; });
      var dots = h("i", { cls: "kp-pages", "aria-hidden": "true" }, ids.length > 1 ? ids.map(function (_, i) { return h("i", { cls: i ? "" : "on" }); }) : []);
      if (ids.length > 1) MOVES = true;
      if (ids.length > 1 && HPL && HPL.anim(b, calm).turns) turns.push(function () { at = (at + 1) % ids.length; frames.forEach(function (f, i) { f.classList.toggle("on", i === at); }); Array.prototype.forEach.call(dots.children, function (dd, i) { dd.className = i === at ? "on" : ""; }); });
      return h("div", { cls: "fb-car", "aria-label": ids.length === 1 ? "1 slide" : ids.length + " slides" }, [h("div", { cls: "fb-cars" }, frames), dots]);
    }
    return fbGone(b);
  }
  // turning charts of one's own (plan step U15b, the owner's observation 130: "the user should be able to add multiple graphs where it
  // keeps changing"): one chart at a time, each drawn bare as a chart block is (fbBare, observation 128), on the home's one beat by the
  // pure rule PORTAL.homeplan.turning; small dots under it jump to a chart; with its Animate switch off or reduced motion it stays on the
  // chart shown, the dots still jump
  function fbCharts(b, d) {
    var nodes = b.c.map(function (y, i) {
      if (y.vis) return null;                                       // a section's own chart, kept before step CL8: its source is gone
      return fbFar("fb-" + d.key + "-t" + i + "-" + (y.std || "k"), y);
    }).filter(Boolean);
    if (!nodes.length) return fbGone(b);
    var at = 0, n = nodes.length, frames = nodes.map(function (nd, i) { return h("div", { cls: "fb-tcf" + (i ? "" : " on"), "aria-hidden": i ? "true" : null }, [nd]); });
    var dots = n > 1 ? h("div", { cls: "fb-dots", role: "group", "aria-label": "Charts" }, nodes.map(function (_, i) {
      var bt = h("button", { type: "button", cls: "fb-dot" + (i ? "" : " on"), "aria-label": "Chart " + (i + 1) + " of " + n, "aria-pressed": String(!i) });
      bt.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); go(TRN ? TRN.index(TRN.jump(i, 1), 1) : i); });
      return bt; })) : null;
    function go(i) {
      at = i; frames.forEach(function (f, j) { f.classList.toggle("on", j === at); if (j === at) f.removeAttribute("aria-hidden"); else f.setAttribute("aria-hidden", "true"); });
      if (dots) Array.prototype.forEach.call(dots.children, function (dd, j) { dd.classList.toggle("on", j === at); dd.setAttribute("aria-pressed", String(j === at)); });
    }
    if (n > 1 && HPL && HPL.anim(b, calm).turns) turns.push(function () { go(TRN ? TRN.index(TRN.next({ page: at, at: 0 }, n, 1), 1) : (at + 1) % n); });
    return h("div", { cls: "fb-tc", "data-n": String(n) }, [h("div", { cls: "fb-tcs" }, frames), dots]);
  }
  // a chart block on a home tile (plan step U15, the owner's observation 128: "just the graph and the numbers, not the filters, not the
  // selection of chart types... Maybe the title of the chart on the bottom"; chosen "Yes, but no legend either"): what it draws is the
  // pure rule PORTAL.homeplan.look: the chart and its figures alone, its name a small caption under it; no title on top, no Measure,
  // Split by or chart-type buttons, no open arrow, no legend; a click on it opens its dashboard (by the chart's own way there, which
  // knows a block's tab). Blocks added before take this look by themselves
  function fbBare(nd, b) {
    var L = HPL ? HPL.look("far") : { title: true, controls: true, legend: true }; if (L.title && L.controls && L.legend) return nd;
    var head = nd.querySelector(":scope > .panel-head"), nm = b.name || (head && head.querySelector("h4") ? head.querySelector("h4").textContent : ""), way = nd.querySelector(".wg-fromgo");
    if (head && !L.title && !L.controls) head.remove();
    if (!L.legend) Array.prototype.forEach.call(nd.querySelectorAll(".legend"), function (x) { x.remove(); });
    Array.prototype.forEach.call(nd.querySelectorAll(".wg-hr, .wg-more, .wg-hpop"), function (x) { x.remove(); });
    nd.classList.add("fb-bare");
    var fig = h("figure", { cls: "fb-chart" + (L.opens && way ? " fb-go" : ""), title: L.opens && way ? way.title : null }, [nd, L.caption && nm ? h("figcaption", { cls: "fb-cap", text: nm }) : null]);
    if (L.opens && way) fig.addEventListener("click", function (e) {
      if (arr || (e.target.closest && e.target.closest(".fb-hb"))) return;      // while arranging, the block's own tools
      e.preventDefault(); e.stopPropagation(); way.click();
    }, true);
    return fig;
  }
  // the stack of a tile: its blocks, and while arranging each one's grip, size and cross, "+ Add a block" and "As it was"
  function fbBody(d) {
    var list = fbOf(d), body = h("div", { cls: "door-body fb-stack" }), can = arr && frCan();
    list.forEach(function (b, i) {
      var n = null; NOANIM = b.anim === 0; MOVES = false; try { n = fbDraw(b, d); } catch (e) { n = fbGone(b); }
      NOANIM = false; var moves = MOVES;
      var sz = fbSize(b), cell = h("div", { cls: "fb fb-" + sz, "data-key": String(i), "data-t": b.t }, Array.isArray(n) ? n : [n]);
      if (b.t === "far" || b.t === "tchart") cell.addEventListener("click", function (e) { e.preventDefault(); });      // the chart's own click opens its dashboard (fbBare), never the tile's link
      if (can) fbTools(cell, d, b, i, moves);
      body.appendChild(cell);
    });
    if (can) {
      body.classList.add("fb-on");
      PORTAL.reorder(body, { of: ".fb", grip: ".fb-grip", places: true, again: function () { return fbAt(d.key); }, order: function (keys) { frDo(function (f) { var l = fbOf(d); f.tiles[d.key] = keys.map(function (k) { return l[+k]; }).filter(Boolean); }, "Block moved"); } });
      var add = h("button", { type: "button", cls: "fb-add", "data-for": d.key }, [icon(FB_IC.plus), h("span", { text: "Add a block" })]);
      add.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); fbPick(d); });
      var foot = h("div", { cls: "fb-foot" }, [add]);
      if (FR.tiles[d.key]) { var bk = h("button", { type: "button", cls: "btn fb-back", title: "The blocks this tile had as built" }, [icon(FB_IC.back), h("span", { text: "As it was" })]); bk.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); frDo(function (f) { delete f.tiles[d.key]; }, "Its blocks as they were"); }); foot.appendChild(bk); }
      body.appendChild(foot);
    }
    return body;
  }
  function fbAt(key) { var c = root.querySelector('#docs-grid .doc-cell[data-key="' + key + '"], #fr-pgrid .doc-cell[data-key="' + key + '"]'); return c && c.querySelector(".fb-on"); }      // a tile's blocks as they stand
  function fbTools(cell, d, b, i, moves) {
    function put(fn, said) { frDo(function (f) { var l = JSON.parse(JSON.stringify(fbOf(d))); fn(l); f.tiles[d.key] = l; }, said); }
    var nm = b.t === "far" && b.name ? b.name : FB_KIND[b.t] || "Block";
    var grip = h("button", { type: "button", cls: "fa-tb fb-grip", title: "Drag to put it elsewhere (Alt and an arrow)", "aria-label": "Move " + nm + " (Alt and an arrow)" }, [icon(FR_IC.grip)]);
    var cur = fbSize(b), sg = h("div", { cls: "seg wg-seg fb-size", role: "radiogroup", "aria-label": "Size" }, FB_SZ.map(function (x) {
      var bt = h("button", { type: "button", cls: "seg-b wg-sg" + (cur === x ? " on" : ""), role: "radio", "aria-checked": String(cur === x), "data-v": x, title: FB_SN[x], "aria-label": FB_SN[x] }, [icon(FB_IC[x])]);
      bt.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); if (cur !== x) put(function (l) { l[i].sz = x; }, FB_SN[x]); });
      return bt; }));
    var x = h("button", { type: "button", cls: "fa-tb fb-x", title: "Remove the block", "aria-label": "Remove " + nm }, [icon(FB_IC.x)]);
    x.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); put(function (l) { l.splice(i, 1); }, "Block removed"); });
    // Animate (plan step U15f, observation 138): a block's own switch, on by default, kept with the block; off, it stands still. Every
    // block's row has it (observation 460, "Always shown"): where nothing would move it is greyed and says what to choose, on hover and a tap
    var an = null, LK = HPL ? HPL.look(b.t) : {}, seen = b.t !== "own" && b.t !== "slides";      // a preview and slides: only when what they drew moves
    if (!(LK.counts || LK.turns) || !(seen || moves)) {
      var why = b.t === "slides" ? "One slide stands still. Give it a second slide to animate it." : "Nothing moves here. To animate, add a figure, or two charts to turn.";
      var sw0 = h("input", { type: "checkbox", "aria-label": "Animate " + nm, "aria-disabled": "true", title: why });
      an = h("label", { cls: "fb-an fb-anoff", title: why }, [sw0, h("span", { text: "Animate" })]);
      an.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); if (PORTAL.shell.say) PORTAL.shell.say(why); });
    } else {
      var sw = h("input", { type: "checkbox", "aria-label": "Animate " + nm }); sw.checked = b.anim !== 0;
      sw.addEventListener("click", function (e) { e.stopPropagation(); });
      sw.addEventListener("change", function () { var on = sw.checked; put(function (l) { if (on) delete l[i].anim; else l[i].anim = 0; }, b.t === "tchart" ? (on ? "Its charts turn" : "Its charts stand still") : b.t === "slides" ? (on ? "Its slides turn" : "Its slides stand still") : on ? "Its figures count up" : "Its figures stand still"); });
      an = h("label", { cls: "fb-an", title: b.t === "tchart" ? "Animate: its charts turn one after another" : b.t === "slides" ? "Animate: its slides turn one after another" : b.t === "tfig" ? "Animate: its figures turn and count up" : "Animate: its figures count up as they come into view" }, [sw, h("span", { text: "Animate" })]);
      an.addEventListener("click", function (e) { e.stopPropagation(); });
    }
    cell.insertBefore(h("div", { cls: "fb-hb" }, [grip, h("small", { cls: "fb-k", text: nm }), sg, an, x]), cell.firstChild);
    // a turning block of one's own (plan step U15b): its figures or charts listed under it while arranging, each put elsewhere by its grip
    // (Alt and an arrow) and removed by its cross, more added by "Add a figure" or "Add a chart"; every change one step of Undo
    var SP = HPL && HPL.spin, L = SP ? SP.list(b) : null; if (!L || !Array.isArray(b[L])) return;
    var tf = L === "f", ol = h("ol", { cls: "fb-sp", "aria-label": tf ? "Its figures, in turn" : "Its charts, in turn" });
    b[L].forEach(function (y, j) {
      var w = fbItemName(y, tf), g = h("button", { type: "button", cls: "fa-tb fb-sgrip", title: "Drag to put it elsewhere (Alt and an arrow)", "aria-label": "Move " + w + " (Alt and an arrow)" }, [icon(FR_IC.grip)]);
      var xx = h("button", { type: "button", cls: "fa-tb fb-sx", title: "Remove it from the block", "aria-label": "Remove " + w }, [icon(FB_IC.x)]);
      xx.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); put(function (l) { var nb = SP.drop(l[i], j); if (nb) l[i] = nb; else l.splice(i, 1); }, "Removed from the block"); });
      ol.appendChild(h("li", { cls: "fb-si", "data-key": String(j) }, [g, h("span", { cls: "fb-sn", text: w, title: w }), xx]));
    });
    PORTAL.reorder(ol, { of: "li", grip: ".fb-sgrip", places: true, again: function () { var b1 = fbAt(d.key), c1 = b1 && b1.querySelector('.fb[data-key="' + i + '"]'); return c1 && c1.querySelector(".fb-sp"); }, order: function (keys) { put(function (l) { l[i] = SP.order(l[i], keys.map(Number)); }, "Its order"); } });
    var more = h("button", { type: "button", cls: "btn fb-sadd" }, [icon(FB_IC.plus), h("span", { text: tf ? "Add a figure" : "Add a chart" })]);
    more.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); fbPick(d, { i: i, t: b.t }); });
    var wrap = h("div", { cls: "fb-spw" }, [ol, more]); wrap.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); });
    cell.appendChild(wrap);
  }
  // the name of a figure or a chart of a turning block, as the chooser named it: its own name and its dashboard's (one kept from a
  // section of the build, before step CL8: what was kept of it)
  function fbItemName(y, tf) {
    if (tf && y.from) { var o = fbOne(y); return (o.label || y.name || "") + (y.n ? " · " + y.n : ""); }
    if (tf) return y.key + (y.n ? " · " + y.n : "");
    return (y.vis ? y.n || y.src : y.name || y.from) + (y.n && !y.vis ? " · " + y.n : "");
  }
  var FB_KIND = { tfig: "Your figures, turning", tchart: "Charts, turning", turn: "Figures, turning", fig: "Big figure", row: "Small figures", vis: "Chart", far: "Chart", slides: "Its slides", own: "As it showed" };
  // "+ Add a block": the app's one chooser as a gallery (round step R17), opened on the tile's own figures and charts first; the chips
  // bring any other dashboard's. Figures are ticked (one: a big figure; several: a big figure each, or one row of small figures); charts
  // are ticked too; one press adds them all, nothing is built or configured
  // Since plan step U15b (observation 130) what is ticked on one dashboard stays ticked while another is chosen, so several figures or
  // charts from any dashboards make one block; several figures may be "Turning, one at a time" (a big figure each in turn, the small
  // figures under it), several charts too (one chart at a time, dots to jump). `into` ({ i, t }): the chooser adds figures or charts to
  // the tile's turning block at `i` (the pure rule PORTAL.homeplan.spin.add)
  function fbPick(d, into) { PORTAL.late.ask("shell-chooser", function () { fbPick0(d, into); }); }      // the chooser comes after the shell (step WL1)
  function fbPick0(d, into) {
    if (!PORTAL.chooser || !frCan()) return;
    var srcs = [], seen = {};
    function addSrc(o) { if (!seen[o.key]) { seen[o.key] = 1; srcs.push(o); } }
    var pages = PORTAL.farPages ? PORTAL.farPages() : [];
    if (d.deck || d.slide) addSrc({ key: "doc", name: frName(d), doc: true, mine: true });
    else if (d.page) addSrc({ key: "pg:page-" + d.page, name: frName(d), eng: ["page-" + d.page], doc: true, mine: true });
    else addSrc({ key: "doc", name: frName(d), doc: true, mine: true });
    var taken = {}; srcs.forEach(function (o) { (o.eng || []).forEach(function (k) { taken[k] = 1; }); });
    pages.forEach(function (p) { if (!taken[p[0]]) addSrc({ key: "pg:" + p[0], name: p[1], own: p[2], eng: [p[0]] }); });
    // a dashboard with no file of its own, whose tiles come from other dashboards, offers its figures too (step FX13)
    var PS = PORTAL.shell.pages; (PS && PS.none && PS.can && PS.can() ? PS.list() : []).forEach(function (p) { var k = "page-" + p.id; if (!taken[k] && PS.none(p.id) && fbOffer(k).list.length) addSrc({ key: "pg:" + k, name: String(p.title || ""), own: true, eng: [k] }); });
    var st = { src: srcs[0].key, figs: [], charts: [], as: "", cas: "", by: {}, seq: [], fx: {}, cx: {} }, live = PORTAL.kpiLiveOf ? PORTAL.kpiLiveOf() : { eng: {} }, lists = {};
    function src() { return srcs.filter(function (o) { return o.key === st.src; })[0]; }
    function engList(k) { if (lists[k]) return lists[k]; var e = live.eng[k] || (PORTAL.farEng ? PORTAL.farEng(k) : null), l = []; try { l = e && e.list ? e.list() || [] : []; } catch (x) { l = []; } return (lists[k] = l); }
    // the figures offered: a dashboard's own (step FX13), worked out once a window; those of a page whose rows are
    // being read come when they are in
    var OF = {}, CZ = null;
    function offer() {
      var o = src(), k = o && o.eng ? o.eng[0] : ""; if (!k) return null; if (OF[k]) return OF[k];
      var r = fbOffer(k); if (r.wait) { if (!r.told) { r.told = 1; fbLoad(r.wait, function () { delete OF[k]; delete lists[k]; CH = null; st.n = (st.n || 0) + 1; if (CZ && CZ.paint) CZ.paint(); }); } }
      return (OF[k] = r);
    }
    function facts() { var r = offer(); return r ? r.list : []; }
    function fkey(f) { return "f:" + f.key + ":" + (f.at == null ? "" : f.at); }
    function canTurn(k) { return /^e:/.test(k); }      // a chart that may turn with others: a dashboard's
    function all(kind) { return st.seq.filter(function (x) { return x.kind === kind; }); }
    function nFigs() { return all("f").length; }
    function nTurnable() { return all("c").filter(function (x) { return canTurn(x.k); }).length; }
    function asNow() { return st.as || (nFigs() > 1 ? "row" : "big"); }
    function casNow() { return st.cas || "each"; }
    // whether anything ticked moves (observation 460): a figure, a tile's own preview or slides, charts that turn; else the row says what to choose
    var AN_WHY = "Tick a figure, or two charts to turn.", ownMv = null;
    function ownMoves() { if (ownMv == null) { NOANIM = true; MOVES = false; try { ownCard(d); } catch (e) {} NOANIM = false; ownMv = MOVES; } return ownMv; }
    function canAn() {
      return !!nFigs() || (nTurnable() > 1 && casNow() === "turn") || st.seq.some(function (x) { return (x.k === "c:slides" && deckN() > 1) || (x.k === "c:own" && ownMoves()); });
    }
    function deckN() { var DK = PORTAL.shell.decks, dk = d.deck && DK && DK.get ? DK.get(d.deck) : null; return dk ? (dk.slides || []).length : 0; }
    function shot(k, spec, nm) { return function () { return PORTAL.chooser.live({ shadow: true, w: 440, draw: function () { var n = PORTAL.farNode ? PORTAL.farNode(Object.assign({ id: "fb-th-" + nm, type: "far", from: k }, spec), null, { lenses: {} }) : null; return n; } }); }; }
    function charts() {
      var o = src(), out = []; if (!o) return out;
      if (o.doc && !into && (d.deck || d.slide)) out.push({ key: "c:slides", name: "Its slides", line: "A small carousel, one slide after another", icon: FB_IC.deck });
      if (o.doc && !into) out.push({ key: "c:own", name: "As it showed", line: "Its preview, as the tile had it", icon: FB_IC.row });
      (o.eng || []).forEach(function (k) {
        engList(k).forEach(function (it, i) {
          var spec = it.std ? { std: it.std, name: it.name } : { kpi: it.kpi, name: it.name }, c = { key: "e:" + k + ":" + i, name: it.name || "", own: !it.std, line: it.std ? "As it stands on " + (live.pages && live.pages[k] || o.name) : "Your own KPI on " + (live.pages && live.pages[k] || o.name), live: true };
          c.draw = shot(k, spec, k + "-" + i); c.spec = { from: k, it: it }; out.push(c);
        });
      });
      return out;
    }
    var CH = null;
    function chartsNow() { return CH && CH.src === st.src ? CH.l : (CH = { src: st.src, l: charts() }).l; }
    var tfOnly = into && into.t === "tfig", tcOnly = into && into.t === "tchart";
    // a tick, kept by its dashboard: what it is (a figure's source and key, a chart's description) is noted when it is ticked
    function tick(kind, k) {
      var o = src(), j = -1; st.seq.forEach(function (x, n) { if (x.src === st.src && x.kind === kind && x.k === k) j = n; });
      var L = kind === "f" ? st.figs : st.charts, i = L.indexOf(k);
      if (j >= 0) { st.seq.splice(j, 1); if (i >= 0) L.splice(i, 1); return; }
      var rec = { src: st.src, kind: kind, k: k, name: o ? o.name : "", eng: o && o.eng ? o.eng[0] : null };
      if (kind === "f") { var f = facts().filter(function (y) { return fkey(y) === k; })[0]; if (!f) return; rec.f = f; }
      else { var c = chartsNow().filter(function (y) { return y.key === k; })[0]; if (!c) return; rec.c = c; }
      st.seq.push(rec); if (i < 0) L.push(k);
    }
    function blocks() { var nf = nFigs(), nt = nTurnable(), nc = all("c").length, nb = (nf ? (asNow() === "row" ? Object.keys(all("f").reduce(function (o, x) { o[x.eng] = 1; return o; }, {})).length : asNow() === "turn" && nf > 1 ? 1 : nf) : 0) + (nt > 1 && casNow() === "turn" ? nc - nt + 1 : nc); return nb; }
    CZ = PORTAL.chooser.open({ id: "fb-win", title: tfOnly ? "Add to the turning figures" : tcOnly ? "Add to the turning charts" : "Add to the " + frName(d) + " tile", lede: into ? "Tick figures or charts of any dashboards; they join the block’s turn at its end." : "Real figures and charts, live from their source. Tick what you want; one press adds them as blocks.", stateId: "fb-state",
      search: { id: "fb-find", placeholder: "Search figures and charts", none: "Nothing here has those words." },
      go: { id: "fb-make", words: into ? "Add to the block" : "Add to the tile" },
      groups: [
        { id: "fb-from", title: "From", chips: true, sig: function () { return srcs.length; }, items: function () { return srcs.map(function (o) { return { key: o.key, name: o.name, own: !!o.own || !!o.doc, icon: o.mine ? FB_IC.f : KIND_IC.dashboard, attrs: { "data-src": o.key, "data-mine": o.mine ? "1" : null } }; }); },
        },
        { id: "fb-fig", title: "Figures", multi: true, wait: "Reading the figures\u2026", sig: function () { return st.src + (st.n || ""); },
          note: function () { var r = offer(); return r && !r.tiles ? "No tile of this dashboard shows a single figure: these are the totals of its measures. Tick one for a big figure, several for a row" : "Tick one for a big figure, several for a row"; }, items: function () {
          if (tcOnly) return []; var r = offer(); if (r && r.wait && !r.list.length) return null;
          return facts().map(function (f) { var k = fkey(f); return { key: k, name: f.label || "", line: f.line || f.text, attrs: { "data-fig": k }, draw: function () { return h("span", { cls: "fb-pf", translate: "no", text: String(f.v) }); } }; });
        } },
        { id: "fb-as", title: "As", row: true, sig: function () { return nFigs() > 1 ? "many" : "one"; }, items: function () {
          if (into || nFigs() < 2) return [];
          return [{ key: "big", name: "A big figure each", icon: FB_IC.fig, attrs: { "data-as": "big" } }, { key: "row", name: "One row of small figures", icon: FB_IC.row, attrs: { "data-as": "row" } }, { key: "turn", name: "Turning, one at a time", icon: FB_IC.spin, attrs: { "data-as": "turn" } }];
        } },
        { id: "fb-an", title: "Animate", row: true, choice: true, note: function () { return canAn() ? "" : AN_WHY; }, sig: function () { return canAn() ? "on" : "off"; }, items: function () {      // plan step U15f: on by default; since observation 460 there from the opening, greyed until what is ticked moves
          if (into) return [];
          var off = canAn() ? null : "true";
          return [{ key: "on", name: "Count up", icon: FB_IC.fig, hint: off ? AN_WHY : null, attrs: { "data-an": "on", "aria-disabled": off } }, { key: "off", name: "Stand still", icon: FB_IC.s, hint: off ? AN_WHY : null, attrs: { "data-an": "off", "aria-disabled": off } }];
        } },
        { id: "fb-ch", title: "Charts", note: "As they stand on the dashboard", multi: true, sig: function () { return st.src + (st.n || ""); }, items: function () { if (tfOnly) return []; return chartsNow().map(function (c) { var o = {}; Object.keys(c).forEach(function (k) { if (k !== "spec") o[k] = c[k]; }); o.attrs = { "data-ch": c.key }; return o; }); } },
        { id: "fb-cas", title: "Charts as", row: true, sig: function () { return nTurnable() > 1 ? "many" : "one"; }, items: function () {      // plan step U15b
          if (into || nTurnable() < 2) return [];
          return [{ key: "each", name: "Each a block of its own", icon: FB_IC.h, attrs: { "data-cas": "each" } }, { key: "turn", name: "Turning, one at a time", icon: FB_IC.spin, attrs: { "data-cas": "turn" } }];
        } }],
      chosen: function (g) { return g === "fb-from" ? st.src : g === "fb-fig" ? st.figs : g === "fb-ch" ? st.charts : g === "fb-as" ? asNow() : g === "fb-cas" ? casNow() : g === "fb-an" ? (!canAn() ? null : st.still ? "off" : "on") : null; },
      pick: function (g, k) {
        if (g === "fb-from") { if (st.src !== k) { st.by[st.src] = { figs: st.figs, charts: st.charts }; st.src = k; var was = st.by[k] || { figs: [], charts: [] }; st.figs = was.figs; st.charts = was.charts; } return; }
        if (g === "fb-as") { st.as = k; return; }
        if (g === "fb-cas") { st.cas = k; return; }
        if (g === "fb-an") { if (canAn()) st.still = k === "off"; return; }
        tick(g === "fb-fig" ? "f" : "c", k);
      },
      state: function () {
        if (into) { var ni = into.t === "tfig" ? nFigs() : nTurnable(); if (!ni) return { text: into.t === "tfig" ? "Tick a figure." : "Tick a chart.", ok: false }; return { text: ni === 1 ? (into.t === "tfig" ? "1 figure will join the block." : "1 chart will join the block.") : ni + (into.t === "tfig" ? " figures will join the block." : " charts will join the block."), ok: true }; }
        var nb = blocks();
        if (!nb) return { text: "Tick a figure or a chart.", ok: false };
        return { text: nb === 1 ? "1 block will be added." : nb + " blocks will be added.", ok: true };
      },
      make: function () { fbMake(d, st, asNow(), casNow(), into); } });
  }
  // the blocks made of what was ticked, in the order it was ticked; a turning block's items by the pure rule PORTAL.homeplan.spin
  function fbFigItem(x) { return Object.assign({}, x.f.ref, x.name ? { n: x.name } : null); }
  function fbChartItem(x) {
    var c = x.c; if (!c || !c.spec) return null; var y = { from: c.spec.from, name: c.spec.it.name, n: x.name }; if (c.spec.it.std) y.std = c.spec.it.std; else y.kpi = c.spec.it.kpi; return y;
  }
  function fbMake(d, st, as, cas, into) {
    var SP = HPL && HPL.spin, F = st.seq.filter(function (x) { return x.kind === "f" && x.eng && x.f; }), C = st.seq.filter(function (x) { return x.kind === "c"; });
    if (into) {
      if (!SP) return;
      var items = into.t === "tfig" ? F.map(fbFigItem) : C.map(fbChartItem).filter(Boolean); if (!items.length) return;
      frDo(function (f) { var l = JSON.parse(JSON.stringify(fbOf(d))), nb = l[into.i] && l[into.i].t === into.t ? SP.add(l[into.i], items) : null; if (nb) { l[into.i] = nb; f.tiles[d.key] = l; } }, items.length === 1 ? "Added to the block" : items.length + " added to the block");
      return;
    }
    var add = [];
    if (F.length > 1 && as === "turn" && SP) { var tb = SP.clean({ t: "tfig", sz: "f", f: F.map(fbFigItem) }); if (tb) add.push(tb); }
    else if (F.length > 1 && as === "row") {
      var bySrc = [], at = {}; F.forEach(function (x) { var k = x.eng; if (at[k] == null) { at[k] = bySrc.length; bySrc.push({ n: x.name, l: [] }); } bySrc[at[k]].l.push(x.f); });
      bySrc.forEach(function (g) { add.push({ t: "row", n: g.n, f: g.l.map(function (f) { return f.ref; }) }); });
    } else F.forEach(function (x) { add.push(Object.assign({ t: "fig", n: x.name }, x.f.ref)); });
    var T = C.filter(function (x) { return /^e:/.test(x.k); }), spun = T.length > 1 && cas === "turn" && SP;
    if (spun) { var cb = SP.clean({ t: "tchart", sz: "f", c: T.map(fbChartItem).filter(Boolean) }); if (cb) add.push(cb); }
    C.forEach(function (x) {
      var k = x.k, nm = x.name;
      if (spun && T.indexOf(x) >= 0) return;
      if (k === "c:slides") add.push({ t: "slides" }); else if (k === "c:own") add.push({ t: "own" });
      else if (x.c && x.c.spec) { var y = { t: "far", from: x.c.spec.from, n: nm, name: x.c.spec.it.name }; if (x.c.spec.it.std) y.std = x.c.spec.it.std; else y.kpi = x.c.spec.it.kpi; add.push(y); }
    });
    if (!add.length) return;
    if (st.still) add.forEach(function (b) { var lk = HPL && HPL.look(b.t); if (lk && (lk.counts || lk.turns)) b.anim = 0; });      // "Stand still" chosen in Add a block (plan step U15f)
    frDo(function (f) { var l = JSON.parse(JSON.stringify(fbOf(d))); f.tiles[d.key] = l.concat(add).slice(0, FB_MAX); }, add.length === 1 ? "1 block added" : add.length + " blocks added");
  }
  function home() {
    var DOC = PORTAL.shell.documents, can = !!(DOC && DOC.can()), W = PORTAL.workspace, all = homeDocs();
    all = frOrder(all);                                               // the reader's own order, once arranged (step N8)
    var pinOn = !FR.off.pinned, pins = FR.pin.map(function (k) { return all.filter(function (d) { return d.key === k; })[0]; }).filter(function (d) { return d && (arr || FR.hide.indexOf(d.key) < 0); });
    // the folders (step N9): the user's own sections, each with its colour and the folder it stands in
    var FO = W && W.sections.folders ? W.sections.folders() : [], fby = {};
    if (!W) {                                                          // a downloaded file has no workspace: the folders it was saved with stand in its block of sections, read-only
      var FX = (SX && SX.folders && typeof SX.folders === "object") ? SX.folders : {};
      FO = (Array.isArray(FX.list) ? FX.list : []).map(function (f) { return { id: String(f.id), name: String(f.name || ""), c: /^#[0-9A-Fa-f]{6}$/.test(f.c || "") ? f.c : "", "in": f["in"] ? String(f["in"]) : "", k: String(f.k || "") }; });
      all.forEach(function (d) { var f = FX.file && FX.file[d.key]; d.folder = typeof f === "string" ? f : null; });
    }
    FO.forEach(function (f) { fby[f.id] = f; });
    // each list shows its own folders (step HO2, observation 496; the rule: PORTAL.homeplan.folders): `sees` those of the kind shown and
    // what each holds there, `folders` the same as the menus list them (one array, filled again as the kind changes)
    var folders = [], fnames = {}, sees = {};
    FO.forEach(function (f) { fnames[f.id] = f.name; });
    function seeFolders(docs) {
      sees = HPL.folders(FO, docs, DV.kind, withSrc()); folders.length = 0;
      (function walk(up, depth) { FO.forEach(function (f) { if ((f["in"] || "") !== up || !sees[f.id]) return; folders.push({ id: f.id, name: f.name, depth: depth }); walk(f.id, depth + 1); }); })("", 0);
      if (DV.folder && !sees[DV.folder]) { DV.folder = ""; dvKeep(); }
    }
    function newInto() { return DV.kind === "data" ? null : DV.folder || null; }      // a folder of data sources takes no presentation or dashboard made while it is open
    var grid = h("div", { cls: "doors docs-grid", id: "docs-grid", role: "list" });
    var countEl = h("small", { cls: "docs-count" });
    // under All the data sources stand after the documents, in a grid of their own under their own heading (observation 522, "Show them in
    // All"; point F222); never in a downloaded file, which holds none
    var srcs = h("div", { cls: "doors docs-grid docs-groups", id: "docs-srcs", role: "list", hidden: "" });
    function withSrc() { return DV.kind === "all" && !!(PORTAL.shell.pages && PORTAL.shell.pages.factory) && !document.documentElement.hasAttribute("data-file"); }
    function draw() {
      var q = DV.q.trim().toLowerCase(), n = 0, data = DV.kind === "data", both = withSrc();
      grid.textContent = ""; srcs.textContent = ""; turns = []; shutMenu();
      grid.classList.toggle("docs-groups", data);                   // tiles stay under their group's heading (step DA3b2)
      var G = data || both ? srcGroups() : null, every = G ? all.concat(G.docs) : all; seeFolders(every);
      if (data) drawData(G);
      else all.forEach(function (d) {
        if (!arr && FR.hide.indexOf(d.key) >= 0) return;               // hidden from the front page (the document is kept): shown faded while arranging
        if (pinOn && pins.indexOf(d) >= 0) return;                      // it stands in the pinned row
        if (!q && (d.folder || "") !== DV.folder) return;              // a folder shows what is in it; the top what is in none; a search looks in every folder (step N9)
        if (DV.kind !== "all" && d.kind !== DV.kind) return;
        var text = [d.name, fnames[d.folder] || "", KIND_NAME[d.kind], d.file || ""].join(" ").toLowerCase();
        if (q && q.split(/\s+/).some(function (w) { return text.indexOf(w) < 0; })) return;
        var cl = docTile(d, folders, can && !d.locked, d.folder && d.folder !== DV.folder ? fnames[d.folder] : null); if (arr) frTools(cl, d);
        grid.appendChild(cl); n++;
      });
      if (both) n += srcTiles(G, srcs);
      srcs.hidden = !srcs.children.length; grid.hidden = both && !grid.children.length && !srcs.hidden;
      if (!data) countEl.textContent = n === every.length ? (n === 1 ? "1 document" : n + " documents") : n + " of " + every.length;
      if (!n && !data && !every.length && !q) grid.appendChild(startHere());
      else if (!n && !data) grid.appendChild(h("p", { cls: "vis-wait docs-none", id: "docs-none", text: q ? "Nothing matches “" + DV.q.trim() + "”." : DV.folder ? noneIn() : every.length ? "Every document stands in a folder." : "No documents of this kind yet." }));
      paintPath(); paintCards();
      if (pinSec) pinSec.hidden = data;                                // a data source is pinned nowhere (step DA3b1)
    }
    function noneIn() { return can ? "This folder is empty. Drag a tile onto its card, or put one in from the three dots on its tile." : "This folder is empty."; }
    // a home with no document in it (every one deleted, or none made yet) says how to start (step HO1): the row stands over it with New as
    // always; where the reader has data sources already, the way to them: under Dashboards and Presentations they do not show
    function startHere() {
      // never `factory()` here: it makes the drive ready, which asks its service as the app opens
      var PG = PORTAL.shell.pages, go = null;
      if (PG && PG.list().length && PG.factory && !document.documentElement.hasAttribute("data-file")) { go = h("button", { type: "button", cls: "btn", id: "docs-tosrc" }, [icon(KIND_IC.data), h("span", { text: "Data sources" })]); go.addEventListener("click", function () { PORTAL.docsKind("data"); }); }
      return h("div", { cls: "docs-none docs-nosrc", id: "docs-none" }, [h("p", { cls: "vis-wait", text: can ? "Nothing here yet. Press New to start a dashboard or a presentation, or to bring in your data." : "There are no documents here yet." }), go]);
    }
    // ---- the Data Factory on the home (plan step DA3b1; under All too since observation 522): under the kind Data
    // Factory the grid shows one tile for each data source of the reader's own, in the groups PORTAL.sources.tiles gives (Your figures,
    // Older sources), through the home's one tile (`docTile`) and its three dots. The sources come from the shell
    // (PORTAL.shell.pages.factory) and are never among the documents: no pin, order or store learns of them; the folders take them by their tile's key (step HO2).
    var pinSec = null, leftAt = 0;
    // a sheet started empty and never saved (step SV1): one calm line over the sources, the newest of them, gone on with or let go
    function drawLeft(PG) {
      var me = ++leftAt; if (PG && PG.can() && PG.fresh) PG.fresh.left().then(function (x) {
        if (me !== leftAt || DV.kind !== "data") return; var old = grid.querySelector("#docs-left"); if (old) old.remove(); if (!x) return;
        PORTAL.late().then(function () {
          if (me !== leftAt || DV.kind !== "data") return; var b = function (t, fn) { var e = h("button", { type: "button", cls: "seg-b", text: t }); e.addEventListener("click", fn); return e; };
          grid.insertBefore(h("div", { cls: "docs-gh ds-ask", id: "docs-left" }, [h("p", {}, [h("span", { text: "A new sheet that is not saved, from" }), h("span", { text: " " + PORTAL.unsaved.since(x.head) + "." })]), h("div", { cls: "seg", role: "group", "aria-label": "A new sheet that is not saved" }, [b("Go on", function () { PG.fresh.again(x); }), b("Let it go", function () { PG.fresh.drop(x.id).then(function () { drawLeft(PG); }); })])]), grid.firstChild);
        });
      });
    }
    function srcGroups() {
      var PG = PORTAL.shell.pages, F = PG && PG.factory ? PG.factory() : null, may = !!(PG && PG.can()), docs = [];
      var groups = (F ? PORTAL.sources.tiles(F.list, F) : []).map(function (g) { return { g: g, docs: g.tiles.map(function (t) {
        var key = t.route, d = { key: key, href: "#" + key, kind: "data", name: t.name, src: t, may: may, folder: W && W.sections.folder ? W.sections.folder(key) : null };
        docs.push(d); return d; }) }; });
      // the source made from inside a folder stands in it, whichever way it was made (a file, several sheets, an empty sheet)
      var SN = DV.src, fresh = SN && W && W.sections.file ? docs.filter(function (d) { return SN.had.indexOf(d.key) < 0; }) : [];
      if (fresh.length) { DV.src = null; dvKeep(); fresh.forEach(function (d) { if (!d.folder) { W.sections.file(d.key, SN.f); d.folder = W.sections.folder(d.key); } }); }
      return { groups: groups, docs: docs };
    }
    function srcInto() { DV.src = null; if ((DV.kind === "data" || withSrc()) && DV.folder) DV.src = { f: DV.folder, had: srcGroups().docs.map(function (d) { return d.key; }) }; dvKeep(); }
    // the tiles of the data sources, each group under its heading, into `box`: the grid under Data sources, their own grid under All, where
    // the first heading says what they are. -> how many show
    function srcTiles(G, box) {
      var q = DV.q.trim(), n = 0, all1 = DV.kind === "all";
      G.groups.forEach(function (x) {
        var g = x.g, found = PORTAL.sources.find(g.tiles, DV.q), shown = x.docs.filter(function (d) { return found.indexOf(d.src) >= 0 && (q || (d.folder || "") === DV.folder); });      // a search looks in every folder, as among the documents
        if (!shown.length) return; n += shown.length; var own = all1 && g.id === "mine";
        box.appendChild(h("div", { cls: "docs-gh", "data-group": g.id }, [h("h3", { cls: "fa-bh", text: own ? "Data sources" : g.name }), g.line ? h("small", { text: g.line }) : null]));
        shown.forEach(function (d) { box.appendChild(docTile(d, folders, can, d.folder && d.folder !== DV.folder ? fnames[d.folder] : null)); });
      });
      return n;
    }
    function drawData(G) {
      var PG = PORTAL.shell.pages, may = !!(PG && PG.can()), q = DV.q.trim(), total = G.docs.length, n = 0;
      drawLeft(PG);
      // New data source stands in the empty place alone (step HO1, observation 483: beside Your figures "It's a duplication. Remove that
      // option"): the same act and words as New's line (`docs-new-src`), a data source by itself
      var bringBtn = function () { var b = h("button", { type: "button", cls: "btn pri", id: "docs-bring" }, [icon(["M12 5v14", "M5 12h14"]), h("span", { text: "New data source" })]); b.addEventListener("click", function () { PG.bringSource(); }); return b; };
      n = srcTiles(G, grid);
      countEl.textContent = n === total ? (n === 1 ? "1 data source" : n + " data sources") : n + " of " + total;
      if (n) return;
      if (total || DV.folder) { grid.appendChild(h("p", { cls: "vis-wait docs-none", id: "docs-none", text: q ? "Nothing matches “" + q + "”." : DV.folder ? noneIn() : "Every data source stands in a folder." })); return; }
      var bring = may ? bringBtn() : null;
      grid.appendChild(h("div", { cls: "docs-none docs-nosrc", id: "docs-none" }, [h("p", { cls: "vis-wait", text: "Nothing here yet. Bring a file, or start with an empty sheet to paste or type into: each becomes a data source, and a dashboard can be made from it at any time." }), bring]));
    }
    // ---- the folders as a row of small cards above the documents (step N9; the owner's observation 75, "A · Folder cards row", the
    // mock's section 4): the folders of the folder that shows (at the top, those in none), each its colour, its name and what it
    // holds; a click opens it and the heading becomes a path; a dashed "New folder" card makes one in place; a tile dragged onto a
    // card is filed there (a tile is a link the browser drags; while arranging, by its grip); the three dots of a card: open, a
    // folder inside, rename, colour (the default and Pick a colour), move into another folder, delete (what was in it goes to the
    // folder above, with Undo). "Manage" left this row (plan step U15,
    // the owner's observation 121): "Arrange Home Page" is an icon at the row's right, beside Recently deleted and New. The cards are put in order by a grip (PORTAL.reorder). Not for a
    // viewer, not in a file: there the cards open and nothing else.
    var FD_IC = ["M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"], FD_DEF = function () { var C = PORTAL.colour; return C && C.def ? C.def().hex : "#06AEFE"; };
    var cards = h("div", { cls: "fd-row", id: "fd-row", role: "list", "aria-label": "Folders" }), making = false;
    function holdsSay(n) {                                            // what the open list sees in it ("3 dashboards"; step HO2)
      var w = { data: "data source", dashboard: "dashboard", presentation: "presentation" }[DV.kind] || "document";
      return n.subs ? (n.docs + " · " + (n.subs === 1 ? "1 folder" : n.subs + " folders")) : n.docs ? n.docs + " " + w + (n.docs === 1 ? "" : "s") : "Empty";
    }
    function openFolder(id) { DV.folder = id || ""; DV.src = null; dvKeep(); draw(); if (PORTAL.shell.navPaint) PORTAL.shell.navPaint(); }
    // the bar's Back steps up out of the folder shown (observation 406), then leaves the home as before; `ask` only asks whether it would
    PORTAL.shell.upFirst = function (ask) {
      var sh = PORTAL.shell.shown; if (!DV.folder || !sh || sh.h !== "home" || !fby[DV.folder]) return false;
      if (!ask) openFolder(fby[DV.folder]["in"] || ""); return true;
    };
    function fileIn(key, fid) {                                       // a tile dropped on a card, or put in by its three dots
      var was = W.sections.folder(key) || ""; if (was === (fid || "")) return; DOC.move(key, fid);
      homeSay(fid ? "Filed in “" + fnames[fid] + "”" : "Taken out of “" + fnames[was] + "”", function () { DOC.move(key, was); });
    }
    var onto = { box: cards, of: ".fd-card[data-fid]", drop: function (k, card) { fileIn(k, card.getAttribute("data-fid")); } };
    function paintCards() {
      cards.textContent = "";
      var here = FO.filter(function (f) { return (f["in"] || "") === DV.folder && sees[f.id]; });
      here.forEach(function (f) {
        var n = sees[f.id], c = f.c || FD_DEF();
        var ic = h("span", { cls: "fd-ic", "aria-hidden": "true" }, [icon(FD_IC)]); ic.style.color = c;
        var op = h("button", { type: "button", cls: "fd-open", title: "Open " + f.name }, [ic, h("span", { cls: "fd-t" }, [h("b", { translate: "no", text: f.name }), h("small", { text: holdsSay(n) })])]);
        op.addEventListener("click", function () { openFolder(f.id); });
        var card = h("div", { cls: "fd-card" + (f.c ? " own-c" : ""), role: "listitem", "data-fid": f.id, "data-key": f.id }, [op]);
        if (can) {
          var gr = h("button", { type: "button", cls: "fd-grip", title: "Drag to put it elsewhere (Alt and an arrow)", "aria-label": "Move " + f.name + " (Alt and an arrow)" }, [icon(FR_IC.grip)]);
          var mb = h("button", { type: "button", cls: "fd-more", title: "More for this folder", "aria-label": "More for " + f.name, "aria-haspopup": "menu" }, [icon(["M5 12h.01", "M12 12h.01", "M19 12h.01"])]);
          mb.addEventListener("click", function (e) { e.stopPropagation(); folderMenu(mb, f); });
          card.appendChild(gr); card.appendChild(mb);
        }
        cards.appendChild(card);
      });
      if (can && W && W.sections.make) {
        if (making) cards.appendChild(maker());
        else {
          var nw = h("button", { type: "button", cls: "fd-card fd-new", id: "fd-new", role: "listitem" }, [icon(["M12 5v14", "M5 12h14"]), h("span", { text: DV.folder ? "New folder inside" : "New folder" })]);
          nw.addEventListener("click", function () { making = true; paintCards(); var i = root.getElementById("fd-name"); if (i) i.focus(); });
          cards.appendChild(nw);
        }
      }
      cards.hidden = !cards.children.length;
    }
    // a folder made in place: its colour (the default; Pick a colour opens the app's one Colours window) and its name
    function maker() {
      var col = "", nm0 = h("input", { type: "text", id: "fd-name", maxlength: "60", placeholder: "Name of the folder", "aria-label": "Name of the new folder" });
      var dot = h("button", { type: "button", cls: "fd-ic fd-dot", id: "fd-colour", title: "Pick a colour", "aria-label": "Pick a colour" }, [icon(FD_IC)]); dot.style.color = FD_DEF();
      dot.addEventListener("click", function () { var C = PORTAL.colour; if (C && C.open) C.open({ value: col || FD_DEF(), label: "Folder", ondone: function (hex) { col = hex === FD_DEF() ? "" : hex; dot.style.color = hex; nm0.focus(); } }); });
      var ok = h("button", { type: "button", cls: "btn pri fd-ok", id: "fd-make", title: "Make the folder" }, [icon(["M5 12l5 5 9-10"]), h("span", { text: "Create" })]);      // the house's main button, never a tile (observation 400)
      function make() { var t = nm0.value.replace(/\s+/g, " ").trim(); if (!t) { nm0.focus(); return; } var id = W.sections.make(t, col || null, DV.folder || null, DV.kind); making = false; if (!id) { homeSay("You have 48 folders: delete one to make another"); return; } FO = W.sections.folders(); render(true); }
      ok.addEventListener("click", make);
      nm0.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); make(); } else if (e.key === "Escape") { e.preventDefault(); making = false; paintCards(); } });
      nm0.addEventListener("blur", function () { setTimeout(function () { if (making && !nm0.value.trim() && root.activeElement !== nm0 && !document.querySelector(".cw")) { making = false; paintCards(); } }, 200); });
      return h("div", { cls: "fd-card fd-making", role: "listitem" }, [dot, nm0, ok]);
    }
    function folderMenu(btn, f) {
      var rows = [];
      function mi(id, ic, t, fn, more) { rows.push(Object.assign({ k: id, ic: ic, t: t, fn: fn }, more || {})); }
      mi("open", ARROW, "Open", function () { openFolder(f.id); });
      mi("inside", ["M12 10v6", "M9 13h6"].concat(FD_IC), "New folder inside", function () { openFolder(f.id); making = true; paintCards(); var i = root.getElementById("fd-name"); if (i) i.focus(); });
      mi("rename", ["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4"], "Rename…", function () { fdRename(f); });
      // its colour: the default and Pick a colour (step N4's one rule)
      var C = PORTAL.colour, menu = null;
      if (C && C.two) {
        var two = C.two({ id: "fd-col", label: "Colour of " + f.name, now: function () { return { hex: f.c || FD_DEF() }; }, take: function () { menu.shut(); W.sections.colour(f.id, null); render(true); },
          pick: function () { menu.shut(); C.open({ value: f.c || FD_DEF(), label: f.name, ondone: function (hex) { W.sections.colour(f.id, hex === FD_DEF() ? null : hex); render(true); } }); } });
        rows.push({ head: "Colour", cls: "doc-mh" }, h("div", { cls: "fd-mcol" }, [two.el]));
      }
      // into another folder (never itself or one below it), or to the top
      var below = {}; (function mark(id) { below[id] = 1; FO.forEach(function (x) { if (x["in"] === id) mark(x.id); }); })(f.id);
      var to = folders.filter(function (x) { return !below[x.id] && x.id !== (f["in"] || ""); });
      if (to.length || f["in"]) {
        rows.push({ head: "Move into", cls: "doc-mh" });
        if (f["in"]) mi("to-top", ["M12 19V5", "M6 11l6-6 6 6"], "The top", function () { W.sections.nest(f.id, null); render(true); }, { at: { "data-to": "" } });
        to.forEach(function (x) { mi("to", FD_IC, x.name, function () { W.sections.nest(f.id, x.id); render(true); }, { own: true, at: { "data-to": x.id }, pad: 10 + 14 * x.depth }); });
      }
      mi("delete", ["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"], "Delete", function () {
        var up = f["in"] || "", was = W.sections.remove(f.id); if (!was) return; if (DV.folder === f.id) DV.folder = up;
        homeSay("Folder deleted: what was in it is in " + (up ? "“" + fnames[up] + "”" : DV.kind === "data" ? "Data sources" : "Your documents"), function () { W.sections.back(was); });
      }, { bad: true, cls: "fd-del" });
      menu = homeMenu(btn, rows, { cls: "doc-menu fd-menu" });
    }
    function fdRename(f) {
      var card = cards.querySelector('.fd-card[data-fid="' + f.id + '"]'), b = card && card.querySelector(".fd-t b"); if (!b) return;
      card.classList.add("fd-naming");      // the card stands back: the field alone (observation 400)
      var was = f.name, said = null;
      homeName(b, { was: was, max: 60, back: '.fd-card[data-fid="' + f.id + '"] .fd-more', label: "Name of the folder",
        keep: function (t) { W.sections.rename(f.id, t); said = { text: "Renamed: " + t, undo: function () { W.sections.rename(f.id, was); } }; return true; },
        empty: function (w) { said = { text: w }; }, done: function () { if (said) homeSay(said.text, said.undo); else render(true); } });
    }
    // the heading as a path while a folder is open: "Board pack › 2027", each step a way back (observation 406: no "Your documents" step)
    var pathEl = h("nav", { cls: "docs-path", id: "docs-path", "aria-label": "Where you are" });
    function paintPath() {
      title.classList.toggle("docs-off", !DV.folder);                // the path shows as the folder opens, not first when the page is drawn again (step HO2)
      pathEl.textContent = ""; var chain = []; for (var at = DV.folder; at && fby[at]; at = fby[at]["in"] || "") chain.unshift(fby[at]);
      // inside a folder, its name alone (observation 406); the home's own row has no "Your documents" heading (observation 407)
      chain.forEach(function (f, i) {
        if (i) pathEl.appendChild(h("span", { cls: "docs-psep", "aria-hidden": "true", text: "›" }));
        if (i === chain.length - 1) { var cur = h("h2", { translate: "no", cls: "docs-pnow sc-t", text: f.name, title: f.name, "aria-current": "page" }); var ic = h("span", { cls: "fd-ic", "aria-hidden": "true" }, [icon(FD_IC)]); ic.style.color = f.c || FD_DEF(); pathEl.appendChild(ic); pathEl.appendChild(cur); }
        else { var st = h("button", { type: "button", cls: "docs-pstep", "data-fid": f.id, translate: "no", text: f.name, title: f.name }); st.addEventListener("click", function () { openFolder(f.id); }); pathEl.appendChild(st); }
      });
    }
    if (can) {                                                         // the order of the folders: a card's grip, or Alt and an arrow on it
      PORTAL.reorder(cards, { of: ".fd-card[data-fid]", grip: ".fd-grip", order: function (keys) {
        var was = FO.map(function (f) { return f.id; }); W.sections.order(keys.concat(was.filter(function (k) { return keys.indexOf(k) < 0; }))); render(true);
        PORTAL.said.say("Folder moved", { here: true, undo: function () { W.sections.order(was); render(true); } }); } });
      // a tile dragged onto a folder's card is filed there; while arranging its grip drags it (below)
      if (!arr) [grid, srcs].forEach(function (g) { PORTAL.reorder(g, { of: ".doc-cell.can", to: function () { return []; }, onto: onto }); });
    }
    // the tools: the title and the count, a search, the kind, and on the right the page's tools and New (the looks are in Settings alone: Design themes)
    // the search's words follow the kind (step DA3c4b, the owner: "Search your data sources" under Data sources)
    function qOf() { return DV.kind === "data" ? "Search your data sources" : "Search your documents"; }
    function qPaint() { var w = qOf(); search.placeholder = w; search.setAttribute("aria-label", w); if (qb) { qb.title = w; qb.setAttribute("aria-label", w); } }
    var qWords = qOf();
    var search = h("input", { type: "search", id: "docs-search", placeholder: qWords, "aria-label": qWords }); search.value = DV.q;
    search.addEventListener("input", function () { DV.q = search.value; dvKeep(); draw(); });
    var kind = h("select", { id: "docs-kind", "aria-label": "Kind of document" }, [h("option", { value: "all", text: "All" })].concat(HPL.KINDS.filter(function (k) { return k !== "data" || (PORTAL.shell.pages && PORTAL.shell.pages.factory && !document.documentElement.hasAttribute("data-file")); })
      .map(function (k) { return h("option", { value: k, text: { data: "Data sources", dashboard: "Dashboards", presentation: "Presentations" }[k] }); })));      // in the one order of the kinds (observation 520). The Data Factory (step DA3b1): the reader's own data sources; never in a downloaded file
    if (DV.kind === "data" && kind.options.length < 4) DV.kind = "all";
    kind.value = DV.kind; kind.addEventListener("change", function () { DV.kind = kind.value; DV.src = null; dvKeep(); qPaint(); draw(); document.dispatchEvent(new CustomEvent("portal:docskind")); });
    // the row's right end (step HO1, observation 483): the page's own tools, how the documents show, what is put away, New last; every one
    // of them the control's height, on one line, and the row ends where the tiles end
    // the home's own tools of the top bar (step CS1, observation 401: the pencil, Present, Download, the eye list, Actions and decisions):
    // the bar's own buttons, handed to this place (`PORTAL.shell.barDown`); a phone keeps them in the bar's sheet
    var dn = h("span", { cls: "docs-dn" }), acts = h("div", { cls: "docs-acts" }, [dn]);
    if (frCan()) {                                                    // List, Small tiles, Big tiles (step HO1, observation 487): one icon under every kind; the panel's row View is the same choice
      var vNow = FR_VW.filter(function (o) { return o[0] === (FR.view || "big"); })[0], vb = h("button", { type: "button", cls: "btn docs-ib", id: "docs-view", title: "View", "aria-label": "View", "aria-haspopup": "menu" }, [icon(vNow[2])]);
      vb.addEventListener("click", function () { homeMenu(vb, FR_VW.map(function (o) { return { id: "docs-v-" + o[0], role: "menuitemradio", on: o[0] === vNow[0], ic: o[2], t: o[1], fn: function () { frView(o[0]); var b = root.getElementById("docs-view"); if (b) b.focus({ preventScroll: true }); } }; }), { cls: "doc-menu docs-vmenu" }); });
      acts.appendChild(vb);
    }
    var SHF = PORTAL.shell.shelf, shN = SHF && SHF.can() ? SHF.count() : null;
    if (can && shN && (shN.archived || shN.deleted)) {                // what is put away: one small window, two parts (plan step S12b); an icon named on hover, no number (observation 483)
      var shT = shN.archived && shN.deleted ? "Archived and deleted" : shN.archived ? "Archived" : "Recently deleted";
      var shb = h("button", { type: "button", cls: "btn docs-ib docs-shelf", id: "docs-shelf", title: shT, "aria-label": shT }, [icon(shN.archived ? ["M3 5h18v4H3z", "M5 9v10h14V9", "M10 13h4"] : FR_IC.bin)]);
      shb.addEventListener("click", function () { SHF.open(); });
      acts.appendChild(shb);
    }
    if (can) {
      var nb = h("button", { type: "button", cls: "btn pri docs-new", id: "docs-new", "aria-haspopup": "menu" }, [icon(["M12 5v14", "M5 12h14"]), h("span", { text: "New" })]);
      nb.title = "New";
      nb.addEventListener("click", function (e) {
        e.stopPropagation();
        // New dashboard and New presentation open the New screen, the one place to start (round step R4; step NW1: its ways on top); From a
        // template and From a description left this menu
        // step N2 (the owner's observations 65, 66 and 75): a compact list, an icon and a name each (the longer words said under the pointer);
        // the assistant is "Create with Madav", and New data source (step DA3d1; the owner, 21 December 2026: "Replace it": the line Data sources, which only showed the list, is deleted); "Bring in a
        // presentation" left this menu (step OL-SD, the owner's observation 290: "Why can't this be inside the new presentation option?"): it
        // is the card Upload of Start a presentation
        var SRC = PORTAL.shell.pages && PORTAL.shell.pages.bringSource && PORTAL.shell.pages.can() ? PORTAL.shell.pages.bringSource : null;
        // each kind's line in the one order of the kinds, the assistant's last, as it is no kind (observation 520)
        var LN = { data: SRC ? ["docs-new-src", KIND_IC.data, "New data source", "A file, a folder, a drive or an empty sheet", function () { srcInto(); SRC(); }] : null,
          dashboard: ["docs-new-dash", KIND_IC.dashboard, "New dashboard", "Start blank, from a data source or from your dashboards", function () { DOC.newDashboard(newInto()); }],
          presentation: ["docs-new-deck", KIND_IC.presentation, "New presentation", "Start blank, from a file or from your presentations, in the theme you choose", function () { DOC.newDeck(newInto()); }] };
        var lines = HPL.KINDS.map(function (k) { return LN[k]; }).concat([PORTAL.shell.assist && PORTAL.shell.assist.can() ? ["docs-new-ask", ["M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"], "Create with Madav", "Say what to make, in your words", function () { PORTAL.shell.assist.open(); }] : null]).filter(Boolean);
        // New handed to a phone's top bar: its menu by the bar's key (observation 368)
        var bar = PORTAL.shell.barNewKey && PORTAL.shell.barNewKey(), at = nb.getClientRects().length ? nb : bar || nb;
        homeMenu([at, nb], lines.map(function (o) { return { id: o[0], title: o[3], ic: o[1], t: o[2], fn: function () { o[4](); } }; }), { cls: "doc-menu docs-newmenu" });
      });
      acts.appendChild(nb);
      // on a phone and a tablet New stands on the top bar (observation 368 (c)): handed over once drawn, and hidden here while it is
      if (PORTAL.shell && PORTAL.shell.barNew && !document.documentElement.hasAttribute("data-file")) { acts.classList.add("new-inbar"); requestAnimationFrame(function () { if (nb.isConnected && !PORTAL.shell.barNew(nb)) acts.classList.remove("new-inbar"); }); }
    }
    // plan step U14 (the owner's observation 120): one row, never two (its order since step HO1: the kinds and the search at the left, the page's
    // tools, View, Recently deleted and New at the right); "Your documents · N documents" off the screen (its code kept: the owner chose "Off the screen only"),
    // the path kept while a folder is open (the way back); as the window narrows the controls show their icons alone, by the pure rule
    // PORTAL.barplan.row (templates/barplan.js), each named on hover and to a screen reader
    var title = h("div", { cls: "docs-title" }, [pathEl, countEl]);
    // a phone (observation 358, the owner: "make the search line a search icon, and when clicked, open a search tab for the user to
    // enter. Keep it in the same row as the rest"): at 640 and narrower the search is a key of the row; pressed, the field takes the row
    // with a × that closes it and clears what was typed (Escape too); a search typed before opens with the field
    var qb = h("button", { type: "button", cls: "btn docs-qb", id: "docs-qb", title: qWords, "aria-label": qWords }, [icon(["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z", "M20 20l-4-4"])]);
    var qx = h("button", { type: "button", cls: "btn docs-qx", id: "docs-qx", title: "Close the search", "aria-label": "Close the search" }, [icon(["M7 7l10 10", "M17 7L7 17"])]);
    var bar = h("div", { cls: "docs-bar" + (arr ? " fa-fixed" : "") + (DV.q ? " q-open" : ""), id: "docs-bar" }, [title, h("div", { cls: "docs-kinds" }, [kind]), qb, h("label", { cls: "docs-find" }, [search]), qx,
      arr ? h("span", { cls: "fa-lock", title: "The row with search, kinds and New always stands" }, [icon(FR_IC.lock), h("span", { text: "Always here" })]) : null, acts]);
    if (PORTAL.shell.barDown) PORTAL.shell.barDown(dn);
    qb.addEventListener("click", function () { bar.classList.add("q-open"); search.focus(); });
    qx.addEventListener("click", function () { bar.classList.remove("q-open"); if (search.value) { search.value = ""; DV.q = ""; dvKeep(); draw(); } qb.focus(); });
    search.addEventListener("keydown", function (e) { if (e.key === "Escape" && bar.classList.contains("q-open")) { e.stopPropagation(); qx.click(); } });
    // a tap anywhere else cancels an empty search (observation 368 (d): "when I click somewhere on the phone, it should cancel the search"):
    // with nothing typed the field closes; with words typed it stays, since they are what the documents show (its × clears them)
    var qAway = function (e) {
      if (!bar.isConnected) { document.removeEventListener("pointerdown", qAway, true); return; }
      if (!bar.classList.contains("q-open") || search.value) return;
      var path = e.composedPath ? e.composedPath() : [e.target]; if (path.indexOf(bar) >= 0) return;
      bar.classList.remove("q-open"); search.blur();
    };
    document.addEventListener("pointerdown", qAway, true);
    // a file dropped anywhere on the home starts the way from a file (piece 4 builds it out)
    if (can && PORTAL.shell.pages && PORTAL.shell.pages.can() && !root._drop) {
      root._drop = true; var veil = h("div", { cls: "docs-drop", hidden: "" }, [h("div", {}, [icon(["M12 15V3", "M7 8l5-5 5 5", "M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"]), h("b", { text: "Drop the file here" }), h("small", { text: "Excel, CSV or JSON makes a data source; PowerPoint, Markdown or HTML a presentation. Read on this device, kept in this browser." })])]);
      root.appendChild(veil);
      // the engine's one drop zone (observation 396): what is made asks Upload on its own surface (PORTAL.shell.documents.drop)
      if (PORTAL.bringin) PORTAL.bringin.zone(root.host, { when: function (e) { return onHome() && !e.defaultPrevented; }, at: function () { return null; }, veil: function (on) { veil.hidden = !on; }, take: function (f) { srcInto(); PORTAL.shell.documents.drop(f, newInto()); } });
    }
    draw();
    // the blocks of the page in the reader's order (step N8): the band, the pinned row, recently opened, the documents; the row with
    // search, kinds and New always stands where the documents stand
    if (arr) {
      [grid, srcs].forEach(function (g) { g.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a") && !e.target.closest(".fb-an")) e.preventDefault(); }, true); });      // while arranging a tile is not opened
      PORTAL.reorder(grid, { of: ".doc-cell", grip: ".fa-grip", onto: can ? onto : null, order: function (keys) { frDo(function (f) { f.order = "mine"; f.keys = frPut(keys, all); }, "Your order"); } });      // a tile dropped on a folder's card is filed there (step N9)
    }
    var out = [];
    FR.blocks.forEach(function (b) {
      if (b === "band") { if (!heroOff()) { var bd = band(); if (arr && heroCan()) { var pen = h("button", { type: "button", cls: "fa-bandpen", id: "fa-band-pen", title: "Change the band", "aria-label": "Change the band" }, [icon(FR_IC.pen)]); pen.addEventListener("click", function () { heroStart(); }); bd.appendChild(pen); bd.classList.add("fa-on"); } out.push(bd); } }
      else if (b === "pinned") {
        if (!pinOn || (!pins.length && !arr)) return;
        var pg = h("div", { cls: "doors docs-grid fa-pgrid", id: "fr-pgrid", role: "list" });
        pins.forEach(function (d) { var cl = docTile(d, folders, can && !d.locked, null); if (arr) frTools(cl, d); pg.appendChild(cl); });
        if (arr) { pg.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a") && !e.target.closest(".fb-an")) e.preventDefault(); }, true); PORTAL.reorder(pg, { of: ".doc-cell", grip: ".fa-grip", order: function (keys) { frDo(function (f) { f.pin = keys.concat(f.pin.filter(function (k) { return keys.indexOf(k) < 0; })); }, "Your order"); } }); }
        out.push(pinSec = h("section", { cls: "fa-blk fa-pinned", id: "fr-pinned", "aria-label": "Pinned" }, [h("h3", { cls: "fa-bh" }, [icon(FR_IC.pin), "Pinned"]), pins.length ? pg : h("p", { cls: "fa-empty", text: "Pin a tile with its pin to keep it here, at the top." })])); pinSec.hidden = DV.kind === "data";
      }
      else if (b === "recent") { if (!FR.off.recent) { var rc = frRecent(all, folders); if (rc) out.push(rc); } }
      // (the empty box between the folders' row and the tiles stood for a section's head: it stays for the distance it gives them, a gap of the
      // stylesheet's grid, until the stylesheet says that distance itself)
      else out.push(h("section", { cls: "docs", id: "fr-docs", "aria-label": "Your documents" }, FR.off.docs ? [bar, arr ? h("p", { cls: "fa-empty", text: "The documents are hidden from the front page. Switch them on in Your front page." }) : null] : [bar, cards, h("div", { cls: "docs-fhead-box" }), grid, srcs]));
    });
    return [h("div", { cls: "fa-page" + (FR.view ? " fa-v-" + FR.view : FR.dense ? " fa-compact" : "") + (arr ? " fa-on" : ""), id: "fa-page" }, [arr ? frBar(all) : null].concat(out))];
  }
  function onHome() { var id = (location.hash || "").replace(/^#/, ""); return !id || id === "home"; }
  // A section's name and its question, as its maker gave them or as they were changed in the page (kept by the shell with the other
  // names: the name is the page's name everywhere, in the bar's trail too).
  function nm(s) { return PORTAL.shell.labels.get(s.id, "title", s.name); }
  function ask(s) { return PORTAL.shell.labels.get(s.id, "ask", s.ask); }
  // the first slide the pencil opens on a page of slides: the first one chosen there, else the first
  function endNow() {                                                // a presentation's own cover or closing that shows (plan step S12d): the pencil opens it
    var id = (location.hash || "").replace(/^#/, ""), rt = PORTAL.shell.routes[id], DK = PORTAL.shell.decks;
    return rt && rt.end && DK && DK.ends && DK.ends.at(id) && !DK.ends.at(id).off && PORTAL.shell.slides.can() && PORTAL.shell.slides.edit ? id : "";
  }
  function editFirst() {
    var ek = endNow(); if (ek) return ek;
    if (!SO || !soKey) return ""; var c = slidesCtx(soKey); if (!c || !c.can || !PORTAL.shell.slides.edit) return "";
    var ok = c.items.filter(function (it) { return it.kind === "slide"; }).map(function (it) { return it.key; }), ch = SO.chosen().filter(function (k) { return ok.indexOf(k) >= 0; });
    return ch[0] || ok[0] || "";
  }
  // on the front page the top pencil arranges the whole page (step N8); the band's contents are changed from its pencil there
  PORTAL.shell.editor("home", { can: function () { return frCan() || heroCan() || !!editFirst(); },
    // the eye list of a presentation's page (plan step U15d; since plan step DT1, observation 234, its icon on the top bar before the pencil)
    // since step PT1 (observation 304) the icon stands after Download, also on the home (Arrange Home Page, its one eye list)
    eyes: function () { if (onHome() && frCan() && PORTAL.shell.arrange) return { title: "Arrange Home Page", open: function () { PORTAL.shell.arrange.open(); } };
      var m = /^deck-(.+)$/.exec((location.hash || "").slice(1)), c = m ? slidesCtx("deck-" + m[1]) : null, SL0 = slidesApi(); return c && c.can && SL0 && SL0.ops.eye && PORTAL.cards ? deckEyes("deck-" + m[1]) : null; },
    tip: function () { return onHome() && frCan() ? (arr ? "" : "Arrange your front page: its tiles, their order and size, its blocks") : !heroCan() && editFirst() ? "Edit: the editing screen, with every slide on the left" : ""; },
    editing: function () { return arr; },
    start: function () {
      if (frCan()) { frStart(); return; }
      if (heroCan()) { heroStart(); return; }
      var k = editFirst(); if (k) PORTAL.shell.slides.edit(k);      // a page of slides: the editing screen, every slide in its strip (plan step S12b)
    },
    undo: function () { if (arr) return frUndoLast(); },
    canUndo: function () { return arr ? frLine.size() > 0 : false; },
    save: function () { if (arr) frEnd(false); },                  // Done: what was arranged is kept already
    cancel: function () { if (arr) frEnd(true); } });
  PORTAL.shell.labels.listen(function () { if (ctx.active()) render(true); });
  document.addEventListener("portal.hero", function () {            // Settings switched the band on or off; another theme became the default, or the band's theme changed what it wears (step DT2)
    try { var blk = ctx.data("fp-data"), now = blk.hero; if (now) D.hero = now; else delete D.hero; ["logo", "wear"].forEach(function (k) { if (blk[k]) D[k] = blk[k]; else delete D[k]; }); } catch (e) {}
    if (ctx.active() && onHome()) render(true); PORTAL.shell.refreshEdit();
  });
  // a section of one's own, at its own address: its name, its question, and the page of the slides that stand in it
  function section(s) {
    // its page's own tools of the top bar at the right end of its first line (step CS1, observation 402), handed to the bar
    var dn = h("span", { cls: "hd-x" }), out = [h("div", { cls: "sec-head hd" }, [h("span", { cls: "badge", id: "sec-icon" }, [docIc("doc-" + s.id, SEC_IC)]), h("h2", { cls: "pg-t", text: nm(s) }), dn])];
    if (PORTAL.shell.barDown) PORTAL.shell.barDown(dn);
    if (ask(s)) out.push(h("p", { cls: "sec-ask", text: ask(s) }));
    // The section's page is a page of slides (plan step S12b): the slides that stand in it, each drawn small, "New slide" at the end.
    // What it holds is the shell's to say (PORTAL.shell.slides.ops.ctx)
    return out.concat(slidesPage(s.id));
  }
  // ---- a page of slides: a presentation's own page ("#deck-<id>") and a section's page are one page (plan step S12b; the owner: "I
  // want one single user experience"), drawn with the app's one sorter (templates/sorter.js): every slide a tile with the slide itself
  // drawn small and its name under it, in order; a click reads a slide; Ctrl or Shift and a click choose several; a tile's three dots open,
  // edit, duplicate, delete or move; a drag puts a tile elsewhere; the keys delete, duplicate, copy, paste and undo; the top bar's
  // pencil opens the editing screen on the first slide chosen (else the first), with every slide in its strip. What the page holds and
  // what is done there is the shell's to say (PORTAL.shell.slides.ops: values and one step of Undo each); nothing is kept here.
  var SO = null, soKey = "";
  var IC_BACK = ["M9 14l-4-4 4-4", "M5 10h9a5 5 0 0 1 0 10h-3"], IC_SLIDE = ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"], IC_BIN = ["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"], IC_COPY = ["M9 9h10v10H9z", "M5 15V5h10"], IC_PEN = ["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4"];
  function slidesApi() { var SL = PORTAL.shell.slides; return SL && SL.ops ? SL : null; }
  function slidesCtx(key) { var SL = slidesApi(); return SL ? SL.ops.ctx(key) : null; }
  function dashArt() { var a = h("span", { cls: "so-glyph", "aria-hidden": "true" }, [icon(KIND_IC.dashboard)]); return a; }
  function slidesPage(key) {
    var SL = slidesApi(), c = slidesCtx(key), S = PORTAL.shell.slides, P = PORTAL.shell.pages, W = PORTAL.workspace, DK = PORTAL.shell.decks;
    if (!SL || !c || !PORTAL.sorter) return [h("p", { cls: "vis-wait", text: "Its slides cannot be shown here." })];
    var can = !!c.can, deck = c.kind === "deck", host = h("div", { cls: "so-host" }), n = 0;
    function slideKeys(keys) { return keys.filter(function (k) { return /^slide-/.test(k); }); }
    function itemsNow() {
      n = 0; c = slidesCtx(key) || c; var ct = deck && DK && DK.counts ? DK.counts(c.id) : null;
      return c.items.map(function (it) {
        var isSlide = it.kind === "slide", o = { key: it.key, name: it.name, own: !!(it.own && it.named), note: it.note || "", mark: deck ? "" : it.mark || "", cls: it.own ? "own" : "", kind: it.kind };
        if (isSlide) { o.n = ct ? ct.of[it.key] || "" : ++n; if (!o.n) o.off = DK.eyeOff; }      // its number by the one count (step PS1); hidden: a crossed eye in its place
        if (it.kind === "slide" && DK && DK.hidden && DK.hidden(it.key)) { o.mark = "Hidden"; o.cls += " so-hid"; }      // hidden by its eye (plan step U15d): skipped when presented and in the files
        // the presentation's own cover and closing (plan step S12d): first and last, drawn small like a slide; never chosen with the
        // slides, put elsewhere, duplicated or copied; Delete on the one that has the focus, or its three dots, deletes it
        if (it.kind === "end") { o.own = false; o.cls = "own end"; o.href = "#" + it.key; o.can = { choose: false, move: false, menu: can }; o.draw = function (w) { return DK && DK.ends ? DK.ends.mini(c.id, it.end, w, { fluid: true }) : null; }; return o; }
        o.href = "#" + it.key;
        if (it.kind === "slide") o.draw = function (w) { return S.mini ? S.mini(it.key.slice(6), w, { fluid: true, live: 1 }) : null; };
        else { o.draw = dashArt; o.can = { choose: false, move: false, menu: false }; }
        return o;
      });
    }
    function kindOf(k) { return (c.items.filter(function (it) { return it.key === k; })[0] || {}).kind; }
    function menu(k, keys) {
      var kind = kindOf(k), many = keys.length > 1, mine = slideKeys(keys), out = [];
      if (kind === "end") return [{ k: "open", name: "Open", icon: ARROW, fn: function () { location.hash = "#" + k; } }, { k: "edit", name: "Edit", icon: IC_PEN, fn: function () { PORTAL.shell.slides.edit(k); } },
        { k: "theme", name: "As the theme has it", icon: IC_BACK, fn: function () { DK.ends.again(k, key); } }, { k: "delete", name: "Delete", icon: IC_BIN, bad: true, keys: "Delete", fn: function () { SL.ops.remove([k], key); } }];
      if (!many) out.push({ k: "open", name: "Open", icon: ARROW, fn: function () { location.hash = "#" + k; } });
      if (!many && kind === "slide" && PORTAL.shell.slides.edit) out.push({ k: "edit", name: "Edit", icon: IC_PEN, fn: function () { PORTAL.shell.slides.edit(k); } });
      if (mine.length) {
        out.push({ k: "dup", name: "Duplicate", icon: IC_COPY, keys: "Ctrl+D", fn: function () { var made = SL.ops.duplicate(keys, key); if (made && SO) SO.choose(made); } });
        if (deck) { var hid = mine.every(DK.hidden); out.push({ k: "hide", name: hid ? (many ? "Show these slides" : "Show this slide") : many ? "Hide these slides" : "Hide this slide", icon: hid ? FR_IC.eye : FR_IC.eyeOff, fn: function () { SL.ops.eye(key, mine, hid); } }); }      // the one eye (step PS1)
        out.push({ k: "delete", name: many ? "Delete " + keys.length : "Delete", icon: IC_BIN, bad: true, keys: "Delete", fn: function () { SL.ops.remove(keys, key); } });
        var tg = SL.ops.targets(key);
        if (tg.length) { out.push({ head: "Move to" }); tg.forEach(function (t) { out.push({ k: "move:" + t.key, name: t.name, own: !!t.own, icon: t.kind === "section" ? ["M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"] : t.kind === "new" ? ["M12 5v14", "M5 12h14"] : IC_SLIDE, fn: function () { SL.ops.move(keys, key, t.key); } }); }); }
      }
      return out;
    }
    var add = [];
    if (can && S && S.can() && (deck || c.add)) add.push({ id: "slide-new", name: "New slide", note: deck ? "A slide of this presentation, in one of eight layouts." : "A slide of your own in this section, in one of eight layouts.", fn: function () {
      if (deck) { var sl0 = (slidesCtx(key) || c).items.filter(function (it) { return it.kind === "slide"; }), ch = SO ? SO.chosen().filter(function (k) { return /^slide-/.test(k); }) : [], last = ch.length ? ch[ch.length - 1].slice(6) : sl0.length ? sl0[sl0.length - 1].key.slice(6) : ""; DK.add(c.id, last || undefined); }
      else { if (W) W.sections.begin(key); S.make({ into: key }); }
    } });
    if (can && !deck && c.own && P && P.can()) add.push({ id: "page-new", name: "New data source", note: "A file or an empty sheet to paste or type into becomes a data source of your own; a dashboard is then made from it.", fn: function () { P.bringSource(); } });      // data first (step DA3d3): a file never makes a page
    if (SO) SO.destroy();
    soKey = key;
    // the cover and the closing of its design theme as they are now (step FX25, observation 492): two tiles, always there; what was
    // added is in view, one beside the present one chosen
    if (deck && can && DK && DK.ends) DK.ends.ADD.forEach(function (a) { add.push({ id: a.w + "-add", name: a.name, note: a.tip, icon: a.icon, fn: function () { DK.ends.add(key, a.w).then(function (k) { if (!k || !SO) return; SO.choose([k]); var t = host.querySelector('.so-tile[data-key="' + k + '"]'); if (t) t.scrollIntoView({ block: "nearest" }); }); } }); });
    SO = PORTAL.sorter(host, { label: deck ? "The slides of " + c.title : "The pages of " + c.title, cls: "inside", can: can, words: ["slide", "slides"], items: itemsNow, add: add,
      order: function (keys, went) { SL.ops.order(key, keys, "", went); },
      menu: can ? menu : null,
      keys: can ? { del: function (keys) { SL.ops.remove(keys, key); }, dup: function (keys) { var made = SL.ops.duplicate(keys, key); if (made && SO) SO.choose(made); }, copy: function (keys) { SL.ops.copy(keys, key); },
        paste: function (after) { if (!SL.ops.canPaste()) return; var made = SL.ops.paste(key, after); if (made && SO) SO.choose(made); }, undo: function () { SL.hist.undo(); }, redo: function () { SL.hist.redo(); } } : null,
      line: function () { var sd = SL.hist.said(); return sd ? { text: sd.text, was: sd.was || "", at: sd.at || 0, undo: sd.undo ? function () { SL.hist.undo(); } : null, redo: sd.redo ? function () { SL.hist.redo(); } : null } : null; } });
    var count = c.items.filter(function (it) { return it.kind === "slide"; }).length;
    // a presentation's page says its count in its head (step N2: deckPage); the page's own Present is gone, the bar's Present presents it
    if (deck) return [host];
    return [h("div", { cls: "sec-tools so-head" }, [h("h3", { id: "so-total", text: count === 1 ? "1 slide" : count + " slides" })]), host];
  }
  // a presentation's own page: the way back, its name, the page of its slides
  function dkFrom(id) { var D = PORTAL.shell.decks, d = D && D.about && D.get(id); return !!(d && d.from && D.make && !document.documentElement.hasAttribute("data-file")); }      // it came from a file: About this presentation says which, and what did not come along (step OP1)
  function dkAbout(id) { var b = h("button", { type: "button", cls: "dk-ab", id: "dk-about", text: "About", title: "The file it came from, and what did not come along" }); b.addEventListener("click", function () { PORTAL.shell.decks.about(id); }); return b; }
  function deckPage(id) {
    var key = "deck-" + id, DK0 = PORTAL.shell.decks;
    if (DK0 && DK0.ends) DK0.ends.ensure(id);                         // a presentation kept before gets its own cover and closing the first time its page of slides opens (plan step S12d)
    var c = slidesCtx(key);
    if (!c) return [h("p", { cls: "vis-wait", text: "This presentation is not in this browser." })];
    // step N2 (the owner's observation 78): the head on one line (two where the window is narrow): the presentation's name, its count of
    // slides and "Yours"; no badge, no pill, no Present of its own (the bar's Present presents this presentation). Plan step DT1 (the
    // owner's observation 234): no "Your documents ›" before the name (the bar's Back does it), and the row holds only the title: its eye
    // list stands on the top bar, before the pencil (the editor's `eyes`, below)
    var n = c.items.filter(function (it) { return it.kind === "slide"; }).length;
    // its page's own tools of the top bar at the right end of its first line (step CS1, observation 402), handed to the bar
    var dn = h("span", { cls: "dk-dn" });
    var out = [h("div", { cls: "dk-head" }, [h("h2", { text: c.title, translate: "no" }),
      h("span", { cls: "dk-meta" }, [h("span", { id: "so-total", text: n === 1 ? "1 slide" : n + " slides" }), h("span", { "aria-hidden": "true", text: "·" }), h("span", { text: "Yours" })].concat(dkFrom(id) ? [h("span", { "aria-hidden": "true", text: "·" }), dkAbout(id)] : [])), dn])];
    if (PORTAL.shell.barDown) PORTAL.shell.barDown(dn);
    return out.concat(slidesPage(key));
  }
  // what the one eye list asks of a presentation (plan step U15d): its slides as rows by the one rule (PORTAL.cards.rows "deck"), the eye
  // and the order the page of slides' own operations (`ops.eye`, `ops.order` with PORTAL.cards.place), its Undo the page's
  function deckEyes(key) {
    var SL = slidesApi(), DK = PORTAL.shell.decks;
    function slides() { var c = slidesCtx(key); return c ? c.items.filter(function (it) { return it.kind === "slide"; }).map(function (it) { return { id: it.key, name: it.name, hide: DK && DK.hidden && DK.hidden(it.key) ? 1 : 0, own: it.named }; }) : []; }
    return { title: "Everything in this presentation", what: "slide",
      rows: function () { var S0 = slides(), ct = DK && DK.counts ? DK.counts(key.replace(/^deck-/, "")) : null; return PORTAL.cards.rows("deck", S0).map(function (r, i) { r.own = S0[i].own; if (ct) r.n = ct.of[r.id] || "–"; return r; }); },      // numbered by the one count (step PS1)
      eye: function (k, on) { return SL.ops.eye(key, [k], on); },
      move: function (k, to) { return SL.ops.order(key, PORTAL.cards.place(slides(), k, to).map(function (x) { return x.id; })); },
      undo: function () { SL.hist.undo(); }, canUndo: function () { var c0 = SL.hist.can(); return !!(c0 && c0.undo); } };
  }
  // a presentation's own cover or closing, read (plan step S12d): the way back to the page of its slides, the presentation's slides
  // down the left as where one of its slides is read (views/lib/slide.js), arrows to the slide before and after, and the page itself
  // at the slide's shape, drawn from its canvas; the bar's pencil opens it in the editing screen
  function endPage(did, w) {
    var DK = PORTAL.shell.decks, key = "deck-" + did, ek = w + "-" + did, c = slidesCtx(key), at = DK && DK.ends ? DK.ends.at(ek) : null, name = w === "cover" ? "Cover page" : "Closing page";
    // no way back over it (step CS1, observation 402: the bar's Back leads to the page of its slides); its page's own tools of the top bar
    // at the right end of its first line, handed to the bar
    if (!c || !at || at.off) return [h("p", { cls: "vis-wait", text: "This page is not in this presentation." })];
    var dn = h("span", { cls: "xp-dn" });
    var seq = DK.ends.seq(did), i = seq.indexOf(ek);
    function arrowTo(to, idn, tip, path) {
      var a = h(to ? "a" : "span", { cls: "ib slv-step" + (to ? "" : " off"), id: idn, title: tip, "aria-label": tip }, [icon([path])]);
      if (to) a.setAttribute("href", "#" + to); else a.setAttribute("aria-disabled", "true"); return a;
    }
    var pager = h("span", { cls: "slv-pager app-only", role: "group", "aria-label": "The slides of this presentation" }, [arrowTo(seq[i - 1], "slide-prev", "The slide before", "M15 6l-6 6 6 6"), h("small", { cls: "slv-at", text: name }), arrowTo(seq[i + 1], "slide-next", "The next slide", "M9 6l6 6-6 6")]);
    var card = h("div", { cls: "slv-card", id: "end-card", "data-end": w }), m = DK.ends.mini(did, w, 1280, { fluid: true, now: true });
    if (m) { m.removeAttribute("aria-hidden"); card.appendChild(m); }      // its words stay words, read by a screen reader
    if (PORTAL.shell.barDown) PORTAL.shell.barDown(dn);
    return [h("div", { cls: "xp-top" }, [pager, dn]), h("h2", { cls: "slv-sr", text: name }),
      h("div", { cls: "dk-wrap" }, [PORTAL.deckStrip ? PORTAL.deckStrip({ id: did, title: c.title, slides: seq.filter(function (k) { return /^slide-/.test(k); }).map(function (k) { return k.slice(6); }) }, ek) : null, h("div", { cls: "dk-main" }, [h("div", { cls: "slv-wrap" }, [card])])])];
  }
  // a document put away (plan step S12b): its address says where it is and offers the way back
  function shelvedPage(key) {
    // no way back over it (step CS1, observation 402: a presentation's page has none; the bar's Back and the logo lead home)
    var SH = PORTAL.shell.shelf, w = SH ? SH.where(key) : null, out = [];
    if (!w) return out.concat([h("p", { cls: "vis-wait", text: "This document is not in this browser." })]);
    var b = SH.can() ? h("button", { type: "button", cls: "btn pri", id: "shelf-back" }, [w.state === "archived" ? "Unarchive" : "Restore"]) : null;      // the way back is theirs who may change things here: a viewer reads where it is
    if (b) b.addEventListener("click", function () { if (SH.restore(key)) { location.hash = "#" + key; if ((location.hash || "").slice(1) === key) PORTAL.shell.redraw("home"); } });
    var dn = h("span", { cls: "hd-x" }), what = w.kind === "source" ? "data source" : w.kind === "dashboard" ? "dashboard" : "presentation";
    out.push(h("div", { cls: "sec-head hd" }, [h("span", { cls: "badge" }, [docIc(key, "presentation")]), h("h2", { cls: "pg-t", text: w.name, translate: "no" }), h("span", { cls: "pill need", text: w.state === "archived" ? "Archived" : "Recently deleted" }), dn]));
    if (PORTAL.shell.barDown) PORTAL.shell.barDown(dn);      // its page's own tools of the top bar at the right end of its first line (step CS1)
    out.push(h("section", { cls: "so-shelved", id: "so-shelved" }, [h("p", { text: w.state === "archived" ? "This " + what + " is archived: it is put away, and nothing of it is lost." : "This " + what + " is in Recently deleted. It is removed for good " + (w.left <= 1 ? "tomorrow." : "in " + w.left + " days.") }), b]));
    return out;
  }
  // what was done with slides (the shell says so) is drawn at once on the page of slides that shows
  if (slidesApi()) slidesApi().hist.listen(function drawnBy() { if (slidesApi().hist.far && slidesApi().hist.far() && PORTAL.inplace && PORTAL.inplace.wait(app, drawnBy)) return;      // a name in hand here while another tab changed the slides (step HF6)
    var hr = (location.hash || "").replace(/^#/, ""), rr = PORTAL.shell.routes[hr]; if (ctx.active() && rr && rr.end && !document.documentElement.hasAttribute("data-ed")) { render(true); return; }      // a cover's or a closing's own page: drawn again
    if (ctx.active() && SO && soKey === (location.hash || "").replace(/^#/, "")) { SO.paint(); var t = root.getElementById("so-total"), c = slidesCtx(soKey); if (t && c) { var n = c.items.filter(function (it) { return it.kind === "slide"; }).length; t.textContent = n === 1 ? "1 slide" : n + " slides"; var pb = root.getElementById("deck-present"); if (pb) pb.hidden = !n; } PORTAL.shell.refreshEdit(); } });
  function render(stay) {
    var id = (location.hash || "").replace(/^#/, ""), sec = SECTIONS.filter(function (s) { return s.id === id; })[0] || null, y = window.scrollY;
    var rt = PORTAL.shell.routes[id], dk = !sec && rt && rt.deck ? rt.deck : "", put = !sec && rt && rt.shelved ? id : "", end = dk && rt.end ? rt.end : "";      // a presentation's own page (or its own cover or closing, read); a document put away
    if (SO) { SO.destroy(); SO = null; soKey = ""; }
    if (!onHome() && arr) { arr = false; frLine.clear(); }
    // the front page saves no filters
    if (PORTAL.saved) PORTAL.saved.none("home");
    if (stay === "show" && same()) { card.hide(); again.forEach(function (f) { f(); }); Array.prototype.forEach.call(app.querySelectorAll("[data-count]"), function (n) { if (!n.closest(".turning, .kp")) runTo(n, n.getAttribute("data-count")); }); window.scrollTo(0, 0); beatOn(); frPane(); return; }
    card.hide(); turns = []; again = [];                                // the tiles are drawn again: their figures start over
    app.textContent = "";
    app.appendChild(h("div", { cls: "wrap" }, sec ? section(sec) : end ? endPage(dk, end) : dk ? deckPage(dk) : put ? shelvedPage(put) : home()));
    drawn(!sec && !dk && !put && onHome());
    window.scrollTo(0, stay === true ? y : 0);
    beatOn();
    frPane();                                                        // the side panel stands while the front page is arranged
  }
  // ---- (plan step PF8, the deep review's P10) the home drawn again only when something it shows changed. Since it was drawn, every name
  // of this browser's storage written or removed is told by the shell's one seam (`PORTAL.shell.stored`) with the text it held before;
  // a return to the home compares those texts with what they hold now (the documents opened lately by their order and day, which is all
  // the home shows of them), and the day, the language, the face, the window's width and the page's data blocks; all the same, the
  // drawing that stands is the home (its figures counting again), else it is drawn. Where there is no seam (a downloaded file) it is drawn.
  var was = null, EARS = !!(PORTAL.shell.stored && PORTAL.shell.stored(function (k, far, old) { if (!was) return; if (k == null) { was.all = 1; return; } if (!(k in was.old)) { var v = null; try { v = old ? old() : localStorage.getItem(k); } catch (e) {} was.old[k] = v; } }));
  if (EARS && window.MutationObserver) Array.prototype.forEach.call(document.querySelectorAll('script[type="application/json"]'), function (b) { new MutationObserver(function () { if (was) was.all = 1; }).observe(b, { childList: true, characterData: true, subtree: true }); });
  document.addEventListener("portal:core", function () { if (was) was.all = 1; });
  window.addEventListener("resize", function () { if (was) was.all = 1; });      // a window resized: drawn again (its width read no more: reading it lays the page out)
  function looks() { var d = document.documentElement; return [new Date().toDateString(), d.getAttribute("data-theme") || "", d.getAttribute("lang") || "", (PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "")].join("|"); }
  function drawn(home) { was = EARS && home ? { old: {}, all: 0, look: looks() } : null; }
  function seen(k, v) {
    if (v == null || k !== "portal.recent") return v;
    try { var r = JSON.parse(v) || {}; return Object.keys(r).sort(function (a, b) { return r[b] < r[a] ? -1 : r[b] > r[a] ? 1 : 0; }).map(function (x) { return x + "@" + new Date(r[x]).toDateString(); }).join(","); } catch (e) { return v; }
  }
  function same() {
    if (!was || was.all || !onHome() || !app.firstChild || was.look !== looks()) return false;
    for (var k in was.old) { var v = null; try { v = localStorage.getItem(k); } catch (e) { return false; } if (v !== was.old[k] && seen(k, v) !== seen(k, was.old[k])) return false; }
    was.old = {}; return true;
  }

  // the kind the documents show, asked and set by the phone's tab bar (observation 365, step 3): set, the documents of that kind at the
  // top level (no folder open), drawn again where the home shows
  PORTAL.docsKind = function (k) {
    if (k == null || !/^(all|dashboard|presentation|data)$/.test(k)) return DV.kind;
    DV.kind = k; DV.folder = ""; dvKeep(); if (was) was.all = 1;
    if (onHome()) render("show");
    document.dispatchEvent(new CustomEvent("portal:docskind")); return k;
  };
  // the data sources of the home drawn again as they stand (a watch changed, templates/shell/watched.js), where the home shows them; `all`: whatever it shows (its folders changed in another tab,
  // which says so a moment before the small store holds them: never asked by the text kept, step HF13)
  PORTAL.docsAgain = function (all) { if (!all && DV.kind !== "data" && DV.kind !== "all") return; if (was) was.all = 1; if (onHome()) render("show"); };
  // the home at its top, out of any folder, asked by the bar's logo (observation 431, CS1: "Clicking on the Madav logo ... should take you
  // to the homepage"): the folder left (the kind and a search as they were), drawn again where the home shows, else when it next shows
  PORTAL.shell.homeTop = function () {
    if (DV.folder) { DV.folder = ""; dvKeep(); if (was) was.all = 1; if (onHome()) render("show"); }
    if (PORTAL.shell.navPaint) PORTAL.shell.navPaint();
  };
  return { show: function () { render("show"); }, stale: function () { if (was) was.all = 1; } };      // the shell calls show() on every route that belongs to this view
});
