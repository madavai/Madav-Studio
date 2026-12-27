// The Help: the application's user manual as values (plan step H1; the owner's observations 144 and 146: "prepare steps on how to use
// these functionalities"; "capture every capability of this application in that help... as a user manual with examples, maybe with
// some real animation pictures, and how to click... like the user is creating one"). The pure rules: values in, values out; no page,
// no screen, no element and no clock named. The manual's content is one file of values (templates/help/manual.json), the screen that
// draws it is templates/helpview.js, and tools/check-help.mjs (run by tests/test_help.py) checks these rules in Node.
//
// The manual: { v: 1, chapters: [{ id, title: T, short: T, icon, about: T, parts: [{ id, title: T, about: T }] }], entries: [entry] }, T a text in the
// three languages { en, fr, es }, plain text only. It is organised by where the user is and what they want to do (the owner's
// observation 147: "Don't randomly structure it as each step"): a chapter is a place of the app, with one line that says what can be
// done there (`about`); inside it a part is one thing a user sets out to do, its entries in the order they are read (the basics
// first). The plan step an entry belongs to is a hidden value for the guard alone, never shown.
// The chapters are the whole app's map from the start; a chapter with no entry is kept and not shown (`shown`).
// A chapter's `short` and `icon` are its name and picture on the Help's rail of chapters (plan step HW1; observations 221 and 223).
// An entry (one capability): { id, ch (its chapter), part (its part of the chapter, if any), step (the plan step it belongs to),
//   also (later plan steps that extend it, for the guard alone), on ("slide", "dashboard" or "both"), icon,
//   title, sum (one line), where (where it is found), steps: [{ do: T, things: [names], see: T }], example: T, plays: { place: how }, keeps: T (what a downloaded file keeps, one line under plays),
//   demo: { scene, start: { key: value }, beats: [beat] }, try: { place, seed, sel, card, ring: [ids] }, keys: { en: [], fr: [], es: [] },
//   listed: [{ ch, part }] (plan step HW3, observation 222: a capability that works in several places is written once; the other
//   chapters and parts that list it too), alt: { slide | dashboard: { where: T, steps, demo, try } } (the other place's own steps and
//   demonstration, where the clicks differ) }
// A step's `do` says what to click; "{1}", "{2}" in it stand for `things`, the things named in English as the app names them: the
// screen writes each in the language shown from the app's own word list, so a step never names a thing otherwise than the app does.
// The demonstration is values: `beats`, each { s (the step it belongs to), do, ... }:
//   move  { at }                 the pointer goes to a named place of the scene
//   click { at, put? }           the pointer goes there (when it is elsewhere) and presses; `put`: what the press changes
//   type  { at?, k, text }       words typed, letter by letter, into the scene's value `k`
//   set   { put, ms? }           something happens by itself (a card opens, a thing stands on the slide)
//   drag  { at, k, a, b, ms? }   the pointer holds the place `at` and takes the value `k` from a to b
//   wait  { ms? }
// A player draws them; the same beats say which numbered step is lit, so the steps and the film never disagree.
//
//   PORTAL.help.clean(manual)            -> the manual as values, by the one rule (unknown things dropped, texts plain, numbers held)
//   PORTAL.help.take(manual), book()     -> the manual the app holds
//   PORTAL.help.shown(book)              -> [{ id, title, about, entries, groups: [{ id, title, about, entries }] }]: the chapters that
//                                           have entries, in the map's order; `groups`: its entries by part ("" first: those in no part)
//   PORTAL.help.entry(book, id)          -> an entry or null
//   PORTAL.help.text(T, lang)            -> the text in a language (English where the language has none)
//   PORTAL.help.fill(text, things, name) -> the text with its things named (`name(thing)`: the app's word for it)
//   PORTAL.help.search(book, typed, lang, name) -> [{ id, score }]: the fixed rule, the same words always the same result
//   PORTAL.help.film(entry)              -> { beats: [{ ..., t0, t1 }], steps: [{ t0, t1 }], total, start }: when each beat plays
//   PORTAL.help.at(film, t)              -> { step, state, ptr: { from, to, p }, press }: the scene at a moment
//   PORTAL.help.seek(film, step)         -> the moment a step begins;  stills(film) -> the moment each step stands finished
//   PORTAL.help.guard(book, steps)       -> the steps (plan steps that add something a user does) that have no entry
//   PORTAL.help.rail(book)               -> the Help's left side (plan step HW1): the chapters shown, each { id, title, short, icon, about,
//                                           n, fold, groups: [{ id, title, about, rows: [{ e, guest }] }] }: a part's own entries, then
//                                           the entries of another chapter listed there (`guest`); `n` counts both; `fold`: more than
//                                           eight, so its parts are shown folded with their counts
//   PORTAL.help.found(book, typed, lang, name) -> { n, ids, groups: [{ id, title, icon, entries }] }: what a search finds, each entry once:
//                                           `ids` the best first, `groups` by its home chapter in the map's order
//   PORTAL.help.mark(entry, chapter)     -> "slide" or "dashboard" when the entry is listed in that chapter from its home ("also on slides")
//   PORTAL.help.works(entry)             -> { places, home, pick }: where it works, the place its own steps are written for, and whether
//                                           the other place has steps of its own (a switch); view(entry, place) -> the entry read for a place
//   PORTAL.help.here(book, kind)         -> { kind, name, ch, own, place, entries, n }: for the screen the Help was opened from (plan step
//                                           HW2): the first four entries of that screen's chapter and how many it holds; a screen whose
//                                           chapter has none reads Getting started
//   PORTAL.help.lately(list, id, book)   -> the last three entries opened, the newest first, each once, only entries the manual has
(function () {
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var LANGS = ["en", "fr", "es"], ON = ["slide", "dashboard", "both"], DO = ["move", "click", "type", "set", "drag", "wait"];
  var SPOTS = ["slide", "dashboard"], HOME = { slides: "slide", dashboards: "dashboard" }, FOLD = 8, FIRST = 4, LATE = 3;      // the two places a capability can work on, the chapter of each; a chapter folds past eight; For you shows four and three
  // the screens the Help is opened from (the bar's kinds), each with its chapter of the map and its name as the Help says it
  var SCREENS = { home: ["home", "The home"], slide: ["slides", "A slide"], deck: ["slides", "A presentation"], dashboard: ["dashboards", "A dashboard"] };
  var PLACES = ["preview", "present", "html", "deck", "plain"], HOWS = ["plays", "finished", "triggers"], TRY = ["slide", "manual", "dashboard"], SEEDS = ["", "figure", "shape", "both", "block"], CARDS = ["", "motion", "click", "ctl", "blk", "blks", "blkc", "blkl", "blkm", "blkf", "blkp", "blkn", "dials", "shlook"];      // a practice block and its card (plan step LD1)
  var ID = /^[a-z0-9][a-z0-9-]{0,39}$/, KEY = /^[a-z][a-z0-9]{0,15}$/, SPOT = /^[a-z0-9][a-z0-9.-]{0,39}$/, DOM = /^[A-Za-z][A-Za-z0-9_-]{0,59}$/, STEP = /^[A-Z][A-Za-z0-9]{0,7}$/;
  // the durations of a film, in thousandths of a second: how long the pointer travels, a press, a letter typed, what happens by itself,
  // a drag, a pause, and the rest after a step's last beat
  var MS = { move: 650, press: 380, letter: 60, typed: 240, set: 520, drag: 1900, wait: 600, rest: 700 };
  function plain(v, max) { return typeof v !== "string" ? "" : v.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 400); }
  function T(v, max) { var o = {}, s = v && typeof v === "object" ? v : {}; LANGS.forEach(function (l) { var t = plain(s[l], max); if (t) o[l] = t; }); return o.en ? o : null; }
  function num(v, lo, hi, d) { v = +v; return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; }
  function patch(v) {
    var o = {}, n = 0; if (!v || typeof v !== "object") return o;
    Object.keys(v).forEach(function (k) { if (!KEY.test(k) || n >= 24) return; var x = v[k]; if (typeof x === "number" && isFinite(x)) o[k] = x; else if (typeof x === "string") o[k] = plain(x, 80); else return; n++; });
    return o;
  }
  function beat(b, steps) {
    if (!b || typeof b !== "object" || DO.indexOf(b.do) < 0) return null;
    var o = { s: Math.round(num(b.s, 0, Math.max(0, steps - 1), 0)), do: b.do };
    if (typeof b.at === "string" && SPOT.test(b.at)) o.at = b.at;
    if (b.do === "move" || b.do === "click" || b.do === "drag") { if (!o.at) return null; }
    if (b.do === "click" || b.do === "set") { var p = patch(b.put); if (Object.keys(p).length) o.put = p; else if (b.do === "set") return null; }
    if (b.do === "type") { if (typeof b.k !== "string" || !KEY.test(b.k)) return null; o.k = b.k; o.text = plain(b.text, 60); if (!o.text) return null; }
    if (b.do === "drag") { if (typeof b.k !== "string" || !KEY.test(b.k)) return null; o.k = b.k; o.a = num(b.a, -1e6, 1e6, 0); o.b = num(b.b, -1e6, 1e6, 100); }
    if (b.ms != null && (b.do === "set" || b.do === "drag" || b.do === "wait")) o.ms = Math.round(num(b.ms, 0, 8000, MS[b.do]));
    return o;
  }
  function entryOf(e, chapters, parts) {
    if (!e || typeof e !== "object" || typeof e.id !== "string" || !ID.test(e.id) || chapters.indexOf(e.ch) < 0) return null;
    var title = T(e.title, 80), sum = T(e.sum, 200), where = T(e.where, 200); if (!title || !sum || !where) return null;
    var steps = stepsOf(e.steps);
    if (!steps.length) return null;
    var o = { id: e.id, ch: e.ch, part: typeof e.part === "string" && (parts[e.ch] || []).indexOf(e.part) >= 0 ? e.part : "", step: typeof e.step === "string" && STEP.test(e.step) ? e.step : "", on: ON.indexOf(e.on) >= 0 ? e.on : "both", icon: typeof e.icon === "string" && ID.test(e.icon) ? e.icon : "", title: title, sum: sum, where: where, steps: steps };
    var ex = T(e.example, 400); if (ex) o.example = ex;
    var pl = {}, src = e.plays && typeof e.plays === "object" ? e.plays : {}; PLACES.forEach(function (k) { if (HOWS.indexOf(src[k]) >= 0) pl[k] = src[k]; }); if (Object.keys(pl).length) o.plays = pl;
    var kp = T(e.keeps, 240); if (kp && o.plays) o.keeps = kp;      // what a downloaded file keeps of it, one line under What plays where (step FD3)
    var also = (Array.isArray(e.also) ? e.also : []).filter(function (x) { return typeof x === "string" && STEP.test(x); }).slice(0, 8);
    if (also.length) { var o2 = {}; Object.keys(o).forEach(function (k) { o2[k] = o[k]; if (k === "step") o2.also = also; }); o = o2; }      // later plan steps that extend it, kept only where there are some
    o.demo = demoOf(e.demo, steps.length);
    var t = tryOf(e.try); if (t) o.try = t;
    var keys = {}, ks = e.keys && typeof e.keys === "object" ? e.keys : {}; LANGS.forEach(function (l) { keys[l] = (Array.isArray(ks[l]) ? ks[l] : []).map(function (x) { return plain(x, 40); }).filter(Boolean).slice(0, 24); }); o.keys = keys;
    // a capability that works in several places, written once (plan step HW3; observation 222): the other chapters and parts that list
    // it too, and the other place's own steps and demonstration where the clicks differ. Kept only where there are some
    var seen = {}, listed = (Array.isArray(e.listed) ? e.listed : []).map(function (l) {
      if (!l || typeof l !== "object" || chapters.indexOf(l.ch) < 0 || l.ch === e.ch || seen[l.ch]) return null; seen[l.ch] = 1;
      return { ch: l.ch, part: typeof l.part === "string" && (parts[l.ch] || []).indexOf(l.part) >= 0 ? l.part : "" };
    }).filter(Boolean).slice(0, 4);
    if (listed.length) o.listed = listed;
    var alt = {}, as = e.alt && typeof e.alt === "object" ? e.alt : {};
    SPOTS.forEach(function (k) {
      var a = as[k], st = a && typeof a === "object" ? stepsOf(a.steps) : []; if (!st.length || o.on !== "both") return;
      var x = {}, w = T(a.where, 200), ty = tryOf(a.try); if (w) x.where = w; x.steps = st; x.demo = demoOf(a.demo, st.length); if (ty) x.try = ty; alt[k] = x;
    });
    if (Object.keys(alt).length) o.alt = alt;
    return o;
  }
  function stepsOf(list) {
    return (Array.isArray(list) ? list : []).slice(0, 12).map(function (s) {
      var d = T(s && s.do, 240), see = T(s && s.see, 240); if (!d || !see) return null;
      return { do: d, things: (Array.isArray(s.things) ? s.things : []).slice(0, 6).map(function (x) { return plain(x, 80); }).filter(Boolean), see: see };
    }).filter(Boolean);
  }
  function demoOf(d, n) {
    d = d && typeof d === "object" ? d : {}; var beats = (Array.isArray(d.beats) ? d.beats : []).slice(0, 80).map(function (b) { return beat(b, n); }).filter(Boolean);
    // the film walks the steps in their order: a beat never belongs to a step before the one the beat before it belongs to
    var last = 0; beats.forEach(function (b) { if (b.s < last) b.s = last; last = b.s; });
    return { scene: typeof d.scene === "string" && ID.test(d.scene) ? d.scene : "", start: patch(d.start), beats: beats };
  }
  function tryOf(t) {
    t = t && typeof t === "object" ? t : null; if (!t || TRY.indexOf(t.place) < 0) return null;
    return { place: t.place, seed: SEEDS.indexOf(t.seed) >= 0 ? t.seed : "", sel: Math.round(num(t.sel, -1, 8, -1)), card: CARDS.indexOf(t.card) >= 0 ? t.card : "", ring: (Array.isArray(t.ring) ? t.ring : []).filter(function (x) { return typeof x === "string" && DOM.test(x); }).slice(0, 6) };
  }
  function clean(m) {
    m = m && typeof m === "object" ? m : {}; var seen = {}, ids = {};
    var pids = {};
    var chapters = (Array.isArray(m.chapters) ? m.chapters : []).slice(0, 40).map(function (c) {
      var t = c && typeof c.id === "string" && ID.test(c.id) && !seen[c.id] ? T(c.title, 60) : null; if (!t) return null; seen[c.id] = 1;
      var o = { id: c.id, title: t }, sh = T(c.short, 24), a = T(c.about, 200), had = {}; if (sh) o.short = sh; if (typeof c.icon === "string" && ID.test(c.icon)) o.icon = c.icon; if (a) o.about = a;
      o.parts = (Array.isArray(c.parts) ? c.parts : []).slice(0, 20).map(function (x) { var pt = x && typeof x.id === "string" && ID.test(x.id) && !had[x.id] ? T(x.title, 60) : null; if (!pt) return null; had[x.id] = 1; var q = { id: x.id, title: pt }, pa = T(x.about, 240); if (pa) q.about = pa; return q; }).filter(Boolean);
      pids[c.id] = o.parts.map(function (x) { return x.id; });
      return o;
    }).filter(Boolean);
    var cids = chapters.map(function (c) { return c.id; });
    var entries = (Array.isArray(m.entries) ? m.entries : []).slice(0, 400).map(function (e) { var o = entryOf(e, cids, pids); if (!o || ids[o.id]) return null; ids[o.id] = 1; return o; }).filter(Boolean);
    return { v: 1, chapters: chapters, entries: entries };
  }
  var BOOK = clean(null);
  function take(m) { BOOK = clean(m); return BOOK; }
  function shown(book) {
    book = book || BOOK;
    return book.chapters.map(function (c) {
      var es = book.entries.filter(function (e) { return e.ch === c.id; }), groups = [{ id: "", entries: es.filter(function (e) { return !e.part; }) }].concat(c.parts.map(function (x) { return { id: x.id, title: x.title, about: x.about, entries: es.filter(function (e) { return e.part === x.id; }) }; }));
      groups = groups.filter(function (g) { return g.entries.length; });
      return { id: c.id, title: c.title, about: c.about, entries: groups.reduce(function (a, g) { return a.concat(g.entries); }, []), groups: groups };
    }).filter(function (c) { return c.entries.length; });
  }
  function entry(book, id) { book = book || BOOK; for (var i = 0; i < book.entries.length; i++) if (book.entries[i].id === id) return book.entries[i]; return null; }
  function text(t, lang) { return !t ? "" : typeof t === "string" ? t : t[lang] || t.en || ""; }
  function fill(s, things, name) { return String(s || "").replace(/\{(\d)\}/g, function (m, n) { var x = (things || [])[+n - 1]; return x ? (typeof name === "function" ? name(x) || x : x) : m; }); }
  // ---- search: a fixed rule. What is typed is read as words (small letters, accents taken off); an entry is found when every word
  // typed begins a word of its title, its keywords, its line, where it is found or its steps, in the language shown. It counts 8 for
  // the title, 5 for a keyword, 3 for its line or its place, 1 for a step; the highest first, then the manual's own order.
  function words(s) { var t = String(s || "").toLowerCase(); try { t = t.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {} return t.split(/[^a-z0-9]+/).filter(Boolean); }
  function search(book, typed, lang, name) {
    book = book || BOOK; var q = words(typed).slice(0, 8);
    if (!q.length) return book.entries.map(function (e) { return { id: e.id, score: 0 }; });
    var out = [];
    book.entries.forEach(function (e, i) {
      var places = [[8, words(text(e.title, lang))], [5, words((e.keys[lang] && e.keys[lang].length ? e.keys[lang] : e.keys.en).join(" "))], [3, words(text(e.sum, lang) + " " + text(e.where, lang))],
        [1, words(e.steps.concat(SPOTS.reduce(function (a, k) { return a.concat(e.alt && e.alt[k] ? e.alt[k].steps : []); }, [])).map(function (s) { return fill(text(s.do, lang), s.things, name) + " " + text(s.see, lang); }).join(" "))]];
      var score = 0, all = q.every(function (w) {
        var best = 0; places.forEach(function (p) { if (p[0] > best && p[1].some(function (x) { return x.indexOf(w) === 0; })) best = p[0]; });
        score += best; return best > 0;
      });
      if (all) out.push({ id: e.id, score: score, i: i });
    });
    out.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    return out.map(function (x) { return { id: x.id, score: x.score }; });
  }
  // ---- the film: when each beat plays. A press on a place the pointer is not at travels there first; a step rests a moment after
  // its last beat. Every step of the entry has its own span, also one with no beat (it lasts a rest), so each can be lit and reached.
  function film(e) {
    var d = (e && e.demo) || { beats: [], start: {} }, n = e && e.steps ? e.steps.length : 0, t = 0, at = "", beats = [], steps = [], i = 0;
    for (var s = 0; s < n; s++) {
      var t0 = t;
      for (; i < d.beats.length && d.beats[i].s === s; i++) {
        var b = d.beats[i], o = {}, k; for (k in b) o[k] = b[k];
        o.t0 = t; o.from = at;
        if (b.do === "move") { t += MS.move; at = b.at; }
        else if (b.do === "click") { o.go = b.at !== at ? MS.move : 0; t += o.go + MS.press; at = b.at; }
        else if (b.do === "type") { if (b.at) { o.go = b.at !== at ? MS.move : 0; at = b.at; } else o.go = 0; t += o.go + b.text.length * MS.letter + MS.typed; }
        else if (b.do === "drag") { o.go = b.at !== at ? MS.move : 0; t += o.go + (b.ms != null ? b.ms : MS.drag); at = b.at; }
        else t += b.ms != null ? b.ms : MS[b.do];
        o.t1 = t; beats.push(o);
      }
      t += MS.rest; steps.push({ t0: t0, t1: t });
    }
    return { beats: beats, steps: steps, total: t, start: d.start || {}, scene: d.scene || "" };
  }
  function ease(p) { p = Math.max(0, Math.min(1, p)); return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  // the scene at a moment: the step lit, the scene's values (what it starts with, then every change that has happened by then), where
  // the pointer is (`from` and `to` named places and how far between them, 0 to 1) and a press (0 to 1 while it lasts, else -1)
  function at(f, t) {
    f = f || { beats: [], steps: [], total: 0, start: {} }; t = Math.max(0, Math.min(f.total, +t || 0));
    var state = {}, k, ptr = { from: "", to: "", p: 1 }, press = -1, step = 0;
    for (k in f.start) state[k] = f.start[k];
    for (var s = 0; s < f.steps.length; s++) if (t >= f.steps[s].t0) step = s;
    for (var i = 0; i < f.beats.length; i++) {
      var b = f.beats[i]; if (t < b.t0) break;
      var go = b.go || 0, done = t >= b.t1, q = go ? Math.min(1, (t - b.t0) / go) : 1;
      if (b.at) ptr = { from: b.from || b.at, to: b.at, p: b.do === "move" ? ease((t - b.t0) / (b.t1 - b.t0)) : ease(q) };
      if (b.do === "click") {
        var p0 = b.t0 + go, hit = p0 + MS.press * 0.45;
        if (t >= p0 && !done) press = (t - p0) / MS.press;
        if (t >= hit && b.put) for (k in b.put) state[k] = b.put[k];
      } else if (b.do === "set") { for (k in b.put) state[k] = b.put[k]; }
      else if (b.do === "type") { var n = done ? b.text.length : Math.max(0, Math.min(b.text.length, Math.floor((t - b.t0 - go) / MS.letter))); state[b.k] = b.text.slice(0, n); }
      else if (b.do === "drag") { var len = b.t1 - b.t0 - go, r = done ? 1 : t < b.t0 + go ? 0 : ease((t - b.t0 - go) / (len || 1)); state[b.k] = Math.round((b.a + (b.b - b.a) * r) * 100) / 100; if (t >= b.t0 + go && !done) press = 0.5; }
    }
    return { step: step, state: state, ptr: ptr, press: press };
  }
  function seek(f, step) { var s = f && f.steps[Math.max(0, Math.min(f.steps.length - 1, Math.round(+step || 0)))]; return s ? s.t0 : 0; }
  function stills(f) { return (f ? f.steps : []).map(function (s) { return Math.max(s.t0, s.t1 - 1); }); }
  // the guard: the plan steps that add something a user does, each with an entry of its own
  function guard(book, steps) { book = book || BOOK; var has = {}; book.entries.forEach(function (e) { if (e.step) has[e.step] = 1; (e.also || []).forEach(function (x) { has[x] = 1; }); }); return (Array.isArray(steps) ? steps : []).filter(function (s) { return !has[s]; }); }
  // ---- the Help's left side (plan steps HW1 to HW3; observations 220 to 223 and 231): a rail of chapters, the chosen chapter's
  // parts and entries beside it. An entry stands once in the manual (its home); a chapter that lists it too shows it after its own
  function rail(book) {
    book = book || BOOK;
    return book.chapters.map(function (c) {
      var groups = [{ id: "" }].concat(c.parts).map(function (g) {
        var rows = book.entries.filter(function (e) { return e.ch === c.id && e.part === g.id; }).map(function (e) { return { e: e, guest: false }; });
        book.entries.forEach(function (e) { if (e.ch !== c.id && (e.listed || []).some(function (l) { return l.ch === c.id && l.part === g.id; })) rows.push({ e: e, guest: true }); });
        return { id: g.id, title: g.title, about: g.about, rows: rows };
      }).filter(function (g) { return g.rows.length; });
      var n = groups.reduce(function (a, g) { return a + g.rows.length; }, 0);
      return { id: c.id, title: c.title, short: c.short || c.title, icon: c.icon || "book-open", about: c.about, n: n, fold: n > FOLD, groups: groups };
    }).filter(function (c) { return c.n; });
  }
  function found(book, typed, lang, name) {
    book = book || BOOK; var hits = words(typed).length ? search(book, typed, lang, name) : [], groups = [];
    book.chapters.forEach(function (c) { var es = hits.map(function (x) { return entry(book, x.id); }).filter(function (e) { return e && e.ch === c.id; }); if (es.length) groups.push({ id: c.id, title: c.title, icon: c.icon || "book-open", entries: es }); });
    return { n: hits.length, ids: hits.map(function (x) { return x.id; }), groups: groups };
  }
  function mark(e, ch) { return e && ch && e.ch !== ch && (e.listed || []).some(function (l) { return l.ch === ch; }) ? HOME[e.ch] || "" : ""; }
  function works(e) {
    var places = !e ? [] : e.on === "both" ? SPOTS.slice() : [e.on], tp = e && e.try ? e.try.place : "";
    var home = !e ? "" : places.length === 1 ? places[0] : HOME[e.ch] || (e.alt && e.alt.slide && !e.alt.dashboard ? "dashboard" : e.alt && e.alt.dashboard && !e.alt.slide ? "slide" : SPOTS.indexOf(tp) >= 0 ? tp : "slide");
    return { places: places, home: home, pick: !!(e && e.alt && places.some(function (k) { return k !== home && e.alt[k]; })) };
  }
  function view(e, place) {
    if (!e) return null; var w = works(e), a = e.alt && place !== w.home ? e.alt[place] : null, o = {}, k;
    for (k in e) o[k] = e[k];
    if (a) { if (a.where) o.where = a.where; o.steps = a.steps; o.demo = a.demo; if (a.try) o.try = a.try; }
    o.place = a ? place : w.home; return o;
  }
  function here(book, kind) {
    book = book || BOOK; var R = rail(book), sc = SCREENS[kind] || ["", "This page"], c = R.filter(function (x) { return x.id === sc[0]; })[0], own = !!c;
    if (!c) c = R.filter(function (x) { return x.id === "start"; })[0] || R[0];
    var all = c ? c.groups.reduce(function (a, g) { return a.concat(g.rows.map(function (r) { return r.e; })); }, []) : [];
    return { kind: SCREENS[kind] ? kind : "", name: sc[1], ch: c ? c.id : "", own: own, place: own ? HOME[c.id] || "" : "", entries: all.slice(0, FIRST), n: all.length };
  }
  function lately(list, id, book) {
    book = book || BOOK; var out = [];
    (typeof id === "string" ? [id] : []).concat(Array.isArray(list) ? list.slice(0, 12) : []).forEach(function (x) { if (typeof x === "string" && ID.test(x) && out.indexOf(x) < 0 && entry(book, x)) out.push(x); });
    return out.slice(0, LATE);
  }
  P.help = { rail: rail, found: found, mark: mark, works: works, view: view, here: here, lately: lately, fold: FOLD, clean: clean, take: take, book: function () { return BOOK; }, shown: shown, entry: entry, text: text, fill: fill, words: words, search: search, film: film, at: at, seek: seek, stills: stills, guard: guard,
    langs: LANGS.slice(), places: PLACES.slice(), ms: MS };
})();
