// The core engine's one table (PORTAL.core; plan step OL0 of docs/plan-editor.md, section 17; the owner's observations 249 to 253):
// "I call this the core engine. Any capability works one way. Now, whether we allow that capability on the dashboard, data sources, or
// slides can vary, but the codebase, the way the solution is rendered on the screen, and the controls should be unified." Which surface
// offers a capability is the only thing that may differ, and it stands in ONE place: the table of packages/ground-switchboard
// (src/register-table.json), laid beside the descriptions (`caps` of templates/register.json) as they are taken in.
// A row is a process (the owner's word: "against a process, you have dashboard and slides"): what Settings >
// Admin Control shows as a row and what every place that offers a capability asks. These rules are pure: values in, values out; no
// page, no screen, no element, no clock and no store. tools/check-core.mjs checks them; tests/test_core.py runs it.
//
// The owner (observation 252): "tomorrow, if a new capability is added dynamically, it should be available in this Admin Control option,
// and the switch on/switch off should work." So a capability is added by ONE entry: a description of `caps` belongs to exactly one row
// (the guard fails on one that belongs to none or to two), and a capability of a new kind is one new row, which Admin Control shows by
// itself.
//
// What a row and the switches are, and every rule of the table: packages/ground-switchboard (src/core.ts). What stands here is a design theme's own sections:
//   sects(sw, tab), sect(id, tab), sectKeys(tab), sectsKeep(v), sectNow(id, own, brand, tab)
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  // The core engine's one table and its rules (PORTAL.core: the cleaner of a row, where a capability stands, the switches, the rail, the guard, Admin Control's
  // filters) are the part packages/ground-switchboard. They are made here once, and hung with a theme's sections below, as the one object PORTAL.core. The
  // company as it shows (its `admin`: the switches in use) is asked each time, and a row's section is cleaned by the rule below (`cleanSect`).
  var C = P.cutCoreSwitchboard.switchboard({ company: function () { return P.company; }, cleanSect: cleanSect });
  var SURFACES = C.SURFACES, LANGS = ["en", "fr", "es"], rows = C.rows, row = C.row, allowed = C.allowed;
  var ID = /^[a-z][a-z0-9-]{0,29}$/, PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-]{1,400}$/;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function text(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function T(tab) { return tab || P.core.tab || C.cleanAll({}); }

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

  C.sects = sects; C.sect = sect; C.sectKeys = sectKeys; C.sectsKeep = sectsKeep; C.sectNow = sectNow;
  P.core = C; P.core.tab = null;                                     // no table until the register is taken in: until then no capability stands anywhere
})();
