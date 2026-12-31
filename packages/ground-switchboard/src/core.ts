// The one table of what the app can do, and where each capability is switched on. Which surface offers a capability is the only thing that may differ
// between slides, dashboards and data, and it stands in this one table: a row a capability a person knows by name, which is what Settings > Admin Control
// shows as a row and what every place that offers the capability asks. A new capability is one entry; its switch works by itself.
// Values in, values out. The switches in use, and the cleaner of what a design theme keeps of its own, are handed in and asked each time.

export type Surface = 'slides' | 'dashboards' | 'data';
export type Lang = 'en' | 'fr' | 'es';
// What comes from outside, before it is cleaned.
export type Loose = { [field: string]: any };
export type Raw = any;

// A section of a design theme's own, as the theme's cleaner gives it. The table keeps it and asks nothing of it but its id.
export interface Section { id: string; [field: string]: any }
// A row. `caps`: its descriptions, "<kind>:<key>", or "<kind>:*" for a whole kind; one named outright goes before a whole kind.
// `slides`, `dashboards`, `data`: its state there. "on": it stands there and its switch works; "later" or "later:<step>": not built there yet, no switch;
// "none": it does not belong there.
export interface Row {
  id: string; group: string; icon: string[]; words: Record<Lang, { name: string; line: string }>; caps: string[];
  slides: string; dashboards: string; data: string;
  tool?: string; rail?: number; at?: string[];      // its chip on the editing screen's rail, its place there (1, 2, 3 ...), and the kinds of page whose rail holds it
  since?: string;                                   // the day it was added, "YYYY-MM-DD": it reads as New for a while
  offAt?: Surface[];                                // where its switch starts off
  sect?: Section;                                   // its section of a design theme, with no switch of its own
}
export interface Group { id: string; words: Record<Lang, string> }
export interface Table { groups: Group[]; rows: Row[]; sects: Section[] }
// The switches as a company keeps them: a row's id, and the surfaces whose switch was moved from where it starts. On everywhere is where a row starts,
// but for the surfaces of its `offAt`; nothing is kept for a switch that was never moved.
export type Switches = Record<string, Surface[]>;
export interface Place { id: string; k: string; on: boolean }

export interface SwitchboardAsk {
  company(): Raw;                                                          // the company as it shows now: its `admin` holds the switches in use
  cleanSect(section: Raw, id: string, row: Row | null): Section | null;    // the cleaner of a design theme's section; with a row, a section that row declares
}
export type Switchboard = ReturnType<typeof switchboard>;

// Makes the switchboard. What is made holds the table in `tab`, null until `take` is handed one; until then no capability stands anywhere.
export function switchboard(ask: SwitchboardAsk) {
  var SURFACES: Surface[] = ["slides", "dashboards", "data"], PAGES = ["slide", "theme", "end", "dash", "data"], LANGS: Lang[] = ["en", "fr", "es"], NEW_DAYS = 60;
  var ID = /^[a-z][a-z0-9-]{0,29}$/, CAP = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STATE = /^(on|none|later|later:[A-Za-z0-9-]{1,12})$/, DAY = /^\d{4}-\d{2}-\d{2}$/, PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-]{1,400}$/;
  function isObj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
  function text(t: unknown, n: number): string { return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function copy(v: Raw): Raw { return JSON.parse(JSON.stringify(v)); }

  // ---- the cleaner
  function cleanRow(r: Raw): Row | null {
    if (!isObj(r) || typeof r.id !== "string" || !ID.test(r.id)) return null;
    var out = { id: r.id, group: typeof r.group === "string" && ID.test(r.group) ? r.group : "", icon: [], words: {}, caps: [] } as unknown as Row, ok = true, w = isObj(r.words) ? r.words : {};
    (Array.isArray(r.icon) ? r.icon : []).slice(0, 8).forEach(function (d: unknown) { if (typeof d === "string" && PATH.test(d)) out.icon.push(d); });
    LANGS.forEach(function (l) { var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 40); if (!name) { ok = false; return; } out.words[l] = { name: name, line: text(x.line, 100) }; });
    if (!ok || !out.group) return null;
    (Array.isArray(r.caps) ? r.caps : []).forEach(function (c: unknown) { if (typeof c === "string" && CAP.test(c) && out.caps.indexOf(c) < 0) out.caps.push(c); });
    SURFACES.forEach(function (s) { out[s] = typeof r[s] === "string" && STATE.test(r[s]) ? r[s] : "none"; });
    var n = Math.round(+r.rail);
    if (n >= 1 && n <= 40 && typeof r.tool === "string" && ID.test(r.tool)) { out.tool = r.tool; out.rail = n; out.at = (Array.isArray(r.at) ? r.at : []).filter(function (k: Raw, i: number, a: Raw[]) { return PAGES.indexOf(k) >= 0 && a.indexOf(k) === i; }); }
    if (typeof r.since === "string" && DAY.test(r.since)) out.since = r.since;
    var oa = SURFACES.filter(function (x) { return Array.isArray(r.offAt) && r.offAt.indexOf(x) >= 0; }); if (oa.length) out.offAt = oa;
    var sc = ask.cleanSect(r.sect, r.id, out); if (sc) out.sect = sc;
    return out;
  }
  function cleanAll(raw?: Raw): Table {
    raw = isObj(raw) ? raw : {};
    var groups: Group[] = [], rows: Row[] = [], sects: Section[] = [], seen: Record<string, 1> = {}, gs: Record<string, 1> = {}, ss: Record<string, 1> = {};
    (Array.isArray(raw.groups) ? raw.groups : []).forEach(function (g: Raw) {
      if (!isObj(g) || typeof g.id !== "string" || !ID.test(g.id) || gs[g.id]) return;
      var w = {} as Record<Lang, string>, x = isObj(g.words) ? g.words : {}; LANGS.forEach(function (l) { w[l] = text(x[l], 60) || text(x.en, 60) || g.id; });
      gs[g.id] = 1; groups.push({ id: g.id, words: w });
    });
    (Array.isArray(raw.sects) ? raw.sects : []).forEach(function (s: Raw) { var c = ask.cleanSect(s, isObj(s) ? s.id : "", null); if (c && !ss[c.id]) { ss[c.id] = 1; sects.push(c); } });
    (Array.isArray(raw.rows) ? raw.rows : []).forEach(function (r: Raw) { var c = cleanRow(r); if (c && !seen[c.id] && gs[c.group]) { seen[c.id] = 1; if (c.sect && ss[c.id]) delete c.sect; rows.push(c); } });      // a row never takes the id of one of the theme's own sections
    return { groups: groups, rows: rows, sects: sects };
  }
  function take(raw?: Raw): Table { made.tab = cleanAll(raw); return made.tab; }
  function T(tab?: Table | null): Table { return tab || made.tab || cleanAll({}); }
  function rows(tab?: Table | null): Row[] { return T(tab).rows; }
  function groups(tab?: Table | null): Group[] { return T(tab).groups; }
  // a row by its id: the table's rows looked up by an index made once per list: the pane asks hundreds of times a change
  var IX = typeof WeakMap === "function" ? new WeakMap<Row[], { m: Record<string, Row>; n: number }>() : null;
  function row(id: string, tab?: Table | null): Row | null {
    var l = rows(tab), ix = IX ? IX.get(l) : null;
    if (ix && ix.n === l.length) return Object.prototype.hasOwnProperty.call(ix.m, id) ? ix.m[id] : null;
    if (IX) { var m: Record<string, Row> = Object.create(null); for (var j = l.length - 1; j >= 0; j--) m[l[j].id] = l[j]; IX.set(l, { m: m, n: l.length }); return id in m ? m[id] : null; }
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null;
  }

  // ---- where a capability stands
  function surface(where?: string | null): Surface { return where === "data" ? "data" : where === "dash" || where === "dashboards" ? "dashboards" : "slides"; }
  function state(id: string, where?: string | null, tab?: Table | null): { is: string; step: string } {
    var r = row(id, tab), v = r ? r[surface(where)] : "none", i = v.indexOf(":");
    return { is: i < 0 ? v : v.slice(0, i), step: i < 0 ? "" : v.slice(i + 1) };
  }
  function built(id: string, where?: string | null, tab?: Table | null): boolean {
    var r = row(id, tab); if (!r) return false;
    if (state(id, where, tab).is !== "on") return false;
    return !(r.at && PAGES.indexOf(where as string) >= 0 && r.at.indexOf(where as string) < 0);      // asked of a kind of page: its rail holds it
  }
  function can(id: string, s?: string | null, tab?: Table | null): boolean { return state(id, s, tab).is === "on"; }

  // ---- the switches: the surfaces a row is switched off on
  function clean(given?: Raw): Switches {
    var out: Switches = {}, n = 0;
    if (!isObj(given)) return out;
    Object.keys(given).sort().forEach(function (k) {
      if (!ID.test(k) || n >= 80) return;
      var v = given[k], l = SURFACES.filter(function (s) { return Array.isArray(v) && v.indexOf(s) >= 0; });
      if (l.length) { out[k] = l; n++; }
    });
    return out;
  }
  // One call to the outside, and none beside it: a key pressed on a slide asks this some 400 times, and the calls of a press have a ceiling (old-studio/tests/test_budgets.py). So it looks at the switches itself, as `isObj` would.
  function now(): Raw { var c = ask.company(), a = c && c.admin; return !!a && typeof a === "object" && !Array.isArray(a) ? a : {}; }
  // a row's switch starts on, but for the surfaces of its `offAt`; the kept list names the surfaces whose switch was moved from there
  function startsOff(id: string, s: Surface, tab?: Table | null): boolean { var r = row(id, tab); return !!(r && r.offAt && r.offAt.indexOf(s) >= 0); }
  function off(id: string, s?: string | null, sw?: Raw, tab?: Table | null): boolean { s = surface(s); var l = (sw || now())[id]; return (Array.isArray(l) && l.indexOf(s) >= 0) !== startsOff(id, s as Surface, tab); }
  function set(sw: Raw, id: string, s: string, on?: unknown, tab?: Table | null): Switches {
    var out = clean(sw), l: Surface[]; s = surface(s); if (!ID.test(String(id))) return out;
    l = (out[id] || []).filter(function (x) { return x !== s; }); if (!on !== startsOff(id, s as Surface, tab)) l.push(s as Surface);
    l = SURFACES.filter(function (x) { return l.indexOf(x) >= 0; });
    if (l.length) out[id] = l; else delete out[id];
    return clean(out);
  }
  // built there and not switched off
  function allowed(id: string, where?: string | null, sw?: Raw, tab?: Table | null): boolean { return built(id, where, tab) && !off(id, where, sw, tab); }

  // ---- the rail: every place in the one order; a tool that is off, not built or not held by that kind of page is an empty place
  function rail(kind?: string, sw?: Raw, tab?: Table | null): Place[] {
    kind = PAGES.indexOf(kind as string) >= 0 ? kind : "slide";
    return rows(tab).filter(function (r) { return r.rail; }).sort(function (a, b) { return (a.rail as number) - (b.rail as number); }).map(function (r) { return { id: r.id, k: r.tool as string, on: allowed(r.id, kind, sw, tab) }; });
  }

  // ---- a description's row, and the guard
  function of(capId: string, tab?: Table | null): string {
    var l = rows(tab), kind = String(capId).split(":")[0], i, hit = "";
    for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(capId) >= 0) return l[i].id;
    for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(kind + ":*") >= 0) { hit = l[i].id; break; }
    return hit;
  }
  function guard(reg?: Raw, tab?: Table | null): { none: string[]; twice: string[]; stray: string[] } {
    var l = rows(tab), ids = ((reg && reg.caps) || []).map(function (c: Raw) { return c.id; }) as string[], none: string[] = [], twice: string[] = [], stray: string[] = [];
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
  function shows(id: string, s: Surface, sw?: Raw, tab?: Table | null): boolean { return built(id, s, tab) && !(can(id, s, tab) && off(id, s, sw, tab)); }
  // Data counts only for a row that has a place in the Data column (its state there is not "none"): a dash never makes a row differ
  function differs(id: string, sw?: Raw, tab?: Table | null): boolean {
    var a = shows(id, "slides", sw, tab), b = shows(id, "dashboards", sw, tab);
    return a !== b || (state(id, "data", tab).is !== "none" && shows(id, "data", sw, tab) !== a);
  }
  // a day as a count of days (the civil calendar's own arithmetic: no clock is read here)
  function days(d: unknown): number { var m = DAY.test(String(d)) ? String(d).split("-") : null; if (!m) return NaN; var y = +m[0], mo = +m[1], dd = +m[2]; if (mo < 1 || mo > 12 || dd < 1 || dd > 31) return NaN;
    y -= mo <= 2 ? 1 : 0; var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (mo + (mo > 2 ? -3 : 9)) + 2) / 5) + dd - 1, doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy; return era * 146097 + doe; }
  function isNew(r: Raw, today: unknown): boolean { var a = days(r && r.since), b = days(today); return a === a && b === b && b >= a && b - a <= NEW_DAYS; }
  function find(q: unknown, lang?: string, tab?: Table | null): Row[] {
    var words = text(String(q == null ? "" : q), 60).toLowerCase().split(" ").filter(Boolean), L: Lang = LANGS.indexOf(lang as Lang) >= 0 ? lang as Lang : "en";
    return rows(tab).filter(function (r) { var hay = (r.words[L].name + " " + r.words[L].line + " " + r.words.en.name).toLowerCase(); return words.every(function (w) { return hay.indexOf(w) >= 0; }); });
  }

  var made = { SURFACES: SURFACES, PAGES: PAGES, NEW_DAYS: NEW_DAYS, tab: null as Table | null, cleanRow: cleanRow, cleanAll: cleanAll, take: take, rows: rows, row: row, groups: groups,
    surface: surface, state: state, built: built, can: can, clean: clean, now: now, off: off, set: set, allowed: allowed, rail: rail, of: of, guard: guard,
    differs: differs, isNew: isNew, find: find, copy: copy };
  return made;
}
