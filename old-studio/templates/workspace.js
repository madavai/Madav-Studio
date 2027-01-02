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
  // what the document is, its names and the head's rule: packages/ground-keeping/src/workspace-one-document.ts, made here once as a piece of keeping-app-alone.js and reached through the bridge. Every rule is taken back
  // as it is, never wrapped: the seam below asks `LOCAL` at each writing
  var FILE = document.documentElement.hasAttribute("data-file"), KD = PORTAL.cutKeepingAppAlone.workspaceDocument({ chance: function () { return Math.random(); }, written: function () { return new Date().toISOString(); }, product: function () { return (PORTAL.company || {}).product || ""; }, rules: rules, renamed: PORTAL.renamed });
  var KEY = KD.KEY, OWN = KD.OWN, PARTS = KD.PARTS, LOCAL = KD.LOCAL, PLACED = KD.PLACED, OWN_MAX = KD.OWN_MAX, NO_MARK = KD.NO_MARK, parse = KD.parse, id6 = KD.id6, text = KD.text, sound = KD.sound, apart = KD.apart, clean = KD.clean, ofIds = KD.ofIds, cut = KD.cut;
  var subs = [], quiet = 0, timer = null;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  // ---- the head: which workspace this is, and its sections. Small, kept under one name; made on the first visit.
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

  // ---- the shelf: documents of the home put away, Archive and Recently deleted (packages/ground-keeping/src/workspace-documents-put-away.ts, made here once). What a kind of document takes out and puts
  // back is the shell's to say (PORTAL.shell.shelf).
  var DAY = 864e5, shelf = PORTAL.cutKeepingAppAlone.documentsPutAway({ small: function () { return localStorage; }, file: FILE, now: function () { return Date.now(); }, read: function (t) { return Date.parse(t); }, written: function (ms) { return new Date(ms).toISOString(); }, text: text, placed: PLACED });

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
  // the records of the browser's database; where they could not be read there is no copy at all, never one without them (step HF12). A browser that opens no database keeps none
  function records() { var IN = PORTAL.ingest; return IN && IN.everything ? IN.everything().then(null, function (e) { if (e && e.none) return {}; throw new Error("What is kept here could not be read from this browser, so no file was made."); }) : Promise.resolve({}); }

  // ---- a document from someone else (step SEC2): `clean` reads it by every reader's own rule before anything of it is kept. A reader's rule is published beside that
  // rule, on its own component, as `keptRules` ({ "<name kept under>": fn(value) -> value | undefined to leave it out, "@files":
  // fn(record, name), "@data": fn(record, name) }), so no script loads before another to register it and the workspace names no kind.
  function rules() {                                                  // every reader's published rules, gathered when a document is written
    var out = {}, P = PORTAL;
    Object.keys(P).forEach(function (c) {
      var R = P[c] && typeof P[c] === "object" ? P[c].keptRules : null; if (!R || typeof R !== "object") return;
      Object.keys(R).forEach(function (k) { if (typeof R[k] === "function") (out[k] = out[k] || []).push(R[k]); });
    });
    return out;
  }

  // what is kept of a piece as one short value (observation 436), in the document or, with none, in this browser
  function mark(p, d) {
    var a = d ? (d.local && d.kept ? d : apart(d)) : null, loc = a ? a.local : local(), IN = PORTAL.ingest, parts = KD.parts(p, a, loc), said = KD.said;
    return Promise.all((p.recs || []).map(function (k) { return a ? Promise.resolve(said(a.kept[k])) : IN && IN.kept ? (IN.head || IN.kept)(k).then(said, function () { return ""; }) : Promise.resolve(""); }))
      .then(function (rs) { return KD.markOf(parts, rs); });
  }

  PORTAL.workspace = {
    tabs: tabs,
    v: KD.V, kind: KD.KIND, parts: PARTS.map(function (p) { return p.slice(); }), sections: sections, shelf: shelf, keeps: keeps,
    head: function () { return JSON.parse(JSON.stringify(head)); },
    rename: function (name) { head.name = text(name, 80); keep(); touch(); },
    watch: function (fn) { if (typeof fn === "function") subs.push(fn); },
    touch: touch,
    hold: function (k, fn, ready) { if (OWN.test(k) && !LOCAL(k) && typeof fn === "function") { HELD[k] = fn; if (typeof ready === "function") READY.push(ready); } },      // `ready()`: a promise that it can be handed over (a backup made before the slides had been read held none: step HF10)
    read: function () { return Promise.all(READY.map(function (f) { return f(); })).then(records).then(function (kept) { return KD.doc(local(), kept, head); }); },
    apart: apart,
    clean: clean,
    // a document's pieces and a piece's mark (observation 436): `pieces(doc)` -> [{ key, ids, names, recs }]; `mark(piece[, doc])` -> a
    // promise of what is kept of it in this browser (or in the document) as one short value, "" when nothing of it is kept
    pieces: KD.pieces,
    mark: mark,
    // `piece(ids)` -> { local: { name: text }, mark }: what this browser keeps of one piece, in the names it is kept under (step DRV2)
    piece: function (ids) { return KD.pieceOf(ids, local()); },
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
      var IN = PORTAL.ingest, now = local(), kept = KD.beside(a), names = Object.keys(kept);
      return (IN && IN.kept && IN.keep ? names.reduce(function (p, k) {
        return p.then(function () { return IN.kept(k, true).then(function (r) { return r ? null : IN.keep(kept[k], k); }); });
      }, Promise.resolve()) : Promise.resolve()).then(function () {
        quiet++;
        try {
          Object.keys(a.local).forEach(function (k) {
            var t = a.local[k], had = now[k];
            if (had == null) { localStorage.setItem(k, t); return; }
            var x = parse(had, undefined), y = parse(t, undefined);
            if (x && y && typeof x === "object" && typeof y === "object") localStorage.setItem(k, JSON.stringify(KD.join(x, y, 0)));
          });
        } finally { quiet--; }
        var S = head.sections, P = (a.head && a.head.sections) || {};
        Object.keys(P.place || {}).forEach(function (k) { if (!(k in S.place)) S.place[k] = P.place[k]; });
        head = sound(head); head.changed = new Date().toISOString(); keep();
      });
    }
  };
})();
