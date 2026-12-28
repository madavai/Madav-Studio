// The core engine's one table (PORTAL.core; plan step OL0 of docs/plan-editor.md, section 17; the owner's observations 249 to 253):
// "I call this the core engine. Any capability works one way. Now, whether we allow that capability on the dashboard, data sources, or
// slides can vary, but the codebase, the way the solution is rendered on the screen, and the controls should be unified." Which surface
// offers a capability is the only thing that may differ, and it stands in ONE place: the list `core` of templates/register.json, beside
// the descriptions (`caps`). A row is a process (the owner's word: "against a process, you have dashboard and slides"): what Settings >
// Admin Control shows as a row and what every place that offers a capability asks. These rules are pure: values in, values out; no
// page, no screen, no element, no clock and no store. tools/check-core.mjs checks them; tests/test_core.py runs it.
//
// The owner (observation 252): "tomorrow, if a new capability is added dynamically, it should be available in this Admin Control option,
// and the switch on/switch off should work." So a capability is added by ONE entry: a description of `caps` belongs to exactly one row
// (the guard fails on one that belongs to none or to two), and a capability of a new kind is one new row, which Admin Control shows by
// itself.
//
// The table (templates/register.json, `core`): { groups: [{ id, words: { en, fr, es } }], rows: [row], sects: [a design theme's own
// sections, below] }. A row (values; unknown fields dropped by `cleanRow`):
//   { id, group, icon: [path data], words: { en|fr|es: { name, line } }, caps: ["<kind>:<key>" | "<kind>:*"] (its descriptions: an id
//     named outright goes before a whole kind), tool?: the rail chip's key, rail?: its place on the rail (1, 2, 3 ...),
//     at?: [the kinds of page whose rail holds it: "slide", "theme" (a theme's page), "end" (a presentation's own cover or closing),
//     "dash", "data" (a data source's own page, step DA3)], slides, dashboards, data: its state on that surface, since?: "YYYY-MM-DD" (the day it was added: it reads as New for a while),
//     offAt?: ["slides" | "dashboards" | "data"] (the surfaces its switch STARTS off on: step AF-E1, the owner's observation 326, "a chart's
//     head becomes a row of Admin Control, set Dashboard on, Slides off"; a working switch like any other),
//     sect?: its section of a design theme (below; no switch of its own) }
//   A state: "on" (built there, its switch works), "later" or "later:<step>" (not built there yet: no switch), "none" (it does not
//   belong there). The third surface, Data (step DA0 of the data build, decision 9000; the owner: "Third column, but not all
//   capabilities may be relevant for data"): a row that names no `data` state has none there (a dash in Admin Control), so only the
//   rows that belong to data carry the key. Nothing is built and always on: a row that stands on a surface has its switch there (the owner's observation 275:
//   "Do not hardcode as 'always on'"; the state `held` is deleted since step OL-4).
// The switches (the company's settings, one key `admin`; engine/company.py `admin` is the same rule, change the two together):
//   { "<row id>": ["slides" | "dashboards" | "data", ...] }   the surfaces a row is switched OFF on. Nothing is kept for what is on: on
//   everywhere by default (observation 253). For a row that starts off on a surface (`offAt`) the same list names the surfaces whose
//   switch was MOVED from where it starts: that surface named there is switched on (so the kept value keeps its one shape and its
//   three cleaners, here, engine/company.py and functions/api/store.js, stay as they are; decision 3000).
//
//   SURFACES, PAGES, NEW_DAYS
//   cleanRow(r), cleanAll(raw) -> { groups, rows };  take(raw, reg) -> the table cleaned (held as PORTAL.core.tab)
//   rows(tab), row(id, tab), groups(tab)
//   surface(where)            the surface of a kind of page: "slide" | "theme" | "end" | "slides" -> "slides"; "dash" | "dashboards" -> "dashboards"; "data" -> "data"
//   state(id, where, tab)     { is: "on" | "later" | "none", step } on that surface
//   built(id, where, tab)     whether it stands there at all (on; and, asked of a kind of page, its rail holds it)
//   clean(given)              the switches cleaned;  off(id, surface, sw, tab), set(sw, id, surface, on, tab) -> the switches, a new value
//   now()                     the switches in use: PORTAL.company.admin (the company as it shows)
//   allowed(id, where, sw, tab)   built there and not switched off: what every place that offers a capability asks
//   can(id, surface, tab)     whether Admin Control offers its switch there (state "on")
//   rail(kind, sw, tab)       the rail of a kind of page, every place in the one order: [{ id, k, on }] (`on` false: an empty place)
//   of(capId, tab)            the row a description belongs to, or "";  guard(reg, tab) -> { none, twice, stray }
//   differs(id, sw, tab)      not the same on Dashboard and Slides, nor on Data where the row has a place there (the filter "Not on all");  isNew(row, today) (today: "YYYY-MM-DD")
//   find(q, lang, tab)        the rows whose name or line holds the words typed
//   sects(sw, tab), sect(id, tab), sectKeys(tab), sectsKeep(v), sectNow(id, own, brand, tab)   a design theme's sections (below)
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var SURFACES = ["slides", "dashboards", "data"], PAGES = ["slide", "theme", "end", "dash", "data"], LANGS = ["en", "fr", "es"], NEW_DAYS = 60;
  var ID = /^[a-z][a-z0-9-]{0,29}$/, CAP = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STATE = /^(on|none|later|later:[A-Za-z0-9-]{1,12})$/, DAY = /^\d{4}-\d{2}-\d{2}$/, PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-]{1,400}$/;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function text(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }

  // ---- the cleaner
  function cleanRow(r) {
    if (!isObj(r) || typeof r.id !== "string" || !ID.test(r.id)) return null;
    var out = { id: r.id, group: typeof r.group === "string" && ID.test(r.group) ? r.group : "", icon: [], words: {}, caps: [] }, ok = true, w = isObj(r.words) ? r.words : {};
    (Array.isArray(r.icon) ? r.icon : []).slice(0, 8).forEach(function (d) { if (typeof d === "string" && PATH.test(d)) out.icon.push(d); });
    LANGS.forEach(function (l) { var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 40); if (!name) { ok = false; return; } out.words[l] = { name: name, line: text(x.line, 100) }; });
    if (!ok || !out.group) return null;
    (Array.isArray(r.caps) ? r.caps : []).forEach(function (c) { if (typeof c === "string" && CAP.test(c) && out.caps.indexOf(c) < 0) out.caps.push(c); });
    SURFACES.forEach(function (s) { out[s] = typeof r[s] === "string" && STATE.test(r[s]) ? r[s] : "none"; });
    var n = Math.round(+r.rail);
    if (n >= 1 && n <= 40 && typeof r.tool === "string" && ID.test(r.tool)) { out.tool = r.tool; out.rail = n; out.at = (Array.isArray(r.at) ? r.at : []).filter(function (k, i, a) { return PAGES.indexOf(k) >= 0 && a.indexOf(k) === i; }); }
    if (typeof r.since === "string" && DAY.test(r.since)) out.since = r.since;
    var oa = SURFACES.filter(function (x) { return Array.isArray(r.offAt) && r.offAt.indexOf(x) >= 0; }); if (oa.length) out.offAt = oa;
    var sc = cleanSect(r.sect, r.id, out); if (sc) out.sect = sc;
    return out;
  }
  function cleanAll(raw) {
    raw = isObj(raw) ? raw : {};
    var groups = [], rows = [], sects = [], seen = {}, gs = {}, ss = {};
    (Array.isArray(raw.groups) ? raw.groups : []).forEach(function (g) {
      if (!isObj(g) || typeof g.id !== "string" || !ID.test(g.id) || gs[g.id]) return;
      var w = {}, x = isObj(g.words) ? g.words : {}; LANGS.forEach(function (l) { w[l] = text(x[l], 60) || text(x.en, 60) || g.id; });
      gs[g.id] = 1; groups.push({ id: g.id, words: w });
    });
    (Array.isArray(raw.sects) ? raw.sects : []).forEach(function (s) { var c = cleanSect(s, isObj(s) ? s.id : "", null); if (c && !ss[c.id]) { ss[c.id] = 1; sects.push(c); } });
    (Array.isArray(raw.rows) ? raw.rows : []).forEach(function (r) { var c = cleanRow(r); if (c && !seen[c.id] && gs[c.group]) { seen[c.id] = 1; if (c.sect && ss[c.id]) delete c.sect; rows.push(c); } });      // a row never takes the id of one of the theme's own sections
    return { groups: groups, rows: rows, sects: sects };
  }
  function take(raw) { P.core.tab = cleanAll(raw); return P.core.tab; }
  function T(tab) { return tab || P.core.tab || cleanAll({}); }
  function rows(tab) { return T(tab).rows; }
  function groups(tab) { return T(tab).groups; }
  // a row by its id: the table's rows looked up by an index made once per list (plan step PF2b: the pane asks hundreds of times a change)
  var IX = typeof WeakMap === "function" ? new WeakMap() : null;
  function row(id, tab) {
    var l = rows(tab), ix = IX ? IX.get(l) : null;
    if (ix && ix.n === l.length) return Object.prototype.hasOwnProperty.call(ix.m, id) ? ix.m[id] : null;
    if (IX) { var m = Object.create(null); for (var j = l.length - 1; j >= 0; j--) m[l[j].id] = l[j]; IX.set(l, { m: m, n: l.length }); return id in m ? m[id] : null; }
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null;
  }

  // ---- where a capability stands
  function surface(where) { return where === "data" ? "data" : where === "dash" || where === "dashboards" ? "dashboards" : "slides"; }
  function state(id, where, tab) {
    var r = row(id, tab), v = r ? r[surface(where)] : "none", i = v.indexOf(":");
    return { is: i < 0 ? v : v.slice(0, i), step: i < 0 ? "" : v.slice(i + 1) };
  }
  function built(id, where, tab) {
    var r = row(id, tab); if (!r) return false;
    if (state(id, where, tab).is !== "on") return false;
    return !(r.at && PAGES.indexOf(where) >= 0 && r.at.indexOf(where) < 0);      // asked of a kind of page: its rail holds it
  }
  function can(id, s, tab) { return state(id, s, tab).is === "on"; }

  // ---- the switches: the surfaces a row is switched off on
  function clean(given) {
    var out = {}, n = 0;
    if (!isObj(given)) return out;
    Object.keys(given).sort().forEach(function (k) {
      if (!ID.test(k) || n >= 80) return;
      var v = given[k], l = SURFACES.filter(function (s) { return Array.isArray(v) && v.indexOf(s) >= 0; });
      if (l.length) { out[k] = l; n++; }
    });
    return out;
  }
  function now() { var c = P.company; return c && isObj(c.admin) ? c.admin : {}; }
  // a row's switch starts on, but for the surfaces of its `offAt`; the kept list names the surfaces whose switch was moved from there
  function startsOff(id, s, tab) { var r = row(id, tab); return !!(r && r.offAt && r.offAt.indexOf(s) >= 0); }
  function off(id, s, sw, tab) { s = surface(s); var l = (sw || now())[id]; return (Array.isArray(l) && l.indexOf(s) >= 0) !== startsOff(id, s, tab); }
  function set(sw, id, s, on, tab) {
    var out = clean(sw), l; s = surface(s); if (!ID.test(String(id))) return out;
    l = (out[id] || []).filter(function (x) { return x !== s; }); if (!on !== startsOff(id, s, tab)) l.push(s);
    l = SURFACES.filter(function (x) { return l.indexOf(x) >= 0; });
    if (l.length) out[id] = l; else delete out[id];
    return clean(out);
  }
  // built there and not switched off
  function allowed(id, where, sw, tab) { return built(id, where, tab) && !off(id, where, sw, tab); }

  // ---- the rail: every place in the one order; a tool that is off, not built or not held by that kind of page is an empty place
  function rail(kind, sw, tab) {
    kind = PAGES.indexOf(kind) >= 0 ? kind : "slide";
    return rows(tab).filter(function (r) { return r.rail; }).sort(function (a, b) { return a.rail - b.rail; }).map(function (r) { return { id: r.id, k: r.tool, on: allowed(r.id, kind, sw, tab) }; });
  }

  // ---- a description's row, and the guard
  function of(capId, tab) {
    var l = rows(tab), kind = String(capId).split(":")[0], i, hit = "";
    for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(capId) >= 0) return l[i].id;
    for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(kind + ":*") >= 0) { hit = l[i].id; break; }
    return hit;
  }
  function guard(reg, tab) {
    var l = rows(tab), ids = ((reg && reg.caps) || []).map(function (c) { return c.id; }), none = [], twice = [], stray = [];
    ids.forEach(function (id) {
      var kind = id.split(":")[0], exact = l.filter(function (r) { return r.caps.indexOf(id) >= 0; }), wild = l.filter(function (r) { return r.caps.indexOf(kind + ":*") >= 0; });
      if (exact.length > 1 || (!exact.length && wild.length > 1)) twice.push(id); else if (!exact.length && !wild.length) none.push(id);
    });
    l.forEach(function (r) { r.caps.forEach(function (c) {
      var k = c.split(":"), hit = k[1] === "*" ? ids.some(function (id) { return id.split(":")[0] === k[0]; }) : ids.indexOf(c) >= 0;
      if (!hit) stray.push(r.id + " " + c);
    }); });
    return { none: none, twice: twice, stray: stray };
  }

  // ---- Admin Control's filters
  function shows(id, s, sw, tab) { return built(id, s, tab) && !(can(id, s, tab) && off(id, s, sw, tab)); }
  // Data counts only for a row that has a place in the Data column (its state there is not "none"): a dash never makes a row differ
  function differs(id, sw, tab) {
    var a = shows(id, "slides", sw, tab), b = shows(id, "dashboards", sw, tab);
    return a !== b || (state(id, "data", tab).is !== "none" && shows(id, "data", sw, tab) !== a);
  }
  // a day as a count of days (the civil calendar's own arithmetic: no clock is read here)
  function days(d) { var m = DAY.test(String(d)) ? String(d).split("-") : null; if (!m) return NaN; var y = +m[0], mo = +m[1], dd = +m[2]; if (mo < 1 || mo > 12 || dd < 1 || dd > 31) return NaN;
    y -= mo <= 2 ? 1 : 0; var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (mo + (mo > 2 ? -3 : 9)) + 2) / 5) + dd - 1, doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy; return era * 146097 + doe; }
  function isNew(r, today) { var a = days(r && r.since), b = days(today); return a === a && b === b && b >= a && b - a <= NEW_DAYS; }
  function find(q, lang, tab) {
    var words = text(String(q == null ? "" : q), 60).toLowerCase().split(" ").filter(Boolean), L = LANGS.indexOf(lang) >= 0 ? lang : "en";
    return rows(tab).filter(function (r) { var hay = (r.words[L].name + " " + r.words[L].line + " " + r.words.en.name).toLowerCase(); return words.every(function (w) { return hay.indexOf(w) >= 0; }); });
  }

  // ---- a design theme's sections (step DT5 of docs/briefs/DT.md, observation 430; the owner's choice 1: "every later capability adds
  // its own section by itself"): the rail of a theme's editing screen is read here, as Admin Control's rows are. The theme's own
  // sections stand in the table's list `sects`; a row may declare one more (`sect`), listed wherever its capability is allowed on a
  // surface: no switch of its own, and what it keeps stays when its capability is switched off. A section (values, `cleanSect`):
  //   { id, at: its place in the rail (1 to 99), icon, words: { en|fr|es: { name, line } }, keep: the key of a theme's values one of
  //     the theme's own sections keeps while it sets its own ("": none), mid: what stands in the middle ("stage": the slides' pages,
  //     "band": the band's own screen, "all": the overview, or one of its samples: "slides", "hero", "dash", "data", "file"),
  //     rows: its panel under "Follow Basics / Set its own" (a row's section; one of the theme's own has the screen's panel):
  //     [{ k, ctl: "seg", words: { en, fr, es }, opts: [{ v: 0 to 99, words }] (two to four) } | { k, ctl: "colour", words }] }
  //   A row's section takes its row's id, and its icon and words where it names none.
  // What a row's section keeps while it sets its own stands beside `basics` under ONE key, `sects`:
  //   { "<row id>": { "<k>": 0 to 99 | "#RRGGBB" } }   (`sectsKeep`; functions/api/store.js `sects` is the same rule: change the two together)
  // so a section registered later is kept, taken back by Undo, sent and backed up with no code of its own; one this table does not
  // know (a row of a newer app) is kept as it is. Following keeps nothing: a choice shows its first option, a colour the Brand colour.
  var MIDS = ["all", "stage", "band", "slides", "hero", "dash", "data", "file"], HEXC = /^#[0-9A-Fa-f]{6}$/;
  function words3(w, n) { var out = {}; w = isObj(w) ? w : {}; LANGS.forEach(function (l) { out[l] = text(w[l], n) || text(w.en, n); }); return out.en ? out : null; }
  function cleanSect(s, id, base) {
    var at = isObj(s) ? Math.round(+s.at) : 0; if (!(at >= 1 && at <= 99) || typeof id !== "string" || !ID.test(id)) return null;
    var out = { id: id, at: at, icon: [], words: {}, keep: "", mid: MIDS.indexOf(s.mid) >= 0 ? s.mid : "all", rows: [] }, ok = true, w = isObj(s.words) ? s.words : {};
    (Array.isArray(s.icon) ? s.icon : []).slice(0, 8).forEach(function (d) { if (typeof d === "string" && PATH.test(d)) out.icon.push(d); });
    if (!out.icon.length && base) out.icon = base.icon.slice();
    LANGS.forEach(function (l) { var x = isObj(w[l]) ? w[l] : {}, b = base ? base.words[l] : {}, name = text(x.name, 40) || b.name; if (!name) { ok = false; return; } out.words[l] = { name: name, line: text(x.line, 100) || b.line || "" }; });
    if (!ok) return null;
    if (!base) { if (typeof s.keep === "string" && ID.test(s.keep)) out.keep = s.keep; return out; }
    (Array.isArray(s.rows) ? s.rows : []).forEach(function (r) {
      if (!isObj(r) || typeof r.k !== "string" || !ID.test(r.k) || out.rows.length >= 8 || out.rows.some(function (x) { return x.k === r.k; })) return;
      var lw = words3(r.words, 40), opts = []; if (!lw) return;
      if (r.ctl === "colour") { out.rows.push({ k: r.k, ctl: "colour", words: lw }); return; }
      (Array.isArray(r.opts) ? r.opts : []).forEach(function (o) { var v = isObj(o) ? o.v : null, ow = isObj(o) ? words3(o.words, 24) : null; if (ow && typeof v === "number" && v === Math.floor(v) && v >= 0 && v <= 99 && opts.length < 4 && !opts.some(function (x) { return x.v === v; })) opts.push({ v: v, words: ow }); });
      if (r.ctl === "seg" && opts.length >= 2) out.rows.push({ k: r.k, ctl: "seg", words: lw, opts: opts });
    });
    return out.rows.length ? out : null;      // a row's section with no row of its own would have nothing to set
  }
  // the rail, in its one order (the table's order where two say the same place); `sect`: one by its id, listed or not
  function sects(sw, tab) {
    var out = T(tab).sects.slice();
    rows(tab).forEach(function (r) { if (r.sect && SURFACES.some(function (s) { return allowed(r.id, s, sw, tab); })) out.push(r.sect); });
    return out.map(function (s, i) { return [s, i]; }).sort(function (a, b) { return a[0].at - b[0].at || a[1] - b[1]; }).map(function (x) { return x[0]; });
  }
  function sect(id, tab) { var l = T(tab).sects, r, i; for (i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; r = row(id, tab); return (r && r.sect) || null; }
  // the keys of a theme's values its sections keep: whoever copies a theme's values by name (a step of Undo, what is sent) reads them here
  function sectKeys(tab) { return T(tab).sects.map(function (s) { return s.keep; }).filter(Boolean).concat("sects"); }
  function sectsKeep(v) {
    var out = {}, n = 0; if (!isObj(v)) return null;
    Object.keys(v).sort().forEach(function (id) {
      var x = v[id], o = {}, m = 0; if (!ID.test(id) || !isObj(x) || n >= 24) return;
      Object.keys(x).sort().forEach(function (k) { var y = x[k]; if (!ID.test(k) || m >= 8) return;
        if (typeof y === "number" && y === Math.floor(y) && y >= 0 && y <= 99) { o[k] = y; m++; } else if (typeof y === "string" && HEXC.test(y)) { o[k] = y.toUpperCase(); m++; } });
      if (m) { out[id] = o; n++; }
    });
    return n ? out : null;
  }
  // what a row's section shows: its own values where its rows take them, else what it follows
  function sectNow(id, own, brand, tab) {
    var s = sect(id, tab), out = {}; if (!s) return null; own = isObj(own) ? own : {};
    s.rows.forEach(function (r) { var v = own[r.k];
      if (r.ctl === "colour") out[r.k] = typeof v === "string" && HEXC.test(v) ? v.toUpperCase() : HEXC.test(String(brand)) ? String(brand).toUpperCase() : "";
      else out[r.k] = r.opts.some(function (o) { return o.v === v; }) ? v : r.opts[0].v; });
    return out;
  }

  P.core = { SURFACES: SURFACES, PAGES: PAGES, NEW_DAYS: NEW_DAYS, tab: null, cleanRow: cleanRow, cleanAll: cleanAll, take: take, rows: rows, row: row, groups: groups,
    surface: surface, state: state, built: built, can: can, clean: clean, now: now, off: off, set: set, allowed: allowed, rail: rail, of: of, guard: guard,
    differs: differs, isNew: isNew, find: find, copy: copy,
    sects: sects, sect: sect, sectKeys: sectKeys, sectsKeep: sectsKeep, sectNow: sectNow };
})();
