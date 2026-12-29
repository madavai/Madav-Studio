  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: addSaid, bkPick, bkSave, block, blockOf, brAgain, bringWin, brOpen, brOut, brRead, card, closeCards, dashName, dashRename, docInto, docKey,
    docMove, documents, farAgain, farAverages, farStill, farT, farWas, fmFileSaid, keptWhy, KP, newSaid, outSaid, pagesData, pagesIn, PG_COPY_FULL,
    PG_KEY, PG_MAX, pgAddsDone, pgAddsLeft, pgAfter, pgAlone, pgApart, pgAsk, pgAsKept, pgAsks, pgBase, pgBehind, pgBlank, pgBrief, pgCall, pgCancel,
    pgCells, pgChecks, pgColumn, pgCopied, pgCopyAsk, pgCopyFail, pgCopyNow, pgCopyWays, pgData, pgDerived, pgDrawn, pgDrop, pgEdit, pgEditable,
    pgEdited, pgEvery, pgFace, pgFaceOf, pgFail, pgFar, pgFirst, pgFold, pgFollows, pgFormulasFile, pgFormulasNew, pgFresh, pgFull, pgHold, pgIsNew,
    pgKinds, pgLeft, pgLines, pgLink, pgLinked, pgList, pgLoad, pgLook, pgNames, pgNamesAt, pgNew, pgNone, pgNow, pgOne, pgOpens, pgPut, pgQuiet,
    pgReads, pgRefresh, pgRemove, pgRename, pgRetype, pgRoom, pgRoute, pgSaid, pgSave, pgSaving, pgShape, pgSheet, pgSlices, pgSources, pgStart,
    pgState, pgTableAt, pgTables, pgThen, pgTitled, pgTwin, pgUnname, pgWait, secOf, srcAsked, srcData, srcDownload, srcFactory, srcFrom, srcHere,
    srcLead, srcRecord, srcSheet, srcStamp, srcUses, sxList, tb, tbAfter, tbAt, tbBack, tbCopy, tbCopySrc, tbEntry, tbFigs, tbFigsDrop, tbFigsGone,
    tbFigsTo, tbFore, tbFresh, tbHas, tbIds, tbKeepAll, tbLine, tbMeet, tbMove, tbNew, tbOut, tbPut, tbRename, tbRow, tbSrc, tbStart, tbTabs, tbThen,
    tbWhere, tooBig, turnSaid, turnsSaid, unread
  uses head.js: current, el, icon, label, LABELS, mounted, ROUTES, tellLabels
  uses bar.js: editors, say
  uses views.js: here, offer, route
  uses settings.js: appName, IN, keptNote, SEC, WS
  uses versions.js: VS_SAID (set), vsFinish, vsKeys, vsStale
  uses watched.js: srcConnect, WT, wtCan, wtChosen, wtGet, wtHandles, wtLine, wtLines, wtMeet, wtMove
  uses drive.js: drChoose, drOf
  uses slides.js: cvGen, cvIn, cvRead, cvStood, FILE, slAsk, slGet, slideList, slName, slRead, slRoute
  uses decks.js: ctxOf, decks, dkGet, dkOf, dkTrail, sxOf
  uses archive.js: shBack, shCan, SHF, shMove, srcAway
  uses templates.js: dkBring
  uses mine.js: mdGone
  uses example.js: exGone
  uses shared.js: viewer, wrote
  set by slides.js: docInto. Why: docInto is the folder the next document made goes into. slMake empties it once the slide or its new presentation has
    its place, so the next one does not land there too. Whoever takes one of the two out hands the folder to the maker with the call, and nothing is
    left to empty.
  set by decks.js: docInto. Why: slides are moved into a new presentation: decks.js puts the folder they came from here just before dkNew reads it,
    and empties it right after. Whoever takes one of the two out gives dkNew the folder with the call.
  set by archive.js: farT. Why: farT is a count that goes up when the list of data sources changes, so formulas that read another source read it anew.
    archive.js raises it itself when a dashboard or a source is put away, again for each source that reads the cells of a source put away, and when a
    dashboard comes back whose figures had stayed as a data source (pgJoined); all else that comes back raises it here, in pgFresh. Whoever takes one
    of the two out has documents.js offer one call that says the sources changed.
  set by templates.js: docInto. Why: the New screen puts the folder it was opened for here and empties it as it shuts; a presentation from a file,
    from a template or from pieces puts it here again just before it is made. It waits here while the person chooses, so whoever takes one of the two
    out decides where it waits, or hands it on with every call.
  set by shared.js: docInto. Why: a presentation drawn from a description: the assistant puts the folder here, takes it away while the slides are
    drawn, and puts it back just before the presentation is made. Whoever takes one of the two out gives dkNew the folder with the call.
  */
  // ---- documents (piece 3 of the studio, "Your documents"). Every presentation and dashboard is a document: each slide of the
  // user's own that stands by itself, each presentation and each dashboard of one's own (from a file, or of tiles sent from other dashboards; no special My dashboard since plan step U18). One fixed rule, nobody decides. A document is in a
  // folder (a section, `PORTAL.workspace.sections.of`) or in none; it is listed newest first by the later of when it was
  // made or changed and when it was last opened in this browser. The home (views/home.js) draws them; nothing else is kept.
  function sxList() { try { return (JSON.parse(document.getElementById("sx-data").textContent || "{}").sections || []).filter(function (s) { return s && s.id; }); } catch (e) { return []; } }
  function docKey(h) {
    if (!h || h === "home") return null;
    if (/^deck-[a-z0-9]+$/.test(h)) return dkGet(h.slice(5)) ? h : null;      // a presentation's own page: the page of its slides (plan step S12b)
    if (/^(cover|closing)-[a-z0-9]+$/.test(h)) return dkGet(h.replace(/^[a-z]+-/, "")) ? "deck-" + h.replace(/^[a-z]+-/, "") : null;      // its own cover or closing (plan step S12d)
    if (/^slide-[a-z0-9]+$/.test(h) && dkOf(h.slice(6))) return "deck-" + dkOf(h.slice(6)).id;
    return /^(slide|page)-[a-z0-9]+$/.test(h) ? h : null;
  }
  function documents() {
    var out = [], FL = document.documentElement.hasAttribute("data-file"), opened = function (k) { return SEC && SEC.opened ? SEC.opened(k) : ""; };
    // d.folder: a folder of one's own (step N9)
    function put(d) { d.folder = SEC && SEC.folder ? SEC.folder(d.key) : null; d.opened = opened(d.key); d.when = d.opened > (d.made || "") ? d.opened : d.made || ""; out.push(d); }
    // a slide lives in one place (round step R2, the owner's observation 49): a slide of a presentation, or one that stands in a section's
    // page of slides, is that presentation's alone and no document of its own; only a slide that stands by itself is
    slideList.forEach(function (sl) { var sc = SEC ? SEC.of("slide-" + sl.id) : null; if (!dkOf(sl.id) && !(sc && ctxOf(sc))) put({ key: "slide-" + sl.id, kind: "presentation", name: slName(sl), lead: sl.lead, href: "#slide-" + sl.id, made: sl.when || "", own: true, slide: sl.id }); });
    decks.forEach(function (d) { var f = slGet(d.slides[0]) || {}; put({ key: "deck-" + d.id, kind: "presentation", name: d.title, lead: f.title && f.title !== d.title ? f.title : f.lead, href: "#deck-" + d.id, made: d.when || "", own: true, slide: d.slides[0] || "", deck: d.id, count: d.slides.length }); });
    var theirs = {}; decks.forEach(function (d) { Object.keys(d.sets).forEach(function (k) { theirs[d.sets[k]] = 1; }); });
    if (PORTAL.shell.pages && !FL) PORTAL.shell.pages.list().forEach(function (p) { if (theirs[p.id] || PORTAL.sources.alone(p)) return; put({ key: "page-" + p.id, kind: "dashboard", name: String(p.title), href: "#page-" + p.id, made: p.when || "", own: true, page: p.id, file: p.file || "" }); });
    return out;
  }
  // a document filed in a folder of one's own, or in none (step N9: by its three dots or dragged onto a folder's card). A presentation and
  // a page from a file also stand in that folder's section, so their trail follows it; a slide by itself is only filed (a slide put in
  // a section would join its page of slides)
  function docMove(key, folder) { if (!SEC || viewer() || document.documentElement.hasAttribute("data-file")) return; if (SEC.file) SEC.file(key, folder || null);
    if (/^(deck|page)-/.test(key)) SEC.put(key, folder || (/^page-/.test(key) ? null : "none")); wrote("Document moved: " + key);
    var m = /^(slide|page|deck)-(.+)$/.exec(key);                          // its trail in the bar follows its folder at once
    if (m && m[1] === "deck" && dkGet(m[2])) dkTrail(dkGet(m[2])); else if (m && m[1] === "slide" && slGet(m[2])) slRoute(slGet(m[2])); else if (m && pgList().some(function (p) { return p.id === m[2]; })) pgRoute(pgList().filter(function (p) { return p.id === m[2]; })[0]); }
  var docInto = null;                                                // the folder a document made from the home goes into
  function closeCards() { PORTAL.win.shut(); }
  function secOf(key) { var s = SEC ? SEC.of(key) : null; return s && ROUTES[s] ? [s, ROUTES[s].trail[0][1]] : null; }
  function block(id, change) {
    var s = document.getElementById(id), d; try { d = JSON.parse(s.textContent); } catch (e) { d = {}; }
    s.textContent = JSON.stringify(change(d)).replace(/</g, "\\u003c");
  }
  function unread() { PORTAL.win.shut(".rd-back"); }      // a window that answers a reading takes the place of its progress
  // a small window of the shell, made by the one maker (PORTAL.win.open, step EN6): its title, its lines (the first, where it is a line of
  // words, stands under the title) and its buttons, `buttons(shut)` (none: its × alone); `o`: what the maker takes besides (its classes
  // `cls`, `id`, `full`, `out`, `esc`, `closed`). The place's first button takes the focus, else the ×  -> the window
  function card(title, lines, buttons, o) {
    unread(); o = o || {}; lines = lines.filter(Boolean);
    var first = null, w = PORTAL.win.open(Object.assign({}, o, { cls: "up-card" + (o.cls ? " " + o.cls : ""), title: title, line: lines[0] && lines[0].tagName === "P" ? lines.shift() : null, body: lines.length ? lines : null,
      foot: buttons ? function (shut) { var l = buttons(shut); first = l[0]; return l; } : null }));
    (first || w.x).focus(); return w;
  }
  // a list that holds more than its window shows ends in the middle of a row, so it is plain there is more (step MS1a, the review of
  // 23 December 2026): where the window has room the list shows all (its styles), else its height is brought to the middle of the last row in view
  function midCut(list) {
    var fit = function () {
      if (!list.isConnected) { removeEventListener("resize", fit); return; }
      list.style.maxHeight = ""; var h = list.clientHeight, top = list.getBoundingClientRect().top - list.scrollTop, best = 0, i, r, mid;      // `mid`: a row's top, from the list's
      if (list.scrollHeight <= h + 1) return;
      // the row the list's end falls in: left where it is cut well inside (a third to three quarters down), else brought to three fifths of the last row that allows it
      for (i = 0; i < list.children.length; i++) {
        r = list.children[i].getBoundingClientRect(); if (!r.height) continue; mid = r.top - top;
        if (h >= mid + r.height * 0.35 && h <= mid + r.height * 0.75) return;
        if (mid + r.height * 0.6 > h) break; best = mid + r.height * 0.6;
      }
      if (best) list.style.maxHeight = Math.round(best) + "px";
    };
    if (!list._mid) { list._mid = 1; addEventListener("resize", fit); }
    requestAnimationFrame(fit);
  }
  function tb(text, cls, fn) { var b = el("button", { type: "button", class: "tb" + (cls ? " " + cls : ""), text: text }); b.addEventListener("click", fn); return b; }
  // The owner's question on every upload: "Do you want to replace the existing data, or do you want to add to the existing data?"
  // Replace: the file takes the place of the data showing. Add: the two together, by the fixed rule of that kind of file (ingest.js).
  function blockOf(id) { try { return JSON.parse(document.getElementById(id).textContent); } catch (e) { return null; } }
  function ask(rule) {
    return el("div", { class: "up-ask" }, [el("p", { class: "up-q", text: "Do you want to replace the existing data, or do you want to add to the existing data?" }), el("p", { class: "up-rule", text: "Add: " + rule.charAt(0).toLowerCase() + rule.slice(1) })]);
  }
  function choice(keep, after, noAdd) {                              // keep(add) -> a promise: the data is kept; `after`: what follows (step DA3p2c); `noAdd`: why Add cannot act here (it stays in its place, greyed)
    return function (shut) {
      var rep, add, done = function (asAdd) {
        return function () {
          rep.disabled = add.disabled = true; var from = location.hash;      // where it was asked: `after` is told, since the reader may have gone on meanwhile (step R-Behind)
          Promise.resolve().then(function () { return keep(asAdd); }).then(function () { shut(); after(from); }, function (e) {
            shut();
            if (e && e.name !== "QuotaExceededError" && !(e instanceof DOMException)) card("The data could not be added", [el("p", { text: "The file could not be joined to the data showing. Nothing was changed. Replace the data with it instead, or upload a file that holds everything." })]);
            else keptWhy(e).then(function (why) { card("The data could not be kept", [el("p", { text: why + " Nothing was changed." })]); });
          });
        };
      };
      rep = tb("Replace the existing data", "pz-go", done(false)); rep.id = "upload-use";
      add = tb("Add to the existing data", "", done(true)); add.id = "upload-add"; if (noAdd) { add.disabled = true; add.title = PORTAL.shell.lang.t(noAdd); }
      return [rep, add, tb("Cancel", "", shut)];
    };
  }
  // A file too large for this device (the owner chose "a message for files too large"): before a byte is read, one fixed rule
  // from the file's size and the memory the browser says the device has, so a tab is not stopped without a word. The lines are
  // estimated (a line of text about 150 bytes, of a workbook, which is packed, about 450). A file is read in parts, in the
  // background (reading below), and each line read takes about 1 KB there (measured: a million lines about 0.3 GB, where a file
  // read whole took 1.3 GB); a page may use about a third of the device's memory, a phone or a tablet about a sixth. Above
  // that the reader is told so, with the remedy, and chooses to read it anyway or not. Nobody else decides.
  function heavy(f, go) {
    var size = f && f.size || 0, xl = /\.xls[xm]$/i.test(f && f.name || ""), lines = Math.round(size / (xl ? 450 : 150));
    var gb = +navigator.deviceMemory || 4, small = false; try { small = matchMedia("(pointer: coarse)").matches; } catch (e) {}
    var room = gb * (small ? 1 / 6 : 1 / 3) * 1073741824 / 1024;      // the lines this device can hold, about
    if (lines <= room) { go(); return; }
    var mb = function (b) { return (b / 1048576).toFixed(b >= 104857600 ? 0 : 1) + " MB"; }, k = function (n) { return n >= 1e6 ? (n / 1e6).toFixed(1) + " million" : (Math.round(n / 1000) * 1000).toLocaleString("en-US"); };
    wrote("A large file was offered: " + f.name);
    card("This file may be too large for this device", [
      el("p", { class: "up-big" }, [el("b", { text: f.name }), document.createTextNode(" · " + mb(size) + ", about " + k(lines) + " lines")]),
      el("p", { text: "This " + (small ? "phone or tablet" : "computer") + " has about " + gb + " GB of memory" + (navigator.deviceMemory ? "" : " (the browser does not say; 4 GB is assumed)") + ", room for about " + k(Math.round(room)) + " lines in a page. Reading more can make the browser stop this tab." }),
      el("p", { text: "For a file this size, put it in the data repository (OpsData, or the inbox), where the build reads it and everyone gets the figures. Or split it by month and add the parts one after another." })],
      function (shut) { var no = tb("Cancel", "", shut), yes = tb("Read it anyway", "pz-go", function () { shut(); go(); }); no.id = "up-big-no"; yes.id = "up-big-go"; return [no, yes]; });
  }
  // what a reader that ran out of memory says, in words
  function tooBig(e) { var m = e && e.message ? e.message : String(e); return /memory|allocation|RangeError|Array buffer|too large/i.test(m + (e && e.name || "")) ? "The file is too large for the memory of this device (" + m + "). Put it in the data repository, where the build reads it, or split it by month." : m; }
  // A file read in parts, in the background (the owner chose "read large files in parts": "not refused and not freezing the
  // tab"). The reader (ingest.js) reads a piece at a time, in a worker where the page allows one, and says how far it is; this
  // window shows it, from the moment the reading takes longer than a blink, with Cancel. work() -> the reader's promise. A
  // reading that is cancelled ends here: nothing is changed and the window says so for a moment.
  function reading(f, work) {
    var back = null, fill, pct, part, left, t0 = Date.now(), stopped = false, last = { phase: "read", done: 0, total: f && f.size || 0 };
    var mb = function (b) { return b >= 1073741824 ? (b / 1073741824).toFixed(1) + " GB" : (b / 1048576).toFixed(b >= 104857600 ? 0 : 1) + " MB"; };
    function paint() {
      if (!back) return;
      var s = last, building = s.phase === "build", share = building ? 1 : s.total ? Math.min(1, s.done / s.total) : 0, spent = (Date.now() - t0) / 1000;
      back.el.classList.toggle("rd-build", building);
      fill.style.width = (building ? 100 : Math.max(2, share * 100)).toFixed(1) + "%";
      pct.textContent = building ? "" : Math.floor(share * 100) + "%";
      part.textContent = building ? "Putting the figures together" : "Reading " + mb(s.done) + " of " + mb(s.total);
      var rest = !building && share > 0.04 && spent > 1.5 ? spent * (1 - share) / share : 0;
      left.textContent = rest >= 1 ? "About " + (rest < 60 ? Math.ceil(rest) + " s" : Math.ceil(rest / 60) + " min") + " left" : "";
    }
    function open() {
      if (back || stopped) return;
      fill = el("i", { class: "rd-fill" }); pct = el("b", { class: "rd-pct" }); part = el("span", { class: "rd-part" }); left = el("span", { class: "rd-left" });
      var stop = tb("Cancel", "", function () { stopped = true; if (IN.progress === hear) IN.progress = null; if (IN.cancel) IN.cancel(hear); shut(); say("Reading stopped. Nothing was changed."); wrote("A file's reading was stopped: " + f.name); });
      stop.id = "reading-stop";
      // a press outside puts the progress away: the reading goes on (observation 457), and so do its × and Escape; Cancel alone stops it
      back = PORTAL.win.open({ id: "reading", cls: "up-card rd-card", back: "rd-back", title: "Reading the file", line: el("p", { class: "rd-file" }, [el("b", { text: f.name }), document.createTextNode(" \u00b7 " + mb(f.size || 0))]), foot: [stop], body: [
        el("div", { class: "rd-track", role: "progressbar", "aria-label": "How far the reading is" }, [fill]),
        el("div", { class: "rd-line" }, [part, el("span", { class: "rd-r" }, [left, pct])]),
        el("p", { class: "rd-note", text: "Read on this device a piece at a time, in the background: the page goes on working. Nothing is sent anywhere." })] });
      paint();
    }
    function shut() { clearTimeout(timer); if (back) { back.close(); back = null; } }
    var timer = setTimeout(open, 450);
    var hear = IN.progress = function (s) { last = s; paint(); };      // who listens: Cancel stops his reading and no other (step HF8)
    return new Promise(function (ok, no) {
      Promise.resolve().then(work).then(function (r) { if (stopped) return; if (IN.progress === hear) IN.progress = null; shut(); ok(r); }, function (e) { if (stopped) return; if (IN.progress === hear) IN.progress = null; shut(); no(e); });
    });
  }
  // ---- the one engine of bringing a file in (PORTAL.bringin, templates/bringin.js; step OL-4, the owner's observations 250 and 253): every
  // place of the shell that brings a file in goes through it; no place makes a picker of its own. Since CS1 (observations 393, 395, 398:
  // "three layers just to upload ... Keep it simple: fewer clicks") a place's Upload, Folder or Drive acts at once (`bringIn` with its way
  // `o.way`); a place of one control shows its three ways right under it (`offer`, the one rail; "never remove a capability already
  // built"); the window (`bringWin`) stays only where no screen stands under it. `srcBring`: a source's newer file,
  // which a folder or a drive can also keep fresh (U12, U13: `keep`, the source's own rule, Replace to start), on the way asked
  var BI_DATA = ".html,.htm,.json,.csv,.xlsx,.xlsm,.xls,.txt,.tsv,.tab";
  function bringIn(o) { var B = PORTAL.bringin; return B ? (o.way ? B.go(o.way, o) : B.offer(o)) : false; }
  function bringWin(o) { return PORTAL.bringin ? PORTAL.bringin.open(o) : null; }
  // the surface an act on a source is asked for: a data source's own page is the third surface (step DA3c2), every other place a dashboard's
  function srcAt() { return PORTAL.sources && PORTAL.sources.idOf(location.hash) ? "data" : "dashboards"; }
  function srcBring(id, way, accept, take) {
    var can = !!id && typeof wtCan === "function" && WT && wtCan(id), w0 = can ? wtGet(id) : null;
    bringIn({ from: "source", where: srcAt(), way: way || "up", makes: [{ id: "data", accept: accept || BI_DATA }], done: function (f) { take(f); },
      keep: can ? { rule: w0 ? w0.rule : "replace", handle: wtHandles[id] || null, folder: function (h, rule) { wtChosen(id, h, rule); }, drive: function (d, rule) { drChoose(id, drOf(d), rule); } } : null });
  }
  // Pages made from a reader's own files (the owner chose "any spreadsheet as a new page"): a file of any shape becomes a KPI page
  // of its own, read on this device and kept in this browser only (the list in localStorage, each file's table in IndexedDB).
  // Each has an address of its own, "#page-<id>", drawn by the one view "sheet". Not in a downloaded file.
  var PG_KEY = "portal.pages", pagesData = {}, PG_MAX = 50;
  function pgList() { try { var a = JSON.parse(localStorage.getItem(PG_KEY) || "[]"); return (Array.isArray(a) ? a : []).filter(function (x) { return x && /^[a-z0-9]{4,12}$/.test(String(x.id)) && x.title; }); } catch (e) { return []; } }      // never cut at the cap: a used source is never dropped (step DM3)
  // ---- what is kept of one's own sources (step DM3): the workspace's one rule (PORTAL.workspace.keeps) with the company's values (`keep`);
  // the cap counts only the sources in use; an unused one set aside stays whole and working, listed under Older sources, where the person
  // brings it back or removes it. Switched in Admin Control (the core row `older`, on both surfaces: a source's figures stand on either).
  var KP = PORTAL.workspace && PORTAL.workspace.keeps;
  // the sources that stand by themselves: every list that offers, shows or counts sources asks this. The figures of a presentation's own charts are no source of a list
  // (step OP1, decision 5981; the rule is PORTAL.sources.tabs.apart): they are kept with it, found by whatever draws on them by their id (`pgList`), and go with it
  function pgApart() { return PORTAL.sources.tabs.apart(pgList()); }
  function pgRoom() { var l = PORTAL.sources.tabs.counted(pgApart()); return KP ? KP.room(l, PG_MAX) : PG_MAX - l.length; }      // a source counts once, whatever its tabs (step MS1a, decision 9617)
  function pgFull() { return pgRoom() <= 0; }
  function pgKeepOn() { return !!KP && (!PORTAL.core || !PORTAL.core.tab || !PORTAL.core.row("older") || (PORTAL.core.allowed("older", "dashboards") && PORTAL.core.allowed("older", "slides"))); }
  function pgPut(l) { try { localStorage.setItem(PG_KEY, JSON.stringify(l)); return true; } catch (e) { return false; } }
  // anything that still uses a source: a dashboard drawn from it or linked to it, or any value kept by a page, a tile, a slide, a
  // presentation, the home or the shelf that names its address (its own dashboard's tiles and the list's own records left out). Wide on
  // purpose: a source wrongly thought used is only kept; one wrongly thought unused is never removed either (only set aside).
  var PG_NOTUSE = { "portal.trail": 1, "portal.recent": 1, "portal.mine": 1, "portal.workspace": 1, "portal.docicons": 1, "portal-labels": 1, "portal.ideas": 1, "portal.watch": 1, "portal.drive-keep": 1, "portal.left": 1 };
  function pgUsed(id) {
    var key = "page-" + id, hit = false;
    pgList().forEach(function (p) { var r = pagesData[p.id]; if (p.id !== id && r && (r.of === id || (r.links || []).concat(r.reads || []).some(function (l) { return l.to === id; }))) hit = true; });
    if (hit || pgFar(id) || pgUnread(id)) return true;      // a slide's canvas is in the browser's database, not among the names walked below (step DH3)
    try { for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (!/^(portal\.|portal-)/.test(k) || k === PG_KEY || PG_NOTUSE[k]) continue;
      var v = localStorage.getItem(k) || ""; if (v.indexOf(key) < 0 && v.indexOf("page:" + id) < 0) continue;
      if (k === "portal.widgets") { try { var w = JSON.parse(v) || {}; delete w[key]; v = JSON.stringify(w); } catch (e) {} if (v.indexOf(key) < 0) continue; }
      if (new RegExp(key + "(?![a-z0-9])").test(v) || v.indexOf("page:" + id) >= 0) return true;
    } } catch (e) { return true; }      // a store that cannot be read: thought used
    return false;
  }
  // as the app opens: what is due is set aside (said once); a source opened or changed keeps its day
  function pgSweep() {
    if (!pgKeepOn() || document.documentElement.hasAttribute("data-file") || viewer()) return;
    var l = pgList(), due = KP.due(pgApart().filter(function (p) { return pagesData[p.id] && !pagesData[p.id].of && !p.tab; }), pgUsed, Date.now(), (PORTAL.company || {}).keep);
    if (!due.length || !pgPut(KP.aside(l, due))) return;
    say(due.length === 1 ? "1 source no longer used was set aside: Data sources, Older sources" : due.length + " sources no longer used were set aside: Data sources, Older sources");
  }
  function pgSeen(id) { if (!KP || !id) return; var l = KP.seen(pgList(), id); if (l) pgPut(l); }
  window.addEventListener("hashchange", function () { var m = /^#page-([a-z0-9]{4,12})$/.exec(location.hash || ""); if (m && pagesData[m[1]]) pgSeen(pagesData[m[1]].of || m[1]); });
  function pgRoute(p) { if (PORTAL.kpiLive) PORTAL.kpiLive.pages["page-" + p.id] = String(p.title); else (PORTAL.kpiNames = PORTAL.kpiNames || {})["page-" + p.id] = String(p.title); var sc = secOf("page-" + p.id);
    // a source by itself (step DA3d1) has no dashboard: no address `#page-<id>`, only its own page below
    if (PORTAL.sources.alone(p)) { if (!(ROUTES["page-" + p.id] || {}).shelved) delete ROUTES["page-" + p.id]; /* (its dashboard is in Recently deleted, step CD1) */ } else ROUTES["page-" + p.id] = { view: "sheet", trail: (sc ? [sc] : []).concat([["page-" + p.id, String(p.title)]]) };
    // a data source's own page (step DA3a): a page from a file, pasted cells or typed figures is a source, at #data-<id>; a dashboard drawn
    // from another's file and an empty one are none
    var dr = PORTAL.sources.route(p.id), dd = pagesData[p.id]; if (dr && dd && !dd.of && dd.cols && (dd.cols.length || pgIsNew(p.id) || (dd.source && dd.source.whole))) ROUTES[dr] = { view: "data", trail: (sc ? [sc] : []).concat([[dr, String(p.title)]]) }; else if (dr) delete ROUTES[dr];
 }
  // ---- a dashboard's own name, changed by a double click on its title (step RN1, decision 2793; the owner's observation 302): one rule for
  // the name a dashboard shows on its page, the home and the trail. A dashboard of one's own: its title in the list of pages, by the rule
  // it was made with (60 letters at most, never another dashboard's name, never empty); the list is the name's one place (its record's
  // title follows it when read). A dashboard of the build: the label the home's Rename… writes (its section's, else its address's), which
  // its title on the page shows from now on. `dashRename` gives "" when kept, else the words that say why not
  function dashNameKey(view) { var s = sxList().filter(function (x) { return !x.own && (x.page ? x.page === view : x.id === view); })[0]; return s ? s.id : view; }
  function dashNameBase(view) { var k = dashNameKey(view), sx = sxOf(k), t = ROUTES[view] && ROUTES[view].trail; return sx ? sx.name : t && t.length ? t[t.length - 1][1] : view; }
  function dashName(view, fallback) { return /^page-/.test(view || "") ? fallback : label(dashNameKey(view), "title", fallback); }
  function dashRename(view, value) {
    var v = String(value == null ? "" : value).replace(/\s+/g, " ").trim().slice(0, 60);
    if (document.documentElement.hasAttribute("data-file") || (PORTAL.shell.viewer && PORTAL.shell.viewer())) return "This copy cannot be changed.";
    var m = /^page-([a-z0-9]{4,12})$/.exec(view || "");
    if (m) {
      var l = pgList(), p = l.filter(function (x) { return x.id === m[1]; })[0]; if (!p) return "This dashboard cannot be renamed here.";
      if (l.some(function (x) { return x !== p && !PORTAL.sources.alone(x) && String(x.title).toLowerCase() === v.toLowerCase(); })) return "A dashboard of that name is there already.";
      p.title = v; try { localStorage.setItem(PG_KEY, JSON.stringify(l)); } catch (e) { return "This browser does not let the page keep it here."; }
      if (pagesData[p.id]) pagesData[p.id].title = v; pgRoute(p);
    } else {
      if (!LABELS.canEdit()) return "This dashboard's name cannot be changed in this copy.";
      LABELS.set(dashNameKey(view), "title", v, dashNameBase(view)); LABELS.save();
    }
    wrote("Dashboard renamed: " + v, view); tellLabels(); return "";
  }
  // ---- a data source's own name, changed by a double click on its page's title (step NE1, decision 9608): one rule. The list of pages is its one
  // place; what reads it (a formula, a join, a dashboard) holds its id, so every place shows the new name. One that is a dashboard's own source is
  // that dashboard: `dashRename`. "" when kept, else why not
  function pgTitled(id, value) {
    if (!pgAlone(id)) return dashRename("page-" + id, value);
    var v = String(value == null ? "" : value).replace(/\s+/g, " ").trim().slice(0, 60), l = pgList(), p = l.filter(function (x) { return x.id === id; })[0]; if (!v || !p) return "This name cannot be changed here.";
    // a tab's page shows its source's name: the name typed there is the source's, kept on its owner, and every tab is named after it (step MS1a)
    if (TB.owner(l, id) !== p) { if (!tbPut(TB.retitle(l, id, v))) return "This browser does not let the page keep it here."; document.title = v + " \u00b7 " + PORTAL.company.productShort; wrote("Data source renamed: " + v); return ""; }
    p.title = v; if (!pgPut(l)) return "This browser does not let the page keep it here."; if (pagesData[id]) pagesData[id].title = v;
    pgRoute(p); document.title = v + " · " + PORTAL.company.productShort; wrote("Data source renamed: " + v); return "";
  }
  // ---- an empty dashboard (step OL-SD, decision 2700; the owner's observation 283: "It is supposed to take me to the existing dashboard,
  // where we can choose tiles or existing data from the already uploaded and available options"): an ordinary dashboard with no file. It
  // is listed and kept exactly as a page from a file is (the list, and its record `page:<id>` in this browser's store), with a table of
  // no column and no row: its tiles take their figures from other dashboards or loaded data ("Figures from…", "Send to…"). Nothing says
  // what kind it is; a rule that must know asks what it holds (`pgNone`: no column, so nothing of its own to count).
  function pgEmpty(title) { return { title: String(title), source: { file: "", rows: 0 }, dims: {}, cols: [], sums: [], labels: {}, rows: [] }; }
  function pgNone(id) { var r = pgData(String(id || "").replace(/^page-/, "")); return !!r && !(r.cols && r.cols.length); }
  // a sheet of a file that holds no table (step WB1): no column either, so every rule of `pgNone` holds for it (nothing to count, never offered
  // for a chart), but it is a data source's tab: listed with its source, opened as a sheet, its cells as the file has them
  function pgSheetOnly(id) { var r = pgData(String(id || "").replace(/^page-/, "")); return !!r && !(r.cols && r.cols.length) && !!(r.source && r.source.whole); }
  // ---- a data source started empty (step NE1, decisions 9600 to 9607; the owner, 23 December 2026: "we give the user the option to create from
  // empty, so then it goes into a data source with empty cells. It's like a new sheet, and the user can paste there, or the user can manually
  // input"). Until its first Save it lives in this page alone (`pgNew`: its entry of the list, where the reader came from): no entry in the list and no
  // record of a source, so Cancel leaves nothing. What was typed in it is kept beside them until it is saved or let go (step SV1, PORTAL.unsaved), under its id with its
  // name: `pgLeft(but)` the newest such sheet, gone on with by `pgStart(it)` under the same id. Its record is a typed one with nothing in it, a sheet of
  // 100 rows by 26 columns; the first save (`pgSave`) puts it in the list, and from there on it is a data source as every other
  // (`pgBorn`: the entry of one whose Save was pressed, so that leaving the page while it is read loses nothing)
  var pgNew = null, pgBorn = {};
  function pgIsNew(id) { return !!pgNew && pgNew.p.id === id; }
  // the one call, `PORTAL.shell.pages.startEmpty()` -> its id ("" where this browser has no room for one more, which it says itself): any screen makes it, the window New data source only calls it
  function pgStart(again) {
    if (again && again.head.tab && tbEntry(tbSrc(again.head.tab.of))) return tbStart(again.head.tab.of, again);      // an empty tab left unsaved: under its source again (step MS1a)
    if (!PORTAL.shell.pages.can()) return ""; if (pgFull()) { card("No room for another data source", [el("p", { text: "This browser keeps up to " + PG_MAX + " sources in use. Remove one in Data sources first." })]); return ""; }
    var id = again && again.id || Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"), t = pgTitle(again && again.head.name || PORTAL.shell.lang.t("My figures")), h = pgNew ? pgNew.from : location.hash; pgLetGo();
    pgNew = { p: { id: id, title: t, file: "Typed figures.csv", when: new Date().toISOString(), alone: true }, from: h && h !== "#" ? h : "#home" };
    pagesData[id] = pgBare(t);
    pgRoute(pgNew.p); location.hash = "#" + PORTAL.sources.route(id); return id;
  }
  // (`src`: the new tabs of that data source alone, for its own page)
  function pgLeft(but, src) { return IN && IN.unsaved ? IN.unsaved.heads().then(function (l) { return l.filter(function (x) { return x.head.fresh && !x.live && x.id.indexOf("~") < 0 && x.id !== but && !pagesData[x.id] && (!src || (x.head.tab && tbSrc(x.head.tab.of) === tbSrc(src))); })[0] || null; }) : Promise.resolve(null); }
  function pgBare(t) { return Object.assign(pgEmpty(t), { source: { file: "Typed figures.csv", rows: 0 }, typed: [[""], [""]], sheet: { v: 2, n: 100, m: 26, at: [0, 1] } }); }      // a typed record with nothing in it: a sheet of 100 rows by 26 columns
  // An empty tab added to a data source (step MS1a: the plus at the foot of its sheet, in Edit): the same empty sheet, in the page alone until
  // its first Save (`pgNew.p.tab`: the source it is for, its name), so Cancel and another address leave nothing behind; saved, it takes its
  // place under the source (`pgSave`), which gets its owner then where it had one tab. -> its id ("" where it cannot be: said)
  // `again`: one left unsaved, gone on with under its id and its name (step SV1)
  function tbStart(id, again) {
    var nid = tbStart0(id, again);      // a step of the tabs' line (F127): taken back, the reader stands in Edit on the tab it was added from; given again, a new empty one
    if (nid && !again) { var st = tbStep(id, { add: nid, undo: function (q) { if (pgIsNew(q.add)) srcLead(id, { edit: true }); }, redo: function (q) { q.add = tbStart0(id); if (q.add) TBL.ids.push(q.add); } }); TBL.ids.push(st.add); }
    return nid;
  }
  function tbStart0(id, again) {
    var sid = tbSrc(id), tabs = tbTabs(sid), o = tbEntry(sid); if (!o || !PORTAL.shell.pages.can()) return "";
    if (tabs.length >= TB.MAX) { say("A data source holds up to " + TB.MAX + " tabs."); return ""; }
    var first = !Array.isArray(o.tabs) ? String(((pagesData[sid] || {}).source || {}).sheet || "") || "Sheet 1" : "", names = first ? [first] : tabs.map(function (t) { return t.name; }), name = TB.free(names, again ? again.head.tab.name : "Sheet " + (tabs.length + 1));
    var nid = again ? again.id : tbNew(), t = TB.named(o.title, name, 2), h = location.hash; pgLetGo();
    pgNew = { p: { id: nid, title: t, file: "Typed figures.csv", when: new Date().toISOString(), alone: true, tab: { of: sid, name: name, first: first } }, from: h && h !== "#" ? h : "#home" };
    pagesData[nid] = pgBare(t); pgRoute(pgNew.p); location.hash = "#" + PORTAL.sources.route(nid); return nid;
  }
  // its first save: its entry stands under the source, by the one rule (`TB.add`); -> the list, or null where it cannot (it is kept by itself then)
  function tbBorn(l, born, data) {
    var bt = born.tab, r = TB.add(l, bt.of, { id: born.id, name: bt.name, file: born.file, when: born.when }, { owner: tbNew(), first: bt.first }); if (!r.list) return null;
    data.title = r.list.filter(function (x) { return x.id === born.id; })[0].title; if (r.owner !== bt.of && typeof wtMove === "function") wtMove(bt.of, r.owner); return r.list;
  }
  function pgGone(p) { delete pagesData[p.id]; pgRoute(p); if (PORTAL.kpiLive) delete PORTAL.kpiLive.pages["page-" + p.id]; }
  function pgLetGo() { if (!pgNew) return; var p = pgNew.p; pgNew = null; if (p.tab) tbAddOver(p.id); if (!pgBorn[p.id]) pgGone(p); }
  function pgSaving(id, on) { var p = pgBorn[id]; if (on) { if (pgIsNew(id)) pgBorn[id] = pgNew.p; return; } delete pgBorn[id]; if (p && !pgIsNew(id)) pgGone(p); }      // its Save pressed; `on` false: it could not be kept
  function pgCancel(id) { if (!pgIsNew(id)) return; var to = pgNew.from; pgLetGo(); location.hash = to; }
  function pgCall(id, v) { if (!pgIsNew(id)) return false; pgNew.p.title = pagesData[id].title = v; pgRoute(pgNew.p); document.title = v + " · " + PORTAL.company.productShort; return true; }      // its name typed in place, until it is saved
  window.addEventListener("hashchange", function () { if (pgNew && location.hash !== "#" + PORTAL.sources.route(pgNew.p.id)) pgLetGo(); });
  function pgTitle(base) { var taken = pgList().map(function (p) { return p.title.toLowerCase(); }), t = base, n = 1; while (taken.indexOf(t.toLowerCase()) >= 0) t = base + " " + (++n); return t; }
  // -> a promise of the new dashboard's id; `o`: { id (asked for by the one-time move below), quiet (no trail line) }
  function pgBlank(into, title, o) {
    o = o || {};
    if (!IN || !IN.keep) return Promise.reject(new Error("This copy of the portal cannot keep a dashboard."));
    if (pgFull()) { say("This browser keeps up to " + PG_MAX + " dashboards. Remove one first."); return Promise.reject(new Error("full")); }
    var t = pgTitle(String(title || "New dashboard").replace(/\s+/g, " ").trim().slice(0, 60) || "New dashboard"), id = o.id || Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a");
    var p = { id: id, title: t, file: "", when: new Date().toISOString() }, d = pgEmpty(t);
    return IN.keep({ data: d, name: "", when: p.when }, "page:" + id).then(function () {
      var l = pgList(); l.push(p); localStorage.setItem(PG_KEY, JSON.stringify(l));
      pagesData[id] = d; if (SEC) SEC.claim("page-" + id); if (SEC && into && into !== "none") SEC.put("page-" + id, into); pgRoute(p); if (!o.quiet) wrote("Dashboard made: " + t, "page-" + id);
      return id;
    });
  }
  // a dashboard just made opens on its editing screen, the rail ready: its address first, then the pencil's own way in once it shows
  function pgEdit(id) {
    location.hash = "#page-" + id; var n = 0;
    (function go() {
      if (location.hash !== "#page-" + id || ++n > 60) return;
      var e = current === "sheet" ? editors.sheet : null, d = null; try { d = e && e.dash ? e.dash() : null; } catch (x) { d = null; }      // only once this dashboard is the page that shows
      if (!(d && String(d.key || "") === "page-" + id && PORTAL.shell.dashOpen && PORTAL.shell.dashOpen("sheet"))) setTimeout(go, 100);
    })();
  }
  // The one-time move of an old My dashboard (plan step U18; PORTAL.sendto.moveMine): one that held tiles becomes an ordinary empty
  // dashboard holding the same tiles, one that held none simply goes; every value the home kept of it (its place, folder, archive,
  // recent and name) follows it or goes. Its own words, page and route are deleted from the code; run again, nothing changes.
  var pagesMoved = (function mineMove() {
    var SX = PORTAL.sendto; if (!SX || document.documentElement.hasAttribute("data-file")) return Promise.resolve();
    var w = null; try { w = JSON.parse(localStorage.getItem("portal.widgets") || "{}"); } catch (e) { return Promise.resolve(); }
    var id = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"), r = SX.moveMine(w, id); if (!r.moved) return Promise.resolve();
    var kept = Promise.resolve();
    try {
      localStorage.setItem("portal.widgets", JSON.stringify(r.widgets));
      var to = r.page && IN && IN.keep ? "page-" + id : null;
      if (to) { var t = pgTitle(r.page.title), when = new Date().toISOString(), l = pgList(); l.push({ id: id, title: t, file: "", when: when }); localStorage.setItem(PG_KEY, JSON.stringify(l)); kept = IN.keep({ data: pgEmpty(t), name: "", when: when }, "page:" + id).then(null, function () {}); }
      pgRekey(["doc-my-dashboard", "my-dashboard"], to);
    } catch (e) {}
    return kept;
  })();
  // every value the home kept of a document (its place, folder, archive, recent, icon and name) follows it to a new key, or goes with it
  function pgRekey(from, to) {
    var SX = PORTAL.sendto; if (!SX) return;
    for (var i = localStorage.length - 1; i >= 0; i--) {
      var k = localStorage.key(i), v = k && /^portal\./.test(k) && k !== "portal.widgets" && k !== PG_KEY ? localStorage.getItem(k) : null; if (!v || !from.some(function (f) { return v.indexOf(f) >= 0; })) continue;
      var x; try { x = JSON.parse(v); } catch (e) { continue; }
      from.forEach(function (f) { x = SX.rekey(SX.rekey(x, f, to), "#" + f, to ? "#" + to : null); });
      localStorage.setItem(k, JSON.stringify(x));
    }
  }
  // A dashboard of sent tiles, the second kind of dashboard, is deleted from the codebase (step OL-SD; the owner's observation 283: "it's
  // also important that this old code is removed"; dashboards already made that way: "Removed, start fresh"). One kept before, in this
  // browser or in a backup just read, is removed as the app opens, with its tiles and every value the home kept of it; no other page
  // is touched. Run again, nothing changes.
  (function sentGone() {
    if (document.documentElement.hasAttribute("data-file")) return;
    var all = []; try { all = JSON.parse(localStorage.getItem(PG_KEY) || "[]"); } catch (e) { return; }
    if (!Array.isArray(all)) return; var gone = all.filter(function (x) { return x && x.sent && /^[a-z0-9]{4,12}$/.test(String(x.id)); }); if (!gone.length) return;
    try {
      localStorage.setItem(PG_KEY, JSON.stringify(all.filter(function (x) { return !(x && x.sent); })));
      var w = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}; gone.forEach(function (p) { delete w["page-" + p.id]; }); localStorage.setItem("portal.widgets", JSON.stringify(w));
      gone.forEach(function (p) { pgRekey(["page-" + p.id], null); });
    } catch (e) {}
  })();
  var pagesIn = Promise.resolve();
  if (IN && IN.any && !document.documentElement.hasAttribute("data-file")) {
    var pgRecs = {};
    // only each source's head is read as the app opens (step DA3p2b): its rows when its page or a dashboard of it is opened (`pgLoad`)
    // (a source small enough to be typed, 59 rows by 12 columns, is read whole at once: a table on a slide reads its cells as it is drawn)
    pagesIn = pagesMoved.then(vsFinish).then(function () { return Promise.all(pgList().map(function (p) { return (IN.head || IN.kept)("page:" + p.id).then(function (rec) { return rec && rec.data && !PORTAL.sources.loaded(rec.data) && pgSmall(rec.data) ? IN.kept("page:" + p.id).then(function (w) { return w || rec; }, function () { return rec; }) : rec; }).then(function (rec) { if (rec && rec.data && (rec.data.rows || rec.data.of)) { rec.data.title = String(p.title); if (PORTAL.sources.tickOnes(rec.data)) rec.tile = null; pagesData[p.id] = rec.data; pgRecs[p.id] = rec; pgBriefs[p.id] = PORTAL.sources.briefOf(rec.tile); pgHealths[p.id] = PORTAL.sources.healthOf(rec.health); pgRoute(p); } }, function () {}); })) })
      .then(function () { return pgAdopt(pgRecs); });
    pagesIn.then(function () { setTimeout(function () { Object.keys(pagesData).forEach(function (x) { fmToday(x); fmRules(x); }); }, 300); });      // a small source is read whole here
    Promise.all([pagesIn, cvIn]).then(function () { setTimeout(pgSweep, 1500); });      // step DM3: once the pages and the switches are in
  }
  // ---- a source's rows read only when it is opened (step DA3p2b, decisions 9113 to 9117; the owner, 21 December 2026: "a data source is
  // stored in pieces and read only when its page or a dashboard of it is opened"). `pagesData` holds each kept record's head as the app
  // opens (its rows as { n, parts }); `pgLoad(id)` is the one place that reads rows: those of every source the page needs
  // (PORTAL.sources.needs: the source, a drawn dashboard's own, the sources it is linked with) that are not in memory yet, each whole
  // (IN.kept), into `pagesData`, where they stay for the visit. A source is asked once: a second ask waits on the first. A record
  // changed meanwhile (a save) is never put back by a read that started before it. -> a promise of the page's record (pgData)
  var pgReading = {}, pgLost = {}, pgBriefs = {}, pgHealths = {}, pgWhole = {};      // pgWhole: the record whose rows a kept summary is of (step FX14)
  // what the home's tile of a dashboard says of its source (the owner, 21 December 2026, DA3p2b-1: "Keep a small summary"): worked out
  // from the rows where they are in, else the summary kept beside its head (PORTAL.sources.brief), else none (a source kept before it, or before it held each figure: step FX29)
  // a source's health (step DA5b): worked out from its rows where they are in (PORTAL.sources.health, once per list of rows and of
  // checks), else the two counts kept beside its head, else none (no check kept, or a source kept before it and not read since)
  function pgHealth(id) { var b = pgBase(String(id || "").replace(/^page-/, "")), d = pagesData[b], S = PORTAL.sources; if (!d || d.of || !S || !S.health) return null; return S.loaded(d) ? S.health(d) : pgHealths[b] || null; }
  // while the record read stands unchanged its kept summary is of its very rows, so no row is passed over for the tile (step FX14: the first
  // return from a large dashboard to the home); any save gives it up (`pgSave`), and it is worked out from the rows as they are then, once
  function pgBrief(id) { var b = pgBase(String(id || "").replace(/^page-/, "")), d = pagesData[b], S = PORTAL.sources; if (!d || !S || !S.brief) return null; if (!S.loaded(d) || (pgBriefs[b] && pgWhole[b] === d)) return pgBriefs[b] || null; if (PORTAL.ledger) PORTAL.ledger.did("brief"); pgWhole[b] = d; return (pgBriefs[b] = S.brief(d)); }
  function pgNeeds(id) { var S = PORTAL.sources; return S && S.needs ? S.needs(String(id || "").replace(/^page-/, ""), pagesData) : []; }
  function pgState(id) { var st = ""; pgNeeds(id).forEach(function (x) { if (PORTAL.sources.loaded(pagesData[x])) return; if (pgLost[x]) { if (PORTAL.sources.needs(String(id).replace(/^page-/, ""), pagesData, true).indexOf(x) >= 0) st = st || "lost"; } else st = "reading"; }); return st; }
  function pgReady(id) { return !pgState(id); }
  // how the sources a page draws on are kept, as one short text, no row read (step R-Behind, F535): the mark the store gave the writing of their rows, and a print of what else their figures and their
  // names come from. The same text while nothing of them changed; another with a newer file, a kind, a name or a column changed, and once the rows are in. Asked by a slide's small drawing
  // (`mini`, templates/canvas/renderer.js), which is remembered by it
  var pgRowsN = 0;
  function pgAsKept(id) {
    var L = PORTAL.ledger, S = PORTAL.sources, own = String(id || "").replace(/^page-/, ""), ids = pgNeeds(own); if (!L || !S) return ""; if (ids.indexOf(own) < 0) ids = ids.concat([own]);
    return ids.map(function (x) {
      var d = pagesData[x], r = d && d.rows, k = d && d.look; if (!d) return ""; if (!d.of && !S.loaded(d)) return "-";
      return (!Array.isArray(r) ? "" : (IN && IN.mark && IN.mark(r)) || L.once(r, "\u0001kept", function () { return String(++pgRowsN); })) + "." + L.print(JSON.stringify([d.cols, d.sums, d.avg, d.month, d.labels, d.names, d.calc, d.kinds, d.links, d.forms, k && [k.wear, k.mine, k.tot, k.per], (d.sheet || {}).wr]))
        + Object.keys(d.dims || {}).sort().map(function (g) { return "." + L.print([d.dims[g] || []]); }).join("");
    }).join("|");
  }
  function pgLoad(id) {
    id = String(id || "").replace(/^page-/, "");
    var S = PORTAL.sources, ids = pgNeeds(id).filter(function (x) { return !S.loaded(pagesData[x]) && !pgLost[x]; });
    return Promise.all(ids.map(function (x) {
      if (pgReading[x]) return pgReading[x];
      var was = pagesData[x];
      return (pgReading[x] = (IN && IN.kept ? IN.kept("page:" + x) : Promise.resolve(null)).then(function (rec) {
        if (pagesData[x] !== was) return;
        if (!rec || !rec.data || !S.loaded(rec.data)) { pgLost[x] = 1; return; }
        if (S.tickOnes(rec.data)) rec.tile = null; var p = pgList().filter(function (q) { return q.id === x; })[0]; rec.data.title = p ? String(p.title) : was.title; pagesData[x] = rec.data; farWas[x] = farWas[x] || farMark(x); fmToday(x); fmRules(x);
        var tl = S.briefOf ? S.briefOf(rec.tile) : null; if (tl) { pgBriefs[x] = tl; pgWhole[x] = rec.data; }
        // a source kept before its summary was as it is (the owner's DA3p2b-1; step FX29): its summary written beside its head now that it is read
        if (!tl && S.brief) { pgBriefs[x] = S.brief(rec.data); pgWhole[x] = rec.data; if (pgBriefs[x] && IN.tile) IN.tile("page:" + x, pgBriefs[x]); }
        // a source whose checks were kept before its health was (step DA5b): its two counts written beside its head now that it is read
        var hl = !rec.health && S.health ? S.health(rec.data) : null; if (hl && IN.tile) IN.tile("page:" + x, null, hl);
      }, function () { if (pagesData[x] === was) pgLost[x] = 1; }).then(function () { delete pgReading[x]; }));
    })).then(function () { return pgData(id); });
  }
  // an act that reads a source's rows runs once they are in: at once where they are (so a window opens as it did), else after `pgLoad`
  // (-> what `fn` gives where the rows are in, else a promise of it)
  function pgThen(id, fn) { return pgReady(id) ? fn() : pgLoad(id).then(function () { if (pgState(id) === "lost") throw new Error("The rows of this data source could not be read in this browser."); return fn(); }); }
  // the editing screen opened (step DA3p2b): its Blocks and Insert a figure list every source's charts, so the rows of those not read yet are read in
  // the background, one source after another
  function pgAll() { pgList().reduce(function (q, p) { return q.then(function () { return pgState(p.id) === "reading" ? pgLoad(p.id) : null; }); }, Promise.resolve()); }
  if (IN && IN.kept && !document.documentElement.hasAttribute("data-file") && window.MutationObserver) new MutationObserver(function () { if (document.documentElement.hasAttribute("data-ed")) pagesIn.then(pgAll); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-ed"] });
  // What is shown or written whole waits for the rows it names (step DA3p2b; the coordinator's review): a presentation presented, a file
  // written and the editing screen's Preview never carry "Reading the figures…", and a window that lists every source's charts (Blocks,
  // Insert a figure, a tile's + Add a block; Add a chart reads a source's rows once it is chosen, step AC1) never lists a source short. A click on one of these is held while the rows
  // it needs are read, then given again (the shell's own answer; the presentation's and the editing screen's code are not touched)
  // the sources a slide, a presentation or a dashboard's tile names (`from: "page-<id>"`, a table linked to a data set `ln.s`), and the
  // dashboard that shows, whose rows are not in yet
  function pgNamed() {
    var ids = {}, add = function (x) { if (x && pagesData[x]) ids[x] = 1; };
    function walk(v, d) {
      if (!v || typeof v !== "object" || d > 16) return; if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) walk(v[i], d + 1); return; }
      if (typeof v.from === "string") { var m = /^page-([a-z0-9]{4,12})$/.exec(v.from); if (m) add(m[1]); }
      if (v.ln && typeof v.ln.s === "string") add(v.ln.s);
      if (typeof v.fm === "string") PORTAL.formula.fars(v.fm).forEach(function (f) { add(f[0]); });      // a table's formula that reads a source (step FS2)
      for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k) && v[k] && typeof v[k] === "object") walk(v[k], d + 1);
    }
    try { walk(cvRead().slides, 0); } catch (e) {}
    try { walk(JSON.parse(localStorage.getItem("portal.widgets") || "{}"), 0); } catch (e) {}
    var h = /^#page-([a-z0-9]{4,12})$/.exec(location.hash || ""); if (h) add(h[1]);
    return Object.keys(ids).filter(function (x) { return pgState(x) === "reading"; });
  }
  function pgEvery() { return pgList().map(function (p) { return p.id; }).filter(function (x) { return pgState(x) === "reading"; }); }
  // -> null where nothing is to be read, else a promise once it is
  function pgHold(ids) { return ids.length ? ids.reduce(function (q, x) { return q.then(function () { return pgLoad(x); }); }, Promise.resolve()) : null; }
  function pgFirst(fn, ids) { var w = pgHold(ids || pgNamed()); if (!w) return fn(); var n = say("Reading the figures\u2026"); return w.then(function () { PORTAL.said.hush(n); return fn(); }); }      // the message goes as the rows are in (step FX26)
  var PG_SHOWS = "#portal-present, #portal-save, #ed-preview", PG_LISTS = '#ed [data-tool="blocks"], #ed-figin, .fb-add';
  if (IN && IN.kept && !document.documentElement.hasAttribute("data-file")) document.addEventListener("click", function (e) {
    var t = e.composedPath ? e.composedPath()[0] : e.target, b = t && t.closest ? t.closest(PG_SHOWS + ", " + PG_LISTS) : null; if (!b || b.__pgHeld) return;
    var w = pgHold(b.matches(PG_SHOWS) ? pgNamed() : pgEvery()); if (fmBusy()) w = (w || Promise.resolve()).then(function () { return farQ; });      // (step DW1, F579) nothing is shown to a room or written into a file while its figures are worked out anew
    if (!w) return;
    e.preventDefault(); e.stopImmediatePropagation(); var n = say("Reading the figures\u2026");
    w.then(function () { PORTAL.said.hush(n); if (!b.isConnected) return; b.__pgHeld = 1; try { b.click(); } finally { b.__pgHeld = 0; } });
  }, true);
  // the router's one wait (step DA3p2b): a dashboard's or a data source's page whose rows are being read is drawn again once they are in
  function pgWait(h) {
    var r = ROUTES[h], v = r && r.view, m = v === "sheet" ? /^page-([a-z0-9]{4,12})$/.exec(h) : null, id = m ? m[1] : v === "data" && PORTAL.sources ? PORTAL.sources.idOf("#" + h) : "";
    return id && pgState(id) === "reading" ? pgLoad(id) : null;
  }
  function pgAfter(fn) { return function (id) { var a = arguments; return pgThen(id, function () { return fn.apply(null, a); }); }; }
  // figures of the reader's own, kept as a data set without leaving the page that asked (a chart on a slide from a file or from
  // typed figures): read by the same fixed rules as a page from a file, kept the same way, listed in Sources
  function pgQuiet(name, bytes, title, extra) {
    if (!IN || !IN.any) return Promise.reject(new Error("This copy of the portal cannot read a file."));
    if (pgFull()) return Promise.reject(new Error("This browser keeps up to " + PG_MAX + " data sets and pages made from files. Remove one in Data sources first."));
    return (typeof Blob !== "undefined" && bytes instanceof Blob ? reading(bytes, function () { return IN.any(name, bytes); }) : IN.any(name, bytes, extra && extra.kinds && Object.keys(extra.kinds).length ? { kinds: extra.kinds } : undefined)).then(function (got) {
      var d = got.data, id = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"), p = { id: id, title: String(title || "").replace(/\s+/g, " ").trim().slice(0, 60) || d.title, file: name, when: new Date().toISOString() };
      d.title = p.title; pgAsks(d, got.notes); if (extra && extra.typed) { var tg = pgTidy(extra.typed); if (tg.length > 1) d.typed = tg; }      // figures typed into the grid are kept as typed, to be changed there later
      if (extra && extra.tpl) { var tp0 = typeof extra.tpl === "function" ? extra.tpl(d) : extra.tpl; if (tp0) d.tpl = tp0; } fmRuled(d);      // tiles described with the figures (the assistant: by the figures' own keys)
      return IN.keep({ data: d, name: name, when: p.when }, "page:" + id).then(function () { if (PORTAL.ideabox) PORTAL.ideabox.made("dash:page-" + id);
        var l = pgList(); l.push(p); localStorage.setItem(PG_KEY, JSON.stringify(l)); pagesData[id] = d; pgRoute(p); wrote("Figures of your own kept: " + p.title);
        return { key: "page-" + id, title: p.title, notes: got.notes };
      }, function (e) { return keptWhy(e).then(function (why) { throw new Error(why); }); });
    });
  }
  // Make a dashboard (step DA3d3, the owner's D-19): the window asked of a source that exists, once its rows are read.
  // The one way a dashboard gets figures: never from a file
  function pgAsk(id, into) { id = pgBase(String(id || "")); return pgThen(id, function () { brOpen(null, into && into !== "none" ? into : null, false, null, { of: id }); }); }
  // A workbook with several sheets (the owner: "handle that without any hassle, with all possible error handling"; since step MS1a, decisions
  // 9616 to 9631, the owner, 23 December 2026: "One data source with tabs"): every sheet is shown with what was read from it, in the
  // workbook's own order. The ones that hold a table are ticked and become **one data source with a tab a sheet**, named once (the file's
  // name) and each tab by its sheet's name, which can be changed; a sheet that cannot become one says why (empty, charts alone, no table);
  // what a sheet hides is read too and said. The second choice of the same window makes a data source of each ticked sheet instead, as
  // before the step (never a capability removed). What the window shows is PORTAL.sources.tabs.offer's; kept whole or not at all (`tbMake`).
  // `via`: the folder or drive the file came from, which the data source made stays connected to
  function pgSheets(f, all, via) {
    var S = PORTAL.sources, W1 = "data source", WN = "data sources", to = function (id) { return "#" + S.route(id); };
    var O = TB.offer(all), taken = pgList().map(function (p) { return p.title.toLowerCase(); });
    var name = el("input", { type: "text", id: "page-name", maxlength: "60", value: S.titled(String(f.name).replace(/\.[a-z0-9]{1,5}$/i, ""), taken), "aria-label": "Name of the " + W1 });
    var items = O.items.map(function (x) { return { x: x, o: all[x.at], on: x.on, name: x.can ? el("input", { type: "text", maxlength: "60", value: x.name, "aria-label": "Name of the tab for the sheet " + x.sheet }) : null }; });
    var list = el("div", { class: "sh-list sh-tabs", role: "group", "aria-label": all[0].of === "page" ? "Tables of the page" : all[0].of ? "Lists of the file" : "Sheets of the workbook" }), said = el("p", { class: "sh-said", role: "status" }), go, each;
    function count() { return items.filter(function (i) { return i.on; }).length; }
    function paint() {
      list.textContent = "";
      items.forEach(function (it, ix) {
        var o = it.o, x = it.x, nt = o.notes, facts = o.data && !o.data.cols.length ? "No table on this sheet: it comes in as it stands." : o.data ? nt.rows.toLocaleString("en-US") + (nt.rows === 1 ? " row" : " rows") + " · " + (nt.sums.length ? "adds up " + nt.sums.slice(0, 3).join(", ") + (nt.sums.length > 3 ? " and " + (nt.sums.length - 3) + " more" : "") : "rows are counted") + (nt.dims.length ? " · by " + nt.dims.slice(0, 3).join(", ") + (nt.dims.length > 3 ? " and " + (nt.dims.length - 3) + " more" : "") : "") + (nt.month ? " · months from " + nt.month : "") : x.why;
        var tick = el("button", { type: "button", class: "sh-tick" + (it.on ? " on" : ""), role: "checkbox", "aria-checked": it.on ? "true" : "false", "aria-label": (it.on ? "Leave out " : "Take ") + o.sheet, title: o.data ? (it.on ? "Leave this sheet out" : "Make a tab from this sheet") : "This sheet cannot become a tab" }, [icon(["M5 12.5l4.5 4.5L19 7.5"])]);
        if (!o.data) tick.disabled = true;
        tick.addEventListener("click", function () { if (!it.on && count() >= O.max) { said.textContent = O.full; return; } it.on = !it.on; said.textContent = ""; paint(); });
        // a row (the review of 23 December 2026): the switch and the tab's name, typed in the one field (a sheet that is no tab: its name as words);
        // under them, on the field's left edge, what was read, what the sheet hides and the rows not counted, a line each
        if (it.name) { it.name.disabled = !it.on; it.name.title = "The sheet " + o.sheet; }
        var row = el("div", { class: "sh-row" + (it.on ? " on" : "") + (o.data ? "" : " off"), "data-sheet": String(ix) }, [tick, it.name || el("b", { class: "sh-nm", translate: "no", text: o.sheet }),
          el("div", { class: "sh-t" }, [el("small", { text: facts }), o.hidden ? el("small", { class: "sh-hid sh-hsh", text: "This sheet is hidden in the workbook." }) : null, x.line ? el("small", { class: "sh-hid", text: x.line }) : null].concat(x.notes.map(function (t) { return el("small", { class: "sh-hid sh-bes", text: t }); })).concat([
            // the rows that are no rows of the table (a title over it, a total under it), as one sentence (`brOutSaid`)
            o.data && nt.out && brOutSaid(nt.out) ? el("small", { class: "sh-hid sh-out", text: brOutSaid(nt.out) }) : null]).concat(o.data ? brAgain(nt.out).concat(nt.names ? brLines(nt, true) : [], brNotes(nt)).map(function (t) { return el("small", { class: "sh-hid sh-names", text: t }); }) : []))]);
        list.appendChild(row);
      });
      var c = count(); if (go) { go.disabled = !c; each.disabled = !c; each.hidden = c < 2; }
      midCut(list);
    }
    // the names as typed, each tab's once (capitals aside)
    function picked() { var used = []; return items.filter(function (i) { return i.on; }).map(function (it) { var n = TB.free(used, (it.name.value || "").replace(/\s+/g, " ").trim().slice(0, 60) || it.x.name); used.push(n); return { it: it, name: n }; }); }
    function failed(shut, e, made) {
      shut(); keptWhy(e).then(function (why) { card(made && made.length ? "Not every page could be kept" : "The " + W1 + " could not be kept", (made && made.length ? [el("p", { text: made.length + " were made (" + made.map(function (p) { return p.title; }).join(", ") + ")." })] : []).concat([el("p", { text: why }), made && made.length ? null : el("p", { text: "Nothing was made." })]), null, { closed: function () { if (made && made.length) location.hash = to(made[0].id); } }); });
    }
    // a page of several tables and a JSON file of several lists come the same way (step RD1, F389 and F392): the largest table is ticked and the others are offered, a file's lists are all ticked
    var of = all[0].of; card(of === "page" ? "This page has " + all.length + " tables" : of ? "This file has " + all.length + " lists" : "This workbook has " + all.length + " sheets", [el("p", { text: f.name }), el("p", { text: of === "page" ? "The largest is ticked. One data source with a tab for each table you tick." : of ? "One data source with a tab for each list you tick." : "One data source with a tab for each sheet you tick." }), el("label", { class: "sh-name" }, [el("span", { text: "Name of the " + W1 }), name]), list, said].concat(O.said.map(function (t) { return el("p", { class: "sh-note", text: t }); })).concat([
      el("p", { text: "The file is read on this device and kept in this browser only. Nothing is sent anywhere." })]),
      function (shut) {
        go = tb("Make the " + W1, "pz-go", function () {
          var pk = picked(); if (!pk.length) return;
          if (pgRoom() < 1) { said.textContent = "This browser keeps up to " + PG_MAX + " pages made from files. Remove one first."; return; }
          go.disabled = each.disabled = true;
          var base = (name.value || "").replace(/\s+/g, " ").trim().slice(0, 60) || String(f.name).replace(/\.[a-z0-9]{1,5}$/i, ""), title = S.titled(base, taken);      // two pages never share a name
          pk.forEach(function (x) { if (x.it.o.notes.cols) brFilters(x.it.o.data, x.it.o.notes); x.id = tbNew(); });      // the tabs' ids first: a formula of one sheet reads another's tab by it (step WB1b)
          var fms = pgFormulasAll(pk.map(function (x) { return { id: x.id, sheet: x.it.o.sheet, d: x.it.o.data, notes: x.it.o.notes }; })) || { n: 0, kept: 0 };      // every sheet's formulas with its tab (step MS1b)
          pk.forEach(function (x) { pgAsks(x.it.o.data, x.it.o.notes); });      // and of every sheet which line holds its names (step HF3)
          tbMake(f.name, pk.map(function (x) { return { d: x.it.o.data, name: x.name, file: f.name + " · " + x.it.o.sheet, id: x.id }; }), title).then(function (m) {
            shut(); wrote("Data source brought in: " + title + (m.n > 1 ? ", " + m.n + " tabs" : ""), "home");
            if (via && typeof srcConnect === "function") srcConnect(m.id, via);
            say(sayAll([m.n > 1 ? "The " + W1 + " “" + title + "” is ready, with " + m.n + " tabs." : "The " + W1 + " “" + title + "” is ready.", fms.n ? S.formulasSaid(fms) : "", S.macros(f.name)])); location.hash = to(m.first);
          }, function (e) { failed(shut, e, null); });
        }); go.id = "page-make";
        // the second choice: a data source of each ticked sheet, by itself, under its tab's name (as the window made them before step MS1a)
        each = tb(of === "page" ? "A " + W1 + " of each table" : of ? "A " + W1 + " of each list" : "A " + W1 + " of each sheet", "", function () {
          var pk = picked(), room = pgRoom(), used = taken.slice(), made = [], when = new Date().toISOString(); if (!pk.length) return;
          if (pk.length > room) { said.textContent = room > 0 ? "This browser has room for " + room + " more page" + (room === 1 ? "" : "s") + ". Leave one out first, or remove a page you no longer need." : "This browser keeps up to " + PG_MAX + " pages made from files. Remove one first."; return; }
          go.disabled = each.disabled = true;
          pk.forEach(function (x) { x.id = tbNew(); }); pgFormulasAll(pk.map(function (x) { return { id: x.id, sheet: x.it.o.sheet, d: x.it.o.data, notes: x.it.o.notes }; }));      // ids first, as for tabs: a sheet's formula reads the source another sheet becomes (step WB1b)
          var next = function (k) {
            if (k >= pk.length) return Promise.resolve();
            var it = pk[k].it, d = it.o.data, id = pk[k].id, title = S.titled(pk[k].name, used); pgAsks(d, it.o.notes);
            used.push(title.toLowerCase()); d.title = title;
            var p = { id: id, title: title, file: f.name + " · " + it.o.sheet, when: when, alone: true };
            return IN.keep({ data: d, name: f.name, when: when }, "page:" + id).then(function () { var l = pgList(); l.push(p); localStorage.setItem(PG_KEY, JSON.stringify(l)); pagesData[id] = d; pgRoute(p); made.push(p); return next(k + 1); });
          };
          next(0).then(function () { shut(); wrote(made.length + " " + (made.length === 1 ? W1 : WN) + " made from " + f.name, "home"); say(made.length === 1 ? "The " + W1 + " “" + made[0].title + "” is ready." : made.length + " " + WN + " are ready: " + made.map(function (p) { return p.title; }).join(", ") + "."); location.hash = to(made[0].id); },
            function (e) { failed(shut, e, made); });
        }); each.id = "page-each";
        paint();
        return [go, each, tb("Cancel", "", shut)];
      }, { cls: "up-wide" });
    paint();
  }
  // ---- "Bring your figures" (piece 4 of the studio): one window to bring a file in (or, since step NE1, to start with an empty sheet); then what was
  // read, one line per column with its kind as a row of icons (the month, a grouping, a figure added up or averaged, left out),
  // changed by a click and read again at once by the same reader (IN.any with map.kinds); a map of the dashboard that will be
  // built (PORTAL.kpiHost.auto, the engine's fixed rules); then the dashboard itself, complete at once, to be adjusted.
  // `pick`: the device's file picker opens at once (a button that says "a page from a file").
  var BR_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var BR_KINDS = PORTAL.sources.KINDS;      // what a column can be: the one list, the data page's column heads read it too (step DA3a)
  var BR_WHY = { empty: "empty on every row", same: "same on every row", date: "a second date: grouped by its months", units: "two units in it: not added up", chosen: "" };
  function brDesc(d) {                                                // a data set as the engine's description, for the map of what will be built
    var M = {}, half = d.rows.length / 2, mo = {}, mi = d.cols.indexOf("month");
    d.sums.forEach(function (k) { M[k] = { label: d.labels[k], avg: (d.avg || []).indexOf(k) >= 0 }; }); M.rows = { label: "Rows" };
    var th = PORTAL.kpiHost && PORTAL.kpiHost.things ? PORTAL.kpiHost.things(d) : null; if (th) M.rows = { label: th.label, things: th.things };
    if (mi >= 0) d.rows.forEach(function (r) { if (r[mi]) mo[r[mi]] = 1; });
    var dims = Object.keys(d.dims).map(function (k, i) { var n = d.dims[k].length; return { key: k, label: d.labels[k], n: n, late: PORTAL.inserts.late(n, d.rows.length), i: i }; })
      .sort(function (a, b) { return (a.n > half ? 1 : 0) - (b.n > half ? 1 : 0) || a.i - b.i; });
    return { key: "br", measures: M, dims: dims, months: Object.keys(mo).length, rows: d.rows.length };
  }
  // what the reader did with a table, in words (values in, words out): the window says it under what was read, a data source started empty
  // after its first save (step NE1). `brOut(out)`: the rows not counted, with their counts, as parts of one sentence; `brRead(notes)`: the rest
  function brOut(out) {
    var parts = [], l = [], put = function (n, one, many) { if (n) parts.push(n + (n === 1 ? one : many)); };
    put(out.total, " total row", " total rows"); put(out.sub, " sub-total row", " sub-total rows"); put(out.grand, " grand total row", " grand total rows"); put(out.title, " title row", " title rows"); put((out.under || {}).n, " note", " notes"); var alone = !parts.length; put(out.again, " line that repeats the names", " lines that repeat the names"); if (!parts.length) return l;      // (step R-Read-3: a list printed page by page)
    parts.forEach(function (t, i) { if (i) l.push(", "); l.push(t); }); return l.concat([alone && !out.counted ? ": not counted." : out.counted ? ": counted as rows like any other." : ": not counted, so figures aren't doubled."]);
  }
  // the same as one sentence, for a line that stands by itself (a sheet's row in the window of sheets, step MS1a): "1 total row is not counted, so figures are not doubled."
  // (the lines that repeat the names are a sentence of their own: `brAgain`, step R-Read-3)
  function brAgain(out) { var n = (out && out.again) || 0; return !n ? [] : [(n === 1 ? "1 line that repeats the names is " : n + " lines that repeat the names are ") + (!out.counted ? "not counted." : n === 1 ? "counted as a row like any other." : "counted as rows like any other.")]; }
  function brOutSaid(out) {
    if (out && out.again) out = Object.assign({}, out, { again: 0 });
    var l = brOut(out); if (!l.length) return "";
    var names = l.slice(0, -1).join(""), one = l.length === 2 && /^1 /.test(names);
    return names + (out.counted ? (one ? " is counted as a row like any other." : " are counted as rows like any other.") : (one ? " is" : " are") + " not counted, so figures are not doubled.");
  }
  // a workbook's formulas come in with its record (step MS1b): what the reader handed (`notes.fm`) becomes the record's words and its kept sheet's
  // formulas by the one rule (PORTAL.sources.formulas), as a file's source keeps them once it holds more than its rows; nothing was changed by
  // hand, and the two counts stay with the record. -> what is said of them ({ n, kept, why }), null where no cell of the table held one
  function pgFormulas(d, notes) { return pgFormulasAll([{ id: "", sheet: String((d && d.source && d.source.sheet) || ""), d: d, notes: notes }]); }
  // Every sheet of a workbook at once (step WB1b, decisions 9945 to 9959): `items` [{ id: the id its tab has or will have, sheet: its name in the file, d, notes,
  // there?: a tab that stands already and is only read }] in the workbook's order, so a formula that reads another sheet reads that sheet's tab
  // (PORTAL.sources.formulasAll), a name what it stands for, a table's column its cells. What a tab reads of the others is kept as FS2 keeps it (`reads`), so
  // a save of the one is followed in the other. -> { n, kept, why } of them all, null where no formula came in
  function pgFormulasAll(items) {
    var S = PORTAL.sources, live = items.filter(function (x) { return x && x.d; }), all = { n: 0, kept: 0, why: {} };
    var G = live.map(function (x) { var g = !x.there && x.notes && x.notes.grid; return g && g.rows.length && (g.head >= 0 || !x.d.cols.length) ? g : null; });      // (a sheet with no table: no row of headings, `head` -1)
    var got = S.formulasAll(live.map(function (x, i) { return { id: x.id, sheet: x.sheet, d: x.d, fm: G[i] && x.notes.fm ? x.notes.fm : null, whole: G[i] ? G[i] : x.there && x.d.source && x.d.source.whole ? { n: 1, m: 1 } : null, book: (x.notes && x.notes.book) || null }; }));
    live.forEach(function (x, i) {
      if (x.there) return; var d = x.d, notes = x.notes, g = G[i], said = null; if (notes) delete notes.book;
      // a workbook's sheet stands as it is (step WB1): its own words, every cell at its address, are kept as a sheet started empty keeps them
      // (`typed`, the sheet's row of each where some are empty, the row of the headings); its formulas keep their own addresses
      if (g) {
        var fmW = got[i], gaps = g.at.some(function (r, k) { return r !== k; });
        d.typed = g.rows; d.sheet = Object.assign({ v: 2, n: g.n }, gaps ? { at: g.at } : null, fmW ? { fm: fmW.sheet.fm } : null, fmW && fmW.sheet.ov ? { ov: fmW.sheet.ov } : null, fmW && fmW.sheet.fa ? { fa: fmW.sheet.fa } : null, g.wr ? { wr: g.wr } : null, g.nf ? { nf: g.nf } : null, g.mg ? { mg: g.mg } : null, g.wr || g.nf ? { pc: 1 } : null); S.tongued(d.sheet, notes.tg || (fmW && { id: fmW.said.tg })); d.source = Object.assign({}, d.source, { edits: { cells: 0, rows: 0, cols: 0 }, whole: true }, g.head > 0 || (g.head === 0 && IN.page.namesAt(g.rows.slice(0, 25))) ? { head: g.head } : null, fmW ? { fm: fmW.said } : null);      // `whole`: the record is a workbook's sheet as it is
        var we = g.wr && S.worn(d); if (we) d.source.wear = we; delete notes.fm; delete notes.grid; delete notes.at; delete notes.outside; said = fmW ? fmW.said : null;
        if (fmW && fmW.reads.length) d.reads = fmW.reads.map(function (to) { return { at: "", to: to, key: "!" }; });      // the tabs its formulas read, by their cells
      } else {
        var fm = notes && notes.fm, old = fm && d ? S.formulas(d, fm) : null; if (notes) delete notes.fm;
        if (old) { d.typed = old.typed; d.sheet = old.sheet; d.source = Object.assign({}, d.source, { edits: { cells: 0, rows: 0, cols: 0 }, fm: old.said }); said = old.said; }
      }
      if (said) { all.n += said.n; all.kept += said.kept; Object.keys(said.why).forEach(function (k) { all.why[k] = (all.why[k] || 0) + said.why[k]; }); }
    });
    return all.n ? all : null;
  }
  // a newer file's own formulas come alive with it, as a file's do when it is first brought in (step MS1b; the coordinator's review, 24 December
  // 2026: "77 to 0", and nothing said). `d`: the table as it will be kept, under the page's own keys (a column of the file is found by its
  // heading); `got`: what the reader made of the sheet; `old`, `fresh`: with Add, the record before and how many rows this file brings, which
  // stand after the rows that stay: their formulas are said for where they stand now, and the rows that stay keep theirs where none of them
  // went and every column kept its place. -> what is said of them, null where the file holds none
  function pgFormulasNew(d, got, old, fresh) {
    // a workbook's sheet as it is (step WB1): the newer file's sheet takes the old one's place whole, its formulas at their own addresses; nothing is found by a heading
    if (got && got.notes && got.notes.grid && !old) return pgFormulas(d, { fm: got.notes.fm, grid: got.notes.grid, tg: got.notes.tg, book: got.notes.book });
    var fm = got && got.notes && got.notes.fm, g = got && got.data; if (old && d && got && got.notes && got.notes.grid) Object.defineProperty(d, "came", { value: { grid: got.notes.grid, n: fresh, file: (g && g.source || {}).file, count: !!(g && g.counted), under: (g && g.source || {}).under, again: (g && g.source || {}).again, table: (g && g.source || {}).table } });      // how the added rows' own cells are written, said to the one act that keeps them (`pgOwnForms`), never kept
    var kept = old && d && g ? pgFormulasStood(old, d, d.rows.length - fresh) : null;      // (step R-Form-2) the formulas of the rows that stand, for the rows they now have; null: every one stands where it stood, or some went
    if (kept && !fm) { d.typed = PORTAL.sources.cells(d); d.sheet = PORTAL.sources.tongued({ v: 2, fm: kept.fm }, { id: old.sheet.tg }); ["ov", "fa"].forEach(function (l) { if (kept[l].length) d.sheet[l] = kept[l]; }); d.source = Object.assign({}, d.source, { edits: { cells: 0, rows: 0, cols: 0 }, fm: pgStoodSaid(kept, old, d, null) }); return kept.fm.some(function (q) { return q[3]; }) ? d.source.fm : null; }
    if (!fm || !g || !d) return null;
    var low = function (t) { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }, at = {}, off = old ? d.rows.length - fresh : 0, rows = fm.rows, i;
    g.cols.forEach(function (k, j) { at[low(g.labels[k])] = fm.cols[j]; });
    if (off > 0) { rows = [fm.rows[0]]; for (i = 0; i < off; i++) rows.push(-1 - i); rows = rows.concat(fm.rows.slice(1)); }
    // rows added to those of a workbook in another language: the sheet stays in the one it is in, and the names that come keep the file's words (step MN2).
    var stay = !!old && off === old.rows.length && !!old.sheet && Array.isArray(old.sheet.fm) && old.cols.every(function (k, j) { return d.cols[j] === k; }), of = PORTAL.sources.tongued({}, fm.tg).tg, was = stay ? old.sheet.tg : of, far1 = stay && was !== of;
    var said = pgFormulas(d, { fm: { list: fm.list, rows: rows, cols: d.cols.map(function (k) { var c = at[low(d.labels[k])]; return c == null ? -1 : c; }), tg: far1 ? { id: "?", why: "other" } : fm.tg } });
    if (said && stay) { ["fm", "ov", "fa"].forEach(function (l) { var a = kept ? kept[l] : old.sheet[l], b = d.sheet[l]; if ((a && a.length) || b) d.sheet[l] = (a || []).concat(b || []); }); if (kept) { d.source.fm = pgStoodSaid(kept, old, d, d.source.fm); said = Object.assign({}, said, { n: d.source.fm.n, kept: d.source.fm.kept, why: d.source.fm.why }); } if (far1) { PORTAL.sources.tongued(d.sheet, { id: was }); said.tg = (old.source.fm || {}).tg; } }
    return said;
  }
  // (step R-Form-2, F452) the formulas of the rows that stand under rows added, by the one rule PORTAL.sources.stoodFm: which rows of the kept sheet are the table's is the reader's to say, as wherever a kept sheet is read. `n`:
  // how many rows stay. -> null where the sheet stands row by row as the table does, or where rows went or columns moved
  function pgFormulasStood(old, d, n) {
    var S = PORTAL.sources, X = PORTAL.cells, k = old.sheet, T = old.typed, h, a, ln, H, s, cols, q; if (n !== old.rows.length || !n || !k || !Array.isArray(k.fm) || !Array.isArray(T) || !old.cols.every(function (c, j) { return d.cols[j] === c; })) return null;
    h = S.headAt(old); a = S.rowsAt(old); ln = IN.page.rowsIn((old.source || {}).file || "v.xlsx", T, old.counted === 1, h, old); s = pgStood(Object.keys(pagesData).filter(function (x) { return pagesData[x] === old; })[0] || "", old); if (!s) return null; H = S.labelled(T[h] || []).map(function (t) { return t.toLowerCase(); });
    cols = old.cols.map(function (c, j) { var i = H.indexOf(String(old.labels[c]).toLowerCase()); return i < 0 && H.length === old.cols.length ? j : i; }); if (ln.across || ln.at.length !== n) return h || a ? { fm: [], ov: [], fa: [], by: {} } : null;      // (which line is which row is not known: their figures stand)
    q = S.stoodFm(k, { at: ln.at.map(function (i) { return a ? a[i] : i; }), head: a ? a[h] : h, cols: cols, n: X.rows(s), m: X.cols(s), own: s.own, words: function (r, c) { return X.shows(s, r, c); }, was: function (r, c) { return X.result(s, r, c); }, nf: function (r, c) { return X.cell(s, r, c).nf || null; } }); return q.same ? null : q;
  }
  // what is kept with the source of the formulas that came (`source.fm`) and said of them: those that stood and keep their figure from now on are counted with them; why one does is said a column
  function pgStoodSaid(kept, old, d, said) {
    var was = (old.source || {}).fm || {}, o = Object.assign({ n: 0, kept: 0, why: {}, at: 1 }, said), by = Object.assign({}, was.by), dead = kept.fm.filter(function (q) { return q[3]; }).length, all = said ? dead : kept.fm.length; Object.keys(kept.by).forEach(function (c) { by[d.cols[c]] = kept.by[c]; }); by = Object.assign(by, o.by);
    o.why = Object.assign({}, o.why); o.n += all; o.kept += dead; if (dead) o.why.cell = (o.why.cell || 0) + dead; if (Object.keys(by).length) o.by = by; if (!said && was.tg) o.tg = was.tg; return o;
  }
  // the mark of a newer file's sheet (step WB1b, after its third review): the one it had where every row and column stands where it stood, else a new one, so what is read of it by a cell's
  // address says #REF! and why and never the figure of another row; `old` the record before, `d` the one that takes its place
  // (`g`: the sheet as the file has it, where the record gets its words and their places from it later)
  // (`told`: why what was written for the shape before is not followed, said beside its #REF! as long as the sheet stands so: `farArea`)
  function pgShape(old, d, g) { var S = PORTAL.sources, nw = g ? { cols: d.cols, typed: g.rows, sheet: { at: g.at }, source: Object.assign({}, d.source, { whole: true, head: g.head >= 0 ? g.head : 0 }) } : d, q = old && d && d.source ? S.stoodBy(old, nw) : null, was = S.shapeOf(old), sp = q ? S.shapeNext(was, q.went, tbNew() + tbNew()) : "", t = sp && sp !== was ? S.stoodSaid(q) : ""; if (sp) d.source.shape = sp;
    // a name that stands twice: only its rows are not followed (step DW1, F550)
    var out = sp && sp !== was && q.went === 1 && q.twice ? S.apartRows(old, nw) : null, past0 = (old && old.source || {}).past; if (out) d.source.past = S.pastNext(past0, was, out); else if (sp === was && past0 && d.source) d.source.past = past0;
    if (t) d.source.told = { was: was, now: sp, why: t }; else if (sp && old.source && old.source.told) d.source.told = old.source.told; }
  // a table kept without its words has its columns for letters: one left out or taken in again by its kind moves those after it, so its sheet has another shape too; other kinds move none (`d`: the record to be kept)
  function pgLetters(old, d) {
    var S = PORTAL.sources, H = function (r) { return r.cols.map(function (k) { return String((r.labels || {})[k] == null ? k : r.labels[k]); }); }, a, b, sp; if (!old || !d || !d.source || pgWorded(d)) return d; a = H(old); b = H(d); if (a.every(function (t, i) { return t === b[i]; })) return d;
    sp = S.shapeNext(S.shapeOf(old), 2, tbNew() + tbNew()); d.source = Object.assign({}, d.source, { shape: sp }); delete d.source.told; delete d.source.past; return d;
  }
  // A newer file's sheets at once (step WB1b): `used` [{ id: the tab's, d: the table as it will be kept, got: what the reader made of its sheet, old: the record
  // before, fresh: how many rows the file brings }], `extra` [{ id: the id its tab will have, o: the sheet as read }]; `add`: the rows are added, each table joined
  // as before. A sheet that stands as it does in its file is read with the others round it: the tabs refreshed, those added, and those that stand and are
  // only read. -> what is said of them all, null where the file holds no formula
  function pgFormulasFile(sid, used, extra, add) {
    var all = { n: 0, kept: 0, why: {} }, count = function (q) { if (!q) return; all.n += q.n; all.kept += q.kept; Object.keys(q.why || {}).forEach(function (k) { all.why[k] = (all.why[k] || 0) + q.why[k]; }); };
    var round = [], now = {}, whole = function (x) { return !add && !!(x.got && x.got.notes && x.got.notes.grid); };
    // the marks first of all, so each sheet's formulas are written for the shape the others have now
    used.forEach(function (x) { if (!whole(x)) count(pgFormulasNew(x.d, x.got, add ? x.old : null, x.fresh)); pgShape(x.old || pagesData[x.id], x.d, whole(x) ? x.got.notes.grid : null); });
    used.forEach(function (x) { now[x.id] = 1; if (whole(x)) round.push({ id: x.id, sheet: String(x.got.sheet || ""), d: x.d, notes: { fm: x.got.notes.fm, grid: x.got.notes.grid, tg: x.got.notes.tg, book: x.got.notes.book } }); });
    (extra || []).forEach(function (x) { round.push({ id: x.id, sheet: String(x.o.sheet || ""), d: x.o.data, notes: x.o.notes }); });
    tbTabs(sid).forEach(function (t) { var d0 = pagesData[t.id]; if (d0 && !now[t.id]) round.push({ id: t.id, sheet: String((d0.source || {}).sheet || t.name || ""), d: d0, there: true }); });
    if (round.some(function (x) { return !x.there; })) count(pgFormulasAll(round));
    used.forEach(function (x) { pgAsks(x.d, x.got && x.got.notes, true); }); (extra || []).forEach(function (x) { pgAsks(x.o.data, x.o.notes); });      // which line each was read by, for the next file (step HF3)
    return all.n ? all : null;
  }
  // which line holds the names (step HF3, points F337 and F338; the reader's `notes.names` and `notes.long`): `brLine` a line with what it gives, `brLines` what was done, where the file itself said it (`all`: also
  // where it is asked, for a window that lists several sheets: a sheet's own page asks), `brNames(q, pick)` the choice where two lines may hold them (seldom three), a tile a line, the one in force lit
  function brLine(x, w) { return w + (x.row ? "row " : "line ") + x.line + ": " + x.names.slice(0, 8).join(", ") + (x.names.length > 8 ? ", …" : "") + " (" + x.rows.toLocaleString("en-US") + (x.rows === 1 ? " row)" : " rows)"); }
  function brLines(nt, all) {
    var l = nt.names ? (all || !nt.names.others ? [brLine(nt.names, "The names are in ") + "."] : []) : nt.named ? [brLine(nt.named, "The names are in ") + "."] : [], L = nt.long; if (!L) return l;
    L.lines.forEach(function (x) { l.push("Line " + x[0] + " held one cell more than there are headings: “" + x[1][0].slice(0, 40) + "” and “" + x[1][1].slice(0, 40) + "” are read as one cell."); });
    if (L.n > L.lines.length) l.push("Lines read so in all: " + L.n.toLocaleString("en-US") + "."); return l;
  }
  // the notes under a table (step RD1, F394; the reader's `notes.out.under`), each named by its line; the values of a file that stand beside its lists (F392, `notes.values`) and the lists and groups within its records (`notes.inside`); where not all are named, how many more there are
  // and a page's table whose first row is no row of names (F389, decision 10153): read with the one over it, or its columns called Column 1, Column 2
  function brNotes(nt) {
    return outSaid(IN.page.left([], { notes: nt }).filter(function (x) { return !x.again; })).concat((nt.joined || []).map(function (x) { return x[0] + " has no names of its own: " + (x[1] === 1 ? "its row is" : "its " + x[1].toLocaleString("en-US") + " rows are") + " read with this table."; }), nt.bare ? ["This table has no names of its own: its columns are called Column 1, Column 2 and so on."] : []);
  }
  // what stays out of a source, in words (decision 10154): the one list (`IN.page.left`) said by the window by hand, a watched folder's notice, its "Used" and a file autopilot takes. `tab`: the tab's name where a source has several
  function outSaid(l, tab) {
    var H = l.filter(function (x) { return x.k === "table" && x.of === "sheet"; }), T = l.filter(function (x) { return x.k === "table" && x.of !== "sheet"; }), num = function (n) { return n.toLocaleString("en-US"); }, more = function (v, most, n) { return v.slice(0, most).join(", ") + (n > most ? " and " + num(n - most) + " more" : ""); }, cut = function (v) { return more(v, 8, v.length); }, short = function (t) { return "“" + (t.length > 60 ? t.slice(0, 59) + "…" : t) + "”"; }, page = T.length && T[0].of === "page";
    var pg = l.filter(function (x) { return x.again; }), n9 = pg.length ? pg[0].again : 0, of9 = tab ? " of " + tab : ""; l = l.filter(function (x) { return !x.again; });      // (step R-Read-3: the lines that say the names again, a page each)
    var out = (!n9 ? [] : [n9 === 1 ? "Line " + pg[0].line + of9 + " repeats the names or the title over them and is no row of the table." : num(n9) + " lines" + of9 + ", the first of them line " + pg[0].line + ", repeat the names or the title over them and are no rows of the table."]).concat(l.filter(function (x) { return x.k !== "table"; }).map(function (x) {
      return x.k === "note" ? "Line " + x.line + (tab ? " of " + tab : "") + " stands under the table and is no row of it: " + short(x.t) + "."
        : x.k === "notes" ? num(x.n) + " lines" + (tab ? " of " + tab : "") + ", the first of them line " + x.line + ", stand under the table and are no rows of it: " + more(x.t.map(short), 3, x.n) + "." : "Beside the table, not brought in: " + cut(x.names) + ".";
    }));
    H.forEach(function (x) { out.push("Another table of this sheet is not counted: " + x.name + ", " + num(x.rows) + (x.rows === 1 ? " row." : " rows.")); });      // it stands on the sheet all the same (step R-Read-1)
    if (T.length === 1) out.push((page ? "Another table of this page stays out: " : "Another list of this file stays out: ") + T[0].name + ", " + num(T[0].rows) + (T[0].rows === 1 ? " row" : " rows") + ". Upload the file by hand to add it.");
    else if (T.length) out.push(T.length + (page ? " other tables of this page stay out, " : " other lists of this file stay out, ") + num(T.reduce(function (n, x) { return n + x.rows; }, 0)) + " rows in all: " + cut(T.map(function (x) { return x.name; })) + ". Upload the file by hand to add them.");
    return out;
  }
  function brNames(q, pick) {
    var L = [q].concat(q.others).sort(function (a, b) { return a.at - b.at; }), of = function (k) { return L.filter(function (x) { return String(x.at) === String(k); })[0]; };
    var rows = PORTAL.panel.rows([{ ctl: "samples", key: "at", id: "br-line", name: "Which line holds the names of the columns?", cols: 2, opts: L.map(function (x) { return [String(x.at), "The names are in " + (x.row ? "row " : "line ") + x.line + " (" + x.rows.toLocaleString("en-US") + (x.rows === 1 ? " row)" : " rows)")]; }),
      sample: function (c, k) { return of(k).names.join(", "); }, get: function () { return String(q.at); }, set: function (v) { if (String(v) !== String(q.at)) pick(+v); } }]);
    return el("div", { class: "br-names", id: "br-names" }, [el("p", { text: "Which line holds the names of the columns?" }), rows.el]);
  }
  // which of a sheet's tables the charts count (step R-Read-1, D88 and F295; the reader's `notes.tables`): the choice where a sheet holds several, or may: a tile a table, by the cell its names begin in, and the sheet as one table
  function brTables(q, pick) {
    var rows = PORTAL.panel.rows([{ ctl: "samples", key: "table", id: "br-table", name: "Which table do the charts count?", cols: 2, opts: q.list.map(function (x, i) { return [String(i), "The table in " + x.cell + " (" + x.rows.toLocaleString("en-US") + (x.rows === 1 ? " row)" : " rows)")]; }).concat([["-1", "The whole sheet as one table"]]),
      sample: function (c, k) { return +k < 0 ? PORTAL.shell.lang.t("Every column of the sheet") : q.list[+k].names.join(", "); }, get: function () { return String(q.at); }, set: function (v) { if (+v !== q.at) pick(+v); } }]);
    return el("div", { class: "br-names", id: "br-tables" }, [el("p", { text: "Which table do the charts count?" }), rows.el]);
  }
  // what a source keeps of its row of names (step HF3): `source.line`, the line it was read from as the reader says it (`notes.line`), by which a newer file is read the same way, unasked. A way in that shows no choice
  // (one of several sheets, figures added with no window) has no answer yet: the rule's reading stands, and what the reader handed over is kept instead, so that the source's own page asks (`source.names`). `told`: the
  // choice was on the screen, or none was needed
  function pgAsks(d, nt, told) {
    var q = nt && nt.names, src; if (!d || !d.source || !nt) return; src = Object.assign({}, d.source); delete src.names; delete src.line;
    if (!q || !q.others || told) { if (nt.line) src.line = nt.line; } else if (q.over || src.whole) { src.names = Object.assign({}, q); if (src.whole) delete src.names.over; }
    d.source = src;
  }
  // what the source's page asks: of its own rows while that is open, else of a newer file that waits (`wtLines`), else, answered, both lines of its own again
  function pgSaid(q) { return { q: q, lines: [q].concat(q.others).sort(function (a, b) { return a.at - b.at; }).map(function (x) { return { at: x.at, line: x.line, row: x.row, said: brLine(x, "In ") }; }) }; }
  function pgHolds(id) { var x = (pagesData[pgBase(id)] || {}).source || {}; return x.names && !x.line ? null : wtLines(tbSrc(pgBase(id))); }
  function pgLines(id) { var x = (pagesData[pgBase(id)] || {}).source || {}; return pgHolds(id) || (x.names ? Object.assign(pgSaid(x.names), { done: !!x.line }) : null); }
  // the line pressed on the source's page: its own words read again with that line as the names (`map.head`), each column under the key it has where its kind is the same, so what draws on it follows; the line in
  // force pressed: it is answered
  function pgNamesAt(id0, at) {
    var id = pgBase(id0), old = pagesData[id], S = PORTAL.sources, q = old && old.source && old.source.names, src, rows, line = {}, sid = tbSrc(id), again = function () { if (wtLines(sid)) wtMeet(sid); }; if (pgHolds(id)) return wtLine(sid, at); if (!q) return Promise.resolve();
    if (at === q.at) return pgSave(id, Object.assign({}, old, { source: Object.assign({}, old.source, { line: q.is }) }), "").then(again);
    src = old.source; rows = src.whole ? old.typed : q.over.concat(S.cells(old).slice(1)); [q].concat(q.others).forEach(function (x) { line[x.at] = x; });
    var went = null, L1 = (line[at] || {}).names; if (L1 && q.names && L1.length === q.names.length) { went = {}; q.names.forEach(function (t, i) { went[String(t).toLowerCase()] = L1[i]; }); }      // each column by its place: the name it has now, so the kinds a person chose go along (step R-Filter-2)
    // (step R-Read-2) a workbook's cell of money stands as its bare figure: the reader is handed each with the sign its cell wears, as a Save hands it on (`coined`, decision 10230). Such a sheet was never saved by hand (a Save
    // lets the question go), so what its cells wear is its file's own
    var X = PORTAL.cells, s0 = (src.whole && old.sheet) || {}, coin = {}, is = function (c, nf) { if (nf && nf.k === "cur" && nf.cur) coin[c] = 1; }; (s0.wr || []).forEach(function (x) { is(x[0], x[1] && x[1].nf); }); (s0.nf || []).forEach(function (x) { is(x[1], x[2]); });
    var sh = Object.keys(coin).length ? pgSheet(id, true) : null, R0 = sh && S.rowsAt(old);
    var csv = rows.map(function (r, i) { return r.map(function (t, j) { t = String(t == null ? "" : t); return '"' + (sh && coin[j] && i > at ? IN.page.coined(t, X.cell(sh, R0 ? R0[i] : i, j).nf, { two: 1 }) : t).replace(/"/g, '""') + '"'; }).join(","); }).join("\n"), f = new Blob([csv], { type: "text/csv" });
    return reading(f, function () { return IN.any(String(src.file || "Figures").replace(/\.[a-z0-9]+$/i, "") + ".csv", f, { head: at, kinds: old.kinds, went: went || undefined, bides: IN.page.bides(old), at: (src.table || src.tables) && S.rowsAt(old) || undefined, count: old.counted === 1, adds: src.adds, mg: src.whole && old.sheet && old.sheet.mg ? { l: old.sheet.mg, at: old.sheet.at || null } : undefined }); }).then(function (got) {
      var g = got.data, as = Object.assign({}, old, went ? { went: went } : null), n = got.notes.names; if (g.cols.length === old.cols.length) { as.labels = {}; old.cols.forEach(function (k, i) { as.labels[k] = g.labels[g.cols[i]]; }); delete as.names; }
      var d = IN.page.align(as, g, true).data; d.title = old.title; d.source = Object.assign({}, src, { rows: g.source.rows }); delete d.source.names; delete d.source.head; if (g.source.again) d.source.again = g.source.again; else delete d.source.again;
      if (src.whole && old.forms) d.sums.forEach(function (k) { var f = old.forms[k], n = (d.forms || {})[k]; if (f && !(d.mixed || {})[k] && (n ? n.k === f.k : f.k !== "pct")) (d.forms = d.forms || {})[k] = f; });      // how the file writes a column's figures stays with it, as over a Save
      if (src.whole) { d.typed = old.typed; d.sheet = old.sheet; IN.page.shown(d, d.typed, at, d.sheet, old); if (at !== IN.page.namesAt(old.typed.slice(0, 25))) d.source.head = at; }
      if (n && n.others) { [n].concat(n.others).forEach(function (x) { var o = line[x.at]; if (o) { x.line = o.line; x.is = o.is; } if (q.row) x.row = 1; else delete x.row; }); pgAsks(d, got.notes); }
      if (!src.whole) pgShape(old, d);      // (step WB1b) a table kept without its words stands anew under its other headings, so what reads its cells by their address says so; a sheet kept as it is moves none
      d.source.line = line[at].is;      // answered: the other line can still be pressed until the page is left
      return pgSave(id, d, "The names are read from another line: " + old.title);
    }).then(function () { pgFresh(id, !!S.idOf(location.hash)); again(); }, function (e) { pgFail(e); });      // (the source's page draws itself; a reader gone on to a slide or a dashboard sees it follow: step R-Behind)
  }
  // the same choice on the source's own page: `source.tables` (the reader's list) while the sheet is kept with its words. Where the file proves its tables it stands always, for it says what the charts count; where they only may be
  // two, until the sheet is said to be one (`source.table` { whole })
  function pgTables(id) {
    var d = pagesData[pgBase(id)] || {}, x = d.source || {}, q = x.tables; if (!q || !Array.isArray(q.list) || q.list.length < 2 || !q.list[0].box || !Array.isArray(d.typed) || d.of) return null;
    return { at: q.at, done: !q.sure && !!(x.table && x.table.whole), rows: q.list.map(function (t, i) { return { at: i, name: "Table in " + t.cell, said: "In " + t.cell + ": " + t.names.slice(0, 8).join(", ") + (t.names.length > 8 ? ", …" : "") + " (" + t.rows.toLocaleString("en-US") + (t.rows === 1 ? " row)" : " rows)") }; }).concat([{ at: -1, name: "The whole sheet", said: "" }]) };
  }
  // the rows of the kept sheet that add up those over them by their formulas alone, asked anew for the table that is to be counted (step R-Twice): its lines among the words kept, null where the source has no such list (one kept
  // before). Of a file's sheet whose headings stand under other rows those over them alone are known (PORTAL.cells.addsSaid), as wherever such a sheet is laid (`pgLaid`)
  function pgAddsAt(id, old, k) {
    var X = PORTAL.cells, src = old.source || {}, L = (src.tables || {}).list || [], h = L[k] && L[k].box ? L[k].box[4] : 0, o, a, l = []; if (!Array.isArray(src.adds)) return null;
    o = pgLaid(old.sheet, old.typed, id, old); delete o.low; delete o.lead; if (src.whole && h > 0) { o.low = h; o.lead = 1; } a = X.addsSaid(X.sheet(o)) || [];
    var at = PORTAL.sources.rowsAt(old); a.forEach(function (r) { var i = at ? at.indexOf(r) : r; if (i >= 0 && i < old.typed.length) l.push(i); }); return l;
  }
  // the table pressed there (`IN.counted`, decision 10204): the kept sheet goes through the reader of a file with that table chosen, and what it says is put on the source as a newer file is. Which charts lose their columns is said
  // before it happens, as Column kinds says it, and the change offers its Undo
  function pgTableAt(id0, k) {
    var id = pgBase(id0), old = pagesData[id], S = PORTAL.sources, src = (old && old.source) || {}, q = src.tables, then = pgThence(id); if (!q || !Array.isArray(old.typed)) return Promise.resolve();
    if (k === q.at && !(src.table && src.table.away)) return k >= 0 || src.table ? Promise.resolve() : pgSave(id, Object.assign({}, old, { source: Object.assign({}, src, { table: { whole: 1 } }) }), "");
    return reading(new Blob([""]), function () { return IN.counted(old, k, old.typed.length * (old.typed[0] || []).length > PG_BIG, pgAddsAt(id, old, k)); }).then(function (got) {
      var d = got.data, l = srcLoses(id, S.lost(old, d)); if (l.length) {
        return new Promise(function (ok, no) {
          var w = pgWin("Count another table", "Something draws on the columns of this one.", losesSaid(l, id), "Count that table", "table-go"); w.gone = function () { ok(false); };      // whichever way it goes (Cancel, Escape, its ×, a press outside): the line's buttons answer again
          w.go = function () { w.btn.disabled = true; keep().then(function () { ok(true); w.shut(); }, function (e) { no(e); w.shut(); }); };
        });
      }
      return keep();
      function keep() {
        pgAsks(d, got.notes); fmRuled(d);
        return pgSave(id, d, "Another table is counted: " + old.title).then(function () {
          then(); VS_SAID = { ids: [id], n: PORTAL.said.say("The charts count another table now", { undo: function () { VS_SAID = null; var was = Object.assign({}, old); vsKeys(pagesData[id], was); return pgSave(id, was, "The change taken back").then(then, pgFail); } }) };      // said until the next change of this source (`vsStale`): after that it would take back another's work
        });
      }
    }).then(null, function (e) { pgFail(e); });
  }
  function brRead(nt) {
    var how = (nt.beside ? TB.beside(nt.beside, true) : []).concat(brLines(nt), brNotes(nt));      // a summary or a chart on a file's one sheet (step MS1a)
    if (nt.across) {
      how.push("Months written across " + nt.across.months + " columns became one month column.");
      if (nt.across.label !== "Value") how.push("The figure is named " + nt.across.label + ", after the title over the table.");
      if (nt.across.dropped.length) how.push("Left out, as they add the months up: " + nt.across.dropped.join(", ") + ".");
      if (nt.across.guessed) how.push("No year was written, so the months are read as " + nt.across.year + ".");
    }
    if (nt.nomonth) how.push(nt.nomonth + (nt.nomonth === 1 ? " row has" : " rows have") + " no date that could be read: " + (nt.nomonth === 1 ? "it counts" : "they count") + " under no month.");
    if (nt.notnum) how.push(nt.notnum + (nt.notnum === 1 ? " cell" : " cells") + " of a figure column held no number: no value, never 0.");
    return how;
  }
  // which groupings start as filters, by the reader's own rule (`filter`), but those the window switched off
  function brFilters(d, nt, on) { if (Object.keys(d.dims).length) d.filters = Object.keys(d.dims).filter(function (k) { var c = nt.cols.filter(function (x) { return x.label === d.labels[k]; })[0]; return d.dims[k].some(function (n) { return n !== "Not given"; }) && (!c || (on ? on(c) : c.filter !== false)); }); }      // (an empty column of a file is no filter: F294)
  // The window has two forms and no third (step DA3d3, the owner's D-19, "Data first, strict": a dashboard is only ever made from a
  // data source that exists; a file as a dashboard-maker is deleted):
  // - New data source (step DA3d1; `SRC`): the ways, the reader and the column step, asked for the surface `data`; nothing of a
  //   dashboard is asked (no Charts step, no filter switch) and what is kept is a source by itself (`alone`), whose own page opens
  // - Make a dashboard (`as`: { of: a source's id }; `OF`): no way in and no reader: the source's columns as they are (what
  //   each is is the source's: a dashboard only reads, step DA3g), the filter switch per grouping and the dashboard's name, then the
  //   Charts step (U10), then a dashboard drawn from the source (pgDash)
  function brOpen(given, into, pickNow, via0, as) {      // its charts are drawn by the chooser, its rows by the panel, the later of the two after the shell (steps WL1, EN8)
    PORTAL.late.ask("shell-panel", function () { brOpen0(given, into, pickNow, via0, as); });
  }
  function brOpen0(given, into, pickNow, via0, as) {
    var OF = as && typeof as === "object" && as.of ? String(as.of) : "", SRC = !OF, S = PORTAL.sources;
    if (OF && (!pagesData[OF] || pagesData[OF].of || pgNone(OF))) return;
    docInto = into || null;
    if (!IN || !IN.any) return;
    if (pgFull()) { card(SRC ? "No room for another data source" : "No room for another dashboard", [el("p", { text: SRC ? "This browser keeps up to " + PG_MAX + " sources in use. Remove one in Data sources first." : "This browser keeps up to " + PG_MAX + " dashboards made from your figures. Remove one in Data sources first." })]); return; }
    closeCards();
    var PK = PORTAL.inserts && PORTAL.inserts.picks;
    var st = { file: null, kinds: {}, count: false, head: null, table: null, got: null, err: "", title: "", named: false, filt: {}, find: "", n: 0, step: 1, picks: null, props: null, gal: false, pid: "", drawn: null };
    // its file comes through the one engine (step OL-4), each way at once from the window's own rail (observation 393: Upload · Folder ·
    // Drive, no Bring in window over it): uploaded, the newest of a folder, or chosen in a drive; a source made from a
    // folder's or a drive's file stays connected to it (`st.via`, `srcConnect`). What is made is this place's own, a data source; a
    // presentation file chosen there is made as what it is, slides (the engine's one make rule, nothing asked)
    var BR_WAY = { from: "source-new", where: "data", makes: ["source", "slides"], said: function (t) { st.err = t; paint(); }, busy: function (on) { box.classList.toggle("busy", on); },
      done: function (f, m, via) { if (m === "slides") { var to = docInto; shut(); dkBring(f, to || "none"); return; } st.via = via || null; st.err = ""; takeFile(f); } };
    function pickFile() { if (PORTAL.bringin) PORTAL.bringin.go("up", BR_WAY); }      // the drop place and Choose another file: Upload at once (its rail holds Folder and Drive)
    var name = el("input", { type: "text", id: "page-name", maxlength: "60", "aria-label": SRC ? "Name of the data source" : "Name of the dashboard", placeholder: SRC ? "Name of the data source" : "Name of the dashboard" });
    name.addEventListener("input", function () { st.title = name.value; st.named = true; });
    var find = el("input", { type: "search", id: "br-find", "aria-label": "Search the columns", placeholder: "Search the columns" });
    find.addEventListener("input", function () { st.find = find.value; paintCols(); });
    var next = tb("Next: Charts", "pz-go", function () { step(2); }); next.id = "br-next"; next.disabled = true;
    var prev = tb("Columns and filters", "", function () { step(1); }); prev.id = "br-prev";      // the quiet way back from the charts: the source's columns and the filter switch a grouping (the owner's D-19, "Open on the charts")
    var go = tb(SRC ? "Make the data source" : "Make the dashboard", "pz-go", make); go.id = "page-make";
    var lede = el("p", { class: "hd-l" }), steps = el("div", { class: "hd-x" }), body = el("div", { class: "br-body", id: "br-body" });
    var inArea = el("div", { class: "br-in" }), right = el("div", { class: "br-read", id: "br-read", "aria-live": "polite" }), charts = el("div", { class: "br-charts", id: "br-charts" });
    body.appendChild(inArea); body.appendChild(right); body.appendChild(charts);
    // which of the fifty this dashboard is, and how much of the browser's storage is in use: said on the foot's small line, in full under the pointer
    var nIn = PG_MAX - pgRoom() + 1, roomOf = SRC ? "Data source " : "Dashboard ", roomSaid = roomOf + nIn + " of the " + PG_MAX + " this browser keeps.", room = el("p", { class: "br-room", id: "page-room", text: roomOf + nIn + " of " + PG_MAX, title: roomSaid });
    try { if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(function (q) { if (q && q.quota > 0) { var mb = function (n) { return n >= 1073741824 ? (n / 1073741824).toFixed(1) + " GB" : Math.max(1, Math.round(n / 1048576)) + " MB"; }; room.title = roomSaid + " " + mb(q.usage || 0) + " of " + mb(q.quota) + " of its storage is in use."; } }, function () {}); } catch (e) {}
    var w = PORTAL.win.open({ cls: "br-card", back: "br-back", title: SRC ? "New data source" : "Make a dashboard", line: lede, lead: el("span", { class: "br-mark" }, [icon(["M4 19V9", "M10 19V5", "M16 19v-7", "M22 19H2"])]), tools: steps, body: body, said: room,
      full: { key: "bring", id: "br-full" }, esc: shut }), box = w.el;
    // a file dropped anywhere on the window is taken: the engine's one drop zone, Upload asked of the Data Factory (step AF-A, observation 396)
    if (PORTAL.bringin && SRC) PORTAL.bringin.zone(box, { where: BR_WAY.where, said: BR_WAY.said, take: function (f) { st.via = null; st.err = ""; takeFile(f); } });
    // the charts of the Charts step are drawn live by the engine from the figures read, under a page of their own that is not kept
    // until the dashboard is made (its id is the dashboard's); a window shut lets it go, with anything the engine kept under it
    function letGo() {
      if (!st.pid) return; var key = "page-" + st.pid;
      if (!st.kept) { delete pagesData[st.pid]; try { var L = PORTAL.kpiLive; if (L) { delete L.eng[key]; delete L.pages[key]; } for (var i = localStorage.length - 1; i >= 0; i--) { var k = localStorage.key(i); if (k && k.indexOf(key) >= 0) localStorage.removeItem(k); } } catch (e) {} }
      if (PORTAL.kpiHost && PORTAL.kpiHost.renew) PORTAL.kpiHost.renew(key);
      st.drawn = null;
    }
    function shut() { st.n++; if (st.so) st.so.destroy(); letGo(); w.close(); }
    function takeFile(f) { heavy(f, function () { st.file = f; st.kinds = {}; st.filt = {}; st.count = false; st.head = null; st.table = null; if (!st.named) st.title = ""; st.step = 1; read(); }); }
    function read() {
      if (OF) return;                                                 // a source that exists is read already: nothing is read here
      var n = ++st.n, map = Object.keys(st.kinds).length || st.count || st.head != null || st.table != null ? { kinds: st.kinds, count: st.count } : undefined, p; if (st.head != null) map.head = st.head; if (st.table != null) map.table = st.table;
      if (!st.file) { st.got = null; paint(); return; }
      p = reading(st.file, function () { return IN.sheets ? PORTAL.sources.sheets(st.file.name, st.file, map) : IN.any(st.file.name, st.file, map).then(function (g) { return [g]; }); });
      p.then(function (all) {
        if (n !== st.n) return;
        if (all.length > 1) { shut(); pgSheets(st.file, all, st.via); return; }
        st.got = all[0]; st.err = ""; st.picks = null; st.props = null;
        if (!st.named) st.title = st.got.data.title;
        paint();
      }, function (e) { if (n !== st.n) return; st.got = null; st.err = e && e.unreadable ? e.message : tooBig(e) !== (e && e.message ? e.message : String(e)) ? tooBig(e) : "These figures could not be read."; paint(); });
    }
    function seg(id, opts, value, on) {
      var g = el("div", { class: "seg br-seg", role: "radiogroup", id: id });
      opts.forEach(function (o) {
        var b = el("button", { type: "button", class: "seg-b br-sg" + (o[0] === value ? " on" : ""), role: "radio", "aria-checked": o[0] === value ? "true" : "false", "data-v": o[0], title: o[1] }, [icon(o[2])].concat(o[3] ? [] : [el("span", { text: o[1] })]));
        if (o[3]) b.setAttribute("aria-label", o[1]);
        if (o[4]) b.disabled = true;
        b.addEventListener("click", function () { if (o[0] !== value) on(o[0]); }); g.appendChild(b);
      });
      return g;
    }
    function step(n) { if (n === 2 && !st.got) return; st.step = n; paint(); var f = n === 2 ? charts.querySelector(".br-ch-h") : null; if (f) body.scrollTop = 0; }
    // the filters: every grouping starts as one (the reader's `filter`), until its switch is turned off
    function filterOn(c) { return Object.prototype.hasOwnProperty.call(st.filt, c.label) ? st.filt[c.label] : c.filter !== false; }
    function paint() {
      var two = st.step === 2 && !!st.got;
      box.classList.toggle("br-two", two);
      // the head: the file and its way to another; the two steps
      lede.textContent = "";
      if (OF) lede.textContent = "Drawn from the data source “" + pagesData[OF].title + "”: a newer file of it reaches this dashboard too.";
      else if (st.file) {
        var other = el("button", { type: "button", class: "br-other", id: "br-other" }, [el("span", { text: "Choose another file" })]); other.addEventListener("click", pickFile);
        lede.appendChild(el("span", { class: "br-fname", translate: "no", text: st.file.name })); lede.appendChild(document.createTextNode(" · ")); lede.appendChild(other);
      } else lede.textContent = "Bring a file, or start with an empty sheet to paste or type into. It is read on this device and kept in this browser only: nothing is sent anywhere.";
      steps.textContent = "";
      if (!SRC) steps.appendChild(seg("br-steps", [["1", "1 · Columns", ["M4 6h4", "M4 12h4", "M4 18h4", "M12 6h8", "M12 12h8", "M12 18h8"]], ["2", "2 · Charts", ["M4 19V9", "M10 19V5", "M16 19v-7", "M22 19H2"], false, !st.got]], String(two ? 2 : 1), function (v) { step(+v); }));
      // the foot: the small line of the fifty, and the step's buttons
      w.buttons([tb("Cancel", "", shut)].concat(two ? [prev, go] : [SRC ? go : next]));
      next.disabled = !st.got; if (SRC) go.disabled = !st.got;
      inArea.hidden = two || !!OF; right.hidden = two; charts.hidden = !two;
      if (two) { paintCharts(); return; }
      if (st.so) { st.so.destroy(); st.so = null; } charts.textContent = "";
      // how the figures come in: one rail, then the drop place (a file not read yet)
      inArea.textContent = "";
      if (SRC) paintIn();
      // what was read, at the window's whole width
      right.textContent = "";
      if (st.err) { right.appendChild(el("div", { class: "br-err", role: "alert" }, [icon(["M12 8v5", "M12 16.5h.01", "M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"]), el("p", { text: st.err })])); return; }
      if (!st.got) return;
      paintRead();
    }
    // how the figures come in (New data source alone)
    function paintIn() {
      // one rail (observation 393): the engine's Upload, Folder and Drive, each acting at once (the way the file came by is lit), then
      // Start empty (step NE1): this place's own way, which brings nothing in, so it is no row of the core table and no switch asks for it
      var how = el("div", { class: "seg br-seg", role: "group", id: "br-how", "aria-label": "How the figures come in" }), litWay = (st.via && st.via.way) || "up";
      (PORTAL.bringin ? PORTAL.bringin.buttons(Object.assign({ id: "br-way" }, BR_WAY)) : []).forEach(function (b) {
        var on = b.getAttribute("data-way") === litWay; b.classList.add("br-sg"); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); how.appendChild(b);
      });
      var bare = el("button", { type: "button", class: "seg-b br-sg", id: "br-empty", title: "An empty sheet to paste or type into" }, [icon(["M3 5h18v14H3z", "M3 10h18", "M3 14.5h18", "M10 5v14"]), el("span", { text: "Start empty" })]);
      bare.addEventListener("click", function () { shut(); PORTAL.shell.pages.startEmpty(); }); how.appendChild(bare);
      var row1 = el("div", { class: "br-inrow" }, [how]);
      inArea.appendChild(row1);
      var drop = el("button", { type: "button", class: "br-drop" + (st.file ? " has" : ""), id: "br-choose" }, [el("span", { class: "br-dic" }, [icon(st.file ? ["M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z", "M14 3v5h5", "M9 14l2 2 4-4"] : ["M12 15V3", "M7 8l5-5 5 5", "M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"])]),
        el("b", { text: st.file ? st.file.name : "Drop a file here, or choose one" }), el("small", { text: st.file ? "Choose another file" : "A spreadsheet, CSV, JSON or a table in HTML. A workbook of several sheets becomes one data source, with a tab for each sheet." })]);
      drop.addEventListener("click", pickFile);
      if (st.got && st.file) { drop.classList.add("br-dropin"); row1.appendChild(drop); } else inArea.appendChild(drop);
      if (!st.file && PORTAL.bringin && PORTAL.bringin.volume) inArea.appendChild(el("p", { class: "bi-vol", id: "br-volume", text: PORTAL.bringin.volume() }));      // what volume the app handles, the one sentence (step DA3p2d)
    }
    function paintRead() {
      var d = st.got.data, nt = st.got.notes;
      name.value = st.title;
      function fact(k, v, ic) { return el("div", { class: "br-fact" }, [icon(ic), el("span", {}, [el("b", { text: v }), el("small", { text: k })])]); }
      var nd = nt.dims.length, out = nt.out || { title: 0, total: 0, sub: 0, grand: 0, counted: false }, tot = out.total + out.sub + out.grand + (out.under || { n: 0 }).n + (out.again || 0);
      right.appendChild(el("div", { class: "br-facts" }, [fact(out.counted || !(tot + out.title) ? "Rows" : "Rows counted", nt.rows.toLocaleString("en-US"), ["M3 5h18v14H3z", "M3 10h18", "M3 14.5h18"]),
        fact("Month", nt.month || "None", BR_KINDS[0][2]), fact(nt.sums.length === 1 ? "Figure" : "Figures", String(nt.sums.length), BR_KINDS[2][2]), fact(nd === 1 ? "Grouping" : nd && !SRC && nt.cols.every(function (c) { return c.kind !== "dim" || filterOn(c); }) ? "Groupings, all filters" : "Groupings", String(nd), BR_KINDS[1][2])]));
      if (SRC && nt.names && nt.names.others) right.appendChild(brNames(nt.names, function (at) { st.head = at; st.kinds = {}; read(); }));      // two lines may hold the names: one press reads the file by the other (step HF3)
      if (SRC && nt.tables) right.appendChild(brTables(nt.tables, function (at) { st.table = at; st.head = null; st.kinds = {}; read(); }));      // a sheet of several tables: one press reads the other (step R-Read-1)
      // the rows not counted, said with their counts, and the switch that counts them
      if (tot + out.title) {
        var sw0 = el("input", { type: "checkbox", id: "br-count", "aria-label": "Count them" }); sw0.checked = !!out.counted;
        sw0.addEventListener("change", function () { st.count = sw0.checked; read(); });
        right.appendChild(el("div", { class: "br-out", id: "br-out" }, [icon(["M12 8v5", "M12 16.5h.01", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"]),
          el("p", {}, brOut(out).map(function (t) { return el("span", { text: t }); })), el("label", { class: "br-cnt" }, [sw0, el("span", { text: "Count them" })])]));
      }
      right.appendChild(el("div", { class: "br-namerow" }, [PORTAL.panel.rows([ownRow(SRC ? "Name of the data source" : "Name of the dashboard", name)]).el, PORTAL.panel.rows([ownRow("Search the columns", find)]).el]));
      right.appendChild(el("div", { class: "br-cols", id: "page-filters", role: "list", "aria-label": "The columns read" }));
      paintCols();
      var how = brRead(nt);
      how.push(OF ? "The columns, and what each is, are the data source's: change them on its page. Here, choose which groupings are filters of the dashboard." : "Every column is kept. Choose “Left out” yourself for one you don't want.");
      right.appendChild(el("div", { class: "up-how br-how" }, how.map(function (t) { return el("p", { text: t }); })));
    }
    // a line per column, at the whole width: its name, a few of its values, its kind as icons, its filter switch
    function paintCols() {
      var list = right.querySelector("#page-filters"); if (!list || !st.got) return;
      var d = st.got.data, nt = st.got.notes, keyOf = {}, q = st.find.toLowerCase().replace(/\s+/g, " ").trim();
      d.cols.forEach(function (k) { keyOf[d.labels[k]] = k; }); nt.cols.forEach(function (c) { if (c.key) keyOf[c.label] = c.key; });
      list.textContent = "";
      // the one fact of each column, from the one profile of what was read (plan step DA1b): asked once a read, by the rows themselves
      var pr = PORTAL.profile ? PORTAL.ledger.once(d.rows, "profile", function () { PORTAL.ledger.did("profile"); return { profile: PORTAL.profile.of(d) }; }).profile : null;
      var n0 = function (v) { return Number(v).toLocaleString("en-US", { maximumFractionDigits: 2 }); }, how = { count: n0, figure: function (k0, v) { return n0(v); }, month: function (m) { return BR_MON[+m.slice(5, 7) - 1] + " " + m.slice(0, 4); } };
      list.appendChild(el("div", { class: "br-chead" }, [el("small", { text: "Column (all " + nt.cols.length + ")" }), el("small", { text: "A few values" }), el("small", { text: "What it is" }), el("small", { text: SRC ? "" : "Filter" })]));
      var shown = 0;
      nt.cols.forEach(function (c) {
        if (q && c.label.toLowerCase().indexOf(q) < 0) return; shown++;
        var k = keyOf[c.label], dk = c.kind === "dim" && k ? k : "", sw = null;
        if (dk && !SRC && !c.own) {                                   // a filter is a dashboard's choice: not asked of a data source (step DA3d1); a grouping of one's own is always one
          sw = el("input", { type: "checkbox", "data-key": dk, "aria-label": "Filter by " + c.label, title: "Show it as a filter of the page" }); sw.checked = filterOn(c);
          sw.addEventListener("change", function () { st.filt[c.label] = sw.checked; st.props = null; });
        }
        var kw = BR_KINDS.filter(function (x) { return x[0] === c.kind; })[0], note = c.kind === "dim" && BR_WHY[c.note] ? " · " + BR_WHY[c.note] : "", why = c.kind !== c.auto ? " · your choice" : "";
        // what a column is: chosen by a click where a file is read; the source's own, in words, where a dashboard is made from one
        var kinds = OF ? el("small", { class: "br-kw", text: kw ? kw[1] : "" }) : seg("", BR_KINDS.map(function (x) { return [x[0], x[1], x[2], true]; }), c.kind, function (v) { st.kinds[c.label] = v; if (v === c.auto) delete st.kinds[c.label]; read(); });
        var fact = pr && k && c.kind !== "off" ? PORTAL.profile.line(pr.by[k], how) : "";
        if (!OF) { kinds.removeAttribute("id"); kinds.setAttribute("data-col", c.label); kinds.setAttribute("aria-label", "What " + c.label + " is"); PORTAL.shell.lang.named(kinds, c.label, true); }
        list.appendChild(el("div", { class: "br-col" + (c.kind === "off" ? " off" : "") + (c.note ? " br-note" : ""), role: "listitem", "data-col": c.label, "data-note": c.note || null }, [
          el("div", { class: "br-cn" }, [el("b", { text: c.label, translate: "no" }), el("small", { class: "br-kw", text: OF ? (c.own ? "A column of your own" : "") : (kw ? kw[1] : "") + note + why })]),
          el("div", { class: "br-cs" }, [el("small", { class: "br-cv", translate: "no", text: c.sample.join(" · ") || "Empty" })].concat(fact ? [el("small", { class: "br-cp", text: fact })] : [])),
          el("div", { class: "br-ck" }, [kinds]),
          el("div", { class: "br-cf" }, sw ? [sw] : SRC ? [] : [el("span", { class: "br-dash", "aria-hidden": "true", text: "—" })])]));
      });
      if (!shown) list.appendChild(el("p", { class: "br-none", text: "No column has those words." }));
    }
    // ---- the Charts step: the proposals (the dashboard built at once by the engine's fixed rules, or the template's), drawn live, each
    // ticked; a click unticks or ticks one, a drag reorders, "Add from the gallery" adds the chart one column makes. The list is values
    // changed by PORTAL.inserts.picks (start, tick, add, order, all, chosen); the dashboard is made of exactly the ticked ones in order.
    function desc0() { var d = st.got.data, ds = brDesc(d); ds.key = "br"; return ds; }
    function proposals() { return PORTAL.kpiHost.auto(desc0()); }
    function galleryCols(plan) {
      var d = st.got.data, ds = desc0(), M = ds.measures, cols = [];
      var m0 = plan.lead[0]; d.sums.concat(["rows"]).forEach(function (k) { if (M[k]) cols.push({ k: k, label: M[k].label, kind: "m" }); });
      if (ds.months > 1) cols.push({ k: "month", label: d.labels.month || "Month", kind: "month" });
      ds.dims.forEach(function (x) { if (x.n > 1) cols.push({ k: x.key, label: x.label, kind: "dim", n: x.n }); });
      return PK.gallery(cols, { m0: m0, m0label: M[m0] ? M[m0].label : m0, months: ds.months }, st.picks);
    }
    function preview() {
      if (!st.pid) st.pid = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a");
      // drawn as the dashboard will be: a record that draws from the source (`of`), with the filters switched here; it copies no row
      var f = ownNow().filters.join(" ");
      if (st.drawn !== f) { letGo(); pagesData[st.pid] = ownNow(); st.drawn = f; }
    }
    function ownNow() {
      var own = { of: OF, title: (name.value || "").replace(/\s+/g, " ").trim().slice(0, 60) || st.title, source: { file: "", rows: 0 } };
      own.filters = S.filters(st.got.data, st.got.notes.cols.filter(function (c) { return c.kind === "dim" && !filterOn(c); }).map(function (c) { return c.key; }));
      return own;
    }
    function shot(x) {
      var key = "page-" + st.pid, dark = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : null;
      return PORTAL.chooser && PORTAL.chooser.live ? PORTAL.chooser.live({ shadow: true, w: 460, attrs: { "data-theme": dark }, draw: function () { var n = PORTAL.farNode ? PORTAL.farNode({ id: "br-th-" + x.id, type: "far", from: key, kpi: x.kpi, name: x.name }, null, { lenses: {} }) : null; if (n) n.classList.add("slv-tile"); return n; } }) : null;
    }
    function paintCharts() {
      if (!PK || !PORTAL.kpiHost || !PORTAL.kpiHost.auto) return;
      preview();
      if (!st.props) st.props = proposals();                         // (a filter switched after the charts were seen asks the proposals again and keeps what was ticked: the window opens on its charts since step DA3d3)
      if (!st.picks) { st.picks = PK.start(st.props.items); st.gal = false; }
      var on = PK.chosen(st.picks).length;
      go.querySelector("span") ? (go.querySelector("span").textContent = "Make the dashboard (" + on + (on === 1 ? " chart)" : " charts)")) : (go.textContent = "Make the dashboard (" + on + (on === 1 ? " chart)" : " charts)"));
      go.disabled = !on;
      if (!charts.firstChild) {
        var all = tb("Tick all", "", function () { st.picks = PK.all(st.picks, true); paintCharts(); }); all.id = "br-all";
        var none = tb("Untick all", "", function () { st.picks = PK.all(st.picks, false); paintCharts(); }); none.id = "br-none";
        charts.appendChild(el("div", { class: "br-ch-h hd" }, [el("div", { class: "hd-m" }, [el("h3", { class: "sc-t", text: "Proposed from your data source" }), el("p", { class: "hd-l", id: "br-ch-said" })]), el("div", { class: "hd-x" }, [all, none])]));
        charts.appendChild(el("div", { class: "br-namerow" }, [PORTAL.panel.rows([ownRow("Name of the dashboard", name)]).el]));      // the name is asked where the window opens, on the charts
        var host = el("div", { class: "br-so", id: "br-picks" }), sr = host.attachShadow({ mode: "open" }), css = document.getElementById("css-portal"), inner = el("div", { class: "br-soin" });
        host.setAttribute("data-look", "brand"); PORTAL.sheets.put(sr, "base", css ? css.textContent : ""); sr.appendChild(inner);      // the page's look, as a view's root wears it
        if (PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.root) PORTAL.shell.lang.root(sr);
        charts.appendChild(host); charts.appendChild(el("div", { class: "br-gal", id: "br-gal" }));
        st.so = PORTAL.sorter(inner, { label: "The charts proposed", cls: "inside br-picks", can: true, words: ["chart", "charts"],
          items: function () { return st.picks.map(function (x, i) { return { key: x.id, name: x.name, n: i + 1, mark: x.on ? "" : "Not ticked", cls: x.on ? "br-on" : "br-off", note: x.on ? "In the dashboard: a click unticks it, a drag moves it" : "Not in the dashboard: a click ticks it", draw: function () { return shot(x); } }; }); },
          open: function (key) { st.picks = PK.tick(st.picks, key); paintCharts(); },
          order: function (keys) { st.picks = PK.order(st.picks, keys); paintCharts(); },
          menu: function (key) { var i = st.picks.map(function (x) { return x.id; }).indexOf(key), x = st.picks[i]; return [{ k: "tick", name: x.on ? "Untick" : "Tick", icon: ["M5 12l5 5L20 7"], fn: function () { st.picks = PK.tick(st.picks, key); paintCharts(); } },
            { k: "first", name: "Move first", icon: ["M12 19V5", "M5 12l7-7 7 7"], fn: function () { st.picks = PK.move(st.picks, i, 0); paintCharts(); } }, { k: "last", name: "Move last", icon: ["M12 5v14", "M19 12l-7 7-7-7"], fn: function () { st.picks = PK.move(st.picks, i, st.picks.length - 1); paintCharts(); } }]; },
          keys: { del: function (keys) { st.picks = st.picks.map(function (x) { return keys.indexOf(x.id) >= 0 && x.on ? PK.tick([x], x.id)[0] : x; }); paintCharts(); } },
          add: function () { return [{ id: "br-gal-add", name: "Add from the gallery", note: "The chart each column of your file makes by itself", fn: function () { st.gal = !st.gal; paintCharts(); var g = charts.querySelector("#br-gal"); if (st.gal && g && g.scrollIntoView) g.scrollIntoView({ block: "nearest" }); } }]; } });
      } else if (st.so) st.so.paint();
      var hp = charts.querySelector("#br-picks"), th = document.documentElement.getAttribute("data-theme"); if (hp) { if (th) hp.setAttribute("data-theme", th); else hp.removeAttribute("data-theme"); }      // its face follows the page's
      var said = charts.querySelector("#br-ch-said"); if (said) said.textContent = on + " of " + st.picks.length + " ticked · drag to reorder";
      // the gallery: the chart each column makes (PORTAL.inserts.column) not yet among them, in the app's one chooser row
      var gal = charts.querySelector("#br-gal"); gal.textContent = ""; gal.hidden = !st.gal;
      if (st.gal && PORTAL.chooser && PORTAL.chooser.row) {
        var more = galleryCols(st.props);
        var row = PORTAL.chooser.row({ id: "br-gal-row", title: "From the gallery", row: true, note: function () { return more.length ? "A click adds it, ticked, at the end" : "Every chart of the gallery is already among them"; }, sig: function () { return more.map(function (x) { return x.id; }).join(","); },
          items: function () { return more.map(function (x) { return { key: x.id, name: x.name, live: true, attrs: { "data-gal": x.id }, draw: function () { return shot(x); } }; }); } },
          { chosen: function () { return null; }, pick: function (g, key) { var x = more.filter(function (m) { return m.id === key; })[0]; if (x) { st.picks = PK.add(st.picks, x); paintCharts(); } } });
        gal.appendChild(row.el);
      }
    }
    function make() {
      if (!st.got) return; go.disabled = true;
      if (OF) {
        // a dashboard drawn from the source: its own name, filters and the charts picked (kept only when they are not the
        // proposals as they came: those follow a newer file by the rules); the one maker, pgDash
        var own = ownNow(), nid = st.pid || "";
        if (st.picks && st.props && !PK.same(st.picks, st.props.items)) own.charts = PK.chosen(st.picks).map(function (x) { return { name: x.name, kpi: x.kpi }; });
        st.kept = true;                                               // the record under this id is the dashboard's from here on
        pgDash(OF, docInto, { id: nid, own: own }).then(function () { shut(); }, function () { st.kept = false; shut(); });
        return;
      }
      var d = st.got.data, id = st.pid || Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a");
      var file = st.file.name;
      var p = { id: id, title: (name.value || "").replace(/\s+/g, " ").trim().slice(0, 60) || d.title, file: file, when: new Date().toISOString(), alone: true };      // a source by itself: no dashboard is made, listed or filed (step DA3d1)
      d.title = p.title;
      brFilters(d, st.got.notes, filterOn);      // the reader's rule of which groupings start as filters; which ones a dashboard shows is asked where it is made
      var fms = pgFormulas(d, st.got.notes); pgAsks(d, st.got.notes, true);      // a workbook's formulas come in alive (step MS1b); the line pressed, or left as it was lit, is the answer (step HF3)
      fmFresh(d); IN.keep({ data: d, name: file, when: p.when }, "page:" + id).then(function () {
        st.kept = true;
        var l = pgList(); l.push(p); localStorage.setItem(PG_KEY, JSON.stringify(l)); pagesData[id] = d; pgRoute(p);
        wrote("Data source brought in: " + p.title); var said0 = sayAll([fms ? S.formulasSaid(fms) : "", S.macros(file)]); if (said0) say(said0);
        if (st.via && typeof srcConnect === "function") srcConnect(id, st.via); shut(); location.hash = "#" + S.route(id); fmRules(id);
      }).then(null, function (e) { shut(); pgFail(e); });
    }
    if (OF) {                                                         // the source as a dashboard reads it (its own columns worked out), and what the window says of it
      st.step = 2;                                     // it opens straight on the Charts step, every proposal ticked (the owner, 22 December 2026: "Open on the charts")
      st.pid = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a");
      var seen = S.derive(pgData(OF));
      st.got = { data: seen, notes: S.asked(seen) };
      st.title = S.titled(seen.title, pgList().filter(function (p) { return !S.alone(p); }).map(function (p) { return p.title; }));
      name.value = st.title;
    }
    paint(); if (given && typeof given === "object" && given.name) { st.via = via0 || null; takeFile(given); }
    if (pickNow && !given) pickFile();
    setTimeout(function () { var f = box.querySelector("#br-choose"); if (f && !pickNow) f.focus(); }, 30);
  }
  // ---- a dashboard drawn from another source (a link that makes "a new dashboard of the two"): it keeps only its own parts
  // (its name, filters, template, charts) and reads its rows, columns and links from its source, so a newer file of the source, or
  // of what it is linked with, reaches it too. A dashboard only reads (step DA3g): a column or a link is its source's, never its own.
  function pgBase(id) { var r = pagesData[id]; return r && r.of ? r.of : id; }
  // the data source a dashboard reads, by the key its engine has (step CD1): { key, whl }; `whl`: a dashboard with a file of its own (made before step DA3d3) is that
  // source itself, so whoever reads the source alone leaves that dashboard's filters aside. An empty dashboard reads none: itself. null: not here
  function pgSources() { return pgList().filter(function (p) { var r = pagesData[p.id]; return r && !r.of && !pgNone(p.id) && Array.isArray(r.cols); }).map(function (p) { var r = pgReads(p.id); return { key: r.key, whl: r.whl, name: p.title }; }); }      // every data source there is, once, by its name
  function pgReads(key) { var id = String(key || "").replace(/^page-/, ""), b; if (!pagesData[id]) return null; if (pgNone(id)) return { key: "page-" + id }; b = pgBase(id); return !pagesData[b] ? null : pgAlone(b) && !pgBehind("page-" + b) ? { key: "page-" + b } : { key: "page-" + b, whl: 1 }; }
  // a data source a deleted dashboard left behind: the filters that dashboard kept are for the tiles that followed it alone (step CD1)
  function pgBehind(key) { var id = String(key || "").replace(/^page-/, ""); return pgList().some(function (p) { return p.id === id && p.alone === true && !!p.left; }); }
  function pgData(id) {
    var r = pagesData[id]; if (!r) return null; if (!r.of) return r;
    var b = pagesData[r.of]; if (!b || b.of) return null;
    var out = {}, k; for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) out[k] = b[k];
    ["title", "filters", "tpl", "charts"].forEach(function (x) { if (r[x] != null) out[x] = r[x]; else delete out[x]; });
    delete out.typed; delete out.sheet; delete out.kinds; out.of = { id: r.of, title: b.title }; return out;
  }
  function pgOwn(d) { var o = { of: d.of && d.of.id ? d.of.id : d.of, source: { file: "", rows: 0 } }; ["title", "filters", "tpl", "charts"].forEach(function (x) { if (d[x] != null) o[x] = d[x]; }); return o; }
  // The move of step DA3g, once, where the kept records are read: a drawn dashboard that still keeps columns or links of its own (kept
  // by an older version, or put back from a backup) hands them to its source by the one rule (PORTAL.sources.adopt); both are kept
  // again, the source first, and where a key changed the dashboard's kept tiles are brought along. A second read changes nothing.
  function pgAdopt(recs) {
    var jobs = [];
    pgList().forEach(function (p) {
      var r = pagesData[p.id], b = r && r.of ? pagesData[r.of] : null; if (!b || b.of || !recs[r.of] || !PORTAL.sources.adopt(b, r).moved) return;
      // the source is kept again whole: its rows are read first (step DA3p2b; the move reads none, the keep needs them)
      jobs.push(function () { return pgLoad(p.id).then(function () { var r = pagesData[p.id], b = r && pagesData[r.of]; if (b && PORTAL.sources.loaded(b)) return pgMove(p, r, b); }); });
    });
    return jobs.reduce(function (q, j) { return q.then(j); }, Promise.resolve()).then(null, function () {});
  }
  function pgMove(p, r, b) {
    var recs = pgRecs, A = PORTAL.sources.adopt(b, r); if (!A.moved) return;
    pagesData[r.of] = A.base; pagesData[p.id] = A.own;
    if (Object.keys(A.keys).length) try { var w = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}; if (w["page-" + p.id]) { w["page-" + p.id] = PORTAL.sources.rekey(w["page-" + p.id], A.keys); localStorage.setItem("portal.widgets", JSON.stringify(w)); } var bk = "portal.built.page-" + p.id, b0 = localStorage.getItem(bk); if (b0) localStorage.setItem(bk, JSON.stringify(PORTAL.sources.rekey(JSON.parse(b0), A.keys))); } catch (e) {}      // and the tiles a dashboard left as built is shown with (step HF9)
    var base = r.of, was = recs[base], mine = recs[p.id];
    return IN.keep({ data: pagesData[base], name: was.name, when: was.when }, "page:" + base).then(function () { return IN.keep({ data: A.own, name: mine.name, when: mine.when }, "page:" + p.id); });
  }
  // ---- a source by itself, and Make a dashboard (step DA3d1, decisions 9100 to 9104; the owner's two-way engine: "a user can load raw
  // data into a data source. A dashboard can be created out of that raw data source"). A source brought in through New data source
  // keeps the one mark `alone` on its entry in the list of pages (PORTAL.sources.alone): it is no document, has no address
  // `#page-<id>` and stands in no folder; everything that walks the sources (the Data Factory, the limit, Older sources, Remove, Back
  // up) finds it as it finds any entry. Make a dashboard makes a dashboard drawn from a source in the form step DA3g set (`of`, its
  // own `title` and `filters`), named after the source, and opens it; it copies no row. -> a promise of the new dashboard's id
  function pgAlone(id) { return pgList().some(function (p) { return p.id === id && PORTAL.sources.alone(p); }); }
  // ---- One data source with several tabs (step MS1a, decisions 9616 to 9631; the owner, 23 December 2026: "within the data source, we have
  // different tabs, which are nothing but multiple data sources inside a data source"). The shell's side of PORTAL.sources.tabs (the pure
  // rules, `templates/sources.js`): a tab is an entry of the list and a kept record as every data source is, under an owner's entry that
  // holds no row; a source of one tab kept before is its own owner and reads as before. `tbSrc(id)` the source's own id (its owner's),
  // `tbTabs(id)` its tabs in order, `tbIds(id)` their ids. Nothing here draws: a source's page asks `PORTAL.shell.pages.tabs`.
  var TB = PORTAL.sources.tabs;
  function tbNew() { return Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"); }
  function tbSrc(id) { var o = TB.owner(pgList(), id); return o ? o.id : id; }
  function tbTabs(id) { return TB.list(pgList(), id); }
  function tbIds(id) { var l = tbTabs(id).map(function (t) { return t.id; }); return l.length ? l : [id]; }
  function tbFresh(id) { tbIds(id).forEach(function (t) { pgFresh(t, true); }); }      // a newer file: what the app learnt of each tab is forgotten, whichever is in hand (step MN1), so every chart draws the new figures
  function tbEntry(id) { return pgList().filter(function (p) { return p.id === id; })[0] || null; }
  // The acts on a source's tabs are one line of Undo a source (PORTAL.history; point D12): a tab added, taken out, copied, moved or renamed is a
  // step { undo, redo, at }, taken back by the short message's Undo (the line's own `back`, so the message goes as the line moves on and its
  // Undo never takes back another act than it names) and by Ctrl+Z in the source's view, given again by Ctrl+Y (`tabs.back`, `tabs.fore`).
  // `at`: when the step was last done or taken back. The view, whose sheet keeps a line of its own, asks with the clock of its own last
  // step, so of the two lines the last act is taken back first, always, and what was taken back last is given again first (the hand
  // press's F126 and F127). `ids` are the source's tabs as the steps were taken, so the line is found from any of them (a source left with
  // one tab has no owner); `pushed`: when its last new step was taken (a step of the view taken after a tab's act was undone lets that act go)
  var TBL = { ids: [], line: null, pushed: 0 };
  function tbStep(id, st) {
    var ids = tbIds(id).concat([tbSrc(id)]);
    if (!TBL.line || !ids.some(function (x) { return TBL.ids.indexOf(x) >= 0; })) { var mine = TBL = { ids: [], line: null, pushed: 0 }; mine.line = PORTAL.history.make({ back: function () { if (TBL === mine) tbBack(mine.ids[0]); } }); }
    ids.forEach(function (x) { if (TBL.ids.indexOf(x) < 0) TBL.ids.push(x); }); st.at = TBL.pushed = Date.now(); TBL.line.push(st); return st;
  }
  function tbTop(id, fore) { var l = TBL.line && TBL.ids.indexOf(id) >= 0 ? TBL.line : null; return l ? (fore ? l.next() : l.top()) : null; }
  // the last act on the tabs of `id`'s source taken back, where it was done after `since` (the clock of what else the view can take back) -> whether one was
  function tbBack(id, since) { var st = tbTop(id); if (!st || st.at <= (+since || 0)) return false; TBL.line.undo(st); st.at = Date.now(); st.undo(st); return true; }
  // the act taken back last given again, where it was taken back after `since` (the view's own step taken back last) and after `pushed` (the
  // view's last new step: an act undone before it is let go, as a new step lets go what was undone on its own line) -> whether one was
  function tbFore(id, since, pushed) {
    var st = tbTop(id, true); if (!st) return false; if (st.at <= (+pushed || 0)) { TBL.line.cut(); return false; } if (st.at <= (+since || 0)) return false;
    TBL.line.redo(st); st.at = Date.now(); st.redo(st); return true;
  }
  function tbLine(id) { var l = TBL.line && TBL.ids.indexOf(id) >= 0 ? TBL.line : null; return l ? { undo: l.can().undo, redo: l.can().redo, pushed: TBL.pushed } : { undo: false, redo: false, pushed: 0 }; }
  function sayAll(l) { return l.filter(Boolean).map(function (x) { return PORTAL.shell.lang.t(x); }).join(" "); }      // several sentences in one message, each in the reader's language (joined they match no pattern)
  function tbSaid(words, id, st) { tbStep(id, st); PORTAL.said.say(words); }
  // an empty tab in hand is a step while it is not saved (`add`: its id): saved, it is a tab as any other; let go, there is nothing to take back
  function tbAddOver(nid) { var st = TBL.line ? TBL.line.top() : null; if (st && st.add === nid) TBL.line.drop(); }
  function tbHas(id) { return tbIds(id).some(function (t) { return !!pagesData[t] && !pagesData[t].of; }); }      // a source of the reader's own that holds a table, by its own id (its owner's)
  function tbWhere(id) { var t = tbIds(id)[0]; return pgAlone(t) ? "#" + PORTAL.sources.route(t) : "#page-" + t; }      // where it opens: its first tab
  function tbAt(id) { var h = location.hash; return tbIds(id).some(function (t) { return h === (pgAlone(t) ? "#" + PORTAL.sources.route(t) : "#page-" + t); }); }      // whether the reader stands where it opens: any of its tabs
  function tbThen(id, fn) { return Promise.all(tbIds(id).map(function (t) { return pgThen(t, function () {}); })).then(fn); }      // once every tab's rows are in
  // the list written; each record's name and routes follow it (a tab goes by its source's name and its own, `TB.titled`)
  function tbPut(l) { if (!pgPut(l)) return false; l.forEach(function (p) { var d = pagesData[p.id]; if (d && (d.title !== String(p.title) || !ROUTES[PORTAL.sources.route(p.id)])) { d.title = String(p.title); pgRoute(p); } }); farT++; return true; }
  // Several tables kept as one data source (a workbook's ticked sheets, a source copied whole): every tab's record first, then the list in
  // one write. Where the store refuses, what was kept is taken out again and nothing is made (decision 9620). One table: a source of one
  // tab, as a file of one sheet makes it. `file` the file's name, `items` [{ d: the record, name: the tab's, file: its entry's }]
  function tbMake(file, items, title) {
    var when = new Date().toISOString(), kept = [], tabs = [];
    var next = function (k) {
      if (k >= items.length) return Promise.resolve();
      var it = items[k], d = it.d, id = it.id || tbNew(); d.title = TB.named(title, it.name, items.length); fmFresh(d);      // (`it.id`: given beforehand where the tabs' formulas read each other, step WB1b)
      return IN.keep({ data: d, name: file, when: when }, "page:" + id).then(function () { kept.push(id); tabs.push({ id: id, name: it.name, file: it.file, d: d }); return next(k + 1); });
    };
    return next(0).then(function () {
      var own = tbNew(), l = tabs.length > 1 ? TB.make(pgList(), { id: own, title: title, file: file, when: when }, tabs) : pgList().concat([{ id: tabs[0].id, title: title, file: tabs[0].file, when: when, alone: true }]);
      tabs.forEach(function (t) { pagesData[t.id] = t.d; });
      if (!tbPut(l)) { tabs.forEach(function (t) { delete pagesData[t.id]; }); throw new Error("kept"); } tabs.forEach(function (t) { fmRules(t.id); });
      return { id: tabs.length > 1 ? own : tabs[0].id, first: tabs[0].id, n: tabs.length, tabs: tabs.map(function (t) { return t.id; }) };
    }).then(null, function (e) { return Promise.all(kept.map(function (id) { return IN.forget("page:" + id).then(null, function () {}); })).then(function () { throw e; }); });
  }
  // ---- the figures of the charts a presentation file brought (step OP1, decisions 5980 to 5984): one data source of that presentation, a tab a chart (another where it
  // has more charts than a source has tabs). `keep` -> a promise of { ids: the sources, tabs: the tab of each item in turn }; `to` says whose they are (no presentation:
  // sources as any other); `drop` lets them go; `gone`: that presentation was deleted for good: what a slide, a dashboard, the home or a document put away
  // still draws on stays, with the presentation it stands in now, else as a source of its own; the rest goes
  function tbFigs(file, items, title) {
    var out = { ids: [], tabs: [] }, next = function (at) {
      if (at >= items.length) return Promise.resolve(out);
      return tbMake(file, items.slice(at, at + TB.MAX), pgTitle(title)).then(function (r) { out.ids.push(r.id); out.tabs = out.tabs.concat(r.tabs); return next(at + TB.MAX); });
    };
    title = String(title || "").replace(/\s+/g, " ").trim().slice(0, 56) || "A presentation"; return next(0).then(null, function (e) { tbFigsDrop(out.ids); throw e; });
  }
  function tbFigsTo(ids, did) { (ids || []).forEach(function (id) { tbPut(TB.decked(pgList(), id, did)); }); }
  function tbFigsDrop(ids) { (ids || []).forEach(function (id) { tbRemove(id, true, true); }); }
  function tbFigsGone(did) {
    Promise.all([pagesIn, cvIn]).then(function () {
      if (dkGet(did)) return; var away = "", ids = []; try { away = JSON.stringify(SHF ? SHF.read() : ""); } catch (e) {} if (away.indexOf('"key":"deck-' + did + '"') >= 0) return;      // put away: it comes back with its figures
      TB.heads(pgList()).forEach(function (x) { if (TB.deck(pgList(), x.id) === did) ids.push(x.id); });
      ids.forEach(function (id) {
        var tabs = tbIds(id), read = tabs.some(function (t) { return pgFar(t) || away.indexOf("page-" + t) >= 0 || pgDraws(t).some(function (p) { return tabs.indexOf(p.id) < 0; }); }); if (!read) { tbFigsDrop([id]); return; }
        var cv = cvRead().slides, to = decks.filter(function (d) { return d.slides.some(function (s) { var t = JSON.stringify(cv[s] || 0); return tabs.some(function (x) { return t.indexOf("page-" + x) >= 0; }); }); })[0]; tbFigsTo([id], to ? to.id : "");
      });
    });
  }
  // Copy… of a source of several tabs: every tab copied (as another source of its kind: its columns, kinds, checks and look), under a new
  // name; the copy stands on its own. A source of one tab is copied as before (`pgCopy`, which asks how where it is a file's)
  function tbCopySrc(sid) {
    var S = PORTAL.sources, o = tbEntry(sid), tabs = tbTabs(sid); if (!o || tabs.length < 2) return Promise.reject(new Error("gone"));
    if (pgFull()) return Promise.reject(new Error(PG_COPY_FULL));
    return Promise.all(tabs.map(function (t) { return pgThen(t.id, function () {}); })).then(function () {
      var title = S.copyName(o.title, pgList().map(function (x) { return x.title; }));
      var items = tabs.map(function (t) { var p = tbEntry(t.id), c = S.copy(pagesData[t.id], "file", { title: title, loaded: p ? p.when : "" }); if (!c) throw new Error("gone"); return { d: c, name: t.name, file: p ? String(p.file || "") : "" }; });
      return tbMake(String(o.file || ""), items, title).then(function (m) { wrote("Data source copied: " + title); pgCopied[m.first] = String(o.title); location.hash = "#" + S.route(m.first); return m.id; });
    });
  }
  // a tab removed from the list takes its place under its owner with it; the owner of no tab goes too (`pgRemove` asks this for every entry)
  function tbGone(l, id) {
    var p = l.filter(function (x) { return x.id === id; })[0], o = p && p.tab ? l.filter(function (x) { return x.id === p.tab.of && Array.isArray(x.tabs); })[0] : null;
    l = l.filter(function (x) { return x.id !== id; }); if (!o) return l;
    var ids = o.tabs.filter(function (t) { return t !== id && l.some(function (x) { return x.id === t; }); });
    return TB.titled(ids.length ? l.map(function (x) { return x === o ? Object.assign({}, o, { tabs: ids }) : x; }) : l.filter(function (x) { return x !== o; }));
  }
  // Remove a data source: every tab of it (each as a source is removed: the dashboards drawn from it go with it), then its owner
  function tbRemove(id, stay, quiet) { var sid = tbSrc(id), ids = tbIds(sid); ids.forEach(function (t) { if (pagesData[t] || tbEntry(t)) pgRemove(t, stay, false, quiet); }); if (ids.indexOf(sid) < 0 && tbEntry(sid)) pgPut(pgList().filter(function (p) { return p.id !== sid; })); if (SEC) SEC.unfile("data-" + sid); }
  // what a source of several tabs says on its tile and its card About: its tabs' records as one (PORTAL.sources.tabs.tile)
  function tbRecord(sid) {
    var o = tbEntry(sid), tabs = tbTabs(sid).map(function (t) { return { id: t.id, name: t.name, rec: srcRecord(t.id), health: pgHealth(t.id) }; }).filter(function (t) { return t.rec; });
    if (!o || !tabs.length) return null;
    // a source left with one tab reads as a source of one tab does (its tab's own record), under the source's own id
    if (tabs.length < 2) return Object.assign({}, tabs[0].rec, { id: sid, health: tabs[0].health });
    var r = TB.tile(o, tabs); r.watch = tabs[0].rec.watch; return r;
  }
  // the tabs of the source a page shows, as the row at the foot of its sheet reads them: each its name, rows and health, whether the newest
  // file still holds its sheet (`gone`: since when, in words); `can`: what Edit may do there
  function tbRow(id) {
    var S = PORTAL.sources, bare = pgIsNew(id) && pgNew.p.tab ? pgNew.p.tab : null, sid = tbSrc(bare ? bare.of : id), o = tbEntry(sid), l = pgList(), tabs = TB.list(l, sid);
    if (bare) { var was = tabs.map(function (t) { var d = pagesData[t.id]; return { id: t.id, name: t.name || bare.first, route: S.route(t.id), rows: d ? S.rowsOf(d) : 0, health: null, gone: "" }; });
      return { id: sid, name: o ? String(o.title) : "", at: id, owned: true, bare: true, max: TB.MAX, list: was.concat([{ id: id, name: bare.name, route: S.route(id), rows: 0, health: null, gone: "" }]) }; }
    return { id: sid, name: o ? String(o.title) : "", at: id, owned: !!(o && Array.isArray(o.tabs)), max: TB.MAX,
      list: tabs.map(function (t) { var p = tbEntry(t.id), d = pagesData[t.id], g = p && p.tab && p.tab.gone ? S.when(p.tab.gone) : ""; return { id: t.id, name: t.name, route: S.route(t.id), rows: d ? S.rowsOf(d) : 0, health: pgHealth(t.id), gone: g ? "Not in the newest file. These are its last rows, of " + g + "." : "" }; }) };
  }
  // What reads a tab (decision 9619): a tab a dashboard is drawn from or joined with, or a chart elsewhere shows, is not taken out; the
  // card names each, a link. One only formulas of other sources read asks first: they keep their last figures (step FS2's rule)
  function tbUsed(id) {
    var out = pgList().filter(function (q) { var r = pagesData[q.id]; return q.id !== id && !!r && (r.of === id || (r.links || []).some(function (x) { return x.to === id; })); })
      .map(function (q) { return { name: String(q.title), href: "#" + (pgAlone(q.id) ? PORTAL.sources.route(q.id) : "page-" + q.id) }; });
    if (!pgAlone(id)) out.unshift({ name: String((tbEntry(id) || {}).title || ""), href: "#page-" + id });
    return { pages: out, far: pgFar(id) };
  }
  function tbOut(id) {
    var S = PORTAL.sources, p = tbEntry(id), tabs = tbTabs(id); if (!p || !p.tab || tabs.length < 2) { say("A data source has at least one tab."); return; }
    var name = p.tab.name, u = tbUsed(id);
    if (!u.pages.length && pgUnread(id)) { slAsk(); return; }          // a slide may draw on it: not known yet (step HF10)
    if (u.pages.length || u.far) {
      card("This tab is in use", [el("p", {}, [el("b", { translate: "no", text: name })]), el("p", { text: "Remove what draws on it first, then take the tab out:" })]
        .concat(u.pages.map(function (x) { return el("p", { class: "far-by" }, [el("a", { class: "ds-pg", href: x.href, translate: "no", text: x.name })]); }))
        .concat(u.far ? [el("p", { class: "far-by", text: u.far === 1 ? "a chart on a slide or another page" : u.far + " charts on slides or other pages" })] : [])
        // the way on, offered where it is refused: a copy of the data source, which nothing draws on yet
        .concat([el("p", { text: "Or copy the data source: nothing draws on the copy, so the tab can be taken out of it." })]),
        function (shut) { var cp = tb("Copy this data source", "pz-go", function () { shut(); PORTAL.shell.pages.copy(id); }); cp.id = "tab-used-copy"; return [cp, tb("Cancel", "", shut)]; }, { id: "tab-used" });
      return;
    }
    var by = S.readBy(id, pagesData), go = function () {
      Promise.resolve(pgThen(id, function () {
        var d, r, at = tabs.map(function (t) { return t.id; }).indexOf(id), to = tabs[at + 1] || tabs[at - 1];
        var take = function () {
          if (!slAsk()) return false;                                // a slide may draw on it
          d = pagesData[id]; r = TB.out(pgList(), id); if (r.why) return false; var here = S.idOf(location.hash) === id;
          pgRemove(id, true, true); wrote("Tab taken out: " + name); if (here) location.hash = "#" + S.route(to.id); else if (PORTAL.dataAgain) PORTAL.dataAgain(true); return true;
        };
        if (!take()) return;
        tbSaid("Tab taken out: " + name, to.id, { undo: function () {
IN.head("page:" + id).then(function (h) { return h ? null : IN.keep({ data: d, name: (d.source || {}).file || "", when: new Date().toISOString() }, "page:" + id); }).then(function () {      // its record still stands (`pgHeld`), with its versions
            pagesData[id] = d; pgHeld(id); if (!tbPut(TB.back(pgList(), r.was, r.at))) throw new Error("kept"); wrote("Tab put back: " + name); pgFresh(id, true); farT++; farFollow(id); location.hash = "#" + S.route(id); if (PORTAL.dataAgain) PORTAL.dataAgain(true);      // (`farFollow`, step WB1b: what read its cells reads them again)
          }).then(null, pgFail);
        }, redo: function () { Promise.resolve(pgThen(id, take)).then(null, pgFail); } });
      })).then(null, pgFail);
    };
    if (!by.length) { go(); return; }
    card("Take out this tab?", [el("p", {}, [el("b", { translate: "no", text: name })])].concat(farBy(by, id)),
      function (shut) { var no = tb("Cancel", "", function () { shut(); }), yes = tb("Take out", "bad", function () { shut(); go(); }); yes.id = "tab-out-go"; return [no, yes]; });
  }
  // one more tab under the source of `id`: its record kept first, then the list (a source of one tab kept before gets its owner here and
  // keeps its id; its folder or drive moves to the owner, where a source's are kept). `d` the tab's record, `t` { name, file } -> its id
  function tbAdd(id, d, t, at) {
    var S = PORTAL.sources, sid = tbSrc(id), was = tbEntry(sid), nid = t.id || tbNew(), own = tbNew(), first = String(((pagesData[sid] || {}).source || {}).sheet || "") || "Sheet 1";
    var r = TB.add(pgList(), sid, { id: nid, name: t.name, file: t.file || "", when: new Date().toISOString() }, { owner: own, first: first, at: at });
    if (r.why) return Promise.reject(new Error(r.said || "This tab could not be added."));
    d.title = TB.named((was || {}).title, r.name, 2);
    return IN.keep({ data: d, name: (d.source || {}).file || "", when: new Date().toISOString() }, "page:" + nid).then(function () {
      pagesData[nid] = d;
      if (!tbPut(r.list)) { delete pagesData[nid]; return IN.forget("page:" + nid).then(function () { throw new Error("kept"); }); }
      if (r.owner !== sid && typeof wtMove === "function") wtMove(sid, r.owner);
      return nid;
    });
  }
  function tbCopy(id) {
    var S = PORTAL.sources, p = tbEntry(id), tabs = tbTabs(id), name0 = p && p.tab ? p.tab.name : String(((pagesData[id] || {}).source || {}).sheet || "") || "Sheet 1";
    var make = function () { return Promise.resolve(pgThen(id, function () {
      var d = pagesData[id], c = d ? S.copy(d, "file", { title: d.title, loaded: p ? p.when : "" }) : null; if (!c) throw new Error("gone");
      var at = tabs.map(function (x) { return x.id; }).indexOf(id);
      return tbAdd(id, c, { name: TB.free(tabs.map(function (x) { return x.name; }).concat([name0]), name0 + " copy"), file: p ? p.file : "" }, at < 0 ? 1 : at + 1);
    })).then(function (nid) { wrote("Tab copied: " + name0); location.hash = "#" + S.route(nid); return nid; }); };
    return make().then(function (nid) { tbSaid("Tab copied: " + name0, id, { nid: nid, undo: function (st) { tbDrop(st.nid, id); }, redo: function (st) { make().then(function (n) { st.nid = n; }, pgFail); } }); return nid; });
  }
  // a tab just made taken back (the Undo of Add and Copy): it goes as any tab, with no question, and the reader stands on `back`
  function tbDrop(id, back) { var here = PORTAL.sources.idOf(location.hash) === id; pgRemove(id, true); if (here) location.hash = "#" + PORTAL.sources.route(back); else if (PORTAL.dataAgain) PORTAL.dataAgain(true); }
  function tbMove(id, to) {
    var at = tbIds(id).indexOf(id), l0 = pgList(), l = TB.move(l0, id, to); if (l === l0 || !tbPut(l)) return;
    var put = function (n) { if (tbPut(TB.move(pgList(), id, n)) && PORTAL.dataAgain) PORTAL.dataAgain(true); };
    tbSaid("Tab moved", id, { undo: function () { put(at); }, redo: function () { put(to); } }); if (PORTAL.dataAgain) PORTAL.dataAgain(true);
  }
  // a tab's name typed in place (PORTAL.inplace): "" when kept, else the words that say why not
  function tbRename(id, name) {
    var p = tbEntry(id), was = p && p.tab ? p.tab.name : "", r = TB.rename(pgList(), id, name);
    if (r.why === "empty") return "A tab keeps a name."; if (r.why) return r.said || "This tab cannot be renamed here.";
    if (r.name === was) return ""; if (!tbPut(r.list)) return "This browser does not let the page keep it here.";
    wrote("Tab renamed: " + r.name);
    var put = function (n) { var b = TB.rename(pgList(), id, n); if (b.list && tbPut(b.list) && PORTAL.dataAgain) PORTAL.dataAgain(true); };
    tbSaid("Tab renamed: " + r.name, id, { undo: function () { put(was); }, redo: function () { put(r.name); } }); if (PORTAL.dataAgain) PORTAL.dataAgain(true);
    return "";
  }
  // `o` (step DA3d3): what the window Make a dashboard asked, { id: the id its charts were drawn under, own: the dashboard's own parts
  // (`title`, `filters`, `tpl`, `charts`) }; without it the dashboard is named after the source and takes the source's filters
  function pgDash(id, into, o) {
    var bd = pagesData[id]; if (!IN || !bd || bd.of || pgNone(id)) return Promise.reject(new Error("gone"));
    if (pgFull()) { say("This browser keeps up to " + PG_MAX + " dashboards. Remove one first."); return Promise.reject(new Error("full")); }
    var nid = (o && o.id) || Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"), when = new Date().toISOString();
    var title = (o && o.own && o.own.title) || PORTAL.sources.titled(bd.title, pgList().filter(function (p) { return !PORTAL.sources.alone(p); }).map(function (p) { return p.title; }));
    var own = { of: id, title: title, source: { file: "", rows: 0 } }, p = { id: nid, title: title, file: (bd.source && bd.source.file) || "", when: when, of: id };
    if (bd.filters && !(o && o.twin)) own.filters = bd.filters;
    if (o && o.own) ["filters", "tpl", "charts"].forEach(function (x) { if (o.own[x] != null) own[x] = o.own[x]; });
    return IN.keep({ data: own, name: "", when: when }, "page:" + nid).then(function () {
      if (o) { if (PORTAL.ideabox) PORTAL.ideabox.made("dash:page-" + nid); if (PORTAL.kpiHost && PORTAL.kpiHost.renew) PORTAL.kpiHost.renew("page-" + nid); try { var L = PORTAL.kpiLive; if (L) delete L.eng["page-" + nid]; } catch (e) {} }      // what the window drew under this id starts afresh
      var l = pgList(); l.push(p); localStorage.setItem(PG_KEY, JSON.stringify(l)); pagesData[nid] = own; if (SEC) SEC.claim("page-" + nid); if (SEC && into && into !== "none") SEC.put("page-" + nid, into); pgRoute(p);      // a section chosen in New dashboard's start window is the dashboard's, as a blank one's (step DA3d2)
      wrote((o && o.twin ? "Dashboard copied: " : "Dashboard made from a data source: ") + title, "page-" + nid); location.hash = "#page-" + nid;      // opened by the router, no reload (step DA3p2c)
      return nid;
    }, function (e) { pgFail(e); throw new Error("kept"); });
  }
  // ---- Copy a dashboard (step CD1, the point F197): the same dashboard under a new name, drawn from the same data source: every tile, text and table, its
  // filters, steps, tabs, saved views, theme and order, by the one rule of a copy (PORTAL.tilecopy.twin), with its icon, its folder, its notes for the speaker and
  // its caption. It stands by itself: nothing that changes or deletes the first changes it. -> a promise of its id ("" where none was made); it opens
  var TWINS = ["portal.boards", "portal.plans", "portal.measures", "portal.docicons"];      // what is kept by a dashboard's key, or by "<key>|<chart>"
  function pgTwin(key) {
    var id = String(key || "").replace(/^page-/, ""), p = tbEntry(id), d = pagesData[id], T = PORTAL.tilecopy, from = "page-" + id; if (!p || !d || !IN || viewer() || pgAlone(id)) return Promise.resolve("");
    if (pgFull()) { say("This browser keeps up to " + PG_MAX + " dashboards. Remove one first."); return Promise.resolve(""); }
    var nid = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"), to = "page-" + nid, n = 0, new1 = function () { return "k" + Date.now().toString(36) + "t" + (n++).toString(36) + Math.random().toString(36).slice(2, 5); }, was = {}, ids = {};
    var title = PORTAL.sources.copyName(p.title, pgList().filter(function (x) { return !PORTAL.sources.alone(x); }).map(function (x) { return x.title; })), pl = SEC ? SEC.kept().place[from] : "";
    function change(k, fn) { var raw = localStorage.getItem(k), o; try { o = JSON.parse(raw || "{}") || {}; } catch (e) { o = {}; } if (!fn(o)) return; if (!(k in was)) was[k] = raw; localStorage.setItem(k, JSON.stringify(o)); }
    function undone() { Object.keys(was).forEach(function (k) { try { change(k, function (o) { Object.keys(o).forEach(function (x) { if (x === to || x.indexOf(to + "|") === 0) delete o[x]; }); return true; }); } catch (e) {} }); }
    try {
      change("portal.widgets", function (o) { if (!o[from]) return false; var w = T.twin(o[from], from, to, { id: new1, tid: function () { return PORTAL.canvas && PORTAL.canvas.id ? PORTAL.canvas.id() : new1(); } }); ids = w.ids; o[to] = w.kept; return true; });
      TWINS.forEach(function (k) { change(k, function (o) { var x = T.part(o, from, to, ids); Object.keys(x).forEach(function (y) { o[y] = x[y]; }); return Object.keys(x).length > 0; }); });
      change("portal.built", function (o) { o[nid] = 1; return true; });
    } catch (e) { undone(); say("This browser has no room left for a copy. Nothing was made."); return Promise.resolve(""); }
    ["notes", "story"].forEach(function (k) { var S9 = PORTAL.shell[k], w = S9 && S9.get(from); if (w) S9.set(to, w); });
    var own = { title: title }; ["filters", "tpl", "charts"].forEach(function (k) { if (d[k] != null) own[k] = JSON.parse(JSON.stringify(d[k])); }); if (own.charts) own.charts = T.part({ x: own.charts }, "x", "x", ids).x;
    return (pgNone(id) ? pgBlank(pl || null, title, { id: nid }).then(function () { location.hash = "#" + to; return nid; }) : pgDash(pgBase(id), pl || null, { id: nid, own: own, twin: 1 })).then(function () {
      setTimeout(function () { PORTAL.said.say("A copy of “" + p.title + "”. It stands on its own: nothing that changes “" + p.title + "” changes it.", { as: "dash", undo: function () { if (shMove(to, "deleted")) { location.hash = "#" + from; setTimeout(function () { PORTAL.said.say("Moved to Recently deleted", { undo: function () { if (shBack(to)) location.hash = "#" + to; } }); }, 0); } } }); }, 60);
      return nid;
    }, function () { undone(); return ""; });
  }
  // ---- Copy a data source (step DA4i, decisions 9172 to 9179; the owner, 22 December 2026, D-17: "users should be able to copy an
  // existing data source and then modify it"; chosen "Your choice at copy time" and "Stands on its own"). The copy is a data source by
  // itself (`alone`, step DA3d1), named by the one naming rule (PORTAL.sources.copyName), counted in the limit of 50 (`pgFull`), kept as
  // any source is (`pgSave`, in parts by the store); a snapshot: its own columns, renames, kinds and links come along, its dashboards do
  // not, it watches no folder and no drive (U12's watch is kept under the original's id) and nothing of the original is written.
  // `as` "file" (Another file source; a typed or pasted source copied whole is typed still) or "sheet" (A free sheet: the cells read again
  // by the one reader as typed figures are, `pgRetype`'s way). The rows are read first where only the head is in (`pgThen`, DA3p2b).
  // -> a promise of the copy's id; the reader lands on its page, which says once what it is (`pgCopied`, asked by `pages.copied`)
  window.addEventListener("hashchange", function () { Object.keys(pgCopied).forEach(function (k) { if (location.hash !== "#" + PORTAL.sources.route(k)) delete pgCopied[k]; }); });      // said while the reader stays on the copy's page
  var pgCopyBusy = false, PG_COPYING = "Making the copy\u2026", PG_COPY_OFF = "The copy was stopped. Nothing was made.", PG_COPY_BIG = "No copy was made: this data source is too large for the memory of this device.", PG_COPY_NONE = "No copy was made: this data source is no longer there, or it holds no table.";
  var pgCopied = {}, PG_COPY_FULL = "This browser keeps up to " + PG_MAX + " sources in use. Remove one in Data sources first.";
  function pgCopyWays(id) {
    var d = pagesData[id], r = d && !d.of ? srcRecord(id) : null; if (!r) return [];
    return PORTAL.sources.copyWays(d, { typed: r.typed });
  }
  // `o.said(step, how far)` (step HF8, decision 10013): the copy says how far it is, as a save does: "words" the cells written out, "file" their text, "reading" read as typed figures, "keeping" kept
  // `o.off()` (decision 10017): Cancel was pressed: nothing is made; `o.away()`: its window was put away, or, where it has none, the page it was asked on was left: the copy is made and nobody is taken off the page he works on
  function pgCopy(id, as, o) {
    var S = PORTAL.sources, from = location.hash, away = (o && o.away) || function () { return location.hash !== from; }, off = (o && o.off) || function () { return false; }, told = (o && o.said) || function () {}; if (!IN || !IN.keep || !pagesData[id] || pagesData[id].of || pgNone(id)) return Promise.reject(new Error("gone"));
    if (pgFull()) return Promise.reject(new Error(PG_COPY_FULL));
    var way = pgCopyWays(id).filter(function (w) { return w.as === as; })[0]; if (!way) return Promise.reject(new Error("gone"));
    told("words", 0);
    return Promise.resolve(pgThen(id, function () {
      var d = pagesData[id], p0 = pgList().filter(function (x) { return x.id === id; })[0]; if (!d || !p0) throw new Error("gone");
      var title = S.copyName(p0.title, pgList().map(function (x) { return x.title; })), sheet = as === "sheet", c = sheet ? null : S.copy(d, as, { title: title, loaded: p0.when }); if (!sheet && !c) throw new Error("gone");
      return (sheet ? pgCopyRead(d, { title: title, loaded: p0.when, off: off, hear: (o && o.hear) || pgHeard(told) }, told) : Promise.resolve(c)).then(function (nd) {
        if (off()) throw new Error("stopped"); if (pgFull()) throw new Error(PG_COPY_FULL); told("keeping", 0); var nid = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"), p = { id: nid, title: title, file: sheet ? "Typed figures.csv" : String(p0.file || ""), when: new Date().toISOString(), alone: true };
        var l = pgList(); l.push(p); if (!pgPut(l)) throw new Error("kept");
        return pgSave(nid, nd, "Data source copied: " + title).then(function () {
          pgRoute(p); if (away()) { say("Data source copied: " + title); return nid; } pgCopied[nid] = String(p0.title); location.hash = "#" + S.route(nid);      // opened by the router, no reload
          return nid;
        }, function (e) { pgPut(pgList().filter(function (x) { return x.id !== nid; })); throw e; });
      });
    }));
  }
  // A free sheet's cells read again by the same reader as typed figures are (as `pgRetype` reads them), then put under the original's
  // keys (IN.page.align), so its own columns, renames, kinds and links still find their columns.
  // Never one long task (step HF8, decision 10012; the owner, 24 December 2026: "[The app] can't make a copy. It's not fast. It takes some time."): the cells are written out, tidied and made
  // a text in slices with the screen's turn between (`pgSlices`), and where they are many (past `PG_BIG`, as a save's) the text is read by the reading worker, which says how far it is; the one
  // job `IN.copied` reads and aligns. What is kept is cell for cell what one pass on the page's own thread gave before. `d` the original's record, `o` the copy's name and when its file was loaded
  // a large reading asked for `hear`, who listens to it and whose Cancel stops it: heard as it is asked and no longer, so two at once never take each other's place (step HF8, decision 10016)
  function pgHearing(hear, ask) { var was = IN.progress; IN.progress = hear; try { return ask(); } finally { IN.progress = was; } }
  function pgHeard(told) { return function (st) { if (!st) return; if (st.phase === "read" && st.total > 0) told("reading", 0.15 * st.done / st.total); else if (st.phase === "build") told("reading", st.total > 0 ? 0.15 + 0.85 * st.done / st.total : 0.15); }; }      // what the reader says of a reading, as one count from its first byte to its last row
  function pgCopyRead(d, o, told) {
    var S = PORTAL.sources, typed = [], g = [], W = { w: 0 }, w = 0, parts = [], c = null, on = function () { if (o.off()) throw new Error("stopped"); };
    return pgSlices(d.rows.length + 1, 5000, function (a, b) { on(); var q = S.cells(d, { from: Math.max(0, a - 1), to: b - 1, head: a === 0 }), i; if (!q) throw new Error("gone"); for (i = 0; i < q.length; i++) typed.push(q[i]); }, function (f) { told("words", f / 2); }).then(function () {
      c = S.copy(d, "sheet", { title: o.title, loaded: o.loaded, typed: typed }); if (!c) throw new Error("gone");
      // tidied as `pgTidy` tidies: each cell's words, a row that says nothing left out, every row as wide as the widest
      return pgSlices(typed.length, 5000, function (a, b) { on(); for (var i = a; i < b; i++) pgTidyRow(typed[i], g, W); }, function (f) { told("words", 0.5 + f / 2); });
    }).then(function () {
      w = W.w; if (g.length < 2) throw new Error("gone");
      return pgSlices(g.length, 4000, function (a, b) { on(); var t = [], i, j, r, x; for (i = a; i < b; i++) { r = pgWide(g[i], w); x = ""; for (j = 0; j < w; j++) x += (j ? ',"' : '"') + r[j].replace(/"/g, '""') + '"'; t.push(x); } parts.push((a ? "\n" : "") + t.join("\n")); }, function (f) { told("file", f); });
    }).then(function () {
      on(); var light = {}, big = g.length * w > PG_BIG, map; Object.keys(c).forEach(function (k) { if (k !== "typed") light[k] = c[k]; }); light.face = IN.page.faces(d);
      map = Object.assign({ head: 0, old: light, bides: IN.page.bides(c) }, c.kinds ? { kinds: c.kinds } : null, d.counted === 1 ? { count: true } : null);      // its first row is the headings: the source's own names (step SV1); "Count them" said of the original holds for its copy (step R-Twice)
      told("reading", 0); if (!big) return IN.copied("Typed figures.csv", new TextEncoder().encode(parts.join("")), map);
      return pgHearing(o.hear, function () { return IN.copied("Typed figures.csv", new Blob(parts, { type: "text/csv" }), map); });
    }).then(function (al) {
      var nd = al.data; nd.title = c.title; nd.typed = g; nd.source = { file: "Typed figures.csv", rows: nd.rows.length }; IN.page.shown(nd, g, 0, c.sheet, d); return nd;
    });
  }
  // Copy… asked from a source's page or its tile's three dots: a typed or pasted source is copied at once; a file's source asks once, in
  // the house's window with the one rail: A free sheet (at any size since step DA4a3) or Another file source
  function pgCopyAsk(id) { PORTAL.late.ask("shell-panel", function () { pgCopyAsk0(id); }); }      // the rows of a window are the panel's, which comes after the shell (step EN8)
  // a copy always ends with the copy or with a word why not (step HF8, point F455), wherever it was asked: the limit, the reader's own sentence, that there is nothing to copy, that this device's memory
  // did not reach (never that the browser keeps nothing: that is another thing, decision 10019), or why it could not be kept
  function pgCopyFail(e) {
    var m = e && e.message; if (m === PG_COPY_FULL || (e && e.unreadable)) say(m); else if (m === "gone") say(PG_COPY_NONE);
    else if (e && e.name !== "QuotaExceededError" && m !== "kept" && tooBig(e) !== (m || String(e))) say(PG_COPY_BIG); else pgFail(e);
  }
  // a copy with no window: a typed source's, and one chosen on the New screen: said as the app's message, never twice at once -> a promise of its id, null where none was made
  function pgCopyNow(id, as) {
    if (pgFull()) { say(PG_COPY_FULL); return Promise.resolve(null); } if (pgCopyBusy) { say(PG_COPYING); return Promise.resolve(null); }
    pgCopyBusy = true; say(PG_COPYING); return pgCopy(id, as).then(function (n) { pgCopyBusy = false; return n; }, function (e) { pgCopyBusy = false; pgCopyFail(e); return null; });
  }
  function pgCopyAsk0(id) {
    var ways = pgCopyWays(id), p0 = pgList().filter(function (x) { return x.id === id; })[0]; if (!ways.length || !p0) return;
    if (pgCopyBusy && ways.length > 1) { say(PG_COPYING); return; }      // one copy at a time: the one whose window was put away is still being made
    if (ways.length === 1) { pgCopyNow(id, ways[0].as); return; }
    var on = ways[0].as, eg = el("p", { class: "cp-line", id: "cp-line" });
    var body = el("div", { class: "mt-rows" }, [PORTAL.panel.rows([{ ctl: "seg", id: "cp-as", label: "The copy", opts: ways.map(function (x) { return [x.as, x.name]; }), get: function () { return on; }, set: function (v) { on = v; paint(); } }]).el, eg]);      // each choice's line as the window's own sentence: whole, wrapped
    function paint() { var x = ways.filter(function (y) { return y.as === on; })[0]; eg.textContent = x.line; w.say(""); }
    var w = pgWin("Copy a data source", "The copy of " + p0.title + " stands on its own: its newer files, folder and drive never change it.", body, "Make the copy", "cp-go");
    paint();
    if (pgFull()) { w.say(PG_COPY_FULL, true); w.btn.disabled = true; }
    // while it is made the window says so and how far it is, and its choice and its button wait (step HF8): the button reads Making the copy…, the line the step in a save's own words with its per cent
    var SAID = { words: "Reading the data\u2026", file: "Writing them out\u2026", reading: "Reading them as a file is read\u2026", keeping: "Keeping them\u2026" }, lastSaid = "";
    var step = "", off = false, hear = null, told = function (k, f) { step = k; var t = SAID[k] || "", pc = f > 0 && f < 1 ? " " + Math.round(f * 100) + "%" : ""; if (lastSaid === t + pc) return; lastSaid = t + pc; w.msg.className = "mt-msg"; w.msg.textContent = t; if (pc) w.msg.appendChild(el("span", { translate: "no", text: pc })); };
    w.go = function () {
      if (pgFull()) { w.say(PG_COPY_FULL, true); w.btn.disabled = true; return; }
      // as with a file that is read (observation 457): Cancel alone stops it; a press outside, its × and Escape put the window away and the copy goes on, said when it is there, and nobody is taken off his page (decision 10017)
      hear = pgHeard(told); var word = w.btn.textContent, rail = body.querySelector("#cp-as"), away = function () { return !w.win.el.isConnected; }, end = function () { pgCopyBusy = false; w.stop = null; w.btn.textContent = word; w.btn.removeAttribute("aria-busy"); if (rail) rail.removeAttribute("inert"); };
      pgCopyBusy = true; w.btn.disabled = true; w.btn.textContent = PG_COPYING; w.btn.setAttribute("aria-busy", "true"); if (rail) rail.setAttribute("inert", "");
      w.stop = function () { if (step === "keeping") return; off = true; if (IN.cancel) IN.cancel(hear); say(PG_COPY_OFF); };      // once it is being kept it is there: nothing to stop
      pgCopy(id, on, { said: told, hear: hear, off: function () { return off; }, away: away }).then(function () { end(); w.shut(); }, function (e) { var m = e && e.message, gone = away(); end(); if (off) return; if (m === PG_COPY_FULL && !gone) { w.say(m, true); return; } w.shut(); pgCopyFail(e); });
    };
  }
  // ---- a formula that reads another data source, by its headings (step FS2, decisions 9456 to 9469; the owner, D-29: "the user selects the formula and
  // then has a dropdown to select the header"). The formula engine asks this place for the sources' names and for a column's values
  // (PORTAL.formula.away); the rules are PORTAL.sources' (`offered`, `keyNow`, `columnOf`, `loops`, `readBy`). A column is made once and is the
  // same object until the source's rows, words or own columns are others. A source whose rows are not in yet is read, then what shows is drawn again.
  var farT = 0, farTick = 0, farCols = {}, farList = null, farGone = null, farWas = {}, farOn = {}, farAsked = {}, farQ = Promise.resolve();
  function farMark(id) { var d = pagesData[id]; return !d || !Array.isArray(d.rows) ? null : [d.rows, d.typed, JSON.stringify([d.calc || 0, d.keys || 0, (d.look && d.look.order) || 0])]; }
  function farSame(a, b) { return !!a && !!b && a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; }
  function farColumn(id, key, own) {
    var S = PORTAL.sources, d = pagesData[id], k, c, m; if (own && S.loops(own, id, pagesData)) return { why: "loop" };
    if (!d || d.of) return { why: "gone" }; k = S.keyNow(d, key); if (!k) return { why: "nocol" };
    if (!S.loaded(d)) { if (pgLost[id]) return { why: "lost" }; farRead(id); return { why: "reading" }; }
    m = farMark(id); c = farCols[id]; if (!c || !farSame(c.m, m)) c = farCols[id] = { m: m, by: {} }; return c.by[k] || (c.by[k] = S.columnOf(d, k));
  }
  // an area of another source by its address (step WB1b, decisions 9945 to 9959): the cells [r0, r1, c0, c1] of its sheet as it is kept, each as that sheet's own
  // formulas read it (PORTAL.cells.area), so a formula there is worked out with what it reads. The sheet is laid once and an area made once, the same
  // objects until the source's rows or words are others; a source with no kept sheet is read as its page shows it, its headings in row 1
  // (step WB1b) the letters a source's page shows against the columns its sheet keeps, asked by whatever types, says or reads an address of it (PORTAL.formula `letters`): the page's order of columns is
  // a look, kept by their keys, with the reader's own columns after the sheet's (PORTAL.sheetface `keys`; PORTAL.sources.look). -> { kept, shown }, null where they are the same; a source whose rows are not
  // in yet is read, and says until then that no letter of it is known (`late`)
  function farLetters(id) {
    var S = PORTAL.sources, X = PORTAL.cells, d = pagesData[id], order = d && d.look && d.look.order, own = (d && d.calc) || [], m, c, i, n, s, by = {}, H = [], N, at = {}, K; if (!d || d.of || (!own.length && !(Array.isArray(order) && order.length))) return null;
    if (!S.loaded(d)) { farRead(id); return { kept: [], shown: [], late: 1 }; }
    m = farMark(id); c = farCols[id]; if (!c || !farSame(c.m, m)) c = farCols[id] = { m: m, by: {} }; if (c.let !== undefined) return c.let;
    if (c.sh === undefined) c.sh = pgStood(id, d); s = c.sh; if (!s) return (c.let = null);
    n = X.cols(s); for (i = 0; i < n; i++) H.push(X.shows(s, 0, i)); d.cols.forEach(function (k) { by[String((d.labels || {})[k] == null ? k : d.labels[k]).toLowerCase()] = k; });
    N = S.labelled(H).map(function (t, i) { return by[t.toLowerCase()] || "#" + X.colId(s, i); }).concat(own.map(S.ownKey)); N.forEach(function (k, i) { at[k] = i; });
    K = (S.look.clean(d.look, N).order || N).map(function (k) { return at[k] < n ? at[k] : -1; }); if (!own.length && K.every(function (x, i) { return x === i; })) return (c.let = null);
    var W = N.map(function () { return -1; }); K.forEach(function (x, i) { if (x >= 0) W[x] = i; }); return (c.let = { kept: K, shown: W });
  }
  function farRead(id) { if (!farAsked[id]) { farAsked[id] = 1; pgLoad(id).then(function () { delete farAsked[id]; farT++; farDraw(); }); } }
  function farArea(id, B, own, mark) {
    var S = PORTAL.sources, X = PORTAL.cells, d = pagesData[id], c, m, k = "!" + B.join(","); if (own && S.loops(own, id, pagesData)) return { why: "loop" };
    if (!d || d.of) return { why: "gone" }; if (mark === "off") return { why: "order" };
    if (!PORTAL.formula.farFits(mark, S.shapeOf(d), B[0] === 0 && B[1] >= 1e9) && !S.pastFits((d.source || {}).past, mark, B)) { var tl = d.source && d.source.told; return { why: "moved", told: tl && tl.now === S.shapeOf(d) && (tl.was === (mark || "") || ((d.source || {}).past || []).some(function (x) { return x.w === (mark || ""); })) ? String(tl.why) : "" }; }      // (`mark`: what the term was written for)
         // its addresses were written for another shape of that sheet (an earlier version of one of the two brought back): #REF!, never the figure of another row
    if (!S.loaded(d)) { if (pgLost[id]) return { why: "lost" }; farRead(id); return { why: "reading" }; }
    m = farMark(id); c = farCols[id]; if (!c || !farSame(c.m, m)) c = farCols[id] = { m: m, by: {} }; if (c.by[k]) return c.by[k];
    if (c.sh === undefined) c.sh = pgStood(id, d);
    if (!c.sh || B[2] >= 16384 || (Math.min(B[1], X.rows(c.sh)) - B[0] + 1) * (B[3] - B[2] + 1) > 4000000) return { why: "lost" };
    return (c.by[k] = { g: X.area(c.sh, B[0], B[1], B[2], B[3]) });
  }
  // what shows drawn again in its place: a sheet being typed in only lays its results anew, so nothing typed is lost
  function farDraw() { if (PORTAL.sources.idOf(location.hash)) { if (PORTAL.dataAgain) PORTAL.dataAgain(true); } else if (mounted[current] && mounted[current].show) mounted[current].show(); }
  function farShow(id) {
    var on = PORTAL.sources.idOf(location.hash); if (!on) { pgFresh(id); return; }
    pgFresh(id, true); if (on === id || PORTAL.sources.needs(on, pagesData).indexOf(id) >= 0) PORTAL.dataAgain(true);
  }
  // (step WB1b) rows or columns were put in, taken out or moved in a sheet that others read by its cells: each reader's formulas are said anew for where those
  // cells stand now (PORTAL.cells.reread) and kept, before it is worked out again; never one that looks right and means another row
  // `pasts`: the shapes before it whose addresses still held (`source.past`, step DW1): said anew too, but for those that read a row nobody can tell
  function farMoved(base, sh, was, pasts) {
    pasts = pasts || [];
    var X = PORTAL.cells, S = PORTAL.sources, sp = S.shapeOf(pagesData[base]); if (!X.moved(sh)) return Promise.resolve();
    return S.readBy(base, pagesData, "!").reduce(function (q, x) { return q.then(function () { return pgNow([x.id], true); }).then(function () { return pgLoad(x.id); }).then(function () {
      var d = pagesData[x.id], k = d && d.sheet, any = false, on = d; if (!d) return null;
      // a term written for the shape the sheet had until this save (`was`) is said anew and marked for the one it has now (`sp`); one written for yet another says #REF! already and stays so
      var fm = k && Array.isArray(k.fm) ? k.fm.map(function (f) { if (typeof f[2] !== "string" || f[2].indexOf("'#" + base) < 0) return f; var t = pasts.reduce(function (s, x) { return X.reread(sh, s, base, x.w, sp, x.out); }, X.reread(sh, f[2], base, was, sp)), g; if (t === f[2]) return f; any = true; g = f.slice(); g[2] = t; return g; }) : null;
      return any ? pgSave(x.id, Object.assign({}, d, { sheet: Object.assign({}, k, { fm: fm }) }), "", false, { read: 1 }, on) : null;      // as it stood before joins its earlier versions, in the moment of the save that moved the rows (`pgRetype`): an earlier version brought back brings the formulas of then with it
    }); }, Promise.resolve()).then(null, function () { say("The formulas that read this data source could not be said anew."); });
  }
  // (step WB1b, decision 9951) what a save of this source is followed by, said before it (PORTAL.sources.follows): the tabs (or data sources) whose formulas read
  // it, by a tab's own name where it is one of the same source, their dashboards, and how many charts of them stand on slides and other pages
  function pgFollows(id0) {
    var id = pgBase(String(id0 || "").replace(/^page-/, "")), S = PORTAL.sources, f = S.follows(id, pagesData); if (!f.tabs.length) return "";
    var by = {}, me; pgList().forEach(function (p) { by[p.id] = p; }); me = by[id];
    var sib = function (k) { return !!(me && me.tab && by[k] && by[k].tab && by[k].tab.of === me.tab.of); }, name = function (k) { return sib(k) ? String(by[k].tab.name || "") : by[k] ? String(by[k].title) : ""; };
    return S.followsSaid(f.tabs.map(name).filter(Boolean), f.pages.map(function (k) { return by[k] ? String(by[k].title) : ""; }).filter(Boolean), f.tabs.reduce(function (n, k) { return n + pgFar(k); }, 0), !f.tabs.every(sib));
  }
  // after a save of a source: each one whose formulas read it is worked out again as its own save is, one after another and in slices, its charts
  // follow, and then those that read it in turn. A save that changed no figure (a check, a name) works nothing out
  // what reads a tab or a data source, named before it is taken out or removed: those that read its columns keep their last figures (step FS2); those that read
  // its cells (step WB1b) say #REF! from then on, each by its name (a tab of the same source by its own), with its columns that hold the formulas where they have names
  function farBy(by, id) {
    var l = pgList(), of = {}, me; l.forEach(function (p) { of[p.id] = p; }); me = of[id];
    var name = function (x) { var p = of[x.id]; return p && p.tab && me && me.tab && p.tab.of === me.tab.of ? String(p.tab.name || "") : x.name; }, line = function (x) { return el("p", { class: "far-by", translate: "no", text: name(x) + (x.cols.length ? ": " + x.cols.join(", ") : "") }); };
    var cols = by.filter(function (x) { return !x.cells; }), cells = by.filter(function (x) { return x.cells; });
    return (cols.length ? [el("p", { text: "These columns read it. They keep their last figures until they are changed:" })].concat(cols.map(line)) : [])
      .concat(cells.length ? [el("p", { text: "These read its cells. Their formulas say #REF! until it is put back or they are changed:" })].concat(cells.map(line)) : []);
  }
  // What another tab of the browser saved is read before anything here is made from it (step WB1b, after its second review, 25 December 2026: "What another tab saved is never written over by a
  // copy that is behind"): of `ids`, each one the store holds another tab's writing of takes the place of the copy this tab holds, and what was learnt of it here is forgotten (`pgFresh`); a tab
  // of a data source that came in there is read in. One typed in here now is left as it is: its own Save is refused in one sentence (`pgSave`). `quiet`: what shows is not drawn again by this.
  // -> a promise of the ids that were read anew. A head a source and nothing more where nobody wrote
  function pgNow(ids, quiet) {
    if (!IN || !IN.behind) return Promise.resolve([]); var had = {};
    return Promise.all(ids.filter(function (x) { if (had[x]) return false; had[x] = 1; return !pgBorn[x] && pgTyping() !== x; }).map(function (x) {
      var was = pagesData[x], p = tbEntry(x), S = PORTAL.sources; if (!p) return null;
      return (was ? IN.behind("page:" + x, was) : Promise.resolve(true)).then(function (late) { return late ? (was && !S.loaded(was) ? IN.head : IN.kept)("page:" + x) : null; }).then(function (rec) {      // (one whose rows are not read here yet: its head alone)
        if (!rec || !rec.data || pagesData[x] !== was) return null;
        rec.data.title = String(p.title); if (S.tickOnes(rec.data)) rec.tile = null; pagesData[x] = rec.data; delete pgLost[x]; delete pgWhole[x]; pgBriefs[x] = S.briefOf(rec.tile); pgHealths[x] = S.healthOf(rec.health); if (!was) pgRoute(p); if (S.loaded(rec.data)) { fmToday(x); fmRules(x); } return x;
      });
    })).then(function (l) { l = l.filter(Boolean); if (l.length) farT++; l.forEach(function (x) { if (quiet) pgFresh(x, true); else farShow(x); }); return l; });
  }
  // the sources a save of `id` is made with and followed by: the tabs of its own data source, what its formulas read and what reads it
  function pgRound(id) { return tbIds(id).concat(pgNeeds(id), PORTAL.sources.readBy(id, pagesData).map(function (x) { return x.id; })).filter(function (x) { return x !== id; }); }
  // one source whose formulas read another, worked out again as its own save is, in its turn
  function farAgain(k) {
    if (farOn[k]) return; farOn[k] = 1;
    var go = function (again) {
      return pgNow([k].concat(pgNeeds(k)), true).then(function () { return pgLoad(k); }).then(function () { if (pgTyping() === k) return IN.behind("page:" + k, pagesData[k]); }).then(function (late) {
        var sh = !late && pagesData[k] && !pgState(k) ? pgSheet(k, true) : null; return sh && pgRetype(k, null, sh, { far: 1 });
      }).then(null, function (e) { if (e === PG_SAME) return; if (again && e && e.message === PG_BEHIND) return go(false); throw e; });      // another tab saved it in that very moment: read once more
    };
    farQ = farQ.then(function () { delete farOn[k]; return go(true); }).then(null, function () { say("The figures that read this data source could not be worked out again."); });
  }
  function farFollow(base) {
    var m = farMark(base), was = farWas[base]; farWas[base] = m; if (was && farSame(was, m)) return;
    // a table of the slide that shows, whose formulas read it: drawn again, on its editing screen too
    var sl = /^#slide-(.+)$/.exec(location.hash || ""), ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; if (sl && /^[\[!]/.test(JSON.stringify(cvRead().slides[sl[1]] || 0).split("'#" + base).slice(1).map(function (t) { return (/^(?:~[a-z0-9]{1,12})?'([\[!])/.exec(t) || [])[1] || ""; }).join(""))) setTimeout(function () { if (ed && ed.redraw) ed.redraw(); else farDraw(); }, 0);
    PORTAL.sources.readBy(base, pagesData).forEach(function (x) { farAgain(x.id); });
  }
  // the things of a slide with its tables' figures as they are now, for what asks no source: a file, a small drawing kept by what it holds
  function farStill(objs) {
    var out = objs; (objs || []).forEach(function (q, i) {
      if (!q || q.k !== "table") return; var fars = (q.rows || []).some(function (r) { return r.some(function (c) { return c.fm && PORTAL.formula.fars(c.fm).length; }); });
      var C = PORTAL.canvas, lk = q.ln ? pgLinked(q.ln.s, false) : null; if (lk && C.thash(lk) === q.ln.h) lk = null; if (!fars && !lk) return;      // a table linked to a source as the source has it now, so its small picture is drawn again with it (step OE1)
      if (out === objs) out = objs.slice(); out[i] = lk ? C.tlink(q, lk) : JSON.parse(JSON.stringify(q)); if (fars) PORTAL.formula.tput(out[i]); if (C.troom(out[i]) !== out[i]) { out[i] = C.troom(out[i]); PORTAL.formula.tput(out[i]); }      // (an answer that grew: step FN2)
    }); return out;
  }
  // whether a column of a table that stands on a slide or a dashboard is averaged (step RF2, point F313): the rule a data source's own sheet asks. A column linked to a source is what that source's
  // record says (a kind chosen by hand with it); any other is typed: of those a per cent, but a share, and a name that says a rate are averaged, by the reader's own rule
  function tbAverages(q, c) {
    var IN = PORTAL.ingest && PORTAL.ingest.page, R = PORTAL.cells.rules, low = function (t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase(); }, h = q.head && q.rows[0][c] ? String(q.rows[0][c].t || "").replace(/\s+/g, " ").trim() : "", d = q.ln && pagesData[pgBase(q.ln.s)], B = R.tbody(q), w = [], i, k = "", L;
    if (d && Array.isArray(d.cols) && h) {
      L = (PORTAL.sources.renamed(d) || d).labels || {}; (q.ln.c || []).forEach(function (x) { if (low(x[1]) === low(h) && d.cols.indexOf(x[0]) >= 0) k = x[0]; });
      if (!k) k = d.cols.filter(function (x) { return low(L[x]) === low(h); })[0] || ""; if (k) return (d.avg || []).indexOf(k) >= 0;
    }
    for (i = 0; i < (q.kd || []).length; i++) if (q.kd[i].c === c) return q.kd[i].k === "avg";      // what a person says of it, before any rule (step R-Total-1, decision 10206)
    if (!IN || !IN.kindOf) return false;
    for (i = B[0]; i < B[1]; i++) w.push(R.tword(q.rows[i][c], null, null, false).t);      // as it shows them: 0.1 under a per cent format says 10%
    return IN.kindOf(h, w, true, true) === "avg";
  }
  if (PORTAL.cells && PORTAL.cells.averages) PORTAL.cells.averages("", tbAverages);
  // the things of a slide as a downloaded file holds them: each table that adds up says which of its columns are averaged, since the file has none of its sources
  function farAverages(objs) {
    return (objs || []).map(function (q) { return q && q.k === "table" && (q.gb || q.total) ? Object.assign({}, q, { av: PORTAL.cells.rules.averagesOf(q), ad: PORTAL.cells.rules.addedOf(q) }) : q; });
  }
  if (PORTAL.formula && !document.documentElement.hasAttribute("data-file")) PORTAL.formula.away({
    turn: function () { if (!farTick) { farTick = 1; farT++; setTimeout(function () { farTick = 0; }, 0); } return farT; },
    list: function () {
      var t = this.turn(), n = {}; if (farList && farList.t === t) return farList.l;
      farList = { t: t, l: pgApart().filter(function (p) { var r = pagesData[p.id]; return r && !r.of && (!pgNone(p.id) || pgSheetOnly(p.id)); }).map(function (p) { var o = PORTAL.sources.offered(p.id, p.title, pagesData[p.id]), k = o.name.toLowerCase(); n[k] = (n[k] || 0) + 1; if (n[k] > 1) o.name += " (" + n[k] + ")"; if (p.tab && p.tab.of) { o.book = String(p.tab.of); o.tab = String(p.tab.name || ""); o.no = tbIds(p.id).indexOf(p.id); } return o; }) }; return farList.l;      // (a tab says its source, its own name and its place: a formula names a cell of it as its file does, step WB1b; one on which no table was found holds no column and is read by its cells all the same, step DW1, F552)      // two of one name are told apart
    },
    past: function () { var t = this.turn(); if (!farGone || farGone.t !== t) farGone = { t: t, l: PORTAL.sources.gone(pagesData) }; return farGone.l; },
    column: farColumn, area: farArea, letters: farLetters, formula: function (id, r, c) { var q = farCols[id], s = q && q.sh, t = s && r < PORTAL.cells.rows(s) && c < PORTAL.cells.cols(s) ? String(PORTAL.cells.raw(s, r, c)) : ""; return /^=./.test(t) ? t : ""; },      // (the formula of a cell of another tab, read with its area: FORMULATEXT, ISFORMULA, step FN3)
    shape: function (id) { return PORTAL.sources.shapeOf(pagesData[id]); }, key: function (id, k) { return pagesData[id] ? PORTAL.sources.keyNow(pagesData[id], k) : ""; }, loops: function (own, id) { return PORTAL.sources.loops(own, id, pagesData); }
  });
  // the rules of the later functions (step FN3, the script `shell-formulas`) come after the first screen: where a cell asked for one of them before, what shows is drawn again with its answer
  if (PORTAL.late && PORTAL.formula) PORTAL.formula.lost(function (t) { say(t); }), PORTAL.formula.ready().then(null, function () {}).then(function () { if (!PORTAL.formula.waited()) return; var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; farT++; if (ed && ed.redraw) ed.redraw(); else farDraw(); });
  function pgDerived(base) { return pgList().filter(function (p) { var r = pagesData[p.id]; return r && r.of === base; }).map(function (p) { return p.id; }); }
  // What draws on a source: its own dashboard, the dashboards drawn from it or linked to it, and the charts of it shown elsewhere
  function pgDraws(id) { return pgList().filter(function (p) { var r = pagesData[p.id]; return !!r && (p.id === id || r.of === id || (r.links || []).concat(r.reads || []).some(function (l) { return l.to === id; })); }); }
  // (step DH3, decision 9299) every place that can show a source, as values: each slide of one's own with what stands on it (its canvas; what
  // the engine kept before the canvas) and the home. The one list, asked by the count below and by a column's card
  function srcPlaces(kept) {
    var cv = cvRead().slides, out = [], front = {}; try { front = JSON.parse(localStorage.getItem("portal.front") || "{}") || {}; } catch (e) {}
    slideList.forEach(function (s) { var dk = dkOf(s.id), v = [cv[s.id], kept["slide-" + s.id]]; if (v[0] || v[1]) out.push({ href: "#slide-" + s.id, name: slName(s), doc: dk ? dk.title : "", v: v }); });
    out.push({ href: "#home", name: "Home", doc: "", v: front.tiles });
    return out;
  }
  // how many charts of a source stand on those places and on the dashboards: all sources counted in one walk, kept until what is kept
  // changes, so a page or a list asks once and a scroll or a key never
  var farAt = [], farOf = {}, farCell = {};
  function pgFar(id) {
    var get = function (k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, doc = cvRead(), l = pgList(), raw = get("portal.widgets"), kept = {};
    var at = [doc, cvGen, raw, get("portal.front"), slideList.map(function (s) { return s.id; }).join(), l.map(function (p) { return p.id; }).join()];
    if (at.some(function (x, i) { return x !== farAt[i]; })) {
      PORTAL.ledger.did("far"); try { kept = JSON.parse(raw || "{}") || {}; } catch (e) {}
      var vals = srcPlaces(kept).map(function (p) { return p.v; }).concat(l.map(function (p) { return PORTAL.sources.alone(p) ? null : kept["page-" + p.id]; })); farOf = PORTAL.sources.elsewhere(vals); farCell = PORTAL.sources.elsewhere(vals, true); farAt = at;
    }
    return farOf[id] || 0;
  }
  // whether anything reads this sheet by its cells (step WB1b): another data source's formula, or a table's on a slide or a dashboard
  function pgByCells(id) { return PORTAL.sources.readBy(id, pagesData, "!").length > 0 || (pgFar(id) > 0 && !!farCell[id]) || pgUnread(id); }
  // the slides have not been read yet, and this source stood here before (step HF10): a chart on one may draw on it, so whatever asks what reads it is told so (`unread`), never that
  // nothing does. One made since is used as ever: no slide can draw on it
  function pgUnread(id) { return !slRead() && !!cvStood[id]; }
  // a data source's own page (step DA3a): the address of the source a dashboard draws on ("" where it has none of the reader's own), and
  // the source as values (PORTAL.sources.record) from the page's entry and its kept record as they are
  function srcData(page) { var s = srcOf(String(page || "")), r = s ? PORTAL.sources.route(s) : ""; return r && ROUTES[r] ? r : ""; }
  function srcRecord(id) {
    var fresh = pgIsNew(id), p = fresh ? pgNew.p : pgList().filter(function (x) { return x.id === id; })[0], d = pagesData[id]; if (!p || !d || d.of) return null;
    // the file's name is the kept record's own (the newest file used: step DA3c2; the list's entry keeps the first file's), a source of
    // typed or pasted figures as its entry says
    if (d.source && d.source.file && p.file && !/^(Typed|Pasted) figures/.test(String(p.file))) p = Object.assign({}, p, { file: String(d.source.file) });
    // (step WB1b) the tabs of its own source, read once: a tab that only reads this one's cells is none of the pages that draw on it (`state`)
    var tabs0 = p.tab && p.tab.of ? tbIds(id) : [id], st0 = tabs0.length > 1 ? PORTAL.sources.state(id, pagesData, { tabs: tabs0 }) : null, draws0 = st0 ? st0.dashboards.concat(st0.linked) : null;
    return PORTAL.sources.record({ page: p, data: d, fresh: fresh, at: pgData, w: PORTAL.shell.watch ? PORTAL.shell.watch.of(id) : null, tabs: tabs0, pages: pgDraws(id).filter(function (q) { return q.id === id || !draws0 || draws0.indexOf(q.id) >= 0; }).map(function (q) { return { key: pgAlone(q.id) && q.id !== id ? PORTAL.sources.route(q.id) : "page-" + q.id, name: q.title }; }), far: pgFar(id), unread: pgUnread(id), recs: pagesData, check: pgIssues(d) });      // a source by itself is left out of its own `pages` by the record's rule (step DA3d1)
  }
  // What draws on a source, handed as values to the rules of a column's card (step DC1, PORTAL.sources.uses, origin, formula): the kept
  // records as they are held (a head where the rows are not read), what the engine keeps by dashboard, the tiles each dashboard opens
  // with, the slides and the home with what stands on them, and what the source can be joined with. Nothing is kept and no row is read.
  // `months`: how many months the source holds, from the profile the card asked
  function srcUses(id, months) {
    var d = pagesData[id], S = PORTAL.sources; if (!d || d.of) return null;
    PORTAL.ledger.did("uses");
    var read = function (k) { try { var v = JSON.parse(localStorage.getItem(k) || "{}"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } };
    var list = pgList(), kept = read("portal.widgets"), open = {};
    S.readers(id, pagesData).forEach(function (x) { if (!pgAlone(x)) open[x] = pgOpens(x, pgBase(x) === id ? months : null); });
    return { recs: pagesData, pages: list.map(function (p) { return { id: p.id, name: p.title, alone: S.alone(p) }; }), kept: kept, open: open, places: srcPlaces(kept), unread: pgUnread(id), offers: pgLinkable(id).offers };
  }
  // the tiles a dashboard of a source opens with where no view of its own is kept, as its page makes them (kpihost.js: the charts picked,
  // else its template's, else the standard rules), from its columns alone: { id, kpi } each
  function pgOpens(id, months) {
    var H = PORTAL.kpiHost, S = PORTAL.sources, d = pgData(id); if (!H || !d || !d.cols || !d.cols.length) return [];
    var n = S.rowsOf(d), out = {}, dims = {}, k; for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) out[k] = d[k]; out.rows = { n: n, parts: 0 }; d = S.derive(out);
    for (k in d.dims) if (Object.prototype.hasOwnProperty.call(d.dims, k)) dims[k] = Array.isArray(d.dims[k]) ? d.dims[k] : { length: d.dims[k].n || 0 };
    var D = H.described(Object.assign({}, d, { dims: dims, rows: { length: n, forEach: function () {} } })), M = D.measures;
    (d.links || []).forEach(function (l) { var o = S.renamed(pgData(l.to)); if (o && d.dims[l.a] && o.dims[l.b]) o.sums.concat(["rows"]).forEach(function (m) { M["j" + l.id + "_" + m] = { label: (m === "rows" ? "Rows" : o.labels[m]) + " (" + o.title + ")" }; }); });
    var desc = { key: "page-" + id, measures: M, months: d.month ? (months == null ? 2 : months) : 0, rows: n, dims: D.DIMS.map(function (x) { var c = dims[x.key].length; return { key: x.key, label: x.label, n: c, late: PORTAL.inserts.late(c, n) }; }) };
    var tpl = !d.tpl ? null : d.tpl.by === "keys" ? PORTAL.assist && PORTAL.assist.keyed(d.tpl) : PORTAL.gallery && PORTAL.gallery.clean(d.tpl, d.tpl.from);
    return ((Array.isArray(d.charts) && d.charts.length ? H.picked(desc, d.charts) : null) || (tpl ? H.fill(desc, tpl) : null) || H.auto(desc)).items.map(function (x) { return { id: x.id, name: x.name, kpi: x.kpi }; });
  }
  // Download a data source (step DA4g1): the page's two kinds of file in the one Download window (`kinds`: [{ k, name, line, go }]), and
  // the act that writes one, the app's one writer of a spreadsheet file (PORTAL.sheet) with the shell's own `offer`; it reads, it changes nothing
  function srcDownload(pg) { PORTAL.late.ask("shell-panel", function () { var P = PORTAL.shell.present; if (P && P.download) P.download(pg); }); }
  function srcSheet(file, head, rows, sheet, o) { return Promise.resolve(PORTAL.sheet({ offer: offer }, file, sheet || file, head, rows, null, o)); }      // `o.widths` (step DA4g2)
  // the Data Factory on the home (step DA3b1): the reader's own sources as records, each with `older`
  // (the workspace's one rule, `KP.split`) and `drawn` (the dashboards Remove takes with it); Bring back and Remove are the shell's
  // acts as they are, with their words and the limit of sources in use. The home draws them (PORTAL.sources.tiles); nothing is kept.
  function srcFactory() {
    var own = TB.heads(pgApart()).filter(function (x) { var r = pagesData[x.first]; return r && !r.of && (!pgNone(x.first) || pgSheetOnly(x.first)); }).map(function (x) { return x.p; }), older = pgKeepOn() ? KP.split(own).older : [];      // a source once, whatever its tabs (step MS1a)
    return { days: KP ? KP.opts((PORTAL.company || {}).keep).days : 0, max: PG_MAX,
      list: own.map(function (p) { var many = Array.isArray(p.tabs), r = many ? tbRecord(p.id) : srcRecord(p.id); if (r) { r.older = older.indexOf(p) >= 0; r.drawn = tbIds(p.id).reduce(function (n, t) { return n + pgDerived(t).length; }, 0); if (!many) r.health = pgHealth(p.id); var lu = r.older ? PORTAL.sources.when(KP.last(p)) : ""; if (lu) r.meta += " \u00b7 last used " + lu; } return r; }).filter(Boolean),      // an older source says when it was last used, as the window Your data sources did (deleted, step DA3b3)
      back: function (id) {
        var p = pgList().filter(function (x) { return x.id === id; })[0]; if (!p) return false;
        if (pgRoom() <= 0) { say("This browser keeps up to " + PG_MAX + " sources in use. Remove one first."); return false; }
        if (!pgPut(KP.back(pgList(), id))) return false;
        wrote("Source brought back: " + p.title); return true;
      },
      // one that formulas of other sources read asks first, naming their columns (step FS2); `after`: what the place draws once it is gone
      remove: function (id, after) {
        var ids = tbIds(id).filter(function (t) { return pagesData[t] && !pagesData[t].of; }), by = []; if (!ids.length) return;      // every tab of it goes; what other sources' formulas read of any tab is named (step MS1a)
        ids.forEach(function (t) { PORTAL.sources.readBy(t, pagesData).forEach(function (x) { if (ids.indexOf(x.id) < 0) by.push(x); }); });
        var go = function () { if (!shCan()) { tbRemove(id, true); if (after) after(""); return; } var key = srcAway(id); if (key && after) after(key); }; if (!by.length) { go(); return; }      // to Recently deleted, with its Undo (step VS1)
        card("Remove this data source?", [el("p", {}, [el("b", { translate: "no", text: String((tbEntry(tbSrc(id)) || {}).title || "") })])].concat(farBy(by, id)),
          function (shut) { var no = tb("Cancel", "", function () { shut(); }), yes = tb("Remove", "bad", function () { shut(); go(); }); yes.id = "src-remove"; return [no, yes]; });
      } };
  }
  // ---- Checks on a data source (step DA5a; the owner's observation 59 (h): "bad data is marked, never blocks"). The checks switched
  // on are values kept with the record (`checks`, PORTAL.datarules.clean; carried by a newer file: PG_CARRY), saved by the one save and
  // followed by the one redraw in place, no reload: the page stays. Its issues are worked out once per list of rows and list of checks
  // (the ledger's `once`), when a record is asked with its rows in and after a save, never at a scroll, a sort or a key.
  function pgIssues(d) {
    return function (table, checks) {
      return PORTAL.sources.issuesOf(d, table, checks);      // the one rule a kept health is worked out by too (step DA5b)
    };
  }
  function pgChecks(id, list) {
    var base = pgBase(id), d = pagesData[base], DR = PORTAL.datarules; if (!d || !DR || !IN) return Promise.resolve(false);
    var now = DR.clean(list), nd = Object.assign({}, d); if (now.length) nd.checks = now; else delete nd.checks;
    return pgSave(base, nd, "Checks changed: " + d.title).then(function () { pgFresh(id); return true; }, function (e) { pgFail(e); return false; });
  }
  // the kinds chosen, kept: `d` the record that stood, `nd` it under them. Said, with Undo until the source changes again (step R-Filter-2, F492): the record comes back as it stood, so a column has
  // its key again and what drew on it wakes up. A reader who has gone on stays where they are, as the kinds are kept and as they are taken back (`pgThence`, step R-Behind)
  function pgKindsPut(id, d, nd, end) {
    var base = pgBase(id), said = "Column kinds changed: " + d.title, then = pgThence(id); return pgKindTotal(base, d, nd).then(function () { return pgSave(base, pgLetters(d, nd), said); }).then(function () {
      if (end) end(); then(); VS_SAID = { ids: [base], n: PORTAL.said.say(said, { undo: function () { VS_SAID = null; vsKeys(pagesData[base], d); pgSave(base, d, said).then(then, pgFail); } }) };
    });
  }
  // ---- Column kinds, afterwards: what each column of a kept source is, changed by the fixed rules of IN.page.rekind
  // `now` (step DA3e: a column's card's Kind): the kinds chosen there ({ <column>: <kind> }), used at once by the same rule, no window
  // `own` (step R-Total-1, decision 10205): what keeps the choices of the reader's own figures ({ <column>: "sum" | "avg" }), the source's page's own act, so that they are one step of its Undo -> a promise
  function pgKinds(id, now, own) {
    var base = pgBase(id), d = pagesData[base]; if (!d || !IN || !IN.page || !IN.page.rekind) return;
    if (now && typeof now === "object") {
      var nd0; try { nd0 = IN.page.rekind(d, now); } catch (e) { say(e && e.message ? e.message : "These kinds cannot be used."); return; }
      pgKindsPut(id, d, nd0).then(null, function (e) { pgFail(e); }); return;
    }
    var want = {}, body = el("div", { class: "br-cols br-kcols", id: "kinds-cols" }), w, SR = PORTAL.sources;
    var shown = SR.renamed(d).labels;      // a renamed column is listed by its name (step DA3h); the file's own header stays what a newer file is read by
    var H = own ? SR.derive(Object.assign({}, d, { rows: d.rows.slice(0, 3) })) : d, isOwn = function (k) { return !!(H.own || {})[k]; };      // with the reader's own columns, and what their first rows hold
    function kindOf(k) { return k === "month" ? "month" : H.sums.indexOf(k) >= 0 ? ((H.over || {})[k] ? "div" : (H.avg || []).indexOf(k) >= 0 ? "avg" : "sum") : "dim"; }      // ("div": a division of one's own, its two totals divided, step R-Total-3)
    // the columns as values, read once: a figure of the reader's own is added up or averaged here too, what else it is is changed where it was made
    var cols = d.cols.filter(function (k) { return !/^[fg]/.test(k); }).map(function (k) {
      var at = d.cols.indexOf(k), vals = k !== "month" && d.dims[k] ? d.dims[k].slice(0, 3) : k === "month" ? [] : d.rows.slice(0, 3).map(function (r) { return String(r[at]); });
      if (k === "month") for (var i = 0; i < d.rows.length && vals.length < 3; i++) { var v = d.rows[i][at]; if (v && vals.indexOf(v) < 0) vals.push(v); }
      return { key: k, label: shown[k], vals: vals, kind: kindOf(k) };
    }).concat(H.cols.filter(function (k) { return isOwn(k) && H.sums.indexOf(k) >= 0; }).map(function (k) { var at = H.cols.indexOf(k); return { key: k, label: H.labels[k], vals: H.rows.map(function (r) { return r[at] == null ? "" : String(r[at]); }).filter(Boolean), kind: kindOf(k) }; })), rows = {};
    function kindNow(k) { return want[k] || kindOf(k); }
    // a row is made once and changed in place: what was changed in one that does not show stays, and nothing moves under the hand
    cols.forEach(function (c) {
      var k = c.key, g = PORTAL.shell.lang.named(el("div", { class: "seg br-seg", role: "radiogroup", "data-col": c.label, "aria-label": "What " + c.label + " is" }), c.label, true), kw = el("small", { class: "br-kw" });
      BR_KINDS.filter(function (x) { return !isOwn(k) || x[0] === "sum" || x[0] === "avg"; }).concat((H.divs || {})[k] ? [SR.DIVIDED] : []).forEach(function (x) {
        var b = el("button", { type: "button", class: "seg-b br-sg", role: "radio", "data-v": x[0], title: x[1], "aria-label": x[1] }, [icon(x[2])]);
        b.addEventListener("click", function () { if (x[0] === kindOf(k)) delete want[k]; else want[k] = x[0]; set(); tell(); }); g.appendChild(b);
      });
      var row = el("div", { class: "br-col", "data-col": c.label }, [el("div", { class: "br-cn" }, [el("b", { text: c.label, translate: "no" }), el("small", { text: c.vals.join(" · "), translate: "no" })]), el("div", { class: "br-ck" }, [g, kw]), el("div", { class: "br-cf" })]);
      function set() {
        var now = kindNow(k); row.classList.toggle("off", now === "off");
        Array.prototype.forEach.call(g.children, function (b) { var on = b.getAttribute("data-v") === now; b.classList.toggle("on", on); b.setAttribute("aria-checked", on ? "true" : "false"); });
        kw.textContent = BR_KINDS.concat([SR.DIVIDED]).filter(function (x) { return x[0] === now; })[0][1] + (want[k] ? " · changed" : "");
      }
      set(); rows[k] = row;
    });
    // a long list (more than 8 columns, step DK1): its head finds, sorts and filters by the pure rule PORTAL.sources.kindRows. The kinds it
    // sorts and filters by are those of its last press (`c.kind`), so a row just changed stays where it is; nothing of it is kept
    var st = { q: "", sort: "", only: "" }, long = cols.length > 8, find, by, what, rail, many, list = el("div", { class: "br-krows" });
    function press(o) { Object.keys(o).forEach(function (x) { st[x] = o[x]; }); cols.forEach(function (c) { c.kind = kindNow(c.key); }); lay(); }
    function sorter(words, id, go) { var b = el("button", { type: "button", class: "br-ksort", id: id }, [el("span", { text: words }), el("i", {})]); b.addEventListener("click", go); return b; }
    function mark(b, on, how, words) { b.classList.toggle("on", on); b.title = words; b.setAttribute("aria-label", words); b.lastChild.textContent = ""; b.lastChild.appendChild(icon(PORTAL.grid.SORT[how])); }
    function lay() {
      var got = SR.kindRows(cols, st); list.textContent = "";
      got.forEach(function (c) { list.appendChild(rows[c.key]); });
      if (long) {
        if (!got.length) { var all = tb("Show all columns", "", function () { find.value = ""; press({ q: "", only: "" }); find.focus(); }); all.id = "kinds-all"; list.appendChild(el("div", { class: "br-none br-knone" }, [el("p", { text: "No column fits what you look for." }), all])); }
        many.textContent = got.length < cols.length ? got.length + " of " + cols.length + " columns" : "";
        mark(by, st.sort === "az" || st.sort === "za", st.sort === "az" ? "up" : st.sort === "za" ? "down" : "none", st.sort === "az" ? "Column: A to Z" : st.sort === "za" ? "Column: Z to A" : "Column: the file's order");
        mark(what, st.sort === "kind", st.sort === "kind" ? "up" : "none", st.sort === "kind" ? "What it is: by kind" : "What it is: not sorted");
      }
      body.scrollTop = 0; tell();
    }
    if (long) {
      body.classList.add("br-klong");
      find = el("input", { type: "search", id: "kinds-find", placeholder: "Find a column", "aria-label": "Find a column", autocomplete: "off", spellcheck: "false" });
      find.addEventListener("input", function () { st.q = find.value; lay(); });
      by = sorter("Column", "kinds-by", function () { press({ sort: { "": "az", az: "za", za: "" }[st.sort === "kind" ? "" : st.sort] }); });
      what = sorter("What it is", "kinds-what", function () { press({ sort: st.sort === "kind" ? "" : "kind" }); });
      many = el("small", { id: "kinds-many", role: "status" });
      rail = el("div", { class: "seg", id: "kinds-only", role: "group", "aria-label": "Show one kind" }, SR.KIND_SETS.map(function (x) {
        var b = el("button", { type: "button", class: "seg-b", "data-only": x[0] }, [el("span", { text: x[1] }), el("span", { translate: "no" })]);
        b.addEventListener("click", function () { press({ only: st.only === x[0] ? "" : x[0] }); }); return b;
      }));
      body.appendChild(el("div", { class: "br-chead br-khead" }, [el("div", {}, [el("div", { class: "br-kline" }, [by, many]), find]), el("div", {}, [what, rail])]));
    } else body.appendChild(el("div", { class: "br-chead" }, [el("small", { text: "Column" }), el("small", { text: "What it is" }), el("small", { text: "" })]));
    var loses = el("div", { id: "kinds-loses" }), readBy1 = function (l) { return SR.ownReaders(d, l).map(SR.ownKey); }; body.appendChild(list);
    // what follows a change at once: the counts, the button, the line over it
    function tell() {
      if (long) {
        var had = SR.kindCounts(cols.map(function (c) { return kindNow(c.key); }));
        Array.prototype.forEach.call(rail.children, function (b) { var x = b.getAttribute("data-only"), on = st.only === x; b.lastChild.textContent = had[x]; b.setAttribute("aria-pressed", on ? "true" : "false"); b.disabled = !had[x] && !on; });
      }
      var n = Object.keys(want).length; w.btn.disabled = !n; w.btn.textContent = n ? "Use these kinds (" + n + ")" : "Use these kinds";
      // a figure added up or averaged keeps its place in every chart; any other change takes the column from what draws on it
      var fig = function (k) { return k === "sum" || k === "avg" || k === "div"; }, off = Object.keys(want).filter(function (k) { return !(fig(want[k]) && fig(kindOf(k))); }), key = off.join(); if (key !== loses.key) { loses.key = key; loses.textContent = ""; var no = srcLoses(base, off.concat(readBy1(off))); if (no.length) loses.appendChild(losesSaid(no, base)); }
      w.say(n ? n + (n === 1 ? " column changes" : " columns change") + ". A KPI that used a column whose kind changes says so in its tile; a newer file is read with the same choices." : "Choose what a column is: the month, a grouping, a figure added up or averaged, or left out.");
    }
    w = pgWin("Column kinds", PORTAL.shell.lang.say("What each column of " + d.title + " is. The dashboards drawn from it follow.", d.title), body, "Use these kinds", "kinds-use", "br-kcard"); w.keeps = base; w.msg.parentNode.insertBefore(loses, w.msg.nextSibling);
    w.go = function () {
      var nd, mine = {}, file = {}; Object.keys(want).forEach(function (k) { (isOwn(k) ? mine : file)[k] = want[k]; }); if (Object.keys(mine).length) { w.btn.disabled = true; own(mine).then(function () { Object.keys(mine).forEach(function (k) { delete want[k]; }); if (!Object.keys(file).length) { w.shut(); return; } d = pagesData[base]; w.go(); }, function (e) { w.shut(); pgFail(e); }); return; }
      try { nd = IN.page.rekind(d, want); } catch (e) { w.say(e && e.message ? e.message : "These kinds cannot be used.", true); return; }
      w.btn.disabled = true;
      pgKindsPut(id, d, nd, function () { w.shut(); }).then(null, function (e) { w.shut(); pgFail(e); });
    };
    lay();
  }
  // ---- Sources (piece 4): every data set of the reader's own. The Sources window of then, Your data
  // sources, is deleted from the code (step DA3b3): the Data Factory on the home is the one list, each source's acts on its tile and its page.
  var SRCS = PORTAL.sources || null;
  // show the Data Factory (step DA3b3: the window Your data sources is deleted, the Data Factory is the one list): the home under the kind
  // Data Factory, as the phone's tab does; asked by the New menu and a dashboard's Data Factory tool
  function srcShow() {
    if (PORTAL.docsKind) PORTAL.docsKind("data");
    else { try { var v = JSON.parse(sessionStorage.getItem("portal.docs-view") || "{}") || {}; v.kind = "data"; v.folder = ""; sessionStorage.setItem("portal.docs-view", JSON.stringify(v)); } catch (e) {} }
    if ((location.hash || "#home") !== "#home") location.hash = "#home";
  }
  // where a source leads (step DA3b3): to its page (#data-<id>), and none to the home under Data Factory
  // `o` (step DA4h): what the page is asked for as it opens, for that visit alone and nothing kept: `edit` its sheet open for editing,
  // `back` { name, hash } a line back to where the reader came from; the page asks it once (`srcAsked`)
  var srcAsk = null;
  function srcLead(id, o) { var r = id ? srcData("page-" + id) : ""; srcAsk = r && o ? { route: r, edit: !!o.edit, back: o.back && o.back.hash ? { name: String(o.back.name || ""), hash: String(o.back.hash) } : null } : null; if (r) location.hash = "#" + r; else srcShow(); }
  function srcAsked(id) { var a = srcAsk, r = id && SRCS ? SRCS.route(id) : ""; if (!a || a.route !== r) return null; srcAsk = null; return { edit: a.edit, back: a.back }; }
  // what a dashboard shows at the right of its title row (plan step U17, observation 127; the owner's rule "a folder
  // or an upload belongs to a source, never to a collection of tiles", PORTAL.sources.acts): "Open in Data Factory" to its own source's page
  // (`srcHere`), nothing else: its Upload, Folder and Drive stand on the source's page alone (step DA3c4b). Where the tiles sent to it from
  // other dashboards take their figures is said in About this data (`srcFrom`; step FX21, observation 488: "Move it to About this data"),
  // each name a link to where it is kept up to date in the Data Factory (its page, or the home under Data Factory: step DA3b3).
  // o: { page (the dashboard's key), board (its engine's board: the tiles sent to it) }
  function srcFar(board) {
    var out = [], L = null; try { L = board && board.layout ? board.layout() : null; } catch (e) {}
    (function walk(v, n) { if (!v || n > 6) return; if (Array.isArray(v)) { v.forEach(function (x) { walk(x, n + 1); }); return; } if (typeof v !== "object") return; if (v.type === "far" && v.from) out.push(String(v.from)); Object.keys(v).forEach(function (k) { if (k !== "kpi") walk(v[k], n + 1); }); })(L, 0);
    return out;
  }
  function srcOf(page) { var s = SRCS ? SRCS.of(page) : ""; return s && pagesData[s] ? (pgNone(s) ? "" : pgBase(s)) : s; }      // an empty dashboard has no source of its own (step OL-SD)
  function srcLabel(s) { if (!s) return ""; if (pagesData[s]) { var p = pgList().filter(function (x) { return x.id === s; })[0]; return p ? p.title : s; } return s; }
  function srcHere(o) {
    o = o || {}; if (!SRCS || document.documentElement.hasAttribute("data-file") || viewer()) return null;
    var own = srcOf(o.page), dr = own ? srcData("page-" + own) : ""; if (!dr) return null;
    // the one way from a dashboard to its data source's own page (step DA3a): an icon tile as the page's tools are
    return el("span", { class: "src-here src-tile" }, [el("a", { class: "btn sh-tool ico src-df", id: "src-df", href: "#" + dr, title: "Open in Data Factory", "aria-label": "Open in Data Factory" }, [icon(["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 6v6c0 1.7 3.6 3 8 3", "M4 12v6c0 1.7 3.6 3 8 3", "M15 21l6-6", "M16 15h5v5"]), el("span", { text: "Open in Data Factory" })])]);
  }
  // when the figures a dashboard shows were last brought in (step GF1, point B68), for PORTAL.stamp: its own source, those joined to it and those its
  // tiles come from, each with its record's own time (a newer file's, else its first: as the source's page says it); figures typed have none
  function srcStamp(o) {
    o = o || {}; if (!SRCS) return []; var own = srcOf(o.page), ids = own ? [own].concat(((pagesData[own] || {}).links || []).map(function (l) { return l && l.to ? pgBase(l.to) : ""; })) : [];
    ids = ids.concat(srcFar(o.board).map(srcOf)); return ids.filter(function (s, i) { return s && ids.indexOf(s) === i; }).map(function (s) {
      var d = pagesData[s], p = pgList().filter(function (x) { return x.id === s; })[0]; if (!d || !p || d.typed || !p.file || /^(Typed|Pasted) figures/.test(p.file)) return null;
      return { at: (d.source && d.source.loaded) || p.when, name: srcLabel(s) }; }).filter(Boolean);
  }
  // the other dashboards a dashboard's tiles take their figures from, as values for About this data: { head, list: [{ id, name }], go(id) }, or
  // null (none, a file, a viewer); a dashboard that is gone names nothing, as before
  function srcFrom(o) {
    o = o || {}; if (!SRCS || document.documentElement.hasAttribute("data-file") || viewer()) return null;
    var own = srcOf(o.page), far = srcFar(o.board).map(function (pg) { var s = srcOf(pg); return s ? { id: s, name: srcLabel(s) } : null; }).filter(function (x) { return x; });
    var A = SRCS.acts({ own: own ? { id: own, name: srcLabel(own) } : null, far: far });
    return A.from.length ? { head: A.on ? "Also figures from" : "Figures from", list: A.from, go: function (id) { srcLead(id); } } : null;
  }
  function pgNames(id, tabOf, then) { var l = pagesData[id].reads = PORTAL.sources.known(pagesData[id].reads, pagesData, tabOf); pgNow([id], true).then(function (n) { if (n.length) l = pagesData[id].reads = (pagesData[id].reads || []).map(function (x) { return Object.assign({}, l.filter(function (y) { return y && y.to === x.to && y.key === x.key && y.at === x.at; })[0], x); }); return pgLoad(id); }).then(function () { var r = pagesData[id]; if (!r || !PORTAL.sources.loaded(r)) return; r.reads = l; return pgSave(id, r, "", false, null, r); }).then(null, function () {}).then(function () { if (then) then(); }); }      // (`tabOf`, `then`, step WB1b: a tab's own name kept for the line on top, and what follows once they are kept)      // what a source's formulas read, by its names as they are now
  // `hold` (step VS1, the hand check's F145): a tab taken out, which its Undo may bring back: its record and its earlier versions stay in the store, for a day at least (`pgHeld`)
  function pgRemove(id, stay, hold, quiet) {
    vsStale(id); var p0 = tbEntry(id);
    pgDerived(id).forEach(function (x) { pgRemove(x, true); });      // a dashboard drawn from this source goes with it
    if (!quiet) wrote(pgAlone(id) ? "Data source removed" : "Page from a file removed"); exGone("page-" + id, true);      // removed for good: a piece of the example is not given back (observation 436)
    mdGone(id);                                                       // and deleted on the person's other devices too (step DRV2)
    tbPut(tbGone(pgList(), id));      // a tab's place under its owner goes with it (step MS1a)
    var tabOf = function (k) { var p = k === id ? p0 : tbEntry(k); return p && p.tab ? { tab: p.tab.name, book: p.tab.of } : null; };
    PORTAL.sources.readBy(id, pagesData).forEach(function (x) { pgNames(x.id, tabOf, function () { if (x.cells && pagesData[x.id]) { farT++; farAgain(x.id); } }); });      // its names as they were last, for the formulas that read it (step FS2); one that reads its cells is worked out again and says #REF! (step WB1b)
    delete farWas[id];      // put back, it is read anew by what reads it
    if (PORTAL.leftAs) PORTAL.leftAs.drop("page-" + id, true);
    try { localStorage.removeItem("portal.built.page-" + id); } catch (e) {}      // what it was built with; made again as it opens, where it is brought back (step HF9)
    if (!hold) try { var sv = JSON.parse(localStorage.getItem("portal.sheet-views") || "{}"); if (sv && sv[id]) { delete sv[id]; localStorage.setItem("portal.sheet-views", JSON.stringify(sv)); } } catch (e) {}      // the filter, the order and the views it was looked at with (step FL2)
    delete pagesData[id]; if (!hold && IN && IN.unsaved) IN.unsaved.drop(id, true);      // what was typed in it and not saved goes with it (step SV1)
    var back = secOf("page-" + id); if (SEC) { SEC.drop("page-" + id); SEC.unfile("data-" + id); }      // a source removed leaves its folder (step HO2)
    var done = function () { if (!stay || location.hash === "#page-" + id || location.hash === "#" + PORTAL.sources.route(id)) location.hash = "#" + (back ? back[0] : "home"); delete ROUTES["page-" + id]; delete ROUTES[PORTAL.sources.route(id)]; if (PORTAL.kpiLive) delete PORTAL.kpiLive.pages["page-" + id]; };
    if (hold) { pgHeld(id, Date.now()); done(); } else if (IN) IN.forget("page:" + id).then(done, done); else done();
  }
  // the tabs taken out whose records still stand, each since when: gone for good as the app opens a day later or more, where they were not put back meanwhile
  var PG_HELD = "portal.tabs-out";
  function pgHeld(id, on) { try { var l = JSON.parse(localStorage.getItem(PG_HELD) || "{}") || {}; if (on) l[id] = on; else delete l[id]; if (Object.keys(l).length) localStorage.setItem(PG_HELD, JSON.stringify(l)); else localStorage.removeItem(PG_HELD); } catch (e) {} }
  setTimeout(function () {
    var l = {}; try { l = JSON.parse(localStorage.getItem(PG_HELD) || "{}") || {}; } catch (e) {} if (!IN || viewer()) return;
    Object.keys(l).forEach(function (id) { if (!/^[a-z0-9]{4,12}$/.test(id) || tbEntry(id)) { pgHeld(id); return; } if (Date.now() - l[id] < 864e5) return; IN.forget("page:" + id).then(function () { pgHeld(id); }, function () {}); if (IN.unsaved) IN.unsaved.drop(id, true); });
  }, 0);
  // ---- a page from a file, kept up (the owner ticked "refresh a page's file", "join two files" and "calculated columns").
  // All three are descriptions kept with the page's own table (calc, links), never code, and fixed rules: nobody decides anything.
  // `newer`: a newer file is being used (by hand, a folder's, a drive's), so the record says when (`source.loaded`: step DA3c3)
  // `say` (step VS1): what only the caller knows of the save, { saved, edits } the sheet's own Save and { back } an earlier version brought back
  // `on` (step WB1b, after its second review): the copy this one was made from, the one in hand where it is left out; where another tab of the browser saved the data source since, nothing is
  // written over and it fails with PG_BEHIND, said as it is by every place that says why a save failed. A newer file takes the place of what stands, whoever saved it (it joins the earlier versions)
  var pgWere = {};      // the names of a source's columns before an act that changes its record in its place (a column renamed, made or changed), taken by that act (step R-Behind)
  function pgSave(id, data, what, newer, say, on) {
    if (say && say.back) PORTAL.sources.tickOnes(data);      // an earlier version ticked by an older app counts as any source read again (step MN1b)
    if (what || newer || what === null || say) vsStale(id); var p = pgList().filter(function (x) { return x.id === id; })[0], born = p ? null : pgBorn[id]; if (!p && !born) return Promise.reject(new Error("gone"));
    if (newer === true && data.source) { data.source.loaded = new Date().toISOString(); if (data.source.fm && Array.isArray(data.typed)) data.source.edits = { cells: 0, rows: 0, cols: 0 }; else delete data.source.edits;      // (a file whose formulas came in with it holds its words: nothing of them was changed by hand, step MS1b)
      pgForms(pagesData[id], data); return pgTotal(id, pagesData[id], data).then(function () { return pgSave(id, fmFresh(data), what, 1, say); }); }      // a newer file used: what was changed by hand before is gone with it (step DA4c1), its total row stays
    if (pagesData[id] && pagesData[id].of) data = pgOwn(data);        // a dashboard drawn from another source keeps only its own parts
    on = on || pagesData[id];      // (known before anything is worked out: the copy in hand may be read anew meanwhile)
    if (fmDue(data)) return fmWorked(data).then(function () { return pgSave(id, data, what, newer, say, on); });
    PORTAL.sources.calledNext(pagesData[id], data, pgWere[id]); delete pgWere[id];      // the names its columns had until now (step R-Behind)
    return pgMade(id, data, what, newer, say, born).then(function (o) { if (on && !born && !newer && !on.of) o.on = on; return IN.keep({ data: data, name: data.source.file, when: new Date().toISOString() }, "page:" + id, o); }).then(null, function (e) { throw e && e.message === IN.BEHIND ? new Error(PG_BEHIND) : e; }).then(function () {
      if (born) { born.title = data.title; var l = pgList(), asTab = born.tab ? tbBorn(l, born, data) : null; if (born.tab) tbAddOver(id); delete born.tab; if (asTab) { pagesData[id] = data; tbPut(asTab); } else { l.push(born); localStorage.setItem(PG_KEY, JSON.stringify(l)); } delete pgBorn[id]; if (pgIsNew(id)) pgNew = null; what = (asTab ? "Tab added: " : "Data source brought in: ") + data.title; }      // started empty: its first save puts it in the list (step NE1), a tab under its source (step MS1a)
      if (PORTAL.ideabox) PORTAL.ideabox.made("dash:page-" + id); delete pgWhole[id]; pagesData[id] = data; pgSeen(pagesData[id].of || id); if (!data.of) pgTell(id); if (what) wrote(what, "page-" + id); fmRules(id); });
  }
  // the columns a formula makes (step OE1): their values are worked out before the source is kept, wherever they are not there for its rows (a newer file, rows added, a column made or changed)
  function fmDue(d, all) { return Array.isArray(d.calc) && Array.isArray(d.rows) && d.calc.some(function (c) { return c && c.kind === "fm" && (all || !d.made || !Array.isArray(d.made[c.id]) || d.made[c.id].length !== d.rows.length) && PORTAL.sources.fmStands(d, c); }); }
  // a formula that reads today's date (TODAY, NOW) is worked out anew as its source is read, once a visit; nothing is written for it
  function fmToday(id) {
    var d = pagesData[id]; if (!d || d.of || !fmDue(d, true) || !d.calc.some(function (c) { return c && c.kind === "fm" && /\b(TODAY|NOW)\s*\(/i.test(c.fm); })) return;
    fmWorked(d, true).then(function () { if (pagesData[id] === d) pgFresh(id); }, function () {});
  }
  // ---- one source says one figure (step DW1, the point F579, decision 10123). A sheet answers its formulas as it is drawn, while its total, its charts and what reads it take the figures kept at its last save: after a mend of the
  // formulas the two differed until somebody saved. So a source keeps by which rules its formulas were worked out (`source.ruled`, the page's `PORTAL.RULES`, made of the rules' own files by the build), and one kept under others is
  // worked out anew once it is read and shows, in the line and the slices of a source whose formulas read another (`farQ`, `pgRetype`): nothing of what is typed, and where every figure stands as it was the mark alone.
  // What changed is said in one line, however many sources it was
  // The version before it stands in Earlier versions (decision 10126: whatever a person did not ask for can be taken back); `fmKept`: those that keep what they had, once a visit
  var RULES = PORTAL.RULES || "", fmOn = {}, fmNew = null, fmKept = {}, FM_MADE = "Worked out anew after a mend of the formulas: ", PG_KEEPS = new Error("keeps");
  function fmHas(d) { return !!d && ((!!d.sheet && Array.isArray(d.sheet.fm) && d.sheet.fm.length > 0) || (Array.isArray(d.calc) && d.calc.some(function (c) { return c && c.kind === "fm"; }))); }
  function fmRuled(d) { if (d && d.source && !d.of) { if (RULES && fmHas(d)) d.source.ruled = RULES; else delete d.source.ruled; } return d; }
  // a file just read holds the figures it was saved with, and the app's own may be others (step FM2, the point F667, decision 10191): it is marked as the file's until the app has worked it out, which is at once, so its cells, its
  // total, its charts and what reads it say one figure before a Save as after it; how many are not the file's is said, and kept with what the file brought (`source.fm.other`). A formula whose figure is the file's says that one everywhere
  var FM_FILE = "file", FM_CAME = "Worked out by the app's own formulas: ", fmCame = 0;
  function fmFresh(d) { fmRuled(d); if (d && d.source && d.source.ruled && (d.sheet && d.sheet.fm || []).some(function (q) { return !q[3]; })) { d.source.ruled = FM_FILE; fmCame = Date.now(); } return d; }
  // what the file said in those cells, by their place in its sheet ([row, column, words], the first 1,000), until the figures are changed here (`fmFileSaid`: PORTAL.cells.otherwise)
  var FM_MOST = 1000;
  function fmFileSaid(id, r, c) { var f = ((pagesData[id] || {}).source || {}).fm, q = f && f.was && f.was.filter(function (x) { return x[0] === r && x[1] === c; })[0]; return q ? String(q[2]) : ""; }
  function fmShow(ids) {      // the way to the first of them
    var id = ids.filter(function (x) { return (((pagesData[x] || {}).source || {}).fm || {}).was; })[0], q = id && pagesData[id].source.fm.was, l = id && farLetters(id), go = function () { if (PORTAL.sources.idOf(location.hash) === id && PORTAL.dataAt) PORTAL.dataAt(q[0][0], l && l.shown[q[0][1]] >= 0 ? l.shown[q[0][1]] : q[0][1]); };
    return !q || !q.length ? [] : [{ id: "fm-show", words: q.length > 1 ? "Show the first" : "Show it", fn: function () { if (PORTAL.sources.idOf(location.hash) === id) { go(); return; } location.hash = "#" + PORTAL.sources.route(id); setTimeout(go, 900); } }];
  }
  function fmRules(id) {
    var d = pagesData[id]; if (!RULES || !IN || !IN.keep || fmOn[id] || (fmKept[id] && (d && d.source || {}).ruled !== FM_FILE) || !d || d.of || !d.source || d.source.ruled === RULES || !PORTAL.sources.loaded(d) || !fmHas(d) || PORTAL.sources.piled(d)) return; fmOn[id] = 1;
    var idle = function () { return new Promise(function (go) { setTimeout(function () { if (window.requestIdleCallback) window.requestIdleCallback(function () { go(); }, { timeout: 1500 }); else go(); }, 60); }); };      // after what is asked for now is drawn
    farQ = farQ.then(idle).then(function () { return fmAnew(id); }).then(null, function (e) { if (window.console && !(e && e.message === PG_BEHIND)) console.error(e); })      // (another tab of the browser worked it out in that very moment: it is read from there)
     .then(function () { delete fmOn[id]; if (!Object.keys(fmOn).length) fmSaid(); });
  }
  function fmBusy() { return Object.keys(fmOn).length > 0; }
  function fmAnew(id) {
    var was, n = 0, F = PORTAL.formula, file = false, said = []; return Promise.resolve(F && F.born && !F.born() ? F.ready(true) : null).then(function () { return pgNow([id].concat(pgNeeds(id)), true); }).then(function () { return pgLoad(id); }).then(function () {
      var d = pagesData[id], sh; if (!d || !d.source || d.source.ruled === RULES || pgState(id)) return; was = d.made || {}; file = d.source.ruled === FM_FILE; if (file) delete fmKept[id];
      sh = d.sheet && Array.isArray(d.sheet.fm) && d.sheet.fm.length ? pgSheet(id, true) : null;
      return (sh ? pgRetype(id, null, sh, { far: 1, mend: 1, others: function (k, l) { n = k; said = l || []; }, file: file ? function () { return { other: n, was: said }; } : null }).then(function () { return true; }, function (e) { if (e === PG_SAME) return false; n = 0; if (e === PG_KEEPS) { fmKept[id] = 1; return null; } throw e; }) : Promise.resolve(false)).then(function (kept) {
        if (kept !== false) return true; var on = pagesData[id], nd = Object.assign({}, on, { source: Object.assign({}, on.source, { ruled: RULES }) });
        if (!fmDue(nd, true)) return fmStays(id);
        return fmWorked(nd, true).then(function () { if (!fmMade(was, nd.made)) return fmStays(id); return pgSave(id, nd, (file ? FM_CAME : FM_MADE) + nd.title, false, null, on).then(function () { farShow(id); return true; }); });
      }).then(function () { n += fmMade(was, (pagesData[id] || {}).made); if (!n && !fmKept[id]) return; fmNew = fmNew || { n: 0, ids: [], kept: [], f: 0, came: [] }; if (fmKept[id]) fmNew.kept.push(id); else if (file) { fmNew.f += n; fmNew.came.push(id); } else { fmNew.n += n; fmNew.ids.push(id); } });
    });
  }
  function fmStays(id) { var d = pagesData[id]; d.source = Object.assign({}, d.source, { ruled: RULES }); return IN.marked("page:" + id, RULES, d); }
  function fmMade(a, b) { var n = 0; Object.keys(b || {}).forEach(function (k) { var x = (a || {})[k], y = b[k]; if (Array.isArray(x) && Array.isArray(y) && x.length === y.length) for (var i = 0; i < y.length; i++) if (x[i] !== y[i] && !(x[i] == null && y[i] == null)) n++; }); return n; }
  function fmSaid() {
    var q = fmNew, sl, keeps; fmNew = null; if (!q || PORTAL.presenting()) return; keeps = q.kept.length ? "The formulas were mended. The figures of " + pgElseNames(q.kept) + " stay as they were: more than the formulas would have changed." : ""; if (q.f) { setTimeout(function () { if (!PORTAL.presenting()) PORTAL.said.say(PORTAL.sources.formulasOther(q.f, pgElseNames(q.came)), { acts: fmShow(q.came) }); }, Math.max(0, fmCame + 4000 - Date.now())); if (!q.n && !keeps) return; } if (!q.n) { say(keeps); return; } sl = q.ids.some(function (x) { return pgFar(x) > 0; });
    say("The formulas were mended: " + q.n.toLocaleString("en-US") + (q.n === 1 ? " figure" : " figures") + " of " + pgElseNames(q.ids) + (q.n === 1 ? " was" : " were") + " worked out anew. " + (sl ? "Totals, charts and slides follow." : "Totals and charts follow."));
    if (keeps) setTimeout(function () { say(keeps); }, 6000);
  }
  function fmWorked(d, all) {
    return new Promise(function (go) { PORTAL.late.ask("shell-tcards", go); }).then(function () { return PORTAL.sheetface.works(d, function (fn) { setTimeout(fn, 0); }, all); }).then(function (m) { var o = {}; d.calc.forEach(function (c) { if (m[c.id] || (d.made && d.made[c.id])) o[c.id] = m[c.id] || d.made[c.id]; }); d.made = o; });
  }
  // what a save of a source did, for its earlier versions (step VS1): every act the activity trail tells of, a newer file, and one taken back (`what` null); none for a look changed as it is read, or figures
  // worked out again by themselves (`what` empty). A dashboard's are kept as its Done is pressed, not here. `pgSet`: the one file that brings several tabs is one moment of them all
  var pgSet = "";
  function pgOne(n, go) { pgSet = n > 1 ? tbNew() : ""; return go().then(function (v) { pgSet = ""; return v; }, function (e) { pgSet = ""; throw e; }); }
  function pgMade(id, data, what, newer, say, born) {
    var old = pagesData[id], o = { was: old && !born ? { data: old } : null, since: String((tbEntry(id) || {}).when || "") }; if (!(what || newer || what === null || say) || data.of || pgNone(id) && !born) return Promise.resolve(o);
    return PORTAL.late.of("shell-versions").then(function () { o.made = PORTAL.versions.made(what, old, data, Object.assign({ newer: !!newer, set: pgSet, born: !!born }, say)); return o; });
  }
  // Why a data source could not be kept, in one sentence of the true reason (step DA3p2a, decision 9098; the owner, 21 December 2026:
  // "Yes, one sentence"): the browser's room for this site is full (the store's refusal is named `QuotaExceededError`, or the browser
  // says what it keeps is used up), with how much it keeps for the app where it says so and what helps now; else storage cannot
  // be used here at all (a private window, storage switched off), in the sentence as it was. One function gives the words to
  // every path that says a source could not be kept. (the refusal) -> a promise of the sentence
  var KEPT_NONE = "This browser does not let the page keep data here (a private window, or storage switched off or full).", KEPT_HELPS = "remove a data source you no longer need, or use fewer columns or split the file.";
  function keptWhy(e) {
    var est = null; try { if (navigator.storage && navigator.storage.estimate) est = navigator.storage.estimate(); } catch (x) {}
    return Promise.resolve(est).then(null, function () { return null; }).then(function (q) {
      var has = !!q && q.quota > 0, full = (!!e && e.name === "QuotaExceededError") || (has && q.usage >= q.quota * 0.95);
      if (!full) return KEPT_NONE;
      var size = function (n) { return n >= 1073741824 ? (n / 1073741824).toFixed(1) + " GB" : Math.max(1, Math.round(n / 1048576)) + " MB"; };
      return (has ? "This browser keeps up to " + size(q.quota) + " for the app and it is full: " : "This browser's room for the app is full: ") + KEPT_HELPS;
    });
  }
  function pgFail(e) { pgWas = ""; if (e && e.message === PG_BEHIND) { card("The page could not be kept", [el("p", { text: PG_BEHIND })]); return; } keptWhy(e).then(function (why) { card("The page could not be kept", [el("p", { text: why + " Nothing was changed." })]); }); }
  // ---- no reload of the app after a save on a data source (step DA3p2c, decisions 9133 to 9137; the owner, 20 December 2026: "Super
  // speed, maximum performance"). `pgFresh(id)` is the one rule of what follows a save: what the app learnt of the source at a first
  // drawing is forgotten for the source and every record that draws from its rows (PORTAL.sources.readers: the dashboards drawn from it,
  // the sources linked with it and theirs), their routes are made again, and the page that shows is drawn again in place. What is
  // forgotten: the engine's board, block and reading of each such page (`PORTAL.kpiHost.renew`: its filters carried over by name), its
  // live engine (`PORTAL.kpiLive.eng`: a chart of it shown elsewhere wakes it again) and the dashboard's own mark that it was made
  // (`PORTAL.sheetAgain(key, true)`: forgotten only; a dashboard is drawn when it shows, never one that does not). Nothing is read back
  // from the store: the record saved is the one in memory. A list of rows is its caches' key (the ledger's `once`, the grid's columns),
  // so a new list has none and the same list keeps what is still true of it.
  // `quiet`: only forgotten, where the reader is taken to another address next (the router draws it)
  // what shows drawn again in its place with the figures as they are now: a slide's editing screen by its own rule (its stage, its strip, its panel, nothing in hand lost), else the
  // page's own redraw, also while it is presented: the slide stays at the step it is at (step R-Behind)
  function pgDrawn() {
    var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null;
    if (ed && ed.figures) ed.figures(); else if (mounted[current] && mounted[current].show) mounted[current].show();
  }
  function pgFresh(id, quiet) {
    farT++; farFollow(pgBase(String(id || "").replace(/^page-/, "")));      // the sources whose formulas read it are worked out again (step FS2)
    var base = pgBase(String(id || "").replace(/^page-/, "")), ids = PORTAL.sources.readers(base, pagesData), L = PORTAL.kpiLive, on = {};
    ids.forEach(function (x) { on[x] = 1; if (L) delete L.eng["page-" + x]; if (PORTAL.sheetAgain) PORTAL.sheetAgain("page-" + x, true); else if (PORTAL.kpiHost && PORTAL.kpiHost.renew) PORTAL.kpiHost.renew("page-" + x); });
    pgList().forEach(function (p) { if (on[p.id]) pgRoute(p); });
    if (quiet) return;
    var h = (location.hash || "").replace(/^#/, ""), again = pgDrawn;
    if (here() !== h && (PORTAL.sources.idOf(h) || /^page-/.test(h))) { route(); return; }      // its address is no page any more (a source left with no column): the router's own answer
    if (PORTAL.sources.idOf(h) && current === "data" && PORTAL.dataAgain) PORTAL.dataAgain();      // the source's own page: its grid where it was scrolled, its search and its filters kept
    else again();                                                      // a dashboard, the home's tile, a chart of the source on a slide: the router's own redraw
    var pw = pgWait(h); if (pw) pw.then(function () { if ((location.hash || "").replace(/^#/, "") === h) again(); });
  }
  // ---- a source kept in one browser tab, met by the app open in another (step MN1, point F144): the save leaves a mark (its id, whose save, when), and the other tab reads the source again
  // and draws what shows at once, with one line that says so. Where the reader is presenting, in an editing screen or typing in a sheet nothing moves under them: it waits until
  // they are done (looked at after a press or a key, never by a clock), said once, but not on the screen a room sees
  var PG_NEW = "portal.pages-new", pgSelf = Math.random().toString(36).slice(2, 10), pgElse = {}, pgWaits = false;
  function pgTell(id) { try { localStorage.setItem(PG_NEW, id + " " + pgSelf + " " + Date.now()); } catch (e) {} }
  function pgElseNames(ids) { var own = ids.map(tbSrc), l = pgList().filter(function (p) { return own.indexOf(p.id) >= 0; }).map(function (p) { return p.title; }); return l.length === 1 ? "\u201c" + l[0] + "\u201d" : l.length + " data sources"; }
  function pgTyping() { return PORTAL.dataTyping ? PORTAL.dataTyping() : ""; }
  function pgLater() { setTimeout(pgTake, 400); }
  function pgTake() {
    var ids = Object.keys(pgElse), typed = pgTyping(); if (!ids.length) return;
    if (PORTAL.presenting() || typed || (PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current())) {
      if (pgWaits) return; pgWaits = true; ["click", "keydown"].forEach(function (k) { document.addEventListener(k, pgLater, true); }); window.addEventListener("hashchange", pgLater);
      if (!PORTAL.presenting()) say("Newer figures of " + pgElseNames(ids) + " came in from another browser tab. " + (ids.indexOf(typed) >= 0 ? "Cancel shows them; what you type now cannot be saved over them." : "They show once you are done here."));
      return;
    }
    if (pgWaits) { pgWaits = false; ["click", "keydown"].forEach(function (k) { document.removeEventListener(k, pgLater, true); }); window.removeEventListener("hashchange", pgLater); }
    pgElse = {};
    pagesIn.then(function () { return pgNow(ids, true); }).then(function (l) { if (!l.length) return; pgFresh(l[0]); say("Newer figures of " + pgElseNames(l) + " came in from another browser tab."); });
  }
  if (IN && IN.kept && !document.documentElement.hasAttribute("data-file")) window.addEventListener("storage", function (e) {
    var x = e.key === PG_NEW && e.newValue ? e.newValue.split(" ") : []; if (!/^[a-z0-9]{4,12}$/.test(x[0] || "") || x[1] === pgSelf) return; pgElse[x[0]] = 1; clearTimeout(pgElseT); pgElseT = setTimeout(pgTake, 250);      // a workbook's tabs come one after another: taken together
  });
  var pgElseT = 0;
  // after a save asked from a page (a window of the data source's page, or of a dashboard): the reader stands on that page and sees the
  // change; a change kept by a press outside its window offers its Undo (`pgWasNote`)
  // `from`: the address it was asked from. A reader who has gone on while it was being kept (a large source takes seconds) stays where they are, and what shows there takes the new
  // figures (step R-Behind, the point F535, decision 10246); until then they were taken off their slide, back to the source
  function pgThence(id, first) { var h = location.hash; return function () { if (first) first(); pgAgain(id, h); }; }
  function pgAgain(id, from) {
    if (from != null && location.hash !== from) { pgFresh(id); if (pgWas) { from = pgWas; pgWas = ""; pgWasNote(from); } return; }
    var w = pgWas, to = pgAlone(id) ? "#" + PORTAL.sources.route(id) : "#page-" + id; pgWas = "";
    if (PORTAL.sources.idOf(location.hash) !== id && location.hash !== to) { pgFresh(id, true); location.hash = to; } else pgFresh(id);
    if (w) pgWasNote(w);
  }
  // The figures of a data set as a grid, to be changed where its chart stands (on a slide, on a dashboard, on its own page):
  // figures typed into the grid come back as they were typed; a small table read from a file (up to 59 rows and 12 columns, what
  // the grid holds) is written out from what was kept, a month as "Jan 2026". A larger one is changed with a newer file.
  function pgWord(c) { return PORTAL.grid.plain(c); }      // a cell's words as they are kept
  function pgAsIs(c) { return String(c == null ? "" : c).slice(0, 32767); }      // the same of a file's sheet that stands as it does in its file (step WB1): its words as they are, spaces, breaks and all
  function pgTidy(cells) {                                           // trimmed, empty rows and empty columns at the right left out; as many rows and columns as there are (step DA4a3: no ceiling)
    var g = [], W = { w: 0 }; (Array.isArray(cells) ? cells : []).forEach(function (r) { pgTidyRow(r, g, W); });
    return g.map(function (r) { return pgWide(r, W.w); });
  }
  // the same rule a row at a time, for a copy of many rows made in slices (step HF8): the row's words, kept in `g` where it says something, `W.w` the widest so far; then every row as wide as that
  function pgTidyRow(r, g, W) { var q = (Array.isArray(r) ? r : []).map(pgWord), n = q.length; while (n && !q[n - 1]) n--; if (!n) return; if (n > W.w) W.w = n; g.push(q); }
  function pgWide(r, w) { if (r.length > w) r.length = w; while (r.length < w) r.push(""); return r; }
  function pgSmall(d) { return PORTAL.sources.rowsOf(d) <= 59 && (d.cols || []).length <= 12; }
  // ---- a file's source edited freely while nothing draws on it (step DA4c1, decisions 9164 to 9171; the owner, 22 December 2026, D-18).
  // `pgEditable(id)` is the one answer to whether a source's cells can be changed as a sheet, and why not, in words: typed or pasted
  // figures as before; a file's source of any size, a small one too (the coordinator, 24 December 2026, by the owner's word of the 23rd: "maintaining the sanity of an existing data source which is connected to a dashboard is key") while it is a draft (PORTAL.sources.state: nothing draws on it;
  // the sheet has no ceiling since step DA4a3); in use, no, with the reason. A file's source whose cells were typed over before this step
  // (`pgLegacy`: `typed`, no count of edits kept) stays as it was, in use too. So does a small file's table the reader typed
  // over before step OE1, however far it grows (`source.free`, kept by `pgRetype` where it stands; gone with `typed` as a newer
  // file is used); since that step a small one is typed over only while nothing draws on it, and the mark is given to none anew. -> { ok, why }
  function pgLegacy(d) { return Array.isArray(d.typed) && d.typed.length > 1 && !(d.source && d.source.edits); }
  function pgUse(id) { var S = PORTAL.sources, l = pgList(), p = l.filter(function (x) { return x.id === id; })[0], tabs = p && p.tab && p.tab.of ? TB.list(l, id).map(function (t) { return t.id; }) : [id]; return S.state(id, pagesData, { own: !(p && S.alone(p)), far: pgFar(id), unread: pgUnread(id), tabs: tabs }); }
  function pgInUse(id) { return pgUse(id).state === "use"; }      // (`tabs`, step WB1b: a tab its own source's tabs read is not in use by that)
  function pgFile(id) { var p = pgList().filter(function (x) { return x.id === id; })[0]; return !!(p && p.file && !/^(Typed|Pasted) figures/.test(String(p.file))); }
  function pgEdited(id) { return PORTAL.sources.edited(pagesData[pgBase(id)]); }
  // Since step OE1 Edit opens for every source of a reader who may change pages: where its data is kept as it is, `looks` says that its look is changed there, `kept` the
  // reason and `why` the reason with the ways out (PORTAL.sources.kept: one wording)
  function pgKept(o) { var k = PORTAL.sources.kept(o); return { ok: false, looks: true, kept: k.why, why: k.why + " " + k.way, by: (o.used || []).length ? "A dashboard" : "A chart" }; }
  function pgEditable(id0) {
    var id = pgBase(id0), d = pagesData[id], yes = { ok: true, why: "" }; if (!d) return { ok: false, why: "" };
    var typed = Array.isArray(d.typed) && d.typed.length > 1;
    // a file's sheet that holds no table (step WB1): a save by hand reads a table out of the cells, and there is none; its look can be changed
    if (pgSheetOnly(id)) return { ok: false, looks: true, kept: "This sheet holds no table, so its cells stay as the file has them.", why: "This sheet holds no table, so its cells stay as the file has them. Its look can be changed.", by: "" };
    // who is named as reading it is who holds it by the one rule (`pgUse`): a tab of its own source that only reads its cells does not (step WB1b, decision 9951), so it is not blamed
    var held = function () { var st = pgUse(id), by = st.dashboards.concat(st.linked); return pgKept({ used: pgDraws(id).filter(function (p) { return (p.id !== id || !pgAlone(id)) && (!pgFile(id) || by.indexOf(p.id) >= 0); }).map(function (p) { return p.title; }), far: pgFar(id), unread: pgUnread(id) }); };
    if (!pgFile(id)) return typed || pgSmall(d) ? yes : held();
    if (pgLegacy(d) || (typed && d.source && d.source.free)) return yes;
    return pgInUse(id) ? held() : yes;
  }
  // a source's kept words from its line `h` on, `out`, for a table that has no merged cells (a slide's window Edit the figures, a table linked to it): each row says the word of the merged cell over it (step FF2), so none is lost as
  // such a table is saved
  function pgFilled(d, out, h) { if (IN && IN.page) IN.page.over(d, function (l, c, l0) { if (l >= h && l - h < out.length) out[l - h][c] = d.typed[l0][c]; }); return out; }
  function pgCells(id) {
    var d = pagesData[pgBase(id)]; if (!d || !pgEditable(id).ok) return null;
    if (d.typed && !PORTAL.sources.loaded(d)) { try { pgLoad(pgBase(id)); } catch (e) {} return null; }      // a handmade sheet's cells are kept in parts as its rows are (step DA3p2d): asked for here, given once they are in
    if (Array.isArray(d.typed) && d.typed.length > 1) return pgFilled(d, d.typed.map(function (r) { return r.slice(); }), 0).map(function (r, i) { if (((d.source || {}).adds || []).indexOf(i) >= 0 && r.indexOf("") >= 0) r[r.indexOf("")] = "Total"; return r; });      // (step R-Twice) where a row's words go without its formulas, one that adds up others says it by the word
    if (!PORTAL.sources.loaded(d)) return null;      // a small one is read whole as the app opens (step DA3p2b); a larger one as its page opens
    return PORTAL.sources.cells(d);      // the one writing of a file's table as cells (step DA4i)
  }
  // ---- what a table that stands on a slide and is linked to a source takes of it (step OE1; the coordinator, 24 December 2026: "reading for a link is not editing"): its names, then its
  // first rows, as many as such a table holds, whoever may change the source and however large it is. With them each column's key and what its file calls it (`keys`, `was`), so a
  // renamed column is the same column (PORTAL.canvas.tlink), and how many rows the source has (`all`). null: not in this browser, or its rows are still being read: they are asked for,
  // and `then` is called once they are in (none: what shows is drawn again; false: not asked for, a small drawing)
  function pgLinked(id, then) {
    var b = pgBase(id), d = pagesData[b], S = PORTAL.sources, N = PORTAL.canvas.LIMITS.rows, R, out, h, H; if (!d || !Array.isArray(d.cols)) return null;
    if (FILE) return null;      // a downloaded file holds the source's cut for its charts; the table came with its rows (`told` in views.js, step VF2, F419)
    if (!S.loaded(d)) { if (then !== false && !pgLost[b]) pgLoad(b).then(function () { if (!pagesData[b] || !S.loaded(pagesData[b])) return; if (then) then(); else if (mounted[current] && mounted[current].show) mounted[current].show(); }); return null; }
    R = S.renamed(d);
    if (Array.isArray(d.typed) && d.typed.length > 1 && !((d.source || {}).table || {}).c) {      // (of several tables on the sheet the one that is counted, by its own rows: step R-Read-1)
      h = S.headAt(d); H = S.labelled(d.typed[h]); out = d.typed.slice(h, h + N).map(function (r) { return r.slice(); });
      pgFilled(d, out, h);
      out.keys = H.map(function (t) { return d.cols.filter(function (k) { return d.labels[k] === t; })[0] || ""; }); out.all = d.rows.length;
    } else { out = S.cells(R, { to: N - 1 }); out.keys = d.cols.slice(); out.all = S.rowsOf(d); }
    out.was = out[0].slice(); out.keys.forEach(function (k, i) { if (!k) return; out.was[i] = String(d.labels[k]); out[0][i] = String(R.labels[k]); }); return out;
  }
  // The same figures as a handmade sheet (step DA4a2): the sheet as it was last saved where it holds more than its words (a formula, a
  // look, a width or a height: `sheet` of the record), else the cells above as a sheet of PORTAL.cells; `any` (step DA4g2: Download, which
  // only reads) the kept sheet whether or not it can be edited now, none where nothing beyond its words is kept (so it holds no formula)
  function pgSheet(id, any) {
    var d = pagesData[pgBase(id)], X = PORTAL.cells, k = d && d.sheet; if (!d || !X || (any ? !k : !pgEditable(id).ok)) return null;
    if (!pgWorded(d) && !(k && Array.isArray(k.rows)) && !pgCells(id)) return null; return pgStood(id, d);
  }
  // **The one place where a cell's address becomes a row of the data, and back** (step WB1b, after its third review, 25 December 2026: the page showed VAT in B3 and a formula of another sheet
  // took the row below). The sheet of a record as its page shows it: the words kept, each row at the sheet's row it stands in (`sheet.at`, else one after another), a title over the headings and
  // an empty row at their places, with whatever is kept beside them; a table that keeps no words of its own as its page writes it, its headings in row 1. The page's view (`pgFaceOf`), Edit and
  // what a source is worked out from (`pgSheet`), and what a formula of another sheet or of a table reads (`farArea`) all ask it; what moves its rows is said on that very sheet (PORTAL.cells
  // `shifts`, `reread`), and whether a newer file's rows stand where they stood is told by the same places (PORTAL.sources `placed`, `stood`). -> a sheet of PORTAL.cells, null where the rows are not in
  function pgStood(id, d) {
    var X = PORTAL.cells, k = d && d.sheet, g; if (!d || !X) return null; id = pgBase(id); pgWays(id);
    var one = function (s) { return X.addsKept(s, !(d.source && d.source.adds)); };      // (step R-Twice) one kept before whose record counts a row of sums goes on counting it, and its page says so
    if (k && Array.isArray(k.rows)) return one(pgStands(k, X.sheet(Object.assign({}, k, { own: id }, d.counted === 1 ? { all: 1 } : null))));      // a record kept before DA4a3: the table's own shape, read in at the sheet's seam as it is
    g = pgWorded(d) ? d.typed : PORTAL.sources.loaded(d) ? PORTAL.sources.cells(d) : null;      // the kept words are read where they stand, never copied
    return g ? one(pgStands(k, X.sheet(pgLaid(k, g, id, d)))) : null;      // every list a record keeps of a sheet, by whatever name (step TE1c); its words read as they are asked (step TE2d)
  }
  // which columns of a source are figures, said by its record until its page is opened and says it itself (step R-Form-2, F499): a figure typed "1e3" is one to a formula of another tab, a slide or a dashboard too, also
  // right after the app was read again; before, it was a word there until somebody had opened that page
  function pgWays(id) {
    var X = PORTAL.cells, S = PORTAL.sources; if (!id || !pagesData[id] || !X.figuresOf || X.waysKnown(id)) return;
    X.figuresOf(id, function (s, c) { var d = pagesData[id], a, h, t; if (!d || !(d.sums || []).length) return false; a = S.rowsAt(d); h = S.headAt(d); t = String(X.shows(s, a ? a[h] : h, c)).trim().toLowerCase(); return !!t && d.sums.some(function (k) { return String((d.labels || {})[k]).trim().toLowerCase() === t; }); });
  }
  // a record's rows of words with what is kept beside them, as a sheet is read in; its total row's words stand in `tw`, never among the rows (step SV1)
  function pgLaid(k, g, id, rec) {      // `rec`: the record laid, an earlier version or a newer file's too
    var o = Object.assign({}, k && k.v === 2 ? k : null, { rows: g, plain: 1, own: pgBase(id) });
    if (k && k.v === 2 && !k.ov) { var ov = PORTAL.sources.refilled(k, g, (pagesData[pgBase(id)] || {}).built); if (ov) { o.ov = ov.ov; if (ov.fa.length) o.fa = ov.fa; } }      // (step FN2) saved since by an app that knows no answer of several cells: its words are the answer's still, never typed ones
    var d = pagesData[pgBase(id)]; if (d && PORTAL.sources.headLow(d)) { var hr = PORTAL.sources.headAt(d); o.low = Array.isArray(o.at) ? o.at[hr] : hr; o.lead = 1; }      // (step WB1) its headings stand under other rows, or it holds no table: its first row is a row like any other (`lead`, step DW1)
    if (((rec || d || {}).source || {}).again) o.said = (rec || d).source.again;      // (step R-Read-3) the line its file says again on each page: known for no row of it in Edit too (`addNames` of templates/cells.js)
    if ((rec || d || {}).counted === 1) o.all = 1;      // (step R-Twice) its reader has the total rows counted: a person's word stands before what the rows look like
    if (pgByCells(pgBase(id)) || (d && d.source && d.source.tables)) o.read = 1;      // (a sheet of several tables: each is known by its place, step R-Read-1) (step WB1b) another sheet, or a table on a slide or a dashboard, reads this one by its cells: what is put in, taken out and moved is noted for it (`farMoved`)
    if (Array.isArray(o.tw) && Array.isArray(o.at) && o.at.length === g.length) { o.rows = g.concat([o.tw]); o.at = o.at.concat([o.n - 1]); } delete o.tw; return o;
  }
  // a sheet kept before step SV1 with the switch Total on: where its last row is a row of the data the switch goes, so the row stays data; put on again it gets a row of its own (PORTAL.cells.foots)
  function pgStands(k, s) { var X = PORTAL.cells; return k && !k.tw && X.values(s).total && !X.foots(s) ? X.act(s, { k: "set", v: { total: 0 } }) : s; }
  // the sheet a source keeps, for its page's view and its Edit alike (step TE2d: "At any given time, it has to be the same view"), whether or not it can be changed now: { sheet, at: the
  // sheet's row of each row of words, null where every one stands in its place, words }; null where no cell of it was ever typed: its page lays its rows as a sheet
  // whether a record keeps its sheet's words (`typed`): more than one row of them, or the one row of a file's sheet that stands whole (step WB1: a cover of one line)
  function pgWorded(d) { return Array.isArray(d.typed) && (d.typed.length > 1 || (d.typed.length === 1 && !!(d.source && d.source.whole))); }
  function pgFace(id) { return pgFaceOf(id, pagesData[pgBase(id)]); }
  function pgFaceOf(id, d) {
    var X = PORTAL.cells, k = d && d.sheet; if (!d || !X || !X.lazy || !PORTAL.sources.loaded(d)) return null; if (k && Array.isArray(k.rows)) { var s = pgStood(id, d); return { sheet: s, at: null, words: X.said(s) }; }
    return pgWorded(d) ? { sheet: pgStood(id, d), at: PORTAL.sources.rowsAt(d), words: d.typed } : null;
  }
  // what a sheet holds beside its words, as a record keeps it (`d.sheet`): -> a promise of it. `at` the sheet's row of each row of words kept, said where empty rows were left out; `tw` its total row's words
  function pgLists(sh, at, tw, word) {
    var X = PORTAL.cells, S = PORTAL.sources, k = { v: 2, n: X.rows(sh), m: X.cols(sh), cw: [], rh: {}, fm: [], f: [] }, j;      // as many rows and columns as the sheet has: what stands beside no words is kept too (step TE1c)
    for (j = 0; j < k.m; j++) k.cw.push(X.width(sh, j));
    X.heights(sh).forEach(function (q) { k.rh[q[0]] = q[1]; });
    if (at && at.length !== k.n) k.at = at; if (tw) k.tw = tw;
    // the lists by the one list of them (S.SHEET_LISTS), so a later one needs no line here; the table's own values as they are
    return pgSlices(k.n, 4000, function (a, b) { var q = X.more(sh, a, b - 1, word || pgWord); Object.keys(q).forEach(function (l) { if (S.SHEET_LISTS.indexOf(l) < 0) { k[l] = q[l]; return; } var to = k[l] || (k[l] = []); q[l].forEach(function (x) { to.push(x); }); }); }).then(function () { return k; });
  }
  // the form a reader chose for a column of figures (the panel's card Number, kept with the sheet) wins over the way a newer file writes it (step IN2, decision 9799): it goes on as the column's look
  function pgForms(old, nw) {
    var S = PORTAL.sources; if (!old || !old.sheet || !Array.isArray(old.sheet.wr) || !Array.isArray(old.typed)) return; var L = Object.assign({}, nw.look), W = Object.assign({}, L.wear), any = false;
    (nw.sums || []).forEach(function (k) { if (old.cols.indexOf(k) < 0) return; var f = (old.forms || {})[k], x = S.formOf(old, k) || (f ? S.TYPED : null); if (x && JSON.stringify(x) !== JSON.stringify(f || null) && !(f && x.k === f.k && x.cur === f.cur && x.d === f.d)) { W[k] = Object.assign({}, W[k], { nf: x }); any = true; } });
    if (any) { L.wear = W; nw.look = L; }
  }
  // the total row and the groups of columns are a look: a newer file of a source that has one keeps it, over the new rows (step SV1). `nw`, the record made of the file, gets its cells as a sheet with the total row put on it as the switch
  // does; a column that stood keeps what its total was (its average, its name, none), a new one gets its own. It is no change made by hand. A file that brings a sheet of its own (its formulas
  // alive, step MS1b) keeps it, the total row under it; one that has a total row, or anything over its headings or left out, stands as the file has it. -> a promise
  // a newer file added under the rows that stand (step GR1): those rows are the same, so all they wear, what is hidden and their groups stay with them. -> where each stood row goes (`stood` of the
  // reader's `add`), null where the rows are others or the kept sheet does not stand row by row beside them
  function pgGrows(old, nw, s0, z0, h0) {
    var X = PORTAL.cells, at = nw.stood, low = function (t) { return String(t == null ? "" : t).trim().toLowerCase(); }; if (!Array.isArray(at) || h0 !== 0 || X.rows(s0) - (z0 >= 0 ? 1 : 0) !== at.length + 1 || X.cols(s0) !== old.cols.length) return null;
    return old.cols.every(function (k, j) { return nw.cols[j] === k && low(X.shows(s0, 0, j)) === low(old.labels[k]); }) ? at : null;
  }
  function pgGrown(s0, z0, at, g) {
    var X = PORTAL.cells, s = X.values(s0).fl ? X.act(s0, { k: "filter" }) : s0, fl = X.values(s0).fl || [], i, z, m = X.cols(s0), left, B;
    for (i = at.length - 1; i >= 0; i--) if (at[i] < 0) { z = i; while (i > 0 && at[i - 1] < 0) i--; s = X.act(s, { k: "delete", what: "row", from: i + 1, to: z + 1 }); }
    left = X.rows(s) - (z0 >= 0 ? 1 : 0); if (g[0].length > m) s = X.act(s, { k: "insert", what: "col", at: m, n: g[0].length - m }); if (g.length > left) s = X.act(s, { k: "insert", what: "row", at: left, n: g.length - left });
    B = function (rows) { return rows.map(function (r) { return r.map(function (t) { return String(t).replace(/[\t\r\n]+/g, " "); }).join("\t"); }).join("\n"); };
    if (g[0].length > m) for (i = m; i < g[0].length; i++) s = X.act(s, { k: "put", at: [0, i], t: g[0][i] }); if (g.length > left) s = X.act(s, { k: "paste", at: [left, 0], text: B(g.slice(left)) });
    fl.forEach(function (f) { s = X.act(s, { k: "filter", c: f.c, f: f }); }); return s;
  }
  // rows added to a sheet that stands (step HF4, decision 10057): the cells that stood keep their words, and a new one stands as it does in its own file, by its words and its number format, where that came as a workbook (`nw.came`, from
  // pgFormulasNew: "25%" is never 0.25, "\u20ac30.00" never $30.00); one of a list wears the joined table's form, or none. `pgStoodWords` puts the words into `g`, the sheet's rows as they are to stand; `pgOwnForms` the formats, from the first new row on
  function pgCame(nw, n) {
    var C = nw.came, G = C && C.grid, H = G && G.head >= 0 ? PORTAL.sources.labelled(G.rows[G.head]) : null, ln = H ? IN.page.rowsIn(C.file || "v.xlsx", G.rows, C.count, G.head, { source: { under: C.under, again: C.again, table: C.table }, sheet: G }) : null; if (!ln || ln.across || ln.at.length !== C.n || n !== C.n) return null;
    return { G: G, at: ln.at, col: nw.cols.map(function (k) { return H.indexOf(nw.labels[k]); }) };
  }
  function pgStoodWords(g, s0, stood, nw) {
    var X = PORTAL.cells, n = stood.length, from = 1 + stood.filter(function (i) { return i >= 0; }).length, C = pgCame(nw, g.length - from);
    if (C) for (var r = from; r < g.length; r++) C.col.forEach(function (j, c) { if (j >= 0) { var t = C.G.rows[C.at[r - from]][j]; if (t != null && t !== "") g[r][c] = String(t); } });
    return pgSlices(n, 5000, function (a, b) { X.said(s0, a + 1, b).forEach(function (w, i) { var to = stood[a + i]; if (to >= 0) w.forEach(function (t, c) { if (c < g[to + 1].length) g[to + 1][c] = t; }); }); }).then(function () { IN.page.typed(nw, g, from); });
  }
  function pgOwnForms(s, nw, g, from) {
    var X = PORTAL.cells, S = PORTAL.sources, R = X.rules, C = pgCame(nw, g.length - from), by = {}; if (C) (C.G.nf || []).forEach(function (q) { by[q[0] + "," + q[1]] = q[2] || null; });
    nw.cols.forEach(function (k, c) {
      if ((((nw.look || {}).wear || {})[k] || {}).nf) return;      // a form a person chose for the column is what every row of it wears
      var f = (nw.sums || []).indexOf(k) >= 0 ? S.formOf(nw, k) : null, j = C ? C.col[c] : -1, wr = null, boxes = {}, r, z, x, now; if (j >= 0) (C.G.wr || []).forEach(function (q) { if (q[0] === j) wr = q[1].nf; });
      var word = function (t, nf) { return nf ? R.tword({ t: t, nf: nf }).t : t; }, own = function (r) { if (j < 0) return f || null; var i = C.at[r - from], a = (C.G.at ? C.G.at[i] : i) + "," + j; return a in by ? by[a] : wr; };
      for (r = from; r < g.length; r++) { x = own(r); now = X.cell(s, r, c).nf; if ((now && /^(date|text)$/.test(now.k)) || word(g[r][c], x) === word(g[r][c], now)) continue; z = JSON.stringify(x); (boxes[z] = boxes[z] || []).push({ r0: r, r1: r, c0: c, c1: c }); }
      Object.keys(boxes).forEach(function (z) { var l = []; boxes[z].forEach(function (b) { var e = l[l.length - 1]; if (e && e.r1 === b.r0 - 1) e.r1 = b.r1; else l.push(b); }); s = X.act(s, { k: "nf", box: l, nf: JSON.parse(z) }); });
    }); return s;
  }
  // a sheet as a record keeps it with its total row's words: `g` its rows of words, `at` their places where they are said, `z` the total row (-1: none)
  function pgFooted(s, at, g, z) { return pgLists(s, at || g.map(function (r, i) { return i; }), z < 0 ? null : PORTAL.cells.said(s, z, z)[0].map(pgWord)); }
  // a column's kind changed by hand between added up and averaged: its own sum in a total row that is kept with its formulas becomes the other one (step RF2); a total typed another way stays as it was typed
  function pgKindTotal(id, old, nw) {
    var X = PORTAL.cells, S = PORTAL.sources, k = nw.sheet, s, z, h, c, m, on = false, kind = function (d, t) { var q = d.cols.filter(function (x) { return String(d.labels[x]).trim() === t; })[0], H; if (!q && (d.calc || []).length) { H = S.derive(Object.assign({}, d, { rows: { n: 0, parts: 0 } })); q = H.cols.filter(function (x) { return !!H.own[x] && String(H.labels[x]).trim() === t; })[0]; if (q) d = H; } return (d.sums || []).indexOf(q) < 0 ? "" : (d.avg || []).indexOf(q) >= 0 ? "avg" : "sum"; };
    if (!X || !k || !Array.isArray(nw.typed) || !S.loaded(nw) || S.headLow(nw)) return Promise.resolve(); s = (pgFaceOf(id, nw) || {}).sheet; z = s ? X.footRow(s) : -1; if (z < 2) return Promise.resolve();
    for (c = 0; c < X.cols(s); c++) {
      h = String(X.shows(s, 0, c)).trim(); var was = kind(old, h), now = kind(nw, h); if (!was || !now || was === now) continue;
      m = String(X.raw(s, z, c)); if (X.rules.footOf(m, c, 1, z - 1) !== was) continue;
      s = X.act(s, { k: "put", at: [z, c], t: X.rules.footAs(m, now) }); on = true;
    }
    return !on ? Promise.resolve() : pgFooted(s, k.at, nw.typed, z).then(function (l) { nw.sheet = l; });
  }
  function pgTotal(id, old, nw) {
    var X = PORTAL.cells, S = PORTAL.sources, F = PORTAL.formula, k = old && old.sheet; if (!X || !k || !S.loaded(old) || !Array.isArray(old.typed) || !S.loaded(nw) || !nw.rows.length) return Promise.resolve();
    var s0 = pgStood(id, old), z0 = X.footRow(s0), T0 = X.ties(s0), h0 = S.rowsAt(old) ? S.rowsAt(old)[S.headAt(old)] : S.headAt(old), g = [], low = function (t) { return String(t).trim().toLowerCase(); }, own = nw.sheet && Array.isArray(nw.typed) ? nw.sheet : null, lost = function () { if (T0.r.length) PORTAL.shell.say("The groups of rows went with the rows of the older file."); }, stood = own ? null : pgGrows(old, nw, s0, z0, h0);
    if (own ? own.tw || (own.tb && own.tb.total) || S.headAt(nw) || nw.typed.length !== nw.rows.length + 1 : nw.typed || nw.sheet) return Promise.resolve(); if (!stood) { lost(); if (z0 < 0 && !T0.c.length) return Promise.resolve(); }
    return pgSlices(own ? 0 : nw.rows.length + 1, 5000, function (a, b) { S.cells(stood ? Object.assign({}, nw, { look: null }) : nw, { from: Math.max(0, a - 1), to: b - 1, head: a === 0 }).forEach(function (r) { g.push(r); }); }).then(function () { return stood ? pgStoodWords(g, s0, stood, nw) : null; }).then(function () {
      if (own) g = nw.typed; var s = stood ? pgOwnForms(pgGrown(s0, z0, stood, g), nw, g, X.rows(s0) - (z0 >= 0 ? 1 : 0) - stood.filter(function (i) { return i < 0; }).length) : own ? X.sheet(pgLaid(own, g, id, nw)) : X.sheet({ v: 2, rows: g, plain: 1, own: id, all: nw.counted === 1 ? 1 : 0, wr: nw.cols.map(function (k, i) { var f = S.formOf(nw, k); return f ? [i, { nf: f }] : null; }).filter(Boolean) }), was = {}, c, z; for (c = 0; c < X.cols(s0); c++) was[low(X.shows(s0, h0, c))] = z0 < 0 ? "" : X.raw(s0, z0, c);
      // groups of columns stay by their headings (step GR1), as far as the newer file has them side by side
      if (!stood) T0.c.forEach(function (q) { var p = [], i; for (i = q[0]; i <= q[1]; i++) { var k = g[0].map(low).indexOf(low(X.shows(s0, h0, i))); if (k >= 0) p.push(k); } p.sort(function (a, b) { return a - b; }); if (!p.length || p[p.length - 1] - p[0] !== p.length - 1) return; var b = { r0: 0, r1: 0, c0: p[0], c1: p[p.length - 1] }; s = X.act(s, { k: "tie", what: "col", box: b }); if (q[2]) s = X.act(s, { k: "fold", what: "col", at: [b.c0, b.c1], shut: 1 }); });
      if (z0 >= 0 && !stood) X.totalled(s, function (c) { var h = low(X.shows(s, 0, c)), q = nw.cols.filter(function (k) { return low(nw.labels[k]) === h; })[0]; return (nw.sums || []).indexOf(q) < 0 ? "" : (nw.avg || []).indexOf(q) >= 0 ? "avg" : "sum"; }).forEach(function (a) { s = X.act(s, a); }); z = X.footRow(s); if (z < 0 && !X.ties(s).c.length && !stood) return;
      for (c = 0; z > 0 && c < X.cols(s); c++) {
        var t = was[low(X.shows(s, 0, c))], m, box = F.addr(1, c) + ":" + F.addr(z - 1, c); if (t === undefined) continue; t = String(t).trim(); m = /^=\s*([A-Z]+)\s*\(\s*(\d+\s*,)?\s*\$?([A-Z]+)\$?\d+\s*:\s*\$?\3\$?\d+\s*\)$/i.exec(t);
        if (t.charAt(0) !== "=" || m) s = X.act(s, { k: "put", at: [z, c], t: m ? "=" + m[1].toUpperCase() + "(" + (m[2] || "") + box + ")" : t });      // a formula of another kind reads cells that are gone: the column's own sum stands in its place
      }
      return pgFooted(s, own && own.at, g, z).then(function (l) { nw.typed = g; nw.sheet = l; nw.source.edits = { cells: 0, rows: 0, cols: 0 }; });
    });
  }
  // ---- a row of the data that holds a total of the rows over it (step R-Twice, F498; decision 10249), named by the source's page: one press puts the total into the Total row and keeps the row (PORTAL.cells.addsDone; `kind`:
  // whether a column is added up or averaged, the page's own answer), said with Undo until the source changes again: the record comes back as it stood. `pgAddsLeft`: the line sent away for good, for as many rows as it named
  function pgAddsDone(id0, kind) {
    var id = pgBase(id0), d = pagesData[id], X = PORTAL.cells, s = pgSheet(id), said = "Figures changed: " + (d || {}).title, own; if (!d || !s) return Promise.reject(new Error("gone")); own = X.addsHeld(s).some(function (x) { return x.own; }); var then = pgThence(id);
    return pgRetype(id, null, X.addsDone(s, kind), {}).then(function () {
      then(); VS_SAID = { ids: [id], n: PORTAL.said.say(own ? "The total stands in the Total row now." : "A row that holds a total is not counted any more.", { undo: function () { VS_SAID = null; vsKeys(pagesData[id], d); pgSave(id, d, said).then(pgThence(id), pgFail); } }) };
    });
  }
  function pgAddsLeft(id0, n) { var id = pgBase(id0), d = pagesData[id]; return !d ? Promise.resolve() : pgSave(id, Object.assign({}, d, { source: Object.assign({}, d.source, { named: n }) }), ""); }
  // Changed figures: read by the same fixed rules as when they were first kept, then put under the keys the charts already use
  // (the same name and kind is the same column, as for a newer file), so every chart drawn from them keeps its form, size and
  // place and shows the new figures at once; the page's own columns and links stay. Nothing is decided.
  // Since step DA4a3 (the owner, 22 December 2026: "No ceiling, 250,000 fast") a save never holds the page: the sheet's words are read
  // and tidied in slices (`pgSlices`), the file's text is made in pieces and, where it is large, read by the reading worker; `o.said`
  // hears how far it is ("words", "file", "reading", "keeping", with the share done). What is kept of a sheet beside its words is
  // short lists (`PORTAL.cells.more`: its formulas, its looks, its widths and heights), never an object a cell; a record kept before
  // (the table's own shape) reads as it is. `cells` (a chart's small table of figures, typed where it stands) is read whole, as before.
  function pgSlices(n, size, step, said) {
    return new Promise(function (ok, no) {
      var at = 0;
      (function next() {
        try { var t = Date.now(); do { var to = Math.min(n, at + size); if (to > at && step(at, to) === false) break; at = to; } while (at < n && Date.now() - t < 20); }
        catch (e) { no(e); return; }
        if (said) said(n ? at / n : 1);
        if (at < n) setTimeout(next, 0); else ok();
      })();
    });
  }
  // the same, with the total row's words where it has one; null where it holds nothing more
  // `gaps` (step WB1): a file's sheet that stands as it does in its file keeps where its rows are also where it holds nothing but its words: an
  // empty row between two that hold something is a place of the sheet (a title, a gap, then the table), and its formulas read by those places
  function pgBeside(sh, at, gaps) {
    // (step WB1b) a sheet others read by its cells keeps its rows at their places too (`rd`): a row left empty stays a row, so no cell under it comes to stand at another address
    var X = PORTAL.cells, z; if (!sh || !(X.rich(sh) || ((gaps || sh.rd) && at && at.length && at[at.length - 1] !== at.length - 1))) return Promise.resolve(null); z = X.rows(sh) - 1;
    return pgLists(sh, at, at && z > 0 && X.values(sh).total ? X.said(sh, z, z + 1)[0].map(pgWord) : null, gaps ? pgAsIs : null);      // the total row is a look with its formulas: kept beside the rows, never one of them (step SV1)
  }
  var PG_BIG = 200000;      // cells: past this a save's text is read by the reading worker (a small sheet is read here at once, as before)
  var PG_SAME = {};
  // what a Save changed, told as the person did it, for the earlier versions and the line under the sheet (PORTAL.versions.changed; the hand check's F147): the rows' words in slices, a cell with
  // a formula by its formula as it reads from its own row, so a result that follows is no change of its own. `was`, `now` rows of words, the headings among them; `at` the sheet's row of each of `now`
  function pgDid(was, now, old, sh, at) {
    return PORTAL.late.of("shell-versions").then(function () {
      var V = PORTAL.versions, S = PORTAL.sources, X = PORTAL.cells, h0 = S.headAt(old), M = V.match(was[Math.min(h0, was.length - 1)] || [], now[Math.min(h0, now.length - 1)] || []), kw = [], kn = [], k = old.sheet, F0 = {}, L0 = S.laidOver(k), over0 = !!(k && k.ov), over1 = sh ? PORTAL.cells.lies : null, whole = !M.cols.in && !M.cols.out;
      var from = function (t, r) { return V.formula(t, r, whole); };
      (k && Array.isArray(k.fm) ? k.fm : []).forEach(function (x) { (F0[x[0]] = F0[x[0]] || {})[x[1]] = x[2]; }); var a0 = S.rowsAt(old); if (a0 && a0.length !== was.length) a0 = null;
      var said = function (t) { return t.indexOf("'#") < 0 ? t : PORTAL.formula.spoken(t, sh ? sh.own : undefined); };      // (step WB1b) a kept formula that reads another sheet is told as the sheet tells it, by that sheet's name: a Save that changed nothing counts no cell
      // (step FN2) a cell an answer lies over is an empty one to it: what it shows is no change made by hand
      var f0 = function (i) { var r = a0 ? a0[i] : i, o = F0[r]; return o || over0 ? function (c) { return o && o[c] ? from(said(o[c]), r) : L0(r, c) ? null : ""; } : null; }, any = !!sh && X.has(sh), f1 = function (j) { if (!any) return null; var r = at.length ? at[j] : j; return function (c) { var t = X.raw(sh, r, c); return typeof t === "string" && t.charAt(0) === "=" ? from(t, r) : !t && over1(sh, r, c) ? null : ""; }; };
      return pgSlices(was.length, 4000, function (a, b) { for (var i = a; i < b; i++) kw.push(V.rowKey(was[i], 0, M, f0(i))); }).then(function () { return pgSlices(now.length, 4000, function (a, b) { for (var j = a; j < b; j++) kn.push(V.rowKey(now[j], 1, M, f1(j))); }); }).then(function () {
        var e = V.changed(kw.filter(function (x, i) { return i !== h0; }), kn.filter(function (x, i) { return i !== h0; }), function (i, j) { var a = kw[i >= h0 ? i + 1 : i].split("\u0001"), b = kn[j >= h0 ? j + 1 : j].split("\u0001"), n = 0; for (var c = 0; c < a.length; c++) if (a[c] !== b[c]) n++; return n; }, M);
        // in an order it was not in before, down some column: sorted; else rows were moved
        if (e.moved) e.sorted = M.heads.some(function (q) { var z = V.sorted(now.length, function (i) { return i === h0 ? null : now[i][q[1]]; }); return z && z !== V.sorted(was.length, function (i) { return i === h0 ? null : was[i][q[0]]; }); }); return e;
      });
    });
  }
  var PG_BEHIND = "This data source was changed in another tab of this browser, so this change is not saved. Open it again, then make the change.";
  function pgRetype(id0, cells, sheet, o) {
    // (step FN3) figures a later function answers are kept only once its rules are there: the Save waits for them, and is refused in words where they do not come
    if (sheet && !PORTAL.formula.born()) { var wait1 = (PORTAL.cells.more(PORTAL.cells.sheet(sheet)).fm || []).some(function (q) { return PORTAL.formula.later(q[2]); }); if (wait1) return PORTAL.formula.ready(true).then(function () { return pgRetype(id0, cells, sheet, o); }); }
    var id = pgBase(id0), old = pagesData[id]; if (!old || !IN || !IN.retyped) return Promise.reject(new Error("These figures are not in this browser."));
    if (sheet && !cells && PORTAL.sources.piled(old)) return Promise.reject(new Error(PORTAL.sources.PILED));      // (step HF5, F342) a sheet that shows fewer rows than its source holds is never kept in its place: no Save, and no working out again, takes rows out in silence
    var X = PORTAL.cells, S = PORTAL.sources, sh = sheet && X ? X.sheet(sheet) : null, say = (o && o.said) || function () {}, g = [], at = [], W = { w: 0 }, w = 0, n = sh && !cells ? X.rows(sh) : 0, hi = 0, named = [], skip = [], first = !!pgBorn[id], moved = null, hold = true, adds1 = null;
    if (sh && !cells && o && typeof o.count === "boolean" && !sh.all === o.count) { sh = Object.assign({}, sh); if (o.count) sh.all = 1; else delete sh.all; }      // (step R-Twice) "Leave them out" or "Count them" pressed: what was pressed holds before anything is asked of the rows
    if (n > 1 && X.values(sh).total) n--;      // the total row is no row of the words (`pgBeside` keeps it)
    if (sh && !cells && o && o.far) { sh = X.roomed(sh); n = X.rows(sh) - (X.values(sh).total ? 1 : 0); }      // (step FN2) worked out anew by itself: an answer that is longer now gets its rows
    var word = sh && !cells && old.source && old.source.whole ? pgAsIs : pgWord;
    // a formula's cell keeps the word it came with while its answer means the same ("2026-02-01" for 1 Feb 2026, a last digit): a heading or a grouping's name is found again by its word (step WB1)
    var sameWords = function (q, a, b) {
      var T = X.rules, of = function (w) { return T.tdate(w) || T.tnum(w); }; (X.more(sh, a, b - 1, word).fm || []).forEach(function (f) {
        var w1 = q[f[0] - a][f[1]], w0 = X.cell(sh, f[0], f[1]).t, x, y; if (!w0 || w0 === w1) return; x = of(w1); y = x && of(w0); if (y && Math.abs(x.v - y.v) <= 1e-9 * Math.max(1, Math.abs(y.v))) q[f[0] - a][f[1]] = w0; });
    };
    // a run of rows tidied into `out`: trimmed, an empty row left out (`from`: the sheet's row of the first), how wide the widest is
    var tidy = function (rows, from, out, places, wide) { for (var i = 0; i < rows.length; i++) { var r = rows[i], any = false; for (var j = 0; j < r.length; j++) { r[j] = word(r[j]); if (r[j]) { any = true; if (j >= wide.w) wide.w = j + 1; } } if (any) { out.push(r); if (places) places.push(from + i); } } };
    var cut = function (rows, wide) { rows.forEach(function (r) { if (r.length > wide.w) r.length = wide.w; while (r.length < wide.w) r.push(""); }); };
    if (sh && !sh.own) sh.own = id;      // whose sheet it is: a formula never reads its own source as another (step FS2)
    // a save by hand (step WB1b): the sheets round it as another tab of the browser saved them are read first, so its formulas are worked out from them and what reads it is followed whole; one that
    // came to be read by its cells there, while rows were put in here without a note of them, cannot be said anew: refused as any copy that is behind
    var far = !!(o && o.far), before = far || first ? Promise.resolve([]) : pgNow(pgRound(id), true).then(function (l) { if (sh && !cells && !sh.rd && !X.has(sh) && pgByCells(id)) throw new Error(PG_BEHIND); return l; });
    var words = before.then(function () { return sh && !cells ? pgSlices(n, 2000, function (a, b) { var q; if (!PORTAL.formula.paced(12, function () { q = X.said(sh, a, b - 1); if (word === pgAsIs && X.has(sh)) sameWords(q, a, b); })) return false; tidy(q, a, g, at, W); }, function (f) { say("words", f); }).then(function () { cut(g, W); w = W.w; })
      : Promise.resolve().then(function () { g = pgTidy(cells); w = g.length ? g[0].length : 0; }); });
    return words.then(function () {
      if (g.length < 2) throw new Error("Write a first row with the names of the columns, then a row per line.");
      // which row is the headings is known since they were first read, and told (step SV1): the same row whatever is empty in it. At the first save of a sheet started empty it is the sheet's first row, a title over a table apart
      var typed0 = Array.isArray(old.typed) && old.typed.length > 1, h0 = S.headAt(old), was0 = typed0 ? old.typed[h0] : old.cols.map(function (k) { return old.labels[k]; });
      hi = o && o.head >= 0 ? o.head : first ? S.headFirst(g) : S.headRow(was0, h0, g); if (hi < 0) return null; var holds = new Array(w), H0 = S.labelled(was0), have = {}; old.cols.forEach(function (k) { have[old.labels[k]] = 1; });
      if (g[hi].every(Boolean)) return null;
      return pgSlices(g.length, 20000, function (a, b) { for (var i = Math.max(a, hi + 1); i < b; i++) for (var j = 0; j < w; j++) if (g[i][j]) holds[j] = 1; }).then(function () {
        // a column with no heading: one the record has a name for keeps it, one that holds something is given a name, one that holds nothing is none of the table
        var at0 = function (c) { return sh && !cells ? X.colId(sh, c) : c; }, L = S.headless(g, hi, { word: PORTAL.shell.lang.t("Column"), holds: function (c) { return !!holds[c]; }, known: function (c) { var i = at0(c); return i < was0.length && !was0[i] && have[H0[i]] ? H0[i] : ""; } });
        // (step R-Read-1) a column of another table of the sheet is none of this one's: it gets no name here
        var T9 = ((old.source || {}).table || {}).c, beside = function (c) { for (var k = c, i; T9 && k >= 0; k--) { i = at0(k); if (i < was0.length) return i < T9[0] || i > T9[1]; } return false; };
        L.forEach(function (x) { if (x.out) { skip.push(x.c); return; } if (beside(x.c)) return; g[hi][x.c] = x.name; named.push(x.name); if (sh && !cells) sh = X.act(sh, { k: "put", at: [at[hi], x.c], t: x.name }); });
      });
    }).then(function () {
      // what this save changed of a file's source, counted by the one rule and added to what was changed before (step DA4c1): values
      // kept with the record; the table as it stood is written out as cells in slices too
      var file = pgFile(id), typed1 = Array.isArray(old.typed) && old.typed.length > 1, free = file && (pgLegacy(old) || !!(old.source && old.source.free)), was = [], WW = { w: 0 };
      var done = function () { cut(was, WW); return { was: was, free: free, file: file && pgEditable(id).ok }; };
      // worked out again because a source its formulas read changed (step FS2): no change made by hand, and nothing to keep where no figure is another
      if (far) { var i = 0, t0 = old.typed || [], as = t0.length === g.length; return pgSlices(as ? g.length : 0, 5000, function (a, b) { for (i = a; as && i < b; i++) as = t0[i].length === g[i].length && t0[i].every(function (x, j) { return x === g[i][j]; }); }).then(function () {
        if (as) throw PG_SAME; if (!o.others) return null;
        // (steps DW1 and FN2) a cell an answer fills says what its formula says; an answer that is as long as it was no more puts rows under the table or takes some away: more than nobody asked for
        if (t0.length !== g.length) { if (((old.sheet || {}).fm || []).some(function (q) { return !q[3] && PORTAL.formula.wide(q[2]); })) moved = { by: {}, odd: true }; return null; } var l0 = S.laidOver(old.sheet), by1 = function (r, j) { var q = l0(r, j), y = q || !sh ? null : X.lies(sh, r, j); return q ? q[0] + "," + q[1] : y ? y.at[0] + "," + y.at[1] : r + "," + j; };
        // how many answers are other ones (step DW1; `others`, never `count`: that is whether the total rows are counted): a formula that asks today's date or for a figure by chance changes by itself and is no mend
        var N = 0, NL = [], R0 = S.rowsAt(old), CL = new Set(), FM = new Set(); ((old.sheet || {}).fm || []).forEach(function (q) { var a = q[0] + "," + q[1]; FM.add(a); if (/\b(TODAY|NOW|RAND|RANDBETWEEN|RANDARRAY)\s*\(/i.test(String(q[2]))) CL.add(a); }); moved = { by: {}, odd: false };
        return pgSlices(g.length, 5000, function (a, b) { for (var i2 = a; i2 < b; i2++) if (t0[i2] !== g[i2]) t0[i2].forEach(function (x, j) { if (x === g[i2][j]) return; var a = by1(R0 ? R0[i2] : i2, j); moved.by[j] = (moved.by[j] || 0) + 1; if (!FM.has(a)) moved.odd = true; if (CL.has(a)) return; N++; if (NL.length < FM_MOST && FM.has((R0 ? R0[i2] : i2) + "," + j)) NL.push([R0 ? R0[i2] : i2, j, x]); }); }).then(function () { o.others(N, NL); return null; }); }); }
      if (file ? !pgEditable(id).ok : !typed1) return null;      // what a typed one's save changed is counted for its earlier versions alone (step VS1)
      if (Array.isArray(old.typed) && old.typed.length > 1) return pgSlices(old.typed.length, 5000, function (a, b) { tidy(old.typed.slice(a, b).map(function (r) { return r.slice(); }), a, was, null, WW); }).then(done);
      if (!S.loaded(old)) return null;
      return pgSlices(old.rows.length + 1, 5000, function (a, b) { tidy(S.cells(old, { from: Math.max(0, a - 1), to: b - 1, head: a === 0 }), a, was, null, WW); }).then(done);
    }).then(function (E) {
      // how many rows read the same from the top and from the end, counted in slices, so the count of edits walks only what lies between
      if (!E) return null;
      // what a formula answers follows from what was typed and is no change of its own (step MN1): its cell counts only where the formula is another one
      var had = new Map(), ids = sh && !cells ? X.cols(sh) : 0, follows = !ids || !old.sheet || !Array.isArray(old.sheet.fm) ? null : function (i, c, j, d) { if (!had.size) old.sheet.fm.forEach(function (q) { had.set(q[0] + "|" + q[1], q[2]); }); var f = at[j] != null && d < ids ? X.cell(sh, at[j], d).fm : "", a0 = S.rowsAt(old); return S.sameFormula(had.get(i + "|" + c), f) || (at[j] != null && d < ids && X.raw(sh, at[j], d) === "" && (!E.was[i][c] || was1(a0 && a0.length === E.was.length ? a0[i] : i, c))); }, was1 = S.laidOver(old.sheet);
      var same = S.alike(E.was, g), nb = E.was.length - 1, na = g.length - 1, most = Math.max(0, Math.min(nb, na)), top = 0, end = 0, on = true;
      return pgSlices(most, 20000, function (a, b) { for (var i = a; on && i < b; i++) { if (same(i, i)) top++; else on = false; } }).then(function () {
        on = true; return pgSlices(most - top, 20000, function (a, b) { for (var i = a; on && i < b; i++) { if (same(nb - 1 - i, na - 1 - i)) end++; else on = false; } });
      }).then(function () { E.ed = S.edits(E.was, g, { top: top, end: end, follows: follows }); E.grew = top === nb;      // `grew`: every row it had stands where it stood, more came under them
        return pgDid(E.was, g, old, sh && !cells ? sh : null, at); }).then(function (did) { E.did = did; E.was = null; return E; });
    }).then(function (E) {
      var ed = E && E.file ? E.ed : null, name = ((old.source && old.source.file) || (old.title + ".csv")), parts = [], big = g.length * w > PG_BIG;
      var ways = sh && !cells ? g[0].map(function (x, j) { return X.readAs(sh, j); }) : null, line = function (r, n) { var t = ""; for (var j = 0; j < r.length; j++) t += (j ? ',"' : '"') + (n && coin && coin[j] ? IN.page.coined(r[j], X.cell(sh, at[n], j).nf, coin[j]) : n && ways && typeof ways[j] === "function" ? ways[j](r[j]) : r[j]).replace(/"/g, '""') + '"'; return t; };
      // a cell of money says its sign to the reader where its column holds two currencies (step R-Drawn-1, F502): each column's key by its heading as it stood, wherever it was moved
      var H2 = ways ? S.labelled(Array.isArray(old.typed) && old.typed.length ? old.typed[S.headAt(old)] : old.cols.map(function (k) { return old.labels[k]; })) : [], coin = !ways ? null : IN.page.coins(old, g[0].map(function (x, j) { var h = H2[X.colId(sh, j)]; return h ? old.cols.filter(function (k) { return old.labels[k] === h; })[0] || "" : ""; }), g); if (coin && !coin.some(Boolean)) coin = null;
      return pgSlices(g.length, 4000, function (a, b) { var t = []; for (var i = a; i < b; i++) t.push(line(g[i], i)); parts.push((a ? "\n" : "") + t.join("\n")); }, function (f) { say("file", f); }).then(function () {
        say("reading", 0);
        // read as typed figures are and put under the keys the charts use, in one job (`IN.retyped`): the record as it stood goes
        // along without its rows. A large sheet's text is read as a large file is: in parts, by the reading worker, which says how far it is
        var csv = name.replace(/\.[a-z0-9]+$/i, "") + ".csv", light = {};
        Object.keys(old).forEach(function (q) { if (q !== "rows" && q !== "dims" && q !== "typed" && q !== "sheet") light[q] = old[q]; }); light.face = IN.page.faces(old);      // (which way its names go: step KN1)
        // a heading typed anew in its place: the formulas of other sources that read the column follow it (step FS2; `went` of the reader), and so does the kind a person chose for it (step R-Filter-2)
        if (sh && !cells) { var H = S.labelled(Array.isArray(old.typed) && old.typed.length ? old.typed[S.headAt(old)] : old.cols.map(function (k) { return old.labels[k]; })), H1 = S.labelled(g[Math.max(0, hi)]); Object.assign(light, IN.page.went(old, H, H1, function (j) { return X.colId(sh, j); }));
          // (step R-Read-1) each table of the sheet is told where it stands now: a row or a column put in or taken out moves it, a heading typed anew does not
          if (old.source && old.source.tables) { var CN = new Map(); for (var c9 = 0; c9 < X.cols(sh); c9++) CN.set(X.colId(sh, c9), c9); light.source = Object.assign({}, old.source, { tables: IN.page.tabled(old.source.tables, function (r) { return X.rowNow(sh, r); }, function (c) { return CN.has(c) ? CN.get(c) : -1; }) }); } }
        var map = { old: light }; if (old.month) map.month = (light.moved || {})[old.month] || old.labels[old.month]; if (hi >= 0) map.head = hi; if (skip.length) map.skip = skip; if (sh && !cells && X.merges(sh).length) map.mg = { l: X.merges(sh), at: at };      // (step FF2) what is merged on the sheet counts for the rows it covers, as the reader has it of a file
        if (sh && !cells && at.length && at[at.length - 1] !== at.length - 1) map.at = at;      // (step R-Read-1) where its empty rows stood, which part one table of the sheet from another
        if (o && typeof o.count === "boolean" ? o.count : old.counted === 1) map.count = true; if (sh && !cells) { var ads = !sh.lead ? X.addsSaid(sh) : Array.isArray((old.source || {}).adds) ? X.addsSaid(sh) || [] : null; if (ads) { ads = new Set(ads); adds1 = map.adds = []; at.forEach(function (r, i) { if (ads.has(r)) adds1.push(i); }); } }      // (step R-Twice) the rows that add up those over them by their formulas alone, which no word tells the reader; the list is of these very rows, so it is made with them, whoever asked for them
        // the title and total rows, as the reader has them: counted or not (step NE1: said after a first save, where the choice stands)
        // the kinds a person chose go along in `old`, each led to the heading its column has now by the reader (`pgKept`); here is only what the sheet itself says, by the headings as the reader names them (step R-Filter-2)
        // how a column is written says how it is read (step TE3b): under Text it names things, whatever digits it holds; a duration, a fraction and a power of ten are figures
        for (var j1 = 0; ways && j1 < w; j1++) if (ways[j1] === "text") (map.kinds = map.kinds || {})[H1[j1]] = "dim";
        // worked out again by itself, a figure stays a figure, however many of its cells say "Not found" now: the charts drawn from it keep their measure (step FS2)
        if (far) map.kinds = (old.sums || []).concat(old.avg || []).reduce(function (m, k) { m[(light.moved || {})[k] || old.labels[k]] = (IN.page.bare(old).avg || []).indexOf(k) >= 0 ? "avg" : "sum"; return m; }, {});
        if (!big) return IN.retyped(csv, new TextEncoder().encode(parts.join("")), map);
        return pgHearing(pgHeard(say), function () { return IN.retyped(csv, new Blob(parts, { type: "text/csv" }), map); });      // from its first byte to its last row (step HF8): the line never stands still at one word while the reader works
      }).then(function (al) {
        parts = null; say("keeping", 0);
        var d = al.data, src9 = d.source || {}, cur = d.source && d.source.currency, un = d.source && d.source.under; d.title = old.title; d.typed = g; d.source = { file: name, rows: d.rows.length }; if (cur) d.source.currency = cur; if (un) d.source.under = un; ["table", "tables", "again"].forEach(function (x) { if (src9[x]) d.source[x] = src9[x]; }); if (adds1) d.source.adds = adds1; if (sh && !cells && old.source && old.source.named) d.source.named = Math.min(old.source.named, X.adds(sh).held.length);      // the money a heading names (step NE1: a save let it go)
        if (pgBorn[id]) brFilters(d, al.notes); if (hi >= 0 && IN.page.namesAt(g.slice(0, 25)) !== hi) d.source.head = hi;      // said only where the reader would find another (step SV1)
        if (old.source && old.source.sheet) d.source.sheet = old.source.sheet;      // the file's own name of its sheet, by which the next file finds it, whatever the tab is called (step MN1)
        if (old.source && old.source.loaded) d.source.loaded = old.source.loaded;      // figures changed are no newer file
        if (old.source && old.source.line) d.source.line = old.source.line;      // the line its file was read by, for the next file (step HF3)
        if (E && E.free) d.source.free = true;      // a small table typed over before step OE1 stays the reader's to change, however it grows
        // how the file writes a column's figures stays with it where the cells say nothing else (a per cent stands in its cells, "12.5%")
        if (old.source && old.source.whole && old.forms) d.sums.forEach(function (k) { var f = old.forms[k], n = (d.forms || {})[k]; if (f && !(d.mixed || {})[k] && (n ? n.k === f.k : f.k !== "pct")) (d.forms = d.forms || {})[k] = f; });
        if (old.source && old.source.whole && sh && !cells) { d.source.whole = true; if (old.source.wear) d.source.wear = old.source.wear; }      // a file's sheet that stands as it does in its file stays so, saved by hand (step WB1): every row of it is in `typed`, at its place
        if (old.source && old.source.fm) d.source.fm = far || !old.source.fm.was || !(E && E.did && (E.did.moved || E.did.cells || E.did.in.rows || E.did.in.cols || E.did.out.rows || E.did.out.cols)) ? old.source.fm : Object.assign({}, old.source.fm, { was: undefined, other: undefined });      // (step FM2: once figures are changed here they are no longer the file's to compare)
             // what came in with the file's formulas stays what the file brought (step MS1b: About's line, a column's reason on a kept figure's hover)
        if (ed) { d.source.edits = S.editsKept(old, d, ed); ["fresh", "missing"].forEach(function (k) { var l = ((old.source || {})[k] || []).filter(function (x) { return d.cols.indexOf(x) >= 0; }); if (l.length) d.source[k] = l; }); }      // with its cells a column; which came with the newest file (step DC2)
        if (far) { var hd1 = d.source.head, nm1 = d.source.named; d.source = Object.assign({}, old.source, { rows: d.rows.length }); [["adds", adds1], ["named", nm1]].forEach(function (q) { if (q[1]) d.source[q[0]] = q[1]; else delete d.source[q[0]]; });      // (what is said of the older rows goes with them: step R-Twice)
          if (hd1 != null) d.source.head = hd1; else if (d.source.head !== hi) delete d.source.head; if (o.file && d.source.fm && o.file().other) d.source.fm = Object.assign({}, d.source.fm, o.file()); if (un) d.source.under = un; else delete d.source.under; ["table", "tables", "again"].forEach(function (x) { if (src9[x]) d.source[x] = src9[x]; else delete d.source[x]; }); }
        // (step WB1b) the sheet's shape, for what reads its cells (PORTAL.sources.shapeOf): a new mark at a Save that put in, took out or moved rows or columns, else the one it had
        var sp0 = S.shapeOf(old), dd = E && E.did, went = far || first || !sh ? 0 : X.shifts(sh);
        delete d.sheet; var rd = sh ? S.readsOf(X.reaches(sh), g[Math.max(0, hi)], d, id, pagesData, old.reads) : []; if (rd.length) d.reads = rd;      // which columns of other sources it reads, kept with its head (step FS2)
        if (o && o.look) { S.perLaid(d, S.look.clean(o.look(d))); }      // (step TE2d) the look as the sheet stood: which columns show, in which order, how wide
        // the sheet's formulas, looks, widths and heights, where it holds any (step DA4a2), as short lists read in slices (step DA4a3)
        return pgBeside(sh, cells ? null : at, !!d.source.whole).then(function (k) {
          if (k) d.sheet = k; var fl = S.fillsKept(d); if (fl) d.built = Object.assign({}, d.built, { fills: fl }); else if (d.built && d.built.fills) { d.built = Object.assign({}, d.built); delete d.built.fills; }      // (step FN2) how large each answer is and a short count of its words, for a source an older app saves in between
          fmRuled(d); IN.page.shown(d, g, S.headAt(d), k, old);      // a grouping's names are what its cells show, where its column goes that way (step KN1): read off the sheet as it is kept
          // a sheet that keeps no row empty (typed here, read by nobody by its cells) leaves its empty rows out, and cells may come with no sheet at all: there what the save counted for its versions says too whether rows stand elsewhere
          if (!far && !first && !(sh && (sh.rd || X.has(sh) || d.source.whole || S.rowsAt(d)))) { if (dd && (dd["in"].cols > 0 || dd.out.cols > 0)) went |= 2; if ((dd && !E.grew && (dd["in"].rows > 0 || dd.out.rows > 0 || dd.moved > 0)) || S.rowsAt(old)) went |= 1; }
          var sp1 = S.shapeNext(sp0, went, tbNew() + tbNew()); if (sp1) d.source.shape = sp1; else delete d.source.shape; if (sp1 && sp1 === sp0 && old.source && old.source.past) d.source.past = old.source.past; else delete d.source.past;
          if (sp1 && sp1 === sp0 && old.source && old.source.told) d.source.told = old.source.told; else delete d.source.told;
          // (step WB1b) rows or columns moved that others read by their cells: the save and their formulas said anew are one moment of the source (`pgOne`), so an earlier version is never the sheet of then under the formulas of now
          // (step DW1, decision 10126) a working out anew nobody asked for is kept only where what changed is what its formulas say now: else the source keeps what it had, and it is said (`fmSaid`)
          var held = !moved ? Promise.resolve(true) : moved.odd ? Promise.resolve(false) : pgSlices(d.cols.length, 1, function (a) { if (hold && !S.anewHolds(old, d, d.cols[a], moved.by, g[Math.max(0, hi)])) hold = false; }).then(function () { return hold && S.anewHolds(old, d); });
          return held.then(function (ok) { if (!ok && !o.file) throw PG_KEEPS; var both = function () { return pgSave(id, d, far ? (o.mend ? (o.file ? FM_CAME : FM_MADE) + old.title : "") : "Figures changed: " + old.title, false, far ? null : { saved: true, edits: E && E.did }, old).then(function () { return far || !sh ? null : farMoved(id, sh, sp0, (old.source || {}).past); }); };
          // a save from a window that has not read another window's save is refused in one sentence, nothing is written, and what was typed stays in sight (the coordinator, 24 and
          // 25 December 2026; `old`: the copy it was made from, asked in the store's own transaction, `pgSave`)
          return (!far && sh && X.moved(sh) && S.readBy(id, pagesData).length ? pgOne(2, both) : both()).then(function () {
            try { if (far) farShow(id); else pgFresh(id, !!S.idOf(location.hash)); } catch (e) {}      // the one rule after a save (step DA3p2c): what shows is drawn again; the source's own page draws itself
            return { rows: d.rows.length, named: named, gone: al.gone, fresh: al.fresh, edits: ed, did: ed && E.did && (E.did.moved || E.did.cells || E.did.in.rows || E.did.in.cols || E.did.out.rows || E.did.out.cols) ? PORTAL.versions.said(PORTAL.versions.made("", null, d, { saved: true, edits: E.did })) : null, notes: al.notes };
          }, function (e) { if (e && e.message === PG_BEHIND) throw e; return keptWhy(e).then(function (why) { throw new Error(why + " Nothing was changed."); }); }); });
        });
      });
    });
  }
  // A newer file: its columns are put under the keys the page's KPIs know (the same name and kind is the same column), so every
  // KPI, tab and layout built on the page stays. Replace or Add, by the one fixed rule of ingest.js.
  function pgRefresh(id0, way) {
    var id = pgBase(id0); if (!pagesData[id] && tbHas(id)) id0 = id = tbIds(id)[0];      // asked by the source's own id (its folder, its drive: step MS1a): its first tab stands for it
    if (!pagesData[id] || !IN || !IN.page) return;
    // the file is chosen at once (the click's own moment); it is aligned to the source's rows once they are in (step DA3p2b); its folder
    // and its drive are the source's, whatever its tabs (step MS1a)
    srcBring(tbSrc(id), way, ".html,.htm,.json,.csv,.xlsx,.xlsm,.txt,.tsv,.tab", function (f) { Promise.resolve(pgThen(id, function () { pgNewer(id0, id, f); })).then(null, function (e) { pgFail(e); }); });
  }
  // A newer file meets every tab of the source (step MS1a, decisions 9621 to 9626): one plan for the whole file (PORTAL.sources.tabs.plan), a
  // tab refreshed by its sheet's name, a renamed sheet asked, a new sheet offered (never added in silence), a tab whose sheet is gone kept
  // with its last rows; kept whole or not at all (`tbKeepAll`). A source of one tab whose file has one table gets the card as it was, word
  // for word. `tbMeet` reads and plans for the card and for a watched folder alike: read(map) -> the file's sheets (PORTAL.ingest.sheets)
  // `heads` (step HF3): which line holds the names, { a sheet's name ("" a file with none): its place }, as the reader pressed it; the line each tab keeps goes along (`source.line`), so a file two lines of which may hold them is read as the last one was
  function tbMeet(sid, read, heads) {
    var S = PORTAL.sources, list = tbTabs(sid), one = list.length === 1;
    var T = list.map(function (t) { var d = pagesData[t.id]; return { id: t.id, name: t.name, sheet: String((d.source || {}).sheet || ""), heads: (d.cols || []).map(function (k) { return d.labels[k]; }), d: d }; });
    var mapOf = function (d) { var f = {}; (d.sums || []).forEach(function (k) { f[String(d.labels[k]).toLowerCase()] = (IN.page.bare(d).avg || []).indexOf(k) >= 0 ? "avg" : "sum"; }); return Object.assign({ figs: f, names: S.names(d), bides: IN.page.bides(d), line: (d.source || {}).line }, d.kinds ? { kinds: d.kinds } : null); };      // the reader's own choices, and what charts use as a figure (step SV1)
    var by = {}; T.forEach(function (t) { if (t.sheet || t.name) by[t.sheet || t.name] = mapOf(t.d); });
    var go = function (again) {
      if (heads) Object.keys(heads).forEach(function (k) { by[k] = Object.assign({}, one ? mapOf(T[0].d) : by[k], { head: heads[k] }); });
      return read(one && !heads ? mapOf(T[0].d) : Object.keys(by).length ? { by: by } : undefined).then(function (all) {
        var sheets = all.map(function (o) { return { sheet: String(o.sheet || ""), heads: o.data ? o.data.cols.map(function (k) { return o.data.labels[k]; }) : null, pivot: !!(o.pivot && o.pivot.alone) }; }), plan = TB.plan(T, sheets), B = {}; T.forEach(function (t) { B[t.id] = t; });
        // a tab that meets a sheet of another name was read without its own column kinds: the file is read once more with them
        var miss = one || again ? [] : plan.same.concat(plan.asked).filter(function (m) { var t = B[m.id]; return t.d.kinds && !by[sheets[m.at].sheet]; });
        if (miss.length) { miss.forEach(function (m) { by[sheets[m.at].sheet] = mapOf(B[m.id].d); }); return go(true); }
        var part = function (m, asked) { var t = B[m.id], got = all[m.at]; return { t: t, at: m.at, got: got, al: IN.page.align(t.d, got.data, false, got.notes), asked: asked, first: !!m.first, on: true, add: false }; };
        return { T: T, all: all, sheets: sheets, plan: plan, said: TB.planSaid(plan, T, sheets), good: all.filter(function (o) { return o.data; }).length,
          parts: plan.same.map(function (m) { return part(m, false); }).concat(plan.asked.map(function (m) { return part(m, true); })), fresh: plan.fresh.map(function (i) { return { at: i, o: all[i], on: false }; }) };
      });
    };
    return go(false);
  }
  // what the rows of a newer file come to where a column of theirs is another kind than the source's, and which of their cells cannot be counted, said before anything is added (step DW1, the point F590; the rules `meet` and
  // `unread` of templates/ingest.js). `nw` the file as it is aligned -> { turned: [the names of the columns that meet as another kind], how: a sentence each, unread: a sentence a column }
  // what a newer file changes of a column that stands, by hand and from a folder, put in the place of the data or added (step RD1): days the source has the wrong way round (`swapped`), a second currency or unit (`units`: the
  // window by hand says that itself)
  function newSaid(old, nw, units) {
    var S = PORTAL.sources, l = IN.page.swapped(old, nw).map(function (x) { return x.label + ": its days are read with the day first now. " + S.dayWords(x.now) + " stood here as " + S.dayWords(x.was) + "."; });
    var mx = units ? Object.keys(nw.mixed || {}).filter(function (k) { return !(old.mixed || {})[k]; }).map(function (k) { return nw.labels[k]; }) : []; return mx.length ? l.concat("More than one unit, so not added up: " + mx.join(", ") + ".") : l;
  }
  // the names of a source come right with a newer file (step FF1, F538): by the line `x` (the reader's `notes.names`, or one of its `others`) which column is which and that what was arranged stays, else which columns this file has no
  // more. `turnsSaid`: of every line, said where a folder asks, so it is known before one is pressed
  function turnSaid(old, x) {
    if (!x) return []; var w = "With the names in " + (x.row ? "row " : "line ") + x.line, P = x.places, has = x.names.map(function (t) { return t.toLowerCase(); }), gone = P ? [] : old.cols.map(function (k) { return String(old.labels[k]); }).filter(function (t) { return has.indexOf(t.toLowerCase()) < 0; });
    return P ? [w + ": " + P.slice(0, 8).map(function (q) { return q[2] + " → " + q[1]; }).join(", ") + (P.length > 8 ? ", …" : "") + ". What was arranged on these columns stays."]
      : gone.length ? [w + " this file no longer has: " + gone.slice(0, 8).join(", ") + (gone.length > 8 ? ", …" : "") + ". A KPI that uses " + (gone.length === 1 ? "it" : "one of them") + " says so in its tile."] : [];
  }
  function turnsSaid(old, q) { return [q].concat(q.others).sort(function (a, b) { return a.at - b.at; }).reduce(function (l, x) { return l.concat(turnSaid(old, x)); }, []); }
  function addSaid(old, nw) {
    var W = { dim: "names", sum: "figures", month: "dates" }, C = { dim: "each cell of it is kept under its name", sum: "each figure of it is counted", month: "each date of it is counted" }, num = function (n) { return n.toLocaleString("en-US"); }, m = IN.page.meet(old, nw), kd = function (d, k) { return k === "month" ? "month" : d.sums.indexOf(k) >= 0 ? "sum" : "dim"; }, low = function (t) { return String(t).toLowerCase(); };
    return { turned: m.turned.map(function (k) { return low(m.data.labels[k]); }),
      how: [].concat.apply([], m.turned.map(function (k) { var n = nw.cols.filter(function (q) { return old.cols.indexOf(q) < 0 && low(nw.labels[q]) === low(m.data.labels[k]); })[0], a = kd(old, k); return [m.data.labels[k] + " holds " + W[a] + " here and " + W[n ? kd(nw, n) : "dim"] + " in this file. Added to the data, " + C[a] + ".", a === "dim" && n && kd(nw, n) === "sum" ? (function (c) { return c === 1 ? "1 figure is kept as a name. To add it up: Column kinds, Figure, added up." : num(c) + " figures are kept as names. To add them up: Column kinds, Figure, added up."; })(nw.rows.filter(function (r) { return r[nw.cols.indexOf(n)] !== null; }).length) : "", "In the place of the data, a KPI that uses " + m.data.labels[k] + " says so in its tile."].filter(Boolean); })),
      unread: (((old.source || {}).table || {}).c && Array.isArray(old.typed) ? ["Added to the data, the sheet holds this table alone from then on. The other table stays in Earlier versions, and in the sheet with Replace."] : []).concat(IN.page.unread(old, nw).map(function (x) { return x.label + ": " + num(x.n) + (x.n === 1 ? " cell holds" : " cells hold") + (x.kind === "month" ? " no date" : " no figure") + ", so " + (x.n === 1 ? "it is" : "they are") + " kept and not counted" + (x.words.length ? ": " + x.words.map(function (t) { return "\u201c" + (t.length > 18 ? t.slice(0, 17) + "\u2026" : t).replace(/[\u201c\u201d]/g, "'") + "\u201d"; }).join(", ") : "") + "."; })) };
  }
  // every refreshed tab kept, then each new tab; where one cannot be kept, the tabs added are taken out and those written are put back as
  // they were, so a source is never half of one file and half of another (decision 9620). pairs [{ id, d }], fresh [{ d, name, file }]
  function tbKeepAll(sid, pairs, fresh) {
    var olds = {}, done = [], made = [], S = PORTAL.sources;
    return pgOne(pairs.length, function () { return pairs.reduce(function (q, x) { return q.then(function () { olds[x.id] = pagesData[x.id]; return pgSave(x.id, x.d, "", true).then(function () { done.push(x.id); }); }); }, Promise.resolve()); })
      .then(function () { return (fresh || []).reduce(function (q, x) { return q.then(function () { return tbAdd(sid, x.d, { name: x.name, file: x.file, id: x.id }); }).then(function (nid) { made.push(nid); }); }, Promise.resolve()); })
      .then(function () { return made; }, function (e) {
        made.forEach(function (nid) { pgRemove(nid, true); });
        return done.reduce(function (q, id) { return q.then(function () { return pgSave(id, olds[id], ""); }).then(null, function () {}); }, Promise.resolve()).then(function () { throw e; });
      });
  }
  // what the list says once a file was used: a tab that met a renamed sheet takes its name (one the reader typed here stays), a tab whose
  // sheet the file no longer holds says since when, one that is found again says it no longer
  function tbAfter(sid, M, parts, when) {
    var l = pgList(), met = {}; parts.forEach(function (x) { met[x.t.id] = 1; if (x.asked && x.t.name && x.t.name.toLowerCase() === x.t.sheet.toLowerCase()) { var r = TB.rename(l, x.t.id, x.got.sheet); if (r.list) l = r.list; } });
    l = TB.gone(l, sid, M.T.filter(function (t) { return !met[t.id]; }).map(function (t) { return t.id; }), when); tbPut(l);
  }
  function pgNewer(id0, id, f, heads) {
    var S = PORTAL.sources, sid = tbSrc(id), tabs = tbTabs(sid); if (!tabs.length || !pagesData[tabs[0].id]) return;
    var left = []; Promise.all(tabs.map(function (t) { return pgThen(t.id, function () {}); }).concat(IN.unsaved ? IN.unsaved.heads().then(function (l) { left = l.filter(function (x) { return !x.head.fresh && tabs.some(function (t) { return t.id === x.id || (x.live && x.id.indexOf(t.id + "~") === 0); }); }); }) : [])).then(function () {
      (heads ? function (f, go) { go(); } : heavy)(f, function () { tbMeet(sid, function (map) { return reading(f, function () { return PORTAL.sources.sheets(f.name, f, map); }); }, heads).then(function (M) {
        var one = M.T.length === 1 && !tbEntry(sid).tabs, src = tbEntry(sid), title = one ? M.T[0].d.title : String(src.title), how = [], sheetOf = function (o) { return o.sheet || f.name; };
        function row(k, v) { return el("div", { class: "up-row" }, [el("small", { text: k }), el("b", { text: v })]); }
        function tick(it, words, k) { k = k || "on"; var b = el("button", { type: "button", class: "sh-tick" + (it[k] ? " on" : ""), role: "checkbox", "aria-checked": it[k] ? "true" : "false", "aria-label": words, title: words }, [icon(["M5 12.5l4.5 4.5L19 7.5"])]); b.addEventListener("click", function () { it[k] = !it[k]; b.classList.toggle("on", it[k]); b.setAttribute("aria-checked", it[k] ? "true" : "false"); if (it.then) it.then(); }); return b; }
        if (!M.parts.length) { card("This file cannot be used", [el("p", { text: f.name }), el("p", { class: "up-err", text: "No sheet of this file is a tab of " + title + ": none has a tab's name, and none has a tab's columns." }), el("p", { text: "Nothing was changed." })]); return; }
        var win = null, lines = function (x) { var q = x.got.notes && x.got.notes.names, un = x.got.notes ? brAgain(x.got.notes.out).concat(brNotes(x.got.notes)).map(function (t) { return el("p", { class: "up-names", text: t }); }) : []; return !q ? un : un.concat(q.others ? [brNames(q, function (at) { var h = Object.assign({}, heads); h[x.got.sheet || ""] = at; win.close(); pgNewer(id0, id, f, h); })] : brLines(x.got.notes).map(function (t) { return el("p", { class: "up-names", text: t }); })); };      // which line holds the names, said or asked (step HF3)
        var body = [el("p", { text: f.name })], cols = function (x) { var out = [], J = addSaid(x.t.d, x.al.data), one = function (t) { return J.turned.indexOf(String(t).toLowerCase()) < 0; }, gone = x.al.gone.filter(one), fresh = x.al.fresh.filter(one); out = out.concat(x.al.data.placed ? turnSaid(x.t.d, x.got.notes.names) : [], newSaid(x.t.d, x.al.data), J.how, J.unread); if (gone.length) out.push("No longer in the file: " + gone.join(", ") + ". A KPI that uses " + (gone.length === 1 ? "it" : "one of them") + " says so in its tile."); if (fresh.length) out.push("New in this file: " + fresh.join(", ") + "."); var mx = Object.keys(x.al.data.mixed || {}).map(function (k) { return x.al.data.labels[k]; }); if (mx.length) out.push("More than one unit, so not added up: " + mx.join(", ") + "."); return out; };
        var lose = function (x) { var l = srcLoses(x.t.id, S.lost(x.t.d, x.al.data)); return l.length ? losesSaid(l, x.t.id) : null; }, l0;      // a chart that would stand without its figures, by its name (point D80)
        if (one) {
          var x0 = M.parts[0], old = x0.t.d, d = x0.al.data;
          body.push(el("div", { class: "up-rows" }, [row("Rows now", old.rows.length.toLocaleString("en-US")), row("Rows in this file", d.rows.length.toLocaleString("en-US")), row("Columns kept", String(d.cols.length - x0.al.fresh.length + addSaid(old, d).turned.length) + " of " + old.cols.length)])); body = body.concat(lines(x0));
          if (M.good > 1 && x0.got.of) how.push((x0.got.of === "page" ? "This page has " + M.good + " tables" : "This file has " + M.good + " lists") + ". Taken: " + x0.got.sheet + ".");
          else if (M.good > 1) how.push("This workbook has " + M.good + " sheets with a table. " + (x0.first ? "The first was taken: " : "The sheet of the same name was taken: ") + x0.got.sheet + ".");
          if ((l0 = lose(x0))) { l0.id = "upload-loses"; body.push(l0); } how = how.concat(cols(x0)); if (!x0.al.gone.length && !x0.al.fresh.length && !x0.al.data.placed) how.push("The columns are the same as before.");
        } else {
          // a line a tab: its rows now and in this file, its columns kept; what changed of its columns under it; a renamed sheet asked
          body.push(el("div", { class: "up-tabs", id: "upload-tabs", role: "group", "aria-label": "The tabs of " + title }, M.parts.map(function (x) {
            var old = x.t.d, d = x.al.data, kept = d.cols.length - x.al.fresh.length + addSaid(old, d).turned.length, same = !x.al.gone.length && !x.al.fresh.length;
            var q = M.said.asked.filter(function (a) { return a.id === x.t.id; })[0], more = null;
            if (x.asked) { more = el("div", { class: "up-tab-q", hidden: "" }, [tick(x, "Add " + sheetOf(x.got) + " as a new tab", "add"), el("small", { text: "Add " + sheetOf(x.got) + " as a new tab instead" })]); x.then = function () { more.hidden = x.on; }; }
            return el("div", { class: "up-tab" + (x.asked ? " asked" : ""), "data-tab": x.t.id }, [x.asked ? tick(x, "The sheet " + sheetOf(x.got) + " is the tab " + x.t.name) : null, el("div", { class: "up-tab-t" }, [el("b", { translate: "no", text: x.t.name }),
              el("small", { text: old.rows.length.toLocaleString("en-US") + (old.rows.length === 1 ? " row" : " rows") + " now · " + d.rows.length.toLocaleString("en-US") + " in this file · " + (same ? "the columns are the same" : kept + " of " + old.cols.length + " columns kept") })]
              .concat(q ? [el("small", { class: "up-tab-ask", text: q.said }), more] : []).concat(lines(x)).concat(cols(x).map(function (t) { return el("small", { text: t }); })).concat(lose(x) || []).concat(S.edited(old) ? [el("small", { class: "up-tab-ed", text: S.editedSaid(S.edited(old)) })] : []))]);
          })));
          if (M.said.gone) how.push(M.said.gone); if (M.all[0] && !M.parts.some(function (x) { return x.at === 0; })) how = how.concat(outSaid(IN.page.left([], { notes: { values: (M.all[0].notes || {}).values } })));      // what a file holds beside its lists is told with its first one: here where that is no tab
        }
        if (M.parts.some(function (x) { return S.daysCome(x.t.d, x.al.data); })) how.push("Its dates come with their days now; charts still count by month.");
        // the sheets that are no tab yet: offered, each with its tick, not ticked (decision 9618: never added in silence)
        var offers = M.fresh.length ? el("div", { class: "up-tabs up-fresh", id: "upload-fresh", role: "group", "aria-label": "Sheets that are no tab yet" }, [el("p", { class: "up-fresh-t", text: M.said.fresh })].concat(M.fresh.map(function (x) {
          return el("div", { class: "up-tab", "data-sheet": String(x.at) }, [tick(x, "Add " + sheetOf(x.o) + " as a tab"), el("div", { class: "up-tab-t" }, [el("b", { translate: "no", text: sheetOf(x.o) }), el("small", { text: x.o.notes.rows.toLocaleString("en-US") + (x.o.notes.rows === 1 ? " row" : " rows") })])]); }))) : null;
        var ed = M.parts.reduce(function (n, x) { return n + S.edited(x.t.d); }, 0), when = new Date().toISOString();
        var keep = function (add) {
          if (add && cutNow) return Promise.reject(new Error(S.PILED_ADD));
          var used = M.parts.filter(function (x) { return x.on; }), extra = M.fresh.filter(function (x) { return x.on; }).map(function (x) { return x.o; }).concat(M.parts.filter(function (x) { return x.asked && !x.on && x.add; }).map(function (x) { return x.got; }));
          if (tbTabs(sid).length + extra.length > TB.MAX) return Promise.reject(new Error("tabs"));
          var turned = "", fms = { n: 0, kept: 0 }, count = function (q) { if (q) { fms.n += q.n; fms.kept += q.kept; } };      // the file's formulas come alive with each tab it refreshes and each it adds (step MS1b)
          // the file's sheets at once (step WB1b, `pgFormulasFile`): a formula of one sheet reads another's tab, one that stands, one refreshed or one added now (its id made first)
          var now = {}, ids = extra.map(function () { return tbNew(); }); used.forEach(function (x) { now[x.t.id] = add ? IN.page.add(x.t.d, x.al.data) : x.al.data; });
          count(pgFormulasFile(sid, used.map(function (x) { return { id: x.t.id, d: now[x.t.id], got: x.got, old: x.t.d, fresh: x.al.data.rows.length }; }), extra.map(function (o, i) { return { id: ids[i], o: o }; }), add)); used.forEach(function (x) { turned = turned || S.tongueSaid(x.t.d, now[x.t.id]); });
          return tbKeepAll(sid, used.map(function (x) { return { id: x.t.id, d: now[x.t.id] }; }), extra.map(function (o, i) { return { d: o.data, name: sheetOf(o).replace(/\.[a-z0-9]{1,5}$/i, ""), file: f.name + " · " + sheetOf(o), id: ids[i] }; })).then(function (made) {
            var said1 = sayAll([fms.n ? S.formulasSaid(fms) : "", turned, S.macros(f.name)]); if (said1) setTimeout(function () { say(said1); }, 600);      // said once the page stands again
            tbAfter(tbSrc(id), M, used, when); tbFresh(id); wrote((add ? "Newer file added: " : "Newer file loaded: ") + f.name + (made.length ? ", " + made.length + (made.length === 1 ? " tab added" : " tabs added") : ""), "page-" + id);
          });
        };
        var failed = function (shut, e) { shut(); if (e && e.message === "tabs") card("The data could not be kept", [el("p", { text: "A data source holds up to " + TB.MAX + " tabs. Nothing was changed." })]); else pgFail(e); };
        body.push(el("p", { text: "Every KPI, tab and layout of the page stays. The file is read on this device and kept in this browser only." }), ed ? el("p", { class: "up-q", id: "upload-edited", text: S.editedSaid(ed) }) : ask(IN.page.adds));
        if (left.length) how.unshift("It has changes that are not saved. Once this file is used they do not fit it any more: open it and save them first, or go on without them.");
        // (step HF5, F342) a source whose sheet shows fewer rows than it holds takes the file in its place alone: added to, the file brought in again would stand twice
        var cutNow = tbTabs(sid).some(function (t) { return !!S.piled(pagesData[t.id]); }); if (cutNow) how.unshift(S.PILED_ADD);
        if (offers) body.push(offers); body.push(el("div", { class: "up-how" }, how.map(function (t) { return el("p", { text: t }); })));
        // a source edited by hand (step DA4c1; the owner: "Ask me each time"): Replace, and the changes are lost, or Keep mine, and the
        // file is set aside; nothing lost silently. The answer is for the whole file, so the tabs stay of one file
        win = card("Use this newer file for " + title + "?", body,
          ed ? function (shut) {
            var rep = tb(S.replaceSaid(ed), "", function () { rep.disabled = mine.disabled = true; keep(false).then(pgThence(id0, shut), function (e) { failed(shut, e); }); });
            var mine = tb(S.KEEP_MINE, "pz-go", function () { shut(); wrote("Kept as edited by hand: " + f.name + " was set aside.", "page-" + id); });
            rep.id = "upload-use"; mine.id = "upload-mine"; return [rep, mine];
          } : choice(keep, function (from) { pgAgain(id0, from); }, cutNow ? S.PILED_ADD : ""), { cls: "up-wide" });
        Array.prototype.forEach.call(document.querySelectorAll(".up-wide .up-tabs"), midCut);
        var two = document.getElementById("upload-mine"); if (two) two.parentNode.classList.add("up-two");      // both answers read whole: the foot wraps, never scrolls sideways
      }).then(null, function (e) { card("This file cannot be used", [el("p", { text: f.name }), el("p", { class: "up-err", text: e && e.unreadable ? e.message : tooBig(e) !== (e && e.message ? e.message : String(e)) ? tooBig(e) : "The file could not be read." }), el("p", { text: "Nothing was changed." })]); }); });
    }).then(null, function (e) { pgFail(e); });
  }
  // a change of a kept source made as its window was shut by a press outside (observation 457, "Keep and close"): the data before stands in
  // a record of its own while the note offers its Undo, over the opening afresh too (`portal.kept`, this tab alone)
  var PG_WAS = "watch-undo:kept", pgWas = "";
  function pgKeep(id, go) { IN.keep({ prev: pagesData[id] }, PG_WAS).then(function () { pgWas = id; go(); }, function () { pgWas = ""; go(); }); }
  function pgWasNote(id) {
    keptNote(function () { IN.kept(PG_WAS).then(function (r) { return r && r.prev ? pgSave(id, r.prev, "The change taken back").then(function () { IN.forget(PG_WAS); pgAgain(id); }) : null; }).then(null, pgFail); }, function () { IN.forget(PG_WAS); });
  }
  if (IN && IN.kept) { var pgw0 = ""; try { pgw0 = sessionStorage.getItem("portal.kept") || ""; sessionStorage.removeItem("portal.kept"); } catch (e) {} if (/^[a-z0-9]{4,12}$/.test(pgw0)) setTimeout(function () { pgWasNote(pgw0); }, 0); }
  // What the window of a page's own tools shares: a title, lines, a message and the two buttons; `w.keeps`: the source whose change a press
  // outside keeps (once its button could be pressed), else it is the window's Cancel
  function pgWin(title, lead, body, goText, goId, cls) {
    var msg = el("p", { class: "mt-msg", role: "status" }), go = tb(goText, "pz-go", function () { if (w.go) w.go(); }); go.id = goId;
    var w = { win: null, msg: msg, go: null, btn: go, shut: function () { w.win.close(); }, say: function (t, bad) { msg.className = "mt-msg" + (bad ? " bad" : ""); msg.textContent = t || ""; } };
    w.win = PORTAL.win.open({ cls: "mt-card pt-card" + (cls ? " " + cls : ""), title: title, line: lead, body: [body, msg], foot: [tb("Cancel", "", function () { if (w.stop) w.stop(); w.shut(); }), go], out: function () { w.shut(); if (w.keeps && !go.disabled && w.go) pgKeep(w.keeps, w.go); }, closed: function () { if (w.gone) w.gone(); } }); return w;
  }
  function pick(id, label, opts, value) {                            // a list as a dropdown that stays one
    var s = el("select", { "data-list": "", id: id, "aria-label": label }, opts.map(function (o) { return el("option", o[2] ? { value: o[0], text: o[1], translate: "no" } : { value: o[0], text: o[1] }); })); if (value != null) s.value = value; return s;      // (a third value: the reader's own words, never translated)
  }
  // its rows are the panel's own (PORTAL.panel.rows, step EN8): a list to choose from, and a control or a note this window makes
  function pickRow(id, label, says, opts, value, on, under) { return { ctl: "custom", key: id, label: label, under: under, make: function () { var s = pick(id, says, opts, value); s.addEventListener("change", function () { on(s.value); }); return s; } }; }
  function ownRow(label, node) { return { ctl: "custom", label: label || "", wide: !label, make: function () { return node; } }; }
  // A column of the reader's own: values put together under one name, or a figure in bands (one that calculates is made with the Formula card).
  // Step DA4j (the owner, 22 December 2026: "Combine values / Ranges / Calculate"; "Keep it simple and easy for the user to use it"):
  // the three choices as the one rail with their icons, one line under it saying what the chosen one makes with an example from this
  // source's own columns (fixed frames, the names the reader's own), the window opened where PORTAL.sources.columnStart says (the
  // grouping with the fewest values, never a key first), the Name's hint a name proposed from what is chosen (taken when nothing is
  // typed). What is kept (`calc` kinds group, band, calc) is as before, so every column made before reads as before.
  var COL_KINDS = [["group", "Combine values", ["M3 6h6", "M3 12h6", "M3 18h6", "M9 6l4 6-4 6", "M13 12h8"]], ["band", "Ranges of a figure", ["M3 12h18", "M7 8v8", "M12 8v8", "M17 8v8"]],
    ["calc", "Calculate", ["M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M8 7h8", "M8 12h.01", "M12 12h.01", "M16 12h.01", "M8 16h.01", "M12 16h.01", "M16 16h.01"]]];
  // `cid` (step DC2: Change it, on the column's card): a column of one's own to change. The window opens filled in as it was made and keeps
  // its id, so its key and every chart, filter and tile that draws on it stay; a choice that would give it another key (a grouping
  // turned into a figure, or back) is greyed while something draws on it, its reason naming the first (PORTAL.sources.needed)
  // Calculate (point D77, decision 9940) is no card of this window: the data source's page (`PORTAL.shell.pages.calculate`) opens its sheet with a new column and the one Formula card, on every source alike
  function pgColumn(id, cid) { PORTAL.late.ask("shell-panel", function () { pgColumn0(id, cid); }); }
  function pgColumn0(id, cid) {
    var calc = function (n) { PORTAL.shell.pages.calculate(id, n, was ? PORTAL.sources.ownKey(was) : ""); };
    var d = pgData(id); if (!d) return; var was = cid ? (d.calc || []).filter(function (c) { return c.id === cid; })[0] : null; if (cid && !was) return;
    var R = PORTAL.sources.renamed(d), shown = R.labels;      // a renamed column is listed by its name (step DA3h)
    if (!d.cols.length) { card("Add a column", [el("p", { text: "This sheet holds no table, so there is no column to work with." })]); return; }
    if (!was && (d.calc || []).length >= 12) { card("No room for another column", [el("p", { text: "A page holds up to twelve columns of your own. Remove one first." })]); return; }
    // the one profile's facts, asked once a list of rows through the ledger, as the data source's page asks them
    var facts = PORTAL.profile && PORTAL.ledger && Array.isArray(d.rows) ? PORTAL.ledger.once(d.rows, "profile:source", function () { PORTAL.ledger.did("profile"); return { profile: PORTAL.profile.of(d) }; }).profile.by : null;
    var St = PORTAL.sources.columnStart(R, facts), E = St.eg;
    var dims = St.group.map(function (k) { var n = facts && facts[k] ? facts[k].distinct : d.dims[k].length; return [k, shown[k] + " (" + n.toLocaleString("en-US") + ")", 1]; }), sums = d.sums.map(function (k) { return [k, shown[k], 1]; }), C = {}; d.cols.forEach(function (k, i) { C[k] = i; });
    var CAN = { group: dims.length ? "" : "This data source has no column of names to combine.", band: St.band ? "" : "This data source has no figure.", calc: "" };
    if (CAN.group && CAN.band) { if (was) say(CAN.group); else calc(""); return; }      // nothing to combine and no figure to cut into ranges: the card at once
    var said9 = was && was.kind === "band" ? was.nl : PORTAL.shell.lang.now(), other = (was && was.rest) || PORTAL.shell.lang.word("Other", PORTAL.shell.lang.now());      // what is in no group is named in the reader's language as it is chosen, and keeps that name (decision 6149)
    var kind = !CAN.group ? "group" : "band", name = "", rows = null, wk = was && (was.kind === "group" || was.kind === "band") ? was.kind : "";      // `wk`: one that calculates opens here as the first other kind it can be (its card's Change its kind)
    var body = el("div", { class: "mt-rows" }), groups = {}, rest = "", w;
    if (was) {
      kind = wk || kind; name = was.name; rest = was.rest || ""; Object.keys(was.map || {}).forEach(function (v) { groups[v] = was.map[v]; });
      var rec = srcRecord(id), use = rec && PORTAL.sources.uses(rec, PORTAL.sources.ownKey(was), srcUses(id, facts && facts.month ? facts.month.months.length : null)), keep = PORTAL.sources.needed(use);
      if (!keep && use && use.columns.length) keep = "Another column of yours reads it: remove that one first.";
      if (keep) COL_KINDS.forEach(function (k) { if ((k[0] === "calc") !== !wk) CAN[k[0]] = keep; });      // a grouping and a figure go by other keys
    }
    function num(t) { var x = parseFloat(String(t).replace(/\s/g, "").replace(/,(?=\d{3}(\D|$))/g, "").replace(",", ".")); return isFinite(x) ? x : null; }
    function frame(f, a) { var L = PORTAL.shell.lang, t = L && L.word ? L.word(f, L.now()) : f; return t.replace("$1", function () { return a; }).slice(0, 40); }
    // the name proposed from what is chosen; the reader may type over it, and it is taken when nothing is typed
    function proposed() {
      if (kind === "group") return w.of ? frame("$1 groups", shown[w.of]) : "";
      return w.bo ? frame("$1 ranges", shown[w.bo]) : "";
    }
    // the one line under the rail: what the chosen one makes, with an example from this source's own columns (the names are the reader's)
    function egLine() {
      var p = el("p", { id: "col-line" });
      PORTAL.sources.columnLine(kind, E[kind]).forEach(function (t) { p.appendChild(typeof t === "string" ? document.createTextNode(t) : el("span", { translate: "no", text: t.n })); }); return p;      // the one sentence, a column's card says it too (step DC1)
    }
    function paint() {
      body.textContent = "";
      var list = [{ ctl: "seg", id: "col-kind", label: "What it is", opts: COL_KINDS, get: function () { return kind; }, set: function (v) { if (v === "calc") { w.shut(); calc(name.replace(/\s+/g, " ").trim()); return; } kind = v; paint(); rows.el.querySelector("#col-kind .on").focus(); }, off: function (c, v) { return CAN[v]; }, said: function (t) { w.say(t); } }, ownRow("", egLine()),
        { ctl: "text", id: "col-name", label: "Name", max: 40, place: function () { return proposed() || PORTAL.shell.lang.t("Name of the column"); }, get: function () { return name; }, set: function (v) { name = v; } }];
      if (kind === "group") {
        w.of = w.of && d.dims[w.of] ? w.of : St.group[0];
        list.push(pickRow("col-of", "Values of", "Column", dims, w.of, function (v) { w.of = v; groups = {}; paint(); }, d.dims[w.of].length + " values"));
        var gname = el("input", { type: "text", id: "col-group", maxlength: "40", placeholder: "Name of the group", "aria-label": "Name of the group" }), box = el("div", { class: "pt-vals", id: "col-vals" }), vals = d.dims[w.of].slice(0, 400);
        var ticked = function () { return Array.prototype.filter.call(box.querySelectorAll(".pt-val.on"), function (b) { return !b.dataset.g; }).map(function (b) { return b.dataset.v; }); };
        var why = function () { var t = ticked().length, n = gname.value.replace(/\s+/g, " ").trim(); return !t && !n ? "Tick the values that belong in it, then name the group." : !t ? "Tick the values that belong in it." : !n ? "Give the group a name." : ""; };
        var mk = tb("Put the ticked values in it", "", function () {
          var y = why(); if (y) { w.say(y); return; }
          var n = gname.value.replace(/\s+/g, " ").trim(); ticked().forEach(function (v) { groups[v] = n; }); paint();
        }); mk.id = "col-group-make";
        // waits, greyed, until a value is ticked and the group is named; its reason on hover and on a tap
        var gate = function () { var y = why(); mk.setAttribute("aria-disabled", y ? "true" : "false"); mk.title = y; if (!y) w.say(""); };
        gname.addEventListener("input", gate);
        vals.forEach(function (v) {
          var b = el("button", { type: "button", class: "pt-val" + (groups[v] ? " on in" : ""), "data-v": v, "aria-pressed": groups[v] ? "true" : "false", title: groups[v] ? "In “" + groups[v] + "”: click to take it out" : "" }, [el("span", { text: v, translate: "no" }), groups[v] ? el("i", { text: groups[v], translate: "no" }) : null]);
          if (groups[v]) b.dataset.g = groups[v];
          b.addEventListener("click", function () { if (groups[v]) { delete groups[v]; paint(); return; } b.classList.toggle("on"); b.setAttribute("aria-pressed", b.classList.contains("on") ? "true" : "false"); gate(); });
          box.appendChild(b);
        });
        gate();
        list.push(ownRow("", el("div", { class: "pt-wide" }, [el("div", { class: "pt-make" }, [gname, mk]), box, d.dims[w.of].length > 400 ? el("small", { class: "mt-eg", text: "The first 400 values are listed." }) : null])));
        list.push({ ctl: "seg", id: "col-rest", label: "What is in no group", opts: [["", "Keeps its own name"], [other, "Goes under “" + other + "”"]], get: function () { return rest; }, set: function (v) { rest = v; } });
      } else {
        w.bo = w.bo && C[w.bo] != null ? w.bo : St.band;
        list.push(pickRow("col-of", "Figure", "Figure", sums, w.bo, function (v) { w.bo = v; rows.paint(); }), { ctl: "text", id: "col-edges", label: "Bands change at", max: 200, place: function () { return PORTAL.shell.lang.t("For example 100, 500, 1000"); }, get: function () { return w.edges; }, set: function (v) { w.edges = v; rows.paint(); },
          under: function () { var e = bandEdges(w.edges || ""); return e.length ? PORTAL.shell.lang.said(bandNames(e).join("  ·  ")) : "Write where one band ends and the next begins."; } });
      }
      rows = PORTAL.panel.rows(list); body.appendChild(rows.el);
    }
    function bandEdges(t) { var out = []; String(t).split(/[;,\s]+(?=\S)|;/).forEach(function (x) { var v = num(x); if (v !== null && out.indexOf(v) < 0) out.push(v); }); return out.sort(function (x, y) { return x - y; }).slice(0, 12); }
    function bandNames(e) { return PORTAL.sources.ranges(e, said9); }
    w = pgWin("A column of your own", "A column made from the ones the file has. It can then be a filter, a grouping or a measure of any KPI on this page.", body, was ? "Change the column" : "Add the column", "col-add");
    if (wk) { if (kind === "group") w.of = was.of; else { w.bo = was.of; w.edges = was.edges.join(", "); } }
    w.go = function () {
      var n = name.replace(/\s+/g, " ").trim() || proposed(), all = Object.keys(shown).map(function (k) { return shown[k].toLowerCase(); }).concat((d.calc || []).filter(function (c) { return c !== was; }).map(function (c) { return c.name.toLowerCase(); })), c;
      if (!n) { w.say("Give the column a name.", true); document.getElementById("col-name").focus(); return; }
      if (all.indexOf(n.toLowerCase()) >= 0) { w.say("This page already has a column of that name.", true); return; }
      if (kind === "group") { if (!Object.keys(groups).length) { w.say("Make at least one group: tick values, name the group, and put them in it.", true); return; } c = { kind: "group", of: w.of, map: groups, rest: rest }; }
      else { var e = bandEdges(w.edges || ""); if (!e.length) { w.say("Write where the bands change: one figure or several, with commas between them.", true); return; } c = { kind: "band", of: w.bo, edges: e }; if (said9 === "fr" || said9 === "es") c.nl = said9; }
      var nd = JSON.parse(JSON.stringify({ calc: d.calc || [], calcN: d.calcN || 0 })), before = d.calc || []; c.id = was ? cid : "c" + (++nd.calcN); c.name = n.slice(0, 40);
      if (was) nd.calc[before.indexOf(was)] = c; else nd.calc.push(c);
      w.btn.disabled = true; pgWere[id] = PORTAL.sources.namesNow(d); d.calc = nd.calc; d.calcN = nd.calcN; if (d.made && d.made[c.id]) { d.made = Object.assign({}, d.made); delete d.made[c.id]; }      // (a formula it was made with is one no more)
      if (was) PORTAL.sources.unmade(d, [PORTAL.sources.ownKey(was), PORTAL.sources.ownKey(c)]);      // what reads it is worked out again with it
      pgSave(id, d, (was ? "Column changed: " : "Column added: ") + c.name).then(pgThence(id, w.shut), function (e) { d.calc = before; w.shut(); pgFail(e); });
    };
    paint(); document.getElementById("col-name").focus();
  }
  // A join with another data source on a column both have, by its header (step DA3h; the owner, 20 December 2026: "Matching should not be
  // based on the values ... the header row"): the window offers only what can be joined (PORTAL.sources.linkable: the sources that have
  // a grouping under the same header, and those headers), so no pick can be wrong. Step DA4j (the owner, 22 December 2026: "The objective
  // is to join two tables ... Keep it very, very simple"): two rows, Join with and By the column, then Join and Cancel, nothing else;
  // only where no value of the column is in the other does it refuse, in one sentence. The other's figures are counted here, each value
  // of the column once; no rows are multiplied.
  function pgLinkable(id) {      // what a source can be joined with: its window and a column's card ask (step DC1)
    var S = PORTAL.sources, d = pgData(id), me = pgBase(id);
    return S.linkable(S.heads(me, d.title, d), pgApart().filter(function (p) { var r = pagesData[p.id]; return p.id !== id && p.id !== me && r && !r.of && Array.isArray(r.cols) && r.cols.length; }).map(function (p) { return S.heads(p.id, p.title, pagesData[p.id]); }));
  }
  function pgLink(id) { PORTAL.late.ask("shell-panel", function () { pgLink0(id); }); }
  function pgLink0(id) {
    var d = pgData(id); if (!d) return;
    var S = PORTAL.sources, me = pgBase(id), st = { to: "", on: 0, a: "", b: "" }, w = null, body = el("div", { class: "mt-rows" });
    var L = pgLinkable(id);
    function low(t) { return String(t).toLowerCase().replace(/\s+/g, " ").trim(); }
    function overlap(a, b) { var o = pgData(st.to), has = {}, n = 0, fa = (d.face || {})[a], fb = (o.face || {})[b]; o.dims[b].forEach(function (v) { has[low(v)] = 1; }); d.dims[a].forEach(function (v) { if (has[low(v)] || ((fa === 1 || fb === 1) && PORTAL.names.meet(o.dims[b], v, fb, fa).length)) n++; }); return n; }
    if (!L.offers.length) { card("No data source to join", [el("p", { text: "No other data source of yours has a column under the same header." })]); return; }
    if ((d.links || []).length >= 6) { card("No room for another join", [el("p", { text: "A data source holds up to six joins. Remove one first." })]); return; }
    function paint() {
      var off = L.offers.filter(function (x) { return x.id === st.to; })[0] || L.offers[0]; st.to = off.id; if (!off.on[st.on]) st.on = 0;
      body.textContent = "";
      body.appendChild(PORTAL.panel.rows([pickRow("link-to", "Join with", "The other data source", L.offers.map(function (x) { return [x.id, x.title]; }), st.to, function (v) { st.to = v; st.on = 0; paint(); }, S.rowsOf(pgData(st.to)).toLocaleString("en-US") + " rows"),
        pickRow("link-on", "By the column", "The column both have", off.on.map(function (x, i) { return [String(i), x.label]; }), String(st.on), function (v) { st.on = +v; paint(); })]).el);
      // what is found is counted in the other source's rows: read first where they are not in yet (step DA3p2b)
      if (pgState(st.to) === "reading") { w.say("Reading " + off.title + "\u2026"); w.btn.disabled = true; pgLoad(st.to).then(function () { if (w.win.el.isConnected) paint(); }); return; }
      if (pgState(st.to)) { w.say("The rows of " + off.title + " could not be read in this browser.", true); w.btn.disabled = true; return; }
      var on = off.on[st.on], n = overlap(on.a, on.b); st.a = on.a; st.b = on.b;
      // a join never fails silently: where no value of the column is in the other, one short sentence says so
      w.say(n ? "" : "No " + on.label + " of this data source is found in " + off.title + ".", !n); w.btn.disabled = !n;
    }
    w = pgWin("Join with another data source", "", body, "Join\u2060", "link-add");      // "Join\u2060": the verb (Unir), apart from a line's Join
    w.go = function () {
      if ((d.links || []).some(function (l) { return l.to === st.to && l.a === st.a && l.b === st.b; })) { w.say("These two columns are joined already.", true); return; }
      d.links = (d.links || []).concat([{ id: "l" + Date.now().toString(36), to: st.to, a: st.a, b: st.b }]); w.btn.disabled = true;
      pgSave(id, d, "Pages linked").then(pgThence(id, w.shut), function (e) { d.links.pop(); w.shut(); pgFail(e); });
    };
    paint();
  }
  // ---- Rename a column (step DA3h): a name of the reader's for a column of a file, kept with the source's record as values (`names`:
  // the column's key -> the file's header and the name), never written into the file's own labels, so the column's key, its charts,
  // filters and links and a newer file's columns keep finding it. PORTAL.sources.renamed is the one place the name is applied.
  // `to` empty, or the file's own header: the rename is taken away.
  function pgName(id, key, to) {
    var d = pagesData[id]; if (!d || d.of || !d.labels) return Promise.reject(new Error("gone"));
    pgWere[id] = PORTAL.sources.namesNow(d); var was = d.names, said = pgCalled(d, key, to); if (!said) return Promise.reject(new Error("gone"));
    return pgSave(id, d, said).then(null, function (e) { if (was) d.names = was; else delete d.names; throw e; });
  }
  // the name put on the record, and what its history says of it ("": no such column). A column of the reader's own (step OE1) has its name in its description
  function pgCalled(d, key, to) {
    var S = PORTAL.sources, n = S.names(d), own = (d.calc || []).filter(function (c) { return key === S.ownKey(c); })[0], from = d.cols.indexOf(key) >= 0 ? S.tidy(d.labels[key]) : n[key] ? n[key].from : "", old = S.renamed(d).labels[key] || from; to = S.tidy(to);
    if (own && to) { old = own.name; d.calc = d.calc.map(function (c) { return c === own ? Object.assign({}, c, { name: to.slice(0, 40) }) : c; }); return "Column renamed: " + old + " is now " + to.slice(0, 40); }
    if (!from) return "";
    if (to && to !== from) n[key] = { from: from, to: to }; else delete n[key];
    if (Object.keys(n).length) d.names = n; else delete d.names;
    return n[key] ? "Column renamed: " + old + " is now " + to : "Column named as its file names it again: " + from;
  }
  // ---- A file's table worked as a look (step DA4e1; the owner: "A layout is a look, never data."): which columns show, their order
  // and widths, how many are held and the rows' height, kept with the source's record as values (`look`, cleaned by the one rule
  // PORTAL.sources.look.clean, carried by PG_CARRY). One act; the save writes the head alone (the store's own decision: no row
  // changed), and nothing that reads the source is drawn again (no `pgFresh`): a look changes nothing a dashboard reads.
  // Since step OE1 also what Edit keeps of a source whose data is not changed there: `sheet` its sheet as it stands (PORTAL.sheetface `kept`), whose looks of single cells, made
  // while it could be edited, stand beside its words as they did; a list that reads the same stays the very list, so no part is written.
  // `names` { key: name }: the columns renamed in that Edit (step OE1), one save with the look; what reads the source then shows them at once
  // `adds` (step OE1): the columns made or changed there (PORTAL.sheetface `mades`)
  function pgLook(id, look, sheet, names, adds) {
    var d0 = pagesData[id]; if (!sheet || !d0 || !Array.isArray(d0.typed)) return pgLook1(id, look, sheet === undefined ? sheet : null, names, adds);      // null: a Save, so it makes a version (step VS1)
    var old = d0.sheet || {}, at = Array.isArray(old.at) ? old.at : d0.typed.map(function (r, i) { return i; });
    return pgBeside(PORTAL.cells.sheet(sheet), at, !!(d0.source && d0.source.whole)).then(function (k) {
      if (k) PORTAL.sources.SHEET_LISTS.forEach(function (l) {
        var a = k[l], b = old[l], has; if (!a || !b || a === b || a.length !== b.length) return;
        if (!a.every(function (x, i) { return x === b[i] || JSON.stringify(x) === JSON.stringify(b[i]); })) { has = new Set(b.map(function (x) { return JSON.stringify(x); })); if (!a.every(function (x) { return has.has(JSON.stringify(x)); })) return; }      // in another order (a workbook's formulas come in row by row) it reads the same too
        k[l] = b;
      });
      return pgLook1(id, look, k || {}, names, adds);
    });
  }
  var PG_NODID = { cells: 0, in: { rows: 0, cols: 0 }, out: { rows: 0, cols: 0 } };
  function pgLook1(id, look, beside, names, adds) {
    var d = pagesData[id]; if (!d || d.of || !PORTAL.sources.loaded(d)) return Promise.reject(new Error("gone"));
    var was = d.look, l = PORTAL.sources.look.clean(look);
    // what the sheet's own values said of its columns (one hidden, the first held: step TE1c) is said by the look from now on, so one place says it (step TE2d)
    var sh = d.sheet, tb; if (beside) { if (beside.v) d.sheet = beside; else delete d.sheet; } tb = d.sheet && d.sheet.tb; if (tb && (tb.hc || tb.fzc)) { tb = Object.assign({}, tb); delete tb.hc; delete tb.fzc; d.sheet = Object.assign({}, d.sheet, { tb: tb }); if (!Object.keys(tb).length) delete d.sheet.tb; }
    pgWere[id] = PORTAL.sources.namesNow(d); var a0 = d.avg, per9 = PORTAL.sources.perLaid(d, l, true);      // a column made a per cent there, or none any more: its total and what draws on it follow (step R-Total-2)
    var n0 = d.names, c0 = d.calc, cn = d.calcN, m0 = d.made; if (adds) { d.calc = adds.calc.map(function (c) { return Object.assign({}, c); }); d.calcN = adds.calcN; d.made = Object.assign({}, d.made); adds.anew.forEach(function (x) { delete d.made[x]; }); }
    var by = {}, said = (adds ? adds.said : []).filter(function (t) { var m = /^(Column (?:added|changed): )(.*)$/.exec(t); if (!m) return true; if (by[m[1]]) { by[m[1]].push(m[2]); return false; } by[m[1]] = [m[2]]; return true; }).map(function (t) { var m = /^(Column (?:added|changed): )/.exec(t); return m ? m[1] + by[m[1]].join(", ") : t; }).concat(Object.keys(names || {}).map(function (k) { return pgCalled(d, k, names[k]); }).filter(Boolean));
    // a formula changed so that it gives words where it gave figures, or the other way round, while something draws on its column: nothing is kept, and the first that does is named
    var keep1 = !adds ? null : function () {
      var S = PORTAL.sources, no = ""; adds.anew.forEach(function (x) { var a = (c0 || []).filter(function (c) { return c.id === x; })[0], b = d.calc.filter(function (c) { return c.id === x; })[0]; if (a && b.is && (a.is === "dim") !== (b.is === "dim")) no = no || S.needed(S.uses(srcRecord(id), S.ownKey(a), srcUses(id))); });
      if (no) { var e = new Error(no); e.said = (adds.said.length > 1 ? "" : "This formula gives " + (d.calc.some(function (c) { return adds.anew.indexOf(c.id) >= 0 && c.is === "dim"; }) ? "words" : "figures") + " now. ") + no; throw e; }
    };
    // a figure of the reader's own added up or averaged from now on (step R-Total-1): its own sum in a kept total row goes along, as a file's column's does, and what draws on it follows
    var tot9 = JSON.stringify((was || {}).tot) !== JSON.stringify(l.tot); if (tot9 || per9) said.push("Column kinds changed: " + d.title);
    return (keep1 && fmDue(d) ? fmWorked(d).then(keep1) : Promise.resolve()).then(function () { return tot9 && beside === undefined ? pgKindTotal(id, Object.assign({}, d, { look: was }), d) : null; }).then(function () { return pgSave(id, d, said.length ? said.join("; ") : "", false, beside === undefined || adds ? null : { saved: true, edits: PG_NODID, look: { look: was, sheet: sh } }); }).then(function () { if (said.length || JSON.stringify((was || {}).mine) !== JSON.stringify(l.mine)) try { pgFresh(id, !said.length || !!PORTAL.sources.idOf(location.hash)); } catch (e) {} }, function (e) { d.sheet = sh; if (!sh) delete d.sheet; if (was) d.look = was; else delete d.look; if (a0) d.avg = a0; else delete d.avg; if (n0) d.names = n0; else delete d.names; if (c0) d.calc = c0; else delete d.calc; if (adds) { d.calcN = cn; d.made = m0; } throw e; });
  }
  // which groups of its sheet are folded (step GR1), pressed in the view: that alone is written, where the sheet keeps its groups (`sheet.tb.og`); `f` PORTAL.cells.folded's answer; `all`: its groups of columns as a column moved in the view left them
  function pgFold(id, f) {
    var d = pagesData[id], sh = d && d.sheet, og = sh && sh.tb && sh.tb.og; if (!og || !PORTAL.sources.loaded(d)) return Promise.resolve();
    var to = {}, same = function (q, x) { return q[0].join() === x[0].slice().sort(function (a, b) { return a - b; }).join(); }; if (og.r) to.r = og.r.map(function (q, i) { return f.r[i] ? [q[0], q[1], 1] : [q[0], q[1]]; });
    if (f.all) { if (f.c.length) to.c = f.c.map(function (x) { var l = x[0].slice().sort(function (a, b) { return a - b; }); return x[1] ? [l, 1] : [l]; }); } else if (og.c) to.c = og.c.map(function (q) { var x = f.c.filter(function (y) { return same(q, y); })[0]; return x && x[1] ? [q[0], 1] : [q[0]]; });
    d.sheet = Object.assign({}, sh, { tb: Object.assign({}, sh.tb, { og: to }) }); return pgSave(id, d).then(null, function (e) { d.sheet = sh; throw e; });
  }
  // a rename shows at once where the source is read, without a reload: its dashboards are drawn afresh, and its own page
  function pgShown(id) { try { if (PORTAL.sheetAgain) [id].concat(pgDerived(id)).forEach(function (x) { PORTAL.sheetAgain("page-" + x); }); if (PORTAL.dataAgain) PORTAL.dataAgain(); } catch (e) {} }
  function pgUnname(id, key) { pgName(id, key, "").then(pgThence(id), function (e) { pgFail(e); }); }
  // its window: the column, its new name, and above the field the headers of the reader's other data sources that this one does not
  // have, each a chip that takes the name. What is typed is tidied, never refused for a space; an empty name and a name another column
  // of this data source has are said beside the field while typing, the button waiting.
  function pgRename(id) { PORTAL.late.ask("shell-panel", function () { pgRename0(id); }); }
  function pgRename0(id) {
    var d = pagesData[id]; if (!d || d.of) return;
    var S = PORTAL.sources, R = S.renamed(d), cols = d.cols.map(function (k) { return [k, R.labels[k]]; }), st = { key: cols[0][0] }, w, body = el("div", { class: "mt-rows" });
    var name = el("input", { type: "text", id: "rn-name", placeholder: "Its new name", "aria-label": "Its new name", autocomplete: "off" }), note = el("small", { class: "mt-eg rn-note", id: "rn-note", role: "status" });
    var all = cols.map(function (c) { return { key: c[0], label: c[1] }; }).concat((d.calc || []).filter(function (c) { return c && c.name; }).map(function (c) { return { key: "own " + c.id, label: c.name }; })), taken = {}, seen = {}, chips = el("div", { class: "pt-vals rn-chips", id: "rn-chips" });
    all.forEach(function (c) { taken[S.header(c.label)] = 1; });
    pgList().forEach(function (p) {
      var r = pagesData[p.id]; if (p.id === id || !r || r.of || !Array.isArray(r.cols) || chips.children.length >= 12) return;
      S.heads(p.id, p.title, r).cols.forEach(function (c) {
        var h = S.header(c.label), t = S.tidy(c.label); if (!h || taken[h] || seen[h] || c.kind === "month" || chips.children.length >= 12) return; seen[h] = 1;
        var b = el("button", { type: "button", class: "pt-val", "data-v": t, title: "Take this name" }, [el("span", { translate: "no", text: t }), el("i", { translate: "no", text: p.title })]);
        b.addEventListener("click", function () { name.value = t; check(); name.focus(); }); chips.appendChild(b);
      });
    });
    function check() {
      var raw = name.value, q = S.naming(all, st.key, raw), t = q.t, now = R.labels[st.key], long = raw.replace(/\s+/g, " ").trim().length > 60, bad = raw ? q.why : " ";      // nothing typed yet: the button waits and nothing is said
      note.className = "mt-eg rn-note" + (bad.trim() ? " bad" : "");
      note.textContent = bad.trim() || (long ? "A name holds up to 60 characters: it is cut." : t !== raw && t !== now ? "Kept as: " + t : "");
      w.btn.disabled = !!bad || t === now; return bad ? "" : t;
    }
    name.addEventListener("input", check);
    body.appendChild(PORTAL.panel.rows([pickRow("rn-col", "The column", "The column", cols, st.key, function (v) { st.key = v; check(); }),
      chips.children.length ? ownRow("", el("div", { class: "pt-wide" }, [el("small", { class: "mt-eg", text: "Names your other data sources use: click one to take it" }), chips])) : null, ownRow("Its new name", el("div", { class: "pt-f" }, [name, note]))]).el);
    w = pgWin("Rename a column", "The name every page, chart and list of this data source shows the column by. The file is not changed; a newer file keeps the name.", body, "Rename", "rn-go"); w.keeps = id;
    w.go = function () {
      var t = check(); if (!t) return; w.btn.disabled = true;
      pgName(id, st.key, t).then(pgThence(id, w.shut), function (e) { w.shut(); pgFail(e); });
    };
    w.btn.disabled = true; name.focus();
  }
  // ---- what leaves a chart without its figures is said, with the chart's name, before it is done (point D80, decision 9942): one rule for a column taken out, a join taken out, another kind of a column and
  // a newer file without it. `srcLoses(id, keys)`: a line each of those columns something draws on, [{ key, no: PORTAL.sources.needed's sentence }]; a joined figure goes by its key on this source's own pages
  function srcLoses(id, keys) {
    var S = PORTAL.sources, base = pgBase(id), rec = keys.length ? srcRecord(base) : null, U; if (!rec) return []; U = srcUses(base); if (!U) return [];
    return keys.map(function (k) { var r = rec.cols.some(function (c) { return c.key === k; }) ? rec : Object.assign({}, rec, { cols: [{ key: k, kind: "sum" }] }); return { key: k, no: S.needed(S.uses(r, k, U)) }; }).filter(function (x) { return x.no; });
  }
  function joinedKeys(l) { var o = pgData(l.to); return o ? (o.sums || []).concat(["rows"]).map(function (k) { return "j" + l.id + "_" + k; }) : []; }      // (its number of rows is a figure a chart draws on too)
  // those lines as a list, three at most, the column's name before each where there are several
  function losesSaid(l, id) {
    var L = PORTAL.sources.derive(Object.assign({}, pagesData[pgBase(id)], { rows: { n: 0, parts: 0 } })).labels, one = l.length === 1, seen = {}; l = l.filter(function (x) { var k = L[x.key] ? x.key : x.no; return !seen[k] && (seen[k] = 1); });
    return el("div", { class: "mt-msg bad" }, l.slice(0, 3).map(function (x) { return el("p", {}, [one || !L[x.key] ? null : el("b", { translate: "no", text: L[x.key] + ": " }), el("span", { text: x.no })]); }).concat(l.length > 3 ? [el("p", { text: l.length - 3 === 1 ? "And 1 more column." : "And " + (l.length - 3) + " more columns." })] : []));
  }
  function pgDrop(id, what, cid, sure) {                                    // a column of the reader's own or a link, taken out
    var d = pgData(id); if (!d) return; var before = d[what] || [], x = before.filter(function (c) { return c.id === cid; })[0]; if (!x) return;
    if (what === "calc" && PORTAL.sources.ownReaders(d, [PORTAL.sources.ownKey(x)]).length) { say("Another column of yours reads it: remove that one first."); return; }      // as its card says it: it would take that one with it
    var no = sure ? [] : what === "calc" ? srcLoses(id, [PORTAL.sources.ownKey(x)]) : srcLoses(id, joinedKeys(x)), w; if (no.length) {
      w = pgWin(what === "calc" ? "Remove the column" : "Remove this join", what === "calc" ? "Something draws on it." : "Something draws on a figure it brings.", losesSaid(no, id), "Remove it", "drop-go"); w.go = function () { w.shut(); pgDrop(id, what, cid, true); }; return;
    }
    d[what] = before.filter(function (c) { return c.id !== cid; }); if (d.made && d.made[cid]) { d.made = Object.assign({}, d.made); delete d.made[cid]; }
    pgSave(id, d, what === "calc" ? "Column removed" : "Link removed").then(pgThence(id), function (e) { d[what] = before; pgFail(e); });
  }
  // ---- everything kept in this browser as one file, and put back (the owner ticked "backup and restore"): uploads, pages
  // from files, slides, views, filters, notes, actions, settings. Whatever is kept under a name of the portal's own goes along,
  // so a later feature is carried without any work. The file is the reader's own data: it is written here and sent nowhere.
  function bkKeys() { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^(portal\.|portal-)/.test(k) && k !== "portal-normal") out.push(k); } } catch (e) {} return out.sort(); }
  function bkSave() {
    if (!slAsk()) return;
    var local = {}; bkKeys().forEach(function (k) { local[k] = localStorage.getItem(k); });
    // the backup is the workspace's own document (templates/workspace.js, docs/workspace-contract.md); without the workspace, the form before it
    (WS ? WS.read() : (IN && IN.everything ? IN.everything().then(null, function () { return {}; }) : Promise.resolve({})).then(function (kept) { return { kind: "portal.backup", v: 1, when: new Date().toISOString(), app: appName, local: local, kept: kept }; })).then(function (doc) {
      offer(PORTAL.stem() + "-backup-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(doc), "application/json");
      wrote("Backup saved"); say("Backup saved: everything kept in this browser, as one file.");
    }, function (e) { say(PORTAL.shell.lang.t(String(e && e.message || e))); });
  }
  function bkCount(doc) {
    function arr(k) { try { var a = JSON.parse(doc.local[k] || "[]"); return Array.isArray(a) ? a.length : 0; } catch (e) { return 0; } }
    function keysOf(k) { try { var a = JSON.parse(doc.local[k] || "{}"); return a && typeof a === "object" ? Object.keys(a).length : 0; } catch (e) { return 0; } }
    function co(k) { return k.indexOf("company|") === 0 || k === "company"; }
    var up = Object.keys(doc.kept).filter(function (k) { return k.indexOf("page:") !== 0 && !co(k); }).length;
    return [["Design themes", doc.local["portal.company"] || Object.keys(doc.kept).some(co) ? 1 : 0], ["Uploaded files", up], ["Pages from files", Object.keys(doc.kept).filter(function (k) { return k.indexOf("page:") === 0; }).length], ["Sections of your own", doc.head ? doc.head.sections.own.length : 0], ["Slides of your own", arr("portal.slides")], ["Pages with KPIs arranged", keysOf("portal.widgets")], ["Saved filters", keysOf("portal.saved-filters")], ["Actions and decisions", arr("portal.actions")]];
  }
  function bkPick() {
    if (!slAsk()) return;
    bringIn({ from: "backup", makes: ["backup"], done: function (f) {      // Upload, Folder, Drive right under Restore, each at once (observation 393)
      f.text().then(function (t) {
        var doc = null; try { doc = JSON.parse(t); } catch (e) {}
        // a workspace document, or a backup made before the workspace had one: both are taken apart the same way (local names, records)
        var parts = WS ? WS.apart(doc) : null, ok;
        if (parts) { doc = { kind: doc.kind, when: parts.when, local: parts.local, kept: parts.kept, head: parts.head }; ok = true; }
        else ok = !WS && doc && (doc.kind === "portal.backup" || doc.kind === "dtc-backup") && doc.local && typeof doc.local === "object" && !Array.isArray(doc.local) && doc.kept && typeof doc.kept === "object" && !Array.isArray(doc.kept);
        // a backup made before the names were neutral keeps dtc-<name>: each is read under its name of today
        if (ok) { var L = {}; Object.keys(doc.local).forEach(function (k) { var n = PORTAL.renamed(k); if (/^(portal\.|portal-)/.test(n) && typeof doc.local[k] === "string" && (!(n in L) || k === n)) L[n] = doc.local[k]; }); doc.local = L; }
        if (!ok) { card("This is not a backup", [el("p", { text: f.name }), el("p", { class: "up-err", text: /"kind"\s*:\s*"(portal\.|dtc-)kpis"/.test(t.slice(0, 400)) ? "This file is an arrangement of KPIs. Load it on its page, with Load in the line of views." : "The file is not a backup made with “Back up” in Settings, or it is not complete." }), el("p", { text: "Nothing was changed." })]); return; }
        function row(k, v) { return el("div", { class: "up-row" }, [el("small", { text: k }), el("b", { text: String(v) })]); }
        var when = ""; try { when = new Date(doc.when).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch (e) {}
        card("Restore this backup?", [el("p", { text: f.name + (when && when !== "Invalid Date" ? " · made on " + when : "") }), el("div", { class: "up-rows" }, bkCount(doc).map(function (x) { return row(x[0], x[1]); })),
          el("p", { class: "up-q", text: "Everything kept in this browser is replaced by what the backup holds." }), el("p", { text: "To keep what is here now, close this window and back it up first." }), el("p", { id: "bk-versions", text: "The earlier versions kept in this browser go with it." })],
          function (shut) {
            var go = tb("Restore", "pz-go", function () {
              go.disabled = true;
              (WS && doc.head ? WS.write(doc) : (IN && IN.restore ? IN.restore(doc.kept) : Promise.resolve()).then(function () {
                bkKeys().forEach(function (k) { localStorage.removeItem(k); }); Object.keys(doc.local).forEach(function (k) { localStorage.setItem(k, doc.local[k]); }); PORTAL.shell.tabs.settle();
              })).then(function () {
                wrote("Backup restored: " + f.name); location.reload();
              }).then(null, function (e) { shut(); keptWhy(e).then(function (why) { card("The backup could not be restored", [el("p", { text: why }), el("p", { text: "What was here is unchanged where it could not be written." })]); }); });
            }); go.id = "backup-go";
            return [go, tb("Cancel", "", shut)];
          });
      });
    } });
  }
