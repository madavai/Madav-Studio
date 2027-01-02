// What one data source says of another: who reads what (a column in every dashboard, slide, join and formula that uses it), how two sources are joined by their headings and a column is renamed,
// and a sheet read by its address (which sources a page needs, where a column went, what follows a save, the mark of a sheet's shape and which rows of a newer file stand where they stood).
// Values in, values out: no page, no store, and nothing remembered between two questions. What is kept by these rules is read by every later build: its names and letters never change (`CLAUDE.md` of this part).
// What stays with the data source, its counting rules and the page is handed in once (`ask`). A rule that comes further down in the old script, and all of the page, is a question: asked each time, never while the set is made.

type Loose = Record<string, any>;                                    // a kept record, its head, a column, a tile: as it lies in the store
export type Names = Record<string, { from: string; to: string }>;    // a record's renames, by its columns' keys
export interface HeadOf { key: string; label: string; kind: string }
export interface Heads { id: string; title: string; cols: HeadOf[] }
export interface Offer { id: string; title: string; on: { a: string; b: string; label: string; as: [string, string] }[] }      // a source that can be joined, and by which headings
export interface Adopted { base: Loose; own: Loose; keys: Record<string, string>; moved: boolean }
export interface Reader { id: string; name: string; cols: string[]; cells: boolean }      // a source whose formulas read another; `cells`: by its cells
export interface StoodBy { went: number; by?: string[] | null; twice?: string }      // 1 the rows stand elsewhere, 3 rows and columns, 0 neither; the headings that name the rows; what stands twice
export interface Past { w: string; out: number[] }                   // a shape an address may be written for and still hold, and the sheet's rows it may not read
interface Shown { is: 'table' | 'chart'; page: string; x: any; keys?: Record<string, 1> }      // what draws on a source, found inside kept values
interface Placed { n: number; h: number; m: number; at(row: number): number; cell(row: number, column: number): string }      // a record's cells by their addresses
interface RowNames { cols: number[] | null; key: ((X: Placed, row: number) => string) | null; twice: string }

export interface LinksAsk {
  MON: readonly string[]; holds(o: unknown, key: string): boolean; text(words: unknown, most: number): string;
  ownKey(column: Loose): string; fmKeys(formula: unknown): string[];                                         // the key of a column of one's own; the columns a formula of one reads
  perKept(d: Loose, key: string): boolean; filed(d: Loose, key: string): Loose | null; saidAt(d: Loose, key: string): number; figWords(v: unknown, form: Loose | null): string; dayWords(said: unknown): string;
  derive(d: Loose): Loose; rowsOf(d: Loose): number; labelled(head: readonly unknown[]): string[]; rowsAt(d: Loose): number[] | null; headAt(d: Loose): number; unread(): string;      // set further down in the old script
  formula(): { fars(formula: string): any[][] } | null; farTitle(): ((tile: any) => unknown) | null | undefined; powered(): ((words: unknown) => unknown) | null | undefined;
  names(): { bare(name: string): string } | null; under(d: Loose, key: string): Loose[] | null | undefined;      // the rows a merged cell lies over
}

const FIGURE = String.fromCharCode(1), END = String.fromCharCode(2);      // before the digits of a figure, and after each cell of a row's name: signs nobody types

export function sourceLinks(ask: LinksAsk) {
  const { MON, holds, text, ownKey, fmKeys, perKept, filed, saidAt, figWords, dayWords } = ask;
  // A tile, a chart on a slide or a view's own values: do they name one of `keys`? What is written for people (a title, a note, a name) is
  // passed over, a filter (`f`, `F`, `only`) read by its keys alone, and a chart of another page inside it (`from`) left to whoever walks
  // for those. A trend, a forecast and what changed read the months without naming them.
  var USE_WORDS = { id: 1, tab: 1, title: 1, name: 1, memo: 1, uname: 1, unit: 1, lead: 1, alt: 1, src: 1, t: 1, lt: 1, words: 1, text: 1 }, USE_MONTHS = { spark: 1, fcast: 1, bridge: 1 };
  function useIn(x: any, keys: Loose, as: string, got: Loose, n: number): void {
    if (typeof x === "string") { if (holds(keys, x)) got[as] = 1; return; }
    if (!x || typeof x !== "object" || n > 16) return;
    if (Array.isArray(x)) { x.forEach(function (v) { useIn(v, keys, as, got, n + 1); }); return; }
    if (n && typeof x.from === "string") return;
    if (keys.month && (holds(USE_MONTHS, x.form) || x.chg)) got[as] = 1;
    Object.keys(x).forEach(function (k) {
      if (holds(USE_WORDS, k)) return; var v = x[k];
      if ((k === "f" || k === "F" || k === "only") && v && typeof v === "object" && !Array.isArray(v)) { Object.keys(v).forEach(function (j) { if (holds(keys, j) && v[j]) got.filter = 1; }); if (k === "f" && v.F) useIn({ F: v.F }, keys, as, got, n + 1); if (keys.month && Array.isArray(v.months) && v.months.length) got.filter = 1; return; }
      if (holds(keys, k) && v) got[as] = 1; useIn(v, keys, as, got, n + 1);
    });
  }
  function useAs(got: Loose): string[] { return ["measure", "grouping", "filter"].filter(function (k) { return got[k]; }); }
  // every chart, block and live figure of another page inside kept values (`from`, as a dashboard, a slide and the home keep one), and each
  // table linked to a source (`ln.s`): the one walk, asked by `uses` and by `elsewhere`
  function shown(v: any, fn: (h: Shown) => void, n: number): void {
    var F: { fars(formula: string): any[][] } | null;
    if (!v || typeof v !== "object" || n > 16) return; if (Array.isArray(v)) { v.forEach(function (x) { shown(x, fn, n + 1); }); return; }
    if (Array.isArray(v.rows) && (F = ask.formula())) { var fr: Record<string, Loose> = {}; v.rows.forEach(function (r: Loose) { (Array.isArray(r) ? r : []).forEach(function (c) { if (c && c.fm) F!.fars(c.fm).forEach(function (f) { (fr[f[0]] = fr[f[0]] || {})[f[1]] = 1; }); }); }); Object.keys(fr).forEach(function (id) { fn({ is: "table", page: "page-" + id, x: v, keys: fr[id] }); }); }      // a table whose formulas read a source
    if (typeof v.from === "string") fn({ is: "chart", page: v.from, x: v }); if (v.ln && typeof v.ln === "object") fn({ is: "table", page: "page-" + v.ln.s, x: v });
    Object.keys(v).forEach(function (k) { shown(v[k], fn, n + 1); });
  }
  function elsewhere(vals: unknown, cells?: unknown): Record<string, number> {      // `cells`: the tables alone whose formulas read a source by its cells
    var out: Loose = {}; shown(vals, function (h) { if (cells && !(h.keys && h.keys["!"])) return; var m = /^page-([a-z0-9]{4,12})$/.exec(h.page); if (m) out[m[1]] = (out[m[1]] || 0) + 1; }, 0); return out;
  }
  function uses(rec: Loose | null | undefined, key: string, o?: Loose): Loose | null {
    key = String(key); o = o || {}; var col = (rec && Array.isArray(rec.cols) ? rec.cols : []).filter(function (c) { return c && c.key === key; })[0]; if (!col) return null;
    var recs = o.recs || {}, me = needs(rec!.id, recs)[0], out: Loose = { dashboards: [], places: [], joins: [], columns: [], formulas: [], none: true }, as = col.kind === "sum" || col.kind === "avg" ? "measure" : "grouping", named: ReturnType<LinksAsk['farTitle']>;
    if (me == null) return out;
    var base = function (id: string) { var r = recs[id]; return r && r.of && recs[r.of] ? String(r.of) : String(id); }, src = recs[me], nameOf: Loose = {}, KEYS: Loose = {};
    var pages = (Array.isArray(o.pages) ? o.pages : []).filter(function (p) { return p && recs[p.id]; }); pages.forEach(function (p) { nameOf[p.id] = text(p.name, 120); });
    // the names this column goes by on each page that draws from the source: its own key, and a joined figure's
    readers(me, recs).forEach(function (id) {
      var ks: Loose = {}, b = base(id); if (b === me) ks[key] = 1;
      (recs[b] && Array.isArray(recs[b].links) ? recs[b].links : []).forEach(function (l: Loose) { if (l && base(l.to) === me) ks["j" + l.id + "_" + key] = 1; });
      KEYS["page-" + id] = ks;
    });
    var opened = function (id: string) { return (o.open && Array.isArray(o.open[id]) ? o.open[id] : []); };
    var chart = function (page: string, x: any, got: Loose) { if (x && x.std) x = opened(page.replace(/^page-/, "")).filter(function (t) { return t && t.id === x.std; })[0]; if (x && x.kpi && KEYS[page]) useIn(x.kpi, KEYS[page], as, got, 0); };
    // of what `shown` finds, what draws from this source: a chart of a page of it, a table linked to it where the column goes by its own key
    var far = function (v: any, fn: (h: Shown) => void) { shown(v, function (h) { var ks = KEYS[h.page]; if (ks && (h.keys ? h.keys[key] : h.is === "chart" || ks[key])) fn(h); }, 0); };
    pages.forEach(function (p) {
      if (p.alone) return;
      var pk = "page-" + p.id, ks = KEYS[pk] || {}, k = o.kept && o.kept[pk] || {}, tabs: any[] = [], byTab: Loose = {}, charts: any[] = [], views = Array.isArray(k.views) ? k.views : Array.isArray(k.items) ? [{ items: k.items }] : [];
      var first = views.filter(function (v: any) { return v && (k.v >= 3 ? !!v.id && v.id === k.star : v.name === k.cur); })[0] || (Array.isArray(k.views) ? null : views[0]) || null;
      var tile = function (it: Loose) {
        var got: Loose = {}; if (!it || typeof it !== "object") return got;
        if (it.type !== "far") { var s = it.type ? null : opened(p.id).filter(function (t) { return t.id === it.id; })[0]; useIn(s ? s.kpi : it, ks, as, got, 0); }
        far(it, function (h: Loose) { if (h.is === "table") got[as] = 1; else chart(h.page, h.x, got); }); return got;
      };
      (first ? first.items || [] : opened(p.id).map(function (t) { return Object.assign({ type: "kpi", name: t.name }, t.kpi, { id: t.id }); })).concat(Array.isArray(k.inbox) ? k.inbox : []).forEach(function (it: Loose) {
        var got = tile(it), tb = text(it && it.tab, 60); if (!useAs(got).length) return;
        if (it.type !== "kpi" && !it.kpi) it = Object.assign({}, opened(p.id).filter(function (t) { return t.id === it.id; })[0], it); charts.push(text(it.title || it.name || (it.kpi && it.kpi.title), 120));      // (one the dashboard opens with goes by the name it opens with)
        if (!holds(byTab, tb)) { byTab[tb] = {}; tabs.push(tb); } Object.keys(got).forEach(function (g) { byTab[tb][g] = 1; });
      });
      // the page's filters: what its opening view shows, else its own list (a column of one's own starts as one), else every grouping; the month always
      var own = ks[key] && as === "grouping", list = null, r = recs[p.id].of ? recs[p.id] : src, on = false;
      if (own) { list = first && Array.isArray(first.shown) ? first.shown : Array.isArray(r.filters) ? r.filters.concat(holds(col, "own") ? [key] : []) : null; on = !list || list.indexOf(key) >= 0 || (key === "month" && !(first && Array.isArray(first.shown))); }
      if (first && first.f) { var fg: Loose = {}; useIn({ f: first.f }, ks, as, fg, 0); if (fg.filter) on = true; }
      var rest = views.filter(function (v: any) { if (!v || v === first) return false; if ((v.items || []).some(function (it: Loose) { return useAs(tile(it)).length; })) return true; var g: Loose = {}; useIn({ f: v.f || null, shown: v.shown || null }, ks, as, g, 0); return useAs(g).length > 0; }).map(function (v: any) { return text(v.name, 80); });
      if (tabs.length || on || rest.length) out.dashboards.push({ key: pk, name: nameOf[p.id], tabs: tabs.map(function (t) { return { tab: t, as: useAs(byTab[t]) }; }), filter: on, views: rest, charts: charts });
    });
    (Array.isArray(o.places) ? o.places : []).forEach(function (pl) {
      var what: any[] = [], seen: Loose = {}; if (!pl) return;
      far(pl.v, function (h: Loose) { var got: Loose = {}; if (h.is === "table") got[as] = 1; else chart(h.page, h.x, got); if (!useAs(got).length) return; var w = { is: h.is, name: text(h.x.name || (h.x.kpi && ((named = ask.farTitle()) ? named(h.x) : h.x.kpi.title)), 120) }, s = w.is + w.name; if (!seen[s]) { seen[s] = 1; what.push(w); } });
      if (what.length) out.places.push({ href: String(pl.href), name: text(pl.name, 120), doc: text(pl.doc, 120), what: what });
    });
    var joined: Loose = {}, join = function (id: string) { id = base(id); if (recs[id] && id !== me && !joined[id]) { joined[id] = 1; out.joins.push({ id: id, name: nameOf[id] || text(recs[id].title, 120) }); } };
    (Array.isArray(src.links) ? src.links : []).forEach(function (l: Loose) { if (l && l.a === key) join(l.to); });
    Object.keys(recs).forEach(function (id) { if (recs[id] && !recs[id].of) (Array.isArray(recs[id].links) ? recs[id].links : []).forEach(function (l: Loose) { if (l && l.b === key && base(l.to) === me) join(id); }); });
    (Array.isArray(src.calc) ? src.calc : []).forEach(function (c: Loose) { if (c && c.id && c.name && (c.of === key || c.a === key || c.b === key || (c.kind === "fm" && fmKeys(c.fm).some(function (k) { return k === key || keyNow(src, k) === key; }))) && rec!.cols.some(function (x: any) { return x.key === ownKey(c); })) out.columns.push({ key: ownKey(c), name: text(c.name, 120) }); });
    readBy(me, recs, key).forEach(function (x) { out.formulas.push({ id: x.id, name: nameOf[x.id] || x.name, cols: x.cols }); });      // formulas of another source that read it
    if (o.unread) out.unread = 1;
    out.none = !(out.formulas.length || out.dashboards.length || out.places.length || out.joins.length || out.columns.length);
    return out;
  }
  // what would lose a column if its key went (a column of one's own changed from a grouping to a figure, or back), of `uses`'
  // answer: one sentence that names the first chart, filter or view that draws on it; "" where nothing does
  function needed(u: Loose | null | undefined): string {
    var ds = u ? u.dashboards : [], d = ds.filter(function (x: any) { return x.charts.length; })[0] || ds[0], p = u && u.places[0], t = "";
    if (d && d.charts.length) t = (d.charts[0] ? "The chart \u201c" + d.charts[0] + "\u201d on " : "A chart on ") + d.name;
    else if (p) t = (p.what[0].name ? "The chart \u201c" + p.what[0].name + "\u201d on " : "A chart or a table on ") + p.name;
    else if (d) t = d.filter ? "A filter of " + d.name : "The saved view \u201c" + d.views[0] + "\u201d of " + d.name;
    return t ? t + " would lose this column." : u && u.unread ? ask.unread() : "";
  }
  // the columns a source would have no more once `b` stands in the place of `a`: the file's own and those of one's own that read them, by their keys; no row is read
  function lost(a: Loose, b: Loose): string[] { var head = function (d: Loose) { return ask.derive(Object.assign({}, d, { rows: { n: 0, parts: 0 } })).cols; }, now = head(b); return head(a).filter(function (k: string) { return now.indexOf(k) < 0; }); }
  // what changed of a column, as values in order: { k: "cells", n } changed by hand, { k: "was", name } the file's heading before
  // it was renamed, { k: "fresh" } new with the newest file, { k: "missing" } not in the newest file (its rows were added to those before)
  function changes(rec: Loose | null | undefined, key: string): Loose[] {
    var c = (rec && Array.isArray(rec.cols) ? rec.cols : []).filter(function (x) { return x && x.key === String(key); })[0], out: Loose[] = []; if (!c) return out;
    if (c.edits) out.push({ k: "cells", n: c.edits }); if (c.was) out.push({ k: "was", name: c.was }); if (c.fresh) out.push({ k: "fresh" }); if (c.missing) out.push({ k: "missing" });
    return out;
  }
  // ---- a dashboard only reads: a drawn dashboard's own columns and links become its source's
  function rekey(v: any, keys: Record<string, string>): any {
    var pre = Object.keys(keys || {}).filter(function (k) { return /_$/.test(k); });
    function one(t: string): string { if (Object.prototype.hasOwnProperty.call(keys, t)) return keys[t]; for (var i = 0; i < pre.length; i++) if (t.indexOf(pre[i]) === 0) return keys[pre[i]] + t.slice(pre[i].length); return t; }
    function walk(x: any): any {
      if (typeof x === "string") return one(x); if (Array.isArray(x)) return x.map(walk); if (!x || typeof x !== "object") return x;
      var o: Loose = {}; Object.keys(x).forEach(function (k) { o[one(k)] = walk(x[k]); }); return o;
    }
    return pre.length || Object.keys(keys || {}).length ? walk(v) : v;
  }
  function adopt(base: Loose, own: Loose): Adopted {
    base = base || {}; own = own || {};
    var mine = (Array.isArray(own.calc) ? own.calc : []).filter(function (c) { return c && c.id && c.name; }), theirs = (Array.isArray(own.links) ? own.links : []).filter(function (l) { return l && l.id; });
    if (!mine.length && !theirs.length && own.calc == null && own.calcN == null && own.links == null) return { base: base, own: own, keys: {}, moved: false };
    var copy = function (x: any) { return JSON.parse(JSON.stringify(x)); }, has = function (l: Loose, id: string) { return l.some(function (x: any) { return x && x.id === id; }); };
    var def = function (c: Loose) { var o: Loose = {}; Object.keys(c).sort().forEach(function (k) { if (k !== "id" && k !== "name") o[k] = c[k]; }); return JSON.stringify(o); }, key = ownKey;
    var calc = copy(Array.isArray(base.calc) ? base.calc : []), links = copy(Array.isArray(base.links) ? base.links : []), keys: Loose = {}, title = text(own.title, 60);
    // a new id stands after every id of both, so no id of the dashboard's is taken by another of its columns
    var n = Math.max(0, Math.floor(+base.calcN || 0), Math.floor(+own.calcN || 0)); calc.concat(mine).forEach(function (c: Loose) { var m = /^c(\d+)$/.exec(String(c && c.id)); if (m) n = Math.max(n, +m[1]); });
    var named = function (c: Loose) { return text(c.name + (title ? " (" + title + ")" : " (2)"), 100); };
    mine.forEach(function (c) {
      // the same column: the same definition under its name, or under the name it was adopted by before
      var twin = calc.filter(function (b: Loose) { return b && def(b) === def(c) && (b.name === c.name || b.name === named(c)); })[0], was = key(c); c = copy(c);
      if (twin) c = twin;
      else {
        if (calc.some(function (b: Loose) { return b && String(b.name).toLowerCase() === String(c.name).toLowerCase(); })) c.name = named(c);
        if (has(calc, c.id)) c.id = "c" + (++n);
        calc.push(c);
      }
      if (key(c) !== was) keys[was] = key(c);
    });
    theirs.forEach(function (l) {
      var twin = links.filter(function (b: Loose) { return b && b.to === l.to && b.a === l.a && b.b === l.b; })[0], was = l.id; l = copy(l);
      if (twin) l = twin; else { while (has(links, l.id)) l.id += "b"; links.push(l); }
      if (l.id !== was) keys["j" + was + "_"] = "j" + l.id + "_";
    });
    var b2: Loose = {}, o2: Loose = {}, k; for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) b2[k] = base[k];
    for (k in own) if (Object.prototype.hasOwnProperty.call(own, k) && k !== "calc" && k !== "calcN" && k !== "links") o2[k] = own[k];
    if (calc.length || base.calc) b2.calc = calc; if (n || base.calcN != null) b2.calcN = n; if (links.length || base.links) b2.links = links;
    ["filters", "charts", "tpl"].forEach(function (x) { if (o2[x] != null) o2[x] = rekey(o2[x], keys); });
    return { base: b2, own: o2, keys: keys, moved: true };
  }
  // ---- link by header; rename a column
  function tidy(v: unknown): string { return String(v == null ? "" : v).replace(/[\u00ad\u200b-\u200f\u2060-\u2064\ufeff]/g, "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60); }
  function header(v: unknown): string { return String(v == null ? "" : v).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, ""); }
  function names(d: Loose | null | undefined): Names {
    var out: Loose = {}, v = d && d.names, k, n = 0; if (!v || typeof v !== "object") return out;
    for (k in v) if (Object.prototype.hasOwnProperty.call(v, k) && /^(month|[dm]\d{1,4})$/.test(k) && v[k] && n < 200) { var f = tidy(v[k].from), t = tidy(v[k].to); if (f && t) { out[k] = { from: f, to: t }; n++; } }
    return out;
  }
  // a name a reader gives a column, as it is kept, and why it cannot be given (the window Rename a column, a heading's name typed in place). `cols`: [{ key, label }] as they are named now
  function naming(cols: { key: string; label: string }[], key: string, raw: unknown): { t: string; why: string } {
    var t = tidy(raw), h = header(t), hit = t && cols.filter(function (c) { return c.key !== key && header(c.label) === h; })[0];
    return { t: t, why: !t || /^=/.test(t) ? "Give the column a name." : hit ? "This data source already has a column " + hit.label + "." : "" };
  }
  // a rename holds while its column still carries the header it was given for (never another column that came to stand under its key)
  function nameHolds(d: Loose, n: Names, k: string): boolean { return Object.prototype.hasOwnProperty.call(d.labels || {}, k) && (!Array.isArray(d.cols) || d.cols.indexOf(k) >= 0) && header(tidy(d.labels[k])) === header(n[k].from); }
  function renamed(d: any): any {
    if (!d || !d.labels) return d;
    var n = names(d), ks = Object.keys(n).filter(function (k) { return nameHolds(d, n, k); }), out: Loose = {}, k; if (!ks.length) return d;
    for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) out[k] = d[k];
    out.labels = {}; for (k in d.labels) out.labels[k] = d.labels[k];
    // `filed`: what the file calls a renamed column, for the rules that read off its heading what its figures are (a per cent, money)
    out.filed = {}; ks.forEach(function (x) { out.filed[x] = String(d.labels[x]); out.labels[x] = n[x].to; });
    return out;
  }
  function heads(id: unknown, title: unknown, d: Loose): Heads {
    d = renamed(d) || {}; var sums = Array.isArray(d.sums) ? d.sums : [], dims = d.dims || {}, labels = d.labels || {};
    return { id: String(id), title: text(title, 120), cols: (Array.isArray(d.cols) ? d.cols : []).map(function (k) { return { key: String(k), label: labels[k] == null ? String(k) : String(labels[k]), kind: d.month && k === d.month ? "month" : sums.indexOf(k) >= 0 ? "sum" : dims[k] ? "dim" : "off" }; }) };
  }
  function linkable(mine: Heads | null | undefined, others: unknown): { offers: Offer[] } {
    var prep = function (x: any) { return (x && Array.isArray(x.cols) ? x.cols : []).map(function (c: Loose) { c = c || {}; return { key: String(c.key), label: tidy(c.label), kind: c.kind, h: header(c.label) }; }).filter(function (c: Loose) { return c.h; }); };
    var me = prep(mine), offers: any[] = [];
    (Array.isArray(others) ? others : []).forEach(function (o) {
      if (!o || (mine && o.id === mine.id)) return;
      var by = Object.create(null), on: any[] = [];
      prep(o).forEach(function (c: Loose) { if (!by[c.h]) by[c.h] = c; });
      me.forEach(function (a: Loose) { var b = by[a.h]; if (b && a.kind === "dim" && b.kind === "dim") on.push({ a: a.key, b: b.key, label: a.label, as: [a.label, b.label] }); });
      if (on.length) offers.push({ id: String(o.id), title: text(o.title, 120), on: on });
    });
    return { offers: offers };
  }
  // ---- which sources a page needs. A source's rows are read only when its page or a dashboard of it is opened: the app's start holds each kept record's head alone (`data.rows` as { n, parts })
  //   needs(id, recs) -> the ids whose rows a page needs to draw: the source itself (a drawn dashboard's: its `of`), then each source it is
  //     linked with (`links[].to`, a drawn one by its own source) and each its sheet's formulas read (`reads[].to`), once each, never the source twice, in that order. `recs` the records
  //     by id as the shell holds them (a head or a whole record alike: only `of` and `links` are read); an id it does not hold gives none.
  //   needs(id, recs, true) leaves out what only its formulas read: without those rows it still shows the figures it has
  function needs(id: unknown, recs: Loose, own?: unknown): string[] {
    recs = recs || {}; var has = function (k: string) { return Object.prototype.hasOwnProperty.call(recs, k) && !!recs[k] && typeof recs[k] === "object"; };
    id = String(id == null ? "" : id); if (!has(id as string)) return [];
    var base = function (k: string) { var r = recs[k]; return r.of && has(String(r.of)) ? String(r.of) : k; }, out: string[] = [], seen: Loose = {};
    var put = function (k: string) { if (has(k) && !seen[k]) { seen[k] = 1; out.push(k); } };
    var me = base(id as string); put(me);
    [recs[me], recs[id as string]].forEach(function (r) { (Array.isArray(r.links) ? r.links : []).concat(!own && Array.isArray(r.reads) ? r.reads : []).forEach(function (l: Loose) { if (l && l.to != null && has(String(l.to))) put(base(String(l.to))); }); });
    return out;
  }
  //   readers(id, recs) -> `needs` read the other way: the ids of every record that draws from a source's rows, so what
  //     is drawn again after a save on it: the source itself first (a drawn dashboard's: its `of`), then, in the records' order, each
  //     dashboard drawn from it and each source linked with it and that one's dashboards; an id not held gives none.
  function readers(id: unknown, recs: Loose): string[] {
    var me = needs(id, recs)[0]; if (me == null) return [];
    return [me].concat(Object.keys(recs).filter(function (k) { return k !== me && needs(k, recs).indexOf(me) >= 0; }));
  }
  // ---- a formula that reads another data source, by its headings. What a source's sheet
  // reads is kept with its head as values, `reads: [{ at, to, key }]` (its own column's key, the other source's id, that one's column's key), written as
  // it is saved, so `needs` and `readers` know it before a row is read.
  //   offered(id, title, d) -> { id, name, cols: [{ key, label, kind }] }: a source as a formula's list names it, the reader's own columns too; a head will do
  //   keyNow(d, key) -> the key a column goes by now, "" where it is gone: a heading typed anew or a kind changed gives a column a new key, and the
  //     record keeps where it went (`keys: { old: new }`, written by the reader as it puts columns under their keys, carried by a newer file)
  //   columnOf(d, key) -> { vals } a row each of a whole record: a figure, words or null. A typed source's own words where every row is one of the
  //     table's (a day stays its day), else the table's: a figure, a grouping's name, a month as "Mar 2026"
  //   loops(own, id, recs) -> whether source `id` is `own` or reads it, itself or through others
  //   readBy(id, recs, key?) -> the sources whose formulas read it: [{ id, name, cols: [its columns' names] }]
  //   readsOf(got, head, d, own, recs, was) -> the list to keep, of what the sheet's formulas reach (`got`): `head` the sheet's first row, `d` the record as saved
  function light(d: Loose): Loose { var o: Loose = {}, k; for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) o[k] = k === "rows" ? { n: ask.rowsOf(d), parts: 0 } : d[k]; return o; }
  function offered(id: unknown, title: unknown, d: Loose | null | undefined): { id: string; name: string; cols: HeadOf[] } { var h = d && Array.isArray(d.cols) && Array.isArray(d.sums) && d.dims && d.labels ? heads(id, title, ask.derive(light(d))) : { id: String(id), cols: [] }; return { id: h.id, name: text(title, 120), cols: h.cols }; }
  function keyNow(d: Loose, key: unknown): string {
    var n = 0, k = String(key), on = function (k: string) { return (d.cols || []).indexOf(k) >= 0 || (d.calc || []).some(function (c: Loose) { return c && c.id && c.name && ownKey(c) === k; }); };
    while (!on(k) && d.keys && holds(d.keys, k) && n++ < 20) k = String(d.keys[k]); return on(k) ? k : "";
  }
  // ---- the names its columns had before: a title the app made of them is told from one a person typed, and follows the names they have now, wherever it
  // stands. The record keeps them as values (`called`: [{ a column's key: the name it had }], the newest change first, twenty at most), written in the one place a source is kept (`calledNext`,
  // asked with the record that stood and the one that takes its place), so by every way a name changes; none where no name changed.
  //   calledBy(d) -> the names of all columns as they were before each of those changes: [{ key: name }], the newest first; a column's own of a joined source too, by the key a chart has for it
  var CALLED = 20;
  function namesNow(d: Loose | null | undefined): Record<string, string> { var o: Loose = {}; if (d && Array.isArray(d.cols) && Array.isArray(d.sums) && d.dims && d.labels) heads("", "", ask.derive(light(d))).cols.forEach(function (c) { o[c.key] = c.label; }); return o; }
  function calledOf(d: Loose | null | undefined): Record<string, string>[] { return (d && Array.isArray(d.called) ? d.called : []).filter(function (x) { return x && typeof x === "object" && !Array.isArray(x); }); }
  // `a`: the names it had, where the record that stood is the very one that was changed in its place
  function calledNext(was: any, now: any, a?: Record<string, string>): any {
    if (!was || !now || (was === now && !a) || was.of || now.of) return now; a = a || namesNow(was); var b = namesNow(now), o: Loose = {}, l = calledOf(was);
    Object.keys(b).forEach(function (k) { if (holds(a, k) && a[k] !== b[k]) o[k] = a[k]; }); if (Object.keys(o).length) l = [o].concat(l).slice(0, CALLED);
    if (l.length) now.called = l; else delete now.called; return now;
  }
  function calledBy(d: Loose | null | undefined): Record<string, string>[] { var at = namesNow(d); return calledOf(d).map(function (x) { at = Object.assign({}, at); Object.keys(x).forEach(function (k) { if (holds(at, k)) at[k] = text(x[k], 120); }); return at; }); }
  function columnOf(d: Loose, key: string): { vals: unknown[] } {
    var t = d.typed, i: number, names: any, vals: unknown[], own = d.cols.indexOf(key) < 0, x = own ? ask.derive(Object.assign({}, d, { calc: d.calc.filter(function (c: Loose) { return c && (c.kind === "fm" || ownKey(c) === key); }) })) : d;
    i = !own && Array.isArray(t) && t.length === d.rows.length + 1 ? ask.labelled(t[0]).indexOf(d.labels[key]) : -1;
    var fig = i >= 0 && (d.sums || []).indexOf(key) >= 0 && ask.powered();      // a figure typed with its power of ten ("1e3") is the figure it is for every formula that reads the column
    if (i >= 0) return { vals: t.slice(1).map(function (r: Loose) { return r[i] === "" || r[i] == null ? null : fig ? fig(r[i]) : r[i]; }) };
    i = x.cols.indexOf(key); if (i < 0) return { vals: [] }; names = x.dims[key]; var bare = ask.names(), look = bare && (x.face || {})[key] === 1;      // a formula reads the figure of a name shown as its sheet shows it, as ever
    var nf = (x.sums || []).indexOf(key) >= 0 && perKept(d, key) ? filed(d, key) : null;      // a file's per cent is read as its cell says it, "25%": a quarter in every formula, whatever form it wears
    var day = saidAt(x, key), far = x.month === key ? function (r: Loose) { return /^\d{4}-\d{2}$/.test(String(r[i])) ? MON[+String(r[i]).slice(5, 7) - 1] + " " + String(r[i]).slice(0, 4) : null; } : names ? function (r: Loose) { var w = names[r[i]]; return w == null || w === "Not given" ? null : look ? bare!.bare(w) : String(w); } : function (r: Loose) { return r[i] == null ? null : nf ? figWords(r[i], nf) : r[i]; };
    vals = x.rows.map(day < 0 ? far : function (r: Loose) { return r[day] == null ? far(r) : dayWords(r[day]); });      // a date by its day, as its cell says it
    var un = !own ? ask.under(d, key) : null; if (un) un.forEach(function (o, i) { vals[i] = null; });      // a cell under a merged one is empty to a formula, as on its own sheet
    return { vals: vals };
  }
  function loops(own: unknown, id: unknown, recs: Loose): boolean {
    var todo = [String(id)], seen: Loose = {}, x; own = String(own);
    while (todo.length) { x = todo.pop()!; if (x === own) return true; if (seen[x]) continue; seen[x] = 1; ((recs[x] || {}).reads || []).forEach(function (r: Loose) { if (r) todo.push(String(r.to)); }); } return false;
  }
  function readBy(id: string, recs: Loose, key?: string | null): Reader[] {
    var me = recs[id] || {}; return Object.keys(recs).map(function (k) {
      var r = recs[k], l = r && !r.of && Array.isArray(r.reads) ? r.reads.filter(function (x: any) { return x && x.to === id && (key == null || x.key === key || keyNow(me, x.key) === key); }) : [], L = l.length ? (renamed(r) || {}).labels || {} : {};
      return l.length ? { id: k, name: text(r.title, 120), cols: l.map(function (x: any) { return text(L[x.at], 120); }).filter(function (t: string, i: number, a: Loose) { return t && a.indexOf(t) === i; }), cells: l.some(function (x: any) { return x.key === "!"; }) } : null;      // `cells`: it reads it by its cells, so its formulas say #REF! once it is gone
    }).filter(Boolean) as Reader[];
  }
  // ---- What follows a save, said beforehand: the sources whose formulas read `id`, and those that read them in turn, once each in the records' order (`reads`), and the dashboards drawn from each.
  //   follows(id, recs) -> { tabs: [ids], pages: [ids] }
  //   followsSaid(tabs, pages, far, other) -> "" where nothing follows, else the sentences: `tabs` and `pages` their names, `far` how many charts of them stand
  //     elsewhere, `other`: not every one is a tab of the same data source
  function follows(id: unknown, recs: Loose): { tabs: string[]; pages: string[] } {
    recs = recs || {}; var seen: Loose = {}, tabs: any[] = [], todo = [String(id)], x: string; seen[String(id)] = 1;
    var take = function (k: string) { var r = recs[k]; if (seen[k] || !r || r.of || !Array.isArray(r.reads) || !r.reads.some(function (q: Loose) { return q && String(q.to) === x; })) return; seen[k] = 1; tabs.push(k); todo.push(k); };
    while (todo.length) { x = todo.shift()!; Object.keys(recs).forEach(take); }
    return { tabs: tabs, pages: Object.keys(recs).filter(function (k) { return !!recs[k] && !!recs[k].of && tabs.indexOf(String(recs[k].of)) >= 0; }) };
  }
  function listed3(l: string[]): string { return l.length < 2 ? l.join("") : l.length <= 3 ? l.slice(0, -1).join(", ") + " and " + l[l.length - 1] : l.slice(0, 2).join(", ") + " and " + (l.length - 2) + " more"; }
  function followsSaid(tabs: string[] | null | undefined, pages: string[] | null | undefined, far: number, other?: unknown): string {
    var out: any[] = [], one = other ? "data source" : "tab"; if (!tabs || !tabs.length) return "";
    out.push("When you save, the " + (tabs.length === 1 ? one + " " + tabs[0] + " follows." : one + "s " + listed3(tabs) + " follow."));
    if (pages && pages.length) out.push(pages.length === 1 ? "So does the dashboard " + pages[0] + "." : "So do the dashboards " + listed3(pages) + ".");
    if (far > 0) out.push(far === 1 ? "So does 1 chart on a slide or another page." : "So do " + far + " charts on slides or other pages.");
    return out.join(" ");
  }
  // the names a formula's source and column have now, or had when they were last there: written beside each thing read
  function known(reads: any, recs: Loose, tabOf?: (id: string) => Loose | null | undefined): Loose[] {
    return (reads || []).map(function (x: any) { var d = recs[x.to], k = d && !d.of ? keyNow(d, x.key) : "", t;
      if (x && x.key === "!") { if (!d || d.of) return x; t = tabOf ? tabOf(String(x.to)) || {} : x; return Object.assign({}, x, { name: text(d.title, 120), head: "!" }, t.tab && t.book ? { tab: text(t.tab, 120), book: text(t.book, 12) } : null); }      // a sheet read by its cells: its name, and as a tab its own name and its source (`tabOf(id)` -> { tab, book }), for the line on top once it is taken out
      var h = k ? offered(x.to, d.title, d).cols.filter(function (c) { return c.key === k; })[0] : null; return h ? Object.assign({}, x, { name: text(d.title, 120), head: text(h.label, 120) }) : x; });
  }
  // ---- the shape of a sheet others read by its cells. A formula names a cell of another sheet by its address, so it is
  // right only for the rows and columns that sheet had when the formula was written or last said anew. The sheet says its shape by a short mark (`source.shape`: five letters
  // that change as its columns stand elsewhere, five as its rows do; none until the first time), and each formula's term carries the mark it was written for ('#id~mark'!B2):
  //   shapeOf(d)              -> the sheet's mark ("" none)
  //   shapeNext(was, went, r) -> the mark after a change: `went` 1 the rows stand elsewhere, 2 the columns, 3 both, 0 neither (the mark it had); `r` ten letters by chance
  //   stood(old, nw)          -> `went` of a newer file's record against the one it takes the place of. The rows stand where the headings are at the same place under the same names (what stands over
  //                              them is a title, which may change) and each row has the same name at the same place (`rowNames`); where nothing names them, only where each row is the very same, cell
  //                              for cell. Rows put under the last one move none
  function shapeOf(d: Loose | null | undefined): string { var s = d && d.source ? d.source.shape : ""; return typeof s === "string" ? s.slice(0, 12) : ""; }
  function shapeNext(was: any, went: number, r?: unknown): string {
    was = String(was || ""); if (!went) return was; var a = (was || "0000000000").slice(0, 5), x = (String(r || "") + "0000000000").replace(/[^a-z0-9]/g, "0"); return (went & 2 ? x.slice(5, 10) : a) + x.slice(0, 5);
  }
  // a record's cells by their addresses, whichever way it keeps them: its own words, each row at the sheet's row it stands in, else its table with the headings in row 1. -> { n, at(i): the sheet's row,
  // h: which is the row of headings (-1 none), m, cell(i, j): its words, "" none, a figure as FIGURE and its digits }
  function placed(d: Loose | null | undefined): Placed | null {
    var t = d && d.typed; if (Array.isArray(t) && t.length && (t.length > 1 || (d!.source && d!.source.whole))) {
      var a = ask.rowsAt(d!), fig = /^[-+(]?[^\p{L}\d]{0,3}\d[\d\s.,'\u2019]*[^\p{L}\d]{0,3}\)?$/u;
      return { n: t.length, h: d!.cols && d!.cols.length ? ask.headAt(d!) : -1, m: t.reduce(function (m, r) { return Math.max(m, r.length); }, 0), at: function (i) { return a ? a[i] : i; }, cell: function (i, j) { var x = t[i][j]; x = x == null ? "" : String(x).trim(); return fig.test(x) ? FIGURE + x : x; } };
    }
    if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows)) return null; var L = d.labels || {}, S: Loose = {}; (d.sums || []).forEach(function (c: string) { S[c] = 1; });
    return { n: d.rows.length + 1, h: 0, m: d.cols.length, at: function (i) { return i; }, cell: function (i, j) {
      var c = d.cols[j], v; if (!i) return String(L[c] == null ? c : L[c]).trim(); v = d.rows[i - 1][j]; if (v == null) return ""; if (S[c] || (c !== "month" && !(d.dims || {})[c])) return FIGURE + v; return c === "month" ? String(v) : String(d.dims[c][v] == null ? "" : d.dims[c][v]); } };
  }
  // what names the rows of two files of one sheet, asked of all of them alike: a row's name is the smallest run of its leading cells, from the first on,
  // that tells every row of both files apart. A column that only counts the rows (1, 2, 3 from the first one) names none and is passed over, but beside a year on its left, where it is a quarter or a month; a column of years or
  // days, wherever it stands, and the first column of words, where it tells all the rows apart, belong to the name too. -> { cols: [which], key(X, i): a row's name, twice: what stands more than once in
  // the first column of the name ("" nothing) }, null where no run of them tells the rows apart
  // A year is one however it is written: 2025, FY25, FY 2025, '25, 2025/26, 25/26, with a quarter or a week beside it ("Q1 2025", "2025-Q1", "Q1 FY25") or words before or after it ("Plan 2025"), and two
  // digits alone under a heading that says year; a letter after it for what it is ("2025E", "FY25A") and two digits after a quarter, a half or a month ("H1 25", "Dec-25") are one too. "A25", "Room 26" and "PN-2044" are words
  var yearly = (function () {      // its patterns in here: a name of theirs beside the file's own would take its place unsaid
    var Y4 = "(?:19|2[01])\\d\\d", FY = "(?:(?:FY|CY|AY|GJ|EF|AF)[ '\u2019.-]?(?:" + Y4 + "|\\d\\d)|['\u2019]\\d\\d)", TWO = new RegExp("^(?:(?:FY|CY|AY|GJ|EF|AF)[ .-]?)?(" + Y4 + "|\\d\\d) ?[/\u2013-] ?(" + Y4 + "|\\d\\d)$", "i"), WITH = "(?:Q|H|T|S|W|KW|CW|P|M)\\d{1,2}", MON = "(?:jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec|janv|f\u00e9vr?|mars|avr|mai|juin|juil|ao\u00fbt|d\u00e9c|ene|abr|ago|dic|m\u00e4rz?|okt|dez)\\.?";
    var YEAR = new RegExp("^(?:" + Y4 + "|" + FY + "|" + WITH + "[ /-]?(?:" + Y4 + "|" + FY + ")|(?:" + Y4 + "|" + FY + ")[ /-]?" + WITH + "|(?:" + Y4 + "|" + FY + ") ?[AEBFP]|" + WITH + "[ /'\u2019-]{1,2}\\d\\d ?[AEBFP]?|" + MON + "[ /'\u2019-]{1,2}\\d\\d)$", "i"), SAYS = new RegExp("^(?=.*(?:^|[ (])(?:" + Y4 + "|" + FY + ")(?:$|[ ),:]))(?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:" + Y4 + "|" + FY + ")[),:]*)(?: (?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:" + Y4 + "|" + FY + ")[),:]*))+$", "iu");
    var YHEAD = /^(?:(?:fiscal|financial|calendar|business|school|budget) )?(?:year|yr|fy|cy)$|^(?:ann\u00e9e|exercice)(?: (?:fiscale?|comptable|civile|budg\u00e9taire))?$|^(?:a\u00f1o|ejercicio)(?: (?:fiscal|natural|contable))?$/i;
    var DAY = /^(?:\d{1,4}([.\/-])\d{1,2}\1\d{1,4}|(?:19|2[01])\d\d[-\/]\d{1,2}|\d{1,2}[-\/](?:19|2[01])\d\d|(?:\d{1,2}\.?\s+)?\p{L}{3,}\.?,?\s+(?:\d{1,2},?\s+)?(?:19|2[01])\d\d)(?:[T\s]+\d{1,2}:\d\d(?::\d\d)?)?$/u;
    return function (x: string, head: string): boolean {
      var bare = x.replace(FIGURE, "").replace(/\s+/g, " "), q; if (YEAR.test(bare) || DAY.test(bare) || (/^\d\d$/.test(bare) && YHEAD.test(head))) return true; if (x.charAt(0) === FIGURE) return false;
      q = TWO.exec(bare); return q ? (+q[2] % 100) === (+q[1] + 1) % 100 : SAYS.test(bare);
    };
  })();
  // a quarter, a half, a month or a week by itself, as English, French, Spanish and German write one: a name that comes back every year
  var PERIOD = /^(?:(?:Q|H|T|S|W|KW|CW|P|M)[ .-]?\d{1,2}|\d{1,2}|\d{1,2}(?:st|nd|rd|th|er|e|\.|\u00ba|\u00aa)? ?(?:quarter|quartal|trimestre|trim\.?|half|halbjahr|semestre|semester)|(?:jan(?:uary|uar|vier|v)?|ene(?:ro)?|feb(?:ruary|ruar|rero)?|f\u00e9v(?:rier|r)?|mar(?:ch|s|zo)?|m\u00e4rz?|apr(?:il)?|avr(?:il)?|abr(?:il)?|may(?:o)?|mai|june?|juni?|juin|junio|july?|juli|juillet|juil|julio|aug(?:ust)?|ao\u00fbt|ago(?:sto)?|sept?(?:ember|embre|tembre|tiembre)?|oct(?:ober|obre|ubre)?|okt(?:ober)?|nov(?:ember|embre|iembre)?|dec(?:ember)?|d\u00e9c(?:embre)?|dic(?:iembre)?|dez(?:ember)?)\.?)$/i;
  function filled(X: Placed): number[] { var l: any[] = [], i, j; for (i = X.h + 1; i < X.n; i++) for (j = 0; j < X.m; j++) if (X.cell(i, j)) { l.push(i); break; } return l; }
  function rowNames(A: Placed, B: Placed, a: number[], b: number[]): RowNames {
    var m = A.m, at = function (X: Loose, i: number, j: number) { return j < X.m ? X.cell(i, j) : ""; }, fig = function (x: string) { return x.charAt(0) === FIGURE || /^[-+]?\d/.test(x); }, no = function (x: any) { var q = /^[^\p{L}\d]*0*(\d+)[^\p{L}\d]*$/u.exec(x.replace(FIGURE, "")); return q ? +q[1] : NaN; };
    var counts = function (j: number) { var n = null, k, x; for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (!x || !fig(x)) continue; if (n === null ? no(x) !== 1 : no(x) !== n + 1) return false; n = no(x); } return n !== null; };
    var was: any[] = [], dated = function (j: number) { if (was[j] === undefined) was[j] = dated0(j); return was[j]; }, dated0 = function (j: number) { var hit = false, k, x, h = A.h >= 0 ? A.cell(A.h, j).replace(FIGURE, "") : ""; for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (!x) continue; if (yearly(x, h)) hit = true; else if (fig(x) || k < a.length - 1) return false; } return hit; };      // (the last row may say Total there)
    var words = function () { var j, k, x, had; for (j = 0; j < m; j++) { for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (x && !fig(x)) break; } if (k === a.length || dated(j)) continue; had = new Set(); for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (!x || fig(x) || had.has(x)) return -1; had.add(x); } return j; } return -1; };
    var skip: any[] = [], cols: any[] = [], more: any[] = [], j, w = words(), key = function (X: Loose, i: number) { for (var s = "", c = 0, x; c < cols.length; c++) { x = at(X, i, cols[c]); s += (skip[cols[c]] && fig(x) ? "" : x) + END; } return s; };
    var twice = function (X: Loose, l: Loose) { var had = new Set(), k, t; for (k = 0; k < l.length; k++) { t = key(X, l[k]); if (had.has(t)) return l[k]; had.add(t); } return -1; }, first = "", ia, ib;
    for (j = 0; j < m; j++) if (dated(j) || j === w) more.push(j);
    if (a.length === 1) for (j = 0, ia = -1; j < m; j++) if (at(A, a[0], j)) { if (ia >= 0 && more.indexOf(ia) < 0) more.push(ia); ia = j; }      // one row alone does not show which of its cells name it: all of them but the last
    for (j = 0; j < m; j++) {
      skip[j] = more.indexOf(j) < 0 && !(j && dated(j - 1)) && counts(j); cols.push(j); ia = twice(A, a); ib = ia < 0 ? twice(B, b) : -1;
      if (ia < 0 && ib < 0 && cols.some(function (c) { return !skip[c]; })) { more.forEach(function (c) { if (cols.indexOf(c) < 0) cols.push(c); }); return { cols: cols.filter(function (c) { return !skip[c]; }), key: key, twice: first }; }
      if (!first && !skip[j] && (ia >= 0 || ib >= 0)) first = String(ia >= 0 ? at(A, ia, j) : at(B, ib, j)).replace(FIGURE, "");
    }
    return { cols: null, key: null, twice: first };
  }
  // `stoodBy(old, nw)` -> { went, by: [the headings of the columns the rows are named by] (null none names them), twice } , by and twice only where the rows were asked; `stood` its `went`
  function stoodBy(old: Loose | null | undefined, nw: Loose | null | undefined): StoodBy {
    var A = placed(old)!, B = placed(nw)!, i, j, k; if (!A || !B) return { went: A || B ? 3 : 0 };
    if ((A.h < 0) !== (B.h < 0)) return { went: 3 }; if (A.h >= 0) { for (j = 0; j < A.m; j++) if (j >= B.m ? A.cell(A.h, j) : A.cell(A.h, j) !== B.cell(B.h, j)) return { went: 3 }; if (A.at(A.h) !== B.at(B.h)) return { went: 1 }; }
    var a = filled(A), b = filled(B), N = (a.length ? rowNames(A, B, a, b) : null)!, by = new Map<number, number>(), at = new Set<number>(), out: StoodBy = N ? { went: 0, by: N.cols ? N.cols.map(function (c) { return A.h >= 0 ? A.cell(A.h, c).replace(FIGURE, "") : ""; }) : null, twice: N.twice } : { went: 0 };
    b.forEach(function (i) { by.set(B.at(i), i); });
    var same = function (i: number, x: number) { if (N.key) return N.key(A, i) === N.key(B, x); for (var c = 0; c < A.m; c++) if (A.cell(i, c) !== (c < B.m ? B.cell(x, c) : "")) return false; return true; };
    // (every row still says the same in the first of those columns: it is the names that stand twice that keep the file from being followed)
    var alike = function () { var c = N.cols![0]!; return a.every(function (i) { var x = by.get(A.at(i)); return x !== undefined && A.cell(i, c) === (c < B.m ? B.cell(x, c) : ""); }); };
    var onward = function (c: number) {
      var step: string | null = null, nums = function (x: string): string[] | null { return x.charAt(0) === FIGURE ? null : x.match(/\d+/g); }, l, p: string[] | null, q: string[] | null, d: string;
      for (l = 0; l < a.length; l++) {
        p = nums(A.cell(a[l]!, c)); q = nums(B.cell(by.get(A.at(a[l]!))!, c)); if (!p && !q) continue; if (!p || !q || p.length !== q.length) return false;
        d = p.map(function (x: string, n: number) { return +q![n]! - +x; }).join(); if (step === null) step = d; if (d !== step || !/[1-9]/.test(d)) return false;
      } return step !== null;
    };
    for (k = 0; k < a.length; k++) { i = by.get(A.at(a[k])); if (i === undefined || !same(a[k], i)) { out.went = 1; if (N.cols && !alike()) out.twice = ""; return out; } at.add(A.at(a[k])); }
    // a year written as nobody foresaw beside a quarter, a half or a month: every row found by its period alone, and in one more column the words of each moved on by one and the same number:
    // these are the next year's rows, so that column is told as one of those that name them. Asked only where periods name the rows: "Room 25" beside a name of its own is a word
    if (N && N.cols && a.every(function (r) { return N.cols!.every(function (c) { return PERIOD.test(A.cell(r, c).replace(FIGURE, "")); }); })) for (j = 0; j < Math.min(A.m, B.m); j++) if (N.cols.indexOf(j) < 0 && onward(j)) { out.went = 1; out.by!.push(A.h >= 0 ? A.cell(A.h, j).replace(FIGURE, "") : ""); return out; }
    // a row filled in where an empty one stood: a formula that reads that place would show another row; under the last one it moves none
    if (a.length) { j = A.at(a[a.length - 1]); for (k = 0; k < b.length; k++) if (B.at(b[k]) < j && !at.has(B.at(b[k]))) { out.went = 1; break; } } return out;
  }
  function stood(old: Loose | null | undefined, nw: Loose | null | undefined): number { return stoodBy(old, nw).went; }
  // Where a name stands twice (Total and Total), only the rows of that name cannot be told apart: every other row is told by its own words, and where each of them stands where it stood, what
  // reads those rows is followed. A row's words here: its label and all else in it that is no figure, a year with them. -> [the sheet's rows that are not followed], null where the sheet is not followed at all: a row told by its words
  // stands elsewhere, one came in between, the rows are named by periods alone and the words beside them moved on, or no row has a name of its own
  function apartRows(old: Loose | null | undefined, nw: Loose | null | undefined): number[] | null {
    var A = placed(old)!, B = placed(nw)!, out: number[] = [], a: number[], b: number[], by = new Map<number, number>(), na = new Map<string, number>(), nb = new Map<string, number>(), last: number, on = new Map<number, number>(), i, any = false, fig = function (x: string) { return x.charAt(0) === FIGURE || /^[-+]?\d/.test(x); }; if (!A || !B || A.h < 0 || B.h < 0) return null; a = filled(A); b = filled(B);
    var name = function (X: Placed, r: number) { var s = "", w = false; for (var c = 0; c < A.m; c++) { var x = c < X.m ? X.cell(r, c) : "", y = !!x && yearly(x, A.cell(A.h, c).replace(FIGURE, "")); if (x && !fig(x) && !y) w = true; s += (x && (!fig(x) || y) ? x : "") + END; } return w ? s : ""; }, count = function (m: Map<string, number>, k: string) { m.set(k, (m.get(k) || 0) + 1); };
    a.forEach(function (r) { count(na, name(A, r)); }); b.forEach(function (r) { count(nb, name(B, r)); by.set(B.at(r), r); }); if (!a.length || na.has("") || nb.has("")) return null;
    for (i = 0; i < a.length; i++) { var k = name(A, a[i]), x = by.get(A.at(a[i])); on.set(A.at(a[i]), 1); if (na.get(k)! > 1 || nb.get(k)! > 1) { out.push(A.at(a[i])); continue; } if (x === undefined || name(B, x) !== k) return null; any = true; if (PERIOD.test(k.split(END).filter(Boolean)[0] || "")) return null; }
    last = A.at(a[a.length - 1]); return any && out.length && !b.some(function (r) { return B.at(r) < last && !on.has(B.at(r)); }) ? out : null;
  }
  // The marks an address may be written for and still hold (`source.past`): { w: the shape it was written for, out: the sheet's rows it may not read }, one for each shape the sheet had whose other rows stand where they stood.
  //   pastNext(past, was, out)   after a newer file: `was` the shape until now, `out` the rows told by nobody now   pastFits(past, w, B)   whether the area B (its first and last row, its first and last column) holds, written for `w`
  function pastNext(past: unknown, was: unknown, out: number[]): Past[] { return (Array.isArray(past) ? past : []).concat([{ w: String(was || ""), out: [] }]).slice(-8).map(function (x) { return { w: x.w, out: x.out.concat(out).filter(function (r: number, i: number, l: number[]) { return l.indexOf(r) === i; }).sort(function (p: number, q: number) { return p - q; }) }; }); }
  function pastFits(past: unknown, w: unknown, B: number[]): boolean { return (Array.isArray(past) ? past : []).some(function (x) { return x && x.w === String(w || "") && Array.isArray(x.out) && !x.out.some(function (r: number) { return r >= B[0]! && r <= B[1]!; }); }); }
  // why a cell of a newer file is not followed, as a sentence that says what a person can do: `q` of `stoodBy` ("" where the rows are not what moved)
  function stoodSaid(q: StoodBy): string {
    var say = function (t: string) { return text(t, 40).replace(/[\u201c\u201d]/g, "'"); }, by = q.by && q.by.length && q.by.every(function (t) { return t; }) ? q.by.slice(0, 4).map(say).join(", ") : "", two = q.twice ? ", because \u201c" + say(q.twice) + "\u201d stands more than once. Give each row a name of its own, and a newer file is followed" : ""; if (q.went !== 1 || (!by && !(two && q.by === null))) return "";
    return "In the newer file not every row stands where it stood. " + (by ? "Its rows are named by \u201c" + by + "\u201d" : "Nothing names its rows") + two + ". Write the formula again.";
  }
  // the columns read that are there no longer, by those names (a source that stands by its name now): [{ id, key, name, head }]
  function gone(recs: Loose): Loose[] {
    var out: any[] = [], had: Loose = {}; Object.keys(recs).forEach(function (k) { ((recs[k] || {}).reads || []).forEach(function (x: any) {
      var d = x && recs[x.to], id = x && x.to + "|" + x.key; if (!x || !x.name || !x.head || had[id] || (d && !d.of && (x.key === "!" || keyNow(d, x.key)))) return; had[id] = 1; out.push(Object.assign({ id: String(x.to), key: String(x.key), name: d && !d.of ? text(d.title, 120) : x.name, head: x.head }, x.key === "!" && x.tab && x.book ? { tab: String(x.tab), book: String(x.book) } : null));
    }); }); return out;
  }
  function readsOf(got: { c: number; to: string; key: string }[], head: unknown[] | null | undefined, d: Loose, own: unknown, recs: Loose, was?: Loose[]): Loose[] {
    var H = ask.labelled(head || []), out: any[] = []; got.forEach(function (x) {
      if (loops(own, x.to, recs)) return; var at = d.cols.filter(function (k: string) { return d.labels[k] === H[x.c]; })[0] || "";
      if (!out.some(function (y) { return y.at === at && y.to === x.to && y.key === x.key; })) out.push(Object.assign({}, (was || []).filter(function (y) { return y.to === x.to && y.key === x.key; })[0], { at: at, to: x.to, key: x.key }));
    }); return known(out, recs);
  }
  return { rekey, adopt, tidy, header, names, naming, nameHolds, renamed, heads, linkable, uses, elsewhere, needed, lost, changes, needs, readers, offered, keyNow, namesNow, calledNext, calledBy, columnOf, loops, readBy, follows, followsSaid, known, shapeOf, shapeNext, stoodBy, stood, apartRows, pastNext, pastFits, stoodSaid, gone, readsOf };
}
