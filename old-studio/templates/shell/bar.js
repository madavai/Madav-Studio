  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: actIcon, asIcon, back, barAnchor, barKind, barMeasure, CAN, crumbs, editors, filtBtn, fullBtn, fwd, gear, installBtn, main, MARK, MOON,
    NARROW, paintBar, paintEdit, paintSec, paintUp, pencil, save, say, shell, SUN, theme
  uses head.js: COVER, current (set), el, hosts, icon, isPage, label, LABELS, mounted, ROUTES, SET, VIEWS
  uses rail.js: railPaint
  uses basket.js: bkPaint
  uses views.js: context, here, host, offer, SEGCSS, segs, soften
  uses settings.js: IN
  uses slides.js: END_WHY, say9
  uses decks.js: slEdit
  uses shared.js: arOpen
  */
  // ---- the bar
  // what the page that shows can do now, said by each paint below; the plan (`paintBar`) decides what of it the bar shows (plan step U7)
  var CAN = { full: true, actions: true, save: true, present: true, theme: true, settings: true }, barReady = false;
  var back = el("button", { class: "ib", type: "button", id: "nav-back", "aria-label": "Back", title: "Back" }, [icon(["M19 12H5", "M11 6l-6 6 6 6"])]);
  var fwd = el("button", { class: "ib", type: "button", id: "nav-forward", "aria-label": "Forward", title: "Forward" }, [icon(["M5 12h14", "M13 6l6 6-6 6"])]);
  var crumbs = el("ol", { class: "crumbs" });
  var save = el("button", { class: "ib", type: "button", id: "portal-save", "aria-label": "Download", title: "Download: this page or chosen pages, as HTML, PowerPoint or PDF", "aria-haspopup": "menu" }, [icon(["M12 4v11", "M7 10l5 5 5-5", "M5 20h14"])]);
  var SUN = ["M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M12 3v2", "M12 19v2", "M3 12h2", "M19 12h2", "M5.6 5.6l1.4 1.4", "M17 17l1.4 1.4", "M5.6 18.4L7 17", "M17 7l1.4-1.4"], MOON = ["M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"];
  var theme = el("button", { class: "ib", type: "button", id: "portal-theme", "aria-label": "Switch light and dark", title: "Switch light and dark" }, [icon(MOON)]);
  var gear = el("button", { class: "ib", type: "button", id: "portal-settings", "aria-label": "Settings", title: "Settings: text size and font", "aria-haspopup": "dialog" },
    [icon(["M4 7h9", "M17 7h3", "M15 5v4", "M4 17h3", "M11 17h9", "M9 15v4"])]);      // two sliders: not a second sun beside the theme switch
  // the eye list (layers with an eye) on the top bar, after Download, the same place on every page that has one (step PT1, observation 304:
  // "on the top row in slides, on the homepage, and on the dashboards page"; it was a presentation's alone, before the pencil, since plan
  // step DT1): a presentation's slides, a dashboard's tiles, the home's Arrange Home Page; the page says what it opens (its editor's `eyes()`)
  var eyesIcon = el("button", { class: "ib", type: "button", id: "portal-eyes", "aria-label": "Everything in this presentation", title: "Everything in this presentation: hide, show and order its slides", "aria-haspopup": "dialog" }, [icon(PORTAL.cards ? PORTAL.cards.ICON : ["M12 4.5l9 5-9 5-9-5z", "M3 14.5l9 5 9-5"])]);
  eyesIcon.hidden = true;
  eyesIcon.addEventListener("click", function (ev) { ev.stopPropagation(); var e = editors[current], src = null; try { src = e && e.eyes ? e.eyes() : null; } catch (x) { src = null; } if (src && src.open) src.open(); else if (src && PORTAL.shell.eyes) PORTAL.shell.eyes.open(src); });
  var pencil = el("button", { class: "ib", type: "button", id: "portal-edit", "aria-label": "Edit this page", title: "Edit this page: change its texts and figures" }, [icon(["M4 20l1-4L16 5l3 3L8 19z", "M14 7l3 3"])]);
  pencil.hidden = true;
  // while a page is being edited, three more icons sit beside the pencil: undo, save, cancel
  var edUndo = el("button", { class: "ib", type: "button", id: "edit-undo", "aria-label": "Undo", title: "Undo the last change" }, [icon(["M9 14L4 9l5-5", "M4 9h10a6 6 0 0 1 0 12h-3"])]);
  var edSave = el("button", { class: "ib go", type: "button", id: "edit-save", "aria-label": "Save", title: "Save the changes" }, [icon(["M5 12.5l4.5 4.5L19 7.5"])]);
  var edCancel = el("button", { class: "ib", type: "button", id: "edit-cancel", "aria-label": "Cancel", title: "Cancel: drop the changes (Esc)" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
  edUndo.hidden = edSave.hidden = edCancel.hidden = true;
  var fullBtn = el("button", { class: "ib", type: "button", id: "portal-full", "aria-label": "Full screen", title: "Full screen: the page fills the screen, larger on a large screen" }, [icon(["M4 9V4h5", "M20 9V4h-5", "M4 15v5h5", "M20 15v5h-5"])]);
  // "Install app" stands in the bar, left of full screen, only while the browser can install the page (it is served from a
  // web address and not installed yet); on an iPhone or iPad it says how it is done there
  // Upload is no icon of the bar (observation 340) and no tile of a page's title row either (step DA3c4b): a file is brought in on its data
  // source's page in the Data Factory. paintUp paints what follows the page and the reader (formerly also the Upload tiles' words).
  function paintUp() { paintSec(); paintBar(); }
  // Save filters: shows on a page whose filters can be saved (the owner moved it here from the page: "a save icon on the
  // top-right corner"). Lit when the filters showing are the saved ones; a click then forgets them.
  // The page tools of a page of KPIs stand here (the owner chose it from the mock): Saved views (Compare deleted from the code by plan
  // step U18, observation 134). Their panels are the engine's, drawn inside the page under the icon (an editor's `pt` and `tool`).
  var viewsIcon = el("button", { class: "ib pt bell", type: "button", id: "portal-views", "aria-label": "Saved views", title: "Saved views of this page: its tiles, filters and tab under a name", "aria-haspopup": "dialog" }, [icon(["M12 4.5l9 5-9 5-9-5z", "M3 14.5l9 5 9-5"]), el("i", { class: "bell-n" })]);
  viewsIcon.hidden = true;
  // About this data: the quality check and the dictionary of the page that shows (a page of the KPI engine)
  var dataIcon = el("button", { class: "ib about", type: "button", id: "portal-data", "aria-label": "About this data", title: "About this data: what is off in it, and what every measure and grouping means", "aria-haspopup": "dialog" }, [icon(["M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z", "M9 12l2 2 4-4"])]);
  dataIcon.hidden = true;
  dataIcon.addEventListener("click", function () { var e = editors[current]; if (e && e.about) { try { e.about(); } catch (x) {} } });
  // the workspace's sections (templates/workspace.js): made, named, ordered, hidden and removed in one window, from the front page
  // the assistant (piece 9 of the studio): the panel beside the page where an assistant is asked and what it describes is drawn
  // (templates/assist.js); not for a viewer, not in a file
  // its sign the app's own mark, the M (step AS1, observation 289: "Yes, the M there too"), as the panel and the rail's Ask Madav wear it;
  // no mark given: the sparkle. Hidden since step N2; when it shows it is right
  var asMk = typeof PORTAL.mark === "string" && /^data:image\/(png|svg\+xml);base64,/.test(PORTAL.mark) ? PORTAL.mark : "";
  var asIcon = el("button", { class: "ib as-btn", id: "portal-assist", type: "button", "aria-label": "Madav", title: "Madav: ask about this page, or say what to make", "aria-pressed": "false", "aria-controls": "assist" }, [asMk ? el("img", { src: asMk, alt: "" }) : icon(["M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"])]);
  asIcon.hidden = true;
  asIcon.addEventListener("click", function () { if (PORTAL.assist) PORTAL.assist.toggle(); });
  // step N2 (the owner's observation 75): the Folders and assistant icons are off the bar (kept in the page, always hidden): the Folders
  // window opens from the home's "Folders" chip (until step N9's folder cards), the assistant from New > Create with Madav
  var secIcon = el("button", { class: "ib", id: "portal-sections", type: "button", "aria-label": "Arrange Home Page", title: "Arrange Home Page" }, [icon(["M4 6h16", "M4 12h16", "M4 18h9", "M18 15v6", "M15 18h6"])]);
  secIcon.addEventListener("click", function () { arOpen(); });
  function paintSec() { secIcon.hidden = true || !PORTAL.workspace || !!SET || !!document.documentElement.hasAttribute("data-file") || !!(PORTAL.shell && PORTAL.shell.viewer && PORTAL.shell.viewer()) || ((location.hash || "#home").slice(1) || "home") !== "home"; paintBar(); }      // the front page only, not a section or Ops KPIs (the same view)
  paintSec();
  // Search and ask (the owner chose "search and ask in words"): the glass in the bar, also "/" and Ctrl+K. It finds pages by
  // their names and reads a question in words on every page of figures (find in lib/widgets.js: fixed rules, no model).
  // Actions and decisions (the owner chose "actions and decisions log"): what was agreed while looking at the pages, with who
  // does it and by when. Kept in this browser, carried by a downloaded file (where it can be read, not changed), and as a spreadsheet file.
  var actIcon = el("button", { class: "ib bell act", type: "button", id: "portal-actions", "aria-label": "Actions and decisions", title: "Actions and decisions", "aria-haspopup": "dialog" }, [icon(["M9 4h6v3H9z", "M7 5H5v15h14V5h-2", "M9 13l2 2 4-4"]), el("i", { class: "bell-n" })]);
  var PT = null;                                                    // the page tools of the page that shows (an editor's `pt`), as last painted
  try { localStorage.removeItem("portal.alerts"); } catch (e) {}      // what the bar kept of the KPIs out of range until step CL7 (observation 477) is let go
  // ---- the phone's menu (observation 356, step PHN1; the owner: "on the top row, there are too many icons to scroll. Maybe we can move
  // that under one small icon with three lines. Click on that, and it will list down the options. Think innovative and make it look more
  // premium"; chosen "Sheet from below"): at a phone's width the plan leaves the bar the mark, Back, the page's name and this button, which
  // slides up the one side panel's card (step AS1, `fl-pane`, its head `fl-ph`) as a sheet from below: every tool the plan puts in its
  // `sheet`, as a key with its name under it, this page's first, then the app's. A key presses the bar's own button, so each tool does
  // exactly what it did; a menu or panel that opens under its button opens under this one (`barAnchor`). Swiped down, Escape, the × or a
  // tap beside it shuts it; nothing is kept.
  var menuBtn = el("button", { class: "ib", type: "button", id: "portal-menu", "aria-label": "Menu", title: "Menu: everything this page can do", "aria-haspopup": "dialog", "aria-expanded": "false" }, [icon(["M4 7h16", "M4 12h16", "M4 17h16"])]);
  menuBtn.hidden = true;
  // a page's Filters on a phone's top row (observation 358, chosen "Funnel key, count badge"): the page's own Filters button (its head's,
  // drawn by PORTAL.kpiHost on a phone) hands itself to the bar (`PORTAL.shell.barFilt`), which shows a funnel key beside the three
  // lines with the count of filters on; the key presses the page's button, which opens the one Filters sheet. A slide's filters and a
  // tile's own keep their place
  var filtBtn = el("button", { class: "ib bell", type: "button", id: "portal-filt", "aria-label": "Filters", title: "Filters", "aria-haspopup": "dialog" }, [icon(["M4 5h16l-6 7v6l-4 2v-8z"]), el("i", { class: "bell-n" })]);
  filtBtn.hidden = true;
  // the home's New on a phone's top bar (observation 368 (c), (f): "Move the New button ... to the top row of the main page"; "New + Light
  // Mode screen and the three lines"): the home hands its own New (`PORTAL.shell.barNew`), which then stands hidden in its row; the key
  // presses it, and its menu opens under this key. A phone and a tablet (`PORTAL.phoneNav`); a computer's row keeps its New
  var newBtn = el("button", { class: "ib bar-new", type: "button", id: "portal-new", "aria-label": "New", title: "New", "aria-haspopup": "menu" }, [icon(["M12 5v14", "M5 12h14"])]);
  newBtn.hidden = true;
  var NB = { src: null };
  // the home's New as it stands now (the home draws its row again: a New kept from before is gone), only while the home shows
  function nbSrc() { var sh = PORTAL.shell && PORTAL.shell.shown && PORTAL.shell.shown.host, r = sh && sh.shadowRoot, s0 = NB.src && r ? r.getElementById(NB.src.id) : null; return s0 && NARROW && NARROW.matches && barKind() === "home" ? s0 : null; }
  function nbOk() { return !!nbSrc(); }
  function nbPaint() { newBtn.hidden = !nbOk(); }
  newBtn.addEventListener("click", function (e) { e.stopPropagation(); var s0 = nbSrc(); if (s0) s0.click(); });
  window.addEventListener("hashchange", function () { setTimeout(nbPaint, 0); });
  // a slide's pager on a tablet's bar (observation 443, chosen "pager up"): where a slide, a cover or a closing of a presentation is read,
  // its own arrows "‹ n / N ›" (the first line's `.slv-pager`, views/lib/slide.js and views/home.js) show on the bar's row, and that
  // first line, which holds nothing else there, goes, so the slide starts higher. The bar's arrows lead where the page's lead; the
  // page's stay in its root. A tablet alone (`PORTAL.phoneNav` wider than a phone); a phone and a computer keep the row as it was
  var pagerPrev = el("button", { class: "ib", type: "button", id: "portal-pager-prev", "aria-label": "The slide before", title: "The slide before" }, [icon(["M15 6l-6 6 6 6"])]);
  var pagerNext = el("button", { class: "ib", type: "button", id: "portal-pager-next", "aria-label": "The next slide", title: "The next slide" }, [icon(["M9 6l6 6-6 6"])]);
  var pagerAt = el("small", { class: "bar-at", translate: "no" });
  var pagerBox = el("span", { class: "bar-pager", id: "portal-pager", role: "group", "aria-label": "The slides of this presentation" }, [pagerPrev, pagerAt, pagerNext]);
  pagerBox.hidden = true;
  var PGR = { row: null, pg: null };
  function pgSrc() {
    var sh = PORTAL.shell && PORTAL.shell.shown && PORTAL.shell.shown.host, r = sh && !sh.hidden && sh.shadowRoot;
    var q = PORTAL.phoneNav; return r && q && q.matches && !document.documentElement.hasAttribute("data-file") ? r.querySelector(".xp-top > .slv-pager") : null;
  }
  function pgPaint() {
    var src = pgSrc(), row = src ? src.parentNode : null;
    if (PGR.row && PGR.row !== row) { PGR.row.hidden = false; PGR.row = null; }      // the row given back where it was taken (a phone's width, a computer)
    if (PGR.pg && PGR.pg !== src) { PGR.pg.hidden = false; PGR.pg = null; }      // the page's own pager given back (observation 445: never two pagers)
    pagerBox.hidden = !src; if (!src) return;
    var at = src.querySelector(".slv-at"), t = at ? at.textContent : ""; if (pagerAt.textContent !== t) pagerAt.textContent = t;
    [[pagerPrev, "#slide-prev"], [pagerNext, "#slide-next"]].forEach(function (b) { var a = src.querySelector(b[1]); b[0].disabled = !(a && a.getAttribute("href")); });
    var alone = Array.prototype.every.call(row.children, function (n) { return n === src || n.hidden || !n.getClientRects().length; });
    if (alone) { row.hidden = true; PGR.row = row; } else if (PGR.row === row) { row.hidden = false; PGR.row = null; }
    // a row that keeps other tools stands, without its own pager while the bar's shows (observation 445: the pager never twice)
    if (!alone) { src.hidden = true; PGR.pg = src; } else if (PGR.pg === src) { src.hidden = false; PGR.pg = null; }
  }
  function pgGo(sel) { var src = pgSrc(), a = src && src.querySelector(sel), to = a && a.getAttribute("href"); if (to) location.hash = to; }
  pagerPrev.addEventListener("click", function (e) { e.stopPropagation(); pgGo("#slide-prev"); });
  pagerNext.addEventListener("click", function (e) { e.stopPropagation(); pgGo("#slide-next"); });
  [PORTAL.phoneNav].forEach(function (q) { if (q && q.addEventListener) q.addEventListener("change", function () { pgPaint(); }); });
  var FB = { src: null };
  function fbOk() { var s0 = FB.src, sh = PORTAL.shell && PORTAL.shell.shown && PORTAL.shell.shown.host, r = sh && sh.shadowRoot; return !!(s0 && s0.isConnected && r && r.contains(s0) && NARROW && NARROW.matches && barKind() !== "home"); }      // never the home's: a tile of it drawing a page's head hands its Filters too (observation 371)
  function fbPaint() {
    var ok = fbOk(); filtBtn.hidden = !ok; if (!ok) return;
    var c = FB.src.querySelector(".fsum-n"), t = c ? c.textContent : "", b = filtBtn.querySelector(".bell-n");
    if (b.textContent !== t) b.textContent = t; filtBtn.classList.toggle("on", !!t);
  }
  filtBtn.addEventListener("click", function (e) { e.stopPropagation(); if (fbOk()) FB.src.click(); });
  window.addEventListener("hashchange", function () { setTimeout(fbPaint, 0); });
  var BM = { sheet: null };
  function barAnchor(b) { return b && !b.hidden && b.getClientRects().length ? b : (!menuBtn.hidden ? menuBtn : b); }
  function bmShut(back) {
    if (!BM.sheet) return;
    var s0 = BM.sheet; BM.sheet = null; s0.shut(); menuBtn.setAttribute("aria-expanded", "false");
    if (back) menuBtn.focus();
  }
  function bmFill() {
    var body = BM.sheet && BM.sheet.el.querySelector(".bm-body"), E = barEls(), sh = PLAN.sheet || { page: [], app: [] }; if (!body) return;
    body.textContent = "";
    var nm = BM.sheet.el.querySelector(".fl-pn"), cur = crumbs.querySelector("[aria-current]") || crumbs.lastElementChild; if (nm) nm.textContent = cur ? cur.textContent.trim() : "";
    // the page's own tools (a dashboard's Play, A lens, Dive in, the way
    // to its source: the title row's `.xp-top`, step PHN3a) stand hidden on a phone and join "This page" after the bar's own
    var own = ownTools();
    // Forward stands first in "This page" while it works: a phone's bar shows Back alone (observation 358, chosen "Back only")
    [["This page", sh.page, own, fwd.disabled ? [] : [fwd]], ["The app", sh.app.concat(installBtn.hidden ? [] : ["install"]), [], []]].forEach(function (g) {
      var bs = g[3].concat(g[1].map(function (id) { return id === "install" ? installBtn : E[id]; }).filter(Boolean), g[2]); if (!bs.length) return;
      var grid = el("div", { class: "bm-grid", role: "group", "aria-label": g[0] });
      bs.forEach(function (src) { grid.appendChild(PORTAL.phoneSheet.key(src, { shut: function () { bmShut(false); }, back: function () { bmOpen(); }, mine: g[2].indexOf(src) >= 0 || g[3].indexOf(src) >= 0 ? "bm-own" : "" })); });
      body.appendChild(el("section", { class: "bm-g" }, [el("p", { class: "bm-h", text: g[0] }), grid]));
    });
  }
  // the page's own tools for the sheet, on a phone alone: on a tablet they stand in the page's head as on a computer (observation 449)
  function ownTools() {
    var vh = PORTAL.shell && PORTAL.shell.shown && PORTAL.shell.shown.host, vr = vh && !vh.hidden && vh.shadowRoot;
    return vr && !tbOn() ? Array.prototype.filter.call(vr.querySelectorAll(".xp-titlerow > .xp-top button"), function (b) { return !b.hidden && !(b.closest && b.closest("[hidden]")) && (b.getAttribute("aria-label") || b.title); }) : [];
  }
  function bmOpen() {
    if (BM.sheet) { bmShut(true); return; }
    BM.sheet = PORTAL.phoneSheet({ id: "portal-menu-sheet", label: "Menu", body: el("div"), shut: function () { if (BM.sheet) { BM.sheet = null; menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); } } });
    bmFill(); menuBtn.setAttribute("aria-expanded", "true");
    var first = BM.sheet.el.querySelector(".bm-t:not(:disabled)"), touch = window.matchMedia && window.matchMedia("(pointer:coarse)").matches;      // a finger sees no key lit as if chosen
    if (first && !touch) { try { first.focus({ preventScroll: true }); } catch (e) {} }
  }
  menuBtn.addEventListener("click", function (ev) { ev.stopPropagation(); bmOpen(); });
  // ---- the bar's plan (plan step U7; the owner's observation 91; since plan step U14, observation 123, without More): the same icons in
  // the same order on every page, every one a page can use on the bar itself: the pencil, Present, Download, Saved views, About this data,
  // Upload, Actions and decisions, Full screen, Theme and Settings; on a phone the same icons, smaller,
  // one row that may scroll sideways. Which and in what order is the pure rule PORTAL.barplan.plan (templates/barplan.js); each paint
  // below says only what the page can do (CAN) and asks `paintBar`, which shows what the plan says and nothing else.
  var PLAN = { bar: [], small: false }, NARROW = PORTAL.phoneNav;      // a phone, or a touch screen to 1366 (observation 367)
  function barEls() { return { eyes: eyesIcon, edit: pencil, undo: edUndo, done: edSave, cancel: edCancel, present: document.getElementById("portal-present"), save: save, views: viewsIcon, about: dataIcon,
    actions: actIcon, full: fullBtn, theme: theme, settings: gear }; }
  // what the page that shows is, for the plan: the home, a dashboard (a page of the KPI engine), a slide of one's own, a presentation's page
  // (its page of slides, its cover or closing), else a page of the portal
  function barKind() {
    var h = (location.hash || "#home").slice(1) || "home", e = editors && current ? editors[current] : null;
    if (h === "home") return "home";
    if (ROUTES[h] && ROUTES[h].view === "data") return "data";          // a data source's own page (step DA3a): Theme and Settings alone
    if (/^slide-/.test(h)) return "slide";                              // a slide says its tools too since plan step U9: it stays a slide
    if (/^(deck|cover|closing)-/.test(h)) return "deck";             // before the dashboard's test (plan step DT1)
    if (PT || (e && e.dash)) return "dashboard";
    return "page";
  }
  // ---- the page's own tools in the page (step CS1, observations 401 and 402; the owner: "On the main screen, remove ... all the sections
  // highlighted in green. Move it below as shown"; "slides page - same"): a view that holds a place for them hands it over each time it
  // draws (`PORTAL.shell.barDown(place)`: the home's row of the documents, at the left of All; the first line of a presentation's page,
  // a slide read, its cover or closing, at its right end; since step FX21, observation 488, a dashboard's title row, first of its tools). The bar's own buttons go there, the same buttons with the same handlers,
  // counts and dots (never a copy): they stand in `#portal-down`, a light child of the view's host given to the place's `<slot>`, so
  // the bar's look and every handler stay as they are. Which go is the plan's (`down`); on a phone nothing moves; a tablet moves a presentation's and a dashboard's (observation 444, `PORTAL.tabletNav`).
  var DN = { place: null }, downBox = el("div", { id: "portal-down", class: "bar-down", slot: "bar-tools" });
  function dnPlace() {
    var sh = PORTAL.shell && PORTAL.shell.shown, h = sh && sh.host; if (!h || h.hidden || document.documentElement.hasAttribute("data-file")) return null;
    var ok = function (p) { return !!p && p.isConnected && p.getRootNode().host === h; };
    if (!ok(DN.place)) { var own = h.shadowRoot && h.shadowRoot.querySelector(".bar-dn"); if (ok(own)) DN.place = own; }      // a page drawn unseen handed its own meanwhile: the shown page's stands
    return ok(DN.place) ? DN.place : null;
  }
  // ---- a tablet's bar (observation 445, the owner: "Tools on the bar"; decisions 5130 to 5133): a tablet (`PORTAL.tabletNav`) keeps the phone's navigation, but the page's tools stand on the bar as icons, as on a
  // computer, as many as its row holds beside the mark, Back and Forward, the page's name (at least NAME_MIN) and the keys of their own
  // (New, Filters, Add, the three lines); `PORTAL.barplan.plan`'s `fit` says how many, the sheet keeps the rest. A phone is unchanged.
  var NAME_MIN = 160, REFIT = { again: false };
  function tbOn() { return !!(PORTAL.tabletNav && PORTAL.tabletNav.matches); }      // the one rule of a tablet (decision 5120, observation 444)
  function tbFit() {
    var bi = shell.querySelector ? shell.querySelector(".bar-in") : null, tl = bi && bi.querySelector(".tools"); if (!bi || !tl) return 99;
    var W = function (n) { return n && !n.hidden && n.getClientRects().length ? n.getBoundingClientRect().width : 0; };
    var gi = parseFloat(getComputedStyle(bi).columnGap) || 0, gt = parseFloat(getComputedStyle(tl).columnGap) || 0, cs = getComputedStyle(bi);
    var key = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ctl-h")) || 44, E = barEls(), mine = {};
    Object.keys(E).forEach(function (k) { if (E[k]) mine[k] = E[k]; });
    var room = bi.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - NAME_MIN - gi;
    Array.prototype.forEach.call(bi.children, function (n) { if (n !== tl && n.tagName !== "NAV" && W(n)) room -= W(n) + gi; });
    // the tools' own keys that are no tool of the plan (New and Filters by their own rule, Add and the like as they stand), and the three lines
    Array.prototype.forEach.call(tl.children, function (n) {
      if (n === menuBtn || n === newBtn || n === filtBtn || Object.keys(mine).some(function (k) { return mine[k] === n; })) return;
      if (W(n)) room -= Math.max(W(n), n.scrollWidth) + gt;      // at its own width: a note squeezed now takes it back once laid out
    });
    if (nbOk()) room -= key + gt; if (fbOk()) room -= key + gt;
    return Math.max(0, Math.floor((room + gt) / (key + gt)));      // the places for the plan's keys; it keeps one for the three lines when needed
  }
  function paintBar() {
    if (!barReady) return;
    var E = barEls(), c = {}; Object.keys(E).forEach(function (k) { c[k] = !!CAN[k]; }); c.present = !!E.present && CAN.present; c.editing = !!CAN.editing;
    var pl = dnPlace(), narrow = !!(NARROW && NARROW.matches);      // a tablet: a presentation's place and a dashboard's, never the home's documents' row (observations 444, 445), nor a slide's first line whose pager goes up to the bar (observation 443: that line goes)
    var q = { kind: barKind(), can: c, narrow: narrow, tablet: tbOn() && !!pl && !pl.classList.contains("docs-dn") && !(pl.parentNode && pl.parentNode.querySelector(":scope > .slv-pager")), down: !!pl };
    if (tbOn()) q.fit = tbFit();      // a tablet: the tools that fit stand on the bar (observation 445); a presentation's place and a dashboard's keep 444's `down`
    PLAN = PORTAL.barplan ? PORTAL.barplan.plan(q) : { bar: Object.keys(E), small: false };
    var low = PLAN.down || [];
    Object.keys(E).forEach(function (k) { if (E[k]) E[k].hidden = PLAN.bar.indexOf(k) < 0 && low.indexOf(k) < 0; });
    // while a show holds the bar's buttons (present/show.js takes them, present/shapes.js gives them back) nothing is moved; it paints the bar again as it ends
    var tl0 = shell.querySelector ? shell.querySelector(".tools") : null;
    if (tl0 && !PORTAL.presenting()) {
      if (pl) { if (downBox.parentNode !== pl.getRootNode().host) pl.getRootNode().host.appendChild(downBox); }
      else if (downBox.parentNode) downBox.remove();
      if (pl) DN.place.hidden = !low.length;
      if (DN.place && !pl) DN.place.hidden = true;
      // the page's own in the page, in the plan's order; every other back on the bar, before Full screen, in the bar's own order
      low.forEach(function (k) { if (E[k]) downBox.appendChild(E[k]); });
      ["edit", "undo", "done", "cancel", "present", "save", "eyes", "views", "about", "actions"].forEach(function (k) { var n = E[k]; if (n && low.indexOf(k) < 0 && n.parentNode !== tl0) tl0.insertBefore(n, fullBtn); });
    }
    // the bar's order is the plan's: the buttons it shows stand in its order (before Theme and Settings, which end it)
    var tl = shell.querySelector ? shell.querySelector(".tools") : null, seen = tl ? Array.prototype.filter.call(tl.children, function (n) { return !n.hidden; }) : [], want = PLAN.bar.map(function (k) { return E[k]; }).filter(Boolean);
    if (tl && want.every(function (n) { return n.parentNode === tl; }) && seen.filter(function (n) { return want.indexOf(n) >= 0; }).some(function (n, i) { return n !== want[i]; })) want.forEach(function (n) { tl.appendChild(n); });
    if (tl) tl.classList.toggle("tools-sm", !!PLAN.small);
    menuBtn.hidden = !PLAN.menu; if (BM.sheet) { if (PLAN.menu) bmFill(); else bmShut(false); }      // the phone's menu (step PHN1)
    fbPaint();      // the page's Filters on a phone's top row (observation 358)
    pgPaint();      // a slide's pager on a tablet's bar (observation 443)
    nbPaint();      // the home's New on a phone's top row (observation 368)
    hmPaint();      // the home's top bar on a phone and a tablet: no word (observation 371)
    if (tabsLit) tabsLit();      // the tab bar's place lit by what the page now says it is (observation 365, step 3)
    ltPaint();
    // a tablet: the keys of their own (New, Filters) shown by the paints above change the room; once more with it (observation 445)
    if (typeof q.fit === "number" && !REFIT.again && tbFit() !== q.fit) { REFIT.again = true; try { paintBar(); } finally { REFIT.again = false; } }
  }
  // ---- large titles on a phone (observation 365, step 4, chosen "Large titles, glass bars"): at 640 and narrower, while the page's own
  // big title (`.pg-t` of the view shown) stands below the bar, the bar leaves the page's name out (the title says it, large); as the
  // title scrolls under the bar the name comes into the bar, as a phone app's large title gives way to its bar. A page with no big
  // title (the home) keeps the name. `html.lt-big` while the big title shows; its look: shell.css, "large titles and glass on a phone"
  var LT_NARROW = PORTAL.phoneNav, ltAsk = 0;
  function ltPaint() {
    var R = document.documentElement, big = false;
    if (LT_NARROW && LT_NARROW.matches) {
      var sh = PORTAL.shell && PORTAL.shell.shown, root = sh && sh.host && !sh.host.hidden ? sh.host.shadowRoot : null, t = root ? root.querySelector(".pg-t") : null;
      if (t && t.offsetParent !== null) { var bar = shell.querySelector(".bar"), b = t.getBoundingClientRect(), top = bar ? bar.getBoundingClientRect().bottom : 0; big = b.height > 0 && b.bottom > top + 4; }
    }
    R.classList.toggle("lt-big", big);
  }
  window.addEventListener("scroll", function () { if (ltAsk) return; ltAsk = requestAnimationFrame(function () { ltAsk = 0; ltPaint(); }); }, { passive: true });
  window.addEventListener("resize", function () { ltPaint(); if (tbOn()) paintBar(); });      // a tablet turned: as many tools as its bar now holds (observation 445)
  window.addEventListener("hashchange", function () { setTimeout(ltPaint, 0); });
  if (NARROW) { var nw = function () { paintBar(); }; if (NARROW.addEventListener) NARROW.addEventListener("change", nw); else if (NARROW.addListener) NARROW.addListener(nw); }
  var TAB = PORTAL.tabletNav; if (TAB) { var tw = function () { paintBar(); }; if (TAB.addEventListener) TAB.addEventListener("change", tw); else if (TAB.addListener) TAB.addListener(tw); }      // a tablet's presentation pages (observation 444)
  // the bar's height as a measure for what stands under it (the assistant's panel, the front page's): `--bar-h`
  function barMeasure() { var bar = shell.querySelector(".bar"), bh = bar ? bar.getBoundingClientRect().height : 0; document.documentElement.style.setProperty("--bar-h", Math.round(bh) + "px"); }
  var installBtn = el("button", { class: "tb", type: "button", id: "portal-install", title: "Install this as an app on your device" }, [icon(["M12 4v10", "M8 10l4 4 4-4", "M5 18h14"]), el("span", { text: "Install app" })]);
  installBtn.hidden = true;
  var body = el("div", { class: "body" });
  var main = el("main", { id: "hosts" });
  var shell = document.getElementById("shell");
  // The app's own logo at the start of the bar (round step R1; observation 394, 19 December 2026: "Change the Madav Studio logo on
  // the top of the application to the attached logo, and remove the text"; chosen "As tall as the buttons"): the picture the settings
  // name ("mark", PORTAL.mark) alone, as tall as the bar's buttons, the way to the front page; the product's name as the build gives
  // it (never a design theme's Title: the logo is the app's own) is its accessible name and its hover, never words on the bar.
  // With it the trail's first step, which says the same, is put away (`crumb-home`). No mark given: the bar as it always was. A
  // downloaded file's bar shows none (step TH-F, observation 473).
  var MARK = !document.documentElement.hasAttribute("data-file") && typeof PORTAL.mark === "string" && /^data:image\/(png|svg\+xml);base64,/.test(PORTAL.mark) ? PORTAL.mark : "";
  var brandName = ((PORTAL.brand && PORTAL.brand.built && PORTAL.brand.built()) || PORTAL.company).product || "";
  var brandEl = MARK ? el("a", { class: "bar-brand", id: "portal-brand", href: "#home", title: brandName, "aria-label": brandName, translate: "no" }, [el("img", { src: MARK, alt: "" })]) : null;
  // the logo always opens the home at its top (observation 431, CS1: "Clicking on the Madav logo or the back arrow should take you to the
  // homepage"): from every page and from inside a folder of the home, where the address does not change. The home says how it leaves its
  // folder (`PORTAL.shell.homeTop`, set as it is made: made now when the page was opened elsewhere); the link then goes to #home as before
  if (brandEl) brandEl.addEventListener("click", function () {
    try { if (ROUTES.home && !mounted[ROUTES.home.view] && PORTAL.shell.mount) PORTAL.shell.mount(ROUTES.home.view); if (PORTAL.shell.homeTop) PORTAL.shell.homeTop(); } catch (e) {}
    if (here() === "home") window.scrollTo(0, 0);
  });
  shell.appendChild(el("div", { class: "bar" }, [el("div", { class: "bar-in" }, [brandEl, el("div", { class: "nav" }, [back, fwd]),
    el("nav", { "aria-label": "Where you are" }, [crumbs]), el("div", { class: "tools" }, [pagerBox, installBtn, pencil, edUndo, edSave, edCancel, save, eyesIcon, viewsIcon, dataIcon, actIcon, fullBtn, newBtn, theme, gear, asIcon, secIcon, filtBtn, menuBtn])])]));
  shell.querySelector("nav[aria-label]").style.cssText = "flex:1 1 0;min-width:0;overflow:hidden";      // the trail gives way (plan step U16: the bar one row)
  barReady = true; paintBar();
  body.appendChild(main); shell.appendChild(body);
  // What the presentation part (present.js) needs from the shell.
  PORTAL.shell = { routes: ROUTES, hosts: hosts, styles: VIEWS, isPage: isPage, set: SET, cover: COVER, labels: LABELS,
    has: function (id) { return !!ROUTES[id]; },
    title: function (id) { if (!ROUTES[id]) return ""; var t = ROUTES[id].trail; return label(id, "title", t.length ? t[t.length - 1][1] : PORTAL.company.productShort); }, tools: shell.querySelector(".tools"), onRoute: null, say: function (t) { return say(t); }, barPaint: function () { paintBar(); },
    offer: function (name, data, type) { return offer(name, data, type); },
    redraw: function (name) { if (mounted[name] && mounted[name].show) mounted[name].show(); },      // some views can only size themselves while visible
    mount: function (name) { var h = host(name); if (!(name in mounted)) { var keep = current; h.hidden = true; mounted[name] = (PORTAL.views[name] ? PORTAL.views[name](h.shadowRoot, context(name)) : null) || {}; current = keep; } return h; } };
  // a root that is no view's own (the stage of a slide's editing screen) dressed as the shell dresses a view: its dropdowns the portal's
  // own, a short choice a row of buttons, so a live chart there looks as it does where the slide is read
  PORTAL.shell.dress = function (root) { soften(root); segs(root); PORTAL.sheets.put(root, "seg", SEGCSS); };      // a shared sheet (plan step PF7)
  // Filters a reader saved on a page (Chargeback, Projects, People, and the blocks of Operations KPIs): kept in this browser,
  // by name (not by position, so they hold when new data arrives). The page opens with them, and the front page's figures for
  // that page follow them (the owner: "I should be able to save a filter and use it"). Not in a downloaded file, which
  // carries its own filters. A saved set is { months: ["2026-01", ...], F: { dimension: [names] } }.
  // A dashboard made from a file (step FX14): its filters are those of the view its star marks, kept with its own arrangement
  // (portal.widgets, under its own key) and read there, never a second copy. Before, every such dashboard kept them under the one name
  // "sheet", so a filter kept on one narrowed the others and their figures on the home. What a browser still holds under that name is
  // let go where it is only a view's copy; else (kept before views held filters) the first dashboard opened that has every column of
  // it takes it, and it alone (`carry`).
  PORTAL.saved = (function () {
    var KEY = "portal.saved-filters", all = {};
    try { all = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { all = {}; }
    function put() { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} }
    var OWN = /^page-/, SHARED = "sheet";
    function kept() { try { return JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}; } catch (e) { return {}; } }
    function starred(k, w) { var r = (w || kept())[k], v = r && Array.isArray(r.views) ? r.views.filter(function (x) { return x && x.id === r.star; })[0] : null; return v && v.st && v.f ? v.f : null; }
    return { can: !SET, tabs: SET ? null : { now: function () { return all; }, clean: function (v) { return v || {}; }, take: function (v) { all = v; }, one: function (at) { return /^\/[^/]+$/.test(at); } },      // held here, joined with another tab's a page at a time (step HF13)
      get: function (k) { return SET ? null : (OWN.test(k) && starred(k)) || all[k] || null; },
      carry: function (k, has) {
        var f = all[SHARED], w; if (SET || !f || !OWN.test(k)) return;
        w = kept(); if (!Object.keys(w).some(function (x) { var s = OWN.test(x) && starred(x, w); return !!s && PORTAL.saved.same(s, f); })) {
          if (starred(k, w) || !(Object.keys(f.F || {}).every(has) && (!(f.months || []).length || has("month")))) return;
          all[k] = f;
        }
        delete all[SHARED]; put();
      },
      // what a page opens with: the filters of a bookmark just chosen, else its saved filters
      first: function (k) { var c = PORTAL.chapters && PORTAL.chapters.first ? PORTAL.chapters.first(k) : null, b = PORTAL.shell.bookmarks && PORTAL.shell.bookmarks.filters(k); return c || b || PORTAL.saved.get(k); },      // a chapter's view first (plan step Y12)
      set: function (k, v) { if (OWN.test(k)) delete all[k]; else all[k] = v; put(); if (PORTAL.shell.trail) PORTAL.shell.trail("Filters saved"); },
      clear: function (k) { delete all[k]; put(); if (PORTAL.shell.trail) PORTAL.shell.trail("Saved filters forgotten"); },
      // the same filters? (the order of the values does not matter)
      same: function (a, b) { function sig(x) { x = x || {}; var F = x.F || {}; return (x.months || []).slice().sort().join(",") + "|" + Object.keys(F).filter(function (k) { return PORTAL.filters.clean(F[k]); }).sort().map(function (k) { return k + ":" + PORTAL.filters.sig(F[k]); }).join(";"); } return sig(a) === sig(b); },
      // A page that can save its filters says so each time it draws: its key, its filters as they stand and how to draw itself
      // again. They are saved with a view of the page (Saved views in the bar). (Returns nothing to put on the page.)
      // (`set` puts a saved set of filters on the page and draws it; `board` is the key its KPIs are arranged under: the
      // engine keeps a view's filters with its tiles and asks the page for them here)
      reg: {}, board: {},
      line: function (h, key, now, redraw, set, board) {
        if (SET) return null;
        var o = { key: key, now: now, redraw: redraw, set: set || null };
        PORTAL.saved.reg[ROUTES[key] ? ROUTES[key].view : "home"] = o; if (board) PORTAL.saved.board[board] = o;
        return null;
      },
      none: function (view) { delete PORTAL.saved.reg[view]; },
      paint: function () {} };
  })();
  // A view that can be edited tells the shell so (lib/edit.js does it for the pages it serves): the pencil in the bar
  // then edits the page that is showing. An editor is { can(), editing(), start(), undo(), save(), cancel(), canUndo(), dirty(), file() }.
  var editors = {};
  function paintEdit() {
    var e = editors[current], can = false, busy = false;
    try { can = !!(e && e.can()) && !(PORTAL.shell.viewer && PORTAL.shell.viewer()); busy = !!(e && e.editing()); } catch (x) {}
    var direct = false; try { direct = !!(e && e.direct && e.direct()); } catch (x) {}
    CAN.edit = can && !direct; CAN.editing = can && busy; pencil.classList.toggle("on", busy); CAN.add = !!(can && e.canAdd && e.canAdd());      // the page can add a chart (with the pencil, then Chart)
    var ab = !!(e && e.about); if (ab && e.aboutCan) { try { ab = !!e.aboutCan(); } catch (x) { ab = false; } }      // a page whose editor serves several blocks says where none shows
    var pt = null; try { pt = e && e.pt ? e.pt() : null; } catch (x) { pt = null; }
    PT = pt;
    CAN.views = !!(pt && pt.views); viewsIcon.classList.toggle("on", !!(pt && pt.views && pt.views.on)); viewsIcon.lastChild.textContent = pt && pt.views && pt.views.n ? String(pt.views.n) : "";
    CAN.about = ab;                                                 // in the app and in a downloaded file (step CL7: it opened from the Needs attention panel in the app)
    if (busy) { var u = false, d = true; try { u = e.canUndo ? !!e.canUndo() : false; d = e.dirty ? !!e.dirty() : true; } catch (x) {} edUndo.disabled = !u; edSave.disabled = !d; }
    var ey = null; try { ey = e && e.eyes ? e.eyes() : null; } catch (x) { ey = null; } CAN.eyes = !!(ey && (ey.open || PORTAL.shell.eyes)) && !(PORTAL.shell.viewer && PORTAL.shell.viewer());
    if (ey && ey.title) { eyesIcon.title = ey.tip || ey.title; eyesIcon.setAttribute("aria-label", ey.title); }      // what it opens: this presentation, this dashboard, the home
    var tip0 = ""; try { tip0 = e && e.tip ? (typeof e.tip === "function" ? e.tip() : e.tip) : ""; } catch (x) { tip0 = ""; }      // a slide, and a page of slides, say what their pencil opens
    pencil.title = busy ? "You are editing this page: save or cancel with the icons beside this one" : tip0 || "Edit this page: change its texts and figures";
    barMeasure(); paintBar(); railPaint(); bkPaint();      // the pill Add on a page read (plan step RL1)
  }
  PORTAL.shell.editor = function (view, api) { editors[view] = api; paintEdit(); };
  PORTAL.shell.refreshEdit = paintEdit;
  // the bar as the plan laid it out (plan step U7): its plan, what the page can do and what kind of page it is, as values (the plus's
  // button, off the bar since U7, was deleted by plan step D5, and the hidden way to a page's own `add` by plan step D6)
  // the page's Filters hand themselves to the bar (observation 358): a button of the page's head alone; `fbPaint` above
  // the home's top bar on a phone and a tablet (observation 371): no word there; the app's mark at the left, the keys at the right. The
  // band's logo beside the mark was deleted from the code by observation 446 (chosen "Delete from the code")
  function hmPaint() {
    var home = !!(NARROW && NARROW.matches) && barKind() === "home";
    document.documentElement.classList.toggle("bar-home", home);
    document.documentElement.classList.toggle("bar-data", barKind() === "data");      // a data source's page says its name itself, as its title (step DH1)
  }
  window.addEventListener("hashchange", function () { setTimeout(hmPaint, 0); });
  document.addEventListener("portal:route", function () { fbPaint(); nbPaint(); hmPaint(); if (tabsLit) tabsLit(); ltPaint(); });
  PORTAL.shell.barNew = function (src) { NB.src = src || null; nbPaint(); if (tbOn()) paintBar(); return !!src; };      // a tablet: the room New takes (observation 445)
  PORTAL.shell.barNewKey = function () { return newBtn; };      // where the home's New menu opens when New stands on the bar      // kept at every width: the key shows where the phone's navigation does, the row's New hides there alone (styles/portal.css)
  // a view hands the place of its page's tools (step CS1, observations 401 and 402): an element of its root, which takes the slot
  PORTAL.shell.barDown = function (place) {
    if (!place || !place.appendChild || !place.getRootNode) return false;      // drawn before it is put in its view's root: the paint below finds it there
    if (!place.querySelector("slot")) place.appendChild(el("slot", { name: "bar-tools" }));
    place.classList.add("bar-dn"); place.hidden = true; DN.place = place;
    Promise.resolve().then(paintBar); return true;
  };
  window.addEventListener("hashchange", function () { setTimeout(paintBar, 0); });
  PORTAL.shell.barFilt = function (src) { if (!src || !src.closest || !src.closest(".xp-head")) return false; FB.src = src; fbPaint(); if (tbOn()) paintBar(); return true; };
  PORTAL.shell.bar = { plan: function () { return JSON.parse(JSON.stringify(PLAN)); }, can: function () { return JSON.parse(JSON.stringify(CAN)); }, kind: function () { return barKind(); } };
  // a side panel a view docks beside its page, in the document where the panel's look is (step N8: the front page's "Your front
  // page"): made once under its id, removed with null; the page makes room for it by its own rule (html[data-arrange])
  // Since step AS1 (observation 291) it is the one side panel (PORTAL.sidePane): the slides' pane's card, widened by its divider, each
  // panel its own width ("dock-<id>", from its 320 pixels to half the window), written to the root as --dk-pw for the page's room
  var docks = {};
  PORTAL.shell.dock = function (id, label) {
    var a = document.getElementById(id); if (label === null) { if (a) a.remove(); if (docks[id]) { docks[id].drop(); delete docks[id]; } return null; }
    if (!a) { a = el("aside", { class: "fl-pane fa-pane", id: id, "aria-label": label }); document.body.appendChild(a);
      if (PORTAL.sidePane && !docks[id]) { docks[id] = PORTAL.sidePane({ pane: a, name: "dock-" + id, prop: "--dk-pw", min: 380 }); if (docks[id].el) docks[id].el.classList.add("dk-dv"); docks[id].shown(true); } }
    return a;
  };
  window.addEventListener("resize", barMeasure);
  [[viewsIcon, "views"]].forEach(function (b) { b[0].addEventListener("click", function () { var e = editors[current]; if (e && e.tool) e.tool(b[1], barAnchor(b[0])); }); });
  function dashEdit(e, then) {
    var d = null, at = here(); try { d = e.dash(); } catch (x) { d = null; }
    if (!d || !PORTAL.editor || !PORTAL.editor.open || !hosts[current]) return false;
    var PS = PORTAL.shell.present; if (PS && PS.aside) PS.aside();      // a show it was read in steps aside, as for a slide (slEdit; step FX22)
    var h0 = PORTAL.editor.open({ mode: "dash", dash: { api: d, host: hosts[current], name: d.name() || PORTAL.shell.title(at), at: at, now: function () { try { return editors[current].dash(); } catch (x) { return null; } }, then: then || null, back: function () { paintEdit(); } } });
    if (!h0) { say("This dashboard cannot be opened in the editing screen here."); return true; }
    return true;
  }
  // a dashboard's editing screen asked for by one of its tiles (plan step U5): `then` { choose: the tile chosen, its panel } or { chart: the
  // one Add a chart window, in the place of a tile when given }; the dashboard that shows
  PORTAL.shell.dashOpen = function (view, then) { var e = editors[current]; if (!e || !e.dash || e.editing()) return false;
    if (PORTAL.late.due("shell-editor")) { PORTAL.late.ask("shell-editor", function () { if (editors[current] === e && !e.editing()) dashEdit(e, then); }); return true; }
    return dashEdit(e, then); };
  PORTAL.shell.editing = function () { var e = editors[current]; return !!(e && e.editing && e.editing()); };
  pencil.addEventListener("click", function () { PORTAL.late.ask("shell-editor", pencilGo); });      // pressed before the editing screen has come: it opens once it stands (step WL1)
  function pencilGo() {
    var e = editors[current]; if (!e) return;
    // a dashboard opens in the slide's editing screen, its own tabs as the strip (plan step U1; the owner's observations 91 and 92): a
    // state over its address, never an address of its own; Done and Back there return to the dashboard as it reads
    if (!e.editing() && e.dash && dashEdit(e)) return;
    if (!e.editing() && e.slide) { slEdit(e.slide); return; }      // a slide of one's own: its editing screen over its address (plan step S12b)
    if (e.editing()) say("Save or cancel with the icons beside the pencil."); else e.start();
    paintEdit();
  }
  [[edUndo, "undo"], [edSave, "save"], [edCancel, "cancel"]].forEach(function (b) {
    b[0].addEventListener("click", function () { var e = editors[current]; if (e && e[b[1]]) e[b[1]](); paintEdit(); });
  });
  // what was just done, said at the foot by the one maker of messages (templates/said.js, step EN9), over the editing screen too
  function say(text) { if (IN && (text === IN.NOTREAD || text === END_WHY)) return say9(text); return PORTAL.said.say(text, { as: PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current() ? "edit" : "" }); }


  // ---- the tab bar on a phone (observation 365, step 3; chosen "Bottom tab bar" with "Home, Dashboards, Slides, Settings" and "Stays
  // at the top" for Add): at 640 and narrower five places stand at the foot within the thumb's reach, each an icon with its name: Home,
  // Data sources, Dashboards and Slides (the home showing that kind alone, through the home's own kind: `PORTAL.docsKind`) and Settings (the bar's
  // own button, which stays in the three-line sheet too). The place the page belongs to is lit (a dashboard: Dashboards; a
  // presentation, a slide or a page read as slides: Slides). It is not drawn in a downloaded file and stands away while the editing
  // screen is open or a show is presented; the top keeps the page's name and the three lines. Its look: shell.css, "the tab bar on a
  // phone"; what stands at the foot moves up over it (`--tabs-h`)
  var tabsLit = null;
  (function () {
    if (document.documentElement.hasAttribute("data-file")) return;
    var OF = { dashboard: ["dash", "layout-dashboard", "Dashboards"], presentation: ["deck", "presentation", "Slides"], data: ["data", "database", "Data sources"] };
    var TABS = [["home", "house", "Home", "all"]].concat(PORTAL.homeplan.KINDS.map(function (k) { return OF[k].concat(k); }), [["set", "settings", "Settings", ""]]);      // in the one order of the kinds (observation 520). Data Factory since step DA3b1: the home under that kind, lit on a data source's own page too
    var nav = el("nav", { class: "tabs", id: "portal-tabs", "aria-label": "Places" }), keys = {};
    function kindOf() {      // the home's kind: the home's own while it is drawn, else what it keeps for the visit
      if (PORTAL.docsKind) return PORTAL.docsKind();
      try { var v = JSON.parse(sessionStorage.getItem("portal.docs-view") || "{}"); return /^(dashboard|presentation|data)$/.test(v.kind) ? v.kind : "all"; } catch (e) { return "all"; }
    }
    function lit() {
      var k = barKind(), on = k === "home" ? ({ all: "home", dashboard: "dash", presentation: "deck", data: "data" })[kindOf()] || "home" : k === "dashboard" ? "dash" : k === "data" ? "data" : "deck";
      if (gear.getAttribute("aria-expanded") === "true") on = "set";
      TABS.forEach(function (t) { var b = keys[t[0]]; b.classList.toggle("on", t[0] === on); if (t[0] === on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    }
    // the home shows All when the app is opened (a visit starts with no kind kept) and on Home's tap; reached any other way (Back from a
    // document or a data source's page, also after a change that reloads it) it keeps the kind it showed, as on a computer (step DA3f; the
    // owner, 20 December 2026, "All as recommended": this replaces observation 371's "By default, always show All" for every kind alike)
    function go(t) {
      if (t[0] === "set") { gear.click(); setTimeout(lit, 0); return; }
      if (PORTAL.docsKind) PORTAL.docsKind(t[3]);
      else { try { var v = JSON.parse(sessionStorage.getItem("portal.docs-view") || "{}") || {}; v.kind = t[3]; v.folder = ""; sessionStorage.setItem("portal.docs-view", JSON.stringify(v)); } catch (e) {} }
      if ((location.hash || "#home") !== "#home") location.hash = "#home"; else lit();
    }
    TABS.forEach(function (t) {
      var b = el("button", { type: "button", class: "tabs-t", "data-tab": t[0], "aria-label": t[2], title: t[2] }, [el("span", { class: "tabs-k", "aria-hidden": "true" }, [PORTAL.icons ? PORTAL.icons.node({ name: t[1], weight: 1.9 }, { size: 22, still: true }) : null]), el("span", { class: "tabs-n", text: t[2] })]);
      b.addEventListener("click", function (e) { e.stopPropagation(); go(t); });
      keys[t[0]] = b; nav.appendChild(b);
    });
    function tall() { document.documentElement.style.setProperty("--tabs-h", nav.offsetHeight + "px"); }      // 0 where it does not stand
    document.body.appendChild(nav); lit(); tall(); tabsLit = lit;
    window.addEventListener("resize", tall);
    window.addEventListener("hashchange", function () { setTimeout(lit, 0); });
    document.addEventListener("portal:docskind", lit);
    if (window.MutationObserver) new MutationObserver(lit).observe(gear, { attributes: true, attributeFilter: ["aria-expanded"] });
  })();
