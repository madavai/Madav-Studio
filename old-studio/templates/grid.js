// One grid (plan step DA2a of docs/plan-data.md, Part A; the owner's rule of 20 December 2026: a data core capability, no row of Admin
// Control). PORTAL.grid: one table of cells for every place that shows a file's rows, drawn only where it shows, so a file of 200,000
// rows scrolls. Two parts in this one file: the pure part (values in, values out: no page, no element, no clock, no store) and the
// drawing, in read mode and in edit mode. A data source's page is the one sheet, read and typed in alike (`sheetEdit` of templates/gridsheet.js; step TE2d);
// the read drawing described here is a dashboard's lines window's alone (views/lib/widgets/reading.js `openLines`, which a downloaded
// file carries too), until step TE4; since step DA2b the place where a small table is typed (a slide
// chart's Figures of your own) draws through it in edit mode, by its old name PORTAL.gridWith; never a second table of cells beside
// it. Checked by tools/check-grid.mjs (tests/test_grid.py) and tests/test_sheetface.py.
//
// A description says what the grid shows, and no row is copied:
//   { n:      how many rows there are
//     cols:   [{ key, label, kind ("text" | "num" | "month"), num (stands at the right; as `kind` says when left out),
//                icon (the paths of the icon of what the column is), what (its words), is (what it is, as the place names it): drawn in
//                the head's slot `.gd-k` (step DA3a); left out, the slot stays empty
//                write(v) -> the value as it is written (as it is when left out), find(v) -> the text a search reads (`write`'s when left out) }]
//     at(i, c) -> the value of row i in column c: a number for a figure (null where it has none), a month's key ("2026-03", "" where
//                the row has none), anything for text (a grouping's index is fine: `write` says its name)
//     facts(c) -> the column's facts of PORTAL.profile.of (asked when its filter opens; never counted here)
//     foot(rows) -> [the total's line, a text a column ({ t, how }: how it is made stands before it, PORTAL.howmade)] from the rows shown, or null for no such line
//     none(state) -> the words when no row shows
//     icon(paths) -> an icon as the place draws them;  count(n) -> a count as the place writes it
//     label: the table's name for a screen reader
//     said:  { count(shown, n, narrowed) }   what the place hears: how many rows show
//     mode:  "read" (left out: read), or "edit": see "Edit mode" below }
// A state is values: { q (the search), key (the sorted column's place, -1 for none), dir (1 | -1), filters: { place: filter } };
// a column's filter by its kind: text { in: [value, ...] }, a figure { min, max }, a month { from, to } (either end may be left out).
// Of any of them it may be a rule of the app's one rule of a filter, { r: rule } (PORTAL.filters; step FL2): a time that moves on, from one day to another, begins with, the largest. A column
// says what such a rule asks of a value by `asks`: { name(v), val(v), day(v) }, what is left out is read off its kind.
// A state may hold `only` too (step DA5a): { rows: [row, ...], text }, the rows a place names by their place (a check's "Show them"):
// only those show, under every other filter, the search and the sort; `text` is its chip's words.
//
// The pure part:
// column(desc, c) -> the column's values, one a row, worked out the first time they are asked and kept for that description
// clean(kind, filter) -> the filter as its kind takes it, or null when it filters nothing
// only(rows, n) -> the rows a place names as the grid takes them: whole numbers from 0 up to, not with, n, each once, in their order;
//   null when it is no list (an empty list is a list: no row shows)
// A state may be sorted by several columns, the first level first (step FL2, D35 and D36): by: [{ c, down, hand }], in the place of `key` and `dir`; `hand`: the order of one's own of that
//   column, its values' names as they stand (what it does not name stands after them, by name). In every level, up and down, an empty cell stands last; by `key` alone it is the lowest, as ever.
// places(hand, names) -> Map(name -> its place) of the names there are, by an order of one's own
// order(desc, state) -> [row, ...] the rows that show, in their order: those every filter lets through and, with a search, that hold
//   its text in some column; sorted by one column (a figure as a number, a month by its key, text as it is written, by
//   localeCompare's order), the rows that are equal in the order they came (a stable sort, in both directions). A column may carry
//   `keeps(filter)` -> (value) => whether it shows, or null: a filter of its own shape (a sheet's, PORTAL.cells.order; step TE1c)
// slice(n, rowHeight, scrollTop, height, around) -> { first, last, above, below }: the rows drawn for a scroll (from `first` up to,
//   not with, `last`: what is in view and `around` rows each side, 8 when left out) and the space above and below them
// offers(facts) -> what a column's filter offers from its facts: [[value, how often], ...], a grouping's values the commonest first
//   and the names that say nothing after them, a month's months in their order
// chip(col, filter, o) -> the words of a filter in use ("Region: North, South", "Sales: at least 100", "Month: Jan 2026 to Mar 2026")
// table(cells, lim) -> a table of typed cells as the grid holds it: lines of cells (the first the headings), a copy, cut to the
//   place's limits { rows, cols }, every row as wide as the widest, three by three when none came
// paste(cells, r, c, text, lim) -> what a text pasted into the cell (r, c) makes of the table: null when it is one cell's text (it is
//   pasted as usual), else { cells, at: [row, column] the cell to stand on, rows: how many lines came, cut: whether something was
//   left out }: lines split, tabs split, the empty lines at its end dropped, spaces made one, 120 characters a cell, nothing past the limits
// more(cells, what, lim) -> the table with one more row ("row") or column ("col") at its end, or null at the limit
// less(cells, what, i) -> the table without its row or column i, or null when that would leave none
//
// The drawing: PORTAL.grid(host, desc) -> { el, state, shown() (the rows that show, in their order), search(text), redraw() }
// A table with its head and its total's line held in place; only the rows in view and a few around them are elements, the rest is
// space; a click on a heading sorts, the button beside it opens the column's filter (the engine's one list of a filter,
// PORTAL.kpiHost.pop, and its one line of chips, PORTAL.kpiHost.chips: never a second picker); arrows, Page up and down, Home and
// End move through the rows. A column's head carries a slot for its kind's icon (.gd-k).
//
// Edit mode (step DA2b): PORTAL.grid(host, { mode: "edit", id, cells, max: { rows, cols }, note, icon, said: { change(cells) } })
//   -> { el, cells() }. A table typed as in a spreadsheet: a cell is an input (`input[data-r][data-c]`, row 0 the headings, held in
// place); Enter and the arrows move, Enter on the last row adds one, cells copied from a spreadsheet paste into any cell; the buttons
// `#<id>-row` and `#<id>-col` add, the cross of a row and of a column takes it away; `note` is the words under the grid (its
// `role="status"` then says what a paste did); `said.change` hears every change with a copy. The limits are the place's, never the
// grid's. The rows go through the same drawing as read mode (`rowsOf`): only those in view are elements, and the row being typed in
// stays the element it is while the others are drawn again, so its cell keeps its place and its caret. Its look is written once,
// templates/styles/gridedit.css, put into both stylesheets by templates/shell.html.
// A handmade sheet (step DA4a2): the same edit mode over a sheet of PORTAL.cells, `sheet` in place of `cells` (`sheetEdit` of templates/gridsheet.js, read after the shell).
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var KEPT = typeof WeakMap === "function" ? new WeakMap() : null, MONTH = /^\d{4}-\d{2}$/;
  function list(v) { return Array.isArray(v) ? v : []; }
  function kindOf(c) { return c && (c.kind === "num" || c.kind === "month") ? c.kind : "text"; }
  function fin(v) { if (v === "" || v == null) return null; v = Number(v); return v === v && v !== Infinity && v !== -Infinity ? v : null; }
  function written(col, v) { return col && col.write ? String(col.write(v)) : v == null ? "" : String(v); }

  function column(desc, c) {
    var book = KEPT ? KEPT.get(desc) : null; if (!book) { book = {}; if (KEPT) KEPT.set(desc, book); }
    if (book[c]) return book[c];
    var n = desc.n | 0, out = new Array(n), i; for (i = 0; i < n; i++) out[i] = desc.at(i, c);
    if (P.ledger) P.ledger.did("gridCol");      // one pass over the rows, counted (step DA3p1: the budgets on counts)
    return (book[c] = out);
  }
  function clean(kind, f) {
    if (!f || typeof f !== "object") return null;
    var out = {}, a, b, t; if (f.r) { a = P.filters ? P.filters.clean(f.r) : null; return a ? { r: a } : null; }
    if (kind === "num") {
      a = fin(f.min); b = fin(f.max); if (a !== null && b !== null && a > b) { t = a; a = b; b = t; }
      if (a !== null) out.min = a; if (b !== null) out.max = b; return a === null && b === null ? null : out;
    }
    if (kind === "month" && !list(f.in).length) {
      a = MONTH.test(f.from) ? f.from : ""; b = MONTH.test(f.to) ? f.to : ""; if (a && b && a > b) { t = a; a = b; b = t; }
      if (a) out.from = a; if (b) out.to = b; return a || b ? out : null;
    }
    var seen = {}; out.in = [];
    list(f.in).forEach(function (v) { if (typeof v === "number" ? v !== v : typeof v !== "string") return; v = String(v); if (seen["k" + v]) return; seen["k" + v] = 1; out.in.push(v); });
    return out.in.length ? out : null;
  }
  function passes(kind, f, set, v) {
    if (kind === "num") return typeof v === "number" && v === v && (f.min === undefined || v >= f.min) && (f.max === undefined || v <= f.max);
    if (kind === "month" && !f.in) { v = monthOf(v); return !!v && (!f.from || v >= f.from) && (!f.to || v <= f.to); }
    return set["k" + v] === 1 || (kind === "month" && (set["k" + monthOf(v)] === 1 || (typeof v === "number" && set["k" + dayOf(v)] === 1)));      // a month ticked lets its days through
  }
  // a date with its day (step IN2) is a day's number as a spreadsheet counts it; its month ("2026-02") is what it is filtered and grouped by, its day
  // (its hour left out) what the filter names under it. A value that is a month already is its own; words have none
  var MONTHS = {}, DAYS = {};
  function monthOf(v) { if (typeof v !== "number") return MONTH.test(v) ? v : ""; var n = Math.floor(v); return MONTHS[n] || (MONTHS[n] = P.sources.monthIn(n)); }
  function dayOf(v) { var n = Math.floor(v); return DAYS[n] || (DAYS[n] = P.sources.dayWords(n)); }
  function firstOf(v) { return typeof v === "number" ? v : MONTH.test(v) ? P.sources.firstDay(v) : v ? -1 : -Infinity; }      // where it stands in the order: an empty cell first, then words, then the dates
  // what the filter of a column of dates offers: each month with how many rows and the days under it, then the words that are no date, the empty cells last
  function dated(vs) {
    var M = new Map(), W = new Map(), out = []; vs.forEach(function (v) {
      var m = monthOf(v), x, d; if (!m) { v = v == null ? "" : String(v); W.set(v, (W.get(v) || 0) + 1); return; }
      x = M.get(m); if (!x) M.set(m, (x = { n: 0, d: new Map() })); x.n++; if (typeof v === "number") { d = Math.floor(v); x.d.set(d, (x.d.get(d) || 0) + 1); }
    });
    Array.from(M.keys()).sort().forEach(function (m) { var x = M.get(m); out.push([m, x.n].concat(x.d.size ? [Array.from(x.d.keys()).sort(function (a, b) { return a - b; }).map(function (d) { return [dayOf(d), x.d.get(d)]; })] : [])); });
    return out.concat(Array.from(W).sort(function (a, b) { return (a[0] === "") - (b[0] === "") || b[1] - a[1]; }));
  }
  // ---- a filter that is a rule (step FL2, points D39 and D38): what the one rule (PORTAL.filters) asks of a value of a column, and the column's newest day, read once for the description
  function askOf(desc, c) {
    var cols = list(desc.cols), col = cols[c] || {}, A = Object.assign({ name: function (v) { return typeof v === "string" ? v : written(col, v); }, val: function (v) { return typeof v === "number" ? v : null; }, day: function (v) { return typeof v === "number" || MONTH.test(v) ? v : null; } }, col.asks);
    Object.defineProperty(A, "top", { get: function () { return newest(desc, c, A); }, enumerable: true });      // read only where a day is counted from it: a list of names asks no column
    A.now = P.kpiHost && P.kpiHost.today ? P.kpiHost.today() : ""; return A;
  }
  function newest(desc, c, A) {
    var book = KEPT ? KEPT.get(desc) : null; if (!book) { book = {}; if (KEPT) KEPT.set(desc, book); } if (book["top" + c] !== undefined) return book["top" + c];
    var hi = -Infinity, seen = new Set(), F = P.filters; column(desc, c).forEach(function (v) { if (v == null || v === "" || seen.has(v)) return; seen.add(v); var d = F.daysOf(A.day(v)); if (d && d[0] > hi) hi = d[0]; });
    return (book["top" + c] = hi === -Infinity ? "" : dayKey(hi));
  }
  function dayKey(n) { return monthOf(n) + "-" + ("0" + (Math.floor(n) - P.sources.firstDay(monthOf(n)) + 1)).slice(-2); }
  // the test of a rule, each different value asked once
  function sieved(rule, A) { var f = P.filters.sieve(rule, A), M = new Map(); return function (v) { var y = M.get(v); if (y === undefined) M.set(v, y = f(v)); return y; }; }
  // the figure the largest are counted by: the first column of figures that is added up
  function byOf(desc) { var c = desc.by === undefined ? list(desc.cols).findIndex(function (x) { return kindOf(x) === "num" && x.is !== "avg"; }) : desc.by, vs, A; if (!(c >= 0)) return null; vs = column(desc, c); A = askOf(desc, c); return function (i) { return A.val(vs[i]) || 0; }; }
  function only(rows, n) {
    if (!Array.isArray(rows)) return null;
    var out = [], seen = {}, i, v; n = Math.max(0, n | 0);
    for (i = 0; i < rows.length; i++) { v = rows[i]; if (typeof v !== "number" || v !== Math.floor(v) || v < 0 || v >= n || seen[v]) continue; seen[v] = 1; out.push(v); }
    return out.sort(function (a, b) { return a - b; });
  }
  // what a text column's value says in small letters, kept for the description (a grouping has few different values; a figure's
  // and a month's are written afresh, never kept: there may be one a row)
  function lowOf(desc, cols, c) {
    if (kindOf(cols[c]) !== "text" || typeof Map !== "function" || !KEPT) return null;
    var book = KEPT.get(desc); if (!book) { book = {}; KEPT.set(desc, book); }
    return book["low" + c] || (book["low" + c] = new Map());
  }
  // the characters a column's values are written with at all, in small letters, read once for the description when a search first
  // reaches the column: a search passes over a column that cannot hold its text (a text with a letter, over the columns of figures)
  function inkOf(desc, cols, c, vs) {
    if (!KEPT) return null;
    var book = KEPT.get(desc); if (!book) { book = {}; KEPT.set(desc, book); }
    if (book["ink" + c]) return book["ink" + c];
    var ink = {}, seen = kindOf(cols[c]) === "text" && typeof Map === "function" ? new Map() : null, n = vs.length, i, j, v, t;
    for (i = 0; i < n; i++) {
      v = vs[i]; if (seen) { if (seen.has(v)) continue; seen.set(v, 1); }
      t = lowly(cols[c].find ? cols[c].find(v) : written(cols[c], v));
      for (j = 0; j < t.length; j++) ink[t.charCodeAt(j)] = 1;
    }
    return (book["ink" + c] = ink);
  }
  function lowly(v) { v = String(v); return (v.indexOf("\n") < 0 ? v : v.replace(/\s*\n\s*/g, " ")).toLowerCase(); }      // a cell of several lines is searched as one (step XH2)
  // `memo` (step DA3p2d, decision 9149): an object the caller keeps between two asks for one description. It holds the rows the
  // filters and the search last let through (in the file's order, before the sort), so that the next ask works only what changed:
  // the same filters and search (a sort alone) pass over no row; a search whose text holds the last one (a key typed after another)
  // looks only among the rows found. Anything else is worked out whole. Without a memo every ask is worked out whole, as before.
  function order(desc, st, memo) {
    st = st || {}; if (P.ledger) P.ledger.did("gridOrder");
    var n = desc.n | 0, cols = list(desc.cols), out = [], fs = [], i, j, q = String(st.q == null ? "" : st.q).trim().toLowerCase(), fk = [], late = [];
    Object.keys(st.filters || {}).forEach(function (k) {
      var c = Number(k), kind = kindOf(cols[c]), rl = cols[c] && st.filters[k] && st.filters[k].r ? clean(kind, st.filters[k]) : null, A;
      if (rl) { rl = rl.r; A = askOf(desc, c); if (!rl.most && !rl.over) fs.push({ own: sieved(rl, A), c: c }); if (rl.most || rl.over || rl.top) late.push([rl, c, A]); fk.push([c, rl, A.now]); return; }
      var own = cols[c] && cols[c].keeps ? cols[c].keeps(st.filters[k]) : null, f = cols[c] ? (cols[c].keeps ? own && st.filters[k] : clean(kind, st.filters[k])) : null, set = {}; if (!f) return;      // a column that says itself what a filter of its own lets through (a sheet's: step TE1c)
      if (own) { fs.push({ own: own, c: c }); fk.push([c, f]); return; }
      list(f.in).forEach(function (v) { set["k" + v] = 1; });
      fs.push({ kind: kind, f: f, set: set, c: c }); fk.push([c, f]);
    });
    fk = JSON.stringify(fk);
    var named = st.only && Array.isArray(st.only.rows) ? st.only.rows : null;      // the rows a place names (step DA5a): only those are asked; the memo holds for the same list alone
    var had = memo && memo.desc === desc && memo.fk === fk && memo.only === named && memo.rows ? memo : null, same = had && had.q === q, within = had && !same && q && had.q && q.indexOf(had.q) >= 0 ? had.rows : null;
    if (same) out = had.rows;
    else {
      if (!within) fs.forEach(function (f) { f.vs = column(desc, f.c); });
      // a search asks a column's value once, not once a row: what a value says is kept while this order is worked out
      var all = q ? cols.map(function (x, c) { return column(desc, c); }) : null, hit = q ? cols.map(function () { return typeof Map === "function" ? new Map() : null; }) : null, lows = q ? cols.map(function (x, c) { return lowOf(desc, cols, c); }) : null;
      var holds = function (c, v) {
        var m = hit[c], y = m ? m.get(v) : undefined, L, t; if (y !== undefined) return y;
        L = lows[c]; t = L ? L.get(v) : undefined;
        if (t === undefined) { t = lowly(cols[c].find ? cols[c].find(v) : written(cols[c], v)); if (L) L.set(v, t); }
        y = t.indexOf(q) >= 0; if (m) m.set(v, y); return y;
      };
      // whether a column can hold the search's text at all: every character of it is one the column is written with
      var can = [], may = function (c) { var ink = inkOf(desc, cols, c, all[c]), k; if (ink) for (k = 0; k < q.length; k++) if (!ink[q.charCodeAt(k)]) return (can[c] = false); return (can[c] = true); };
      var take = function (i) {
        if (!within && !late.length) { for (j = 0; j < fs.length; j++) if (fs[j].own ? !fs[j].own(fs[j].vs[i]) : !passes(fs[j].kind, fs[j].f, fs[j].set, fs[j].vs[i])) break; if (j < fs.length) return; }
        if (q) { for (j = 0; j < cols.length; j++) if ((can[j] === undefined ? may(j) : can[j]) && holds(j, all[j][i])) break; if (j === cols.length) return; }
        out.push(i);
      };
      var pick = !within && named ? only(named, n) : null, let1 = function (i) { for (var j1 = 0; j1 < fs.length; j1++) if (fs[j1].own ? !fs[j1].own(fs[j1].vs[i]) : !passes(fs[j1].kind, fs[j1].f, fs[j1].set, fs[j1].vs[i])) return false; return true; };
      // what ranks is worked out among the rows every other filter leaves, each by itself, before the search looks among them (step FL2)
      if (!within && late.length) {
        var left = []; if (pick) pick.forEach(function (x) { if (let1(x)) left.push(x); }); else for (i = 0; i < n; i++) if (let1(i)) left.push(i); var by = null;
        var oks = late.map(function (l) { var vs = column(desc, l[1]); if (l[0].top && by === null) by = byOf(desc) || false; return P.filters.rank(l[0], left, Object.assign({ by: by || null }, l[2], { at: function (r) { return vs[r]; } })); });
        KEEPS.set(desc, late.reduce(function (o, l, x) { o[l[1]] = oks[x].kept; return o; }, {})); pick = left.filter(function (r) { return oks.every(function (k) { return k.ok(r); }); });
      }
      if (within) for (i = 0; i < within.length; i++) take(within[i]); else if (pick) for (i = 0; i < pick.length; i++) take(pick[i]); else for (i = 0; i < n; i++) take(i);
      if (memo) { memo.desc = desc; memo.fk = fk; memo.q = q; memo.only = named; memo.rows = out; }
    }
    var lv = (Array.isArray(st.by) ? st.by : st.key >= 0 ? [{ c: st.key, down: st.dir < 0, low: 1 }] : []).filter(function (l) { return l && cols[l.c]; }); if (!lv.length) return out;
    out = out.slice();                                                 // the rows found stay in the file's order for the memo; the sort works a copy
    var L = lv.map(function (l) { return ranked(desc, cols[l.c], l, out); }), n1 = L.length;
    return out.sort(function (a, b) {
      for (var k = 0; k < n1; k++) { var R = L[k], x = R.at[a], y = R.at[b]; if (x === y) continue; if (x === undefined || y === undefined) return x === undefined ? 1 : -1; return (x < y ? -1 : 1) * R.dir; }
      return a - b;
    });
  }
  // where each row stands by one level: its place, none (undefined) for an empty cell
  function ranked(desc, col, l, rows) {
    var kind = kindOf(col), vs = column(desc, l.c), at = [], dir = l.down ? -1 : 1, F = P.filters, bare = F ? F.bare : String, name = col.asks && col.asks.name || function (v) { return written(col, v); }; if (P.ledger) P.ledger.did("gridRank");
    if (l.low) {      // the one column of `key` (a dashboard's lines window): an empty cell is the lowest, as it was
      var W0 = new Map(), T0 = kind === "num" || kind === "month" ? null : function (v) { var t = W0.get(v); if (t === undefined) W0.set(v, t = written(col, v)); return t; }, P0; if (T0) { rows.forEach(function (i) { T0(vs[i]); }); P0 = places(null, Array.from(W0.values())); }
      rows.forEach(function (i) { var v = vs[i]; at[i] = T0 ? P0.get(T0(v)) : kind === "month" ? firstOf(v) : typeof v === "number" && v === v ? v : -Infinity; });
    } else if (l.rank) rows.forEach(function (i) { at[i] = l.rank(i); });      // a colour on top (step FL2, D40)
    else if (kind === "num" && !l.hand) rows.forEach(function (i) { var v = vs[i]; if (typeof v === "number" && v === v) at[i] = v; });
    else if (kind === "month" && !l.hand) rows.forEach(function (i) { var v = firstOf(vs[i]); if (v !== -Infinity) at[i] = v < 0 ? dir * Infinity : v; });      // words that are no date after the dates, up and down
    else {      // text sorts as it is written: each different value is written and placed once, then the rows go by their value's place
      var of = new Map(), place, text = function (v) { var t = of.get(v); if (t === undefined) { t = bare(name(v)); of.set(v, t = t === "" || l.hand ? t : written(col, v)); } return t; };
      rows.forEach(function (i) { text(vs[i]); }); place = places(l.hand, Array.from(of.values())); rows.forEach(function (i) { var t = text(vs[i]); if (t !== "") at[i] = place.get(t); });
    }
    return { at: at, dir: dir };
  }
  function places(hand, names) { return P.names.places(list(hand), names); }
  var KEEPS = new WeakMap();      // how many rows a ranking kept, by the column: "the 10 largest, 12 with ties"
  function kept(desc, c) { return (KEEPS.get(desc) || {})[c]; }
  function slice(n, rowH, top, height, around) {
    n = Math.max(0, n | 0); rowH = rowH > 0 ? rowH : 1; height = Math.max(0, height || 0); around = around >= 0 ? around | 0 : 8;
    top = Math.max(0, Math.min(top || 0, Math.max(0, n * rowH - height)));
    var first = Math.max(0, Math.floor(top / rowH) - around), last = Math.min(n, Math.ceil((top + height) / rowH) + around);
    return { first: first, last: last, above: first * rowH, below: (n - last) * rowH };
  }
  function offers(facts) {
    if (!facts) return [];
    if (facts.kind === "month") return list(facts.months).map(function (m) { return [m[0], m[1]]; });
    return list(facts.all).concat(list(facts.blank)).map(function (t) { return [t.ix, t.n]; });
  }
  function MON1(m) { return P.sources.dayWords(P.filters.dayNo(m + "-01")).slice(2); }
  function chip(col, f, o) {
    var w = function (v) { return written(col, v); }, kind = kindOf(col), s;
    if (f.r) s = P.filters.says(f.r, Object.assign({ num: w, name: function (x) { return x === "" || x === "Not given" ? "(empty)" : x; }, month: function (m) { return MON1(m); }, day: function (t) { return P.sources.dayWords(P.filters.dayNo(t)); }, by: function () { return ""; } }, o));
    else if (f.in) s = f.in.length > 2 ? ((o && o.count) || String)(f.in.length) + " values" : f.in.map(function (v) { var n = Number(v); return w(String(n) === v ? n : v) || "(empty)"; }).join(", ");
    else {
      var a = kind === "num" ? f.min : f.from, b = kind === "num" ? f.max : f.to, none = function (x) { return x === undefined || x === ""; };
      s = none(b) ? (kind === "num" ? "at least " : "from ") + w(a) : none(a) ? (kind === "num" ? "at most " : "up to ") + w(b) : w(a) + " to " + w(b);
    }
    return col.label + ": " + s;
  }

  // ---- a table of typed cells (edit mode): values in, values out
  function table(cells, lim) {
    var g = (list(cells).length ? cells : [["", "", ""], ["", "", ""], ["", "", ""]]).map(function (r) { return list(r).slice(0, lim.cols); }).slice(0, lim.rows), w = 1;
    g.forEach(function (r) { w = Math.max(w, r.length); }); g.forEach(function (r) { while (r.length < w) r.push(""); });
    return g;
  }
  // (step DA4a3: a handmade sheet asks the same split three times for one paste, what it can do, its words and the act; the last
  // text split from nothing is kept until the sheet says the paste is done, `pasted`)
  var PASTED = null;
  // a cell's words as they are kept, whoever brings them (step XH2): a new line in a cell is one mark, \n; every line of it without its spare spaces
  function line1(t) { return t.replace(/\s+/g, " ").trim(); }
  function plain(v) {
    var t = String(v == null ? "" : v);
    return (/[\r\n]/.test(t) ? t.replace(/\r\n?/g, "\n").split("\n").map(line1).join("\n").trim() : line1(t)).slice(0, 32767);
  }
  // copied text split into its cells: a cell in quotes up to the next tab, line or end is one cell, whatever stands in it (a tab, a new line, a quote written twice)
  function split(t) {
    t = t.replace(/\r\n?/g, "\n").replace(/\n+$/, ""); if (t.indexOf('"') < 0) return t.split("\n").map(function (l) { return l.split("\t"); });
    var rows = [], row = [], at = 0, q = /"((?:[^"]|"")*)"(?=[\t\n]|$)/y, p = /[^\t\n]*/y, m;
    for (;;) {
      q.lastIndex = p.lastIndex = at; m = q.exec(t); if (m) { row.push(m[1].replace(/""/g, '"')); at = q.lastIndex; } else { row.push(p.exec(t)[0]); at = p.lastIndex; }
      if (at >= t.length) { rows.push(row); return rows; } if (t.charAt(at) === "\n") { rows.push(row); row = []; } at++;
    }
  }
  function paste(cells, r, c, text, lim) {
    var t = text == null ? "" : String(text); if (!t || !/\t|\n[\r\n]*[^\r\n]/.test(t)) return null;      // one cell's text: no tab, and no new line but at its end
    var fresh = !cells.length && !r && !c; if (fresh && PASTED && PASTED.t === t && PASTED.rows === lim.rows && PASTED.cols === lim.cols) return PASTED.got;
    var g = cells.map(function (x) { return x.slice(); }), lines = split(t), cut = false;
    lines.forEach(function (ln, i) {
      var rr = r + i; if (rr >= lim.rows) { cut = true; return; } while (g.length <= rr) g.push([]);
      ln.forEach(function (v, j) { var cc = c + j; if (cc >= lim.cols) { cut = true; return; } while (g[rr].length <= cc) g[rr].push(""); g[rr][cc] = plain(v); });
    });
    var got = { cells: table(g, lim), at: [Math.min(g.length - 1, r + lines.length - 1), c], rows: lines.length, cut: cut };
    if (fresh) PASTED = { t: t, rows: lim.rows, cols: lim.cols, got: got };
    return got;
  }
  function more(cells, what, lim) {
    var g = table(cells, lim);
    if (what === "col") { if (g[0].length >= lim.cols) return null; g.forEach(function (r) { r.push(""); }); return g; }
    if (g.length >= lim.rows) return null; g.push(g[0].map(function () { return ""; })); return g;
  }
  function less(cells, what, i) {
    var g = cells.map(function (x) { return x.slice(); });
    if (what === "col") { if (g[0].length <= 1) return null; g.forEach(function (r) { r.splice(i, 1); }); return g; }
    if (g.length <= 1) return null; g.splice(i, 1); return g;
  }

  // ---- the drawing
  var FUNNEL = ["M4 5h16l-6 7.5V19l-4 1.5v-8z"];
  var UPDOWN = ["M8 9l4-4 4 4", "M8 15l4 4 4-4"], UP = ["M12 19V5", "M6 11l6-6 6 6"], DOWN = ["M12 5v14", "M6 13l6 6 6-6"];      // the sort beside a name that opens a card (step DA3e)
  function h(tag, a, kids) {
    var e = document.createElement(tag), k;
    for (k in a || {}) { if (a[k] == null) continue; if (k === "cls") e.className = a[k]; else if (k === "text") e.textContent = a[k]; else e.setAttribute(k, a[k]); }
    (kids || []).forEach(function (x) { if (x) e.appendChild(x); });
    return e;
  }
  // One drawing of rows for both modes: only the rows in view and a few around them are elements, the rest is space above and below.
  // o: { n() how many rows, row(at) a row's element (it carries `data-at`), span() how many cells wide, kept() the row that stays
  // the element it is while the others are drawn again (the one being typed in), when there is one }
  // Past the browser's tallest element the scroll is scaled (step DA3p2d, decision 9150): the rows' space stops at TALL points and
  // the scroll's way through it stands for the way through every row, so the last row is reached by scrolling at any number of
  // rows (before, 1,048,588 was the last at 30 points a row). `k` says how many points of rows a point of the scroll is: 1 below TALL.
  var TALL = 15000000;
  function rowsOf(sc, body, o) {
    var rowH = 0, drawn = null, K = 1, wasBig = false, OFF = 0, resting = 0;
    function space(px) { var tr = h("tr", { cls: "gd-sp", "aria-hidden": "true" }, [h("td", { colspan: String(o.span()) })]); tr.style.height = px + "px"; return tr; }
    // a row's height as it is laid out (a window that opens with a movement does not change it), measured once
    function measure() { var tr = body.querySelector("tr:not(.gd-sp)"), r = tr ? tr.offsetHeight : 0; if (r > 0) rowH = r; return r > 0 && Math.abs(r - 30) > 0.01; }
    // `o.tops()` (a handmade sheet, step DA4a2): a rule that says where row `at` begins, in pixels (asked for one more than the rows:
    // where they end), for rows of their own heights; without it every row has the one measured height. A rule, not a list: a sheet
    // of 250,000 rows makes none at each act (step DA4a3)
    function rowsIn(n, T, rh, top, hgt, around) {
      if (!T) return slice(n, rh, top, hgt, around);
      var lo = 0, hi = n, a, b; top = Math.max(0, Math.min(top, Math.max(0, T(n) - hgt)));
      while (lo < hi) { a = (lo + hi) >> 1; if (T(a + 1) <= top) lo = a + 1; else hi = a; }
      b = lo; while (b < n && T(b) < top + hgt) b++;
      return { first: Math.max(0, lo - around), last: Math.min(n, b + around) };
    }
    // `spare` (step TE2d): rows drawn anew, and a scroll that jumped past every row that stands, draw those in view and two each side at once; the spare ones come when it rests (`o.rest`, for a place
    // that has more to lay on them; it calls `draw(false, true)` itself)
    function rest() { clearTimeout(resting); resting = setTimeout(function () { if (!sc.isConnected) return; if (o.rest) o.rest(); else draw(false, true); }, 90); }
    function draw(force, spare) {
      var T = o.tops ? o.tops() : null;
      if (!T && !rowH && drawn && measure()) force = true;       // drawn before it stood on the page: measured now
      var n = o.n(), hgt = sc.clientHeight || 600, rh = rowH || 30, top = sc.scrollTop, full = T ? T(n) : n * rh, big = full > TALL;
      // what stands beside the rows in the scroll's way (the head, the total's line): read from the scroll itself once the rows' space is laid out
      var pad = !big ? 0 : wasBig ? sc.scrollHeight - TALL : o.pad ? o.pad() : 0; wasBig = big;
      K = big ? Math.max(1, (full + pad - hgt) / Math.max(1, TALL + pad - hgt)) : 1;
      if (big) top = Math.min(top, TALL + pad - hgt);              // the scroll's end, whatever a rounded height adds to it
      var vtop = big ? Math.max(0, Math.min(full + pad - hgt, top * K)) : top; OFF = top - vtop; var see = rowsIn(n, T, rh, vtop, hgt, 0), y = function (at) { return T ? T(at) : at * rh; };
      if (!force && !spare && !big && drawn && see.first >= drawn.first && see.last <= drawn.last) return;
      var far = !big && !!drawn && (force || see.first >= drawn.last || see.last <= drawn.first); if (far) rest();
      var s = rowsIn(n, T, rh, vtop, hgt, far ? 2 : 12), kept = o.kept ? o.kept() : null, k = kept ? Number(kept.getAttribute("data-at")) : -1, a = document.createDocumentFragment(), b = document.createDocumentFragment(), want = [], next = 0, at, nx;
      if (big) {
        // where a row stands in the scaled space: as far from the scroll's place as it is among all the rows; never before its start or past its end
        var from1 = s.first, to1 = s.last; while (from1 < to1 && OFF + y(from1) < -1e-6) from1++; while (to1 > from1 && OFF + y(to1) > TALL + 1e-6) to1--; s = { first: from1, last: to1 };
        // the row of the cell in hand stays the element it is, so the keys stay with it: in its place where it is drawn, else put away out of sight
        var here = k >= s.first && k < s.last, under = here ? b : a; while (body.firstChild && body.firstChild !== kept) body.removeChild(body.firstChild); while (body.lastChild && body.lastChild !== kept) body.removeChild(body.lastChild);
        if (kept) kept.classList.toggle("gd-away", !here);
        if (s.last > s.first) {
          var above = OFF + y(s.first), tall1 = y(s.last) - y(s.first);
          if (above > 0) a.appendChild(space(above));
          for (at = s.first; at < s.last; at++) if (at !== k) (here && at > k ? b : a).appendChild(o.row(at));
          if (TALL - above - tall1 > 0) under.appendChild(space(TALL - above - tall1));
        }
        body.insertBefore(a, kept); body.appendChild(b); drawn = s;
        if (!T && !rowH && s.last > s.first && measure()) draw(true);
        return;
      }
      if (kept) kept.classList.remove("gd-away");
      for (at = s.first; at < s.last; at++) want.push(at);
      if (k >= 0 && (k < s.first || k >= s.last)) { want.push(k); want.sort(function (x, y) { return x - y; }); }
      // (step TE2d) a scroll keeps every row that stays the element it is and makes only those that come into view; drawn anew (`force`), every one is made again
      for (at = body.firstChild; at; at = nx) { nx = at.nextSibling; if (at !== kept && (force || !at.hasAttribute("data-at") || +at.getAttribute("data-at") < s.first || +at.getAttribute("data-at") >= s.last)) body.removeChild(at); }
      nx = body.firstChild; want.forEach(function (at) {
        if (at > next) body.insertBefore(space(y(at) - y(next)), nx);
        if (nx && +nx.getAttribute("data-at") === at) nx = nx.nextSibling; else body.insertBefore(o.row(at), nx); next = at + 1;
      });
      if (n > next) body.insertBefore(space(y(n) - y(next)), nx); drawn = s;
      if (!T && !rowH && s.last > s.first && measure()) draw(true);
    }
    return { draw: draw, h: function () { return rowH || 30; }, k: function () { return K; }, off: function () { return OFF; }, again: function () { rowH = 0; drawn = null; } };      // `again` (step DA4e1): the rows' one height changed (Compact, Normal, Tall): measured afresh at the next drawing
  }
  // One way of dragging a head, while a sheet is read and while it is typed in (step DA4e1: a file's table sizes and moves a column as a
  // handmade sheet does). `edgeDrag`: a head's edge followed by the mouse from where it was pressed (`row`: a row's lower edge, else a column's
  // right one), never under 36 points wide or 22 high; `paint(px)` hears each size on the way, `done(px)` the last one (null: the
  // mouse never moved). `dropMark`: the house's one line on the head a moved one would land at, before it or after it (-> after).
  function edgeDrag(e, row, was, paint, done) {
    var from = row ? e.clientY : e.clientX, px = null;
    var mv = function (m) { px = Math.max(row ? 22 : 36, was + (row ? m.clientY : m.clientX) - from); paint(px); };
    var up = function (u) { ["mousemove", "pointermove"].forEach(function (k) { window.removeEventListener(k, mv); }); ["mouseup", "pointerup", "pointercancel"].forEach(function (k) { window.removeEventListener(k, up); }); if (u.type === "pointercancel") done(null, true); else done(px); };
    if (e.pointerType === "touch") { window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); return; }      // a finger's (step XH1)
    window.addEventListener("mousemove", mv); window.addEventListener("mouseup", up);
  }
  function dropOff(root) { Array.prototype.forEach.call(root.querySelectorAll(".gd-drop,.gd-drop2"), function (x) { x.classList.remove("gd-drop", "gd-drop2"); }); }
  function dropMark(root, th, e, row) {
    var q = th.getBoundingClientRect(), after = row ? e.clientY > q.top + q.height / 2 : e.clientX > q.left + q.width / 2;
    dropOff(root); th.classList.add(after ? "gd-drop2" : "gd-drop"); return after;
  }
  // One heading cell, for the page's view and for a sheet being edited alike (step TE2c; the owner, 23 December 2026: "I like the way the header row is displayed
  // with the filter button with an icon. Keep that. The same should be available in edit mode"): the icon of what the column is, its name, the arrow that sorts, the button
  // that filters. The name is the place's own element (`o.name`: the button that opens the column's card, the field a sheet's heading is typed in); with none the name is the
  // arrow's button itself, as in the lines window. `headCell(o)` makes it once, `headSet(H, o)` writes it as the column stands: { label, k: { is, what, icon }, dir (1, -1, 0
  // not sorted by it), on (filtered), open (its list stands), bare (nothing under it: its name alone), draw(paths) }; `tab`: -1 where the keys reach it another way
  function headCell(o) {
    var b = { type: "button", cls: "gd-h", tabindex: o.tab == null ? null : String(o.tab) }, H = { k: h("span", { cls: "gd-k" }), name: o.name || null, sort: h("button", b), filt: h("button", Object.assign({}, b, { cls: "gd-f", "aria-haspopup": "true" })) };
    H.el = h("div", { cls: "gd-hd" }, [H.k, H.name, H.sort, H.filt]); headSet(H, o); return H;
  }
  function headSet(H, o) {
    var draw = function (e, paths) { e.textContent = ""; if (paths && o.draw) e.appendChild(o.draw(paths)); }, say = function (e, t) { e.title = t; e.setAttribute("aria-label", t); }, k = o.k || {}, l = low(o.label), key = [o.label, k.is, k.what, k.fx ? 1 : 0, o.dir, o.lv || 0, o.on ? 1 : 0, o.bare ? 1 : 0].join("\n");
    H.filt.setAttribute("aria-expanded", o.open ? "true" : "false"); if (H.was === key) return; H.was = key; H.sort.hidden = H.filt.hidden = !!o.bare;
    H.k.classList.toggle("gd-fx", !!k.fx); H.k.setAttribute("data-kind", k.is || "text"); if (k.what) { H.k.title = k.what; H.k.removeAttribute("aria-hidden"); } else { H.k.removeAttribute("title"); H.k.setAttribute("aria-hidden", "true"); } draw(H.k, k.icon);
    H.sort.className = "gd-h" + (H.name ? " gd-so" : "") + (o.dir ? " on" : ""); H.sort.title = "Sort by " + l;
    if (H.name) { H.sort.setAttribute("aria-label", "Sort by " + l); draw(H.sort, o.dir ? (o.dir > 0 ? UP : DOWN) : UPDOWN); H.sort.classList.toggle("gd-lev", !!o.lv); if (o.lv) { H.sort.appendChild(h("i", { cls: "gd-nth", "aria-hidden": "true", text: String(o.lv) })); say(H.sort, "Sort by " + l + ": level " + o.lv); } } else { H.sort.textContent = ""; H.sort.appendChild(h("span", { text: o.label })); if (o.dir) H.sort.appendChild(h("i", { text: o.dir > 0 ? "\u2191" : "\u2193" })); }
    H.filt.className = "gd-f" + (o.on ? " on" : ""); say(H.filt, "Filter " + l); if (!H.filt.firstChild) draw(H.filt, FUNNEL);
  }
  // One list of a column's filter for both, on the app's one list of things to tick (PORTAL.ticks): values with their counts and a search, or two ends of a figure or a month.
  // o { kind, label, list: [[value, how many]], text(value), lo, hi (the ends' hints), per: figures typed in per cent, f() the filter as it stands ({ in } | { min, max } | { from,
  // to }), set(filter or null), clear, done } -> what PORTAL.ticks takes
  function filterList(o) {
    var kind = o.kind, now = function () { return clean(kind, o.f()) || {}; }, held = null, of = null, out = { many: low(o.label), clear: o.clear, done: o.done, list: [] };
    var put = function (k, v) { var g = Object.assign({}, now()); g[k] = v; o.set(clean(kind, g)); }, ticked = function (v) { var l = list(now().in), t = l.join("\n"); if (t !== of || !held) { of = t; held = {}; l.forEach(function (x) { held["k" + x] = 1; }); } return held["k" + v] === 1; };
    if (kind === "text") {
      out.list = o.list; out.search = true; out.cap = 200; out.own = o.own; out.text = function (v) { return o.text(v) || "(empty)"; }; out.on = ticked; out.fig = o.count;
      out.toggle = function (v) { var l = list(now().in).filter(function (x) { return x !== String(v); }); if (l.length === list(now().in).length) l.push(v); put("in", l); };
    } else if (kind === "num") {
      var shown = function (v) { return v === undefined || v == null || !isFinite(v) ? "" : String(o.per ? +(v * 100).toPrecision(15) : v); }, f = now();
      out.fields = [["min", "At least", o.lo], ["max", "At most", o.hi]].map(function (x) { return { label: x[1], type: "number", value: shown(f[x[0]]), hint: shown(x[2]), set: function (v) { put(x[0], o.per && v !== "" ? +v / 100 : v); } }; });
    } else {
      var g0 = now(), all = list(o.list), months = [["", "Any"]].concat(all.filter(function (m) { return MONTH.test(m[0]); }).map(function (m) { return [m[0], o.text(m[0])]; }));
      out.fields = [["from", "From"], ["to", "To"]].map(function (x) { return { label: x[1], opts: months, value: g0[x[0]] || "", now: function () { return now()[x[0]] || ""; }, set: function (v) { var g = Object.assign({}, now()); delete g.in; g[x[0]] = v; o.set(clean(kind, g)); } }; });
      // dates with their days (step IN2): the months and, under each, its days, ticked; two ends or ticks, the last one asked holds
      if (all.some(function (m) { return m[2]; })) {
        var under = {}, up = {}; all.forEach(function (m) { under[m[0]] = list(m[2]).map(function (d) { up[d[0]] = m[0]; return d[0]; }); });
        out.list = all; out.search = true; out.cap = 200; out.own = o.own; out.fig = o.count; out.text = function (v) { return MONTH.test(v) ? o.text(v) : v || "(empty)"; };
        out.on = function (v) { return ticked(v) || (up[v] !== undefined && ticked(up[v])); };
        out.toggle = function (v) {
          var l = list(now().in), m = up[v], has = l.indexOf(v) >= 0, less = function (a) { l = l.filter(function (x) { return a.indexOf(x) < 0; }); };
          if (m !== undefined && l.indexOf(m) >= 0) { less([m]); l = l.concat(under[m].filter(function (d) { return d !== v; })); }      // one day of a month ticked whole is let go: the others stay
          else if (has) less([v]);
          else { less(under[v] || []); l.push(v); if (m !== undefined && under[m].every(function (d) { return l.indexOf(d) >= 0; })) { less(under[m]); l.push(m); } }      // all its days ticked: the month
          o.set(clean(kind, { in: l }));
        };
      }
    }
    return out;
  }
  function low(t) { t = String(t); return /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }
  function grid(host, desc) {
    if (desc.sheet && P.grid.sheet) return P.grid.sheet(host, desc); if (desc.mode === "edit") return edit(host, desc);
    var cols = list(desc.cols), said = desc.said || {}, st = { q: "", key: -1, dir: 1, filters: {} }, ord = [], cur = -1, open = -1, pop = null, popQ = "", tick = 0, memo = {}, footOf = null, footT = 0;
    // (step DA3p2d, decisions 9149 to 9151) a table of more than MANY columns (30: the widths met so far under it scroll at a frame's pace built whole) builds a row's cells only for the columns in view and a
    // few each side (`cr`), the rest of the row one empty cell each side; a total's line over more than LATE cells of figures is
    // added up after the rows show, and never again while the rows that show are the same ones (a sort)
    var MANY = 30, LATE = 300000, cr = { a: 0, b: cols.length, known: false }, edge = null;
    var count = desc.count || String, isNum = function (c) { return c.num != null ? !!c.num : kindOf(c) === "num"; };
    var chipsAt = h("div", { cls: "gd-chips" }), none = h("p", { cls: "muted gd-none" }), body = h("tbody"), headRow = h("tr", { "aria-rowindex": "1" }), foot = h("tfoot");
    // a column as wide as its name and its first rows ask, between 9 and 34 letters wide; the table lays its columns out once, not as rows come into view
    var wide = cols.map(function (c, ci) {
      var w = Math.ceil(String(c.label).length * 1.3) + 8, i, n = Math.min(desc.n | 0, 30); for (i = 0; i < n; i++) w = Math.max(w, written(c, desc.at(i, ci)).length + 3);
      return Math.max(9, Math.min(34, w));
    });
    var colg = h("colgroup", {}, wide.map(function (w) { var c = h("col"); c.style.width = w + "ch"; return c; })), table = h("table", { cls: "gd-t", "aria-label": desc.label }, [colg, h("thead", {}, [headRow]), body, foot]);
    table.style.width = wide.reduce(function (a, w) { return a + w; }, 0) + "ch";
    var sc = h("div", { cls: "gd-sc", tabindex: "0", role: "group", "aria-label": desc.label }, [table]), el = h("div", { cls: "gd gd-read" }, [chipsAt, sc, none]);
    function head() {
      headRow.textContent = "";
      cols.forEach(function (c, i) {
        var on = st.key === i, H = headCell({ label: c.label, k: { is: c.is || kindOf(c), what: c.what, icon: c.icon }, dir: on ? st.dir : 0, on: !!clean(kindOf(c), st.filters[i]), open: open === i, draw: desc.icon }), f = H.filt;
        H.sort.addEventListener("click", function () { if (st.key === i) st.dir = -st.dir; else { st.key = i; st.dir = kindOf(c) === "num" ? -1 : 1; } work(); });
        f.addEventListener("click", function (e) { e.stopPropagation(); if (open === i) shut(); else { popQ = ""; menu(i, f); } });
        headRow.appendChild(h("th", { scope: "col", cls: isNum(c) ? "num" : "", "aria-sort": on ? (st.dir > 0 ? "ascending" : "descending") : "none" }, [H.el]));
      });
    }
    // the chips of the filters in use: the engine's one line of chips
    function chips() {
      chipsAt.textContent = "";
      var on = Object.keys(st.filters).map(Number).sort(function (a, b) { return a - b; }).filter(function (c) { return cols[c] && clean(kindOf(cols[c]), st.filters[c]); });
      if (!on.length || !(P.kpiHost && P.kpiHost.chips)) return;
      chipsAt.appendChild(P.kpiHost.chips({ F: {}, none: "", clear: function () { st.filters = {}; shut(); work(); },
        before: on.map(function (c) { var t = chip(cols[c], clean(kindOf(cols[c]), st.filters[c]), { count: count }); return [t, "Remove the filter " + t, function () { delete st.filters[c]; shut(); work(); }]; }) }));
    }
    // a column's filter: the engine's one list of a filter, with ticks for a grouping's values and two fields for a figure or a month
    function shut() { if (pop) { pop.remove(); pop = null; } if (open >= 0) { open = -1; head(); } }
    function menu(c, from) {
      var col = cols[c], kind = kindOf(col), facts = desc.facts ? desc.facts(c) : null, at = pop ? pop.querySelector(".opts") : null, y = at ? at.scrollTop : 0;
      var o = filterList({ kind: kind, label: col.label, list: offers(facts), text: function (v) { return written(col, v); }, lo: facts ? facts.min : undefined, hi: facts ? facts.max : undefined, count: count, f: function () { return st.filters[c]; }, done: shut,
        set: function (g) { if (g) st.filters[c] = g; else delete st.filters[c]; work(); if (kind === "text") menu(c); }, clear: function () { delete st.filters[c]; shut(); work(); } });
      o.q = popQ; o.type = function (v) { popQ = v; };
      var old = pop; pop = P.kpiHost.pop(o); pop.classList.add("gd-pop");
      if (old) { pop.style.left = old.style.left; pop.style.top = old.style.top; old.remove(); }      // the same list drawn again after a tick stays where it stood
      if (from) {
        var a = from.getBoundingClientRect(), b = el.getBoundingClientRect();
        pop.style.left = Math.max(0, Math.min(a.left - b.left, b.width - 308)) + "px"; pop.style.top = (a.bottom - b.top + 6) + "px";
      }
      el.appendChild(pop); if (y) pop.querySelector(".opts").scrollTop = y;
      if (open !== c) { open = c; head(); }
    }

    // the columns in view: where each heading stands, read once it is laid out; { a, b }: from column a up to, not with, b
    function across() {
      if (cols.length <= MANY) return null;
      if (!edge) { var ths = headRow.children, x = [0], i2; if (ths.length !== cols.length || !table.offsetWidth) return null; for (i2 = 0; i2 < ths.length; i2++) x.push(x[i2] + ths[i2].offsetWidth); edge = x; }
      var l = sc.scrollLeft, r = l + (sc.clientWidth || 0), a = 0, b = cols.length;
      while (a < cols.length - 1 && edge[a + 1] <= l) a++;
      while (b > a + 1 && edge[b - 1] >= r) b--;
      return { a: Math.max(0, a - 3), b: Math.min(cols.length, b + 3), known: true };
    }
    function gap(n) { return h("td", { cls: "gd-gap", colspan: String(n), "aria-hidden": "true" }); }
    function cellsIn(tr, make) {
      if (cr.a) tr.appendChild(gap(cr.a));
      for (var p = cr.a; p < cr.b; p++) { var td = make(cols[p], p); if (cr.known) td.setAttribute("aria-colindex", String(p + 1)); tr.appendChild(td); }
      if (cr.b < cols.length) tr.appendChild(gap(cols.length - cr.b));
      return tr;
    }
    function row(at) {
      var i = ord[at], tr = h("tr", { "aria-rowindex": String(at + 2), "data-at": String(at), cls: at === cur ? "on" : "", "aria-current": at === cur ? "true" : null });
      return cellsIn(tr, function (c, ci) { return h("td", { cls: isNum(c) ? "num" : "", text: written(c, desc.at(i, ci)) }); });
    }
    var W = rowsOf(sc, body, { n: function () { return ord.length; }, row: row, span: function () { return cols.length; }, pad: function () { return headRow.offsetHeight + foot.offsetHeight; } }), rows = W.draw, footCells = null;
    // the total's line: its cells (none yet while it is added up: `aria-busy`), drawn for the columns in view as a row is
    function footDraw() {
      foot.textContent = ""; if (!footCells) return;
      var busy = footCells === true;
      foot.appendChild(cellsIn(h("tr", { "aria-rowindex": String(ord.length + 2), "aria-busy": busy ? "true" : null }), function (c, i) { var f = busy || footCells[i] == null ? "" : footCells[i], td = h("td", { cls: isNum(c) ? "num" : "", text: f.how === undefined ? f : f.t }); return f.how ? P.howmade.lay(td, f.how) : td; }));
    }
    function draw(force) { var r = across(); if (r && (!cr.known || r.a < cr.a || r.b > cr.b)) { cr = r; force = true; footDraw(); } rows(force); }
    function work() {
      ord = order(desc, st, memo); cur = -1;
      head(); chips();
      var has = !!(ord.length && desc.foot), found = memo.rows;
      if (!(has && footOf === found && footCells && footCells !== true)) {
        if (footT) { clearTimeout(footT); footT = 0; }
        var late = has && ord.length * cols.filter(isNum).length > LATE, mine = ord, add = function (l) { if (P.ledger) P.ledger.did("gridFoot"); return desc.foot(l); }, sum = function () { footT = 0; if (memo.rows !== found) return; footCells = add(mine); footOf = found; footDraw(); };      // `gridFoot`: a total's line added up, counted (the budgets hold that a sort adds none)
        footCells = has ? (late ? true : add(ord)) : null; footOf = has && !late ? found : null;
        // after the rows have shown: a frame, then the next turn
        if (late) footT = setTimeout(function () { if (typeof requestAnimationFrame === "function" && !document.hidden) requestAnimationFrame(function () { footT = setTimeout(sum, 0); }); else sum(); }, 0);
      }
      footDraw();
      table.setAttribute("aria-rowcount", String(ord.length + 1 + (has ? 1 : 0)));
      none.textContent = ord.length ? "" : desc.none ? desc.none(st) : ""; none.hidden = !!ord.length; sc.hidden = !ord.length;
      sc.scrollTop = 0; draw(true);
      if (said.count) said.count(ord.length, desc.n | 0, !!(st.q || Object.keys(st.filters).length));
    }
    function go(at) {
      if (!ord.length) return; at = Math.max(0, Math.min(ord.length - 1, at)); cur = at;
      // a row's place among all the rows, and the scroll's place for it (`k`: the scroll scaled past the tallest element; 1 else)
      var rh = W.h(), k = W.k(), see = sc.clientHeight - headRow.offsetHeight - foot.offsetHeight, y = at * rh, top = sc.scrollTop * k;
      if (y < top) sc.scrollTop = y / k; else if (y + rh > top + see) sc.scrollTop = (y + rh - see) / k;
      rows(true);
    }
    sc.addEventListener("scroll", function () { if (tick) return; tick = requestAnimationFrame(function () { tick = 0; draw(); }); });
    if (cols.length > MANY && typeof ResizeObserver === "function") new ResizeObserver(function () { edge = null; draw(); }).observe(sc);
    sc.addEventListener("keydown", function (e) {
      if (e.target !== sc) return;
      var page = Math.max(1, Math.floor((sc.clientHeight - headRow.offsetHeight - foot.offsetHeight) / W.h()) - 1);
      var to = e.key === "ArrowDown" ? cur + 1 : e.key === "ArrowUp" ? cur - 1 : e.key === "PageDown" ? cur + page : e.key === "PageUp" ? cur - page : e.key === "Home" ? 0 : e.key === "End" ? ord.length - 1 : null;
      if (to === null) return; e.preventDefault(); go(to);
    });
    body.addEventListener("click", function (e) { var tr = e.target.closest ? e.target.closest("tr[data-at]") : null; if (tr) go(Number(tr.getAttribute("data-at"))); });
    el.addEventListener("click", function () { if (pop) shut(); });
    el.addEventListener("keydown", function (e) { if (e.key === "Escape" && pop) { e.stopPropagation(); shut(); } });
    host.textContent = ""; host.appendChild(el); work();
    return { el: el, state: st, shown: function () { return ord; }, search: function (q) { st.q = String(q == null ? "" : q).trim(); shut(); work(); }, redraw: work };
  }
  // ---- edit mode: a table typed as in a spreadsheet
  var CROSS = ["M6 6l12 12", "M18 6L6 18"], PLUS = ["M12 5v14", "M5 12h14"];
  // a cell's field, made here alone for both edit modes (row 0 the headings)
  function field(r, c, max) { return h("input", { type: "text", "data-r": String(r), "data-c": String(c), maxlength: String(max), "aria-label": (r === 0 ? "Heading " : "Row " + r + ", column ") + (c + 1), placeholder: r === 0 ? "Heading" : "" }); }
  function edit(host, desc) {
    var lim = desc.max, id = desc.id, said = desc.said || {}, g = table(desc.cells, lim), tick = 0;
    var note = h("small", { cls: "gd-note", role: "status", text: desc.note }), top = h("thead"), body = h("tbody"), tbl = h("table", { cls: "gd-et", "aria-label": desc.label }, [top, body]);
    var sc = h("div", { cls: "gd-esc" }, [tbl]);
    function add(text, what) { var b = h("button", { type: "button", cls: "btn gd-add", id: id + "-" + what }, [desc.icon(PLUS), h("span", { text: text })]); b.addEventListener("click", function () { var to = more(g, what, lim); if (to) set(to, what === "col" ? 0 : to.length - 1, what === "col" ? to[0].length - 1 : 0); }); return b; }
    var addR = add("Row", "row"), addC = add("Column", "col"), el = h("div", { cls: "gd-ed", id: id }, [sc, h("div", { cls: "gd-efoot" }, [addR, addC, note])]);
    function tell() { if (said.change) said.change(g.map(function (r) { return r.slice(); })); }
    function cell(r, c) { return tbl.querySelector('[data-r="' + r + '"][data-c="' + c + '"]'); }
    function cross(what, i) {
      var x = h("button", { type: "button", cls: "gd-x", title: what === "col" ? "Remove this column" : "Remove this row", "aria-label": (what === "col" ? "Remove column " : "Remove row ") + (i + 1) }, [desc.icon(CROSS)]);
      x.disabled = (what === "col" ? g[0].length : g.length) <= 1; x.addEventListener("click", function () { var to = less(g, what, i); if (to) set(to); });
      return h("th", { cls: what === "col" ? "gd-ek gd-ekc" : "gd-ek" }, [x]);
    }
    // a row of cells: row 0, the headings, stands in the head and stays in place; the others are drawn where they show (`data-at`: its place among them)
    function line(r) {
      var tr = h("tr", { cls: r === 0 ? "gd-eh" : "", "data-at": r ? String(r - 1) : null }, [cross("row", r)]);
      g[r].forEach(function (v, c) {
        var inp = field(r, c, 120); inp.value = line1(v);      // (a cell of several lines stands on one here and keeps them until it is typed in)
        inp.addEventListener("input", function () { g[r][c] = inp.value; tell(); });
        inp.addEventListener("keydown", function (e) {
          var to = e.key === "Enter" || e.key === "ArrowDown" ? r + 1 : e.key === "ArrowUp" ? r - 1 : null, grown;
          if (to === null) return; e.preventDefault(); e.stopPropagation();
          if (to >= g.length && e.key === "Enter" && (grown = more(g, "row", lim))) { set(grown, to, c); return; }
          stand(to, c);
        });
        inp.addEventListener("paste", function (e) {
          var got = paste(g, r, c, (e.clipboardData || window.clipboardData).getData("text"), lim); if (!got) return;      // one cell's text is pasted as usual
          e.preventDefault(); set(got.cells, got.at[0], got.at[1]);
          note.textContent = got.cut ? "A table holds up to " + lim.rows + " rows and " + lim.cols + " columns: the rest of what was pasted was left out." : got.rows + (got.rows === 1 ? " row" : " rows") + " pasted.";
        });
        tr.appendChild(h("td", {}, [inp]));
      });
      return tr;
    }
    // the row being typed in: it stays the element it is while the rows around it are drawn again
    function typed() { var root = el.getRootNode ? el.getRootNode() : document, on = root.activeElement, tr = on && on.closest ? on.closest("tr[data-at]") : null; return tr && tr.parentNode === body ? tr : null; }
    var W = rowsOf(sc, body, { n: function () { return g.length - 1; }, row: function (at) { return line(at + 1); }, span: function () { return g[0].length + 1; }, kept: typed });
    // stand on a cell: its row brought into view first, so that it is an element
    function stand(r, c) {
      if (r < 0 || r >= g.length) return;
      if (r > 0 && sc.clientHeight) { var rh = W.h(), hh = top.offsetHeight, y = (r - 1) * rh; if (y < sc.scrollTop) sc.scrollTop = y; else if (hh + y + rh > sc.scrollTop + sc.clientHeight) sc.scrollTop = hh + y + rh - sc.clientHeight; W.draw(); }
      var to = cell(r, c); if (to) to.focus();
    }
    // the whole table drawn again from its cells (a row or a column came or went, a block was pasted); what the place hears is what shows
    function draw() {
      var w = g[0].length, heads = h("tr", {}, [h("th", { cls: "gd-ek" })]), c;
      for (c = 0; c < w; c++) heads.appendChild(cross("col", c));
      tbl.style.minWidth = (30 + w * 84) + "px";
      top.textContent = ""; top.appendChild(heads); top.appendChild(line(0)); body.textContent = ""; W.draw(true);
      addR.disabled = g.length >= lim.rows; addC.disabled = w >= lim.cols;
    }
    function set(to, r, c) { g = to; draw(); if (r != null) stand(r, c); tell(); }
    sc.addEventListener("scroll", function () { if (tick) return; tick = requestAnimationFrame(function () { tick = 0; W.draw(); }); });
    draw(); host.textContent = ""; host.appendChild(el);
    return { el: el, cells: function () { return g.map(function (r) { return r.slice(); }); } };
  }
  /*app<*/
  // what a sheet's own drawing (templates/gridsheet.js, read after the shell: step TE2d) asks of this one, so that a heading, a filter's list, a drag of an edge and the rows in view are one code
  // a table's cells copied on a slide or a dashboard: the text given to the clipboard and the table as a sheet, so a paste of that very text lays them with all they wear
  var HELD = null, HOLDS = 0;
  function hold(text, q, b) { var X = P.cells, s = X.sheet(q); HELD = { text: String(text).replace(/\r\n?/g, "\n").replace(/\n$/, ""), s: s, box: X.framed(s, { r0: b[0], c0: b[1], r1: b[2], c1: b[3] })[0], at: ++HOLDS }; }
  grid.hold = hold;
  grid.kit = { list: list, h: h, rowsOf: rowsOf, edgeDrag: edgeDrag, dropOff: dropOff, dropMark: dropMark, headCell: headCell, headSet: headSet, filterList: filterList, low: low, field: field, TALL: TALL, PLUS: PLUS,
    held: function () { return HELD; }, next: function () { return ++HOLDS; }, pasted: function () { PASTED = null; } };
  /*>app*/
  grid.dated = dated; grid.monthOf = monthOf; grid.column = column; grid.clean = clean; grid.only = only; grid.order = order; grid.slice = slice; grid.offers = offers; grid.chip = chip; grid.askOf = askOf; grid.kept = kept; grid.places = places;
  grid.SORT = { none: UPDOWN, up: UP, down: DOWN };      // the one sort mark, for a list that is no table (Column kinds, step DK1)
  grid.table = table; grid.paste = paste; grid.plain = plain; grid.more = more; grid.less = less;
  P.grid = grid;
})();
