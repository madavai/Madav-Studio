  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: cvGen, cvIn, cvKeep, cvMem, cvRead, cvReady, cvStood, END_WHY, FILE, ONEREC, recRead, recSure, say9, SL_MAX, SL_TITLE, slAnswered, slApply,
    slAsk, slBoot, slCanvas, slCharts, slCopy, slDash, slDue, slEdKeep, slFiles, slFollow, slFresh, slFromDash, slGet, slHas, slId, slideList, slKeep,
    slLinks, slMake, slMini, slName, slNames, slNew, slOld, slOn, slPractice, slPut, slRead, slRename, slRoute, slSmall, slStand, slStandOn, slStore,
    slThDue, slThemeCards, slThemes, slTidy, slToName, slUp, slWait, slWear, slWearOf, tabHold, tabKept, tabMoved, TABS, tabText, tabWay, tabWhere
  uses head.js: current, el, label, LABELS, labels (set), labelStamp (set), ROUTES, tellLabels, VIEWS
  uses bar.js: paintEdit, say
  uses views.js: here, route
  uses settings.js: accentUse, applyPrefs, drawPanel, IN, panel, prefs (set), SEC
  uses documents.js: blockOf, card, docInto (set), farAverages, farStill, pagesData, pgList, secOf
  uses themes.js: applyTheme, bandLay, CO, coRec (set), coSrc, heroUse, TH_STD, thAgain, thOf, thRead, wornOf
  uses decks.js: ctxKey, ctxOf, decks, DK_ENDS, DK_MAX, dkAdd, dkDue, dkEndAt, dkFilesIn, dkFill, dkGet, dkNew, dkOf, dkOwn, dkOwnIn, dkReady,
    dkTrail, edGo (set), HIST, histDo, histTell, lookApi, opLand, secHolds, slErase
  uses speak.js: lang
  uses templates.js: slLayouts, tpOpen
  uses shared.js: begun, trails, viewer, wrote
  set by decks.js: slideList. Why: slideList is the list of a person's slides. decks.js gives a new one when a step is undone or done again (the order
    of that side) and when copies are put in. Whoever takes one of the two out decides who alone writes the list, and offers a call for each: put in
    this order, add these.
  set by archive.js: slideList. Why: slides brought back from Archive or Recently deleted are added, and the list is tidied and kept anew. Whoever
    takes one of the two out has slides.js offer a call that adds slides and says whether there was room.
  set by templates.js: slideList. Why: slides made from a file, a template or a description are added here, and a slide that goes is taken out
    (slGone). Whoever takes one of the two out has slides.js offer both, to add and to take out, or takes these makers along.
  */
  // ---- a reader's own slides. Each is a page of its own, "#slide-<id>", drawn by views/lib/slide.js; the list
  // (id, title, subtitle) is kept in this browser, what stands on each slide by the KPI engine under the slide's key. A
  // downloaded file carries both (`slides` and `kpis` in the front page's data block), so it shows them as they were.
  var SL_KEY = "portal.slides", SL_MAX = 120, SL_TITLE = 200 /* the letters of a slide's title (step FX30) */, slideList = [], FILE = document.documentElement.hasAttribute("data-file");
  // the figures its charts read, as the file carries them (`fs-data`: PORTAL.filecut's `figures`, step SF1): held as a data source of one's
  // own is, so the engine draws a chart in a file as it does in the app
  if (FILE) (function () { var F = blockOf("fs-data"); Object.keys(F && typeof F === "object" ? F : {}).forEach(function (id) {
    var d = F[id]; if (id === "_std" && Array.isArray(d)) { PORTAL.stood = d.map(String); return; } if (!/^[a-z0-9]{4,12}$/.test(id) || !d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.dims || !d.labels) return;
    pagesData[id] = d; (PORTAL.kpiLive ? PORTAL.kpiLive.pages : PORTAL.kpiNames = PORTAL.kpiNames || {})["page-" + id] = String(d.title || "");
  }); })();
  function slTidy(a) {
    var seen = {};
    return (Array.isArray(a) ? a : []).filter(function (x) { return x && /^[a-z0-9]{4,12}$/.test(String(x.id)) && !seen[x.id] && (seen[x.id] = 1); }).slice(0, SL_MAX)
      .map(function (x) { var o = { id: String(x.id), title: String(x.title || "").replace(/\s+/g, " ").trim().slice(0, SL_TITLE), lead: String(x.lead || "").replace(/\s+/g, " ").trim().slice(0, 160) };
        // its name (round step R2, the owner's observation 48): only what is typed as its name; a line kept before names had none, and
        // takes its title as its name once, as it is read, so no slide made before suddenly reads "Slide 3"
        o.name = String(typeof x.name === "string" ? x.name : x.title || "").replace(/\s+/g, " ").trim().slice(0, 80); if (typeof x.when === "string" && /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(x.when)) o.when = x.when;
        if (x.theme === "std" || x.theme === "none" || /^t[a-z0-9]{7}$/.test(x.theme || "")) o.theme = x.theme;      // the theme it wears (plan 3.8): none said, the default theme's, whichever it is
        if (x.hide === 1 || x.hide === true) o.hide = 1;      // hidden by its eye (plan step U15d): kept in its presentation, skipped when presented
        return o; });
  }
  // a slide's name wherever it is named (its tile, the list of slides, the trail, a file's name): what was typed as its name in its Slide
  // panel, never the title written on it (round step R2, the owner's observation 48); a slide never named is "Slide 3" by its place: in
  // its presentation, in its section's page of slides, else among the slides that stand by themselves (decision 683)
  function slName(s) { return s && s.name ? s.name : "Slide " + slNum(s); }
  function slNum(s) {
    if (!s) return 1;
    var dk = decks ? dkOf(s.id) : null; if (dk) return dk.slides.indexOf(s.id) + 1;
    var sc = decks ? secHolds("slide-" + s.id) : null, c = sc ? ctxOf(sc) : null;
    if (c) { var n = 0, at = 0; c.items.forEach(function (it) { if (it.kind === "slide") { n++; if (it.key === "slide-" + s.id) at = n; } }); if (at) return at; }
    var alone = slideList.filter(function (x) { return !(decks && dkOf(x.id)) && !(decks && secHolds("slide-" + x.id)); }).map(function (x) { return x.id; });
    return Math.max(1, alone.indexOf(s.id) + 1);
  }
  // the names said by place follow the slides as they are put elsewhere, made or deleted: every slide's trail and page name again
  function slNames() {
    slideList.forEach(function (s) {
      var k = "slide-" + s.id, r = ROUTES[k]; if (!r) return; var n = slName(s), last = r.trail[r.trail.length - 1];
      if (last && last[1] !== n) { last[1] = n; if (PORTAL.kpiLive) PORTAL.kpiLive.pages[k] = n; else if (PORTAL.kpiNames) PORTAL.kpiNames[k] = n; }
    });
  }
  function slKeep() { var ok = TABS.keep(SL_KEY); slNames(); return ok; }      // false: the browser refused it (no room)
  // WHAT EVERY TAB HOLDS AND WRITES WHOLE (step HF6, point F418, decisions 6066 and 6067): the list of slides, the list of presentations, the speaker's notes, the
  // captions and the show's choices (how each slide comes in) are read once as the page opens, held here, and written whole at every change: a tab that had
  // not seen what another tab made wrote its own over it. They are kept through the one rule PORTAL.join.tabs: beside each writing stands what it
  // changed, and every tab lays each change of the others once, in the one order the browser tells them. `tabHear` is told every writing of another tab;
  // `tabKept` is how a part says what it holds under a name. A copy of the app in a file keeps nothing
  var TABS = !FILE && PORTAL.join ? PORTAL.join.tabs({ me: Math.random().toString(36).slice(2, 10), get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, t) { localStorage.setItem(k, t); }, mark: function (k) { return k + "-by"; }, now: function () { return Date.now(); } })
    : { open: function () {}, way: function () {}, value: function () { return null; }, over: function () {}, gone: function () {}, settle: function () {}, keep: function () { return true; }, hear: function () { return null; }, text: function () { return null; } };
  var tabTold = {};
  function tabKept(key, text, o, told) { TABS.open(key, text, o); if (told) tabTold[key] = told; }
  function tabHear(key, now, was) { return TABS.hear(key, now, was); }
  // (this tab's own writings by another way, Restore above all, are told by the seam below: `cvSP.setItem`, `removeItem`, `clear`)
  function tabGone(k) { TABS.gone(k); setTimeout(TABS.settle, 0); }
  // AND WHAT IS WRITTEN WHOLE BY THE STORE'S OWN WAY (step HF13, points F650 and F665, decision 6123): every other list and table of a person's work in the browser's small store. A tab held
  // it as it was when the app opened (the folders, the actions, a dashboard's tiles), or read it and wrote it anew, and none heard another. `tabWay` says such a name to the same rule: the seam below
  // tells it each writing, wherever in the app it is made, so no writer says anything of its own; nothing is read before the first writing. `o`: { now, take, clean } where a part holds it, `one`
  // which places in it are one value; `told()` once what stands there changed by another tab. A new thing of this kind is one line here, or one call where it is held
  // `says` in `o`: whoever writes the name says nothing where the store refuses it, so it is said here, each time
  var tabSays = {};
  function tabWay(key, o, told) { if (FILE) return; TABS.way(key, o); if (o && o.says) tabSays[key] = 1; if (told) tabTold[key] = told; }
  // a hand holds something: a mouse or a finger down, a field typed in, a menu or a window open. What another tab kept is drawn once it lets go
  function tabBusy() { var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; return cvHand || !!(ed && ed.typing && ed.typing()) || PORTAL.menu.any() || PORTAL.win.up() || !!(PORTAL.inplace && PORTAL.inplace.wait(document.body)); }
  // the folders changed there: the home that shows is drawn again once no hand holds anything of it; every other page reads them as it is drawn next
  var tabFs = "", tabFt = 0;
  function tabFolders() {
    clearTimeout(tabFt); var now = JSON.stringify(PORTAL.workspace.sections.kept()); if (now === tabFs || current !== "home") return;
    if (tabBusy() || PORTAL.shell.editing()) { tabFt = setTimeout(tabFolders, 300); return; } tabFs = now; if (PORTAL.docsAgain) PORTAL.docsAgain(true);
  }
  function tabTile(at) { return /^\/[^/]+\/(views|inbox)\/[^/]+\/(items\/[^/]+\/(?!fx$)[^/]+|f|vs|ct|th)$/.test(at) || /^\/[^/]+\/inbox\/[^/]+$/.test(at); }      // of a dashboard: each value of a tile (its place, what it is grouped by) but its look, a view's filters
  ["portal.pages", "portal.shelf", "portal.themes", "portal.company", "portal.measures", "portal.docicons", "portal.icons-own", "portal.shapes-own", "portal.basket", "portal.templates"].forEach(function (k) { tabWay(k); });
  ["portal.plans", "portal.boards", "portal.slide-views", "portal.left"].forEach(function (k) { tabWay(k, { one: function (at) { return /^\/[^/]+$/.test(at); } }); });
  tabWay("portal.sheet-views", { one: function (at) { return /^\/[^/]+\/(now|views\/[^/]+\/st)$/.test(at); } });      // a data source's kept filter and order, and its named views (step FL2): each is one value, views named in either tab stand
  tabWay("portal.widgets", { one: tabTile }, function () { var E = PORTAL.kpiLive ? PORTAL.kpiLive.eng : {}; Object.keys(E).forEach(function (k) { if (E[k].far) E[k].far(); }); });
  if (!FILE && PORTAL.workspace && PORTAL.workspace.tabs) tabWay("portal.workspace", PORTAL.workspace.tabs, tabFolders);
  if (PORTAL.saved.tabs) tabWay("portal.saved-filters", PORTAL.saved.tabs);
  tabWay("portal-labels", { now: function () { return { labels: labels, updated: labelStamp }; }, clean: function (v) { return { labels: (v && v.labels) || {}, updated: (v && v.updated) || "" }; }, take: function (v) { labels = v.labels; labelStamp = v.updated; } }, function () { tellLabels(); });
  tabWay("portal-prefs", { now: function () { return prefs; }, clean: function (v) { return Object.assign({ size: 100, font: "default", slide: 100, weight: 0 }, v); }, take: function (v) { var a = prefs.accent || ""; prefs = v; if ((v.accent || "") !== a) accentUse(v.accent || "", false); } }, function () { applyPrefs(); if (panel) drawPanel(); });
  PORTAL.shell.tabs = { settle: function () { TABS.settle(); }, kept: tabKept, keep: function (key) { return TABS.keep(key); }, way: tabWay, busy: tabBusy, from: function (key, v) { TABS.from(key, v); }, hand: function (key) { return TABS.hand(key); }, holds: function (key) { return TABS.holds(key); }, value: function (key) { return TABS.value(key); } };
  // a slide that another tab deleted and that is open here in its editing screen, with something made on it in this visit, is kept, and that is said; one that was only open goes,
  // and the screen moves on as after a step of this tab's own, said too. A presentation's own cover or closing (deleted there: its `off`) the same
  function tabOpen() {
    var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null, end = ed && ed.end ? /^(cover|closing)-(.+)$/.exec(ed.end) : null, id = ed && ed.slide && (slGet(ed.slide) || decks.some(function (d) { return d.slides.indexOf(ed.slide) >= 0; })) ? ed.slide : ""; if (!id && !end) return null;
    return { id: id, end: end, changed: !!(ed.changed && ed.changed()) };
  }
  function tabHoldSay() { setTimeout(function () { say("Deleted in another tab and changed here: this slide is kept."); }, 0); }
  function tabHold(S, got, mine) {
    var T = tabOpen(), has = function (l, id) { return l.some(function (x) { return x.id === id; }); }; if (!T || !T.changed) return got;
    if (T.end) {
      if (S || !mine.some(function (d) { return d.id === T.end[2] && d[T.end[1]] && !d[T.end[1]].off; })) return got; var held = false;
      got = got.map(function (x) { var e = x.id === T.end[2] ? x[T.end[1]] : null; if (!e || !e.off) return x; var g = Object.assign({}, x); g[T.end[1]] = Object.assign({}, e); delete g[T.end[1]].off; held = true; return g; }); if (held) tabHoldSay(); return got;
    }
    if (S) { var at = mine.map(function (x) { return x.id; }).indexOf(T.id); if (at < 0 || has(got, T.id)) return got; got = got.slice(); got.splice(Math.min(at, got.length), 0, mine[at]); tabHoldSay(); return got; }
    if (got.some(function (g) { return g.slides.indexOf(T.id) >= 0; })) return got;
    mine.forEach(function (d) { var i = d.slides.indexOf(T.id); if (i < 0) return; got = got.map(function (x) { if (x.id !== d.id) return x; var l = x.slides.slice(); l.splice(Math.min(i, l.length), 0, T.id); return Object.assign({}, x, { slides: l }); }); });
    return got;
  }
  // the routes, the names and the open screen follow a list taken in; `where`: the page of slides as it stood before
  function tabWhere() { var T = tabOpen(), k = !T ? "" : T.end ? T.end[0] : "slide-" + T.id, ctx = k ? ctxKey(k) : "", c = ctx ? ctxOf(ctx) : null; return T ? { k: k, T: T, ctx: ctx, keys: c ? c.items.map(function (it) { return it.key; }) : [] } : null; }
  function tabStands(W) { var T = W.T, d; if (T.end) { d = dkGet(T.end[2]); return !!d && !!d[T.end[1]] && !d[T.end[1]].off; } return !!slGet(T.id) || decks.some(function (x) { return x.slides.indexOf(T.id) >= 0; }); }
  function tabMoved(W) { if (W && !tabStands(W)) setTimeout(function () { opLand(W.ctx, W.keys); say("This slide was deleted in another tab."); }, 0); }
  function slTake(v) {
    var old = slideList, W = tabWhere(); slideList = slTidy(v);
    old.forEach(function (s) { var k = "slide-" + s.id; if (slGet(s.id) || here() === k) return; delete cvMem[s.id]; if (PORTAL.shell.present && PORTAL.shell.present.page) PORTAL.shell.present.page(k, false); delete ROUTES[k]; delete VIEWS[k]; if (PORTAL.kpiLive) { delete PORTAL.kpiLive.pages[k]; delete PORTAL.kpiLive.bare[k]; } });
    slideList.forEach(slRoute); slNames(); tabMoved(W);
  }
  function slRoute(s) {
    var k = "slide-" + s.id, was = !!ROUTES[k], dk = decks && decks.length ? dkOf(s.id) : null, sk = dk ? "deck-" + dk.id : k;
    VIEWS[k] = "css-portal"; ROUTES[k] = { view: k, own: true, trail: (secOf(sk) ? [secOf(sk)] : []).concat(dk ? [["deck-" + dk.id, dk.title]] : [], [[k, slName(s)]]) };
    if (PORTAL.kpiLive) PORTAL.kpiLive.pages[k] = slName(s); else (PORTAL.kpiNames = PORTAL.kpiNames || {})[k] = slName(s);
    if (PORTAL.kpiLive) PORTAL.kpiLive.bare[k] = 1;
    if (!was && PORTAL.slideView) { PORTAL.views[k] = PORTAL.slideView(s.id); PORTAL.from[k] = "view-slide"; }
    if (PORTAL.shell.present && PORTAL.shell.present.page) PORTAL.shell.present.page(k, true);
  }
  try { slideList = slTidy(FILE ? (JSON.parse(document.getElementById("fp-data").textContent || "{}").slides) : JSON.parse(localStorage.getItem(SL_KEY) || "[]")); } catch (e) { slideList = []; }
  if (!FILE) tabKept(SL_KEY, tabText(SL_KEY), { now: function () { return slideList; }, clean: slTidy, take: slTake, hold: function (got, mine) { return tabHold(true, got, mine); } }, histTell);
  function tabText(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  slideList.forEach(slRoute);
  function slGet(id) { for (var i = 0; i < slideList.length; i++) if (slideList[i].id === id) return slideList[i]; return null; }
  function slId() { var id; do { id = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"); while (id.length < 6) id += "a"; } while (slGet(id)); return id; }
  // what the engine kept for a slide made before the canvas (its record, carried into its canvas by slCanvas): removed once the canvas is
  // all the slide is, and put back with a slide a step of Undo gives back (slUnpack)
  function slStore(fn) { try { var all = JSON.parse(localStorage.getItem("portal.widgets") || "{}"); if (!all || typeof all !== "object") all = {}; fn(all); localStorage.setItem("portal.widgets", JSON.stringify(all)); return true; } catch (e) { return false; } }
  // a slide made (plan step S15: every way a slide is made writes its canvas): its line in the list of slides and what stands on it, its
  // canvas whole (`canvas`: { objs, own?, bg?, pic? }, cleaned by the canvas's own rule; none: an empty slide). `opt`: { theme (the one it
  // wears), type (made from a theme in the New slide window: its title typed at once), newDeck (the title of a new presentation it is the
  // first slide of), deck and after (a presentation it goes into, after a slide; first: before every slide, right after the cover), edit (made from the editing screen: it opens there), go
  // (false: the page that shows stays) } -> its id
  function slMake(title, lead, opt, canvas) {
    if (!slAsk()) throw new Error(SL_WHY); opt = opt || {}; var id = slId(), s = { id: id, title: title, lead: lead || "", name: opt.name || "", when: new Date().toISOString() }; if (opt.theme) s.theme = opt.theme;      // a new slide is named only by what is typed as its name (round step R2): `opt.name`, a copy's
    slideList.push(s); slideList = slTidy(slideList); slKeep();
    if (canvas && PORTAL.canvas) { var cw = { objs: canvas.objs || [] }; if (canvas.own) cw.own = canvas.own; if (canvas.bg) cw.bg = canvas.bg; if (canvas.pic) cw.pic = canvas.pic; if (canvas.looks) cw.looks = canvas.looks; if (canvas.pf) cw.pf = canvas.pf; if (canvas.wx) cw.wx = 1; if (canvas.pg) cw.pg = 1; cvRead().slides[id] = (PORTAL.canvas.clean({ v: 1, slides: { x000: cw } }, "slide") || { slides: {} }).slides.x000 || { objs: [] }; cvKeep(); }
    if (opt.type) slFresh[id] = 1;                                                     // made from a theme in the New slide window: its title is typed at once
    if (opt.newDeck) { dkNew(opt.newDeck, [id]); docInto = null; }                 // a new presentation: this is its first slide
    else if (opt.deck && dkGet(opt.deck)) { dkAdd(opt.deck, id, opt.after, opt.first); docInto = null; }
    else { var into = opt.into || docInto; if (SEC) SEC.claim("slide-" + id); if (SEC && into && into !== "none") SEC.put("slide-" + id, into); docInto = null; }
    slRoute(slGet(id));
    if (opt.go === false) return id;
    if (opt.edit && PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current()) edGo = "slide-" + id;
    location.hash = "#slide-" + id;
    return id;
  }
  // the manual's Try it (plan step H1): a practice slide with a few things on it, made without the Templates screen, in one presentation
  // kept for practice (made the first time, found again by its id afterwards); "" when no slide can be made here
  var HELP_DK = "portal.help.deck";
  function slPractice(title, canvas, deckName) {
    if (FILE || viewer() || slideList.length >= SL_MAX || !slAsk()) return "";
    var dk = ""; try { dk = localStorage.getItem(HELP_DK) || ""; } catch (e) {}
    var id = slMake(String(title || "").slice(0, SL_TITLE), "", dkGet(dk) ? { deck: dk, go: false } : { newDeck: String(deckName || "Practice").slice(0, 80), go: false }, canvas), d = dkOf(id);
    if (d) try { localStorage.setItem(HELP_DK, d.id); } catch (e) {}
    return id;
  }
  // ---- what comes as tiles of twelve columns laid on a slide's canvas (plan step S15; the owner's observation 16: "every way a slide is
  // made writes a canvas slide"): a template's parts, a presentation brought in, an assistant's description, a tile put on a slide from a
  // dashboard. One fixed rule, the canvas's own (PORTAL.canvas.carry.slide, which carried every slide made before): on a slide with nothing
  // of its own, in rows in the Main of the theme it wears, its places for content taking a tile each (as `flow`); on one that holds a
  // layout's place for text still empty, in that place, which goes (as a table placed by its chip takes one: decision 625); on one that
  // holds things, in the room left under them, else over its lower third, said (`room`). The canvas is then all the slide is: what the
  // KPI engine kept for a slide made before goes once the canvas is kept. The same tiles on the same slide always give the same objects.
  // -> { ids (the objects made), over (laid over what stands there) }, or null (nothing could be laid; the browser had no room: said)
  function slOn(id, items, o) {
    o = o || {}; var s = slGet(id), C = PORTAL.canvas; if (!s || !C || FILE || !Array.isArray(items) || !items.length || !slAsk()) return null;
    var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; if (ed && ed.slide === id) return null;      // the slide's own screen holds it: nothing is written under it
    var cur = slCanvas(id), wd = slWear(s).doc, list = (cur.objs || []).slice(), place = list.filter(function (q) { return q.k === "text" && C.unfilled(q); })[0] || null;
    var has = list.some(function (q) { return !C.unfilled(q); }), rm = place ? { area: { x: place.x, y: place.y, w: place.w, h: place.h } } : has ? C.room(list, wd) : null;
    var r = C.carry.slide(items, rm ? { theme: wd, name: slToName, area: rm.area } : { theme: wd, name: slToName }), used = {};
    if (place) list = list.filter(function (q) { return q !== place; });
    list.forEach(function (q) { used[q.id] = 1; });
    var add = r.objs.map(function (q) { while (used[q.id]) q.id = C.id(); used[q.id] = 1; return q; });
    if (!add.length) return null;
    var next = { objs: list.concat(add).slice(0, C.LIMITS.objs) }; if (cur.own) next.own = cur.own; if (cur.bg) next.bg = cur.bg; if (cur.pic) next.pic = cur.pic; if (cur.looks) next.looks = cur.looks; if (cur.pf) next.pf = cur.pf; if (cur.wx) next.wx = 1;
    var doc = cvRead(), had = Object.prototype.hasOwnProperty.call(doc.slides, id), was = doc.slides[id]; doc.slides[id] = next;
    if (!cvKeep()) { if (had) doc.slides[id] = was; else delete doc.slides[id]; return null; }
    delete cvMem[id];
    if (slOld(id) !== undefined) slStore(function (all) { delete all["slide-" + id]; });
    var kept = {}; next.objs.forEach(function (q) { kept[q.id] = 1; });
    return { ids: add.map(function (q) { return q.id; }).filter(function (x) { return kept[x]; }), over: !!(rm && rm.over) };
  }
  // a tile put on a slide from a dashboard (the panel's "Put on a slide"; the owner's observation 16a: it stays on the dashboard): on one
  // of the reader's slides (`sid`), or on a slide of its own made for it, named after the tile; the reader stays on the page they are on.
  // -> { id: the slide's, ids: the objects it became, made: a new slide, over }, or null (no room for a slide, or the slide could not be
  // given it)
  function slPut(item, title, sid) {
    if (!item || typeof item !== "object" || FILE || viewer() || !slAsk()) return null;
    if (sid) {
      var s0 = slGet(sid); if (!s0) return null;
      var r0 = slOn(sid, [item]); if (!r0) return null;
      wrote("Put on a slide: " + slName(s0), "slide-" + sid); PORTAL.shell.redraw("slide-" + sid);
      // laid over what stands there (the slide had no room left): said, as the rule of tiles on a slide says it everywhere (slJoin, slAssist)
      if (r0.over) say("What was put on the slide lies over what stood there: the slide had no room left.");
      return { id: sid, ids: r0.ids, over: r0.over, made: false };
    }
    if (slideList.length >= SL_MAX) return null;
    var id = slMake(String(title || "").replace(/\s+/g, " ").trim().slice(0, SL_TITLE) || "New slide", "", { go: false }), r = slOn(id, [item]);
    wrote("Put on a new slide: " + slName(slGet(id)), "slide-" + id);
    return { id: id, ids: r ? r.ids : [], over: false, made: true };
  }
  // a presentation made from a whole dashboard (step HD1; the owner's point B77: "named after it: a cover with its name, a slide for each
  // page of each tab, every tile readable, its charts alive. Nothing is left out without a word"): `plan` the dashboard's pages and where
  // each shows its tiles (`dashPlan`, one rule with the show and the print), `got` its tiles as a slide's things and its filters as they
  // stand (`hand().slides`). -> { id: the presentation's, n: its slides, left: the names of the tiles a slide cannot hold }, or null (said)
  function slFromDash(title, plan, got) {
    if (!slAsk()) return null; var C = PORTAL.canvas, ids = [], left = 0, th = got.th && got.th !== "house" && thRead().list.some(function (t) { return t.id === got.th; }) ? got.th : "";
    if (slideList.length + plan.length > SL_MAX || decks.length >= DK_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return null; }
    plan.forEach(function (p, i) {
      var id = slMake(p.says, "", { go: false, theme: th, name: p.whole }), r = C.carry.slide(got.pages[i], { theme: slWear(slGet(id)).doc, name: slToName, at: p.at }), c = { objs: r.objs };
      left += r.left; if (got.pf) c.pf = got.pf; var one = C.clean({ v: 1, slides: { x000: c } }, "slide"); cvRead().slides[id] = one && one.slides.x000 || { objs: [] }; ids.push(id);
    });
    if (!cvKeep()) { ids.forEach(slErase); say("The slides could not be kept: this browser may have no room left."); return null; }
    var d = dkNew(title, ids); wrote("Slides made from a dashboard: " + title, "deck-" + d.id);
    return { id: d.id, n: ids.length, left: left };
  }
  // ---- a new slide: New slide inside a presentation or a section opens the card of slide layouts (`slLayouts`, step SL1, observation 494),
  // New presentation the New screen, the one place to start (tpOpen). A slide just made from a theme reads, and the pencil then opens it with
  // its empty title being typed (`slFresh`). `o`: { as: "deck" (a new presentation), into (the folder or section it goes into), deck,
  // after (a slide of a presentation, put after this one), first (the cover was chosen: the first slide after it), edit (made from the editing screen: it opens there) }
  var slFresh = {};                                                  // the slides just made from a theme, not opened in their screen yet: the pencil opens it with the title being typed (this visit's only)
  function slNew(o) {
    if (!slAsk()) return;
    o = o && typeof o === "object" && !o.target ? o : {};
    if (o.as === "deck") { tpOpen(o.into || "none", { kind: "deck" }); return; }
    if (slideList.length >= SL_MAX) { card("No room for another slide", [el("p", { text: "This browser keeps up to " + SL_MAX + " slides of your own. Remove one first." })]); return; }
    var into = o.into || null;
    slLayouts({ deck: o.deck && dkGet(o.deck) ? o.deck : "", after: o.after || "", first: !!o.first, into: o.deck ? "" : into, edit: !!o.edit }, into, o.once ? "once" : "");
  }
  function slCopy(id) {
    var s = slGet(id); if (!s || !slAsk()) return;
    if (slideList.length >= SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return; }
    var dk = dkOf(id), opt = dk ? { deck: dk.id, after: id, theme: s.theme } : { theme: s.theme, into: SEC ? SEC.of("slide-" + id) : null }; opt.edit = true;      // made from the editing screen's panel, the copy opens in it; it stands where its slide stands (round step R2)
    if (s.name) opt.name = ("Copy of " + s.name).slice(0, 80);      // a named slide's copy is named after it; its title stays the slide's (round step R2)
    slMake(s.title, s.lead, opt, slCanvas(id));      // what stands on it, whole (a slide made before: as it was carried)
  }
  // ---- what stands on a slide of one's own: its canvas (docs/plan-editor.md 3.8; step S10a). `portal.canvas` holds { v: 1, slides:
  // { "<id>": { objs, own?, bg?, pic?, of? } } } (`pic`: a ground picture of its own, step S12c), cleaned by the canvas's own rule (PORTAL.canvas.clean(doc, "slide")): objects placed in
  // inches, drawn by the canvas's renderer wherever the slide is read (presenting, a viewer, a file, a phone: views/lib/slide.js), in the
  // home's and a presentation's small drawings, and in the theme the slide wears (`theme` of its line in portal.slides: "" the default
  // theme, whichever it is; "std" Standard; "none" from scratch; or a theme's id). A slide made before the canvas is carried into it by
  // the canvas's own rule (PORTAL.canvas.carry.slide, section 4 of the plan; decision 237): what the KPI engine kept for it
  // (portal.widgets["slide-<id>"], written by the board a slide was changed on before its editing screen, deleted by plan step D3)
  // becomes its objects, laid out in the Main of the theme it wears; its other tabs become slides of their own right after it; its other
  // saved views are named in the line of the activity trail. Carried once, at boot (decision 650): the canvas is kept whole, its pictures
  // too, and the record then goes, so the canvas is all the slide is. A write the browser refuses keeps both: the slide shows as carried
  // for this visit, it is said once, and it is tried again next time. Nothing in the app writes such a record any more (every way a slide
  // is made writes its canvas: step S15); one comes back only with a backup or a workspace made before, or with a step of Undo that gives
  // back a slide that kept one, and is carried as the slide is reached. In a downloaded file nothing is written: a slide is carried from
  // what the file carries (its `kpis`, a file made before step S10b), as it opens.
  var CV_KEY = "portal.canvas", cvDoc = null, cvRaw = null, cvSaid = false, oldRaw = null, oldAll = null, oldStamp = {}, cvMem = {};
  // A SLIDE SAVED ON ITS OWN IN THE BROWSER'S DATABASE, ITS PICTURES BY KEY (plan step PF3b, decisions 4570 to 4578; the brief
  // docs/briefs/PF3b.md). The presentation's home is the browser's database `portal-canvas`: the store `slides` holds each slide's text
  // under its id, its pictures replaced by their keys, and the store `pics` each picture once under its key (its content: the same
  // picture on forty slides is kept once). A save writes only the slides whose text changed, the pictures not yet kept, and deletes the
  // slides gone. The page holds the whole presentation in memory, pictures inside, as it was read, so every reader of `cvRead` stays as
  // it was; the database answers only once, before the first page is drawn (`cvReady`, waited for by `begin` and `slidesIn`).
  //   `cvMode`: "ls" the whole presentation under `portal.canvas` in the browser's small store, as before (no database: a private window
  // that refuses one, an embedded frame; and until the database has opened); "wait" the database holds it and has not answered yet;
  // "db" the database holds it; "off" it holds it and cannot be read (nothing is written: said once).
  //   `portal.canvas-db` (the marker, a name of LOCAL, never in a backup) says the database holds the presentation: written after every
  // save the database committed, so another tab hears it (`storage`) and reads the slides that differ. Clearing the browser's storage
  // clears it, and a database left behind is not believed: it is emptied.
  //   `portal.canvas-new` (the journal, LOCAL): what a save hands the database, written first in the small store (only what changed),
  // removed once the database committed; a page closed or reloaded in between finds it at the next start and lays it over.
  //   `portal.canvas` stays the door for a WHOLE presentation (decision 4574): whatever writes one under that name (Restore, the walk's
  // seeds, a page made before, a tab not yet moved) is taken as the presentation and carried into the database, the name removed once it
  // is there; removing the name or clearing the store empties the presentation; reading the name gives the presentation as the page
  // holds it, as one text, its pictures inside, as before. Only this page's own writes (`cvSelf`) are none of these.
  var CV_DB = "portal-canvas", CV_MARK = "portal.canvas-db", CV_JOUR = "portal.canvas-new", CV_PIC = "\u0001pic:";
  var cvMode = "ls", cvDb = null, cvStored = {}, cvPics = {}, cvPicOf = typeof Map === "function" ? new Map() : null, cvJour = null, cvPend = 0, cvDoor = false, cvWipe = false, cvSelf = 0, cvTick = 0, cvCarried = false, cvOffSaid = false;
  var cvTab = Math.random().toString(36).slice(2, 10), cvReady = Promise.resolve(), cvIn = cvReady, cvGet0 = null;
  // TWO TABS WRITING THE SAME SLIDE (step HF6, point F418, decision 6069). A slide is written only where the database still holds what this tab takes it to
  // hold (`was`, asked inside the same writing of the database, which the browser lets one tab at a time do): another tab that wrote it in between is
  // never written over. Such a slide (`cvLost`) is read again with all the others (`cvSync`) and joined by the one rule PORTAL.join: `base` what this
  // tab last knew the database to hold (`cvSure`), mine what the page holds, theirs what is there now; the joined slide is then written, and whoever
  // listens (a slide's editing screen) is told as for any other tab's keep. The same where another tab's slide is read while this tab's own writing of it
  // is still on its way (what the page holds is not what the database was last known to hold): joined, never taken over what the page holds.
  var cvSure = {}, cvLost = {};
  function cvRead() {
    if (FILE) { if (!cvDoc) { var fc = (blockOf("fp-data") || {}).canvas; cvDoc = (PORTAL.canvas && PORTAL.canvas.clean(fc, "slide")) || { v: 1, slides: {} }; } return cvDoc; }
    if (cvMode !== "ls") return cvDbRead();
    if (cvDoc && cvSeen) return cvDoc;                                 // nothing was written under its name since it was read: nothing is read back to compare (plan step PF3)
    var raw = null; try { raw = localStorage.getItem(CV_KEY); } catch (e) {}
    cvSeen = cvSeam;
    if (cvDoc && raw === cvRaw) return cvDoc;
    cvRaw = raw; cvDoc = cvParse(raw);
    return cvDoc;
  }
  function cvParse(raw) { var d = null; try { d = typeof raw === "string" ? JSON.parse(raw || "null") : raw; } catch (e) {} return (PORTAL.canvas && PORTAL.canvas.clean(d, "slide")) || { v: 1, slides: {} }; }
  // a document from someone else (step SEC2): the slides' canvases read by the same rule before Restore keeps them (PORTAL.workspace.clean)
  (PORTAL.shell.keptRules = PORTAL.shell.keptRules || {})["portal.canvas"] = function (v) { return cvParse(v); };
  function cvNew() { cvRaw = "d" + (++cvTick); cvGen++; }            // what this page holds of the canvases changed: an answer worked out from them is asked again (`cvMem`, `slStandOn`)
  function cvDbRead() {
    if (cvDoc && cvSeen) return cvDoc;
    cvSeen = cvSeam;
    if (cvMode !== "db") return cvDoc || (cvDoc = { v: 1, slides: {} });      // the database has not answered (or cannot): what this visit holds
    if (cvDoor) {                                                      // a whole presentation came in under its name: it is the presentation, carried into the database
      cvDoor = false; cvWipe = false; var raw = null; try { raw = cvGet0.call(localStorage, CV_KEY); } catch (e) {}
      if (raw != null) { cvDoc = cvParse(raw); cvNew(); cvCarry(); }
    } else if (cvWipe) { cvWipe = false; cvDoc = { v: 1, slides: {} }; cvNew(); cvCarry(); }      // the name removed or the store cleared: no slide of one's own
    return cvDoc || (cvDoc = { v: 1, slides: {} });
  }
  // THE PRESENTATION AS READ IS KEPT IN MEMORY (plan step PF3; the deep review's cause 4 and 5: every asking read the whole of
  // `portal.canvas` back from the browser's storage to see whether it had changed: three times a save, and fifty-eight times a change
  // with a controller that stands on several slides). `cvSeen` says the text under its name is the text last read or written here.
  // Whatever writes, removes or clears it in this page goes through the browser's own setItem, removeItem and clear (the one seam the
  // workspace listens at too), and another tab's write is told by the browser's `storage` event: each says it is no longer seen, and
  // the next asking reads it once. Where the seam cannot be laid, every asking reads, as before.
  var cvSeen = false, cvSeam = false;
  // (plan step PF8) the same seam tells whoever asked, before a name of this browser's own storage is written or removed (`null`: all of it,
  // or another tab's change): the home is drawn again on its return only when something it shows changed (`PORTAL.shell.stored`)
  var stEars = [];
  function stTell(st, k, old) { if (!stEars.length || (st && st !== window.localStorage)) return; for (var i = 0; i < stEars.length; i++) { try { stEars[i](k, !st, old); } catch (e) {} } }      // the second word: it came from another tab (step HF6)
  if (!FILE) try {
    var cvSP = Storage.prototype, cvSet0 = cvSP.setItem, cvDel0 = cvSP.removeItem, cvClr0 = cvSP.clear; cvGet0 = cvSP.getItem;
    var cvMine = function (st, k) { return st === window.localStorage && String(k) === CV_KEY; };
    cvSP.setItem = function (k) { if (String(k) === CV_KEY) { cvSeen = false; if (!cvSelf && cvMine(this, k) && cvMode !== "ls") { cvDoor = true; cvWipe = false; cvJourDrop(); } } var k9 = String(k), was9, had9 = false, old9 = function () { if (!had9) { had9 = true; was9 = localStorage.getItem(k9); } return was9; }; stTell(this, k9, old9); if (this === window.localStorage && arguments.length > 1) { var tx9 = TABS.over(k9, String(arguments[1]), old9); tx9 = tx9 === undefined ? arguments[1] : tx9;
      try { return cvSet0.call(this, k, tx9, old9); } catch (e) { if (TABS.room()) try { return cvSet0.call(this, k, tx9, old9); } catch (x) {} TABS.refused(k9); if (tabSays[k9]) setTimeout(function () { PORTAL.said.say("Your browser did not let the page keep this. It stays until you close the page.", { undo: false }); }, 0); throw e; } }      // no room: first goes what is said for the other tabs, never the work (step HF13)
      return cvSet0.apply(this, arguments); };
    cvSP.removeItem = function (k) { if (String(k) === CV_KEY) { cvSeen = false; if (!cvSelf && cvMine(this, k) && cvMode !== "ls") { cvWipe = true; cvDoor = false; cvJourDrop(); } } stTell(this, String(k)); if (this === window.localStorage) tabGone(String(k)); return cvDel0.apply(this, arguments); };
    cvSP.clear = function () { cvSeen = false; if (this === window.localStorage && cvMode !== "ls") { cvWipe = true; cvDoor = false; cvJour = null; } stTell(this, null); if (this === window.localStorage) tabGone(null); return cvClr0.apply(this, arguments); };
    cvSP.getItem = function (k) { if (cvMode === "db" && !cvSelf && !cvDoor && cvMine(this, k)) return JSON.stringify(cvRead()); return cvGet0.apply(this, arguments); };      // the presentation as the page holds it, one text, its pictures inside
    window.addEventListener("storage", function (e) {
      if (!e.key || e.key === CV_KEY) cvSeen = false;
      if (cvMode !== "ls" && !e.key) cvWipe = true;                    // another tab cleared the store
      if (cvMode !== "ls" && e.key === CV_KEY && e.newValue != null) cvDoor = true;      // another tab wrote a whole presentation
      if (cvMode === "db" && e.key === CV_MARK && e.newValue && e.newValue.split(" ")[1] !== cvTab) cvSync();      // another tab saved slides in the database
      var told = e.storageArea === window.localStorage && e.key ? tabHear(e.key, e.newValue, e.oldValue) : null, of = e.key ? e.key.replace(/-by$/, "") : "";      // another tab's slides, presentations, notes, captions (step HF6, point F418)
      stTell(null, e.key || null);
      if (e.key === "portal.records-by" && e.newValue) recFar(e.newValue.split(" ")[0]);
      if (told && tabTold[of]) { HIST.far = true; try { tabTold[of](); } finally { HIST.far = false; } }
    });
    cvSeam = true;
  } catch (e) { cvSeam = false; }
  if (!FILE && PORTAL.workspace && PORTAL.workspace.hold) PORTAL.workspace.hold(CV_KEY, function () { return cvMode === "db" ? JSON.stringify(cvRead()) : null; }, slAnswered);      // a backup and the drive's keep list it from here (plan step PF3b)
  // HAVE THE SLIDES BEEN READ? (step HF10; points F585, F586, F597 to F600) The one question, asked in one place: an answer of the database that is not there yet never looks
  // like an empty one. The app does not begin before it (`cvReady`, waited for by `begin`; `route` draws nothing before), said over the whole window once it is felt (`cvHold`). Where the
  // browser fails, or has not answered in fifteen seconds, the app opens with the question on: dashboards and data sources are used as ever, and whatever shows, writes, copies,
  // deletes or hands out slides asks `slAsk()`, which refuses in words and offers Read again; what runs by itself waits for `cvIn`, which is kept only by slides that have been
  // read; a backup and a file ask `slAnswered()`. Slides that come later are taken in by themselves, and the question is off. `cvPut` keeps nothing before, so nothing says it is
  function slRead() { return cvMode === "db" || cvMode === "ls"; }
  var cvStood = {};      // the data sources that stood here as the app opened without its slides (`pgUnread`, documents.js)
  var SL_WHY = "Your slides have not been read yet, so they are not shown, changed, copied, deleted or sent.", SL_NOFILE = "The slides could not be read from this browser, so no file was made.";
  function slAsk() { if (FILE || slRead()) return true; say9(SL_WHY); return false; }
  // THE SAME QUESTION FOR WHAT IS KEPT BESIDE THE SLIDES (step HF12; points F630 and F631): a cover's or a closing's own files (`deckend:`), a design theme's (`theme:`), the default
  // theme's (`company`), the front page's band (`hero`). Each is a record of its own that the app may begin without. Two ways to ask, both here:
  //   recRead(kind, take, again) -> a promise of whether it has been read (it never fails): for what is drawn. `take(record or null)` is told as it comes, also after the fifteen
  //     seconds the question waits at most; `again`: read anew though it has been (another tab may have changed it). `recIs(kind)`: read already
  //   recSure(kind) -> a promise of the record (null: none is kept), which fails in words (`IN.NOTREAD`, said with Read again) where it could not be read: for whatever writes it anew
  var ONEREC = {}, REC_WAIT = 15000, END_WHY = "This slide has not been read yet. It is still kept, and nothing was changed.";
  function recIs(kind) { return !!ONEREC[kind] && ONEREC[kind].was; }
  function recRead(kind, take, again) {
    var r = ONEREC[kind]; if (r && !r.end && again) return r.next || (r.next = r.p.then(function (got) { return r.end === "lost" ? got : recRead(kind, take, true); }));      // asked anew while a reading is on its way, which may have begun before another tab wrote: once more after it, but one that never came is said at once (step HF13)
    if (r && !(r.end && (again || r.end === "lost"))) return r.p;
    r = ONEREC[kind] = { was: !!r && r.was, end: "" };
    r.p = new Promise(function (ok) {
      var t = setTimeout(function () { r.end = "lost"; ok(false); }, REC_WAIT);
      IN.kept(kind, true).then(null, function (e) { if (e && e.none && kind.indexOf("deckend:") !== 0) return null; throw e; }).then(function (v) {
        clearTimeout(t); var was = r.was; r.end = "in"; r.was = true; take(v && typeof v === "object" ? v : null, was); ok(true);
      }).then(null, function () { clearTimeout(t); r.end = "lost"; ok(false); });
    });
    return r.p;
  }
  function recSure(kind) {
    return new Promise(function (ok, no) {
      var why = function () { var e = new Error(IN.NOTREAD); e.words = true; no(e); }, t = setTimeout(why, REC_WAIT);
      IN.kept(kind, true).then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); if (e && e.none) ok(null); else why(); });
    });
  }
  // ANOTHER TAB KEPT A RECORD OF FILES (step HF13): the browser's database tells no other tab, so whoever writes one says so in the small store (`tellAll`, templates/ingest.js). It is read anew where it
  // is held here, what shows it is drawn again, and an open editing screen joins it with what it holds
  function recFar(kind) {
    var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null, end = /^deckend:(.+)$/.exec(kind), th = /^theme:(.+)$/.exec(kind), done = function () { if (ed && ed.files) ed.files(kind); };
    if (end) { if (!dkOwn[end[1]] && !dkEndAt(end[1])) return; dkOwnIn(end[1], true).then(function () { histTell(); done(); }); }
    else if (CO && kind === "hero") IN.kept("hero", true).then(function (r) { if (IN.unread("hero")) return; heroUse(r || {}); document.dispatchEvent(new Event("portal.hero")); done(); }, function () {});      // (one that cannot be read leaves what stands here, step HF12)
    else if (CO && kind === "company") IN.kept("company", true).then(function (r) { if (IN.unread("company")) return; coRec = r; applyTheme(); bandLay(); document.dispatchEvent(new Event("portal.hero")); done(); }, function () {});
    else if (CO && th) { if (slThemes[th[1]]) thAgain([th[1]]); done(); }
  }
  // the covers, the closings and the themes a list of pages shows that have not been read -> their readings ([]: all are here)
  function slDue(ids) {
    var out = [], seen = {}, add = function (p) { if (p) out.push(p); }; if (FILE || !IN) return out;
    [].concat(ids || []).forEach(function (k) {
      var m = /^slide-([a-z0-9]+)$/.exec(String(k || "")), s = m && slGet(m[1]), d = s && dkOf(s.id); if (!s) return;
      if (s.theme && !seen[s.theme]) { seen[s.theme] = 1; add(slThDue(s.theme)); }
      if (d && !seen["deck-" + d.id]) { seen["deck-" + d.id] = 1; DK_ENDS.forEach(function (w) { if (d[w] && !d[w].off && dkDue(d.id, w)) add(dkReady(d.id, w)); }); }
    });
    return out;
  }
  // a show asked for before those are here: it is said, and answered once they are (false: refused in words)
  function slWait(ids) {
    if (!slAsk()) return Promise.resolve(false); say("Reading your slides\u2026");
    return slAnswered(ids).then(function () { return true; }, function () { say(END_WHY); return false; });
  }
  function say9(t) { PORTAL.said.say(t, { ms: 12000, undo: false, acts: [{ id: "sl-again", words: "Read again", fn: function () { location.reload(); } }] }); }
  // what shows of the slides is drawn again once they have come, never over a hand: a field typed in, a sheet, a page or a home being edited, a menu, a window, the show or a mouse held
  // is let go first. A dashboard shows nothing of a slide and stays as it is
  var cvHand = false; ["pointerdown", "pointerup", "pointercancel"].forEach(function (t, i) { window.addEventListener(t, function () { cvHand = !i; }, true); });
  function cvLand() {
    if (!begun) return; var ed = PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current(), y = window.scrollY;
    if (ed || cvHand || PORTAL.shell.editing() || PORTAL.menu.any() || PORTAL.win.up() || PORTAL.presenting() || (PORTAL.inplace && PORTAL.inplace.wait(document.body))) { setTimeout(cvLand, 300); return; }
    if (/^#data-/.test(location.hash)) { if (PORTAL.dataAgain) PORTAL.dataAgain("idle"); return; }
    if (!/^(home$|slide-)/.test(current)) return; PORTAL.shell.redraw(current); paintEdit(); window.scrollTo(0, y);
  }
  function slAnswered(ids) { return cvReady.then(function () { if (!slRead()) throw new Error(SL_NOFILE); return Promise.all(slDue(ids)); }).then(function (l) { if (l.some(function (x) { return !x; })) throw new Error(SL_NOFILE); }); }
  var cvCover = null;
  function cvHold() {
    cvCover = el("div", { class: "sl-hold", id: "sl-hold", tabindex: "-1" }, [el("p", { role: "status", text: "Reading your slides\u2026" })]); document.body.appendChild(cvCover); cvCover.focus();
  }
  ["keydown", "keyup", "keypress"].forEach(function (t) { window.addEventListener(t, function (e) { if (!cvCover) return; e.stopImmediatePropagation(); if (!/^F\d/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault(); }, true); });      // no key of the app's works under it; the browser's own do
  PORTAL.shell.stored = function (fn) { if (!cvSeam) return false; stEars.push(fn); return true; };      // false: no seam here (a file): every return draws
  var cvGen = 0;                                                      // counts what this page kept of the canvases, so an answer worked out from them is asked once a change (`slStandOn`)
  // the presentation as this page holds it, kept: in the database the slides that changed, else the whole under its name. Throws when the
  // browser refuses (no room) or the database cannot be read (`off`): the caller gives back what it changed
  function cvPut() {
    if (FILE) return;
    if (cvMode === "ls") {
      var t = JSON.stringify(cvDoc); cvSelf++;
      try { localStorage.setItem(CV_KEY, t); } finally { cvSelf--; }
      cvRaw = t; cvSeen = cvSeam; cvGen++; return;
    }
    if (!slRead()) throw new Error("off");                             // nothing is kept, and nothing says it is, before the slides have been read
    cvNew(); cvSeen = cvSeam;
    cvSave(false);
  }
  function cvKeep() { try { cvPut(); return true; } catch (e) { cvFull(); return false; } }
  function cvFull() {
    if (!slRead()) { if (!cvOffSaid) { cvOffSaid = true; setTimeout(function () { say("Your slides could not be read from this browser's database: a change is shown, not kept."); }, 2600); } return; }
    if (!cvSaid) { cvSaid = true; setTimeout(function () { say("A slide could not be kept in its new form: this browser has no room left. It shows as it is and is kept next time."); }, 2600); }
  }      // said once a visit
  // a picture's key is its content: two hashes of its characters and its length; worked out once a visit (the map from a picture to its key)
  function cvPicKey(v) {
    var k = cvPicOf ? cvPicOf.get(v) : null; if (k) return k;
    var a = 0x811c9dc5, b = 0x9747b28c ^ v.length, i, c;
    for (i = 0; i < v.length; i++) { c = v.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b ^ c, 0x5bd1e995); b ^= b >>> 15; }
    k = "p" + (a >>> 0).toString(36) + (b >>> 0).toString(36) + "x" + v.length.toString(36);
    if (cvPicOf) cvPicOf.set(v, k);
    return k;
  }
  function cvIsPic(v) { return typeof v === "string" && v.length >= 256 && v.charCodeAt(0) === 100 && v.slice(0, 5) === "data:"; }
  // a slide's text as the database keeps it, from its text there: its pictures by key, put back from `pics` (one missing reads empty)
  function cvBack(t, pics) { return JSON.parse(t, function (k, v) { return typeof v === "string" && v.indexOf(CV_PIC) === 0 ? (pics[v.slice(CV_PIC.length)] || "") : v; }); }
  function cvStore(tx, n) { return tx.objectStore(n); }
  // the slides whose text changed handed to the database (`clear`: the whole presentation, the stores emptied first), the journal first
  function cvSave(clear) {
    if (!cvDb || !cvDoc) return;
    var sl = cvDoc.slides || {}, puts = [], dels = [], pics = [], own = Object.prototype.hasOwnProperty;
    if (clear) { cvStored = {}; cvPics = {}; cvCarried = true; cvSure = {}; cvLost = {}; }
    var rep = function (k, v) { if (cvIsPic(v)) { var key = cvPicKey(v); if (!cvPics[key]) { cvPics[key] = 1; pics.push([key, v]); } return CV_PIC + key; } return v; }, was = {}, lost = [], ask = !clear && !!PORTAL.join;
    Object.keys(sl).forEach(function (id) { var t = JSON.stringify(sl[id], rep); if (cvStored[id] !== t) { was[id] = cvStored[id]; puts.push([id, t]); cvStored[id] = t; } });
    Object.keys(cvStored).forEach(function (id) { if (!own.call(sl, id)) { dels.push(id); delete cvStored[id]; } });
    if (!clear && !puts.length && !dels.length && !pics.length) return;
    if (!clear) {
      var J = cvJour || (cvJour = { s: {}, p: {} });
      puts.forEach(function (p) { J.s[p[0]] = p[1]; }); dels.forEach(function (id) { J.s[id] = null; }); pics.forEach(function (p) { J.p[p[0]] = p[1]; });
      cvSelf++; try { localStorage.setItem(CV_JOUR, JSON.stringify(J)); } catch (e) {} finally { cvSelf--; }      // no room for it: the database alone
    }
    var tx; cvPend++;
    try {
      tx = cvDb.transaction(["slides", "pics"], "readwrite"); var S = cvStore(tx, "slides"), P = cvStore(tx, "pics");
      if (clear) { S.clear(); P.clear(); }
      pics.forEach(function (p) { P.put(p[1], p[0]); }); dels.forEach(function (id) { S["delete"](id); });
      puts.forEach(function (p) {
        if (!ask) { S.put(p[1], p[0]); return; }
        var g = S.get(p[0]); g.onsuccess = function () { if (g.result === was[p[0]] || (g.result == null && was[p[0]] == null)) S.put(p[1], p[0]); else lost.push(p[0]); };      // another tab wrote it since: never written over
      });
    } catch (e) { cvPend--; cvFail(); return; }
    tx.oncomplete = function () {
      cvPend--; puts.forEach(function (p) { if (lost.indexOf(p[0]) < 0) cvSure[p[0]] = p[1]; }); dels.forEach(function (id) { delete cvSure[id]; });
      if (lost.length && cvJour) { lost.forEach(function (id) { delete cvJour.s[id]; }); cvSelfDo(function () { localStorage.setItem(CV_JOUR, JSON.stringify(cvJour)); }); }      // nor laid over it by a page that opens next
      lost.forEach(function (id) { cvLost[id] = 1; });
      cvDone(clear); if (lost.length) cvSync();
    };
    tx.onerror = tx.onabort = function () { cvPend--; cvFail(); };
  }
  function cvFail() { cvStored = {}; cvPics = {}; cvFull(); }      // what the database holds is not known: the next save hands it every slide; the journal stays
  function cvSelfDo(fn) { cvSelf++; try { fn(); } catch (e) {} finally { cvSelf--; } }
  function cvJourDrop() { cvJour = null; cvSelfDo(function () { localStorage.removeItem(CV_JOUR); }); }
  function cvDone(clear) {
    cvSelfDo(function () { localStorage.setItem(CV_MARK, Date.now() + " " + cvTab); });
    if (cvPend) return;
    if (cvJour) cvJourDrop();
    if (cvCarried && !cvDoor) { cvCarried = false; var had = false; try { had = cvGet0.call(localStorage, CV_KEY) != null; } catch (e) {} if (had) cvSelfDo(function () { localStorage.removeItem(CV_KEY); }); }      // the whole presentation is in the database now
    if (!clear && PORTAL.workspace && PORTAL.workspace.touch) PORTAL.workspace.touch();      // the workspace's date and the drive's keep follow a change, as when the name was written
  }
  function cvCarry() { if (cvMode === "db") cvSave(true); }
  // the database opened (null: none, or it refused)
  function cvOpen() {
    return PORTAL.dbOpen(CV_DB, ["slides", "pics"]).then(function (o) { var d = o.d; d.onversionchange = function () { try { d.close(); } catch (e) {} }; return d; }, function () { return null; });
  }
  // everything the database holds: { slides: { id: text }, pics: { key: picture } } (null: it could not be read)
  function cvAll(db) {
    return new Promise(function (ok) {
      var out = { slides: {}, pics: {} }, tx;
      try {
        tx = db.transaction(["slides", "pics"], "readonly");
        [["slides", out.slides], ["pics", out.pics]].forEach(function (p) {
          var st = cvStore(tx, p[0]), ks = st.getAllKeys(), vs = st.getAll();
          vs.onsuccess = function () { var K = ks.result || [], V = vs.result || []; for (var i = 0; i < K.length; i++) p[1][K[i]] = V[i]; };
        });
      } catch (e) { ok(null); return; }
      tx.oncomplete = function () { ok(out); };
      tx.onerror = tx.onabort = function () { ok(null); };
    });
  }
  // the presentation from what the database holds, the journal of a page that closed before its save was committed laid over it
  function cvFrom(all, jt) {
    var slides = {}, pics = all.pics, J = null;
    cvStored = {}; cvPics = {}; cvSure = {}; cvLost = {};
    Object.keys(pics).forEach(function (k) { cvPics[k] = 1; if (cvPicOf && typeof pics[k] === "string") cvPicOf.set(pics[k], k); });
    Object.keys(all.slides).forEach(function (id) { var t = all.slides[id]; if (typeof t !== "string") return; try { slides[id] = cvBack(t, pics); cvStored[id] = cvSure[id] = t; } catch (e) {} });
    try { J = jt ? JSON.parse(jt) : null; } catch (e) { J = null; }
    if (J && J.s && typeof J.s === "object") {
      var jp = J.p && typeof J.p === "object" ? J.p : {}, both = {};
      Object.keys(pics).forEach(function (k) { both[k] = pics[k]; }); Object.keys(jp).forEach(function (k) { if (typeof jp[k] === "string") both[k] = jp[k]; });
      Object.keys(J.s).forEach(function (id) { var t = J.s[id]; if (t == null) delete slides[id]; else if (typeof t === "string") { try { slides[id] = cvBack(t, both); } catch (e) {} } });
    }
    return cvParse({ v: 1, slides: slides });
  }
  // pictures no slide names any more go (at the start, once a visit)
  function cvSweep() {
    if (!cvDb) return; var used = {}, gone = [];
    Object.keys(cvStored).forEach(function (id) { var m, re = /\\u0001pic:([a-z0-9]+)/g; while ((m = re.exec(cvStored[id]))) used[m[1]] = 1; });
    Object.keys(cvPics).forEach(function (k) { if (!used[k]) { gone.push(k); delete cvPics[k]; } });
    if (!gone.length) return;
    try { var tx = cvDb.transaction(["pics"], "readwrite"), P = cvStore(tx, "pics"); gone.forEach(function (k) { P["delete"](k); }); } catch (e) {}
  }
  // another tab saved: the slides whose text differs from what this page last read or wrote are read again
  function cvSync() {
    if (!cvDb) return;
    cvAll(cvDb).then(function (all) {
      if (!all || cvMode !== "db") return; var sl = cvDoc.slides, changed = false, own = Object.prototype.hasOwnProperty, again = false, J = PORTAL.join;
      Object.keys(all.pics).forEach(function (k) { cvPics[k] = 1; });
      Object.keys(all.slides).forEach(function (id) {
        var t = all.slides[id]; if (cvStored[id] === t) { delete cvLost[id]; return; }
        try {
          var theirs = cvBack(t, all.pics), lost = J && sl[id] && (cvLost[id] || cvStored[id] !== cvSure[id]); delete cvLost[id];
          // this tab's own writing of it was held back (the other tab wrote first), or is still on its way: the two joined, and written
          if (lost) { var b0 = null; try { b0 = typeof cvSure[id] === "string" ? cvBack(cvSure[id], all.pics) : null; } catch (e) {} theirs = J.three(b0 || undefined, sl[id], theirs); again = true; }
          var one = (cvParse({ v: 1, slides: { x000: theirs } }).slides || {}).x000; if (one) { sl[id] = one; cvStored[id] = cvSure[id] = t; delete cvMem[id]; changed = true; }
        } catch (e) {}
      });
      Object.keys(cvStored).forEach(function (id) {
        if (own.call(all.slides, id)) return;
        if (slGet(id) && sl[id]) { delete cvStored[id]; delete cvSure[id]; delete cvLost[id]; again = changed = true; return; }      // gone there, kept in this tab's list (deleted there, changed here): written again
        delete sl[id]; delete cvStored[id]; delete cvSure[id]; delete cvLost[id]; delete cvMem[id]; changed = true;
      });
      if (changed) { cvNew(); if (again) cvSave(false); stTell(null, null); }
    });
  }
  // the database read as it stands now, with the journal of now: what another tab kept while this one waited is never written over by what stood here at the start (step HF10). Read again
  // where another tab kept something meanwhile -> { db, all (null: it could not be read), jour }
  function cvName(k) { try { return cvGet0.call(localStorage, k); } catch (e) { return null; } }
  function cvFresh(db, n) { var m = cvName(CV_MARK); return cvAll(db).then(function (all) { return all && cvName(CV_MARK) !== m && !(n > 5) ? cvFresh(db, (n || 0) + 1) : { db: db, all: all, jour: cvName(CV_JOUR) }; }); }
  // at the start: where the presentation is, and the first page drawn only once it has been read (`cvReady`)
  (function cvBoot() {
    if (FILE || !cvSeam) return;
    var idb = null; try { idb = window.indexedDB || null; } catch (e) { idb = null; }
    if (!idb) return;                                                  // no database: as before, the whole under its name
    var L = null, M = null; try { L = cvGet0.call(localStorage, CV_KEY); M = cvGet0.call(localStorage, CV_MARK); } catch (e) { return; }
    var opened = cvOpen();
    if (L == null && M) {                                              // the database holds it: read before the first page
      cvMode = "wait"; cvDoc = { v: 1, slides: {} }; var inNow; cvIn = new Promise(function (ok) { inNow = ok; });
      cvReady = new Promise(function (ok) {
        var T = [setTimeout(cvHold, 1000), setTimeout(function () { open("off"); }, 15000)];
        function open(mode) { cvMode = mode; T.forEach(clearTimeout); if (cvCover) { cvCover.remove(); cvCover = null; } if (mode === "off") { pgList().forEach(function (p) { cvStood[p.id] = 1; }); setTimeout(slAsk, 600); } ok(); }
        opened.then(function (db) { return db ? cvFresh(db) : null; }).then(function (r) {
          if (!r || !r.all) { if (cvMode === "wait") open(slideList.length ? "off" : "ls"); return; }      // refused: a browser that lists no slide has nothing to lose, and opens as one without a database
          var late = cvMode === "off"; cvDb = r.db; cvDoc = cvFrom(r.all, r.jour); cvMode = "db"; cvSeen = false; cvNew(); cvSave(false); cvSweep(); inNow(); open("db");
          // after the app has opened without them: taken in by themselves, and what shows is drawn again (`cvLand`)
          if (late) slBoot().then(function () { PORTAL.said.say("Your slides have been read.", { undo: false }); cvMem = {}; stTell(null, null); cvLand(); });
        });
      });
      return;
    }
    // read now from its name (or nothing), as before: carried into the database once it has opened, the journal laid over
    opened.then(function (db) {
      if (!db || cvMode !== "ls") return;
      // another tab has filled the database while this one waited: what stands there, and what was made here laid with it by the one rule
      if (cvName(CV_MARK) !== M && PORTAL.join) return cvFresh(db).then(function (r) {
        if (!r.all || cvMode !== "ls") return; var mine = cvRead().slides, was = cvParse(L).slides; cvDb = db; cvDoc = cvFrom(r.all, r.jour);
        Object.keys(mine).concat(Object.keys(was)).forEach(function (id) { var v = PORTAL.join.three(was[id], mine[id], cvDoc.slides[id]); if (v === undefined) delete cvDoc.slides[id]; else cvDoc.slides[id] = v; });
        cvMode = "db"; cvSeen = cvSeam; cvNew(); cvCarried = true; cvSave(false); if (!cvPend) cvDone(false); cvMem = {}; stTell(null, null); cvLand();
      });
      cvDb = db; var d = cvRead(), J = cvName(CV_JOUR);
      if (J) { var lay = cvFrom({ slides: {}, pics: {} }, J); Object.keys(lay.slides).forEach(function (id) { d.slides[id] = lay.slides[id]; }); try { var JJ = JSON.parse(J); Object.keys(JJ.s || {}).forEach(function (id) { if (JJ.s[id] == null) delete d.slides[id]; }); } catch (e) {} }
      cvMode = "db"; cvSeen = cvSeam; cvNew(); cvSave(true);
      cvSelfDo(function () { localStorage.removeItem(CV_JOUR); });
    });
  })();
  // what the KPI engine kept for a slide (its arrangement), as it stands now; undefined when it kept nothing. A downloaded file's is
  // read once; this browser's again only when it changed (its stamps with it)
  function slOld(id) {
    var k = "slide-" + id;
    if (FILE) { if (!oldAll) { var kp = (blockOf("fp-data") || {}).kpis; oldAll = kp && typeof kp === "object" ? kp : {}; } }
    else {
      var raw = null; try { raw = localStorage.getItem("portal.widgets"); } catch (e) {}
      if (raw !== oldRaw || !oldAll) { oldRaw = raw; oldStamp = {}; try { oldAll = JSON.parse(raw || "{}") || {}; } catch (e) { oldAll = {}; } }
    }
    var r = oldAll && typeof oldAll === "object" ? oldAll[k] : undefined; return r && typeof r === "object" ? r : undefined;
  }
  function slStamp(id, rec) { return oldStamp[id] || (oldStamp[id] = PORTAL.canvas.stamp(rec)); }
  // a thing of a slide that leads somewhere (a page, or a saved view) leads there where the slide is read: a click, or Enter (a slide
  // of one's own: views/lib/slide.js; a page laid out as a slide: present.js). `list`: the objects drawn into `layer`
  // where a thing leads, followed (a link; a click that goes to a page or a slide, plan step S14c): a saved view opens with its state, a page
  // or a slide by its address (while presenting, the presentation's own rule takes it: out of the presentation and back) -> whether it went
  function slFollow(to) {
    var SH = PORTAL.shell, bm = /^bm-/.test(to || "") && SH.bookmarks ? SH.bookmarks.list().filter(function (b) { return "bm-" + b.id === to; })[0] : null;
    if (bm) { SH.bookmarks.go(bm.id); return true; }
    if (!to || !SH.routes[to]) { SH.say("That page is not here."); return false; }
    location.hash = "#" + to; return true;
  }
  function slLinks(layer, list) {
    var SH = PORTAL.shell;
    (list || []).forEach(function (q) {
      if (!q.to || q.of === "theme" || q.on) return; var n = layer.querySelector('[data-cv="' + q.id + '"]'); if (!n) return;      // a thing that acts on a click is that click's (step S14c, decision 614)
      var bm = /^bm-/.test(q.to) && SH.bookmarks ? SH.bookmarks.list().filter(function (b) { return "bm-" + b.id === q.to; })[0] : null;
      if (!bm && !SH.routes[q.to]) { n.title = "A page that is not here"; return; }
      n.setAttribute("role", "link"); n.tabIndex = 0; n.classList.add("slv-to"); var said = "Open " + (bm ? bm.name : SH.title(q.to)); n.title = said;
      // the pill a carried component says under its words ("Open <page>", frozen at the carry by the same name: decision 246) is the
      // app's own frame round a name: it speaks the language in use, as the board's pill did (the slide's words stay translate="no")
      var gs = q.k === "text" ? n.querySelectorAll('p[data-r="go"] .cv-go > span') : [], g = gs[gs.length - 1];
      if (g && g.textContent === said && SH.lang && SH.lang.t) g.textContent = SH.lang.t(said);
      var go = function (e) { e.preventDefault(); e.stopPropagation(); slFollow(q.to); };
      n.addEventListener("click", go); n.addEventListener("keydown", function (e) { if (e.key === "Enter") go(e); });
    });
  }
  // the words a link says when it leads to a page or a saved view and says nothing of its own: that page's name, or that view's
  function slToName(to) {
    var bm = /^bm-/.test(to) && PORTAL.shell.bookmarks ? PORTAL.shell.bookmarks.list().filter(function (b) { return "bm-" + b.id === to; })[0] : null;
    if (bm || ROUTES[to]) return bm ? bm.name : PORTAL.shell.title(to);
    // a slide made long ago is carried as the app opens, before a dashboard's page has its address (its record is still being read): its name is its line's in
    // the list of pages (step HF10, F559; without it the words were left out for good). A data source by itself has no dashboard
    var pg = !FILE && /^page-/.test(to) ? pgList().filter(function (p) { return "page-" + p.id === to && !PORTAL.sources.alone(p); })[0] : null;
    return pg ? String(pg.title) : "";
  }
  // the words "Open <dashboard>" that slides carried before step HF10 lost, given back from their link (templates/oldlinks.js, which comes after the shell): each
  // such slide is looked at once, its id kept (`portal.open-line`), so words taken off by hand stay away and an old slide a backup brings is looked at too.
  // Not while the slides have not answered, nor under an editing screen: asked again the next time
  function slSaid() {
    var KEY = "portal.open-line", seen = []; try { seen = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return; }
    if (FILE || viewer() || !slRead() || !Array.isArray(seen)) return;
    // the trail drops its oldest lines first: where it holds the carry of a slide, or a change of it since, it holds all that came after
    var line = function (id, re) { return trails.some(function (t) { return t.page === "slide-" + id && re.test(t.what); }); }, was0 = /^Slide carried/, hand = /^(Slide changed|Put on a slide)/;
    var L = slideList.filter(function (s) { return seen.indexOf(s.id) < 0 && (!s.when || s.when < "2026-12-12" || line(s.id, was0)); }).map(function (s) { return s.id; });
    if (L.length) PORTAL.late.of("shell-deckin").then(function () {
      var ed = PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current(), sl = cvRead().slides, was = {}; if (ed) return;
      var got = PORTAL.oldLinks.back(L.filter(function (id) { return !line(id, hand); }), sl, slToName, function (id) { return line(id, was0) ? null : PORTAL.canvas.mainOf(slWear(slGet(id)).doc); }), ids = Object.keys(got);
      ids.forEach(function (id) { was[id] = sl[id]; sl[id] = got[id]; delete cvMem[id]; });
      if (ids.length && !cvKeep()) { ids.forEach(function (id) { sl[id] = was[id]; }); return; }      // no room: as it was
      try { localStorage.setItem(KEY, JSON.stringify(seen.concat(L))); } catch (e) {}
      if (ids.length && begun) { stTell(null, null); route(); }
    });
  }
  // the theme a slide wears: { key: "def" | "std" | "none" | a theme's id, doc (its canvases and the files they name), files, colours,
  // same: whether it is the theme the presentation's frame wears (the default's) }. Another theme's files are read before the first page
  // is drawn (slWearIn); one removed since is the default's
  var slThemes = {}, slDataRaw = null, slDataObj = {}, slStd = null, slNone = null;
  function slData() {                                                // the slides' block (sl-data, written by applyTheme), read again only when it changed
    var n = document.getElementById("sl-data"), t = n ? n.textContent : "";
    if (t !== slDataRaw) { slDataRaw = t; try { slDataObj = JSON.parse(t) || {}; } catch (e) { slDataObj = {}; } }
    return slDataObj;
  }
  function slWear(id) {
    var s = typeof id === "object" ? id : slGet(id), t = s && s.theme || "", st = !FILE && CO ? thRead() : { def: TH_STD, list: [] }, sl = slData();
    if (!sl._w) { var dd = sl.theme && sl.theme.main ? sl.theme : null; sl._w = { key: "def", doc: dd, colours: sl.colours || PORTAL.canvas.worn(), same: true, files: dd ? dd.files : {} }; }
    var def = sl._w;
    if (t === "none") { slNone = slNone || PORTAL.canvas.scratch(); return { key: "none", doc: slNone, files: {}, colours: def.colours, same: false }; }
    if (FILE) { var ft = t ? slFileThemes()[t] : null; return ft ? { key: t, doc: ft.doc, files: ft.doc.files || {}, colours: ft.colours || def.colours, same: false } : def; }      // the themes the file carries (plan step S10b)
    if (!t || t === st.def) return def;
    if (t === TH_STD) { slStd = slStd || PORTAL.canvas.house(); return { key: "std", doc: slStd, files: {}, colours: def.colours, same: st.def === TH_STD }; }
    var e = thOf(st, t); if (!e) return def;
    if (IN && !recIs("theme:" + t)) { slMiss[t] = 1; if (begun && !ONEREC["theme:" + t]) slThIn(t); }      // drawn without its files, and again with them once they come
    var co = JSON.stringify(e.co || {}), w = slThemes[t];
    if (!w || w.co !== co) { var rec = w ? w.rec : {}; w = slThemes[t] = { co: co, rec: rec, doc: wornOf(e.co || {}, rec) || PORTAL.canvas.house(), colours: CO.merged(e.co || {}).colours }; }      // its values changed since: worn again with the files read before
    return { key: t, doc: w.doc, files: w.doc.files || {}, colours: w.colours, same: false };
  }
  // the themes a downloaded file carries for its slides (`themes` in fp-data, plan step S10b): each worn as it was when the file was written,
  // cleaned by the canvas's own rule as it is read; Standard by its key alone (the house's, which every copy holds)
  var slFT = null;
  function slFileThemes() {
    if (slFT) return slFT;
    slFT = {}; var all = (blockOf("fp-data") || {}).themes, C = PORTAL.canvas, pic = function (v) { return coSrc({ src: v }); };
    Object.keys(all && typeof all === "object" && !Array.isArray(all) ? all : {}).slice(0, 24).forEach(function (k) {
      var e = all[k]; if (!e || typeof e !== "object" || !/^(std|t[a-z0-9]{1,40})$/.test(k)) return;
      var cols = null, doc = null;                                    // its colours as worn (the brand's shades worked out when the file was written: a file has no rule for them)
      if (e.colours && typeof e.colours === "object") Object.keys(e.colours).slice(0, 12).forEach(function (n) { if (/^[a-zA-Z]{1,16}$/.test(n) && /^#[0-9a-fA-F]{6}$/.test(String(e.colours[n]))) (cols = cols || {})[n] = e.colours[n]; });
      if (k === "std") doc = Object.assign(C.house(), { files: {} });
      else if (e.doc && typeof e.doc === "object") {
        var cv = C.clean({ v: 2, look: e.doc.look, main: e.doc.main }, "theme"), f = e.doc.files || {};
        if (!cv || !cv.main) return;
        doc = { v: 2, main: cv.main, files: { logos: (Array.isArray(f.logos) ? f.logos : []).slice(0, 8).map(pic), spics: (Array.isArray(f.spics) ? f.spics : []).slice(0, 8).map(pic) } };
        if (cv.look) doc.look = cv.look;
        if (pic(f.gpic)) { doc.files.gpic = f.gpic; doc.files.gsize = { w: +(f.gsize || {}).w || 1600, h: +(f.gsize || {}).h || 900 }; }
      }
      if (doc) slFT[k] = { doc: doc, colours: cols, dwear: e.dwear && typeof e.dwear === "object" && !Array.isArray(e.dwear) && e.dwear.colours && typeof e.dwear.colours === "object" && !Array.isArray(e.dwear.colours) ? e.dwear : null };      // `dwear`: values PORTAL.dlook.of reads and cleans (step DT3)
    });
    return slFT;
  }
  // what a downloaded file carries of the slides of one's own (plan step S10b): each one's canvas whole (its pictures too: a file has no
  // record to carry them from) and the themes they wear other than the default (the default is the slides' own block, sl-data, which
  // a file carries): a theme's main page and look as worn, with the files they name, and its colours; Standard by its key. A file reads its
  // slides from them (cvRead, slWear) and carries nothing else of them (no `slide-<id>` in `kpis`)
  // `keys`: the design themes dashboards wear (plan step U8), carried by their own key, the default theme's too (a file has no list of
  // themes to tell which was the default), so a file's dashboard wears what it wore
  function slFiles(keys) {
    if (!PORTAL.canvas) return null;
    var out = { canvas: { v: 1, slides: {} }, themes: {} };
    function worn(w) {
      if (w.same || w.key === "def" || w.key === "none" || out.themes[w.key]) return;
      var fl = Object.assign({}, w.doc.files || {}); delete fl.logo;      // the company's logo is the file's own (fp-data's `logo`), never once more per theme
      out.themes[w.key] = w.key === "std" ? { colours: w.colours } : { doc: { main: w.doc.main, look: w.doc.look, files: fl }, colours: w.colours };
    }
    slideList.forEach(function (s) {
      var c = slCanvas(s.id), o = { objs: c.objs || [] };
      if (c.own) o.own = c.own; if (c.bg) o.bg = c.bg; if (c.pic) o.pic = c.pic; if (c.looks) o.looks = c.looks; if (c.pf) o.pf = c.pf; if (c.wx) o.wx = 1;      // its looks go with it (step L3)
      out.canvas.slides[s.id] = o; worn(slWear(s));
    });
    (Array.isArray(keys) ? keys : []).forEach(function (k) {
      if (!/^(std|t[a-z0-9]{1,40})$/.test(k) || !slHas(k)) return;
      if (!out.themes[k]) {
        var w = slWear({ theme: k }); if (!w || w.key === "none") return;
        var fl = Object.assign({}, w.doc.files || {}); delete fl.logo;
        out.themes[k] = k === "std" ? { colours: w.colours } : { doc: { main: w.doc.main, look: w.doc.look, files: fl }, colours: w.colours };
      }
      // what a dashboard wears of it (step DT3: its sections Dashboards and Data, worked out when the file is written, as its colours are)
      var dw = k === TH_STD ? null : slDash(k); if (dw) out.themes[k].dwear = dw;
    });
    if (!Object.keys(out.canvas.slides).length && !Object.keys(out.themes).length) return null;
    if (!Object.keys(out.themes).length) delete out.themes;
    Object.keys(out.canvas.slides).forEach(function (k) { var c = out.canvas.slides[k]; c.objs = farAverages(farStill(c.objs)).map(PORTAL.farTitled || function (q) { return q; }); }); return out;      // (a title the app made as it reads now, step R-Behind: a file knows no earlier name of a column)
  }
  // a design theme's files taken in as its slides wear them; one not read yet keeps what was read of it before, else stands without them until it comes, and what shows is then
  // drawn again (`cvLand`: never over a hand). `slThDue`: its reading where it has not been read (null: nothing to wait for)
  function slThIn(t, again) {
    return recRead("theme:" + t, function (rec, was) {
      var e = thOf(thRead(), t), v = e && e.co || {}; rec = rec || {}; slThemes[t] = { co: JSON.stringify(v), rec: rec, doc: wornOf(v, rec) || PORTAL.canvas.house(), colours: CO.merged(v).colours };
      if (!was && slMiss[t]) { delete slMiss[t]; cvMem = {}; dkFill(); if (begun) { stTell(null, null); setTimeout(cvLand, 0); } }
    }, again);
  }
  var slMiss = {};                                                   // the themes something was drawn in before their files were here
  function slThDue(t) { if (FILE || !CO || !IN || !/^t[a-z0-9]{7}$/.test(t || "") || recIs("theme:" + t)) return null; var st = thRead(); return t !== st.def && thOf(st, t) ? slThIn(t) : null; }
  function slWearIn() {                                              // the themes slides wear, other than the default: their files too, before the first page
    if (FILE || !CO || !IN) return Promise.resolve();
    var st = thRead(), want = {};
    slideList.forEach(function (s) { if (/^t[a-z0-9]{7}$/.test(s.theme || "") && s.theme !== st.def && thOf(st, s.theme)) want[s.theme] = 1; });
    decks.forEach(function (d) { DK_ENDS.forEach(function (w) { var t = d[w] && d[w].th; if (/^t[a-z0-9]{7}$/.test(t || "") && t !== st.def && thOf(st, t)) want[t] = 1; }); });      // and those the presentations' own covers and closings were copied from (plan step S12d)
    return Promise.all(Object.keys(want).map(function (t) { return slThIn(t); }));
  }
  // a slide's canvas: { objs, own?, bg?, pic? }. Where the engine still kept a record for it (a slide made before the canvas, or one given
  // something by the old board), carried from it (the same record always gives the same objects, in the Main of the theme it wears): kept
  // whole and the record removed (decision 650); a canvas carried before plan step D3 without the record's pictures (it holds the stamp
  // of that record, `of`) is carried again whole. A write the browser refuses, or a tab that could not become a slide of its own, keeps
  // the record (the canvas with its stamp, so it is carried again, never joined), and this visit draws the carry (cvMem).
  // In a downloaded file, carried from what the file carries, once
  function slCanvas(id, split) {
    var s = slGet(id); if (!s || !PORTAL.canvas) return { objs: [] };
    var doc = cvRead(), cur = doc.slides[id] || null, rec = slOld(id);
    if (rec === undefined || (!FILE && !slRead())) return cur || { objs: [] };      // (nothing is carried onto slides not read yet)
    if (cur && !cur.of && !FILE) return slJoin(s, cur, rec);
    var st = slStamp(id, rec), wd = slWear(s).doc, m = cvMem[id];
    if (m && m.st === st && m.raw === cvRaw && m.d === wd) return m.c;
    var r = PORTAL.canvas.carry.slide(rec, { theme: wd, name: slToName });
    if (r.tabs.length && !FILE && slSplit(s, r.tabs)) return slCanvas(id, true);      // its other tabs are slides of their own now: carried again without them
    var c = { objs: r.objs }; if (cur && cur.own) c.own = cur.own; if (cur && cur.bg) c.bg = cur.bg; if (cur && cur.pic) c.pic = cur.pic;
    if (!FILE) {
      // the record goes only once all of it stands somewhere: a tab that could not become a slide of its own (no room) keeps it, and the
      // canvas then keeps the record's stamp (`of`), so the slide is carried again next time, never joined to what was carried
      var had = !!cur, done = !r.tabs.length;
      if (!done) c.of = st;
      doc.slides[id] = c;
      if (cvKeep()) {
        if (done && !slStore(function (all) { delete all["slide-" + id]; })) { done = false; c.of = st; cvKeep(); }      // the record could not go: carried again next time
        if (done) delete cvMem[id]; else cvMem[id] = { st: st, raw: cvRaw, d: wd, c: c };
      } else { if (had) doc.slides[id] = cur; else delete doc.slides[id]; cvMem[id] = { st: st, raw: cvRaw, d: wd, c: c }; }      // no room: the record stays, carried again next time
    } else cvMem[id] = { st: st, raw: cvRaw, d: wd, c: c };
    if (!cur && (!split || r.views.length)) wrote("Slide carried to the canvas: " + slName(s) + (r.views.length ? " (its starred view; also kept: " + r.views.join(", ") + ")" : ""), "slide-" + id);      // its tabs said already when they became slides
    return c;
  }
  // a slide the editing screen kept (its canvas is all it is: no stamp of a record it was carried from; plan step S11) that was given
  // something afterwards by a way that wrote the engine's record (the old board and Put on a slide before plan step S15, kept in this
  // browser, a backup or a workspace made then; nothing writes one since): what was put joins what stands on the slide, by the canvas's
  // own rule, in the room left under it (else over its lower third, said), and the record goes once the canvas is kept. A write the
  // browser refuses keeps both for this visit and is tried again next time
  function slJoin(s, cur, rec) {
    var C = PORTAL.canvas, k = "slide-" + s.id, wd = slWear(s).doc, rm = C.room(cur.objs, wd), r = C.carry.slide(rec, { theme: wd, name: slToName, area: rm.area }), used = {};
    (cur.objs || []).forEach(function (q) { used[q.id] = 1; });
    var add = r.objs.map(function (q) { while (used[q.id]) q.id = C.id(); used[q.id] = 1; return q; });
    if (!add.length) { slStore(function (all) { delete all[k]; }); return cur; }
    var next = { objs: (cur.objs || []).concat(add).slice(0, C.LIMITS.objs) }; if (cur.own) next.own = cur.own; if (cur.bg) next.bg = cur.bg; if (cur.pic) next.pic = cur.pic; if (cur.looks) next.looks = cur.looks; if (cur.pf) next.pf = cur.pf; if (cur.wx) next.wx = 1;
    var doc = cvRead(); doc.slides[s.id] = next;
    if (!cvKeep()) { doc.slides[s.id] = cur; return next; }
    if (!slStore(function (all) { delete all[k]; })) { doc.slides[s.id] = cur; cvKeep(); return next; }      // the record could not go: the slide stays as it was kept, joined for this visit, tried again next time
    delete cvMem[s.id];
    wrote("Put on a slide: " + slName(s), k);
    if (rm.over) setTimeout(function () { say("What was put on the slide lies over what stood there: the slide had no room left."); }, 600);
    return next;
  }
  // a slide kept from its editing screen (templates/editor.js, slide mode; plan step S11): its line (its title, its subtitle, the theme it
  // wears) and its canvas whole (its own things with their pictures, what it changes of its theme's parts, its ground and its ground's picture), cleaned by the
  // canvas's own rule. The canvas is written first; once it is kept, what the KPI engine kept for the slide (the record it was carried
  // from, decision 240) is removed: the canvas is then all the slide is. A write the browser refuses changes nothing and is said there.
  function slEdKeep(id, v) {
    var s = slGet(id), C = PORTAL.canvas; if (!s || !C || FILE || viewer()) return false; if (!slRead()) throw new Error(SL_WHY);
    v = v || {}; var one = { objs: Array.isArray(v.objs) ? v.objs : [] }; if (v.own) one.own = v.own; if (v.bg) one.bg = v.bg; if (v.pic) one.pic = v.pic; if (v.looks) one.looks = v.looks; if (v.pf) one.pf = v.pf; if (v.wx) one.wx = 1;
    if ((cvRead().slides[id] || {}).pg) one.pg = 1;                    // made of a delivered page: it goes on holding what the page held
    var c = (C.clean({ v: 1, slides: { x000: one } }, "slide") || { slides: {} }).slides.x000; if (!c) throw new Error("This slide could not be read.");
    var doc = cvRead(), had = Object.prototype.hasOwnProperty.call(doc.slides, id), was = doc.slides[id]; doc.slides[id] = c;
    try { cvPut(); } catch (e) { if (had) doc.slides[id] = was; else delete doc.slides[id]; throw new Error("This browser has no room left to keep the slide."); }
    delete cvMem[id];
    if (slOld(id) !== undefined) slStore(function (all) { delete all["slide-" + id]; });
    try { slStandSync(id, c); } catch (e) {}                          // a controller that stands on several slides: its values as they are kept here, on each (plan step CT1)
    var title = String(v.title == null ? s.title : v.title).replace(/\s+/g, " ").trim().slice(0, SL_TITLE), lead = String(v.lead == null ? s.lead : v.lead).replace(/\s+/g, " ").trim().slice(0, 160);
    var th = v.theme === undefined ? s.theme || "" : v.theme === "std" || v.theme === "none" || /^t[a-z0-9]{7}$/.test(v.theme || "") ? v.theme : "";
    if (title !== s.title || lead !== s.lead || th !== (s.theme || "")) {
      s.title = title; s.lead = lead; if (th) s.theme = th; else delete s.theme;
      slKeep(); slRoute(s); var dk = dkOf(id); if (dk) dkTrail(dk);
    }
    wrote("Slide changed: " + slName(s), "slide-" + id);
    return true;
  }
  // "Apply to all slides" (round step R3; the owner's observation 47: "when I apply changes at slide level like background or change a
  // theme, I need [an] option ... to apply for all slides"): one setting of a slide given to every other content slide of the presentation
  // it stands in (never its own cover or closing page), as one step of the page of slides' Undo. `what`: "theme" (each slide wears this
  // slide's theme; what stands on it is moved into the new theme's place for content), "ground" (its background colour and picture, with
  // the picture's fit and transparency), "move" (its transition, direction and speed) or "parts" (what it changes of its theme's parts, on
  // every slide that wears the same theme). Returns how many slides took it (0: none needed it); a slide in no presentation: -1
  // One controller on several slides (plan step CT1; the owner's observation 239, "A row in its card": "Stands on: This slide / These
  // slides…; choosing slides shows it on each, one position shared"). The rules are PORTAL.dctl's (`bond`, `standPut`, `standDrop`,
  // `standSync`): the controller itself is put on, or taken off, another slide of the same presentation, one step of the presentation's
  // Undo (as Apply to all slides); a change of its values on one slide is written to the others as that slide is kept.
  //   slStandOn(id, cid) -> { can: "" or why not, slides: [{ id, n, name, on, here }] } the presentation's slides and where it stands
  //   slStand(id, cid, x, on) -> "" done, or why not in words
  // asked at every painting of the controller's card: answered from memory until something of the canvases, of the presentation's
  // slides or of their titles is kept again (the deep review's point 9: never the whole kept presentation read at every change);
  // worked out, the kept canvases are read once, not once a slide
  var standMemo = { k: "", v: null };
  function slStandOn(id, cid) {
    var dk = dkOf(id), D = PORTAL.dctl; if (!dk || !D || !PORTAL.canvas) return { can: "This slide stands in no presentation.", slides: [] };
    var key = id + "|" + cid + "|" + cvGen + "|" + dk.slides.map(function (x) { var s = slGet(x); return x + ":" + (s ? s.title || s.name || "" : ""); }).join("\u0001");
    if (standMemo.k === key) return standMemo.v;
    var doc = cvRead(), q = (((doc.slides[id] || {}).objs) || []).filter(function (o) { return o.id === cid; })[0], out;
    if (!q) out = { can: "This slide stands in no presentation.", slides: [] };
    else {
      var on = D.standOn(D.bond(q), dk.slides.map(function (x) { var c = doc.slides[x]; return { id: x, objs: c && (!c.of || x === id) ? c.objs || [] : x === id ? [] : (slCanvas(x).objs || []) }; }));
      out = { can: D.standCan(q), slides: dk.slides.filter(slGet).map(function (x, i) { return { id: x, n: i + 1, name: slGet(x).title || slGet(x).name || "", on: on.indexOf(x) >= 0, here: x === id }; }) };
    }
    standMemo = { k: key, v: out }; return out;
  }
  function slStand(id, cid, x, on) {
    var dk = dkOf(id), D = PORTAL.dctl, C = PORTAL.canvas; if (!dk || !D || !C || FILE || viewer() || x === id || dk.slides.indexOf(x) < 0 || !slGet(x)) return "This slide stands in no presentation.";
    var q = (((cvRead().slides[id] || {}).objs) || []).filter(function (o) { return o.id === cid; })[0]; if (!q) return "This is no controller.";
    var cur = JSON.parse(JSON.stringify(slCanvas(x) || { objs: [] })), r = on ? D.standPut(cur.objs || [], q, C.id()) : { objs: D.standDrop(cur.objs || [], D.bond(q)), why: "" };
    if (r.why) return r.why;
    cur.objs = r.objs; var one = (C.clean({ v: 1, slides: { x000: cur } }, "slide") || { slides: {} }).slides.x000; if (!one) return "It could not be put there.";
    var said = on ? "The controller stands on one more slide" : "The controller was taken off a slide";
    histDo("deck-" + dk.id, [x], function () { var doc = cvRead(); doc.slides[x] = one; delete cvMem[x]; cvKeep(); dkTrail(dk); return { edits: [x] }; }, said);
    wrote(said + ": " + dk.title, "deck-" + dk.id);
    return "";
  }
  function slStandSync(id, c) {
    var D = PORTAL.dctl, C = PORTAL.canvas, dk = D && C && c && Array.isArray(c.objs) && c.objs.some(function (q) { return q && q.k === "ctl"; }) ? dkOf(id) : null; if (!dk || dk.slides.length < 2) return 0;
    var doc = cvRead(), n = 0;
    c.objs.forEach(function (q) {
      if (!q || q.k !== "ctl" || D.standCan(q)) return;
      dk.slides.forEach(function (x) {
        var o = x !== id ? doc.slides[x] : null; if (!o || !Array.isArray(o.objs)) return; var r = D.standSync(o.objs, q); if (!r.n) return;
        var cp = JSON.parse(JSON.stringify(o)); cp.objs = r.objs; var one = (C.clean({ v: 1, slides: { x000: cp } }, "slide") || { slides: {} }).slides.x000; if (one) { if (o.of) one.of = o.of; doc.slides[x] = one; delete cvMem[x]; n++; }
      });
    });
    if (n) cvKeep();
    return n;
  }
  function slApply(id, what) {
    var dk = dkOf(id), s0 = slGet(id), C = PORTAL.canvas; if (!dk || !s0 || !C || FILE || viewer() || !slAsk()) return -1;
    var doc = cvRead(), src = doc.slides[id] || { objs: [] }, L = lookApi(), k0 = "slide-" + id, tr = L && L.trans ? L.trans(k0) : null, each = tr && tr.own ? { m: tr.m, d: tr.d || "", s: tr.s || 0 } : null;
    var wk = slWear(s0).key, th = s0.theme || "", J = function (x) { return JSON.stringify(x == null ? null : x); };
    var take = dk.slides.filter(function (x) {
      var t = slGet(x); if (x === id || !t) return false; var c = doc.slides[x] || {};
      if (what === "theme") return (t.theme || "") !== th;
      if (what === "ground") return J(c.bg) !== J(src.bg) || J(c.pic) !== J(src.pic);
      if (what === "parts") return slWear(t).key === wk && J(c.own) !== J(src.own);
      if (what === "move") { var t2 = L && L.trans ? L.trans("slide-" + x) : null, e2 = t2 && t2.own ? { m: t2.m, d: t2.d || "", s: t2.s || 0 } : null; return J(e2) !== J(each); }
      return false;
    });
    if (!take.length) return 0;
    var said = take.length === 1 ? "Applied to 1 slide" : "Applied to " + take.length + " slides";
    histDo("deck-" + dk.id, take, function () {
      take.forEach(function (x) {
        var t = slGet(x), c = JSON.parse(JSON.stringify(doc.slides[x] || { objs: [] }));
        if (what === "ground") { if (src.bg) c.bg = src.bg; else delete c.bg; if (src.pic) c.pic = JSON.parse(JSON.stringify(src.pic)); else delete c.pic; }
        else if (what === "parts") { if (src.own) c.own = JSON.parse(JSON.stringify(src.own)); else delete c.own; }
        else if (what === "theme") {
          var from = C.mainOf(slWear(t).doc); if (th) t.theme = th; else delete t.theme;
          var wd = slWear(t).doc; c.objs = C.rehome(c.objs || [], from, C.mainOf(wd), C.size(C.look(wd))); delete c.own;      // its own things kept, in the new theme's place for content; the old theme's parts as the new theme has them
          slRoute(t);
        }
        else if (what === "move") { if (L && L.setEach) L.setEach("slide-" + x, each); return; }
        var one = (C.clean({ v: 1, slides: { x000: c } }, "slide") || { slides: {} }).slides.x000; if (one) { doc.slides[x] = one; delete cvMem[x]; }
      });
      if (what === "theme") slKeep(); if (what !== "move") cvKeep(); dkTrail(dk);
      return { edits: take };
    }, said);
    wrote(said + ": " + dk.title, "deck-" + dk.id);
    return take.length;
  }
  // a slide named in its Slide panel (round step R2, the owner's observation 48: "the one place a slide is named"); emptied, it is named
  // by its place again ("Slide 3")
  function slRename(id, name) {
    var s = slGet(id); if (!s || FILE || viewer() || !slAsk()) return false;
    var v = String(name == null ? "" : name).replace(/\s+/g, " ").trim().slice(0, 80);
    if (label("slide-" + id, "title", "")) { LABELS.set("slide-" + id, "title", ""); LABELS.save(); }      // a name the show's list once kept beside the slide's own goes: the slide has one name (step FX11)
    if (v === s.name) return true;
    s.name = v; if (!slKeep()) return false; slRoute(s); var dk = dkOf(id); if (dk) dkTrail(dk);
    wrote(v ? "Slide named: " + v : "Slide named by its place again", "slide-" + id); histTell(); return true;
  }
  // the theme a slide would wear, with its files read (a theme no slide wore yet has none in memory): for the editing screen, where a
  // slide is given a theme; and every theme a slide can be given, each as its slides would wear it (its cards): Standard, then the
  // user's own, the default marked
  function slWearOf(key) {
    var st = !FILE && CO ? thRead() : { def: TH_STD, list: [] };
    if (!key || key === "none" || key === TH_STD || key === st.def || FILE || !IN || !thOf(st, key)) return Promise.resolve(slWear({ theme: key || "" }));
    return slThIn(key, true).then(function () { return slWear({ theme: key }); });
  }
  // whether a dashboard may wear the theme of this key (plan step U8): Standard, a design theme the app holds, or one a file carries;
  // a theme removed since is none, and the dashboard wears the house theme again
  function slHas(key) {
    if (key === TH_STD) return true; if (!/^t[a-z0-9]{1,40}$/.test(String(key || ""))) return false;
    if (FILE) return !!slFileThemes()[key];
    return !!(CO && thOf(thRead(), key));
  }
  // what a dashboard wears of the theme of this key (step DT3 of docs/briefs/DT.md): its sections Dashboards and Data, each following
  // the theme's Basics or setting its own, by the one rule PORTAL.dlook.wear, from what its slides wear and the theme's own values (the
  // default's are the ones in force). The built-in look and a theme a file carries hold no sections: as their slides
  function slDash(key) {
    var DLK = PORTAL.dlook, w = slWear({ theme: key }); if (!DLK || !w || !w.colours) return null;
    if (FILE) { var ft = slFileThemes()[key]; if (ft && ft.dwear) return ft.dwear; }      // a file of the whole portal carries it as it was worn
    var st = !FILE && CO ? thRead() : null, e = st && key !== TH_STD ? thOf(st, key) : null, v = !e ? null : key === st.def ? CO.own() || {} : e.co || {};
    return DLK.wear({ colours: w.colours, look: w.doc && w.doc.look || {} }, v, { shades: CO ? CO.colours : null });
  }
  function slThemeCards() {
    var st = !FILE && CO ? thRead() : { def: TH_STD, list: [] }, list = [{ key: TH_STD, name: "Standard", std: true }].concat(st.list.map(function (e) { return { key: e.id, name: e.name }; }));
    return Promise.all(list.map(function (t) { return slWearOf(t.key).then(function (w) { return { key: t.key, name: t.name, std: !!t.std, def: t.key === st.def, wear: w }; }); }));
  }
  // where a slide's editing screen leads when it is done: the section the slide stands in, else the documents
  function slUp(id) { var tr = (ROUTES["slide-" + id] || { trail: [] }).trail, up = tr.filter(function (c) { return !/^slide-/.test(c[0]); })[0]; return up ? up[0] : "home"; }
  // a slide's small drawing (a tile of the home, a presentation's strip of slides): its canvas in the theme it wears, without its page
  // number (where it stands in a presentation says that), drawn as the theme's list draws a theme (PORTAL.canvas.mini: charts as their
  // form's drawing, drawn once in view; `o.live`: its charts as they really look, `slSmall`); null when there is nothing to draw it with
  function slMini(id, width, o) {
    var s = slGet(id); if (!s || !PORTAL.canvas) return null;
    if (!slRead()) { var z = PORTAL.canvas.size(PORTAL.canvas.look(slWear(s).doc)), wt = el("div", { class: "cv-mini sl-wait", text: PORTAL.shell.lang.t("Not read") }); wt.style.cssText = "display:grid;place-items:center;aspect-ratio:" + z.w + " / " + z.h + ";width:" + (o && o.fluid ? "100%" : (+width || 144) + "px"); return wt; }      // never drawn as if nothing stood on it
    var c = slCanvas(id), w = slWear(s), own = Object.assign({}, c.own || {}, { num: { hide: 1 } });
    if (o && o.live) o = Object.assign({}, o, { chart: slSmall(id) });
    if (!(o && o.ground) && (c.bg || !w.same)) o = Object.assign({}, o, { own: true });      // on the ground it brings into the show (`_cvGround`): its own colour, or that of a theme the presentation does not wear (F248)
    return PORTAL.canvas.mini({ theme: w.doc, slide: { title: s.title, lead: s.lead, objs: farStill(c.objs), own: own, bg: o && o.ground || c.bg, pic: o && o.ground ? null : c.pic }, colours: w.colours, files: w.files }, width, o);      // `o.ground`: the ground the show gives it (the presenter's window)
  }
  // its live charts in such a drawing (`mini`'s `chart`), for every place that shows a slide small as it really looks (the New screen, the
  // presenter's window): -> put(q, hold): the chart `q` drawn by its page into `hold`, under the filters the slide keeps, fitted to its place, and
  // again as its figures come in. One set of views for the slide's charts together, as on the slide
  // a chart's own colours in a small drawing of its slide, as the slide itself gives them (PORTAL.canvas.boxStyle: its marks', and those of the members it does not light): a file's
  // chart wears its file's (step OP1; in the presenter's small slides too, point F720)
  function slInks(id) {
    var C = PORTAL.canvas, pal = null; function ink(c) { return C.ink(c, pal = pal || C.palette(slWear(slGet(id) || { theme: "" }).colours)) || ""; }
    return function (q, at) {
      var f = q.f || {}, own = f.acc ? ink(f.acc) : "", oth = f.acc || f.oth || f.oa != null ? ink(f.oth || f.acc || "brand") : "", n = parseInt(oth.slice(1), 16);
      if (own) at.style.setProperty("--acc", own); if (/^#[0-9a-f]{6}$/i.test(oth)) at.style.setProperty("--wg-oth", "rgba(" + [n >> 16, n >> 8 & 255, n & 255].join(",") + "," + (100 - (f.oa != null ? f.oa : 55)) / 100 + ")");
    };
  }
  function slCharts(id, done) {                                       // `done(q, hold)`: told each time one was drawn
    var c = slCanvas(id) || {}, lens = {}, H = PORTAL.kpiHost, inks = slInks(id);
    if (H && H.slideFilt) H.slideFilt({ pf: function () { return c.pf || null; }, lenses: function () { return lens; }, objs: function () { return c.objs || []; }, draw: function () {}, pre: "sm-" }).start();
    if (PORTAL.chipf) PORTAL.chipf.lay(JSON.parse(JSON.stringify(c.objs || [])), lens, function () { return undefined; });
    return function put(q, hold) {
      inks(q, hold);
      var n = PORTAL.farNode ? PORTAL.farNode({ id: q.id, type: "far", from: q.from, std: q.std, kpi: q.kpi, name: q.name }, null, { lenses: lens, came: function () { put(q, hold); } }) : null;
      hold.textContent = ""; if (n) { n.classList.add("slv-tile"); hold.appendChild(n); } if (PORTAL.slideKit) PORTAL.slideKit.fit(hold); if (done) done(q, hold);
    };
  }
  // the live charts of a small slide in the strip, on the presentation's page and in the list while reading (step PS1; the point P19):
  // -> chart(q, ground), `mini`'s own. Each is drawn by its page in a task of its own once its slide has come into view, and what was
  // drawn is kept by what it is drawn from (the chart, its place, the slide's filters, the theme's colours, the face, its page's figures):
  // as long as none of these changes a copy stands there at once, so a strip painted anew draws nothing again
  var SM = { by: {}, order: [], line: [], on: false };
  function smNext() {
    if (SM.on) return; SM.on = true;
    setTimeout(function go() { var f = SM.line.shift(); if (!f) { SM.on = false; return; } try { f(); } catch (e) {} setTimeout(go, 0); }, 0);
  }
  function slSmall(id) {
    var C = PORTAL.canvas, c = slCanvas(id) || {}, tk = C.tokens(slWear(slGet(id) || { theme: "" }).colours), css = document.getElementById("css-portal"), put = null, inks = slInks(id);
    function key(q, face) { var e = ((PORTAL.kpiLive || {}).eng || {})[q.from]; return JSON.stringify([q.from, q.std || "", q.kpi || 0, q.name || "", [(q.f || {}).acc, (q.f || {}).oth, (q.f || {}).oa], q.w, q.h, c.pf || 0, tk, face, lang, e && e.stamp ? e.stamp() : ""]); }
    return function (q, ground) {
      var b = el("div", { class: "cv-live", "data-look": "brand" }), gc = ground ? C.hex(ground.style.backgroundColor) : "", face = gc && C.lum && C.lum(gc) < 0.2 ? "dark" : "light", sr = b.attachShadow({ mode: "open" }), at = el("div", { class: "sm-at" }), had = SM.by[key(q, face)];
      b.setAttribute("data-theme", face); PORTAL.sheets.put(sr, "base", css ? css.textContent : ""); PORTAL.sheets.put(sr, "own", ":host{display:block;position:absolute;inset:0;background:none;pointer-events:none;" + tk + "}.sm-at{height:100%}*{animation:none!important;transition:none!important}"); sr.appendChild(at); if (PORTAL.shell.lang) PORTAL.shell.lang.root(sr);      // its words in the reader's language, as on the slide
      inks(q, at);                                                    // its own colours, as on the slide (step OP1)
      if (had) { Array.prototype.forEach.call(had.childNodes, function (n) { at.appendChild(PORTAL.shell.lang ? PORTAL.shell.lang.like(n.cloneNode(true), n) : n.cloneNode(true)); }); return b; }
      SM.line.push(function () {
        if (!b.isConnected) return;
        put = put || slCharts(id, function (x, hold) { if (hold.querySelector(".wg-reading,[data-due]")) return; var k = key(x, hold._face); if (!SM.by[k]) SM.order.push(k); SM.by[k] = PORTAL.shell.lang ? PORTAL.shell.lang.like(hold.cloneNode(true), hold) : hold.cloneNode(true); if (SM.order.length > 240) delete SM.by[SM.order.shift()]; });
        at._face = face; put(q, at);
      }); smNext(); return b;
    };
  }
  // a slide's other tabs (section 4 of the plan): each a slide of its own right after it, in the same presentation or section, titled
  // "<title> · <tab>", wearing its theme, its tiles moved out of the slide's own record into the new slide's (carried as any slide's).
  // The new form is written first, in one write (the new slides' tiles and what leaves the slide's own record), then the list of slides;
  // a write the browser refuses (no room) changes nothing: the tabs stay where they were, the slide shows its first one for this visit,
  // it is said once and tried again next time (section 4: "the old form stays and it tries again next start, said once")
  var slSplitSaid = [];
  function slSplit(s, tabs) {
    var k = "slide-" + s.id, dk = dkOf(s.id), after = s.id, place = SEC && SEC.kept ? (SEC.kept().place || {})[k] : null, gone = {}, made = [], taken = {};
    tabs.forEach(function (t) {
      if (slideList.length + made.length >= SL_MAX) return;
      var id; do { id = slId(); } while (taken[id]); taken[id] = 1;
      var n = { id: id, title: (slName(s) + " · " + t.name).slice(0, SL_TITLE), lead: s.lead, when: new Date().toISOString() }; if (s.theme) n.theme = s.theme;
      made.push([n, t]); gone[t.name] = 1;
    });
    if (!made.length) return false;
    var was = slideList.slice(), raw = null; try { raw = localStorage.getItem("portal.widgets"); } catch (e) {}
    var ok = slStore(function (all) {
      made.forEach(function (x) { all["slide-" + x[0].id] = { inbox: x[1].items }; });
      var w = all[k]; if (!w || typeof w !== "object") return;           // what moved leaves the slide's own record: its starred view's tiles and its inbox
      var keep = function (list) { return Array.isArray(list) ? list.filter(function (it) { var tb = it && typeof it.tab === "string" ? it.tab.replace(/\s+/g, " ").trim().slice(0, 24) : ""; return !gone[tb]; }) : list; };
      if (Array.isArray(w)) { all[k] = keep(w); return; }
      if (Array.isArray(w.views)) w.views.forEach(function (v) { if (v && (w.v >= 3 ? v.id === w.star : v.name === w.cur)) v.items = keep(v.items); });
      else if (Array.isArray(w.items)) w.items = keep(w.items);
      if (Array.isArray(w.inbox)) w.inbox = keep(w.inbox);
    });
    if (ok) {
      made.forEach(function (x) { var at = slideList.indexOf(slGet(after)); slideList.splice(at >= 0 ? at + 1 : slideList.length, 0, x[0]); after = x[0].id; });
      slideList = slTidy(slideList); ok = slKeep();
      if (!ok) { slideList = was; try { if (raw != null) localStorage.setItem("portal.widgets", raw); } catch (e) {} }      // the list refused: the tiles go back where they were
    }
    if (!ok) { cvFull(); return false; }
    after = s.id;
    made.forEach(function (x) { var n = x[0]; if (dk) dkAdd(dk.id, n.id, after); else if (SEC && place) SEC.put("slide-" + n.id, place); after = n.id; slRoute(n); slSplitSaid.push(n.title); });
    wrote("Slide carried to the canvas: " + slName(s) + " (" + made.length + (made.length === 1 ? " tab became a slide of its own)" : " tabs became slides of their own)"), "slide-" + s.id);
    return true;
  }
  // at boot, before the first page is drawn: every slide that still has a record of the engine carried into its canvas, which is then
  // all it is (decision 650; one that comes back later, with a step of Undo, is carried as it is reached), and the themes they wear read
  function slBoot() {
    if (!PORTAL.canvas) return Promise.resolve();
    if (FILE || slRead()) for (var i = 0; i < slideList.length; i++) { try { slCanvas(slideList[i].id); } catch (e) {} }      // a tab made a slide of its own stands right after its slide: carried in turn
    try { slSaid(); } catch (e) {}
    if (slSplitSaid.length) setTimeout(function () { say(slSplitSaid.length === 1 ? "A tab of a slide is a slide of its own now: " + slSplitSaid[0] + "." : slSplitSaid.length + " tabs of slides are slides of their own now, each right after its slide."); }, 2600);
    return Promise.all([slWearIn().then(null, function () {}), dkFilesIn().then(null, function () {})]);
  }
