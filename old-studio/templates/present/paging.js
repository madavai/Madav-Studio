  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: base, PG, pgAt, pgCut, pgGo, pgGrid, pgLay, pgName, pgNow, pgOff, pgReady, pgShow, pgStep, pgTab, pgTabs, pgWalk, plainOf, XP
  uses deck.js: el, F, here, PAGES, PX, S, slides, solo (set), soloL (set), special, titleOf
  uses mode.js: at (set), go, heads, landAt (set), on, paint, parts
  uses pages.js: dashApp, frame, headOf, readOn
  uses show.js: arrive, calm, leave, moveSet
  uses pview.js: twins
  uses shapes.js: stepsNow
  set by export.js: XP. Why: the pages of a dashboard while its presentation file is written, so that `pgAt` finds them with no show running; emptied
    when the file is there or failed. To decide: `pgAt` is handed the list to look in.
  */
  // ---- a dashboard page after page (step HD1; the owner's point B81: "every tab, a long one in several pages cut between its rows of
  // tiles, no tile cut in half; the count says 3 of 7, the arrows and the list go through all of them, a filter set on one page holds on
  // the next"). A dashboard is presented alone, so its pages are the show's own slides (`solo`, `soloL`): the arrows, the count, the list,
  // a number typed and the presenter's window need no code of their own. Page 1 has the dashboard's address, a further one that address with
  // "~" and its place ("page-abc~2"): a name inside the show, never in the address bar (`base` gives the address back). Where a tab is cut is
  // the one rule PORTAL.dashfit.pages; nothing is drawn for a page but the dashboard itself, whose grid shows that page's tiles where it
  // laid them, so its filters, its steps and what is chosen are the dashboard's and hold from page to page.
  //   PG: { id, host, list: [{ id, tab, name, k, of, ids }], now: the page that shows, told: its steps were told,
  //         held: its pages are being drawn for a print, the one that shows waits (`sheets`) } or null
  var PG = null, XP = null;                                          // XP: the pages of a dashboard while its presentation file is written (`dashDeck`)
  function base(id) { return String(id || "").split("~")[0]; }
  function pgTabs(host) { var l = host.shadowRoot.querySelector(".wg-tabs"); return l ? Array.prototype.slice.call(l.querySelectorAll("[role=tab]")) : []; }
  function pgTab(host) { var b = pgTabs(host).filter(function (x) { return x.getAttribute("aria-selected") === "true"; })[0]; return b ? b.getAttribute("data-tab") : ""; }
  function pgShow(host, t) { var b = pgTab(host) === t ? null : pgTabs(host).filter(function (x) { return x.getAttribute("data-tab") === t; })[0]; if (b) b.click(); }      // pressed as a hand does: the dashboard shows it and draws it in the same task
  function pgGrid(host) { return host && host.shadowRoot ? host.shadowRoot.querySelector(".wg-grid") : null; }
  function pgAt(id) { var L = XP || (PG ? PG.list : null); return L ? L.filter(function (p) { return p.id === id; })[0] || null : null; }
  function pgNow() { return PG && base(PG.now) === here() ? PG.now : ""; }
  // the pages of a dashboard in a box of its slide (inches; none: a phone), by the one rule, the tab that showed given back. It is measured as it
  // stands on paper, whatever asks (step S17-Fc, point F261): the show's filters and tabs are its own and take their room from the size of a page's
  // tiles, never from how many it holds, so the show, the print and the files have the same pages
  // on a screen (`k`: how many of its pixels one of the slide's is) no page's words are smaller than PORTAL.dashfit's LEAST: a small window has a page more
  function pgCut(host, id, box, tall, k) {
    var B = box && { x: 0, y: 0, w: box.w * PX, h: box.h * PX }, measure = function () { host.setAttribute("data-pz-dash", ""); host.dispatchEvent(new CustomEvent("pz-measure")); }, least = null;
    if (k && B && pgGrid(host)) { host.setAttribute("data-present", ""); host.toggleAttribute("data-pz-titled", !F.title.off); PORTAL.dashfit.cut(pgGrid(host), null); PORTAL.dashfit.lay(dashApp(host), B, { measure: measure }); least = { k: k * B.w / PORTAL.dashfit.W, room: PORTAL.dashfit.room(dashApp(host), pgGrid(host), B) - (lineOf(host) ? 40 : 0) }; }      // the room it has once something is filtered: the line that says so is not there before
    var bare = box ? ["data-present", "data-sheet", "data-pz-titled"].filter(function (a) { return !host.hasAttribute(a); }) : []; bare.forEach(function (a) { host.setAttribute(a, ""); });
    var was = pgTab(host), tabs = pgTabs(host).map(function (b) { return b.getAttribute("data-tab"); });
    var list = PORTAL.dashfit.tour({ tabs: tabs, show: function (t) { pgShow(host, t); }, el: function () { return dashApp(host); }, grid: function () { return pgGrid(host); }, tall: tall, box: B, least: least, measure: measure });
    pgShow(host, was); bare.forEach(function (a) { host.removeAttribute(a); }); list.forEach(function (p, i) { p.id = i ? id + "~" + (i + 1) : id; p.name = tabs.length > 1 ? p.tab || S.lang.t("Main") : ""; });
    return list;
  }
  // a page's name: the dashboard's and its tab's; `whole`: its place in a tab of several pages too, as the lists say it
  function pgName(p, whole) { var b = base(p.id), t = PAGES[b] ? PAGES[b].title : S.title(b); return t + (p.name ? ": " + p.name : "") + (whole && p.of > 1 ? " " + p.k + "/" + p.of : ""); }
  function plainOf(id) { return PAGES[base(id)] ? PAGES[base(id)].title : S.title(base(id)); }      // its name without its page's
  // the dashboard that shows is presented alone: its pages, cut once as its first slide is laid, stand for it among the show's slides
  function pgReady(host, id, s) {
    if (PG && PG.host === host && PG.id === id) { if (PG.s !== s) { PG.s = s; clearTimeout(PG.anew); PG.anew = setTimeout(pgAnew, 200); } return; }
    pgOff(); if (!solo || solo.length !== 1 || solo[0] !== id || !host._cvBoard || !host._cvBoard()) return;
    var long = pgTabs(host).map(function (b) { return b.textContent.trim(); }).sort(function (a, b) { return b.length - a.length; })[0], p = readOn() ? null : heads(titleOf(id) + (long && pgTabs(host).length > 1 ? ": " + long : ""), "", F.title.w, 1), tab = pgTab(host), list, box = p ? p.tall || p.box : null;
    list = pgCut(host, id, box, 0, s); if (!list.length) return;
    PG = { id: id, host: host, list: list, now: (list.filter(function (x) { return x.tab === tab; })[0] || list[0]).id, told: false, s: s, box: box };
    if (list.length > 1) { solo = list.map(function (x) { return x.id; }); soloL = solo.map(function (x) { return { id: x, on: true }; }); }
    // the dashboard draws itself again (a filter, a tab pressed, a step): its new grid is cut to the page before it is seen, and the page
    // follows the tab that shows and the tile that is lit
    PG.mo = new MutationObserver(function () { pgSync(); }); PG.mo.observe(host.shadowRoot, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-st"] });
    PG.grid = pgGrid(host); paint();
  }
  // the window is another size (the show gone full screen, a window made smaller): cut again, the page that holds the same tile stays
  function lineOf(host) { var l = dashApp(host).querySelector(".xp-line"); return !!l && !l.offsetHeight; }
  function pgHigh(g) { return Array.prototype.map.call(g.querySelectorAll(":scope>[data-wg]:not([data-out])"), function (n) { return n.offsetHeight; }).join(); }
  // a tile of the page grew or shrank after it was laid (its notice came, a chart was read): the page is fitted again
  function pgGrew() { if (!PG || !on || PG.held || special || base(here()) !== PG.id || !PG.grid || !PG.grid.isConnected || (PORTAL.spotbox && PORTAL.spotbox.on())) return; if (pgHigh(PG.grid) !== PG.high) frame(PG.host); }
  function pgAnew() {
    if (!PG || !on || PG.held || base(here()) !== PG.id || special) return; if (readOn() !== !PG.box) return;
    var was = pgAt(PG.now), first = was && was.ids ? was.ids[0] : "", list; PG.held = true; list = pgCut(PG.host, PG.id, PG.box, 0, PG.s); PG.held = false;
    if (list.length && JSON.stringify(list) !== JSON.stringify(PG.list)) {
      var to = list.filter(function (x) { return x.tab === was.tab && (!first || !x.ids || x.ids.indexOf(first) >= 0); })[0] || list[0];
      PG.list = list; PG.now = to.id; solo = list.map(function (x) { return x.id; }); soloL = solo.map(function (x) { return { id: x, on: true }; }); at = Math.max(0, solo.indexOf(to.id));
    }
    pgShow(PG.host, pgAt(PG.now).tab); frame(PG.host); paint();
  }
  function pgSync() {
    if (!PG || !on || PG.held || base(here()) !== PG.id) return; var g = pgGrid(PG.host), p = pgAt(PG.now), tab = pgTab(PG.host), to = null, lit; if (!g || !p) return;
    if (tab !== p.tab) to = PG.list.filter(function (x) { return x.tab === tab; })[0];
    lit = g.querySelector(':scope > [data-st="lit"]'); if (lit) { var me = lit.getAttribute("data-wg"); if (!((to || p).ids || [me]).some(function (x) { return g.querySelector(':scope > [data-st="lit"][data-wg="' + CSS.escape(x) + '"]'); })) to = PG.list.filter(function (x) { return x.tab === tab && x.ids && x.ids.indexOf(me) >= 0; })[0] || to; }
    if (!to && g === PG.grid && !Array.prototype.some.call(g.children, function (n) { return n.hasAttribute("data-wg") && !n._pg; })) return;
    if (to) PG.now = to.id; frame(PG.host); if (to) paint();
  }
  // the tiles of the page that shows, as the dashboard is laid (`dashFit`); each is known again, so a tile drawn anew in its place is seen
  function pgLay(host, app, box) {
    var p = PG && PG.host === host ? pgAt(PG.now) : null, g = pgGrid(host); if (!p || !g) return;
    if (g._nt) g._nt();                                            // its notices with it, so the page does not change its size a moment after it came
    host.setAttribute("data-pz-page", PG.now); PG.grid = g; Array.prototype.forEach.call(g.children, function (n) { n._pg = 1; }); PORTAL.dashfit.cut(g, p.ids, p.ids && PORTAL.dashfit.room(app, g, box));
    PG.high = pgHigh(g); if (window.ResizeObserver) { if (PG.ro) PG.ro.disconnect(); else PG.ro = new ResizeObserver(function () { pgGrew(); }); Array.prototype.forEach.call(g.querySelectorAll(":scope>[data-wg]:not([data-out])"), function (n) { PG.ro.observe(n); }); }
    // a tab just drawn has its strip over the tiles until the engine moves it up to its row, in the same task: laid again then, so its room is the tiles'
    if (!PG.lift && app.querySelector(".xp-headmain") && app.querySelector(".wg-board>.wg-tabs")) { PG.lift = true; Promise.resolve().then(function () { if (!PG) return; if (on && !special && base(here()) === PG.id) frame(PG.host); PG.lift = false; }); }
  }
  // from one page of the dashboard to another: the page that leaves is a twin of what stood (step PW1's), so both move as any two slides do
  function pgGo(id) {
    var p = pgAt(id); if (!p || !PG || base(id) !== here()) return false; var host = PG.host, still = PG.now === id, head = headOf(host), ghost = null;
    Array.prototype.forEach.call(host.shadowRoot.querySelectorAll(".tip"), function (t) { t.hidden = true; });      // the card of a mark goes with its page
    if (!still && !calm()) { var hold = el("div"); twins(document, false).put([host], hold); ghost = hold.firstChild; ghost.inert = true; ghost.removeAttribute("id"); host.parentNode.insertBefore(ghost, host); }
    PG.now = id; PG.told = PG.list[0].id !== id; pgShow(host, p.tab); frame(host); moveSet(); paint();
    if (landAt === id && !PG.told) { var sc = stepsNow(); if (sc && sc.land) sc.land(); } landAt = "";      // come back to by Back: its last step is on (step SW1)
    if (ghost) leave(ghost, true, host, head); if (!still) { arrive(host); if (parts.head) arrive(parts.head); }
    return true;
  }
  // its steps are told once, from its first page (they light tiles on any of them), then its pages follow: -> whether a step was taken
  function pgWalk(sc, by) {
    if (!PG || PG.list.length < 2) return sc.walk(by);
    if (PG.told) return false; if (sc.walk(by)) { if (by < 0 && !sc.at() && PG.now !== PG.list[0].id) go(slides().indexOf(PG.list[0].id)); return true; }      // back before the first: the first page, as it began
    if (by > 0 && sc.at()) { PG.told = true; sc.reset(); at = Math.max(0, slides().indexOf(PG.list[0].id)); go(at + 1); return true; }
    return false;
  }
  // the Down and Up arrows go through the dashboard's own pages, never out of it, as they moved a long one before (step DP1); on a phone a page scrolls
  function pgStep(by) { var to = PG && !special && !readOn() ? slides()[at + by] : null; if (!to || !pgAt(to)) return false; go(at + by); return true; }
  function pgOff() { if (!PG) return; clearTimeout(PG.anew); PG.mo.disconnect(); if (PG.ro) PG.ro.disconnect(); var g = pgGrid(PG.host); if (g) PORTAL.dashfit.cut(g, null); PG.host.removeAttribute("data-pz-page"); PG = null; }
