// A reader's own slide in the Organization section (the owner: "a user should be able to add new slides or add new pages for
// the organization data section... inside that slide the user should be able to add components, charts like we did"). Each
// slide is a view of its own, "slide-<id>", so it presents, exports and downloads like every other page.
// What stands on it is its canvas (templates/canvas.js; docs/plan-editor.md, step S10a): objects placed in inches, kept in this browser
// (portal.canvas) and carried there from what the KPI engine kept for a slide made before (PORTAL.shell.slides.canvas), in the theme it
// wears (PORTAL.shell.slides.wear). It is drawn read-only by the canvas's renderer wherever it is read: while presenting, over the whole
// slide in the presentation's frame (`data-canvas` on its host: templates/present.js places it and, for a slide of the theme the
// presentation wears, writes its title and subtitle in the frame; build steps show its own objects one at a time); for a viewer, in a
// file and while the PDF report is written, as a card at the slide's shape, as wide as the page. Its charts stay
// live, drawn by the pages they come from (PORTAL.farNode); a thing that leads somewhere leads there. An editor reads it the same way
// (plan step S12b; the owner's observation 24a: "a slide should only go into edit mode when the user clicks on Edit"): the card, and
// the bar's pencil alone opens the slide's own editing screen over this address (templates/editor.js, slide mode; the shell's
// `slides.edit`); Done or Back there give the card back, and another address closes the screen (the shell's router). Nothing on this
// page changes the slide (plan step D3 deleted the KPI engine's board a slide was changed on before the editing screen, with its tools).
// A presentation file writes it per object (step S10b): the whole slide is drawn here once more, off
// screen, for present.js to read (`_cvExport`); the PDF report hold the card at any width (drawn in an
// SVG of the slide's shape, which a page with no program fits by itself).
// The strip of a presentation's slides where one of them, or its own cover or closing, is read (plan steps S12b and S12d): each drawn
// small, in the order they play (the presentation's cover first and its closing last, while it has them), the one that shows lit; a
// click reads another. Nothing is changed here (the page of slides and the editing screen do that). `D`: the presentation ({ id, title,
// slides }); `on`: the address that shows. The home view draws the cover's and the closing's own pages with it too
PORTAL.deckStrip = function (D, on) {
  var S = PORTAL.shell.slides, DS = PORTAL.shell.decks, EN = DS && DS.ends ? DS.ends : null, n = 0;
  function h(tag, a, kids) {
    var e = document.createElement(tag); Object.keys(a || {}).forEach(function (k) { if (a[k] == null) return; if (k === "cls") e.className = a[k]; else if (k === "text") e.textContent = a[k]; else e.setAttribute(k, a[k]); });
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(c); }); return e;
  }
  var list = h("ol", { cls: "dk-list", "aria-label": "The slides of " + D.title });
  var CT = DS && DS.counts ? DS.counts(D.id) : null;
  (EN ? EN.seq(D.id) : D.slides.map(function (x) { return "slide-" + x; })).forEach(function (k) {
    var end = /^(cover|closing)-/.test(k) ? k.split("-")[0] : "", sid = end ? "" : k.slice(6), lit = k === on, f = h("span", { cls: "dk-thumb slv-thumb", "aria-hidden": "true", translate: "no" });
    var m = end ? EN.mini(D.id, end, 144, { fluid: true }) : S.mini ? S.mini(sid, 144, { fluid: true, live: 1 }) : null; if (m) f.appendChild(m);
    // a cover and a closing are no slides of the count: they carry no number, and a class of their own
    var a = h("a", { cls: (end ? "dk-end" : "dk-slide") + (lit ? " on" : ""), href: "#" + k, "data-slide": end ? null : sid, "data-end": end || null, "aria-current": lit ? "page" : "false", draggable: "false", title: end ? (end === "cover" ? "Cover page" : "Closing page") : S.name(S.get(sid)) }, [h("span", { cls: "dk-n", text: end ? (end === "cover" && CT && CT.cover ? String(CT.cover) : "") : String((CT ? CT.of[k] : ++n) || "") }), f]);
    if (!end && CT && !CT.of[k]) { a.classList.add("hid"); a.firstChild.appendChild(DS.eyeOff()); }      // hidden: a crossed eye in the place of its number (step PS1)
    if (!end) PORTAL.shell.lang.named(a, S.name(S.get(sid)));      // its name on hover is its person's (step FX27)
    list.appendChild(h("li", {}, [a]));
  });
  var head = h("div", { cls: "dk-head" }, [h("b", { cls: "dk-title", text: D.title, translate: "no" }), h("small", { text: D.slides.length + (D.slides.length === 1 ? " slide" : " slides") })]);
  return h("aside", { cls: "dk-strip app-only", "aria-label": "Presentation" }, [head, list, h("div", { cls: "dk-foot" })]);
};
// a slide's live charts fitted into their places (a chart fills its place: its tile as high as the place, its drawing taking the room
// left), for every place that draws them: a slide of one's own, the editing screen, and a page of the portal laid out as a slide
// (present.js), whether or not a slide of one's own was ever shown
PORTAL.slideKit = PORTAL.slideKit || { fit: function (layer) {
  var L = Array.prototype.slice.call(layer.querySelectorAll(".slv-tile"));
  function low(t, r) { var b = r.top; Array.prototype.forEach.call(t.children, function (x) { var p = getComputedStyle(x).position; if (p === "absolute" || p === "fixed") return; b = Math.max(b, x.getBoundingClientRect().bottom); }); return b; }
  // one tile in its place, drawn at `sc`: its drawing takes the room left -> how much smaller it must be for nothing to be cut off
  function lay(t, sc) {
    t.style.transform = t.style.transformOrigin = t.style.width = t.style.height = ""; t._fit = sc < 1;
    if (t._fit) { t.style.transformOrigin = "0 0"; t.style.transform = "scale(" + sc + ")"; t.style.width = 100 / sc + "%"; t.style.height = 100 / sc + "%"; }
    var c = t.querySelector(".cols, .wg-boxes"), r = t.getBoundingClientRect(); if (!r.height || !t.offsetHeight) return 1;
    var k = r.height / t.offsetHeight, pad = parseFloat(getComputedStyle(t).paddingBottom) || 0;
    if (c) {
      var spare = Math.floor((r.bottom - low(t, r)) / k - pad);
      if (Math.abs(spare) >= 12) { var hh = Math.max(60, Math.round(c.getBoundingClientRect().height / k + spare)); c.style.setProperty("--h", hh + "px"); if (c.classList.contains("wg-boxes")) c.style.height = hh + "px"; }
    }
    var over = (low(t, r) - r.bottom) / k + pad; return over > 1 ? Math.max(0.5, sc * t.offsetHeight / (t.offsetHeight + over)) : sc;
  }
  // a chart's title is whole on a slide: on two lines where one is too short for it (the stylesheet lets it break), then in smaller letters,
  // down to seven tenths; only one that is longer than that takes a third line (F229)
  function titled(t) {
    var n = t.querySelector(".panel-head h2,.panel-head h3,.panel-head h4"); if (!n || !n.offsetHeight) return; if (n._fz0 == null) n._fz0 = n.style.fontSize; n.style.fontSize = n._fz0;
    var st = getComputedStyle(n), px = parseFloat(st.fontSize), one = (parseFloat(st.lineHeight) || px * 1.4) / px; for (var k = 1; k > 0.7 && n.offsetHeight > px * k * one * 2.5; ) { k -= 0.05; n.style.fontSize = px * k + "px"; }
  }
  L.forEach(titled);
  function least() { return L.reduce(function (a, t) { return Math.min(a, lay(t, 1)); }, 1); }
  // where even its smallest drawing does not fit, a tile first gives up the empty room of its head, then it is drawn smaller into its
  // place: every tile of the slide the same (step HD1 of the ten), so none of them reads smaller than the one beside it
  L.forEach(function (t) { t.removeAttribute("data-snug"); }); var sc = least();
  if (sc < 1) { L.forEach(function (t) { t.setAttribute("data-snug", ""); }); sc = least(); for (var i = 0; sc < 1 && i < 3; i++) { var next = L.reduce(function (a, t) { return Math.min(a, lay(t, sc)); }, 1); if (next >= sc) break; sc = next; } }
  // in a file nobody turns a list's page: where its rows go on under their box even in the smallest drawing, the rows with room stand and one line
  // says how many more there are, in the place of its page buttons (F316); a pivot table has its own (`pvFit`)
  function rowed(t) {
    var root = t.getRootNode().host, L2 = PORTAL.shell && PORTAL.shell.lang, was = t.querySelector(".slv-more"); if (!root || !root.hasAttribute("data-export")) return;
    var rows = Array.prototype.slice.call(t.querySelectorAll(".tbl tbody tr,.list>.rk")), foot = Array.prototype.slice.call(t.querySelectorAll(".tbl-foot,.pager")); if (was) was.remove(); rows.concat(foot).forEach(function (r) { r.classList.remove("slv-over"); });
    var r0 = t.getBoundingClientRect(), k = t.offsetHeight ? r0.height / t.offsetHeight : 1, end = r0.bottom - (parseFloat(getComputedStyle(t).paddingBottom) || 0) * k + 1; if (rows.length < 2 || low(t, r0) <= end) return;
    var ct = t.querySelector(".pager .count"), nums = ct ? ct.textContent.replace(/(\d)[\s.,\u00a0\u202f](?=\d{3}\b)/g, "$1").match(/\d+/g) || [] : [], beyond = nums.length > 2 ? Math.max(0, +nums[nums.length - 1] - +nums[1]) : 0;
    foot.forEach(function (f) { f.classList.add("slv-over"); }); var say = document.createElement("p"); say.className = "slv-more"; say.textContent = "0"; rows[0].closest(".tbl-wrap,.list").insertAdjacentElement("afterend", say);
    for (var i = rows.length - 1; i > 0 && low(t, r0) > end; i--) { rows[i].classList.add("slv-over"); }
    var n = rows.length - 1 - i + beyond, w = n + (n === 1 ? " more row" : " more rows"); if (n) say.textContent = L2 && L2.t ? L2.t(w) : w; else say.remove();
  }
  L.forEach(rowed);
  if (PORTAL.pvFit) L.forEach(function (t) { PORTAL.pvFit(t); });      // a pivot table: what a presentation file's picture of it leaves out, counted (widgets/pivots.js)
} };
PORTAL.slideView = function (id) {
  return function (root, ctx) {
    var H = PORTAL.kpiHost, key = "slide-" + id, host = root.host, drawn = "", shot = "", info = null, lastO = null, seen = null, cardFit = null;
    var h = H && H.h ? H.h : function (tag, a, kids) {
      var n = document.createElement(tag); Object.keys(a || {}).forEach(function (k) { if (a[k] == null) return; if (k === "cls") n.className = a[k]; else if (k === "text") n.textContent = a[k]; else n.setAttribute(k, a[k]); });
      (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return n; };
    var box = h("div", { cls: "wrap mine slide" });
    // how the slide is shown here: "show" while presenting (the presentation's frame around it), "page" read-only as a card (an editor,
    // a viewer, a file, the PDF report being written, a phone: plan step S12b, the pencil alone opens its editing screen),
    // "export" the whole slide drawn for a presentation file to read (step S10b)
    function mode() {
      if (host.hasAttribute("data-export") && PORTAL.canvas) return "export";
      if (PORTAL.presenting()) return "show";
      return "page";
    }
    // whoever may change the slide here (not a viewer, not in a file): the bar's pencil is theirs
    function canEdit() { var D = document.documentElement, S = PORTAL.shell.slides; return !!(S && S.can && S.can() && S.edit && PORTAL.late.comes("shell-editor") && PORTAL.canvas && !D.hasAttribute("data-file") && !D.hasAttribute("data-plain-out") && S.get(id) && !(S.unread && S.unread())); }
    var pen = { can: canEdit, editing: function () { return false; }, start: function () { PORTAL.shell.slides.edit(key); }, slide: key, tip: "Edit this slide: its editing screen",
      // what the bar's Saved views show here and what they open (plan step U9), as a dashboard's engine says it
      pt: function () { return barState(); }, tool: function (k, btn) { if (k === "views") viewsPop(btn); } };
    // ---- the slide drawn from its canvas, read-only, at 128 pixels to the inch (the canvas's renderer): its theme's ground, drawing,
    // title, subtitle, page number and logo boxes and its own objects (`o.all`), or its own objects alone (the presentation's frame draws
    // the rest). `o`: { all, show (build steps), page: { k, cnt } (its place among the presentation's pages), chosen (a ground chosen in
    // the show: it stands instead of the slide's own), face (the window's ground it stands on: the reader's dark face), nonum }
    // a live chart, drawn by its own page from every line of it under the chart's own filters, kept with the slide (plan step S14; the
    // owner's observation 11b): a click on one of its marks filters the charts of that page that stand here, never the page, and every
    // chart here is drawn again; once the slide is left (another address, the presentation started or ended) it reads as it was kept
    var lenses = {}, lensMode = "", PULSED = { id: "", sig: "" };
    // a table's filters set while the slide is read or presented (plan step N15a; the owner's observation 84: "a reader or the audience
    // filters live"): held here by the table's id for the visit (PORTAL.canvas.draw's `tf`), never kept, let go as a chart's view is
    var tfs = {};
    function tfGo() { tfs = {}; if (PORTAL.canvas && PORTAL.canvas.tfShut) PORTAL.canvas.tfShut(); }
    // its steps (plan step S14b; the owner's observation 25): the strip's chips choose a step, which lights its things and the rest step
    // back (PORTAL.canvas.stepper, on the drawing as it stands: `stepRoot`); presented, the arrows walk them (present.js asks
    // `_cvSteps`) and Play the flow plays them. The step chosen is the visit's: let go when the slide is left, presented anew or written
    // to a file (decision 582)
    // What a click on a thing does (plan step S14c; the owner's observation 25a: "clicking on that should trigger something else"): the same
    // stepper holds it (the things a click shows, hides or lights; a step it chooses), and a slide or a page it goes to is followed here
    // (`follow`). The slide comes in as its things say (what a click shows, hidden) and is so again once it is left (decision 602). The
    // show's build steps step aside on a slide whose things act on a click, as on a slide with steps (present.js asks `_cvLive`)
    var stepRoot = null, ST = PORTAL.canvas && PORTAL.canvas.stepper ? PORTAL.canvas.stepper({ root: function () { return stepRoot && stepRoot.isConnected ? stepRoot : null; }, go: follow, change: stepLooks, opts: function () { return { wait: mode() === "show" }; } }) : null;
    // a step that shows a look (plan step L3; the owner's observation 145: "walking the steps moves between looks"): when the step
    // chosen changes, the slide goes to the look that step shows (its own, else the one the step before it shows, else the first:
    // PORTAL.looks.stepLook), through the looks' one rule; a slide whose steps name no look is left where it stands
    var stepWas = null;
    function stepLooks(at) {
      stepView(at);
      if (at === stepWas) return; stepWas = at;
      var LK = PORTAL.looks, c = LK && MV ? PORTAL.shell.slides.canvas(id) : null, sp = c && c.looks ? (c.objs || []).filter(function (q) { return q.k === "steps"; })[0] : null;
      if (sp && sp.steps.some(function (x) { return !!x.lk; })) MV.look({ step: LK.stepLook(sp.steps, c.looks, at) }, { now: ST.landing() });
    }
    // a step that changes the view (plan step Y6; the owner's observation 95, idea D): as its step is taken, the slide's live charts are
    // put under the view the step keeps (`vw`, the canvas's `stepView`): the slide's saved view it names, else the filters it keeps
    // for each page, through the saved views' own rule (PORTAL.sviews.apply) into the views the charts are drawn under, as a saved view
    // is shown; the charts' marks are carried from the size they had (the canvas's `markMorph`). A step with no view leaves the charts
    // as they stand, and gone back to, as they stood there on the way (step SW2); once the steps are let go the charts stand as they did before. The visit's, never kept
    // (the walk itself is the canvas's one, `viewWalk`, as a dashboard's; what a view is and how it is put on are the slide's own)
    var SVGO = null;
    function stepsOf() { var c = PORTAL.shell.slides.canvas ? PORTAL.shell.slides.canvas(id) : null, sp = c ? (c.objs || []).filter(function (q) { return q.k === "steps"; })[0] : null; return sp ? sp.steps : []; }
    function viewOf(at) {
      var st = stepsOf().filter(function (x) { return x.id === at; })[0], vw = st && st.vw; if (!vw) return undefined;
      var v = vw.v ? vlist().filter(function (x) { return x.id === vw.v; })[0] : null; return v || (vw.f ? { f: vw.f, d: {} } : undefined);
    }
    function viewOver(a, b) { return { f: Object.assign({}, a.f, b.f), d: b.d || {} }; }
    function viewLay(g) {
      var ids = live(), a = SV.apply(g, { pages: ids.map(function (k) { return CH[k].from; }), charts: ids }), E = PORTAL.kpiLive && PORTAL.kpiLive.eng;
      Object.keys(a.f).forEach(function (k) { var e = E && E[k]; if (e && e.lens) { var L = lenses[k] || (lenses[k] = e.lens()); if (L.put) L.put(a.f[k]); } });
    }
    // the view a step stands under in a presentation file, a slide a step: the views of the steps up to it, one over the other, as the show walks there; null: none is laid (step SW2, F707)
    function viewAt(at) { var got = null, on = true; if (at && SV) stepsOf().forEach(function (x) { if (!on) return; if (x.id === at) on = false; var v = viewOf(x.id); if (v) got = viewOver(got || { f: {}, d: {} }, v); }); return got; }
    function stepView(at) {
      if (!SVGO && SV && PORTAL.canvas && PORTAL.canvas.viewWalk) SVGO = PORTAL.canvas.viewWalk({
      of: viewOf, now: nowOf, root: function () { return stepRoot; }, over: viewOver,
      put: function (g, back) {
        if (back) Object.keys(lenses).forEach(function (k) { if (!g.f[k]) delete lenses[k]; });
        viewLay(g); shot = ""; draw();
      } });
      if (SVGO) SVGO.go(at, ST.way(), ST.landing());
    }
    // things that follow a driver (plan step L1; the owner's observations 97 and 141): the same holder keeps the slide's motion across
    // its drawings (PORTAL.canvas.mover, which lays the motion engine's answer on the drawing as it stands and listens here for a
    // controller dragged, the pointer and a press). Read and presented it plays; written to a file that plays nothing (a presentation
    // file, the PDF report) the slide stands in its finished state, by the engine's own twin (PORTAL.motion.twin)
    var MV = PORTAL.canvas && PORTAL.canvas.mover ? PORTAL.canvas.mover({ root: function () { return stepRoot && stepRoot.isConnected ? stepRoot : null; }, host: box, again: function () { again(); }, px: 128, onCtl: chipPress }) : null;
    // a filter chip pressed (plan step Y8), or a slider, a dial or a play bar that drives the slide's page filters moved (step AF-G2,
    // "Drives" on a slide): the slide drawn again, its charts of that page under the member or the month chosen (PORTAL.chipf.lay);
    // a slider dragged draws again only when the place it stands on changed
    var chipAt = {};
    function chipPress(cid, at) {
      var CF = PORTAL.chipf, c = CF && PORTAL.shell.slides.canvas ? PORTAL.shell.slides.canvas(id) : null; if (!c || !(c.objs || []).some(function (q) { return q.id === cid && CF.chip(q); })) return;
      var i = typeof at === "number" ? Math.round(at) : null; if (i !== null && chipAt[cid] === i) return; chipAt[cid] = i; again();
    }
    host._cvMotion = function () { return MV && MV.has() ? MV : null; };
    // one handle of time (group FR-B, plan row F3): presented, the slide lends the months of the pages its charts stand on and a way to
    // put the handle's months on its views (`lenses`, the views every chart, block and figure of a page here is drawn under); what they
    // held before is kept once and given back when the handle lets go. And the remote's Replay: its motion from its start (plan row LO2)
    var tmWas = null;
    function tmPages() { var ks = []; ((cvNow() || {}).objs || []).forEach(function (q) { [q && q.from, q && q.kf && q.kf.from].forEach(function (k) { if (typeof k === "string" && k && ks.indexOf(k) < 0) ks.push(k); }); }); return ks; }
    function tmEng(k) { var e = null; try { e = PORTAL.farWake ? PORTAL.farWake(k) : null; } catch (x) { e = null; } return e && e.lens && e.filt ? e : null; }
    host._cvTime = function () {
      if (mode() !== "show") return null; var ks = tmPages().filter(tmEng), M = [];
      ks.forEach(function (k) { var e = tmEng(k), L = lenses[k] || (lenses[k] = e.lens()); try { e.filt(L).list("month").forEach(function (x) { if (M.indexOf(String(x[0])) < 0) M.push(String(x[0])); }); } catch (x) {} });
      M = PORTAL.timePlay ? PORTAL.timePlay.months(M) : M.sort(); if (M.length < 2) return null;
      return { months: function () { return M; }, put: function (list) {
        if (Array.isArray(list)) {
          if (!tmWas) { tmWas = {}; ks.forEach(function (k) { var L = lenses[k]; tmWas[k] = L && L.names ? L.names("month") : []; }); }
          ks.forEach(function (k) { var e = tmEng(k), L = lenses[k] || (lenses[k] = e.lens()); L.set("month", list); });
        } else if (tmWas) { Object.keys(tmWas).forEach(function (k) { var L = lenses[k]; if (!L) return; if (tmWas[k].length) L.set("month", tmWas[k]); else L.drop("month"); }); tmWas = null; }
        else return;
        again();
      } };
    };
    // A lens you drag and Dive in (group FR-O: plan rows F22 with FX2, and F24): the slide lends its live charts under the views they are
    // drawn under; a second drawing is made the way the slide draws its charts (PORTAL.farNode, fitted into its place)
    function seeLend() {
      return { where: "slides",
        things: function () { var out = []; ((cvNow() || {}).objs || []).forEach(function (q) { if (!q || q.k !== "chart" || !q.kpi || !q.from || !CH[q.id] || !CH[q.id].node.isConnected) return; out.push({ id: q.id, node: CH[q.id].node, from: String(q.from), kpi: q.kpi, name: (CH[q.id].node.querySelector(".panel-head h4") || {}).textContent || q.kpi.title || q.name || "" }); }); return out; },
        view: function (from) { var L = lenses[from], v = null; try { v = L ? L.get() : null; } catch (x) { v = null; } return v || { months: [], F: {} }; },
        eng: function (from) { return tmEng(from); },
        draw: function (it, L) { var o = {}; o[it.from] = L; var nd = PORTAL.farNode ? PORTAL.farNode({ id: it.id, type: "far", from: it.from, kpi: it.kpi, name: it.name }, null, { lenses: o }) : null; if (nd) nd.classList.add("slv-tile"); return nd; },
        fit: function (el) { fitCharts(el); } };
    }
    host._cvGlass = function () { return PORTAL.glass && (!PORTAL.core || PORTAL.core.allowed("glass", "slides")) ? seeLend() : null; };
    host._cvDive = function () { return PORTAL.dive && (!PORTAL.core || PORTAL.core.allowed("dive", "slides")) ? seeLend() : null; };
    host._cvReplay = function () { if (MV && MV.has()) { MV.reset(); again(); return true; } return false; };
    host._cvHold = function (on) { return MV && MV.hold ? MV.hold(!!on) : false; };
    // its page filters (step OL-3c; the owner's observations 275 and 288): the dashboard's own filter bar asked for this slide
    // (PORTAL.kpiHost.slideFilt). What the slide keeps is put into the views its charts are drawn under whenever they are fresh (read,
    // presented, written to a file); what a reader or a presenter then chooses is the visit's, let go as a click on a mark is
    var PF = H && H.slideFilt && PORTAL.shell.slides && PORTAL.shell.slides.canvas ? H.slideFilt({ pf: function () { return (PORTAL.shell.slides.canvas(id) || {}).pf || null; }, lenses: function () { return lenses; },
      objs: function () { return (PORTAL.shell.slides.canvas(id) || {}).objs || []; }, draw: function () { again(); }, pre: "sf-" }) : null;
    // presented (use 7 of observation 288, "Filter live while presenting"): the slide is shown clean; the show's Filter button (and L)
    // asks for the same bar, which stands over the top of the window in a root of its own that wears the pages' stylesheet, and a small
    // line on the slide says what is filtered. `_cvFilt()` -> { shown(), show(on) } while the slide offers a filter, else null
    var sfOpen = false, sfHost = null, sfBox = null;
    function sfShut() { sfOpen = false; if (PF) PF.shut(); if (sfHost) { sfHost.remove(); sfHost = null; sfBox = null; } }
    function sfPaint() {
      if (!sfOpen || !PF || !PF.any() || mode() !== "show") { sfShut(); return; }
      if (!sfHost) {
        sfHost = document.createElement("div"); sfHost.id = "pz-filtbar"; sfHost.className = "pz-filtbar";
        var sr = sfHost.attachShadow({ mode: "open" }), css = document.getElementById("css-portal");
        PORTAL.sheets.put(sr, "base", css ? css.textContent : ""); PORTAL.sheets.put(sr, "own", ":host{display:block;background:transparent}"); sfBox = h("div", { cls: "sf-show", role: "dialog", "aria-label": "Page filters of this slide" }); sr.appendChild(sfBox);
        if (PORTAL.shell.lang && PORTAL.shell.lang.root) PORTAL.shell.lang.root(sr);
        sfBox.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); sfShut(); var b = document.getElementById("pz-filt"); if (b) { b.classList.remove("on"); b.setAttribute("aria-expanded", "false"); b.focus(); } } else if (e.key.length === 1 || /^(Arrow|Page|Home|End)/.test(e.key)) e.stopPropagation(); });      // typed in the search, never the show's keys
        document.body.appendChild(sfHost);
      }
      var th = document.documentElement.getAttribute("data-theme"); if (th) sfHost.setAttribute("data-theme", th); else sfHost.removeAttribute("data-theme");
      var done = h("button", { type: "button", cls: "btn sf-done", id: "sf-done", text: "Done" }); done.addEventListener("click", function () { sfShut(); var b = document.getElementById("pz-filt"); if (b) { b.classList.remove("on"); b.setAttribute("aria-expanded", "false"); } });
      sfBox.textContent = ""; [PF.bar(), PF.line(), done].forEach(function (n) { if (n) sfBox.appendChild(n); });
    }
    host._cvFilt = function () { return PF && PF.any() ? { shown: function () { return sfOpen; }, show: function (on) { sfOpen = !!on; sfPaint(); if (sfOpen && sfBox) { var f = sfBox.querySelector(".ddb"); if (f) f.focus(); } }, says: function () { return PF.says(); } } : null; };
    host._cvSteps = function () { return ST && ST.n() ? ST : null; };
    host._cvLive = function () { return ST && (ST.n() || ST.acts()) ? ST : null; };
    // ---- Play this slide and the row of its looks' names while it is presented (plan step AF-F; audit AU2 F4, the
    // owner's observation 326: "Build all three for slides"): the dashboard's own, by the same code. The show asks for them and draws
    // their buttons (present/show.js); this lends what only the slide knows. Play: a slide with steps plays them by the one player
    // (`ST.play`); one without walks its things in reading order by the canvas's one thing-by-thing player (`PORTAL.canvas.thingPlay`,
    // a dashboard's tiles' too), the thing whose turn it is lit among the dimmed. Its looks: their names; one is gone to by the
    // one mover (`MV.look`, the dashboard's `lookGo`). Nothing of it is kept; leaving the slide lets it go
    function cvNow() { try { return PORTAL.shell.slides.canvas(id) || null; } catch (e) { return null; } }
    function playThings() {
      var c = cvNow(), r = stepRoot && stepRoot.isConnected ? stepRoot : null; if (!c || !r) return [];
      var CV = PORTAL.canvas, list = (c.objs || []).filter(function (q) { return q && q.id && !q.hide && q.k !== "steps" && q.k !== "ctl" && q.k !== "line" && r.querySelector('.cv-o[data-cv="' + q.id + '"]'); });
      return CV.readOrder(list.map(function (q) { return { id: q.id, x: q.x, y: q.y }; }));
    }
    function playLay(lit) {
      var r = stepRoot && stepRoot.isConnected ? stepRoot : null, D = PORTAL.canvas.STEP_DIM; if (!r) return;
      Array.prototype.forEach.call(r.querySelectorAll(".cv-o[data-cv]"), function (n) {
        if (n.getAttribute("data-k") === "steps") return;
        var me = n.getAttribute("data-cv") === lit;
        if (!lit || me) { if (n._tpOp != null) { n.style.opacity = n._tpOp; n._tpOp = null; } n.classList.toggle("cv-tplit", !!lit && me); return; }
        if (n._tpOp == null) n._tpOp = n.style.opacity; n.style.transition = "opacity .45s cubic-bezier(.2,.7,.2,1)"; n.style.opacity = String(D); n.classList.remove("cv-tplit");
      });
    }
    var TPl = PORTAL.canvas && PORTAL.canvas.thingPlay ? PORTAL.canvas.thingPlay({ ids: playThings, lay: function (lit) { playLay(lit); }, secs: 4, can: function () { return mode() === "show" && !!stepRoot && stepRoot.isConnected; }, change: function () { var f = host._cvPlayTold; if (typeof f === "function") f(); } }) : null;
    host._cvPlay = function () {
      if (mode() !== "show") return null; var S = ST && ST.n() ? ST : null;
      if (!S && !(TPl && playThings().length > 1)) return null;
      return { steps: !!S, on: function () { return S ? S.playing() : TPl.on(); }, go: function () { if (S) { S.play(0); return true; } return TPl.start(); }, stop: function () { if (S) S.stop(); if (TPl) TPl.stop(); } };
    };
    host._cvPlayEnd = function () { if (TPl) TPl.stop(); if (ST && ST.playing()) ST.stop(); };      // the slide left, or the show ended
    host._cvLooks = function () {
      var c = cvNow(), LK = PORTAL.looks; if (!c || !c.looks || !LK || !MV || mode() !== "show") return null;
      var ids = LK.ids(c.looks); if (ids.length < 2) return null;
      return { list: ids.map(function (lid, i) { return { id: lid, nm: LK.name(c.looks, lid) || "", n: i + 1 }; }), now: function () { var s0 = MV.looks ? MV.looks() : null; return s0 ? s0.to || s0.at || ids[0] : ids[0]; }, go: function (lid) { if (TPl) TPl.stop(); if (ST) ST.stop(); MV.look({ click: lid }); } };
    };
    // a slide or a page a click goes to: presented, the presentation moves there when it holds it; else it is reached as a link is (out of
    // the presentation and back, while presenting)
    function follow(g) {
      var PS = PORTAL.shell.present;
      if (g.go === "rel") { if (PORTAL.presenting() && PS && PS.goRel) PS.goRel(g.to); return; }      // along the presentation, while it is presented (plan step SH1)
      if (PORTAL.presenting() && PS && PS.goTo && PS.goTo(g.to)) return;
      var F = PORTAL.shell.slides && PORTAL.shell.slides.follow; if (F) F(g.to); else location.hash = "#" + g.to;
    }
    // a click: a chip of the strip, its Play button, or a thing that acts on a click; a click on a mark of a live chart stays the chart's
    // (decision 601: it filters the charts here; the engine says so on the event, `wgMark`), and so does one on a control inside a thing
    // (the stepper leaves those)
    box.addEventListener("click", function (e) {
      if (!ST || !(drawn === "page" || drawn === "show") || e.wgMark) return;
      if (ST.press(e.target)) { e.preventDefault(); e.stopPropagation(); clearTimeout(againT); }      // a chart clicked beside its marks need not be drawn again
    });
    // the keyboard: Enter or Space on a thing that acts, reached by the keyboard (a thing clicked keeps no focus that Space would press
    // again: Space still moves the presentation on)
    box.addEventListener("keydown", function (e) {
      if (!ST || !(drawn === "page" || drawn === "show") || (e.key !== "Enter" && e.key !== " ")) return;
      var t = e.target, vis = true; if (!t || !t.classList || !t.classList.contains("cv-act")) return;
      try { vis = t.matches(":focus-visible"); } catch (x) {}
      if (vis && ST.press(t)) { e.preventDefault(); e.stopPropagation(); }
    });
    function letGo() { if (SVGO) SVGO.reset(); lenses = {}; tmWas = null; tfGo(); shot = ""; vcur = -1; if (TPl) TPl.stop(); if (ST) ST.reset(); if (MV) MV.reset(); sfShut(); }
    function chart(q, n) {
      var nd = PORTAL.farNode ? PORTAL.farNode({ id: q.id, type: "far", from: q.from, std: q.std, kpi: q.kpi, name: q.name }, again, { lenses: lenses, came: function () { chartCame(q, n); } }) : null;
      if (nd) nd.classList.add("slv-tile");
      if (nd && q.id && q.from && !nd.classList.contains("wg-bad") && !nd._pageOwn) CH[q.id] = { from: String(q.from), node: nd };      // a live chart the bar's tools act on (plan step U9)
      return nd;
    }
    // ---- the same tool on a slide's charts as on a dashboard (plan step U9; the owner's observation 91): Saved views stand on the bar
    // wherever the slide that is read holds a live chart. A saved view keeps what the reader set for the moment (each page's filters a
    // click set, each chart's head changed: U5's `held`) and gives it back. The rules are values (PORTAL.sviews); this draws them in the
    // engine's own window (the `wg-bpop` of a dashboard's Saved views). Kept under `portal.slide-views` by slide.
    var CH = {}, vcur = -1, VKEY = "portal.slide-views", SV = PORTAL.sviews;
    function ico(paths) { var NS = "http://www.w3.org/2000/svg", s0 = document.createElementNS(NS, "svg"); s0.setAttribute("viewBox", "0 0 24 24"); s0.setAttribute("class", "icon"); s0.setAttribute("aria-hidden", "true"); paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s0.appendChild(p); }); return s0; }
    function vAll() { try { var o = JSON.parse(localStorage.getItem(VKEY) || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
    function vlist() { return SV ? SV.clean(vAll()[id]) : []; }
    function vkeep(list) { var o = vAll(); if (list.length) o[id] = list; else delete o[id]; try { localStorage.setItem(VKEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
    function live() { return Object.keys(CH).filter(function (k) { return CH[k].node.isConnected; }); }
    function readOnly() { var D = document.documentElement; return drawn !== "page" || D.hasAttribute("data-file") || PORTAL.presenting() || D.hasAttribute("data-plain-out"); }
    function barState() {
      if (!SV || readOnly() || !live().length) return null;
      return { views: { n: vlist().length, on: vcur >= 0 } };
    }
    function nowOf() {
      var f = {}; Object.keys(lenses).forEach(function (k) { try { if (lenses[k] && lenses[k].get) f[k] = lenses[k].get(); } catch (e) {} });
      return { f: f, d: (PORTAL.farNode && PORTAL.farNode.held(lenses)) || {} };
    }
    function showView(i) {
      var v = i >= 0 ? vlist()[i] : null; letGo(); vcur = v ? i : -1;
      if (v) {
        var ids = live(), pages = ids.map(function (k) { return CH[k].from; }), g = SV.apply(v, { pages: pages, charts: ids }), E = PORTAL.kpiLive && PORTAL.kpiLive.eng;
        Object.keys(g.f).forEach(function (k) { var e = E && E[k]; if (e && e.lens) { var L = lenses[k] = e.lens(); if (L.put) L.put(g.f[k]); } });
        var hd = PORTAL.farNode && PORTAL.farNode.held(lenses); if (hd) Object.keys(g.d).forEach(function (k) { hd[k] = g.d[k]; });
        if (PF) PF.asIs();                                             // the view's own filters stand, in the place of what the slide starts with
      }
      draw();
    }
    // the panel is PORTAL.sviews.open's, a dashboard's and a slide's (step EN3); here what this slide's views are and what each act does
    function viewsPop(btn) {
      SV.open({ h: h, icon: ico, by: btn, host: root, title: "Saved views of this slide", note: "A view keeps the filters set on the slide's charts and what their heads changed.",
        views: function () { return [null].concat(vlist()).map(function (v, x) { return { id: v ? v.id : "", name: v ? v.name : "Standard", sub: v ? SV.says(v) : "As the slide keeps it", on: v ? vcur === x - 1 : vcur < 0 }; }); },
        show: showView, again: refresh,
        save: function (n, fresh, into) { var l0 = vlist(), r = SV.save(into && into !== n ? l0.map(function (v) { return v.name === into ? Object.assign({}, v, { name: n }) : v; }) : l0, n, nowOf()); if (r.at < 0) return r.said; if (!vkeep(r.list)) return "Your browser did not let the page keep this."; var w0 = vcur; vcur = r.at; PORTAL.said.say(r.said, { here: true, undo: function () { vkeep(l0); vcur = w0; refresh(); } }); },
        name: function (i, t) { var l = vlist(); l[i].name = SV.named(l.map(function (x) { return x.name; }), t, i); vkeep(l); },
        drop: function (i) { vkeep(SV.remove(vlist(), i)); if (vcur > i) vcur--; else if (vcur === i) vcur = -1; } });
    }
    function refresh() { if (PORTAL.shell.refreshEdit) PORTAL.shell.refreshEdit(); }
    window.addEventListener("hashchange", function () {
      if (location.hash === "#" + key) return;
      if (Object.keys(tfs).length) { tfGo(); shot = ""; }
      if ((PORTAL.farNode && PORTAL.farNode.touched(lenses)) || (PF && PF.away())) letGo(); else if (ST && (ST.at() || ST.playing() || ST.changed())) ST.reset();
      if (MV && MV.has()) { MV.reset(); shot = ""; }                    // what followed a driver comes in anew next time (plan step L1)
    });
    // a table whose filters filter this slide (`fd`; step AF-E1, the audit's finding F3, row 13: a table's actions the same on a slide
    // and a dashboard): a column whose heading names a grouping of a page whose charts stand here sets that grouping's filter in that
    // page's view on the slide, as the slide's own page filters do, by the one rule of a tile's table (PORTAL.tables.tofilt); for the
    // visit, let go with the views. Only while Page filters is on for slides (the core engine's row `filt`)
    function tbPage(list, tid, fl) {
      var q = (list || []).filter(function (x) { return x && x.id === tid && x.k === "table"; })[0], TB = PORTAL.tables, hit = false;
      if (!q || !q.fd || !TB || !TB.tofilt || !H || !H.filtOn || !H.filtOn("slides")) return;
      Object.keys(lenses || {}).forEach(function (pg) {
        var L = lenses[pg], e = null, ds = null; try { e = PORTAL.farWake ? PORTAL.farWake(pg) : null; ds = e && e.filt && L && L.F ? e.filt(L).dims : null; } catch (x) { ds = null; }
        if (!ds) return;
        TB.tofilt(q, fl, ds).forEach(function (t) { if (t.vals) L.set(t.dim, t.vals); else L.drop(t.dim); hit = true; });
      });
      if (hit) again();
    }
    // the rows of a chart's page are in (step FX18; the limit step SP2 left): that chart alone is drawn, in its place, and what the slide
    // lays over its charts is laid again (the step chosen, what moves, the notices). The whole slide only where something else on it reads
    // that page too (a block, a figure in words, a fill, a controller, a step's condition), or reads every chart (the remarkable's steps,
    // page filters, a table that filters the page), or the chart follows a driver
    var sc = null;      // the drawing that stands: { layer, lay (what is laid over its charts) }
    function chartAlone(q) {
      var c = PORTAL.shell.slides.canvas(id) || {}, rest = (c.objs || []).filter(function (x) { return x && x.k !== "chart"; });
      return !c.pf && !q.mo && !rest.some(function (x) { return (x.k === "steps" && x.by === "rem") || x.fd || x.src === q.id; }) && JSON.stringify(rest).indexOf('"' + q.from + '"') < 0;
    }
    function chartCame(q, n) {
      if (!n || !n.isConnected) return;                                // drawn again since: that drawing asked for itself
      if ((drawn !== "page" && drawn !== "show") || !sc || !sc.layer.contains(n) || !chartAlone(q) || !n._cvAgain || !n._cvAgain()) { again(); return; }
      fitCharts(n); sc.lay(); if (drawn === "page") refresh();
    }
    var againT = null;
    function again() { clearTimeout(againT); againT = setTimeout(function () { if (host.isConnected) { shot = ""; draw(); } }, 40); }
    var fitCharts = PORTAL.slideKit.fit;
    // a slide stands in the presentation's own frame when it wears the presentation's theme and changes nothing of that theme's parts
    // but its title's and subtitle's place and look, and has no ground picture of its own (PORTAL.canvas.framed); else it brings its own
    // frame in with it (decision 239)
    function sameNow(w, c) { return !!w.same && PORTAL.canvas.framed(c && c.own, c); }
    function links(layer, list) { if (PORTAL.shell.slides.links) PORTAL.shell.slides.links(layer, list); }      // a thing that leads somewhere leads there (the shell's rule, shared with a page laid out as a slide)
    // the story finds itself (plan row AL4; the owner's observation 176, "restaged when the data changes"): a strip whose steps are the
    // remarkable's is made again, for this drawing, from each live chart's figures as its page counts them now (every line, the view a
    // fresh one: the same data, the same steps), by the one rule PORTAL.remark; where what is found is what the strip was made from (its
    // `rs`), or the core engine's row `remark` is off (observation 333: the steps stand as made), the slide is drawn as it is kept
    function remRead(list) {
      var RM = PORTAL.remark, sp = list.filter(function (q) { return q && q.k === "steps" && q.by === "rem"; })[0];
      if (!RM || !sp || (PORTAL.core && !PORTAL.core.allowed("remark", "slides"))) return list;
      try {
        var cp = JSON.parse(JSON.stringify(list)), s1 = cp.filter(function (q) { return q && q.k === "steps"; })[0], CV = PORTAL.canvas, figs = [];
        CV.readOrder(cp.filter(function (q) { return q && (q.k === "chart" || q.k === "blk") && q.from && q.kpi && !q.hide; })).forEach(function (id) {
          var q = cp.filter(function (x) { return x.id === id; })[0], e = PORTAL.farWake ? PORTAL.farWake(q.from) : null, F = null;
          if (e && typeof e.figs === "function") { try { F = e.figs({ id: q.id, kpi: q.kpi }, e.lens ? e.lens() : undefined); } catch (x) { F = null; } }
          if (F) figs.push({ id: q.id, name: RM.name(q), F: F });
        });
        var l = PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en", R0 = PORTAL.register && PORTAL.register.reg ? PORTAL.register.reg.frames : null;
        var things = cp.filter(function (q) { return q && q.k !== "steps" && q.of !== "theme"; });
        return RM.stage(s1, things, figs, { lang: l, frames: R0 ? R0[l] || R0.en : null, newId: CV.stepId }) ? cp : list;
      } catch (x) { return list; }
    }
    function scene(layer, o) {
      var S = PORTAL.shell.slides, C = PORTAL.canvas, s = S.get(id) || { title: "", lead: "" }, c = S.canvas(id), w = S.wear(id);
      var r = C.resolve(w.doc, { title: s.title, lead: s.lead, objs: c.objs, own: c.own, bg: c.bg, pic: c.pic });
      var list = r.objs.filter(function (q) { return (o.all || q.of !== "theme") && !(o.nonum && q.k === "num"); });
      list = remRead(list);                                            // the remarkable's steps restaged from the data as it is now (plan row AL4)
      var P = C.palette(w.colours), gc = C.ink((r.ground || {}).c, P) || "#FFFFFF", num = list.filter(function (q) { return q.k === "num"; })[0], pg = {};
      if (num && o.page) pg = { page: o.page.k, pages: o.page.cnt };      // its number and the last one, by the presentation's one count (step PS1: PORTAL.shell.decks.count)
      layer.textContent = ""; layer.className = "slv-scene"; layer.style.cssText = "position:relative;width:" + r.w * 128 + "px;height:" + r.h * 128 + "px";
      if (o.all && !o.chosen) { layer.style.background = gc; C.groundPic(layer, r.ground, w.files, 128, P); }
      var plain = document.documentElement.hasAttribute("data-plain-out");      // the PDF report: nothing in it plays
      // what follows a driver (plan step L1): live, a chart as its month and lit member stand now; in a file, every thing in its finished state
      var MO = PORTAL.motion, said = [];
      if (MO && (o.file || plain) && list.some(function (q) { return q.mo || q.k === "ctl"; })) { var tw = MO.twin(list, { palette: P, lists: C.moLists(list) }); list = tw.objs; said = tw.said; }
      else if (MV && !(o.file || plain)) list = MV.worn(list, { palette: P, looks: c.looks });
      // its looks (plan step L3): live, the drawing stands in the look the mover is at and moves from there; the PDF report
      // shows its first look and says so (PORTAL.looks.twin); a presentation file is handed the looks themselves (`looks`): its writer
      // makes a slide a look
      var LKR = PORTAL.looks; if (LKR && plain && c.looks) { var lt = LKR.twin(list, c.looks); list = lt.objs; said = said.concat(lt.said); }
      // a thing's recipes (plan step L2): in a file that plays nothing, every recipe in its finished state (PORTAL.recipes.twin, still)
      // drawn so; a presentation file is handed the recipes themselves (`keep`): its writer makes the click ones the format's own triggers
      var RC = PORTAL.recipes, keep = list; if (RC && (o.file || plain) && list.some(function (q) { return q && q.rc; })) { var rt = RC.twin(list, { palette: P, still: true }); list = rt.objs; if (plain) said = said.concat(rt.said); }
      if (PF) PF.start();                                              // its page filters as it keeps them, into views that are fresh (step OL-3c)
      chipAt = {}; if (PORTAL.chipf) PORTAL.chipf.lay(list, lenses, function (cid) { var a = MV ? MV.at(cid) : undefined; if (typeof a === "number") chipAt[cid] = Math.round(a); return a; });      // its filter chips' members, into the same views (plan step Y8)
      C.draw(layer, list, { px: 128, look: r.look, palette: P, files: w.files, ground: o.chosen || (!o.all && o.face) || gc, night: !o.chosen && !o.all && !!o.face, show: !!o.show, page: pg.page, pages: pg.pages, count: true, chart: chart, play: !o.file && !plain, links: !!plain, tf: tfs, tfDone: function (tid, fl) { tbPage(list, tid, fl); }, lenses: lenses });
      links(layer, list);
      setTimeout(function () { if (layer.isConnected) fitCharts(layer); }, 60);
      // a cause-and-effect map on a slide (plan step OL-3d; the owner's observation 288, use 4): its joined lines pulse once when what its charts are filtered to changed
      if (!o.file && !plain && C.linePulse) { var ls = ""; try { ls = JSON.stringify(nowOf()); } catch (e) { ls = ""; } if (PULSED.id === id && PULSED.sig !== ls) list.forEach(function (q) { if (q && q.k === "shape" && (q.j1 || q.j2)) { var ln = layer.querySelector('.cv-o[data-cv="' + q.id + '"]'); if (ln) C.linePulse(ln); } }); PULSED.id = id; PULSED.sig = ls; }
      if (!o.file && !plain) workHold(layer, list);                     // hold to see the working (plan step TD7)
      if (!o.file && !plain && PORTAL.glass && host._cvGlass()) PORTAL.glass.watch(layer, seeLend());      // the glass over the chart under the pointer (plan rows F22 and FX2)
      if (!o.file && PORTAL.dive) PORTAL.dive.watch(root, !plain && host._cvDive() ? seeLend() : null);      // a double click on a chart dives in (plan row F24)
      function over() {                                                // what is laid over its charts, laid again when one of them is drawn again alone (`chartCame`)
        if (!o.file && !plain && PORTAL.notice) setTimeout(function () { if (layer.isConnected && !document.getElementById("ed") && noticeLay(list)) fitCharts(layer); }, 450);      // never behind an open editing screen      // the slide’s charts notice (plan row F21)
        if (!o.file) { stepRoot = plain ? null : layer; if (ST && plain) ST.reset(); else if (ST && stepRoot) ST.paint({ now: true }); if (MV && stepRoot) MV.paint(); if (TPl && stepRoot) TPl.relay(); }      // the step chosen, laid on the drawing as it stands now (a file written shows everything, and lets the step go: decision 582)
      }
      over(); sc = o.file || plain ? null : { layer: layer, lay: over };
      var own = null;                                                // its title's and subtitle's own place and look, their colours written out (present.js lays them over the frame's)
      if (c.own) { own = {}; Object.keys(c.own).forEach(function (k) { var x = c.own[k]; if ((k === "title" || k === "subtitle") && x && typeof x.k === "string") { own[k] = { x: x.x, y: x.y, w: x.w, h: x.h }; var f = C.inkF(x.f, P); if (f) own[k].f = f; } }); }
      return { w: r.w, h: r.h, same: sameNow(w, c), title: s.title, lead: s.lead, own: own, list: o.file && !plain ? keep : list, looks: c.looks || null, ground: r.ground, look: r.look, palette: P, files: w.files, colours: w.colours, doc: w.doc, layer: layer, px: 128, said: said, filt: PF && (o.file || plain) ? PF.says() : "" };
    }
    // while presenting: the slide over the whole of the presentation's slide; one of another shape stands at its shape in the middle
    // hold to see the working (plan step TD7; the owner's observation 176, T7): while a press is held on the slide read or presented, each
    // live chart and living block says its working, asked of its page's engine under the view the slide keeps (`work`, PORTAL.working)
    // the dashboard notices (plan row F21): a slide's live charts by the one rule a dashboard's tiles are
    function noticeLay(list) {
      var R = PORTAL.register, l = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en", its = [];
      list.forEach(function (q) {
        if (!q || q.k !== "chart" || !CH[q.id] || !CH[q.id].node.isConnected) return; if ((PORTAL.stood || []).indexOf(q.id) >= 0) return; var nd = CH[q.id].node, hd = nd.querySelector(".panel-head h4");      // `stood`: a downloaded file's chart that is a dashboard's own tile in the app, which has none there
        its.push({ id: q.id, node: nd, name: (hd && PORTAL.shell.lang.plain(hd)) || q.name || "", own: hd && hd.textContent ? hd.getAttribute("translate") === "no" : !!q.name, time: PORTAL.notice.timed(q.kpi),
          F: function () { var e = q.kpi && PORTAL.farWake ? PORTAL.farWake(q.from) : null; var hd9 = ((PORTAL.farNode.held && PORTAL.farNode.held(lenses)) || {})[q.id]; return e && e.noted ? e.noted({ id: q.id, kpi: hd9 || q.kpi }, lenses[q.from] || null) : null; } });      // as it is drawn, a change held for the moment too (step FF3)
      });
      return its.length ? PORTAL.notice.lay(null, its, { where: "slides", lang: l, t: PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.t, frames: R && R.reg && R.reg.frames ? R.reg.frames[l] || R.reg.frames.en : null }) : 0;
    }
    function workHold(layer, list) {
      var W = PORTAL.working, R = PORTAL.register; if (!W || !W.hold) return;
      W.hold(layer, { can: function () { return !PORTAL.core || PORTAL.core.allowed("work", "slides"); },
        lang: function () { return PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en"; },
        frames: function () { var l = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en"; return R && R.reg && R.reg.frames ? R.reg.frames[l] || R.reg.frames.en : null; },
        list: function () {
          var out = [];
          list.forEach(function (q) {
            if (!q || !q.from || !q.kpi || (q.k !== "chart" && q.k !== "blk")) return; var n = layer.querySelector('.cv-o[data-cv="' + q.id + '"]'), e = null, w = null; if (!n) return;
            try { e = PORTAL.farWake ? PORTAL.farWake(q.from) : null; w = e && e.work ? e.work({ kpi: q.kpi }, lenses[q.from] || null) : null; } catch (x) { w = null; }
            if (w) out.push({ id: q.id, node: n, w: w });
          });
          return out;
        } });
    }
    function drawShow(o) {
      box.className = "slv-show"; box.textContent = "";
      var S = PORTAL.shell.slides, w = S.wear(id), sm = sameNow(w, S.canvas(id)), layer = h("div"); box.appendChild(layer);
      var got = scene(layer, { all: !sm, show: true, page: { k: o.k, cnt: o.cnt }, chosen: o.chosen, face: o.face }), W = got.w * 128, Hh = got.h * 128, k = Math.min(o.w / W, o.h / Hh);
      if (Math.abs(k - 1) > 0.002) { layer.style.transformOrigin = "0 0"; layer.style.transform = "translate(" + (o.w - W * k) / 2 + "px," + (o.h - Hh * k) / 2 + "px) scale(" + k + ")"; }
      var fs = PF && PF.any() ? PF.says() : ""; if (fs) box.appendChild(h("p", { cls: "sf-on", role: "status" }, [h("b", { text: "Filtered" }), " " + fs]));      // what is filtered, said on the slide for the room (step OL-3c)
      sfPaint();
      return got;
    }
    // the theme it wears and what stands on it, as they are now: drawn again only when one of them, or the frame it stands in, changed
    function sig(o) { var S = PORTAL.shell.slides, w = S.wear(id), c = S.canvas(id), s = S.get(id) || {}; if (!seen || seen.c !== c || seen.d !== w.doc || seen.p !== w.colours) seen = { c: c, d: w.doc, p: w.colours, n: (seen ? seen.n : 0) + 1 }; var sm = sameNow(w, c); return JSON.stringify([o.w, o.h, o.chosen, sm ? o.face || "" : "", sm, sm ? "" : o.k, sm ? "" : o.cnt, seen.n, s.title, s.lead]); }
    host.setAttribute("data-canvas", "");
    host._cvShow = function (o) {                                    // present.js: the slide drawn for the presentation's frame -> { w, h, same, title, lead, own }
      lastO = o; var g = sig(o);
      if (drawn === "show" && g === shot && info) return info;
      if (drawn !== "show") { tools("show"); if (lensMode !== "show") { letGo(); lensMode = "show"; } }
      drawn = "show"; shot = g; info = drawShow(o); return info;
    };
    // for a presentation file (present.js, step S10b): the whole slide drawn at 128 pixels to the inch, unscaled, off screen where present.js
    // put the host; -> what the file is written from: { list (every object as it stands, the theme's marked), ground, look, palette, files,
    // colours, w, h, layer (where a table or a live chart is read from), px }. `o`: { k, cnt } its place among the file's pages
    var xo = null, xinfo = null;
    function drawExport() {
      box.className = "slv-export"; box.textContent = ""; if (cardFit) { cardFit.disconnect(); cardFit = null; }
      lenses = {}; lensMode = "export";                                // a file holds the view the slide keeps
      if (ST) ST.reset(); if (MV) MV.reset(); stepRoot = null;         // and every step shown (a slide per step is laid on it by present.js)
      var layer = h("div"), O = { all: true, file: true, page: xo ? { k: xo.k, cnt: xo.cnt } : null, chosen: xo && xo.chosen }, g = viewAt(xo && xo.at); box.appendChild(layer);
      xinfo = scene(layer, O); drawn = "export"; shot = "";
      if (g) { viewLay(g); layer.textContent = ""; xinfo = scene(layer, O); }      // the step's own view: its charts are known once drawn, then drawn under it
    }
    host._cvExport = function (o) {                                  // `o`: { k, cnt, chosen: the ground of the show, for a print (step HD1), at: the step it is drawn under the view of (step SW2) }
      if (!host.hasAttribute("data-export") || !(PORTAL.shell.slides && PORTAL.shell.slides.get(id))) return null;
      if (o && (!xo || xo.k !== o.k || xo.cnt !== o.cnt || xo.chosen !== (o.chosen || "") || xo.at !== (o.at || "") || drawn !== "export" || !xinfo || !xinfo.layer.isConnected)) { xo = { k: o.k, cnt: o.cnt, chosen: o.chosen || "", at: o.at || "" }; drawExport(); }
      return xinfo;
    };
    // the ground of its own a slide brings while presenting (present.js, groundOf: under a ground chosen in the show): its own colour, or
    // the ground of another theme it wears; none for a slide of the presentation's theme with no colour of its own
    host._cvGround = function () {
      if (!PORTAL.presenting() || !PORTAL.canvas) return "";
      var S = PORTAL.shell.slides, C = PORTAL.canvas, c = S.canvas(id), w = S.wear(id), g = c.bg || (sameNow(w, c) ? "" : (C.canvas(w.doc, "main").ground || {}).c || "white");
      return g ? C.ink(g, C.palette(w.colours)) : "";
    };
    // read-only, as a card at the slide's shape, as wide as the page (an editor, a viewer, a file)
    function drawCard(where, DK) {
      var layer = h("div"), ct = DK && PORTAL.shell.decks.counts(DK.id), page = ct ? { k: ct.of["slide-" + id] || 0, cnt: ct.last } : null, got, W, Hh;
      var inner = h("div", { cls: "slv-in" }, [layer]), card = h("div", { cls: "slv-card" }, [inner]);
      where.appendChild(h("div", { cls: "slv-wrap" }, [card]));
      got = scene(layer, { all: true, page: page, nonum: !DK }); W = got.w * 128; Hh = got.h * 128;
      function fit() { var cw = card.clientWidth; if (!cw || !layer.isConnected) return; var k = cw / W; layer.style.transformOrigin = "0 0"; layer.style.transform = "scale(" + k + ")"; inner.style.height = Hh * k + "px"; fitCharts(layer); }
      card.style.aspectRatio = W + " / " + Hh; fit();
      if (typeof ResizeObserver !== "undefined") { if (cardFit) cardFit.disconnect(); cardFit = new ResizeObserver(fit); cardFit.observe(card); }
      scRide(card, layer);
    }
    // told by scrolling (plan rows ST6 and F10; the owner's observation 174, S8): read, a slide whose strip says so (`data-sc`) keeps its
    // place while the reader scrolls on, and its steps change with the scroll, chosen through the one player (PORTAL.scrolly.ride: never
    // presented, edited or written to a file). Its switch off in Admin Control keeps a strip that rides riding (observation 333)
    var SCR = null;
    function scRide(card, layer) {
      if (SCR) { SCR.stop(); SCR = null; }
      var SY = PORTAL.scrolly; if (!SY || !ST || !card || !layer || !layer.querySelector(".cv-steps[data-sc]")) return;
      SCR = SY.ride({ host: card, steps: function () { var sp = stepRoot ? stepRoot.querySelector(".cv-steps") : null; return sp ? (sp.getAttribute("data-steps") || "").split(" ").filter(Boolean) : []; }, go: function (sid) { if (ST.at() !== sid) ST.go(sid); } });
      if (SCR && MV) MV.paint();                                      // what follows the scroll stands where the ride says, from the start
    }
    // the bar's pencil, which opens the slide's editing screen (also from the slide's bar while it is presented): the slide's only tool
    function tools(m) { if (PORTAL.shell.editor) PORTAL.shell.editor(key, (m === "page" || m === "show") && (canEdit() || (m === "page" && SV && !document.documentElement.hasAttribute("data-file"))) ? pen : null); }      // a reader who cannot edit still has the bar's Saved views here (the pencil asks `can`)
    function draw() {
      var S = PORTAL.shell.slides, s = S ? S.get(id) : null, y = window.scrollY, m = mode();
      if (SCR) { SCR.stop(); SCR = null; }                            // told by scrolling: only while the slide is read as its card
      tools(m);
      if (m !== "show") sfShut();
      if (m !== lensMode) { lenses = {}; tmWas = null; tfGo(); lensMode = m; if (ST) ST.reset(); if (MV) MV.reset(); }      // read, presented or written to a file anew: the view the slide keeps, every step shown
      if (m === "show" && s) { info = drawShow(lastO || { w: 1280, h: 720, k: 0, cnt: 1, chosen: "" }); drawn = "show"; shot = lastO ? sig(lastO) : ""; return; }
      if (m === "export" && s) { drawExport(); return; }
      drawn = m; shot = ""; if (cardFit) { cardFit.disconnect(); cardFit = null; } CH = {}; var bp = root.querySelector(".wg-bpop"); if (bp) PORTAL.menu.shut(bp);
      box.className = "wrap mine slide"; box.textContent = "";
      var DS = PORTAL.shell.decks, DK = DS ? DS.deckOf(id) : null;      // a slide of a presentation of several slides (piece 7)
      // its first line: no way back over it (step CS1, observation 402: "remove your documents sections"; the bar's Back leads to what holds
      // the slide), the presentation's arrows at its left and the page's own tools of the top bar at its right end, handed to the bar
      var dn = h("span", { cls: "xp-dn" }), top = h("div", { cls: "xp-top" }, [dn]); box.appendChild(top);
      if (PORTAL.shell.barDown) PORTAL.shell.barDown(dn);
      if (!s) { box.appendChild(h("div", { cls: "empty", text: "This slide is not in this browser. A slide of your own is kept in the browser it was made in." })); return; }
      if (S.unread && S.unread()) {                                    // the browser did not give the slides (step HF10): never an empty slide, which reads as lost work
        var ag = h("button", { type: "button", cls: "btn", id: "slv-again", text: "Read again" }); ag.addEventListener("click", function () { location.reload(); });
        box.appendChild(h("div", { cls: "empty", role: "status" }, [h("p", { text: "This slide has not been read yet. It is still kept, and nothing was changed." }), ag])); return;
      }
      if (!PORTAL.canvas || !S.canvas) { box.appendChild(h("div", { cls: "empty", text: "This slide cannot be shown here." })); return; }
      var where = box;
      box.appendChild(s.title ? h("h2", { cls: "slv-sr", text: s.title, translate: "no" }) : h("h2", { cls: "slv-sr", text: "New slide" }));      // its title is on the slide; named here for a screen reader
      // a slide of a presentation: the presentation's slides down its left, to read (they are put in order, added and renamed on the
      // page of its slides and in the editing screen), and arrows that lead through them
      if (DK) { var pm = h("div", { cls: "dk-main" }); box.appendChild(h("div", { cls: "dk-wrap" }, [PORTAL.deckStrip(DK, key), pm])); where = pm; box.classList.add("in-deck"); var nv = pager(DK); if (nv) top.insertBefore(nv, dn); }
      // its page filters over the slide (step OL-3c): the dashboard's bar and the line of what is filtered
      if (PF && PF.any()) {
        var fkids = [PF.bar(), PF.line()].filter(Boolean); if (fkids.length) where.appendChild(h("div", { cls: "slv-filt" }, fkids));
      }
      drawCard(where, DK); window.scrollTo(0, y);
      refresh();                                                     // its live charts drawn: the bar says what Saved views hold here (plan step U9)
    }
    // the arrows of a presentation, where one of its slides is read: the slide before and the one after, and where this one stands
    // (the presentation's own cover stands before its first slide and its closing after its last, while it has them: plan step S12d)
    function seqOf(DK) { var DS = PORTAL.shell.decks; return DS && DS.ends ? DS.ends.seq(DK.id) : DK.slides.map(function (x) { return "slide-" + x; }); }
    function near(DK, d) { var q = seqOf(DK), i = q.indexOf(key); return i >= 0 && q[i + d] ? q[i + d] : ""; }
    function pager(DK) {
      var at = DK.slides.indexOf(id); if (at < 0 || seqOf(DK).length < 2) return null; var ct = PORTAL.shell.decks.counts(DK.id);      // its number, by the one count (step PS1)
      function arrowTo(d, idn, tip, path) {
        var to = near(DK, d), a = h(to ? "a" : "span", { cls: "ib slv-step" + (to ? "" : " off"), id: idn, title: tip, "aria-label": tip });
        if (to) a.setAttribute("href", "#" + to); else a.setAttribute("aria-disabled", "true");
        a.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'; return a;
      }
      return h("span", { cls: "slv-pager app-only", role: "group", "aria-label": "The slides of this presentation" }, [arrowTo(-1, "slide-prev", "The slide before", "M15 6l-6 6 6 6"), h("small", { cls: "slv-at", text: (ct.of["slide-" + id] || "–") + " / " + ct.last, translate: "no" }), arrowTo(1, "slide-next", "The next slide", "M9 6l6 6-6 6")]);
    }
    // a change of how it is shown (presenting begins or ends, a presentation file or a print is written, from the one drawing of a file,
    // `drawExport`: step HD1): drawn again
    host.addEventListener("pz-measure", function () {
      if (mode() !== drawn) draw();
    });
    window.addEventListener("resize", function () { if (host.isConnected && !host.hidden && drawn !== "show" && mode() !== drawn) draw(); });
    document.addEventListener("portal:core", function (ev) { if (!host.isConnected || host.hidden) return; if ((PF && (PORTAL.shell.slides.canvas(id) || {}).pf) || (ev && ev.detail && ev.detail.id === "chead")) again(); });      // and a chart's head (the row `chead`, step AF-E1)      // Page filters switched in Admin Control: the slide follows at once (step OL-3c)
    (root.getElementById("app") || root).appendChild(box);      // inside the view's own frame, which a slide stretches to its height
    draw();
    return { show: draw };
  };
};
