  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: acSnap, acStamp, arOpen, AS, asPaint, begun, RO, shSoon, trailDrop, trailPage, trails, trailXlsx, viewer, who, wrote
  uses head.js: current, el, HOSTED, hosts, icon, pagesOnly, ROUTES, SET
  uses bar.js: asIcon, barMeasure, editors, paintEdit, paintSec, paintUp, say
  uses views.js: here, offer, route
  uses settings.js: drawPanel, fontsIn, IN, panel, SEC, SNAP
  uses documents.js: dashName, dashRename, docInto (set), docKey, docMove, documents, keptWhy, pagesData, pagesIn, PG_KEY, PG_MAX, pgBase, pgBlank,
    pgData, pgEdit, pgFull, pgList, pgNone, pgQuiet, pgRemove, pgRoom, pgRoute, pgThen, unread
  uses themes.js: brandIn, coTake, heroIn, thCame, thOpen
  uses slides.js: cvIn, cvKeep, cvMem, cvRead, cvReady, FILE, SL_MAX, slBoot, slCanvas, slGet, slideList, slName, slOn, slWear, tabWay
  uses decks.js: decks, DK_MAX, dkNew, dkOf, dkRemove, docName
  uses archive.js: AC_KEY, acPaint, acTidy, acts (set), shared, slCarry
  uses speak.js: lang
  uses templates.js: dkBring, dkItems, dkSlide, G8, thDrop, tpLook, tpLookAPI, tpOpen, tpPrev, tpTake
  uses mine.js: mineSoon, mineStart
  uses example.js: exGive
  */
  // ---- the eye list everywhere (plan step U15d; the owner's observation 133: "Show this icon with an eye icon even on the previous screen
  // ... bring this icon even on the home page ... once you go inside the slides or presentation window, the same button"; chosen: "One
  // icon, one list"): one window for the three places, U3's "Everything on this …": a dashboard as it reads (its tiles), the home (it is
  // "Arrange Home Page": its tiles) and a presentation (its slides). Each row its icon, its name, its place (a grip to drag, its arrows) and
  // its eye; a row hidden is drawn faint and says so. The window only draws and asks: what the rows are and what an eye or a move does is
  // the place's (`src`), by the one rule PORTAL.cards (rows, eye, place) and the home's PORTAL.homeplan (turn, move); each change kept at
  // once, one step of that place's own Undo, which the window's Undo takes back.
  //   src { title, what: "tile" | "slide", rows() -> [{ id, name, hidden, n, tab?, icon?, own?, fixed? }], eye(id, on), move(id, to),
  //         undo(), canUndo() }   (`to` a place among all the rows; a row moves only among those of its own tab)
  function eyesOpen(src) {
    if (!src || viewer() || document.documentElement.hasAttribute("data-file")) return;
    PORTAL.late.ask("shell-eyelist", function () { if (!PORTAL.eyelist) return; unread(); PORTAL.eyelist.open(src, { full: true, lang: PORTAL.shell.lang }); });      // the one window, the file's too (step HD1); it comes after the shell (step WL1)
  }
  PORTAL.shell.eyes = { open: eyesOpen };
  // ---- "Arrange Home Page" (plan step U15; the owner's observation 121: "Clicking on that in this pop-up allows users to switch off a tile
  // or switch on a tile, and reorganize the sequence of the tile. That's it. Keep it simple"): since plan step U15d the one eye list above
  // (one icon, one list): every tile of the home in the order it shows, each with its eye and its place (a drag, or its arrows). Nothing is
  // fixed: the app's own tiles are tiles like any other. Each change is kept at once and the home drawn again. Which tiles show and in what
  // order is the pure rule PORTAL.homeplan (templates/homeplan.js), on the front page's values (`portal.front`: `hide`, `order`, `keys`),
  // which the home keeps and lends here (`PORTAL.shell.arrange.home`), read as rows by PORTAL.cards.rows("home"). What the Folders window
  // held besides moved (decision 1424). A section of the build switched off in the Folders window before (`hidden` of the sections) is
  // listed here hidden; shown, it comes back on the home (the page is opened afresh: the bar and the home read the sections once).
  function arOpen() {
    if (viewer() || document.documentElement.hasAttribute("data-file")) return;
    var A = PORTAL.shell.arrange, H = A && A.home; if (!H && PORTAL.shell.mount) { try { PORTAL.shell.mount("home"); } catch (x) {} H = A && A.home; }
    if (!H) return;
    eyesOpen({ title: "Arrange Home Page", what: "tile",
      rows: function () { var T = H.tiles(), R = PORTAL.cards.rows("home", T); R.forEach(function (r, i) { r.icon = T[i].icon; r.own = T[i].own; }); return R; },
      eye: function (key, on) { H.turn(key, on); },
      move: function (key, to) { H.move(key, to); }, undo: function () { if (H.undo) H.undo(); }, canUndo: function () { return !!(H.canUndo && H.canUndo()); } });
  }
  PORTAL.shell.arrange = { open: arOpen, home: (PORTAL.shell.arrange || {}).home || null };
  PORTAL.shell.documents = { list: documents, key: docKey, move: docMove, name: docName, dashName: dashName, dashRename: dashRename, newDashboard: function (into) { if (G8) tpOpen(into || null, { kind: "dashboard" }); else pgBlank(into || null).then(pgEdit, function () {}); }, newDeck: function (into) { tpOpen(into || "none", { kind: "deck" }); }, fromTemplate: function (into) { tpOpen(into || "none", { bring: "slides" }); },      // made from the home with no folder chosen, it stands in none
    // a file dropped on the home: a presentation (a presentation file, a Markdown text, an HTML page with headings) is brought in as
    // one; any other file makes a data source (step DA3d3, the owner's D-19: the window New data source with the file in it, never a
    // dashboard). Decided by what the file is (deckin.js `isDeck`), nobody chooses.
    drop: function (f, into) { PORTAL.late.ask("shell-deckin", function () {      // the reader of a presentation comes after the shell (step WL1)
      var D = PORTAL.deckIn, P = PORTAL.shell.pages, BI = PORTAL.bringin;
      // what is made asks Upload a file on its surface first (step AF-A): slides of "slides", a data source of "data"
      var may = function (where) { var w = BI && BI.dropWhy ? BI.dropWhy(where) : ""; if (w && PORTAL.shell.say) PORTAL.shell.say(w); return !w; };
      if (D && /\.(pptx|potx|ppsx|pptm|potm|ppsm|ppt|pot|pps|md|markdown|html?)$/i.test(f.name || "")) { f.arrayBuffer().then(function (b) { if (D.isDeck(f.name, new Uint8Array(b))) { if (may("slides")) dkBring(f, into); } else if (P && P.can() && may("data")) P.bringSource(f); }); return; }
      if (P && P.can() && may("data")) P.bringSource(f);
    }); },
    bringDeck: function (into) { dkBring(null, into); },
    can: function () { return !document.documentElement.hasAttribute("data-file") && !viewer(); } };
  // ---- who is reading (the owner chose "roles and audit trail"). roles.json lists who is an editor and who a viewer, by the
  // address they sign in with at the web address; the page holds only the SHA-256 of each (engine/build/roles.py) and compares
  // it with that of the address Cloudflare Access says is signed in. An editor has every tool; a viewer reads, filters,
  // searches and downloads, with nothing to upload, edit or arrange. One fixed rule, nobody decides anything. This is a
  // convenience of the page, not a lock: a viewer still receives the page with its data. Not in a file, not in the artifact.
  var RO = {}, who = { role: "editor", name: "", known: false }, whoIn = Promise.resolve();
  try { RO = JSON.parse(document.getElementById("ro-data").textContent) || {}; } catch (e) { RO = {}; }
  function viewer() { return !!who && who.role === "viewer"; }      // also asked while the page is put together, before who reads is known
  function whoSet() { document.documentElement.toggleAttribute("data-viewer", viewer()); paintSec(); paintEdit(); paintUp(); }
  // By the company's directory groups (step SC-sign, observation 340): the block holds no list (`by: "groups"`); the page asks the
  // store who it is (`/api/store?who=1`) and takes its own role, the one rule every save is held to there (functions/api/store.js,
  // `roleOf`). Until it answers, and when it cannot, the page is a viewer: the store is the lock, the page only shows the tools.
  function whoHash(e) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join(""); });
  }
  if (RO.on && !SNAP && !HOSTED && !FILE && location.protocol === "https:" && window.fetch && window.crypto && crypto.subtle && window.TextEncoder) {
    var byGroups = RO.by === "groups", whoLate = false;
    who.role = byGroups || RO.others === "viewer" ? "viewer" : "editor";         // until the sign-in is known, and when it cannot be read
    whoIn = Promise.race([
      byGroups ? fetch("/api/store?who=1", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var e = j && j.ok && typeof j.you === "string" ? j.you.trim().toLowerCase() : "";
        if (j && j.ok && (j.role === "editor" || j.role === "viewer")) who.role = j.role;
        if (!e) return;
        return whoHash(e).then(function (h) { who.name = e; who.known = true; signedAs(h); });
      }).then(function () { if (whoLate) whoSet(); }, function () {}) :
      fetch("/cdn-cgi/access/get-identity", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var e = j && typeof j.email === "string" ? j.email.trim().toLowerCase() : ""; if (!e) return;
        return whoHash(e).then(function (h) {
          who.name = e; who.known = true; signedAs(h);
          who.role = (RO.editors || []).indexOf(h) >= 0 ? "editor" : (RO.viewers || []).indexOf(h) >= 0 ? "viewer" : who.role;
        });
      }),
      new Promise(function (res) { setTimeout(res, 1200); })]).then(function () { whoLate = true; whoSet(); }, function () { whoLate = true; whoSet(); });      // an answer after the wait is shown when it comes
    whoSet();
  }
  // the offline copy belongs to the person signed in (step SEC, the deep review's S9): another person signed in on this computer
  // finds it cleared, and the worker clears it at sign-out. Only a hash of the address is kept, never the address
  function signedAs(h) {
    var was = ""; try { was = localStorage.getItem("portal.signed") || ""; localStorage.setItem("portal.signed", h); } catch (x) {}
    if (was && was !== h && window.caches) caches.keys().then(function (keys) { keys.forEach(function (k) { if (k.indexOf("portal-") === 0) caches.delete(k); }); }).catch(function () {});
  }
  PORTAL.shell.who = function () { return { role: who.role, name: who.name, known: who.known, on: !!RO.on }; };
  PORTAL.shell.viewer = viewer;

  // ---- what was changed here (the audit trail): every change a reader makes with the app's tools is written down in this
  // browser with its time and its page: the last 200, shown in Settings and downloaded as a spreadsheet file. It is this browser's own
  // record. What everyone shares is recorded elsewhere: the history of the repository (data and code) and the sign-in log of
  // Cloudflare Access. A record shared between readers needs a store, which the portal does not have.
  var TR_KEY = "portal.trail", TR_MAX = 200, trails = [];
  try { var tr0 = JSON.parse(localStorage.getItem(TR_KEY) || "[]"); if (Array.isArray(tr0)) trails = tr0.filter(function (t) { return t && typeof t.what === "string" && typeof t.at === "string"; }).slice(0, TR_MAX).map(trId); } catch (e) {}
  // a line is known by when, what and where, so two tabs' lines are told apart and both stand (step HF13)
  function trId(t) { var s = t.at + "|" + t.what + "|" + (t.page || ""), h = 5381, i; for (i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; t.id = "t" + h.toString(36) + s.length.toString(36); return t; }
  function trClean(v) { var seen = {}; return (Array.isArray(v) ? v : []).filter(function (t) { return t && typeof t.what === "string" && typeof t.at === "string"; }).map(trId).filter(function (t) { return !seen[t.id] && (seen[t.id] = 1); }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; }).slice(0, TR_MAX); }
  tabWay(TR_KEY, { whole: true, now: function () { return trails; }, clean: trClean, take: function (v) { trails = trClean(v); } });
  function wrote(what, page) {
    if (FILE || HOSTED && !what) return;
    var h = page || (location.hash || "#home").slice(1), last = trails[0], now = new Date().toISOString();
    what = String(what || "").slice(0, 160); if (!what) return;
    if (last && last.what === what && last.page === h && now.slice(0, 16) === last.at.slice(0, 16)) return;      // the same thing within a minute is one line
    trails.unshift(trId({ at: now, what: what, page: h, who: who.name || "" })); trails = trails.slice(0, TR_MAX); if (shPend) { shPend.t.unshift(trails[0]); shPend.t = shPend.t.slice(0, 200); }
    try { localStorage.setItem(TR_KEY, JSON.stringify(trails)); } catch (e) {}
    shSoon();
  }
  // a line cleared by hand (step FX2, decision 5282): gone from this browser, and so from what is backed up; where the trail is shared the
  // store keeps its lines, so nothing is offered there
  function trailDrop(t) {
    if (shared.on) return; trails = trails.filter(function (x) { return x.id !== t.id; }); if (shPend) shPend.t = shPend.t.filter(function (x) { return x !== t; });
    try { localStorage.setItem(TR_KEY, JSON.stringify(trails)); } catch (e) {}
  }
  // ---- the shared store (the owner ticked "shared store behind sign-in"): at the web address, when the Pages project has a KV
  // namespace bound as DTC_STORE, the actions and decisions and the activity trail are shared by everyone who signs in
  // (functions/api/store.js: change the two together). The browser sends what it has and takes back what the store made of it
  // by one fixed rule (the later change of an action stays; what was removed stays removed; a line of the trail once). Without
  // the store, in a file or in the artifact, nothing is asked twice and everything stays in this browser as before. A viewer
  // reads what is shared and sends nothing. Nothing else goes there: no figures, no uploaded file, no arrangement.
  var SH_GONE = "portal.actions-gone", shBusy = null, shAgain = false, shT = 0, acWas = {};
  // Changes only (step SC-store, decision 4535): where the store answers from its objects (`objects` in its answer), the page keeps
  // the store's last stamp (`shAt`) and what changed here since it was sent (`shPend`: the actions changed, those removed, the trail's
  // new lines); a send carries only those with `since`, and takes back only what changed since. A return to the tab with nothing
  // changed is a read (GET ?since=), never a write. With the one key (no object binding) everything is sent and taken as before.
  var shAt = "", shObj = false, shMore = false, shPend = { a: {}, g: {}, t: [] };
  function acSig(a) { return JSON.stringify([a.kind, a.text, a.who, a.due, a.done]); }
  function acSnap() { acWas = {}; acts.forEach(function (a) { acWas[a.id] = acSig(a); }); }
  function goneGet() { try { var g = JSON.parse(localStorage.getItem(SH_GONE) || "{}"); return g && typeof g === "object" && !Array.isArray(g) ? g : {}; } catch (e) { return {}; } }
  function goneKeep(g) { try { var ids = Object.keys(g).sort(function (x, y) { return g[x] < g[y] ? 1 : -1; }).slice(0, 600), g2 = {}; ids.forEach(function (id) { g2[id] = g[id]; }); localStorage.setItem(SH_GONE, JSON.stringify(g2)); } catch (e) {} }
  function acStamp() {                                              // what changed since the last look gets the time of its change
    var now = new Date().toISOString(), have = {}, gone = goneGet(), any = false;
    acts.forEach(function (a) { have[a.id] = 1; if (acWas[a.id] !== acSig(a)) { a.ch = now; shPend.a[a.id] = 1; } });
    Object.keys(acWas).forEach(function (id) { if (!have[id]) { gone[id] = now; shPend.g[id] = 1; delete shPend.a[id]; any = true; } });
    if (any) goneKeep(gone);
    acSnap();
  }
  // what the store sent since the last stamp joined with what is here: of two forms of an action the one changed later stays,
  // one changed here and not yet sent stays; what was removed goes; a line of the trail once
  function shJoin(j) {
    var by = {}, gone = j.gone && typeof j.gone === "object" ? j.gone : {}, g = goneGet();
    acts.forEach(function (a, i) { by[a.id] = i; });
    acTidy(j.actions).forEach(function (a) { var i = by[a.id]; if (i === undefined) { acts.unshift(a); return; } if (shPend.a[a.id] && (acts[i].ch || "") > (a.ch || "")) return; acts[i] = a; });
    Object.keys(gone).forEach(function (id) { var t = String(gone[id] || ""); g[id] = t; acts = acts.filter(function (a) { return a.id !== id || shPend.a[id] && (a.ch || "") > t; }); });
    goneKeep(g);
    return (Array.isArray(j.trail) ? j.trail : []).concat(trails);
  }
  function trTidy(list) { var seen = {}; return list.filter(function (t) { if (!t || typeof t.what !== "string" || typeof t.at !== "string") return false; var k = t.at + "|" + t.what + "|" + (t.page || ""); if (seen[k]) return false; seen[k] = 1; return true; })
    .sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; }).slice(0, TR_MAX).map(trId); }
  function shTake(j) {
    if (!j || !j.ok || !j.store) { shared.can = false; return; }
    var first = !shared.on; shared.on = true; shared.you = String(j.you || "");
    shObj = !!j.objects; if (shObj && typeof j.at === "string") shAt = j.at; if (shObj && !j.delta) shMore = !!j.more;
    if (shObj && j.delta) trails = trTidy(shJoin(j));
    else {
      acts = acTidy(j.actions);
      try { if (j.gone && typeof j.gone === "object") localStorage.setItem(SH_GONE, JSON.stringify(j.gone)); } catch (e) {}
      if (Array.isArray(j.trail)) trails = trTidy(j.trail);
    }
    acSnap();
    try { localStorage.setItem(AC_KEY, JSON.stringify(acts)); localStorage.setItem(TR_KEY, JSON.stringify(trails)); } catch (e) {}
    document.documentElement.toggleAttribute("data-shared", true); acPaint(); if (first && panel) drawPanel();
    try { coTake(j.company); } catch (e) {}
    try { tpTake(j.templates); } catch (e) {}
    if (shObj) try { mineStart(); } catch (e) {}
  }
  function shSend() {
    if (!shared.can) return; if (shBusy) { shAgain = true; return; }
    var v = viewer(), out = shPend, url = "/api/store", o;
    shPend = { a: {}, g: {}, t: [] };
    if (v || shObj && shAt && !(out.t.length || Object.keys(out.a).length || Object.keys(out.g).length)) {      // nothing changed here: a read of what changed since
      if (shObj && shAt) url += "?since=" + encodeURIComponent(shAt); o = { credentials: "same-origin" };
    } else {
      var g = goneGet(), body;
      if (shObj && shAt) { var gg = {}; Object.keys(out.g).forEach(function (id) { if (g[id]) gg[id] = g[id]; });
        body = { actions: acts.filter(function (a) { return out.a[a.id]; }), gone: gg, trail: out.t, since: shAt }; }
      else body = { actions: acts, gone: g, trail: trails };      // the first send, and always with the one key: everything, as before
      o = { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
    }
    function back() { Object.keys(out.a).forEach(function (id) { shPend.a[id] = 1; }); Object.keys(out.g).forEach(function (id) { shPend.g[id] = 1; }); shPend.t = out.t.concat(shPend.t); }
    shBusy = fetch(url, o)
      .then(function (r) { if (!r.ok && !v) shRefused(r.status); if (!r.ok && r.status !== 401 && r.status !== 403) back(); return r.ok ? r.json() : null; })
      .then(shTake, function () { back(); if (!shared.on) shared.can = false; })
      .then(function () { shBusy = null; if (shAgain) { shAgain = false; shSend(); } });
  }
  // the older actions the store keeps beyond the latest shown (decision 4537): asked a page back, joined with those here
  function shOlder() {
    if (!shObj || !shMore) return Promise.resolve(false);
    var last = acts.reduce(function (m, a) { var k = a.ch && a.ch + "|" + a.id; return k && (!m || k < m) ? k : m; }, "");      // the oldest itself, its stamp with its id: of two of the same millisecond none is skipped (step FX16)
    return fetch("/api/store" + (last ? "?before=" + encodeURIComponent(last) : ""), { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.ok) return false; var have = {}; acts.forEach(function (a) { have[a.id] = 1; });
      acTidy(j.actions).forEach(function (a) { if (!have[a.id]) acts.push(a); }); shMore = !!j.more; acSnap(); acPaint(); return true;
    }, function () { return false; });
  }
  // a save the store refuses is said, once a visit for each reason, never silently dropped (step SEC): the change stays in this
  // browser. Three fixed sentences, so each speaks French and Spanish (the word list)
  var SH_NO = { 401: "Your sign-in has run out: sign in again to share your changes.", 403: "Only an editor changes what everyone sees: your change is kept in this browser only." },
    SH_NO_ELSE = "The shared store did not keep your change: it is kept in this browser only.", shSaid = {};
  function shRefused(st) { if (!SH_NO[st] && st !== 503 && st !== 413 && !shared.on) return;      // an address with no store at all says nothing
    var t = SH_NO[st] || SH_NO_ELSE; if (shSaid[t]) return; shSaid[t] = 1; say(t); }
  function shSoon() { if (!shared.can) return; clearTimeout(shT); shT = setTimeout(shSend, 700); }
  function shProbe() { if (FILE || HOSTED || location.protocol !== "https:") return; shared.can = true; acSnap(); shSend(); }
  PORTAL.shell.shared = function () { return { on: shared.on, you: shared.you, objects: shObj, more: shMore, at: shAt, older: shOlder }; };
  window.addEventListener("focus", function () { shSoon(); if (typeof mineSoon === "function") mineSoon(); }); document.addEventListener("visibilitychange", function () { if (!document.hidden) { shSoon(); if (typeof mineSoon === "function") mineSoon(); } });
  function trailPage(id) { return ROUTES[id] && PORTAL.shell.title ? PORTAL.shell.title(id) : id; }
  function trailXlsx() {
    PORTAL.sheet({ offer: offer }, PORTAL.company.productShort + "-activity", "Activity", ["When", "What", "Page", "Signed in as"], trails.map(function (t) { return [t.at.slice(0, 16).replace("T", " "), t.what, trailPage(t.page), t.who || ""]; }));
  }
  PORTAL.shell.trail = wrote; PORTAL.shell.trailList = function () { return trails.slice(); };

  // ---- the assistant (piece 9 of the studio, "A place for Madav.ai"; templates/assist.js, docs/assistant-interface.md). The
  // panel and the three ways in are assist.js's; the shell gives it what it reads the page with and draws what is described: a
  // presentation by the makers of a deck (dkItems, dkSlide, dkNew), a dashboard as a page of the reader's own (on new figures as
  // figures typed are kept, pgQuiet; on a data set as a template is used on one), a tile by the engine of the page that shows
  // (`assist` on LIVE.eng). Each drawing gives back its Undo. What is checked is checked by the page's own rules; nothing here
  // names a page, a section or a company. Not for a viewer, not in a file.
  var AS = PORTAL.assist || null, asMade = typeof WeakMap === "function" ? new WeakMap() : null;
  function asOff() { return !AS || FILE || !!SET || viewer() || document.documentElement.hasAttribute("data-file"); }
  function asPaint() { asIcon.hidden = true || asOff(); }      // step N2 (the owner's observation 75): off the bar, kept in the page; the panel opens from New > Create with Madav and stays docked from page to page
  function asEng() {                                                  // the engine of the page that shows, where it has one; a slide of one's own's adapter
    var e = editors[current], k = null; try { k = e && e.eng ? e.eng() : null; } catch (x) { k = null; }
    var L = PORTAL.kpiLive; if (k && L && L.eng[k] && L.eng[k].assist) return { k: k, E: L.eng[k] };
    var sm = /^slide-([a-z0-9]+)$/.exec(current || ""); return sm && slGet(sm[1]) && PORTAL.canvas ? { k: current, E: { assist: slAssist(sm[1]) } } : null;
  }
  // ---- a slide of one's own, as the assistant reads it and puts a tile on it (plan step S15; the engine's way in, `assist` on a page's
  // engine, given for a slide's canvas): what stands on it as tiles (toFlow), a tile described checked (a part, or a chart of another page,
  // which that page's own engine checks first), laid on its canvas by the one rule of tiles on a slide (slOn), and taken back. What was put
  // is remembered for this visit only (the card's Undo)
  var asOnSlide = {};
  function slAssist(id) {
    var C = PORTAL.canvas, KINDS0 = ["head", "para", "list", "steps", "quote", "fig", "table", "link"];
    function nid() { return "k" + Date.now().toString(36) + "a" + Math.random().toString(36).slice(2, 6); }
    function width(w) { w = Math.round(+w) || 6; var best = 6; [3, 4, 5, 6, 7, 8, 12].forEach(function (x) { if (Math.abs(x - w) < Math.abs(best - w)) best = x; }); return "w" + best; }
    return {
      bare: true, parts: true,
      read: function () {
        var s = slGet(id); if (!s) return { tiles: [] };
        var f = C.toFlow(slCanvas(id).objs, slWear(s).doc);
        return { tiles: f.items.slice(0, 40).map(function (it) { var o = { id: it.id, name: it.type === "far" ? it.name || "A chart" : it.title || String(it.note || "").split("\n")[0] || it.kind, form: it.type === "far" ? "chart" : it.kind };
          if (it.type === "far") o.from = it.from; else { if (it.title) o.title = it.title; if (it.note) o.text = String(it.note).slice(0, 800); if (it.val) o.value = it.val; } return o; }), left: f.left };
      },
      check: function (t) {
        if (!t || typeof t !== "object") return { why: "No tile was described." };
        if (t.kind) {
          if (KINDS0.indexOf(t.kind) < 0) return { why: "A part of this kind does not stand on a slide here." };
          var note = t.kind === "table" && t.rows ? t.rows.map(function (r) { return r.join(" | "); }).join("\n") : t.text || "";
          if (t.kind === "link" && !(t.to && ROUTES[t.to])) return { why: "A link leads to a page of the portal: say which (to)." };
          if (!String(t.title || "") && !note && !String(t.value || "") && t.kind !== "link") return { why: "This part says nothing." };
          var it = { id: nid(), type: "kpi", form: "text", kind: t.kind, title: t.title || "", note: note, val: t.value || "", size: width(t.w) }; if (t.to && ROUTES[t.to]) it.to = t.to;
          return { def: it };
        }
        if (!t.from) return { why: "A chart here shows the figures of a page: say which page (from)." };
        var L = PORTAL.kpiLive, E = L && L.eng[t.from];
        if (!E || !E.assist) return { why: "The page " + t.from + " is not ready or has no figures here." };
        var r = E.assist.check(Object.assign({}, t, { from: "", w: t.w })); if (r.why) return r;
        return { def: { id: nid(), type: "far", from: t.from, kpi: r.def, name: r.def.title || "", size: width(t.w) } };
      },
      put: function (list) {
        var s = slGet(id); if (!s) return "This slide is not here any more.";
        var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; if (ed && ed.slide === id) return "Close the slide's editing screen first: the tile is then put on the slide.";
        var r = slOn(id, list); if (!r) return "The slide could not take it: this browser may have no room left.";
        (list || []).forEach(function (d) { if (d && d.id) asOnSlide[d.id] = { sid: id, ids: r.ids }; });
        PORTAL.shell.redraw("slide-" + id); if (r.over) say("What was put on the slide lies over what stood there: the slide had no room left.");
        return "";
      },
      drop: function (ids) {
        var gone = {}, got = false; (ids || []).forEach(function (k) { var m = asOnSlide[k]; if (m && m.sid === id) { m.ids.forEach(function (x) { gone[x] = 1; }); delete asOnSlide[k]; got = true; } });
        if (!got) return false;
        var doc = cvRead(), c = doc.slides[id]; if (!c) return false;
        c.objs = (c.objs || []).filter(function (q) { return !gone[q.id]; }); cvKeep(); delete cvMem[id];
        wrote("Taken back from a slide: " + slName(slGet(id)), "slide-" + id); PORTAL.shell.redraw("slide-" + id); return true;
      }
    };
  }
  function asKind(h) { var g = asEng(); return h === "home" ? "home" : /^slide-/.test(h) ? "slide" : g ? "dashboard" : "page"; }
  function asTitle(h) { return h === "home" ? PORTAL.company.product : PORTAL.shell.title(h) || h; }
  function asPages() { return Object.keys(ROUTES).filter(function (k) { return k !== "home" && !/^bm-/.test(k) && ROUTES[k].view !== "data"; }).slice(0, 120).map(function (k) { return { key: k, title: asTitle(k) }; }); }
  function asWake(k) {
    var L = PORTAL.kpiLive; if (L && L.eng[k]) return;
    try { if (L && L.wake) L.wake(k); else if (/^page-/.test(k)) { PORTAL.shell.mount("sheet"); if (PORTAL.sheetWake) PORTAL.sheetWake(k); } else if (ROUTES[k]) PORTAL.shell.mount(ROUTES[k].view); } catch (x) {}
  }
  function asWait(keys) {                                             // the engines of these pages, made ready without being shown
    return new Promise(function (ok) { var n = 0; (function again() { var L = PORTAL.kpiLive || { eng: {} }; if (keys.every(function (k) { return L.eng[k]; }) || ++n > 30) { ok(); return; } setTimeout(again, 100); })(); });
  }
  function asCols(d) {                                                // a data set's columns with their kinds, as the reader took them
    var L = d.labels || {}, avg = d.avg || [], sums = d.sums || [];
    return (d.cols || []).map(function (k) { return { key: k, name: String(L[k] || k), kind: k === "month" ? "month" : d.dims && d.dims[k] ? "grouping" : sums.indexOf(k) >= 0 ? ((Array.isArray(avg) ? avg.indexOf(k) >= 0 : avg[k]) ? "figure averaged" : "figure added up") : "other" }; });
  }
  function asGlance() {                                               // for the suggestions: the kind of page and its first figure and grouping
    var h = here(), g = asEng(), r = { kind: asKind(h) };
    if (g && !g.E.assist.bare) { try { var x = g.E.assist.read(); r.m = (x.measures || [])[0] ? x.measures[0].name : ""; var gs = (x.groupings || []).filter(function (d) { return d.key !== "month" && d.values > 1 && d.values <= 12; })[0]; r.g = gs ? gs.name : ""; } catch (e) {} }
    return r;
  }
  function asRead() {                                                 // what shows now, with its figures (the owner chose "with its figures")
    var h = here(), g = asEng(), out = { kind: asKind(h), title: asTitle(h), key: h };
    if (h === "home") { out.documents = documents().slice(0, 60).map(function (d) { return { key: d.key, kind: d.kind, name: d.name, folder: d.folder || "" }; }); out.pages = asPages(); }
    if (g) { try { var r = g.E.assist.read(); Object.keys(r).forEach(function (k) { out[k] = r[k]; }); } catch (e) {} }
    var sm = /^slide-([a-z0-9]+)$/.exec(h);
    if (sm) {
      var s = slGet(sm[1]), dk = dkOf(sm[1]); if (s && s.lead) out.subtitle = s.lead;
      if (dk) out.presentation = { title: dk.title, slides: dk.slides.map(function (sid, i) { var x = slGet(sid); return { n: i + 1, title: x ? x.title : "", here: sid === sm[1] }; }) };
      var nt = PORTAL.shell.notes ? PORTAL.shell.notes.get(h) : ""; if (nt) out.notes = nt.slice(0, 1200);
    }
    if (!g && h !== "home") { var hs = hosts[ROUTES[h] ? ROUTES[h].view : ""], ap = hs && hs.shadowRoot && hs.shadowRoot.getElementById("app"); if (ap) out.text = String(ap.innerText || ap.textContent || "").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim().slice(0, 8000); }
    out.canAdd = !g ? "nothing: on this page a presentation or a dashboard is made instead" : g.E.assist.bare ? (g.E.assist.parts ? "a part (kind), or a chart of another page's figures (form, m, by, from)" : "a chart of another page's figures (form, m, by, from)") : "a chart of this page's figures (form, m, by), a chart of another page's figures (form, m, by, from), or a part (kind)";
    return out;
  }
  function asSources() {                                              // every source of figures: the reader's data sets, then the portal's pages
    var P = PORTAL.shell.pages, L = PORTAL.kpiLive || { eng: {}, pages: {} };
    var own = P && P.can() ? P.apart().filter(function (p) { return !pgNone(p.id); }).map(function (p) { var d = pgData(p.id); return d ? { id: p.id, title: String(p.title), rows: PORTAL.sources.rowsOf(d), columns: asCols(d) } : null; }).filter(Boolean) : [];
    var keys = Object.keys(L.pages || {}).filter(function (k) { return !/^(page|slide)-/.test(k) && (k.indexOf("ops-") === 0 ? !!ROUTES["operational-kpis"] : !!ROUTES[k]); });
    keys.forEach(asWake);
    return asWait(keys).then(function () {
      var L2 = PORTAL.kpiLive || { eng: {}, pages: {} };
      return { yours: own, pages: keys.map(function (k) { var E = L2.eng[k], c = []; try { c = E && E.cols ? E.cols() || [] : []; } catch (e) {} return { key: k, title: String(L2.pages[k] || k), measures: c.filter(function (x) { return x.kind === "m"; }).map(function (x) { return { key: x.k, name: x.label }; }), groupings: c.filter(function (x) { return x.kind !== "m"; }).map(function (x) { return { key: x.k, name: x.label }; }) }; }), links: asPages() };
    });
  }
  function asSource(id, n) {                                          // a data set's columns and first rows, with names in place of indices
    var d = /^[a-z0-9]{4,12}$/.test(String(id)) ? pgData(id) : null; if (!d) return null;
    return pgThen(id, function () { return asRows(pgData(id), id, n); });      // its first rows are read when asked (step DA3p2b)
  }
  function asRows(d, id, n) {
    var cols = d.cols || [], L = d.labels || {};
    return { id: id, title: d.title, rows: (d.rows || []).length, columns: cols.map(function (k) { return String(L[k] || k); }), kinds: asCols(d).map(function (c) { return c.kind; }),
      first: (d.rows || []).slice(0, n).map(function (r) { return r.map(function (v, i) { var k = cols[i]; return d.dims && d.dims[k] && typeof v === "number" ? d.dims[k][v] : v; }); }) };
  }
  // a dashboard's described tiles named by the figures' own keys (a column named by its name or its key, "rows" the count of rows)
  function asKeyed(d, data, left) {
    var by = {}, L = data.labels || {}, sums = data.sums || [], dims = Object.keys(data.dims || {}), tiles = [], months = (data.cols || []).indexOf("month") >= 0;
    (data.cols || []).forEach(function (k) { by[String(L[k] || k).toLowerCase()] = k; by[String(k).toLowerCase()] = k; });
    by.rows = "rows"; if (months) by.month = "month";
    function g(b) { var k = by[String(b).toLowerCase()]; return k && (k === "month" || dims.indexOf(k) >= 0) ? k : ""; }
    (d.tiles || []).forEach(function (x) {
      var m = by[String(x.m).toLowerCase()], nm = "“" + (x.title || x.m) + "”";
      if (m !== "rows" && sums.indexOf(m) < 0) { left.push(nm + " is left out: these figures have no figure called “" + x.m + "”."); return; }
      var ds = [], bad = []; (x.by || []).forEach(function (b) { var k = g(b); if (k) ds.push(k); else bad.push(b); });
      if (bad.length) { left.push(nm + " is left out: these figures have no grouping called “" + bad.join("”, “") + "”."); return; }
      var t = { form: x.form, m: "k:" + m, w: x.w }; if (ds.length) t.dims = ds.map(function (k) { return "k:" + k; }); else if (x.form === "table") t.dims = "rows";
      if (x.split) { var sp = g(x.split); if (sp) t.split = "k:" + sp; else left.push(nm + " is not split: these figures have no grouping called “" + x.split + "”."); }
      if (x.top) t.top = x.top; if (x.title) t.title = x.title; tiles.push(t);
    });
    return tiles.length ? { kind: "portal.template", by: "keys", name: String(d.title || "").slice(0, 60), tiles: tiles } : null;
  }
  // a presentation's transition, if the show has it. Its slides wear the theme chosen on the card, its whole look (the owner's observation
  // 16c): a ground a description still names is left out, and said
  function asLook(look, left) {
    var LK = tpLookAPI(), o = {}; if (!look) return o;
    if (look.move) { if (LK && LK.moves().some(function (x) { return x.k === look.move; })) o.move = look.move; else left.push("The transition “" + look.move + "” is not one the show has: the slides glide."); }
    return o;
  }
  function asTileLine(def, title) {
    var nm = def.type === "far" ? (def.name || (def.kpi && def.kpi.title) || "") : def.form === "text" ? (def.title || def.note || "").split("\n")[0] : def.title || "";
    return "A tile on “" + title + "”: " + String(nm || "as described").replace(/[.!?]+$/, "") + ".";      // its own words' stop is the line's
  }
  // what will be made, as the page sees it: { lines, left, stop, shape }. Nothing is changed here.
  function asPlan(d) {
    var left = [], h = here();
    if (d.make === "deck") {
      var n = d.slides.length, charts = 0, nolink = {}, lines = AS.words(d), stop = "";
      if (slideList.length + n > SL_MAX) stop = "This browser keeps up to " + SL_MAX + " slides of your own; this presentation needs " + n + ". Remove some slides first.";
      else if (decks.length >= DK_MAX) stop = "This browser keeps up to " + DK_MAX + " presentations. Remove one first.";
      d.slides.forEach(function (s) { s.parts.forEach(function (p) { if (p.kind === "chart") charts++; if (p.to && !ROUTES[p.to]) nolink[p.to] = 1; }); });
      var room = pgRoom(); if (charts > room) left.push("Only " + Math.max(0, room) + " of its " + charts + " charts can keep their figures in this browser: the others stay tables.");
      if (Object.keys(nolink).length) left.push("A link to " + Object.keys(nolink).join(", ") + ", which this portal does not have, is left out.");
      asLook(d.look, left);
      return { lines: lines, left: left, stop: stop, shape: AS.shape(d) };
    }
    if (d.make === "dashboard") {
      var head = AS.words(d)[0];
      if (pgFull()) return { lines: [head], left: [], stop: "This browser keeps up to " + PG_MAX + " dashboards and data sets. Remove one in Data sources first.", shape: AS.shape(d) };
      if (!IN || !IN.any) return { lines: [head], left: [], stop: "This copy of the portal cannot keep figures.", shape: AS.shape(d) };
      var got = d.source ? Promise.resolve(pgData(d.source) ? { data: pgData(d.source) } : null) : IN.any((d.title || "Figures") + ".csv", new TextEncoder().encode(AS.csv([d.columns].concat(d.rows))));
      return got.then(function (r) {
        if (!r || !r.data) return { lines: [head], left: [], stop: "There is no data set with the id “" + d.source + "” here (list_sources names them).", shape: AS.shape(d) };
        var data = r.data, tpl = d.tiles.length ? asKeyed(d, data, left) : null, cols = asCols(data), L2 = [head];
        var of = function (k) { return cols.filter(function (c) { return c.kind === k; }).map(function (c) { return c.name; }); };
        L2.push("Read as: " + [of("month").length ? "the month from " + of("month")[0] : "", of("figure added up").length ? "added up: " + of("figure added up").slice(0, 5).join(", ") : "", of("figure averaged").length ? "averaged: " + of("figure averaged").slice(0, 4).join(", ") : "", of("grouping").length ? "grouped by " + of("grouping").slice(0, 5).join(", ") : ""].filter(Boolean).join("; ") + ".");
        if (tpl) tpl.tiles.forEach(function (t) { var x = d.tiles.filter(function (y) { return y.title === t.title || y.m.toLowerCase() === String(t.m).slice(2).toLowerCase() || (data.labels && String(data.labels[t.m.slice(2)] || "").toLowerCase() === y.m.toLowerCase()); })[0]; if (x) L2.push(AS.tileWords(x)); });
        else { if (d.tiles.length) left.push("None of the tiles described fits these figures: the dashboard is built by the portal's fixed rules instead."); L2.push("Its tiles built at once by the portal's fixed rules."); }
        if (asMade) asMade.set(d, { tpl: tpl });
        var sh = AS.shape(d); if (tpl) sh.tiles = tpl.tiles.map(function (t) { return { form: t.form, w: t.w }; });
        return { lines: L2, left: left, stop: "", shape: sh };
      }, function (e) { return { lines: [head], left: [], stop: (e && (e.words || e.message)) || "These figures could not be read.", shape: AS.shape(d) }; });
    }
    var g = asEng(), title = asTitle(h);
    if (!g) return { lines: [AS.tileWords ? AS.tileWords(d) : "A tile"], left: [], stop: "A tile is added to a dashboard or a slide: open one first.", shape: AS.shape(d) };
    var need = d.from && !(PORTAL.kpiLive && PORTAL.kpiLive.eng[d.from]); if (need) asWake(d.from);
    return (need ? asWait([d.from]) : Promise.resolve()).then(function () {
      var r = g.E.assist.check(d); if (r.why) return { lines: [AS.tileWords ? AS.tileWords(d) : "A tile"], left: [], stop: r.why, shape: AS.shape(d) };
      if (asMade) asMade.set(d, { def: r.def, k: g.k });
      return { lines: [asTileLine(r.def, title)], left: [], stop: "", shape: AS.shape(d) };
    });
  }
  // draws it: { key, title, undo }. `o.theme`: the theme a presentation's slides wear, chosen on its card ("" the default's)
  function asMake(d, o) {
    if (asOff()) return Promise.reject(new Error("Nothing can be drawn in this copy of the portal."));
    var back = location.hash || "#home", into = docInto, theme = o && typeof o.theme === "string" ? o.theme : ""; docInto = null;
    if (d.make === "deck") {
      if (slideList.length + d.slides.length > SL_MAX || decks.length >= DK_MAX) return Promise.reject(new Error("This browser has no room for this presentation. Remove some slides first."));
      var sets = {}, ids = [], left = [], look = asLook(d.look, left);
      return d.slides.reduce(function (pr, s, si) {
        return pr.then(function () {
          var parts = s.parts.filter(function (p) { return !(p.kind === "link" && !ROUTES[p.to]); }).map(function (p, pi) {
            if (p.kind === "chart") return { kind: "chart", rows: p.rows, cols: p.cols, key: si + ":" + pi, title: p.title || "", size: "w" + p.w };
            return { kind: p.kind, title: p.title || "", note: p.kind === "table" ? p.rows.map(function (r) { return r.join(" | "); }).join("\n") : p.text || "", size: "w" + p.w, val: p.value || "", to: p.to && ROUTES[p.to] ? p.to : "" };
          });
          return dkItems(parts, sets, d.title).then(function (r) {
            r.items.forEach(function (it, i) { var p = parts[i]; if (it.form === "text") { if (p.val) it.val = p.val; if (p.to) it.to = p.to; } });
            var id = dkSlide(s.title, s.lead, r.items, theme); ids.push(id);
            if (s.say && PORTAL.shell.notes) PORTAL.shell.notes.set("slide-" + id, s.say);
          });
        });
      }, Promise.resolve()).then(function () {
        docInto = into; var extra = { sets: sets }, lk = tpLook(look); if (lk) extra.look = lk;
        var dk = dkNew(d.title, ids, extra); docInto = null; wrote("Presentation drawn from a description: " + dk.title, "slide-" + ids[0]);
        location.hash = "#slide-" + ids[0];
        return { key: "slide-" + ids[0], doc: "deck-" + dk.id, title: dk.title, undo: function () {
          var own = Object.keys(dk.sets || {}).map(function (k) { return dk.sets[k]; }); dkRemove(dk.id); own.forEach(function (sid) { if (pagesData[sid]) pgRemove(sid, true); });
          location.hash = back === "#slide-" + ids[0] ? "#home" : back; wrote("Presentation taken back: " + dk.title);
        } };
      });
    }
    if (d.make === "dashboard") {
      var made = (asMade && asMade.get(d)) || null;
      var keep = function (id, p) { if (SEC) { SEC.claim("page-" + id); if (into && into !== "none") SEC.put("page-" + id, into); } pgRoute(p); };
      var done = function (id, title) {
        wrote("Dashboard drawn from a description: " + title, "page-" + id); location.hash = "#page-" + id;
        return { key: "page-" + id, doc: "page-" + id, title: title, undo: function () { if (location.hash === "#page-" + id) location.hash = back === "#page-" + id ? "#home" : back; pgRemove(id, true); } };
      };
      if (d.source) {
        var base = pgBase(d.source), bd = pagesData[base]; if (!bd) return Promise.reject(new Error("There is no data set with this id here."));
        if (pgFull()) return Promise.reject(new Error("This browser keeps up to " + PG_MAX + " dashboards. Remove one in Data sources first."));
        var tpl = made ? made.tpl : (d.tiles.length ? asKeyed(d, pgData(base) || bd, []) : null);
        var nid = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, "a"), when = new Date().toISOString(), tt = String(d.title || bd.title).slice(0, 60);
        var p = { id: nid, title: tt, file: bd.source.file, when: when, of: base }, own = { of: base, title: tt, source: { file: "", rows: 0 } }; if (tpl) own.tpl = tpl; if (bd.filters) own.filters = bd.filters;
        return IN.keep({ data: own, name: "", when: when }, "page:" + nid).then(function () { if (PORTAL.ideabox) PORTAL.ideabox.made("dash:page-" + nid);
          var l = pgList(); l.push(p); localStorage.setItem(PG_KEY, JSON.stringify(l)); pagesData[nid] = own; keep(nid, p); return done(nid, tt);
        }, function (e) { return keptWhy(e).then(function (why) { throw new Error(why); }); });
      }
      return pgQuiet((d.title || "Figures") + ".csv", new TextEncoder().encode(AS.csv([d.columns].concat(d.rows))), d.title, { tpl: function (data) { return d.tiles.length ? asKeyed(d, data, []) : null; } }).then(function (r) {
        var id = r.key.slice(5), p = pgList().filter(function (x) { return x.id === id; })[0]; if (p) keep(id, p); return done(id, r.title);
      });
    }
    var g = asEng(); if (!g) return Promise.reject(new Error("A tile is added to a dashboard or a slide: open one first."));
    var m = asMade && asMade.get(d), def = m && m.k === g.k ? m.def : null;
    if (!def) { var r = g.E.assist.check(d); if (r.why) return Promise.reject(new Error(r.why)); def = r.def; }
    var err = g.E.assist.put([def]); if (err) return Promise.reject(new Error(err));
    if (asMade) asMade.delete(d);
    wrote("A tile drawn from a description", here());
    return Promise.resolve({ key: "", doc: "", title: def.title || def.name || "", undo: function () { var L = PORTAL.kpiLive, E = (L && L.eng[g.k]) || g.E; if (E && E.assist) E.assist.drop([def.id]); } });
  }
  var KIT = AS ? { el: el, icon: icon, say: say, trail: wrote, viewer: viewer, file: function () { return asOff() && !viewer(); },
    doc: function () { var h = here(); return docKey(h) || h; }, docOf: function (key) { return docKey(key) || key; }, title: function () { var h = here(); return h === "home" ? "" : asTitle(h); },
    glance: asGlance, read: asRead, sources: asSources, source: asSource, plan: asPlan, make: asMake,
    themes: function (id, leave) { return thDrop({ id: id, manage: viewer() ? null : function () { if (leave) leave(); thOpen(); } }); },      // the one dropdown of themes, the default chosen: a presentation's slides wear the one chosen (plan step S15; step EN2)
    prev: function (shape) { var at = 0; (shape && shape.slides || []).some(function (x, i) { if (x.parts && x.parts.length) { at = i; return true; } return false; }); return tpPrev(shape, at); },      // the first slide that holds something
    into: function (f) { docInto = f || null; },      // the folder a description drawn from the Templates screen goes into (a comment had swallowed this line since piece 9: round step R4)
    opened: function (on) { asIcon.classList.toggle("on", !!on); asIcon.setAttribute("aria-pressed", String(!!on)); barMeasure(); } } : null;
  function asMount() { asPaint(); if (AS && KIT && !asOff()) { try { AS.mount(KIT); AS.hello(); } catch (e) {} } }
  PORTAL.shell.assist = AS ? { open: function () { if (!asOff()) AS.open(); }, fromDescription: function (into) { if (asOff()) return; if (G8) tpOpen(into || null, { bring: "desc" }); else AS.fromWindow(into); }, can: function () { return !asOff(); } } : null;
  // the first route waits for the blocks that stand after the shell (plan step PF6b, `PORTAL.late`): the shell is drawn while they travel
  // the first page waits for the slides read from the browser's database too (`cvReady`, plan step PF3b)
  var begun = false, begT = 0; function begin() { Promise.all([PORTAL.late(), cvReady, lang === "en" ? 0 : PORTAL.late.of("shell-words")]).then(begin0); } function begin0() { if (begun) return; begun = true; clearTimeout(begT); pagesOnly(); whoSet(); try { slCarry(); } catch (e) {} asMount(); route(); try { thCame(); } catch (e) {} cvIn.then(function () { try { exGive(); } catch (e) {} }); try { shProbe(); } catch (e) {} }
  // the slides of one's own carried to their canvas and the themes they wear read, once the default theme is in force (step S10a)
  var slidesIn = brandIn.then(null, function () {}).then(function () { return cvReady; }).then(slBoot, slBoot).then(null, function () {});      // carried and worn once the slides are read (plan step PF3b)
  Promise.all([fontsIn.then(null, function () {}), pagesIn, whoIn, brandIn, heroIn, slidesIn]).then(begin, begin);
  // after a second and a half the app begins though something above has not answered, but never before the kept pages are in (step
  // DA3p2a: a large data source is read in parts, which takes longer than that, and a route answered before its page's record is in
  // lands on the home), nor before the home's band and the default theme are (step FX3: the first opening of a new version, slower as the
  // records move, drew the band's default over the one the person made, and a change of it was then kept without the rest); should the
  // browser's store itself never answer, the app begins all the same after half a minute
  setTimeout(function () { Promise.all([pagesIn, brandIn, heroIn]).then(begin, begin); if (!begun) begT = setTimeout(begin, 28500); }, 1500);      // begun, it waits for nothing more (step FX16: a page at rest fires no timer)
})();
