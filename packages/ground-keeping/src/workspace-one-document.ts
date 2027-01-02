// Everything a person keeps in this browser, described as one document with a version: what Back up writes, what Restore and a drive's copy read, what a document from someone else may bring in, and how one is
// laid beside what is kept. Values in, values out: what stands in the browser is handed in as texts under their names (`loc`) and records under theirs (`kept`), and who writes them is the old line.
//   doc(loc, kept, head)     -> the whole document;   apart(d) -> { local, kept, head, when }: its way back, an older backup too, null where it is none
//   clean(a)                 -> the same read by every reader's own rule, with `out`: how much was left out. A document made in another browser is never kept without it
//   pieces(d)                -> each dashboard and each presentation in it: [{ key, ids, names, recs }];   parts(p, a, loc), said(record), markOf(parts, records) what one is known by;   pieceOf(ids, loc) what is kept of one
//   join(was, add, depth)    what is kept, with what it lacks of another put beside it;   beside(a) -> its records, its default design theme made one of the list: it never becomes the one in force
// A piece's mark is compared between this browser, a drive and another device: one letter of `steady` or `hash` changed makes every dashboard look changed everywhere.
type Loose = any;
type Texts = Record<string, string>;
type Records = Record<string, Loose>;
type Named = Record<string, Loose>;
type Count = { out: number };
type Rule = (value: Loose, name: string) => Loose;
export interface Apart { local: Texts; kept: Records; head: WorkspaceHead; when?: Loose }
export interface WorkspaceFolder { id: string; name: string; ask: string; c?: string; in?: string; k?: string }
export interface WorkspaceSections { order: string[]; own: WorkspaceFolder[]; hidden: string[]; place: Texts; file?: Texts; fv?: number }
export interface WorkspaceHead { v: number; id: string; name: string; made: string; changed: string; sections: WorkspaceSections }
export interface DocumentPiece { key: string; ids: string[]; names?: string[]; recs?: string[] }
export interface DocumentAsk {
  chance(): number;                                                    // a throw of the dice, 0 to 1
  written(): string;                                                   // the time of now, as it is written
  product(): string;                                                   // the app's name, as the company's settings have it; "" for none
  rules(): Record<string, Rule[]>;                                     // every reader's own rule for what it keeps, by the name it is kept under
  renamed?: (name: string) => string;                                  // the one way an older name is read, where the page has it
}

export function workspaceDocument(ask: DocumentAsk) {
  var V = 1, KEY = "portal.workspace", KIND = "portal.workspace", OWN = /^(portal\.|portal-)/;
  // a part of the document -> the name it is kept under in this browser. Only a few words each: the contract lists them.
  var PARTS: [string, string][] = [
    ["company", "portal.company"], ["admin", "portal.admin"], ["site", "portal.site"], ["themes", "portal.themes"], ["pages", "portal.pages"], ["slides", "portal.slides"], ["canvas", "portal.canvas"], ["layouts", "portal.slide-layouts"], ["decks", "portal.decks"], ["shelf", "portal.shelf"], ["templates", "portal.templates"], ["conversations", "portal.assist"],
    ["arrangements", "portal.widgets"], ["measures", "portal.measures"], ["filters", "portal.saved-filters"], ["bookmarks", "portal.bookmarks"],
    ["labels", "portal-labels"], ["show", "portal.show"], ["notes", "portal.notes"], ["story", "portal.story"],
    ["actions", "portal.actions"], ["activity", "portal.trail"], ["slideviews", "portal.slide-views"],
    ["settings.text", "portal-prefs"], ["settings.face", "portal-theme"], ["settings.language", "portal.lang"]
  ];
  // kept for this device or this visit only: never part of the document
  var LOCAL = function (k: string): boolean { return !!ONLY[k] || /-by$/.test(k); }, ONLY: Record<string, number> = {      // (`<name>-by`: what the tabs of this browser say to each other of a name, `join.ts`)
     "portal-normal": 1, "portal.file-notes": 1, "portal-whole": 1, "portal.apart": 1, "portal.workspace": 1, "portal.bm-go": 1, "portal.wall": 1, "portal.presenter": 1, "portal.recent": 1, "portal.tpl-company": 1, "portal.editor": 1, "portal.icon-last": 1, "portal.panel": 1, "portal.quick": 1, "portal.sums": 1, "portal.offers": 1, "portal.colour-last": 1, "portal.dividers": 1, "portal.watch": 1, "portal.drive-keep": 1, "portal.mine": 1, "portal.canvas-db": 1, "portal.canvas-new": 1, "portal.saveas-said": 1, "portal.unsaved": 1, "portal.bringing": 1, "portal.left": 1 };
  // what can be put in a folder: a slide, a presentation, a page from a file (a section of the build, `doc-<id>`, until step CL8: one
  // kept in a folder or on the shelf is let go as it is read), and since step HO2 a data source by the key of its tile
  var PLACED = /^(slide-[a-z0-9]{1,40}|deck-[a-z0-9]{1,40}|page-[a-z0-9]{1,40}|data-[a-z0-9]{1,40})$/, MADE = /^(data|dashboard|presentation)$/, OWN_MAX = 48;      // MADE: the list of the home a folder was made under (step HO2); OWN_MAX: the user's own folders (sections), folders inside folders among them (step N9)

  function parse(t: Loose, d: Loose): Loose { try { var v = JSON.parse(t); return v == null ? d : v; } catch (e) { return d; } }
  function id6(): string { var s = ""; while (s.length < 8) s += ask.chance().toString(36).slice(2); return s.slice(0, 8).replace(/[^a-z0-9]/g, "a"); }
  function text(v: Loose, n: number): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function ids(a: Loose, n: number): string[] { var seen: Named = {}; return (Array.isArray(a) ? a : []).map(String).filter(function (x) { return /^[a-z0-9][a-z0-9-]{0,39}$/.test(x) && !seen[x] && (seen[x] = 1); }).slice(0, n); }

  // ---- the head: which workspace this is, and its sections. Small, kept under one name; made on the first visit.
  function sound(h: Loose): WorkspaceHead {
    h = h && typeof h === "object" && !Array.isArray(h) ? h : {};
    var s = h.sections && typeof h.sections === "object" ? h.sections : {}, seen: Named = {}, place: Texts = {};
    var own: WorkspaceFolder[] = (Array.isArray(s.own) ? s.own : []).filter(function (o: Loose) { return o && /^sec-[a-z0-9]{4,12}$/.test(String(o.id)) && !seen[o.id] && (seen[o.id] = 1); }).slice(0, OWN_MAX)
      .map(function (o: Loose) { var r: WorkspaceFolder = { id: String(o.id), name: text(o.name, 60) || "New section", ask: text(o.ask, 160) }, c = String(o.c || ""); if (/^#[0-9a-fA-F]{6}$/.test(c)) r.c = c.toUpperCase(); if (/^sec-[a-z0-9]{4,12}$/.test(String(o["in"] || ""))) r["in"] = String(o["in"]); if (MADE.test(String(o.k || ""))) r.k = String(o.k); return r; });
    var have: Record<string, WorkspaceFolder> = {}; own.forEach(function (o) { have[o.id] = o; });
    own.forEach(function (o) {                                        // a folder inside a folder: its parent must be a folder of one's own, never itself or below it, six deep at most
      if (!o["in"]) return; var at: string | undefined = o["in"], n = 0, seen2: Named = {}; seen2[o.id] = 1;
      while (at) { if (!have[at] || seen2[at] || ++n > 6) { delete o["in"]; return; } seen2[at] = 1; at = have[at]!["in"]; }
    });
    Object.keys(s.place && typeof s.place === "object" ? s.place : {}).slice(0, 400).forEach(function (k) { var to = String(s.place[k]); if (PLACED.test(k) && /^[a-z0-9][a-z0-9-]{0,39}$/.test(to)) place[k] = to; });
    var file: Texts = {}; Object.keys(s.file && typeof s.file === "object" && !Array.isArray(s.file) ? s.file : {}).slice(0, 400).forEach(function (k) { var to = String(s.file[k]); if (PLACED.test(k) && (to === "none" || /^sec-[a-z0-9]{4,12}$/.test(to))) file[k] = to; });
    var out: WorkspaceSections = { order: ids(s.order, 60), own: own, hidden: [], place: place };      // `hidden`: the build's sections switched off, until step CL8; the document keeps its shape
    if (Object.keys(file).length) out.file = file; if (s.fv === 1) out.fv = 1;
    return { v: V, id: typeof h.id === "string" && h.id !== "undefined" && /^[a-z0-9]{6,16}$/.test(h.id) ? h.id : id6(), name: text(h.name, 80), made: typeof h.made === "string" ? h.made.slice(0, 30) : ask.written(),
      changed: typeof h.changed === "string" ? h.changed.slice(0, 30) : "", sections: out };
  }

  // ---- the document. doc() puts it together from what is kept; apart() is its way back.
  function val(t: string): Loose { var v = parse(t, undefined); return v === undefined || typeof v === "number" || typeof v === "boolean" ? t : v; }      // a text that is no JSON, or a bare figure, stays the text it is
  function raw(v: Loose): string { return typeof v === "string" ? v : JSON.stringify(v); }
  function isFile(k: string): boolean { return k === "company" || k.indexOf("company|") === 0 || /^theme:[a-z0-9]{1,40}$/.test(k) || /^tpl:[a-z0-9-]{1,60}$/.test(k) || /^deckend:(cover|closing)-[a-z0-9]{4,12}$/.test(k); }      // a design theme's logos, pictures, emblem and slides (the default's `company`, every other's `theme:<id>`), and a presentation's own cover's or closing's (`deckend:<page>-<id>`, step N12): files, not figures
  function doc(loc: Texts, kept: Records | null | undefined, head: WorkspaceHead): Named {
    var d: Named = { kind: KIND, v: V, id: head.id, name: head.name, made: head.made, changed: head.changed, when: ask.written(), app: ask.product(),
      sections: JSON.parse(JSON.stringify(head.sections)), settings: {}, datasets: {}, files: {}, more: {} }, used: Named = {};
    PARTS.forEach(function (p) {
      if (loc[p[1]] == null) return; used[p[1]] = 1;
      var at = p[0].split("."); if (at.length === 2) d[at[0]!][at[1]!] = val(loc[p[1]]!); else d[p[0]] = val(loc[p[1]]!);
    });
    Object.keys(loc).sort().forEach(function (k) { if (!used[k]) d.more[k] = loc[k]; });
    Object.keys(kept || {}).sort().forEach(function (k) { (isFile(k) ? d.files : d.datasets)[k] = kept![k]; });
    return d;
  }
  // a document -> { local: { name: text }, kept: { record name: record }, head }: what is written back. A backup made
  // before the workspace had a document ({ kind: "portal.backup", local, kept }) is read the same way.
  // A document or backup made before the names were neutral says dtc-<name>: each is read under its name of today (`renamed`).
  var nm = ask.renamed || function (k: string): string { return typeof k !== "string" || k.indexOf("dtc-") !== 0 ? k : k === "dtc-portal:flow" ? "portal.flow" : k.indexOf("dtc-portal:") === 0 ? "portal.edit:" + k.slice(11) : "portal." + k.slice(4); };
  function apart(d: Loose): Apart | null {
    if (!d || typeof d !== "object" || Array.isArray(d)) return null;
    var loc: Texts = {}, kept: Records = {};
    if (d.kind === "portal.backup" || d.kind === "dtc-backup") {
      if (!d.local || typeof d.local !== "object" || Array.isArray(d.local) || !d.kept || typeof d.kept !== "object" || Array.isArray(d.kept)) return null;
      Object.keys(d.local).forEach(function (k) { var n = nm(k); if (OWN.test(n) && !LOCAL(n) && typeof d.local[k] === "string" && (loc[n] == null || k === n)) loc[n] = d.local[k]; });
      return { local: loc, kept: d.kept, head: sound(parse(d.local[KEY] || d.local["dtc-workspace"], null)), when: d.when };
    }
    if ((d.kind !== KIND && d.kind !== "dtc-workspace") || typeof d.v !== "number" || d.v > V) return null;
    PARTS.forEach(function (p) { var at = p[0].split("."), v = at.length === 2 ? (d[at[0]!] || {})[at[1]!] : d[p[0]]; if (v != null) loc[p[1]] = raw(v); });
    Object.keys(d.more && typeof d.more === "object" ? d.more : {}).forEach(function (k) { var n = nm(k); if (OWN.test(n) && !LOCAL(n) && typeof d.more[k] === "string" && loc[n] == null) loc[n] = d.more[k]; });
    [d.datasets, d.files].forEach(function (g) { Object.keys(g && typeof g === "object" && !Array.isArray(g) ? g : {}).forEach(function (k) { kept[k] = g[k]; }); });
    return { local: loc, kept: kept, head: sound({ id: d.id, name: d.name, made: d.made, changed: d.changed, sections: d.sections }), when: d.when };
  }

  // ---- a document from someone else (step SEC2, the deep review's S5 first half): Restore and Continue from my drive write a document
  // made in another browser, so before anything of it is kept, every name and record is cleaned by the same rules as one's own work
  // when it is read: values only (`plain`: no key that reaches an object's make, nothing nested past DEEP, no function), a text that is
  // no JSON kept only when no markup can begin in it, and each kind by its own reader's rule (`rules`: gathered from the readers as a
  // document is written, { "<name kept under>": [fn(value) -> value | undefined to leave it out], "@files": [fn(record, name)], "@data": [fn(record, name)] }).
  // clean(parts) -> { local, kept, head, when, out }: `out` counts what was left out (names, values, records).
  var DEEP = 64, BAD_KEY: Record<string, number> = { "__proto__": 1, "constructor": 1, "prototype": 1 };
  function bytes(v: Loose): boolean { return (typeof ArrayBuffer !== "undefined" && (v instanceof ArrayBuffer || ArrayBuffer.isView(v))) || (typeof Blob !== "undefined" && v instanceof Blob); }
  function plain(v: Loose, d: number, n: Count): Loose {                                          // the value cleaned in place; undefined when it is no value at all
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
  function byRules(fns: Rule[] | undefined, v: Loose, n: Count, name: string): Loose {
    for (var i = 0; fns && i < fns.length; i++) { var w; try { w = fns[i]!(v, name); } catch (e) { w = undefined; } if (w === undefined) { n.out++; return undefined; } v = w; }
    return v;
  }
  function clean(a: Loose): (Apart & Count) | null {
    if (!a || typeof a !== "object") return null;
    var R = ask.rules(), n: Count = { out: 0 }, loc: Texts = {}, kept: Records = {}, L = a.local && typeof a.local === "object" ? a.local : {}, K = a.kept && typeof a.kept === "object" ? a.kept : {};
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
  function ofIds(k: Loose, ids: string[]): boolean { k = String(k); return ids.some(function (i) { return k === i || k.slice(-i.length - 1) === "-" + i || k.slice(-i.length - 1) === ":" + i; }); }
  function cut(v: Loose, ids: string[], depth: number, out: Loose[]): Loose {                                  // v without the piece's parts; the parts go to `out`
    if (Array.isArray(v)) return v.filter(function (x) { var i = x && typeof x === "object" && typeof x.id === "string" ? x.id : null; if (i != null && ids.indexOf(i) >= 0) { out.push(x); return false; } return true; })
      .map(function (x) { return depth < 1 && x && typeof x === "object" ? cut(x, ids, depth + 1, out) : x; });
    if (!v || typeof v !== "object") return v;
    var r: Named = {}; Object.keys(v).forEach(function (k) { if (ofIds(k, ids)) { var o: Named = {}; o[k] = v[k]; out.push(o); } else r[k] = depth < 1 && v[k] && typeof v[k] === "object" ? cut(v[k], ids, depth + 1, out) : v[k]; });
    return r;
  }
  function steady(v: Loose): string { return Array.isArray(v) ? "[" + v.map(steady).join(",") + "]" : v && typeof v === "object" ? "{" + Object.keys(v).sort().filter(function (k) { return k !== "seen"; }).map(function (k) { return JSON.stringify(k) + ":" + steady(v[k]); }).join(",") + "}" : JSON.stringify(v === undefined ? null : v); }
  function hash(t: string): string { var a = 0xdeadbeef, b = 0x41c6ce57; for (var i = 0; i < t.length; i++) { var c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (b >>> 0).toString(36) + (a >>> 0).toString(36); }
  var NO_MARK: Record<string, number> = { "portal.example": 1, "portal.shelf": 1 };
  function pieces(d: Loose): DocumentPiece[] {
    var a: Apart | null = d && d.local && d.kept ? d : apart(d); if (!a) return [];
    var L = function (k: string): Loose[] { var v = parse(a!.local[k], null); return Array.isArray(v) ? v : []; }, inDeck: Named = {}, out: DocumentPiece[] = [];
    L("portal.decks").forEach(function (k) { if (k && /^[a-z0-9]{1,40}$/.test(String(k.id))) { var s: string[] = (Array.isArray(k.slides) ? k.slides : []).map(String); s.forEach(function (x) { inDeck[x] = 1; }); out.push({ key: "deck-" + k.id, ids: [String(k.id)].concat(s) }); } });
    L("portal.pages").forEach(function (p) { if (p && /^[a-z0-9]{1,40}$/.test(String(p.id))) out.push({ key: "page-" + p.id, ids: [String(p.id)] }); });
    L("portal.slides").forEach(function (s) { if (s && /^[a-z0-9]{1,40}$/.test(String(s.id)) && !inDeck[s.id]) out.push({ key: "slide-" + s.id, ids: [String(s.id)] }); });
    out.forEach(function (p) {
      p.names = Object.keys(a!.local).filter(function (k) { var o: Loose[] = []; if (!NO_MARK[k]) cut(parse(a!.local[k], null), p.ids, 0, o); return o.length > 0; }).sort();
      p.recs = Object.keys(a!.kept).filter(function (k) { return ofIds(k, p.ids); }).sort();
    });
    return out;
  }
  // what stands of a piece, by name: in the document (`a`), or with none in this browser (`loc`), every name it is kept under, not only the example's: a change kept under a name the example does not
  // hold (a tile's name or icon, a saved filter, a column's look, a comment) is the person's change too (step FX3)
  function parts(p: DocumentPiece, a: Apart | null, loc: Texts): Record<string, string[]> {
    var found: Record<string, string[]> = {};
    (a ? p.names || [] : Object.keys(loc).filter(function (k) { return !NO_MARK[k]; }).sort()).forEach(function (k) { var o: Loose[] = []; cut(parse(loc[k], null), p.ids, 0, o); if (o.length) found[k] = o.map(steady).sort(); });
    return found;
  }
  function said(r: Loose): string { return r ? String(r.name || "") + "|" + String(r.when || "") : ""; }      // a record's name and when: its head says them (step DA3p2b)
  function markOf(parts: Record<string, string[]>, rs: string[]): string { return Object.keys(parts).length || rs.some(Boolean) ? hash(steady({ parts: parts, recs: rs })) : ""; }

  // ---- one piece as this browser keeps it (step DRV2, a dashboard that follows the person): `only` is `cut`'s other half, the value
  // cut down to the piece's parts where they stand (a thing of a list by its id, a name at the top or one level down), so `give` puts
  // it back as it was. The names a mark leaves out and this device's own record of what was carried (`portal.mine`) are not part of it.
  function only(v: Loose, ids: string[], depth: number): Loose {
    if (Array.isArray(v)) { var l = v.filter(function (x) { return x && typeof x === "object" && typeof x.id === "string" && ids.indexOf(x.id) >= 0; }); return l.length ? l : undefined; }
    if (!v || typeof v !== "object") return undefined;
    var r: Named = {}, any = false;
    Object.keys(v).forEach(function (k) { var x = ofIds(k, ids) ? v[k] : depth < 1 && v[k] && typeof v[k] === "object" ? only(v[k], ids, depth + 1) : undefined; if (x !== undefined) { r[k] = x; any = true; } });
    return any ? r : undefined;
  }
  function pieceOf(ids: string[], loc: Texts): { local: Texts; mark: string } {
    var out: Texts = {}, parts: Texts = {};
    Object.keys(loc).sort().forEach(function (k) { if (NO_MARK[k] || k === "portal.mine") return; var o = only(parse(loc[k], null), ids, 0); if (o !== undefined) { out[k] = JSON.stringify(o); parts[k] = steady(o); } });
    return { local: out, mark: Object.keys(out).length ? hash(steady(parts)) : "" };
  }

  // ---- a document added beside what is kept, nothing replaced (step NV1): a list of things with ids takes the things it lacks, an object the names it lacks (two levels deep, so a presentation's
  // slides join the canvas), a value already kept stays
  function idOf(x: Loose): string | null { return x && typeof x === "object" && !Array.isArray(x) && typeof x.id === "string" ? x.id : null; }
  function join(was: Loose, add: Loose, depth: number): Loose {
    if (Array.isArray(was) && Array.isArray(add)) {
      var have: Named = {}; was.forEach(function (x) { var i = idOf(x); have[i != null ? "#" + i : JSON.stringify(x)] = 1; });
      add.forEach(function (x) { var i = idOf(x), k = i != null ? "#" + i : JSON.stringify(x); if (!have[k]) { have[k] = 1; was.push(x); } });
      return was;
    }
    if (was && add && typeof was === "object" && typeof add === "object" && !Array.isArray(was) && !Array.isArray(add)) {
      Object.keys(add).forEach(function (k) { if (BAD_KEY[k]) return; if (!(k in was)) was[k] = add[k]; else if (depth < 2) was[k] = join(was[k], add[k], depth + 1); });
      return was;
    }
    return was;
  }
  // the document's default design theme made an ordinary one of the list: its values go with its entry (`co`) and its files under its own name (`theme:<id>`), so nothing the user wears changes -> its records
  function beside(a: Apart): Records {
    var TH = "portal.themes", CO = "portal.company", th = parse(a.local[TH], null), co = parse(a.local[CO], null), rename: Texts = {};
    if (th && typeof th === "object" && Array.isArray(th.list)) {
      th.list = th.list.map(function (e: Loose) { if (!e || e.id !== th.def) return e; var r = Object.assign({}, e); if (co && typeof co === "object") r.co = co; rename.company = "theme:" + e.id; return r; });
      delete th.def; a.local[TH] = JSON.stringify(th);
    }
    delete a.local[CO];
    var kept: Records = {}; Object.keys(a.kept).forEach(function (k) { kept[rename[k] || k] = a.kept[k]; });
    // the band in force in the document is its default theme's (step DT2): it goes with that theme, among its files, never in the place
    // of the band this browser shows
    if (rename.company && kept.hero && typeof kept.hero === "object") { var tr = kept[rename.company] && typeof kept[rename.company] === "object" ? kept[rename.company] : {}; tr.hero = kept.hero; kept[rename.company] = tr; delete kept.hero; }
    return kept;
  }

  return { V: V, KEY: KEY, KIND: KIND, OWN: OWN, PARTS: PARTS, LOCAL: LOCAL, PLACED: PLACED, OWN_MAX: OWN_MAX, NO_MARK: NO_MARK, parse: parse, id6: id6, text: text, sound: sound, doc: doc, apart: apart, clean: clean,
    ofIds: ofIds, cut: cut, pieces: pieces, parts: parts, said: said, markOf: markOf, pieceOf: pieceOf, join: join, beside: beside };
}
