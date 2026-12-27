// The workspace: everything a user keeps, described by one document with a version (docs/workspace-contract.md).
//
// What a user keeps is written to this browser as before, under the names each tool chose (localStorage) and as records
// (IndexedDB, through PORTAL.ingest). This script is the one place that knows how those are one document:
//
//   PORTAL.workspace.read()        -> a promise of the whole document
//   PORTAL.workspace.write(doc)    -> everything kept here replaced by what the document holds
//   PORTAL.workspace.watch(fn)     -> fn(head) a moment after anything of the workspace changed (where an account will listen)
//   PORTAL.workspace.sections      -> the front page's sections as the user arranged them: order, their own, hidden, what stands where
//
// A part of the document is named in PARTS with the name it is kept under; whatever else is kept under a name of the
// portal's own goes along under "more", so a later feature is carried without any work. The document holds values and
// descriptions only, never code. This script runs before the shell: it puts the user's sections into the front page's block
// (sx-data) before anything reads it, as brand.js does for the company's settings.
(function () {
  "use strict";
  var V = 1, KEY = "portal.workspace", KIND = "portal.workspace", OWN = /^(portal\.|portal-)/, FILE = document.documentElement.hasAttribute("data-file");
  // a part of the document -> the name it is kept under in this browser. Only a few words each: the contract lists them.
  var PARTS = [
    ["company", "portal.company"], ["admin", "portal.admin"], ["site", "portal.site"], ["themes", "portal.themes"], ["pages", "portal.pages"], ["slides", "portal.slides"], ["canvas", "portal.canvas"], ["layouts", "portal.slide-layouts"], ["decks", "portal.decks"], ["shelf", "portal.shelf"], ["templates", "portal.templates"], ["conversations", "portal.assist"],
    ["arrangements", "portal.widgets"], ["measures", "portal.measures"], ["filters", "portal.saved-filters"], ["bookmarks", "portal.bookmarks"],
    ["labels", "portal-labels"], ["show", "portal.show"], ["notes", "portal.notes"], ["story", "portal.story"],
    ["actions", "portal.actions"], ["activity", "portal.trail"], ["slideviews", "portal.slide-views"],
    ["settings.text", "portal-prefs"], ["settings.face", "portal-theme"], ["settings.language", "portal.lang"]
  ];
  // kept for this device or this visit only: never part of the document
  var LOCAL = function (k) { return !!ONLY[k] || /-by$/.test(k); }, ONLY = {      // (`<name>-by`: what the tabs of this browser say to each other of a name, PORTAL.join.tabs)
     "portal-normal": 1, "portal.file-notes": 1, "portal-whole": 1, "portal.apart": 1, "portal.workspace": 1, "portal.bm-go": 1, "portal.wall": 1, "portal.presenter": 1, "portal.recent": 1, "portal.tpl-company": 1, "portal.editor": 1, "portal.icon-last": 1, "portal.panel": 1, "portal.quick": 1, "portal.sums": 1, "portal.offers": 1, "portal.colour-last": 1, "portal.dividers": 1, "portal.watch": 1, "portal.drive-keep": 1, "portal.mine": 1, "portal.canvas-db": 1, "portal.canvas-new": 1, "portal.saveas-said": 1, "portal.unsaved": 1, "portal.bringing": 1, "portal.left": 1 };
  // what can be put in a folder: a slide, a presentation, a page from a file (a section of the build, `doc-<id>`, until step CL8: one
  // kept in a folder or on the shelf is let go as it is read), and since step HO2 a data source by the key of its tile
  var PLACED = /^(slide-[a-z0-9]{1,40}|deck-[a-z0-9]{1,40}|page-[a-z0-9]{1,40}|data-[a-z0-9]{1,40})$/, MADE = /^(data|dashboard|presentation)$/;      // MADE: the list of the home a folder was made under (step HO2)
  var subs = [], quiet = 0, timer = null, OWN_MAX = 48;      // the user's own folders (sections), folders inside folders among them (step N9)

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function parse(t, d) { try { var v = JSON.parse(t); return v == null ? d : v; } catch (e) { return d; } }
  function id6() { var s = ""; while (s.length < 8) s += Math.random().toString(36).slice(2); return s.slice(0, 8).replace(/[^a-z0-9]/g, "a"); }
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function ids(a, n) { var seen = {}; return (Array.isArray(a) ? a : []).map(String).filter(function (x) { return /^[a-z0-9][a-z0-9-]{0,39}$/.test(x) && !seen[x] && (seen[x] = 1); }).slice(0, n); }

  // ---- the head: which workspace this is, and its sections. Small, kept under one name; made on the first visit.
  function sound(h) {
    h = h && typeof h === "object" && !Array.isArray(h) ? h : {};
    var s = h.sections && typeof h.sections === "object" ? h.sections : {}, seen = {}, place = {};
    var own = (Array.isArray(s.own) ? s.own : []).filter(function (o) { return o && /^sec-[a-z0-9]{4,12}$/.test(String(o.id)) && !seen[o.id] && (seen[o.id] = 1); }).slice(0, OWN_MAX)
      .map(function (o) { var r = { id: String(o.id), name: text(o.name, 60) || "New section", ask: text(o.ask, 160) }, c = String(o.c || ""); if (/^#[0-9a-fA-F]{6}$/.test(c)) r.c = c.toUpperCase(); if (/^sec-[a-z0-9]{4,12}$/.test(String(o["in"] || ""))) r["in"] = String(o["in"]); if (MADE.test(String(o.k || ""))) r.k = String(o.k); return r; });
    var have = {}; own.forEach(function (o) { have[o.id] = o; });
    own.forEach(function (o) {                                        // a folder inside a folder: its parent must be a folder of one's own, never itself or below it, six deep at most
      if (!o["in"]) return; var at = o["in"], n = 0, seen2 = {}; seen2[o.id] = 1;
      while (at) { if (!have[at] || seen2[at] || ++n > 6) { delete o["in"]; return; } seen2[at] = 1; at = have[at]["in"]; }
    });
    Object.keys(s.place && typeof s.place === "object" ? s.place : {}).slice(0, 400).forEach(function (k) { var to = String(s.place[k]); if (PLACED.test(k) && /^[a-z0-9][a-z0-9-]{0,39}$/.test(to)) place[k] = to; });
    var file = {}; Object.keys(s.file && typeof s.file === "object" && !Array.isArray(s.file) ? s.file : {}).slice(0, 400).forEach(function (k) { var to = String(s.file[k]); if (PLACED.test(k) && (to === "none" || /^sec-[a-z0-9]{4,12}$/.test(to))) file[k] = to; });
    var out = { order: ids(s.order, 60), own: own, hidden: [], place: place };      // `hidden`: the build's sections switched off, until step CL8; the document keeps its shape
    if (Object.keys(file).length) out.file = file; if (s.fv === 1) out.fv = 1;
    return { v: V, id: typeof h.id === "string" && h.id !== "undefined" && /^[a-z0-9]{6,16}$/.test(h.id) ? h.id : id6(), name: text(h.name, 80), made: typeof h.made === "string" ? h.made.slice(0, 30) : new Date().toISOString(),
      changed: typeof h.changed === "string" ? h.changed.slice(0, 30) : "", sections: out };
  }
  var head = sound(FILE ? null : parse(get(KEY), null));
  // the folders as another tab of the browser keeps them (step HF13): every tab holds the head and writes it whole a moment after anything changes in it, so a folder made in one was gone as the
  // other next kept anything. The shell takes them in by the one rule of two tabs' work (`tabWay`, PORTAL.join.tabs)
  var tabs = { says: true, now: function () { return head; }, clean: function (v) { return v && typeof v === "object" && v.id ? sound(v) : JSON.parse(JSON.stringify(head)); }, take: function (v) { head = sound(v); lay(); } };
  function relay() { keep(); lay(); touch(); }
  function keep() { if (FILE) return; quiet++; try { localStorage.setItem(KEY, JSON.stringify(head)); } catch (e) {} quiet--; }
  if (!FILE && !get(KEY)) keep();                                    // the first visit: what was kept before under its own names is this workspace's from now on

  // ---- something of the workspace changed: the head says when, and whoever listens is told a moment later. Every tool
  // writes through localStorage's own setItem and removeItem, so this is the one seam; a record (an uploaded file, a page's
  // table) is told by the shell through touch().
  function touch() {
    if (FILE || quiet) return;
    clearTimeout(timer); timer = setTimeout(function () { head.changed = new Date().toISOString(); keep(); subs.forEach(function (f) { try { f(JSON.parse(JSON.stringify(head))); } catch (e) {} }); }, 400);
  }
  if (!FILE) try {
    var SP = Storage.prototype, set0 = SP.setItem, del0 = SP.removeItem;
    // (the slides' canvases, the largest text kept, are not read back before each write to see whether they changed: the text last
    // written under that name through this seam is remembered, and forgotten when it is removed, cleared or written by another tab;
    // plan step PF3)
    var BIG = "portal.canvas", last = null, clr0 = SP.clear;
    SP.setItem = function (k, v, old) { var mine = this === localStorage && OWN.test(k) && !LOCAL(k), big = mine && String(k) === BIG, was = mine ? (big && last != null ? last : typeof old === "function" ? old() : this.getItem(k)) : null; if (big) last = null; set0.apply(this, arguments); if (big) last = String(v); if (mine && was !== String(v)) touch(); };
    SP.removeItem = function (k) { var had = this === localStorage && OWN.test(k) && !LOCAL(k) && this.getItem(k) != null; if (String(k) === BIG) last = null; del0.apply(this, arguments); if (had) touch(); };
    if (typeof clr0 === "function") SP.clear = function () { last = null; return clr0.apply(this, arguments); };
    if (window.addEventListener) window.addEventListener("storage", function (e) { if (!e.key || e.key === BIG) last = null; });
  } catch (e) {}

  // ---- the sections. The front page's block of sections (sx-data) is the page's, empty as it is built (the build's own sections
  // left with the built-in pages, step CL8). The user's own sections are laid into it by one fixed rule: in the order kept, with
  // whatever it does not name after it.
  var base = null;                                                   // the block as the page was built with it, before anything was laid into it
  function lay() {
    var box = document.getElementById("sx-data"); if (!box) return;
    if (base == null) base = box.textContent;                        // laid again from the page's own block whenever the folders change (step N9)
    var sx = parse(base, {});
    if (FILE) return;                                                // a downloaded file carries the sections and folders it was saved with
    carry();
    var S = head.sections, by = {}, out = [];
    S.own.forEach(function (o) { if (!by[o.id]) by[o.id] = { id: o.id, name: o.name, door: o.name, ask: o.ask, icon: "grid", own: true, tiles: [] }; });
    S.order.forEach(function (id) { if (by[id]) { out.push(by[id]); delete by[id]; } });
    S.own.forEach(function (o) { if (by[o.id]) { out.push(by[o.id]); delete by[o.id]; } });
    if (!S.order.length && !S.own.length) { box.textContent = base; return; }      // nothing arranged: the block stays the page's, byte for byte
    sx.sections = out;
    // the folders as the home draws them, so a downloaded HTML file shows them (read-only) with no workspace of its own
    if (S.own.length) { var fo = { list: S.own.map(function (o) { var r = { id: o.id, name: o.name }; if (o.c) r.c = o.c; if (o["in"]) r["in"] = o["in"]; if (o.k) r.k = o.k; return r; }), file: {} }; Object.keys(S.place).concat(Object.keys(S.file || {})).forEach(function (k) { var f = folder(k); if (f) fo.file[k] = f; }); sx.folders = fo; }
    box.textContent = JSON.stringify(sx).replace(/</g, "\\u003c");
  }
  // ---- folders (step N9, the owner's observation 75: "A · Folder cards row"). The user's own sections are the folders: a colour
  // each (`c`), a folder inside a folder (`in`), in the order kept. Which folder a
  // document stands in is `file` (`{ key: "sec-…" | "none" }`); a document put in a folder of one's own before N9 (its `place`) stands
  // there still: a workspace kept before N9 is carried once (`fv`).
  function ownOf(id) { return head.sections.own.filter(function (o) { return o.id === id; })[0] || null; }
  function folder(key) {
    if (FILE) { var fd = filed(); return fd.file[key] || null; }
    var f = (head.sections.file || {})[key];
    if (f === "none") return null; if (f && ownOf(f)) return f;
    if (/^slide-/.test(key)) return null;                               // a slide's place is the page of slides it stands in, not a folder
    var p = head.sections.place[key]; return p && ownOf(p) ? p : null;
  }
  function filed() { var sx = parse((document.getElementById("sx-data") || {}).textContent, {}); var f = sx.folders && typeof sx.folders === "object" ? sx.folders : {}; return { list: Array.isArray(f.list) ? f.list : [], file: f.file && typeof f.file === "object" ? f.file : {} }; }
  function carry() {
    var S = head.sections; if (S.fv === 1) return;
    Object.keys(S.place).forEach(function (k) {
      var to = S.place[k]; if (!/^(deck|page)-/.test(k)) return;
      if (ownOf(to)) { S.file = S.file || {}; if (!S.file[k]) S.file[k] = to; }
    });
    S.fv = 1; head = sound(head); keep();
  }
  lay();
  function shown() { var sx = parse((document.getElementById("sx-data") || {}).textContent, {}); return (sx.sections || []).filter(function (s) { return s && s.id; }); }
  // where a slide or a page of the user's own stands: the section it was put in while that section shows, else nowhere (round step
  // R2, the owner's observation 49: "a slide lives in exactly one place"; the older rule that put a slide in no folder in the first
  // section that holds tiles is gone)
  function holds(s) { return !!(s && s.own); }
  // Piece 3 of the studio: the sections are the user's folders. A document put in a folder stands there while it shows.
  function of(key) {
    var to = head.sections.place[key], l = shown();
    if (to === "none") return null;                                  // a document taken out of every folder
    return to && l.some(function (s) { return s.id === to; }) ? to : null;
  }
  var next = null;                                                   // the section a new slide or page is being made in
  var sections = {
    shown: function () { return shown().map(function (s) { return { id: s.id, name: s.name, own: !!s.own, holds: holds(s) }; }); },
    // a document opened in this browser, when (this device only: `portal.recent`, never part of the document). The home lists
    // documents newest first by the later of this and the time the document itself was made or changed.
    opened: function (key) {
      var r = parse(get("portal.recent"), {}); if (!r || typeof r !== "object" || Array.isArray(r)) r = {};
      if (arguments.length < 2) return typeof r[key] === "string" ? r[key] : "";
      if (FILE || !PLACED.test(key)) return "";
      r[key] = new Date().toISOString(); var ks = Object.keys(r).sort(function (a, b) { return r[b] < r[a] ? -1 : 1; }).slice(0, 120), o = {}; ks.forEach(function (k) { o[k] = r[k]; });
      try { localStorage.setItem("portal.recent", JSON.stringify(o)); } catch (e) {} return o[key];
    },
    kept: function () { return JSON.parse(JSON.stringify(head.sections)); },
    of: of,
    // the whole arrangement at once (the Sections window saves it): cleaned by the same rule as what is read
    set: function (s) {
      var was = head.sections.place, H = head.sections, own = (Array.isArray(s.own) ? s.own : []).map(function (o) { var k = o && ownOf(o.id), r = Object.assign({}, o); if (k && !("c" in r) && k.c) r.c = k.c; if (k && !("in" in r) && k["in"]) r["in"] = k["in"]; if (k && !("k" in r) && k.k) r.k = k.k; return r; });      // a folder's colour and parent stay (step N9), and the kind it was made under
      head = sound({ id: head.id, name: head.name, made: head.made, changed: head.changed, sections: { order: s.order, own: own, hidden: s.hidden, place: s.place || was, file: s.file || H.file, fv: H.fv } });
      var real = {}; head.sections.own.forEach(function (o) { real[o.id] = 1; });
      Object.keys(head.sections.place).forEach(function (k) { if (head.sections.place[k] !== "none" && !real[head.sections.place[k]]) delete head.sections.place[k]; });      // what stood in a section that is gone goes back to where it stands by itself
      var F = head.sections.file || {}; Object.keys(F).forEach(function (k) { if (F[k] !== "none" && !ownOf(F[k])) delete F[k]; });
      head = sound(head); keep(); lay(); touch();
    },
    // ---- the folders (step N9): what the home's row of folder cards reads and changes. Each change is kept at once and the front
    // page's block laid again, so a folder made in place is a folder at once.
    folders: function () { return (FILE ? filed().list : head.sections.own).map(function (o) { return { id: o.id, name: o.name, c: o.c || "", "in": o["in"] || "", k: o.k || "" }; }); },
    folder: folder,
    file: function (key, fid) { if (FILE || !PLACED.test(key)) return; var S = head.sections; S.file = S.file || {}; if (fid && ownOf(fid)) S.file[key] = fid; else S.file[key] = "none"; relay(); },
    unfile: function (key) { var F = head.sections.file; if (!F || !F[key]) return; delete F[key]; relay(); },      // a data source removed for good (step HO2)
    // a folder made: in the folder it is made in (or at the top), at the end of the folders there -> its id, or null when there are 48.
    // `kind`: the list of the home it is made under (step HO2, observation 496), kept as its `k`; under All none
    make: function (name, c, parent, kind) {
      if (FILE || head.sections.own.length >= OWN_MAX) return null; var id = sections.newId(), o = { id: id, name: text(name, 60) || "New folder", ask: "" };
      if (c) o.c = c; if (parent && ownOf(parent)) o["in"] = parent; if (kind) o.k = kind; head.sections.own.push(o); head = sound(head); relay(); return ownOf(id) ? id : null;
    },
    rename: function (id, name) { var o = ownOf(id), t = text(name, 60); if (!o || !t) return; o.name = t; relay(); },
    colour: function (id, c) { var o = ownOf(id); if (!o) return; if (/^#[0-9a-fA-F]{6}$/.test(String(c || ""))) o.c = String(c).toUpperCase(); else delete o.c; relay(); },
    // a folder put inside another (or at the top: null); never inside itself or a folder below it
    nest: function (id, parent) { var o = ownOf(id); if (!o) return false; if (parent) o["in"] = parent; else delete o["in"]; head = sound(head); var n = ownOf(id); relay(); return (n["in"] || "") === (parent || ""); },
    // the folders in a new order (those named first, in that order; the rest after, as they stood)
    order: function (keys) { var S = head.sections, first = []; (keys || []).forEach(function (k) { var o = ownOf(k); if (o && first.indexOf(o) < 0) first.push(o); }); S.own = first.concat(S.own.filter(function (o) { return first.indexOf(o) < 0; })); relay(); },
    // a folder deleted: the documents and folders in it go to the folder above it (or the top); the slides of its own page of slides
    // stand by themselves, filed in that folder above. Nothing else is lost. -> the head as it stood, for Undo
    remove: function (id) {
      var S = head.sections, o = ownOf(id); if (!o) return null; var was = JSON.parse(JSON.stringify(S)), up = o["in"] || "";
      S.own.forEach(function (x) { if (x["in"] === id) { if (up) x["in"] = up; else delete x["in"]; } });
      S.file = S.file || {};
      Object.keys(S.file).forEach(function (k) { if (S.file[k] === id) { if (up) S.file[k] = up; else delete S.file[k]; } });
      Object.keys(S.place).forEach(function (k) { if (S.place[k] !== id) return; delete S.place[k]; if (up) S.file[k] = up; });
      S.own = S.own.filter(function (x) { return x !== o; }); S.order = S.order.filter(function (x) { return x !== id; });
      head = sound(head); relay(); Object.defineProperty(was, "to", { value: JSON.parse(JSON.stringify(head.sections)) }); return was;
    },
    back: function (was) { if (!was || FILE) return; head.sections = sound({ sections: was.to && PORTAL.join ? PORTAL.join.three(was.to, was, head.sections) : was }).sections; relay(); },      // laid on what stands now: what was filed or made since, in another tab too, stays
    put: function (key, sec) { if (sec) head.sections.place[key] = sec; else delete head.sections.place[key]; head = sound(head); keep(); touch(); },
    drop: function (key) { if (head.sections.place[key]) { delete head.sections.place[key]; keep(); touch(); } },
    // "the next slide or page made here belongs to this section": claimed only while that section still shows
    begin: function (sec) { next = sec; },
    claim: function (key) { var here = (location.hash || "").replace(/^#/, ""); if (next && next === here) sections.put(key, next); else next = null; },
    newId: function () { var id; do { id = "sec-" + id6().slice(0, 6); } while (head.sections.own.some(function (o) { return o.id === id; })); return id; }
  };

  // ---- the shelf (plan step S12b; the owner's observation 28e: "Both: Archive and Recently deleted"): documents of the home put away.
  // An archived one is kept for as long as the user likes; a deleted one for seven days, after which it is removed the next time the
  // app is opened (this browser's own: there is no server). Each is kept whole, as values (`doc`: what its kind took out of what is
  // kept, so nothing else of the app needs to know it is put away): { v: 1, archived: [{ key, kind, name, note, when, doc }],
  // deleted: [the same] }, under `portal.shelf`. This script holds the rule alone (what is kept, how many days are left, what is past
  // them by a clock handed in); what a kind of document takes out and puts back is the shell's to say (PORTAL.shell.shelf).
  var SHELF = "portal.shelf", DAYS = 7, DAYS_OF = { source: 30 }, DAY = 864e5;
  function shelfClean(v) {
    v = v && typeof v === "object" && !Array.isArray(v) ? v : {};
    var seen = {};
    function list(a) {
      return (Array.isArray(a) ? a : []).filter(function (x) { return x && typeof x === "object" && PLACED.test(String(x.key)) && !seen[x.key] && x.doc && typeof x.doc === "object" && !Array.isArray(x.doc) && (seen[x.key] = 1); })
        .map(function (x) { var t = Date.parse(x.when), n = Math.floor(+x.days); return Object.assign({ key: String(x.key), kind: text(x.kind, 24), name: text(x.name, 120), note: text(x.note, 120), when: new Date(isNaN(t) ? Date.now() : t).toISOString(), doc: x.doc }, n > 0 && n <= 365 ? { days: n } : null); });      // every one of them, however many: none leaves the list before its days are over (step VS1b); a date that cannot be read is now: the document is never lost for it
    }
    return { v: 1, archived: list(v.archived), deleted: list(v.deleted) };
  }
  function shelfDays(e) { e = e || {}; return e.days || DAYS_OF[e.kind] || DAYS; }      // what holds figures of its own waits thirty days (step VS1, the point D79): a data source, and a dashboard that is one (`days`); every other document seven
  var shelf = {
    days: DAYS, daysOf: function (kind) { return shelfDays({ kind: kind }); }, term: shelfDays,
    read: function () { return shelfClean(FILE ? null : parse(get(SHELF), null)); },
    // kept whole, or not at all: false when the browser refuses it (no room); an empty shelf leaves nothing behind
    keep: function (s) {
      if (FILE) return false; s = shelfClean(s);
      try { if (s.archived.length || s.deleted.length) localStorage.setItem(SHELF, JSON.stringify(s)); else localStorage.removeItem(SHELF); return true; } catch (e) { return false; }
    },
    // how many days a deleted document still has (a day begun counts), by the clock handed in
    left: function (e, now) { var t = Date.parse((e || {}).when); return isNaN(t) ? 0 : Math.max(0, Math.ceil((t + shelfDays(e) * DAY - (now == null ? Date.now() : +now)) / DAY)); },
    // what is past its seven days is removed: -> the entries that went (their kind then drops what a file kept for them)
    sweep: function (now) {
      var s = shelf.read(), t = now == null ? Date.now() : +now, gone = s.deleted.filter(function (e) { return Date.parse(e.when) + shelfDays(e) * DAY <= t; });
      if (!gone.length) return [];
      s.deleted = s.deleted.filter(function (e) { return gone.indexOf(e) < 0; });
      return shelf.keep(s) ? gone : [];
    }
  };

  // ---- what is kept of one's own sources (step DM3, section 17.2: "Old pasted sources cleaned (the 50 per browser), a rule for what is
  // kept"). ONE rule, asked by the Sources window, the cap of the dashboards made from one's own figures and the carry into the person's
  // own object (the shell part `MINE` that carries it), so the browser and the object keep alike:
  //   - a source that anything still uses (a dashboard drawn from it or linked to it, a chart of it on a slide, a tile or another page)
  //     is never set aside and never removed; what "uses" means is the shell's to see, handed in as a function;
  //   - an unused one whose last use (brought in, opened, changed or brought back) is older than `days` goes to the list of older
  //     sources: it stays whole and working at its address, only listed apart, and it no longer counts against the cap;
  //   - nothing is ever deleted by this rule: the person brings one back or removes it themselves (Remove, a click that is confirmed).
  // Its values (the defaults; the company's settings `keep` may change them): days 90 (0: nothing is ever set aside), which "typed"
  // (typed or pasted figures alone) or "all" (every source of one's own). Each entry of `portal.pages` keeps its own times as values:
  // `seen` (last opened or changed, a day at most once), `aside` (when set aside), `back` (when brought back).
  var KEEP = { days: 90, which: "typed" }, KEEP_MAX = 3650;
  function stamp(t) { var n = Date.parse(t); return isNaN(n) ? 0 : n; }
  var keeps = {
    defaults: function () { return { days: KEEP.days, which: KEEP.which }; },
    // the values cleaned: a whole number of days, 0 or 7 to 3650 (outside: the nearest), "typed" or "all"
    opts: function (g) {
      g = g && typeof g === "object" && !Array.isArray(g) ? g : {};
      var d = g.days === 0 || g.days === "0" ? 0 : Math.round(+g.days);
      return { days: d === 0 ? 0 : isNaN(d) || g.days == null || g.days === "" ? KEEP.days : Math.max(7, Math.min(KEEP_MAX, d)), which: g.which === "all" ? "all" : "typed" };
    },
    typed: function (p) { return !!p && (!p.file || /^(Typed|Pasted) figures/.test(String(p.file))); },
    // the last time a source was used: brought in, opened or changed, brought back
    last: function (p) { return Math.max(stamp((p || {}).when), stamp((p || {}).seen), stamp((p || {}).back)); },
    older: function (p) { return !!p && !!stamp(p.aside); },
    // the sources due to be set aside now: -> their ids. used(id) -> true when anything uses it (never set aside then)
    due: function (list, used, now, o) {
      o = keeps.opts(o); var t = now == null ? Date.now() : +now; if (!o.days) return [];
      return (Array.isArray(list) ? list : []).filter(function (p) {
        return p && p.id && !keeps.older(p) && (o.which === "all" || keeps.typed(p)) && keeps.last(p) + o.days * DAY <= t && !(typeof used === "function" && used(String(p.id)));
      }).map(function (p) { return String(p.id); });
    },
    // the list with these set aside (now), or one brought back (its `back` now, so it waits a whole span again): new lists, nothing removed
    aside: function (list, ids, now) { var at = new Date(now == null ? Date.now() : +now).toISOString(); return (Array.isArray(list) ? list : []).map(function (p) { if (!p || ids.indexOf(String(p.id)) < 0 || keeps.older(p)) return p; var q = Object.assign({}, p); q.aside = at; return q; }); },
    back: function (list, id, now) { var at = new Date(now == null ? Date.now() : +now).toISOString(); return (Array.isArray(list) ? list : []).map(function (p) { if (!p || String(p.id) !== String(id)) return p; var q = Object.assign({}, p); delete q.aside; q.back = at; return q; }); },
    // a source opened or changed: its `seen` written once a day at most (-> the new list, or null when nothing changes)
    seen: function (list, id, now) {
      var t = now == null ? Date.now() : +now, day = new Date(t).toISOString().slice(0, 10), hit = null;
      var out = (Array.isArray(list) ? list : []).map(function (p) { if (!p || String(p.id) !== String(id) || String(p.seen || "").slice(0, 10) === day) return p; hit = Object.assign({}, p); hit.seen = new Date(t).toISOString(); return hit; });
      return hit ? out : null;
    },
    // in use and older, in their order: older ones the longest unused first
    split: function (list) {
      var a = Array.isArray(list) ? list.filter(function (p) { return p; }) : [];
      return { live: a.filter(function (p) { return !keeps.older(p); }), older: a.filter(keeps.older).sort(function (x, y) { return keeps.last(x) - keeps.last(y); }) };
    },
    // the room left under a cap: only sources in use count (an older one never takes a used one's place, and none is dropped)
    room: function (list, cap) { return Math.max(0, cap - keeps.split(list).live.length); }
  };

  // ---- the document. read() puts it together from what is kept; apart() and write() are its way back.
  // a name held elsewhere (plan step PF3b): the slides' canvases live in the browser's database, `portal.canvas` no longer in the small
  // store; the shell hands its text (`hold`), listed as if it stood there, written back through the name as before
  var HELD = {}, READY = [];
  function local() {
    var out = {}; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (OWN.test(k) && !LOCAL(k)) out[k] = localStorage.getItem(k); } } catch (e) {}
    Object.keys(HELD).forEach(function (k) { if (out[k] == null) { var v = null; try { v = HELD[k](); } catch (e) {} if (typeof v === "string") out[k] = v; } });
    return out;
  }
  function val(t) { var v = parse(t, undefined); return v === undefined || typeof v === "number" || typeof v === "boolean" ? t : v; }      // a text that is no JSON, or a bare figure, stays the text it is
  function raw(v) { return typeof v === "string" ? v : JSON.stringify(v); }
  function isFile(k) { return k === "company" || k.indexOf("company|") === 0 || /^theme:[a-z0-9]{1,40}$/.test(k) || /^tpl:[a-z0-9-]{1,60}$/.test(k) || /^deckend:(cover|closing)-[a-z0-9]{4,12}$/.test(k); }      // a design theme's logos, pictures, emblem and slides (the default's `company`, every other's `theme:<id>`), and a presentation's own cover's or closing's (`deckend:<page>-<id>`, step N12): files, not figures
  function doc(loc, kept) {
    var d = { kind: KIND, v: V, id: head.id, name: head.name, made: head.made, changed: head.changed, when: new Date().toISOString(), app: (PORTAL.company || {}).product || "",
      sections: JSON.parse(JSON.stringify(head.sections)), settings: {}, datasets: {}, files: {}, more: {} }, used = {};
    PARTS.forEach(function (p) {
      if (loc[p[1]] == null) return; used[p[1]] = 1;
      var at = p[0].split("."); if (at.length === 2) d[at[0]][at[1]] = val(loc[p[1]]); else d[p[0]] = val(loc[p[1]]);
    });
    Object.keys(loc).sort().forEach(function (k) { if (!used[k]) d.more[k] = loc[k]; });
    Object.keys(kept || {}).sort().forEach(function (k) { (isFile(k) ? d.files : d.datasets)[k] = kept[k]; });
    return d;
  }
  // a document -> { local: { name: text }, kept: { record name: record }, head }: what is written back. A backup made
  // before the workspace had a document ({ kind: "portal.backup", local, kept }) is read the same way.
  // A document or backup made before the names were neutral says dtc-<name>: each is read under its name of today (PORTAL.renamed).
  var nm = PORTAL.renamed || function (k) { return typeof k !== "string" || k.indexOf("dtc-") !== 0 ? k : k === "dtc-portal:flow" ? "portal.flow" : k.indexOf("dtc-portal:") === 0 ? "portal.edit:" + k.slice(11) : "portal." + k.slice(4); };
  function apart(d) {
    if (!d || typeof d !== "object" || Array.isArray(d)) return null;
    var loc = {}, kept = {};
    if (d.kind === "portal.backup" || d.kind === "dtc-backup") {
      if (!d.local || typeof d.local !== "object" || Array.isArray(d.local) || !d.kept || typeof d.kept !== "object" || Array.isArray(d.kept)) return null;
      Object.keys(d.local).forEach(function (k) { var n = nm(k); if (OWN.test(n) && !LOCAL(n) && typeof d.local[k] === "string" && (loc[n] == null || k === n)) loc[n] = d.local[k]; });
      return { local: loc, kept: d.kept, head: sound(parse(d.local[KEY] || d.local["dtc-workspace"], null)), when: d.when };
    }
    if ((d.kind !== KIND && d.kind !== "dtc-workspace") || typeof d.v !== "number" || d.v > V) return null;
    PARTS.forEach(function (p) { var at = p[0].split("."), v = at.length === 2 ? (d[at[0]] || {})[at[1]] : d[p[0]]; if (v != null) loc[p[1]] = raw(v); });
    Object.keys(d.more && typeof d.more === "object" ? d.more : {}).forEach(function (k) { var n = nm(k); if (OWN.test(n) && !LOCAL(n) && typeof d.more[k] === "string" && loc[n] == null) loc[n] = d.more[k]; });
    [d.datasets, d.files].forEach(function (g) { Object.keys(g && typeof g === "object" && !Array.isArray(g) ? g : {}).forEach(function (k) { kept[k] = g[k]; }); });
    return { local: loc, kept: kept, head: sound({ id: d.id, name: d.name, made: d.made, changed: d.changed, sections: d.sections }), when: d.when };
  }
  // the records of the browser's database; where they could not be read there is no copy at all, never one without them (step HF12). A browser that opens no database keeps none
  function records() { var IN = PORTAL.ingest; return IN && IN.everything ? IN.everything().then(null, function (e) { if (e && e.none) return {}; throw new Error("What is kept here could not be read from this browser, so no file was made."); }) : Promise.resolve({}); }

  // ---- a document from someone else (step SEC2, the deep review's S5 first half): Restore and Continue from my drive write a document
  // made in another browser, so before anything of it is kept, every name and record is cleaned by the same rules as one's own work
  // when it is read: values only (`plain`: no key that reaches an object's make, nothing nested past DEEP, no function), a text that is
  // no JSON kept only when no markup can begin in it, and each kind by its own reader's rule. A reader's rule is published beside that
  // rule, on its own component, as `keptRules` ({ "<name kept under>": fn(value) -> value | undefined to leave it out, "@files":
  // fn(record, name), "@data": fn(record, name) }), so no script loads before another to register it and the workspace names no kind.
  // clean(parts) -> { local, kept, head, when, out }: `out` counts what was left out (names, values, records).
  var DEEP = 64, BAD_KEY = { "__proto__": 1, "constructor": 1, "prototype": 1 };
  function bytes(v) { return (typeof ArrayBuffer !== "undefined" && (v instanceof ArrayBuffer || ArrayBuffer.isView(v))) || (typeof Blob !== "undefined" && v instanceof Blob); }
  function plain(v, d, n) {                                          // the value cleaned in place; undefined when it is no value at all
    if (v === null || typeof v === "string" || typeof v === "boolean") return v;
    if (typeof v === "number") { if (isFinite(v)) return v; n.out++; return undefined; }
    if (typeof v !== "object") { n.out++; return undefined; }        // a function, a symbol, a big integer, undefined
    if (bytes(v)) return v;                                           // a file's own bytes: read by its reader, never set as markup
    if (d > DEEP) { n.out++; return undefined; }
    if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) { var x = plain(v[i], d + 1, n); v[i] = x === undefined ? null : x; } return v; }
    Object.keys(v).forEach(function (k) {
      if (BAD_KEY[k]) { delete v[k]; n.out++; return; }
      var y = plain(v[k], d + 1, n); if (y === undefined) delete v[k]; else v[k] = y;
    });
    if (Object.prototype.hasOwnProperty.call(v, "__proto__")) { delete v.__proto__; n.out++; }
    return v;
  }
  function rules() {                                                  // every reader's published rules, gathered when a document is written
    var out = {}, P = PORTAL;
    Object.keys(P).forEach(function (c) {
      var R = P[c] && typeof P[c] === "object" ? P[c].keptRules : null; if (!R || typeof R !== "object") return;
      Object.keys(R).forEach(function (k) { if (typeof R[k] === "function") (out[k] = out[k] || []).push(R[k]); });
    });
    return out;
  }
  function byRules(fns, v, n, name) {
    for (var i = 0; fns && i < fns.length; i++) { var w; try { w = fns[i](v, name); } catch (e) { w = undefined; } if (w === undefined) { n.out++; return undefined; } v = w; }
    return v;
  }
  function clean(a) {
    if (!a || typeof a !== "object") return null;
    var R = rules(), n = { out: 0 }, loc = {}, kept = {}, L = a.local && typeof a.local === "object" ? a.local : {}, K = a.kept && typeof a.kept === "object" ? a.kept : {};
    Object.keys(L).forEach(function (k) {
      var t = L[k]; if (typeof t !== "string" || !OWN.test(k) || LOCAL(k)) { n.out++; return; }
      var v; try { v = JSON.parse(t); } catch (e) { if (t.indexOf("<") < 0) loc[k] = t; else n.out++; return; }      // a word kept as it is
      if (typeof v === "string" && v.indexOf("<") >= 0) { n.out++; return; }
      if (v === null || typeof v !== "object") { if (!R[k]) { loc[k] = t; return; } }
      else v = plain(v, 0, n);
      if (v === undefined) return;
      if (R[k]) { v = byRules(R[k], v, n, k); if (v === undefined) return; }
      loc[k] = JSON.stringify(v);
    });
    Object.keys(K).forEach(function (k) {
      if (BAD_KEY[k]) { n.out++; return; }
      var r = plain(K[k], 0, n); if (r === undefined) return;
      r = byRules(R[isFile(k) ? "@files" : "@data"], r, n, k); if (r !== undefined) kept[k] = r;
    });
    return { local: loc, kept: kept, head: sound(a.head), when: a.when, out: n.out };
  }

  // ---- a document's pieces (observation 436): each dashboard (`page-<id>`) and each presentation (`deck-<id>`, with its slides; a slide
  // in no presentation `slide-<id>`). What belongs to a piece, in any name: a thing of a list whose id is one of its ids, a name that is
  // one or ends in one (`page-<id>`, `page:<id>`, `slide-<id>`, `cover-<id>`), at the top or one level down. Its mark is what is kept of
  // it as one short value, the same whatever order it was written in: its parts in the names the document holds them in (when a
  // dashboard was last opened, `seen`, left out), its records' names and dates.
  function ofIds(k, ids) { k = String(k); return ids.some(function (i) { return k === i || k.slice(-i.length - 1) === "-" + i || k.slice(-i.length - 1) === ":" + i; }); }
  function cut(v, ids, depth, out) {                                  // v without the piece's parts; the parts go to `out`
    if (Array.isArray(v)) return v.filter(function (x) { var i = x && typeof x === "object" && typeof x.id === "string" ? x.id : null; if (i != null && ids.indexOf(i) >= 0) { out.push(x); return false; } return true; })
      .map(function (x) { return depth < 1 && x && typeof x === "object" ? cut(x, ids, depth + 1, out) : x; });
    if (!v || typeof v !== "object") return v;
    var r = {}; Object.keys(v).forEach(function (k) { if (ofIds(k, ids)) { var o = {}; o[k] = v[k]; out.push(o); } else r[k] = depth < 1 && v[k] && typeof v[k] === "object" ? cut(v[k], ids, depth + 1, out) : v[k]; });
    return r;
  }
  function steady(v) { return Array.isArray(v) ? "[" + v.map(steady).join(",") + "]" : v && typeof v === "object" ? "{" + Object.keys(v).sort().filter(function (k) { return k !== "seen"; }).map(function (k) { return JSON.stringify(k) + ":" + steady(v[k]); }).join(",") + "}" : JSON.stringify(v === undefined ? null : v); }
  function hash(t) { var a = 0xdeadbeef, b = 0x41c6ce57; for (var i = 0; i < t.length; i++) { var c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (b >>> 0).toString(36) + (a >>> 0).toString(36); }
  var NO_MARK = { "portal.example": 1, "portal.shelf": 1 };
  function pieces(d) {
    var a = d && d.local && d.kept ? d : apart(d); if (!a) return [];
    var L = function (k) { var v = parse(a.local[k], null); return Array.isArray(v) ? v : []; }, inDeck = {}, out = [];
    L("portal.decks").forEach(function (k) { if (k && /^[a-z0-9]{1,40}$/.test(String(k.id))) { var s = (Array.isArray(k.slides) ? k.slides : []).map(String); s.forEach(function (x) { inDeck[x] = 1; }); out.push({ key: "deck-" + k.id, ids: [String(k.id)].concat(s) }); } });
    L("portal.pages").forEach(function (p) { if (p && /^[a-z0-9]{1,40}$/.test(String(p.id))) out.push({ key: "page-" + p.id, ids: [String(p.id)] }); });
    L("portal.slides").forEach(function (s) { if (s && /^[a-z0-9]{1,40}$/.test(String(s.id)) && !inDeck[s.id]) out.push({ key: "slide-" + s.id, ids: [String(s.id)] }); });
    out.forEach(function (p) {
      p.names = Object.keys(a.local).filter(function (k) { var o = []; if (!NO_MARK[k]) cut(parse(a.local[k], null), p.ids, 0, o); return o.length > 0; }).sort();
      p.recs = Object.keys(a.kept).filter(function (k) { return ofIds(k, p.ids); }).sort();
    });
    return out;
  }
  function mark(p, d) {
    var a = d ? (d.local && d.kept ? d : apart(d)) : null, loc = a ? a.local : local(), IN = PORTAL.ingest, parts = {};
    // in this browser, every name it is kept under, not only the example's: a change kept under a name the example does not hold (a tile's
    // name or icon, a saved filter, a column's look, a comment) is the person's change too (step FX3)
    (a ? p.names || [] : Object.keys(loc).filter(function (k) { return !NO_MARK[k]; }).sort()).forEach(function (k) { var o = []; cut(parse(loc[k], null), p.ids, 0, o); if (o.length) parts[k] = o.map(steady).sort(); });
    var rec = function (r) { return r ? String(r.name || "") + "|" + String(r.when || "") : ""; };      // a record's name and when: its head says them (step DA3p2b)
    return Promise.all((p.recs || []).map(function (k) { return a ? Promise.resolve(rec(a.kept[k])) : IN && IN.kept ? (IN.head || IN.kept)(k).then(rec, function () { return ""; }) : Promise.resolve(""); }))
      .then(function (rs) { return Object.keys(parts).length || rs.some(Boolean) ? hash(steady({ parts: parts, recs: rs })) : ""; });
  }

  // ---- one piece as this browser keeps it (step DRV2, a dashboard that follows the person): `only` is `cut`'s other half, the value
  // cut down to the piece's parts where they stand (a thing of a list by its id, a name at the top or one level down), so `give` puts
  // it back as it was. The names a mark leaves out and this device's own record of what was carried (`portal.mine`) are not part of it.
  function only(v, ids, depth) {
    if (Array.isArray(v)) { var l = v.filter(function (x) { return x && typeof x === "object" && typeof x.id === "string" && ids.indexOf(x.id) >= 0; }); return l.length ? l : undefined; }
    if (!v || typeof v !== "object") return undefined;
    var r = {}, any = false;
    Object.keys(v).forEach(function (k) { var x = ofIds(k, ids) ? v[k] : depth < 1 && v[k] && typeof v[k] === "object" ? only(v[k], ids, depth + 1) : undefined; if (x !== undefined) { r[k] = x; any = true; } });
    return any ? r : undefined;
  }
  function piece(ids) {
    var loc = local(), out = {}, parts = {};
    Object.keys(loc).sort().forEach(function (k) { if (NO_MARK[k] || k === "portal.mine") return; var o = only(parse(loc[k], null), ids, 0); if (o !== undefined) { out[k] = JSON.stringify(o); parts[k] = steady(o); } });
    return { local: out, mark: Object.keys(out).length ? hash(steady(parts)) : "" };
  }

  PORTAL.workspace = {
    tabs: tabs,
    v: V, kind: KIND, parts: PARTS.map(function (p) { return p.slice(); }), sections: sections, shelf: shelf, keeps: keeps,
    head: function () { return JSON.parse(JSON.stringify(head)); },
    rename: function (name) { head.name = text(name, 80); keep(); touch(); },
    watch: function (fn) { if (typeof fn === "function") subs.push(fn); },
    touch: touch,
    hold: function (k, fn, ready) { if (OWN.test(k) && !LOCAL(k) && typeof fn === "function") { HELD[k] = fn; if (typeof ready === "function") READY.push(ready); } },      // `ready()`: a promise that it can be handed over (a backup made before the slides had been read held none: step HF10)
    read: function () { return Promise.all(READY.map(function (f) { return f(); })).then(records).then(function (kept) { return doc(local(), kept); }); },
    apart: apart,
    clean: clean,
    // a document's pieces and a piece's mark (observation 436): `pieces(doc)` -> [{ key, ids, names, recs }]; `mark(piece[, doc])` -> a
    // promise of what is kept of it in this browser (or in the document) as one short value, "" when nothing of it is kept
    pieces: pieces,
    mark: mark,
    // `piece(ids)` -> { local: { name: text }, mark }: what this browser keeps of one piece, in the names it is kept under (step DRV2)
    piece: piece,
    // the document added beside what is kept, as `add` does, piece by piece (observation 436): the pieces of `skip` (lists of ids) are
    // left out of it; those of `fresh` replace what this browser keeps of them (their parts and records go first, then the document's
    // are added). Everything else as `add`: what the browser lacks is added, nothing replaced.
    give: function (d, plan) {
      var a = d && d.local && d.kept && d.head ? d : apart(d); if (!a) return Promise.reject(new Error("not a workspace"));
      var IN = PORTAL.ingest, skip = (plan && plan.skip) || [], fresh = (plan && plan.fresh) || [], gone = [];
      skip.forEach(function (ids) {
        Object.keys(a.local).forEach(function (k) { var o = [], v = parse(a.local[k], undefined); if (v && typeof v === "object") { var r = cut(v, ids, 0, o); if (o.length) a.local[k] = JSON.stringify(r); } });
        Object.keys(a.kept).forEach(function (k) { if (ofIds(k, ids)) delete a.kept[k]; });
      });
      if (fresh.length) {
        var now = local(); quiet++;
        try { Object.keys(now).forEach(function (k) { if (NO_MARK[k]) return; var v = parse(now[k], undefined), o = [], r = v; if (!v || typeof v !== "object") return; fresh.forEach(function (ids) { r = cut(r, ids, 0, o); }); if (o.length) localStorage.setItem(k, JSON.stringify(r)); }); } finally { quiet--; }
        Object.keys(a.kept).forEach(function (k) { if (fresh.some(function (ids) { return ofIds(k, ids); })) gone.push(k); });
      }
      return gone.reduce(function (p, k) { return p.then(function () { return IN && IN.forget ? IN.forget(k).then(null, function () {}) : null; }); }, Promise.resolve())
        .then(function () { return PORTAL.workspace.add(a); });
    },
    // everything kept here replaced by the document, cleaned first (`clean`: it may come from someone else). The records first: if the
    // browser will not keep them, nothing else changes.
    write: function (d) {
      var a = d && d.local && d.kept && d.head ? d : apart(d); a = a && clean(a); if (!a) return Promise.reject(new Error("not a workspace"));
      var IN = PORTAL.ingest;
      return (IN && IN.restore ? IN.restore(a.kept) : Promise.resolve()).then(function () {
        quiet++;
        try { Object.keys(local()).forEach(function (k) { localStorage.removeItem(k); }); Object.keys(a.local).forEach(function (k) { localStorage.setItem(k, a.local[k]); }); if (PORTAL.shell && PORTAL.shell.tabs) PORTAL.shell.tabs.settle(); } finally { quiet--; }
        head = a.head; head.changed = new Date().toISOString(); keep();
      });
    },
    // a document added beside what is kept, nothing replaced (step NV1: the example "added once beside it"). Cleaned first, as
    // write's. One rule for every part: a list of things with ids takes the things it lacks, an object the names it lacks (two
    // levels deep, so a presentation's slides join the canvas), a value already kept stays; a record is kept only where none is.
    // The default design theme of the document becomes a theme of the list beside the ones kept, never the default: its values
    // go with its entry (`co`) and its files under its own name (`theme:<id>`), so nothing the user wears changes.
    add: function (d) {
      var a = d && d.local && d.kept && d.head ? d : apart(d); a = a && clean(a); if (!a) return Promise.reject(new Error("not a workspace"));
      var IN = PORTAL.ingest, now = local(), TH = "portal.themes", CO = "portal.company";
      function idOf(x) { return x && typeof x === "object" && !Array.isArray(x) && typeof x.id === "string" ? x.id : null; }
      function join(was, add, depth) {
        if (Array.isArray(was) && Array.isArray(add)) {
          var have = {}; was.forEach(function (x) { var i = idOf(x); have[i != null ? "#" + i : JSON.stringify(x)] = 1; });
          add.forEach(function (x) { var i = idOf(x), k = i != null ? "#" + i : JSON.stringify(x); if (!have[k]) { have[k] = 1; was.push(x); } });
          return was;
        }
        if (was && add && typeof was === "object" && typeof add === "object" && !Array.isArray(was) && !Array.isArray(add)) {
          Object.keys(add).forEach(function (k) { if (BAD_KEY[k]) return; if (!(k in was)) was[k] = add[k]; else if (depth < 2) was[k] = join(was[k], add[k], depth + 1); });
          return was;
        }
        return was;
      }
      var th = parse(a.local[TH], null), co = parse(a.local[CO], null), rename = {};
      if (th && typeof th === "object" && Array.isArray(th.list)) {      // the document's default theme, made an ordinary theme of the list
        th.list = th.list.map(function (e) { if (!e || e.id !== th.def) return e; var r = Object.assign({}, e); if (co && typeof co === "object") r.co = co; rename.company = "theme:" + e.id; return r; });
        delete th.def; a.local[TH] = JSON.stringify(th);
      }
      delete a.local[CO];
      var kept = {}; Object.keys(a.kept).forEach(function (k) { kept[rename[k] || k] = a.kept[k]; });
      // the band in force in the document is its default theme's (step DT2): it goes with that theme, among its files, never in the place
      // of the band this browser shows
      if (rename.company && kept.hero && typeof kept.hero === "object") { var tr = kept[rename.company] && typeof kept[rename.company] === "object" ? kept[rename.company] : {}; tr.hero = kept.hero; kept[rename.company] = tr; delete kept.hero; }
      var names = Object.keys(kept);
      return (IN && IN.kept && IN.keep ? names.reduce(function (p, k) {
        return p.then(function () { return IN.kept(k, true).then(function (r) { return r ? null : IN.keep(kept[k], k); }); });
      }, Promise.resolve()) : Promise.resolve()).then(function () {
        quiet++;
        try {
          Object.keys(a.local).forEach(function (k) {
            var t = a.local[k], had = now[k];
            if (had == null) { localStorage.setItem(k, t); return; }
            var x = parse(had, undefined), y = parse(t, undefined);
            if (x && y && typeof x === "object" && typeof y === "object") localStorage.setItem(k, JSON.stringify(join(x, y, 0)));
          });
        } finally { quiet--; }
        var S = head.sections, P = (a.head && a.head.sections) || {};
        Object.keys(P.place || {}).forEach(function (k) { if (!(k in S.place)) S.place[k] = P.place[k]; });
        head = sound(head); head.changed = new Date().toISOString(); keep();
      });
    }
  };
})();
