// The sources, a place to act on data (since step DA3b3 the Data Factory alone: the window Your data sources is deleted from the code); a
// folder linked to any dashboard (plan step U17; the owner's observations 125 and 127): the
// pure rules. Values in, values out; no page, no screen, no element and no browser call. The shell (`shell/documents.js`,
// `shell/watched.js`) and the dashboards ask them; the folder watching and the drive stay U12's PORTAL.watch and U13's PORTAL.drive, the
// reading stays each source's own reader. tools/check-sources.mjs checks them, run by tests/test_sources.py.
//
// The owner's rule (14 December 2026): "a folder or an upload belongs to a source (a data file), never to a collection of tiles."
//
//   PORTAL.sources.of(page) -> the source a page's figures come from: the id of a page from a file ("page-<id>" -> "<id>"); "" for a
// page that has no data of its own
//   PORTAL.sources.acts(dash) -> { on, from, line }
// What a dashboard says of its sources. `dash` { own: { id, name } | null (its own source), far: [{ id, name }] (the sources of the tiles
// shown on it from other dashboards) }. `on` its own source (its "Open in Data Factory"); one of tiles sent from others has none (`on`
// null) and says "Figures from: …" with each source (`from`, each kept up to date where it lives); a mixed one says where its other
// figures come from. A dashboard offers no act on a file (step DA3c4b: its Newer file and folder, `acts`, are deleted; they stand on the
// source's page, `line`).
//   PORTAL.sources.line(s) -> { name, meta, pages, watch }
// A source's line (its tile in the Data Factory; first the window Your data sources', deleted in step DA3b3). `s` { name, file, rows, when (ms or a date's
// text), pages: [{ key, name }], w (its U12 watch, values) }. `meta` its file, rows and when loaded; `pages` the pages that use it, each a link; `watch`
// U12's line. "Open its page" alone is no action of a source.
//
// A data source's own page (plan step DA3a of docs/plan-data.md, Part A; decisions 9020 to 9022):
//   PORTAL.sources.route(id) -> "data-<id>", the address of a source's own page: `id` the id of a page from a file; "" for anything else
//   PORTAL.sources.idOf(route) -> its reverse: the id an address names ("#data-<id>" or "data-<id>"), "" for any other
//   PORTAL.sources.KINDS -> what a column can be, one list for every place that draws it (Bring your figures, Column kinds, the data
// page's column heads): [kind ("month" | "dim" | "sum" | "avg" | "off"), its words, its icon's paths]
//   PORTAL.sources.kindRows(cols, { q, sort, only }) -> the columns the window Column kinds shows, in their order (step DK1): `cols`
// [{ key, label, vals, kind }] in the file's order; `q` looks in a column's name and its sample values, `sort` "" (the file's order) |
// "az" | "za" | "kind" (KINDS' order), equal ones as the file has them, `only` one of KIND_SETS ([id, words]: a figure added up or
// averaged is one); kindCounts(kinds) -> how many of each of KIND_SETS
//   PORTAL.sources.record(o) -> { id, name, file, typed, rows, cols: [{ key, label, kind, what, icon, own }], links, when, watch, meta, holds, used, also, route }
// A data source as values, from what the shell hands in as it is today (nothing renamed, nothing new kept, no row copied). `o` { page:
// the page's entry { id, title, file, when }, data: its kept record (`rows`, `cols`, `dims`, `sums`, `avg`, `labels`, `month`, `typed`),
// w (its U12 watch, values), pages: [{ key, name }] (the dashboards that draw on it), far (how many charts of it stand on slides or other
// pages) }. `meta` is `line`'s own words (its file, or that it was typed or pasted, its rows, when loaded) with how many columns after
// the rows; `watch` U12's or U13's line as it is said today; `used` the dashboards, each once; `also` the charts elsewhere, in words.
// Since step DA3d1 (decisions 9100 to 9104): `alone` (the entry's mark, PORTAL.sources.alone: a source brought in by itself, with no
// dashboard of its own, so it never stands in its own `used`) and `none` ("No dashboard
// draws on this yet." where `used` is empty, else ""). PORTAL.sources.titled(name, taken) names a dashboard made from a source.
//
// A column's card on a data source's page (plan step DA3e; decisions 9123 to 9127; the mock's moment 5: "A click on a column's heading
// lights it and the side pane shows its card"):
//   PORTAL.sources.record gives `checks` (the checks switched on, PORTAL.datarules.clean of the record's own list), `issues` and `health`
// too (step DA5a; the last two where the rows are in and `o.check` is handed in); PORTAL.sources.column gives `checks`, the lines of its
// column out of `o.checks` (PORTAL.datarules.lines).
//   PORTAL.sources.column(record, key, facts, o) -> the card of one column as values, or null where the record has no such column:
//   { key, name, kind, what, icon, own (a column of the reader's own), kinds: [{ kind, words, icon, on }] | null (its kind's choices,
//     PORTAL.sources.KINDS in their order, the one in force `on`; null where Column kinds does not change it: a column of the reader's
//     own, changed where it was made),
//     facts: [{ k, words, value, show?, check? }] in order (Values, Filled, Empty, Different; a figure's Smallest, Largest, Average; a month's First
//     and Last; `show`: its rows can be shown, `check`: a check of the same thing says so already, step DC2), checks (its own, of `o.checks`) }
// `facts` is the one profile of the table (PORTAL.profile.of, asked once by the page: `by` or the profile itself), never counted here;
// `o` { count(n), figure(key, v), month(m) } how the page writes things (left out: plainly).
//
// What more a column's card says (step DC1; decisions 9288 to 9297; the owner's D-27: "If there is a formula involved, we can show that.
// If this is used in a dashboard, which dashboard can we give a link to?"), three rules of values, no row read:
//   PORTAL.sources.uses(record, key, o) -> { dashboards: [{ key, name, tabs: [{ tab, as }], filter, views: [names], charts: [names] }], places: [{ href, name,
//     doc, what: [{ is: "chart" | "table", name }] }], joins: [{ id, name }], columns: [{ key, name }], none } | null: what draws on the
//     column. `o` is what the shell hands over (PORTAL.shell.pages.uses): `recs` the kept records by id (heads will do), `pages` the list
//     [{ id, name, alone }], `kept` what the engine keeps by a dashboard's key (its views, each with its tiles), `open` the tiles a
//     dashboard opens with by its id ([{ id, kpi }], for one with no view of its own and for a chart named by its id), `places` the slides
//     and the other pages [{ href, name, doc, v }]. Who draws from the source is `readers`, never a second rule; a tile names a column
//     by its key, as a value or as a key (`rekey` changes it so), a joined figure as "j<the link's id>_<key>". `as`: "measure", "grouping",
//     "filter" (a tile's own); `filter`: a filter of the page; `views`: the saved views, not shown at first, that use it; `charts`:
//     the titles of its tiles that do.
//   PORTAL.sources.elsewhere(values) -> { "<source's id>": n }: how many charts, blocks, live figures and linked tables inside kept values
//     draw on each source, by the same walk as `uses` (step DH3; decision 9299): `state`'s `far`.
//   PORTAL.sources.formula(d, key) -> { kind, say, made: [{ name, of: [names] }], rest, reads: [keys] } | null: what a column of the reader's
//     own does. `say` is what this very column does ("Sales minus Cost, worked out for every row.", step DC2), its names { n }; `made` its groups or its ranges.
//   PORTAL.sources.origin(record, key, offers, joins) -> { at, of, was, own, file, same: [{ id, name }] } | null: where a column comes from. `offers`
//     is `linkable`'s answer; a source already joined by the column (`joins`, of `uses`) is left out of `same`.
//   PORTAL.sources.columnLine(kind, eg) -> [text | { n: a name of the reader's }]: the one sentence of what a column of one's own does,
//     asked by the window Add a column, with its example.
// The card's deeper profile and what changed (step DC2; decisions 9330 to 9340), values from the one profile and the record, no row read:
//   PORTAL.sources.deeper(record, key, facts, more, o) -> [{ k, words, value, show?, check?, mine? }]: the facts under `column`'s, from
//     PORTAL.profile.more: a column that names its rows: More than once; a grouping: Shortest, Longest (`mine`: a value of the reader's); a figure:
//     Total (not of an averaged one), Middle value, Zero, Below zero, Far off, and the cells that held words. `o` as `column` takes it.
//   PORTAL.sources.changes(record, key) and needed(uses): below, beside `uses`.
//
// The columns' acts on a data source's page (plan step DA3c1; decisions 9025 to 9027):
//   PORTAL.sources.derive(d) -> the table with the reader's own columns worked out (kept with the table as `calc`): values put together
// under one name, a figure in bands, a formula of two figures row by row; `own` names them (key -> the column's id). A column whose base
// is gone is not made; a table with none comes back as it is. Moved as it was from views/sheet.js: the dashboard and the page ask it.
//   PORTAL.sources.links(d, at) -> [{ id, text }]: each link of the table that holds, in words ("<its column> \u2192 <the other's title>");
// `at(id)` hands the other source's kept record. The measures a link gives stay the dashboard's (views/sheet.js `linked`).
// `record` reads the derived table: a column of the reader's own is in `cols` (`own`: its id, its words "…, a column of your own"), and
// `links` are the links in words (`o.at` handed in).
//
// The Data Factory on the home (plan step DA3b1; decisions 9029 to 9032):
//   PORTAL.sources.tiles(list, keep) -> [{ id: "mine" | "older", name, line, tiles: [{ id, name, meta, watch, health, found, route, older, file, drawn }] }] (`health`: the words of its kept checks, since step DA5b, "" where none is kept; `found` whether they found something)
// The home's tiles under the kind Data Factory, from the records the shell hands in (each a `record`, with `older`: set aside as no
// longer used, and `drawn`: how many dashboards are drawn from it). Two groups in order, "Your figures" then "Older sources"; a group
// with no tile is left out. `keep` { days, max } gives the older group's line of what "older" means. A tile's `meta` and `watch` are
// the record's own, never a second wording.
//   PORTAL.sources.menu(tile, can) -> [{ id: "open" | "copy" | "back" | "remove", name, sure, title }]: a tile's three dots. Open always; for a
// reader who may change data Copy… (step DA4i: the owner's D-17 changed "nothing else" here), Bring back (an older source) and Remove,
// which asks a second click (`sure`) and says what goes with it (`title`). Nothing else: a source is not renamed, pinned or filed here.
//   PORTAL.sources.find(tiles, q) -> the tiles whose name or file holds every word of `q` (all of them for an empty search)
//
// A dashboard only reads (plan step DA3g; decisions 9060 to 9062):
//   PORTAL.sources.adopt(base, own) -> { base, own, keys, moved }
// What a dashboard drawn from another source kept of its own data (`calc`, `calcN`, `links`) becomes its source's. `base` the source's
// kept record, `own` the drawn dashboard's own parts; out the base's record with those columns and links added, the dashboard's parts
// without them, and `keys` (a key the dashboard's tiles named -> the key it has now; a link's as the start of its measures' keys,
// "j<id>_"). A column of the same name and definition is one column, never two; a different definition under a name already there
// keeps both, the adopted one named with the dashboard's title after it. An id stays wherever it is free in the base; where it is
// not, the column or the link takes a new one and the dashboard's `filters`, `charts` and `tpl` are brought along (`rekey`). Nothing
// handed in is changed; with nothing to adopt both come back as they are (`moved` false), so a second run changes nothing.
//   PORTAL.sources.rekey(value, keys) -> the value with every text and every name of a part that is one of `keys` replaced (the
// shell brings a dashboard's kept tiles along by it)
//
// Link by header; Rename a column (plan step DA3h; decisions 9075 to 9079; the owner, 20 December 2026: "Matching should not be based
// on the values. The matching should be based on ... the header row"):
//   PORTAL.sources.header(text) -> a header as it is compared: letters and digits alone, capitals folded, accents kept as written;
// spaces (in front, behind, several, one that cannot be seen), underscores, hyphens, full stops and other punctuation do not count.
//   PORTAL.sources.tidy(text) -> a name as it is kept: spaces in front and behind gone, several made one, what cannot be seen removed,
// cut at 60 characters.
//   PORTAL.sources.heads(id, title, d) -> { id, title, cols: [{ key, label, kind }] }: a kept record's columns as `linkable` takes them
// (the file's columns under the names they are shown by; no row read).
//   PORTAL.sources.linkable(mine, others) -> { offers: [{ id, title, on: [{ a, b, label, as: [written here, written there] }] }] }
// What can be joined, from the columns' headers and kinds alone; it reads no row and no value. `offers`: each other source that has a
// grouping under the same header as a grouping of this one, the headers in this source's column order. The one rule of what can be
// joined: every place that joins two data sources asks it, never a look at values, never a second rule. (Step DA4j deleted what it
// said of the sources left out, the headers nearly the same and a header that is a figure on one side: nothing asks them any more.)
//   PORTAL.sources.columnStart(record, facts) -> { group: [keys], band: key | "", calc: [a, b] | [a] | [], eg: { group, band, calc } }
// Where the window Add a column opens and in what order it offers, from the record's columns and the one profile's facts (`facts`:
// PORTAL.profile.of(table).by, asked once; null: the record's own lists alone). `group`: the groupings, the fewest different values
// first (two at least), then those of one value or none, then the keys and nearly keys (every row another value, or 19 in 20 rows);
// `band`: the first figure that is added up (else the first figure). Calculate is the Formula card's (step OE1c).
// `eg`: values for the window's fixed frames, never a sentence: `group` { key, label, a, b } (two of its values, the commonest first),
// `band` { key, label, lo, hi } (two round ends between its smallest and largest; none where they cannot be told). A renamed column is offered by its name: the window hands `PORTAL.sources.renamed(d)`.
//   PORTAL.sources.names(d) -> a record's kept renames, cleaned: { <column key>: { from: the file's header, to: the name } }
//   PORTAL.sources.renamed(d) -> the record with its kept renames written into its labels (a copy; the record itself when it has
// none). The one place a rename is applied: `derive` and `record` ask it, so the page, the dashboard and the record show the name.
// A rename is values kept with the record (`names`); the column's key and the file's own header (`labels`) do not change, so charts,
// filters, links and a newer file's columns keep finding it. `record` says a renamed column (`was`: the file's header) and lists the
// renames (`renamed`: [{ key, from, to, waits }], `waits` where the newest file no longer has that header).
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function okId(v) { return /^[a-z0-9][a-z0-9-]{1,40}$/.test(String(v || "")); }
  function of(page) {
    var m = /^page-([a-z0-9]{4,12})$/.exec(String(page || "")); return m ? m[1] : "";
  }
  function acts(d) {
    d = d || {};
    var own = d.own && okId(d.own.id) ? { id: String(d.own.id), name: text(d.own.name, 80) } : null, seen = {}, from = [];
    if (own) seen[own.id] = 1;
    (Array.isArray(d.far) ? d.far : []).forEach(function (s) { if (!s || !okId(s.id) || seen[s.id]) return; seen[s.id] = 1; from.push({ id: String(s.id), name: text(s.name, 80) || String(s.id) }); });
    var names = from.map(function (s) { return s.name; }).join(", ");
    return { on: own ? own.id : null, from: from,
      line: from.length ? (own ? "Also figures from: " : "Figures from: ") + names : "" };
  }
  function when(v) {
    var t = typeof v === "number" ? v : Date.parse(String(v || "")), d = new Date(t);
    return !isFinite(t) || !t || isNaN(d) ? "" : d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear();
  }
  function rows(n) { n = Math.max(0, Math.floor(+n || 0)); return n.toLocaleString("en-US") + (n === 1 ? " row" : " rows"); }
  // a source's file, rows and when loaded, each a part: `line` joins them, `record` puts the columns after the rows (never a second wording)
  function parts(s) {
    var file = text(s.file, 200), n = Math.max(0, Math.floor(+s.rows || 0)), at = when(s.when);
    return [file, rows(n), at ? "loaded " + at : ""];
  }
  function line(s) {
    s = s || {};
    var w = s.w && s.w.on ? s.w : null;
    var meta = parts(s).filter(function (x) { return x; }).join(" · ");
    var seen = {}, pg = (Array.isArray(s.pages) ? s.pages : []).filter(function (p) { if (!p || !p.key || seen[p.key]) return false; seen[p.key] = 1; return true; }).map(function (p) { return { key: String(p.key), name: text(p.name, 80) || String(p.key) }; });
    var wl = ""; if (w && P.watch && P.watch.line) wl = P.watch.line(w);
    return { name: text(s.name, 80), meta: meta, pages: pg, watch: wl };
  }
  // ---- a column's card on a data source's page (step DA3e): values only, the facts the one profile's
  function column(rec, key, facts, o) {
    if (!rec || !Array.isArray(rec.cols)) return null; o = o || {};
    var c = rec.cols.filter(function (x) { return x && x.key === String(key); })[0]; if (!c) return null;
    var by = facts && facts.by ? facts.by : facts || {}, f = by[c.key] || null;
    var cnt = o.count || function (n) { return String(n); }, fig = o.figure || function (k, v) { return String(v); }, mon = o.month || function (m) { return String(m); };
    var own = Object.prototype.hasOwnProperty.call(c, "own"), kinds = own && TOTS[c.kind] !== 1 ? null : KINDS.filter(function (x) { return !own || TOTS[x[0]] === 1; }).map(function (x) { return { kind: x[0], words: x[1], icon: x[2], on: x[0] === c.kind && !c.over }; }); if (kinds && own && c.div) kinds.push({ kind: DIVIDED[0], words: DIVIDED[1], icon: DIVIDED[2], on: !!c.over });      // a figure of one's own is added up or averaged (decision 10205), and nothing else: what it gives is its formula's
    var list = [];
    if (f) {
      list.push({ k: "given", words: "Values", value: cnt(f.given) }, { k: "filled", words: "Filled", value: part(f.given, f.given + f.empty) }, Object.assign({ k: "empty", words: "Empty", value: cnt(f.empty) }, shows(c, "empty", f.empty, o.checks)), { k: "distinct", words: "Different", value: cnt(f.distinct) });
      if ((c.kind === "sum" || c.kind === "avg") && f.min != null) list.push({ k: "min", words: "Smallest", value: fig(c.key, f.min) }, { k: "max", words: "Largest", value: fig(c.key, f.max) }, { k: "mean", words: "Average", value: fig(c.key, f.mean) });
      if (c.kind === "month" && f.first) list.push({ k: "first", words: "First", value: mon(f.first) }, { k: "last", words: "Last", value: mon(f.last) });
    }
    // its checks (step DA5a): the lines of PORTAL.datarules.lines that are this column's, handed in (`o.checks`), never worked out here
    var checks = (Array.isArray(o.checks) ? o.checks : []).filter(function (l) { return l && l.col === c.key; });
    return { key: c.key, name: c.label, kind: c.kind, over: !!c.over, what: c.what, icon: c.icon, own: own, kinds: kinds, facts: list, checks: checks };
  }
  // how much of a joined data source a figure covers, in words (point F349, decision 10026): all of it where every row of it was found among the lines counted, else how many of
  // its rows were ("3 of 4 rows of Regions found"): a figure never says "all of" over a row that was left out. `n` "{n}": the words with the count still open, for a page that
  // counts by itself (a downloaded one)
  function covers(n, of, name) { var w = function (x) { return String(Math.round(+x || 0)).replace(/\B(?=(\d{3})+$)/g, ","); }; return n !== "{n}" && (!(of > 0) || n >= of) ? "all of " + name : (n === "{n}" ? n : w(n)) + " of " + w(of) + (of === 1 ? " row" : " rows") + " of " + name + " found"; }
  // how much of a whole, in words: never all of it, and never nothing, where that is not so
  function part(n, of) { var p = of ? n / of * 100 : 0; return !p || p >= 1 ? Math.floor(p) + "%" : "under 1%"; }
  // which facts say most (step CC1), one order a kind: `tiles` the first three there are, beside the kind; `line` two more under them; `rest` what stands behind Show all
  var LEAD = { dim: [["filled", "distinct", "empty"], [["twice"], ["short", "long"]]], fig: [["min", "max", "mean", "filled", "distinct", "empty"], [["filled", "total", "mid"]]], month: [["first", "last", "filled", "distinct", "empty"], [["distinct", "empty"]]] };
  function leads(kind, facts) {
    var L = LEAD[kind === "month" ? kind : kindSet(kind) === "fig" ? "fig" : "dim"], by = {}, used = {}; (facts || []).forEach(function (x) { by[x.k] = x; });
    var pick = function (ks, n) { return ks.filter(function (k) { return by[k] && !used[k]; }).slice(0, n).map(function (k) { used[k] = 1; return by[k]; }); }, tiles = pick(L[0], 3), line = [];
    L[1].forEach(function (g) { if (!line.length) line = pick(g, 2); });
    return { tiles: tiles, line: line, rest: (facts || []).filter(function (x) { return !used[x.k]; }) };
  }
  // a fact whose rows can be shown (step DC2): `show` what PORTAL.profile.rows names them by, or `check` the id of the check of the same
  // thing that found them, where the section Checks says so already; nothing where there are none
  function shows(c, what, n, checks) {
    if (!n) return {}; var kind = what === "empty" ? (c.kind === "month" ? "date" : "given") : what === "twice" ? "unique" : "";
    var l = (Array.isArray(checks) ? checks : []).filter(function (x) { return x && x.col === c.key && x.kind === kind && x.n; })[0]; return l ? { check: l.id } : { show: what };
  }
  function deeper(rec, key, f, m, o) {
    var c = (rec && Array.isArray(rec.cols) ? rec.cols : []).filter(function (x) { return x && x.key === String(key); })[0], out = []; if (!c || !f || !m) return out; o = o || {};
    var cnt = o.count || String, fig = o.figure || function (k, v) { return String(v); };
    var put = function (k, words, v, what, n) { out.push(Object.assign({ k: k, words: words, value: v }, what ? shows(c, what, n, o.checks) : {})); };
    if (c.kind === "dim") {
      if (m.id) put("twice", "More than once", cnt(m.twice.n), "twice", m.twice.n);
      if (m.shortest.length !== m.longest.length) { put("short", "Shortest", m.shortest); put("long", "Longest", m.longest); out.slice(-2).forEach(function (x) { x.mine = true; }); }
    } else if (c.kind !== "month" && f.given) {
      if (m.total != null) put("total", "Total", fig(c.key, m.total));
      put("mid", "Middle value", fig(c.key, m.mid)); put("zero", "Zero", cnt(f.zero)); put("below", "Below zero", cnt(f.below));
      if (m.far) put("far", "Far off", cnt(m.far.n), "far", m.far.n);
    }
    if (m.words) put("words", "Words, no figure", cnt(m.words), "words", m.words);
    return out;
  }
  // ---- what more a column's card says (step DC1): where it is used, its formula, where it comes from
  function holds(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  // (step OE1) `fm`: a column made with a formula of its own, { id, kind: "fm", name, fm, is }: the formula by the columns' keys ({k} this row's, {k<} the row's above, {k:} the whole column,
  // {k^} down to this row: PORTAL.cells `keyed`), `is` what it gives (sum, avg or dim), settled as it is made; its values stand beside the rows, `made: { id: [a row each] }`, worked out
  // as the source is kept (PORTAL.sheetface `works`) and never carried to a newer file's record, which so works them out again. `fmKeys`: the columns it reads
  function ownKey(c) { return (c.kind === "calc" || c.kind === "fm" ? "f" : "g") + c.id; }
  function fmKeys(t) { var l = []; String(t).replace(/"(?:[^"]|"")*"|\{([^{}<:^]+)[<:^]?\}/g, function (m, k) { if (k && l.indexOf(k) < 0) l.push(k); return m; }); return l; }
  // a column of two figures and one sign (made in the older window, kind "calc") as the formula that gives the very same figures (decision 9941): an empty cell gives none by itself (PORTAL.cells `guarded`); a figure divided by nought
  // gave nought, said in it only where the data holds such a row. "" where a column it reads is gone
  // the formula a column of one's own is read by where a row of it has no value (`PORTAL.cells`, step OE1c): its own, the older window's two figures and a sign; "" one of groups or ranges
  function readAs(d, c) { return !c ? "" : c.kind === "fm" ? c.fm : c.kind === "calc" ? "={" + c.a + "}" + c.op + (c.b ? "{" + c.b + "}" : c.num < 0 ? "(" + c.num + ")" : String(c.num)) : ""; }
  function asFormula(d, c) {
    if (!c || c.kind === "fm") return c ? c.fm : ""; if (c.kind !== "calc") return ""; var i = d.cols.indexOf(c.a), j = c.b ? d.cols.indexOf(c.b) : -1, R = Array.isArray(d.rows) ? d.rows : []; if (i < 0 || (c.b ? j < 0 : typeof c.num !== "number")) return "";
    var a = "{" + c.a + "}", b = c.b ? "{" + c.b + "}" : c.num < 0 ? "(" + c.num + ")" : String(c.num), t = a + c.op + b;
    if (c.op === "/" && j >= 0 && R.some(function (r) { return r[j] === 0; })) t = "IF(COUNT(" + a + "," + b + ')<2,"",IF(' + b + '=0,"",' + t + "))"; return "=" + t;
  }
  // what a column of one's own is made of, by the columns' keys, and the one rule of who reads a column (step OE1c): `ownReaders(d, keys)` the reader's own columns made of any of them, directly or through another of them.
  // Whatever changes a column, takes one out or asks what would be lost by it asks this; `unmade` lets the values kept for those columns go, so that they are worked out anew
  function madeOf(c) { return c.kind === "fm" ? fmKeys(c.fm) : [c.of, c.kind === "calc" ? c.a : null, c.kind === "calc" ? c.b : null].filter(Boolean).map(String); }
  function ownReaders(d, keys) {
    var on = {}, out = [], l = (d.calc || []).filter(function (c) { return c && c.id && c.name; }), more = true; keys.forEach(function (k) { on[k] = 1; });
    while (more) { more = false; l = l.filter(function (c) { if (keys.indexOf(ownKey(c)) >= 0) return false; if (!madeOf(c).some(function (k) { return on[k] || on[keyNow(d, k)]; })) return true; on[ownKey(c)] = 1; out.push(c); more = true; return false; }); }
    return out;
  }
  function unmade(d, keys) {
    var l = ownReaders(d, keys).filter(function (c) { return c.kind === "fm"; }); if (!l.length) return; var made = Object.assign({}, d.made); l.forEach(function (c) { delete made[c.id]; }); d.made = made;
    d.calc = d.calc.map(function (c) { return l.indexOf(c) < 0 ? c : anew(c); });
  }
  function anew(c) { var o = Object.assign({}, c); if (o.is === "avg") o.avg = 1; delete o.is; return o; }      // its values and its kind are worked out again (`works`)
  function fmStands(d, c, deep) { return fmKeys(c.fm).every(function (k) { return (d.cols || []).indexOf(keyNow(d, k)) >= 0 || (d.calc || []).some(function (x) { return x && x !== c && x.id && x.name && ownKey(x) === k && ((deep || 0) > 20 || (x.kind === "fm" ? fmStands(d, x, (deep || 0) + 1) : madeOf(x).every(function (y) { return (d.cols || []).indexOf(keyNow(d, y)) >= 0; }))); }); }); }
  function columnLine(kind, eg) {
    var f = function (n) { return n.toLocaleString("en-US"); }, x = function (t) { return { n: String(t) }; };
    if (kind === "group") return eg && eg.a && eg.b ? ["Puts several values of one column under one name, for example ", x(eg.a), " and ", x(eg.b), " as one group."] : ["Puts several values of one column under one name."];
    if (kind === "band") return eg && eg.lo ? ["Sorts a figure into ranges, for example ", x(eg.label), " under ", f(eg.lo), ", ", f(eg.lo), " to ", f(eg.hi), ", and more."] : ["Sorts a figure into ranges."];
    return [];
  }
  var OP_SAID = { "+": " plus ", "-": " minus ", "*": " times ", "/": " divided by " };
  function formula(d, key) {
    var c = (d && Array.isArray(d.calc) ? d.calc : []).filter(function (x) { return x && x.id && x.name && ownKey(x) === String(key); })[0]; if (!c) return null;
    var L = (renamed(d) || {}).labels || {}, lab = function (k) { return text(L[k] == null ? k : L[k], 120); }, x = function (t) { return { n: String(t) }; }, out = { kind: c.kind, say: [], made: [], rest: "", reads: [] };
    if (c.kind === "group") {
      var by = {}; Object.keys(c.map || {}).forEach(function (v) { var g = String(c.map[v]); if (!holds(by, g)) { by[g] = []; out.made.push({ name: g, of: by[g] }); } by[g].push(v); });
      out.say = ["Puts the values of ", x(lab(c.of)), " into ", out.made.length === 1 ? "1 group." : out.made.length + " groups."]; out.rest = c.rest ? String(c.rest) : ""; out.reads = [String(c.of)];
    } else if (c.kind === "band") {
      var e = Array.isArray(c.edges) ? c.edges : []; if (e.length) out.made = ranges(e, c.nl).map(function (n) { return { name: n, of: [] }; });
      out.say = ["Sorts ", x(lab(c.of)), " into ", out.made.length + " ranges."]; out.reads = [String(c.of)];
    } else if (c.kind === "fm") {
      var own = {}; d.calc.forEach(function (q) { if (q && q.id && q.name) own[ownKey(q)] = q.name; }); out.reads = fmKeys(c.fm).map(function (k) { return holds(own, k) ? k : keyNow(d, k) || k; });
      // the app's words among the column's names stand apart, so that they are said in the reader's language
      var W = { ":": ", every row", "<": ", the row above", "^": ", so far" }, held = ""; out.say = ["Worked out for every row: "];
      c.fm.replace(/"(?:[^"]|"")*"|\{([^{}<:^]+)([<:^]?)\}|[^"{]+|["{]/g, function (m, k, w) { if (!k) { held += m; return m; } k = holds(own, k) ? own[k] : lab(keyNow(d, k) || k); held += "[" + k; if (w) { out.say.push(x(held), W[w]); held = ""; } held += "]"; return m; }); if (held) out.say.push(x(held));
    } else {
      out.say = [x(lab(c.a)), OP_SAID[c.op] || OP_SAID["/"], c.b ? x(lab(c.b)) : (+c.num || 0).toLocaleString("en-US", { maximumFractionDigits: 10 }), ", worked out for every row."]; out.reads = [String(c.a)].concat(c.b && c.b !== c.a ? [String(c.b)] : []);
    }
    return out;
  }
  function origin(rec, key, offers, joins) {
    var i = -1; (rec && Array.isArray(rec.cols) ? rec.cols : []).forEach(function (c, n) { if (c && c.key === String(key)) i = n; }); if (i < 0) return null;
    var c = rec.cols[i], own = holds(c, "own");
    return { at: i + 1, of: rec.cols.length, was: c.was || "", own: own, file: own ? "" : rec.file || "Typed or pasted figures",
      same: (Array.isArray(offers) ? offers : []).filter(function (o) { return o.on.some(function (x) { return x.a === c.key; }) && !(joins || []).some(function (j) { return j.id === o.id; }); }).map(function (o) { return { id: o.id, name: o.title }; }) };
  }
  // A tile, a chart on a slide or a view's own values: do they name one of `keys`? What is written for people (a title, a note, a name) is
  // passed over, a filter (`f`, `F`, `only`) read by its keys alone, and a chart of another page inside it (`from`) left to whoever walks
  // for those. A trend, a forecast and what changed read the months without naming them.
  var USE_WORDS = { id: 1, tab: 1, title: 1, name: 1, memo: 1, uname: 1, unit: 1, lead: 1, alt: 1, src: 1, t: 1, lt: 1, words: 1, text: 1 }, USE_MONTHS = { spark: 1, fcast: 1, bridge: 1 };
  function useIn(x, keys, as, got, n) {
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
  function useAs(got) { return ["measure", "grouping", "filter"].filter(function (k) { return got[k]; }); }
  // every chart, block and live figure of another page inside kept values (`from`, as a dashboard, a slide and the home keep one), and each
  // table linked to a source (`ln.s`): the one walk, asked by `uses` and by `elsewhere` (step DH3)
  function shown(v, fn, n) {
    if (!v || typeof v !== "object" || n > 16) return; if (Array.isArray(v)) { v.forEach(function (x) { shown(x, fn, n + 1); }); return; }
    if (Array.isArray(v.rows) && P.formula) { var fr = {}; v.rows.forEach(function (r) { (Array.isArray(r) ? r : []).forEach(function (c) { if (c && c.fm) P.formula.fars(c.fm).forEach(function (f) { (fr[f[0]] = fr[f[0]] || {})[f[1]] = 1; }); }); }); Object.keys(fr).forEach(function (id) { fn({ is: "table", page: "page-" + id, x: v, keys: fr[id] }); }); }      // a table whose formulas read a source (step FS2)
    if (typeof v.from === "string") fn({ is: "chart", page: v.from, x: v }); if (v.ln && typeof v.ln === "object") fn({ is: "table", page: "page-" + v.ln.s, x: v });
    Object.keys(v).forEach(function (k) { shown(v[k], fn, n + 1); });
  }
  function elsewhere(vals, cells) {      // `cells` (step WB1b): the tables alone whose formulas read a source by its cells
    var out = {}; shown(vals, function (h) { if (cells && !(h.keys && h.keys["!"])) return; var m = /^page-([a-z0-9]{4,12})$/.exec(h.page); if (m) out[m[1]] = (out[m[1]] || 0) + 1; }, 0); return out;
  }
  function uses(rec, key, o) {
    key = String(key); o = o || {}; var col = (rec && Array.isArray(rec.cols) ? rec.cols : []).filter(function (c) { return c && c.key === key; })[0]; if (!col) return null;
    var recs = o.recs || {}, me = needs(rec.id, recs)[0], out = { dashboards: [], places: [], joins: [], columns: [], formulas: [], none: true }, as = col.kind === "sum" || col.kind === "avg" ? "measure" : "grouping";
    if (me == null) return out;
    var base = function (id) { var r = recs[id]; return r && r.of && recs[r.of] ? String(r.of) : String(id); }, src = recs[me], nameOf = {}, KEYS = {};
    var pages = (Array.isArray(o.pages) ? o.pages : []).filter(function (p) { return p && recs[p.id]; }); pages.forEach(function (p) { nameOf[p.id] = text(p.name, 120); });
    // the names this column goes by on each page that draws from the source: its own key, and a joined figure's
    readers(me, recs).forEach(function (id) {
      var ks = {}, b = base(id); if (b === me) ks[key] = 1;
      (recs[b] && Array.isArray(recs[b].links) ? recs[b].links : []).forEach(function (l) { if (l && base(l.to) === me) ks["j" + l.id + "_" + key] = 1; });
      KEYS["page-" + id] = ks;
    });
    var opened = function (id) { return (o.open && Array.isArray(o.open[id]) ? o.open[id] : []); };
    var chart = function (page, x, got) { if (x && x.std) x = opened(page.replace(/^page-/, "")).filter(function (t) { return t && t.id === x.std; })[0]; if (x && x.kpi && KEYS[page]) useIn(x.kpi, KEYS[page], as, got, 0); };
    // of what `shown` finds, what draws from this source: a chart of a page of it, a table linked to it where the column goes by its own key
    var far = function (v, fn) { shown(v, function (h) { var ks = KEYS[h.page]; if (ks && (h.keys ? h.keys[key] : h.is === "chart" || ks[key])) fn(h); }, 0); };
    pages.forEach(function (p) {
      if (p.alone) return;
      var pk = "page-" + p.id, ks = KEYS[pk] || {}, k = o.kept && o.kept[pk] || {}, tabs = [], byTab = {}, charts = [], views = Array.isArray(k.views) ? k.views : Array.isArray(k.items) ? [{ items: k.items }] : [];
      var first = views.filter(function (v) { return v && (k.v >= 3 ? !!v.id && v.id === k.star : v.name === k.cur); })[0] || (Array.isArray(k.views) ? null : views[0]) || null;
      var tile = function (it) {
        var got = {}; if (!it || typeof it !== "object") return got;
        if (it.type !== "far") { var s = it.type ? null : opened(p.id).filter(function (t) { return t.id === it.id; })[0]; useIn(s ? s.kpi : it, ks, as, got, 0); }
        far(it, function (h) { if (h.is === "table") got[as] = 1; else chart(h.page, h.x, got); }); return got;
      };
      (first ? first.items || [] : opened(p.id).map(function (t) { return Object.assign({ type: "kpi", name: t.name }, t.kpi, { id: t.id }); })).concat(Array.isArray(k.inbox) ? k.inbox : []).forEach(function (it) {
        var got = tile(it), tb = text(it && it.tab, 60); if (!useAs(got).length) return;
        if (it.type !== "kpi" && !it.kpi) it = Object.assign({}, opened(p.id).filter(function (t) { return t.id === it.id; })[0], it); charts.push(text(it.title || it.name || (it.kpi && it.kpi.title), 120));      // (one the dashboard opens with goes by the name it opens with, point D80)
        if (!holds(byTab, tb)) { byTab[tb] = {}; tabs.push(tb); } Object.keys(got).forEach(function (g) { byTab[tb][g] = 1; });
      });
      // the page's filters: what its opening view shows, else its own list (a column of one's own starts as one), else every grouping; the month always
      var own = ks[key] && as === "grouping", list = null, r = recs[p.id].of ? recs[p.id] : src, on = false;
      if (own) { list = first && Array.isArray(first.shown) ? first.shown : Array.isArray(r.filters) ? r.filters.concat(holds(col, "own") ? [key] : []) : null; on = !list || list.indexOf(key) >= 0 || (key === "month" && !(first && Array.isArray(first.shown))); }
      if (first && first.f) { var fg = {}; useIn({ f: first.f }, ks, as, fg, 0); if (fg.filter) on = true; }
      var rest = views.filter(function (v) { if (!v || v === first) return false; if ((v.items || []).some(function (it) { return useAs(tile(it)).length; })) return true; var g = {}; useIn({ f: v.f || null, shown: v.shown || null }, ks, as, g, 0); return useAs(g).length > 0; }).map(function (v) { return text(v.name, 80); });
      if (tabs.length || on || rest.length) out.dashboards.push({ key: pk, name: nameOf[p.id], tabs: tabs.map(function (t) { return { tab: t, as: useAs(byTab[t]) }; }), filter: on, views: rest, charts: charts });
    });
    (Array.isArray(o.places) ? o.places : []).forEach(function (pl) {
      var what = [], seen = {}; if (!pl) return;
      far(pl.v, function (h) { var got = {}; if (h.is === "table") got[as] = 1; else chart(h.page, h.x, got); if (!useAs(got).length) return; var w = { is: h.is, name: text(h.x.name || (h.x.kpi && (P.farTitle ? P.farTitle(h.x) : h.x.kpi.title)), 120) }, s = w.is + w.name; if (!seen[s]) { seen[s] = 1; what.push(w); } });
      if (what.length) out.places.push({ href: String(pl.href), name: text(pl.name, 120), doc: text(pl.doc, 120), what: what });
    });
    var joined = {}, join = function (id) { id = base(id); if (recs[id] && id !== me && !joined[id]) { joined[id] = 1; out.joins.push({ id: id, name: nameOf[id] || text(recs[id].title, 120) }); } };
    (Array.isArray(src.links) ? src.links : []).forEach(function (l) { if (l && l.a === key) join(l.to); });
    Object.keys(recs).forEach(function (id) { if (recs[id] && !recs[id].of) (Array.isArray(recs[id].links) ? recs[id].links : []).forEach(function (l) { if (l && l.b === key && base(l.to) === me) join(id); }); });
    (Array.isArray(src.calc) ? src.calc : []).forEach(function (c) { if (c && c.id && c.name && (c.of === key || c.a === key || c.b === key || (c.kind === "fm" && fmKeys(c.fm).some(function (k) { return k === key || keyNow(src, k) === key; }))) && rec.cols.some(function (x) { return x.key === ownKey(c); })) out.columns.push({ key: ownKey(c), name: text(c.name, 120) }); });
    readBy(me, recs, key).forEach(function (x) { out.formulas.push({ id: x.id, name: nameOf[x.id] || x.name, cols: x.cols }); });      // formulas of another source that read it (step FS2)
    if (o.unread) out.unread = 1;
    out.none = !(out.formulas.length || out.dashboards.length || out.places.length || out.joins.length || out.columns.length);
    return out;
  }
  // what would lose a column if its key went (step DC2: a column of one's own changed from a grouping to a figure, or back), of `uses`'
  // answer: one sentence that names the first chart, filter or view that draws on it; "" where nothing does
  function needed(u) {
    var ds = u ? u.dashboards : [], d = ds.filter(function (x) { return x.charts.length; })[0] || ds[0], p = u && u.places[0], t = "";
    if (d && d.charts.length) t = (d.charts[0] ? "The chart \u201c" + d.charts[0] + "\u201d on " : "A chart on ") + d.name;
    else if (p) t = (p.what[0].name ? "The chart \u201c" + p.what[0].name + "\u201d on " : "A chart or a table on ") + p.name;
    else if (d) t = d.filter ? "A filter of " + d.name : "The saved view \u201c" + d.views[0] + "\u201d of " + d.name;
    return t ? t + " would lose this column." : u && u.unread ? UNREAD : "";
  }
  // the columns a source would have no more once `b` stands in the place of `a` (point D80): the file's own and those of one's own that read them, by their keys; no row is read
  function lost(a, b) { var head = function (d) { return derive(Object.assign({}, d, { rows: { n: 0, parts: 0 } })).cols; }, now = head(b); return head(a).filter(function (k) { return now.indexOf(k) < 0; }); }
  // what changed of a column, as values in order (step DC2): { k: "cells", n } changed by hand, { k: "was", name } the file's heading before
  // it was renamed, { k: "fresh" } new with the newest file, { k: "missing" } not in the newest file (its rows were added to those before)
  function changes(rec, key) {
    var c = (rec && Array.isArray(rec.cols) ? rec.cols : []).filter(function (x) { return x && x.key === String(key); })[0], out = []; if (!c) return out;
    if (c.edits) out.push({ k: "cells", n: c.edits }); if (c.was) out.push({ k: "was", name: c.was }); if (c.fresh) out.push({ k: "fresh" }); if (c.missing) out.push({ k: "missing" });
    return out;
  }
  // ---- a data source's own page (step DA3a)
  var KINDS = [["month", "Month", ["M4 6h16v14H4z", "M4 10h16", "M8 3v5", "M16 3v5"]], ["dim", "Grouping", ["M3 12l8.5-8.5H20v8.5L11.5 20.5z", "M15.5 8.5h.01"]],
    ["sum", "Figure, added up", ["M17 5H7l6 7-6 7h10"]], ["avg", "Figure, averaged", ["M4 18h16", "M6 14l4-5 4 3 4-6"]], ["off", "Left out", ["M3 3l18 18", "M10.6 6.1A9.7 9.7 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.2", "M6.6 6.6C4.2 8.2 3 12 3 12s4 6 9 6a8.7 8.7 0 0 0 4.4-1.2"]]];
  // the window Column kinds of a long list (step DK1): which columns show, in what order, and how many there are of each kind. The two
  // kinds of a figure are one choice of its rail; sorted by kind, those added up stand before those averaged
  var DIVIDED = ["div", "Figure, divided", ["M12 5.500v.01", "M5 12h14", "M12 18.500v.01"]];      // the third a division of one's own has (step R-Total-3): its two totals divided, as it is while nobody chose
  var TOTS = { sum: 1, avg: 1 };      // the two kinds of a figure: what a person can choose for one of their own
  var KIND_SETS = [["month", "Month"], ["dim", "Grouping"], ["fig", "Figure"], ["off", "Left out"]];
  function kindSet(k) { return k === "sum" || k === "avg" || k === "div" ? "fig" : k; }
  function kindRows(cols, o) {
    var q = String(o.q || "").toLowerCase().replace(/\s+/g, " ").trim(), order = KINDS.map(function (x) { return x[0]; }); order.splice(order.indexOf("avg") + 1, 0, "div");
    var out = cols.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) {
      return (!o.only || kindSet(x.c.kind) === o.only) && (!q || [x.c.label].concat(x.c.vals).some(function (t) { return String(t).toLowerCase().indexOf(q) >= 0; }));
    });
    if (o.sort) out.sort(function (a, b) {
      return (o.sort === "kind" ? order.indexOf(a.c.kind) - order.indexOf(b.c.kind) : (o.sort === "za" ? -1 : 1) * a.c.label.localeCompare(b.c.label, undefined, { numeric: true, sensitivity: "base" })) || a.i - b.i;
    });
    return out.map(function (x) { return x.c; });
  }
  function kindCounts(kinds) { var n = {}; KIND_SETS.forEach(function (x) { n[x[0]] = 0; }); kinds.forEach(function (k) { n[kindSet(k)]++; }); return n; }
  function route(id) { id = String(id || ""); return /^[a-z0-9]{4,12}$/.test(id) ? "data-" + id : ""; }
  function idOf(r) { var m = /^#?data-([a-z0-9]{4,12})$/.exec(String(r || "")); return m ? m[1] : ""; }
  // ---- the reader's own columns and the links, in words (step DA3c1)
  // named in the language they were made in (`l`, kept with the column as `nl`; step LN1, decision 6149), so a chart, a filter and a file say the same names
  var RANGES = { en: ["Below $1", "$1 to $2", "$1 and above"], fr: ["Moins de $1", "$1 à $2", "$1 et plus"], es: ["Menos de $1", "$1 a $2", "$1 y más"] };
  function ranges(e, l) {
    var W = RANGES[l === "fr" || l === "es" ? l : "en"], f = function (i, a, b) { return W[i].replace("$1", e[a].toLocaleString("en-US")).replace("$2", b == null ? "" : e[b].toLocaleString("en-US")); }, out = [f(0, 0)];
    for (var j = 1; j < e.length; j++) out.push(f(1, j - 1, j)); out.push(f(2, e.length - 1)); return out;
  }
  // whether a calculated column is averaged: the reader's one rule, told what the column is made of (step RF2); never what it holds, so it says the same before its rows are read
  // A column of a formula by the same rule (step OE1c): two figures and a sign as the older window's, a larger one by its name alone; a name the app proposed ("From Price and Units") says nothing of it
  var PLAINF = /^=\{([^{}<:^]+)\}([-+*/])(?:\{([^{}<:^]+)\}|\(?-?\d+(?:\.\d+)?%?\)?)$/, OURS = /^(From|D\u2019apr\u00e8s|A partir de|Running total of|Total cumul\u00e9 de|Total acumulado de|Share of|Part de|Parte de) /;
  // What a person chose for it comes first (step R-Total-1, decision 10205): the column's Kind, kept by its key in the source's look (`tot`), so a rename, a changed formula and a newer file leave it, and a step of Undo takes it back
  function chosen(c, d) { var t = d && d.look && d.look.tot, k = ownKey(c); return t && holds(t, k) && TOTS[t[k]] === 1 ? t[k] : perMade(d, k) ? "avg" : ""; }
  function hand(c, d) { var t = d && d.look && d.look.tot, k = ownKey(c); return !!t && holds(t, k) && TOTS[t[k]] === 1; }      // (a per cent put on a division is its form alone: it stays the total by the total, step R-Total-3)
  // A column of figures made a per cent as a whole is averaged from that act on, as one whose cells a file writes in per cent is (step R-Total-2, the point F459, decision 10235). The look notes the act (`per`: { its key: 1 }) and
  // nothing else says it: a file's column has it in `avg` by `IN.page.noted`, one's own by `isRate`, so whatever draws on the source reads one value. A kind chosen by hand is a person's, and the act and it never stand together
  function perOf(d, k) { var p = d && d.look && d.look.per; return p && holds(p, k) ? p[k] : 0; }
  function perMade(d, k) { return (perOf(d, k) & 1) === 1; }
  // whether a person chose the kind of a column of figures; what Add wrote down is nobody's choice (2 of the note). A choice is led to the heading its column has now by the reader (`pgChose`), so `kinds` alone says it
  function handKind(d, k) { var h = d && d.kinds, t = d && d.look && d.look.tot, l = String(((d || {}).labels || {})[k]); return !!(h && holds(h, l) && !(perOf(d, k) & 2)) || !!(t && holds(t, k)); }
  // a look laid on a record: the acts of the look it had taken off, those of this one laid on, but where a person chose the kind or the column is averaged by itself. `same`: the columns are the very ones it had, so what Add
  // wrote down is known from the record alone, never from a look kept from before -> whether anything is averaged otherwise than it was
  function perLaid(d, look, same) {
    var IN = P.ingest.page, own = function (k) { return /^f/.test(k); }, all = function () { var q = (d.look && d.look.per) || {}; return (d.avg || []).concat(Object.keys(q).filter(function (k) { return own(k) && q[k] & 1; })).sort().join(); };
    var was = all(), had = (d.look && d.look.per) || {}, b = IN.bare(d), l = Object.assign({}, look), n = l.per || {}, p = {}, two = same ? had : n;
    if (b.avg) d.avg = b.avg; else delete d.avg; d.look = Object.assign(l, { per: p });
    Object.keys(two).forEach(function (k) { if (two[k] & 2 && !own(k) && holds(d.kinds || {}, String((d.labels || {})[k]))) p[k] = 2; });
    Object.keys(n).forEach(function (k) { if (n[k] & 1 && !handKind(d, k) && (own(k) || ((d.sums || []).indexOf(k) >= 0 && (d.avg || []).indexOf(k) < 0))) p[k] = p[k] | 1; });
    if (!Object.keys(p).length) delete l.per; if (!Object.keys(l).length) delete d.look; IN.noted(d); return all() !== was;
  }
  function isRate(c, d, deep) {
    var IN = P.ingest && P.ingest.page, own = chosen(c, d), adds = function (k) { var o = (d.calc || []).filter(function (x) { return x && x !== c && x.id && x.name && ownKey(x) === k; })[0]; return !k || (o ? (deep || 0) > 20 || !isRate(o, d, (deep || 0) + 1) : (d.avg || []).indexOf(keyNow(d, k) || k) < 0); }, m;
    if (own || c.is === "avg" || c.avg) return own !== "sum";
    if (c.kind === "fm") { m = PLAINF.exec(c.fm); if (!m && OURS.test(c.name)) return false; c = m ? { name: c.name, op: m[2], a: m[1], b: m[3] || "" } : { name: c.name }; }
    return !!IN && IN.rated(String(c.name), { op: c.op, two: !!c.b, amount: adds(c.a) && adds(c.b) });
  }
  // ---- a column of one's own that is one division (step R-Total-3, the point F421, decision 10262): its total is the total of what stands over the line by the total of what stands under it, both over the rows in
  // which the column itself has a figure. One division: one column that adds up by one column that adds up, a plain number beside it only multiplying or dividing (times 100). `ratio(text)` reads a kept formula
  // -> { a, b: the two columns, n, m: times n, by m }, null for any other
  function ratio(text) {
    var T = String(text == null ? "" : text).replace(/^\s*=/, "").match(/\s*(\{[^{}<:^]+\}|\d+(?:\.\d+)?(?:[eE][-+]?\d+)?|[-+*\/()%]|\S)/g) || [], i = 0, bad = false, X;
    T = T.map(function (t) { return t.trim(); });
    function times(x, y, by) { return { u: x.u.concat(by ? y.d : y.u), d: x.d.concat(by ? y.u : y.d), n: x.n * (by ? y.m : y.n), m: x.m * (by ? y.n : y.m) }; }
    function one() {
      var t = T[i++], x; if (t === "-" || t === "+") { x = one(); if (t === "-") x.n = -x.n; return x; } if (t === "(") { x = many(); if (T[i++] !== ")") bad = true; }
      else if (t && t.charAt(0) === "{") x = { u: [t.slice(1, -1)], d: [], n: 1, m: 1 }; else if (t && /^\d/.test(t)) x = { u: [], d: [], n: +t, m: 1 }; else { bad = true; return { u: [], d: [], n: 1, m: 1 }; }
      while (T[i] === "%") { i++; x.m *= 100; } return x;
    }
    function many() { var x = one(), t; while (!bad && (T[i] === "*" || T[i] === "/")) { t = T[i++]; x = times(x, one(), t === "/"); } return x; }
    X = many(); return bad || i !== T.length || X.u.length !== 1 || X.d.length !== 1 || !X.n || !X.m || !isFinite(X.n) || !isFinite(X.m) ? null : { a: X.u[0], b: X.d[0], n: X.n, m: X.m };
  }
  // the division a column of one's own is (`c`) where nobody chose its Kind and both its sides add up: { a, b: the two columns' keys now, n, m: what their totals are multiplied and divided by; sn, sm: the same of
  // the cells a sheet shows, which writes 25% where the record keeps 25 }; null for any other column, which is as it was
  function divided(c, d, deep, any) {      // `any`: whatever Kind was chosen for it
    if (!c || !d || (c.kind !== "calc" && c.kind !== "fm") || c.is === "dim" || (deep || 0) > 20 || (!any && hand(c, d))) return null;
    var q = c.kind === "fm" ? ratio(c.fm) : c.op === "/" && c.b ? { a: c.a, b: c.b, n: 1, m: 1 } : null, k = 1; if (!q) return null;
    var own = function (y) { return (d.calc || []).filter(function (x) { return x && x !== c && x.id && x.name && ownKey(x) === y; })[0]; }, sums = d.sums || [];
    var side = function (y) { var o = own(y), z; if (o) return (o.kind === "calc" || o.kind === "fm") && o.is !== "dim" && !divided(o, d, (deep || 0) + 1) && !isRate(o, d) ? y : null; z = keyNow(d, y) || y; return sums.indexOf(z) >= 0 && (d.avg || []).indexOf(z) < 0 && !(d.mixed || {})[z] ? z : null; };
    q = { a: side(q.a), b: side(q.b), n: q.n, m: q.m, sn: q.n, sm: q.m }; if (!q.a || !q.b) return null;
    // (a file's per cent is kept as it is written, 25 for 25%: a formula reads it as a quarter, the older window's column as 25)
    if (!own(q.a) && perKept(d, q.a)) { if (c.kind === "fm") q.m *= 100; else q.sn *= 100; } if (!own(q.b) && perKept(d, q.b)) { if (c.kind === "fm") q.n *= 100; else q.sm *= 100; } return q;
  }
  function derive(d) {
    d = renamed(d);      // a column renamed is shown by its name (step DA3h)
    var calc = (d.calc || []).filter(function (c) { return c && c.id && c.name; }); if (!calc.length) return d;
    var C = {}; d.cols.forEach(function (n, i) { C[n] = i; });
    // a head alone (step DA3p2b: its rows not read yet) gives the columns, their names and kinds, and no row: its count stays as it is
    var all = Array.isArray(d.rows), each = function (fn) { if (all) out.rows.forEach(fn); };
    var days = Array.isArray(d.said) && d.said.length ? d.said : null, w = d.cols.length;      // the days stand after the columns, one's own among them (step IN2)
    var out = { title: d.title, source: d.source, dims: {}, cols: d.cols.slice(), sums: d.sums.slice(), labels: {}, month: d.month, rows: all ? d.rows.map(function (r) { return days ? r.slice(0, w) : r.slice(); }) : d.rows, links: d.links, own: {} }, k; if (d.words) out.words = d.words; if (d.filed) out.filed = Object.assign({}, d.filed);
    // what the file's figures are and which groupings are filters go along unchanged (plan step NF1): an averaged figure stays
    // averaged, a filter switched off stays off; a column of one's own adds up, but where its name says a rate it is averaged, by the reader's own rule (step RF2, decision 9906)
    if (Array.isArray(d.avg)) out.avg = d.avg.slice(); if (d.mixed) out.mixed = d.mixed;
    if (Array.isArray(d.filters)) out.filters = d.filters.slice(); if (d.face) out.face = Object.assign({}, d.face); if (d.look && d.look.mine) out.mine = d.look.mine;
    for (k in d.dims) out.dims[k] = d.dims[k]; for (k in d.labels) out.labels[k] = d.labels[k];
    var rate = function (c, key) { var q = divided(c, d); if (q || divided(c, d, 0, true)) (out.divs = out.divs || {})[key] = 1; if (q) { (out.over = out.over || {})[key] = q; if (!isRate(c, d)) q.each = 1; } if (q || isRate(c, d)) out.avg = (out.avg || []).concat([key]); };      // a division is among those that never add up, and says what its total is made of; `each`: by its name it is no rate, so a list of single rows shows it (PORTAL.figures.each)
    calc.forEach(function (c) {
      var key = ownKey(c), i, j, names, at;
      if (c.kind === "group" && d.dims[c.of]) {
        i = C[c.of]; names = []; at = {};
        var to = (Array.isArray(d.dims[c.of]) ? d.dims[c.of] : []).map(function (v) { var n = c.map && Object.prototype.hasOwnProperty.call(c.map, v) ? c.map[v] : c.rest || v; if (!Object.prototype.hasOwnProperty.call(at, n)) { at[n] = names.length; names.push(n); } return at[n]; });
        if ((d.face || {})[c.of] === 1 && !c.rest && !Object.keys(c.map || {}).some(function (v) { return P.names && !!P.names.sign(c.map[v]); })) out.face[key] = 1;      // what stands in no group keeps its own name (step KN1)
        out.dims[key] = names; each(function (r) { r.push(to[r[i]]); });
      } else if (c.kind === "band" && C[c.of] != null && d.sums.indexOf(c.of) >= 0 && c.edges && c.edges.length) {
        i = C[c.of]; var e = c.edges, none = -1; names = ranges(e, c.nl);      // a cell with no figure stands in no range, never in the one a nought falls in (step OE1c, F350): under "Not given", after them, where there is one
        out.dims[key] = names; each(function (r) { var x = r[i], b = 0; if (x == null) { if (none < 0) none = names.push("Not given") - 1; r.push(none); return; } while (b < e.length && x >= e[b]) b++; r.push(b); });
      } else if (c.kind === "calc" && C[c.a] != null && (c.b ? C[c.b] != null : typeof c.num === "number")) {
        i = C[c.a]; j = c.b ? C[c.b] : -1;
        each(function (r) { var a = r[i], b = j < 0 ? c.num : r[j], v = c.op === "+" ? a + b : c.op === "-" ? a - b : c.op === "*" ? a * b : b ? a / b : null; r.push(a == null || b == null || v === null ? null : Math.round(v * 10000) / 10000); });      // an empty cell gives no value (NF1), nor does a division by nothing (step RF2, decision 9909); 0 divided by 5 is 0
        out.sums.push(key); rate(c, key);
      } else if (c.kind === "fm" && fmStands(d, c)) {      // (step OE1) its values as they were worked out: words a grouping, figures added up or averaged
        var l = d.made && Array.isArray(d.made[c.id]) ? d.made[c.id] : []; i = 0;
        if (c.is === "dim") { names = []; at = new Map(); each(function (r) { var v = l[i++]; v = v == null || v === "" ? "Not given" : String(v); j = at.get(v); if (j === undefined) { at.set(v, j = names.length); names.push(v); } r.push(j); }); out.dims[key] = names; }
        else { each(function (r) { var v = l[i++]; r.push(typeof v === "number" ? v : null); }); out.sums.push(key); rate(c, key); if (c.is === "avg") (out.filed = out.filed || {})[key] = c.name + " %"; }      // written as a per cent: so it is in a chart, averaged or, where a person chose it, added up
      } else return;
      out.cols.push(key); out.labels[key] = c.name; out.own[key] = c.id;
      if (out.filters && out.dims[key]) out.filters.push(key);      // a grouping of one's own starts as a filter, as every grouping does
    });
    // (a side that is not in the table after all: its column is averaged, never divided by nothing)
    Object.keys(out.over || {}).forEach(function (k) { if (out.sums.indexOf(out.over[k].a) < 0 || out.sums.indexOf(out.over[k].b) < 0) delete out.over[k]; }); if (out.over && !Object.keys(out.over).length) delete out.over;
    if (days) { out.said = days; if (d.told) out.told = d.told; if (all) d.rows.forEach(function (r, i) { for (var j = 0; j < days.length; j++) out.rows[i].push(r[w + j]); }); }
    return out;
  }
  function links(d, at) {
    var C = {}, said = []; d = d || {}; (d.cols || []).forEach(function (n, i) { C[n] = i; });
    (d.links || []).forEach(function (l) {
      var o = l && typeof at === "function" ? at(l.to) : null; if (!o || C[l.a] == null || !d.dims[l.a] || !o.dims || !o.dims[l.b]) return;
      said.push({ id: l.id, text: text((d.labels || {})[l.a], 120) + " \u2192 " + text(o.title, 120) });
    });
    return said;
  }
  // what a table holds, in the words the window Your data sources had (step DA3b3)
  function holdsOf(d) {
    var sums = Array.isArray(d.sums) ? d.sums : [], avg = Array.isArray(d.avg) ? d.avg.filter(function (k) { return !(d.over || {})[k]; }) : [], dn = d.dims ? Object.keys(d.dims).length : 0;
    return [sums.length + (sums.length === 1 ? " figure" : " figures") + (avg.length ? " (" + avg.length + " averaged)" : ""), dn + (dn === 1 ? " grouping" : " groupings"), d.month ? "by month" : "no month"].join(" \u00b7 ");
  }
  function colsOf(d) {
    var own = d.own || {}, sums = Array.isArray(d.sums) ? d.sums : [], avg = Array.isArray(d.avg) ? d.avg : [], labels = d.labels || {};
    return d.cols.map(function (k) {
      var kind = d.month && k === d.month ? "month" : sums.indexOf(k) >= 0 ? (avg.indexOf(k) >= 0 ? "avg" : "sum") : "dim", K = KINDS.filter(function (x) { return x[0] === kind; })[0].slice();
      var c = { key: String(k), label: text(labels[k], 120) || String(k), kind: kind, what: K[1], icon: K[2] }; if (kind === "avg" && d.over && d.over[k]) { c.over = true; c.what = K[1] = DIVIDED[1]; c.icon = DIVIDED[2]; } if (d.divs && d.divs[k]) c.div = true;
      if (Object.prototype.hasOwnProperty.call(own, k)) { c.own = own[k]; c.what = K[1] + ", a column of your own"; }
      return c;
    });
  }
  function record(o) {
    o = o || {};
    var p = o.page || {}, d = o.data || {}, id = idOf(route(p.id)); if (!id || !Array.isArray(d.cols) || !(d.cols.length || o.fresh || (d.source && d.source.whole))) return null;      // `fresh`: started empty and not saved yet (step NE1); `whole` with no column: a file's sheet that holds no table (step WB1)
    var N = names(d), had = d, raw = d.labels || {}; d = renamed(d);      // a renamed column says its name and what the file calls it (step DA3h)
    // the reader's own columns stand after the file's. A record names them and counts the rows; it shows no row, so the rows are
    // handed to `derive` as their count alone and none is copied (step DA3p2d, decision 9152: before, every tile of the list copied every row)
    if (Array.isArray(d.calc) && d.calc.length && Array.isArray(d.sums) && d.dims && d.labels) { if (Array.isArray(d.rows)) { var hd = {}, hk; for (hk in d) if (Object.prototype.hasOwnProperty.call(d, hk)) hd[hk] = hk === "rows" ? { n: d.rows.length, parts: 0 } : d[hk]; d = hd; } d = derive(d); }
    var n = rowsOf(d);      // a head's count where only its head is read (step DA3p2b)
    var file = /^(Typed|Pasted) figures/.test(String(p.file || "")) ? "" : text(p.file, 200), typed = !!d.typed || !file;
    var cols = colsOf(d); cols.forEach(function (c) { if (N[c.key] && nameHolds(had, N, c.key)) c.was = text(raw[c.key], 120); });
    // what changed of a column (step DC2), only where there is something to say: how many of its cells by hand, and what the newest file did
    var sr = had.source || {}, by = file && sr.edits && sr.edits.by || {}, inn = function (l, k) { return Array.isArray(l) && l.indexOf(k) >= 0; }, own = function (c) { return Object.prototype.hasOwnProperty.call(c, "own"); };
    cols.forEach(function (c) { if (own(c)) return; if (+by[c.key] > 0) c.edits = Math.floor(+by[c.key]); if (inn(sr.fresh, c.key)) c.fresh = true; else if (inn(sr.missing, c.key)) c.missing = true; });
    // when the newest file was loaded (step DA3c3): the kept record's own `source.loaded`, written as a newer file is used (by hand, by a
    // folder, by a drive); a record kept before has none and reads as before, when its first file was brought in
    var at = d.source && when(d.source.loaded) ? d.source.loaded : p.when;
    var L = line({ name: p.title, file: file, rows: n, when: at, w: o.w, pages: o.pages }), m = parts({ file: file || "Typed or pasted figures", rows: n, when: at });
    m.splice(2, 0, cols.length + (cols.length === 1 ? " column" : " columns"));
    var far = Math.max(0, Math.floor(+o.far || 0));
    // what it holds, in the words the window Your data sources had (step DA3b3: the window is deleted, the page's head says them)
    var holds = holdsOf(d);
    // a source by itself (step DA3d1): its entry's mark; it has no dashboard of its own, so it is never among the pages that draw on it
    var solo = alone(p); if (solo) L.pages = L.pages.filter(function (q) { return q.key !== "page-" + id; });
    var st = state(id, o.recs, { own: !solo, far: far, tabs: o.tabs, unread: o.unread });
    // its checks (step DA5a): the list switched on, kept with the record as values (`checks`; a record kept before has none), and, where
    // the rows are in and the shell hands in the way to work them out once (`o.check(table, checks)` -> the issues), its health. The
    // table is the one the page shows (step DA5b, decision 9257): with columns of the reader's own it is handed as null, so the one rule
    // (`issuesOf`) works them out from the rows inside its one pass, never here (a record copies no row)
    var DR = P.datarules, checks = DR ? DR.clean(had.checks) : [], issues = checks.length && Array.isArray(had.rows) && typeof o.check === "function" ? o.check(Array.isArray(d.rows) ? d : null, checks) : null;
    // what its sheet's formulas read of other sources (step FS2): [{ at: its column's key, name, route ("" where it is gone), cols: the columns read }]
    var reads = []; (Array.isArray(had.reads) ? had.reads : []).forEach(function (r) {
      var o1 = (o.recs || {})[r.to], x = reads.filter(function (y) { return y.at === r.at && y.to === r.to; })[0], kn = o1 ? keyNow(o1, r.key) : "", lb = kn ? offered(r.to, o1.title, o1).cols.filter(function (c) { return c.key === kn; })[0] : null;
      if (!x) reads.push(x = { at: r.at, to: r.to, name: o1 ? text(o1.title, 120) : text(r.name, 120), route: o1 ? route(r.to) : "", cols: [] }); if (lb || r.head) x.cols.push(lb ? lb.label : text(r.head, 120));
    });
    return { reads: reads, checks: checks, issues: issues, health: issues ? DR.health(issues) : null, alone: solo, none: o.fresh ? "Not saved yet." : L.pages.length ? "" : "No dashboard draws on this yet.", fresh: !!o.fresh, zeroed: zeroed(had), id: id, name: L.name, holds: holds, file: file, typed: typed, rows: n, cols: cols, when: when(at), watch: L.watch, meta: m.filter(function (x) { return x; }).join(" · "), links: links(d, o.at), renamed: Object.keys(N).map(function (k) { return { key: k, from: N[k].from, to: N[k].to, waits: !nameHolds(had, N, k) && !(had.cols.indexOf(k) >= 0 && header(tidy(raw[k])) === header(N[k].to)) }; }),
      used: L.pages, also: far ? (far === 1 ? "a chart on a slide or another page" : far + " charts on slides or other pages") : "", route: route(id),
      // draft or in use, and whether it was edited by hand (step DA4c1): asked only where the kept records are handed in (`recs`)
      state: o.recs ? st.state : "", stateSaid: o.recs ? stateSaid(st) : [], edits: file ? edited(had) : 0, edited: file ? editedSaid(edited(had)) : "" };
  }
  // ---- draft or in use; what a save changed (step DA4c1, decisions 9164 to 9171; the owner, 22 December 2026, D-18: "When a data
  // source is created using a file, we should allow editing and modifying ... Once a dashboard is created out of an existing data source"
  // it is in use). Pure: values in, values out; the shell hands in what it alone can know.
  //   state(id, recs, used) -> { state: "draft" | "use", dashboards: [ids], linked: [ids], elsewhere: n }: what draws on a source (`used.tabs`: the tabs of its own source, below).
  //     `recs` the kept records by id (heads will do); `used` { own: the source is a dashboard's own (it is no source by itself),
  //     far: how many charts of it stand on slides or other pages }. `dashboards`: its own dashboard first, then each drawn from it
  //     or from a source linked with it; `linked`: the sources linked with it (`readers`, never a second walk).
  //   stateSaid(st) -> the head's line as words in order (each a text of its own, so each goes through the app's words)
  function state(id, recs, used) {
    recs = recs || {}; used = used || {};
    var me = needs(id, recs)[0], out = { state: "draft", dashboards: [], linked: [], elsewhere: Math.max(0, Math.floor(+used.far || 0)) }; if (used.unread) out.unread = 1;
    if (me == null) return out;
    if (used.own) out.dashboards.push(me);
    // (step WB1b, decision 9951, taken by recommendation, to be confirmed) `used.tabs`: the tabs of the same data source. A tab whose cells another tab's formulas read, or a
    // dashboard of that tab, does not draw on this one by that alone: they are one data source, and the tab that is read follows what is typed here
    var sib = used.tabs || [], mine = function (k) { var b = recs[k] && recs[k].of ? String(recs[k].of) : k; return b !== me && sib.indexOf(b) >= 0 && needs(k, recs, true).indexOf(me) < 0; };
    readers(me, recs).forEach(function (k) { if (k === me || mine(k)) return; (recs[k] && recs[k].of ? out.dashboards : out.linked).push(k); });
    if (out.dashboards.length || out.linked.length || out.elsewhere || out.unread) out.state = "use";
    return out;
  }
  // the slides have not been read yet (`unread`, step HF10): what they draw on is not known, so nothing says that none does
  var UNREAD = "Your slides have not been read yet, and a chart on one may draw on this.";
  function stateSaid(st) {
    if (!st || st.state !== "use") return ["Draft: nothing draws on this yet, so you can change anything."];
    var d = st.dashboards.length, l = st.linked.length, f = st.elsewhere, bits = []; if (!(d + l + f)) return [UNREAD];
    if (d) bits.push(d === 1 ? "1 dashboard" : d + " dashboards");
    if (l) bits.push(l === 1 ? "1 linked data source" : l + " linked data sources");
    if (f) bits.push(f === 1 ? "a chart on a slide or another page" : f + " charts on slides or other pages");
    var out = ["In use:", " "]; bits.forEach(function (b, i) { if (i) out.push(i === bits.length - 1 ? " and " : ", "); out.push(b); });
    return out.concat([" ", d + l + f === 1 ? "draws on this." : "draw on this."]);
  }
  // two lists of words set side by side, walked once: where they part, the nearest place they meet again says what happened between
  // (so many taken out of the first, so many put into the second, or so many that read otherwise in both); where they never meet
  // again the rest is set side by side by place. -> { pairs: [[i, j]], out, in }
  function beside(a, b) {
    var n = a.length, m = b.length, i = 0, j = 0, pairs = [], res = { pairs: pairs, out: 0, in: 0 }, d, t, hit;
    while (i < n && j < m) {
      if (a[i] === b[j]) { pairs.push([i++, j++]); continue; }
      hit = 0;
      for (d = 1; !hit && (i + d < n || j + d < m); d++) {
        if (i + d < n && a[i + d] === b[j]) hit = 1; else if (j + d < m && a[i] === b[j + d]) hit = 2; else if (i + d < n && j + d < m && a[i + d] === b[j + d]) hit = 3;
        if (hit) break;
      }
      if (hit === 1) { res.out += d; i += d; } else if (hit === 2) { res.in += d; j += d; }
      else { if (!hit) d = Math.min(n - i, m - j); for (t = 0; t < d; t++) pairs.push([i + t, j + t]); i += d; j += d; }
    }
    res.out += n - i; res.in += m - j;
    return res;
  }
  //   edits(before, after) -> { cells, rows, cols, out: { rows, cols }, in: { rows, cols } }: what a save of the sheet changed. Both
  //     are cells as rows of words, row 0 the headings. A column is the same by its heading, a row by its words in the columns both
  //     have; a row or a column taken out or put in counts once (`rows`, `cols`: both ways added up), never as its cells; `cells`
  //     the cells that read otherwise in the rows and columns both have (a heading written anew is one).
  //     `at` (step DC2; only where a cell changed): [[the column's name before, after, how many of its cells changed]], its heading one of them
  //   editsKept(old, now, e) -> `source.edits` as it is kept after a save (step DC2): the three counts added to those before and `by`, the
  //     cells changed by hand of each column by its key in `now`, a column followed by its heading, also one written anew. A source whose
  //     cells were changed before this was counted keeps no `by`: nothing is said of its columns rather than a wrong figure
  //   editsSaid(e) -> what the page says after Save, as words in order; edited(n) -> the head's line of a source edited by hand
  //   alike(before, after) -> a rule that says whether row i of the first (0 its first row under the headings) reads as row j of the
  //     second, in the columns both have. A long sheet's save counts with it, in slices, how many rows read the same from the top
  //     and from the end, and hands both counts to `edits` (`o.top`, `o.end`), which then walks neither (step DA4a3)
  function alike(before, after) {
    var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], cp = beside((B[0] || []).map(String), (A[0] || []).map(String)).pairs;
    var ci = cp.map(function (q) { return q[0]; }), cj = cp.map(function (q) { return q[1]; }), s = function (v) { return v == null ? "" : String(v); };
    return function (i, j) { var rb = B[i + 1] || [], ra = A[j + 1] || []; for (var c = 0; c < ci.length; c++) { var x = rb[ci[c]], y = ra[cj[c]]; if (x !== y && s(x) !== s(y)) return false; } return true; };
  }
  function edits(before, after, o) {
    var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], w = function (r, i) { var v = r ? r[i] : ""; return v == null ? "" : String(v); };
    var hb = (B[0] || []).map(String), ha = (A[0] || []).map(String), cm = beside(hb, ha), cp = cm.pairs, cells = 0, per = cp.map(function () { return 0; });
    var key = function (r, side) { var o = ""; for (var c = 0; c < cp.length; c++) o += w(r, cp[c][side]) + "\u0001"; return o; };
    // (step DA4a3) the rows that read the same at the top and at the end of both are set side by side without a key each, so a sheet
    // of 250,000 rows with a few changed makes keys for those few
    var same = alike(B, A), nb = Math.max(0, B.length - 1), na = Math.max(0, A.length - 1), most = Math.min(nb, na), top = 0, end = 0;
    if (o && o.top >= 0 && o.end >= 0 && o.top + o.end <= most) { top = Math.floor(o.top); end = Math.floor(o.end); }
    else { while (top < most && same(top, top)) top++; while (end < most - top && same(nb - 1 - end, na - 1 - end)) end++; }
    var Bm = B.slice(1 + top, 1 + nb - end), Am = A.slice(1 + top, 1 + na - end);
    var kb = Bm.map(function (r) { return key(r, 0); }), ka = Am.map(function (r) { return key(r, 1); }), rm = beside(kb, ka);
    cp.forEach(function (c, i) { if (hb[c[0]] !== ha[c[1]]) { cells++; per[i]++; } });
    rm.pairs.forEach(function (q) { if (kb[q[0]] === ka[q[1]]) return; var rb = Bm[q[0]], ra = Am[q[1]]; for (var c = 0; c < cp.length; c++) if (w(rb, cp[c][0]) !== w(ra, cp[c][1]) && !(o && o.follows && o.follows(1 + top + q[0], cp[c][0], 1 + top + q[1], cp[c][1]))) { cells++; per[c]++; } });      // (`follows`, step MN1: a formula's answer that came out otherwise is no change by hand)
    var out = { cells: cells, rows: rm.out + rm.in, cols: cm.out + cm.in, out: { rows: rm.out, cols: cm.out }, in: { rows: rm.in, cols: cm.in } };
    if (cells) { hb = labelled(hb); ha = labelled(ha); out.at = []; cp.forEach(function (c, i) { if (per[i]) out.at.push([hb[c[0]], ha[c[1]], per[i]]); }); }
    return out;
  }
  // the names a file's reader gives a row of headings, by their place: 60 characters, "Column 3" for an empty one, a second one of a
  // name "Name 2" (PORTAL.ingest's own rule of a column's label)
  function labelled(head) {
    var used = Object.create(null);
    return head.map(function (t, i) { var b = String(t).replace(/\s+/g, " ").trim().slice(0, 60) || "Column " + (i + 1), l = b, n = 1; while (used[l.toLowerCase()]) l = b + " " + (++n); used[l.toLowerCase()] = 1; return l; });
  }
  // ---- which row of a sheet is its headings, told to the reader at every save and never guessed again (step SV1). `rows` are the sheet's rows that hold something, as they are saved
  //   headAt(d)                 of a kept record: its headings' place among its rows of words (`source.head`, else what the reader found: PORTAL.ingest.page.namesAt)
  //   headRow(was, at, rows)    after a change: `was` the headings as they were last read, `at` their place then. The same place, whatever is empty in it; where they stand further down now
  //     (a row was put in over them) they are followed by their own words, but a row over them that fills as many columns is the new one; where they stand further up, there
  //   headFirst(rows)           at the first save of a sheet started empty, whose first row says "Heading" from the start: that row; -1 (found as a file's is) only where it holds one cell or none and
  //     a row under it holds more: a title pasted over a table
  //   headless(rows, h, o)      the columns with no heading, by their place: [{ c, name }] one that holds something, named "Column D" by its letter (the next free one; `o.word` the word "Column"
  //     in the reader's language; `o.known(c)` the name such a column has in the record already, which it keeps), [{ c, out: true }] one that holds nothing: none of the table.  `o.holds(c)` whether it does
  // whether a file's sheet that stands as it does in its file (step WB1) holds its headings lower than its first row: under a title, or under rows with nothing in them
  // (by the sheet's own rows: a row with nothing is not kept), or holds none at all
  // (step HF5, point F342) a kept sheet in which two rows of words stand at one row: a workbook whose rows named no address was read a part at a time and each part's rows were counted from the
  // first again, so later rows stand on earlier ones and the sheet shows fewer rows than the record holds. Told from the record alone: its rows of words hold fewer places than there are of them
  // (rows that are only written out of their order each have a place of their own: no pile) -> null | { shown: the places its rows of words hold, of: its rows of words }.
  // `piledSaid(p, d, edit)`: what the page says of it, as words in order, the rows counted as the page counts them (the rows of the table, the headings and titles left out); in Edit, where no
  // Upload stands, it says how to get there. `PILED`: why a Save of it is refused; `PILED_ADD`: why a newer file is not added to it; `PILED_DOWN`: what its download holds
  function piled(d) {
    var t = d && d.typed, at = d && d.sheet && d.sheet.at, n = Array.isArray(at) ? at.length : 0, i, seen; if (!Array.isArray(t) || !n || n !== t.length) return null;
    for (i = 1; i < n; i++) if (!(at[i] > at[i - 1])) break; if (i >= n) return null;      // places that only rise are each their own: nothing more is asked of a sound record
    seen = new Set(at); return seen.size < n ? { shown: seen.size, of: n } : null;
  }
  function piledSaid(p, d, edit) {
    var held = d && Array.isArray(d.rows) && d.rows.length && d.rows.length <= p.of ? d.rows.length : p.of, n = function (v) { return { own: " " + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ". " }; };
    return ["Rows this sheet shows:", n(Math.max(0, held - (p.of - p.shown))), "Rows this data source holds:", n(held), edit ? "Its file was not read whole when it came in, so nothing typed here can be saved. Press Cancel, then Upload, choose the file again, then Replace the existing data." : "Its file was not read whole when it came in. Press Upload, choose the file again, then Replace the existing data: then every row is here."];
  }
  var PILED = "Nothing was saved: this sheet does not show every row this data source holds, and a save would take the others out. Press Cancel, then Upload, choose the file again, then Replace the existing data.";
  var PILED_ADD = "Add is not offered: this data source was not read whole when it came in. Replace its data with the file first; a file can be added after that.";
  var PILED_DOWN = ": every row this data source holds, one under the other; its sheet shows fewer";
  // (step DW1, the point F590) a source to which rows were added before their column followed the kind it has here: one heading stands twice, as names and as figures (or the month), "Fee" and "Fee" (after a Save "Fee 2"), and no row
  // holds something in both, so a chart by the one counts a part of the rows. Nothing of it is changed; the page says so and how it is put right -> [the headings that stand so]
  function twins(d) {
    if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows) || !d.rows.length) return []; var kind = function (k) { return k === "month" ? "month" : (d.sums || []).indexOf(k) >= 0 ? "sum" : "dim"; }, low = function (t) { return String(t == null ? "" : t).toLowerCase(); };
    return d.cols.filter(function (a, i) {
      return d.cols.some(function (b, j) {
        if (a === b || kind(a) === kind(b)) return false; var x = low((d.labels || {})[a]), y = low((d.labels || {})[b]), one = 0, two = 0; if (!x || !(x === y && i < j) && y !== x + " 2") return false;
        var has = function (r, k, at) { return kind(k) === "dim" ? written(((d.dims || {})[k] || [])[r[at]]) !== "" : r[at] !== null && r[at] !== undefined && r[at] !== ""; };
        return d.rows.every(function (r) { var p = has(r, a, i), q = has(r, b, j); if (p) one++; if (q) two++; return !(p && q); }) && one > 0 && two > 0;
      });
    }).map(function (k) { return d.labels[k]; });
  }
  // whether a working out anew says nothing but what its formulas say now (step DW1, decision 10126): `old` and `d` the record before and after. With no column: as many rows, the same columns by their
  // headings, the same choice of what is counted. With one: no more of its rows read otherwise than cells of it changed on the sheet (`by`: how many a column of the sheet, `heads` its headings)
  function anewHolds(old, d, k, by, heads) {
    var name = function (r, q) { return String((r.labels || {})[q]); }, L = function (r) { return r.cols.map(function (q) { return name(r, q); }); }, word = function (x) { return x == null || x === "Not given" ? "" : String(x); };
    if (k === undefined) return old.rows.length === d.rows.length && !old.counted === !d.counted && String(L(old)) === String(L(d)) && (old.month ? name(old, old.month) : "") === (d.month ? name(d, d.month) : "");
    if (old.rows.length !== d.rows.length) return false; var j = d.cols.indexOf(k), i = L(old).indexOf(name(d, k)), H = labelled(heads || []), c = H.indexOf(name(d, k)), most = 0, n = 0, a, b, r, x, y; if (i < 0) return false;
    H.forEach(function (t, z) { if (z === c || c < 0) most += by[z] || 0; }); a = (old.dims || {})[old.cols[i]]; b = (d.dims || {})[k];
    for (r = 0; r < d.rows.length && n <= most; r++) { x = old.rows[r][i]; y = d.rows[r][j]; if (a) x = a[x]; if (b) y = b[y]; if (x !== y && word(x) !== word(y)) n++; }
    return n <= most;
  }
  function twinsSaid(l) { return ["The column " + l[0] + " stands here twice: rows added earlier hold it as another kind, so a chart by it counts only a part of the rows.", " ", "To put it right: Earlier versions, Bring back the one from before those rows, then add their file again."]; }
  function headLow(d) { if (!d || !d.source || !d.source.whole) return false; var h = headAt(d), at = rowsAt(d); return !(d.cols && d.cols.length) || (at ? at[h] : h) > 0; }
  // the sheet's row each row of a record's words stands in (step WB1b): a list where some row between them is empty, null where they stand one after another. The one reading of `sheet.at`
  function rowsAt(d) { var t = d && d.typed, a = d && d.sheet && d.sheet.at; return Array.isArray(t) && Array.isArray(a) && a.length === t.length ? a : null; }
  function headAt(d) {
    var n = d && d.source ? d.source.head : null, t = d && d.typed; if (!Array.isArray(t) || !t.length) return 0; if (typeof n === "number" && n >= 0 && n < t.length) return n;
    return P.ingest && P.ingest.page && P.ingest.page.namesAt ? P.ingest.page.namesAt(t.slice(0, 25)) : 0;
  }
  // ---- an answer that fills several cells, in a record (step FN2, decision 9663): `sheet.ov` where each answer lies ([row, column, how many rows, how many columns], its formula's cell the first), its words among the
  // rows' own words, so a chart reads them as figures typed
  //   laidOver(k) -> (r, c) => the answer that lies over that cell of the kept sheet `k`, false where none does (never its formula's own): such a cell was not typed, so it is no change made by hand
  //   fillsKept(d) -> [[rows, columns, a short count of its words]] of each answer; kept as `built.fills`, which an app from before this step hands on untouched (its record's keys are copied, `PG_CARRY`), though it drops `ov`
  //   refilled(k, g, built) -> { ov, fa } found again after such an app saved the sheet: the words beside a formula that still make that count are its answer's; null where nothing is to be found
  function laidOver(k) {
    var one = new Map(), tall = [], l = k && Array.isArray(k.ov) ? k.ov : []; l.forEach(function (q) { if (!Array.isArray(q)) return; if (q[2] === 1) { var x = one.get(q[0]); if (x) x.push(q); else one.set(q[0], [q]); } else tall.push(q); });
    var on = function (q, r, c) { return r >= q[0] && r < q[0] + q[2] && c >= q[1] && c < q[1] + q[3] && (r !== q[0] || c !== q[1]); };
    return function (r, c) { if (!l.length) return false; var x = one.get(r); var is = function (q) { return on(q, r, c); }; return (x && x.filter(is)[0]) || tall.filter(is)[0] || false; };
  }
  function fillSum(q, word) { var h = 7, r, c, t, i; for (r = 0; r < q[2]; r++) for (c = 0; c < q[3]; c++) { if (!r && !c) continue; t = String(word(q[0] + r, q[1] + c)); for (i = 0; i < t.length; i++) h = (Math.imul(h, 31) + t.charCodeAt(i)) | 0; h = (Math.imul(h, 31) + 1) | 0; } return h >>> 0; }
  function wordAt(k, g) { var at = k && Array.isArray(k.at) && k.at.length === g.length ? new Map() : null; if (at) k.at.forEach(function (r, i) { at.set(r, i); }); return function (r, c) { var i = at ? at.get(r) : r, t = i === undefined || !g[i] ? "" : g[i][c]; return t == null ? "" : t; }; }
  function fillsKept(d) {
    var k = d && d.sheet, l = k && Array.isArray(k.ov) ? k.ov : [], w, had = {}, out = []; if (!l.length || !Array.isArray(d.typed)) return null; w = wordAt(k, d.typed);
    l.forEach(function (q) { var x = [q[2], q[3], fillSum(q, w)], s = x.join(); if (!had[s] && out.length < 5000) { had[s] = 1; out.push(x); } }); return out;
  }
  function refilled(k, g, built) {
    var B = built && Array.isArray(built.fills) ? built.fills : null, F = P.formula, w, out = [], fa = []; if (!B || !k || k.ov || !Array.isArray(k.fm) || !F || !F.wide) return null; w = wordAt(k, g);
    k.fm.forEach(function (q) { if (q[3] || !F.wide(q[2])) return; for (var i = 0; i < B.length; i++) { var b = [q[0], q[1], B[i][0], B[i][1]]; if (fillSum(b, w) === B[i][2]) { out.push(b); if (F.before(q[2])) fa.push([q[0], q[1]]); return; } } }); return out.length ? { ov: out.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), fa: fa } : null;
  }
  // whether two formulas are the same but for the rows they stand in and read, so a row put in over them changes neither (step MN1)
  function sameFormula(a, b) { var f = function (t) { return String(t).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1#"); }; return !!a && !!b && f(a) === f(b); }
  function headFirst(rows) {
    var full = function (r) { return r.filter(function (t) { return String(t == null ? "" : t).trim(); }).length; };
    return full(rows[0] || []) < 2 && rows.some(function (r, i) { return i && full(r) > 1; }) ? -1 : 0;
  }
  function headRow(was, at, rows) {
    var low = function (t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase(); }, full = function (r) { return r.filter(function (t) { return low(t); }).length; }, L = Object.create(null), n = 0, i, k, best, most, top;
    at = Math.min(Math.max(0, at | 0), Math.max(0, rows.length - 1)); (was || []).forEach(function (t) { t = low(t); if (t && !L[t]) { L[t] = 1; n++; } }); if (!n || !rows.length) return at;
    var same = function (r) { var had = Object.create(null), k = 0; r.forEach(function (t) { t = low(t); if (L[t] && !had[t]) { had[t] = 1; k++; } }); return k; };
    best = at; most = same(rows[at]); for (i = 0, k = Math.min(rows.length, at + 25); i < k; i++) { var q = i === at ? 0 : same(rows[i]); if (q > most && q * 2 >= n) { best = i; most = q; } }
    if (best > at) for (top = full(rows[best]), i = at; i < best; i++) if (full(rows[i]) >= top) return i; return best;
  }
  function headless(rows, h, o) {
    var used = Object.create(null), out = [], H = rows[h] || [], word = o.word || "Column", w = H.length;
    var bare = function (c) { return !String(H[c] == null ? "" : H[c]).trim(); }, c, k, n; for (c = 0; c < w; c++) if (!bare(c)) used[String(H[c]).trim().toLowerCase()] = 1;
    for (c = 0; c < w; c++) { k = bare(c) && o.known ? o.known(c) : ""; if (k) used[k.toLowerCase()] = 1; }
    for (c = 0; c < w; c++) {
      if (!bare(c) || (o.known && o.known(c))) continue; if (!o.holds(c)) { out.push({ c: c, out: true }); continue; }
      n = c; do { k = word + " " + P.formula.colAZ(n++); } while (used[k.toLowerCase()]); used[k.toLowerCase()] = 1; out.push({ c: c, name: k });
    } return out;
  }
  function editsKept(old, now, e) {
    var src = (old && old.source) || {}, had = src.edits || {}, n = function (v) { return +v || 0; }, out = { cells: n(had.cells) + n(e.cells), rows: n(had.rows) + n(e.rows), cols: n(had.cols) + n(e.cols) }, by = {}, was = {}, L = now.labels || {}, at = {};
    if (n(had.cells) && !had.by) return out;      // cells were changed before their columns were counted: no count rather than a wrong one
    Object.keys((old && old.labels) || {}).forEach(function (k) { was[old.labels[k]] = k; }); (e.at || []).forEach(function (x) { at[x[1]] = x; });
    now.cols.forEach(function (k) { var x = at[L[k]] || [L[k], L[k], 0], v = n((had.by || {})[was[x[0]]]) + x[2]; if (v) by[k] = v; });
    if (out.cells) out.by = by; return out;
  }
  function editsSaid(e) {
    var bits = [], n = function (v) { return v.toLocaleString("en-US"); }, put = function (v, one, many) { if (v > 0) bits.push(v === 1 ? one : n(v) + many); };
    e = e || {}; var o = e.out || {}, i = e.in || {};
    put(+e.cells || 0, "1 cell changed", " cells changed"); put(+o.rows || 0, "1 row deleted", " rows deleted"); put(+i.rows || 0, "1 row added", " rows added");
    put(+o.cols || 0, "1 column deleted", " columns deleted"); put(+i.cols || 0, "1 column added", " columns added");
    if (!bits.length) return ["Nothing was changed."];
    var out = []; bits.forEach(function (b, k) { if (k) out.push(", "); out.push(b); }); out.push(".");
    return out;
  }
  // how many changes a record says were made by hand since its newest file was loaded (`source.edits`: the three counts added up
  // save after save; a record kept before has none and reads as never edited)
  function edited(d) { var e = d && d.source && d.source.edits; return e ? Math.max(0, Math.floor((+e.cells || 0) + (+e.rows || 0) + (+e.cols || 0))) : 0; }
  // a newer file for a source edited by hand (the owner: "Replace: your 12 edits are lost" or "Keep mine: the new file is set aside")
  var KEEP_MINE = "Keep mine: the new file is set aside";
  function replaceSaid(n) { return n === 1 ? "Replace: your 1 change stays in Earlier versions" : "Replace: your " + Math.max(0, n).toLocaleString("en-US") + " changes stay in Earlier versions"; }
  function editedSaid(n) { return n > 0 ? "Edited by hand: " + (n === 1 ? "1 change" : n.toLocaleString("en-US") + " changes") + " since the file was loaded." : ""; }
  // ---- a dashboard only reads (step DA3g): a drawn dashboard's own columns and links become its source's
  function rekey(v, keys) {
    var pre = Object.keys(keys || {}).filter(function (k) { return /_$/.test(k); });
    function one(t) { if (Object.prototype.hasOwnProperty.call(keys, t)) return keys[t]; for (var i = 0; i < pre.length; i++) if (t.indexOf(pre[i]) === 0) return keys[pre[i]] + t.slice(pre[i].length); return t; }
    function walk(x) {
      if (typeof x === "string") return one(x); if (Array.isArray(x)) return x.map(walk); if (!x || typeof x !== "object") return x;
      var o = {}; Object.keys(x).forEach(function (k) { o[one(k)] = walk(x[k]); }); return o;
    }
    return pre.length || Object.keys(keys || {}).length ? walk(v) : v;
  }
  function adopt(base, own) {
    base = base || {}; own = own || {};
    var mine = (Array.isArray(own.calc) ? own.calc : []).filter(function (c) { return c && c.id && c.name; }), theirs = (Array.isArray(own.links) ? own.links : []).filter(function (l) { return l && l.id; });
    if (!mine.length && !theirs.length && own.calc == null && own.calcN == null && own.links == null) return { base: base, own: own, keys: {}, moved: false };
    var copy = function (x) { return JSON.parse(JSON.stringify(x)); }, has = function (l, id) { return l.some(function (x) { return x && x.id === id; }); };
    var def = function (c) { var o = {}; Object.keys(c).sort().forEach(function (k) { if (k !== "id" && k !== "name") o[k] = c[k]; }); return JSON.stringify(o); }, key = ownKey;
    var calc = copy(Array.isArray(base.calc) ? base.calc : []), links = copy(Array.isArray(base.links) ? base.links : []), keys = {}, title = text(own.title, 60);
    // a new id stands after every id of both, so no id of the dashboard's is taken by another of its columns
    var n = Math.max(0, Math.floor(+base.calcN || 0), Math.floor(+own.calcN || 0)); calc.concat(mine).forEach(function (c) { var m = /^c(\d+)$/.exec(String(c && c.id)); if (m) n = Math.max(n, +m[1]); });
    var named = function (c) { return text(c.name + (title ? " (" + title + ")" : " (2)"), 100); };
    mine.forEach(function (c) {
      // the same column: the same definition under its name, or under the name it was adopted by before
      var twin = calc.filter(function (b) { return b && def(b) === def(c) && (b.name === c.name || b.name === named(c)); })[0], was = key(c); c = copy(c);
      if (twin) c = twin;
      else {
        if (calc.some(function (b) { return b && String(b.name).toLowerCase() === String(c.name).toLowerCase(); })) c.name = named(c);
        if (has(calc, c.id)) c.id = "c" + (++n);
        calc.push(c);
      }
      if (key(c) !== was) keys[was] = key(c);
    });
    theirs.forEach(function (l) {
      var twin = links.filter(function (b) { return b && b.to === l.to && b.a === l.a && b.b === l.b; })[0], was = l.id; l = copy(l);
      if (twin) l = twin; else { while (has(links, l.id)) l.id += "b"; links.push(l); }
      if (l.id !== was) keys["j" + was + "_"] = "j" + l.id + "_";
    });
    var b2 = {}, o2 = {}, k; for (k in base) if (Object.prototype.hasOwnProperty.call(base, k)) b2[k] = base[k];
    for (k in own) if (Object.prototype.hasOwnProperty.call(own, k) && k !== "calc" && k !== "calcN" && k !== "links") o2[k] = own[k];
    if (calc.length || base.calc) b2.calc = calc; if (n || base.calcN != null) b2.calcN = n; if (links.length || base.links) b2.links = links;
    ["filters", "charts", "tpl"].forEach(function (x) { if (o2[x] != null) o2[x] = rekey(o2[x], keys); });
    return { base: b2, own: o2, keys: keys, moved: true };
  }
  // ---- link by header; rename a column (step DA3h)
  function tidy(v) { return String(v == null ? "" : v).replace(/[\u00ad\u200b-\u200f\u2060-\u2064\ufeff]/g, "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60); }
  function header(v) { return String(v == null ? "" : v).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, ""); }
  function names(d) {
    var out = {}, v = d && d.names, k, n = 0; if (!v || typeof v !== "object") return out;
    for (k in v) if (Object.prototype.hasOwnProperty.call(v, k) && /^(month|[dm]\d{1,4})$/.test(k) && v[k] && n < 200) { var f = tidy(v[k].from), t = tidy(v[k].to); if (f && t) { out[k] = { from: f, to: t }; n++; } }
    return out;
  }
  // a name a reader gives a column, as it is kept, and why it cannot be given (the window Rename a column, a heading's name typed in place: step OE1). `cols`: [{ key, label }] as they are named now
  function naming(cols, key, raw) {
    var t = tidy(raw), h = header(t), hit = t && cols.filter(function (c) { return c.key !== key && header(c.label) === h; })[0];
    return { t: t, why: !t || /^=/.test(t) ? "Give the column a name." : hit ? "This data source already has a column " + hit.label + "." : "" };
  }
  // a rename holds while its column still carries the header it was given for (never another column that came to stand under its key)
  function nameHolds(d, n, k) { return Object.prototype.hasOwnProperty.call(d.labels || {}, k) && (!Array.isArray(d.cols) || d.cols.indexOf(k) >= 0) && header(tidy(d.labels[k])) === header(n[k].from); }
  function renamed(d) {
    if (!d || !d.labels) return d;
    var n = names(d), ks = Object.keys(n).filter(function (k) { return nameHolds(d, n, k); }), out = {}, k; if (!ks.length) return d;
    for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) out[k] = d[k];
    out.labels = {}; for (k in d.labels) out.labels[k] = d.labels[k];
    // `filed`: what the file calls a renamed column, for the rules that read off its heading what its figures are (a per cent, money: PORTAL.kpiHost `saysOf`; step OE1)
    out.filed = {}; ks.forEach(function (x) { out.filed[x] = String(d.labels[x]); out.labels[x] = n[x].to; });
    return out;
  }
  function heads(id, title, d) {
    d = renamed(d) || {}; var sums = Array.isArray(d.sums) ? d.sums : [], dims = d.dims || {}, labels = d.labels || {};
    return { id: String(id), title: text(title, 120), cols: (Array.isArray(d.cols) ? d.cols : []).map(function (k) { return { key: String(k), label: labels[k] == null ? String(k) : String(labels[k]), kind: d.month && k === d.month ? "month" : sums.indexOf(k) >= 0 ? "sum" : dims[k] ? "dim" : "off" }; }) };
  }
  function linkable(mine, others) {
    var prep = function (x) { return (x && Array.isArray(x.cols) ? x.cols : []).map(function (c) { c = c || {}; return { key: String(c.key), label: tidy(c.label), kind: c.kind, h: header(c.label) }; }).filter(function (c) { return c.h; }); };
    var me = prep(mine), offers = [];
    (Array.isArray(others) ? others : []).forEach(function (o) {
      if (!o || (mine && o.id === mine.id)) return;
      var by = Object.create(null), on = [];
      prep(o).forEach(function (c) { if (!by[c.h]) by[c.h] = c; });
      me.forEach(function (a) { var b = by[a.h]; if (b && a.kind === "dim" && b.kind === "dim") on.push({ a: a.key, b: b.key, label: a.label, as: [a.label, b.label] }); });
      if (on.length) offers.push({ id: String(o.id), title: text(o.title, 120), on: on });
    });
    return { offers: offers };
  }
  // ---- Add a column made plain (step DA4j): where its window opens, in what order it offers, and the values of its example line
  function nice(x) { if (!(x > 0)) return 0; var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
  function columnStart(d, facts) {
    d = d || {}; var dims = d.dims && typeof d.dims === "object" ? d.dims : {}, sums = Array.isArray(d.sums) ? d.sums : [], avg = Array.isArray(d.avg) ? d.avg : [], labels = d.labels || {};
    var cols = Array.isArray(d.cols) ? d.cols : [], F = facts && typeof facts === "object" ? facts : {}, rows = Array.isArray(d.rows) ? d.rows.length : 0;
    var lab = function (k) { return text(labels[k] == null ? k : labels[k], 120); };
    var order = cols.filter(function (k) { return Object.prototype.hasOwnProperty.call(dims, k); }); Object.keys(dims).forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    var info = order.map(function (k, i) {
      var f = F[k], n = f ? f.distinct : Array.isArray(dims[k]) ? dims[k].length : 0, given = f ? f.given : rows;
      var key = P.profile.id({ distinct: n, given: given, unique: !!(f && f.unique) });      // the profile's one rule of a column that names its rows (step DC2)
      return { k: k, i: i, n: n, rank: key ? 2 : n < 2 ? 1 : 0 };
    }).sort(function (x, y) { return x.rank - y.rank || x.n - y.n || x.i - y.i; });
    var group = info.map(function (x) { return x.k; }), figs = cols.filter(function (k) { return sums.indexOf(k) >= 0; }); sums.forEach(function (k) { if (figs.indexOf(k) < 0) figs.push(k); });
    var band = figs.filter(function (k) { return avg.indexOf(k) < 0; })[0] || figs[0] || "", eg = { group: null, band: null };
    if (group.length) {
      var g = group[0], f0 = F[g], two = (f0 && Array.isArray(f0.top) ? f0.top.map(function (t) { return t.name; }) : []).concat(Array.isArray(dims[g]) ? dims[g] : []).map(function (v) { return text(v, 60); }).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
      eg.group = { key: g, label: lab(g), a: two[0] || "", b: two[1] || "" };
    }
    if (band) {
      var fb = F[band], lo = 0, hi = 0;
      if (fb && isFinite(fb.min) && isFinite(fb.max) && fb.max > fb.min && fb.max > 0) {
        var from = fb.min > 0 ? fb.min : 0, span = fb.max - from, step = nice(span / 4); lo = Math.round((from + span / 4) / step) * step; hi = Math.round((from + span / 2) / step) * step;
        if (hi <= lo) hi = lo + step; lo = +lo.toPrecision(12); hi = +hi.toPrecision(12); if (!(lo > fb.min && hi < fb.max && lo > 0)) { lo = 0; hi = 0; }
      }
      eg.band = { key: band, label: lab(band), lo: lo, hi: hi };
    }
    return { group: group, band: band, eg: eg };
  }
  // ---- a source by itself (step DA3d1): brought in through New data source, it has no dashboard of its own. The one mark is on its
  // entry in the list of pages (`alone: true`); an entry kept before has none and reads as before. `titled` names a dashboard made from a
  // source after it: its name, else "<name> 2", "<name> 3" ... the first no dashboard has (capitals folded, 60 letters at most)
  function alone(p) { return !!p && p.alone === true; }
  function titled(name, taken) {
    var base = text(name, 60) || "Dashboard", has = {}, t = base, n = 1; (Array.isArray(taken) ? taken : []).forEach(function (x) { has[String(x).toLowerCase()] = 1; });
    while (has[t.toLowerCase()]) { n++; t = base.slice(0, 59 - String(n).length) + " " + n; }
    return t;
  }
  // ---- a dashboard asked of a data source (step DA3d3, the owner's D-19: "Data first, strict"): what the window Make a dashboard
  // shows of a source that exists, as the reader's notes of a file are shaped (`rows`, `month`, `sums`, `dims`, `cols`), from the
  // source's table alone (derived: the reader's own columns stand after the file's). A column says its key, its name, what it is, up
  // to three of its values, whether it is the reader's own (`own`) and, a grouping, whether it starts as a filter (the source's
  // `filters`; none kept: every grouping). `filters(d, off)`: the groupings of the file that stay filters once the names in `off`
  // are switched off (a grouping of one's own is always one: `derive`'s rule)
  function asked(d) {
    d = d || {}; var cols = Array.isArray(d.cols) && d.labels ? colsOf(d) : [], rows = Array.isArray(d.rows) ? d.rows : [], on = Array.isArray(d.filters) ? d.filters : null, dims = d.dims || {};
    var out = cols.map(function (c, i) {
      var seen = [], has = {}, j, v, names = c.kind === "dim" ? (Array.isArray(dims[c.key]) ? dims[c.key] : []) : null;
      for (j = 0; j < rows.length && j < 200 && seen.length < 3; j++) { v = rows[j][i]; if (names) v = names[v]; v = text(v, 40); if (v && !has[v]) { has[v] = 1; seen.push(v); } }
      var o = { key: c.key, label: c.label, kind: c.kind, auto: c.kind, sample: seen, note: "" };
      if (c.own) o.own = true; if (c.kind === "dim") o.filter = !on || on.indexOf(c.key) >= 0;
      return o;
    });
    var named = function (k) { return out.filter(function (c) { return c.kind === k || (k === "sum" && c.kind === "avg"); }).map(function (c) { return c.label; }); };
    return { rows: rowsOf(d), month: named("month")[0] || "", sums: named("sum"), dims: named("dim"), cols: out };
  }
  function filters(d, off) {
    var no = {}; (Array.isArray(off) ? off : []).forEach(function (k) { no[String(k)] = 1; });
    return asked(d).cols.filter(function (c) { var n = (d && d.dims || {})[c.key]; return c.kind === "dim" && !c.own && !no[c.key] && !(Array.isArray(n) && n.length && n.every(function (x) { return x === "Not given"; })); }).map(function (c) { return c.key; });
  }
  // ---- the Data Factory on the home (step DA3b1)
  function tiles(list, keep) {
    var mine = [], older = []; keep = keep || {};
    (Array.isArray(list) ? list : []).forEach(function (r) {
      if (!r || !idOf(r.route)) return;
      var hl = healthOf(r.health);      // its health in its line where checks are kept (step DA5b): the words of PORTAL.datarules.head
      (r.older ? older : mine).push({ id: String(r.id), name: text(r.name, 80), meta: text(r.meta, 400), watch: text(r.watch, 200), health: hl && P.datarules ? (r.healthAt ? text(r.healthAt, 60) + ": " : "") + P.datarules.head(hl) : "", found: !!(hl && hl.found), route: String(r.route), older: !!r.older, file: text(r.file, 200), drawn: Math.max(0, Math.floor(+r.drawn || 0)), alone: !!r.alone });
      if (Array.isArray(r.tabNames) && r.tabNames.length) (r.older ? older : mine)[(r.older ? older : mine).length - 1].tabs = r.tabNames.map(function (n) { return text(n, 60); });      // its tabs' names, where it has several (step MS1a): the search finds a source by a tab's name
    });
    var days = Math.max(0, Math.floor(+keep.days || 0)), max = Math.max(0, Math.floor(+keep.max || 0));
    return [{ id: "mine", name: "Your figures", line: mine.length ? mine.length + (mine.length === 1 ? " source" : " sources") + ", kept in this browser only" : "", tiles: mine },      // the line the window Your data sources had (step DA3b3)
      { id: "older", name: "Older sources", line: days && max ? "Not used for " + days + " days: kept whole and not counted among the " + max + ". Nothing is removed unless you remove it." : "", tiles: older }].filter(function (g) { return g.tiles.length; });
  }
  function menu(t, can) {
    var m = [{ id: "open", name: "Open" }]; if (!t || !can) return m;
    m.push({ id: "copy", name: "Copy\u2026" });      // step DA4i (the owner, D-17): a copy of the source, standing on its own
    m.push({ id: "versions", name: "Earlier versions" });      // step VS1
    if (t.older) m.push({ id: "back", name: "Bring back" });
    // to Recently deleted, where it waits thirty days, one that is a dashboard's own too (step VS1): said with its Undo, so nothing is asked twice
    m.push({ id: "remove", name: "Remove", title: "Moves the source" + (t.older && !t.alone ? " and its dashboard" : t.drawn === 1 ? " and the dashboard drawn from it" : t.drawn ? " and the " + t.drawn + " dashboards drawn from it" : "") + " to Recently deleted, for 30 days" });
    return m;
  }
  function find(list, q) {
    var words = String(q || "").toLowerCase().split(/\s+/).filter(function (w) { return w; });
    return (Array.isArray(list) ? list : []).filter(function (t) { var hay = (t.name + " " + t.file + " " + (t.tabs || []).join(" ")).toLowerCase(); return !words.some(function (w) { return hay.indexOf(w) < 0; }); });
  }
  // ---- Download a data source (step DA4g1; the owner, 20 December 2026: "with values, or as a template with example 3 rows' values")
  // A spreadsheet file's cells, values in, values out: { head: [names], rows: [[cells]], said: { rows, all, cols } }, written by the app's
  // one writer (PORTAL.sheet). "With its values" (`o.template` false): the table the page shows (`o.table`, else `derive(d)`: renamed,
  // the reader's own columns after the file's), the rows `o.rows` (indexes in the page's order; none: every row), a grouping by its name,
  // a figure as a number, a month as kept ("2026-03", as the lines window writes it), an empty cell empty; `o.cols` (step DA4e1) the
  // keys of the columns the page shows in its order (left out: every column, in the table's); `o.at(c)` hands column c's
  // values once (the grid's PORTAL.grid.column), else they are read from the table. "As a template": the kept record's own columns in
  // the file's order under the file's own names (`labels`, never a rename, so the rename holds when the file comes back), no column of
  // the reader's own, the file's first three rows (fewer where it has fewer). `o.from`, `o.to` make only that slice of the rows, so a
  // large file is made in slices with the screen given its turn between them; `said` counts the whole. No row is copied or changed.
  // "With its formulas" (step DA4g2, `o.sheet`: a handmade sheet of PORTAL.cells, read only through its readers): the sheet's first row
  // the head (what it shows), every other row as it stands; a cell with a formula the file can carry `{ f, v }` (`d` where it answers a day: the file writes it as one, step SV1; the file's formula,
  // PORTAL.formula.out, and its result as the sheet works it out), one it cannot its result alone (counted: `said.results`; one that names another tab in words, an INDIRECT, too: the file may not hold it), every
  // other cell its value (a figure a number, as above; `signed` one with a sign or an hour; a typed day `{ v, d }`, `d` 2 with its hour, 3 a month, 4 and 5 a month in figures: 2026-01, 2026-1); `widths` each column's own width in inches (0: as it comes); `from`/`to` a
  // slice of the rows under the head. The total row, a look kept beside the rows, is its last.
  var PLAIN = /^[-+]?(?:(?:0|[1-9][0-9]*)(?:\.[0-9]*)?|\.[0-9]+)$/;
  // a figure the page counts goes as that figure (step OUT): as words only where a spreadsheet would lose digits of it, a whole part of more than 15 digits; never for its decimals nor for the noughts before them
  // (0.333333333333333; the 0.604166666666667 behind 14:30). A long number that names a thing (a card, an account) is no figure for the page either (`tnum`), so it stays its words
  function wholeKept(x) { return !!x && Math.abs(x.v) < 1e15; }
  var DAYCOLS = new WeakMap();
  // a cell typed as money, a per cent, with its thousands or an hour goes as that figure in that form, so the file's own formulas count it as this sheet does (step IN2); null: none of them
  function signed(w) {
    var R = P.cells.rules, x = R.tnum(w), S = P.SIGNS || {}, z, d; if (!x) { d = R.tdate(w); return !d || d.day || !d.time ? null : { v: d.v, nf: { k: "dur" } }; }
    if (!(x.pre || x.suf || x.pct || x.grp) || !wholeKept(x)) return null; if (x.pct) return { v: x.v, nf: { k: "pct", d: x.d } };
    z = (x.pre || x.suf).trim(); if (z) z = Object.keys(S).filter(function (k) { return String(S[k]).trim() === z; })[0] || (/^[A-Z]{3}$/.test(z) ? z : ""); return { v: x.v, nf: z ? { k: "cur", cur: z, d: x.d } : { k: "num", d: x.d } };
  }
  // which typed words of a table go to a spreadsheet file as days, so a formula over them says there what it says here (point D110; steps FN2 and DY1): one rule for a data source's sheet and a table of a page.
  // `q`: { n rows, m columns, from the first row of the data, raw(r, c) what is typed ("=..." a formula), text(r, c) whether its form is Text, res(r, c) a formula's { v, t } or null (a file's own: undefined, with its words in `was(r, c)`),
  //   lies(r, c) what an answer lays there, kept: an object of the caller's its answers are kept in }
  // -> { of(t) words that are a day anywhere: { v, d } (`d` 1 a day, 2 with its hour, 3 a month, 4 and 5 a month in figures, 2026-01 and 2026-1), cell(t, c) those of a typed cell of column c, else null, alive(text, all) whether a
  //   formula goes out alive }. In a column that holds a figure too days stay words, as the app reads them there; a quarter stays its words
  function fileDays(q) {
    var DC = q.kept || {}, F = P.formula, tnum = P.cells.rules.tnum, some = function (k, fn) { return DC[k] !== undefined ? DC[k] : (DC[k] = fn()); }, each = function (c, fn) { for (var r = q.from, t; r < q.n; r++) { t = q.raw(r, c); if (t && !q.text(r, c) && fn(t, r)) return true; } return false; }, is = function (t) { return !/^=./.test(t) && /\d/.test(t) && !tnum(t) ? F.dayOf(t) : null; };
    var of = function (t) { var y = typeof t === "string" && /\d/.test(t) ? F.dayOf(t) : null, m; if (!y || y.q) return null; m = /^\s*\d{4}-(\d{1,2})\s*$/.exec(t); return { v: y.v, d: y.m ? (m ? (m[1].length > 1 ? 4 : 5) : 3) : y.v % 1 ? 2 : 1 }; };
    // words that may be a part's number too (`PORTAL.formula.looks`: 1-2-26) and are one day written two ways in the columns `L`: alike there, not here, where they are compared by their letters
    var loose = function (c) { return c < q.m ? some("l" + c, function () { var o = {}; each(c, function (t) { t = String(t).trim().toLowerCase(); if (!F.looks(t)) return false; var y = is(t); if (y) { o[y.v] = o[y.v] === undefined || o[y.v] === t ? t : 1; } return false; }); return o; }) : {}; };
    var twoWays = function (L) { var o = {}; return L.some(function (c) { var l = loose(c); return Object.keys(l).some(function (v) { if (l[v] === 1 || (o[v] !== undefined && o[v] !== l[v])) return true; o[v] = l[v]; return false; }); }); };
    var dayCol = function (c) { return c < q.m && some(c, function () {
      var any = false; return !each(c, function (t, r) { var x, y; if (/^=./.test(t)) { x = q.res(r, c); return x ? typeof x.v === "number" && !F.day(x.t) : !!tnum(String(q.was(r, c) || "")); } if (tnum(String(t))) return true; if (!any) { y = is(t); any = !!y && !y.q; } return false; }) && any; }); };
    var dayIn = function (c) { return dayCol(c) || (c < q.m && some("d" + c, function () { for (var r = q.from, x, t; r < q.n; r++) { t = q.raw(r, c); x = /^=./.test(t) ? q.res(r, c) : t === "" ? q.lies(r, c) : null; if (x && typeof x.v === "string" && of(x.v)) return true; } return false; })); };      // (step FN2) a formula's own day, or one that an answer lays there
    var mixCol = function (c) { return c < q.m && !dayCol(c) && some("m" + c, function () { return each(c, function (t) { var y = is(t); return !!y && !y.q; }); }); };
    var wordCol = function (c) { return c < q.m && some("w" + c, function () { return each(c, function (t, r) { if (/^=./.test(t)) { t = (q.res(r, c) || {}).v; if (typeof t !== "string") return false; } var y = is(t); return !!y && !!y.q; }); }); };
    var typed1 = function (k, is1) { return function (c) { return c < q.m && some(k + c, function () { return each(c, function (t, r) { if (/^=./.test(t)) t = (q.res(r, c) || {}).v; return typeof t === "string" && is1(t); }); }); }; }, hourCol = typed1("h", F.hour), code1 = typed1("c", F.code), part1 = typed1("p", F.part), codeCol = function (c) { return code1(c) && part1(c); };      // (step FM2) a column of hours goes as its words, which another program adds up as nothing; one that holds a code beside part numbers
    return { of: of, cell: function (t, c) { var y = of(t); return y && dayCol(c) ? y : null; }, alive: function (text, all) { return !F.dayed || F.dayed(text, dayIn, mixCol, all, wordCol, twoWays, hourCol, codeCol); } };
  }
  function sheetOut(o) {
    var X = P.cells, out = P.formula.out, s = o.sheet, m = X.cols(s), n = Math.max(0, X.rows(s) - 1), from = Math.max(0, Math.floor(+o.from || 0)), to = Math.min(n, o.to == null ? n : Math.floor(+o.to || 0));
    var B = X.body(s, 1), at = { n: n + 1, a: B[0], z: B[1], total: X.values(s).total, fig: function (c) { return c < m && isFinite(parseFloat(X.shows(s, 0, c))) && !isNaN(+X.shows(s, 0, c)); } };
    // which typed words go as days: the one rule of every table that goes to a spreadsheet (`fileDays`), looked through once a sheet
    var kept = DAYCOLS.get(s), DAY; if (!kept) DAYCOLS.set(s, kept = {});
    DAY = fileDays({ n: n + 1, m: m, from: 1, kept: kept, raw: function (r, c) { return X.raw(s, r, c); }, text: function (r, c) { return (X.cell(s, r, c).nf || {}).k === "text"; }, res: function (r, c) { return X.result(s, r, c); }, was: function (r, c) { return X.cell(s, r, c).t; }, lies: function (r, c) { return X.lies(s, r, c); } });
    var asDay = DAY.of;
    var results = 0, c, j, v, x, f, rows = new Array(Math.max(0, to - from)), head = [], widths = [], gone = !!X.outs && X.outs(s);      // rows out of sight here show in the file: a SUBTOTAL would be another figure there, so it goes as its result (step GR1)
    // the form a cell wears, its own or its column's, goes with its figure, a formula's too (F306): money, a per cent, thousands apart, an hour; the first row is written as words
    var put = function (r, c) {
      var y = bare(r, c), v = y && typeof y === "object" ? y.v : y, nf = r && typeof v === "number" && !y.d ? X.cell(s, r, c).nf : null; if (!nf || !/^(cur|pct|acc|num|dur)$/.test(nf.k)) return y;
      if (y.nf || nf.d == null) { var x = P.cells.rules.tfig({ t: String(X.shows(s, r, c)), nf: nf }); if (y.nf && !x) return y; nf = P.cells.rules.nfShown(nf, x); }      // as many decimals as its cell shows; "25%" typed under Money goes as money, as it shows here, "14:30", no figure under it, as the hour it is
      return y && typeof y === "object" ? Object.assign({}, y, { nf: nf }) : { v: v, nf: nf };
    };
    var foot1 = X.values(s).total && X.footText ? n : -1, adds = X.adds ? X.adds(s) : { rows: [], has: function () { return false; } };
    // (step R-Twice) a row that adds up those over it by its formulas alone says so too, by the word every reader of a file knows, so the file brought in again counts it as little as this sheet does
    var worded = function (x) { var i = x.indexOf(""); if (i >= 0 && !x.some(function (q) { return typeof q === "string" && q; })) x[i] = "Total"; };
    var bare = function (r, c) {
      var y, t = X.raw(s, r, c), ft = r === foot1 ? X.footText(s, c) : "", q = /^=./.test(t) ? X.result(s, r, c) : null;
      if (q) { var ar = P.formula.byCells(X.cell(s, r, c), q.box, q.v && q.v.e) ? q.box || [1, 1] : null; f = X.sumsUnits(s, t) || (gone && /\b(SUBTOTAL|AGGREGATE)\s*\(/i.test(t)) || q.far || ft === null || !DAY.alive(t, P.formula.newly(X.cell(s, r, c))) ? null : out(ft || t, ar ? Object.assign({ cells: 1 }, at) : at); y = asDay(typeof q.v === "number" ? q.t : q.v); if (y && typeof q.v === "number") y.v = q.v;
        // (step FN2) a formula that works out several cells says so, with how many it fills; one that is an error here for a reason another program does not have (an answer over 1E15, too many cells) goes as that error, never as a formula that says a figure there (F640)
        if (q.v && q.v.why && P.formula.byWhy(q.v)) f = null; if (f !== null) return Object.assign(y ? { f: f, v: y.v, d: y.d } : { f: f, v: q.v }, ar ? { ar: ar } : null); results++; if (q.v && q.v.why && P.formula.byWhy(q.v)) return { v: q.v }; return y || (typeof q.v === "number" ? q.v : q.t); }
      if (/^=./.test(t) && X.cell(s, r, c).ff) { results++; t = X.cell(s, r, c).t; }      // a formula the app does not work out (its figure is the file's, step MS1b) goes as that figure, counted as the others written as their results
      if (t === "" && (q = X.lies(s, r, c))) { y = asDay(typeof q.v === "number" ? q.t : q.v); if (y && typeof q.v === "number") y.v = q.v; return y || (q.v && typeof q.v === "object" ? { v: q.v } : q.v === null ? 0 : q.v); }      // a cell an answer lies over: its figure as it shows
      if (t === "" || t == null) return ""; if (r && /\d[eE]/.test(t) && isFinite(+t) && (X.cell(s, r, c).t !== t || (String(+t) === t && String(X.shows(s, r, c)) !== t))) return +t;      // a figure typed with its power of ten (1e3, 1e15), or kept so because it is so small (1.23e-16), goes as the figure it is in its column (point F506)
      var nf = (X.cell(s, r, c).nf || {}).k, w = String(t).trim(); if (r && nf !== "text" && !PLAIN.test(w) && (y = DAY.cell(w, c) || (o.days && o.days[c] ? DAY.of(w) : null))) return y; if (r && o.figs && o.figs[c] && PLAIN.test(w)) return +w; if (r && nf !== "text" && !PLAIN.test(w) && (v = signed(w))) return v;
      return nf !== "text" && (PLAIN.test(w) ? wholeKept(P.cells.rules.tnum(w)) : nf === "sci" && w && isFinite(+w)) ? +w : String(t);      // digits written as words keep their noughts (step TE3b); so do digits no figure is written with ("00012", "12E4", a whole number of more than 15 digits: step SV1)
    };
    // (step OUT) `o.days`, `o.figs`: the columns the record reads as days, and those of the reader's own that hold figures, by their place: such a cell goes as the day or the figure it is also where its column holds
    // the other kind too, or its figure has more digits than a number that names things. Handed in for values alone: what a formula beside it reads stays the rule of `fileDays`
    // `values` (step WB1): the cells as they stand, a formula its result; `rows`, `cols` which of them, by the sheet's own numbers (every one without them)
    if (o.values) {
      var R = o.rows || Array.from({ length: n + 1 }, function (q, i) { return i; }), K = o.cols || Array.from({ length: m }, function (q, i) { return i; }); to = Math.min(R.length - 1, o.to == null ? Infinity : Math.floor(+o.to || 0));
      // a day as a day, money and per cents in their form (step IN2); an error and a yes or no by their words, as the page writes them, never an empty cell (step OUT)
      var one = function (r, c) { var y = put(r, c), v = y && typeof y === "object" ? y.v : y; if (v && typeof v === "object") return String(v.e); if (typeof v === "boolean") return v ? "TRUE" : "FALSE"; return y && y.f != null ? (y.d ? { v: y.v, d: y.d } : y.nf ? { v: y.v, nf: y.nf } : y.v) : y; };
      var L = R.slice(from + 1, to + 1).map(function (r) { return K.map(function (c) { return one(r, c); }); }), z = L[L.length - 1];
      if (z && X.values(s).total && R[to] === X.rows(s) - 1 && !z.some(function (q) { return typeof q === "string" && q; }) && z.indexOf("") >= 0) z[z.indexOf("")] = "Total";      // the app's own total row says so, as below
      if (adds.rows.length) L.forEach(function (x, i) { if (adds.has(R[from + 1 + i])) worded(x); });
      return { head: K.map(function (c) { var h = one(R[0], c); return String(h && typeof h === "object" ? X.shows(s, R[0], c) : h); }), rows: L, said: { rows: R.length - 1, all: n, cols: K.length } };
    }
    if (from === 0) for (c = 0; c < m; c++) { v = put(0, c); if (v && typeof v === "object") { results++; v = X.shows(s, 0, c); } head.push(String(v)); widths.push(X.width(s, c)); }      // the head is written as words
    for (j = from; j < to; j++) { x = new Array(m); for (c = 0; c < m; c++) x[c] = put(j + 1, c); if (adds.rows.length && adds.has(j + 1)) worded(x); rows[j - from] = x; }
    // the total row says "Total" in its first empty cell, as the sheet hints it there: every reader of a file knows such a row by that word, so the file brought in again never counts it (step SV1)
    if (to === n && to > from && X.values(s).total && !rows[to - from - 1].some(function (t) { return typeof t === "string" && t; }) && (c = rows[to - from - 1].indexOf("")) >= 0) rows[to - from - 1][c] = "Total";
    return { head: head, rows: rows, widths: widths, said: { rows: n, all: n, cols: m, results: results } };
  }
  // the columns of a record that wear a tick, by their keys (`d.sheet.tb.dv`, by the heading of the kept words)
  function ticked(d) {
    var dv = d && d.sheet && d.sheet.tb && d.sheet.tb.dv, t = d && d.typed; if (!Array.isArray(dv) || !Array.isArray(t) || !t.length) return []; var heads = labelled(t[headAt(d)] || []);
    return dv.filter(function (q) { return q && q.k === "tick"; }).map(function (q) { return (d.cols || []).filter(function (k) { return (d.labels || {})[k] === heads[q.c]; })[0]; }).filter(Boolean);
  }
  // a source ticked before every yes was one (step MN1b): its record says yes, YES and TRUE as three; read again they are one here too, as a save makes them. -> whether something changed. Never in place: the rows are
  // another list, so the store, which writes a list it knows only once, writes them with their names at the next save, a look's too
  function tickOnes(d) {
    var R = P.cells && P.cells.rules, any = false; if (!R || !R.ttick || !d || !loaded(d) || !Array.isArray(d.rows)) return false;
    ticked(d).forEach(function (k) {
      var names = (d.dims || {})[k], j = d.cols.indexOf(k), at = {}, to = [], out = []; if (!Array.isArray(names) || j < 0) return;
      names.forEach(function (n, i) { var t = String(n == null ? "" : n), y = R.ttick(t) ? "y" : /\S/.test(t) && R.tunticked(t) ? "n" : ""; if (y && at[y] !== undefined) { to[i] = at[y]; return; } to[i] = out.length; if (y) at[y] = to[i]; out.push(n); });
      if (out.length === names.length) return; any = true; d.dims = Object.assign({}, d.dims); d.dims[k] = out; d.rows = d.rows.map(function (r) { if (r[j] == null || to[r[j]] === undefined || to[r[j]] === r[j]) return r; r = r.slice(); r[j] = to[r[j]]; return r; });
    });
    return any;
  }
  function sheet(d, o) {
    o = o || {}; if (o.sheet) return sheetOut(o); var T = (o.template ? d : o.table || derive(d)) || { cols: [], rows: [] }, cols = T.cols || [], dims = T.dims || {}, labels = T.labels || {}, own = T.own || {};
    if (o.template) cols = cols.filter(function (k) { return !Object.prototype.hasOwnProperty.call(own, k); });
    var C = {}; (T.cols || []).forEach(function (k, i) { C[k] = i; });
    // (step DA4e1) "the rows the page shows": `o.cols` names the columns the page shows, in its order (a hidden column is left out)
    var pick = !o.template && Array.isArray(o.cols); if (pick) cols = o.cols.filter(function (k) { return C[k] != null; });
    var all = Array.isArray(T.rows) ? T.rows.length : 0, list = o.template ? null : Array.isArray(o.rows) ? o.rows : null, n = o.template ? Math.min(3, all) : list ? list.length : all;
    var from = Math.max(0, Math.floor(+o.from || 0)), to = Math.min(n, o.to == null ? n : Math.floor(+o.to || 0));
    var ways = cols.map(function (k, c) {
      var names = Array.isArray(dims[k]) ? dims[k] : null, vs = !o.template && o.at ? o.at(pick ? C[k] : c) : T.vals && T.vals[k] ? T.vals[k] : null, at = T.at && T.at[k] != null ? T.at[k] : C[k];
      if (!k) return { get: function () { return null; } }; var day = saidAt(T, k), nf = !names && k !== T.month ? formOf(d || T, k) : null, per = !names && k !== T.month && perKept(d || T, k);
      if (nf && nf.k !== "cur" && nf.k !== "pct" && nf.k !== "acc" && nf.k !== "num" && nf.k !== "dur") nf = null;
      var file = filed(d || T, k), forms = {}, form = !nf || nf.d != null ? nf : function (v) {      // the form with the decimals its cell shows (`nfShown`), worked out once for each number of decimals
        var w = String(v).split("."), at = w.length > 1 ? w[1].length : 0; return forms[at] || (forms[at] = P.cells ? P.cells.rules.nfShown(nf, P.cells.rules.tnum(figWords(v, nf, file))) : nf); };
      if (day >= 0 && !names && k !== T.month) return { nf: form, per: per, fig: 1, get: function (i) { var r = T.rows[i]; return r[day] != null ? r[day] : r[at]; } };      // a figure's own words ("n/a")
      if (day >= 0 && names && dayAt(T, k) < 0) return { get: function (i) { var r = T.rows[i]; return r[day] != null ? r[day] : written(names[r[at]]); } };      // and a grouping's ("N/A", a long text)
      if (day >= 0) return { days: 1, get: vs ? function (i) { return vs[i]; } : function (i) { var r = T.rows[i], x = r[day]; return x != null ? x : names && k !== T.month ? written(names[r[at]]) : r[at]; } };      // a day is written as one: { v, d } (its hour too: d 2)
      return { get: vs ? function (i) { return vs[i]; } : function (i) { return T.rows[i][at]; }, nf: form, per: per, names: k === T.month ? null : names, fig: k !== T.month && !names };
    });
    var rows = new Array(Math.max(0, to - from)), j, c, i, r, v, w, x;
    for (j = from; j < to; j++) {
      i = list ? list[j] : j; r = new Array(ways.length);
      for (c = 0; c < ways.length; c++) {
        w = ways[c]; v = w.get(i);
        r[c] = v == null || v === "" ? "" : w.days ? (typeof v === "number" ? { v: v, d: v === Math.floor(v) ? 1 : 2 } : String(v)) : w.names ? written(w.names[v]) : w.fig && typeof v === "number" ? (x = w.per ? +(v / 100).toPrecision(15) : v, w.nf ? { v: x, nf: typeof w.nf === "function" ? w.nf(v) : w.nf } : x) : w.fig ? (isFinite(+v) && String(v).trim() ? +v : String(v)) : String(v);
      }
      rows[j - from] = r;
    }
    return { head: cols.map(function (k) { return labels[k] == null ? String(k) : String(labels[k]); }), rows: rows, said: { rows: n, all: all, cols: cols.length } };
  }
  // A data source kept in parts (step DA3p2a, decisions 9095 to 9099; the owner, 21 December 2026: "Keep a source in parts"). The
  // browser's store takes at most about 127 MB as one value, so a record's bulk is cut in pieces, each a value of its own:
  //   cut(record) -> { head, parts }: the head is the record with `data.rows` in its place as { n, parts } (the rows, and how many
  //     pieces they are cut in) and every grouping of `data.dims` longer than a piece as { n, parts } likewise; the parts are, in
  //     order, the rows' slices and then each such grouping's, by its place in `dims`. A piece of rows holds PART_CELLS cells at
  //     most (25,000 rows to 50 columns, fewer where a file is wider, never under one row) and never more than PART rows (100,000:
  //     a file of 12 columns); a piece of a grouping PART values. Fewer, larger pieces keep faster than many small ones (measured). A record with no rows (an empty dashboard, a drawn one with `of`, a portal source's upload
  //     without them) is its own head with no parts.
  //   whole(head, parts) -> the record exactly (the same keys in the same order, JSON.stringify equal); a record in the old single
  //     form (its rows a list) is whole as it is.
  //   pieces(head) -> how many parts a head says it has (0: none, or the old single form).
  // Pure: nothing handed in is changed, no row is copied (a slice holds the rows themselves).
  var PART = 100000, PART_CELLS = 1250000;
  function slices(list, per) { var out = [], i; for (i = 0; i < list.length; i += per) out.push(list.slice(i, i + per)); return out; }
  function isCut(v) { return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0; }
  // A handmade sheet's own cells are cut as the rows are (step DA3p2d, decision 9147): `data.typed` (the cells as typed, up to 5,000
  // by 200) and `data.sheet.rows` (the same cells with their formulas and look), each as { n, parts } in the head, their slices
  // after the groupings', `typed` first: PART_CELLS cells a piece of `typed`, a quarter of it a piece of the sheet (a cell there is
  // an object). Only where the rows are cut (a record with rows); a record kept before, its `typed` in its head, reads as it is.
  //   bulk(record) -> the lists a record is cut from, in the parts' order (the rows, each long grouping, `typed`, the sheet's rows):
  //     the lists themselves, so the store can tell a record whose bulk is the one it holds without reading a part
  var SHEET_LISTS = ["fm", "f", "at", "nf", "bd", "runs", "r", "mg", "hr", "wr", "ov", "fa"], MAPS = ["words", "made"], SHEET_LONG = 25000;
  function wide(list) { var w = 1, i; for (i = 0; i < list.length && i < 50; i++) if (Array.isArray(list[i]) && list[i].length > w) w = list[i].length; return w; }
  function lists(d) {
    var out = [];
    if (d.dims && typeof d.dims === "object" && !Array.isArray(d.dims)) Object.keys(d.dims).forEach(function (g) { var v = d.dims[g]; if (Array.isArray(v) && v.length > PART) out.push({ at: "dims", g: g, list: v, per: PART }); });
    if (Array.isArray(d.typed) && d.typed.length) out.push({ at: "typed", list: d.typed, per: Math.max(1, Math.floor(PART_CELLS / wide(d.typed))) });
    if (d.sheet && typeof d.sheet === "object" && Array.isArray(d.sheet.rows) && d.sheet.rows.length) out.push({ at: "sheet", list: d.sheet.rows, per: Math.max(1, Math.floor(PART_CELLS / 4 / wide(d.sheet.rows))) });
    // (step DA4a3) a sheet kept as short lists beside its words (`fm` its formulas, `f` its looks, `at` the sheet's row of each row
    // of words): a list of more than SHEET_LONG entries (a formula filled down 250,000 rows) is cut as the rest is, PART entries a
    // piece, in this order after the sheet's rows; a shorter one stays in the head. Since step TE1b its number formats, borders, runs,
    // roles, merges and hidden rows too (`PORTAL.cells.more`), after the three there were: a record kept before reads as it is
    if (d.sheet && typeof d.sheet === "object") SHEET_LISTS.forEach(function (j) { var v = d.sheet[j]; if (Array.isArray(v) && v.length > SHEET_LONG) out.push({ at: "sheet", g: j, list: v, per: PART }); });
    // (step DC2) the rows where a figure's cell held words, a list a figure: a long one is cut the same way, last; a head never holds it
    // and (step OE1) what the formula of a column of one's own gives, a list a column, after them
    MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function (g) { var v = d[m][g]; if (Array.isArray(v) && v.length > SHEET_LONG) out.push({ at: m, g: g, list: v, per: PART }); }); });
    return out;
  }
  function bulk(rec) {
    var d = rec && typeof rec === "object" ? rec.data : null, rows = d && typeof d === "object" && Array.isArray(d.rows) ? d.rows : null;
    return rows && rows.length ? [rows].concat(lists(d).map(function (x) { return x.list; })) : [];
  }
  function cut(rec) {
    var d = rec && typeof rec === "object" ? rec.data : null, rows = d && typeof d === "object" && Array.isArray(d.rows) ? d.rows : null;
    if (!rows || !rows.length) return { head: rec, parts: [] };
    var per = Math.max(1, Math.min(PART, Math.floor(PART_CELLS / Math.max(1, Array.isArray(d.cols) ? d.cols.length : (rows[0] || []).length)))), parts = slices(rows, per);
    var head = {}, data = {}, n = parts.length, mark = {};
    lists(d).forEach(function (x) { var sl = slices(x.list, x.per); mark[x.at + (x.g == null ? "" : ":" + x.g)] = { n: x.list.length, parts: sl.length }; parts = parts.concat(sl); });
    Object.keys(d).forEach(function (k) {
      if (k === "rows") { data.rows = { n: rows.length, parts: n }; return; }
      if (k === "typed" && mark.typed) { data.typed = mark.typed; return; }
      if (k === "sheet" && d.sheet && typeof d.sheet === "object" && (mark.sheet || SHEET_LISTS.some(function (j) { return mark["sheet:" + j]; }))) { data.sheet = {}; Object.keys(d.sheet).forEach(function (j) { data.sheet[j] = j === "rows" && mark.sheet ? mark.sheet : mark["sheet:" + j] || d.sheet[j]; }); return; }
      if (MAPS.indexOf(k) >= 0 && d[k] && typeof d[k] === "object") { data[k] = {}; Object.keys(d[k]).forEach(function (g) { data[k][g] = mark[k + ":" + g] || d[k][g]; }); return; }
      if (k !== "dims" || !d.dims || typeof d.dims !== "object" || Array.isArray(d.dims)) { data[k] = d[k]; return; }
      data.dims = {};
      Object.keys(d.dims).forEach(function (g) { data.dims[g] = mark["dims:" + g] || d.dims[g]; });
    });
    Object.keys(rec).forEach(function (k) { head[k] = k === "data" ? data : rec[k]; });
    return { head: head, parts: parts };
  }
  function pieces(head) {
    var d = head && typeof head === "object" ? head.data : null, n = 0;
    if (!d || typeof d !== "object" || !isCut(d.rows)) return 0;
    n = d.rows.parts;
    if (d.dims && typeof d.dims === "object") Object.keys(d.dims).forEach(function (g) { if (isCut(d.dims[g])) n += d.dims[g].parts; });
    if (isCut(d.typed)) n += d.typed.parts;
    if (d.sheet && typeof d.sheet === "object" && isCut(d.sheet.rows)) n += d.sheet.rows.parts;
    if (d.sheet && typeof d.sheet === "object") SHEET_LISTS.forEach(function (j) { if (isCut(d.sheet[j])) n += d.sheet[j].parts; });
    MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function (g) { if (isCut(d[m][g])) n += d[m][g].parts; }); });
    return n;
  }
  function whole(head, parts) {
    if (!pieces(head)) return head;
    var d = head.data, at = 0, rec = {}, data = {};
    var join = function (c) { var out = new Array(c.n), o = 0, i, j, p; for (i = 0; i < c.parts; i++) { p = parts[at++] || []; for (j = 0; j < p.length; j++) out[o++] = p[j]; } out.length = o; return out; };
    var rows = join(d.rows), dims = null, typed = null, sheet = null, maps = {};
    if (d.dims && typeof d.dims === "object" && !Array.isArray(d.dims)) { dims = {}; Object.keys(d.dims).forEach(function (g) { dims[g] = isCut(d.dims[g]) ? join(d.dims[g]) : d.dims[g]; }); }
    if (isCut(d.typed)) typed = join(d.typed);
    if (d.sheet && typeof d.sheet === "object" && (isCut(d.sheet.rows) || SHEET_LISTS.some(function (j) { return isCut(d.sheet[j]); }))) {
      var got = {}; if (isCut(d.sheet.rows)) got.rows = join(d.sheet.rows); SHEET_LISTS.forEach(function (j) { if (isCut(d.sheet[j])) got[j] = join(d.sheet[j]); });
      sheet = {}; Object.keys(d.sheet).forEach(function (j) { sheet[j] = got[j] || d.sheet[j]; });
    }
    MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") { maps[m] = {}; Object.keys(d[m]).forEach(function (g) { maps[m][g] = isCut(d[m][g]) ? join(d[m][g]) : d[m][g]; }); } });
    Object.keys(d).forEach(function (k) { data[k] = k === "rows" ? rows : maps[k] ? maps[k] : k === "dims" && dims ? dims : k === "typed" && typed ? typed : k === "sheet" && sheet ? sheet : d[k]; });
    Object.keys(head).forEach(function (k) { rec[k] = k === "data" ? data : head[k]; });
    return rec;
  }
  // A source's rows read only when it is opened (step DA3p2b, decisions 9113 to 9117; the owner, 21 December 2026: "read only when its
  // page or a dashboard of it is opened"). The app's start holds each kept record's head alone (`data.rows` as { n, parts });
  //   needs(id, recs) -> the ids whose rows a page needs to draw: the source itself (a drawn dashboard's: its `of`), then each source it is
  //     linked with (`links[].to`, a drawn one by its own source) and each its sheet's formulas read (`reads[].to`, step FS2), once each, never the source twice, in that order. `recs` the records
  //     by id as the shell holds them (a head or a whole record alike: only `of` and `links` are read); an id it does not hold gives none.
  //   rowsOf(d) -> how many rows a record holds: its list's length, or a head's count (`rows.n`); 0 for none.
  //   loaded(d) -> whether a record's rows are in it (a list, or no rows at all): a head is not.
  //   needs(id, recs, true) leaves out what only its formulas read: without those rows it still shows the figures it has
  function needs(id, recs, own) {
    recs = recs || {}; var has = function (k) { return Object.prototype.hasOwnProperty.call(recs, k) && !!recs[k] && typeof recs[k] === "object"; };
    id = String(id == null ? "" : id); if (!has(id)) return [];
    var base = function (k) { var r = recs[k]; return r.of && has(String(r.of)) ? String(r.of) : k; }, out = [], seen = {};
    var put = function (k) { if (has(k) && !seen[k]) { seen[k] = 1; out.push(k); } };
    var me = base(id); put(me);
    [recs[me], recs[id]].forEach(function (r) { (Array.isArray(r.links) ? r.links : []).concat(!own && Array.isArray(r.reads) ? r.reads : []).forEach(function (l) { if (l && l.to != null && has(String(l.to))) put(base(String(l.to))); }); });
    return out;
  }
  //   readers(id, recs) -> `needs` read the other way (step DA3p2c): the ids of every record that draws from a source's rows, so what
  //     is drawn again after a save on it: the source itself first (a drawn dashboard's: its `of`), then, in the records' order, each
  //     dashboard drawn from it and each source linked with it and that one's dashboards; an id not held gives none.
  function readers(id, recs) {
    var me = needs(id, recs)[0]; if (me == null) return [];
    return [me].concat(Object.keys(recs).filter(function (k) { return k !== me && needs(k, recs).indexOf(me) >= 0; }));
  }
  // ---- a formula that reads another data source, by its headings (step FS2, decisions 9456 to 9469; the owner, D-29 and D-4). What a source's sheet
  // reads is kept with its head as values, `reads: [{ at, to, key }]` (its own column's key, the other source's id, that one's column's key), written as
  // it is saved, so `needs` and `readers` know it before a row is read.
  //   offered(id, title, d) -> { id, name, cols: [{ key, label, kind }] }: a source as a formula's list names it, the reader's own columns too; a head will do
  //   keyNow(d, key) -> the key a column goes by now, "" where it is gone: a heading typed anew or a kind changed gives a column a new key, and the
  //     record keeps where it went (`keys: { old: new }`, written by the reader as it puts columns under their keys, carried by a newer file)
  //   columnOf(d, key) -> { vals } a row each of a whole record: a figure, words or null. A typed source's own words where every row is one of the
  //     table's (a day stays its day), else the table's: a figure, a grouping's name, a month as "Mar 2026"
  //   loops(own, id, recs) -> whether source `id` is `own` or reads it, itself or through others
  //   readBy(id, recs, key?) -> the sources whose formulas read it: [{ id, name, cols: [its columns' names] }]
  //   reads(reaches, heads, d, own, recs) -> the list to keep, of PORTAL.cells.reaches: `heads` the sheet's first row, `d` the record as saved
  function light(d) { var o = {}, k; for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) o[k] = k === "rows" ? { n: rowsOf(d), parts: 0 } : d[k]; return o; }
  function offered(id, title, d) { var h = d && Array.isArray(d.cols) && Array.isArray(d.sums) && d.dims && d.labels ? heads(id, title, derive(light(d))) : { id: String(id), cols: [] }; return { id: h.id, name: text(title, 120), cols: h.cols }; }
  function keyNow(d, key) {
    var n = 0, k = String(key), on = function (k) { return (d.cols || []).indexOf(k) >= 0 || (d.calc || []).some(function (c) { return c && c.id && c.name && ownKey(c) === k; }); };
    while (!on(k) && d.keys && holds(d.keys, k) && n++ < 20) k = String(d.keys[k]); return on(k) ? k : "";
  }
  // ---- the names its columns had before (step R-Behind, decision 10244): a title the app made of them is told from one a person typed, and follows the names they have now, wherever it
  // stands. The record keeps them as values (`called`: [{ a column's key: the name it had }], the newest change first, twenty at most), written in the one place a source is kept (`calledNext`,
  // asked with the record that stood and the one that takes its place), so by every way a name changes; none where no name changed.
  //   calledBy(d) -> the names of all columns as they were before each of those changes: [{ key: name }], the newest first; a column's own of a joined source too, by the key a chart has for it
  var CALLED = 20;
  function namesNow(d) { var o = {}; if (d && Array.isArray(d.cols) && Array.isArray(d.sums) && d.dims && d.labels) heads("", "", derive(light(d))).cols.forEach(function (c) { o[c.key] = c.label; }); return o; }
  function calledOf(d) { return (d && Array.isArray(d.called) ? d.called : []).filter(function (x) { return x && typeof x === "object" && !Array.isArray(x); }); }
  // `a`: the names it had, where the record that stood is the very one that was changed in its place
  function calledNext(was, now, a) {
    if (!was || !now || (was === now && !a) || was.of || now.of) return now; a = a || namesNow(was); var b = namesNow(now), o = {}, l = calledOf(was);
    Object.keys(b).forEach(function (k) { if (holds(a, k) && a[k] !== b[k]) o[k] = a[k]; }); if (Object.keys(o).length) l = [o].concat(l).slice(0, CALLED);
    if (l.length) now.called = l; else delete now.called; return now;
  }
  function calledBy(d) { var at = namesNow(d); return calledOf(d).map(function (x) { at = Object.assign({}, at); Object.keys(x).forEach(function (k) { if (holds(at, k)) at[k] = text(x[k], 120); }); return at; }); }
  function columnOf(d, key) {
    var t = d.typed, i, names, vals, own = d.cols.indexOf(key) < 0, x = own ? derive(Object.assign({}, d, { calc: d.calc.filter(function (c) { return c && (c.kind === "fm" || ownKey(c) === key); }) })) : d;
    i = !own && Array.isArray(t) && t.length === d.rows.length + 1 ? labelled(t[0]).indexOf(d.labels[key]) : -1;
    var fig = i >= 0 && (d.sums || []).indexOf(key) >= 0 && P.cells && P.cells.powered;      // a figure typed with its power of ten ("1e3") is the figure it is for every formula that reads the column (step HF7's one rule, step OE1c)
    if (i >= 0) return { vals: t.slice(1).map(function (r) { return r[i] === "" || r[i] == null ? null : fig ? fig(r[i]) : r[i]; }) };
    i = x.cols.indexOf(key); if (i < 0) return { vals: [] }; names = x.dims[key]; var look = P.names && (x.face || {})[key] === 1;      // a formula reads the figure of a name shown as its sheet shows it, as ever (step KN1)
   
    var nf = (x.sums || []).indexOf(key) >= 0 && perKept(d, key) ? filed(d, key) : null;      // a file's per cent is read as its cell says it, "25%": a quarter in every formula (step IN2), whatever form it wears (F334)
    var day = saidAt(x, key), far = x.month === key ? function (r) { return /^\d{4}-\d{2}$/.test(String(r[i])) ? MON[+String(r[i]).slice(5, 7) - 1] + " " + String(r[i]).slice(0, 4) : null; } : names ? function (r) { var w = names[r[i]]; return w == null || w === "Not given" ? null : look ? P.names.bare(w) : String(w); } : function (r) { return r[i] == null ? null : nf ? figWords(r[i], nf) : r[i]; };
    vals = x.rows.map(day < 0 ? far : function (r) { return r[day] == null ? far(r) : dayWords(r[day]); });      // a date by its day, as its cell says it (step IN2)
    var un = !own && P.ingest && P.ingest.page && P.ingest.page.under ? P.ingest.page.under(d, key) : null; if (un) un.forEach(function (o, i) { vals[i] = null; });      // a cell under a merged one is empty to a formula, as on its own sheet (step FF2)
    return { vals: vals };
  }
  function loops(own, id, recs) {
    var todo = [String(id)], seen = {}, x; own = String(own);
    while (todo.length) { x = todo.pop(); if (x === own) return true; if (seen[x]) continue; seen[x] = 1; ((recs[x] || {}).reads || []).forEach(function (r) { if (r) todo.push(String(r.to)); }); } return false;
  }
  function readBy(id, recs, key) {
    var me = recs[id] || {}; return Object.keys(recs).map(function (k) {
      var r = recs[k], l = r && !r.of && Array.isArray(r.reads) ? r.reads.filter(function (x) { return x && x.to === id && (key == null || x.key === key || keyNow(me, x.key) === key); }) : [], L = l.length ? (renamed(r) || {}).labels || {} : {};
      return l.length ? { id: k, name: text(r.title, 120), cols: l.map(function (x) { return text(L[x.at], 120); }).filter(function (t, i, a) { return t && a.indexOf(t) === i; }), cells: l.some(function (x) { return x.key === "!"; }) } : null;      // `cells` (step WB1b): it reads it by its cells, so its formulas say #REF! once it is gone
    }).filter(Boolean);
  }
  // ---- What follows a save, said beforehand (step WB1b, decision 9951, taken by recommendation, to be confirmed; 24 December 2026: "Save names beforehand which tabs and charts will
  // follow"). Pure: the sources whose formulas read `id`, and those that read them in turn, once each in the records' order (`reads`), and the dashboards drawn from each.
  //   follows(id, recs) -> { tabs: [ids], pages: [ids] }
  //   followsSaid(tabs, pages, far, other) -> "" where nothing follows, else the sentences: `tabs` and `pages` their names, `far` how many charts of them stand
  //     elsewhere, `other`: not every one is a tab of the same data source
  function follows(id, recs) {
    recs = recs || {}; var seen = {}, tabs = [], todo = [String(id)], x; seen[String(id)] = 1;
    var take = function (k) { var r = recs[k]; if (seen[k] || !r || r.of || !Array.isArray(r.reads) || !r.reads.some(function (q) { return q && String(q.to) === x; })) return; seen[k] = 1; tabs.push(k); todo.push(k); };
    while (todo.length) { x = todo.shift(); Object.keys(recs).forEach(take); }
    return { tabs: tabs, pages: Object.keys(recs).filter(function (k) { return !!recs[k] && !!recs[k].of && tabs.indexOf(String(recs[k].of)) >= 0; }) };
  }
  function listed3(l) { return l.length < 2 ? l.join("") : l.length <= 3 ? l.slice(0, -1).join(", ") + " and " + l[l.length - 1] : l.slice(0, 2).join(", ") + " and " + (l.length - 2) + " more"; }
  function followsSaid(tabs, pages, far, other) {
    var out = [], one = other ? "data source" : "tab"; if (!tabs || !tabs.length) return "";
    out.push("When you save, the " + (tabs.length === 1 ? one + " " + tabs[0] + " follows." : one + "s " + listed3(tabs) + " follow."));
    if (pages && pages.length) out.push(pages.length === 1 ? "So does the dashboard " + pages[0] + "." : "So do the dashboards " + listed3(pages) + ".");
    if (far > 0) out.push(far === 1 ? "So does 1 chart on a slide or another page." : "So do " + far + " charts on slides or other pages.");
    return out.join(" ");
  }
  // the names a formula's source and column have now, or had when they were last there: written beside each thing read
  function known(reads, recs, tabOf) {
    return (reads || []).map(function (x) { var d = recs[x.to], k = d && !d.of ? keyNow(d, x.key) : "", t;
      if (x && x.key === "!") { if (!d || d.of) return x; t = tabOf ? tabOf(String(x.to)) || {} : x; return Object.assign({}, x, { name: text(d.title, 120), head: "!" }, t.tab && t.book ? { tab: text(t.tab, 120), book: text(t.book, 12) } : null); }      // (step WB1b) a sheet read by its cells: its name, and as a tab its own name and its source (`tabOf(id)` -> { tab, book }), for the line on top once it is taken out
      var h = k ? offered(x.to, d.title, d).cols.filter(function (c) { return c.key === k; })[0] : null; return h ? Object.assign({}, x, { name: text(d.title, 120), head: text(h.label, 120) }) : x; });
  }
  // ---- the shape of a sheet others read by its cells (step WB1b, after its reviews, 24 and 25 December 2026). A formula names a cell of another sheet by its address, so it is
  // right only for the rows and columns that sheet had when the formula was written or last said anew. The sheet says its shape by a short mark (`source.shape`: five letters
  // that change as its columns stand elsewhere, five as its rows do; none until the first time), and each formula's term carries the mark it was written for ('#id~mark'!B2,
  // PORTAL.formula). Pure:
  //   shapeOf(d)              -> the sheet's mark ("" none)
  //   shapeNext(was, went, r) -> the mark after a change: `went` 1 the rows stand elsewhere, 2 the columns, 3 both, 0 neither (the mark it had); `r` ten letters by chance
  //   stood(old, nw)          -> `went` of a newer file's record against the one it takes the place of. The rows stand where the headings are at the same place under the same names (what stands over
  //                              them is a title, which may change) and each row has the same name at the same place (`rowNames`); where nothing names them, only where each row is the very same, cell
  //                              for cell. Rows put under the last one move none
  function shapeOf(d) { var s = d && d.source ? d.source.shape : ""; return typeof s === "string" ? s.slice(0, 12) : ""; }
  function shapeNext(was, went, r) {
    was = String(was || ""); if (!went) return was; var a = (was || "0000000000").slice(0, 5), x = (String(r || "") + "0000000000").replace(/[^a-z0-9]/g, "0"); return (went & 2 ? x.slice(5, 10) : a) + x.slice(0, 5);
  }
  // a record's cells by their addresses, whichever way it keeps them: its own words, each row at the sheet's row it stands in, else its table with the headings in row 1. -> { n, at(i): the sheet's row,
  // h: which is the row of headings (-1 none), m, cell(i, j): its words, "" none, a figure as "\u0001" and its digits }
  function placed(d) {
    var t = d && d.typed; if (Array.isArray(t) && t.length && (t.length > 1 || (d.source && d.source.whole))) {
      var a = rowsAt(d), fig = /^[-+(]?[^\p{L}\d]{0,3}\d[\d\s.,'\u2019]*[^\p{L}\d]{0,3}\)?$/u;
      return { n: t.length, h: d.cols && d.cols.length ? headAt(d) : -1, m: t.reduce(function (m, r) { return Math.max(m, r.length); }, 0), at: function (i) { return a ? a[i] : i; }, cell: function (i, j) { var x = t[i][j]; x = x == null ? "" : String(x).trim(); return fig.test(x) ? "\u0001" + x : x; } };
    }
    if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows)) return null; var L = d.labels || {}, S = {}; (d.sums || []).forEach(function (c) { S[c] = 1; });
    return { n: d.rows.length + 1, h: 0, m: d.cols.length, at: function (i) { return i; }, cell: function (i, j) {
      var c = d.cols[j], v; if (!i) return String(L[c] == null ? c : L[c]).trim(); v = d.rows[i - 1][j]; if (v == null) return ""; if (S[c] || (c !== "month" && !(d.dims || {})[c])) return "\u0001" + v; return c === "month" ? String(v) : String(d.dims[c][v] == null ? "" : d.dims[c][v]); } };
  }
  // what names the rows of two files of one sheet, asked of all of them alike (step WB1b, decision 9957; the coordinator, 25 December 2026): "A row's name is the smallest run of its leading cells,
  // from the first on, that tells every row of the kept sheet apart"; here of both files. A column that only counts the rows (1, 2, 3 from the first one) names none and is passed over, but beside a year on its left, where it is a quarter or a month; a column of years or
  // days, wherever it stands, and the first column of words, where it tells all the rows apart, belong to the name too. -> { cols: [which], key(X, i): a row's name, twice: what stands more than once in
  // the first column of the name ("" nothing) }, null where no run of them tells the rows apart
  // A year is one however it is written: 2025, FY25, FY 2025, '25, 2025/26, 25/26, with a quarter or a week beside it ("Q1 2025", "2025-Q1", "Q1 FY25") or words before or after it ("Plan 2025"), and two
  // digits alone under a heading that says year; a letter after it for what it is ("2025E", "FY25A") and two digits after a quarter, a half or a month ("H1 25", "Dec-25") are one too (step DW1, F554). "A25", "Room 26" and "PN-2044" are words
  var yearly = (function () {      // its patterns in here: a name of theirs beside the file's own would take its place unsaid
    var Y4 = "(?:19|2[01])\\d\\d", FY = "(?:(?:FY|CY|AY|GJ|EF|AF)[ '\u2019.-]?(?:" + Y4 + "|\\d\\d)|['\u2019]\\d\\d)", TWO = new RegExp("^(?:(?:FY|CY|AY|GJ|EF|AF)[ .-]?)?(" + Y4 + "|\\d\\d) ?[/\u2013-] ?(" + Y4 + "|\\d\\d)$", "i"), WITH = "(?:Q|H|T|S|W|KW|CW|P|M)\\d{1,2}", MON = "(?:jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec|janv|f\u00e9vr?|mars|avr|mai|juin|juil|ao\u00fbt|d\u00e9c|ene|abr|ago|dic|m\u00e4rz?|okt|dez)\\.?";
    var YEAR = new RegExp("^(?:" + Y4 + "|" + FY + "|" + WITH + "[ /-]?(?:" + Y4 + "|" + FY + ")|(?:" + Y4 + "|" + FY + ")[ /-]?" + WITH + "|(?:" + Y4 + "|" + FY + ") ?[AEBFP]|" + WITH + "[ /'\u2019-]{1,2}\\d\\d ?[AEBFP]?|" + MON + "[ /'\u2019-]{1,2}\\d\\d)$", "i"), SAYS = new RegExp("^(?=.*(?:^|[ (])(?:" + Y4 + "|" + FY + ")(?:$|[ ),:]))(?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:" + Y4 + "|" + FY + ")[),:]*)(?: (?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:" + Y4 + "|" + FY + ")[),:]*))+$", "iu");
    var YHEAD = /^(?:(?:fiscal|financial|calendar|business|school|budget) )?(?:year|yr|fy|cy)$|^(?:ann\u00e9e|exercice)(?: (?:fiscale?|comptable|civile|budg\u00e9taire))?$|^(?:a\u00f1o|ejercicio)(?: (?:fiscal|natural|contable))?$/i;
    var DAY = /^(?:\d{1,4}([.\/-])\d{1,2}\1\d{1,4}|(?:19|2[01])\d\d[-\/]\d{1,2}|\d{1,2}[-\/](?:19|2[01])\d\d|(?:\d{1,2}\.?\s+)?\p{L}{3,}\.?,?\s+(?:\d{1,2},?\s+)?(?:19|2[01])\d\d)(?:[T\s]+\d{1,2}:\d\d(?::\d\d)?)?$/u;
    return function (x, head) {
      var bare = x.replace("\u0001", "").replace(/\s+/g, " "), q; if (YEAR.test(bare) || DAY.test(bare) || (/^\d\d$/.test(bare) && YHEAD.test(head))) return true; if (x.charAt(0) === "\u0001") return false;
      q = TWO.exec(bare); return q ? (+q[2] % 100) === (+q[1] + 1) % 100 : SAYS.test(bare);
    };
  })();
  // a quarter, a half, a month or a week by itself, as English, French, Spanish and German write one: a name that comes back every year
  var PERIOD = /^(?:(?:Q|H|T|S|W|KW|CW|P|M)[ .-]?\d{1,2}|\d{1,2}|\d{1,2}(?:st|nd|rd|th|er|e|\.|\u00ba|\u00aa)? ?(?:quarter|quartal|trimestre|trim\.?|half|halbjahr|semestre|semester)|(?:jan(?:uary|uar|vier|v)?|ene(?:ro)?|feb(?:ruary|ruar|rero)?|f\u00e9v(?:rier|r)?|mar(?:ch|s|zo)?|m\u00e4rz?|apr(?:il)?|avr(?:il)?|abr(?:il)?|may(?:o)?|mai|june?|juni?|juin|junio|july?|juli|juillet|juil|julio|aug(?:ust)?|ao\u00fbt|ago(?:sto)?|sept?(?:ember|embre|tembre|tiembre)?|oct(?:ober|obre|ubre)?|okt(?:ober)?|nov(?:ember|embre|iembre)?|dec(?:ember)?|d\u00e9c(?:embre)?|dic(?:iembre)?|dez(?:ember)?)\.?)$/i;
  function filled(X) { var l = [], i, j; for (i = X.h + 1; i < X.n; i++) for (j = 0; j < X.m; j++) if (X.cell(i, j)) { l.push(i); break; } return l; }
  function rowNames(A, B, a, b) {
    var m = A.m, at = function (X, i, j) { return j < X.m ? X.cell(i, j) : ""; }, fig = function (x) { return x.charAt(0) === "\u0001" || /^[-+]?\d/.test(x); }, no = function (x) { var q = /^[^\p{L}\d]*0*(\d+)[^\p{L}\d]*$/u.exec(x.replace("\u0001", "")); return q ? +q[1] : NaN; };
    var counts = function (j) { var n = null, k, x; for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (!x || !fig(x)) continue; if (n === null ? no(x) !== 1 : no(x) !== n + 1) return false; n = no(x); } return n !== null; };
    var was = [], dated = function (j) { if (was[j] === undefined) was[j] = dated0(j); return was[j]; }, dated0 = function (j) { var hit = false, k, x, h = A.h >= 0 ? A.cell(A.h, j).replace("\u0001", "") : ""; for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (!x) continue; if (yearly(x, h)) hit = true; else if (fig(x) || k < a.length - 1) return false; } return hit; };      // (the last row may say Total there)
    var words = function () { var j, k, x, had; for (j = 0; j < m; j++) { for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (x && !fig(x)) break; } if (k === a.length || dated(j)) continue; had = new Set(); for (k = 0; k < a.length; k++) { x = at(A, a[k], j); if (!x || fig(x) || had.has(x)) return -1; had.add(x); } return j; } return -1; };
    var skip = [], cols = [], more = [], j, w = words(), key = function (X, i) { for (var s = "", c = 0, x; c < cols.length; c++) { x = at(X, i, cols[c]); s += (skip[cols[c]] && fig(x) ? "" : x) + "\u0002"; } return s; };
    var twice = function (X, l) { var had = new Set(), k, t; for (k = 0; k < l.length; k++) { t = key(X, l[k]); if (had.has(t)) return l[k]; had.add(t); } return -1; }, first = "", ia, ib;
    for (j = 0; j < m; j++) if (dated(j) || j === w) more.push(j);
    if (a.length === 1) for (j = 0, ia = -1; j < m; j++) if (at(A, a[0], j)) { if (ia >= 0 && more.indexOf(ia) < 0) more.push(ia); ia = j; }      // one row alone does not show which of its cells name it: all of them but the last
    for (j = 0; j < m; j++) {
      skip[j] = more.indexOf(j) < 0 && !(j && dated(j - 1)) && counts(j); cols.push(j); ia = twice(A, a); ib = ia < 0 ? twice(B, b) : -1;
      if (ia < 0 && ib < 0 && cols.some(function (c) { return !skip[c]; })) { more.forEach(function (c) { if (cols.indexOf(c) < 0) cols.push(c); }); return { cols: cols.filter(function (c) { return !skip[c]; }), key: key, twice: first }; }
      if (!first && !skip[j] && (ia >= 0 || ib >= 0)) first = String(ia >= 0 ? at(A, ia, j) : at(B, ib, j)).replace("\u0001", "");
    }
    return { cols: null, key: null, twice: first };
  }
  // `stoodBy(old, nw)` -> { went, by: [the headings of the columns the rows are named by] (null none names them), twice } , by and twice only where the rows were asked; `stood` its `went`
  function stoodBy(old, nw) {
    var A = placed(old), B = placed(nw), i, j, k; if (!A || !B) return { went: A || B ? 3 : 0 };
    if ((A.h < 0) !== (B.h < 0)) return { went: 3 }; if (A.h >= 0) { for (j = 0; j < A.m; j++) if (j >= B.m ? A.cell(A.h, j) : A.cell(A.h, j) !== B.cell(B.h, j)) return { went: 3 }; if (A.at(A.h) !== B.at(B.h)) return { went: 1 }; }
    var a = filled(A), b = filled(B), N = a.length ? rowNames(A, B, a, b) : null, by = new Map(), at = new Set(), out = N ? { went: 0, by: N.cols ? N.cols.map(function (c) { return A.h >= 0 ? A.cell(A.h, c).replace("\u0001", "") : ""; }) : null, twice: N.twice } : { went: 0 };
    b.forEach(function (i) { by.set(B.at(i), i); });
    var same = function (i, x) { if (N.key) return N.key(A, i) === N.key(B, x); for (var c = 0; c < A.m; c++) if (A.cell(i, c) !== (c < B.m ? B.cell(x, c) : "")) return false; return true; };
    // (every row still says the same in the first of those columns: it is the names that stand twice that keep the file from being followed)
    var alike = function () { var c = N.cols[0]; return a.every(function (i) { var x = by.get(A.at(i)); return x !== undefined && A.cell(i, c) === (c < B.m ? B.cell(x, c) : ""); }); };
    var onward = function (c) {
      var step = null, nums = function (x) { return x.charAt(0) === "\u0001" ? null : x.match(/\d+/g); }, l, p, q, d;
      for (l = 0; l < a.length; l++) {
        p = nums(A.cell(a[l], c)); q = nums(B.cell(by.get(A.at(a[l])), c)); if (!p && !q) continue; if (!p || !q || p.length !== q.length) return false;
        d = p.map(function (x, n) { return +q[n] - +x; }).join(); if (step === null) step = d; if (d !== step || !/[1-9]/.test(d)) return false;
      } return step !== null;
    };
    for (k = 0; k < a.length; k++) { i = by.get(A.at(a[k])); if (i === undefined || !same(a[k], i)) { out.went = 1; if (N.cols && !alike()) out.twice = ""; return out; } at.add(A.at(a[k])); }
    // a year written as nobody foresaw beside a quarter, a half or a month (step DW1, the point F554, decision 10124): every row found by its period alone, and in one more column the words of each moved on by one and the same number:
    // these are the next year's rows, so that column is told as one of those that name them. Asked only where periods name the rows: "Room 25" beside a name of its own is a word
    if (N && N.cols && a.every(function (r) { return N.cols.every(function (c) { return PERIOD.test(A.cell(r, c).replace("\u0001", "")); }); })) for (j = 0; j < Math.min(A.m, B.m); j++) if (N.cols.indexOf(j) < 0 && onward(j)) { out.went = 1; out.by.push(A.h >= 0 ? A.cell(A.h, j).replace("\u0001", "") : ""); return out; }
    // a row filled in where an empty one stood: a formula that reads that place would show another row; under the last one it moves none
    if (a.length) { j = A.at(a[a.length - 1]); for (k = 0; k < b.length; k++) if (B.at(b[k]) < j && !at.has(B.at(b[k]))) { out.went = 1; break; } } return out;
  }
  function stood(old, nw) { return stoodBy(old, nw).went; }
  // Where a name stands twice (Total and Total; step DW1, the point F550, decision 10125), only the rows of that name cannot be told apart: every other row is told by its own words, and where each of them stands where it stood, what
  // reads those rows is followed. A row's words here: its label and all else in it that is no figure, a year with them. -> [the sheet's rows that are not followed], null where the sheet is not followed at all: a row told by its words
  // stands elsewhere, one came in between, the rows are named by periods alone and the words beside them moved on, or no row has a name of its own
  function apartRows(old, nw) {
    var A = placed(old), B = placed(nw), out = [], a, b, by = new Map(), na = new Map(), nb = new Map(), last, on = new Map(), i, any = false, fig = function (x) { return x.charAt(0) === "\u0001" || /^[-+]?\d/.test(x); }; if (!A || !B || A.h < 0 || B.h < 0) return null; a = filled(A); b = filled(B);
    var name = function (X, r) { var s = "", w = false; for (var c = 0; c < A.m; c++) { var x = c < X.m ? X.cell(r, c) : "", y = !!x && yearly(x, A.cell(A.h, c).replace("\u0001", "")); if (x && !fig(x) && !y) w = true; s += (x && (!fig(x) || y) ? x : "") + "\u0002"; } return w ? s : ""; }, count = function (m, k) { m.set(k, (m.get(k) || 0) + 1); };
    a.forEach(function (r) { count(na, name(A, r)); }); b.forEach(function (r) { count(nb, name(B, r)); by.set(B.at(r), r); }); if (!a.length || na.has("") || nb.has("")) return null;
    for (i = 0; i < a.length; i++) { var k = name(A, a[i]), x = by.get(A.at(a[i])); on.set(A.at(a[i]), 1); if (na.get(k) > 1 || nb.get(k) > 1) { out.push(A.at(a[i])); continue; } if (x === undefined || name(B, x) !== k) return null; any = true; if (PERIOD.test(k.split("\u0002").filter(Boolean)[0] || "")) return null; }
    last = A.at(a[a.length - 1]); return any && out.length && !b.some(function (r) { return B.at(r) < last && !on.has(B.at(r)); }) ? out : null;
  }
  // The marks an address may be written for and still hold (`source.past`): { w: the shape it was written for, out: the sheet's rows it may not read }, one for each shape the sheet had whose other rows stand where they stood.
  //   pastNext(past, was, out)   after a newer file: `was` the shape until now, `out` the rows told by nobody now   pastFits(past, w, B)   whether the area B (its first and last row, its first and last column) holds, written for `w`
  function pastNext(past, was, out) { return (Array.isArray(past) ? past : []).concat([{ w: String(was || ""), out: [] }]).slice(-8).map(function (x) { return { w: x.w, out: x.out.concat(out).filter(function (r, i, l) { return l.indexOf(r) === i; }).sort(function (p, q) { return p - q; }) }; }); }
  function pastFits(past, w, B) { return (Array.isArray(past) ? past : []).some(function (x) { return x && x.w === String(w || "") && Array.isArray(x.out) && !x.out.some(function (r) { return r >= B[0] && r <= B[1]; }); }); }
  // why a cell of a newer file is not followed, as a sentence that says what a person can do: `q` of `stoodBy` ("" where the rows are not what moved)
  function stoodSaid(q) {
    var say = function (t) { return text(t, 40).replace(/[\u201c\u201d]/g, "'"); }, by = q.by && q.by.length && q.by.every(function (t) { return t; }) ? q.by.slice(0, 4).map(say).join(", ") : "", two = q.twice ? ", because \u201c" + say(q.twice) + "\u201d stands more than once. Give each row a name of its own, and a newer file is followed" : ""; if (q.went !== 1 || (!by && !(two && q.by === null))) return "";
    return "In the newer file not every row stands where it stood. " + (by ? "Its rows are named by \u201c" + by + "\u201d" : "Nothing names its rows") + two + ". Write the formula again.";
  }
  // the columns read that are there no longer, by those names (a source that stands by its name now): [{ id, key, name, head }]
  function gone(recs) {
    var out = [], had = {}; Object.keys(recs).forEach(function (k) { ((recs[k] || {}).reads || []).forEach(function (x) {
      var d = x && recs[x.to], id = x && x.to + "|" + x.key; if (!x || !x.name || !x.head || had[id] || (d && !d.of && (x.key === "!" || keyNow(d, x.key)))) return; had[id] = 1; out.push(Object.assign({ id: String(x.to), key: String(x.key), name: d && !d.of ? text(d.title, 120) : x.name, head: x.head }, x.key === "!" && x.tab && x.book ? { tab: String(x.tab), book: String(x.book) } : null));
    }); }); return out;
  }
  function readsOf(got, head, d, own, recs, was) {
    var H = labelled(head || []), out = []; got.forEach(function (x) {
      if (loops(own, x.to, recs)) return; var at = d.cols.filter(function (k) { return d.labels[k] === H[x.c]; })[0] || "";
      if (!out.some(function (y) { return y.at === at && y.to === x.to && y.key === x.key; })) out.push(Object.assign({}, (was || []).filter(function (y) { return y.to === x.to && y.key === x.key; })[0], { at: at, to: x.to, key: x.key }));
    }); return known(out, recs);
  }
  //   brief(d) -> { rows, by, figs: { measure: { label, total, top: [[name, figure]] }, rows: … } } | null: what the home's tile of a
  //     dashboard says of its source (the owner, 21 December 2026, DA3p2b-1: "Keep a small summary"; each figure since step FX29,
  //     decision 5910): of every figure that is added up and of the rows counted, the total and its three largest values of the first
  //     grouping whose values are few and repeat (PORTAL.inserts.first, the engine's one rule: never a number on every row), `by` that
  //     grouping; none is left: `by` "month" and the last twelve months in their order; no month either: `by` "" and none. Which figure
  //     a tile shows is the home's to say (PORTAL.homeplan.lead). Made from a whole record (null for a head or a record with no
  //     column), kept beside the source with its head when it is saved, so the tile reads no row as the app opens
  function brief(d) {
    if (!d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
    var C = {}; d.cols.forEach(function (n, i) { C[n] = i; });
    var dims = d.dims && typeof d.dims === "object" ? d.dims : {}, avg = Array.isArray(d.avg) ? d.avg : [], labels = d.labels || {};
    var ms = (Array.isArray(d.sums) ? d.sums : []).filter(function (m) { return avg.indexOf(m) < 0 && C[m] != null; }).slice(0, 40).concat(["rows"]);
    var g = P.inserts.first(Object.keys(dims).map(function (k) { return { k: k, n: Array.isArray(dims[k]) ? dims[k].length : 0 }; }), d.rows.length), by = g || (C.month != null ? "month" : ""), at = C[by];
    var tot = ms.map(function () { return 0; }), of = {}, i, s, r, k, v, sums;
    for (i = 0; i < d.rows.length; i++) {
      r = d.rows[i]; k = by ? r[at] : null; sums = k == null || k === "" ? null : of[k] || (of[k] = tot.map(function () { return 0; }));
      for (s = 0; s < ms.length; s++) { v = ms[s] === "rows" ? 1 : +r[C[ms[s]]] || 0; tot[s] += v; if (sums) sums[s] += v; }
    }
    var keys = Object.keys(of), figs = {}; if (!g) keys = keys.sort().slice(-12); else keys = keys.filter(function (k) { return dims[g][k] != null && dims[g][k] !== ""; });
    ms.forEach(function (m, s) {
      var top = keys.map(function (k) { return [g ? text(dims[g][k], 120) : k, of[k][s]]; });
      figs[m] = { label: m === "rows" ? "Rows" : text(labels[m], 120) || "Total", total: tot[s], top: g ? top.sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3) : top };
    });
    return { rows: d.rows.length, by: by, figs: figs };
  }
  //   briefOf(v) -> a kept summary cleaned (values only), or null; one kept before it held each figure is null too: it is made again
  //     when its source is next read, and the tile says the rows counted meanwhile
  function briefOf(v) {
    if (!v || typeof v !== "object" || !v.figs || typeof v.figs !== "object" || !(v.rows >= 0)) return null;
    var figs = {}; Object.keys(v.figs).slice(0, 41).forEach(function (m) {
      var f = v.figs[m]; if (!/^\w{1,40}$/.test(m) || !f || typeof f !== "object" || typeof f.total !== "number" || !isFinite(f.total)) return;
      figs[m] = { label: text(f.label, 120) || "Total", total: f.total, top: (Array.isArray(f.top) ? f.top : []).slice(0, 12).filter(function (x) { return Array.isArray(x) && typeof x[1] === "number" && isFinite(x[1]); }).map(function (x) { return [text(x[0], 120), x[1]]; }) };
    });
    return figs.rows ? { rows: Math.floor(v.rows), by: text(v.by, 40), figs: figs } : null;
  }
  function rowsOf(d) { var r = d && d.rows; return Array.isArray(r) ? r.length : isCut(r) ? r.n : 0; }
  // ---- a source's health kept with its head (step DA5b, decisions 9256 to 9261; the owner's D-13: "no row is read for a tile").
  //   issuesOf(d, table, checks) -> the issues of a whole record's kept checks, worked out once per list of rows and list of checks
  //     (the ledger's `once`, the very key the page's record asks under, so a save and the page that shows after it share one pass), on
  //     the table the page shows: `table`, or where it is null `derive(d)` (renamed, the reader's own columns after the file's), made
  //     inside that one pass, so a check of a column of one's own is worked out like any other
  //   health(d) -> { pass, found } | null: the record's health by the same rule, made from a whole record as it is kept (null for a
  //     head, for no column or no check kept); kept beside the head as `health` (the store's `cutFor`), so the home's tile
  //     reads no row as the app opens
  //   healthOf(v) -> a kept health cleaned (two counts), or null
  function issuesOf(d, table, checks) {
    var DR = P.datarules, L = P.ledger; if (!DR || !d || !Array.isArray(d.rows)) return null;
    var f = function () { return { issues: DR.check(table || derive(d), checks) }; };
    return (L && L.once ? L.once(d.rows, "checks:" + JSON.stringify([checks, d.calc || 0]), f) : f()).issues;
  }
  function health(d) {
    var DR = P.datarules; if (!DR || !d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
    var cs = DR.clean(d.checks); if (!cs.length) return null;
    var x = issuesOf(d, null, cs); return x ? DR.health(x) : null;
  }
  function healthOf(v) {
    var n = function (x) { return typeof x === "number" && isFinite(x) && x >= 0 ? Math.floor(x) : -1; };
    if (!v || typeof v !== "object") return null; var a = n(v.pass), b = n(v.found); return a < 0 || b < 0 || !(a + b) ? null : { pass: a, found: b };
  }
  // ---- Copy a data source (step DA4i, decisions 9172 to 9179; the owner, 22 December 2026, D-17: "there should be a capability where
  // users should be able to copy an existing data source and then modify it"; chosen "Your choice at copy time" and "Stands on its own").
  //   cells(d, o) -> the cells of a kept table as a sheet writes them: [[the file's own headers], ...a row's cells as text] (a month as
  //     "Jan 2026", a figure as its digits, a grouping by its name, nothing as ""), the one writing of a file's table as cells (the shell's
  //     Edit the figures writes a small one the same way, `pgCells`; step DA4c1 can ask this one). `o.from`, `o.to`: only those rows (in
  //     slices, the screen's turn between); `o.head === false`: no header row. null for a record without its rows. Nothing handed in changed.
  //   copyWays(d, o) -> what a copy of a source can be, each { as, name, line }: a typed or pasted source (`o.typed`) one way alone,
  //     "file" (the record whole, still typed: made at once, nothing asked); a file's source two, "A free sheet" (`as: "sheet"`) and
  //     "Another file source" (`as: "file"`), both at any size (a sheet has no ceiling since step DA4a3; before, a free sheet was greyed
  //     past the sheet's limit). It answers before the rows are read. [] for no table.
  //   copyName(name, taken) -> the copy's name by the one naming rule (`titled`): "<name> copy", then "<name> copy 2" ...
  //   copy(d, as, o) -> the copy's kept record, values only, nothing shared with the original (no list or object both hold): `as: "file"` the
  //     record whole (its rows, columns, groupings, figures, labels, month, kinds, the reader's own columns, links, renames, typed cells and
  //     sheet where they are) but a dashboard's own parts (`tpl`, `charts`, `filters`, `of`: its dashboards do not come along); its `source`
  //     kept (the file's name, a workbook's sheet), when its file was loaded said (`source.loaded`, else `o.loaded`). Nothing in a record ties
  //     it to the original's file arriving again: a folder or a drive followed is kept under the page's id (U12's `portal.watch`), so the
  //     copy's new id has none. `as: "sheet"`: the same but its rows: `typed` holds the cells (`cells`) to be read again by the reader as
  //     typed figures are, so the copy is a typed source in every way; `sheet` and the file's name go. `o.title` its name; `o.typed` (step HF8): the cells
  //     already written by `cells` (the shell writes a large table's in slices, the screen's turn between), taken as they are. null for a record
  //     not whole (a head), a drawn dashboard's or one with no column.
  var COPY_NOT = { tpl: 1, charts: 1, filters: 1, of: 1, rows: 1, dims: 1, typed: 1, title: 1 };
  function copyClone(v) { return v == null || typeof v !== "object" ? v : JSON.parse(JSON.stringify(v)); }
  // a grouping's value as its cell says it: empty where the file's cell is (step SV1). "Not given" is what a chart, a filter and the profile call it, never words of the file
  function written(name) { return name == null || name === "Not given" ? "" : name === "Not given\u200b" ? "Not given" : String(name); }      // (those words typed by a person carry a mark: PORTAL.filters.TYPED)
  // ---- the day a date gave (step IN2, decision 9785): `d.said` names the columns that have one, and each row holds them after its columns, in that
  // order: a day's number (its hour the part of a day after it), words that are no day, or null where the month says all; for a figure and a grouping (`d.told`) what its cell says beside what is kept ("n/a", words of more than 120 letters). `saidAt` where a column's
  // stands in a row (-1: it has none), `dayWords` how a day is written: 15 Feb 2026, 15 Feb 2026 14:30
  function saidAt(d, k) { var i = d && Array.isArray(d.said) ? d.said.indexOf(k) : -1; return i < 0 ? -1 : d.cols.length + i; }
  function dayAt(d, k) { return (d && d.told || []).indexOf(k) >= 0 || (d && d.sums || []).indexOf(k) >= 0 ? -1 : saidAt(d, k); }      // where a date's day stands: never the own words of a figure or of a grouping's cell
  function dayWords(v) {
    if (typeof v !== "number") return String(v == null ? "" : v); var n = Math.floor(v), s = Math.round((v - n) * 86400), two = function (x) { return (x < 10 ? "0" : "") + x; }; if (s === 86400) { n++; s = 0; }
    var x = new Date((n - 25569) * 86400000); return x.getUTCDate() + " " + MON[x.getUTCMonth()] + " " + x.getUTCFullYear() + (s ? " " + two(Math.floor(s / 3600)) + ":" + two(Math.floor(s / 60) % 60) + (s % 60 ? ":" + two(s % 60) : "") : "");
  }
  // how a column's figures are written (step IN2, part B, decision 9797), as the panel's card Number has it ({ k: "cur", cur, d }, { k: "pct", d }...): the one chosen for it (what it wears, `look.wear`, or its sheet's own where cells were
  // typed), else the file's (`forms`); null: plain. `d` the kept record
  function formOf(d, key) {
    if (!d) return null; var L = d.look && d.look.wear, k = d.sheet, t = d.typed, w, i; if (L && holds(L, key) && L[key].nf) return L[key].nf;
    if (k && Array.isArray(k.wr) && Array.isArray(t) && t.length) {
      i = labelled(t[headAt(d)] || []).indexOf((d.labels || {})[key]); w = k.wr.filter(function (x) { return Array.isArray(x) && x[0] === i; })[0]; w = w && w[1] && w[1].nf || null;
      if (!d.source || !d.source.whole || JSON.stringify(w) !== JSON.stringify((d.source.wear || {})[key] || null)) return w;      // a workbook's sheet as it is wears its file's forms cell by cell (`source.wear`, F306): only another one is the reader's choice; else the column's own form stands
    }
    return d.forms && holds(d.forms, key) ? d.forms[key] : null;
  }
  // what the columns of figures of a workbook's sheet wear as it comes in, by their keys (`source.wear`); null: none
  function worn(d) {
    var l = labelled((d.typed || [])[headAt(d)] || []), o = {}; (d.sums || []).forEach(function (key) { var i = l.indexOf((d.labels || {})[key]); d.sheet.wr.forEach(function (x) { if (i >= 0 && x[0] === i) o[key] = x[1].nf; }); }); return Object.keys(o).length ? o : null;
  }
  // a figure of the record as its cell is typed: 25 of a column of per cents is "25%", 10.5 of one of dollars "$10.50", with every decimal it has, 0.604166667 of one of hours "14:30"
  function figWords(v, nf, own) { return (nf || own) && P.cells ? P.cells.rules.figWords(v, nf, own) : v == null ? "" : String(v); }
  // the form the file itself writes a column of figures in (`forms`), null where it writes plain figures: what a record's figure means (a file's per cents are kept as written), whatever form was chosen in the app
  function filed(d, key) { return d && d.forms && holds(d.forms, key) ? d.forms[key] : null; }
  // whether a column's figures are per cents as the file writes them (25 for 25%, a quarter): only where the file itself writes per cents, whatever form is laid over them (Money, Number). A per cent
  // chosen in the app on plain figures leaves them the figures they are (120 is 12,000%): asked by the downloaded workbook and the formulas of other sources, as the cell's words say it (`figWords`)
  function perKept(d, key) { var f = filed(d, key); return !!f && f.k === "pct"; }
  // whether a newer file brings the days of dates kept as months before (said once, as it is used): `old`, `nw` the record and the file under its keys
  function daysCome(old, nw) { return !!old && !!nw && (nw.said || []).some(function (k) { return dayAt(nw, k) >= 0 && (old.cols || []).indexOf(k) >= 0 && (old.said || []).indexOf(k) < 0; }); }
  function monthIn(n) { return new Date((Math.floor(n) - 25569) * 86400000).toISOString().slice(0, 7); }      // the month a day stands in, "2026-02"
  function firstDay(m) { return Date.UTC(+m.slice(0, 4), +m.slice(5) - 1, 1) / 86400000 + 25569; }      // and a month's first day
  // ---- a source hurt before step HF4 (the point F339): until then a change of kind wrote 0 into a figure's cell that held words, a day or nothing, lost the words, and named a figure's empty cell
  // "null" when it was made a grouping. The reader never keeps such a thing (plan step NF1: a cell that is no figure is no value; "null" is no name), so it is told exactly:
  //   under a figure, a row the record names among its words (`words`) that holds 0 and no words after its columns; a row that holds 0 beside a day, or beside words with no digit in them;
  //   under a grouping, the name "null".
  // What an empty cell became under a figure cannot be told from a true 0, the words are gone from the record (a typed source's still stand in its sheet), and nobody can tell that another
  // figure lost its money or its per cent: nothing is changed by itself, what can be told is said, with the ways out.
  // `zeroed(d)` -> [{ key, name, n, said }] a column each, [] where the rows are not in or nothing can be told
  function zeroed(d) {
    var out = [], L, way; if (!d || !Array.isArray(d.rows) || !Array.isArray(d.cols)) return out; L = renamed(d).labels;
    way = Array.isArray(d.typed) && d.typed.length > 1 ? "Change a cell in Edit and save to have them read again." : "Upload the file again or bring back an earlier version to have them as they were.";
    d.cols.forEach(function (k) {
      var at = d.cols.indexOf(k), t = saidAt(d, k), n = 0, i, r, names = (d.dims || {})[k], nul = Array.isArray(names) ? names.indexOf("null") : -1, fig = (d.sums || []).indexOf(k) >= 0, l = fig ? (d.words || {})[k] : null, seen = {};
      if (fig && Array.isArray(l)) l.forEach(function (i) { var r = d.rows[i]; if (r && r[at] === 0 && (t < 0 || r[t] == null)) { n++; seen[i] = 1; } });
      if (fig && t >= 0) for (i = 0; i < d.rows.length; i++) { r = d.rows[i]; if (r[at] === 0 && !seen[i] && (typeof r[t] === "number" || (typeof r[t] === "string" && !/[0-9]/.test(r[t])))) n++; }
      if (!fig && nul >= 0) for (i = 0; i < d.rows.length; i++) if (d.rows[i][at] === nul) n++;
      if (n) out.push({ key: k, name: String(L[k] == null ? k : L[k]), n: n, said: (fig ? (n === 1 ? "1 cell that held no figure stands as 0" : n + " cells that held no figure stand as 0") + " since its kind was changed, and its empty cells may too. " : (n === 1 ? "1 empty cell is named null" : n + " empty cells are named null") + " since its kind was changed. ") + way });
    });
    return out;
  }
  // what the cells of one column say, the one writing of a kept record's cell (`cells` writes every column by it; Column kinds reads a column's own words by it, so a kind changed never changes
  // what a cell holds: step HF4): its own words where the row keeps them after its columns, else the month, the figure in its column's form, the grouping's name; "" an empty cell. -> function (the row's value, the row)
  function says(d, k) {
    var at = saidAt(d, k), sums = Array.isArray(d.sums) ? d.sums : [], names = Array.isArray((d.dims || {})[k]) ? d.dims[k] : [], fig = k !== "month" && sums.indexOf(k) >= 0, nf = fig ? formOf(d, k) : null, own = fig ? filed(d, k) : null;
    var way = k === "month" ? function (v) { return /^\d{4}-\d{2}$/.test(String(v)) ? MON[+String(v).slice(5, 7) - 1] + " " + String(v).slice(0, 4) : ""; } : fig ? function (v) { return figWords(v, nf, own); } : function (v) { return written(names[v]); };
    return at < 0 ? way : function (v, r) { return r[at] == null ? way(v) : dayWords(r[at]); };
  }
  function cells(d, o) {
    o = o || {}; if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows)) return null;
    var cols = d.cols, labels = d.labels || {}, n = d.rows.length;
    var from = Math.max(0, Math.floor(+o.from || 0)), to = Math.min(n, o.to == null ? n : Math.floor(+o.to || 0)), out = o.head === false ? [] : [cols.map(function (k) { return String(labels[k] == null ? k : labels[k]); })];
    var ways = cols.map(function (k) { return says(d, k); });
    for (var i = from; i < to; i++) { var r = d.rows[i], c = new Array(ways.length); for (var j = 0; j < ways.length; j++) c[j] = ways[j](r[j], r); out.push(c); }
    return out;
  }
  function copyWays(d, o) {
    o = o || {}; if (!d || typeof d !== "object" || d.of || !Array.isArray(d.cols) || !d.cols.length) return [];
    if (o.typed) return [{ as: "file", name: "A copy", line: "" }];
    return [{ as: "sheet", name: "A free sheet", line: "Every cell is yours to change, with formulas anywhere." },      // at any size: a sheet has no ceiling (step DA4a3)
      { as: "file", name: "Another file source", line: "Keeps the file's columns as they are read; a newer file can be loaded into it later." }];
  }
  function copyName(name, taken) { return titled((text(name, 55) || "Data source") + " copy", taken); }
  function copy(d, as, o) {
    o = o || {}; if (!d || typeof d !== "object" || d.of || !Array.isArray(d.cols) || !d.cols.length || !Array.isArray(d.rows)) return null;
    var sheet = as === "sheet", out = {};
    Object.keys(d).forEach(function (k) { if (!COPY_NOT[k]) out[k] = copyClone(d[k]); });
    out.title = text(o.title, 60) || text(d.title, 60);
    var src = out.source && typeof out.source === "object" ? out.source : { file: "", rows: d.rows.length };
    if (!src.loaded && o.loaded) src.loaded = String(o.loaded);
    if (sheet) {
      delete out.reads; out.typed = Array.isArray(o.typed) ? o.typed : cells(d); out.rows = []; out.dims = {}; Object.keys(d.dims || {}).forEach(function (k) { out.dims[k] = []; }); delete out.sheet;
      out.source = { file: "Typed figures.csv", rows: d.rows.length };
      return out;
    }
    out.source = src;
    var rows = new Array(d.rows.length); for (var i = 0; i < rows.length; i++) rows[i] = d.rows[i].slice(); out.rows = rows;      // a row's cells are values: a slice is a copy
    out.dims = {}; Object.keys(d.dims || {}).forEach(function (k) { out.dims[k] = Array.isArray(d.dims[k]) ? d.dims[k].slice() : copyClone(d.dims[k]); });
    if (Array.isArray(d.typed)) out.typed = d.typed.map(function (r) { return Array.isArray(r) ? r.slice() : r; });
    return out;
  }
  // ---- A file's table worked as a look (step DA4e1, decisions 9240 to 9249; the owner, 20 December 2026, D-6: "hide and unhide, widths
  // with auto-fit, row height (Compact, Normal, Tall on a file's table), columns moved"; "A layout is a look, never data."). A look is
  // values kept with the source's record (`look`), by the columns' keys, and only what differs from the table as the file gives it:
  //   { order: [key, ...] (every column, in the reader's order), hide: [key, ...], cw: { key: inches }, hold: n (how many of the columns
  //     shown stand held at the left), rows: "compact" | "tall", and since step OE1 wear, top, end, tb, high: what whole columns, their headings and the table
  //     wear (PORTAL.cells `worns`, `wearing`, `wornKept`) }
  // `cols` is the table's columns in the file's order (keys, or values with a `key`). Nothing here reads a row or changes the data.
  //   clean(look, cols) -> the look as it is kept: unknown keys dropped (a column that is gone drops out), a new column after those
  //     in its order, never every column hidden, widths 0.4 to 12 inches; without `cols` only its shape is cleaned
  //   mine: { key: [names] } the order of one's own of a column's values (step FL2, D36): followed by the sheet, by a chart's By name, a table and a filter's list
  //   tot: { key: "sum" | "avg" } what a person chose for a figure of their own, added up or averaged (step R-Total-1, decision 10205); a file's column has its Kind in the record, never here
  //   apply(cols, look) -> { cols: [{ key, at (its place in the file's order), w (inches; 0: as wide as it needs) }] the columns as the
  //     grid draws them, hold, rows ("compact" | "normal" | "tall"), hidden: [key, ...] in the file's order }
  //   the acts, each (look, cols, ...) -> the look after it: hide(key) (the last column shown stays), show(key), showAll(),
  //     move(key, to) (to stand before the column now shown at place `to`; past the last: at the end), size(key, inches),
  //     fit(key, inches) (a width worked out from its contents: never past 4 inches by itself), hold(n), rows(kind)
  var LOOK_FIT = 4, LOOK_ROWS = { compact: 1, tall: 1 };
  function lookKeys(cols) { return Array.isArray(cols) ? cols.map(function (c) { return String(c && typeof c === "object" ? c.key : c); }) : null; }
  function lookClean(look, cols) {
    var l = look && typeof look === "object" ? look : {}, keys = lookKeys(cols), has = {}, out = {}, seen = {}, uniq = function (a) { var u = {}; return (Array.isArray(a) ? a : []).filter(function (k) { if (typeof k !== "string" || k.length > 120 || u["k" + k] || (keys && !has["k" + k])) return false; u["k" + k] = 1; return true; }).slice(0, 2000); };
    if (keys) keys.forEach(function (k) { has["k" + k] = 1; });
    var order = uniq(l.order), hide = uniq(l.hide), cw = {}, n = 0;
    if (keys) { order.forEach(function (k) { seen["k" + k] = 1; }); order = order.concat(keys.filter(function (k) { return !seen["k" + k]; })); if (order.join("\n") === keys.join("\n")) order = []; if (hide.length >= keys.length) hide = []; }
    Object.keys(l.cw && typeof l.cw === "object" ? l.cw : {}).slice(0, 2000).forEach(function (k) { var v = +l.cw[k]; if (k.length > 120 || (keys && !has["k" + k]) || !(v > 0) || !isFinite(v)) return; cw[k] = Math.max(0.4, Math.min(12, Math.round(v * 100) / 100)); n++; });
    var hold = Math.floor(+l.hold) || 0; hold = Math.max(0, keys ? Math.min(hold, keys.length - hide.length - 1) : Math.min(hold, 2000));
    var mine = {}, nm = 0; Object.keys(l.mine && typeof l.mine === "object" ? l.mine : {}).slice(0, 200).forEach(function (k) { var u = {}, v = (Array.isArray(l.mine[k]) ? l.mine[k] : []).map(String).filter(function (t) { if (!t || t.length > 500 || u["k" + t]) return false; return (u["k" + t] = 1); }).slice(0, 1000); if (k.length > 120 || (keys && !has["k" + k]) || v.length < 2) return; mine[k] = v; nm++; }); if (nm) out.mine = mine;      // the order of one's own of a column, by its values' names (step FL2, D36)
    var tot = {}, nt = 0; Object.keys(l.tot && typeof l.tot === "object" ? l.tot : {}).slice(0, 200).forEach(function (k) { if (!/^f[a-z0-9]{1,24}$/i.test(k) || (keys && !has["k" + k]) || typeof l.tot[k] !== "string" || !holds(TOTS, l.tot[k])) return; tot[k] = l.tot[k]; nt++; }); if (nt) out.tot = tot;
    var per = {}, np = 0; Object.keys(l.per && typeof l.per === "object" ? l.per : {}).slice(0, 2000).forEach(function (k) { if (k.length > 120 || (keys && !has["k" + k]) || !(l.per[k] === 1 || l.per[k] === 2 || l.per[k] === 3)) return; per[k] = l.per[k]; np++; }); if (np) out.per = per;      // the acts that made a column a per cent (step R-Total-2, `perOf`)
    if (order.length) out.order = order; if (hide.length) out.hide = hide; if (n) out.cw = cw; if (hold > 0) out.hold = hold; if (LOOK_ROWS[l.rows] === 1) out.rows = l.rows;
    if (P.cells && P.cells.wornKept) Object.assign(out, P.cells.wornKept(l, keys ? function (k) { return !!has["k" + k]; } : null));      // what its columns wear and the table's own look (step OE1), by the sheet's one cleaner
    return out;
  }
  function lookApply(cols, look) {
    var keys = lookKeys(cols) || [], l = lookClean(look, keys), at = {}, off = {}; keys.forEach(function (k, i) { at["k" + k] = i; }); (l.hide || []).forEach(function (k) { off["k" + k] = 1; });
    return { cols: (l.order || keys).filter(function (k) { return !off["k" + k]; }).map(function (k) { return { key: k, at: at["k" + k], w: (l.cw && l.cw[k]) || 0 }; }), hold: l.hold || 0, rows: l.rows || "normal", hidden: keys.filter(function (k) { return off["k" + k]; }) };
  }
  function lookAct(fn) { return function (look, cols) { var keys = lookKeys(cols) || [], l = JSON.parse(JSON.stringify(lookClean(look, keys))); fn.apply(null, [l, keys, lookApply(keys, l).cols.map(function (c) { return c.key; })].concat(Array.prototype.slice.call(arguments, 2))); return lookClean(l, keys); }; }
  var lookSize = function (l, keys, shown, key, v) { l.cw = l.cw || {}; if (+v > 0) l.cw[String(key)] = +v; else delete l.cw[String(key)]; };
  // a look follows its column to the key it has now (F335, decision 10009): a newer file that writes a column in another kind (a word among its figures before, figures alone now, or the
  // other way round) gives the column a new key (PORTAL.ingest.page.align), and what was kept by the key before would stay behind. `to`: { the key before: the key now }
  //   follow(look, to) -> the look with every place that names a column (order, hide, cw, wear, top, end, the table's colour rules and filters) named by the key it has now
  function lookFollow(look, to) {
    var l = look && typeof look === "object" ? look : {}, key = function (k) { return typeof k === "string" && Object.prototype.hasOwnProperty.call(to, k) ? to[k] : k; }, out; if (!to || !Object.keys(to).length) return l; out = Object.assign({}, l);
    ["order", "hide"].forEach(function (n) { if (Array.isArray(l[n])) out[n] = l[n].map(key); });
    ["cw", "wear", "top", "end", "mine", "per"].forEach(function (n) { var q = l[n], o = {}; if (!q || typeof q !== "object") return; Object.keys(q).forEach(function (k) { o[key(k)] = q[k]; }); out[n] = o; });
    if (l.tb && typeof l.tb === "object") { out.tb = Object.assign({}, l.tb); ["cv", "fl"].forEach(function (n) { if (Array.isArray(l.tb[n])) out.tb[n] = l.tb[n].map(function (r) { if (!r || typeof r !== "object") return r; var x = Object.assign({}, r, { c: key(r.c) }); if (n === "cv" && r.f !== undefined) x.f = key(r.f); return x; }); }); }
    return out;
  }
  var LOOK = { clean: lookClean, apply: lookApply, follow: lookFollow, FIT: LOOK_FIT,
    hide: lookAct(function (l, keys, shown, key) { var p = shown.indexOf(String(key)); if (p < 0 || shown.length < 2) return; l.hide = (l.hide || []).concat([String(key)]); if (p < (l.hold || 0)) l.hold--; }),
    show: lookAct(function (l, keys, shown, key) { l.hide = (l.hide || []).filter(function (k) { return k !== String(key); }); }),
    showAll: lookAct(function (l) { delete l.hide; }),
    move: lookAct(function (l, keys, shown, key, to) {
      key = String(key); var p = shown.indexOf(key), order = l.order || keys.slice(); to = Math.max(0, Math.min(shown.length, Math.floor(+to) || 0)); if (p < 0 || to === p || to === p + 1) return;
      var before = to < shown.length ? shown[to] : null; order = order.filter(function (k) { return k !== key; }); order.splice(before == null ? order.length : order.indexOf(before), 0, key); l.order = order;
    }),
    size: lookAct(lookSize), fit: lookAct(function (l, keys, shown, key, v) { lookSize(l, keys, shown, key, Math.min(LOOK_FIT, +v || 0)); }),
    hold: lookAct(function (l, keys, shown, n) { l.hold = Math.floor(+n) || 0; }), rows: lookAct(function (l, keys, shown, kind) { l.rows = kind; }) };
  function loaded(d) { return !d || !isCut(d.rows); }
  // ---- why a source's data is not changed on its page, and the ways out (step OE1; the owner, 23 December 2026: "maintaining the sanity of an existing data source which is
  // connected to a dashboard is key"): two sentences, said alike by the page's quiet line, a greyed tile, a cell typed in and the card About.
  //   kept({ used: [name], far: how many charts on slides and other pages }) -> { why, way }
  function keptSaid(o) {
    var u = (o.used || []).map(function (t) { return text(t, 60); }).filter(function (t, i, a) { return t && a.indexOf(t) === i; }), n = u.length, far = +o.far || 0;
    return { why: "Its data is kept as it was brought in" + (n === 1 ? ", because " + u[0] + " reads it" : n === 2 ? ", because " + u[0] + " and " + u[1] + " read it" : n > 2 ? ", because " + u[0] + ", " + u[1] + " and " + (n - 2) + " more read it" : far ? (far === 1 ? ", because a chart on a slide or another page reads it" : ", because charts on slides or other pages read it") : o.unread ? ", because your slides have not been read yet and one may read it" : "") + ".",
      way: "To change it, copy this data source or correct the file." };
  }
  // ---- A workbook's formulas, come in alive (step MS1b, decisions 9804 to 9811; the owner, 23 December 2026: "if the file has formulas, our
  // engine should be able to handle that very well", "Keep them live"). The reader hands what a sheet's cells held beside their last figures
  // (`fm`), and where the table it kept came from; here they become what a file's source keeps once it holds more than its rows: its words as
  // a sheet (`typed`, the one writing of a table as cells) and its kept sheet's formulas (`sheet.fm`: [row, column, "=…", 1 where the app does
  // not work it out]), each said anew for where its cells stand here by the one rule (PORTAL.formula.come). The words are the file's own
  // figures: nothing is worked out as a file comes in. Values in, values out.
  //   fm { list: [[the sheet's row, its column, the formula's text | null, a shared formula's number?]] in the sheet's order (a shared
  //        formula's first cell holds its text, the others null: the same formula so many rows and columns on),
  //        rows: [the sheet's row of the headings, then of each kept row], cols: [the sheet's column of each column here] }
  //   formulas(d, fm) -> null where no cell of the table holds one, else { typed, sheet: { v: 2, fm }, said: { n: how many came in,
  //     kept: how many keep the file's figure, by?: { a column's key: its reason where the formula's words do not say it }, why: { "fn:NAME" | "name:WORD" | "sheet" | "cell" | "column" | "day" | "tongue" | "other" | "array" | "read" | "part:NAME": how many } } }
  //   formulasSaid(said) -> the one line after bringing in ("124 formulas came in; 3 keep the file's figure."), "" where none came in
  // a workbook read for the page (PORTAL.ingest.sheets), each sheet with the language its workbook writes months and days in (`notes.tg`, step MN2), found once from all of its sheets, ticked or not.
  // Every place of the page that reads a workbook asks here; the reader itself knows nothing of a formula
  function sheets(name, file, map) {
    return P.ingest.sheets(name, file, map).then(function (all) {
      // formulas that ask a later function (step FN3) are read once those functions' rules are there, so each comes in as it will stay; where they do not come the file is refused in words
      var F = P.formula; return F && F.ready && !F.born() && all.some(function (o) { var fm = o.notes && o.notes.fm; return !!fm && F.later(JSON.stringify(fm.list)); }) ? F.ready(true).then(function () { return all; }) : all;
    }).then(function (all) {
      var F = P.formula, l = all.filter(function (o) { return o.notes && o.notes.grid; }); if (!F || !F.tongues) return all;
      var by = {}, names = l.map(function (o, i) { by[String(o.sheet).toLowerCase()] = { id: "sheet" + i }; return o.sheet; });      // each with the workbook round it, as its formulas are read below
      F.tongues(l.map(function (o, i) { var g = o.notes.grid; return { list: o.notes.fm ? o.notes.fm.list : [], rows: g.rows, at: g.at, n: g.n, m: g.m, id: "sheet" + i, round: round({ id: "sheet" + i, sheet: o.sheet, book: o.notes.book }, by, names, {}) }; })).forEach(function (x, i) { var t = l[i].notes; t.tg = x; if (t.fm) t.fm.tg = x; }); return all;
    });
  }
  // `fm.tg` { id, still } (PORTAL.formula.tongues, step MN2): the language the workbook writes its months and days in, found as the file was read; names of one the app does not know stay the file's (the reason "tongue")
  function tongued(sheet, tg) { if (tg && tg.id && tg.id !== "en" && tg.id !== "?") sheet.tg = tg.id; return sheet; }      // the sheet keeps it (`tg`), so TEXT answers in it wherever the sheet is worked out
  // `whole` (step WB1): the sheet as the reader hands it ({ rows: its words, at: the sheet's row of each, n, m }). It stands as it is, every cell at its own address, so nothing is said anew: a formula
  // reads what it read there (a cell over the headings, a total row, an empty row), and its place is the sheet's own. A cell's words are read from it here, by that address: no caller hands them, so none leaves them out (step MN2, 10074)
  // `bk` (step WB1b): the workbook round the sheet, as PORTAL.formula.come asks it ({ name, table, sheet, run }, made by `formulasAll`); the result then says what the sheet reads of other tabs (`reads`: their ids)
  function formulas(d, fm, whole, bk) {
    var F = P.formula; if (!F || !F.come || !d || !fm || !Array.isArray(fm.list) || !fm.list.length || !Array.isArray(fm.rows) || !Array.isArray(fm.cols)) return null;
    var tg = fm.tg || (whole && F.tongues ? F.tongues([Object.assign({ list: fm.list }, whole)])[0] : { id: "en" }), rowAt = new Map(), colAt = new Map(), first = {}, out = [], kept = 0, why = {}, by = {}, mon = d.cols.indexOf("month"), reads = [];
    if (!whole) fm.rows.forEach(function (r, i) { rowAt.set(r, i); }); fm.cols.forEach(function (c, j) { colAt.set(c, j); });
    // `own(c)`: which of the table's columns stands in the place `c` (the sheet's own column where the sheet stands whole), -1 for none
    var own = whole ? function (c) { return colAt.has(c) ? colAt.get(c) : -1; } : function (c) { return c; }, day = function (c) { return !!days[own(c)]; };
    var o = whole ? { row: function (r) { return r >= 0 && r < whole.n ? r : -1; }, col: function (c) { return c >= 0 && c < whole.m ? c : -1; }, days: day } : { row: function (r) { return rowAt.has(r) ? rowAt.get(r) : -1; }, col: function (c) { return colAt.has(c) ? colAt.get(c) : -1; }, days: day };
    // the columns that show months where the file holds days (the month's own, and a grouping whose every name is a month or a day): a formula
    // that stands in one or reads one keeps the file's figure, until the day itself is kept (the coordinator's review, 24 December 2026: 46112 for 18 Apr); a column that keeps its days (`d.said`, step IN2) is read as they are
    var days = {}; if (mon >= 0 && saidAt(d, "month") < 0) days[mon] = 1; d.cols.forEach(function (k, j) { if (saidAt(d, k) >= 0) return; var n = (d.dims || {})[k]; if (Array.isArray(n) && n.length && n.every(function (w) { return w == null || w === "Not given" || /^\d{4}-\d{2}(-\d{2})?$/.test(String(w)); }) && n.some(function (w) { return /^\d{4}-\d{2}/.test(String(w)); })) days[j] = 1; });
    var typed = whole ? null : cells(d), line = whole ? new Map(whole.at.map(function (r, i) { return [r, whole.rows[i]]; })) : null; o.text = function (r, c) { var w = whole ? line.get(r) : typed[r]; return (w && w[c]) || ""; }; if (bk && whole) { o.name = bk.name; o.table = bk.table; o.sheet = bk.sheet; o.run = bk.run; o.all = bk.all; o.named = bk.named; }
    o.stands = !!whole || (fm.rows.every(function (r, i) { return r === i; }) && fm.cols.every(function (c, i) { return c === i; })); o.asks = [];      // (step FN3) whether every cell stands here at its own address of the file, and the tabs a formula names by words
    var take = function (q) {
      if (!Array.isArray(q)) return; var t = q[2], si = q[3], m;
      if (si != null) { if (typeof t === "string") first[si] = { r: q[0], c: q[1], t: t }; else { m = first[si]; t = m ? F.shift("=" + m.t.replace(/^=/, ""), q[0] - m.r, q[1] - m.c) : null; } }
      var r = o.row(q[0]), c = o.col(q[1]); if (r < (whole ? 0 : 1) || c < 0 || typeof t !== "string" || !t) return;      // a cell the table does not hold (a total under it, a title over it): none of its formulas
      o.at = [q[0], q[1], r, c]; o.names = false; o.asks = []; var big = Array.isArray(q[4]) ? q[4] : null; o.arr = q[4] ? 1 : 0; var x = q[4] === 1 || q[4] === true ? { fm: ("=" + t.replace(/^=/, "")).slice(0, 2000), ff: 1, why: "array" } : F.come(t, o); if (!x.ff && day(c)) x = { fm: x.fm, ff: 1, why: "day" };
      if (!x.ff && F.later(x.fm) && Math.abs(Number(o.text(r, c))) > 1e15) x = { fm: x.fm, ff: 1, why: "big" };      // (step FN3) an answer beyond what a cell here holds to its last digit (FACT(20)): the file's figure stays, with its reason, as before the function was known
      if (!x.ff && o.names && (tg.id === "?" || (tg.still || []).indexOf(q[1]) >= 0)) x = { fm: x.fm, ff: 1, why: tg.why || "tongue" };
      if ((q[4] === 2 || big) && !x.ff && x.fm.indexOf("'#") >= 0) x = { fm: ("=" + t.replace(/^=/, "")).slice(0, 2000), ff: 1, why: "array1" };      // (step WB1b) an array formula of one cell that reads another sheet kept the file's figure before it could be read, and keeps it: the engine works no array out over another sheet's cells (point D109)      // an array over several cells is worked out by the file alone      // the month's column shows months: a day worked out there waits for the day itself to be kept
      if (x.ff) { kept++; why[x.why] = (why[x.why] || 0) + 1; var k = d.cols[own(c)]; if (k && !/^(fn|name|sheet):|^sheet$/.test(x.why) && !by[k]) by[k] = x.why; }      // `by`: a column's reason where the formula's own words do not say it
      else if (x.fm.indexOf("'#") >= 0) F.fars(x.fm).forEach(function (q) { if (reads.indexOf(q[0]) < 0) reads.push(q[0]); });      // the tabs it reads (step WB1b)
      if (!x.ff) o.asks.forEach(function (id) { if (reads.indexOf(id) < 0) reads.push(id); });
      if (x.ff && q[5] && typed && typed[r] && !typed[r][c]) typed[r][c] = String(q[5]);      // the file's own error is its answer, not an empty cell
      out.push(x.ff ? [r, c, x.fm, 1] : [r, c, x.fm]); if (x.ff) return; if (q[4] && F.before(x.fm)) fa.push([r, c]);
      // (step FN2) one that fills several cells: they stand together here too, none of the table left out between them
      if (big) { var in1 = r + big[0] <= (whole ? whole.n : typed.length) && c + big[1] <= Math.max(whole ? whole.m : 0, d.cols.length); for (var i1 = 1; in1 && i1 < big[0]; i1++) in1 = o.row(q[0] + i1) === r + i1; for (i1 = 1; in1 && i1 < big[1]; i1++) in1 = o.col(q[1] + i1) === c + i1; (in1 ? ov : lone).push([r, c, big[0], big[1]]); }
    }, fa = [], ov = [], lone = [];
    fm.list.forEach(take);
    if (!out.length) return null;
    // an answer of several cells is the app's own only where it has the very size it has in its file; else the file's figures stay, every one of them
    if (ov.length || lone.length) {
      var X = P.cells, sh1 = X && X.sheet ? X.sheet(tongued(Object.assign({ v: 2, plain: 1, own: "~" }, whole ? { rows: whole.rows, at: whole.at, n: whole.n, m: whole.m } : { rows: typed }, { fm: out, fa: fa, ov: ov }), tg)) : null;
      lone = lone.concat(ov.filter(function (q) { var x = sh1 ? X.result(sh1, q[0], q[1]) : null; return !x || !x.box || x.box[0] !== q[2] || x.box[1] !== q[3]; })); ov = ov.filter(function (q) { return lone.indexOf(q) < 0; });
      lone.forEach(function (q) { fa = fa.filter(function (y) { return y[0] !== q[0] || y[1] !== q[1]; }); out.forEach(function (y) { if (y[0] === q[0] && y[1] === q[1] && !y[3]) { y[3] = 1; kept++; why.array = (why.array || 0) + 1; var k = d.cols[own(q[1])]; if (k && !by[k]) by[k] = "array"; } }); });
    }
    out.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var said = { n: out.length, kept: kept, why: why, at: 1, tg: tg.id }; if (Object.keys(by).length) said.by = by;
    return { typed: typed, sheet: tongued(Object.assign({ v: 2, fm: out }, ov.length ? { ov: ov.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }) } : null, fa.length ? { fa: fa } : null), tg), said: said, reads: reads };
  }
  // (step R-Form-2, F452) the formulas of a sheet that stands, said anew for the table that rows are added to: that table has its headings in row 1 and its rows one under another, where the sheet may have a title over them, an
  // empty row among them or a total under them. `L`: { at: the sheet's row of each row of the table, head: of its headings, cols: the sheet's column of each of its columns, n, m, words(r, c): what a cell shows, nf(r, c) }.
  // `was(r, c)`: what a cell of it answers, as PORTAL.cells.result has it.
  // A formula goes to the row its line now has and lives on only where it answers there, over the figures that stood, what it answered (`sameSaid`); one that reads a cell the table does not hold, or answers another figure,
  // keeps the figure it had, with why ("cell"). -> { fm, ov, fa, by: { a column's place: "cell" }, same } , `same` where every row and column stands where it stood, so nothing is said anew
  // whether two answers are one: figures by what they are, never by the words they are drawn with (12% is 0.12 under every form; a day and an hour their number), to the last digit a figure is worked out to, words by their
  // letters, an error by its sign. `x` the answer that stood, `y` the new one, each { v, t }: a day or an hour whose words cannot say its figure whole is the same within those words' own last digit, and only then. `nf`: the
  // form the cell had (under Text a figure is its words)
  function sameSaid(x, y, nf) {
    var one = function (q) { var v = q ? q.v : null; return v === null || v === undefined ? "" : typeof v === "object" ? (v.e ? v.e : v.w !== undefined ? v.w : v) : typeof v === "number" && nf && nf.k === "text" ? P.formula.numSay(v) : v; }, a = one(x), b = one(y), d, w; if (a === b) return true;
    if (typeof a !== "number" || typeof b !== "number") return false; d = Math.abs(a - b); if (d <= 1e-12 * (a && b ? Math.max(Math.abs(a), Math.abs(b)) : 1)) return true;
    if (x.t !== y.t || P.cells.rules.tnum(x.t)) return false; w = P.cells.rules.tdate(x.t); return !!w && Math.abs(w.v - a) > 1e-12 * Math.abs(a);
  }
  function stoodFm(k, L) {
    var F = P.formula, X = P.cells, l = Array.isArray(k.fm) ? k.fm : [], ov = k.ov || [], fa = k.fa || [], n = L.at.length, R = new Map(), C = new Map(), i, plain, s, out = { fm: [], ov: [], fa: [], by: {} }, dead = {}, doubt = [], live, is = function (q) { return q[0] + "," + q[1]; };
    if (!L.head && L.n <= n + 1 && L.at.every(function (r, j) { return r === j + 1; }) && L.cols.every(function (c, j) { return c === j; })) return { fm: l, ov: ov, fa: fa, by: {}, same: true };
    R.set(L.head, 0); L.at.forEach(function (r, j) { R.set(r, j + 1); }); L.cols.forEach(function (c, j) { if (c >= 0) C.set(c, j); });
    // where the lines of the sheet went, in runs as PORTAL.formula.moved takes them; what lies past its end goes on lying past the end
    var runs = function (M, end, far, to) { var o = []; for (i = 0; i < end; i++) { var b = M.has(i) ? M.get(i) - i : null, e = o[o.length - 1]; if (e && e[2] === b) e[1] = i; else o.push([i, i, b]); } o.push([end, far, to]); o.still = 1; return o; }, up = function (M) { var a = -1; return Array.from(M.keys()).sort(function (x, y) { return x - y; }).every(function (x) { var y = M.get(x), ok = y > a; a = y; return ok; }); };
    var PR = runs(R, L.n, 9999999, n + 1 - L.n), PC = runs(C, L.m, 99999, null); if (!up(R) || !up(C)) return out;
    var word = function (r, c) { var a = r ? L.at[r - 1] : L.head, b = L.cols[c]; return b < 0 ? "" : String(L.words(a, b)); }, had = function (r, c) { return L.was(L.at[r - 1], L.cols[c]); }, form = function (q) { return L.nf ? L.nf(q[0], q[1]) : null; };
    var big = {}; ov.forEach(function (q) { big[is(q)] = q; });
    l.forEach(function (q) {
      var r = R.get(q[0]), c = C.get(q[1]), t, x, b; if (!r || c === undefined) return; if (q[3]) { out.fm.push([r, c, q[2], 1]); return; }      // (a title's, a total's: none of the table)
      t = F.moved(q[2], PR, PC, 10000000, 100000); x = t.split("#REF!").length > q[2].split("#REF!").length ? null : t; b = big[is(q)];
      if (x && b) { for (i = 1; i < b[2]; i++) if (R.get(q[0] + i) !== r + i) x = null; for (i = 1; i < b[3]; i++) if (C.get(q[1] + i) !== c + i) x = null; }
      if (x && !/\bRAND(BETWEEN|ARRAY)?\(/i.test(x) && !(F.lex(x) || []).some(function (t) { return t.k === "ref" && t.all === "col"; })) {      // (a whole column named, =SUM(B:B): it is to follow its column, whatever comes under it)
        if (!s) { plain = []; for (i = 0; i <= n; i++) plain.push(L.cols.map(function (z, j) { return word(i, j); })); s = X.sheet({ rows: plain, plain: 1, own: L.own, tg: k.tg }); }
        var says = function (t) { var z0, y = X.trial(s, t, r, c, form(q)); z0 = had(r, c); return !!y && (!!y.aw || !!(z0 && z0.aw) || sameSaid(z0, y, form(q))); };      // (`aw`: what it reads is not read yet)
        if (!says(x)) { if (/\b(ROW|COLUMN)\(/i.test(x) && (b = F.here(q[2], x, [q[0], q[1], r, c])) && says(b)) x = b; else doubt.push([r, c, q]); }      // (one that asks which row it stands in, a number for each line, goes on counting as it did)
      }
      if (x) out.fm.push([r, c, x]); else { out.fm.push([r, c, q[2], 1]); out.by[c] = "cell"; dead[is(q)] = 1; }
    });
    // one that says another figure over the figures as they are written is asked once more over the formulas themselves, all of them alive, so that no last digit decides; still another one, it keeps the figure it had
    if (doubt.length) { live = X.sheet({ v: 2, rows: plain, plain: 1, own: L.own, tg: k.tg, fm: out.fm }); doubt = doubt.filter(function (y) { return !sameSaid(had(y[0], y[1]), X.result(live, y[0], y[1]), form(y[2])); }); l = {}; doubt.forEach(function (y) { l[is(y)] = y[2]; }); out.fm = out.fm.map(function (y) { var q = l[is(y)]; if (!q) return y; out.by[y[1]] = "cell"; dead[is(q)] = 1; return [y[0], y[1], q[2], 1]; }); }
    ov.forEach(function (q) { if (!dead[is(q)] && R.get(q[0]) && C.has(q[1])) out.ov.push([R.get(q[0]), C.get(q[1]), q[2], q[3]]); }); fa.forEach(function (q) { if (!dead[is(q)] && R.get(q[0]) && C.has(q[1])) out.fa.push([R.get(q[0]), C.get(q[1])]); }); return out;
  }
  // the workbook round a sheet (step WB1b), as PORTAL.formula.come asks it: `me` { id, sheet, book }, `by` the sheets there are by their names, `names` theirs in order where the book does not say, `no` the circles found.
  // Asked for the formulas as they come in and for the language the workbook writes in (step MN2), so both read a formula alike
  function round(me, by, names, no) {
    var low = function (t) { return String(t == null ? "" : t).toLowerCase(); }, B = me.book || {}, T = (B.tables || []), order = B.sheets || names;
    return { all: order.every(function (n) { return !!by[low(n)]; }), named: !!B.names && Object.keys(B.names).length > 0, name: function (w) { var n = B.names; return n && holds(n, w) ? n[w] : null; },
      table: function (w, at) { return (w ? T.filter(function (t) { return String(t.name).toUpperCase() === w; })[0] : T.filter(function (t) { return low(t.sheet) === low(me.sheet) && !!at && at[0] >= t.r0 && at[0] <= t.r1 && at[1] >= t.c0 && at[1] < t.c0 + t.cols.length; })[0]) || null; },      // ("": the table the formula stands in)
      sheet: function (n) { if (low(n) === low(me.sheet)) return { own: true }; var t = by[low(n)]; if (!t) return null; return (no[me.id] || {})[t.id] ? { circle: true } : { id: t.id, mark: shapeOf(t.d) }; },
      run: function (a, b) { var L = order.map(low), i = L.indexOf(low(a)), j = L.indexOf(low(b)); return i < 0 || j < 0 ? null : order.slice(Math.min(i, j), Math.max(i, j) + 1); } };
  }
  // Every sheet of a workbook at once (step WB1b, decisions 9945 to 9959; the owner, 23 December 2026: "remember to handle if there are formulas between two different
  // sheets"): each sheet's formulas are read with the workbook round it, so a cell of another sheet is that sheet's tab's cell ('#id'!B2), a name is what it stands
  // for and a table's column the cells it names (PORTAL.formula.come). Only a sheet that stands as it does in its file is read by its addresses. Tabs that read each
  // other in a circle: in the workbook's order, the tab that would close the circle keeps the file's figures for what it reads of that tab ("circle").
  //   tabs: [{ id, sheet: its name in the file, d: its record, fm: the reader's `notes.fm` | null, whole: its grid as the reader hands it { rows, at, n, m } | null (it stands as it is), book: the reader's
  //            `notes.book` { names, tables, sheets } | null }] in the workbook's order
  //   -> a tab: null | what `formulas` gives, `reads` the ids of the tabs it reads
  function formulasAll(tabs) {
    var by = {}, no = {}, live = {}, got = [], names = tabs.map(function (t) { return t.sheet; });
    tabs.forEach(function (t) { if (t && t.d && t.whole && t.id) by[String(t.sheet == null ? "" : t.sheet).toLowerCase()] = t; });
    var reach = function (a, b, seen) { if (a === b) return true; if (seen[a]) return false; seen[a] = 1; return (live[a] || []).some(function (x) { return reach(x, b, seen); }); };
    tabs.forEach(function (t, i) {
      if (!t || !t.fm) { got[i] = null; return; } var g = formulas(t.d, t.fm, t.whole, round(t, by, names, no)), again = false;
      (g ? g.reads : []).forEach(function (to) { if (to !== t.id && reach(to, t.id, {})) { (no[t.id] || (no[t.id] = {}))[to] = 1; again = true; } });
      if (again) g = formulas(t.d, t.fm, t.whole, round(t, by, names, no));      // said once more, the tabs that close a circle left to the file
      live[t.id] = g ? g.reads.slice() : []; got[i] = g;
    });
    return got;
  }
  // what is not carried, named once: the functions the app does not know, by name ("Not known here: CUBEVALUE, FORECAST.ETS."), the sheets that are no tab here,
  // another file, a circle of sheets ("" where none)
  function formulasWhy(x) {
    var W = (x && x.why) || {}, of = function (re) { return Object.keys(W).filter(function (k) { return re.test(k); }).map(function (k) { return k.replace(re, ""); }).sort(); }, few = function (l) { return l.slice(0, 12).join(", ") + (l.length > 12 ? " and " + (l.length - 12) + " more" : ""); };
    var fn = of(/^fn:/), sh = of(/^sheet:/), out = [];
    if (fn.length) out.push("Not known here: " + few(fn) + "."); if (sh.length) out.push("Not read, no tab here: " + few(sh) + "."); if (W.sheet) out.push("Another file is not read.");
    if (W.circle) out.push("Sheets that read each other in a circle keep the file's figures."); if (x && x.other) out.unshift(formulasOther(x.other));
    return out.join(" ");
  }
  // whether a source's rows may be numbered otherwise than in its file: brought in before ROW and COLUMN were said anew for where a table stands (`at` of what came in, step MN1), and one of its formulas asks
  function rowsOld(d) { var f = d && d.source && d.source.fm, l = d && d.sheet && d.sheet.fm; return !!f && !f.at && !d.source.whole && Array.isArray(l) && l.some(function (q) { return !q[3] && /(^|[^A-Z0-9_.])(ROW|COLUMN)\s*\(/i.test(q[2]); }); }
  // whether a workbook brought in before its language was asked for (step MN2) may write its months and days otherwise than its file: one of its formulas writes such a name. Not while its words are
  // still the file's own and English (`edits`: no cell changed since). Asked once a record
  var OLDS = new WeakMap(), WRITES = { fr: "This file writes its months and days in French.", es: "This file writes its months and days in Spanish.", de: "This file writes its months and days in German.", en: "This file writes its months and days in English.", "?": "This file writes its months and days in a language the app does not know." };
  // a newer file whose workbook writes its months and days in another language than the one before: the sentence that says so, "" where it does not (or the one before was never asked)
  function tongueSaid(old, d) {
    var a = old && old.source && old.source.fm && old.source.fm.tg, b = d && d.source && d.source.fm && d.source.fm.tg, F = P.formula, l = d && d.sheet && d.sheet.fm; if (!a || !b || a.slice(0, 2) === b.slice(0, 2)) return "";
    return b === "en" && !(F && F.dayNames && Array.isArray(l) && l.some(function (q) { return F.dayNames(q[2]); })) ? "" : WRITES[b.slice(0, 2)] || "";
  }
  function namesOld(d) {
    var f = d && d.source && d.source.fm, k = d && d.sheet, F = P.formula, x; if (!f || f.tg || !d.source.whole || !k || !Array.isArray(k.fm) || !Array.isArray(d.typed) || !F || !F.tongues) return false; if (OLDS.has(d)) return OLDS.get(d);
    x = k.fm.some(function (q) { return !q[3] && F.dayNames(q[2]); }); if (x && !edited(d)) x = F.tongues([{ list: k.fm.filter(function (q) { return !q[3]; }), rows: d.typed, at: Array.isArray(k.at) ? k.at : d.typed.map(function (r, i) { return i; }), n: k.n || d.typed.length, m: d.typed.reduce(function (a, r) { return Math.max(a, r.length); }, 1) }])[0].id !== "en";
    OLDS.set(d, x); return x;
  }
  // a workbook with macros comes in as any workbook (point D100): its cells are read and nothing else of it, and one line says so ("" for any other file)
  function macros(name) { return /\.xlsm$/i.test(String(name || "")) ? "Its macros did not come along." : ""; }
  function formulasSaid(x) {
    var n = x ? Math.floor(+x.n || 0) : 0, k = x ? Math.floor(+x.kept || 0) : 0; if (n < 1) return "";
    return (n === 1 ? "1 formula came in" : n.toLocaleString("en-US") + " formulas came in") + (k ? "; " + (k === n && n === 1 ? "it keeps" : k === 1 ? "1 keeps" : k.toLocaleString("en-US") + " keep") + " the file's figure." : ".");
  }
  // how many of a file's formulas answer otherwise here than the file says (step FM2, F667): the app's own figure stands, and it is said. `of`: whose they are, as a place names it; "" where every one is the file's
  function formulasOther(n, of) { n = Math.floor(+n || 0); return n < 1 ? "" : (n === 1 ? "1 figure" : n.toLocaleString("en-US") + " figures") + (of ? " of " + of : "") + (n === 1 ? " differs" : " differ") + " from the file: the app\u2019s own " + (n === 1 ? "stands" : "stand") + ", in the cells, the totals and the charts."; }
  // ---- One data source with several tabs (step MS1a, decisions 9616 to 9631; the owner, 23 December 2026: "within the data source, we have
  // different tabs, which are nothing but multiple data sources inside a data source"). Pure: the list of `portal.pages` in, values out.
  // A tab is a data source's entry and record as they are (its own id, rows, columns, kinds, checks, look, parts): what makes it a tab is its
  // place under an owner, the mark `tab: { of: the owner's id, name: the tab's own name }` on its entry. The owner is one more entry, with no
  // record of rows: { id, title: the source's name, file, when, alone, tabs: [its tabs' ids, in order] }. **A source of one tab kept before
  // this step has neither mark and reads as before**: it is its own owner and its only tab, and nothing is written as it is read. Wherever a
  // source is named, a tab goes by the source's name and its own ("Sales 2026 · Orders", `named`), written into its entry's `title` by the
  // one rule `titled`, so every list, formula and line that names a source names the tab with no rule of its own.
  //   owner(list, id) -> the owner's entry of the source an id belongs to (an owner's id, a tab's, a source's of one tab), null for none
  //   list(list, id) -> its tabs in order: [{ id, name, title }] (a source of one tab kept before: itself, its name "")
  //   heads(list) -> the sources as a list shows them, each once: [{ id (the owner's), first (the tab its tile opens), n, p (the owner's entry) }]
  //   counted(list) -> the entries that count among the sources this browser keeps: a source once, whatever its tabs
  //   named(source, tab, n) -> the name a tab goes by; a source of one tab: the source's name alone
  //   make(list, owner, tabs) -> the list with a new source of several tabs: owner { id, title, file, when }, tabs [{ id, name, file }]
  //   add(list, id, tab, o) -> { list, owner } | { why }: one more tab ({ id, name, file, when }, at `o.at`, else last); a source of one tab
  //     kept before gets its owner here (`o.owner` a new id, `o.first` the name of the tab it becomes) and keeps its id, rows and address
  //   out(list, id) -> { list, at, was } | { why }: a tab taken out (never the only one); back(list, was, at) puts it back
  //   move(list, id, to) -> the list with the tab at place `to`; rename(list, id, name) -> { list, name } | { why }; retitle(list, id, title)
  //   free(names, want) -> a tab's name no other tab has, capitals aside ("orders 2")
  //   offer(sheets, o) -> what the window of sheets shows of a workbook read (PORTAL.ingest.sheets): { items: [{ at, sheet, name, can, on,
  //     why, hidden, line }], said }; `on` ticked: every sheet that holds a table, up to MAX
  //   plan(tabs, sheets) -> how a newer file meets a source's tabs: tabs [{ id, name, sheet, heads }], sheets [{ sheet, heads | null }] ->
  //     { same: [{ id, at, first? }], asked: [{ id, at }], fresh: [at], gone: [id] }. A sheet is a tab's by its exact name, else by its name
  //     capitals aside where one tab and one sheet alone share it; a sheet of another name with a tab's columns is asked, never guessed, and
  //     only where one sheet and one tab alone could be meant; a source of one tab takes the first table where no name fits (as before)
  //   planSaid(plan, tabs, sheets) -> { gone, fresh, asked: [{ id, at, said }] } the card's sentences
  //   fileNames(names) -> the names a downloaded workbook gives its sheets: [{ name, cut }] by the writer's own rule, each once
  // A source that belongs to a presentation (step OP1, decision 5981): the figures of the charts a presentation file brought, kept with that presentation alone. Its owner's
  // entry carries `deck`, the presentation's id, and nothing else says it; every list that offers, shows or counts sources asks these, never the mark:
  //   deck(list, id) -> the presentation the source of an id belongs to, "" for a source of its own;  apart(list) -> the entries of the sources that stand by themselves;
  //   decked(list, id, deck) -> the list with the source marked as that presentation's, or as one of its own (deck "")
  var TAB_MAX = 100, TAB_SEP = " \u00b7 ";
  function tabOk(v) { return /^[a-z0-9]{4,12}$/.test(String(v == null ? "" : v)); }
  function tabBy(list) { var by = {}; (Array.isArray(list) ? list : []).forEach(function (p) { if (p && tabOk(p.id)) by[p.id] = p; }); return by; }
  function tabLow(v) { return tidy(v).toLowerCase(); }
  function tabOwner(list, id, by) {
    by = by || tabBy(list); var p = by[String(id)], o; if (!p) return null;
    o = p.tab && typeof p.tab === "object" ? by[String(p.tab.of)] : null; return o && Array.isArray(o.tabs) && o.tabs.indexOf(p.id) >= 0 ? o : p;
  }
  function tabList(list, id, by) {
    by = by || tabBy(list); var o = tabOwner(list, id, by); if (!o) return [];
    if (!Array.isArray(o.tabs)) return [{ id: String(o.id), name: "", title: String(o.title) }];
    return o.tabs.filter(function (t, i, a) { var q = by[t]; return q && q.tab && typeof q.tab === "object" && q.tab.of === o.id && a.indexOf(t) === i; }).map(function (t) { return { id: String(t), name: tidy(by[t].tab.name), title: String(by[t].title) }; });
  }
  function tabHeads(list) {
    var by = tabBy(list), out = []; (Array.isArray(list) ? list : []).forEach(function (p) {
      if (!p || !by[p.id] || tabOwner(list, p.id, by) !== p) return; var l = tabList(list, p.id, by); if (l.length) out.push({ id: String(p.id), first: l[0].id, n: l.length, p: p });
    }); return out;
  }
  function tabCounted(list) { var by = tabBy(list); return (Array.isArray(list) ? list : []).filter(function (p) { return p && (!by[p.id] || tabOwner(list, p.id, by) === p); }); }
  function tabDeck(list, id, by) { var o = tabOwner(list, id, by); return o && typeof o.deck === "string" ? o.deck : ""; }
  function tabApart(list) { var by = tabBy(list); return (Array.isArray(list) ? list : []).filter(function (p) { return p && !tabDeck(list, p.id, by); }); }
  function tabDecked(list, id, deck) { var o = tabOwner(list, id); return (Array.isArray(list) ? list : []).map(function (p) { if (!o || p !== o) return p; var q = Object.assign({}, p); if (tabOk(deck)) q.deck = String(deck); else delete q.deck; return q; }); }
  function tabNamed(source, tab, n) { source = tidy(source); tab = tidy(tab); return n > 1 && tab ? source + TAB_SEP + tab : source; }
  function tabTitled(list) {
    var by = tabBy(list); return (Array.isArray(list) ? list : []).map(function (p) {
      var o = p && by[p.id] ? tabOwner(list, p.id, by) : null; if (!o || o === p) return p;
      var t = tabNamed(o.title, p.tab.name, tabList(list, o.id, by).length); return t === p.title ? p : Object.assign({}, p, { title: t });
    });
  }
  function tabFree(names, want) {
    var has = {}, base = tidy(want) || "Sheet", t = base, n = 1; (Array.isArray(names) ? names : []).forEach(function (x) { has[tabLow(x)] = 1; });
    while (has[t.toLowerCase()]) { n++; t = base.slice(0, 59 - String(n).length) + " " + n; } return t;
  }
  function tabEntry(o, t, when) { return { id: String(t.id), title: tidy(t.name), file: text(t.file, 200), when: t.when || when, alone: true, tab: { of: String(o), name: tidy(t.name) } }; }
  function tabMake(list, owner, tabs) {
    var l = (Array.isArray(list) ? list : []).slice(); tabs = (Array.isArray(tabs) ? tabs : []).filter(function (t) { return t && tabOk(t.id) && tidy(t.name); });
    if (!owner || !tabOk(owner.id) || !tabs.length) return l;
    l.push({ id: String(owner.id), title: tidy(owner.title), file: text(owner.file, 200), when: owner.when, alone: true, tabs: tabs.map(function (t) { return String(t.id); }) });
    tabs.forEach(function (t) { l.push(tabEntry(owner.id, t, owner.when)); }); return tabTitled(l);
  }
  function tabAdd(list, id, tab, o) {
    o = o || {}; var l = (Array.isArray(list) ? list : []).slice(), by = tabBy(l), own = tabOwner(l, id, by), now = own ? tabList(l, own.id, by) : [];
    if (!own || !tab || !tabOk(tab.id) || by[tab.id]) return { why: "none" };
    if (now.length >= TAB_MAX) return { why: "full", said: "A data source holds up to " + TAB_MAX + " tabs." };
    var name = tabFree(now.map(function (t) { return t.name; }), tab.name), at = l.indexOf(own);
    if (!Array.isArray(own.tabs)) {      // a source of one tab kept before: it becomes the first tab of an owner made now, and keeps its id
      if (!tabOk(o.owner) || by[o.owner]) return { why: "none" };
      var first = tabFree([name], o.first || "Sheet 1"), head = { id: String(o.owner), title: String(own.title), file: own.file, when: own.when, alone: true, tabs: [own.id] }, was = Object.assign({}, own, { tab: { of: head.id, name: first } });
      ["seen", "aside", "back", "deck"].forEach(function (k) { if (own[k]) { head[k] = own[k]; delete was[k]; } });
      l.splice(at, 1, head, was); own = head; now = [{ id: was.id, name: first }]; name = tabFree([first], tab.name);
    } else { own = Object.assign({}, own, { tabs: now.map(function (t) { return t.id; }) }); l[at] = own; }
    var to = o.at >= 0 && o.at <= now.length ? Math.floor(o.at) : now.length; own.tabs = own.tabs.slice(); own.tabs.splice(to, 0, String(tab.id));
    l.push(Object.assign(tabEntry(own.id, { id: tab.id, name: name, file: tab.file, when: tab.when }, own.when), o.keep || {}, { id: String(tab.id), tab: { of: own.id, name: name } }));
    return { list: tabTitled(l), owner: own.id, name: name };
  }
  function tabOut(list, id) {
    var l = (Array.isArray(list) ? list : []).slice(), by = tabBy(l), p = by[String(id)], own = p ? tabOwner(l, id, by) : null, now = own ? tabList(l, own.id, by) : [];
    if (!p || own === p || now.length < 2) return { why: "last", said: "A data source has at least one tab." };
    var ids = now.map(function (t) { return t.id; }), at = ids.indexOf(p.id); ids.splice(at, 1);
    l[l.indexOf(own)] = Object.assign({}, own, { tabs: ids }); l.splice(l.indexOf(p), 1);
    return { list: tabTitled(l), at: at, was: p };
  }
  function tabBack(list, was, at) { var r = was && was.tab ? tabAdd(list, was.tab.of, { id: was.id, name: was.tab.name, file: was.file, when: was.when }, { at: at, keep: was }) : { why: "none" }; return r.list || (Array.isArray(list) ? list : []); }
  function tabMove(list, id, to) {
    var l = (Array.isArray(list) ? list : []).slice(), by = tabBy(l), own = tabOwner(l, id, by); if (!own || !Array.isArray(own.tabs)) return l;
    var ids = tabList(l, own.id, by).map(function (t) { return t.id; }), at = ids.indexOf(String(id)); to = Math.max(0, Math.min(ids.length - 1, Math.floor(+to) || 0)); if (at < 0 || at === to) return l;
    ids.splice(at, 1); ids.splice(to, 0, String(id)); l[l.indexOf(own)] = Object.assign({}, own, { tabs: ids }); return l;
  }
  function tabRename(list, id, name) {
    var l = (Array.isArray(list) ? list : []).slice(), by = tabBy(l), p = by[String(id)], own = p ? tabOwner(l, id, by) : null; name = tidy(name);
    if (!p || !own || own === p) return { why: "none" }; if (!name) return { why: "empty" };
    var other = tabList(l, own.id, by).filter(function (t) { return t.id !== p.id && t.name.toLowerCase() === name.toLowerCase(); })[0];
    if (other) return { why: "taken", said: "Another tab is called " + other.name + "." };
    l[l.indexOf(p)] = Object.assign({}, p, { tab: Object.assign({}, p.tab, { of: own.id, name: name }) }); return { list: tabTitled(l), name: name };
  }
  function tabRetitle(list, id, title) {
    var l = (Array.isArray(list) ? list : []).slice(), own = tabOwner(l, id); title = tidy(title); if (!own || !title) return l;
    l[l.indexOf(own)] = Object.assign({}, own, { title: title }); return tabTitled(l);
  }
  // the tabs whose sheet the newest file no longer holds carry since when (`tab.gone`); one that is found again loses it
  function tabGone(list, id, gone, when) {
    var ids = tabList(list, id).map(function (t) { return t.id; }); gone = Array.isArray(gone) ? gone : [];
    return (Array.isArray(list) ? list : []).map(function (p) {
      if (!p || ids.indexOf(p.id) < 0 || !p.tab) return p; var is = gone.indexOf(p.id) >= 0; if (is === !!p.tab.gone) return p;
      var t = Object.assign({}, p.tab); if (is) t.gone = String(when); else delete t.gone; return Object.assign({}, p, { tab: t });
    });
  }
  // what a source of several tabs says on its tile, from its tabs' records ([{ name, rec (PORTAL.sources.record's), health }]): the first
  // tab's record under the source's own id and name, its file, how many tabs, the rows of all, when loaded; its health the worst of its
  // tabs' (the most checks that found something), with that tab's name (`healthAt`)
  function tabTile(own, tabs) {
    var first = tabs[0].rec, n = 0, worst = null; tabs.forEach(function (t) { n += t.rec.rows; var h = healthOf(t.health); if (h && (!worst || h.found > worst.h.found)) worst = { h: h, name: t.name }; });
    return Object.assign({}, first, { id: String(own.id), name: text(own.title, 80), rows: n, tabs: tabs.length, health: worst ? worst.h : null, healthAt: worst && worst.h.found ? worst.name : "", tabNames: tabs.map(function (t) { return t.name; }),
      meta: [first.file || "", tabCount(tabs.length, "tab", "tabs"), rows(n), first.when ? "loaded " + first.when : ""].filter(function (x) { return x; }).join(" \u00b7 ") });
  }
  function tabCount(n, one, many) { return n.toLocaleString("en-US") + " " + (n === 1 ? one : many); }
  // what a sheet holds beside its cells, in words (the reader's `pivot` and `drawn`; the owner, 23 December 2026: "a data source holds data
  // alone, never a pivot or a chart"): a summary that stands alone on its sheet says what it was made from; summaries beside a table and
  // charts on a sheet are not brought in, and one calm line says so. `one`: the file's one sheet, where nothing is ticked
  function tabBeside(s, one) {
    var l = [], p = s && s.pivot, n = Math.max(0, Math.floor(+(s && s.drawn) || 0));
    if (p && p.alone) l.push("A summary made from " + (p.inside ? (p.from ? "the sheet " + text(p.from, 120) : "a table of this file") : "data outside this file") + (one ? ": it comes in as the values it shows." : ". It comes in as the values it shows."));
    else if (p && p.beside) l.push(p.beside === 1 ? "1 summary beside the table is left out." : Math.floor(+p.beside) + " summaries beside the table are left out.");
    if (n) l.push(n === 1 ? "1 chart on this sheet is not brought in." : n + " charts on this sheet are not brought in.");
    return l;
  }
  function tabOffer(sheets, o) {
    var max = o && o.max >= 0 ? o.max : TAB_MAX, n = 0, names = [], said = [];
    var items = (Array.isArray(sheets) ? sheets : []).map(function (s, at) {
      s = s || {}; var can = !!s.data, sum = !!(s.pivot && s.pivot.alone), it = { at: at, sheet: String(s.sheet == null ? "" : s.sheet), can: can, on: can && !s.offered && n < max, hidden: !!s.hidden, why: can ? "" : text(s.why, 300) || "This sheet could not be read.", name: "", line: "", notes: tabBeside(s) };
      if (sum) it.summary = true;      // a summary says what it is a summary of; it is ticked as any sheet since step WB1 (the owner, 24 December 2026: a workbook opens here as it is there: it comes in as it looks)
      if (!can) return it; if (it.on) n++;
      var want = tidy(it.sheet) || "Sheet " + (at + 1); it.name = tabFree(names, want); names.push(it.name);
      if (it.name !== want) said.push("The sheet \u201c" + want + "\u201d comes in as \u201c" + it.name + "\u201d: \u201c" + names.filter(function (x) { return x.toLowerCase() === want.toLowerCase(); })[0] + "\u201d is the same name but for capitals.");
      var h = s.hid || {}, hr = Math.max(0, Math.floor(+h.rows || 0)), hc = Math.max(0, Math.floor(+h.cols || 0)), w = [];
      if (hr) w.push(tabCount(hr, "hidden row", "hidden rows")); if (hc) w.push(tabCount(hc, "hidden column", "hidden columns"));
      if (w.length) it.line = w.join(" and ") + (hr + hc === 1 ? " is" : " are") + " read too.";
      return it;
    });
    return { items: items, said: said, max: max, full: "A data source holds up to " + max + " tabs. Leave one out first." };
  }
  function tabSame(a, b) { var x = (a || []).map(header).filter(Boolean).sort().join("\u0001"), y = (b || []).map(header).filter(Boolean).sort().join("\u0001"); return !!x && x === y; }
  function tabPlan(tabs, sheets) {
    tabs = Array.isArray(tabs) ? tabs : []; sheets = Array.isArray(sheets) ? sheets : [];
    var out = { same: [], asked: [], fresh: [], gone: [] }, took = {}, done = {}, ok = function (i) { return !took[i] && sheets[i] && Array.isArray(sheets[i].heads); };
    var nameOf = function (t) { return String(t.sheet || t.name || ""); }, put = function (t, i, first) { took[i] = done[t.id] = 1; out.same.push(first ? { id: t.id, at: i, first: true } : { id: t.id, at: i }); };
    tabs.forEach(function (t) { var n = nameOf(t), i; if (!n) return; for (i = 0; i < sheets.length; i++) if (ok(i) && String(sheets[i].sheet) === n) { put(t, i); return; } });
    tabs.forEach(function (t) {
      if (done[t.id] || !nameOf(t)) return; var n = tabLow(nameOf(t)), mine = tabs.filter(function (x) { return !done[x.id] && tabLow(nameOf(x)) === n; }), theirs = sheets.map(function (s, i) { return i; }).filter(function (i) { return ok(i) && tabLow(sheets[i].sheet) === n; });
      if (mine.length === 1 && theirs.length === 1) put(t, theirs[0]);
    });
    // a tab renamed here whose sheet is in no file by the file's name is met by its own name: the workbook downloaded here calls its sheets by the tabs (step MN1b)
    tabs.forEach(function (t) {
      var n = tabLow(String(t.name || "")); if (done[t.id] || !n || n === tabLow(nameOf(t)) || tabs.filter(function (x) { return !done[x.id] && tabLow(String(x.name || "")) === n; }).length !== 1) return;
      var l = sheets.map(function (s, i) { return i; }).filter(function (i) { return ok(i) && tabLow(sheets[i].sheet) === n; }); if (l.length === 1) put(t, l[0]);
    });
    var order = {}; tabs.forEach(function (t, i) { order[t.id] = i; }); out.same.sort(function (a, b) { return order[a.id] - order[b.id]; });      // the window lists them as the tabs stand
    // a summary (a sheet that is a pivot table, `pivot`) is met by its name alone: never taken as the first, as a renamed sheet or as a new one to offer
    var plain = function (i) { return ok(i) && !sheets[i].pivot; };
    if (tabs.length === 1 && !out.same.length) { var f = sheets.map(function (s, i) { return i; }).filter(plain)[0]; if (f != null) put(tabs[0], f, true); }
    tabs.forEach(function (t) {
      if (done[t.id]) return; var cand = sheets.map(function (s, i) { return i; }).filter(function (i) { return plain(i) && tabSame(sheets[i].heads, t.heads); });
      if (cand.length !== 1 || tabs.filter(function (x) { return !done[x.id] && tabSame(sheets[cand[0]].heads, x.heads); }).length !== 1) return;
      out.asked.push({ id: t.id, at: cand[0] });
    });
    out.asked.forEach(function (a) { took[a.at] = done[a.id] = 1; });
    sheets.forEach(function (s, i) { if (plain(i)) out.fresh.push(i); }); tabs.forEach(function (t) { if (!done[t.id]) out.gone.push(t.id); });
    return out;
  }
  function tabPlanSaid(plan, tabs, sheets) {
    var T = {}; (tabs || []).forEach(function (t) { T[t.id] = t.name || t.sheet || ""; }); var g = plan.gone.map(function (id) { return T[id]; }), f = plan.fresh.map(function (i) { return String(sheets[i].sheet); });
    return { gone: g.length ? "No longer in the file: " + g.join(", ") + (g.length === 1 ? ". It keeps its last rows." : ". They keep their last rows.") : "",
      fresh: f.length ? "New in this file: the " + (f.length === 1 ? "sheet " + f[0] + ". Tick it to add it as a tab." : "sheets " + f.join(", ") + ". Tick one to add it as a tab.") : "",
      asked: plan.asked.map(function (a) { return { id: a.id, at: a.at, said: "The sheet " + sheets[a.at].sheet + " has the same columns as the tab " + T[a.id] + ", which is not in this file. Is it the same, under a new name?" }; }) };
  }
  function tabFileNames(names) {
    var has = {}; return (Array.isArray(names) ? names : []).map(function (v, i) {
      var want = String(v == null ? "" : v), base = want.replace(/[\[\]:*?\/\\"']/g, " ").replace(/\s+/g, " ").trim().slice(0, 30).trim() || "Sheet " + (i + 1), t = base, n = 1;
      while (has[t.toLowerCase()]) { n++; t = base.slice(0, 29 - String(n).length).trim() + " " + n; } has[t.toLowerCase()] = 1; return { name: t, cut: t !== want };
    });
  }
  var TABS = { MAX: TAB_MAX, owner: function (list, id) { return tabOwner(list, id); }, list: function (list, id) { return tabList(list, id); }, heads: tabHeads, counted: tabCounted, deck: function (list, id) { return tabDeck(list, id); }, apart: tabApart, decked: tabDecked, named: tabNamed, titled: tabTitled, make: tabMake, add: tabAdd, out: tabOut, back: tabBack, move: tabMove, rename: tabRename, retitle: tabRetitle, free: tabFree, gone: tabGone, tile: tabTile,
    offer: tabOffer, beside: tabBeside, plan: tabPlan, planSaid: tabPlanSaid, same: tabSame, fileNames: tabFileNames };
  P.sources = { UNREAD: UNREAD, fileDays: fileDays, rowsAt: rowsAt, shapeOf: shapeOf, shapeNext: shapeNext, stood: stood, stoodBy: stoodBy, stoodSaid: stoodSaid, rowsOld: rowsOld, namesOld: namesOld, sheets: sheets, tongueSaid: tongueSaid, tongued: tongued, filed: filed, covers: covers, isRate: isRate, perOf: perOf, perMade: perMade, perLaid: perLaid, handKind: handKind, readAs: readAs, ownReaders: ownReaders, unmade: unmade, anew: anew, ownKey: ownKey, ranges: ranges, stoodFm: stoodFm, fmKeys: fmKeys, fmStands: fmStands, asFormula: asFormula, lost: lost, TYPED: { k: "num", th: 0 }, says: says, zeroed: zeroed, saidAt: saidAt, dayAt: dayAt, dayWords: dayWords, formOf: formOf, worn: worn, figWords: figWords, monthIn: monthIn, firstDay: firstDay, daysCome: daysCome, kept: keptSaid, labelled: labelled, headAt: headAt, headLow: headLow, headFirst: headFirst, headRow: headRow, headless: headless, offered: offered, keyNow: keyNow, columnOf: columnOf, loops: loops, readBy: readBy, readsOf: readsOf, written: written, known: known, gone: gone, uses: uses, elsewhere: elsewhere, needed: needed, deeper: deeper, leads: leads, changes: changes, editsKept: editsKept, formula: formula, origin: origin, columnLine: columnLine, look: LOOK, asked: asked, filters: filters, parts: cut, whole: whole, pieces: pieces, bulk: bulk, SHEET_LISTS: SHEET_LISTS, MAPS: MAPS, PART: PART, needs: needs, readers: readers, rowsOf: rowsOf, loaded: loaded, brief: brief, briefOf: briefOf, issuesOf: issuesOf, health: health, healthOf: healthOf, sheet: sheet, of: of, acts: acts, line: line, when: when, KINDS: KINDS, DIVIDED: DIVIDED, ratio: ratio, divided: divided, KIND_SETS: KIND_SETS, kindRows: kindRows, kindCounts: kindCounts, route: route, idOf: idOf, record: record, derive: derive, header: header, tidy: tidy, heads: heads, linkable: linkable, columnStart: columnStart, names: names, naming: naming, renamed: renamed, links: links, adopt: adopt, rekey: rekey, tiles: tiles, menu: menu, find: find, alone: alone, titled: titled, column: column, cells: cells, copy: copy, copyWays: copyWays, copyName: copyName, state: state, stateSaid: stateSaid, edits: edits, alike: alike, editsSaid: editsSaid, edited: edited, editedSaid: editedSaid, replaceSaid: replaceSaid, KEEP_MINE: KEEP_MINE };
  P.sources.ticked = ticked; P.sources.tickOnes = tickOnes; P.sources.sameFormula = sameFormula; P.sources.laidOver = laidOver; P.sources.fillsKept = fillsKept; P.sources.refilled = refilled; P.sources.formulas = formulas; P.sources.formulasOther = formulasOther; P.sources.formulasAll = formulasAll; P.sources.formulasSaid = formulasSaid; P.sources.macros = macros; P.sources.formulasWhy = formulasWhy;      // a workbook's formulas, come in alive (step MS1b)
  P.sources.calledNext = calledNext; P.sources.namesNow = namesNow; P.sources.calledBy = calledBy;      // the names its columns had (step R-Behind)
  P.sources.follows = follows; P.sources.followsSaid = followsSaid;      // what follows a save, said beforehand (step WB1b)
  P.sources.tabs = TABS;      // one data source with several tabs (step MS1a)
  P.sources.apartRows = apartRows; P.sources.pastNext = pastNext; P.sources.pastFits = pastFits; P.sources.twins = twins; P.sources.twinsSaid = twinsSaid; P.sources.anewHolds = anewHolds; P.sources.piled = piled; P.sources.piledSaid = piledSaid; P.sources.PILED = PILED; P.sources.PILED_ADD = PILED_ADD; P.sources.PILED_DOWN = PILED_DOWN;      // a sheet that shows fewer rows than its source holds (step HF5)
})();
