  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: ctxKey, ctxOf, ctxRename, decks, DK_ADD, DK_ENDS, DK_MAX, dkAdd, dkCount, dkDue, dkEndAt, dkEndFiles, dkEndKeep, dkEndLoad, dkEndMini,
    dkEndRaw, dkEndsFiles, dkEndsFor, dkEnsure, dkEnsureId, dkEyeOff, dkFilesGone, dkFilesIn, dkFill, dkGet, dkId, dkKeep, dkLookOf, dkNew, dkOf,
    dkOut, dkOwn, dkOwnIn, dkOwnKeep, dkPut, dkReady, dkRemove, dkRename, dkSetLook, dkThemesIn, dkTidy, dkTrail, docName, edGo, edOpen, edSel, HIST,
    histCtx, histDo, histRedo, histTell, histUndo, lookApi, nSaid, opCopy, opDuplicate, opEndAdd, opEndAgain, opEye, opLand, opMove, opOrder, opPaste,
    opRemove, opSection, opTargets, secHolds, slClip, slCount, slEdit, slErase, slHidden, slPack, slShows, slUnpack, slWords, sxOf
  uses head.js: el, icon, label, LABELS, ROUTES
  uses bar.js: paintEdit, say
  uses views.js: here, route
  uses settings.js: IN, SEC
  uses documents.js: blockOf, card, closeCards, dashRename, docInto (set), secOf, sxList, tb, tbFigsGone
  uses themes.js: CO, coIn, coRec, coSrc, endsOf, TH_STD, thOf, thRead
  uses slides.js: cvKeep, cvMem, cvRead, END_WHY, FILE, ONEREC, recRead, SL_MAX, SL_TITLE, slAsk, slFresh, slGet, slId, slideList (set), slKeep,
    slName, slNames, slOld, slRename, slRoute, slStore, slThDue, slThemes, slTidy, slWear, slWearOf, tabHold, tabKept, tabMoved, TABS, tabText,
    tabWhere
  uses templates.js: slGone, TP_PPI, tpApart, tpMedia, tpPicture, tpRoom, tpSvgUrl
  uses example.js: exGone
  uses shared.js: begun, viewer, wrote
  set by views.js: edGo. Why: edGo is the address the editing screen asked to go to next. When that page comes, views.js reads it, empties it and
    opens the screen there, so it counts once. Whoever takes one of the two out decides how the wish is handed over: one call that reads and empties
    it.
  set by views.js: edSel. Why: edSel is what the editing screen chooses as it opens, and goes with edGo: views.js reads and empties both at the same
    moment. Whoever takes one of the two out hands them over together.
  set by slides.js: edGo. Why: a slide made from the editing screen opens there: slMake writes its address here just before it goes to it. Whoever
    takes one of the two out has decks.js offer a call that asks for the screen at an address.
  set by archive.js: decks. Why: decks is the list of presentations. One put into Archive or Recently deleted is taken out of it, and one brought back
    is added and tidied. Whoever takes one of the two out has decks.js offer both, to take out and to put back whole.
  set by templates.js: edGo. Why: a slide made from a layout with places to fill, or added from the editing screen, opens on that screen: its address
    is written here just before it is gone to. Whoever takes one of the two out has decks.js offer a call that asks for the screen at an address.
  */
  // ---- presentations of several slides (piece 7 of the studio; the owner chose "a deck holds your slides"). A presentation
  // is an ordered list of the reader's own slides under a title, kept in this browser (`portal.decks`) and carried by a downloaded
  // HTML file (`decks` in fp-data). A slide stands in one presentation at most; the slides kept before stay slides of
  // their own and can be put into one. It is one document on the home, opens on its first slide, shows a strip of its slides
  // on the left of each (views/lib/slide.js) and presents its slides in its order (`deck` in present.js). A presentation
  // brought in from a file keeps that file's slides as read (IndexedDB, `deck:<id>`), so each change of "Make it beautiful"
  // can be taken back or made again (`dkUndo`).
  var DK_KEY = "portal.decks", DK_MAX = 24, decks = [], DK_ENDS = ["cover", "closing"];
  // (`all`: a presentation keeps every slide it names, also one that is not in this page's list: a kept text read only to be compared, step HF6)
  function dkTidy(a, all) {
    var seen = {}, used = {};
    return (Array.isArray(a) ? a : []).filter(function (x) { return x && /^[a-z0-9]{4,12}$/.test(String(x.id)) && !seen[x.id] && (seen[x.id] = 1); }).slice(0, DK_MAX).map(function (x) {
      var o = { id: String(x.id), title: String(x.title || "").replace(/\s+/g, " ").trim().slice(0, 80) || "A presentation", slides: [], of: {}, off: {}, sets: {} };
      (Array.isArray(x.slides) ? x.slides : []).forEach(function (sid) { sid = String(sid); if ((all || slGet(sid)) && !used[sid]) { used[sid] = 1; o.slides.push(sid); } });
      if (typeof x.when === "string" && /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(x.when)) o.when = x.when;
      if (typeof x.from === "string") o.from = x.from.replace(/\s+/g, " ").slice(0, 120);
      if (x.src) o.src = x.src === 2 ? 2 : 1;                          // 2: opened as its file has it (step OP1), 1: laid out again by "Make it beautiful"
      if (x.of && typeof x.of === "object") Object.keys(x.of).forEach(function (k) { if (o.slides.indexOf(k) >= 0 && /^\d{1,3}$/.test(String(x.of[k]))) o.of[k] = +x.of[k]; });
      if (x.off && typeof x.off === "object") Object.keys(x.off).forEach(function (k) { if (/^\d{1,3}:[a-z]{1,8}:\d{1,3}$/.test(k) && x.off[k]) o.off[k] = 1; });
      if (x.sets && typeof x.sets === "object") Object.keys(x.sets).forEach(function (k) { if (/^\d{1,3}:\d{1,3}$/.test(k) && /^[a-z0-9]{4,12}$/.test(String(x.sets[k]))) o.sets[k] = String(x.sets[k]); });
      var lk = dkLook(x.look); if (lk) o.look = lk;                     // its own ground and transition (piece 8)
      if (typeof x.tpl === "string" && /^[a-z0-9-]{1,48}$/.test(x.tpl)) o.tpl = x.tpl;      // the template it was made from
      DK_ENDS.forEach(function (w) { var e = dkEndClean(x[w], w); if (e) o[w] = e; });      // its own cover and closing (plan step S12d)
      var sx = PORTAL.decksecs ? PORTAL.decksecs.clean(x.secs, o.slides) : []; if (sx.length) o.secs = sx;      // its own sections (plan step NF4): each starts at a slide of it
      return o;
    });
  }
  // a presentation's own look (piece 8, "Templates"): its ground (one of the show's, or a colour of its own) and how its slides
  // come in, values only; what is not given follows the show (present.js `lookOf`)
  function dkLook(v) {
    if (!v || typeof v !== "object") return null; var o = {};
    if (typeof v.ground === "string" && /^[a-z]{0,12}$/.test(v.ground)) o.ground = v.ground;
    if (o.ground === "own") { if (/^#[0-9a-f]{6}$/i.test(String(v.own || ""))) o.own = String(v.own).toLowerCase(); else delete o.ground; }
    if (typeof v.move === "string" && /^[a-z]{0,12}$/.test(v.move)) { o.move = v.move; if (typeof v.dir === "string" && /^[a-z]$/.test(v.dir)) o.dir = v.dir; if (+v.dur >= 0.2 && +v.dur <= 3) o.dur = Math.round(+v.dur * 10) / 10; }
    if (v.map === 1 || v.map === true) o.map = 1;                     // one endless canvas (plan step AL7): its show flies between its slides as places of one map
    return Object.keys(o).length ? o : null;
  }
  function dkLookOf(key) { var m = /^slide-([a-z0-9]+)$/.exec(String(key || "")), d = m ? dkOf(m[1]) : null; return d ? (d.look ? JSON.parse(JSON.stringify(d.look)) : {}) : null; }
  function dkSetLook(key, patch) {
    var m = /^slide-([a-z0-9]+)$/.exec(String(key || "")), d = m ? dkOf(m[1]) : null; if (!d || !patch || viewer() || FILE) return;
    var o = d.look ? JSON.parse(JSON.stringify(d.look)) : {};
    Object.keys(patch).forEach(function (k) { if (patch[k] === null) { delete o[k]; if (k === "ground") delete o.own; if (k === "move") { delete o.dir; delete o.dur; } } else o[k] = patch[k]; });
    var lk = dkLook(o); if (lk) d.look = lk; else delete d.look; dkKeep(); wrote("Look of a presentation changed: " + d.title, key);
  }
  // a presentation's own sections (plan step NF4) follow its slides whatever moved, deleted or added them: the order each presentation's
  // slides stood in when last kept (in memory only), against the order now (PORTAL.decksecs.follow)
  var DK_WAS = {};
  function dkKeep() {
    if (PORTAL.decksecs) decks.forEach(function (d) { var w = DK_WAS[d.id]; if (w && d.secs && d.secs.length && w.join() !== d.slides.join()) d.secs = PORTAL.decksecs.follow(d.secs, w, d.slides); });
    decks = dkTidy(decks); DK_WAS = {}; decks.forEach(function (d) { DK_WAS[d.id] = d.slides.slice(); });
    Object.keys(ROUTES).forEach(function (k) { var r = ROUTES[k]; if (r.end && !(dkGet(r.deck) && dkGet(r.deck)[r.end] && !dkGet(r.deck)[r.end].off)) delete ROUTES[k]; });      // a cover or a closing that is gone has no address
    if (!FILE) TABS.keep(DK_KEY);                                     // beside it, what this tab changed (step HF6; PORTAL.join.tabs)
    slNames();
  }
  try { decks = dkTidy(FILE ? (JSON.parse(document.getElementById("fp-data").textContent || "{}").decks) : JSON.parse(localStorage.getItem(DK_KEY) || "[]")); } catch (e) { decks = []; }
  decks.forEach(function (d) { dkTrail(d); DK_WAS[d.id] = d.slides.slice(); });
  // the presentations as another tab changed them (step HF6): a kept one is read whole (`clean`), a slide this list does not hold is left out of what is held alone (`held`)
  if (!FILE) tabKept(DK_KEY, tabText(DK_KEY), { now: function () { return decks; }, clean: function (v) { return dkTidy(v, true); }, held: function (v) { return dkTidy(v); }, hold: function (got, mine) { return tabHold(false, got, mine); }, take: function (v) {
    var W = tabWhere(), was = dkEndsAre(); decks = dkTidy(v); var now = dkEndsAre(); Object.keys(now).forEach(function (k) { if (dkOwn[k] && was[k] !== now[k]) setTimeout(function () { dkOwnIn(k, true).then(histTell); }, 400); });      // a cover or a closing another tab changed: its files as they stand there (step HF12)
    DK_WAS = {}; decks.forEach(function (d) { DK_WAS[d.id] = d.slides.slice(); });
    Object.keys(ROUTES).forEach(function (k) { if (ROUTES[k].deck && !dkGet(ROUTES[k].deck) && here() !== k) delete ROUTES[k]; }); decks.forEach(dkTrail); slNames(); tabMoved(W);
  } }, histTell);
  function dkEndsAre() { var o = {}; decks.forEach(function (d) { DK_ENDS.forEach(function (w) { if (d[w] && d[w].fl) o[w + "-" + d.id] = JSON.stringify(d[w]); }); }); return o; }
  function dkGet(id) { return decks.filter(function (d) { return d.id === id; })[0] || null; }
  function dkOf(sid) { return decks.filter(function (d) { return d.slides.indexOf(sid) >= 0; })[0] || null; }
  function dkId() { var id; do { id = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"); while (id.length < 6) id += "a"; } while (dkGet(id)); return id; }
  // a presentation's own page, "#deck-<id>": the page of its slides (plan step S12b; drawn by views/home.js with the app's one sorter).
  // Its trail in the bar is its folder, then the presentation
  // Its own cover and closing (plan step S12d) are read at "#cover-<id>" and "#closing-<id>", pages of the home view too: the trail goes
  // on through the presentation
  function dkRoute(d) {
    var k = "deck-" + d.id, sec = secOf(k), tr = (sec ? [sec] : []).concat([[k, d.title]]); ROUTES[k] = { view: "home", own: true, deck: d.id, trail: tr };
    DK_ENDS.forEach(function (w) { var ek = w + "-" + d.id; if (d[w] && !d[w].off) ROUTES[ek] = { view: "home", own: true, deck: d.id, end: w, trail: tr.concat([[ek, w === "cover" ? "Cover page" : "Closing page"]]) }; else delete ROUTES[ek]; });
  }
  function dkTrail(d) { dkRoute(d); d.slides.forEach(function (sid) { var s = slGet(sid); if (s) slRoute(s); }); }
  function dkNew(title, ids, extra) {
    var d = { id: dkId(), title: String(title || "").replace(/\s+/g, " ").trim().slice(0, 80) || "A presentation", slides: ids.slice(), when: new Date().toISOString(), of: {}, off: {}, sets: {} };
    if (extra) Object.keys(extra).forEach(function (k) { d[k] = extra[k]; });
    ids.forEach(function (sid) { var o = dkOf(sid); if (o) o.slides = o.slides.filter(function (x) { return x !== sid; }); if (SEC) SEC.drop("slide-" + sid); });
    dkEnsure(d);                                                      // its own cover and closing, copied from the theme its first slide wears (plan step S12d)
    decks.push(d); dkKeep(); d = dkGet(d.id) || d; dkThemesIn();
    if (SEC) { SEC.claim("deck-" + d.id); if (docInto) SEC.put("deck-" + d.id, docInto); }
    dkTrail(d); wrote("Presentation made: " + d.title); return d;
  }
  function dkAdd(did, sid, after, first) {                              // `first`: before every slide, right after the cover (F228)
    var d = dkGet(did); if (!d) return; var o = dkOf(sid); if (o) o.slides = o.slides.filter(function (x) { return x !== sid; });
    var i = after ? d.slides.indexOf(after) : -1; if (first) d.slides.unshift(sid); else if (i >= 0) d.slides.splice(i + 1, 0, sid); else d.slides.push(sid);
    if (SEC) SEC.drop("slide-" + sid); dkKeep(); var s = slGet(sid); if (s) slRoute(s); dkTrail(d);
  }
  // taken out of its presentation, a slide stands by itself again, in the presentation's folder
  function dkOut(sid) {
    var d = dkOf(sid); if (!d) return; d.slides = d.slides.filter(function (x) { return x !== sid; }); delete d.of[sid];
    if (SEC) { SEC.claim("slide-" + sid); var f = SEC.of("deck-" + d.id); if (f) SEC.put("slide-" + sid, f); }
    var gone = !d.slides.length;
    if (gone) { decks = decks.filter(function (x) { return x !== d; }); if (SEC) SEC.drop("deck-" + d.id); if (IN && d.src) IN.forget("deck:" + d.id); dkFilesGone(d.id); delete ROUTES["deck-" + d.id]; tbFigsGone(d.id); }
    dkKeep(); var s = slGet(sid); if (s) slRoute(s); if (!gone) dkTrail(d); wrote("Slide taken out of a presentation"); PORTAL.shell.redraw("slide-" + sid);
  }
  function dkRename(did, title) { var d = dkGet(did); if (!d) return; d.title = String(title || "").replace(/\s+/g, " ").trim().slice(0, 80) || d.title; dkKeep(); dkTrail(d); route(); }
  // a presentation removed: its slides with it, and what it kept of the file it came from
  function dkRemove(did) {
    var d = dkGet(did); if (!d || !slAsk()) return; var ids = d.slides.slice(); exGone("deck-" + did, true);      // removed for good: a piece of the example is not given back (observation 436)
    decks = decks.filter(function (x) { return x !== d; }); dkKeep(); if (SEC) SEC.drop("deck-" + did); if (IN && d.src) IN.forget("deck:" + did); dkFilesGone(did); DK_ENDS.forEach(function (w) { PORTAL.shell.notes.set(w + "-" + did, ""); }); delete ROUTES["deck-" + did];
    ids.forEach(function (sid) { slGone(sid); }); tbFigsGone(did);
    wrote("Presentation removed: " + d.title); location.hash = "#home";
  }
  // a single slide put into a presentation, or into a new one (the presentation's title asked for): which presentations is the one rule
  // of a Send to list (PORTAL.sendto.targets, plan step U18), shared with a tile's Send to… of the dashboards of the home
  function dkPut(sid) { PORTAL.late.ask("shell-panel", function () { dkPut0(sid); }); }      // the rows of a window are the panel's, which comes after the shell (step EN8)
  function dkPut0(sid) {
    var s = slGet(sid); if (!s) return;
    var to = PORTAL.sendto ? PORTAL.sendto.targets(decks.map(function (d) { return { key: d.id, name: d.title, has: d.slides.indexOf(sid) >= 0 }; }), null).map(function (t) { return t.key; }) : null;
    var rows = decks.filter(function (d) { return to ? to.indexOf(d.id) >= 0 : d.slides.indexOf(sid) < 0; }).map(function (d) {
      var b = el("button", { type: "button", class: "dn-opt", "data-deck": d.id }, [el("span", { class: "dn-ic" }, [icon(["M3 5h18v12H3z", "M8 21h8", "M12 17v4"])]), el("span", {}, [el("b", { text: d.title }), el("small", { text: d.slides.length + (d.slides.length === 1 ? " slide" : " slides") })])]);
      b.addEventListener("click", function () { closeCards(); dkAdd(d.id, sid); PORTAL.shell.redraw("slide-" + sid); say("“" + slName(s) + "” is now the last slide of " + d.title + "."); });
      return b;
    });
    var name = "", nameRow = PORTAL.panel.rows([{ ctl: "text", id: "dk-new-title", label: "Or a new presentation, starting with this slide", max: 80, place: "A new presentation", get: function () { return name; }, set: function (v) { name = v; } }]);
    card("Put it in a presentation", [el("p", { text: "This slide becomes the last one of the presentation chosen." }), rows.length ? el("div", { class: "dn-opts dk-list" }, rows) : el("p", { text: "There is no presentation of your own yet." }), nameRow.el],
      function (shut) { var go = tb("Make the presentation", "pz-go", function () { shut(); var d = dkNew(name || slName(s), [sid]); PORTAL.shell.redraw("slide-" + sid); say("“" + d.title + "” is made, with this slide."); }); go.id = "dk-new-make"; return [go, tb("Cancel", "", shut)]; });
  }
  // ---- a presentation's own cover and closing (plan step S12d; the owner's observation 24d: "the new presentation should have a cover
  // page and a Closing page so that, if needed, the user can modify the text and add some changes"; chosen "The deck's own copies").
  // Each is a canvas on the presentation's own line of portal.decks (`cover`, `closing`), cleaned by the rule of a theme's cover and
  // closing page (PORTAL.canvas.clean), copied from the theme its first slide wears when the presentation is made (one kept before: the
  // first time its page of slides opens) and changed for that presentation alone: nothing here ever writes a theme. Beside the canvas,
  // `th` names the theme it was copied from ("std", or a theme's id): its look, its colours and the files its things name (a logo
  // box's logo, a picture, the presentation file of an uploaded slide) are read from that theme, by their place; `off` says it was
  // deleted, which hides it (it comes back as it was, by Undo or "put back"). They stand first and last on the presentation's page
  // of slides and in the editing screen's strip, are read at "#cover-<id>" and "#closing-<id>", play when the presentation is
  // presented and are written into the files of that presentation alone (present.js asks `decks.ends.play`); a file carries them
  // resolved (`deckends` in fp-data), since it holds no theme to read them from.
  function dkEndClean(p, w) {
    var C = PORTAL.canvas; if (!C || !p || typeof p !== "object" || Array.isArray(p)) return null;
    var doc = {}; doc[w] = p; var one = (C.clean(doc, "theme") || {})[w]; if (!one) return null;
    one.th = p.th === TH_STD || /^t[a-z0-9]{7}$/.test(String(p.th || "")) ? String(p.th) : TH_STD;
    if (p.off) one.off = 1;
    if (p.fl) one.fl = 1;                                             // its files are its own too (step N12): its record `deckend:<page>-<id>`, laid over its theme's
    return one;
  }
  function dkEndAt(key) { var m = /^(cover|closing)-([a-z0-9]+)$/.exec(String(key || "")), d = m ? dkGet(m[2]) : null; return d && d[m[1]] ? { d: d, w: m[1], key: m[0] } : null; }
  // the theme a slide wears, by its key: "std" or a theme's id (none said, from scratch, or one removed since: the default's)
  function dkThKey(sid) {
    var s = sid ? slGet(sid) : null, t = (s && s.theme) || "", st = !FILE && CO ? thRead() : { def: TH_STD, list: [] };
    return t === TH_STD ? TH_STD : t && t !== "none" && thOf(st, t) ? t : st.def;
  }
  // that theme as it stands: its values, its files (another theme's are read before the first page and when a presentation is made:
  // dkThemesIn) and its colours; one removed since is the default's
  function dkWear(key) {
    var st = !FILE && CO ? thRead() : { def: TH_STD, list: [] }, e = key && key !== TH_STD && key !== st.def ? thOf(st, key) : null, cols = PORTAL.canvas.worn();
    if (e) { var w = slThemes[key]; return { key: key, co: e.co || {}, rec: (w && w.rec) || {}, colours: CO.merged(e.co || {}).colours }; }
    if (key === TH_STD && st.def !== TH_STD) return { key: TH_STD, co: {}, rec: {}, colours: cols };
    return { key: st.def, co: (CO && CO.own()) || {}, rec: coRec || {}, colours: cols };
  }
  function dkThDoc(W) { var c = W.co.canvas; return (c && typeof c === "object" && !Array.isArray(c) ? PORTAL.canvas.clean(c, "theme") : null) || { v: 2 }; }
  // a theme's cover or closing page as a presentation takes it: a copy (the house's own where the theme keeps none), with the key of the
  // theme it came from. A file of the theme's own kept before the canvas (its record holds it, its canvas says nothing) is its file's
  function dkEndFrom(key, w) {
    var C = PORTAL.canvas, W = dkWear(key), had = dkThDoc(W)[w], p = JSON.parse(JSON.stringify(had || C.canvas(C.house(), w)));
    if (!had && W.rec[w] && W.rec[w].data && W.rec[w].data.slide) p.made = "upload";
    if (p.made !== "upload") { delete p.alt; delete p.from; delete p.changed; }      // designed on the theme: the file the theme keeps aside stays the theme's
    // a theme with no such page (round step R5): the presentation gets none of its own either, the page kept hidden so it can be put back
    if (had && had.off) p.off = 1; else delete p.off;
    delete p.fl; p.th = W.key; return p;
  }
  // a presentation with no cover or closing of its own yet gets them (when it is made; one kept before, when its page of slides opens)
  function dkEnsure(d) {
    if (!d || !PORTAL.canvas || FILE || viewer()) return false; var key = null, made = false;
    // a presentation whose first slide wears no theme gets neither (round step R5, decision 723 of R4): kept hidden, to be put back
    var s0 = d.slides[0] ? slGet(d.slides[0]) : null, bare = !!(s0 && s0.theme === "none");
    DK_ENDS.forEach(function (w) { if (d[w]) return; if (key == null) key = dkThKey(d.slides[0]); d[w] = dkEndFrom(key, w); if (bare) d[w].off = 1; made = true; });
    return made;
  }
  function dkEnsureId(did) { var d = dkGet(did); if (!d || !dkEnsure(d)) return false; dkKeep(); d = dkGet(did); if (d) dkTrail(d); dkThemesIn(); return true; }
  // the files of the themes the presentations' covers and closings were copied from, other than the default: read once (before the first
  // page, and when a presentation is made), then what shows is drawn again
  function dkThemesIn() {
    if (FILE || !CO || !IN) return Promise.resolve();
    var st = thRead(), want = {};
    decks.forEach(function (d) { DK_ENDS.forEach(function (w) { var t = d[w] && d[w].th; if (t && t !== TH_STD && t !== st.def && thOf(st, t) && !slThemes[t]) want[t] = 1; }); });
    var keys = Object.keys(want); if (!keys.length) return Promise.resolve();
    return Promise.all(keys.map(function (t) { return slWearOf(t); })).then(function () { if (begun) histTell(); }, function () {});
  }
  // what its cover says where a download gives nothing: the title typed on it, else the presentation's; and whether a presenter's line is typed
  // (a cover that stands on its theme's own presentation file says that file's sample title until one is typed: those words are no title
  // of the presentation's; a file knows what its cover said when it was written)
  var dkFT = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function dkFileTitle(p, did) {
    if (!p || p.made !== "upload" || FILE || !PORTAL.canvas) return "";
    var W = dkWear(p.th), R = dkRec(did, "cover", p, W), f = R.cover && R.cover.data; if (!f || !f.screen) return "";
    var t0 = dkFT ? dkFT.get(f) : undefined;
    if (t0 === undefined) { t0 = ""; try { var q0 = (PORTAL.canvas.fromFile(f, "cover").objs || []).filter(function (q) { return q.k === "title"; })[0]; t0 = (q0 && q0.t) || ""; } catch (e) {} if (dkFT) dkFT.set(f, t0); }
    return t0;
  }
  function dkEndWords(d) {
    if (FILE) { var fe = (d && dkFileEnds()[d.id]) || {}; return { title: fe.says || (d ? d.title : ""), by: !!fe.by }; }
    var c = d && d.cover, objs = (c && c.objs) || [], t = objs.filter(function (q) { return q.k === "title"; })[0], by = objs.filter(function (q) { return q.role === "by"; })[0], typed = (t && t.t) || "";
    if (typed && typed === dkFileTitle(c, d && d.id)) typed = "";
    return { title: typed || (d ? d.title : ""), by: !!(by && (by.paras || []).some(function (x) { return /\S/.test(x.t || ""); })) };
  }
  // what a cover or a closing resolves to, to be drawn, played and written: { th, colours, look, off, own (designed here, or a file's slide
  // changed since: its objects, ground, picture, transition and the files they name, as `endsOf` gives a theme's), up (the presentation program
  // file of the theme's own it stands on, while that is in force), view (what a small drawing shows: `own`, or the file's things as
  // they stand while nothing of them was changed) }
  function dkEndPlay(d, w) {
    if (FILE) { var fe = dkFileEnds()[d.id]; return (fe && fe[w]) || null; }
    var p = d && d[w], C = PORTAL.canvas; if (!p || !C) return null;
    var W = dkWear(p.th), cv = dkThDoc(W), R = dkRec(d.id, w, p, W), page = JSON.parse(JSON.stringify(p)); delete page.th; delete page.off; delete page.fl;
    function doc(pg) { var o = { v: 2 }; if (cv.look) o.look = cv.look; o[w] = pg; return o; }
    var f = R[w] && R[w].data, file = page.made === "upload" && f && f.slide && f.parts ? f : null, look = C.look(doc(page));
    var e = endsOf({ canvas: doc(page) }, R), own = (e && e[w]) || null, view = own;
    if (!own && file && page.alt) { var e2 = endsOf({ canvas: doc(Object.assign({}, page, { changed: 1 })) }, R); view = (e2 && e2[w]) || null; }
    var out = { th: W.key, colours: W.colours, look: look, off: !!p.off };
    [own, view].forEach(function (x) { if (x) { x.look = look; x.colours = W.colours; } });
    if (own) out.own = own; if (file) out.up = file; if (view) out.view = view;
    return out;
  }
  // a downloaded file's (`deckends` in fp-data): each as it resolved when the file was written, cleaned by the canvas's own rule as it is read
  var dkFE = null;
  function dkFileEnds() {
    if (dkFE) return dkFE; dkFE = {};
    var all = (blockOf("fp-data") || {}).deckends, C = PORTAL.canvas, pic = function (v) { return coSrc({ src: v }); };
    if (!C) return dkFE;
    var ups = all && typeof all === "object" && Array.isArray(all._up) ? all._up : [];
    Object.keys(all && typeof all === "object" && !Array.isArray(all) ? all : {}).slice(0, DK_MAX).forEach(function (id) {
      var e = all[id]; if (!e || typeof e !== "object" || !/^[a-z0-9]{4,12}$/.test(id)) return; var o = {};
      DK_ENDS.forEach(function (w) {
        var r = e[w]; if (!r || typeof r !== "object") return;
        var lk = (C.clean({ v: 2, look: r.look }, "theme") || {}).look, look = C.look(lk ? { look: lk } : null), cols = null;
        if (r.colours && typeof r.colours === "object") Object.keys(r.colours).slice(0, 12).forEach(function (n) { if (/^[a-zA-Z]{1,16}$/.test(n) && /^#[0-9a-fA-F]{6}$/.test(String(r.colours[n]))) (cols = cols || {})[n] = r.colours[n]; });
        cols = cols || PORTAL.canvas.worn();
        function one(x) {
          if (!x || typeof x !== "object" || !Array.isArray(x.objs)) return null;
          var doc = {}; doc[w] = { objs: x.objs, ground: x.ground, move: x.move }; var cvp = (C.clean(doc, "theme") || {})[w]; if (!cvp) return null;
          var fl = x.files || {}, y = { objs: cvp.objs, ground: cvp.ground || { c: "white" }, files: { logos: (Array.isArray(fl.logos) ? fl.logos : []).slice(0, 8).map(pic), spics: (Array.isArray(fl.spics) ? fl.spics : []).slice(0, 8).map(pic) }, look: look, colours: cols };
          if (cvp.move) y.move = cvp.move; if (x.up) y.up = 1;
          if (y.ground.pic && y.ground.pic.g) y.gpic = { g: y.ground.pic.g };      // its gradient, in its picture's place (observation 471)
          else if (x.gpic && pic(x.gpic.src) && y.ground.pic) y.gpic = { src: x.gpic.src, w: +x.gpic.w || 1600, h: +x.gpic.h || 900, fit: y.ground.pic.fit || "fill", a: +y.ground.pic.a || 0 };
          return y;
        }
        var out = { th: "", colours: cols, look: look, off: !!r.off }, own = one(r.own), view = r.view === 1 ? own : one(r.view);
        if (own) out.own = own; if (view) out.view = view;
        var fu = typeof r.up === "number" ? ups[r.up] : null; if (fu && typeof fu === "object" && fu.screen && fu.slide && fu.parts) out.up = fu;
        o[w] = out;
      });
      if (typeof e.says === "string") o.says = e.says.replace(/\s+/g, " ").trim().slice(0, 200); if (e.by) o.by = 1;      // what its cover says, as when the file was written
      dkFE[id] = o;
    });
    return dkFE;
  }
  // what a file carries of them (shell.js, portalHtml): each presentation's cover and closing as they resolve now. A file of chosen
  // pages (`pages`) carries those of the presentations it holds a slide of; the presentation file of a theme's own that several stand on
  // goes once (`_up`, named by its place)
  function dkEndsFiles(pages) {
    var out = {}, any = false, ups = [];
    decks.forEach(function (d) {
      if (pages && !d.slides.some(function (sid) { return pages.indexOf("slide-" + sid) >= 0; })) return;
      var o = {}; DK_ENDS.forEach(function (w) { var r = dkEndPlay(d, w); if (!r) return; var x = { colours: r.colours, look: r.look }; if (r.off) x.off = 1; if (r.own) x.own = r.own; if (r.up) { var ui = ups.indexOf(r.up); if (ui < 0) ui = ups.push(r.up) - 1; x.up = ui; } if (r.view) x.view = r.view === r.own ? 1 : r.view; o[w] = x; });
      if (Object.keys(o).length) { var ws = dkEndWords(d); o.says = ws.title; if (ws.by) o.by = 1; out[d.id] = o; any = true; }
    });
    if (ups.length) out._up = ups;
    return any ? out : null;
  }
  // the cover and the closing that play with a list of slides: those of the one presentation every one of them stands in (present.js)
  function dkEndsFor(routes) {
    var ids = (Array.isArray(routes) ? routes : [routes]).map(function (r) { var m = /^slide-([a-z0-9]+)$/.exec(String(r || "")); return m ? m[1] : ""; });
    if (!ids.length || ids.some(function (x) { return !x; })) return null;
    var d = dkOf(ids[0]); if (!d || ids.some(function (x) { return d.slides.indexOf(x) < 0; })) return null;
    var out = { id: d.id, title: d.title }, any = false;
    DK_ENDS.forEach(function (w) { var r = dkEndPlay(d, w); if (r) { out[w] = r; any = true; } });
    if (!any) return null; var ws = dkEndWords(d); out.says = ws.title; out.by = ws.by;
    return out;
  }
  // one drawn small (a tile of the page of slides, a strip, the card it is read on): the canvas's own small drawing; a slide of the
  // theme's own file as its things stand over what the file draws under them; -> a frame as wide as what holds it, or null
  // one whose files have not come yet: a page that waits, in its shape, the page itself in its place as soon as they are here, wherever it stands by then
  function dkWaits(did, w, width, o) {
    var S = PORTAL.canvas.size(PORTAL.canvas.look(dkThDoc(dkWear(((dkGet(did) || {})[w] || {}).th)))), n = el("div", { class: "cv-mini sl-wait", "data-due": "deckend" }); n.style.cssText = "display:grid;place-items:center;aspect-ratio:" + S.w + " / " + S.h + ";width:" + (o && o.fluid ? "100%" : (+width || 144) + "px");
    var stood = false, fill = function () {                          // -> whether it still waits
      if (n.isConnected) stood = true; else if (stood) return false; if (!n.parentNode || dkDue(did, w)) return true;
      var m = dkEndMini(did, w, width, o); if (m) { if (!n.hasAttribute("aria-hidden")) m.removeAttribute("aria-hidden"); n.replaceWith(m); } return false;
    };
    n.setAttribute("aria-hidden", "true"); dkLate.push(fill); setTimeout(dkFill, 60);
    dkReady(did, w).then(function (ok) { if (ok) dkFill(); else if (dkDue(did, w)) { n.removeAttribute("data-due"); n.textContent = PORTAL.shell.lang.t("Not read"); } });
    return n;
  }
  function dkEndMini(did, w, width, o) {
    if (dkDue(did, w)) return PORTAL.canvas ? dkWaits(did, w, width, o) : null;
    var d = dkGet(did), R = d ? dkEndPlay(d, w) : null, C = PORTAL.canvas; if (!R || !C) return null;
    var v = R.view, words = w === "cover" ? { title: dkEndWords(d).title } : {};
    if (v && !v.up) {
      var th = { v: 2, look: R.look, main: C.canvas(C.house(), "main") }, fl = Object.assign({}, v.files || {}), gp = (v.ground || {}).pic || {}; th[w] = { objs: v.objs, ground: v.ground };
      if (v.gpic && !v.gpic.g) { if (typeof gp.p === "number") { fl.spics = (fl.spics || []).slice(); fl.spics[gp.p] = v.gpic.src; fl.psize = []; fl.psize[gp.p] = { w: v.gpic.w, h: v.gpic.h }; } else { fl.gpic = v.gpic.src; fl.gsize = { w: v.gpic.w, h: v.gpic.h }; } }
      return C.mini({ theme: th, which: w, colours: R.colours, files: fl, words: words }, width, o);
    }
    var S = C.size(R.look), W = S.w * 128, frame = el("div", { class: "cv-mini", "aria-hidden": "true" }), inner = el("div");
    frame.style.cssText = "position:relative;overflow:hidden;width:100%;aspect-ratio:" + S.w + " / " + S.h;
    inner.style.cssText = "position:absolute;left:0;top:0;width:" + W + "px;height:" + S.h * 128 + "px;transform-origin:0 0;background:#FFFFFF";
    var put = function () {
      var P = PORTAL.shell.present, fd = v && R.up && P && P.file ? P.file(R.up.screen, R.up.parts, S) : null, g0 = (fd && (R.up.screen.ground || {}).color) || "#FFFFFF"; inner.style.background = g0;
      if (fd) { fd.under(inner, false); C.draw(inner, v.objs || [], { px: 128, ground: g0, words: words, which: w, look: R.look, files: v.files, file: fd.file, colours: R.colours, mini: true }); return; }
      var qn = el("span", { text: "From your file" }); qn.style.cssText = "position:absolute;inset:0;display:grid;place-items:center;font-size:56px;color:var(--tx2)"; inner.appendChild(qn);      // a file's slide that stands whole and locked: it shows where it is presented
    };
    // the file's own drawing is the show's, which comes after the shell (step HF10, F574): the frame stands empty until it has and is filled then, on the page already or not yet
    if (v && R.up && PORTAL.late.due("shell-present")) PORTAL.late.of("shell-present").then(put); else put();
    frame.appendChild(inner);
    var fit = function () { var fw = frame.clientWidth; if (fw) inner.style.transform = "scale(" + fw / W + ")"; };
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(fit).observe(frame); else setTimeout(fit, 0);
    return frame;
  }
  // ---- for the editing screen: a cover or a closing as it is made there (its canvas, and the theme it came from to draw it with: that
  // theme's look, main page, files and colours, none of them written), what is kept of it, and the theme's page again
  function dkEndLoad(did, w) {
    var d = dkGet(did), p = d && d[w], C = PORTAL.canvas; if (!p || !C || FILE || viewer()) return Promise.reject(new Error("This page is not in this browser."));
    // its files are read as they stand now (another tab may have changed them), and nothing opens on a page that has not been read (step HF12)
    var t = setTimeout(function () { say("Reading your slides\u2026"); }, 1000), read = p.th === thRead().def && CO && !coIn ? Promise.resolve(false) : dkReady(did, w, true);
    return read.then(function (ok) {
      clearTimeout(t); if (!ok) throw new Error(END_WHY);
      var d1 = dkGet(did), p1 = d1 && d1[w]; if (!p1) throw new Error("This page is not in this browser.");
      var W = dkWear(p1.th), cv = dkThDoc(W), raw = dkEndRaw(did, w);
      return { deck: d1.id, title: d1.title, which: w, page: raw[0], look: cv.look || {}, main: cv.main || C.canvas(C.house(), "main"), rec: dkRec(did, w, p1, W), base: W.rec, colours: W.colours, th: raw[1], fl: !!p1.fl };
    });
  }
  // its own files read again from this browser, as another tab kept them (step HF6) -> a promise of the files the page reads (null: none, or it could not be read)
  function dkEndFiles(did, w) {
    var key = w + "-" + did; if (!IN) return Promise.resolve(null);
    // (after what this tab is writing, and never what it holds of its own: a file it has only just given is no file another tab kept, step HF13)
    return (dkOwnQ[key] || Promise.resolve()).then(function () { var n = dkWrote[key]; return dkOwnIn(key, true).then(function (ok) { return ok && dkWrote[key] === n; }); }).then(function (ok) { var d = dkGet(did), p = d && d[w]; return ok && p && dkOwn[key] ? dkRec(did, w, p, dkWear(p.th)) : null; });
  }
  // one as the presentation holds it now: [its canvas, the theme it came from] (the editing screen knows by it that it changed under it)
  function dkEndRaw(did, w) { var d = dkGet(did), p = d && d[w]; if (!p) return null; var page = JSON.parse(JSON.stringify(p)); delete page.th; delete page.off; delete page.fl; return [page, p.th, p.fl ? 1 : 0]; }
  function dkEndKeep(did, w, canvas, fl) {
    var d = dkGet(did), p = d && d[w]; if (!p || FILE || viewer()) return false;
    var one = dkEndClean(Object.assign({}, canvas, { th: p.th, off: p.off, fl: fl === undefined ? p.fl : fl }), w); if (!one) return false;
    if (JSON.stringify(one) === JSON.stringify(p)) return true;
    d[w] = one; dkKeep();
    if (TABS.text(DK_KEY) === null) throw new Error("This browser has no room left to keep it.");
    wrote((w === "cover" ? "Cover page changed: " : "Closing page changed: ") + d.title, w + "-" + did);
    return true;
  }
  // ---- a presentation's own files for its cover and its closing (step N12; the owner's observation 79: "What happened to the upload
  // option in the cover and closing page?"; chosen: they take uploads as a theme's do, kept with that presentation alone). A theme's
  // page names its files by their place in its theme's record (a logo box `lg`, a picture `p`, the ground's picture, the presentation file
  // of an uploaded slide under `cover` or `closing`); a presentation's own page reads the same places from its theme's record with
  // what it changed laid over it: the record "deckend:<page>-<id>" of this browser (the records the workspace, Back up and a downloaded
  // HTML file carry) holds only what differs from the theme's (a list's place, 0 where a file was taken off; a file, 0 where the
  // theme's was taken off), and the page says `fl` while it holds any. The theme is never written; a page taken from the theme again
  // ("As the theme has it") holds no `fl`, so it reads the theme's files alone, and Undo gives the page with `fl` and its files back.
  var dkOwn = {}, DK_LISTS = ["logos", "spics", "psize"];
  function dkSame(a, b) {
    if (a === b) return true; if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
    if (typeof a.src === "string" || typeof b.src === "string") return a.src === b.src && a.name === b.name;
    if (a.data || b.data) return a.data === b.data && a.name === b.name;
    try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return false; }
  }
  // ---- have its files been read? (step HF12; points F630 and F631) A page that says `fl` holds files in a record of its own, which may come after the app has begun, or belong to a
  // presentation put back or made in another tab. Until it is here (`dkDue`) the page is drawn as one that waits and filled when it comes (`dkWaits`), and nothing writes it (`dkOwnKeep`);
  // its editing screen, a show and a file wait for it (`dkReady` -> whether all of it has been read: its own record and the files of the theme it came from)
  function dkOwnIn(key, again) {
    var at = dkWrote[key] || 0;
    return recRead("deckend:" + key, function (r) {
      if ((dkWrote[key] || 0) !== at) return;                          // this page wrote it since it was asked: what it wrote is the newer
      if (r) dkOwn[key] = r; else if (!dkOwn[key]) { if (dkTwice[key]) dkOwn[key] = {}; else { dkTwice[key] = 1; setTimeout(function () { dkOwnIn(key, true); }, 500); return; } }      // the page says it has files and none is there: asked once more, another tab may be writing them
      dkFill();
    }, again);
  }
  var dkTwice = {}, dkWrote = {}, dkLate = [];
  // what waits on the page for its files filled; one that has left the page, or is filled, is let go
  function dkFill() { dkLate = dkLate.filter(function (f) { return f(); }); }
  function dkDue(did, w) {
    var d = dkGet(did), p = d && d[w]; if (!p || FILE || !IN) return false;
    return !!((p.fl && !dkOwn[w + "-" + did]) || slThDue(p.th));
  }
  function dkReady(did, w, again) {
    var d = dkGet(did), p = d && d[w], key = w + "-" + did; if (!p || FILE || !IN) return Promise.resolve(true);
    var th = slThDue(p.th), all = [p.fl && (again || !dkOwn[key]) ? dkOwnIn(key, again) : true, th || true];
    return Promise.all(all).then(function (l) { var q = (dkGet(did) || {})[w]; return l[0] && l[1] && !(q && q.fl && !dkOwn[key]); });
  }
  function dkRec(did, w, p, W) { return dkOver((W && W.rec) || {}, p && p.fl ? dkOwn[w + "-" + did] : null); }
  function dkOver(base, o) {
    if (!o) return base;
    var r = Object.assign({}, base);
    Object.keys(o).forEach(function (k) {
      if (k === "when") return;
      if (DK_LISTS.indexOf(k) >= 0 && Array.isArray(o[k])) { var L = Array.isArray(base[k]) ? base[k].slice() : []; o[k].forEach(function (x, i) { if (x === 0) L[i] = null; else if (x) L[i] = x; }); r[k] = L; }
      else if (o[k]) r[k] = o[k]; else delete r[k];
    });
    return r;
  }
  // what the editing screen holds of the page's files -> what differs from the theme's, kept (at once in memory, then in the record) -> { fl: whether any, kept: a promise of { theirs: the files as they stood
  // when this was written, rec: as they stand now, both read by the page; fl } (null: not kept, said) }. `was`: the files as the screen last read or kept them. Two tabs may write at one moment (step HF13, point F650):
  // the record that stands is read and joined by PORTAL.join.files in the act of the database that writes it, never written over whole
  var dkOwnQ = {};
  function dkOwnKeep(did, w, rec, was) {
    var d = dkGet(did), p = d && d[w]; if (!p || FILE || viewer() || !IN) return false; if (was ? slThDue(p.th) : dkDue(did, w)) throw new Error(END_WHY);      // (its own record is read by the very act that writes it: one another tab just made need not have been read here)
   
    if (IN.unread("deckend:" + w + "-" + did)) { dkOwnIn(w + "-" + did, true); throw new Error(END_WHY); }      // its last reading failed: asked again, kept with the next change
    var base = dkWear(p.th).rec || {}, key = w + "-" + did, o = dkOwnOf(rec, base), J = PORTAL.join, n = dkWrote[key] = (dkWrote[key] || 0) + 1, T, R; rec = rec || {};
    if (o) dkOwn[key] = o; else delete dkOwn[key];
    var kept = dkOwnQ[key] = (dkOwnQ[key] || Promise.resolve()).then(function () {
      return IN.keep(null, "deckend:" + key, { join: function (got) { T = dkOver(base, got); R = J.files(was || T, rec, T).rec; return dkOwnOf(R, base); } });
    }).then(function (r) { if (dkWrote[key] === n) { if (r) dkOwn[key] = r; else delete dkOwn[key]; }
      if (!J.sameFiles(R, rec)) setTimeout(function () { var e = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; if (!e || e.end !== key) histTell(); }, 0);      // the other tab's files came in with it after the editing screen had shut: what reads the page is drawn anew
      return { theirs: T, rec: R, fl: !!r }; }, function () { say("This browser does not let the page keep files here (a private window, or storage switched off or full)."); return null; });
    return { fl: !!o, kept: kept };
  }
  // what of the files the page reads (`rec`) differs from its theme's (`base`): the record as it is kept (null: nothing)
  function dkOwnOf(rec, base) {
    var o = {}, any = false; rec = rec || {};
    Object.keys(rec).concat(Object.keys(base)).forEach(function (k) {
      if (k === "when" || k in o) return;
      if (DK_LISTS.indexOf(k) >= 0) {
        var a = Array.isArray(rec[k]) ? rec[k] : [], b = Array.isArray(base[k]) ? base[k] : [], L = [], n = Math.max(a.length, b.length), got = false;
        for (var i = 0; i < n; i++) { if (dkSame(a[i] || null, b[i] || null)) L[i] = null; else { L[i] = a[i] || 0; got = true; } }
        if (got) { o[k] = L; any = true; }
      } else if (!dkSame(rec[k] || null, base[k] || null)) { o[k] = rec[k] || 0; any = true; }
    });
    if (any) o.when = new Date().toISOString(); return any ? o : null;
  }
  // read once before the first page (and after a presentation is made from a backup): every page that says it holds files of its own
  function dkFilesIn() {
    if (FILE || !IN) return Promise.resolve();
    var want = []; decks.forEach(function (d) { DK_ENDS.forEach(function (w) { var k = w + "-" + d.id; if (d[w] && d[w].fl && !dkOwn[k]) want.push(k); }); });
    return Promise.all(want.map(function (k) { return dkOwnIn(k); }));
  }
  function dkFilesGone(did) { if (!IN) return; DK_ENDS.forEach(function (w) { delete dkOwn[w + "-" + did]; delete ONEREC["deckend:" + w + "-" + did]; IN.forget("deckend:" + w + "-" + did).then(null, function () {}); }); }
  function dkEndFresh(did, w) { var d = dkGet(did); if (!d || !d[w]) return null; var p = dkEndFrom(dkThKey(d.slides[0]), w); return p; }
  // "As the theme has it" from the page of slides: the page of the theme the presentation's first slide wears now, one step of Undo
  function opEndAgain(key, ctx) {
    var at = dkEndAt(key), c = ctxOf(ctx); if (!at || !c || !c.can) return false;
    var w = at.w, said = w === "cover" ? "Cover page as the theme has it" : "Closing page as the theme has it";
    histDo(ctx, [], function () { var d = dkGet(at.d.id), p = dkEndFresh(d.id, w); if (!p) return false; if (d[w].off) p.off = 1; d[w] = p; dkKeep(); dkTrail(dkGet(d.id)); dkThemesIn(); }, said);
    wrote(said + ": " + c.title, ctx); return true;
  }
  // ---- "Add cover slide" and "Add closing slide" (step FX25; the owner's observation 492: "since we are using a given theme, the user
  // should be able to put back the theme's cover slide too"; decisions 5865 to 5869): two keys, always there, at the foot of the editing
  // screen's strip and on the presentation's page of slides, both from this one list and this one code. What comes is the page of the
  // theme the presentation wears as that theme stands now, its files read again, never the page that was deleted. Where the presentation
  // has none, it stands as its cover or its closing, as one made with the presentation; where one stands, it comes in beside it as an
  // ordinary slide, a second cover right after the first, a second closing right before the last. One step of Undo.
  // -> a promise of the address of what was added ("" where nothing was)
  var DK_ADD = [{ w: "cover", name: "Add cover slide", tip: "The cover of this presentation's design theme, as it is now", icon: ["M20 11V5H4v12h8", "M8.5 5v12", "M18 15v6", "M15 18h6"] },
    { w: "closing", name: "Add closing slide", tip: "The closing of this presentation's design theme, as it is now", icon: ["M20 11V5H4v12h8", "M15.5 5v7", "M18 15v6", "M15 18h6"] }];
  var dkAdding = false;                                               // a double click adds one
  function opEndAdd(ctx, w) {
    var c = ctxOf(ctx), d0 = c && c.kind === "deck" ? dkGet(c.id) : null, said = w === "cover" ? "Cover slide added" : "Closing slide added"; if (!d0 || !c.can || dkAdding) return Promise.resolve("");
    dkAdding = true;
    var done = function (r) { dkAdding = false; return r; };
    return slWearOf(dkThKey(d0.slides[0])).then(function () {
      if (slThDue(dkThKey(d0.slides[0]))) throw new Error(IN.NOTREAD);      // never a copy of a page whose logos and pictures have not been read
      var d = dkGet(c.id), p = d ? dkEndFrom(dkThKey(d.slides[0]), w) : null; if (!p) return "";
      if (d[w] && !d[w].off) return dkEndSlide(d, w, p).then(function (pack) { return opEndBeside(ctx, w, pack, said); });
      if (!d[w]) d[w] = Object.assign({}, p, { off: 1 });               // one kept before, whose page of slides never opened: Undo leaves it without
      delete p.off;                                                    // a theme that has none now: its page as it keeps it
      histDo(ctx, [], function () { dkGet(d.id)[w] = p; dkKeep(); dkTrail(dkGet(d.id)); }, said);
      wrote(said + ": " + c.title, ctx); return w + "-" + d.id;
    }).then(done, function (e) { say(e && e.message === IN.NOTREAD ? e.message : "This page could not be opened."); return done(""); });
  }
  function opEndBeside(ctx, w, pack, said) {
    var c = ctxOf(ctx), made = []; if (!c || !c.can) return "";
    if (slideList.length >= SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return ""; }
    if (!tpRoom([pack])) return "";
    histDo(ctx, [], function () {
      made = opPut([pack], ctx, w === "cover" ? "cover-" + c.id : ""); if (!made.length) return false;
      // its section, where it is folded, opens: what was added is in view
      var d = dkGet(c.id), in0 = d.secs && PORTAL.decksecs ? PORTAL.decksecs.of(d.secs, d.slides, made[0]) : ""; if (in0) { d.secs.forEach(function (q) { if (q.id === in0) delete q.fold; }); dkKeep(); }
      return { ids: made };
    }, said);
    if (made.length) wrote(said + ": " + c.title, ctx);
    return made.length ? "slide-" + made[0] : "";
  }
  // a theme's cover or closing page (`p`, as `dkEndFrom` takes it) as a slide of one's own -> a promise of the slide taken whole (`slPack`'s
  // shape). A copy at that moment: its title is the slide's title, in the page's place and look; its other things are the slide's; the
  // logos and pictures the page names by their place in the theme's record are kept inside the slide; the parts of the theme's main page
  // are not on it, and its ground is its own. It wears the theme the presentation wears, so its colours and fonts stay that theme's, as
  // every slide's. A page that is a slide of a file comes as a slide of a file does (PORTAL.canvas.design): what the file draws is a
  // picture, its animations are not kept
  function dkEndSlide(d, w, p) {
    var C = PORTAL.canvas, W = dkWear(p.th), R = W.rec, look = dkThDoc(W).look, L = C.look({ look: look }), S = C.size(L), wear = (slGet(d.slides[0]) || {}).theme || "", jobs = [], own = {}, title = "", heads = false, out = { objs: [], own: own };
    if (wear === "none") wear = "";
    var LG = Array.isArray(R.logos) ? R.logos : R.logo ? [R.logo] : [], SP = Array.isArray(R.spics) ? R.spics : [];
    (C.canvas(slWear({ theme: wear }).doc, "main").objs || []).forEach(function (q) { if (q.k !== "main") own[q.id] = { hide: 1 }; if (q.k === "title" && !q.hide) heads = true; });
    // the page as the theme resolves it (its file's things too: `ff`), and its file's slide as one of one's own (`G`; one of more things
    // than a page can change comes as that alone)
    var f = p.made === "upload" && R[w] && R[w].data && R[w].data.screen ? R[w].data : null, G = f ? C.design(f, S) : null, ff = f ? C.fromFile(f, w, S) : null, doc = { v: 2, look: look };
    doc[w] = Object.assign({}, p, { changed: 1 }); delete doc[w].off;
    var page = f && !p.alt ? { objs: ff.more ? [] : ff.objs } : (endsOf({ canvas: doc }, R) || {})[w] || p, by = {}, base = {};
    if (G) {
      if (p.alt || !ff.more) ff.objs.forEach(function (q) { base[q.sp] = q; });
      G.objs.forEach(function (g) { var m = /^o([0-9a-z]{6})([fb])$/.exec(g.id || ""), sp = m ? String(parseInt(m[1], 36)) : ""; if (base[sp]) (by[sp] = by[sp] || {})[m[2]] = g; else out.objs.push(g); });
    }
    function laid(g, b, q) {                                           // what `design` made of a file's thing, where the page has that thing now
      var kx = b.w ? q.w / b.w : 1, ky = b.h ? q.h / b.h : 1;
      g.x = q.x + (g.x - b.x) * kx; g.y = q.y + (g.y - b.y) * ky; g.w *= kx; g.h *= ky; if (q.rot) g.rot = q.rot; else delete g.rot; if (q.hide) g.hide = 1;
      return g;
    }
    function ofFile(q) {                                               // null: `design` drew it into the slide's ground
      var g = by[q.sp]; if (!g) return null;
      if (g.b) { out.objs.push(laid(g.b, base[q.sp], q)); ["fill", "fill2", "fa", "grad", "gs", "ga", "ln", "lw", "ld"].forEach(function (k) { if (q.f) delete q.f[k]; }); }      // its form is a drawing under its words
      if (q.k === "art" && typeof q.p !== "number") return g.f ? laid(g.f, base[q.sp], q) : null;
      if (q.k === "art") q.k = "pic"; else if (q.k === "pic" && typeof q.p !== "number" && g.f) q.make = g.f.make;
      return q;
    }
    page.objs.forEach(function (q) {
      q = JSON.parse(JSON.stringify(q)); if (q.sp && G) q = ofFile(q); if (!q) return; delete q.sp;
      if (q.k === "title") {
        title = q.t && !(w === "cover" && q.t === dkFileTitle(p, d.id)) ? q.t : w === "cover" ? d.title : PORTAL.shell.lang.t("Thank you");
        if (heads) { own.title = q; return; }
        // the theme's slides show no title: its words are a text, drawn as the title is
        q = { id: C.id(), k: "text", x: q.x, y: q.y, w: q.w, h: q.h, rot: q.rot, paras: [{ t: title }], f: Object.assign({ pt: L.sizes.title, font: (L.fonts || {}).heading || PORTAL.theme.fonts.title.family, c: "strong", an: "m", pad: 0, lh: 1.12 }, q.f) };
      }
      if (q.role && !(q.paras || []).some(function (x) { return /\S/.test(x.t || ""); })) {      // a line that says nothing yet: the company's name where a cover says it, else a place to write in
        var co = w === "cover" && q.role === "line2" ? (PORTAL.company || {}).name || "" : ""; if (co) q.paras = [{ t: co }]; else q.ph = 1;
      }
      delete q.role; out.objs.push(q);
    });
    // its pictures, kept inside the slide; one that cannot be read, or made to fit, is left out
    function inside(q, src) { return (src ? tpPicture(src, q.w, q.h, false) : Promise.reject(0)).then(function (u) { q.src = u; delete q.p; }, function () { q.gone = 1; }); }
    out.objs.forEach(function (q) {
      var m = q.make, src = q.k === "logo" && q.lg >= 0 ? coSrc(LG[q.lg]) : ""; delete q.make;
      if (m) jobs.push(inside(q, m.part ? tpMedia(m.part, f.parts) : tpSvgUrl(m.svg, f.parts)));
      else if (q.k === "pic" && typeof q.p === "number") jobs.push(inside(q, coSrc(SP[q.p])));
      else if (src && src.length <= C.LIMITS.src) q.src = src;          // a logo as it is, a drawing too
      else if (src) jobs.push(inside(q, src));
    });
    var gr = page.ground || { c: "white" }, gp = gr.pic, gs = gp && !gp.g ? coSrc(typeof gp.p === "number" ? SP[gp.p] : R.gpic) : ""; out.bg = G ? G.bg : gr.c || "white";
    if (G && G.pic) jobs.push(tpPicture(tpSvgUrl(G.pic.make.svg, f.parts), S.w, S.h, true).then(function (u) { out.pic = { src: u, fit: "stretch" }; }, function () {}));
    else if (!G && gp && gp.g) out.pic = { g: gp.g };
    else if (!G && gs) jobs.push(PORTAL.pictures.fit(gs, "file", { w: S.w * TP_PPI, h: S.h * TP_PPI }).then(function (r) { out.pic = { src: r.src, fit: gp.fit, a: gp.a, w: r.w, h: r.h }; }, function () {}));
    return Promise.all(jobs).then(function () {
      out.objs = out.objs.filter(function (q) { return !q.gone; });
      var mv = p.move || (f && f.screen.trans), line = { id: slId(), title: title, lead: "", name: "", when: new Date().toISOString() }, pack = { line: line, canvas: tpApart(out, wear) }; if (wear) line.theme = wear;
      if (mv && mv.m) pack.each = { m: mv.m, d: mv.d || "", s: mv.s || 0 };
      return pack;
    });
  }
  // ---- one experience for every presentation (plan step S12b; the owner's observations 24a and f, 27 and 28: "I want one single user
  // experience to bring the best of both"; "keep the user experience like a presentation program, where the user can select multiple slides and
  // delete, with the capability to undo"). A presentation of one's own and a section whose tiles are slides are read and changed the
  // same way: a page of slides (each drawn small, in order: views/home.js with the app's one sorter, templates/sorter.js), a click
  // that reads a slide, the pencil that alone opens the editing screen, and there every slide of the presentation or section in the
  // strip. What such a page holds, and what is done with slides there (several deleted, duplicated, copied and pasted, moved, put in
  // another order: each one step of Undo), is the shell's to say, here, as values; the sorter and the editing screen only ask.
  //
  try { localStorage.removeItem("portal.hidden"); } catch (e) {}      // the built-in pages taken off their section's page, kept until step CL8 (observation 461), are let go
  function flowApi() { var PS = PORTAL.shell.present; return PS && PS.flow ? PS.flow : null; }
  // ---- a page of slides, as values: { key, kind: "deck" | "section", id, title, own, can, items: [{ key, kind, name, named, own, note,
  // mark }] }. A presentation: its slides in its order. A section (a folder of one's own): the slides of one's own that stand in it
  // (kind "slide"), in the order of the flow of slides (the one order the list of slides and the arrows follow); after them what is no
  // slide: a page from a file put in the section ("dash"). `key` is the address of what a tile leads to
  function sxOf(id) { return sxList().filter(function (x) { return x.id === id; })[0] || null; }
  function secHolds(key) { return SEC ? SEC.of(key) : null; }
  function ctxOf(k) {
    var m = /^deck-([a-z0-9]+)$/.exec(k || ""), d = m ? dkGet(m[1]) : null, can = !FILE && !viewer();
    if (d) {
      var its = d.slides.map(function (sid, i) { var s0 = slGet(sid) || {}; return { key: "slide-" + sid, kind: "slide", own: true, name: s0.name || "Slide " + (i + 1), named: !!s0.name, note: s0.lead || "" }; });
      // its own cover first and its closing last (plan step S12d; kind "end": never put in another order, moved, duplicated or copied);
      DK_ENDS.forEach(function (w) { var p = d[w]; if (!p) return; if (p.off) return; var it = { key: w + "-" + d.id, kind: "end", end: w, own: true, name: w === "cover" ? "Cover page" : "Closing page", named: false, note: w === "cover" ? "This presentation's own cover: it opens it." : "This presentation's own closing: it ends it." }; if (w === "cover") its.unshift(it); else its.push(it); });
      return { key: k, kind: "deck", id: d.id, title: d.title, own: true, can: can, src: d.src === 1, from: d.from || "", items: its, secs: d.secs ? JSON.parse(JSON.stringify(d.secs)) : [] };
    }
    var sx = sxOf(k); if (!sx || !ROUTES[k] || ROUTES[k].view !== "home" || sx.page) return null;
    var out = [], rest = [];
    slideList.forEach(function (sl) { if (!dkOf(sl.id) && secHolds("slide-" + sl.id) === k) out.push({ key: "slide-" + sl.id, kind: "slide", own: true, name: sl.name, named: !!sl.name, note: sl.lead || "", mark: "Your slide" }); });
    if (PORTAL.shell.pages && !FILE) PORTAL.shell.pages.list().forEach(function (p) { if (secHolds("page-" + p.id) === k) rest.push({ key: "page-" + p.id, kind: "dash", own: true, name: String(p.title), named: true, note: "A page made from a file of your own, kept in this browser.", mark: "Your page" }); });
    var fl = flowApi(), ord = fl && fl.ids ? fl.ids() : null;
    if (ord) { var at = {}; ord.forEach(function (id, i) { at[id] = i; }); out.forEach(function (it, i) { it._o = at[it.key] != null ? at[it.key] : 1e6 + i; }); out.sort(function (a, b) { return a._o - b._o; }); out.forEach(function (it) { delete it._o; }); }
    out.forEach(function (it, i) { if (it.kind === "slide" && !it.named) it.name = "Slide " + (i + 1); });      // a slide never named: its place on the page (round step R2)
    // New slide adds a slide to any section of one's own: each is a presentation (round step R2)
    return { key: k, kind: "section", id: k, title: label(k, "title", sx.name), own: !!sx.own, can: can, add: !!sx.own, items: out.concat(rest) };
  }
  // the page of slides an address belongs to: a presentation's own page or one of its slides, a section's page, a single slide's
  // section; "" for anything else
  function ctxKey(h) {
    h = String(h || ""); var m = /^slide-([a-z0-9]+)$/.exec(h);
    if (/^deck-/.test(h)) return dkGet(h.slice(5)) ? h : "";
    var en = /^(cover|closing)-([a-z0-9]+)$/.exec(h); if (en) return dkGet(en[2]) ? "deck-" + en[2] : "";      // a presentation's own cover or closing
    if (m) { var d = dkOf(m[1]); if (d) return "deck-" + d.id; var sc = slGet(m[1]) ? secHolds(h) : null; return sc && ctxOf(sc) ? sc : ""; }
    if (!ROUTES[h]) return "";
    return ROUTES[h].view === "home" && ctxOf(h) ? h : "";
  }
  // ---- what a slide of one's own is, taken whole (its line, its canvas, what the engine kept for it, its notes, its caption and the
  // transition it comes in with), and put back. `slErase` removes a slide with all of it
  function lookApi() { var PS = PORTAL.shell.present; return PS && PS.look ? PS.look : null; }
  function slPack(id) {
    var s0 = slGet(id); if (!s0) return null;
    var k = "slide-" + id, c = PORTAL.canvas ? cvRead().slides[id] : null, rec = slOld(id), L = lookApi(), tr = L && L.trans ? L.trans(k) : null, o = { line: JSON.parse(JSON.stringify(s0)) };
    if (c) o.canvas = JSON.parse(JSON.stringify(c)); if (rec !== undefined) o.rec = JSON.parse(JSON.stringify(rec));
    if (PORTAL.shell.notes && PORTAL.shell.notes.get(k)) o.note = PORTAL.shell.notes.get(k);
    if (PORTAL.shell.story && PORTAL.shell.story.get(k)) o.story = PORTAL.shell.story.get(k);
    if (tr && tr.own) o.each = { m: tr.m, d: tr.d || "", s: tr.s || 0 };
    return o;
  }
  function slUnpack(p) {
    var line = slTidy([p && p.line])[0]; if (!line || slGet(line.id)) return false;
    var id = line.id, k = "slide-" + id, L = lookApi();
    slideList.push(line);
    if (p.canvas && PORTAL.canvas) { var one = (PORTAL.canvas.clean({ v: 1, slides: { x000: p.canvas } }, "slide") || { slides: {} }).slides.x000; if (one) { if (p.canvas.of) one.of = p.canvas.of; cvRead().slides[id] = one; delete cvMem[id]; } }
    if (p.rec && typeof p.rec === "object") slStore(function (all) { all[k] = JSON.parse(JSON.stringify(p.rec)); });
    if (p.note && PORTAL.shell.notes) PORTAL.shell.notes.set(k, p.note);
    if (p.story && PORTAL.shell.story) PORTAL.shell.story.set(k, p.story);
    if (p.each && L && L.setEach) L.setEach(k, p.each);
    return true;
  }
  function slErase(id) {
    var k = "slide-" + id, L = lookApi();
    if (PORTAL.shell.notes && PORTAL.shell.notes.get(k)) PORTAL.shell.notes.set(k, "");
    if (PORTAL.shell.story && PORTAL.shell.story.get(k)) PORTAL.shell.story.set(k, "");
    if (L && L.setEach) L.setEach(k, null);
    slGone(id);
  }
  // a copy of a slide taken whole, under an id of its own
  function slClone(pack, title, copy) {
    var p = JSON.parse(JSON.stringify(pack)); p.line.id = slId(); p.line.when = new Date().toISOString();
    if (title != null) p.line.title = String(title).slice(0, SL_TITLE);
    if (copy) p.line.name = p.line.name ? ("Copy of " + p.line.name).slice(0, 80) : "";      // a duplicate: named after a named slide, else by its place; its title stays (round step R2)
    return p;
  }
  // ---- Undo and Redo of what is done with slides on a page of slides or in the editing screen's strip (the owner: "Slides go with no
  // pop-up, with Undo"; "in a presentation program, once you save and close, you cannot undo it"). One step is what was kept before it and after
  // it: the list of slides, the presentations, where each stands and the flow, whole (they are small), and the
  // slides it made or removed, each taken whole. The steps wait in memory only, for the page of slides they were made on (and its
  // slides): leaving it forgets them, as a presentation program keeps none after closing; nothing of them is ever written to what the browser keeps
  // its steps stand on a line of the one rule PORTAL.history (plan step OL3: one Undo for every document); a step is what stood before and after it
  var HIST = { ctx: "", line: PORTAL.history.make({ back: function () { histUndo(); } }), said: null, subs: [] };
  function histCtx(ctx) { if (HIST.ctx !== ctx) { HIST.ctx = ctx || ""; HIST.line.clear(); HIST.said = null; } }
  function histTell() { slNames(); HIST.subs.slice().forEach(function (f) { try { f(); } catch (e) {} }); }
  function stSnap(ids) {
    var packs = {}, fl = flowApi(); (ids || []).forEach(function (id) { var p = slPack(id); if (p) packs[id] = p; });
    return { list: JSON.stringify(slideList), decks: JSON.stringify(decks), place: SEC ? SEC.kept().place : {}, flow: fl && fl.snap ? fl.snap() : null, packs: packs };
  }
  // ids in the order wanted, then those that stand now and are not among them, each after the one it stands after now
  function stOrder(want, now) {
    var out = want.filter(function (id) { return now.indexOf(id) >= 0; });
    now.forEach(function (id, i) { if (out.indexOf(id) >= 0) return; var j = i - 1, at = -1; while (j >= 0 && at < 0) { at = out.indexOf(now[j]); j--; } out.splice(at + 1, 0, id); });
    return out;
  }
  // a step taken back or given again: `to` is the side it goes to, `from` the side it leaves. **Only what the step itself changed is
  // put back** (the slides it removed or made, their order, the presentations they stood in, where they stand);
  // whatever was changed since by another way (a slide made with New slide, a title typed, a presentation renamed, a slide taken
  // out of a presentation) stays as it is: a step never takes away what it did not make. A slide the step erases is first taken
  // whole as it stands now, so the way back gives it as it was then, with what was changed on it since
  function stBack(to, from) {
    var fl = flowApi(), toL = JSON.parse(to.list).map(function (x) { return String(x.id); }), fromL = JSON.parse(from.list).map(function (x) { return String(x.id); });
    fromL.forEach(function (id) { if (toL.indexOf(id) >= 0 || !slGet(id)) return; var pk = slPack(id); if (pk) from.packs[id] = pk; slErase(id); });      // what the step made goes
    toL.forEach(function (id) { if (fromL.indexOf(id) < 0 && !slGet(id) && to.packs[id]) slUnpack(to.packs[id]); });      // what it removed comes back whole
    slideList = stOrder(toL, slideList.map(function (x) { return x.id; })).map(slGet).filter(Boolean); slKeep(); if (PORTAL.canvas) cvKeep();      // in the order of that side; the lines of the slides that stayed are left as they are now
    // the presentations: one the step made goes; in each of the others, the slides the step took out or put in stand as on that side,
    // in its order; a slide put in or taken out since by another way stays where it is
    var toD = JSON.parse(to.decks), fromD = JSON.parse(from.decks), toBy = {}, fromBy = {};
    toD.forEach(function (d) { toBy[d.id] = d; }); fromD.forEach(function (d) { fromBy[d.id] = d; });
    decks = decks.filter(function (d) { return !(fromBy[d.id] && !toBy[d.id]); });
    toD.forEach(function (d) {
      var cur = dkGet(d.id), was = fromBy[d.id], wasIn = was ? was.slides : [];
      if (!cur) { if (was) return; cur = JSON.parse(JSON.stringify(d)); cur.slides = []; decks.push(cur); }      // removed since by another way: it stays away; the step's own is made again
      var known = d.slides.filter(function (id) { return slGet(id) && (cur.slides.indexOf(id) >= 0 || wasIn.indexOf(id) < 0); });
      known.forEach(function (id) { if (cur.slides.indexOf(id) >= 0) return; decks.forEach(function (o) { if (o !== cur && o.slides.indexOf(id) >= 0) { o.slides = o.slides.filter(function (x) { return x !== id; }); if (o.of) delete o.of[id]; } }); if (d.of && d.of[id] != null) (cur.of = cur.of || {})[id] = d.of[id]; });
      var stay = cur.slides.filter(function (id) { return slGet(id) && !(wasIn.indexOf(id) >= 0 && d.slides.indexOf(id) < 0); });
      cur.slides = stOrder(known, stay.concat(known.filter(function (id) { return stay.indexOf(id) < 0; })));
      // its own sections (plan step NF4): those the step changed stand as on that side; else they follow the slides as they stand now
      if (was && JSON.stringify(d.secs || []) !== JSON.stringify(was.secs || [])) { var sj = JSON.parse(JSON.stringify(PORTAL.join ? PORTAL.join.three(was.secs || [], d.secs || [], cur.secs || []) : d.secs || [])); if (sj.length) cur.secs = sj; else delete cur.secs; DK_WAS[cur.id] = cur.slides.slice(); }
      // its own cover and closing (plan step S12d): one the step deleted or put back, or gave the theme's page again, stands as on
      // that side, what was made on it since laid on it (step HF6); one changed since by another way (typed in the editing screen) stays as it is
      if (was) DK_ENDS.forEach(function (w) {
        var a = d[w], b = was[w], now = cur[w]; if (!a || !b || !now) return;
        var bare = function (x) { var y = JSON.parse(JSON.stringify(x)); delete y.off; return JSON.stringify(y); };
        if (bare(a) !== bare(b)) { var back = JSON.parse(JSON.stringify(PORTAL.join ? PORTAL.join.three(b, a, now) : a)); if (now.off) back.off = 1; else delete back.off; cur[w] = now = back; }
        if (!!a.off !== !!b.off) { if (a.off) now.off = 1; else delete now.off; }
      });
    });
    decks = dkTidy(decks); dkKeep();
    // where a slide or a presentation stands, for those the step moved (one that is gone keeps no place)
    if (SEC) {
      var now = SEC.kept().place, keys = {};
      toL.concat(fromL).forEach(function (id) { keys["slide-" + id] = !!slGet(id); }); toD.concat(fromD).forEach(function (d) { keys["deck-" + d.id] = !!dkGet(d.id); });
      Object.keys(keys).forEach(function (k) { var a = keys[k] ? to.place[k] || "" : "", b = from.place[k] || ""; if ((keys[k] && a === b) || (now[k] || "") === a) return; if (a) SEC.put(k, a); else SEC.drop(k); });
    }
    Object.keys(ROUTES).forEach(function (k) { if (ROUTES[k].deck && !dkGet(ROUTES[k].deck)) delete ROUTES[k]; });
    slideList.forEach(slRoute); decks.forEach(dkTrail);
    if (to.flow && fl && fl.back) fl.back(to.flow, from.flow);
    // the slides a step changed in place (Apply to all slides): each as it stood on that side, its canvas, the theme it wears and how it comes in
    // (step HF6) what was made on it since, in another tab, stays: the step alone is taken back, laid on the slide as it stands now by the one rule PORTAL.join
    (to.edits || []).forEach(function (id) { var now = slGet(id) && to.packs[id] ? slPack(id) : null; if (now) slReset(PORTAL.join && from.packs[id] ? PORTAL.join.three(from.packs[id], to.packs[id], now) : to.packs[id]); });
    if ((to.edits || []).length) { slKeep(); if (PORTAL.canvas) cvKeep(); }
    (to.notes || []).forEach(function (x, i) { var f = (from.notes || [])[i]; if (!f || f[0] !== x[0] || PORTAL.shell.notes.get(x[0]) === f[1]) PORTAL.shell.notes.set(x[0], x[1]); });      // notes a step wrote (`slWords`); typed since, they stay
  }
  // words changed through a presentation (find and replace, step PS1): `was` and `now` its slides, cover and closing as PORTAL.deckfind reads them
  // ({ key, title, lead, objs, note }); what differs is written, one step of the page of slides' Undo
  function slWords(h, was, now, said) {
    var ctx = ctxKey(h), J = JSON.stringify, C = PORTAL.canvas; if (!ctx || FILE || viewer() || !C) return false;
    var diff = now.list.map(function (n, i) { return [n, was.list[i]]; }).filter(function (x) { return J(x[0]) !== J(x[1]); }); if (!diff.length) return false;
    var take = diff.map(function (x) { return x[0].key; }).filter(function (k) { return /^slide-/.test(k); }).map(function (k) { return k.slice(6); }), noted = diff.filter(function (x) { return x[0].note !== x[1].note; });
    var ok = histDo(ctx, take, function () {
      var doc = cvRead();
      diff.forEach(function (x) {
        var n = x[0], m = /^(cover|closing)-([a-z0-9]+)$/.exec(n.key), id = n.key.slice(6), s = m ? null : slGet(id);
        if (n.note !== x[1].note) PORTAL.shell.notes.set(n.key, n.note);
        if (J(n) === J(Object.assign({}, x[1], { note: n.note }))) return;
        if (m) { var d = dkGet(m[2]), one0 = d && d[m[1]] && dkEndClean(Object.assign({}, d[m[1]], { objs: n.objs }), m[1]); if (one0) d[m[1]] = one0; return; }
        if (!s) return; s.title = String(n.title || "").slice(0, SL_TITLE); s.lead = String(n.lead || "").slice(0, 160);
        var c = JSON.parse(J(doc.slides[id] || { objs: [] })); c.objs = n.objs; var one = (C.clean({ v: 1, slides: { x000: c } }, "slide") || { slides: {} }).slides.x000; if (one) { if (c.of) one.of = c.of; doc.slides[id] = one; delete cvMem[id]; }
        slRoute(s);
      });
      slKeep(); cvKeep(); dkKeep(); return { edits: take, notes: noted.map(function (x) { return [x[0].key, x[1].note, x[0].note]; }) };
    }, said);
    if (ok) wrote(said, ctx); return !!ok;
  }
  // a slide taken whole put back in place over the slide that stands now (its line's theme, its canvas, its transition; its place, its
  // notes and its caption are left as they are)
  function slReset(p) {
    var line = p && p.line, s0 = line ? slGet(line.id) : null; if (!s0) return false;
    var id = s0.id, k = "slide-" + id, L = lookApi();
    if (line.theme) s0.theme = line.theme; else delete s0.theme;
    if (line.hide) s0.hide = 1; else delete s0.hide;      // its eye (plan step U15d)
    if (typeof line.title === "string") s0.title = line.title; if (typeof line.lead === "string") s0.lead = line.lead; if (typeof line.name === "string") s0.name = line.name;      // its words as they stood on that side (step N13: a slide replaced from a file)
    if (PORTAL.canvas) { var doc = cvRead(); if (p.canvas) { var one = (PORTAL.canvas.clean({ v: 1, slides: { x000: p.canvas } }, "slide") || { slides: {} }).slides.x000; if (one) { if (p.canvas.of) one.of = p.canvas.of; doc.slides[id] = one; } } else delete doc.slides[id]; delete cvMem[id]; }
    if (L && L.setEach) L.setEach(k, p.each || null);
    slRoute(s0); return true;
  }
  // one step: `fn` does it (false: nothing was done) and may say which slides it made ({ ids }); `said` is what the line says
  function histDo(ctx, ids, fn, said) {
    if (!slAsk()) return false;                                      // each step holds its slides whole, before and after
    histCtx(ctx);
    var c0 = ctxOf(ctx), before = stSnap(ids), keys0 = c0 ? c0.items.map(function (it) { return it.key; }) : [], r = fn();
    if (r === false) return false;
    var st = { before: before, after: stSnap((ids || []).concat((r && r.ids) || [])), said: said };
    if (r && Array.isArray(r.edits) && r.edits.length) st.before.edits = st.after.edits = r.edits.slice();      // slides changed in place (Apply to all slides, round step R3): each side's whole slide given back
    if (r && Array.isArray(r.notes) && r.notes.length) { st.before.notes = r.notes.map(function (x) { return [x[0], x[1]]; }); st.after.notes = r.notes.map(function (x) { return [x[0], x[2]]; }); }
    HIST.line.push(st);
    HIST.said = said ? { text: said, undo: true, at: Date.now() } : null;
    opLand(ctx, keys0); histTell(); return r || true;
  }
  // what the page of slides holds right now, in order: a step taken back or given again lands by the slides as they stood just before it
  // (a copy that Undo takes away again stood among them: the screen that showed it moves to the slide it was made from)
  function histKeys() { var c = ctxOf(HIST.ctx); return c ? c.items.map(function (it) { return it.key; }) : []; }
  function histUndo() { var st = HIST.line.top(); if (!st || !slAsk()) return false; HIST.line.undo(st); var was = histKeys(); stBack(st.before, st.after); HIST.said = st.said ? { text: st.said, was: "Undone", redo: true, at: Date.now() } : null; opLand(HIST.ctx, was, true); histTell(); return true; }
  function histRedo() { var st = HIST.line.next(); if (!st || !slAsk()) return false; HIST.line.redo(st); var was = histKeys(); stBack(st.after, st.before); HIST.said = st.said ? { text: st.said, undo: true, at: Date.now() } : null; opLand(HIST.ctx, was); histTell(); return true; }
  // after a step: what shows (the slide read, or the one in the editing screen) may be gone. The editing screen then moves on to the
  // slide that stood after it (else before it); with none left, and for a slide that was read, the page of slides shows. `before`:
  // the page's slides as they stood just before the step; `back`: the slide before it first (Undo of a copy: the slide it was made from)
  function opLand(ctx, before, back) {
    var h = (location.hash || "").replace(/^#/, ""), ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null, c = ctxOf(ctx);
    var cur = ed ? (ed.slide ? "slide-" + ed.slide : ed.end || "") : /^(slide|cover|closing)-/.test(h) ? h : ""; if (!cur) return;
    var keys = c ? c.items.filter(function (it) { return it.kind === "slide"; }).map(function (it) { return it.key; }) : [];
    if (keys.indexOf(cur) >= 0) return;
    // a presentation's own cover or closing (plan step S12d): still there, nothing moves; deleted, the screen moves on to the slide beside
    // it (the first after the cover, the last before the closing), else the page of slides shows
    if (/^(cover|closing)-/.test(cur)) {
      if (c && c.items.some(function (it) { return it.key === cur; })) return;
      var beside = /^cover-/.test(cur) ? keys[0] : keys[keys.length - 1];
      if (ed && beside) { slEdit(beside); return; }
      if (ed) ed.close(); location.hash = "#" + (ROUTES[ctx] ? ctx : "home"); return;
    }
    if (!ed && ROUTES[cur] && ctxKey(cur) !== ctx) return;      // moved elsewhere: it is read where it stands now
    // the screen moves on only to what it can hold: a slide of one's own
    function holds(k) { return keys.indexOf(k) >= 0 && !!slGet(k.slice(6)); }
    var i = (before || []).indexOf(cur), next = "", j;
    for (j = i - 1; back && j >= 0 && !next; j--) if (holds(before[j])) next = before[j];
    for (j = i + 1; i >= 0 && j < before.length && !next; j++) if (holds(before[j])) next = before[j];
    for (j = i - 1; j >= 0 && !next; j--) if (holds(before[j])) next = before[j];
    if (ed && next) { slEdit(next); return; }
    if (ed) ed.close();
    location.hash = "#" + (ROUTES[ctx] ? ctx : "home");
  }
  function nSaid(n, one, many) { return n + " " + (n === 1 ? one : many); }
  // what of a list of keys are slides of one's own and a presentation's own cover or closing, in the page's order
  function opSplit(c, keys) {
    var mine = [], ends = [];
    c.items.forEach(function (it) { if (keys.indexOf(it.key) < 0) return; if (it.kind === "slide") mine.push(it.key.slice(6)); else if (it.kind === "end") ends.push(it.end); });
    return { mine: mine, ends: ends };
  }
  // several chosen and deleted
  function opRemove(keys, ctx) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx); if (!c || !c.can) return null;
    var sp = opSplit(c, keys || []), mine = sp.mine, ends = sp.ends; if (!mine.length && !ends.length) return null;
    // a presentation's own cover or closing deleted is hidden: it comes back as it was, by Undo or "put back" (plan step S12d)
    var endSaid = ends.length === 2 ? "Cover and closing pages deleted" : ends[0] === "cover" ? "Cover page deleted" : ends.length ? "Closing page deleted" : "";
    var gone = mine.length, said = [gone ? nSaid(gone, "slide deleted", "slides deleted") : "", endSaid].filter(Boolean).join(", ");
    histDo(ctx, mine, function () {
      mine.forEach(function (id) { var dk = dkOf(id); if (dk) { dk.slides = dk.slides.filter(function (x) { return x !== id; }); delete dk.of[id]; } slErase(id); });
      if (ends.length) { var de = dkGet(c.id); ends.forEach(function (w) { if (de && de[w]) de[w].off = 1; }); }
      if (mine.length || ends.length) { dkKeep(); decks.forEach(dkTrail); }
    }, said);
    wrote(said.charAt(0).toUpperCase() + said.slice(1) + ": " + c.title, ctx);
    return { deleted: mine.length, ends: ends.length };
  }
  // copies put after the slides they are of (a presentation: in it; a section: where they stand, right after them in the flow)
  function opPut(packs, ctx, after) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx), d = c && c.kind === "deck" ? dkGet(c.id) : null, fl = flowApi(), made = [], at = after && /^slide-/.test(after) ? after.slice(6) : "", head = /^cover-/.test(String(after || ""));      // after the cover: the first slide
    packs.forEach(function (p) {
      if (slideList.length >= SL_MAX) return;
      if (!slUnpack(p)) return; var id = p.line.id, k = "slide-" + id; made.push(id);
      var i = at ? slideList.indexOf(slGet(at)) : -1, me = slideList.pop(); slideList.splice(i >= 0 ? i + 1 : slideList.length, 0, me);
      if (d) { var j = at ? d.slides.indexOf(at) : -1; if (j >= 0) d.slides.splice(j + 1, 0, id); else if (head) d.slides.unshift(id); else d.slides.push(id); if (SEC) SEC.drop(k); }
      else if (SEC) SEC.put(k, c.id);
      slRoute(slGet(id));
      if (!d && fl && fl.put) fl.put(k, at ? "slide-" + at : after || "");
      at = id;
    });
    slideList = slTidy(slideList); slKeep(); if (PORTAL.canvas) cvKeep(); if (d) { dkKeep(); dkTrail(d); }
    return made;
  }
  function opDuplicate(keys, ctx) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx); if (!c || !c.can) return null;
    var mine = opSplit(c, keys || []).mine; if (!mine.length) { say("Only slides of your own are duplicated."); return null; }
    if (slideList.length + mine.length > SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return null; }
    var made = [], said = nSaid(mine.length, "slide duplicated", "slides duplicated");
    histDo(ctx, [], function () {
      c.items.forEach(function (it) {                                // in the page's order
        if (it.kind === "slide" && mine.indexOf(it.key.slice(6)) >= 0) { var p = slPack(it.key.slice(6)); if (p) made = made.concat(opPut([slClone(p, null, true)], ctx, it.key)); }
      });
      return made.length ? { ids: made } : false;
    }, said);
    if (made.length) wrote(said.charAt(0).toUpperCase() + said.slice(1) + ": " + c.title, ctx);
    return made.map(function (id) { return "slide-" + id; });
  }
  // copied: what the slides are, taken whole, held in memory while the app is open; pasted after the last one chosen, here or on
  // another page of slides
  var slClip = null;
  function opCopy(keys, ctx) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx); if (!c) return 0;
    var sp0 = opSplit(c, keys || []), packs = c.items.map(function (it) { return it.kind === "slide" && sp0.mine.indexOf(it.key.slice(6)) >= 0 ? slPack(it.key.slice(6)) : null; }).filter(Boolean);
    if (!packs.length) { say("Only slides of your own are copied."); return 0; }
    slClip = packs; say(packs.length === 1 ? "1 slide copied" : packs.length + " slides copied"); histTell(); return packs.length;
  }
  function opPaste(ctx, after) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx); if (!c || !c.can || !slClip || !slClip.length) return null;
    if (slideList.length + slClip.length > SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return null; }
    var made = [], said = nSaid(slClip.length, "slide pasted", "slides pasted");
    histDo(ctx, [], function () { made = opPut(slClip.map(function (p) { return slClone(p); }), ctx, after || (c.items.filter(function (it) { return it.kind === "slide"; }).pop() || {}).key || ""); return made.length ? { ids: made } : false; }, said);
    if (made.length) wrote(said.charAt(0).toUpperCase() + said.slice(1) + ": " + c.title, ctx);
    return made.map(function (id) { return "slide-" + id; });
  }
  // where slides can be moved to: every other presentation, a new one, and every folder whose page holds slides
  function opTargets(ctx) {
    var out = decks.filter(function (d) { return "deck-" + d.id !== ctx; }).map(function (d) { return { key: "deck-" + d.id, kind: "deck", name: d.title, own: true }; });
    out.push({ key: "new", kind: "new", name: "A new presentation…" });
    // a folder whose page is a page of slides: it holds one already, or it is the user's own
    (SEC ? SEC.shown() : []).forEach(function (x) { var c = x.id !== ctx ? ctxOf(x.id) : null; if (c && (c.own || c.add || c.items.some(function (it) { return it.kind === "slide"; }))) out.push({ key: x.id, kind: "section", name: PORTAL.shell.title(x.id) || x.name, own: !!x.own }); });
    return out;
  }
  function opMove(keys, ctx, to) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx); if (!c || !c.can) return false;
    var mine = opSplit(c, keys || []).mine; if (!mine.length) { say("Only slides of your own are moved."); return false; }
    if (to === "new") {
      if (PORTAL.late.due("shell-panel")) { PORTAL.late.ask("shell-panel", function () { opMove(keys, ctx, to); }); return true; }
      var title = "", rows = PORTAL.panel.rows([{ ctl: "text", id: "dk-new-title", label: "Title of the presentation", max: 80, place: "A new presentation", get: function () { return title; }, set: function (v) { title = v; } }]);
      card("A new presentation", [el("p", { text: "It starts with the slides chosen." }), rows.el], function (shut) {
        var go = tb("Make the presentation", "pz-go", function () { shut(); if (decks.length >= DK_MAX) { say("This browser keeps up to " + DK_MAX + " presentations. Remove one first."); return; } opMove(keys, ctx, { title: title }); }); go.id = "dk-new-make"; return [go, tb("Cancel", "", shut)]; });
      setTimeout(function () { var f = document.getElementById("dk-new-title"); if (f) f.focus(); }, 60); return true;
    }
    var said = nSaid(mine.length, "slide moved", "slides moved"), where = "";
    histDo(ctx, [], function () {
      var d = null;
      if (to && typeof to === "object") { docInto = c.kind === "section" ? c.id : (SEC && SEC.kept().place[ctx]) || "none"; d = dkNew(to.title, mine); docInto = null; where = d.title; return; }
      d = /^deck-/.test(to) ? dkGet(to.slice(5)) : null;
      mine.forEach(function (id) {
        var o = dkOf(id); if (o) { o.slides = o.slides.filter(function (x) { return x !== id; }); delete o.of[id]; }
        if (d) { d.slides.push(id); if (SEC) SEC.drop("slide-" + id); } else if (SEC) SEC.put("slide-" + id, to);
      });
      dkKeep(); decks.forEach(dkTrail); slideList.forEach(slRoute); where = d ? d.title : PORTAL.shell.title(to);
    }, said);
    if (!where) return false;
    wrote(said.charAt(0).toUpperCase() + said.slice(1) + " to " + where, ctx); say(said.charAt(0).toUpperCase() + said.slice(1) + " to " + where + ".");
    return true;
  }
  // another order: a presentation's slides as given; a section's slides as given, in the flow of slides
  // `into` (plan step NF4): slides dropped just under a section's heading go first into that section, in the same step
  // `go`: the slides dropped there (the section starts at the first of them)
  function opOrder(ctx, keys, into, go) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx); if (!c || !c.can) return false;
    var have = c.items.filter(function (it) { return it.kind === "slide"; }).map(function (it) { return it.key; }), want = (keys || []).filter(function (k, i, a) { return have.indexOf(k) >= 0 && a.indexOf(k) === i; });
    have.forEach(function (k) { if (want.indexOf(k) < 0) want.push(k); });
    if (want.join() === have.join()) {
      // the same order, dropped under the heading right after it: the slides that stand just above the section join it (plan step NF4)
      var dd = c.kind === "deck" && into ? dkGet(c.id) : null, sec = dd && dd.secs ? dd.secs.filter(function (q) { return q.id === into; })[0] : null, ks = (go || []).filter(function (k) { return have.indexOf(k) >= 0; });
      if (!sec || !ks.length) return false;
      var at = have.indexOf("slide-" + sec.at), lo = have.indexOf(ks[0]); if (lo < 0 || at < 0 || lo >= at || have.slice(lo, at).join() !== ks.join()) return false;
      histDo(ctx, [], function () { var d1 = dkGet(c.id), s1 = (d1.secs || []).filter(function (q) { return q.id === into; })[0]; if (!s1) return false; s1.at = ks[0].slice(6); d1.secs = PORTAL.decksecs.clean(d1.secs.filter(function (q) { return q === s1 || q.at !== s1.at; }), d1.slides); dkKeep(); dkTrail(d1); }, "Slide moved to " + sec.name);      // a section left with no slide goes
      return true;
    }
    histDo(ctx, [], function () {
      if (c.kind === "deck") {
        var d = dkGet(c.id), was = d.slides.slice(); d.slides = want.map(function (k) { return k.slice(6); });
        var X = PORTAL.decksecs, sx = into && X && d.secs ? X.follow(d.secs, was, d.slides) : null, moved = want.filter(function (k, i) { return have[i] !== k; });
        if (sx) { var s0 = sx.filter(function (q) { return q.id === into; })[0], first = (go || []).filter(function (k) { return want.indexOf(k) >= 0; })[0]; if (first && moved.length) { if (s0) s0.at = first.slice(6); else { var o0 = d.secs.filter(function (q) { return q.id === into; })[0]; if (o0) sx.push({ id: o0.id, name: o0.name, at: first.slice(6) }); } d.secs = X.clean(sx, d.slides); DK_WAS[d.id] = d.slides.slice(); } }
        dkKeep(); dkTrail(d);
      }
      else { var fl = flowApi(); if (!fl || !fl.place) return false; fl.place(want); }
    }, go && go.length > 1 ? "Slides moved" : "Slide moved");
    wrote("Order of the slides changed: " + c.title, ctx);
    return true;
  }
  // ---- a presentation's slides hidden or shown (plan step U15d; the owner's observation 133: "once you go inside the slides or
  // presentation window, the same button where the user can quickly hide and unhide"): the slide line's `hide`, put by the one rule of the
  // eye (PORTAL.cards.eye); the slide stays in its presentation, its place and its number, and is skipped when presented (`shows`), as a
  // presentation program's Hide slide; written to a presentation file marked hidden. One step of the page of slides' Undo (`edits`: each
  // side's slide given back whole, its eye with it)
  function opEye(ctx, keys, on) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx); if (!c || !c.can) return false;
    var ids = (keys || []).filter(function (k) { return c.items.some(function (it) { return it.key === k && it.kind === "slide"; }); }).map(function (k) { return k.slice(6); }).filter(function (id) { var s0 = slGet(id); return s0 && !!s0.hide === !!on; });
    if (!ids.length) return false;
    var r = histDo(ctx, ids, function () {
      var now = PORTAL.cards.eye(slideList, ids, !!on); slideList.forEach(function (s0, i) { if (ids.indexOf(s0.id) >= 0) { if (now[i].hide) s0.hide = 1; else delete s0.hide; } });
      slKeep(); return { edits: ids };
    }, on ? (ids.length === 1 ? "Shown when presented" : ids.length + " slides shown when presented") : (ids.length === 1 ? "Hidden: skipped when presented" : ids.length + " slides hidden: skipped when presented"));
    if (r) wrote((on ? "Slide shown: " : "Slide hidden: ") + c.title, ctx);
    return !!r;
  }
  // ---- a presentation's own sections (plan step NF4; the owner's observation 150, fault 12): made, renamed, folded, moved (a whole section
  // and its slides), removed (its slides stay) or removed with its slides, and a slide put in one. Each is one step of the page of slides'
  // Undo; what a section is and what each change does is the pure rule's (PORTAL.decksecs), the shell only keeps the answer.
  // `what`: "add" (a: the slide it starts at, b: its name), "rename" (a: its id, b: the name), "fold" (a, b: true or false), "up", "down"
  // (a), "to" (a, b: the section it goes before, "" the end), "remove" (a), "removeAll" (a: with its slides), "put" (a: a slide's id, b: a
  // section's id, "" none). The answer: false when nothing was done, else { id } (the section made or changed)
  function opSection(ctx, what, a, b) {
    if (!slAsk()) return null;
    var c = ctxOf(ctx), X = PORTAL.decksecs; if (!c || !c.can || c.kind !== "deck" || !X) return false;
    var d = dkGet(c.id), secs = d.secs || [], sl = d.slides.slice(), res = null, gone = [], id = a, said = "", nm = function (sid) { var x = secs.filter(function (q) { return q.id === sid; })[0]; return x ? x.name : ""; };
    if (what === "add" && PORTAL.core && PORTAL.core.tab && PORTAL.core.row("sections") && !PORTAL.core.allowed("sections", "slides")) return false;      // Sections switched off in Settings > Admin Control: none is added; the sections made stay (plan step OL1)
    if (what === "add") { res = X.add(secs, sl, a, b, "s" + slId().slice(0, 9));      /* an id drawn, as a slide's: counted ones are the same in two tabs (step HF6) */ if (res) { id = res.filter(function (q) { return q.at === a; })[0].id; said = "Section added"; } }
    else if (what === "rename") { res = X.rename(secs, a, b); said = "Section renamed"; }
    else if (what === "fold") { res = X.fold(secs, a, !!b); said = b ? "Section folded" : "Section unfolded"; }
    else if (what === "up" || what === "down") { res = X.move(secs, sl, a, what === "up" ? -1 : 1); said = "Section moved"; }
    else if (what === "to") { res = X.moveTo(secs, sl, a, b || ""); said = "Section moved"; }
    else if (what === "remove") { res = X.remove(secs, sl, a); said = "Section removed: its slides stay"; }
    else if (what === "removeAll") { res = X.removeWith(secs, sl, a); if (res) { gone = res.gone; said = gone.length === 1 ? "Section and its slide removed" : "Section and its " + gone.length + " slides removed"; } }
    else if (what === "put") { res = X.put(secs, sl, a, b || ""); id = b || ""; said = b ? "Slide moved to " + nm(b) : "Slide moved out of its section"; }
    if (!res) return false;
    var r = histDo(ctx, gone, function () {
      var dd = dkGet(c.id); if (!dd) return false;
      if (res.slides) dd.slides = res.slides.slice();
      var ns = Array.isArray(res) ? res : res.secs; if (ns.length) dd.secs = ns; else delete dd.secs;
      gone.forEach(function (sid) { delete dd.of[sid]; slErase(sid); });
      DK_WAS[dd.id] = dd.slides.slice();                              // the sections were said by the rule: nothing to follow
      dkKeep(); dkTrail(dd);
    }, said);
    if (!r) return false;
    wrote(said + ": " + c.title, ctx);
    return { id: id };
  }
  // the slides of a list of addresses that are presented: a hidden one skipped (PORTAL.cards.shown), every other in its order
  function slShows(keys) {
    var own = (keys || []).map(function (k) { var m = /^slide-([a-z0-9]+)$/.exec(k), s0 = m ? slGet(m[1]) : null; return { id: k, hide: s0 && s0.hide ? 1 : 0 }; });
    return PORTAL.cards ? PORTAL.cards.shown(own).map(function (r) { return r.id; }) : (keys || []).slice();
  }
  // ---- ONE COUNT (step PS1; the points P27 and P17): the numbers of a presentation's slides, asked by its strip, its page of slides, the list
  // while reading, a slide read or edited, the show, the presenter's window and the files, so all say the same. A cover and a closing have
  // no number and are not counted, unless the theme's page number says "On the cover": then the cover is the first; a hidden slide has none
  // and the others count on without a gap; "Start at" is the theme's (of the first slide)
  //   count(keys, cover) -> { of: { <address>: its number, 0 none }, cover: the cover's (0 none), first, last, reads }     keys in their order; cover: whether one plays
  function slCount(keys, cover) {
    var C = PORTAL.canvas, m = null, N = {}, r = { of: {}, cover: 0, first: 1, last: 0 }; (keys || []).some(function (k) { m = /^slide-([a-z0-9]+)$/.exec(k); return m && slGet(m[1]); });
    try { N = (C.canvas(slWear(m && slGet(m[1]) || { theme: "" }).doc, "main").objs || []).filter(function (q) { return q.k === "num"; })[0] || {}; } catch (e) {}
    var n = N.start || 1; r.reads = N.reads || "n"; if (cover && N.onc && !N.hide) r.cover = n++; r.first = n;
    (keys || []).forEach(function (k) { r.of[k] = slHidden(k) ? 0 : n++; }); r.last = n - 1; return r;
  }
  function dkEyeOff() { return PORTAL.icons.node({ name: "eye-off", weight: 1.8 }, { size: 14, still: true }); }      // in the place of a hidden slide's number
  function dkCount(did) { var d = dkGet(did); return d ? slCount(d.slides.map(function (x) { return "slide-" + x; }), !!(d.cover && !d.cover.off)) : null; }
  function slHidden(key) { var m = /^slide-([a-z0-9]+)$/.exec(String(key || "")), s0 = m ? slGet(m[1]) : null; return !!(s0 && s0.hide); }
  // ---- a document's own name, typed on its tile of the home (step EN4): a presentation's title, a slide's that stands by itself, a
  // dashboard's of one's own; "" when kept, else the words that say why not
  function docName(key, value) {
    var m = /^(deck|slide|page)-([a-z0-9]+)$/.exec(key || ""), v = String(value || "").replace(/\s+/g, " ").trim(); if (!m || viewer() || FILE) return "This name cannot be changed in this copy.";
    if (m[1] === "page") return dashRename(key, v);
    if (m[1] === "slide") return slRename(m[2], v) ? "" : "This name cannot be changed in this copy.";
    if (!dkGet(m[2])) return "This name cannot be changed in this copy.";
    dkRename(m[2], v); wrote("Renamed: " + v, key); histTell(); return "";
  }
  // ---- the pencil alone opens the editing screen (the owner's observation 24a: "A slide should only go into edit mode when the user
  // clicks on Edit"). A slide of one's own is read where its address shows; the screen is a state over that address, never an address
  // of its own: `slEdit(key)` opens it on a slide ("slide-<id>") or on a presentation's own cover or closing, going to that address
  // first where another one shows. While the screen is open it moves on to another slide of its strip the same way (the screen that
  // was open keeps its place until the next one is drawn)
  var edGo = "", edSel = null;                                       // where the screen goes next, and what it chooses there (a tile just put on a slide: plan step S15)
  function edOpen(h, held, sel) {
    var m = /^slide-([a-z0-9]+)$/.exec(h), ED = PORTAL.editor, got = null;
    if (ED && !viewer() && !FILE) {
      if (m && slGet(m[1])) { var fresh = !!slFresh[m[1]] && !slGet(m[1]).title; delete slFresh[m[1]]; got = ED.open(fresh ? { mode: "slide", slide: m[1], select: "title", type: true, old: held } : sel ? { mode: "slide", slide: m[1], select: sel, old: held } : { mode: "slide", slide: m[1], old: held }); }
      else if (!m && dkEndAt(h)) got = ED.open({ mode: "end", deck: dkEndAt(h).d.id, end: dkEndAt(h).w, old: held });      // a presentation's own cover or closing (plan step S12d)
    }
    if (!got && held) { held.remove(); document.documentElement.removeAttribute("data-ed"); }
    if (got) histCtx(ctxKey(h));
    if (got && got.ready) got.ready.then(null, function () { paintEdit(); });      // one that could not be read says so itself (step HF12)
    paintEdit();
    return got;
  }
  // `o.select`: the things of the slide chosen as its screen opens (the ids of a tile just put on it, plan step S15)
  function slEdit(key, o) {
    key = String(key || ""); if (viewer() || FILE || !ROUTES[key] || !slAsk()) return false;
    if (PORTAL.late.due("shell-editor")) { PORTAL.late.ask("shell-editor", function () { slEdit(key, o); }); return true; }      // asked before the editing screen has come: it opens once it stands (step WL1)
    if (!PORTAL.editor) return false;
    var sel = o && Array.isArray(o.select) && o.select.length ? o.select.slice(0, 80) : null;
    var PS = PORTAL.shell.present; if (PS && PS.aside) PS.aside();      // a presentation it was read in steps aside
    var cur = PORTAL.editor.current ? PORTAL.editor.current() : null, at = (location.hash || "").replace(/^#/, "");
    // while the screen is open it moves on only to what it can hold: a slide of one's own, a presentation's own cover or closing (plan step S12d)
    if (cur && at !== key && !/^slide-/.test(key) && !dkEndAt(key)) return false;
    if (at === key) {
      if (edGo === key) { edGo = ""; edSel = null; }      // a move asked a moment ago (its address set, its hashchange not yet come) is done here: never a second screen when it comes (step RN1: two quick clicks in the strip)
      if (cur && ((cur.slide && "slide-" + cur.slide === key) || cur.end === key)) return true;
      var held = cur && cur.hold ? cur.hold() : null; if (cur && !held) cur.close();
      return !!edOpen(key, held, sel);
    }
    edGo = key; edSel = sel; location.hash = "#" + key; return true;
  }
  // a presentation's or a section's own name typed on the editing screen's top line
  function ctxRename(ctx, value) {
    var c = ctxOf(ctx), v = String(value || "").replace(/\s+/g, " ").trim(); if (!c || !c.can) return false;
    if (c.kind === "deck") { if (!v) return false; dkRename(c.id, v); wrote("Presentation renamed: " + v, ctx); return true; }
    var sx = sxOf(ctx); if (!sx || !LABELS.canEdit()) return false;
    LABELS.set(ctx, "title", v, sx.name); LABELS.save(); wrote("Section renamed: " + (v || sx.name), ctx); return true;
  }
