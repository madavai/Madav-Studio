/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
*/
// A handmade sheet's own rules (PORTAL.cells; step DA4a1 of docs/plan-data.md, Part A, A7, and the owner's thirteen requirements of
// docs/handoff-data.md, D-6; grown for volume in step DA4a3, D-20). The owner, 20 December 2026: "Let's use a single engine. If there
// is more to be added, let's upgrade the existing table engine." So a sheet is the table's cells (`t` its words, `fm` its formula
// from its "=" on, `f` its look), a width a column and a height a row; its formulas are worked out by the one formula engine
// (PORTAL.formula, templates/formula.js), never a second; a figure series by the canvas's one fill rule (PORTAL.canvas.series), a
// paste split by the one grid's (PORTAL.grid.paste), a look cleaned by the canvas's one rule (PORTAL.canvas.fmt).
// Values in, values out: no element, no clock, no store; every act gives a new sheet and never changes the one it was given.
// Read with the canvas, as its part right after the formula rules (step TE1a; before then after the canvas and the grid): what it asks
// of the canvas, the formula engine and the grid it asks when a rule is used, never when it is read. Checked by tools/check-cells.mjs (tests/test_cells.py). Its screen is the one grid's edit
// mode (templates/gridsheet.js `sheetEdit`).
//
// How a sheet is held (step DA4a3; the owner, 22 December 2026: "No ceiling, 250,000 fast"). The table's own shape,
// { rows: [[cell]], cw, rh }, is an object a cell: twelve and a half million of them at 250,000 rows by 50 columns, and a copy an
// act. A sheet is held so that a plain cell costs its words alone and an act shares what it does not touch:
//   { n, m,            its rows and columns
//     bands, at,       the rows in bands of 256 at most (`at`: the first row of each); a band is { n, c }, `c` its cells a column:
//                      c[slot] the words of that column's cells in the band, top to bottom; a column of the band never typed is
//                      not there at all. A cell is its words (a string), or an object where it holds more, by the table's own
//                      keys (step TE1b): { t, fm?, ff?, f?, nf?, bd?, runs?, r? }, with a formula's own g? and sh? (below)
//     co, free,        column j reads the slot co[j]: a column put in, taken out or moved changes this list alone
//     cw, rh,          a width a column (0: as it comes); the heights that were set, by row
//     ct,              how many cells of each slot hold each kind of thing beyond words (`KINDS`: a formula, a look, a number format,
//                      borders, runs, a role), a list a kind; a band that holds any has the same counts a slot (`h`: h[slot] a
//                      count a kind), so whether a sheet, a column or a band holds one is known without a walk (`holds`); `x`, where a filter
//                      leaves rows of it out: a mark a row (step TE2c), set as the filter is pressed, so a row goes with its mark and typing hides none
//     mg, hr,          the merged cells [row, column, rows, columns] and the hidden rows, as they stood when they were set
//                      ({ l, g }), read through `tr` when asked as a formula's references are (step TE1b); null: none
//     tv,              the table's own values (header row, style, filters, colour by value ...), a column in them named by its slot,
//                      its own number; null: none
//     wr,              what whole columns wear (step TE1c): slot -> { f?, nf?, bd? }, a look, a number format or borders put on a whole column, or
//                      on more than half of one longer than 256 rows, held once; a cell's own stands before it, and a cell that has none where its
//                      column has says so by 0. A row put in or pasted past the end wears it, a column moved takes it along; `table(s)` writes it
//                      out cell by cell. null: none
//     tr }             the rows and columns put in, taken out and moved since, in order: a formula written before one of them
//                      (`g`: how many there were when it was written) reads its references through them when it is asked, so an
//                      insert under 250,000 formulas rewrites none; `sh`: a formula filled from another, shifted when it is asked
// An act copies the list of bands, the band it writes in and that band's one column: at 250,000 by 50 a cell typed visits about
// a thousand values, never the sheet. Nobody outside this file reads that shape: `rows`, `cols`, `cell`, `raw`, `look`, `shows`,
// `width`, `height` answer what a sheet holds, `sheet(o)` reads the table's shape in (a record kept before, a slide's table) and
// `table(s)` writes it out: the seam where the sheet and the table engine of slides and dashboards meet.
//
// No ceiling (step DA4a3; the owner, 22 December 2026: "No ceiling, 250,000 fast"): a sheet holds what its device's memory holds,
// like every data source; the limit of 5,000 rows by 200 columns that step DA4a1 set, and its sentences, are gone.
//   sheet(o)              a sheet from the table's shape (rows of cells or of plain words), cleaned: every row as wide as the
//                         widest, at least one cell; a sheet handed in is itself
//                         Since step TE1b nothing a table holds is lost: every key of its cells, its merges and its own values
//   table(s)              the sheet in the table's shape, word for word what the table's cleaner gives for it (PORTAL.canvas.table):
//                         table(sheet(T)) is T. A cell an object: for small sheets (a slide, a download), never a large one
//   more(s, r0?, r1?)     what those rows hold beyond their words, as short lists: { fm: [[r, c, text]], f: [[r, c, look]] }; `sheet`
//                         reads them back with the rows of words ({ rows, at?, n?, fm, f, cw, rh }: `at` the sheet's row of each
//                         row of words where empty rows were left out). What a record keeps of a sheet since step DA4a3; since step
//                         TE1b also, each only where there is one: nf, bd, runs, r [[r, c, value]], mg [[r, c, rows, columns]],
//                         hr [row], and with the first row tb, the table's own values with their columns by place; since step TE1c wr [column, { f?, nf?,
//                         bd? }], and 0 for a cell's value where it has none beside its column's. `word` (more(s, r0, r1, word)): how a save tidies words
//   blank(rows, cols)     a sheet of empty cells
//   reaches(s)            the columns of other data sources its formulas read (step FS2), each once: [{ c: the column that reads, to: the source's id, key }];
//                         a sheet of a data source says whose it is (`own`, handed in with `sheet(o)`), so none reads itself. What is typed names a
//                         source by its name; it is held by its id (PORTAL.formula.home) and `raw` says the names as they are now
//   rows(s), cols(s)      how many
//   cell(s, r, c)         a cell as the table's (its merge too: cs?, rs?), read and never changed;  raw(s, r, c) what is typed in it (a formula its text);
//   look(s, r, c)         its look or null;  width(s, c), height(s, r) in inches (0: as it comes);  heights(s) the heights that
//                         were set, [[row, inches]] in the rows' order
//   shows(s, r, c)        what a cell shows: a formula its result, worked out when first asked and kept with the sheet (who reads
//                         whom is noted, so a later act forgets only what read the cells it changed)
//   reread(s, text, id, was, now)   a formula of another sheet that reads this one by its cells, said anew for the rows and columns put in, taken out and moved here (step WB1b); moved(s): whether any were
//   shifts(s)             whether rows (1) or columns (2) stand elsewhere than as the sheet was read in, whatever it holds (step WB1b)
//   area(s, r0, r1, c0, c1) the values of those cells as a formula reads them (step WB1b: what a formula of another sheet is answered with); a whole column
//                         (its last row past every sheet) ends over the sheet's own total row
//   result(s, r, c)       a formula's { v, t } (null for a cell with none);  has(s) whether it holds a formula (has(s, c): column c)
//   colId(s, c)           a column's own number, which stays its own when columns are put in, taken out or moved
//   holds(s, k, at?)      whether it holds a kind of thing (`k`: "fm", "f", "nf", "bd", "runs", "r", or "mg" a merge), in all, in
//                         column at.c, in the band row at.r stands in, or both: by the counts, never a walk
//   merges(s)             its merged cells now, [[row, column, rows, columns]] in reading order;  values(s) the table's own values now,
//                         as a table holds them ({} none): both read, never changed
//   rich(s)               whether it holds more than words: anything `holds` knows, a table's value, a width or a height
//   select(s, sel, how)   the selection after a click: how { cell: [r, c] } | { col: c } | { row: r } | { all: true }, with `shift`
//                         (a shift-click or a drag) to run from where the selection began; a selection is
//                         { by: "cells" | "cols" | "rows" | "all", a: [r, c] where it began, b: [r, c] where it ends }
//   box(s, sel)           the cells a selection covers on the sheet as it now stands: { r0, r1, c0, c1 }; several ranges (step TE1c) are a list: a list
//                         of selections gives a list of boxes, and wherever an act takes `box` it takes such a list; each is grown until it cuts no merge
//   act(s, a)             the sheet after an act:
//     { k: "put", at: [r, c], t }                    a cell typed ("=" first: a formula)
//     { k: "insert", what: "col" | "row", at, n }    n columns put in to the left of column `at` (rows above row `at`)
//     { k: "delete", what, from, to }                columns (rows) from .. to taken out; one always stays
//     { k: "move", what, from, to, at }              columns (rows) from .. to moved to stand before `at` (as numbered before the move)
//     { k: "fill", from: box, to: box, copy }        the fill handle: `to` is `from` drawn down, up, right or left; figures, months
//                                                    and days carried on as a series (`copy`: repeated), a formula shifted
//     { k: "paste", at: [r, c], text }               a spreadsheet program's clipboard (tabs and new lines) laid from (r, c); the
//                                                    sheet grows past its edge
//     { k: "edit", box, t }                          every chosen cell set to `t` (a formula shifted from the box's first cell)
//     { k: "colour", box, fill }                     a colour on the chosen cells as their look (a colour of the canvas's one rule;
//                                                    "" or "none" takes it off); a look, never data
//     { k: "look", box, f }                          a look on the chosen cells (step DA4a2): bold (`b`: 1 or 0), how its words stand
//                                                    (`al`: "left" | "center" | "right", "" as it comes); cleaned by the canvas's one rule
//     (step TE1c: what a table can be given on a slide, on a sheet; `box` one box or a list of them)
//     { k: "look", box, f, at? }                     every name the table's cleaner lets a cell carry (b, i, u, s, font, pt, fw, c, hl, case, al, an, lh, fill,
//                                                    fill2, dir, list); "" or null as its style has it; `at` the cell in hand (a second colour's first)
//     { k: "nf", box, nf }                           null as typed; { k: "num" | "cur" | "pct" | "short" | "date", d?, p?, ng?, cur? }; without `k` the values alone
//     { k: "border", box, what, line }               what: "all" | "out" | "in" | "t" | "r" | "b" | "l" | "none" | "back"; line { c, w?, d? }
//     { k: "clear", box, what }                      "look" | "words" | "all"
//     { k: "merge", box }, { k: "split", box }       each range one cell; the merged cells in the ranges given back
//     { k: "set", v }                                { head, band, total, fcol, lcol, bcol, st, fit, cpad, fzr, fzc, fr, fd ... }; 0, "" or null: off
//     { k: "cv", box, rule, at? }                    colour by value on the columns: null, { k, ... } or a rule's values alone (null: given back)
//                                                    (`cols`: [columns] for `box`, where a merged cell is not to widen it; so in the next)
//     { k: "dv", box, rule }                         null | { k: "tick" } | { k: "list", v? }
//     { k: "kd", cols, kind }                        what a person says of columns of figures: "sum" added up, "avg" averaged, null as the rule says (step R-Total-1)
//     { k: "hide", what: "row" | "col", box }, { k: "show", what?, box? }
//     { k: "tie", what, box }, { k: "untie", what, box | all: 1 }   chosen lines grouped by hand, and no longer (step GR1)
//     { k: "fold", what?, at: [first, last]?, box?, level?, shut: 1 | 0 }   groups put away or brought back: those that begin and end there, those round the box, a whole level, else all
//     { k: "group", by } | { k: "group", shut }      by: a column or null; shut: words, "all" or null
//     { k: "filter", c, f }                          a table's filter ({ k: "v" | "gt" | "lt" | "bt" | "mo" | "top", ... }) or null; no `c`: every one cleared; `again`: 1 those there are pressed again
//     { k: "sort", by: [{ c, down? }] }              whole rows moved under the header row and over the total row (`head`: 1, here and in a filter: the first row is the headings by its place)
//                                                    While a filter is on every act is done to the rows that show and to them alone (`runs`, step TE2c)
//     { k: "replace", w, by, box?, cells?, whole?, cell?, caps?, in? }   `cells` what `find` gave; how many: as many as `find` answers
//     { k: "size", what, from, to, v }               the width of columns (the height of rows) from .. to in inches, as the table's
//                                                    (0: as it comes)
//                         A formula's references follow an insert, a delete and a move (`PORTAL.formula.moved`: #REF! where its
//                         cell is gone); a put, a paste, an edit and a fill change no other formula. A cell whose words change keeps
//                         what it wears (look, number format, borders, role); a merge grows by a line put in inside it and goes on
//                         from its first line left when one is taken out; a move that would tear one is not made (`why`)
//   said(s, r0?, r1?)     the sheet as words: every cell what it shows (a formula its result), rows of strings (what is saved, step
//                         DA4a2); with r0 and r1 only those rows
//   text(s, box)          the chosen cells as a spreadsheet program's clipboard takes them: tabs and new lines, a formula its result
//   fit(s, c)             the width in inches that holds the longest words of column c (the head's double click)
//   letters(s, c, r0?, r1?)  the longest words column c shows in those rows, in letters (a long column is fitted in runs)
//   wide(n)               the width in inches that holds n letters, by that same rule (a column with no width of its own is as
//                         wide as its heading and its cells need on screen, step DA4b2)
//   why(s, a)             the words of what an act cannot do, by sizes alone ("" when it can do all of it)
//   body(s)               the rows between the header row and the total row: [first, one past the last]
//   tells(s, r, c, o?), tone(s, r, c, o?), edges(s, r, c, o?)   what one cell says, wears and how its value colours it, and the edges round it, asked for that
//                         cell alone as it is drawn (step TE1c; written where they stand below); groups(s, rows?), subtotal(s, group, c, rows?, o?) likewise
//   order(s, st, memo)    sort, filter and search as an order over the rows, nothing moved;  find(s, w, o) where something stands
//   (step FN2) an answer that fills several cells stands in its formula's cell alone, and the cells it lies over hold nothing: `lies(s, r, c)` -> { v, t, at: [the row, the column of its formula] },
//                         null where none does; `lying(s)` -> [[row, column, how many rows, how many columns]]; `shown(s)` the sheet with those words in their cells, for whatever only reads it. An act that
//                         would write in such a cell is not done (`why`). A record keeps where they lie beside its words (`ov`), so that read again they are no typed words
//   visits()              how many values the acts have visited since the page began (the budget's count, never a time)
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // (`ANYS.cell`: the letters a cell of a data source's sheet holds, `LIMITS.long`; a slide's table its own 120)
  var seen = 0, BAND = 256, hit = null, ANY = Infinity, ANYS = { rows: ANY, cols: ANY, cell: 32767 }, SRC = new WeakMap();      // `SRC`: how the words of a sheet read as they are asked are read (`lazy`)
  var SAY = { least: "A sheet keeps at least one row and one column.", colour: "That is not a colour this sheet can use.", merged: "A merged cell is in the way: split it first.",
    under: "What was pasted under a merged cell was left out.", cur: "A currency is its three letters (USD, EUR, GBP…).", ends: "The header and the total row always show: choose rows under the header row.", keep: "A table keeps at least one column showing.",
    hideRow: "A merged cell reaches across rows: split it before hiding rows.", hideCol: "A merged cell reaches across these columns: split it before hiding them.", filter: "A filter needs a header row and a row under it.", filterTall: "Rows with a merged cell across them are not filtered: split it first.",
    mergeLeft: "Cells across rows are not merged while a filter is on: clear the filter first.", left: "Rows the filter leaves out stand among these: clear the filter first.",
    low: "The headings of this sheet stand under other rows, so its rows are not sorted, filtered or cleared of duplicates here.",
    sortTall: "Rows with a merged cell across them are not sorted: split it first.", sortLone: "A formula here reads another row by its place, among typed cells: sorted, it would be wrong. Give it a column of its own first.", sortFew: "Nothing to sort: it takes two rows or more under the header row.",
    groupTall: "Rows with a merged cell across them are not grouped: split it first.", groupFew: "It takes two rows or more under the header row to group them.", list: "A list needs one value at the least: write them with commas between them.",
    apart: "Drop them clear of where they stand, or above or below in the same columns.", one: "Several ranges are chosen: choose one to copy, move or fill it.", worked: "This column is worked out from the others: it is changed in its card.", cols: "Choose at least one column.", sign: "Type the sign the words are split at.",
    foot: "The total row stays the last row.", tieNone: "Choose rows under the headings to group them.", tieCross: "These would cut through a group that stands there: ungroup it first.", tieSame: "These are a group already.", tieDeep: "Groups stand seven deep at the most.", tieLeft: "The other columns are folded away: open a group first.", tieAll: "It holds every column that shows: show another one first.", tieMerged: "A merged cell stands half in it: split it first, or choose all of it.",
    tieBy: "The rows are grouped by a column: take that off first.", tieSort: "Rows grouped by hand keep their places: ungroup them first.", untie: "No group is chosen.", stands: "Something stands where the total would go: nothing was written over.", summed: "Its total stands there already.", oneRow: "Here a look goes on whole columns: a newer file could not keep that of one row.", rowLook: "A newer file keeps the look of a column, not of a row: choose columns, or the row of headings.", inHand: "This cell holds something: choose the figures, or the empty cell under or beside them.", noFigures: "No figures there: choose figures, or the empty cell under or beside them.", footTyped: "This is the total row: a figure typed here is no row of the data.",
    places: "This formula counts the columns as the source keeps them, not as they show now.", fileSays: "The file says {a} here; the app\u2019s own formula says the figure that shows.",
    lies: "This cell belongs to the answer of {a}. Change the formula there.", liesMove: "The answer of {a} lies over these columns: move them all together.", liesPut: "The answer of {a} lies over these columns: put the new one before or after them.", liesSort: "The answer of {a} lies over these rows, beside words typed there: give it columns of its own first.", copied: "The copies answer as the formula they come from does, the way it was written. \u201cWork it out anew\u201d in the panel for formulas changes them.", liesBy: "This column is the answer of {a} and stands in its own order: use SORT in the formula." }, TIDIES = {};
  function C() { return G.PORTAL.canvas; }
  function F() { return G.PORTAL.formula; }
  function TR() { return G.PORTAL.cells.rules; }                    // a table's rules (below): the one cleaner of a cell and of a table's values
  function see(k) { seen += k; }
  function whole(v, lo, hi) { v = Math.floor(+v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo; }
  // words of several lines as one line (step XH2): what is looked for, compared, put in order or said in a list reads a new line as a space; a cell without one costs a look and nothing more
  function flat(t) { return t.indexOf("\n") < 0 ? t : t.replace(/\s*\n\s*/g, " "); }
  function words(t) { t = String(t == null ? "" : t); return (t.indexOf("\r") < 0 ? t : t.replace(/\r\n?/g, "\n")).slice(0, C().LIMITS.long); }      // a new line in a cell is one mark, \n (step XH2)
  function isFm(v) { return typeof v !== "string" && typeof v.fm === "string"; }
  // what a cell can hold beyond its words, by the table's own keys (step TE1b): a formula, a look, a number format, borders, runs of
  // words, a role. Each is counted a column (`ct`) and a column of a band (`h`), in this order
  var KINDS = ["fm", "f", "nf", "bd", "runs", "r", "wide"], NK = KINDS.length;      // ("wide", step FN2: a formula that may fill several cells, told by its shape, PORTAL.formula.wide)
  function kinds(v) { return typeof v === "string" ? 0 : (typeof v.fm === "string" ? 1 : 0) | (v.f !== undefined ? 2 : 0) | (v.nf !== undefined ? 4 : 0) | (v.bd !== undefined ? 8 : 0) | (v.runs ? 16 : 0) | (v.r ? 32 : 0) | (typeof v.fm === "string" && F().fills(v) ? 64 : 0); }
  function tally(ct, hs, slot, b, by) { for (var i = 0; i < NK; i++) if (b & (1 << i)) { ct[i][slot] += by; hs[i] += by; } }
  function counts(m) { return KINDS.map(function () { return noughts(m); }); }
  function kept(q) { return kinds(q) ? q : q.t; }                      // a cell that holds no more than its words is its words alone
  // a cell as it is kept: its words alone, or an object where it holds more. A cell typed: "=" and something after it is a formula
  // (its words are its result, worked out when it shows). `w` what the cell wears and keeps when its words change (`wears`): its
  // look, its number format, its borders, its role
  function wears(v) { return typeof v !== "string" && kinds(v) & 46 ? v : undefined; }
  function dress(q, w) { if (w.f !== undefined) q.f = w.f; if (w.nf !== undefined) q.nf = w.nf; if (w.bd !== undefined) q.bd = w.bd; if (w.r) q.r = w.r; return q; }
  // what a column wears (step TE1c): a look, a number format or borders put on a whole column are held once, for the column (`wr`, by its own
  // number), never a cell each; a cell's own stands before it, and one that has none where its column has says so (0). `eff` what a
  // cell shows it wears, `clad` a cell that is to show `w` as it is kept beside its column's `W`
  var DRESS = ["f", "nf", "bd"], BARE = {}, MOST = 256;
  function wornBy(s, slot) { return (s.wr && s.wr[slot]) || BARE; }
  function eff(v, W) { var o = {}; DRESS.forEach(function (k) { var x = typeof v !== "string" && v[k] !== undefined ? v[k] : W[k]; if (x) o[k] = x; }); return o; }
  function same(a, b) { return a === b || (!!a && !!b && JSON.stringify(a) === JSON.stringify(b)); }
  function clad(v, w, W) {
    var y = typeof v === "string" ? { t: v } : Object.assign({}, v);
    DRESS.forEach(function (k) { if (same(w[k], W[k])) delete y[k]; else y[k] = w[k] === undefined ? 0 : w[k]; }); return kept(y);
  }
  // (step FN2) a formula typed from now on whose reading changed says so (`fa`: several cells where one value belongs are worked out one by one); one kept from before is worked out as it was. `of`: the cell
  // whose formula this is, said another way: it is what that one is
  function typed(t, w, s, of) {
    t = t == null ? "" : String(t);
    var fm = t.trim(), q; if (!/^=./.test(fm)) return plain(t, w);
    fm = F().home(fm, s ? s.own : undefined); if (s && s.ko) fm = toKept(s, fm); q = { t: "", fm: fm.slice(0, C().LIMITS.fm).replace(/\n/g, " ") }; if (w) dress(q, w); if (s && s.tr.length) q.g = s.tr.length; if (of ? of.fa : F().before(q.fm)) q.fa = 1; return q;
  }
  // what is typed as the cell (r, c) keeps it: a figure typed into a cell written as a per cent is so many per cent (the table's `tper`)
  function entry(s, r, c, t) { var nf = r < s.n && c < s.m ? eff(val(s, r, c), wornBy(s, s.co[c])).nf : null; return nf ? TR().tper(t, nf) : t; }
  function plain(t, w) { return w ? dress({ t: words(t) }, w) : words(t); }      // words carried as they are, never read as a formula
  // a formula filled or copied from another: the other's text and how far it went, shifted when it is asked
  function shifted(text, dr, dc, w, s, of) { if (s && s.ko && dc && /^\s*=./.test(text)) { text = F().shift(String(text).trim(), 0, dc); dc = 0; } var q = typed(text, w, s, of); if (isFm(q) && (dr || dc)) q.sh = [dr, dc]; return q; }
  // a cell read in: words alone stay a string; one that holds more is cleaned by the table's one cleaner (its merge is the sheet's, `mg`)
  function cellOf(c) {
    if (typeof c === "string") return words(c);
    if (!c || typeof c !== "object") return "";
    if (!(c.fm || c.f || c.nf || c.bd || c.runs || c.r)) return words(c.t);
    return kept(TR().cellOf(Object.assign({}, c, { t: c.t == null ? "" : String(c.t), cs: 1, rs: 1 }), ANYS));
  }
  function inches(v) { v = +v; return isFinite(v) && v > 0 ? Math.min(60, v) : 0; }
  function sizes(a, n) { var out = []; for (var i = 0; i < n; i++) out.push(Array.isArray(a) ? inches(a[i]) : 0); return out; }
  function heights(a, n) { var out = {}; if (a && typeof a === "object") Object.keys(a).forEach(function (k) { var v = inches(a[k]); if (v && +k >= 0 && +k < n && Math.floor(+k) === +k) out[+k] = v; }); return out; }
  function blanks(n) { var a = new Array(n); for (var i = 0; i < n; i++) a[i] = ""; return a; }
  function places(n) { var out = []; for (var i = 0; i < n; i++) out.push(i); return out; }
  function noughts(n) { var out = []; for (var i = 0; i < n; i++) out.push(0); return out; }
  function isSheet(o) { return !!o && typeof o === "object" && Array.isArray(o.bands) && Array.isArray(o.at) && Array.isArray(o.co); }
  // the sheet made: where each band begins, and how many rows that is
  function make(o) { var at = [], k = 0; for (var i = 0; i < o.bands.length; i++) { at.push(k); k += o.bands[i].n; } o.at = at; o.n = k; return o; }
  // the sheet an act gives: what the act changed, the rest shared
  function next(s, change) { var o = make(Object.assign({}, s, change)), d = DICE.get(s); if (d !== undefined) DICE.set(o, d); return o; }
  // a table or a record's sheet read in. One made before step TE1d (no mark `pc`) whose cells are written by a number format, or that holds a
  // table's values, is read once the new way by the table's own rule (`tmend`); a sheet in hand always reads that way, and says so where
  // it is handed on (`table`, `more`)
  // `most` ([rows, columns]; step FN2): what the place holds at the most, a page's table: an answer of several cells puts rows and columns in up to there
  function sheet(o, most) {
    if (isSheet(o)) return o;
    var s = readIn(o), T, M; if (!((o && o.pc === 1) || !(s.tv || holds(s, "nf")))) { T = table(s); delete T.pc; M = TR().tmend(T, ANYS); if (M !== T) s = readIn(M); }
    if (o && o.read) s.rd = 1;      // (step WB1b) another sheet's formulas read this one by its cells: the rows and columns put in, taken out and moved are noted whatever it holds (`trOf`, `reread`)
    if (o && o.low) s.low = Math.max(1, Math.floor(+o.low) || 1);      // (step WB1) a file's sheet whose headings do not stand in its first row: `whyLow`
    if (o && o.lead) s.lead = 1;      // (step DW1, F552) a data source's sheet whose first row is no row of headings (none, or further down): a formula reads its cells as the file does (`source`)
    if (o && o.tg) s.tg = String(o.tg);      // the language its workbook writes months and days in (step MN2), kept with the sheet (`more`)
    if (o && o.said) s.said = o.said;      // (step R-Read-3) the names as its file says them again on each page (`addNames`)
    if (o && o.all) s.all = 1;      // (step R-Twice) its reader has the title and total rows counted ("Count them"): a row that adds up others is a row like any other (`addsUp`)
    if (Array.isArray(most)) s.most = most; if (o && o.own) s.own = String(o.own); return pressed0(s);      // whose it is first (step FS2), then its filters pressed once, as they were kept (step TE2c)
  }
  function pressed0(s) { return s.tv && s.tv.fl ? marked(s) : s; }
  function readIn(o) {
    o = o && typeof o === "object" ? o : {};
    var R = Array.isArray(o.rows) ? o.rows : [], n = Math.max(1, R.length), m = 1, bands = [], i, j, k, from = null;
    // `at` (a sheet kept as its words and short lists, `more`): the sheet's row each row of words stands on; the rows between are empty
    if (Array.isArray(o.at) && o.at.length === R.length && R.length) {
      n = Math.max(whole(o.n, 1, ANY), whole(o.at[R.length - 1], 0, ANY) + 1); from = new Int32Array(n).fill(-1);
      for (i = 0; i < R.length; i++) { k = whole(o.at[i], 0, n - 1); if (from[k] < 0) from[k] = i; }
    }
    for (i = 0; i < R.length; i++) if (Array.isArray(R[i])) m = Math.max(m, R[i].length);
    if (o.m !== undefined) m = Math.max(m, whole(o.m, 1, ANY));      // a record's sheet: as many columns as it had (step TE1c), as its rows (`n`)
    var ct = counts(m), spans = [], plain1 = o.plain === 1 && n > 0 ? plainly(R, from, n, m, bands) : false;      // (step TE2d) `plain`: the rows are words alone, a record's: they are read when they are asked
    for (i = 0; i < n && !plain1; i += BAND) {
      var len = Math.min(BAND, n - i), c = [], h = null;
      for (j = 0; j < m; j++) {
        var arr = null;
        for (k = 0; k < len; k++) {
          var row = from ? (from[i + k] < 0 ? null : R[from[i + k]]) : R[i + k], q = Array.isArray(row) && j < row.length ? row[j] : "", v = cellOf(q);
          if (q && (q.cs > 1 || q.rs > 1)) spans.push([i + k, j, q.rs, q.cs]);
          if (v === "") continue;
          if (!arr) arr = blanks(len); arr[k] = v; if (typeof v !== "string") { h = h || []; tally(ct, h[j] || (h[j] = noughts(NK)), j, kinds(v), 1); }
        }
        if (arr) c[j] = arr;
      }
      bands.push(h ? { n: len, c: c, h: h } : { n: len, c: c }); see(len * m);
    }
    // what was kept as short lists: each put on its cell (the cell's words are a formula's result as last worked out)
    var poke = function (r, j, fn) {
      r = Math.floor(+r); j = Math.floor(+j); if (!(r >= 0 && r < n && j >= 0 && j < m)) return;
      var b = bands[Math.floor(r / BAND)], a = b.c[j] || (b.c[j] = blanks(b.n)), at = r - Math.floor(r / BAND) * BAND, was = a[at], to = kept(fn(typeof was === "string" ? { t: was } : Object.assign({}, was))), hs; see(1);
      a[at] = to; if (kinds(was) === kinds(to)) return;
      if (!b.h) b.h = []; hs = b.h[j] || (b.h[j] = noughts(NK)); tally(ct, hs, j, kinds(was), -1); tally(ct, hs, j, kinds(to), 1);
    };
    (Array.isArray(o.fm) ? o.fm : []).forEach(function (q) { if (!Array.isArray(q) || typeof q[2] !== "string" || !/^=./.test(q[2].trim())) return; poke(q[0], q[1], function (x) { var y = typed(q[2], x, null, x); y.t = x.t; if (q[3] === 1) y.ff = 1; return y; }); });
    (Array.isArray(o.fa) ? o.fa : []).forEach(function (q) { if (Array.isArray(q)) poke(q[0], q[1], function (x) { if (typeof x.fm === "string" && !x.ff) x.fa = 1; return x; }); });
    // (step FN2) the cells an answer lies over hold nothing of their own: the words they were kept with go to its formula (`ol`), which shows them where it cannot be worked out
    (Array.isArray(o.ov) ? o.ov : []).forEach(function (q) {
      if (!Array.isArray(q)) return; var r0 = whole(q[0], 0, n - 1), c0 = whole(q[1], 0, m - 1), h = Math.min(whole(q[2], 1, ANY), n - r0), w = Math.min(whole(q[3], 1, ANY), m - c0), ol = [], r, c, b, a, v, k; b = bands[Math.floor(r0 / BAND)]; a = b.c[c0]; v = a && a[r0 % BAND]; if (!v || typeof v.fm !== "string" || v.ff) return;
      for (r = 0; r < h; r++) { k = Math.floor((r0 + r) / BAND); ol.push([]); for (c = 0; c < w; c++) { b = bands[k]; a = b.c[c0 + c]; var x = a ? a[r0 + r - k * BAND] : ""; ol[r].push(typeof x === "string" ? x : x.t); if ((r || c) && x !== "") a[r0 + r - k * BAND] = typeof x === "string" ? "" : typeof x.fm === "string" ? x : kept(Object.assign({}, x, { t: "" })); } } see(h * w); v.ol = ol;
    });
    // what whole columns wear, [column, { f?, nf?, bd? }] (step TE1c); in the lists after it 0 is a cell that has none where its column has
    var wr = null;
    (Array.isArray(o.wr) ? o.wr : []).forEach(function (q) { var c = Array.isArray(q) ? Math.floor(+q[0]) : -1, w = c >= 0 && c < m ? eff(TR().cellOf(Object.assign({}, q[1], { t: "" }), ANYS), BARE) : BARE; if (Object.keys(w).length) (wr = wr || {})[c] = w; });
    ["f", "nf", "bd", "runs", "r"].forEach(function (k) {
      (Array.isArray(o[k]) ? o[k] : []).forEach(function (q) {
        if (Array.isArray(q) && q[2] === 0 && wr && wr[q[1]] && wr[q[1]][k]) { poke(q[0], q[1], function (x) { x[k] = 0; return x; }); return; }
        if (!Array.isArray(q) || !q[2]) return;
        poke(q[0], q[1], function (x) { var y = { t: x.t }; y[k] = q[2]; y = TR().cellOf(y)[k]; if (y !== undefined && !(k === "runs" && isFm(x))) x[k] = y; return x; });
      });
    });
    // the merges, as the table's own cleaner has them, and what lies under one emptied
    var mg = laid(spans.concat(Array.isArray(o.mg) ? o.mg.filter(Array.isArray) : []), n, m);
    mg.forEach(function (q) { for (var c = q[1]; c < q[1] + q[3]; c++) for (var k = Math.floor(q[0] / BAND); k < bands.length && k * BAND < q[0] + q[2]; k++) {
      var b = bands[k], a = b.c[c], x = Math.max(0, q[0] - k * BAND), y = Math.min(b.n, q[0] + q[2] - k * BAND); if (!a) continue; see(y - x);
      for (; x < y; x++) if (a[x] !== "" && (c !== q[1] || k * BAND + x !== q[0])) { if (kinds(a[x])) tally(ct, b.h[c], c, kinds(a[x]), -1); a[x] = ""; }
    } });
    if (plain1 && !mg.length) SRC.set(bands, plain1);
    // the table's own values: as a table has them, or as a record keeps them (`tb`, and the hidden rows `hr` a list of their own)
    var tb = o.tb && typeof o.tb === "object" ? Object.assign({}, o.tb, { hr: o.hr }) : o, tv = null, hr = null;
    if (TKEYS.some(function (k) { return tb[k] !== undefined; })) {
      tv = TR().tkeys(Object.assign({}, tb, { cw: null, rh: null }), {}, n, m, ANYS);      // its columns stand on the slots 0..m-1 here, so a place is the column's own number
      if (tv.hr) { hr = { l: tv.hr, g: 0 }; delete tv.hr; } if (!Object.keys(tv).length) tv = null;
    }
    var to = make({ m: m, bands: bands, co: places(m), free: m, cw: sizes(o.cw, m), rh: heights(o.rh, n), ct: ct, mg: mg.length ? { l: mg, g: 0 } : null, hr: hr, tv: tv, wr: wr, tr: [] }); if (o.tb && o.tb.og && typeof tieRead === "function") to = tieRead(to, o.tb.og); return to;
  }
  // merges [row, column, rows, columns] in reading order as the table's cleaner reads them: cut at the edge; one that would lie over an
  // earlier one is none, nor one that starts under one. Counted by the columns it reaches across, never by its cells
  function laid(list, n, m) {
    if (!list.length) return [];
    var down = new Float64Array(m).fill(-1), out = [];
    list = list.map(function (q) { var x = TR().cellOf({ t: "", rs: q[2], cs: q[3] }, ANYS); return [q[0], q[1], x.rs || 1, x.cs || 1]; })
      .filter(function (q) { return q[0] >= 0 && q[0] < n && q[1] >= 0 && q[1] < m && q[0] % 1 === 0 && q[1] % 1 === 0; }).sort(inOrder);
    list.forEach(function (q) {
      var rs = Math.min(q[2], n - q[0]), cs = Math.min(q[3], m - q[1]), c; if (rs < 2 && cs < 2) return; see(cs);
      for (c = q[1]; c < q[1] + cs; c++) if (down[c] >= q[0]) return;
      for (c = q[1]; c < q[1] + cs; c++) down[c] = q[0] + rs - 1;
      out.push([q[0], q[1], rs, cs]);
    });
    return out;
  }
  function inOrder(a, b) { return a[0] - b[0] || a[1] - b[1]; }
  // what a sheet holds beyond its words, as short lists (step DA4a3: what is kept with a record's words, never an object a cell): of the
  // rows r0..r1 (all of them when left out), each [row, column, value] (a formula's text, and 1 after it where a file worked it out);
  // since step TE1b the number formats, borders, runs and roles, the merges that start in those rows and the hidden rows among them,
  // each only where there is one, and with the sheet's first row its table's values (`tb`: their columns by place)
  // since step TE1c what whole columns wear, with the first row (`wr`: [column, { f?, nf?, bd? }]). `word`: how the words are tidied as they are
  // kept (spaces made one ...): the runs are cut to spell them still, and the words a filter, a group and a list name are tidied alike
  function more(s, r0, r1, word) {
    var out = { fm: [], f: [] }, a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), r = a, c, i;
    var add = function (k, x) { (out[k] || (out[k] = [])).push(x); };
    while (r <= b) {
      var k = bandOf(s, r), band = s.bands[k], o = r - s.at[k], len = Math.min(band.n - o, b - r + 1);
      if (band.h) for (c = 0; c < s.m; c++) {
        var slot = s.co[c], arr = band.h[slot] && band.h[slot].some(Boolean) ? band.c[slot] : null; if (!arr) continue; see(len);
        for (i = 0; i < len; i++) {
          var v = arr[o + i]; if (typeof v === "string") continue;
          if (typeof v.fm === "string") { out.fm.push(v.ff ? [r + i, c, fmSeen(s, v), 1] : [r + i, c, fmSeen(s, v)]); if (v.fa) add("fa", [r + i, c]); }
          for (var j = 1; j < NK; j++) { var x = v[KINDS[j]]; if (x !== undefined && (x !== 0 || DRESS.indexOf(KINDS[j]) >= 0)) add(KINDS[j], [r + i, c, word && KINDS[j] === "runs" ? spelled(x, word(v.t)) : x]); }
        }
      }
      r += len;
    }
    lying(s, [a, b]).forEach(function (q) { if (q[0] >= a && q[0] <= b) add("ov", q); });
    merges(s).forEach(function (q) { if (q[0] >= a && q[0] <= b && q[2] * q[3] > 1) add("mg", q.slice(0, 4)); });
    var tb = values(s); if (tb.hr) tb.hr.forEach(function (x) { if (x >= a && x <= b) add("hr", x); });
    if (a === 0 && Object.keys(tb).some(function (k) { return k !== "hr"; })) { out.tb = Object.assign({}, tb); delete out.tb.hr; if (word) out.tb = named(out.tb, word); }
    if (a === 0 && s.og) { out.tb = out.tb || {}; out.tb.og = tieKeep(s); }
    if (a === 0) for (c = 0; c < s.m; c++) if (wornBy(s, s.co[c]) !== BARE) add("wr", [c, wornBy(s, s.co[c])]);
    if (a === 0 && s.tg) out.tg = s.tg;
    if (a === 0 && (s.tv || holds(s, "nf"))) out.pc = 1;              // its figures are read the new way (step TE1d)
    return out;
  }
  // runs of words whose spaces were tidied: each letter of `to` stays with the run it stood in
  function spelled(runs, to) {
    var src = "", own = [], out = [], p = 0, ws = /\s/; runs.forEach(function (r, i) { var t = String(r.t || ""); src += t; for (var k = 0; k < t.length; k++) own.push(i); });
    for (var j = 0; j < to.length; j++) {
      var gap = to.charAt(j) === " ", at; if (!gap) while (p < src.length && ws.test(src.charAt(p))) p++;
      at = own[Math.min(p, own.length - 1)]; p++; if (gap) while (p < src.length && ws.test(src.charAt(p))) p++;
      if (out.length && out[out.length - 1].i === at) out[out.length - 1].r.t += to.charAt(j); else out.push({ i: at, r: Object.assign({}, runs[at], { t: to.charAt(j) }) });
    }
    return out.map(function (x) { return x.r; });
  }
  function named(tb, word) {
    var say = function (l) { return l.map(word); };
    ["fl", "dv"].forEach(function (k) { if (tb[k]) tb[k] = tb[k].map(function (r) { return r.v ? Object.assign({}, r, { v: say(r.v) }) : r; }); });
    if (tb.gb && tb.gb.shut) tb.gb = Object.assign({}, tb.gb, { shut: say(tb.gb.shut) }); return tb;
  }
  function blankBands(n) { var out = []; for (var i = 0; i < n; i += BAND) out.push({ n: Math.min(BAND, n - i), c: [] }); return out; }
  function blank(n, m) {
    n = whole(n, 1, ANY); m = whole(m, 1, ANY); see(Math.ceil(n / BAND) + m);
    return make({ m: m, bands: blankBands(n), co: places(m), free: m, cw: noughts(m), rh: {}, ct: counts(m), mg: null, hr: null, tv: null, wr: null, tr: [] });
  }

  // ---- what a sheet holds
  var lastS = null, lastK = 0;
  function bandOf(s, r) {
    var at = s.at, k = lastS === s ? lastK : 0;
    if (!(at[k] <= r && r < at[k] + s.bands[k].n)) { var lo = 0, hi = at.length - 1; while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (at[mid] <= r) lo = mid; else hi = mid - 1; } k = lo; }
    lastS = s; lastK = k; return k;
  }
  function val(s, r, c) { var k = bandOf(s, r), a = s.bands[k].c[s.co[c]]; return a ? a[r - s.at[k]] : ""; }
  // a kept formula as it reads on this sheet: shifted from where it was filled, then through every insert, delete and move since
  // it was written (worked out once a cell and a sheet's history, then remembered)
  var NOW = new WeakMap();
  // ---- the order a source is kept in and the order one looks at (step FM2, decision 10189; points F713, F714, F733). `s.co` is the order that shows; `s.ko`, only while another one is looked at, the order the
  // sheet is kept in. A formula is kept and worked out over the kept order alone, whatever counts places (INDEX(2:2,4), COLUMN, OFFSET, INDIRECT, a range that ends in a function) with it, so an order to look at
  // reaches no figure; what it reads as on the page (`fmSeen`) is said anew from it, and what is typed there is said in the kept order as it is put (`toKept`).
  //   seat(s) -> { shown: [the column that shows, of each kept one], kept: [the other way], out, back: the same as pieces (`went`) }
  var SEATS = new WeakMap();
  function runsTo(to) { var P = [], q = null; to.forEach(function (x, i) { var d = x < 0 ? null : x - i; if (q && q[2] === d) q[1] = i; else P.push(q = [i, i, d]); }); return P; }      // where each line goes (-1: nowhere), in pieces
  function whereTo(a, b) { var at = new Map(); b.forEach(function (x, i) { at.set(x, i); }); return a.map(function (x) { return at.has(x) ? at.get(x) : -1; }); }
  function seat(s) {
    var had = SEATS.get(s.co); if (had && had.ko === s.ko) return had; had = { ko: s.ko, shown: whereTo(s.ko, s.co), kept: whereTo(s.co, s.ko), of: new WeakMap() }; had.out = runsTo(had.shown); had.back = runsTo(had.kept); see(s.m); SEATS.set(s.co, had); return had;
  }
  function koOf(ko, co) { return ko && ko.some(function (x, i) { return x !== co[i]; }) ? ko : null; }
  function sayOnce(s, text, P, k) { var O = seat(s), q = O[k]; if (!q || q.t !== text || q.n !== s.n) q = O[k] = { t: text, n: s.n, to: F().viewed(text, P, s.n, s.m) }; return q.to; }      // (the very text again, as a fill puts it in every row, is said once)
  function toKept(s, text) { return s.ko ? sayOnce(s, text, seat(s).back, "mine") : text; }
  function fmSeen(s, v) { return s.ko ? sayOnce(s, fmOf(s, v), seat(s).out, "seen") : fmOf(s, v); }
  // a formula's words after one change of the sheet's rows and columns: `kcols` where its columns went in the kept order (an order to look at has none and changes nothing); `vs`, `vb` the pieces from the kept order
  // to the one that showed and back, for a change made among the columns as they showed. `look` with `kcols`: that order became the kept one
  function stepped(text, q) {
    var go = function (t) { return q.band ? F().slid(t, q.band, q.n, q.m) : F().carried(t, q.box, q.dr, q.dc, q.n, q.m); }, a, b;
    if (q.band || q.box) { if (!q.vs) return go(text); a = F().viewed(text, q.vs, q.n, q.m); b = go(a); return a === b ? text : F().viewed(b, q.vb, q.n, q.m); }
    // columns put in while another order shows: a range takes them in where they were put between two of its columns as it showed, as every range does, and nowhere else
    if (q.put) return F().viewed(text, q.kcols, q.n, q.m, function (c, lo, hi) { var i = q.put; return i.shown[c] === i.at - 1 && i.shown.slice(lo, hi + 1).indexOf(i.at) >= 0 ? places(i.n).map(function (j) { return i.k + j; }) : []; });
    if (!q.look && q.kcols && text.indexOf("HSTACK(") >= 0) return F().moved(text, q.rows, q.kcols, q.n, q.m).replace(/HSTACK\(((?:[^()"]+,)*#REF!(?:,[^()"]+)*)\)/g, function (m, l) { l = l.split(",").filter(function (x) { return x !== "#REF!"; }); return l.length > 1 ? "HSTACK(" + l.join(",") + ")" : l[0] || "#REF!"; });      // a range side by side less a column taken out whole
    return q.look ? (q.kcols ? F().viewed(text, q.kcols, q.n, q.m) : text) : F().moved(text, q.rows, q.kcols || q.cols, q.n, q.m);
  }
  var LASTS = new WeakMap();
  function lastTr(s) { var k = LASTS.get(s.tr); if (k === undefined) { for (k = s.tr.length; k && s.tr[k - 1].look && !s.tr[k - 1].kcols;) k--; LASTS.set(s.tr, k); } return k; }      // how many changes there were up to the last that a formula follows
  function fmOf(s, v) {
    var len = s.tr.length, g = v.g || 0, so = v.so || [], k = 0; if (!v.sh && g >= lastTr(s) && !v.so) return v.fm;
    var had = NOW.get(v), from = g, text, i;
    if (had && had.len <= len && (had.len <= g || s.tr[had.len - 1] === had.last)) { if (had.len === len && len >= g) return had.fm; text = had.fm; from = Math.max(g, had.len); if (had.len >= g) k = so.length; }
    if (text === undefined) text = v.sh ? F().shift(v.fm, v.sh[0], v.sh[1]) : v.fm;
    // a sort (`so`: [how many inserts, deletes and moves there were before it, its row before, its row after, the sheet's rows, columns]):
    // the references to its own row went with it, as a table's do
    for (i = from; ; i++) {
      while (k < so.length && so[k][0] <= i) { text = F().sorted(text, so[k][1], so[k][2], so[k][3], so[k][4]); k++; }
      if (i >= len) break; text = stepped(text, s.tr[i]);
    }
    NOW.set(v, { len: len, last: len ? s.tr[len - 1] : null, fm: text }); see(1);
    return text;
  }
  // (step WB1b) a formula of another sheet that reads this one by its cells ('#id'!B2), said anew for the rows and columns put in, taken out and moved here since
  // the sheet was read in: each such term goes through them as this sheet's own formulas do; `moved`: whether there were any
  function moved(s) { return s.tr.length > 0; }
  function apartOn(s, i, t) {      // an area that is several side by side by now (step FM2): each goes on through the changes after it by itself
    t = /^=HSTACK\((.+)\)$/.exec(t)[1].split(",").map(function (x) { x = "=" + x; for (var j = i; j < s.tr.length; j++) x = stepped(x, s.tr[j]).replace(/HSTACK\(|\)/g, ""); return x.slice(1); }); return t.some(function (x) { return x.indexOf("#REF!") >= 0; }) ? "#REF!" : "HSTACK(" + t.join(",") + ")";
  }
  function reread(s, text, id, was, now, out) {      // `out`: rows of the sheet as they stood that no address may read: one that does stays as it is written (step DW1)
    if (!s.tr.length) return text;
    return F().farAreas(text, id, function (area) { var t = "=" + area, i, q, R = out && out.length ? /^\$?[A-Z]*\$?(\d+)(?::\$?[A-Z]*\$?(\d+))?$/i.exec(area) : null; if (R && out.some(function (r) { return r + 1 >= +R[1] && r + 1 <= +(R[2] || R[1]); })) return false; for (i = 0; i < s.tr.length; i++) { q = s.tr[i];
      t = stepped(t, q); if (/\(/.test(t) && !/^=HSTACK\([^()]+\)$/.test(t)) t = "=#REF!"; if (/^=H/.test(t)) return apartOn(s, i + 1, t); }
      see(s.tr.length); return t.slice(1); }, was, now);
  }
  function rows(s) { return s.n; }
  function cols(s) { return s.m; }
  // the table's cell, its keys in the order the table's cleaner gives them; what it holds is read, never changed (acts share it)
  // ---- a figure written with its power of ten ("1e3", "2.5E-3"), in a column a file made figures (`way`): the reader of a file has it as that figure and the column writes it as one
  // (`figured`), so it is read as its plain digits by everything a sheet hands the cell to: a formula, a total, an order, a file (point F347, decision 10022). What is typed is kept as typed
  // (`raw`), and elsewhere such words are a figure under their own form alone (decision 9471 stands: `tnum` never reads them). Sixteen digits or more stay words, as `tnum` has them (F282)
  var POWER = /^[-+]?\d*\.?(\d+)[eE]([-+]?\d{1,3})$/;
  function powered(t) {
    var m, v, d; if (typeof t !== "string" || t.length > 26 || !/\d[eE]/.test(t) || !(m = POWER.exec(t = t.trim()))) return t; v = Number(t); d = Math.max(0, (t.indexOf(".") < 0 ? 0 : m[1].length) - +m[2]);
    if (!isFinite(v) || Math.abs(v) >= 1e21 || d > 12) return t; t = v.toFixed(d);
    return /^-?\d{16}/.test(t) ? t.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : t;      // sixteen digits or more with their thousands apart, so that `tnum` reads the figure and no account number (F282)
  }
  // whether a column is figures as it stands: a file's own (`way`), or what the page says of a column typed since by its words, the rule a file's column follows at the next Save
  // (`figuresOf`, as `averages`: a rule a data source, asked once a column of a sheet), so a cell reads the same before and after it (decision 10022)
  // While a column is asked, its page reads the words of its cells, a formula's answer among them, which may add up that very column: such a formula is worked out by a calculator of the asking
  // alone (`asks`, one a question, let go with it), in which the column is taken for the figures it may be. So no answer worked out before the column's own is known is ever kept, and the
  // sheet's calculator, which may be in the middle of a formula, is not asked anew (decision 10022). `y`: the answers kept; `mid`: those of the columns met on the way, while the first is asked
  var FIGS = {}, FIGC = new WeakMap();
  function figuresOf(whose, fn) { if (fn) FIGS["~" + whose] = fn; else delete FIGS["~" + whose]; }
  function waysSaid(whose) { return !!FIGS["~" + whose]; }      // whether such a rule is there: a source whose page was not opened yet has none of its page's (step R-Form-2)
  function wayCol(s, c) {
    s = TWIN.get(s) || s; if (s.way && s.way[s.co[c]]) return true; var fn = s.own ? FIGS["~" + s.own] : null, B, y; if (!fn) return false;
    B = FIGC.get(s); if (!B) FIGC.set(s, B = { y: {}, mid: {}, asks: [] }); if (B.y[c] !== undefined) return B.y[c]; if (B.mid[c] !== undefined) return B.mid[c];
    B.mid[c] = true; B.asks.push(null); try { B.mid[c] = y = !!fn(s, c); } finally { B.asks.pop(); if (!B.asks.length) B.mid = {}; }
    if (!B.asks.length) B.y[c] = y; return y;
  }
  function wayOf(s, r, c) { return r > 0 && wayCol(s, c); }      // whether the cell stands under the heading of a column of figures
  function cell(s, r, c) {
    var w = s.mg ? under(s, r, c) : null; if (w && (w[0] !== r || w[1] !== c)) return { t: "" };      // under a merged cell: nothing
    var v = val(s, r, c), q = { t: typeof v === "string" ? v : v.t }, o = typeof v !== "string", d = o || s.wr ? eff(v, wornBy(s, s.co[c])) : BARE;
    if (o && v.runs) q.runs = v.runs; if (o && v.r) q.r = v.r; if (w && w[3] > 1) q.cs = w[3]; if (w && w[2] > 1) q.rs = w[2];
    if (d.f) q.f = d.f; if (d.nf) q.nf = d.nf; if (o && typeof v.fm === "string") { q.fm = fmSeen(s, v); if (v.ff) q.ff = 1; if (v.fa) q.fa = 1; if (v.ol) q.ol = v.ol; } if (d.bd) q.bd = d.bd;
    if ((s.way || s.own) && r > 0 && q.fm === undefined && !q.runs && typeof q.t === "string" && /\d[eE]/.test(q.t) && !(q.nf && q.nf.k === "text") && wayOf(s, r, c)) q.t = powered(q.t);
    return q;
  }
  function raw(s, r, c) { var v = val(s, r, c); return typeof v === "string" ? v : typeof v.fm === "string" ? F().spoken(fmSeen(s, v), s.own) : v.t; }
  function look(s, r, c) { var w = s.mg ? under(s, r, c) : null; return w && (w[0] !== r || w[1] !== c) ? null : eff(val(s, r, c), wornBy(s, s.co[c])).f || null; }
  function width(s, c) { return s.cw[c] || 0; }
  function height(s, r) { return s.rh[r] || (r && s.ra) || 0; }      // `ra`: one height of every row under the headings (step OE1)
  function heightsOf(s) { return Object.keys(s.rh).map(function (k) { return [+k, s.rh[k]]; }).sort(function (a, b) { return a[0] - b[0]; }); }
  // whether the sheet (`at.c`: that column; `at.r`: the band of rows that row stands in; both: that column of that band) holds a kind of
  // what a cell can carry (`k`: one of KINDS, or "mg" a merge), by the counts, never by a walk of its cells
  function holds(s, k, at) {
    var c = at && at.c != null ? at.c : null, b = at && at.r != null ? bandOf(s, at.r) : -1, i = KINDS.indexOf(k), j;
    if (k === "mg") return merges(s).some(function (q) { return (c == null || (c >= q[1] && c < q[1] + q[3])) && (b < 0 || (q[0] < s.at[b] + s.bands[b].n && q[0] + q[2] > s.at[b])); });
    if (i < 0) return false;
    var h = b < 0 ? null : s.bands[b].h || [], one = function (slot) { return !!wornBy(s, slot)[k] || (h ? !!h[slot] && h[slot][i] > 0 : s.ct[i][slot] > 0); };
    if (c != null) return one(s.co[c]);
    for (j = 0; j < s.m; j++) if (one(s.co[j])) return true;
    return false;
  }
  function has(s, c) { return holds(s, "fm", { c: c }); }
  function colId(s, c) { return s.co[c]; }
  function rich(s) {
    var j; if (s.tv || s.hr || s.wr || s.og || merges(s).length || KINDS.some(function (k) { return holds(s, k); })) return true;
    for (j = 0; j < s.m; j++) if (s.cw[j] > 0) return true;
    for (var k in s.rh) if (Object.prototype.hasOwnProperty.call(s.rh, k)) return true;
    return false;
  }
  // ---- what names a line by its place (step TE1b): a merge (its rows and its columns) and a hidden row are kept as they stood when they
  // were set (`l`, `g`: how many inserts, deletes and moves there were then) and are read through every one since when asked, as a
  // formula's references are; worked out once a kept list and a sheet's history, then remembered. No act rewrites a list
  var WENT = new WeakMap();
  function through(s, held, go) {
    var len = s.tr.length, had = WENT.get(held), from = held.g, l = held.l, i;
    if (had && had.len <= len && (had.len <= held.g || s.tr[had.len - 1] === had.last)) { if (had.len === len) return had; l = had.l; from = had.len; }
    for (i = from; i < len; i++) { l = go(l, s.tr[i]); see(l.length); }
    had = { len: len, last: len ? s.tr[len - 1] : null, l: l }; WENT.set(held, had); return had;
  }
  // the lines a..b after pieces: from the first to the last of them that is left (a line put in between them is theirs), null: none is
  function reach(P, a, b) {
    if (!P) return [a, b]; if (P.still) return F().stays(P, a, b); var lo = Infinity, hi = -1;
    P.forEach(function (p) { var x = Math.max(a, p[0]), y = Math.min(b, p[1]); if (p[2] === null || x > y) return; lo = Math.min(lo, x + p[2]); hi = Math.max(hi, y + p[2]); });
    return hi < 0 ? null : [lo, hi];
  }
  function mergesGo(l, t) {
    var out = []; l.forEach(function (q) {
      // an order to look at that takes the columns of a merged cell apart, or another one to its front (step FF2): its word stands in its own column, over its rows, and where all of them were is kept beside it (a fifth value), so
      // that the columns put back make it whole again. Never a cell over a column that is none of its own
      if (t.cols && (q[4] || (t.look && q[3] > 1))) {
        var K = (q[4] || places(q[3]).map(function (j) { return q[1] + j; })).map(function (c) { return went(t.cols, c); }).filter(function (c) { return c >= 0; }), y = reach(t.rows, q[0], q[0] + q[2] - 1); if (!y || !K.length) return;
        out.push(K.every(function (c, j) { return c === K[0] + j; }) ? [y[0], K[0], y[1] - y[0] + 1, K.length] : [y[0], K[0], y[1] - y[0] + 1, 1, K]); return;
      }
      var a = reach(t.rows, q[0], q[0] + q[2] - 1), b = reach(t.cols, q[1], q[1] + q[3] - 1); if (a && b && (a[1] > a[0] || b[1] > b[0])) out.push([a[0], b[0], a[1] - a[0] + 1, b[1] - b[0] + 1].concat(q[4] ? [q[4]] : [])); });
    return out.sort(inOrder);
  }
  function hiddenGo(l, t) { return t.rows ? l.map(function (r) { return went(t.rows, r); }).filter(function (r) { return r >= 0; }).sort(function (a, b) { return a - b; }) : l; }
  // the merges, each [row, column, rows, columns], in reading order; and the one that starts at a cell
  function merges(s) { return s.mg ? through(s, s.mg, mergesGo).l : []; }
  // the merge a cell belongs to, its own or one it lies under; null: none. Found by the columns the merges reach across, each a list
  // from the top down, made once a kept list and a sheet's history
  function under(s, r, c) {
    var x = through(s, s.mg, mergesGo), L, lo, hi, mid;
    if (!x.by) { x.by = new Map(); x.l.forEach(function (q) { see(q[3]); for (var j = q[1]; j < q[1] + q[3]; j++) { L = x.by.get(j); if (L) L.push(q); else x.by.set(j, [q]); } }); }
    L = x.by.get(c); if (!L) return null; lo = 0; hi = L.length - 1;
    while (lo < hi) { mid = (lo + hi + 1) >> 1; if (L[mid][0] <= r) lo = mid; else hi = mid - 1; }
    return L[lo][0] <= r && r < L[lo][0] + L[lo][2] ? L[lo] : null;
  }
  // ---- the table's own values on a sheet (step TE1b): held as the table's cleaner gives them, but what names a column (colour by value and
  // the column a small line starts from, filters, lists and ticks, the grouping, hidden columns) by the column's own number (`colId`),
  // so a column put in, taken out or moved rewrites none. `placed` gives them with their columns by place, a column gone left out;
  // `values` the same through the one cleaner, as a table of this size holds them ({} none)
  var TKEYS = ["head", "band", "total", "fcol", "lcol", "bcol", "st", "fit", "cpad", "cv", "fr", "fl", "fzr", "fzc", "fd", "hr", "hc", "gb", "dv", "kd", "ln"];
  function placed(s) {
    var o = Object.assign({}, s.tv), at = {}, j; for (j = 0; j < s.m; j++) at[s.co[j]] = j;
    var by = function (q) { if (at[q.c] === undefined) return null; var x = Object.assign({}, q, { c: at[q.c] }); if (x.f !== undefined) { if (at[x.f] === undefined) delete x.f; else x.f = at[x.f]; } return x; };
    ["cv", "fl", "dv", "kd"].forEach(function (k) { if (o[k]) o[k] = o[k].map(by); });
    if (o.gb) o.gb = by(o.gb);
    if (o.hc) o.hc = o.hc.map(function (c) { return at[c]; }).filter(function (c) { return c !== undefined; });
    if (s.hr) o.hr = through(s, s.hr, hiddenGo).l;
    return o;
  }
  var VALS = new WeakMap();
  function values(s) {
    var key = s.tv || s.hr, had = key ? VALS.get(key) : null; if (!key) return {};
    if (!had || had.co !== s.co || had.tr !== s.tr || had.n !== s.n || had.hr !== s.hr) { had = { co: s.co, tr: s.tr, n: s.n, hr: s.hr, v: TR().tkeys(placed(s), {}, s.n, s.m, ANYS) }; VALS.set(key, had); }
    return had.v;
  }
  // the formulas of a sheet, worked out by the one engine when a cell is asked: one calculator a sheet's value, carried on to the
  // sheet an act gives (told which cells changed), so what an act did not reach is not worked out again
  var CALC = new WeakMap();
  // ---- an answer that fills several cells (step FN2; the rules: docs/briefs/FN2-rules.md; worked out and laid by the one engine, PORTAL.formula.live)
  // where the formulas stand that may fill cells: [[row, column]], none in a column of one's own, which has one answer a row. A band's column is looked through once, its places kept with the very list, so a
  // cell typed reads one band again; the very same list as before while none of them changed
  var FILLED = new WeakMap(), WIDES = new WeakMap(), ASSHOWN = new WeakMap(), TWIN = new WeakMap(), FILLS = null;
  function fillsOf(s) {
    var out = FILLED.get(s), P = [], W = s.ct[6], k, c, i, slot, h, a, l; if (out) return out; out = []; if (!W.some(Boolean)) { FILLED.set(s, out); return out; }
    for (c = 0; c < s.m; c++) {
      slot = s.co[c]; if (!W[slot] || (s.mk && s.mk[slot]) || (s.lk && s.mo && s.mo[slot])) continue;
      for (k = 0; k < s.bands.length; k++) {
        h = s.bands[k].h && s.bands[k].h[slot]; see(1); if (!h || !h[6]) continue; a = s.bands[k].c[slot]; l = WIDES.get(a); if (!l) { l = []; see(a.length); for (i = 0; i < a.length; i++) if (typeof a[i] !== "string" && F().fills(a[i])) l.push(i); WIDES.set(a, l); }
        if (l.length) P.push(a, s.at[k], c); for (i = 0; i < l.length; i++) out.push([s.at[k] + l[i], c]);
      }
    }
    if (FILLS && FILLS.P.length === P.length && FILLS.P.every(function (x, j) { return x === P[j]; })) out = FILLS.l; else FILLS = { P: P, l: out }; FILLED.set(s, out); return out;
  }
  function lies(s, r, c) { return fillsOf(s).length ? calc(s).over(r, c) : null; }
  // the cells one answer fills, its first cell with them, asked of any of them: { r0, r1, c0, c1 }; null where none lies (step FN2)
  function spill(s, r, c) { var q = lying(s, [r, r], [c, c]).filter(function (y) { return r >= y[0] && r < y[0] + y[2] && c >= y[1] && c < y[1] + y[3]; })[0]; return q ? { r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 } : null; }
  function lying(s, near, cols) { return fillsOf(s).length ? calc(s).lying(near, cols) : []; }
  // the sheet as it shows: the words of every answer in the cells it lies over, for whatever reads a column, a row or the whole sheet (its facts, its totals, a Save, a search). It is made a band's column at a
  // time, as that is asked, and kept while no answer is worked out anew; nothing is written on it, and its formulas are the sheet's own
  function shown(s) {
    if (TWIN.has(s) || typeof reading !== "function" || !fillsOf(s).length) return s; var K = calc(s), mark = K.mark(), had = ASSHOWN.get(s), at = {}, P, to; if (had && had.said === mark) return had.to; s.co.forEach(function (slot, c) { at[slot] = c; });
    P = reading(places(s.free), function (c, slot) {
      var was = c.was[slot], j = at[slot], z = c.from + c.many, L = j === undefined ? [] : K.lying([c.from, z - 1], [j, j]).filter(function (q) { return q[1] <= j && q[1] + q[3] > j && q[0] < z && q[0] + q[2] > c.from; }), out; if (!L.length) return was; out = was ? was.slice() : blanks(c.many); see(c.many);
      L.forEach(function (q) { for (var r = Math.max(q[0], c.from), y, v; r < Math.min(q[0] + q[2], z); r++) { if (r === q[0] && j === q[1]) continue; y = K.over(r, j); v = out[r - c.from]; if (y) out[r - c.from] = typeof v === "string" ? y.t : Object.assign({}, v, { t: y.t }); } }); return out;
    });
    to = next(s, { bands: bandsOf0(s, P, s.free) }); TWIN.set(to, s); ASSHOWN.set(s, { mark: mark, to: to }); return to;
  }
  // the first cell that holds something among rows r0..r1 of the columns c0..c1, their own first cell aside: [row, column, its words], null where there is none
  // `at`: the column that shows of each of them, where they are counted in the kept order
  function takenIn(s, r0, r1, c0, c1, at) {
    var best = null, j, c, k, a, r, z, v; for (j = c0; j <= c1; j++) for (c = at ? at[j] : j, k = bandOf(s, r0); k < s.bands.length && s.at[k] <= (best ? best[0] : r1); k++) {
      a = s.bands[k].c[s.co[c]]; if (!a) continue; z = Math.min(r1, s.at[k] + s.bands[k].n - 1); for (r = Math.max(r0, s.at[k]); r <= z; r++) { v = a[r - s.at[k]]; if (v === "" || (r === r0 && j === c0) || (typeof v !== "string" && v.t === "" && typeof v.fm !== "string")) continue; if (!best || r < best[0]) best = [r, j, typeof v === "string" ? v : v.fm && !v.ff ? raw(s, r, c) : v.t]; break; } see(z - r0 + 1);
    } return best;
  }
  function source(s) {
    var O = s.ko ? seat(s) : null, shown1 = O && O.shown;      // (step FM2) the columns stand here as the sheet is kept, whatever order one looks at
    var inKept = function (l, one) { if (!O) return l; var x = O.of.get(l); if (!x) O.of.set(l, x = [].concat.apply([], l.map(one))); return x; };
    return { fills: function () { return inKept(fillsOf(s), function (p) { return [[p[0], O.kept[p[1]]]]; }); }, merged: function () { return inKept(merges(s), function (q) { return places(q[3]).map(function (j) { return [q[0], O.kept[q[1] + j], q[2], 1]; }); }); }, taken: function (r0, r1, c0, c1) { return takenIn(s, r0, r1, c0, c1, shown1); }, n: s.n, m: s.m, days: 1, own: s.own, tg: s.tg, of: s, dice: function () { var d = DICE.get(s); return d === undefined ? null : d; }, quiet: s.mk || (s.lk && s.mo) ? function (c) { var x = (s.ko || s.co)[c]; return !!((s.mk && s.mk[x]) || (s.lk && s.mo && s.mo[x])); } : null, body: function () { return body(s, s.own && !s.lead ? 1 : 0); }, left: function (r) { return leftOut(s, r); }, passes: s.own && typeof addsUp === "function" ? function (r, c0) { return r > 0 && r === footRow(s) && footOver(s, r, shown1 ? shown1[c0] : c0, s.n, c0) ? (ADDS.get(s) || addsUp(s)).has : null; } : null, pair: s.own && s.n > 2 ? function (r, c0) { if (r !== s.n - 1) return null; var q = divAt(s, r, shown1 ? shown1[c0] : c0); return !q ? null : O ? [O.kept[q.a], O.kept[q.b]] : [q.a, q.b]; } : null, alike: function (was) { return showAlike(s, was.of); }, at: function (r, c0) {
      var c = shown1 ? shown1[c0] : c0, v = val(s, r, c), W = s.wr ? wornBy(s, s.co[c]).nf : null, o = typeof v !== "string", y = null, over1;
      if (v === "" && r && s.lk && s.mo && (over1 = whyless(s, r, c))) return over1;
      if (o && r === s.n - 1 && s.own && typeof v.fm === "string" && (over1 = footOver(s, r, c, s.n, c0))) y = Object.assign({}, v, { fm: over1, sh: undefined, g: undefined, so: undefined });      // the total row adds up the rows that show (step OE1)
      else if (o && typeof v.fm === "string" && (v.so || (v.g || 0) < lastTr(s))) y = Object.assign({}, v, { fm: fmOf(s, v), sh: undefined });      // a filled formula (`sh`) is read by the engine as it stands; one written before an insert, a delete, a move or a sort as its text now reads
      if (o && r && s.mk && s.mk[s.co[c]] && typeof (y || v).fm === "string" && (over1 = guarded((y || v).fm)) !== (y || v).fm) y = Object.assign({}, y || v, { fm: over1 });      // a column of one's own gives none where a figure of its row is empty (step OE1c)
      if (W && /^(date|pct|text|dur|frac|sci)$/.test(W.k) && !(o && v.nf !== undefined)) { y = y || Object.assign({}, o ? v : { t: v }); y.nf = W; }      // its column's format, where it says how a cell is read
      if ((s.way || s.own) && !y && r > 0 && /\d[eE]/.test(o ? String(v.t) : v) && wayOf(s, r, c)) { if (!o) return powered(v); if (typeof v.fm !== "string" && !v.runs && !(v.nf && v.nf.k === "text") && (over1 = powered(v.t)) !== v.t) y = Object.assign({}, v, { t: over1 }); }      // a figure with its power of ten, as its plain digits (point F347)
      return y || v;
    } };
  }
  // the total row's own sum of its column, said of the rows that show (step OE1; the coordinator, 24 December 2026: "it adds up the rows that show, in both"): what stands in it says
  // SUM or SUBTOTAL, by which was put on first, the total or a filter, and it adds up the same. `n`: how many rows the sheet has it is asked for. "": no such formula, it is worked out as it stands
  var OVERS = { SUM: 9, AVERAGE: 1, COUNT: 2, COUNTA: 3, MAX: 4, MIN: 5 };
  function footOver(s, r, c, n, k0) {
    var two = divAt(s, r, c), K; if (two) { K = k0 === undefined || !s.ko ? null : seat(s).kept; return values(s).total ? divSay({ a: K ? K[two.a] : two.a, b: K ? K[two.b] : two.b, n: two.n, m: two.m }, n - 2) : ""; }      // `k0`: the column's place in the kept order, where the sum is worked out there
    if (!values(s).total) return ""; var v = val(s, r, c), a = F().colAZ(c), q = isFm(v) && /^=\s*([A-Z]+)\s*\(\s*(?:(\d+)\s*,\s*)?([A-Z]{1,3})([12]):([A-Z]{1,3})(\d+)\s*\)\s*$/.exec(fmSeen(s, v).replace(/\$/g, "").toUpperCase()); if (!q || q[3] !== a || q[5] !== a || +q[6] !== r) return "";
    a = k0 === undefined ? a : F().colAZ(k0); var k = q[1] === "SUBTOTAL" ? q[2] : q[2] ? 0 : OVERS[q[1]]; return k ? "=SUBTOTAL(" + k + "," + a + "2:" + a + (n - 1) + ")" : "";
  }
  // whether a row stands out of sight, for SUBTOTAL (step FN1): 1 by a filter (its mark, step TE2c), 2 hidden by hand, 0 it shows
  var HANDS = new WeakMap(), AWAY = function () { return null; };      // `AWAY`: the folded runs of rows, where groups are made by hand (step GR1): out of sight as those hidden by hand are, so a file's own figure stays its figure
  function leftOut(s, r) {
    var V = values(s), k, H; if (V.fr && V.fl) { k = bandOf(s, r); if (s.bands[k].x && s.bands[k].x[r - s.at[k]]) return 1; } k = AWAY(s); if (k) { for (var lo = 0, hi = k.length, m; lo < hi;) { m = (lo + hi) >> 1; if (k[m][1] < r) lo = m + 1; else hi = m; } if (k[lo] && k[lo][0] <= r) return 2; } if (!V.hr) return 0;
    H = HANDS.get(V); if (!H) { H = new Set(tall0(s) ? [] : V.hr); HANDS.set(V, H); } return H.has(r) ? 2 : 0;
  }
  function showAlike(a, b) { see(a.bands.length); return a.bands.length === b.bands.length && same(values(a).hr, values(b).hr) && same(AWAY(a), AWAY(b)) && a.bands.every(function (x, k) { return x.x === b.bands[k].x; }) && (!a.own || typeof addsUp !== "function" || footRow(a) < 1 || (!addsLoose(a) && !addsLoose(b) && addsAlike(a, b))); }
  function calc(s) { s = TWIN.get(s) || s; if (s.own && typeof addsUp === "function" && footRow(s) > 0 && !ADDING.has(s) && !((FIGC.get(s) || {}).asks || []).length && addsLoose(s)) addsUp(s);      // (step R-Twice: which rows add up the others is known before the Total row asks it, never found out in the middle of working it out)
    return s.ko ? asked(s, worker(s)) : worker(s); }
  // (step FM2) the calculator of a sheet looked at in another order, asked by the columns that show: it works in the kept order, and every place it names is said in the order that shows
  var ASKED = new WeakMap();
  function asked(s, K) {
    var had = ASKED.get(s), O = seat(s), at = O.shown, to = O.kept; if (had && had.K === K) return had.by;
    var err = function (v) { var q = v && v.e && v.q; if (!q || !/^(cell|merge|lies|hash)$/.test(q[0])) return v; q = q.slice(); q[2] = at[q[2]] === undefined ? q[2] : at[q[2]]; if (q[0] === "lies") q[4] = at[q[4]]; return Object.assign({}, v, { q: q }); };
    var out = function (x) { var v = x && err(x.v), no = x && err(x.no); return !x || (v === x.v && no === x.no) ? x : Object.assign({}, x, { v: v }, no ? { no: no } : null); };
    var by = {
      at: function (r, c) { return out(K.at(r, to[c])); }, over: function (r, c) { var x = K.over(r, to[c]); return x && Object.assign({}, x, { at: [x.at[0], at[x.at[1]]] }); },
      lying: function (near, cols) {      // an answer whose columns stand beside each other as they show is one, else each of its columns by itself
        var L = []; K.lying(near).forEach(function (q) { var c = at[q[1]], j; for (j = 1; j < q[3] && at[q[1] + j] === c + j;) j++; if (j >= q[3]) L.push([q[0], c, q[2], q[3]]); else for (j = 0; j < q[3]; j++) L.push([q[0], at[q[1] + j], q[2], 1]); });
        return cols ? L.filter(function (q) { return q[1] <= cols[1] && q[1] + q[3] > cols[0]; }) : L;
      },
      mark: K.mark, size: K.size, turn: function (c) { return K.turn(to[c]); }, named: function () { return K.named().map(function (x) { return { c: at[x.c], to: x.to }; }); },
      read: function (r0, r1, c0, c1) { var g = [], c; for (c = c0; c <= c1; c++) K.read(r0, r1, c < s.m ? to[c] : c, c < s.m ? to[c] : c).forEach(function (l, i) { (g[i] = g[i] || []).push(l[0]); }); return g; },
      trial: function (text, r, c, nf) { return out(K.trial(toKept(s, text), r, to[c], nf)); },
      found: function (key, look) { return K.found(Object.assign({}, key, { c: to[key.c] }), look.far ? look : Object.assign({}, look, { c: to[look.c] })); }
    }; ASKED.set(s, { K: K, by: by }); return by;
  }
  function worker(s) { var K = CALC.get(s), B = FIGC.get(s), i = B ? B.asks.length - 1 : -1; if (i >= 0) return B.asks[i] || (B.asks[i] = F().live(source(s)));      // (`asks`: while the page is asked what a column is)
    if (!K) { K = F().live(source(s)); CALC.set(s, K); } return K; }
  // the number of a sheet for what is by chance (step FN3: RAND): another one after each act that changed a word, the same through Undo and any look; none while nothing was changed since the
  // sheet was read, so its cells keep the figures they were kept with, here and on every dashboard. It stands beside the sheet, no part of what it holds, and goes with whatever is made of it
  // (`next`), so a Save keeps the figures that show
  var DICE = new WeakMap(), THROWS = Math.floor(Math.random() * 4294967296);
  function thrown(s, to, same) { if (to === s) return; var d = same ? DICE.get(s) : (THROWS = (THROWS + 1) >>> 0); if (d === undefined) DICE.delete(to); else DICE.set(to, d); }
  function carry(s, to) {
    thrown(s, to, hit === false || (!!s.lk && to.bands === s.bands)); var K = CALC.get(s); if (!K || hit === null || to.m !== s.m) return;
    CALC.delete(s); K.src(source(to)); CALC.set(to, K);
    if (hit) { hit = to.n > s.n ? hit.concat([{ r0: s.n, r1: to.n - 1, c0: 0, c1: to.m - 1 }]) : hit; K.touch(to.ko ? inKept1(to, hit) : hit); }
    turnedOver(s, to, K, hit);
  }
  // (step R-Form-2, F499) a cell written "1e3" is a figure where its column is figures and a word where it is not (`wayCol`), so an act that turns the column over changes what that cell says to whoever reads it though nobody
  // wrote in it: such a column's cells are forgotten as changed ones are. Asked of the columns somebody asked about (`y`), and of them only where the act wrote in it or where it holds formulas; what is known of the
  // others goes along, so that the next act knows by which answer the results it finds were worked out
  function turnedOver(s, to, K, hit) {
    var A = FIGC.get(TWIN.get(s) || s), l = [], B; if (!A) return; Object.keys(A.y).forEach(function (c) {
      c = +c; if (hit && (hit.some(function (b) { return b.c0 <= c && b.c1 >= c; }) || holds(to, "fm", { c: c }))) { if (wayCol(to, c) !== A.y[c]) l.push({ r0: 0, r1: to.n - 1, c0: c, c1: c }); return; }
      B = FIGC.get(to); if (!B) FIGC.set(to, B = { y: {}, mid: {}, asks: [] }); if (B.y[c] === undefined) B.y[c] = A.y[c];
    }); if (l.length) K.touch(to.ko ? inKept1(to, l) : l);
  }
  function inKept1(s, boxes) {      // boxes of the columns that show, by the kept ones
    var to = seat(s).kept; return [].concat.apply([], boxes.map(function (b) { var l = to.slice(b.c0, b.c1 + 1).sort(function (x, y) { return x - y; }), out = []; l.forEach(function (c) { var q = out[out.length - 1]; if (q && q.c1 === c - 1) q.c1 = c; else out.push({ r0: b.r0, r1: b.r1, c0: c, c1: c }); }); return out; }));
  }
  function result(s, r, c) { var v = val(s, r, c); return isFm(v) ? calc(s).at(r, c) : (typeof v === "string" ? v : v.t) || TWIN.has(s) ? null : lies(s, r, c); }
  // (step WB1b) the values of an area as a formula reads them, for a formula of another sheet: a row a list, a cell past the sheet's end empty; a whole column ends at the sheet's last row
  function area(s, r0, r1, c0, c1) { r1 = r1 >= 1e8 ? Math.max(r0, body(s, s.own ? 1 : 0)[1] - 1) : Math.min(r1, Math.max(r0, s.n - 1)); see((r1 - r0 + 1) * (c1 - c0 + 1)); return calc(s).read(r0, r1, c0, c1); }      // (a whole column ends over the sheet's own total row, which is passed by as on the sheet itself)
  // what a formula's cell says of itself on hover beside its figure (step FM2): that it counts places while another order shows; what a workbook just brought in said there where its own formula says otherwise here
  // (F667), as long as rows and columns stand as they came; "" nothing
  function otherwise(s, r, c) {
    var P = (G.PORTAL.shell || {}).pages, v = s && s.own && r < s.n && c < s.m && P && P.fileSaid ? val(s, r, c) : "", t; if (isFm(v) && !v.ff && s.ko && F().counting(v.fm)) return SAY.places; if (!isFm(v) || v.ff || v.so || lastTr(s) || s.mv & 1) return ""; t = P.fileSaid(s.own, r, s.co[c]); return t ? SAY.fileSays.replace("{a}", t) : "";
  }
  function shows(s, r, c) { var v = val(s, r, c), y; if (typeof v === "string" ? !v : !v.t && typeof v.fm !== "string") { y = TWIN.has(s) ? null : lies(s, r, c); return y ? y.t : ""; } if (typeof v === "string") return v; if (typeof v.fm !== "string") return v.t; var x = calc(s).at(r, c); return x ? x.t : v.t; }
  function reaches(s) {
    var out = [], c, k, a, i, had, seen; for (c = 0; c < s.m; c++) {
      if (!holds(s, "fm", { c: c })) continue; had = {}; seen = {};
      for (k = 0; k < s.bands.length; k++) { a = s.bands[k].c[s.co[c]]; if (!a) continue; see(a.length); for (i = 0; i < a.length; i++) if (typeof a[i] !== "string" && typeof a[i].fm === "string" && a[i].fm.indexOf("'#") >= 0 && !seen["~" + a[i].fm]) { seen["~" + a[i].fm] = 1; F().fars(a[i].fm).forEach(function (x) { var id = x.join("|"); if (!had[id]) { had[id] = 1; out.push({ c: c, to: x[0], key: x[1] }); } }); } }
    }
    // (step FN3) and the tabs a formula names by words of its own (INDIRECT), known once it is worked out
    k = CALC.has(s) ? calc(s) : null; if (k) k.named().forEach(function (x) { if (!out.some(function (y) { return y.c === x.c && y.to === x.to && y.key === "!"; })) out.push({ c: x.c, to: x.to, key: "!" }); }); return out;
  }
  function table(s) {
    var out = [], rh = [], r, c; for (r = 0; r < s.n; r++) { var row = []; for (c = 0; c < s.m; c++) row.push(cell(s, r, c)); out.push(row); rh.push(s.rh[r] || 0); }
    see(s.n * s.m); out = TR().tkeys(Object.assign(placed(s), { cw: s.cw, rh: rh }), { rows: out }, s.n, s.m, ANYS); out.pc = 1; if (s.tg) out.tg = s.tg; return out;
  }

  // ---- the selection
  function select(s, sel, how) {
    var n = s.n, m = s.m, from = how && how.shift && sel ? sel.a : null;
    how = how || {};
    if (how.all) return { by: "all", a: [0, 0], b: [n - 1, m - 1] };
    if (how.col != null) { var c = whole(how.col, 0, m - 1); return { by: "cols", a: [0, from ? from[1] : c], b: [n - 1, c] }; }
    if (how.row != null) { var r = whole(how.row, 0, n - 1); return { by: "rows", a: [from ? from[0] : r, 0], b: [r, m - 1] }; }
    var at = Array.isArray(how.cell) ? [whole(how.cell[0], 0, n - 1), whole(how.cell[1], 0, m - 1)] : [0, 0];
    return { by: "cells", a: from ? from.slice() : at, b: at };
  }
  function box(s, sel) {
    if (Array.isArray(sel)) return sel.map(function (x) { return box(s, x); });      // several ranges (step TE1c): a list of selections, a list of boxes
    var n = s.n, m = s.m, a = sel.a, b = sel.b;
    var r0 = Math.min(a[0], b[0]), r1 = Math.max(a[0], b[0]), c0 = Math.min(a[1], b[1]), c1 = Math.max(a[1], b[1]);
    if (sel.by === "all" || sel.by === "cols") { r0 = 0; r1 = n - 1; }
    if (sel.by === "all" || sel.by === "rows") { c0 = 0; c1 = m - 1; }
    return { r0: whole(r0, 0, n - 1), r1: whole(r1, 0, n - 1), c0: whole(c0, 0, m - 1), c1: whole(c1, 0, m - 1) };
  }

  // ---- rows and columns put in, taken out and moved. Where each line went is said in pieces, [from, to, by] (the lines from..to
  // now stand `by` further on; null: gone): the heights follow them at once, a formula when it is asked (`tr`)
  function pIns(len, at, n) { return [[0, at - 1, 0], [at, len - 1, n]]; }
  function pDel(len, a, b) { return [[0, a - 1, 0], [a, b, null], [b + 1, len - 1, -(b - a + 1)]]; }
  function pMov(len, a, b, at) { var L = b - a + 1; return at < a ? [[0, at - 1, 0], [at, a - 1, L], [a, b, at - a], [b + 1, len - 1, 0]] : [[0, a - 1, 0], [a, b, at - L - a], [b + 1, at - 1, -L], [at, len - 1, 0]]; }
  function went(P, i) { return F().went(P, i); }
  // (step WB1b) whether rows (1) or columns (2) were put in, taken out or moved since the sheet was read in, whatever it holds and whoever reads it: `mv`, kept beside the notes, which only a
  // sheet that needs them writes; so a Save knows that its cells stand elsewhere also where what was put in is empty (PORTAL.sources.shapeNext). Undo gives the sheet of before, and its mark with it
  function shifts(s) { return s.mv || 0; }
  function rowNow(s, r) { s.tr.forEach(function (t) { if (r >= 0 && t.rows) r = went(t.rows, r); }); return r; }      // where row `r` of the sheet as it was read in stands now, -1 taken out (step R-Read-1: the tables a data source's sheet holds; noted where the sheet notes its moves, `trOf`)
  function gave(s, P, n, bit) { return P.some(function (q) { return q[2] !== 0 && q[1] >= q[0]; }) || P.reduce(function (k, q) { return k + q[1] - q[0] + 1; }, 0) < n ? (s.mv || 0) | bit : s.mv; }      // (`P`: the runs that stay, [from, to, how far]: a row put under the last one moves no other)
  function among(s, q) { return s.ko ? Object.assign(q, { vs: seat(s).out, vb: seat(s).back }) : q; }      // a change among the columns as they show, for a formula that is kept in the other order
  // `ko`: the kept order after a change of the columns, where another one is looked at; `kcols` where each kept column went, noted for the formulas beside where each that shows went (`cols`: merges)
  function putAt(s, at, n, ko, co) {      // (`kcols`: a cell past the last column is the one that stands there now)
    var to = whereTo(s.ko, ko); whereTo(co.slice(s.m), ko).forEach(function (x) { to.push(x); }); return { kcols: runsTo(to), put: { shown: seat(s).shown, at: at, n: n, k: ko.indexOf(s.free) } }; }
  function trOf(s, rowsP, colsP, look, kcols) { return has(s) || s.mg || s.hr || s.og || s.rd ? s.tr.concat([Object.assign({ rows: rowsP, cols: colsP, n: s.n, m: s.m }, look ? { look: 1 } : null, kcols ? (kcols.kcols ? kcols : { kcols: kcols }) : null)]) : s.tr; }      // `look`: an order to look at, no column moved for good
  // a band begins at row r: the index of that band (the list's length at the sheet's end); `bands` is the act's own list
  function cutAt(bands, r) {
    var k = 0, at = 0; while (k < bands.length && at + bands[k].n <= r) { at += bands[k].n; k++; }
    if (k === bands.length || at === r) return k;
    var b = bands[k], o = r - at, L = { n: o, c: [] }, R = { n: b.n - o, c: [] };
    b.c.forEach(function (a, slot) { if (a) { L.c[slot] = a.slice(0, o); R.c[slot] = a.slice(o); see(b.n); } });
    if (b.h) { L.h = []; R.h = []; b.h.forEach(function (hs, slot) {      // its counts, split where it is cut
      var x = noughts(NK), i, j; for (i = 0; i < o; i++) { var v = kinds(b.c[slot][i]); for (j = 0; v && j < NK; j++) if (v & (1 << j)) x[j]++; }
      L.h[slot] = x; R.h[slot] = hs.map(function (k, j1) { return k - x[j1]; });
    }); }
    if (b.x) { L.x = b.x.slice(0, o); R.x = b.x.slice(o); }
    bands.splice(k, 1, L, R); return k + 1;
  }
  // the bands at k - 1 and k made one where both are small, so a sheet worked on for long keeps few bands
  function knit(bands, k) {
    if (k <= 0 || k >= bands.length) return; var a = bands[k - 1], b = bands[k]; if (a.n + b.n > BAND) return;
    var c = [], len = Math.max(a.c.length, b.c.length); for (var slot = 0; slot < len; slot++) if (a.c[slot] || b.c[slot]) { c[slot] = (a.c[slot] || blanks(a.n)).concat(b.c[slot] || blanks(b.n)); see(a.n + b.n); }
    var one = { n: a.n + b.n, c: c };
    if (a.h || b.h) { one.h = (a.h || []).slice(); (b.h || []).forEach(function (hs, slot) { var x = one.h[slot]; one.h[slot] = x ? x.map(function (k1, j) { return k1 + hs[j]; }) : hs; }); }
    if (a.x || b.x) { one.x = new Uint8Array(one.n); if (a.x) one.x.set(a.x); if (b.x) one.x.set(b.x, a.n); }
    bands.splice(k - 1, 2, one);
  }
  function rowsDone(s, bands, P, ct) {
    var rh = {}; Object.keys(s.rh).forEach(function (k) { var to = went(P, +k); if (to >= 0) rh[to] = s.rh[k]; });
    see(bands.length); return next(s, { bands: bands, rh: rh, ct: ct || s.ct, tr: trOf(s, P, null), mv: gave(s, P, s.n, 1) });
  }
  function colsDone(s, co, cw, P, more, look, ko) {      // `ko`: the kept order as it is then (none: it goes with what shows)
    var kept1 = s.ko && ko && !look ? runsTo(whereTo(s.ko, ko)) : null; if (kept1 && more) kept1 = Object.assign({ kcols: kept1 }, putAt(s, P[0][1] + 1, more, ko, co)); see(co.length); return next(s, { ko: koOf(ko, co), m: co.length, co: co, free: s.free + (more || 0), cw: cw, ct: wider(s.ct, more || 0), tr: trOf(s, null, P, look, kept1), mv: gave(s, P, s.m, 2) });
  }
  function wider(ct, k) { return k ? ct.map(function (a) { return a.concat(noughts(k)); }) : ct; }
  function lineOf(what, s) { return what === "col" ? s.m : s.n; }
  // the kept order with n new columns right after the one they were put behind as it shows, where a Save lays them too (PORTAL.sheetface)
  function koWith(s, slot, n) { if (!s.ko) return null; var ko = s.ko.slice(), at = slot == null ? 0 : ko.indexOf(slot) + 1; Array.prototype.splice.apply(ko, [at, 0].concat(places(n).map(function (i) { return s.free + i; }))); return ko; }
  // the order that shows, or `ko`, made the kept one for good: a column moved for good, a copy that is kept so. Every formula names the very cells it named
  function settled(s, ko) {
    if (!s.ko) return s; ko = ko || s.co; return next(s, { ko: koOf(ko, s.co), tr: has(s) || s.rd ? s.tr.concat([{ look: 1, rows: null, cols: null, kcols: runsTo(whereTo(s.ko, ko)), n: s.n, m: s.m }]) : s.tr });
  }
  function insert(s, a) {
    var len = lineOf(a.what, s), at = whole(a.at, 0, len), n = whole(a.n == null ? 1 : a.n, 1, ANY), i;
    if (a.what === "col") { var co = s.co.slice(), cw = s.cw.slice(); for (i = 0; i < n; i++) { co.splice(at + i, 0, s.free + i); cw.splice(at, 0, 0); } var wide = colsDone(s, co, cw, pIns(len, at, n), n, false, koWith(s, at ? s.co[at - 1] : null, n)); return s.og && s.og.c ? tieGrown(s, wide, at, n) : wide; }
    var bands = s.bands.slice(), k = cutAt(bands, at), put = blankBands(n);
    Array.prototype.splice.apply(bands, [k, 0].concat(put)); knit(bands, k + put.length); knit(bands, k);
    return rowsDone(s, bands, pIns(len, at, n));
  }
  function span(s, a) { var len = lineOf(a.what, s), x = whole(a.from, 0, len - 1), y = whole(a.to == null ? a.from : a.to, 0, len - 1); return [Math.min(x, y), Math.max(x, y), len]; }
  function remove(s, a) {
    var p = span(s, a), K = a.what === "col" ? null : runs(s); if (K && K.many(p[0], p[1]) <= p[1] - p[0]) return taken(s, K.list(p[0], p[1]));      // a filter is on: the rows that show go, the others stay
    if (p[1] - p[0] + 1 >= p[2]) return s;
    s = handed(s, a.what, p[0], p[1]);
    if (a.what === "col") { var co = s.co.slice(), cw = s.cw.slice(); co.splice(p[0], p[1] - p[0] + 1); cw.splice(p[0], p[1] - p[0] + 1); return colsDone(s, co, cw, pDel(p[2], p[0], p[1]), 0, false, s.ko && s.ko.filter(function (x) { return co.indexOf(x) >= 0; })); }
    var bands = s.bands.slice(), k1 = cutAt(bands, p[0]), k2 = cutAt(bands, p[1] + 1), out = bands.splice(k1, k2 - k1), ct = null;
    out.forEach(function (b) { if (b.h) b.h.forEach(function (hs, slot) { ct = ct || s.ct.map(function (x) { return x.slice(); }); hs.forEach(function (k, i) { ct[i][slot] -= k; }); }); });      // what goes with the rows, by their bands' own counts
    knit(bands, k1);
    return rowsDone(s, bands, pDel(p[2], p[0], p[1]), ct);
  }
  // a merge whose first row (column) is taken out while others of it stay goes on from the first that stays, with all its cell holds, as
  // the table's own editing has it: the cell is handed on before the lines go
  function handed(s, what, a, b) {
    var i = what === "col" ? 1 : 0, g = null;
    merges(s).forEach(function (q) { see(1); if (q[i] < a || q[i] > b || q[i] + q[i + 2] - 1 <= b) return; g = g || Object.assign(open(s), { under: 1 }); set(g, i ? q[0] : b + 1, i ? b + 1 : q[1], val(s, q[0], q[1])); });
    return g ? done(g) : s;
  }
  // whether lines a..b moved to `at` would tear a merge: some of its lines go and some stay, or they would land inside it. Such a
  // move is not made (`why` says so), as a table's own editing makes none
  function torn(s, what, a, b, at) {
    var i = what === "col" ? 1 : 0;
    // on a data source's sheet lines may change their places within one (step FF2: a column under a title over all of them, a row of North's), but its first, which holds the word
    return merges(s).some(function (q) { var x = q[i], y = x + q[i + 2] - 1; see(1); if (s.own && a > x && b <= y && at > x && at <= y + 1) return false; return x <= b && y >= a ? x < a || y > b : at > x && at <= y; });
  }
  function move(s, a) {
    var p = span(s, a), at = whole(a.at, 0, p[2]); if ((at >= p[0] && at <= p[1] + 1) || torn(s, a.what, p[0], p[1], at) || (a.what !== "col" && apartBy(s, p[0], p[1]))) return s;
    if (a.what === "col" && !s.lk) s = settled(s);      // moved for good, the order that showed is the source's own from now on
    var L = p[1] - p[0] + 1, to = at > p[1] ? at - L : at, P = pMov(p[2], p[0], p[1], at);
    var tied = s.og ? function (x) { return tieMoved(s, x, a.what, p[0], p[1], at, P); } : function (x) { return x; };
    if (a.what === "col") { var co = s.co.slice(), cw = s.cw.slice(), b1 = co.splice(p[0], L), b2 = cw.splice(p[0], L); Array.prototype.splice.apply(co, [to, 0].concat(b1)); Array.prototype.splice.apply(cw, [to, 0].concat(b2)); return tied(colsDone(s, co, cw, P, 0, !!s.lk, s.lk ? s.ko || s.co : null)); }      // (a sheet that takes looks alone: an order to look at, step DY1)
    var bands = s.bands.slice(), kA, kB, kT, block;
    if (at < p[0]) { kT = cutAt(bands, at); kA = cutAt(bands, p[0]); kB = cutAt(bands, p[1] + 1); block = bands.splice(kA, kB - kA); Array.prototype.splice.apply(bands, [kT, 0].concat(block)); knit(bands, kB); knit(bands, kT + block.length); knit(bands, kT); }
    else { kA = cutAt(bands, p[0]); kB = cutAt(bands, p[1] + 1); kT = cutAt(bands, at); block = bands.splice(kA, kB - kA); Array.prototype.splice.apply(bands, [kT - block.length, 0].concat(block)); knit(bands, kT); knit(bands, kT - block.length); knit(bands, kA); }
    return tied(rowsDone(s, bands, P));
  }

  // ---- cells set where they stand: the list of bands copied once, each band that changes once, each of its columns once; the
  // sheet grown to (n, m) first
  function grown(s, n, m) {
    var N = Math.max(s.n, n), M = Math.max(s.m, m); if (N === s.n && M === s.m) return s;
    var bands = s.bands, co = s.co, cw = s.cw, free = s.free;
    if (M > s.m) { co = co.concat(places(M - s.m).map(function (i) { return free + i; })); cw = cw.concat(noughts(M - s.m)); free += M - s.m; }
    if (N > s.n) { bands = bands.concat(blankBands(N - s.n)); knit(bands, s.bands.length); }
    see(bands.length + M);
    var ko = M > s.m ? koWith(s, s.co[s.m - 1], M - s.m) : s.ko || null;      // (kept beside the column it was put behind: where that is not the last one, the kept columns after it stand further on)
    return next(s, { m: M, bands: bands, co: co, ko: koOf(ko, co), free: free, cw: cw, ct: wider(s.ct, M - s.m), tr: ko && M > s.m && (has(s) || s.rd) ? s.tr.concat([Object.assign({ rows: null, cols: null, kcols: runsTo(whereTo(s.ko, ko)), n: s.n, m: s.m }, putAt(s, s.m, M - s.m, ko, co))]) : s.tr });
  }
  function open(s) { return { s: s, bands: null, mine: {}, ct: null }; }
  // band k as the act's own copy, made once
  function mine(g, k) {
    if (!g.bands) { g.bands = g.s.bands.slice(); see(g.bands.length); }
    if (g.mine[k]) return g.bands[k]; var band = g.bands[k] = Object.assign({}, g.bands[k], { c: g.bands[k].c.slice() }); if (band.h) band.h = band.h.slice(); g.mine[k] = {}; see(band.c.length); return band;
  }
  function set(g, r, c, v) {
    var s = g.s; if (r >= s.n || c >= s.m) return;
    if (s.mg && !g.under) { var w = under(s, r, c); if (w && (w[0] !== r || w[1] !== c)) return; }      // what lies under a merged cell takes nothing: the merged cell stays whole (step TE1c)
    if (s.ro && s.ro[s.co[c]] && !s.lk && r !== footRow(s)) return;      // a column that is worked out takes nothing (step TE2d), but a look where looks are all a sheet takes (step OE1)
    var k = bandOf(s, r), slot = s.co[c], band = mine(g, k), bm = g.mine[k], arr, was;
    arr = band.c[slot]; if (!bm[slot]) { arr = band.c[slot] = arr ? arr.slice() : blanks(band.n); bm[slot] = 1; see(band.n); if (band.h && band.h[slot]) band.h[slot] = band.h[slot].slice(); }
    was = arr[r - s.at[k]]; arr[r - s.at[k]] = v; see(1);
    var b0 = kinds(was), b1 = kinds(v); if (b0 === b1) return;
    if (!g.ct) g.ct = s.ct.map(function (a) { return a.slice(); }); if (!band.h) band.h = [];
    var hs = band.h[slot] || (band.h[slot] = noughts(NK)); tally(g.ct, hs, slot, b0, -1); tally(g.ct, hs, slot, b1, 1);
  }
  function done(g) { return g.bands ? next(g.s, { bands: g.bands, ct: g.ct || g.s.ct }) : g.s; }
  // whether words of a paste would stand under a merged cell: they are left out, and said
  function pastesUnder(s, a) {
    var M = merges(s); if (!M.length) return false; if (runs(s)) { var g0 = G.PORTAL.grid.paste([], 0, 0, a.text, { rows: ANY, cols: ANY }), D0 = g0 ? places1(s, runs(s), whole(a.at && a.at[0], 0, s.n - 1), g0.cells.length) : [], c0 = whole(a.at && a.at[1], 0, s.m - 1); return M.some(function (q) { var i = D0.indexOf(q[0]); for (var j = Math.max(c0, q[1] + 1); i >= 0 && j < Math.min(c0 + g0.cells[0].length, q[1] + q[3]); j++) if (/\S/.test(g0.cells[i][j - c0])) return true; return false; }); }
    var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1), got = G.PORTAL.grid.paste([], 0, 0, a.text, { rows: ANY, cols: ANY }), B = got ? got.cells : [];
    return M.some(function (q) { for (var i = Math.max(r, q[0]); i < Math.min(r + B.length, q[0] + q[2]); i++) for (var j = Math.max(c, q[1]); j < Math.min(c + B[0].length, q[1] + q[3]); j++) if ((i !== q[0] || j !== q[1]) && /\S/.test(B[i - r][j - c])) return true; return false; });
  }
  function boxOf(s, b) { b = b || {}; var r0 = whole(b.r0, 0, s.n - 1), r1 = whole(b.r1 == null ? b.r0 : b.r1, 0, s.n - 1), c0 = whole(b.c0, 0, s.m - 1), c1 = whole(b.c1 == null ? b.c0 : b.c1, 0, s.m - 1); return { r0: Math.min(r0, r1), r1: Math.max(r0, r1), c0: Math.min(c0, c1), c1: Math.max(c0, c1) }; }
  function put(s, a) {
    var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1), g = open(s);
    var q0 = typed(entry(s, r, c, a.t), wears(val(s, r, c)), s, a.asis ? {} : null), b = a.was || s; if (isFm(q0) && r < b.n && c < b.m && isFm(val(b, r, c)) && toKept(s, F().home(raw(b, r, c))) === q0.fm) { if (s.ko && b.tr === s.tr && (s.ko === b.ko)) q0.fm = fmOf(b, val(b, r, c)); q0.t = val(b, r, c).t; if (val(b, r, c).ol) q0.ol = val(b, r, c).ol; }      // the very formula typed again (`was`: the sheet as the typing began) keeps its last words, which it shows where its source is gone (step FS2)
    set(g, r, c, q0); hit = [{ r0: r, r1: r, c0: c, c1: c }]; return done(g);
  }
  function edit(s, a) {
    var bs = boxesOf(s, a.box), b0 = bs[0], t = String(a.t == null ? "" : a.t), fm = /^=./.test(t.trim()), g = open(s);      // several ranges: a formula shifted from the first one's first cell
    var K = runs(s), r0 = K ? K.next(b0.r0) : b0.r0;
    bs.forEach(function (b) { over(K, b.r0, b.r1, function (a1, z1) { for (var r = a1; r <= z1; r++) for (var c = b.c0; c <= b.c1; c++) { var f = wears(val(s, r, c)); set(g, r, c, fm ? shifted(t, r - r0, c - b0.c0, f, s, a.asis ? {} : null) : plain(entry(s, r, c, t), f)); } }); });
    hit = bs; return done(g);
  }
  function fillOf(x) { if (x === "" || x === "none" || x == null) return ""; var f = C().fmt({ fill: x }); return f && f.fill && f.fill !== "none" ? f.fill : null; }
  function colour(s, a) {
    var fill = fillOf(a.fill); if (fill === null) return s;
    return dressed(s, boxesOf(s, a.box), function (w) { return Object.assign({}, w, { f: Object.assign({}, w.f, fill ? { fill: fill } : { fill: undefined, fill2: undefined }) }); });
  }
  function paste(s, a) {
    var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1);
    var got = G.PORTAL.grid.paste([], 0, 0, a.text, { rows: ANY, cols: ANY });
    if (!got) return put(s, { at: [r, c], t: a.text == null ? "" : String(a.text).replace(/[\r\n]+$/, "") });      // one cell's text
    var B = got.cells.slice(0, got.rows), w = B[0].length, D = places1(s, runs(s), r, B.length), z = D ? D[D.length - 1] : r + B.length - 1, s1 = grown(s, z + 1, c + w), g = open(s1), i, j, y;
    see(B.length * w);
    for (i = 0; i < B.length; i++) for (y = D ? D[i] : r + i, j = 0; j < w; j++) set(g, y, c + j, typed(entry(s1, y, c + j, B[i][j]), y < s.n && c + j < s.m ? wears(val(s, y, c + j)) : undefined, s1));
    hit = [{ r0: r, r1: z, c0: c, c1: c + w - 1 }]; return done(g);
  }
  // the fill handle: the cells of `from` carried into `to` (which holds `from` and runs on from one of its sides)
  function seriesOf(src, n, copy, back) {
    var out = [], cur = src;
    while (out.length < n) {
      var part = C().series({ src: cur, n: Math.min(1000, n - out.length), copy: copy, back: back });     // the canvas's rule answers a thousand at a time
      for (var i = 0; i < part.length; i++) out.push(part[i]); cur = back ? part.slice(-src.length).reverse() : part.slice(-src.length);
    }
    return out;
  }
  // (step XH1) `flip`: Ctrl held on the fill square, the other way round: what is carried on is copied, and one figure, which is copied, is counted on by one. A figure written as a
  // day is a day: carried on, and copied with Ctrl
  function carried(src, n, a, back) {
    var w = src.map(function (x) { return x.t; }), one = src.length === 1 && TR().tnum(w[0]), day = one && src[0].nf && src[0].nf.k === "date";
    if (a.copy || !one || !!a.flip === !!day) return seriesOf(w, n, !!(a.copy || a.flip), back);
    var by = one.pct ? 0.01 : 1, other = TR().tfmt(Object.assign({}, one, { v: +(one.v + (back ? by : -by)).toPrecision(15) }), null); return seriesOf(back ? [w[0], other] : [other, w[0]], n, false, back);
  }
  // a merged cell among the cells a fill starts from or fills: nothing is filled, as in a table
  function fillsOver(s, f, tall, near, far) {
    var a = Math.min(near, far, tall ? f.r0 : f.c0), b = Math.max(near, far, tall ? f.r1 : f.c1), x = tall ? { r0: a, r1: b, c0: f.c0, c1: f.c1 } : { r0: f.r0, r1: f.r1, c0: a, c1: b };
    return merges(s).some(function (q) { see(1); return meets(q, x); });
  }
  function meets(q, b) { return q[0] <= b.r1 && q[0] + q[2] > b.r0 && q[1] <= b.c1 && q[1] + q[3] > b.c0; }
  function fill(s, a) {
    var f = boxOf(s, a.from), t = a.to || {}, i, j;
    var down = +t.r1 > f.r1, up = +t.r0 < f.r0, right = +t.c1 > f.c1, left = +t.c0 < f.c0;
    if ((down || up) === (right || left)) return s;                           // one way at a time, as a fill handle is drawn
    var tall = down || up, far = down ? Math.floor(+t.r1) : right ? Math.floor(+t.c1) : up ? Math.max(0, Math.floor(+t.r0)) : Math.max(0, Math.floor(+t.c0));
    var near = down ? f.r1 + 1 : up ? f.r0 - 1 : right ? f.c1 + 1 : f.c0 - 1, n = Math.abs(far - near) + 1, back = up || left;
    if (fillsOver(s, f, tall, near, far)) return s;
    // a filter is on: it starts from the rows that show and fills those that show, as if no other stood between them (`P0`, `P1`: their places)
    var K = runs(s), P0 = K && tall ? K.list(f.r0, f.r1) : null, P1 = P0 ? K.list(Math.min(near, far), Math.min(s.n - 1, Math.max(near, far))) : null; if (P1) { for (i = Math.max(s.n, near); down && i <= far; i++) P1.push(i); if (up) P1.reverse(); n = P1.length; if (!n || !P0.length) return s; }
    var s1 = grown(s, down ? far + 1 : 0, right ? far + 1 : 0), g = open(s1), lines = tall ? [f.c0, f.c1] : [f.r0, f.r1], from = P0 ? [0, P0.length - 1] : tall ? [f.r0, f.r1] : [f.c0, f.c1];
    for (var L = lines[0]; L <= lines[1]; L++) {
      if (K && !tall && !K.has(L)) continue;
      var src = []; for (i = from[0]; i <= from[1]; i++) src.push(cell(s, tall ? (P0 ? P0[i] : i) : L, tall ? L : i));
      var k = src.length, fm = src.some(function (x) { return typeof x.fm === "string"; }), said = fm ? null : carried(src, n, a, back);
      see(k);
      for (j = 0; j < n; j++) {
        var at = P1 ? P1[j] : back ? near - j : near + j, ix = back ? (((-1 - j) % k) + k) % k : j % k, one = src[ix], dist = at - (P0 ? P0[ix] : from[0] + ix);
        var v = fm && typeof one.fm === "string" ? shifted(one.fm, tall ? dist : 0, tall ? 0 : dist, wears(one), s1, one) : plain(fm ? one.t : said[j], wears(one));
        set(g, tall ? at : L, tall ? L : at, s1.wr ? clad(v, one, wornBy(s1, s1.co[tall ? L : at])) : v);      // it wears what the cell it was filled from shows, said against what its own column wears
      }
    }
    hit = [tall ? { r0: Math.min(near, far), r1: Math.max(near, far), c0: f.c0, c1: f.c1 } : { r0: f.r0, r1: f.r1, c0: Math.min(near, far), c1: Math.max(near, far) }];
    return done(g);
  }
  // ---- the acts a table can be given, on a sheet of any size (step TE1c of the one table engine; the owner, 23 December 2026: "one table
  // engine ... it has to be one engine", "Don't delete the existing", "No ceiling, 250,000 fast"). Each does what the editing screen
  // of slides and dashboards does to its table, and leaves the sheet it was given as it was; what each value may be is asked of the
  // table's own cleaner, never said again here
  // the boxes an act works on: one, or a list of them (several ranges); each grown until no merged cell is cut by it
  // (step OE1) a sheet that takes looks alone (`lk`) takes them on whole columns or on its row of headings, whatever range is handed in
  // (step FF2) on a data source's sheet, whose title often stands merged over every column, whole columns or whole rows chosen are those alone: nothing done to a column reaches the others by its title (`full`: grown all the same)
  function boxesOf(s, b) { return s.lk ? boxes0(s, b).map(function (x) { return x.r1 ? Object.assign(x, { r0: 0, r1: s.n - 1 }) : x; }) : boxes0(s, b); }
  function kept1(s) { return s.lk ? null : runs(s); }      // the rows a look is put on: those that show while a filter is on; every one where a column wears it
  function boxes0(s, b, full) {
    var l = (Array.isArray(b) ? b : [b]).map(function (x) { return boxOf(s, x); }), M = merges(s); if (!M.length) return l;
    l.forEach(function (x) { var one = s.own && !full, cs = one && s.n > 1 && x.r0 === 0 && x.r1 === s.n - 1, rs = one && s.m > 1 && x.c0 === 0 && x.c1 === s.m - 1; if (cs || rs) return; for (var on = true; on;) { on = false; M.forEach(function (q) { see(1); if (!meets(q, x)) return; var y = [Math.min(x.r0, q[0]), Math.max(x.r1, q[0] + q[2] - 1), Math.min(x.c0, q[1]), Math.max(x.c1, q[1] + q[3] - 1)]; if (y[0] !== x.r0 || y[1] !== x.r1 || y[2] !== x.c0 || y[3] !== x.c1) { x.r0 = y[0]; x.r1 = y[1]; x.c0 = y[2]; x.c1 = y[3]; on = true; } }); } });
    return l;
  }
  // (step TE2c) `head`: the first row is the headings though the sheet has no switch for it; a filter put on such a sheet says so itself (`fr` 2)
  function body(s, head) { var V = values(s); return TR().tbody({ rows: { length: s.n }, head: V.head || V.fr || head, total: V.total }); }
  // ---- the rows that show while a filter is on (step TE2c; the owner's sheet: "the filter button ... The same should be available in edit mode").
  // What is done then is done to them alone, and here is the one place every act asks: the chosen rows as runs, [from, to], in order. `runs(s)` is null
  // where no filter acts (every act then works as it always did); it is made once a filter, never once an act, as two short lists of numbers:
  //   many(a, z)   how many of the rows a..z show;  has(r);  next(r), back(r) the row itself or the nearest one that shows under it, over it (-1: none)
  //   list(a, z)   those rows, one number each (rows, never cells);  each(a, z, fn)  fn(from, to) for every run of them
  // A row hidden by hand is left alone too while a filter is on; the headings and the total row always show
  var RUNS = new WeakMap();
  function runs(s) {
    var V = values(s); if (!V.fr || !V.fl) return null; var p = plan(s); if (!p || tall0(s)) return null; var K = RUNS.get(p); if (K && K.n === s.n) return K;
    var A = [], Z = [], N = [], sum = 0, add = function (r) { if (A.length && Z[Z.length - 1] === r - 1) Z[Z.length - 1] = r; else { if (A.length) sum += Z[Z.length - 1] - A[A.length - 1] + 1; A.push(r); Z.push(r); N.push(sum); } }, B = body(s);
    if (B[0]) add(0); p.rows.forEach(add); if (B[1] < s.n) add(s.n - 1); see(p.rows.length);
    var find = function (r) { var lo = 0, hi = A.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (Z[mid] < r) lo = mid + 1; else hi = mid; } return lo; };      // the first run that ends at r or after it
    var under0 = function (r) { var i = find(r); return i === A.length ? (A.length ? N[i - 1] + Z[i - 1] - A[i - 1] + 1 : 0) : N[i] + Math.max(0, r - A[i]); };      // how many show before r
    K = { n: s.n, rows: p.rows, size: A.length, has: function (r) { var i = find(r); return i < A.length && A[i] <= r; }, many: function (a, z) { return Math.max(0, under0(z + 1) - under0(a)); },
      next: function (r) { var i = find(r); return i < A.length ? Math.max(r, A[i]) : -1; }, back: function (r) { var i = find(r); return i < A.length && A[i] <= r ? r : i ? Z[i - 1] : -1; },
      each: function (a, z, fn) { for (var i = find(a); i < A.length && A[i] <= z; i++) fn(Math.max(a, A[i]), Math.min(z, Z[i])); },
      list: function (a, z) { var o = []; K.each(a, z, function (x, y) { for (; x <= y; x++) o.push(x); }); see(o.length); return o; } };
    RUNS.set(p, K); return K;
  }
  function over(K, a, z, fn) { if (K) K.each(a, z, fn); else fn(a, z); }
  function beyond(K, b, n, fn) { var at = 0; over(K, b.r0, b.r1, function (a, z) { if (a > at) fn(at, a - 1); at = z + 1; }); if (at < n) fn(at, n - 1); }      // every row that is not one of them
  // where h rows of a paste or a copy are laid from row r on: the rows that show, then past the sheet's end; null: one under the other, as they come
  function places1(s, K, r, h) { if (!K) return null; var o = [], i = r; while (o.length < h && i >= 0 && i < s.n) { i = K.next(i); if (i >= 0) o.push(i++); } for (i = s.n; o.length < h; i++) o.push(i); see(h); return o; }
  function apartBy(s, a, z) { var K = runs(s); return !!K && K.many(a, z) < z - a + 1; }      // whether rows the filter leaves out stand among them
  // the marks of what the filters the sheet keeps leave out, set on its bands: as a filter is pressed (`filter`, "Apply again") and as a sheet is read in,
  // never as something is typed, so no row goes from under the reader's hand. `any`: whether some row has a mark
  function marked(s) {
    var V = values(s), on = V.fr && V.fl && !tall0(s), show = on ? new Uint8Array(s.n) : null, B = body(s), off = false, moved = false;
    if (on) { show[0] = B[0] ? 1 : 0; if (B[1] < s.n) show[s.n - 1] = 1; order(s, { fl: V.fl, hand: 1 }).forEach(function (r) { show[r] = 1; }); }
    var bands = s.bands.map(function (b, k) {
      var x = null, i, at = s.at[k]; if (on) for (i = 0; i < b.n; i++) if (!show[at + i]) { x = x || new Uint8Array(b.n); x[i] = 1; off = true; }
      if (!x && !b.x) return b; if (x && b.x && x.every(function (v, j) { return v === b.x[j]; })) return b; moved = true; b = Object.assign({}, b); if (x) b.x = x; else delete b.x; return b;
    }); see(on ? s.n : bands.length);
    if (!moved) return s; if (SRC.get(s.bands)) SRC.set(bands, SRC.get(s.bands)); return next(s, { bands: bands });
  }
  // which part of the table a cell is, as the table's look has it (`F`: the first and the last column that show)
  function partOf(s, V, r, c, role, F) { return (V.head && r === 0) || role === "h" ? "head" : V.total && s.n > 1 && r === s.n - 1 ? "total" : V.fcol && c === F[0] ? "fcol" : V.lcol && F[1] > F[0] && c === F[1] ? "lcol" : ""; }
  function styleOf(V) { var R = TR(); return R.TSTYLE[V.st] || R.TSTYLES[0][2]; }
  // what the cells of the boxes wear changed: `fn(w, bold)` answers what a cell wearing `w` ({ f?, nf?, bd? }) is to wear (`bold`: whether its
  // style writes it bold). A whole column, or more than half of one longer than MOST rows, is worn by the column: held once, and only the
  // cells that then differ say their own; anything smaller is said cell by cell
  function dressed(s, bs, fn) {
    var V = values(s), S = styleOf(V), ends = [], had = [];
    var ask = function (w, bold) { if (had[0] && had[0].f === w.f && had[0].nf === w.nf && had[0].bd === w.bd && had[2] === bold) return had[1]; had = [w, eff(TR().cellOf(Object.assign({ t: "" }, fn(w, bold)), ANYS), BARE), bold]; return had[1]; };
    var bold = function (r, c, v) { return !!(S[partOf(s, V, r, c, typeof v === "string" ? "" : v.r, [0, s.m - 1])] || {}).b; };
    if (V.head) ends.push(0); if (V.total && s.n > 1) ends.push(s.n - 1);
    bs.forEach(function (b) {
      var g = open(s), wr = null, K = kept1(s), len = K ? K.many(b.r0, b.r1) : b.r1 - b.r0 + 1, all = len === s.n || (len > MOST && len * 2 > s.n) || (!!s.lk && b.r1 > 0 && !(b.r0 === s.n - 1 && s.n > 2)), mine1 = function (r) { return r >= b.r0 && r <= b.r1 && (!K || K.has(r)); };
      for (var c = b.c0; c <= b.c1; c++) {
        var slot = s.co[c], W0 = wornBy(s, slot), r, k, i; if (s.ro && s.ro[slot] && !s.lk) continue;
        if (!all) { over(K, b.r0, b.r1, function (a, z) { for (r = a; r <= z; r++) { var v = val(s, r, c); set(g, r, c, clad(v, ask(eff(v, W0), bold(r, c, v)), W0)); } }); continue; }
        var W1 = ask(eff("", W0), bold(-1, c, ""));
        var put1 = function (r, v) { var to = clad(v, mine1(r) ? ask(eff(v, W0), bold(r, c, v)) : eff(v, W0), W1); if (to !== v) set(g, r, c, to); };
        for (k = 0; k < s.bands.length; k++) {                        // the cells that wear something of their own, found by the bands' counts
          var h = s.bands[k].h && s.bands[k].h[slot]; see(1); if (!h || !(h[1] || h[2] || h[3] || h[5])) continue;
          var arr = s.bands[k].c[slot]; for (i = 0; i < arr.length; i++) if (kinds(arr[i]) & 46) put1(s.at[k] + i, arr[i]);
        }
        var bare = function (r) { var v = val(s, r, c); see(1); if (!(kinds(v) & 46)) put1(r, v); };
        beyond(K, b, s.n, function (a, z) { for (; a <= z; a++) bare(a); }); ends.forEach(function (r) { if (mine1(r)) bare(r); });
        wr = wr || Object.assign({}, s.wr); if (Object.keys(W1).length) wr[slot] = W1; else delete wr[slot];
      }
      s = done(g); if (wr) s = next(s, { wr: Object.keys(wr).length ? wr : null });
    });
    hit = false; return s;
  }
  // a look of words: every name the table's cleaner lets a cell carry (`CELL_F`: b, i, u, s, font, pt, fw, c, hl, case, al, an, lh, fill, fill2,
  // dir, list), "" or null: as its style has it; kept only where it differs from what its style shows (its weight, the middle of its height)
  function lookOf(s, a) {
    var want = a.f && typeof a.f === "object" ? a.f : {}, bs = boxesOf(s, a.box), at = Array.isArray(a.at) ? a.at : [bs[0].r0, bs[0].c0], lead = (look(s, whole(at[0], 0, s.n - 1), whole(at[1], 0, s.m - 1)) || {}).fill;
    return dressed(s, bs, function (w, bold) {
      var f = Object.assign({}, w.f);
      Object.keys(want).forEach(function (k) {
        var v = want[k], none = v === "" || v == null;
        if (k === "b") { delete f.fw; if (none || !!v === bold) delete f.b; else f.b = v ? 1 : 0; }
        else if (k === "fw") { delete f.b; if (none || +v === (bold ? 600 : 400)) delete f.fw; else f.fw = +v; }
        else if (none || ((k === "i" || k === "u" || k === "s") && !v) || (k === "an" && v === "m")) delete f[k];
        else { f[k] = v; if (k === "fill2" && (!f.fill || f.fill === "none")) f.fill = lead && lead !== "none" ? lead : "white"; }
      });
      return Object.assign({}, w, { f: f });
    });
  }
  // a number format: null as typed; a kind (`k`) keeps the decimals, the way below zero and the currency there were; any other value
  // alone ({ d }, { p }, { ng }, { cur }) changes it where a cell has a format ("" or null: given back)
  function format(s, a) {
    var x = a.nf, R = TR(), bs = boxesOf(s, a.box); if (whyFormat(a)) return s;
    s = dressed(s, bs, function (w) {
      var o = w.nf, to = null;
      if (x && x.k !== undefined) { to = Object.assign({}, o, { k: x.k }); if (o && o.k !== x.k) { delete to.h; delete to.p; } }      // what of it the new kind has stays: the cleaner knows
      else if (x && o) to = Object.assign({}, o);
      if (to) Object.keys(x).forEach(function (k) { if (k === "k") return; if (x[k] === "" || x[k] == null) delete to[k]; else to[k] = x[k]; });
      return Object.assign({}, w, { nf: R.nfOf(to) || undefined });
    });
    hit = bs; return s;                                               // a day and a per cent are read by their format, so what reads these cells is worked out again
  }
  function whyFormat(a) { var c = a.nf && a.nf.cur; return c && !/^[A-Z]{3}$/.test(c) ? SAY.cur : ""; }
  // borders as the table's: `what` every edge of the box ("all"), its outer ones ("out"), its inner ones ("in"), a side ("t", "r", "b", "l"), none of
  // them ("none": an edge set to none hides its style's line too), or as the style has them ("back"); `line` { c, w, d } the pen. An edge
  // between two cells is written on both; none runs through a merged cell. The box is taken in the few parts whose cells take the same
  // edges (its corners, sides and middle, and the cells round it), so a whole column's are held once
  var EDGES = ["all", "out", "in", "t", "r", "b", "l", "none", "back"];
  function edgeNow(a) { return a.what === "none" ? 0 : a.what === "back" ? null : TR().edgeOf(Object.assign({ c: "dark" }, a.line)); }
  function border(s, a) {
    var what = a.what, e = edgeNow(a); if (EDGES.indexOf(what) < 0 || e === undefined) return s;
    var want = function (outer, side) { return what === "all" || what === "none" || what === "back" || (what === "out" && outer) || (what === "in" && !outer) || (outer && what === side); };
    boxesOf(s, a.box).forEach(function (b) {
      // a filter is on: the edges run round and between the rows that show, as if they stood one under the other (`b` those rows, the first and the last of
      // them; `near`: the ones that show before and after them)
      var K = kept1(s), before = b.r0 - 1, after = s.lk ? -1 : b.r1 + 1; if (K && !K.many(b.r0, b.r1)) return; if (K) { b = Object.assign({}, b, { r0: K.next(b.r0), r1: K.back(b.r1) }); before = b.r0 ? K.back(b.r0 - 1) : -1; after = b.r1 + 1 < s.n ? K.next(b.r1 + 1) : -1; }
      var row = function (i) { return i >= b.r0 && i <= b.r1 + 1 && want(i === b.r0 || i === b.r1 + 1, i === b.r0 ? "t" : "b"); }, col = function (j) { return j >= b.c0 && j <= b.c1 + 1 && want(j === b.c0 || j === b.c1 + 1, j === b.c0 ? "l" : "r"); };
      var sides = function (r0, r1, c0, c1) { var o = []; if (c0 <= b.c1 && c1 >= b.c0) { if (row(r0)) o.push("t"); if (row(r1 + 1)) o.push("b"); } if (r0 <= b.r1 && r1 >= b.r0) { if (col(c0)) o.push("l"); if (col(c1 + 1)) o.push("r"); } return o; };
      var lined = function (w, ks, by) { var bd = Object.assign({}, w.bd); ks.forEach(function (k) { if (e === null || (by && s.lk)) delete bd[k]; else bd[k] = e; });      // `by`: a column beside the box; where columns wear their looks (step OE1) its edge gives way and is not said twice, so a column moved leaves no line behind
        return Object.assign({}, w, { bd: Object.keys(bd).length ? bd : undefined }); };
      var cut = function (a, z, n) { return [[a - 1, a - 1], [a, a], [a + 1, z - 1], [z, z], [z + 1, z + 1]].filter(function (p, i) { return p[0] <= p[1] && p[0] >= 0 && p[1] < n && !(i === 3 && z === a); }); };
      var round = { r0: b.r0 - 1, r1: b.r1 + 1, c0: b.c0 - 1, c1: b.c1 + 1 }, was = merges(s).filter(function (q) { see(1); return meets(q, round); }).map(function (q) { var c = cell(s, q[0], q[1]); return [q, lined(c, sides(q[0], q[0] + q[2] - 1, q[1], q[1] + q[3] - 1))]; });
      cut(b.r0, b.r1, s.n).forEach(function (y) { var y0 = y[0] === b.r0 - 1 ? before : y[0] === b.r1 + 1 ? after : y[0], y1 = y0 === y[0] ? y[1] : y0; if (y0 >= 0) cut(b.c0, b.c1, s.m).forEach(function (x) { var ks = sides(y[0], y[0], x[0], x[0]); if (ks.length) s = dressed(s, [{ r0: y0, r1: y1, c0: x[0], c1: x[1] }], function (w) { return lined(w, ks, x[0] < b.c0 || x[0] > b.c1); }); }); });
      var g = open(s); was.forEach(function (x) { set(g, x[0][0], x[0][1], clad(val(s, x[0][0], x[0][1]), x[1], wornBy(s, s.co[x[0][1]]))); }); s = done(g);      // a merged cell's edges are those round it
    });
    hit = false; return s;
  }
  // every cell of the boxes answered anew by `fn(v)`, a column of a band never typed passed over (`only`: a kind; the bands that hold none of it too).
  // A column of a band that lies whole in a box, whose cells are words alone, is let go whole where they are to be empty
  function eachIn(s, bs, fn, only) {
    bs.forEach(function (b) {
      var g = open(s), i = only ? KINDS.indexOf(only) : -1, K = kept1(s); g.under = 1;
      for (var k = bandOf(s, b.r0); k < s.bands.length && s.at[k] <= b.r1; k++) for (var c = b.c0, B = s.bands[k]; c <= b.c1; c++) {
        var slot = s.co[c], arr = B.c[slot], h = B.h && B.h[slot], at = s.at[k]; see(1);
        if (!arr || (i >= 0 && !(h && h[i])) || (s.ro && s.ro[slot] && !s.lk)) continue;
        over(K, Math.max(at, b.r0), Math.min(at + B.n - 1, b.r1), function (x, y) {
          x -= at; y -= at; if (i < 0 && !(h && h.some(Boolean)) && x === 0 && y === B.n - 1) { mine(g, k).c[slot] = undefined; g.mine[k][slot] = 0; return; }
          for (; x <= y; x++) { var to = fn(arr[x]); if (to !== arr[x]) set(g, at + x, c, to); }
        });
      }
      s = done(g);
    });
    return s;
  }
  function emptied(s, bs) { return eachIn(s, bs, function (v) { var w = wears(v); return w ? dress({ t: "" }, w) : ""; }); }
  // clear the look ("look": look, number format, borders, the look of single words), the words ("words": what a cell wears stays) or both ("all")
  function clear(s, a) {
    var bs = boxesOf(s, a.box), w = a.what || "all";
    if (w !== "words") { s = border(s, { box: bs, what: "back" }); s = dressed(s, bs, function () { return BARE; }); s = eachIn(s, bs, function (v) { if (typeof v === "string" || !v.runs) return v; v = Object.assign({}, v); delete v.runs; return kept(v); }, "runs"); }
    if (w !== "look") s = emptied(s, bs);
    hit = w === "look" ? false : bs; return s;
  }
  // a box of cells made one, as the table's: its words those of its first cell that shows some, its look and number format its first cell's,
  // its edges those the box had round it; what else it covers is gone. Merged cells inside it are taken into it
  function merge(s, a) {
    var bs = boxes0(s, a.box, 1); if (whyMerge(s, a)) return s;
    bs.forEach(function (b0, x) { var b = x ? boxes0(s, b0, 1)[0] : b0; s = joined(s, b); }); hit = bs; return s;
  }
  function whyMerge(s, a) { return runs(s) && boxes0(s, a.box, 1).some(function (b) { return b.r1 > b.r0; }) ? SAY.mergeLeft : ""; }      // a cell across rows would put an end to the filter
  function inside(m, b) { return m[0] >= b.r0 && m[0] + m[2] - 1 <= b.r1 && m[1] >= b.c0 && m[1] + m[3] - 1 <= b.c1; }
  function joined(s, b) {
    var M = merges(s), tl = cell(s, b.r0, b.c0), br = cell(s, b.r1, b.c1).bd || {}, near = tl.bd || {}, bd = {}, first = null, r, c;
    if ((b.r0 === b.r1 && b.c0 === b.c1) || (tl.rs || 1) * (tl.cs || 1) === (b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1)) return s;
    for (r = b.r0; r <= b.r1 && !first; r++) for (c = b.c0; c <= b.c1 && !first; c++) { see(1); if (val(s, r, c) !== "" && /\S/.test(shows(s, r, c))) { first = cell(s, r, c); if (first.fm) { first.fm = toKept(s, first.fm); if (s.tr.length) first.g = s.tr.length; } } }
    ["t", "l"].forEach(function (k) { if (near[k] !== undefined) bd[k] = near[k]; }); ["r", "b"].forEach(function (k) { if (br[k] !== undefined) bd[k] = br[k]; });
    M = M.filter(function (q) { return !meets(q, b); });
    s = eachIn(s, [b], function () { return ""; });
    var g = Object.assign(open(s), { under: 1 }), v = { t: first ? first.t : "" }; if (first) ["fm", "ff", "fa", "g", "runs", "r"].forEach(function (k) { if (first[k] !== undefined) v[k] = first[k]; });
    set(g, b.r0, b.c0, clad(v, { f: tl.f, nf: tl.nf, bd: Object.keys(bd).length ? bd : undefined }, wornBy(s, s.co[b.c0])));
    M.push([b.r0, b.c0, b.r1 - b.r0 + 1, b.c1 - b.c0 + 1]); see(M.length);
    return next(done(g), { mg: { l: M.sort(inOrder), g: s.tr.length } });
  }
  // the merged cells in the boxes given back: the cells each covered wear its look and its number format
  function split(s, a) {
    var bs = boxesOf(s, a.box), out = [], rest = merges(s).filter(function (q) { see(1); if (!bs.some(function (b) { return meets(q, b); })) return true; out.push(q); return false; }); if (!out.length) return s;
    var was = out.map(function (q) { return [q, cell(s, q[0], q[1])]; }); s = next(s, { mg: rest.length ? { l: rest, g: s.tr.length } : null });
    was.forEach(function (x) {
      var q = x[0], w = x[1], g; s = dressed(s, [{ r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 }], function () { return { f: w.f, nf: w.nf }; });
      g = open(s); set(g, q[0], q[1], clad(val(s, q[0], q[1]), w, wornBy(s, s.co[q[1]]))); s = done(g);
    });
    hit = fillsOf(s).length ? out.map(function (q) { return { r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 }; }) : false; return s;      // (step FN2) an answer it was in the way of has room now, all of it
  }
  // ---- the table's own values changed: `change(v)` works on a copy of them as they now read (columns by place); cleaned by the one cleaner, held
  // by the columns' own numbers
  function valued(s, change) {
    var v = Object.assign({}, values(s)), was = values(s), by = function (q) { var x = Object.assign({}, q, { c: s.co[q.c] }); if (x.f !== undefined) x.f = s.co[x.f]; return x; }; hit = false;
    change(v); v = TR().tkeys(v, {}, s.n, s.m, ANYS); see(TKEYS.length); if (same(v, was)) return s;
    ["cv", "fl", "dv", "kd"].forEach(function (k) { if (v[k]) v[k] = v[k].map(by); }); if (v.gb) v.gb = by(v.gb); if (v.hc) v.hc = v.hc.map(function (c) { return s.co[c]; });
    var hr = v.hr ? { l: v.hr, g: s.tr.length } : null; delete v.hr; return next(s, { tv: Object.keys(v).length ? v : null, hr: hr });
  }
  // switches, style and the like by their names (`v`: { head, band, total, fcol, lcol, bcol, st, fit, cpad, fzr, fzc, fr, ... }; 0, "" or null: off, as every table
  // starts). The filter row and a frozen heading row put the header row on; the filter row off takes its filters along
  function setting(s, a) {
    if (s.lk && a.v && a.v.total !== undefined) s = byTotal(s, a.v.total, a.sums, a.divs);
    var was = values(s).fl, to = valued(s, function (v) { Object.keys(a.v || {}).forEach(function (k) { if (TKEYS.indexOf(k) < 0) return; if (a.v[k]) v[k] = a.v[k]; else delete v[k]; if (a.v[k] && (k === "fr" || k === "fzr")) v.head = 1; if (!a.v[k] && k === "fr") delete v.fl; }); });
    return same(values(to).fl, was) ? to : pressed(s, to);
  }
  // (step OE1) the total row of a sheet that takes looks alone is the one total row (`totalled`, step SV1), put on or taken away by its switch: worked out from the rows, never kept. `sums`
  // what each column adds up as; what the last cells wear stands at the end still: the line under a column
  function byTotal(s, on, sums, divs) {
    var n = s.n, src = SRC.get(s.bands), u = looks(s, ""), z = on ? n : n - 2, g, c, W, e; if (!!on === !!values(s).total || n < 2) return s;
    (on ? totalled(u, function (c) { return sums && sums[c]; }, true, divs || []) : [{ k: "delete", what: "row", from: n - 1, to: n - 1 }, { k: "set", v: { total: 0 } }]).forEach(function (a) { u = act(u, a); });
    g = open(u); for (c = 0; c < s.m && z > 0 && z < u.n; c++) { W = wornBy(s, s.co[c]); e = eff(val(s, n - 1, c), W); if (same(e, eff("", W))) continue; set(g, z, c, clad(val(u, z, c), e, W)); if (on) set(g, n - 1, c, clad(val(u, n - 1, c), eff("", W), W)); }
    u = done(g); if (src) SRC.set(u.bands, function (slot, r) { if (r < n) return src(slot, r); var k = bandOf(u, r), a = u.bands[k].c[slot]; return a ? a[r - u.at[k]] : ""; }); hit = null; return looks(u, s.lk);
  }
  function pressed(s, to) { if (to !== s) carry(s, to); var x = marked(to); if (x !== to) carry(to, x); hit = false; return x; }      // the formulas worked out so far go along: a filter changes no word
  function colsOf(s, a) { if (a.cols) return a.cols; var o = {}; boxesOf(s, a.box).forEach(function (b) { for (var c = b.c0; c <= b.c1; c++) o[c] = 1; }); return Object.keys(o).map(Number); }
  function ruleAt(l, c) { return (l || []).filter(function (r) { return r.c === c; })[0]; }
  // colour by value on the columns of the boxes: `rule` null: none; { k, ... } a rule of that kind (one of the same kind is changed, another keeps
  // the colour there was); values without `k` change the rule there is (null: given back). A figure's condition changed to another kind
  // starts from the column's own figures, as on a slide
  function byValue(s, a) {
    var x = a.rule, cols = colsOf(s, a);
    return valued(s, function (v) {
      var l = (v.cv || []).filter(function (r) { return cols.indexOf(r.c) < 0; });
      if (x) cols.forEach(function (c) {
        var was = ruleAt(v.cv, c), k = x.k || (was && was.k); if (!k) return;
        var r = was && was.k === k ? Object.assign({}, was) : Object.assign({ c: c, k: k }, k === "hi" ? { op: "gt", a: 0 } : k === "goal" && v.head && G.PORTAL.plot && G.PORTAL.plot.less(shows(s, 0, c)) ? { low: 1 } : {}, was && was.col ? { col: was.col } : {}), op = r.op;
        Object.keys(x).forEach(function (j) { if (j === "c") return; if (x[j] == null || (j === "low" && !x[j]) || (j === "col" && x[j] === "brand")) delete r[j]; else r[j] = x[j]; });
        if (was && was.k === "hi" && r.op !== op) {
          var F = facts(s, c), r2 = body(s)[0];
          if (r.op === "has") { if (!r.w) r.w = String(shows(s, a.at ? a.at[0] : r2, c)).trim().slice(0, 60) || "a"; }
          else if (r.op === "bt") { if (r.a == null) r.a = F.n ? F.lo : 0; if (r.b == null) r.b = Math.max(r.a, F.n ? F.hi : 10); }
          else if (r.a == null) { var fine = F.S.like && TR().isPer(F.S.like.x, F.S.like.nf) ? 1e4 : 100; r.a = F.n ? Math.round(F.tot / F.n * fine) / fine : 0; }
        }
        l.push(r);
      });
      v.cv = l;
    });
  }
  // a list or ticks in the columns of the boxes: `rule` null: words as typed; { k: "tick" } | { k: "list", v: [its values] } (none said: the column's own
  // words, thirty at the most, else Yes and No)
  function listed(s, a) {
    var x = a.rule, cols = colsOf(s, a), B = body(s, a.head);
    return valued(s, function (v) {
      var l = (v.dv || []).filter(function (r) { return cols.indexOf(r.c) < 0; });
      if (x) cols.forEach(function (c) {
        var r = { c: c, k: x.k }, seen = {}; if (x.k === "list") r.v = x.v || [];
        if (x.k === "list" && !x.v) { for (var i = B[0]; i < B[1] && r.v.length < 30; i++) { var t = cell(s, i, c).fm ? shows(s, i, c) : String(shows(s, i, c)); t = t.replace(/\s+/g, " ").trim(); see(1); if (t && !seen["~" + t.toLowerCase()]) { seen["~" + t.toLowerCase()] = 1; r.v.push(t); } } if (!r.v.length) r.v = ["Yes", "No"]; }
        l.push(r);
      });
      v.dv = l;
    });
  }
  // what a person says of the table's columns of figures (step R-Total-1, decision 10206): added up or averaged, by the columns' places; `kind` null: the rule says it again
  function kinded(s, a) { var cols = colsOf(s, a); return valued(s, function (v) { v.kd = (v.kd || []).filter(function (r) { return cols.indexOf(r.c) < 0; }).concat(a.kind ? cols.map(function (c) { return { c: c, k: a.kind }; }) : []); }); }
  // rows or columns hidden (those of the boxes; the header and the total row always show) and shown again (no box: every one; no `what`:
  // rows and columns)
  function hide(s, a) { return whyHide(s, a) ? s : valued(s, function (v) { if (a.what === "col") v.hc = (v.hc || []).concat(colsOf(s, a)); else v.hr = (v.hr || []).concat(rowsIn(s, a)); }); }
  function rowsIn(s, a) { var o = [], B = body(s, a.head), K = runs(s); boxesOf(s, a.box).forEach(function (b) { over(K, Math.max(b.r0, B[0]), Math.min(b.r1, B[1] - 1), function (r, z) { for (; r <= z; r++) o.push(r); }); }); see(o.length); return o; }
  function show(s, a) {
    var bs = a.box ? boxesOf(s, a.box) : null, out = function (l, x, y) { return bs ? (l || []).filter(function (i) { return !bs.some(function (b) { return i >= b[x] && i <= b[y]; }); }) : []; };
    return valued(s, function (v) { if (a.what !== "col") v.hr = out(v.hr, "r0", "r1"); if (a.what !== "row") v.hc = out(v.hc, "c0", "c1"); });
  }
  function tall(s, B) { return merges(s).some(function (q) { see(1); return q[2] > 1 && (!B || (q[0] < B[1] && q[0] + q[2] > B[0])); }); }
  function tall0(s, B) { return !s.own && tall(s, B); }      // on a data source's sheet a row under a merged cell says what it says (`says1`), so rows are filtered and hidden there one by one (step FF2)
  function whyHide(s, a) {
    if (a.what !== "col") return !rowsIn(s, a).length ? SAY.ends : tall0(s) ? SAY.hideRow : "";
    var cols = colsOf(s, a), H = values(s).hc || [], left = 0; for (var c = 0; c < s.m; c++) if (H.indexOf(c) < 0 && cols.indexOf(c) < 0) left++; if (left && s.og && s.og.c && s.co.length && !columns(s).some(function (c) { return cols.indexOf(c) < 0; })) return SAY.tieLeft;
    return !left ? SAY.keep : !s.own && merges(s).some(function (q) { return q[3] > 1 && cols.some(function (c) { return c >= q[1] && c < q[1] + q[3]; }); }) ? SAY.hideCol : "";
  }
  // rows grouped by a column (`by`; they are sorted by it, as a table's are; null: no longer grouped), its groups shut (`shut`: their words, "all", or
  // null: every one open)
  function group(s, a) {
    if (whySort(s, a)) return s;
    if (a.by != null) { if (a.head || s.own) s = setting(s, { v: { head: 1 } });      // a data source's first row is its headings, though no switch says so: never a row to be grouped (point F238, decision 9900)
      var to = sort(s, { by: [{ c: a.by }] }), h0 = hit; to = valued(to, function (v) { v.gb = { c: whole(a.by, 0, s.m - 1) }; }); hit = to.bands === s.bands ? false : h0; return to; }
    return valued(s, function (v) { if ("by" in a) delete v.gb; else if (v.gb) { var ks = a.shut === "all" ? groups(s).map(function (g) { return g.key; }) : a.shut; if (a.shut === "all" && !ks.length) return; v.gb = { c: v.gb.c }; if (ks) v.gb.shut = ks; } });
  }
  // a column's filter (`c`, `f`: as a table keeps one, { k: "v" | "gt" | "lt" | "bt" | "top", ... }; null: none of its own; no `c`: every filter cleared). A
  // filter put on puts the filter row on, and the header row with it; where the first row is the headings by its place (`head` 1: a data source's sheet) it only says so (`fr` 2), and no
  // header row's look is put on. Which rows show is found here and stays until a filter is pressed again (`again`: those there are, over the rows as they now stand)
  function filter(s, a) {
    if (whyFilter(s, a)) return s; if (a.again) { hit = false; return marked(s); }
    return pressed(s, valued(s, function (v) {
      v.fl = a.c == null ? [] : (v.fl || []).filter(function (r) { return r.c !== a.c; }); if (a.f && a.c != null) { v.fl.push(Object.assign({}, a.f, { c: a.c })); if (a.head && !v.head) v.fr = 2; else v.fr = v.head = 1; }
      if (v.fr === 2 && !v.fl.length) delete v.fr;
    }));
  }
  // a sheet whose headings stand under other rows (a title, a filter line: step WB1): what puts rows in order or leaves rows out takes the first row for the
  // headings, so it would carry the title and the headings in among the rows. Refused in words until the table's own place is known to the acts
  function whyFilter(s, a) { return a.f && s.low ? SAY.low : a.f && s.n < 2 ? SAY.filter : a.f && a.head && tall0(s, body(s, 1)) ? SAY.filterTall : ""; }
  // ---- sort. `by`: [{ c, down }], the first column first; the one rule of a table's order (PORTAL.canvas.order: figures before words, nothing last)
  // asked once a column from the last to the first, so rows it finds alike keep the order of the column before. `ordered` answers the
  // rows given in that order, nothing moved; the act moves whole rows with all their cells wear, their heights and what is hidden or merged
  // along them. A formula's references to its own row go with it, every other stays as it is written, as a table's do
  function ordered(s, rows, by) {
    by = (Array.isArray(by) ? by : []).filter(function (x) { return x && x.c >= 0 && x.c < s.m; });
    for (var i = by.length - 1; i >= 0; i--) { var c = by[i].c, own = lead(s, c), hand = Array.isArray(by[i].hand) && by[i].hand.length ? by[i].hand : null, keys = rows.map(function (r) { if (!own) return under1(s, r, c); var w = says1(s, r, c); return w ? TR().tkey(full(s, w[0], w[1])) : ""; }), was = rows; see(rows.length); if (by[i].top) { var T9 = new Set(dyed(s, c, [by[i].top])); keys = rows.map(function (r) { return T9.has(r) ? "0" : "1"; }); } else if (hand) keys = ownPlaces(keys, hand); rows = C().order({ keys: keys, down: !!by[i].down }).map(function (k) { return was[k]; }); }
    return rows;
  }
  // an order of one's own (step FL2, D36): each name's place in it, in digits all of one length, so the one rule of an order takes it as it takes a figure; an empty cell stays empty
  function ownPlaces(keys, hand) { var t = keys.map(function (k) { return String(k).trim(); }), M = G.PORTAL.names.places(hand, t); return t.map(function (k) { return k === "" ? "" : String(M.get(k)); }); }
  // ---- the colours a cell wears, as one sees them there (step FL2, D40): its fill ("g:"), its words' colour ("w:"), what a rule gives it by its value ("l:", a mark "i:"); a scale's shades and bars are none, nor is a
  // table's style. `dyesIn` a column's, the most met first: [[key, how many]]; `dyed` the rows that wear one of them. Read once a sheet and a column, and only where the column can wear any
  var DYED = new WeakMap();
  function dyes(s, r, c) {
    var V = values(s), t = V.cv && ruleAt(V.cv, c) ? tone(s, r, c, {}) : { f: look(s, r, c) }, f = t.f || {}, out = [], on = t.cv && t.cv.on; if (f.fill && f.fill !== "none") out.push("g:" + f.fill); if (f.c) out.push("w:" + f.c);
    if (on === true && !f.fill) out.push("l:" + (t.cv.col || "brand")); else if (on && on.lv) out.push("i:" + (on.lv === "up" ? "ok" : on.lv === "down" ? "bad" : "warn")); return out;
  }
  function dyeing(s, c) {
    var m = DYED.get(s), k = s.co[c], V, B, r, M, w; if (!m) DYED.set(s, m = {}); if (m[k]) return m[k]; M = m[k] = new Map(); V = values(s); w = wornBy(s, k).f; if (!(V.cv && ruleAt(V.cv, c)) && !holds(s, "f", { c: c }) && !(w && (w.fill || w.c))) return M;
    B = body(s, 1); for (r = B[0]; r < B[1]; r++) dyes(s, r, c).forEach(function (x) { var l = M.get(x); if (l) l.push(r); else M.set(x, [r]); }); see(B[1] - B[0]); return M;
  }
  function dyesIn(s, c) { return Array.from(dyeing(s, c)).map(function (x) { return [x[0], x[1].length]; }).sort(function (a, b) { return b[1] - a[1]; }); }
  function dyed(s, c, keys) { var M = dyeing(s, c), l = (keys || []).map(function (k) { return M.get(k) || []; }); if (l.length === 1) return l[0]; return Array.from(new Set([].concat.apply([], l))).sort(function (a, b) { return a - b; }); }
  // what a cell shows, one under a merged cell what that one shows; on a data source's sheet as its record has it (step FF2, decision 10198): in a column of names or days on each row the merged cell covers, in its first column
  // alone, in one of figures on its first row alone. `says1`: the cell that says it, null: none does. `mf` of a sheet: its columns' numbers -> whether they hold figures, as the record says (`namesIn`; `h` the row of its headings: what is merged there or over it is no row's); one it does not know by what stands in the merged cell
  function under1(s, r, c) { var w = says1(s, r, c); return w ? shows(s, w[0], w[1]) : ""; }
  function says1(s, r, c) {
    var w = s.mg ? under(s, r, c) : null, f; if (!w || (w[0] === r && w[1] === c)) return [r, c]; if (!s.own) return w; if (w[1] !== c || w[0] <= (s.mh || 0)) return null;
    f = s.mf && s.mf[s.co[c]]; if (f === undefined) f = !!TR().tnum(shows(s, w[0], c)); return f ? null : w;
  }
  // every cell merged over rows of the data taken apart, each row with what it says (`says1`): a name or a day on every one, a figure on its first alone; each wears what the merged cell wore. A data source's sheet alone
  // (step FF2): first in an act that moves or takes out rows and says `apart`, so both are one step of Undo. `aparts(s, a)`: whether such an act needs it and may be done with it
  var APARTS = new WeakMap();
  function asunder(s) {
    if (!s.own || !s.mg) return s; if (APARTS.has(s)) return APARTS.get(s); var B = body(s, 1), out = [], rest = merges(s).filter(function (q) { see(1); if (q[2] < 2 || q[0] < B[0] || q[0] >= B[1]) return true; out.push(q); return false; }), g; if (!out.length) return s;
    g = Object.assign(open(s), { under: 1 }); out.forEach(function (q) {
      var v = val(s, q[0], q[1]), W = wornBy(s, s.co[q[1]]), w = cell(s, q[0], q[1]), t = isFm(v) ? shows(s, q[0], q[1]) : typeof v === "string" ? v : v.t, r, c;
      for (r = q[0]; r < q[0] + q[2]; r++) for (c = q[1]; c < q[1] + q[3]; c++) set(g, r, c, r === q[0] && c === q[1] ? clad(v, w, W) : clad(says1(s, r, c) ? t : "", { f: w.f, nf: w.nf }, wornBy(s, s.co[c])));
    });
    g = next(done(g), { mg: rest.length ? { l: rest, g: s.tr.length } : null }); APARTS.set(s, g); return g;
  }
  function aparts(s, a) { return asunder(s) !== s && (a.k === "once" || !!why(s, Object.assign({}, a, { apart: 0 }))) && !why(s, Object.assign({}, a, { apart: 1 })); }
  var TAKESAPART = { sort: 1, group: 1, once: 1 };
  function figured1(s, mf, h) { return next(s, { mf: mf, mh: h || 0 }); }
  // the merged cells of a table that leaves the app: `rows`, `cols` the lines of the sheet it holds, in their order -> { merges: [[row, column, rows, columns]] by their places in it: those that go whole and stand together,
  // words: [[row, column of it, the sheet's row, the sheet's column]]: a cell of one that comes apart (`apart`: every one, for a text, which has none) and the cell that says what it says (`says1`) }
  function joins(s, rows, cols, apart) {
    var out = { merges: [], words: [] }, M = merges(s).filter(function (q) { return q[2] * q[3] > 1; }), at, to = new Map(); if (!M.length) return out; at = new Map(); rows.forEach(function (r, i) { at.set(r, i); }); cols.forEach(function (c, i) { to.set(c, i); }); see(rows.length);
    M.forEach(function (q) {
      var r0 = at.get(q[0]), c0 = to.get(q[1]), all = !apart && r0 !== undefined && c0 !== undefined, i, w, p; for (i = 1; all && i < q[2]; i++) all = at.get(q[0] + i) === r0 + i; for (i = 1; all && i < q[3]; i++) all = to.get(q[1] + i) === c0 + i;
      if (all) { out.merges.push([r0, c0, q[2], q[3]]); return; } if (c0 === undefined) return; for (i = 1; i < q[2]; i++) if ((p = at.get(q[0] + i)) !== undefined && (w = says1(s, q[0] + i, q[1]))) out.words.push([p, c0, w[0], w[1]]);
    }); return out;
  }
  function whySort(s, a) { if (a.k === "group" && a.by == null) return ""; if (s.low) return SAY.low; if (s.og && s.og.r && tiesOf(s).r.length) return SAY.tieSort; var g = a.k === "group", B = body(s, a.head || (g && s.own)); return tall(s, B) && !(a.look && s.own) ? (g ? SAY.groupTall : SAY.sortTall) : !g && merges(s).some(function (q) { see(1); if (q[0] < B[0] || q[0] >= B[1]) return false; for (var c = q[1]; c < q[1] + q[3]; c++) if (inOrder1(s, c, a.head)) return true; return false; }) ? SAY.merged : B[1] - B[0] < 2 ? (g ? SAY.groupFew : SAY.sortFew) : s.co.some(function (x, c) { return few1(s, c, a.head) === 2; }) ? SAY.sortLone : whyOver(s, a); }
  // (step FN2) the answer that lies over a column's sorted rows, [row, column, rows, columns] of it, or null: its columns stay where they stand and it is worked out anew of the rows in their new order. Such a column
  // that also holds typed words there is not sorted, nor is the sheet put in order by it: both said (`liesSort`, `liesBy`)
  function overRows(s, c, head) { if (!fillsOf(s).length) return null; var B = body(s, head || s.own); return lying(s, [B[0], B[1] - 1], [c, c]).filter(function (q) { return c >= q[1] && c < q[1] + q[3] && q[0] < B[1] && q[0] + q[2] > B[0]; })[0] || null; }
  function whyOver(s, a) {
    if (!fillsOf(s).length) return ""; var by = a.k === "group" ? [{ c: a.by }] : a.by, B = body(s, a.head || s.own), c, q, r, L = lying(s); for (c = 0; Array.isArray(by) && c < by.length; c++) if ((q = by[c] && overRows(s, by[c].c, a.head))) return liesSaid(SAY.liesBy, q);
    for (c = 0; c < s.m; c++) { q = overRows(s, c, a.head); if (!q) continue; for (r = B[0]; r < B[1]; r++) { var v = val(s, r, c); see(1); if (v === "" || (typeof v !== "string" && v.t === "" && typeof v.fm !== "string") || L.some(function (y) { return y[0] === r && y[1] === c; })) continue; return liesSaid(SAY.liesSort, q); } } return "";
  }
  function liesSaid(t, q) { return t.replace("{a}", F().addr(q[0], q[1])); }
  // a column made by one formula that reads other rows (a running total, the change to the row above) says something of the order the rows stand in: its formulas keep their places as rows are
  // put in order, and are worked out for the new one (step SO1). Every other formula goes with its row, what it reads of its own row with it, what it reads elsewhere where it stands
  function inOrder1(s, c, head) { if (overRows(s, c, head)) return true; var m = s.ct[0][s.co[c]] && typeof made === "function" ? made(s, c) : null; if (m ? m.own || !F().ranks(m.text, m.r) : few1(s, c, head) !== 1) return false;
    var slot = s.co[c]; see(s.n); return !s.bands.some(function (b) { return !!b.c[slot] && b.c[slot].some(function (v) { return typeof v !== "string" && !!v.ff; }); });      // a figure kept from a file is its row's, whatever its formula said there (step MS1b)
  }
  // a column of one or two formulas is too few for `made` to know what they share (point F273, decision 9902): 1 where one of them says something of the order and nothing else stands
  // in the column: they keep their places as above; 2 where typed words or figures stand beside it: they would go with their rows and it would be wrong wherever it stood, so the sort is not done and says why; 0 none
  var FEW = new WeakMap();
  function few1(s, c, head) {
    var slot = s.co[c], n = s.ct[0][slot] || 0, kept = FEW.get(s), key = c + (head ? "h" : ""), B, L = [], k, r, other = 0; if (!n || n > 4 || (s.ro && s.ro[slot])) return 0; if (!kept) FEW.set(s, kept = {}); if (kept[key] !== undefined) return kept[key]; if (typeof made !== "function" || made(s, c)) return (kept[key] = 0);
    if (overRows(s, c, head)) return (kept[key] = 1); B = body(s, head || s.own); for (k = 0; k < s.bands.length; k++) if (s.bands[k].h && s.bands[k].h[slot] && s.bands[k].h[slot][0]) for (r = Math.max(B[0], s.at[k]); r < Math.min(B[1], s.at[k] + s.bands[k].n); r++) { see(1); if (isFm(val(s, r, c))) L.push(r); }
    if (!L.length || L.length > 2 || !L.some(function (r) { return !val(s, r, c).ff && F().steps(fmOf(s, val(s, r, c)), r); })) return (kept[key] = 0);
    for (k = 0; k < s.bands.length && !other; k++) if (s.bands[k].c[slot]) for (r = Math.max(B[0], s.at[k]); r < Math.min(B[1], s.at[k] + s.bands[k].n) && !other; r++) { see(1); if (L.indexOf(r) < 0 && stands(s, r, c)) other = 1; }
    return (kept[key] = other ? 2 : 1);
  }
  // what was typed over cells of such a column stays where it stands as well, and that is said: after the sort `a` of `s` ("" when there is none)
  function stayed(s, a) {
    var B = body(s, a.head), out = []; for (var c = 0; c < s.m; c++) {
      if (!inOrder1(s, c, a.head)) continue; var n = 0; for (var r = B[0]; r < B[1]; r++) { var v = val(s, r, c); if (!isFm(v) && /\S/.test(typeof v === "string" ? v : v.t)) n++; } see(B[1] - B[0]); if (!n) continue;
      var name = String(shows(s, 0, c)).trim() || F().colAZ(c); out.push(n === 1 ? "1 typed figure in " + name + " stayed in its place." : apartBy3(String(n)) + " typed figures in " + name + " stayed in their places.");
    }
    return out.slice(0, 2).join(" ");
  }
  function worn1(v, w) {
    var y = typeof v === "string" ? { t: v } : Object.assign({}, v); DRESS.concat("r").forEach(function (k) { if (typeof w !== "string" && w[k] !== undefined) y[k] = w[k]; else delete y[k]; }); return kept(y);
  }
  function sort(s, a) {
    if (whySort(s, a)) return s;
    // (step TE2c) with a filter on every row is put in order, as on a slide, each with its mark: those that show stand sorted, and still do once the filter goes
    var B = body(s, a.head), rows = [], r, T = typeof addsTail === "function" ? addsTail(s) : -1; if (T > B[0]) B = [B[0], T]; for (r = B[0]; r < B[1]; r++) rows.push(r);      // (step R-Twice) a written total under the data stays under it, as the Total row does
    var to = ordered(s, rows, a.by), at = {}, moved = false, i; to.forEach(function (r, k) { if (r !== B[0] + k) moved = true; }); if (!moved) return s;
    at = new Int32Array(s.n); for (r = 0; r < s.n; r++) at[r] = r; to.forEach(function (r, k) { at[r] = B[0] + k; });      // where each row goes
    var from = new Int32Array(s.n); for (r = 0; r < s.n; r++) from[at[r]] = r;
    var bands = s.bands.map(function (b) { return { n: b.n, c: [] }; }), len = s.tr.length, X0 = s.bands.some(function (b) { return b.x; }), outs = X0 ? new Uint8Array(s.n) : null;
    if (X0) { s.bands.forEach(function (b, k) { if (b.x) outs.set(b.x, s.at[k]); }); bands.forEach(function (b, k) { var x = new Uint8Array(b.n), any = 0; for (i = 0; i < b.n; i++) if (outs[from[s.at[k] + i]]) any = x[i] = 1; if (any) b.x = x; }); }
    s.co.forEach(function (slot, c1) {
      var stays1 = inOrder1(s, c1, a.head), bare1 = stays1 && s.ct.every(function (x, i1) { return !i1 || !x[slot]; });      // its formulas stay, what its cells wear goes with their rows
      if (bare1) { for (var k1 = 0; k1 < bands.length; k1++) { var a1 = s.bands[k1].c[slot], h1 = s.bands[k1].h && s.bands[k1].h[slot]; if (a1) bands[k1].c[slot] = a1; if (h1) (bands[k1].h = bands[k1].h || [])[slot] = h1; } return; }
      var flat = new Array(s.n), any = false, k;
      for (k = 0; k < s.bands.length; k++) { var arr = s.bands[k].c[slot]; if (arr) any = true; for (i = 0; i < s.bands[k].n; i++) flat[s.at[k] + i] = arr ? arr[i] : ""; } if (!any) return; see(s.n);
      var more1 = s.ct.some(function (x) { return x[slot] > 0; });
      for (k = 0; k < bands.length; k++) {
        var out = new Array(bands[k].n), hs = null; for (i = 0; i < out.length; i++) {
          var r0 = from[s.at[k] + i], r1 = s.at[k] + i, v = stays1 && r0 !== r1 ? worn1(flat[r1], flat[r0]) : flat[r0];
          if (more1 && typeof v !== "string") { if (typeof v.fm === "string" && r0 !== r1 && !stays1) v = Object.assign({}, v, { so: (v.so || []).concat([[len, r0, r1, s.n, s.m]]) }); if (!hs) hs = noughts(NK); for (var j = 0, b = kinds(v); j < NK; j++) if (b & (1 << j)) hs[j]++; }
          out[i] = v;
        }
        bands[k].c[slot] = out; if (hs) (bands[k].h = bands[k].h || [])[slot] = hs;
      }
    });
    var rh = {}; Object.keys(s.rh).forEach(function (k) { rh[at[+k]] = s.rh[k]; });
    var M = merges(s).map(function (q) { return [at[q[0]], q[1], q[2], q[3]]; }).sort(inOrder), H = s.hr ? through(s, s.hr, hiddenGo).l.map(function (r) { return at[r]; }).sort(function (a, b) { return a - b; }) : null;
    hit = null; var res = next(s, { bands: bands, rh: rh, mg: M.length ? { l: M, g: len } : null, hr: H && H.length ? { l: H, g: len } : null });
    if (s.own && !s.all && !s.lead && typeof addsKnown === "function") { var A = addsUp(s), bare2 = new Set(A.bare); addsKnown(res, A.rows.filter(function (r) { return !bare2.has(r); }).map(function (r) { return at[r]; })); }      // (step R-Twice) which rows hold a word for a total goes along with them, so no cell is read again for it
    return res;
  }
  // ---- find and replace, by the table's one rule of what is looked for (`tmatch`). `o` { box (none: the whole sheet; several too), from, to: only
  // those rows (a run, so the page keeps its turn), whole: 1 whole words alone, cell: 1 the whole cell, caps: 1 capitals as typed, in: "typed" (none said: what is
  // typed in a cell, a formula its text) | "shown" (what it shows, written by its format) } -> [[row, column]] in reading order
  function find(s, w, o) {
    o = o || {}; var M = TR().tmatch(w, o), out = [], a = whole(o.from, 0, s.n - 1), z = o.to == null ? s.n - 1 : whole(o.to, 0, s.n - 1), one = new Map(); if (!M) return out;
    var hits = function (t) { var y = one.get(t); if (y === undefined) { y = M.hit(t); if (one.size < 20000) one.set(t, y); } return y; }, shown = o.in === "shown", had = {};
    (o.box ? boxesOf(s, o.box) : [{ r0: 0, r1: s.n - 1, c0: 0, c1: s.m - 1 }]).forEach(function (b, x, all) {
      for (var r = Math.max(a, b.r0); r <= z && r <= b.r1; r++) for (var c = b.c0; c <= b.c1; c++) {
        var v = val(s, r, c); see(1); if (v === "") continue;
        if (hits(shown ? tells(s, r, c).t : raw(s, r, c)) && !(all.length > 1 && had[r + "," + c])) { if (all.length > 1) had[r + "," + c] = 1; out.push([r, c]); }
      }
    });
    return out.sort(inOrder);
  }
  // what is found gives way to `by`, in one act: in the cells named (`cells`: what `find` gave, in as many runs as it took), else wherever `find` finds
  // it. It is what is typed that changes (a formula's text), never what a format writes; looking in what shows, a formula is left
  function replace(s, a) {
    var M = TR().tmatch(a.w, a), g = open(s), hits = [], len = s.tr.length; if (!M) return s;
    var K = Array.isArray(a.cells) ? null : runs(s);
    (Array.isArray(a.cells) ? a.cells : find(s, a.w, a)).forEach(function (p) {
      if (K && !K.has(p[0])) return;
      var v = val(s, whole(p[0], 0, s.n - 1), whole(p[1], 0, s.m - 1)), fm = isFm(v), y = typeof v === "string" ? { t: v } : Object.assign({}, v); see(1); if (fm && a.in === "shown") return;
      if (fm) { y.fm = fmSeen(s, v); delete y.sh; delete y.so; if (len) y.g = len; else delete y.g; } if (y.runs) y.runs = y.runs.map(function (r) { return Object.assign({}, r); });
      if (!TR().treplOne(y, M, a.by, ANYS.cell)) return; if (isFm(y)) y.fm = toKept(s, y.fm); else { delete y.g; TR().tperIn(y, eff(v, wornBy(s, s.co[p[1]])).nf); } set(g, p[0], p[1], kept(y)); hits.push({ r0: p[0], r1: p[0], c0: p[1], c1: p[1] });
    });
    hit = hits.length > 200 ? null : hits; return done(g);
  }
  // ---- what one cell shows, asked for the cell alone when it is drawn (step TE1c): the table's own rules (`tword`, `cvLit`) with a column's facts beside
  // them. A column's facts (its total, its least and most figure, the last of the top ones, how often its words are met) are worked out
  // band by band from what its cells say, each band's kept with the very list it was worked out of: a cell typed makes one new list,
  // so one band is read again and every other column keeps its own. A band that holds formulas keeps its facts until a result of that
  // column is forgotten (PORTAL.formula's `turn`)
  function full(s, r, c) {
    var q = cell(s, r, c), v = q.ff || (q.fm === undefined && q.t) || (s.mg && isUnder(s, r, c)) ? null : result(s, r, c); if (!v) return q;
    var y = Object.assign({}, q, { t: v.t, calc: 1 }); delete y.fm; if (v.v && v.v.e) y.err = v.v.e; return y;
  }
  var BANDS = new WeakMap(), COLS = new WeakMap(), WORKS = {
    all: function (each) { var F = TR().tfact0(), add = TR().tfact; each(function (c) { add(F, c); }); return F; },
    figs: function (each) { var l = []; each(function (c) { var x = c.t === "" ? null : TR().cvFig(c); if (x) l.push(x.v); }); return l.sort(function (a, b) { return a - b; }); },
    many: function (each) { var M = new Map(); each(function (c) { var k = TR().cvKey(c); if (k) M.set(k, (M.get(k) || 0) + 1); }); return M; },
    role: function (each) { var o = { v: false, no: false }; each(function (c) { if (c.r === "v") o.v = true; else if (c.t) o.no = true; }); return o; }
  };
  // `rows` (step TE2b): a list of rows from the top down, of which a..b stand in that band; what is read of them is kept in that list's own book
  function bandOfFacts(s, k, c, a, b, book, rows) {
    var B = s.bands[k], slot = s.co[c], arr = B.c[slot]; if (!arr) return null;
    var nf = wornBy(s, slot).nf, K = B.h && B.h[slot] && B.h[slot][0] ? calc(s) : null, turn = K ? K.turn(c) : "", e = book.get(arr);
    if (!e || e.a !== a || e.b !== b || e.nf !== nf || e.K !== K || e.turn !== turn) { e = { a: a, b: b, nf: nf, K: K, turn: turn }; book.set(arr, e); } return e;
  }
  function inBand(s, k, c, a, b, what, book, rows) {
    s = shown(s); var e = bandOfFacts(s, k, c, a, b, book || BANDS, rows), arr = s.bands[k].c[s.co[c]], at = s.at[k]; if (!e) return null;
    if (e[what] === undefined) { var may = (s.way || s.own) && !(e.nf && e.nf.k === "text"); see(b - a + 1); e[what] = WORKS[what](function (fn) { for (var i = a; i <= b; i++) { var r = rows ? rows[i] - at : i, v = arr[r]; fn(typeof v === "string" ? { t: may && at + r > 0 && /\d[eE]/.test(v) && wayCol(s, c) ? powered(v) : v, nf: e.nf } : full(s, at + r, c)); } }); }      // (`may`: a figure with its power of ten as its plain digits, point F347)
    return e[what];
  }
  // where a column's facts are read, a piece a band: [band, from, to, book, rows]. Every row under the header and over the total row; or the rows of a `plan`, which run from the top down
  var CUTS = new WeakMap();
  function pieces(s, rows, head) {
    var B = body(s, head), out = [], k, i, j; if (rows) {
      var x = CUTS.get(rows); if (x.l) return x.l; x.l = out; see(s.bands.length);
      for (i = 0; i < rows.length; i = j) { k = bandOf(s, rows[i]); var end = s.at[k] + s.bands[k].n, lo = i, hi = rows.length; while (lo < hi) { var mid = (lo + hi) >> 1; if (rows[mid] < end) lo = mid + 1; else hi = mid; } j = lo; out.push([k, i, j - 1, x.book, rows]); }
      return out;
    }
    for (k = B[1] > B[0] ? bandOf(s, B[0]) : s.bands.length; k < s.bands.length && s.at[k] < B[1]; k++) out.push([k, Math.max(0, B[0] - s.at[k]), Math.min(s.bands[k].n, B[1] - s.at[k]) - 1, BANDS]); see(out.length); return out;
  }
  // ---- what a heading's buttons ask of its column (step TE2c), read a band and kept with the band's own list as every fact is, the first row always
  // the headings: `offer(s, c, kind)` what its filter offers, { kind: "text", list: [[words, how many], ...] the commonest first, the empty cells last (what a cell shows, trimmed) } |
  // { kind: "num", lo, hi, per: its figures are per cents } | { kind: "month", list: [["2026-03", how many], ...] in their order }; `kind` is what the column is, and
  // stands where nine of ten of its words are such, else its words are ticked. `stood(s, c, down)`: whether the rows that show stand in the order a sort by it gives
  WORKS.words = function (each) { var M = new Map(); each(function (c) { var t = String(c.t).trim(); M.set(t, (M.get(t) || 0) + 1); }); return M; };
  WORKS.kin = function (each) { var o = { by: {}, w: 0, n: 0, m: 0, lo: Infinity, hi: -Infinity, per: null }; each(function (c) { if (!/\S/.test(c.t)) return; o.w++; if (c.nf && c.nf.k === "text") return; var x = TR().tnum(c.t); if (x) { o.n++; if (x.v < o.lo) o.lo = x.v; if (x.v > o.hi) o.hi = x.v; if (o.per === null) o.per = TR().isPer(x, c.nf); } else if (TR().monthKey(c.t)) o.m++; else united(o.by, c); }); return o; };
  WORKS.months = function (each) { var M = new Map(); each(function (c) { var k = TR().monthKey(c.t); if (k) M.set(k, (M.get(k) || 0) + 1); }); return M; };
  WORKS.stood = function (each) { var O = C().order, o = { a: null, z: null, up: true, down: true }; each(function (c) { var k = O.rank(TR().tkey(c)); if (o.z) { if (O.apart(o.z, k) > 0) o.up = false; if (O.apart(o.z, k, true) > 0) o.down = false; } else o.a = k; o.z = k; }); return o; };
  // whether one of these columns holds words a tick does not say (step SV1): anything but yes, no and empty cells; read a band and kept with it
  // -> how many cells that is; what stands over headings that are not the sheet's first row, and the headings themselves, is none of them
  function odd(t) { return /\S/.test(t) && !TR().ttick(t) && !TR().tunticked(t); }
  WORKS.wordy = function (each) { var n = 0; each(function (c) { if (odd(String(c.t))) n++; }); return n; };
  function wordy(s, cols) { return cols.reduce(function (n, c) { n += ofHead(s, c, "wordy").reduce(function (a, b) { return a + (b || 0); }, 0); for (var r = 1; r <= (s.low || 0) && r < s.n; r++) if (odd(String(shows(s, r, c)))) n--; return n; }, 0); }
  var HEADS = new WeakMap();
  function ofHead(s, c, what, rows) { return pieces(s, rows, 1).map(function (p) { return inBand(s, p[0], c, p[1], p[2], what, rows ? p[3] : HEADS, p[4]); }); }      // null: a column of a band never typed
  function counted(l) { var M = new Map(); l.forEach(function (m) { if (m) { see(m.size); m.forEach(function (n, k) { M.set(k, (M.get(k) || 0) + n); }); } }); return Array.from(M); }
  function offer(s, c, kind, sure) {      // `sure`: the place knows what the column is, so half of its words are enough (step FL2: days with words among them have their ready times in Edit as in the view)
    var most = sure ? 0.5 : 0.9, o = { w: 0, n: 0, m: 0, lo: Infinity, hi: -Infinity, per: null }; if (kind !== "text") ofHead(s, c, "kin").forEach(function (x) { if (!x) return; o.w += x.w; o.n += x.n; o.m += x.m; o.lo = Math.min(o.lo, x.lo); o.hi = Math.max(o.hi, x.hi); if (o.per === null) o.per = x.per; });
    if (kind === "num" && o.w && o.n >= o.w * most) return { kind: "num", lo: o.lo, hi: o.hi, per: !!o.per };
    if (kind === "month" && o.w && o.m >= o.w * most) return { kind: "month", list: daysIn(s, c) || counted(ofHead(s, c, "months")).sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }) };
    var ps = pieces(s, undefined, 1), l = counted(overTold(s, c, ofHead(s, c, "words").map(function (m, i) { return m || new Map([["", ps[i][2] - ps[i][1] + 1]]); })));
    return { kind: "text", list: l.sort(function (a, b) { return (a[0] === "") - (b[0] === "") || b[1] - a[1]; }) };
  }
  // the words of a column of a data source's sheet with those under a merged cell counted as that cell's (step FF2): a filter's list says "North 3", as the filter keeps three rows
  function overTold(s, c, maps) {
    if (!s.own || !s.mg) return maps; var B = body(s, 1), more = new Map(), n = 0; merges(s).forEach(function (q) { var a = Math.max(q[0] + 1, B[0]), z = Math.min(q[0] + q[2], B[1]), w, t; if (q[1] !== c || q[2] < 2 || z <= a) return; w = says1(s, a, c); if (!w) return; t = shows(s, w[0], w[1]); if (t === "") return; more.set(t, (more.get(t) || 0) + z - a); n += z - a; }); if (!n) return maps;
    maps = maps.map(function (m) { var k = m.get("") || 0, out; if (!n || !k) return m; out = new Map(m); if (k > n) out.set("", k - n); else out.delete(""); n -= Math.min(k, n); return out; }); return maps.concat([more]);
  }
  // a column of dates written with their days (step IN2): each month with its days under it, as their cells say them, then the words that are no date; null: months alone
  function daysIn(s, c) {
    var any = false, M = {}, out = [], ps = pieces(s, undefined, 1), l = counted(overTold(s, c, ofHead(s, c, "words").map(function (m, i) { return m || new Map([["", ps[i][2] - ps[i][1] + 1]]); })));
    l.forEach(function (w) { var k = TR().monthKey(w[0]), t = TR().dayAlone(w[0]), g = t.match(/\d+/g) || [], x = k && (g.length > 2 || (g.length === 2 && /[^\d\s.\/-]{3}/.test(t))), at; if (!k) { out.push(w); return; } any = any || !!x; at = M[k] || (M[k] = { n: 0, d: {} }); at.n += w[1]; if (x) at.d[t] = (at.d[t] || 0) + w[1]; });
    if (!any) return null; var when = function (t) { return TR().tdate(t).v; };
    return Object.keys(M).sort().map(function (k) { var d = Object.keys(M[k].d); return [k, M[k].n].concat(d.length ? [d.sort(function (a, b) { return when(a) - when(b); }).map(function (t) { return [t, M[k].d[t]]; })] : []); }).concat(out.sort(function (a, b) { return (a[0] === "") - (b[0] === "") || b[1] - a[1]; }));
  }
  // how a value of a column is written: as the first of its cells that has a number format says (a filter's list and its chip show what the cells show)
  function lead(s, c) { var nf = wornBy(s, s.co[c]).nf || null, r, n = Math.min(s.n, 1000); if (!nf && holds(s, "nf", { c: c })) for (r = 1; r < n && !nf; r++) nf = eff(val(s, r, c), BARE).nf || null; return nf; }
  // a column's words as they are read where no form is known, its kind and a save (step TE3b): null as they stand; "text": every one of them is
  // written as words, so the column names things; else fn(words), its `form` named: a duration, a fraction and a power of ten as plain digits
  function readAs(s, c) {
    // under a tick every yes is one and every no is one, said as the column first says it, so a chart counts yes, Yes and TRUE together; what is typed stays (step MN1)
    if ((values(s).dv || []).some(function (d) { return d.c === c && d.k === "tick"; })) { var yes = "", no = "", i, w; for (i = 1; i < Math.min(s.n, 1000) && !(yes && no); i++) { w = shows(s, i, c).trim(); if (!w) continue; if (TR().ttick(w)) yes = yes || w; else if (TR().tunticked(w)) no = no || w; } return function (t) { return !/\S/.test(t) ? t : TR().ttick(t) ? yes || t : TR().tunticked(t) ? no || t : t; }; }
    var nf = lead(s, c), k = nf && nf.k, W = wornBy(s, s.co[c]), r, n = Math.min(s.n, 1000), v; if (/^(dur|frac|sci)$/.test(k)) { v = function (t) { return TR().tkey({ t: t, nf: nf }); }; v.form = k; return v; } if (k !== "text") return null;
    for (r = 1; r < n; r++) { v = val(s, r, c); if (/\S/.test(typeof v === "string" ? v : v.t || v.fm) && (eff(v, W).nf || BARE).k !== "text") return null; } return "text";
  }
  function writes(s, c) { var nf = lead(s, c); return function (t) { return nf ? TR().tword({ t: t, nf: nf }).t : t; }; }
  var TAILED = new WeakMap();
  function stood(s, c, down) {
    var K = runs(s), last = null, O = C().order, k = down ? "down" : "up", nil = O.rank("");
    var T = K || typeof addsTail !== "function" ? -1 : addsTail(s), L = T < 0 ? ofHead(s, c, "stood", K ? K.rows : undefined) : pieces(s, undefined, 1).filter(function (p) { return s.at[p[0]] + p[1] < T; }).map(function (p) { return inBand(s, p[0], c, p[1], Math.min(p[2], T - 1 - s.at[p[0]]), "stood", TAILED); });      // (step R-Twice) the written total under the data is none of the order
    return L.every(function (x) { x = x || { a: nil, z: nil, up: true, down: true }; if (!x.a) return true; var ok = x[k] && (!last || O.apart(last, x.a, !!down) <= 0); last = x.z; return ok; });
  }
  // The two forms of a column's filter (step TE2c): the table's (`flOf`: { c, k, ... }) is the one that is kept, with a slide's table and with a sheet. The one list
  // that shows a filter speaks in what is ticked and in two ends ({ in: [words] }, { min, max }, { from, to }: the grid's form, which a file's rows keep for the visit):
  // `filterOf(c, x)` reads that into the table's, null where it filters nothing; `filterAs(f)` gives it back, null for a condition the list has no field for (`gt`, `lt`, `top`)
  function filterOf(c, x) {
    x = x || {}; if (x.dye) return x.dye.length ? { c: c, k: "dye", v: x.dye.slice() } : null; if (x.r) return { c: c, k: "r", r: x.r }; if (Array.isArray(x.in)) return x.in.length ? { c: c, k: "v", v: x.in.map(String) } : null; var f = { c: c, k: "min" in x || "max" in x ? "bt" : "mo" }, a = f.k === "bt" ? x.min : x.from, b = f.k === "bt" ? x.max : x.to, none = function (v) { return v === undefined || v === null || v === ""; };
    if (none(a) && none(b)) return null; if (!none(a)) f.a = a; if (!none(b)) f.b = b; return f;
  }
  function filterAs(f) { if (!f) return {}; var o = {}; if (f.k === "v") return { in: f.v.slice() }; if (f.k === "r") return { r: f.r }; if (f.k === "dye") return { dye: f.v.slice() }; if (f.k !== "bt" && f.k !== "mo") return null; if (f.a !== undefined) o[f.k === "bt" ? "min" : "from"] = f.a; if (f.b !== undefined) o[f.k === "bt" ? "max" : "to"] = f.b; return o; }
  // a column's facts: of every row under the header and over the total row, or of the rows given alone (`rows`: what `order` answered, the rows that show;
  // or a grouped sheet's `plan`, whose rows of subtotals count for a colour by value as they do in a table)
  // whether a column holds figures alone, for a small chart beside it: in a data source's sheet its first row is the headings, whatever the table's own switch says (step OE1: a heading counted as a word, so none ever drew)
  // (counted a band, and kept with it: a cell typed counts one band of one column again; the answer for the whole column stays with the sheet, since several cards of one paint ask it
  // and each walk goes over every band, point F270; a column that holds a formula is asked each time: what it shows can change while the sheet stands)
  var FIGD = new WeakMap();
  function figd(s, c, rows) {
    if (!s.own || values(s).head) return facts(s, c, rows).fig; if (has(s, c)) return figures(s, c, 1) > 0;
    var l = FIGD.get(s); if (!l) FIGD.set(s, l = []); if (l[c] === undefined) l[c] = figures(s, c, 1) > 0; return l[c];
  }
  function sparks(s, c) { var L = columns(s), at = L.indexOf(c), g = at < 0 ? [0, -1] : TR().sparkAt(at, L.length, undefined, function (j) { return figd(s, L[j]); }); return g[1] - g[0] + 1 - (at >= g[0] && at <= g[1] ? 1 : 0); }      // how many columns of figures a small chart put on column c would draw
  function facts(s, c, rows) {
    var book = COLS.get(rows || s); if (!book || (rows && book.s !== s)) { book = { s: rows ? s : 0 }; COLS.set(rows || s, book); } if (book[c]) return book[c];
    var g = rows && rows.sub ? rows : null, list = g ? g.open : rows, cut = !list || CUTS.has(list) ? pieces(s, list) : null, own = {};
    var of = function (what) {
      if (own[what]) return own[what];
      var l = own[what] = cut ? cut.map(function (p) { return inBand(s, p[0], c, p[1], p[2], what, p[3], p[4]); }).filter(Boolean) : [WORKS[what](function (fn) { see(list.length); list.forEach(function (r) { fn(full(s, r, c)); }); })];
      if (g) l.push(WORKS[what](function (fn) { subcells(s, g, c).forEach(fn); })); return l;
    };
    var F = TR().tfact0(), S = F.S;
    of("all").forEach(function (x) {
      var y = x.S; S.v += y.v; S.any = S.any || y.any; S.all = S.all && y.all; S.like = S.like || y.like; S.d = Math.max(S.d, y.d); S.grp = S.grp || y.grp;
      F.lo = Math.min(F.lo, x.lo); F.hi = Math.max(F.hi, x.hi); F.big = Math.max(F.big, x.big); F.n += x.n; F.tot += x.tot; F.dt = F.dt || x.dt;
    });
    // the most figures a rule of the top ones asks are among each band's own most
    F.figs = function (n, low) { var l = []; of("figs").forEach(function (x) { see(Math.min(n, x.length)); (x.length <= n ? x : low ? x.slice(0, n) : x.slice(x.length - n)).forEach(function (y) { l.push(y); }); }); return l; };
    F.many = function (key) { var n = 0, L = of("many"); see(L.length); for (var i = 0; i < L.length && n < 2; i++) n += L[i].get(key) || 0; return n; };
    F.role = function () { var o = { v: false, no: false }; of("role").forEach(function (x) { o.v = o.v || x.v; o.no = o.no || x.no; }); return o; };      // whether a cell of it is said to be a figure, and whether one with words is not
    F.fig = S.any && S.all; return (book[c] = F);
  }
  // the subtotals of a column, a cell a group: kept with the lists they were read from, so after a key only the groups of that band are added up again
  var SUBS = new WeakMap();
  function subcells(s, p, c) {
    var book = SUBS.get(p), slot = s.co[c], F = c === values(s).gb.c ? null : facts(s, c), K = has(s, c) ? calc(s) : null, now = { on: !!F && F.fig && !F.dt, av: averaged(s, c), dv: JSON.stringify(dividedIn(s, c)), nf: wornBy(s, slot).nf, K: K, turn: K ? K.turn(c) : "", arr: s.bands.map(function (b) { return b.c[slot]; }) }, e, off = [];
    if (!book) SUBS.set(p, book = {}); e = book[slot]; see(now.arr.length);
    if (e && e.on === now.on && e.av === now.av && e.dv === now.dv && now.dv === "null" && e.nf === now.nf && e.K === K && e.turn === now.turn) { now.arr.forEach(function (a, k) { if (a !== e.arr[k]) off.push([s.at[k], s.at[k] + s.bands[k].n]); }); if (!off.length) return e.cells; } else e = null;
    now.cells = p.list.map(function (g, i) { return e && !off.some(function (x) { return g.a < x[1] && g.b > x[0]; }) ? e.cells[i] : subcell(s, g, c, p.rows); }); book[slot] = now; return now.cells;
  }
  // the columns that show, and the hidden ones as they act (the table's `thid`): a column a merged cell reaches across stays, one always shows
  var SHOWN = new WeakMap();
  // `all`: those a group folds too, which are not hidden (step GR1)
  function columns(s, all) {
    if (all && s.og && s.og.c) return columns(next(s, { og: s.og.r ? { r: s.og.r, c: null } : null }));
    var V = values(s), had = SHOWN.get(s), out = [], span = {}, c, n = 0, H = {}, W = s.og && s.og.c ? shutCols(s) : null; if (had && had.V === V && had.og === s.og) return had.l;
    if (V.hc) { if (!s.own) merges(s).forEach(function (q) { see(1); if (q[3] > 1) for (var j = q[1]; j < q[1] + q[3]; j++) span[j] = 1; }); V.hc.forEach(function (c) { if (!span[c] && n < s.m - 1) { H[c] = 1; n++; } }); }
    for (c = 0; c < s.m; c++) if (!H[c] && !(W && W[c])) out.push(c); if (!out.length) for (c = 0; c < s.m; c++) if (!H[c]) out.push(c); see(s.m); SHOWN.set(s, { V: V, og: s.og, l: out }); return out;
  }
  // a total cell left empty: its column's sum, or its average where the column is averaged, by the one rule (step RF2, point F318: a table pasted from a slide says the same here)
  function totalIn(s, c, F, rows) {
    var t = TR().tsumOf(F.S), two = t && F.n ? dividedIn(s, c) : null, B, v; if (two) { B = body(s, 1); v = divSum(s, two, function (fn) { var A = addsUp(s), i; if (rows) rows.forEach(function (r) { if (!isGroup(r) && !A.has(r)) fn(r); }); else for (i = B[0]; i < B[1]; i++) if (!A.has(i)) fn(i); }); return v === null ? null : divided(t, v); } return t && F.n && averaged(s, c) ? TR().ttavg(t, F.n) : t; }
  // what a cell says, as the table's `tsay` answers it: { t: its words by its number format, fig?, date?, red?, total?, fm?, err?, ff?, tick? }. `o` { rows: the
  // rows that show (`order`), so the total adds those alone; sign: the currency's }
  function tells(s, r, c, o) {
    var q = full(s, r, c), V = values(s), B, own = !s.mg || !isUnder(s, r, c), last = !(o && o.late) && own && V.total && s.n > 1 && r === s.n - 1 && !/\S/.test(q.t), d = V.dv && ruleAt(V.dv, c);
    if (d && d.k === "tick") B = body(s);
    var x = TR().tword(q, o, last ? totalIn(s, c, facts(s, c, o && o.rows), o && o.rows) : null, !!B && own && r >= B[0] && r < B[1]); if (r && !q.nf && filed(s, c) && !worded(s, r, c)) x.t = figured(x.t); if (own && r > 1 && r === s.n - 1 && !(o && o.late) && (V.total || (q.calc && sumRow(s) === r))) saysHow(s, c, x, x.total ? (x.div ? "div" : x.avg ? "avg" : "sum") : q.calc ? (divAt(s, r, c) ? "div" : TR().footOf(raw(s, r, c), c, 1, r - 1)) : ""); return x;
  }
  // a total or a group's figure of a sheet says how it is made, by the table's one rule (step R-Total-2); a file's own row of sums under its rows is such a total too, whether or not the switch Total is on
  function saysHow(s, c, x, k) { var h = k && TR().thow(k === "div" ? k : k === "avg", shows(s, 0, c), x.t); if (h) x.how = h; return x; }
  function gsaid(s, g, c, q, o) { var x = TR().tword(q, o, null, false); return x.sub === 1 && /\S/.test(x.t) ? saysHow(s, c, x, q.dv ? "div" : q.sa ? "avg" : "sum") : x; }
  // a file's figures are written as its page writes them where a cell has no format of its own: thousands apart, four decimals at most (step TE2d). `way`: the columns
  // it holds for, by their numbers; it is how they are shown, never what is typed in them, and it is not kept. `reads` what a cell shows, so written
  var PLAIN = /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i;
  // A column a formula makes (`made`) is written so too from the moment it is filled, where the formula reads a column of figures, here or of another source (step FV2): a year or a code is none of them
  var WAYS = new WeakMap();
  function filed(s, c) {
    if (!s.way) return false; if (s.way[s.co[c]]) return true; if (!holds(s, "fm", { c: c })) return false; var had = WAYS.get(s), m; if (!had) WAYS.set(s, had = {}); if (had[c] !== undefined) return had[c]; had[c] = false; m = made(s, c);
    return (had[c] = !!m && !m.own && asFigures(s, m.text, c));
  }
  // whether what a formula of column c gives is written so: it reads a column that is
  function asFigures(s, text, c) { return !!s.way && ((F().lex(text) || []).some(function (t) { return t.k === "ref" && t.c !== c && t.c < s.m && filed(s, t.c); }) || (!!F().farFig && F().fars(text).some(function (x) { return F().farFig(x[0], x[1]); }))); }
  function figured(t) { if (!PLAIN.test(t) || !isFinite(+t)) return t; /* (1e999 is no figure: it stays the words typed, point F347) */ var q = (+t).toFixed(4).replace(/\.?0+$/, "").split("."); return q[0].replace(/\B(?=(\d{3})+$)/g, ",") + (q[1] ? "." + q[1] : ""); }
  // a formula that answers words ("010" of TEXT, step MN1) is shown as it answers, also where all of its column could be read as figures
  function worded(s, r, c) { var x = result(s, r, c); return !!x && typeof x.v === "string"; }
  function reads(s, r, c) { var t = String(shows(s, r, c)); return r && s.way && filed(s, c) && !(s.wr && wornBy(s, s.co[c]).nf) && !worded(s, r, c) ? figured(t) : t; }
  function isUnder(s, r, c) { var w = under(s, r, c); return !!w && (w[0] !== r || w[1] !== c); }
  // what a cell wears and how its value colours it, as the table's `tlook` reads it, before any colour is drawn: { part: "head" | "total" | "fcol" | "lcol" | "",
  // bold: its style's, f?: its own look, cv?: { k, col?, v: its figure or null, lo, hi, big, on: what its rule makes of it (`cvLit`) } }. A cell under a
  // merged one answers for that one. `o` { rows } as `tells`; since step TE2b `r` may be a group of a grouped sheet, its row of subtotals (`o.plan` then)
  function tone(s, r, c, o) {
    var G0 = isGroup(r) ? r : null, w = !G0 && s.mg ? under(s, r, c) : null; if (w) { r = w[0]; c = w[1]; }
    var at1 = function (c) { return G0 ? subcell(s, G0, c, o.rows, o.late) : full(s, r, c); };
    var V = values(s), L = columns(s), q = at1(c), p = partOf(s, V, G0 ? -1 : r, c, q.r, [L[0], L[L.length - 1]]), out = { part: p, bold: !!(styleOf(V)[p] || {}).b }, B = body(s), x = V.cv && !(o && o.late) && (G0 || (r >= B[0] && r < B[1])) ? ruleAt(V.cv, c) : null;
    if (q.f) out.f = q.f; if (!x || L.indexOf(c) < 0) return out;
    var rows = o && (o.plan && o.plan.groups ? o.plan : o.rows), F = facts(s, c, rows), R = TR(), fig = R.cvFig(q), pts = null, cv = out.cv = { k: x.k, v: fig ? fig.v : null, lo: F.lo, hi: F.hi, big: F.big }; if (x.col) cv.col = x.col;
    if (x.k === "scale" || x.k === "bars") return out;
    if (x.k === "spark") { var at = L.indexOf(c), g = R.sparkAt(at, L.length, x.f != null && L.indexOf(x.f) >= 0 ? L.indexOf(x.f) : undefined, function (j) { return figd(s, L[j], rows); }); pts = []; for (var j = g[0]; j <= g[1]; j++) { if (j === at) continue; var y = R.tfig(at1(L[j])); if (y) pts.push(y.v); } }
    if (x.k === "goal" && x.f != null) { var yg = R.tfig(at1(x.f)); pts = yg ? [yg.v] : []; }
    if (x.k === "top") { F["t" + x.n + (x.low || "")] = F["t" + x.n + (x.low || "")] || [R.cvThr(x, F.figs(x.n, x.low))]; F.thr = F["t" + x.n + (x.low || "")][0]; }
    cv.on = R.cvLit(x, F, q, pts); return out;
  }
  // the edges set by hand round the place (r, c), as the table's lines are read: { t, r, b, l }, each a line { c, w?, d? }, 0 for none, or not there where the style
  // says it; null where a merged cell runs on through that side. The upper and the left cell's edge stands first. `o` { up, down }: the rows
  // that show before and after it (none said: the sheet's), the columns beside it those that show
  function edges(s, r, c, o) {
    var L = columns(s), at = L.indexOf(c), up = o && o.up !== undefined ? o.up : r - 1, down = o && o.down !== undefined ? o.down : r + 1, out = {};
    var of = function (r, c) { if (r == null || !(r >= 0 && r < s.n) || c === undefined) return null; var w = s.mg ? under(s, r, c) : null; return w ? [w[0], w[1]] : [r, c]; };
    var line = function (k, A, a, Z, z) { if (A && Z && A[0] === Z[0] && A[1] === Z[1]) { out[k] = null; return; } var e = A ? (cell(s, A[0], A[1]).bd || {})[a] : undefined; if (e === undefined && Z) e = (cell(s, Z[0], Z[1]).bd || {})[z]; if (e !== undefined) out[k] = e; };
    var me = of(r, c); line("t", of(up, c), "b", me, "t"); line("b", me, "b", of(down, c), "t"); line("l", of(r, L[at - 1]), "r", me, "l"); line("r", me, "r", of(r, L[at + 1]), "l"); return out;
  }
  // a grouped sheet's groups (the table's `tgroups`): [{ a: its first row, b: one past its last, key: its words, n: rows that show, shut }], made once a sheet; the
  // figures of a group's row of subtotals are added up when its cell is asked (`subtotal`), never before. `rows` as `tells`
  var GROUPS = new WeakMap(), SEEN = new WeakMap();
  function showing(s, rows) { var m = SEEN.get(rows); if (!m || m.length !== s.n) { m = new Uint8Array(s.n); see(rows.length); rows.forEach(function (r) { m[r] = 1; }); SEEN.set(rows, m); } return m; }
  function groups(s, rows) {
    var V = values(s), B, out = [], had = GROUPS.get(s), on, i; if (!V.gb || tall(s)) return out; if (had && had.V === V && had.rows === rows) return had.l;
    B = body(s); on = rows ? showing(s, rows) : null; see(B[1] - B[0]);
    for (i = B[0]; i < B[1]; i++) { var k = String(full(s, i, V.gb.c).t).trim(), g = out[out.length - 1]; if (!g || g.key !== k) out.push(g = { a: i, b: i, key: k, n: 0, shut: false }); g.b = i + 1; if (!on || on[i]) g.n++; }
    var sh = {}; (V.gb.shut || []).forEach(function (t) { sh["~" + t] = 1; }); out.forEach(function (g) { g.shut = sh["~" + g.key] === 1; });
    GROUPS.set(s, { V: V, rows: rows, l: out }); return out;
  }
  function isGroup(r) { return !!r && typeof r === "object"; }
  function subtotal(s, g, c, rows, o) { return gsaid(s, g, c, subcell(s, g, c, rows), o); }
  // whether a data source's column is averaged, by the one rule its Total row asks (point F312, decision 9903): handed by its page under the source's own name, asked as `fn(sheet, c)`; a sheet of no source has none
  var AVGS = {};
  function averages(whose, fn) { if (fn) AVGS["~" + whose] = fn; else delete AVGS["~" + whose]; }
  // (step R-Total-3, the point F421, decision 10262) a column of one's own that is one division: its total is its two totals divided, over the rows in which both hold a figure and the lower is no nought. Its page hands the
  // question as it hands `averages`: fn(sheet, c) -> { a, b: the places of its two columns in that sheet, n, m: what their totals are multiplied and divided by }, null for any other column
  //   divSay(q, z)       its formula in a Total row right under the row z (its place): =100*SUBTOTAL(9,B2:B6)/SUBTOTAL(9,C2:C6)      divRead(t, r)  the same read back from a row r, null for any other
  //   divAt(s, r, c)     that formula where a sheet's Total row holds it under such a column, null for any other cell: a total typed under a sheet's own column stays the formula it is
  //   divSum(s, q, on)   the figure itself, over the rows `on(fn)` names; null where none of them counts
  var DIVS = {};
  function divides(whose, fn) { if (fn) DIVS["~" + whose] = fn; else delete DIVS["~" + whose]; }
  function dividedIn(s, c) { var fn = s.own ? DIVS["~" + s.own] : null; return (fn && fn(s, c)) || null; }
  function divSay(q, z) { var A = F().addr, say = function (c) { return "SUBTOTAL(9," + A(1, c) + ":" + A(z, c) + ")"; }; return "=" + (q.n !== 1 ? F().numSay(q.n) + "*" : "") + say(q.a) + "/" + say(q.b) + (q.m !== 1 ? "/" + F().numSay(q.m) : ""); }
  var DIVT = /^=(?:(-?\d+(?:\.\d+)?)\*)?SUBTOTAL\(9,([A-Z]{1,3})2:([A-Z]{1,3})(\d+)\)\/SUBTOTAL\(9,([A-Z]{1,3})2:([A-Z]{1,3})(\d+)\)(?:\/(-?\d+(?:\.\d+)?))?$/;
  function divRead(t, r) { var x = DIVT.exec(String(t).replace(/[\s$]/g, "").toUpperCase()); return !x || x[2] !== x[3] || x[5] !== x[6] || +x[4] !== r || +x[7] !== r ? null : { a: F().colNo(x[2]), b: F().colNo(x[5]), n: x[1] === undefined ? 1 : +x[1], m: x[8] === undefined ? 1 : +x[8] }; }
  function divAt(s, r, c) { if (r < 2 || r !== footRow(s) || !((s.ro && s.ro[s.co[c]]) || (s.mk && s.mk[s.co[c]]) || (s.mo && s.mo[s.co[c]]))) return null; var v = val(s, r, c); return isFm(v) ? divRead(fmSeen(s, v), r) : null; }
  function divSum(s, q, on) { var T = divState(s, q); on(T.take); return T.sum(); }
  function divState(s, q) {
    var a, b, add = (G.PORTAL.exact || {}).add || function (x, y) { return (x || 0) + y; }, fig = function (r, c) { var x = full(s, r, c); x = /\S/.test(x.t) && !x.err ? TR().tfig(x) : null; return x ? x.v : null; };
    return { take: function (r) { var x = fig(r, q.a), y = fig(r, q.b); if (x === null || !y) return; a = add(a, x); b = add(b, y); }, sum: function () { return b ? q.n * a / b / q.m : null; } };
  }
  //   divTotals(s, q, boxes)   the same for the line under a sheet, a run of rows at a time as `totals` is: { more(most) whether all is in, sum() }, over the rows of the boxes ([from, to]) that show, a row that adds up others never
  function divTotals(s, q, boxes) {
    var T = divState(s, q), K = runs(s), A = addsUp(s), i = 0, k = 0, r = boxes.length ? boxes[0][0] : 0;
    return { sum: T.sum, more: function (most) {
      for (; i < boxes.length; i++, k = 0, r = boxes[i] ? boxes[i][0] : 0) {
        if (K) { for (; k < K.rows.length; k++) { if (most-- <= 0) return false; if (K.rows[k] >= boxes[i][0] && K.rows[k] <= boxes[i][1] && !A.has(K.rows[k])) T.take(K.rows[k]); } } else for (; r <= boxes[i][1]; r++) { if (most-- <= 0) return false; if (!A.has(r)) T.take(r); }
      } return true; } };
  }
  function divHeld(s, q, r) { return divSum(s, q, function (fn) { fn(r); }) !== null; }      // whether a row counts in such a total
  function divided(o, v) { var most = TR().isPer(o.x || o.like.x, o.like.nf) ? 4 : 2; delete o.sa; o.dv = 1; o.v = v; for (var i = 0; i < most; i++) { var k = Math.pow(10, o.d); if (Math.abs(v * k - Math.round(v * k)) <= 1e-9) break; o.d++; } return o; }      // its figure in the place of a sum, written with two decimals more at most, as an average is (under a per cent two of the per cent's own)
  function averaged(s, c) { var fn = s.own ? AVGS["~" + s.own] : null; return !!(fn && fn(s, c)); }
  // the same asked of a table that stands on a slide or a dashboard (step RF2, point F313, decision 9905): handed once by the shell under no source's name, asked as `fn(table, c)`, its formulas worked out;
  // `av` (the places of its averaged columns) is said already where a view of it is drawn, or where a downloaded file holds it without its source
  function averagedIn(q, c) { if (Array.isArray(q.av)) return q.av.indexOf(c) >= 0; var fn = AVGS["~"]; return !!(fn && fn(q, c)); }
  // the columns whose totals say that they are added up, for a downloaded file, which has not the reader's rule (`ad`, beside `av`)
  function addedOf(q) {
    var V = TR().tview(q, [], { shut: [] }), out = []; TR().tsay(V).forEach(function (l) { l.forEach(function (s, j) { if (s.how === "sum" && out.indexOf(V.oc[j]) < 0) out.push(V.oc[j]); }); }); return out.sort(function (a, b) { return a - b; });
  }
  function averagesOf(q) { var out = [], m = q.rows && q.rows[0] ? q.rows[0].length : 0, c; for (c = 0; c < m; c++) if (averagedIn(q, c)) out.push(c); return out; }
  function subcell(s, g, c, rows, late) {
    var R = TR(), key = c === values(s).gb.c, on = rows ? showing(s, rows) : null, F = key || late ? null : facts(s, c), sum = null, i;
    var A = s.own && typeof addsUp === "function" ? addsUp(s) : null; if (A && !A.rows.length) A = null;      // (step R-Twice) a row that adds up the rows over it is none of a group's figures
    if (F && F.fig && !F.dt) { see(g.b - g.a); for (i = g.a; i < g.b; i++) { if ((on && !on[i]) || (A && A.has(i))) continue; var q = full(s, i, c); if (/\S/.test(q.t)) sum = R.tgadd(sum, q); } }
    var two = sum ? dividedIn(s, c) : null, v; if (two) { v = divSum(s, two, function (fn) { for (i = g.a; i < g.b; i++) if (!(on && !on[i]) && !(A && A.has(i))) fn(i); }); sum = v === null ? null : divided(sum, v); }
    else if (sum && averaged(s, c)) R.tgavg(sum);
    return R.tgcell(g, key, sum);
  }
  // ---- sort, filter and search as an order over the sheet's rows, nothing moved (what the page's view asks): the rows between the header and the total row
  // that show, in their order, by their place on the sheet. `st` { q: a search over what the cells show, fl: the filters (none said: those the sheet keeps),
  // by: [{ c, down }], only: { rows } the rows a place names, head: the first row is the headings by its place }; `memo` an object the caller keeps, as PORTAL.grid.order's: a sort alone passes over no row,
  // a key typed after another looks among the rows found. What a search and a filter let through is that one rule's (PORTAL.grid.order), the test of a filter
  // the table's own (`flTest`), the order `ordered`'s; hidden rows are left out; where a merged cell reaches across rows none is filtered or hidden, but on a data source's sheet, whose rows each say what it says (`says1`, step FF2)
  var ORDERS = new WeakMap();
  function asks(s, c) { return G.PORTAL.grid.askOf(sorts(s, 1), c); }      // what a rule asks of a column's cells, with its newest day and today
  function kept9(s, c) { return G.PORTAL.grid.kept(sorts(s, 1), c); }
  function byCol(s) { for (var c = 0; c < s.m; c++) { if (offer(s, c, "num", true).kind === "num") return c; } return -1; }      // the first column of figures: what the largest are counted by (step FL2)
  function sorts(s, head) {
    var B = body(s, head), d = ORDERS.get(s); if (d && d.b0 === B[0] && d.n === B[1] - B[0]) return d;
    d = { n: B[1] - B[0], b0: B[0], at: function (i, c) { return under1(s, B[0] + i, c); }, get by() { return this._by === undefined ? (this._by = byCol(s)) : this._by; }, cols: s.co.map(function (x, c) { var A = null; return { label: "", get asks() { return A || (A = TR().flAsks(lead(s, c))); }, keeps: function (f) { f = TR().flOf(Object.assign({}, f, { c: c }), s.m, ANYS); if (!f) return null; var ok = TR().flTest(f, f.k === "top" ? TR().flTop(f, facts(s, c).figs(f.n)) : Infinity); var nf = f.k === "v" || f.k === "mo" ? null : lead(s, c); return function (v) { return ok(String(nf ? TR().tkey({ t: v, nf: nf }) : v).trim()); }; } }; }) };
    ORDERS.set(s, d); return d;
  }
  function order(s, st, memo) {
    st = st || {}; memo = memo || {}; var V = values(s), high = tall0(s), fl = {}, d = sorts(s, st.head), out, hr = V.hr, by = JSON.stringify(st.by || []);
    // (step TE2c) the filters the sheet keeps leave out the rows that were marked when they were pressed; filters handed in (`fl`) are asked of the rows as they stand (`hand`: with those hidden by hand)
    var held = !high && st.fl === undefined && V.fr && V.fl;
    (high ? [] : st.fl || []).forEach(function (f) { if (f && fl[f.c] === undefined) fl[f.c] = f; }); if (st.hand) hr = null;
    // a filter by colour leaves its rows before any other is asked, so what ranks ranks among them (step FL2, D40)
    var dy = Object.keys(fl).filter(function (c) { return fl[c].k === "dye"; }), on0 = null; dy.forEach(function (c) { var rs = dyed(s, +c, fl[c].v); delete fl[c]; if (on0) { var h9 = new Set(rs); on0 = on0.filter(function (r) { return h9.has(r); }); } else on0 = rs; });
    if (on0) { if (st.only) { var h8 = new Set(st.only.rows || []); on0 = on0.filter(function (r) { return h8.has(r); }); } st = Object.assign({}, st, { only: { rows: on0 } }); }
    out = G.PORTAL.grid.order(d, { q: st.q, key: -1, filters: fl, only: st.only ? { rows: (st.only.rows || []).map(function (r) { return r - d.b0; }) } : null }, memo.g || (memo.g = {}));
    if (memo.found === out && memo.held === held && memo.hr === hr && memo.high === high && memo.by === by && memo.s === s) return memo.rows;
    var off = null; if ((hr && !high) || held) { off = new Uint8Array(s.n); if (held) s.bands.forEach(function (b, k) { if (b.x) off.set(b.x, s.at[k]); }); if (hr) hr.forEach(function (r) { off[r] = 1; }); }
    var rows = []; out.forEach(function (i) { if (!off || !off[i + d.b0]) rows.push(i + d.b0); }); see(out.length);
    rows = ordered(s, rows, st.by); memo.found = out; memo.held = held; memo.hr = hr; memo.high = high; memo.by = by; memo.s = s; memo.rows = rows; return rows;
  }
  function size(s, a) {
    var p = span(s, a), v = +a.v, i, cw = s.cw, rh = s.rh;
    if (Array.isArray(a.by)) { cw = cw.slice(); a.by.forEach(function (q) { var c = +q[0], w = +q[1]; if (c >= 0 && c < s.m) cw[c] = w > 0 ? Math.min(60, Math.round(w * 100) / 100) : 0; }); see(a.by.length); hit = false; return next(s, { cw: cw }); }      // each column its own width, in one act (step XH1)
    v = isFinite(v) && v > 0 ? Math.min(60, Math.round(v * 100) / 100) : 0;
    if (a.what !== "col" && s.lk) { rh = Object.assign({}, rh); if (!p[0]) { if (v) rh[0] = v; else delete rh[0]; } see(1); hit = false; return next(s, p[1] ? { rh: rh, ra: v } : { rh: rh }); }      // (step OE1) the row of headings its own, every other row one
    if (a.what === "col") { cw = cw.slice(); for (i = p[0]; i <= p[1]; i++) cw[i] = v; }
    else { rh = Object.assign({}, rh); over(runs(s), p[0], p[1], function (i, z) { for (; i <= z; i++) { if (v) rh[i] = v; else delete rh[i]; } }); }
    see(p[1] - p[0] + 1); hit = false;
    return next(s, { cw: cw, rh: rh });
  }
  // what every cell shows: a formula its result (worked out by the one formula engine when it is asked)
  function said(s, r0, r1) {
    s = shown(s); var out = [], a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), m = s.m, r = a, c, i;
    while (r <= b) {                                                    // band by band, each of its columns read where it stands
      var k = bandOf(s, r), band = s.bands[k], o = r - s.at[k], len = Math.min(band.n - o, b - r + 1), part = new Array(len);
      for (i = 0; i < len; i++) part[i] = new Array(m);
      for (c = 0; c < m; c++) {
        var arr = band.c[s.co[c]];
        for (i = 0; i < len; i++) { var v = arr ? arr[o + i] : ""; part[i][c] = typeof v === "string" ? v : shows(s, r + i, c); }
      }
      for (i = 0; i < len; i++) out.push(part[i]); r += len;
    }
    see((b - a + 1) * m); return out;
  }
  // a cell's words as copied text writes them: in quotes where a tab or a new line of its own, or a quote it begins with, would be read as something else (PORTAL.grid.paste reads them back)
  function quoted(t) { return /[\t\n]|^"/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }
  function text(s, b0) {
    var b = boxOf(s, b0), out = [];
    over(runs(s), b.r0, b.r1, function (r, z) { for (; r <= z; r++) { var line = []; for (var c = b.c0; c <= b.c1; c++) line.push(quoted(String(shows(s, r, c)))); out.push(line.join("\t")); } });      // a filter is on: the rows that show
    see((b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1)); return out.join("\n");
  }
  // the longest words column c shows in the rows r0..r1 (all of them when left out), in letters
  function letters(s, c, r0, r1) {
    s = shown(s); var m = 0, a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), r = a, nf; c = whole(c, 0, s.m - 1); nf = holds(s, "nf", { c: c }); var way = !nf && filed(s, c);      // written by a format (step TE2b), or as a file's page writes a figure (step TE2d): the words it shows
    while (r <= b) {
      var k = bandOf(s, r), band = s.bands[k], o = r - s.at[k], len = Math.min(band.n - o, b - r + 1), arr = band.c[s.co[c]], i, v;
      if (arr) for (i = 0; i < len; i++) { v = arr[o + i]; if (nf || typeof v !== "string") v = nf ? tells(s, r + i, c).t : String(shows(s, r + i, c)); if (way && r + i && !worded(s, r + i, c)) v = figured(v); if (v.length > m) m = v.length; }
      r += len;
    }
    see(b - a + 1); return m;
  }
  function fit(s, c) { return wide(letters(s, c)); }
  function wide(n) { return Math.max(0.5, Math.min(6, Math.round((0.3 + Math.max(0, +n || 0) * 0.085) * 100) / 100)); }
  var ACTS = { put: put, look: lookOf, size: size, insert: insert, "delete": remove, move: move, fill: fill, paste: paste, edit: edit, colour: colour,
    nf: format, border: border, clear: clear, merge: merge, split: split, set: setting, cv: byValue, dv: listed, kd: kinded, hide: hide, show: show, group: group, filter: filter, sort: sort, replace: replace, anew: anew };
  // the acts a sheet was made by, noted from the sheet that is followed on and for nothing else (step SV1, PORTAL.unsaved): a step holds the act and the step before it, never a sheet
  //   follow(s) the sheet it begins from;  steps(s) -> [{ a: the act, of: the step of the sheet it was copied from, n }, ...] from there to s
  var STEPS = new WeakMap();
  function follow(s) { STEPS.set(s, { n: 0 }); return s; }
  function asOne(from, to) { var q = STEPS.get(to), z = STEPS.get(from), n = z ? z.n : 0; while (q && q.n > n + 1) { q.j = 1; q = q.up; } }      // the acts between are one press: one step of Undo, also done again (`j`: with the one before it)
  function steps(s) { var q = STEPS.get(s), l = []; while (q && q.n) { l.push(q); q = q.up; } return l.reverse(); }
  function act(s, a) {
    var to = act0(s, a), up = to !== s && STEPS.get(s); if (up && !STEPS.has(to)) STEPS.set(to, { up: up, a: a, of: a.of ? STEPS.get(a.of) : null, n: up.n + 1 }); return to;
  }
  // ---- what is written where an answer lies (step FN2, 9659): one question for every act, whichever place asks it. The cells an act writes words in (`aimsAt`), none for one that only dresses; an answer whose own
  // formula is written over with them goes, and is no hindrance. Emptying cells empties the typed ones among them; where there are only filled ones it says why nothing happened
  function crosses(q, b) { return q[0] <= b.r1 && q[0] + q[2] > b.r0 && q[1] <= b.c1 && q[1] + q[3] > b.c0; }
  function within(q, b) { return q[0] >= b.r0 && q[0] <= b.r1 && q[1] >= b.c0 && q[1] <= b.c1; }      // whether its formula stands among those cells
  function aimsAt(s, a) {
    var b, p, r, c; if (a.k === "put") return [boxOf(s, { r0: a.at && a.at[0], c0: a.at && a.at[1] })]; if (a.k === "edit" || a.k === "merge") return a.k === "merge" ? boxes0(s, a.box, 1) : boxesOf(s, a.box);
    if (a.k === "paste") { p = G.PORTAL.grid.paste([], 0, 0, a.text, { rows: ANY, cols: ANY }); r = whole(a.at && a.at[0], 0, s.n - 1); c = whole(a.at && a.at[1], 0, s.m - 1); return [{ r0: r, r1: r + (p ? p.rows : 1) - 1, c0: c, c1: c + (p ? p.cells[0].length : 1) - 1 }]; }
    if (a.k === "fill") { b = boxOf(s, a.from); p = a.to || {}; return [+p.r1 > b.r1 ? { r0: b.r1 + 1, r1: +p.r1, c0: b.c0, c1: b.c1 } : +p.r0 < b.r0 ? { r0: +p.r0, r1: b.r0 - 1, c0: b.c0, c1: b.c1 } : +p.c1 > b.c1 ? { r0: b.r0, r1: b.r1, c0: b.c1 + 1, c1: +p.c1 } : { r0: b.r0, r1: b.r1, c0: +p.c0 || 0, c1: b.c0 - 1 }]; }
    if (a.k === "carry" && ACTS.carry) { p = carryOf(s, a); return p ? [carryBox(p)].concat(a.copy ? [] : [p.b]) : []; } if (a.k === "lay" && a.only !== "look") return [layBox(layOf(s, a))]; if (a.k === "slide") return [slideOf(s, a).box]; return null;
  }
  function liesIn(s, a) {      // the answer whose cells it is, [row, column, ...], or null
    var B, L, q; if (!a || !fillsOf(s).length) return null; if (a.k === "clear") { if (a.what === "look") return null; B = boxesOf(s, a.box); } else B = aimsAt(s, a); if (!B || !B.length) return null; L = []; B.forEach(function (b) { lying(s, [b.r0, Math.min(s.n - 1, b.r1)], [b.c0, b.c1]).forEach(function (y) { L.push(y); }); });
    q = L.filter(function (y) { return B.some(function (b) { return crosses(y, b); }) && !B.some(function (b) { return within(y, b); }); })[0]; if (!q || (a.k === "clear" && B.some(function (b) { var v = val(s, b.r0, b.c0); return (typeof v === "string" ? v !== "" : v.t !== "" || typeof v.fm === "string") || !!takenIn(s, b.r0, b.r1, b.c0, b.c1); }))) return null;
    return q;
  }
  function whyLies(s, a) { if (a && a.what === "col" && /^(move|insert|delete)$/.test(a.k)) return G.PORTAL.cells.tornBy && fillsOf(s).length ? G.PORTAL.cells.tornBy(s, a) : ""; var q = liesIn(s, a); return q ? liesSaid(SAY.lies, q) : ""; }
  // the cell that holds the formula whose answer an act would write in, [row, column]: where "Go to" leads (step FN2); null: none
  function owner(s, a) { var q = liesIn(s, a); return q ? [q[0], q[1]] : null; }
  // a formula kept from before (9667) worked out as one typed now: every such formula among the cells, one act; nothing where there is none
  function anew(s, a) {
    var bs = boxesOf(s, a.box), to = eachIn(s, bs, function (v) { return isFm(v) && !v.ff && !v.fa && F().before(v.fm) ? kept(Object.assign({}, v, { fa: 1 })) : v; }, "fm"); hit = to === s ? false : bs; return to;
  }
  // what is said where such a formula was filled down, copied or laid elsewhere: the new ones go by the rule of the one they come from, never some by one and some by the other
  function copied(s, a) {
    if ((a.k === "put" || a.k === "edit") && s.ko && !a.name && /^\s*=./.test(String(a.t)) && F().counting(String(a.t))) return SAY.places;      // (step FM2) typed while another order shows
    var q = a.k === "fill" ? { of: s, b: boxOf(s, a.from) } : a.k === "carry" && a.copy ? carryOf(s, a) : a.k === "lay" && a.only !== "look" ? layOf(s, a) : null, r, c, v, n = 0; if (!q || !q.b || !q.of || !has(q.of)) return "";
    for (r = q.b.r0; r <= q.b.r1 && r < q.of.n; r++) for (c = q.b.c0; c <= q.b.c1 && c < q.of.m && n < 500; c++) { n++; v = val(q.of, r, c); if (isFm(v) && !v.ff && !v.fa && F().before(v.fm)) return SAY.copied; } return "";
  }
  // an answer that has too few rows or columns under it or beside it gets them in the act that made it so, as a paste does; in a data source over its total row. What is asked: the formulas written by the act and,
  // where they are few, every other; past `s.most` ([rows, columns], a page's table) none is put in, and the cell says how many are missing
  function roomy(s) {
    for (var t = 0, L, K, n, m, z, s0 = s, was = null; t < 4 && !s.lk; t++) {
      L = fillsOf(s); if (!L.length) return s; K = calc(s); n = m = 0; if (L.length > FEWS) L = L.filter(function (p) { return ROOMS.some(function (b) { return p[0] >= b.r0 && p[0] <= b.r1 && p[1] >= b.c0 && p[1] <= b.c1; }); }).slice(0, FEWS);
      L.forEach(function (p) { var x = K.at(p[0], p[1]), q = x && x.v && x.v.e === "#SPILL!" && x.v.q; if (q && (q[0] === "room" || q[0] === "foot")) { n = Math.max(n, q[1]); m = Math.max(m, q[2]); } }); if (!n && !m) return s; if (was && n >= was[0] && m >= was[1]) return s0; was = [n, m];      // it reads whole columns and is longer with every row put in: none is, and it says so
      if (s.most && (s.n + n > s.most[0] || s.m + m > s.most[1])) return s;
      hit = []; z = s.most && s.n > 1 && values(s).total ? s.n - 1 : footRow(s); var to = z > 0 && n ? grown(taking(insert(s, { what: "row", at: z, n: n }), [z, n]), 0, s.m + m) : grown(s, s.n + n, s.m + m); if (z > 0 && n) hit = null; carry(s, to); s = to;
    } return s;
  }
  // (step FM2) an answer that fills more columns than its own, put there while the columns show in another order than the kept one: it lies over the columns beside it as they show, so those are laid beside it in the
  // kept order too, as a Save would lay them (`together`); columns it lacks at the end of the sheet are put in first
  function seated(s) {
    fillsOf(s).filter(function (p) { return ROOMS.some(function (b) { return p[0] >= b.r0 && p[0] <= b.r1 && p[1] >= b.c0 && p[1] <= b.c1; }); }).slice(0, FEWS).forEach(function (p) {
      var c = p[1], x, w, l, ko, i; if (!s.ko) return; x = calc(s).at(p[0], c); w = x && (x.box || (x.v && x.v.size) || [1, 1])[1]; if (!(w > 1)) return; if (c + w > s.m) { if (s.most && c + w > s.most[1]) return; s = grown(s, 0, c + w); if (!s.ko) return; }
      l = s.co.slice(c, c + w); i = s.ko.indexOf(l[0]); if (l.every(function (y, j) { return s.ko[i + j] === y; })) return; ko = s.ko.filter(function (y) { return y === l[0] || l.indexOf(y) < 0; }); Array.prototype.splice.apply(ko, [ko.indexOf(l[0]) + 1, 0].concat(l.slice(1))); s = settled(s, ko);
    }); return s;
  }
  var FEWS = 500, ROOMS = [];
  // the same with no act (step FN2, 9658): the list an answer reads grew with a newer file, another source or another tab's Save, and nobody pressed anything: the rows it lacks come by themselves, empty,
  // at the foot (over the total row); nothing typed moves, nothing is covered. The very sheet where it has the room
  function roomed(s) { if (!fillsOf(s).length) return s; ROOMS = [{ r0: 0, r1: s.n, c0: 0, c1: s.m }]; hit = null; var to = roomy(s); hit = null; return to; }
  function act0(s, a) {
    if (a && a.k === "room") return s.lk ? s : roomed(s); if (!a || !Object.prototype.hasOwnProperty.call(ACTS, a.k) || (s.lk && whyLooks(s, a)) || whyLies(s, a)) return s; ROOMS = []; if (a.apart && TAKESAPART[a.k] && why(s, a)) return s; var to = act1(a.apart && TAKESAPART[a.k] ? asunder(s) : s, a); return to === s || a.hold ? to : roomy(to.ko ? seated(to) : to);      // `hold`: a formula still being typed: the rows it needs come once it is typed to its end (`room`)
  }
  function act1(s, a) {
    if (s.lk && G.PORTAL.cells.grows && G.PORTAL.cells.grows(s, a) !== null) return G.PORTAL.cells.gained(s, a);
    hit = null; var T = footed(s, a); if (T) { if (!T.a) return s; if (T.s !== s) carry(s, T.s); s = T.s; a = T.a; }
    var to = noting(s, ACTS[a.k](s, a), a); if (T && T.off && to !== s) { carry(s, to); to = setting(to, { v: { total: 0 } }); } if (T && T.foot && to !== s && has(s)) { carry(s, to); to = standing(s, to); } if (T && T.grew && to !== s) { carry(s, to); to = taking(to, T.grew); } if (to !== s) { var U = summing(s, to, a) || turning(s, to); if (U) { carry(s, to); hit = U.hit; carry(to, U.s); return U.s; } ROOMS = hit || [{ r0: 0, r1: to.n, c0: 0, c1: to.m }]; carry(s, to); if (hit === false && ORDERS.has(s)) ORDERS.set(to, ORDERS.get(s)); } return to;      // no word changed: the view's columns stand
  }
  // ---- the total row is a look with its formulas and stays the last row (step SV1; `total` of the table's values): rows put in, pasted or carried under the data go over it and its sums
  // take them in, a fill stops over it, it is moved nowhere, and taken out it takes the switch along, so no row of the data is ever read as the total. A data source's
  // sheet alone (`own`: whose it is): a table of a slide or a dashboard is no data, and its last row is its total as it always was.
  //   footed(s, a) -> null where the act has nothing to do with it, else { s, a: the act as it is then done (null: not at all), grew: [the first row put in, how many], off: the total goes, foot: its own sums stay as they stand }
  function footed(s, a) {
    var z = s.n - 1; if (z < 1 || !s.own || !values(s).total) return null; var row = a.what !== "col", p, n, r, h, b;
    if (a.k === "insert" && row) { r = whole(a.at, 0, s.n); if (r < z) return null; n = whole(a.n == null ? 1 : a.n, 1, ANY); return { s: s, a: Object.assign({}, a, { at: z }), grew: [z, n] }; }
    if (a.k === "move" && row) { p = span(s, a); return p[1] === z ? { s: s, a: null } : whole(a.at, 0, s.n) > z ? { s: s, a: Object.assign({}, a, { at: z }) } : null; }
    if (a.k === "delete" && row) { p = span(s, a); return p[1] === z && p[0] > 0 ? { s: s, a: a, off: 1 } : null; }
    if (a.k === "fill") { b = boxOf(s, a.from); if (!a.to || !(+a.to.r1 > b.r1) || +a.to.r1 < z) return null; return b.r1 >= z - 1 ? { s: s, a: null } : { s: s, a: Object.assign({}, a, { to: Object.assign({}, a.to, { r1: z - 1 }) }) }; }
    if (a.k === "paste") { p = G.PORTAL.grid.paste([], 0, 0, a.text, { rows: ANY, cols: ANY }); r = whole(a.at && a.at[0], 0, z); h = p ? p.rows : 1; b = places1(s, runs(s), r, h); }
    else if (a.k === "carry" && ACTS.carry) { p = carryOf(s, a); if (!p || whyCarry(s, a)) return null; h = p.h * p.x; r = p.r; b = p.D; }
    else if (a.k === "lay") { p = layOf(s, a); if (whyLay(s, a)) return null; h = p.Hn; r = p.r; b = p.D; if (a.only === "look") return (b ? b[h - 1] : r + h - 1) > z ? { s: s, a: null } : null; }
    else if (a.k === "slide" && row) { n = a.n > 0 ? whole(a.n, 1, ANY) : 0; return { s: n ? taking(insert(s, { what: "row", at: z, n: n }), [z, n]) : s, a: a, foot: 1 }; }      // room over it first: the slide itself never reaches it (`slideOf`)
    else return null;
    if (h < 2 || (b ? b[h - 1] : r + h - 1) < z) return null; n = (b ? b.filter(function (y) { return y >= z; }).length : r + h - z); p = insert(s, { what: "row", at: z, n: n });
    return { s: taking(p, [z, n]), a: a };
  }
  function footRow(s) { return s.own && s.n > 1 && values(s).total ? s.n - 1 : -1; }      // the total row's place in a data source's sheet, -1 where it has none
  // ---- which rows add up the rows over them (step R-Twice; F460, F497, F498; decision 10248), of a data source's sheet as it is typed in: the reader's one question (`rowsOut` of templates/ingest.js) asked of the
  // cells that stand. A row is one by the reader's own word for a total in any of its cells, or by its formulas alone: everything it holds adds up, averages or counts rows over it in its own column and one of them
  // is a SUM or a SUBTOTAL that adds up. Such a row is counted by nothing: the line of totals, the Total row, a group's line, a Save. One that holds such a sum beside something of its own is a row of the data: it is
  // counted, and named (`held`), but where five and more stand one right under the other: they run down the column.
  //   addsUp(s) -> { rows: [every such row, from the top], has(r), bare: [those without a word], held: [the rows named: a total among things of its own, or, in a source kept before, a row of sums that was counted] }
  // `s.sums0`: a source kept before this step whose record counts such a row without a word goes on counting it until its reader says otherwise (`addsKept`), so no figure changes by itself
  // What a column of a band says is kept with its own list, so a key reads one band again and never the sheet
  var ADDS = new WeakMap(), ADDW = new WeakMap(), ADDF = new WeakMap(), ADDK = new WeakMap(), ADDB = new WeakMap(), ADDNO = { rows: [], bare: [], held: [], has: function () { return false; } };
  function addWord(t) { var IN = G.PORTAL.ingest; return t.length > 2 && /tot|sum|ove/i.test(t) && !!(IN && IN.totalWord && IN.totalWord(t)); }
  function addWords(s, k) {      // the places in a band of the rows with a word for a total: read off its columns' lists, or known since the record was laid (`addsKnown`)
    var b = s.bands[k], had = ADDK.get(b.c), out, any = false; if (had) return had; out = {};
    s.co.forEach(function (slot) {
      if (s.ro && s.ro[slot]) return; var a = b.c[slot], l, i, v; if (!a) return; l = ADDW.get(a); if (!l) { l = []; see(a.length); for (i = 0; i < a.length; i++) { v = a[i]; if (typeof v !== "string") v = v.t; if (v && addWord(v)) l.push(i); } ADDW.set(a, l); }
      l.forEach(function (i) { out[i] = 1; any = true; });
    }); return any ? Object.keys(out).map(Number) : [];
  }
  // whether a formula takes rows over its own in its own column and nothing else -> "sum" | "agg" | ""
  function addText(t, r, c) {
    var m = /^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(([^()]*)\)\s*$/i.exec(t), l, way = "", a, i, q; if (!m) return ""; l = m[2].split(","); way = m[1].toUpperCase();
    if (way === "SUBTOTAL") { q = l.shift().trim(); if (!/^\d{1,3}$/.test(q)) return ""; way = +q % 100 === 9 ? "SUM" : "AGG"; } if (!l.length) return ""; a = F().colAZ(c);
    for (i = 0; i < l.length; i++) { q = /^\s*\$?([A-Z]{1,3})\$?(\d+)\s*(?::\s*\$?([A-Z]{1,3})\$?(\d+)\s*)?$/i.exec(l[i]); if (!q || q[1].toUpperCase() !== a || (q[3] && q[3].toUpperCase() !== a) || !(+q[2] >= 1 && +q[2] <= r) || (q[4] && !(+q[4] >= 1 && +q[4] <= r))) return ""; } return way === "SUM" ? "sum" : "agg";
  }
  function addSums(s) {      // the rows with such a sum: { r: [the columns it stands in] }, by the formulas alone
    var had = ADDB.get(s), out = {}; if (had) return had; ADDB.set(s, out); var low = (s.low || 0) + 1, z = footRow(s);
    var mark = s.tr.length ? s.tr[s.tr.length - 1] : null, still = !s.ko && s.tr.every(function (x) { return x.rows && !x.cols && !x.kcols; });      // (`still`: no column was moved, put in or taken out, so a formula's letters are the ones it was written with)
    s.co.forEach(function (slot, c) {
      if ((s.ro && s.ro[slot]) || !holds(s, "fm", { c: c })) return; var me = F().colAZ(c);
      s.bands.forEach(function (b, k) {      // read off a band's list once, for as long as it stands where it stood
        var a = b.c[slot], at = s.at[k], e, i, v, q; if (!a) return; e = ADDF.get(a);
        if (!e || e.at !== at || e.c !== c || e.mark !== mark || e.ko !== s.ko) {
          e = { at: at, c: c, mark: mark, ko: s.ko, l: [] }; see(a.length);
          for (i = 0; i < a.length; i++) { v = a[i]; if (typeof v === "string" || typeof v.fm !== "string" || v.ff || !(q = /^=\s*(?:SUM|SUBTOTAL)\s*\((?:\s*\d+\s*,)?\s*\$?([A-Z]{1,3})/i.exec(v.fm))) continue; if (still && !(v.sh && v.sh[1]) && q[1].toUpperCase() !== me) continue; if (addText(fmSeen(s, v), at + i, c) === "sum") e.l.push(i); }
          ADDF.set(a, e);
        }
        e.l.forEach(function (i) { var r = at + i; if (r >= low && r !== z) (out[r] = out[r] || []).push(c); });
      });
    }); return out;
  }
  // whether such a row holds nothing else, known of every cell it shows: the reader's own columns aside, each is empty or adds up, averages or counts the rows over it too. A cell that a longer answer beside or over it
  // fills with something (`lies`; one that shows nothing is empty, so the same words always give the same answer), or that a cell merged over several rows says a name for (`says1`), holds something of its own
  function addAlone(s, r, cols) {
    for (var c = 0, v, w; c < s.m; c++) {
      see(1); if (cols.indexOf(c) >= 0 || (s.ro && s.ro[s.co[c]])) continue; v = val(s, r, c); if (isFm(v)) { if (!addText(fmSeen(s, v), r, c)) return false; continue; } if (/\S/.test(typeof v === "string" ? v : v.t)) return false;
      if (!TWIN.has(s) && lies(s, r, c) && /\S/.test(shows(s, r, c))) return false; w = s.mg ? says1(s, r, c) : null; if (w && w[0] !== r && /\S/.test(shows(s, w[0], w[1]))) return false;
    } return true;
  }
  // whether that asks what a formula answers (one that fills cells, one in a merged cell): it may be another one later though the sheet is the same (another source, a function whose rules came late), so what was found
  // stands as long as the calculator's mark does (`mark`). While it is being found out (`ADDING`) nothing is left out; a Total row worked out meanwhile is forgotten again
  var ADDING = new Set(), ADDL = new WeakMap();
  function addsLoose(s) { var had = ADDL.get(s); if (had === undefined) ADDL.set(s, had = !!s.own && !s.all && !s.lead && has(s) && !TWIN.has(s) && !!(s.mg || fillsOf(s).length) && Object.keys(addSums(s)).length > 0); return had; }
  function addsUp(s) {
    if (ADDING.has(s)) return ADDNO; var had = ADDS.get(s), K, out, z; if (had && had.fixed) return had; K = addsLoose(s) ? worker(s) : null; if (had && (!K || had.said === K.mark())) return had; if (!K) return addsFind(s);
    ADDING.add(s); try { out = Object.assign({}, addsFind(s)); } finally { ADDING.delete(s); } z = footRow(s); if (z > 0 && !(had && same(had.rows, out.rows))) K.touch([{ r0: z, r1: z, c0: 0, c1: s.m - 1 }]); out.said = K.mark(); ADDS.set(s, out); return out;
  }
  // the lines that say the names again, on each page of a printed list (step R-Read-3, D107): no rows either, by the reader's own rule. Of a band whose rows are known since the record was laid nothing is asked; of one that was typed
  // in, first the column of the first name, then the rows where it stands. `s.said`: the line as the file says it, so a heading typed anew makes no row of the others; without it the reader is asked of the first rows
  function addNames(s) {
    var IN = G.PORTAL.ingest, P = IN && IN.page, h = s.low || 0, out = [], open = s.bands.map(function (b, k) { return k; }).filter(function (k) { return !ADDK.has(s.bands[k].c); }), norm = function (t) { return String(t).toLowerCase().replace(/\s+/g, " ").trim(); }; if (!P || !P.sameLine || !open.length) return out;
    var ks = s.co.map(function (x, c) { return c; }).filter(function (c) { return !(s.ro && s.ro[s.co[c]]); }), words = function (r) { return ks.map(function (c) { return shows(s, r, c); }); }, H = words(h), on = ks.filter(function (c, i) { return norm(H[i]); }), was = s.said && !P.sameLine(H, s.said) ? s.said : null; if (on.length < 2) return out;
    var find = function (c, w) { open.forEach(function (k) { var a = s.bands[k].c[s.co[c]], i, v, r; if (!a) return; see(a.length); for (i = 0; i < a.length; i++) { v = a[i]; v = typeof v === "string" ? v : v.t; if (!v || !w[norm(v)]) continue; r = s.at[k] + i; if (r > h && out.indexOf(r) < 0 && (v = words(r)) && (H.every(function (t, j) { return norm(t) === norm(v[j]); }) || (was && P.sameLine(v, was)))) out.push(r); } }); }, w1 = {}, i, rest = [], r;
    w1[norm(H[ks.indexOf(on[0])])] = 1; find(on[0], w1); if (was) { was.names.forEach(function (t) { w1[t] = 1; }); for (i = 0; i < ks.length && i < 12 && !out.length; i++) find(ks[i], w1); }
    if (out.length && !s.said) { for (r = h + 1; r < s.n && rest.length < 200; r++) if (out.indexOf(r) < 0) { i = words(r); if (i.some(Boolean)) rest.push(i); } if (!P.saysNames(H, rest, rest)) return []; } return out;
  }
  function addsFind(s) {
    if (!s.own || s.lead || s.all || s.n < 2 || !G.PORTAL.ingest) return ADDNO; var on = {}, bare1 = [], held = [], low = (s.low || 0) + 1, z = footRow(s), S = addSums(s), out;
    s.bands.forEach(function (b, k) { addWords(s, k).forEach(function (i) { var r = s.at[k] + i; if (r >= low && r !== z) on[r] = 1; }); });
    addNames(s).forEach(function (r) { if (r !== z) on[r] = 1; });
    merges(s).forEach(function (q) { if (q[2] < 2 || q[0] < low || !addWord(String(shows(s, q[0], q[1])))) return; for (var r = q[0]; r < q[0] + q[2]; r++) if (r !== z) on[r] = 1; });
    Object.keys(S).forEach(function (r) {
      r = +r; if (on[r]) return; if (!s.sums0 && addAlone(s, r, S[r])) { on[r] = 1; bare1.push(r); } else held.push(r);
    });
    var from = 0; held = held.filter(function (r, i) { if (i && held[i - 1] !== r - 1) from = i; return held[from + 4] !== held[from] + 4; });      // (five and more one right under the other run down the column: no totals to name)
    out = Object.keys(on).map(Number); if (!out.length && !held.length) { ADDS.set(s, ADDNO); return ADDNO; } see(out.length);
    ADDS.set(s, out = { rows: out, bare: bare1, held: held, has: function (r) { return on[r] === 1; } }); return out;
  }
  // where the written totals under the data begin: the last rows that hold something, as far as each adds up those over it; -1 where there is none
  function addsTail(s) {
    if (!s.own) return -1; var A = addsUp(s), B = body(s, 1), r = B[1] - 1, at = -1; if (!A.rows.length) return -1; var blank = function (r) { for (var c = 0; c < s.m; c++) { see(1); if (stands(s, r, c)) return false; } return true; };
    for (; r >= B[0]; r--) if (A.has(r)) at = r; else if (!blank(r)) break; return at;
  }
  function addsAlike(a, b) { return same(addsUp(a).rows, addsUp(b).rows); }
  function addsHeld(s) { if (!s.own || s.all || !has(s) || !Object.keys(addSums(s)).length) return []; return addsUp(s).held.map(function (r) { return { r: r, own: !addAlone(s, r, addSums(s)[r]) }; }); }      // the rows named, each with whether it holds something of its own
  // the sheet of a record as it is laid (`rows`: those of its rows with a word for a total, which its reader left out; every other is known to hold none), so nothing of a large file is read to find it out
  function addsKnown(s, rows) { var by = s.bands.map(function () { return []; }); rows.forEach(function (r) { var k = bandOf(s, r); by[k].push(r - s.at[k]); }); s.bands.forEach(function (b, k) { if (!ADDK.has(b.c)) ADDK.set(b.c, by[k]); }); return s; }
  // a source kept before this step: `counted`, its record says nothing of rows left out by their formulas; where there is one it goes on counting it
  function addsKept(s, counted) { if (!s || !s.own || s.all || !counted || !has(s) || s.sums0) return s; var S = addSums(s), l = Object.keys(S); return !l.length ? s : next(s, l.some(function (r) { return addAlone(s, +r, S[r]); }) ? { sums0: 1, sums1: 1 } : { sums1: 1 }); }      // (a sheet of its own: what was found out of the other before it was known is none of its answers)
  // what a record says of the rows it is made of (`source.adds`, written wherever rows are made of a sheet): the rows left out by their formulas alone; an empty list where its sums were asked and none was such a row, so
  // that one that comes to be is known for what it is; null where there is nothing to say: no sum, its reader has them counted, or a source kept before (`sums1`), which goes on as it was
  // (a sheet whose headings stand under other rows, one table under another: of its own rows none is known, as it is laid; those over its headings are the other table's, asked as that table has them)
  function addsSaid(s) { if (s.lead) return s.own && !s.all && s.low && has(s) ? addsUp(next(s, { lead: 0, low: 0 })).bare.filter(function (r) { return r < s.low; }) : null; var A = addsUp(s); return A.bare.length ? A.bare : !s.own || s.all || s.sums0 || s.sums1 || !has(s) || !Object.keys(addSums(s)).length ? null : []; }
  function addsTo(s, to, rows) { var A = addsUp(s), on = {}, out; if (!A.rows.length) { if (!A.held.length) ADDS.set(to, Object.assign({}, ADDNO, { fixed: 1 })); return; } rows.forEach(function (r, i) { if (A.has(r)) on[i + 1] = 1; }); see(rows.length); out = Object.keys(on).map(Number); ADDS.set(to, { rows: out, bare: [], held: [], fixed: 1, has: function (r) { return on[r] === 1; } }); }      // (`fixed`: rows taken out of another sheet, which knows them)
  // a column that comes to its first figures under the total row gets its sum there at once, and one emptied of them lets it go: a column put in with Total on has its total as the ones that stood
  // had, kept with the sheet as they are (never a sum that only shows). A total the reader emptied or wrote stays as it is
  var FIRSTS = { put: 1, edit: 1, paste: 1, fill: 1, carry: 1, lay: 1 };
  function summing(s, to, a) {
    var z = footRow(to), g = null, hits = [], c, c1, t, now, was, auto, p, r; if (z < 1 || !FIRSTS[a.k]) return null; c = a.k === "put" ? whole(a.at && a.at[1], 0, s.m - 1) : 0; c1 = a.k === "put" ? c : to.m - 1;
    for (; c <= c1; c++) {
      t = String(raw(to, z, c)).trim(); p = F().addr(1, c) + ":" + F().addr(z - 1, c); auto = "=" + (runs(to) ? "SUBTOTAL(9," : "SUM(") + p + ")"; if ((t && t !== auto) || isOwn(to, c) || (to.ro && to.ro[to.co[c]])) continue;
      now = figures(to, c, 0.9); was = c < s.m && s.n > 1 ? figures(s, c, 0) : 0; if (t ? figures(to, c, 0) || !was : !now || was || String(c < s.m && footRow(s) > 0 ? raw(s, footRow(s), c) : "").trim()) continue;
      if (!t) { for (r = 1; r < Math.min(z, 50) && !/^0\d/.test(shows(to, r, c)); ) r++; if (r < Math.min(z, 50)) continue; }      // "00012" names a thing
      g = g || open(to); set(g, z, c, typed(t ? "" : auto, wears(val(to, z, c)), to)); hits.push({ r0: z, r1: z, c0: c, c1: c });
    }
    return g ? { s: done(g), hit: hits } : null;
  }
  // ---- an act that puts the per cent on a whole column, or takes it off (step R-Total-2, the point F459, decision 10235): its letter, its card and the bar with the whole column chosen, a form pasted or painted over it.
  // The sheet notes the act itself (`tn`, by the column's own number: 1 put on, 0 taken off), so a step of Undo takes the note back with the form, and nothing ever reads it off the cells: single cells, a row put in or
  // taken out and whatever is typed leave it as it is. Where all looks are the columns' (a source whose data is not changed here) one cell's form is its column's
  var PUTS = { nf: 1, clear: 1, carry: 1, fill: 1, lay: 1 };
  function wornPer(s, c) { var nf = wornBy(s, s.co[c]).nf; return !!nf && nf.k === "pct"; }
  function ownForms(s, c) { return s.ct[KINDS.indexOf("nf")][s.co[c]] > 0; }      // whether a cell of it wears a form of its own
  // whether every cell of a column wears the per cent an act has just laid over it, one that holds nothing asked only where all are empty
  function allPer(s, c) {
    var B = body(s, 1), r, v, x, per = wornPer(s, c), any = false, bare = true; if (!ownForms(s, c)) return per;
    for (r = Math.max(1, B[0]); r < B[1]; r++) { v = val(s, r, c); x = typeof v === "string" || v.nf === undefined ? per : !!v.nf && v.nf.k === "pct"; if (typeof v === "string" ? !/\S/.test(v) : !/\S/.test(v.t || "") && !v.fm) { bare = bare && x; continue; } any = true; if (!x) return false; } return any || bare;
  }
  function noting(s, to, a) {
    var tn = null, put1 = function (c, on) { var x = to.co[c]; if ((on && c < s.m && wornPer(s, c) && !ownForms(s, c)) || (s.ro && s.ro[x] && !s.lk)) return; tn = tn || Object.assign({}, to.tn); tn[x] = on ? 1 : 0; }, full = function (b) { return b.r0 === 0 && b.r1 >= s.n - 1; }, each = function (b, fn) { for (var c = b.c0; c <= b.c1; c++) fn(c); }, q, b, n;      // (one that is a per cent as a whole already is made none by the same form given again)
    if (to === s || (a.k === "nf" && a.nf && a.nf.k === undefined) || !PUTS[a.k] || (runs(s) && !s.lk)) return to;
    if (a.k === "nf" || (a.k === "clear" && a.what !== "words")) { n = !!a.box && a.box.all === "col"; boxesOf(s, a.box).filter(function (x) { return n || full(x); }).forEach(function (x) { each(x, function (c) { put1(c, allPer(to, c)); }); }); }      // (`all`: the painter pressed on a letter, which leaves the heading as it is)
    else if (a.k === "carry") { q = carryOf(s, a); b = carryBox(q); if (!a.copy && full(q.b)) each(q.b, function (c) { put1(c, false); }); if (full(b)) each(b, function (c) { put1(c, allPer(to, c)); }); }
    else if (a.k === "lay" && a.only !== "words") { b = layBox(layOf(s, a)); if (full(b)) each(b, function (c) { put1(c, allPer(to, c)); }); }
    else if (a.k === "fill") { q = boxOf(s, a.from); if (full(q)) for (n = 0; n < to.m; n++) if ((n > q.c1 && n <= +(a.to || {}).c1) || (n < q.c0 && n >= +(a.to || {}).c0)) put1(n, allPer(to, n)); }
    return tn ? next(to, { tn: tn }) : to;
  }
  // its own sum in the total row goes along in the same act, so one step of Undo takes back both. What a column is its source says (`averaged`); a total typed another way stays as it was typed
  function turning(s, to) {
    var z = footRow(to), z0 = footRow(s), g = null, hits = [], c, c0, t, k; if (z < 2 || z0 < 0 || to.tn === s.tn) return null;
    for (c = 0; c < to.m; c++) {
      t = String(raw(to, z, c)); k = TR().footOf(t, c, 1, z - 1); c0 = k ? s.co.indexOf(to.co[c]) : -1; if (c0 < 0 || (to.tn || {})[to.co[c]] === (s.tn || {})[to.co[c]] || TR().footOf(raw(s, z0, c0), c0, 1, z0 - 1) !== k || averaged(s, c0) !== (k === "avg") || averaged(to, c) === (k === "avg")) continue;
      g = g || open(to); set(g, z, c, typed(TR().footAs(t, k === "avg" ? "sum" : "avg"), wears(val(to, z, c)), to)); hits.push({ r0: z, r1: z, c0: c, c1: c });
    }
    return g ? { s: done(g), hit: hits } : null;
  }
  // what was noted of the columns, laid on a sheet opened with changes that were not saved, their sums in its total row with it: `on(slot)` 1, 0 or undefined
  function perNoted(s, on) { var tn = null; s.co.forEach(function (x) { var v = on(x); if (v === 0 || v === 1) (tn = tn || Object.assign({}, s.tn))[x] = v; }); if (!tn) return s; var to = next(s, { tn: tn }), T = turning(s, to); return T ? T.s : to; }
  // whether a formula adds up or counts figures written with their unit ("2 days"): another program reads those as words, so a file carries its result (step SV1, F138)
  function sumsUnits(s, t) {
    if (s.ko && F().counting(t)) return true;      // (step FM2) its columns stand in the file as the page shows them, in another order than it counts them in
    if (!s.own || !/\b(SUM|SUBTOTAL|AVERAGE|MIN|MAX|COUNT|MEDIAN|PRODUCT|LARGE|SMALL|RANK|MODE|STDEV|VAR|PERCENTILE|QUARTILE|AGGREGATE|D(?:SUM|COUNT|AVERAGE|MAX|MIN|GET)|HARMEAN|TRIMMEAN|AVEDEV|DEVSQ|SKEW|KURT|PERCENTRANK|CORREL|PEARSON|RSQ|SLOPE|INTERCEPT|STEYX|FORECAST|COVAR|XNPV|XIRR|MIRR|FVSCHEDULE|GCD|LCM|SERIESSUM)/i.test(t)) return false; var m, R = /\$?([A-Z]{1,3})\$?\d*:\$?([A-Z]{1,3})\$?\d*/gi, no = function (w) { return w.toUpperCase().split("").reduce(function (n, x) { return n * 26 + x.charCodeAt(0) - 64; }, 0) - 1; }, c;
    while ((m = R.exec(t))) for (c = no(m[1]); c <= Math.min(no(m[2]), s.m - 1); c++) { var n = 0, w = 0, by = {}; ofHead(s, c, "kin").forEach(function (x) { if (x) { n += x.n; w += x.w; meet(by, x.by); } }); if (agreed(by, w, n)) return true; } return false;
  }
  function figures(s, c, most) { var n = 0, w = 0, by = {}, e; ofHead(s, c, "kin").forEach(function (x) { if (x) { n += x.n; w += x.w; meet(by, x.by); } }); e = s.own ? agreed(by, w, n) : null; if (e) n += e.n; return n >= w * most ? n : 0; }      // how many figures a column holds; none where fewer than so many of its words are
  // whether a figure was typed or pasted in the total row since the sheet `was`: it is no row of the data, and the place says so
  function footTyped(was, s) { var z = footRow(s), y = footRow(was), c; if (z < 0 || y < 0 || was === s) return false; for (c = 0; c < s.m; c++) if (TR().tnum(raw(s, z, c)) && !(c < was.m && raw(was, y, c) === raw(s, z, c))) return true; return false; }
  function taking(s, q) {      // the total row's own sums that ended right over the rows put in take them in
    if (!has(s)) return s; var g = null, r = s.n - 1, c, v, t; for (c = 0; c < s.m; c++) { v = val(s, r, c); see(1); if (!isFm(v)) continue; t = F().grown(fmSeen(s, v), q[0] - 1, q[1]); if (t !== null) { g = g || open(s); set(g, r, c, typed(t, wears(v), s, v)); } } return g ? done(g) : s;
  }
  function standing(s, to) {      // the total row's own sums as they stood: lines that slide in a few columns take none of the data out of them
    var g = open(to), r = s.n - 1, c, v; for (c = 0; c < s.m; c++) { v = val(s, r, c); see(1); if (isFm(v)) set(g, r, c, typed(fmSeen(s, v), wears(v), to, v)); } return done(g);
  }
  // ---- a sheet that takes looks alone (step OE1; the owner, 23 December 2026: "the user can only modify look and feel beautification ... and not change the data in the
  // cells"): one value of the sheet, `lk`, the place's words of why its data is not changed there. Every act that would write data, put a row or a column in, take one out or
  // move a row answers those words, for every place that asks `why`, and does nothing; what dresses it is done on whole columns or the row of headings (`boxesOf`), a
  // column that is worked out too. `looks(s, why)` makes a sheet one ("": it takes everything again), `looks(s)` says the words, "" where it takes everything
  var DRESSES = { look: 1, colour: 1, nf: 1, border: 1, cv: 1, set: 1, size: 1, filter: 1 }, ONCOLS = { hide: 1, show: 1, move: 1 }, PUTAWAY = { tie: 1, untie: 1, fold: 1 };
  function whyLooks(s, a) {
    if (s.gt && a.k !== "size" && !a.name && (DRESSES[a.k] || a.k === "clear" || ONCOLS[a.k]) && !onMade(s, a)) return GROW.table;
    if (s.lk && a.rows && (DRESSES[a.k] || a.k === "clear")) return SAY.rowLook;      // `rows`: the place says that whole rows are chosen
    if (!s.lk || DRESSES[a.k] || PUTAWAY[a.k] || (a.k === "clear" && a.what === "look") || (ONCOLS[a.k] && a.what !== "row") || (a.k === "put" && a.name && Array.isArray(a.at) && a.at[0] === 0) || (a.k === "carry" && Array.isArray(a.from) && a.from.length > 1)) return "";      // (several ranges: said below, what is chosen can be copied one by one)
    var y = G.PORTAL.cells.grows ? G.PORTAL.cells.grows(s, a) : null; return y !== null ? y : a.k === "hide" ? SAY.oneRow : s.lk;
  }
  function looks(s, why1) { return why1 === undefined ? s.lk || "" : next(s, { lk: String(why1 || "") }); }
  // whether an act would write in a column that is worked out (step TE2d)
  var WRITES = { put: 1, edit: 1, look: 1, colour: 1, nf: 1, border: 1, clear: 1, merge: 1, fill: 1, paste: 1, carry: 1, lay: 1, cv: 1, dv: 1, once: 0, trim: 1, caps: 1, parts: 1, gaps: 1, alike: 1 };
  function onWorked(s, a) {
    if (!s.ro || !WRITES[a.k] || s.lk || (a.own && a.k === "put" && a.at[0] === footRow(s))) return false;      // (`own`: its sum in the total row, put there by the app, point F235)
    var hit1 = function (c0, c1) { for (var c = Math.max(0, c0); c <= c1 && c < s.m; c++) if (s.ro[s.co[c]]) return true; return false; }, at = function (b) { return Array.isArray(b) && typeof b[0] === "number" ? hit1(b[1], b[1]) : [].concat(b || []).some(function (x) { x = boxOf(s, x); return hit1(x.c0, x.c1); }); };
    return Array.isArray(a.cols) ? a.cols.some(function (c) { return hit1(c, c); }) : a.k === "put" || a.k === "paste" ? at(a.at) : at(a.k === "fill" || a.k === "carry" || a.k === "lay" ? (Array.isArray(a.to) ? [a.to] : a.to) : a.box) || (a.k === "carry" && !a.copy && at(a.from));
  }
  function why(s, a) {
    a = a || {}; if (a.apart && TAKESAPART[a.k]) s = asunder(s); if (s.lk) { var no = whyLooks(s, a); if (no) return no; } if (onWorked(s, a)) return SAY.worked; no = whyLies(s, a); if (no) return no;
    if (a.k === "delete") { var p = span(s, a); return (a.what !== "col" && runs(s) ? runs(s).many(p[0], p[1]) : p[1] - p[0] + 1) >= p[2] ? SAY.least : ""; }
    if ((a.k === "move" || a.k === "fill" || a.k === "lay") && (footed(s, a) || {}).a === null) return SAY.foot;
    if (a.k === "move") { var v = span(s, a), at = whole(a.at, 0, v[2]); return at >= v[0] && at <= v[1] + 1 ? "" : torn(s, a.what, v[0], v[1], at) ? SAY.merged : a.what !== "col" && apartBy(s, v[0], v[1]) ? SAY.left : ""; }
    if (a.k === "merge") return whyMerge(s, a);
    if (a.k === "colour") return fillOf(a.fill) === null ? SAY.colour : "";
    if (a.k === "border") return edgeNow(a) === undefined ? SAY.colour : "";
    if (a.k === "nf") return whyFormat(a);
    if (a.k === "hide") return whyHide(s, a);
    if (a.k === "tie") return whyTie(s, a); if (a.k === "untie") return tiesIn(s, a).length ? "" : SAY.untie; if (a.k === "fold") return whyFold(s, a);
    if (a.k === "sort" || a.k === "group") return whySort(s, a);
    if (a.k === "filter") return whyFilter(s, a);
    if (a.k === "dv") return a.rule && a.rule.k === "list" && a.rule.v && !a.rule.v.some(function (t) { return /\S/.test(String(t)); }) ? SAY.list : "";
    if (a.k === "fill") { var f = boxOf(s, a.from), t = a.to || {}, tall0 = +t.r1 > f.r1 || +t.r0 < f.r0; return fillsOver(s, f, tall0, tall0 ? Math.min(f.r0, +t.r0 || 0) : Math.min(f.c0, +t.c0 || 0), tall0 ? Math.max(f.r1, +t.r1 || 0) : Math.max(f.c1, +t.c1 || 0)) ? SAY.merged : ""; }
    if (a.k === "paste") return pastesUnder(s, a) ? SAY.under : "";
    if (a.k === "carry" && ACTS.carry) return whyCarry(s, a); if (a.k === "lay") return whyLay(s, a); if (a.k === "slide") return whySlide((footed(s, a) || { s: s }).s, a);
    if (TIDIES[a.k]) return whyTidy(s, a);
    return "";
  }
  // ---- a table's rules (step TE1a of the one table engine, docs/briefs/TE.md). The owner, 23 December 2026: "I do not want to see two
  // engines: one table engine. In other words, one [spreadsheet] capability used everywhere. Whenever a user draws a table, be it in a
  // dashboard, be it in a presentation, be it in a data source, or be it in future capabilities, it has to be one engine." And: "the
  // current table already has table formatting and table coloring, so don't delete the existing." So the rules of a slide's and a
  // dashboard's table stand here, moved word for word out of templates/canvas/tables.js and templates/canvas/tabletools.js: its styles
  // and switches, a cell and its edges, number formats, dates, colour by value's values, merges, the cleaner, the filters, the tools and
  // what a cell says. They stand in a scope of their own, `tableRules`, because this file has names of its own with other meanings
  // (`whole`, `words`, `table`, `cellOf`, `colour`): inside it `whole` is the canvas's, which rounds and answers `undefined`. What they
  // ask of the canvas (its limits, its cleaners of a value, a colour, a look and runs, the kinds of a cell, the order of a list, a
  // table's formulas worked out) is handed in once by the canvas (`reads`, asked when a rule is first used, as PORTAL.formula.reads is),
  // never a second copy of a helper. Answered as PORTAL.cells.rules; the canvas keeps every name as a thin call of it
  function tableRules() {
    var from = null, got = false, LIMITS, CELLS, RUNS_ON, isObj, num, whole, words, colour, fmt, runs, orderOf, tres;
    function ready() {
      if (got) return; var H = from();
      LIMITS = H.LIMITS; CELLS = H.CELLS; RUNS_ON = H.RUNS_ON; isObj = H.isObj; num = H.num; whole = H.whole; words = H.words; colour = H.colour; fmt = H.fmt; runs = H.runs; orderOf = H.orderOf; tres = H.tres;
      got = !!RUNS_ON;      // the canvas reads its parts in order: asked again until the last of them is there
    }
    // ---- from here to `on`: the canvas's own text, as it stood there (its indentation too)
  // ---- a table (a slide's own: plan step S13a; the owner's observation 12, "Tables on slides only"): rows of cells (each its words,
  // their runs, a role: a heading cell or a figure), at most 60 by 12. A merged cell says how many columns and rows it spans (`cs`, `rs`),
  // never past the table's edge and never over another merged cell (one that would is no merged cell); the cells under it are kept empty,
  // so every row stays as wide as the table. A width per column and a height per row in inches (`cw`, `rh`; 0: a column shares what is
  // left of the table's width, a row is as high as its words need). Since step S13b a cell may carry a look of its own (`f`, `bd`) and
  // the table a style and its switches (`st`, `total`, `fcol`, `lcol`, `bcol` beside `head` and `band`)
  var TMIN = 0.15;                                                   // the least a column that shares what is left is given, in inches
  var TPAD = [0.05, 0.08, 0.05, 0.08];                               // a cell's margins where the table says none (`cpad`: top, right, bottom, left, in inches)
  // ---- a table's look (plan step S13b; the owner's observations 12 and 30). A style is a description, never a drawing of its own:
  // it says which of the theme's colours the lines, the header row, the total row, the first and the last column and the bands take
  // (a colour: one of the theme's by its name and its strength in per cent; a line: with its width in points), so every theme has
  // every style at once and the same theme always gives the same table. A table keeps its style's key (`st`; none: the first one,
  // every cell seen) and its switches (`head`, `total`, `band`, `fcol`, `lcol`, `bcol`); a cell keeps only what was set on it by hand
  // (`f`: its words' look, its alignment and its fill, by the format's own names; `bd`: its edges). `tlook` (below, with the colours)
  // is the one rule that says what shows.
  //   h, v: the lines between rows and between columns; top, foot, side: the table's own edges
  //   head, total, fcol, lcol: a part's fill, its words' colour (`c`), whether they are bold (`b`), the line under the header row
  //   (`under`) and over the total row (`over`); body: every other cell's fill; band, bcol: the tint of every second row and column
  var HAIR = 72 / 128, FIRM = 1.5 * 72 / 128, RULE = 1.5;            // a line of one pixel and of one and a half on a slide (128 to the inch); a rule of a point and a half
  var TSTYLES = [
    ["grid", "Grid", { h: ["grey", 35, HAIR], v: ["grey", 35, HAIR], top: ["grey", 35, HAIR], foot: ["grey", 35, HAIR], side: ["grey", 35, HAIR],
      head: { b: 1, under: ["brand", 100, FIRM] }, total: { b: 1, over: ["grey", 100, FIRM] }, fcol: { b: 1 }, lcol: { b: 1 }, band: ["grey", 8], bcol: ["grey", 8] }],
    ["light", "Light", { h: ["grey", 35, HAIR], foot: ["grey", 35, HAIR],
      head: { b: 1, fill: ["brand", 16] }, total: { b: 1, over: ["strong", 100, FIRM] }, fcol: { b: 1 }, lcol: { b: 1 }, band: ["brand", 7], bcol: ["brand", 7] }],
    ["accent", "Accent", { h: ["grey", 35, HAIR], foot: ["strong", 100, FIRM],
      head: { b: 1, fill: ["strong", 100], c: "white" }, total: { b: 1, over: ["strong", 100, FIRM] }, fcol: { b: 1 }, lcol: { b: 1 }, band: ["brand", 10], bcol: ["brand", 10] }],
    ["bands", "Banded", { body: ["brand", 8],
      head: { b: 1, fill: ["strong", 100], c: "white" }, total: { b: 1, fill: ["brand", 34] }, fcol: { b: 1 }, lcol: { b: 1 }, band: ["brand", 20], bcol: ["brand", 20] }],
    ["dark", "Dark", { h: ["grey", 35, HAIR], foot: ["deep", 100, FIRM],
      head: { b: 1, fill: ["deep", 100], c: "white" }, total: { b: 1, fill: ["grey", 14], over: ["deep", 100, FIRM] }, fcol: { b: 1 }, lcol: { b: 1 }, band: ["grey", 8], bcol: ["grey", 8] }],
    ["ruled", "Ruled", { top: ["strong", 100, RULE], foot: ["strong", 100, RULE],
      head: { b: 1, under: ["strong", 100, FIRM] }, total: { b: 1, over: ["strong", 100, FIRM] }, fcol: { b: 1 }, lcol: { b: 1 }, band: ["grey", 8], bcol: ["grey", 8] }],
    ["frame", "Framed", { h: ["brand", 45, HAIR], v: ["brand", 45, HAIR], top: ["strong", 100, RULE], foot: ["strong", 100, RULE], side: ["strong", 100, RULE],
      head: { b: 1, fill: ["brand", 16], under: ["strong", 100, FIRM] }, total: { b: 1, over: ["strong", 100, FIRM] }, fcol: { b: 1 }, lcol: { b: 1 }, band: ["brand", 7], bcol: ["brand", 7] }],
    ["filled", "Filled", { h: ["white", 100, FIRM], v: ["white", 100, FIRM], body: ["brand", 12],
      head: { b: 1, fill: ["strong", 100], c: "white" }, total: { b: 1, fill: ["brand", 36] }, fcol: { b: 1, fill: ["brand", 26] }, lcol: { b: 1, fill: ["brand", 26] }, band: ["brand", 22], bcol: ["brand", 22] }]
  ];
  var TSTYLE = {}; TSTYLES.forEach(function (s) { TSTYLE[s[0]] = s[2]; });
  var TPARTS = ["head", "band", "total", "fcol", "lcol", "bcol"];     // a table's switches: a header row, banded rows, a total row, a first and a last column, banded columns
  // a cell's own look: the format's names a cell may carry (its words' look, its alignment across and up and down, its line height, its
  // fill and a second colour the fill runs down to; `wrap` "on", step TE2b: on a sheet its words take the lines they need, where every other cell
  // keeps to one; a slide's table wraps its words as it always did and does not ask it), and its four edges (top, right, bottom, left: 0 for none, else a line's colour,
  // its width in points, 1 when left out, and its dash)
  // Since step S13c a cell may also say which way its words run (`dir`: v90 or v270) and that its lines are a list (`list`: bullet or
  // number), and how its figure is written (`nf`, beside `f`: a number with its thousands apart, an amount of money, a per cent, with
  // so many decimals; the figure itself is kept as it was typed). The table may colour a column of figures by value (`cv`: for a
  // column, a colour scale or data bars, in a colour of the theme's or one picked)
  var CELL_F = ["font", "pt", "fw", "b", "i", "u", "s", "c", "hl", "case", "al", "an", "lh", "fill", "fill2", "dir", "list", "wrap", "ind"], SIDES = ["t", "r", "b", "l"];
  // Since step TE3b its words may stand in from the side they begin at (`ind`, 0 to 4) and at an angle (`dir` "u45" up, "d45" down): `slant` is what the two
  // drawings lay, a box as high and as wide as the words need there, in letters' heights
  function slant(t) { return Math.round((String(t || "").length * 0.52 + 1.25) * 7.0711) / 10; }
  // Since step N15b a figure may also be written short (`short`: 1.2K, 3.4M, 1.1bn) and a date or a time (`date`, as `p` says: "d" 12 Dec
  // 2026, "n" 12/12/2026, "m" Dec 2026, "q" Q4 2026, "t" 14:30, "dt" 12 Dec 2026 14:30); a figure below zero with a minus (none kept),
  // in red (`ng` "r"), in brackets ("b") or both ("rb"); an amount of money in a currency of its column's own (`cur`, three letters)
  // Since step TE3b: accounting (`acc`: the currency's sign at the cell's left edge, brackets below zero, a dash for nought), words (`text`: what is
  // typed stays as typed and is no figure to anything), a power of ten (`sci`: 1.23E+04), a fraction (`frac`: `p` its lower figure, "2", "4", "8",
  // "10", or "99": up to two digits), a duration (`dur`: 26:30, a figure of days as a spreadsheet counts them; `p` "s" with its seconds) and one of
  // one's own (`own`: `pre`, `suf` the words before and after it); `th` 0 its thousands not apart; a date with its weekday ("w"), its month in full
  // ("l"), a time with seconds ("s"). An app from before the step knows no such kind and shows the cell as it is typed
  var NFS = ["num", "cur", "pct", "short", "date", "acc", "text", "sci", "frac", "dur", "own"], CVS = ["scale", "bars", "hi", "icons", "top", "dup", "spark", "goal"];
  var NF_P = ["d", "n", "m", "q", "t", "dt", "w", "l", "s"], NF_NG = ["r", "b", "rb"], NF_FR = ["99", "2", "4", "8", "10"];
  function nfOf(v) {
    if (!isObj(v) || NFS.indexOf(v.k) < 0) return null; var o = { k: v.k }, d = whole(v.d, 0, 6);
    if (v.k === "text") return o;
    if (v.k === "date") { o.p = NF_P.indexOf(v.p) >= 0 ? v.p : "d"; return o; }
    if (v.k === "frac") o.p = NF_FR.indexOf(v.p) >= 0 ? v.p : "99"; else if (v.k === "dur") { if (v.p === "s") o.p = "s"; } else if (d !== undefined) o.d = d;
    if (v.k !== "acc" && NF_NG.indexOf(v.ng) >= 0) o.ng = v.ng;
    if (v.th === 0 && /^(num|cur|acc|own)$/.test(v.k)) o.th = 0;
    if (v.k === "own") ["pre", "suf"].forEach(function (k) { var t = words(v[k], 20).replace(/\n/g, " "); if (t) o[k] = t; });
    if (/^(cur|short|acc)$/.test(v.k) && typeof v.cur === "string" && /^[A-Z]{3}$/.test(v.cur)) o.cur = v.cur;
    if (v.h === 1) o.h = 1;                                           // a table made before step TE1d: its formulas and its total read this cell as they did (`tmend`)
    return o;
  }
  // a rule of colour by value (step S13c, more kinds since step N15b): a colour scale, data bars; a colour where a figure is above, below
  // or between figures, or where the words hold words (`hi`: `op` "gt" | "lt" | "bt" | "has", `a`, `b`, `w`); arrows or dots by value
  // (`icons`: `s` "arrows" | "dots"); the top or the bottom `n` (`top`, `low` 1 for the bottom); the values met more than once (`dup`);
  // a small line or bars of the row's figures in the cell (`spark`: `s` "line" | "bar"; `f` the column its figures start from, to the
  // column before it (or, after it, from the column after it to `f`); none said: the columns of figures right before it). `col` its colour
  var CV_OP = ["gt", "lt", "bt", "has"];
  function cvOf(r, cols, L) {
    L = isObj(L) ? L : LIMITS;
    if (!isObj(r) || CVS.indexOf(r.k) < 0 || typeof r.c !== "number" || r.c !== Math.floor(r.c) || r.c < 0 || r.c >= cols) return null;
    var x = { c: r.c, k: r.k }, col = colour(r.col), fin = function (v) { return typeof v === "number" && isFinite(v) ? Math.max(-1e15, Math.min(1e15, v)) : undefined; };
    if (col) x.col = col;
    if (r.k === "hi") {
      if (CV_OP.indexOf(r.op) < 0) return null; x.op = r.op;
      if (r.op === "has") { var w = typeof r.w === "string" ? words(r.w, 60).trim() : ""; if (!w) return null; x.w = w; return x; }
      var a = fin(r.a); if (a === undefined) return null; x.a = a;
      if (r.op === "bt") { var b = fin(r.b); if (b === undefined) return null; if (b < a) { x.a = b; b = a; } x.b = b; }
      return x;
    }
    if (r.k === "icons") { x.s = r.s === "dots" ? "dots" : "arrows"; delete x.col; return x; }
    if (r.k === "spark") { x.s = r.s === "bar" ? "bar" : "line"; var f0 = whole(r.f, 0, cols - 1); if (f0 !== undefined && f0 !== r.c) x.f = f0; return x; }
    if (r.k === "goal") {                                             // by goal (step GF1b): the goal typed (`a`) or the row's own in another column (`f`), lower is better (`low`), the two borders in per cent (`g`)
      var fg = whole(r.f, 0, cols - 1), ag = fin(r.a), gb = G.PORTAL.goal ? G.PORTAL.goal.clean({ form: "figure", gb: r.g }).gb : r.g; delete x.col;
      if (fg !== undefined && fg !== r.c) x.f = fg; else if (ag !== undefined) x.a = ag; if (r.low === 1 || r.low === true) x.low = 1; if (gb) x.g = gb; return x;
    }
    if (r.k === "top") { var n = whole(r.n, 1, L.rows); x.n = n === undefined ? 3 : n; if (r.low === 1 || r.low === true) x.low = 1; return x; }
    return x;
  }
  function edgeOf(e) {
    if (e === 0) return 0; if (!isObj(e)) return undefined;
    var c = colour(e.c); if (!c) return undefined;
    var o = { c: c }, w = num(e.w, 0.25, 6); if (w !== undefined && w !== 1) o.w = w; if (e.d === "dash" || e.d === "dot") o.d = e.d;
    return o;
  }
  function cellOf(c, L) {
    if (!isObj(c)) return { t: "" }; L = isObj(L) ? L : LIMITS;
    var full = words(c.t, 100000), t = full.slice(0, L.cell || LIMITS.cell), q = { t: t }, rn = runs(c.runs, full, t.length);
    if (rn) q.runs = rn; if (CELLS.indexOf(c.r) >= 0) q.r = c.r;
    var cs = whole(c.cs, 1, L.cols), rs = whole(c.rs, 1, L.rows); if (cs > 1) q.cs = cs; if (rs > 1) q.rs = rs;
    var f = fmt(c.f), cf = {};
    if (f) CELL_F.forEach(function (k) { if (f[k] !== undefined && !(k === "al" && f[k] === "justify") && !(k === "dir" && f[k] === "h") && !(k === "wrap" && f[k] !== "on") && !(k === "ind" && !f[k])) cf[k] = f[k]; });
    if (cf.fill2 && (!cf.fill || cf.fill === "none")) delete cf.fill2;      // a second colour needs a first
    if (Object.keys(cf).length) q.f = cf;
    var nf = nfOf(c.nf); if (nf) q.nf = nf;                               // how its figure is written (step S13c)
    // its formula (step N15c): its text from its "=" on, as it was typed; `ff` where the app does not work it out and its words are the
    // result a file saved. A cell with a formula has no words with a look of their own (its words are its result)
    var fm = typeof c.fm === "string" ? words(c.fm, LIMITS.fm).replace(/\n/g, " ").trim() : "";
    if (/^=./.test(fm)) { q.fm = fm; delete q.runs; if (c.ff === 1 || c.ff === true) q.ff = 1; else if (c.fa) q.fa = 1; if (!q.ff && Array.isArray(c.ol)) { var ol = c.ol.slice(0, L.rows).map(function (r) { return (Array.isArray(r) ? r : []).slice(0, L.cols).map(function (t) { return words(t, L.cell || LIMITS.cell); }); }); if (ol.length && ol[0].length && ol.length * ol[0].length > 1 && ol.every(function (r) { return r.length === ol[0].length; })) q.ol = ol; } }      // (step FN2) the words of an answer that fills several cells, as they were last worked out
    if (isObj(c.bd)) { var bd = {}; SIDES.forEach(function (s) { var e = edgeOf(c.bd[s]); if (e !== undefined) bd[s] = e; }); if (Object.keys(bd).length) q.bd = bd; }
    return q;
  }
  function table(o) { o = o.pc === 1 ? o : tmend(o); var out = tidy(o); out.pc = 1; return out; }      // read the new way from here on (`pc`, step TE1d)
  function tidy(o, L) {
    L = isObj(L) ? L : LIMITS;
    var out = {}, rows = (Array.isArray(o.rows) ? o.rows : []).slice(0, L.rows).map(function (r) { return (Array.isArray(r) ? r : []).slice(0, L.cols).map(function (c) { return cellOf(c, L); }); });
    var cols = Math.max.apply(null, [1].concat(rows.map(function (r) { return r.length; })));
    if (!rows.length) rows = [[]];
    rows.forEach(function (r) { while (r.length < cols) r.push({ t: "" }); });
    // merged cells, in reading order: cut at the table's edge; one that would lie over an earlier one is a plain cell; what lies under one is empty
    var under = rows.map(function (r) { return r.map(function () { return false; }); });
    rows.forEach(function (r, ri) {
      r.forEach(function (c, ci) {
        if (under[ri][ci]) { r[ci] = { t: "" }; return; }
        var cs = Math.min(c.cs || 1, cols - ci), rs = Math.min(c.rs || 1, rows.length - ri), free = true, i, j;
        for (i = ri; i < ri + rs && free; i++) for (j = ci; j < ci + cs; j++) if (under[i][j]) { free = false; break; }
        if (!free) { cs = 1; rs = 1; }
        if (cs > 1) c.cs = cs; else delete c.cs; if (rs > 1) c.rs = rs; else delete c.rs;
        for (i = ri; i < ri + rs; i++) for (j = ci; j < ci + cs; j++) if (i !== ri || j !== ci) under[i][j] = true;
      });
    });
    out.rows = rows;
    return tkeys(o, out, rows.length, cols, L);
  }
  // the table's own values beside its cells (its switches, style, widths and heights, colour by value, filters and tools), cleaned from
  // `o` onto `out` for a table of n rows by cols columns. A rule of its own since step TE1b, so that a sheet of any size (PORTAL.cells)
  // asks the very cleaner a slide's table has: `L` the most rows and columns a list or a merge may name (none said: the table's LIMITS)
  function tkeys(o, out, n, cols, L) {
    L = isObj(L) ? L : LIMITS; var B;
    TPARTS.forEach(function (k) { if (o[k] === 0 || o[k] === 1 || o[k] === true || o[k] === false) out[k] = o[k] ? 1 : 0; });
    if (typeof o.st === "string" && o.st !== TSTYLES[0][0] && Object.prototype.hasOwnProperty.call(TSTYLE, o.st)) out.st = o.st;      // its style (the first one is no style kept)
    if (Array.isArray(o.cw)) { var cw = []; for (var i = 0; i < cols; i++) { var v = num(o.cw[i], 0, 60); cw.push(v === undefined ? 0 : v); } if (cw.some(function (v) { return v > 0; })) out.cw = cw; }
    if (Array.isArray(o.rh)) { var rh = []; for (var k = 0; k < n; k++) { var h = num(o.rh[k], 0, 60); rh.push(h === undefined ? 0 : h); } if (rh.some(function (v) { return v > 0; })) out.rh = rh; }
    if (o.fit === "shrink" || o.fit === "none") out.fit = o.fit;
    if (Array.isArray(o.cpad) && o.cpad.length === 4) { var cp = o.cpad.map(function (v) { return num(v, 0, 1); }); if (cp.every(function (v) { return v !== undefined; })) out.cpad = cp; }
    // colour by value (step S13c): one rule a column at the most, the column one the table has; in the order of its columns
    if (Array.isArray(o.cv)) {
      var cv = [], had = {};
      o.cv.slice(0, 2 * L.cols).forEach(function (r) { var x = cvOf(r, cols, L); if (!x || had[x.c]) return; had[x.c] = 1; cv.push(x); });
      cv.sort(function (a, b) { return a.c - b.c; }); if (cv.length) out.cv = cv;
    }
    // its filters (step N15a): the filter row on (`fr`: a filter button on every heading; it needs the header row), and one filter a
    // column at the most (`fl`), in the order of its columns: the values it shows ticked, or a condition on its figures (`flOf`)
    // (`fr` 2, step TE2c: a sheet whose first row is the headings by its place, with no header row switched on)
    if (((o.fr === 1 || o.fr === true) && out.head) || o.fr === 2) {
      out.fr = o.fr === 2 ? 2 : 1;
      if (Array.isArray(o.fl)) {
        var fl = [], hadF = {};
        o.fl.slice(0, 2 * L.cols).forEach(function (r) { var x = flOf(r, cols, L); if (x && !hadF[x.c]) { hadF[x.c] = 1; fl.push(x); } });
        fl.sort(function (a, b) { return a.c - b.c; }); if (fl.length) out.fl = fl;
      }
    }
    // its tools (step N15d): the heading row and the first column frozen (`fzr`: with the header row; `fzc`), rows and columns hidden
    // (`hr`, `hc`: their places; never every column), rows grouped by a column with subtotals (`gb`: its column, the groups shut by
    // their words), a list or a tick in a column's cells (`dv`, one a column), a live link to a data set (`ln`: its id, what it
    // last held, as a short mark, and which column had which name then: `c`, [key, name])
    if ((o.fzr === 1 || o.fzr === true) && out.head) out.fzr = 1;
    if (o.fd === 1 || o.fd === true) out.fd = 1;                     // its filters filter the page it stands on (a slide's table since step AF-E1; a dashboard's tile keeps the same word beside its table)
    if (o.fzc === 1 || o.fzc === true) out.fzc = 1;
    var idx = function (a, hi) { var seen = {}, x = []; (Array.isArray(a) ? a : []).slice(0, 2 * L.rows).forEach(function (v) { var w = whole(v, 0, hi); if (w === v && !seen[w]) { seen[w] = 1; x.push(w); } }); return x.sort(function (a1, b1) { return a1 - b1; }); };
    B = tbody({ rows: { length: n }, head: out.head || out.fr, total: out.total });
    var hr = idx(o.hr, n - 1).filter(function (i) { return i >= B[0] && i < B[1]; }); if (hr.length) out.hr = hr;
    var hc = idx(o.hc, cols - 1); if (hc.length && hc.length < cols) out.hc = hc;
    if (isObj(o.gb) && whole(o.gb.c, 0, cols - 1) === o.gb.c) {
      var gb = { c: o.gb.c }, sh = [], seenS = {};
      (Array.isArray(o.gb.shut) ? o.gb.shut : []).slice(0, L.rows).forEach(function (t) { if (typeof t !== "string") return; t = words(t, (L.cell || LIMITS.cell)).trim(); if (!seenS["~" + t]) { seenS["~" + t] = 1; sh.push(t); } });
      if (sh.length) gb.shut = sh; out.gb = gb;
    }
    if (Array.isArray(o.ad)) out.ad = idx(o.ad, cols - 1);      // and those that say they are added up (step R-Total-2)
    if (Array.isArray(o.av)) out.av = idx(o.av, cols - 1);      // its averaged columns, as a downloaded file says them (step RF2): never kept in the app, which asks the rule
    if (Array.isArray(o.dv)) {
      var dv = [], hadD = {};
      o.dv.slice(0, 2 * L.cols).forEach(function (r) { var x = dvOf(r, cols, L); if (x && !hadD[x.c]) { hadD[x.c] = 1; dv.push(x); } });
      dv.sort(function (a, b) { return a.c - b.c; }); if (dv.length) out.dv = dv;
    }
    if (Array.isArray(o.kd)) {      // its columns a person says are added up ("sum") or averaged ("avg"), one a column (step R-Total-1, decision 10206)
      var kd = [], hadK = {};
      o.kd.slice(0, 2 * L.cols).forEach(function (r) { if (!isObj(r) || (r.k !== "sum" && r.k !== "avg") || whole(r.c, 0, cols - 1) !== r.c || hadK[r.c]) return; hadK[r.c] = 1; kd.push({ c: r.c, k: r.k }); });
      kd.sort(function (a, b) { return a.c - b.c; }); if (kd.length) out.kd = kd;
    }
    if (isObj(o.ln) && typeof o.ln.s === "string" && /^[a-z0-9]{4,12}$/.test(o.ln.s)) { out.ln = { s: o.ln.s }; if (typeof o.ln.h === "string" && /^[a-z0-9]{1,16}$/.test(o.ln.h)) out.ln.h = o.ln.h; var lc = (Array.isArray(o.ln.c) ? o.ln.c : []).filter(function (x) { return Array.isArray(x) && typeof x[0] === "string" && /^(month|[dm]\d{1,4})$/.test(x[0]) && typeof x[1] === "string"; }).slice(0, L.cols).map(function (x) { return [x[0], x[1].replace(/\s+/g, " ").trim().slice(0, 120)]; }); if (lc.length) out.ln.c = lc; }
    return out;
  }
  // a list or a tick in a column's cells (step N15d): `k` "list" with its values (`v`: thirty at the most, trimmed, each once) or
  // "tick". The header and the total row keep their words
  function dvOf(r, cols, L) {
    L = isObj(L) ? L : LIMITS;
    if (!isObj(r) || (r.k !== "list" && r.k !== "tick") || whole(r.c, 0, cols - 1) !== r.c) return null;
    var x = { c: r.c, k: r.k };
    if (r.k === "list") { var seen = {}; x.v = []; (Array.isArray(r.v) ? r.v : []).slice(0, 60).forEach(function (t) { if (typeof t !== "string") return; t = words(t, (L.cell || LIMITS.cell)).replace(/\n/g, " ").trim(); if (!t || seen["~" + t.toLowerCase()] || x.v.length >= 30) return; seen["~" + t.toLowerCase()] = 1; x.v.push(t); }); if (!x.v.length) return null; }
    return x;
  }
  // one filter of a table (step N15a; the owner's observation 84: "an option to add filters... the same as [a spreadsheet]"): what is
  // kept is values. `k` its kind (`FLS`): "v" the values it shows, ticked (`v`: a cell's words as kept, trimmed; "" an empty cell);
  // "gt" and "lt" figures greater or less than `a`; "bt" figures from `a` to `b`; "top" the `n` largest figures. A new kind of condition
  // is a kind here and a branch of `tshow`, never code in a screen; since step FL2 none is added: every other condition is "r", a rule of PORTAL.filters (`r`)
  // Since step TE2c "bt" may leave one end open (at least `a`, at most `b`), and "mo" shows the cells whose month stands from `a` to `b` ("2026-03",
  // either end open), as a day, a month or a quarter is read (`monthKey`)
  var HOUR = /[ T]\d{1,2}:\d{2}(:\d{2})?$/, FLS = ["v", "gt", "lt", "bt", "top", "mo", "r", "dye"], MO = /^\d{4}-(0[1-9]|1[0-2])$/;
  function dayAlone(t) { return t.replace(HOUR, ""); }      // a day's words without its hour
  function monthKey(t) { var x = tdate(t), d; if (!x || (x.time && !x.day)) return ""; d = new Date(DAY0 + Math.floor(x.v + 1e-9) * 864e5); return d.getUTCFullYear() + "-" + (d.getUTCMonth() < 9 ? "0" : "") + (d.getUTCMonth() + 1); }
  function flOf(r, cols, L) {
    L = isObj(L) ? L : LIMITS;
    if (!isObj(r) || FLS.indexOf(r.k) < 0 || typeof r.c !== "number" || r.c !== Math.floor(r.c) || r.c < 0 || r.c >= cols) return null;
    var x = { c: r.c, k: r.k };
    if (r.k === "v") {
      if (!Array.isArray(r.v)) return null; var seen = {}; x.v = [];
      r.v.slice(0, L.rows).forEach(function (t) { if (typeof t !== "string") return; t = words(t, (L.cell || LIMITS.cell)).trim(); if (seen["~" + t]) return; seen["~" + t] = 1; x.v.push(t); });
      return x;
    }
    if (r.k === "r") { var F9 = G.PORTAL.filters; x.r = F9 ? F9.clean(r.r) : null; if (Array.isArray(x.r)) return { c: r.c, k: "v", v: x.r.map(F9.bare) }; return x.r ? x : null; }      // a rule of the app's one rule of a filter (step FL2)
    if (r.k === "dye") { x.v = (Array.isArray(r.v) ? r.v : []).filter(function (t, i, l) { return typeof t === "string" && /^[gliw]:[#\w]{1,24}$/.test(t) && l.indexOf(t) === i; }).slice(0, 60); return x.v.length ? x : null; }      // the colours a cell wears (step FL2, D40)
    if (r.k === "top") { var nn = whole(r.n, 1, L.rows); if (nn === undefined) return null; x.n = nn; return x; }
    var end = function (v) { return r.k === "mo" ? (MO.test(v) ? v : undefined) : typeof v === "number" && isFinite(v) ? Math.max(-1e15, Math.min(1e15, v)) : undefined; }, a = end(r.a), b = r.k === "bt" || r.k === "mo" ? end(r.b) : undefined;
    if (a === undefined && b === undefined) return null; if (a !== undefined && b !== undefined && b < a) { var t0 = a; a = b; b = t0; }
    if (a !== undefined) x.a = a; if (b !== undefined) x.b = b;
    return x;
  }

  // the rows and the columns of a table that are hidden (step N15d), as they act: { r: { row: 1 }, c: { column: 1 }, nr, nc }. A row is
  // one between the header and the total row; where a merged cell reaches across rows no row is hidden (as none is filtered or sorted),
  // and a column a merged cell reaches across stays; one column at the least always shows
  function thid(q) {
    var R = Array.isArray(q.rows) ? q.rows : [], n = R.length, m = n ? R[0].length : 0, out = { r: {}, c: {}, nr: 0, nc: 0 }, i, j;
    if (!n || (!Array.isArray(q.hr) && !Array.isArray(q.hc))) return out;
    var span = {}, tall = false;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) { var c = R[i][j] || {}; if ((c.rs || 1) > 1) tall = true; for (var k = 1; k < (c.cs || 1); k++) { span[j + k] = 1; span[j + k - 1] = 1; } }
    var B = tbody(q);
    if (!tall) (q.hr || []).forEach(function (r) { if (r >= B[0] && r < B[1] && !out.r[r]) { out.r[r] = 1; out.nr++; } });
    (q.hc || []).forEach(function (c) { if (c >= 0 && c < m && !span[c] && !out.c[c] && out.nc < m - 1) { out.c[c] = 1; out.nc++; } });
    return out;
  }
  // for each cell of a table, the cell that shows there: [row, column] of itself, or of the merged cell it lies under
  function tcover(q) {
    var rows = Array.isArray(q.rows) ? q.rows : [], m = rows.map(function (r) { return r.map(function () { return null; }); });
    rows.forEach(function (r, ri) {
      r.forEach(function (c, ci) {
        if (m[ri][ci]) return;
        for (var i = ri; i < Math.min(rows.length, ri + (c.rs || 1)); i++) for (var j = ci; j < Math.min(r.length, ci + (c.cs || 1)); j++) if (!m[i][j]) m[i][j] = [ri, ci];
      });
    });
    return m;
  }

  // ---- a table's figures (plan step S13c; the owner's observations 12 and 30: "it's spreadsheet capabilities inside slides"). A figure is
  // kept as it was typed and only shown as its cell says (`nf`): a number with its thousands apart, an amount of money in the
  // company's currency (the app's one rule, PORTAL.sign), a per cent, with so many decimals. In the total row (the last row while
  // `total` is on) a cell left empty under a column of figures shows their total; typed over, it is kept as typed. One rule says
  // what every cell shows (`tsay`): the renderer, the presentation writer and the editing screen read it, so they agree.
  //   tnum(text)     -> a figure read from a cell's words: { v, d, pre, suf, pct, grp } (its value, the decimals it was typed with,
  //                     a currency's sign before or after it, whether it was typed as a per cent and with its thousands apart); null
  //                     when the words are no figure
  //   tfmt(n, nf, o) -> the figure as words (`n`: tnum's, or a number). `nf` { k: "num" | "cur" | "pct", d }: with its thousands
  //                     apart, with the currency's sign before it (`o.sign`, else the app's), with a per cent sign; `d` decimals
  //                     (none said: as many as were typed). With no `nf`: as it was typed (its own sign, its own decimals)
  //   tsay(q, o)     -> what every cell of a table says: [[{ t, fig?, total? }]] (`fig`: the figure shown; `total`: worked out)
  var SIGNS = null, SIGNED = null;      // made once for the app's one table of signs: `tnum` asks for every cell that is no plain figure (step TE2d)
  function moneySigns() { var S = G.PORTAL.SIGNS || {}; if (S === SIGNS) return SIGNED; SIGNS = S; return SIGNED = Object.keys(S).map(function (k) { return String(S[k]).trim(); }).filter(Boolean).sort(function (a, b) { return b.length - a.length; }); }
  var COINS = /^(?:EUR|USD|GBP|JPY|CNY|INR|KRW|BRL|CAD|AUD|MXN|NZD|HKD|ILS|VND|PHP|TWD|CHF|SEK|NOK|DKK|PLN|CZK|HUF|ZAR|SGD|TRY|AED|SAR|IDR|THB|MYR|EGP|NGN)$/;      // three letters that are money, as the reader of a file has them (`CODES`): "SKU 2" names a thing (step SV1)
  function tnum(text) {
    var s = String(text == null ? "" : text).trim(), neg = false, pre = "", suf = "", pct = false, mul = 1, m, i, L;
    if (!s || s.length > 40) return null; if (s.charAt(0) === "+" && s.replace(/\D/g, "").length >= 10 && !/[.,]/.test(s)) return null; if (s.length > 15 && /^[-+]?\d{16,}$/.test(s)) return null;      // a plus and ten digits or more: a phone number (F211); sixteen digits or more: a card or an account (F282), as the reader of a file has them
    if (s.length < 16 && (m = /^-?\d+(?:\.(\d+))?$/.exec(s))) return { v: +s, d: m[1] ? Math.min(6, m[1].length) : 0, pre: "", suf: "", pct: false, grp: false };      // a plain figure, the most there are of: the same answer at once (step TE1c)
    if (/^(?:\d{1,2}\.\d{1,2}\.(?:\d{4}|\d{2})|\d{4}\.\d{1,2}\.\d{1,2})(?!\d)/.test(s)) return null;      // a day written with full stops is no figure (step SV1), as the reader of a file has it
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1).trim(); }                      // a figure in brackets is below zero
    if ((m = /^[-−+]\s*/.exec(s))) { if (m[0].charAt(0) !== "+") neg = !neg; s = s.slice(m[0].length); }
    for (L = moneySigns(), i = 0; i < L.length; i++) {                                       // a currency's sign, before or after
      if (s.indexOf(L[i]) === 0) { pre = L[i]; s = s.slice(L[i].length).trim(); break; }
      if (s.length > L[i].length && s.slice(-L[i].length) === L[i]) { suf = (/\s$/.test(s.slice(0, -L[i].length)) ? " " : "") + L[i]; s = s.slice(0, -L[i].length).trim(); break; }
    }
    if (!pre && !suf) {                                                                     // or its three letters
      if ((m = /^([A-Z]{3})\s?(?=[\d.,])/.exec(s)) && COINS.test(m[1])) { pre = m[1] + " "; s = s.slice(m[0].length); }
      else if ((m = /^(.*\d[.,]?)\s?([A-Z]{3})$/.exec(s)) && COINS.test(m[2])) { suf = " " + m[2]; s = m[1]; }
    }
    if ((pre || suf) && !neg) { if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1).trim(); } else if (/^[-–]$/.test(s)) s = "0"; }      // as accounting writes it: brackets after the sign, a dash for nought (step TE3b)
    if ((m = /^[-−]\s*/.exec(s))) { neg = !neg; s = s.slice(m[0].length); }             // a minus after the currency's sign
    if ((m = /\s?%$/.exec(s))) { pct = true; s = s.slice(0, -m[0].length); }
    else if ((m = /\s?(k|K|m|M|bn)$/.exec(s)) && (pre || suf || (m[0] === m[1] && m[1] !== "m"))) {      // a size is money's, or written on the figure: "5 m" is 5 of a unit (as `sizeIn` of the reader has it)
      mul = m[1] === "bn" ? 1e9 : /m/i.test(m[1]) ? 1e6 : 1e3; s = s.slice(0, -m[0].length); }
    var apart = /[\s']/.test(s); if (apart && /\d[.,]?\s+(?!(?:\d{2}\s)*\d{3}(?!\d))\d/.test(s)) return null;      // spaces that part no thousands: "+49 170 1234567" is a phone number (step SV1), as the reader of a file has it
    s = s.replace(/[\s']/g, "");      // a space of any kind (a thin or a hard one too) or an apostrophe parts thousands
    if (!/^(\d[\d.,]*|[.,]\d+)$/.test(s)) return null;
    var dots = s.split(".").length - 1, commas = s.split(",").length - 1, dec = "";
    if (dots && commas) dec = s.lastIndexOf(".") > s.lastIndexOf(",") ? "." : ",";         // both: the last one parts the decimals
    else if (commas === 1 && !/^\d{1,3},\d{3}$/.test(s)) dec = ",";                         // one comma that parts no thousands: a decimal comma
    else if (dots === 1) dec = ".";
    var at = dec ? s.lastIndexOf(dec) : -1, head = at < 0 ? s : s.slice(0, at), tail = at < 0 ? "" : s.slice(at + 1);
    if (/[.,]/.test(tail)) return null;
    var v = parseFloat((head.replace(/[.,]/g, "") || "0") + (tail ? "." + tail : "")) * mul; if (!isFinite(v)) return null;
    if (pct) v /= 100;                                                // "25%" is the figure 0.25 (step TE1d)
    return { v: neg ? -v : v, d: mul > 1 ? 0 : Math.min(6, tail.length), pre: pre, suf: suf, pct: pct, grp: apart || /[.,]/.test(head) };
  }
  // A figure of the data TYPED IN A FIELD (step R-Typed, decision 10226; the owner, 27 December 2026, asked what 1.000 means in English: "One"): a goal, a target, a limit, a filter's two
  // ends. `tnum` reads it, with two things of the field's own, by the language alone and never by the field: in French and Spanish one full stop with three figures after it parts thousands
  // (1.000 is one thousand, never after a lone nought), in English it is the decimal sign; and a size after a figure is one ("5 m" is five million, in a cell five metres). "90%" is 90
  //   figTyped(text) -> the figure, or NaN;   figField(v, dec) -> what a field says of it: its thousands apart, and in words `figTyped` reads back as the same figure ("1.1250" in French)
  function fieldEn() { var L = G.PORTAL.shell && G.PORTAL.shell.lang; return !L || !L.now || L.now() === "en"; }
  function figTyped(text) {
    var s = String(text == null ? "" : text).trim(), x; if (/^[-+]?\d+(\.\d+)?e[-+]?\d+$/i.test(s)) return isFinite(+s) ? +s : NaN;
    if (!fieldEn() && !/\d\s?(k|m|bn)$/i.test(s)) s = s.replace(/^([^\d.,]*0*[1-9]\d{0,2})\.(\d{3}[^\d.,]*)$/, "$1$2");
    s = s.replace(/^([^\d.,]*0+),(\d{3}[^\d.,]*)$/, "$1.$2");      // nothing is parted after a lone nought: "0,750" is 0.75 in every language, as "0.750" is
    x = tnum(/\d\s?(k|m|bn)$/i.test(s) ? "USD " + s : s); return !x ? NaN : x.pct ? Math.round(x.v * 1e8) / 1e6 : x.v;
  }
  function figField(v, dec) {
    if (typeof v !== "number" || !isFinite(v)) return ""; var k = Math.pow(10, dec || 0), t = (Math.round(v * k) / k || 0).toLocaleString("en-US", { maximumFractionDigits: dec || 0 });
    return !fieldEn() && /^-?[1-9]\d{0,2}\.\d{3}$/.test(t) ? t + "0" : t;
  }
  // ---- a per cent, the way a spreadsheet has it (step TE1d; the owner took "0.25 shows as 25%", "the tables made before converted once"):
  // a figure written as a per cent shows times 100 with its sign, and "25%" typed is the figure 0.25, for every rule that reads one
  //   hundred(v)      the figure in hundredths (0.25: 25), no more figures than were typed
  //   isPer(x, nf)    whether a figure shows as a per cent: its format, else its own sign;  tdec(x, per) its decimals as typed, said as a per cent or not
  //   tper(t, nf)     what is typed into a cell, as it is kept: in a cell written as a per cent a plain figure of 1 or more is so many per
  //                   cent (25: "25%"), a smaller one the figure itself (0.25 shows 25%);  tperIn(c, nf) the same in a cell, its runs along
  //   isPerCol(q, c)  whether a column's figures are per cents (its first one says it): what a field for a limit of it is typed in
  // ---- a cell's figure as its form reads it (step TE3b): none under Text, a duration (26:30), a fraction (1 1/2) and a power of ten (1.2E+4) typed
  // under their forms, else its words' (`tnum`): asked by every rule that has the cell. `tkey` the words a cell is put in order and tried by a condition
  // with: those that are no figure behind a mark nobody sees, a figure only its form reads as plain digits
  function tfig(c) {
    var k = c.nf && c.nf.k, x = k === "text" ? null : tnum(c.t), t, m, v; if (x || !/^(dur|frac|sci)$/.test(k)) return x; t = String(c.t || "").trim();
    if (k === "dur" && (m = /^-?(\d{1,6}):([0-5]\d)(?::([0-5]\d))?$/.exec(t))) v = (m[1] * 3600 + m[2] * 60 + (+m[3] || 0)) / 86400;
    if (k === "frac" && (m = /^-?(?:(\d{1,9})\s+)?(\d{1,9})\/([1-9]\d{0,8})$/.exec(t))) v = (+m[1] || 0) + m[2] / m[3];
    if (k === "sci" && /^-?\d{1,20}(\.\d{1,20})?e[-+]?\d{1,3}$/i.test(t)) v = Math.abs(+t);
    return v === undefined || !isFinite(v) ? null : { v: t.charAt(0) === "-" ? -v : v, d: 0, pre: "", suf: "", pct: false, grp: false };
  }
  // a figure of a data source's record as its cell is typed (step IN2): 25 of a column of per cents is "25%", 10.5 of one of dollars "$10.50", with every decimal it has, 0.604166666666667 of one of hours "14:30"
  // `own` (F334's per cent): the form the file itself writes the column in, null where it writes plain figures, handed in where the form asked may be one chosen in the app. What a record's figure
  // is worth is said by the file's form alone, never by the one laid over it: a file's per cents are kept as they are written (25 for 25%), so their cell says "25%" under every form (Money shows it
  // as 0.25, before a save and after it), an hour of the file "14:30" likewise; 120 under a per cent chosen in the app on plain figures is "120", 12,000%, never "120%". Left out: by the form asked, as before
  function figWords(v, nf, own) {
    if (v == null) return ""; if (own && (own.k === "pct" || own.k === "dur")) nf = own; var t = String(v), d, k = nf && nf.k, S = G.PORTAL.SIGNS || {}, two; if (k === "pct") return own === undefined || (own && own.k === "pct") ? t + "%" : t; if (k === "dur") { d = Math.round(Math.abs(v) * 86400); two = function (x) { return (x < 10 ? ":0" : ":") + x; }; return (v < 0 && d ? "-" : "") + Math.floor(d / 3600) + two(Math.floor(d / 60) % 60) + (nf.p === "s" || d % 60 ? two(d % 60) : ""); }
    if (k !== "cur" || !nf.cur || /e/i.test(t)) return t;      // money in the app's own sign names no currency (F334): the figure as it is, its form writes the sign (`curSign`); never a sign looked up by no name
    d = (t.split(".")[1] || "").length; if (d < (nf.d || 0)) t = v.toFixed(nf.d); return (v < 0 ? "-" : "") + (S[nf.cur] ? String(S[nf.cur]).trim() : nf.cur + " ") + t.replace(/^-/, "");
  }
  function tkey(c) { var k = c.nf && c.nf.k, x; return k === "text" ? (said1(c) ? "\u2060" + c.t : "") : /^(dur|frac|sci)$/.test(k) && (x = tfig(c)) ? FORMULA().numSay(x.v) : flat(c.t || ""); }
  function hundred(v) { return +(v * 100).toPrecision(15); }
  function isPer(x, nf) { return nf ? nf.k === "pct" : !!x && !!x.pct; }
  function tdec(x, per) { return Math.max(0, (x.d || 0) + (x.pct ? 2 : 0) - (per ? 2 : 0)); }
  function tper(t, nf) {
    var x = nf && nf.k === "pct" ? tnum(t) : null; if (!x || x.pct || x.pre || x.suf || (!nf.h && Math.abs(x.v) < 1)) return t;
    return signed(t, x);
  }
  function tperIn(c, nf) { var t = tper(c.t, nf); if (t !== c.t) respell(c, t); }
  // a plain figure's words with the per cent sign after its last digit (its brackets, its currency's sign and its spaces stay); where
  // they could not be read back as the same figure (1.2k), the figure itself with the sign
  function signed(t, x) {
    t = String(t); var i = t.length; while (i > 0 && !/[\d.,]/.test(t.charAt(i - 1))) i--;
    var to = t.slice(0, i) + "%" + t.slice(i), y = tnum(to); return y && y.pct && y.v === x.v / 100 && y.d === x.d ? to : FORMULA().numSay(x.v) + "%";
  }
  // a cell's words said anew, one sign put in or taken out: each run of words keeps its look
  function respell(c, to) {
    var was = String(c.t || ""), a = 0, z = 0; c.t = to; if (!Array.isArray(c.runs) || !c.runs.length) return;
    while (a < was.length && a < to.length && was.charAt(a) === to.charAt(a)) a++; while (z < was.length - a && z < to.length - a && was.charAt(was.length - 1 - z) === to.charAt(to.length - 1 - z)) z++;
    var at = 0, put = to.slice(a, to.length - z), out = []; c.runs.forEach(function (r, k) {
      var t = String(r.t || ""), b = at + t.length, s = t.slice(0, Math.max(0, a - at)); if (put !== null && (b >= a && a > at || b > a || k === c.runs.length - 1)) { s += put; put = null; }
      s += t.slice(Math.max(0, was.length - z - at)); at = b; if (s) out.push(Object.assign({}, r, { t: s }));
    });
    c.runs = out; if (!out.length) delete c.runs;
  }
  function isPerCol(q, c) { q = tres(q); for (var B = tbody(q), i = B[0]; i < B[1]; i++) { var k = q.rows[i][c], x = k && tnum(k.t); if (x) return isPer(x, k.nf); } return false; }
  // ---- a table made before step TE1d, read once the new way (the mark `pc`, which the one cleaner writes on every table; a table that has
  // it is never read so again). Before, a figure under a per cent format was itself with a sign: 25 showed 25%. What such a table shows
  // stays, word for word:
  //   - a plain figure under a per cent format gets its sign ("25": "25%"), so its figure is 0.25. A formula is not touched: its result
  //     was kept as a per cent already
  //   - a format says `h` (in hundredths, as before) where the new reading would show or work out another figure: under a per cent format
  //     whose plain figures the table's formulas read (25, not 0.25) or a data set brings in again; under another number format, for a per
  //     cent typed (25% shown as 25); on a total written another way than its column
  //   - what names those words goes along: a filter's values, the groups shut, a list's values; a limit (a filter's, a rule's of colour by
  //     value) is divided by 100 where that lets the same cells through
  //   - what no reading gives again, over per cents and plain figures mixed in one column: a filter by condition is kept as the values it
  //     showed, a total as the words it showed
  // `L` as `tidy` has it. What is given back is a table with no per cent as it is, else a new one
  function tmend(o, L) {
    var R0 = isObj(o) && Array.isArray(o.rows) ? o.rows : [], per = function (c) { return isObj(c) && ((isObj(c.nf) && c.nf.k === "pct") || String(c.t || "").indexOf("%") >= 0 || String(c.fm || "").indexOf("%") >= 0); };
    if (!R0.some(function (r) { return Array.isArray(r) && r.some(per); })) return o;
    var q = tidy(o, L), R = q.rows, B = tbody(q), m = R[0].length, n = R.length, cov = tcover(q), reads = FORMULA().columns(q), i, j;
    var own = function (i, j) { return cov[i][j][0] === i && cov[i][j][1] === j; }, foot = function (i) { return !!q.total && n > 1 && i === n - 1; };
    // each cell as it was read: its words, and its figure, a per cent typed in hundredths
    var was = tres(q).rows.map(function (r) { return r.map(function (c) { var t = String(c.t || ""), x = tnum(t); return { t: t, x: x, v: !x ? null : x.pct ? hundred(x.v) : x.v }; }); });
    for (j = 0; j < m; j++) {
      var ticks = (q.dv || []).some(function (r) { return r.c === j && r.k === "tick"; }), bare = [], had = {};
      var worded = (q.fl || []).some(function (f) { return f.c === j && f.k === "v"; }) || (q.cv || []).some(function (r) { return r.c === j && r.k === "dup"; }) || (!!q.gb && q.gb.c === j);
      for (i = 0; i < n; i++) had[was[i][j].t.trim()] = 1;
      for (i = 0; i < n; i++) {
        var c = R[i][j], x = was[i][j].x, k = c.nf && c.nf.k; if (!own(i, j) || !k || k === "date" || (typeof c.fm === "string" && !c.ff)) continue;
        if (k !== "pct") { if (x && x.pct) c.nf.h = 1; continue; }
        if ((x && x.pct) || (ticks && i >= B[0] && i < B[1])) continue;
        if (!x) { if (!foot(i)) bare.push(c); continue; }
        var to = signed(c.t, x); if (worded && had[to.trim()]) to = to.replace("%", " %");      // the same figure typed both ways is two values of a filter still
        respell(c, to); if (c.nf.d == null && tnum(to).d !== x.d) c.nf.d = x.d; bare.push(c); bare.any = 1;
      }
      if (bare.any && (reads[j] || q.ln)) bare.forEach(function (c) { c.nf.h = 1; });
    }
    // the body cells of a column as they were and as they are (a cell under a merged one is that one)
    var T = tres(q).rows, cells = function (c) {
      var out = []; for (var i = B[0]; i < B[1]; i++) { var a = cov[i][c], y = T[a[0]][a[1]], x = tnum(y.t); out.push({ own: own(i, c), h: y.r === "h", was: was[a[0]][a[1]], v: x ? x.v : null, t: String(y.t || "").trim(), per: (!!y.nf && y.nf.k === "pct") || (!!x && x.pct) }); } return out;
    };
    var lets = function (r, v, k) { var o = r.op || r.k; return v !== null && (o === "gt" ? v > r.a / k : o === "lt" ? v < r.a / k : v >= r.a / k && v <= r.b / k); };
    var limit = function (r, l) {                                     // a limit read the way that lets the same cells through; whether one does
      var same = function (k) { return l.every(function (y) { return lets(r, y.was.v, 1) === lets(r, y.v, k); }); }, k = !l.some(function (y) { return y.per; }) || (!same(100) && same(1)) ? 1 : 100, ok = same(k);
      if (ok || r.op) { r.a /= k; if (r.b != null) r.b /= k; } return ok;
    };
    var said = function (list, l) {                                   // words as the cells that held them say them now
      var out = []; list.forEach(function (v) {
        var held = l.filter(function (y) { return y.was.t.trim() === v; }), x = held.length ? null : tnum(v);
        (held.length ? held.map(function (y) { return y.t; }) : [x && !x.pct && l.length && l.every(function (y) { return y.per; }) ? signed(v, x) : v]).forEach(function (t) { if (out.indexOf(t) < 0) out.push(t); });
      }); return out;
    };
    (q.cv || []).forEach(function (r) { if (r.k === "hi" && r.op !== "has") limit(r, cells(r.c).filter(function (y) { return y.own && !y.h; })); });
    if (q.fl) q.fl = q.fl.map(function (f) {
      var l = cells(f.c); if (f.k === "v") { f.v = said(f.v, l); return f; }
      var figs = function (at) { return l.map(at).filter(function (v) { return v !== null; }); }, old = function (y) { return y.was.v; }, now = function (y) { return y.v; }, t0 = f.k === "top" ? flTop(f, figs(old)) : 0, t1 = f.k === "top" ? flTop(f, figs(now)) : 0;
      var let0 = function (y) { return f.k === "top" ? y.was.v !== null && y.was.v >= t0 : lets(f, y.was.v, 1); };
      return (f.k === "top" ? l.every(function (y) { return let0(y) === (y.v !== null && y.v >= t1); }) : limit(f, l)) ? f : { c: f.c, k: "v", v: said(l.filter(let0).map(function (y) { return y.was.t.trim(); }), l) };
    });
    (q.dv || []).forEach(function (r) { if (r.k === "list") r.v = said(r.v, cells(r.c)); });
    if (q.gb && q.gb.shut) q.gb.shut = said(q.gb.shut, cells(q.gb.c));
    // the totals worked out: what each showed, over the rows that show
    if (q.total && n > 1) for (var S = tshow(q).rows, z = 0; z < m; z++) {
      var tc = R[n - 1][z], S0 = tsum0(), S1 = tsum0(), d0 = 0; if (!own(n - 1, z) || said1(T[n - 1][z])) continue;
      for (i = B[0]; i < B[1]; i++) if (own(i, z) && S[i]) { var y = T[i][z], w = was[i][z]; tadd(S1, y); if (w.x) d0 = Math.max(d0, y.nf && y.nf.d != null ? y.nf.d : w.x.d), tadd(S0, { t: w.t, nf: y.nf && Object.assign({}, y.nf, { h: undefined }) }, Object.assign({}, w.x, { v: w.v })); }
      if (!(S1 = tsumOf(S1))) continue;
      var nf = tc.nf || S0.like.nf, p = nf && nf.k !== "date" ? nf.k === "pct" : S0.like.x.pct, old = tfmt({ v: p ? S0.v / 100 : S0.v, d: d0, pre: S0.like.x.pre, suf: S0.like.x.suf, pct: p, grp: S0.grp }, nf && nf.k !== "date" ? Object.assign({}, nf, { d: nf.d != null ? nf.d : nf.k === "short" ? undefined : d0 }) : null);
      if (tc.nf && tword(tc, null, S1).t !== old) tc.nf.h = 1;
      if (tword(tc, null, S1).t !== old) { delete tc.nf; tc.t = old; }
    }
    return q;
  }
  function FORMULA() { return G.PORTAL.formula; }
  function roundUp(a, d) { var k = Math.pow(10, d); return (Math.round(a * k + 1e-9) / k).toFixed(d); }      // a tie goes up, as a spreadsheet rounds
  function apartBy3(s) { var i = s.indexOf("."), w = i < 0 ? s : s.slice(0, i); return w.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (i < 0 ? "" : s.slice(i)); }
  function curSign(nf, o) {
    if (nf && nf.cur) { var S = G.PORTAL.SIGNS || {}; return typeof G.PORTAL.sign === "function" ? String(G.PORTAL.sign({ currency: nf.cur })) : S[nf.cur] || nf.cur + " "; }
    return o && o.sign != null ? String(o.sign) : typeof G.PORTAL.sign === "function" ? String(G.PORTAL.sign()) : "";
  }
  function tfmt(n, nf, o) {
    if (typeof n === "number") n = { v: n, d: 0, pre: "", suf: "", pct: false, grp: false };
    var k = nf && nf.k !== "text" && NFS.indexOf(nf.k) >= 0 ? nf.k : "", own = nf && typeof nf.d === "number", per = k ? k === "pct" : n.pct, d = own ? Math.max(0, Math.min(6, Math.round(nf.d))) : Math.min(6, tdec(n, per));
    if (k === "date") return tdfmt(n.v, nf.p); if (k === "acc") return tacc(n, nf, o).slice(0, 2).join(" ").trim();
    var body, a = Math.abs(per ? hundred(n.v) : n.v);
    if (k === "short") {                                              // short figures (step N15b): a thousand K, a million M, a billion bn
      var U = [["", 1], ["K", 1e3], ["M", 1e6], ["bn", 1e9]], u = 0; while (u < 3 && a >= U[u + 1][1]) u++;
      var dd = own ? d : u ? 1 : d; body = roundUp(a / U[u][1], dd);
      if (u < 3 && +body >= 1000 && u) { u++; body = roundUp(a / U[u][1], dd); }
      if (!own && u) body = body.replace(/\.0+$/, "");
      body = (u ? body : apartBy3(body)) + U[u][0];
    } else if (k === "sci") { body = a.toExponential(own ? d : 2).split("e"); body = body[0] + "E" + body[1].charAt(0) + (body[1].length < 3 ? "0" : "") + body[1].slice(1); }
    else if (k === "frac") body = tfrac(a, +nf.p || 99);
    else if (k === "dur") { var se = nf.p === "s", sc = Math.floor(a * (se ? 86400 : 1440) + (se ? 0.5 : 1e-4)), two = function (x) { return (x < 10 ? ":0" : ":") + x; }; body = Math.floor(sc / (se ? 3600 : 60)) + (se ? two(Math.floor(sc / 60) % 60) : "") + two(sc % 60); }
    else { body = roundUp(a, d); if ((k || n.grp) && !(nf && nf.th === 0)) body = apartBy3(body); }
    var zero = !/[1-9]/.test(body), ng = nf && nf.ng, br = n.v < 0 && !zero && (ng === "b" || ng === "rb"), neg = n.v < 0 && !zero && !br ? "-" : "";
    var out;
    if (k === "cur" || (k === "short" && nf.cur)) out = curSign(nf, o) + body;
    else if (k === "pct") out = body + "%";
    else if (k === "own") out = (nf.pre || "") + body + (nf.suf || "");
    else if (k && k !== "pct") out = body;
    else out = (n.pre || "") + body + (n.pct ? "%" : "") + (n.suf || "");
    return br ? "(" + out + ")" : neg + out;
  }
  // a form with the decimals the app shows a figure with (F334, the third review), for whatever writes the form into a file: where a form says none, a figure shows every decimal it has (0.25 under
  // Number, 0.125 under Money), and a file's code has to name them, else it is written `#,##0` and 0.25 is read as 0. `x` the figure as `tfig` or `tnum` reads its cell; a form that says its own
  // decimals, and one that counts none (a day, an hour, a fraction, a power of ten, accounting's two), stays as it is
  function nfShown(nf, x) {
    if (!nf || !x || nf.d != null || !/^(num|cur|pct|short|own)$/.test(nf.k)) return nf; var t = tfmt({ v: x.v, d: x.d, pct: x.pct }, { k: nf.k === "pct" || nf.k === "short" ? nf.k : "num" });
    return Object.assign({}, nf, { d: ((/\.(\d+)/.exec(t) || [])[1] || "").length });
  }
  // accounting (step TE3b) is two pieces of text on one line, and what keeps the room of a bracket after a figure that has none, so figures stand
  // one under another: [the sign at the left edge, the figure at the right, ")" or ""]; two decimals where none are said
  function tacc(n, nf, o) {
    if (typeof n === "number") n = { v: n, d: 0 }; var b = tfmt({ v: Math.abs(n.v), d: 0 }, { k: "num", d: nf.d != null ? nf.d : 2, th: nf.th }), z = !/[1-9]/.test(b), br = n.v < 0 && !z;
    return [curSign(nf, o).trim(), z ? "\u2013" : br ? "(" + b + ")" : b, br ? "" : ")"];
  }
  // a figure as a whole and a fraction over `D`, or over the nearest of 1 to 99 (as a spreadsheet writes it: 1.5 in eighths is 1 4/8)
  function tfrac(a, D) {
    var w = Math.floor(a), f = a - w, n = 0, d = D, i, e, best = 1;
    if (D < 99) n = Math.floor(f * D + 0.5); else for (i = 1; i < 100 && best > 1e-9; i++) { e = Math.floor(f * i + 0.5); if (Math.abs(f - e / i) < best - 1e-12) { best = Math.abs(f - e / i); n = e; d = i; } }
    if (n === d) { w++; n = 0; } return n ? (w ? w + " " : "") + n + "/" + d : String(w);
  }
  // ---- dates and times in a table (plan step N15b; the owner's observation 84: "dates and times (12 Dec 2026, 12/12/2026, Dec 2026,
  // Q4 2026; sorted as dates)"). A date is kept as it was typed; read, it is a day's number as a spreadsheet counts them (days since
  // 30 December 1899, a time its part of a day), so dates are sorted and compared as dates whatever way each was typed.
  //   tdate(text) -> { v, day, time } or null: 2026-12-12, 12/12/2026 (the day first, unless the first cannot be a month), 12 Dec 2026,
  //                  Dec 12, 2026, Dec 2026, 2026-12, Q4 2026, 2026 Q4, with a time (14:30, 2:30 pm) or a time alone; month names in
  //                  English, French and Spanish, whole or short
  //   tdfmt(v, p)  -> the day's number written as `p` says ("d", "n", "m", "q", "t", "dt")
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], DAY0 = Date.UTC(1899, 11, 30);
  function monthOf(w) {
    w = String(w).toLowerCase().replace(/\.$/, ""); if (w.length < 3) return -1;
    var Ls = [RUNS_ON[0], RUNS_ON[1], RUNS_ON[4], RUNS_ON[6]];
    for (var i = 0; i < Ls.length; i++) for (var x = 0; x < 12; x++) { var m = Ls[i][x].toLowerCase(); if (m === w || (w.length >= 3 && m.indexOf(w) === 0)) return x; }
    return -1;
  }
  function dayNo(y, m, d) {
    if (!(y >= 1000 && y <= 9999 && m >= 0 && m <= 11 && d >= 1 && d <= 31)) return null;
    var t = Date.UTC(y, m, d), dt = new Date(t); if (dt.getUTCMonth() !== m || dt.getUTCDate() !== d) return null;
    return Math.round((t - DAY0) / 864e5);
  }
  function tdate(text) {
    var s = String(text == null ? "" : text).trim(), m, tm = 0, time = false, y, mo, d, v;
    if (!s || s.length > 40) return null;
    if ((m = /(?:^|[\sT,]+)(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([ap]\.?m\.?)?$/i.exec(s))) {
      var h = +m[1], mi = +m[2], ap = m[4] ? m[4].charAt(0).toLowerCase() : "";
      if (ap) { if (h < 1 || h > 12) return null; h = h % 12 + (ap === "p" ? 12 : 0); }
      if (h > 23 || mi > 59 || (m[3] && +m[3] > 59)) return null;
      tm = (h * 3600 + mi * 60 + (+m[3] || 0)) / 86400; time = true; s = s.slice(0, m.index).trim();
      if (!s) return { v: tm, day: false, time: true };
    }
    var yr = function (t) { t = +t; return t < 100 ? 2000 + t : t; };
    if ((m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s))) { y = +m[1]; mo = +m[2] - 1; d = +m[3]; }
    else if ((m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4}|\d{2})$/.exec(s))) { var p1 = +m[1], p2 = +m[2]; y = yr(m[3]); if (p1 <= 12 && p2 > 12) { mo = p1 - 1; d = p2; } else { d = p1; mo = p2 - 1; } }
    else if ((m = /^(\d{1,2})(?:st|nd|rd|th|er)?[\s\-\/.]+(?:de\s+)?([A-Za-zÀ-ÿ]+\.?)[\s\-\/.,]+(?:de\s+)?(\d{4})$/i.exec(s))) { d = +m[1]; mo = monthOf(m[2]); y = +m[3]; }
    else if ((m = /^([A-Za-zÀ-ÿ]+\.?)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/i.exec(s))) { mo = monthOf(m[1]); d = +m[2]; y = +m[3]; }
    else if ((m = /^([A-Za-zÀ-ÿ]+\.?)[\s\-\/.,]+(?:de\s+)?(\d{4})$/i.exec(s))) { mo = monthOf(m[1]); d = 1; y = +m[2]; v = "m"; }
    else if ((m = /^(\d{4})-(\d{1,2})$/.exec(s))) { y = +m[1]; mo = +m[2] - 1; d = 1; v = "m"; }
    else if ((m = /^(?:Q([1-4])\s*(\d{4})|(\d{4})\s*Q([1-4]))$/i.exec(s))) { var qq = +(m[1] || m[4]); y = +(m[2] || m[3]); mo = (qq - 1) * 3; d = 1; v = "q"; }
    else return null;
    if (mo < 0) return null;
    var n = dayNo(y, mo, d); if (n === null) return null;
    return { v: n + tm, day: !v, time: time };
  }
  function tdfmt(v, p) {
    if (typeof v !== "number" || !isFinite(v)) return "";
    var days = Math.floor(v + 1e-9), dt = new Date(DAY0 + days * 864e5), Y = dt.getUTCFullYear(), Mo = dt.getUTCMonth(), D0 = dt.getUTCDate();
    var mins = Math.round((v - days) * 1440), two = function (x) { return (x < 10 ? "0" : "") + x; };
    if (mins >= 1440) mins = 1439;
    var t = two(Math.floor(mins / 60)) + ":" + two(mins % 60), day = D0 + " " + MON[Mo] + " " + Y;
    if (p === "s") { mins = Math.min(86399, Math.round((v - days) * 86400)); return two(Math.floor(mins / 3600)) + ":" + two(Math.floor(mins / 60) % 60) + ":" + two(mins % 60); }
    if (p === "w") return RUNS_ON[2][(dt.getUTCDay() + 6) % 7] + " " + day; if (p === "l") return D0 + " " + RUNS_ON[1][Mo] + " " + Y;
    if (p === "n") return two(D0) + "/" + two(Mo + 1) + "/" + Y;
    if (p === "m") return MON[Mo] + " " + Y;
    if (p === "q") return "Q" + (Math.floor(Mo / 3) + 1) + " " + Y;
    if (p === "t") return t;
    if (p === "dt") return day + " " + t;
    return day;
  }
  // days written as days, carried on as days (step XH1): the `n` words after `src` (`back`: before it), written the way the first of them is (its order, its signs, its month's
  // name, its noughts), by the step between them: a run of days, or a run of months where each stands on the same day of its month, or on its last; one alone is counted on by a day. null: they
  // are not all days written one way; days with no even step are repeated
  function tdays(src, n, back) {
    var us = false, k = src.length, W = src.map(function (t) {
      var m; t = String(t).trim(); if ((m = /^(\d{4})([-\/.])(\d{1,2})\2(\d{1,2})$/.exec(t))) return { s: "ymd", y: m[1], m: m[3], d: m[4], g: [m[2], m[2]] };
      if ((m = /^(\d{1,2})([\/.-])(\d{1,2})\2(\d{4}|\d\d)$/.exec(t))) { if (+m[3] > 12) us = true; return { s: "dmy", d: m[1], m: m[3], y: m[4], g: [m[2], m[2]] }; }
      if ((m = /^(\d{1,2})([\s-]+)([A-Za-z\u00c0-\u00ff]+)([\s-]+)(\d{4})$/.exec(t))) return { s: "dwy", d: m[1], w: m[3], y: m[5], g: [m[2], m[4]] };
      return (m = /^([A-Za-z\u00c0-\u00ff]+)(\s+)(\d{1,2})(,?\s+)(\d{4})$/.exec(t)) ? { s: "wdy", w: m[1], d: m[3], y: m[5], g: [m[2], m[4]] } : null;
    }), a = W[0], names = null, out = [], D, M, i, st, by = 0; if (!k || W.some(function (w) { return !w || w.s !== a.s; })) return null;
    if (a.w) { names = RUNS_ON.filter(function (l) { return l.length === 12 && W.every(function (w) { return l.some(function (x) { return x.toLowerCase() === w.w.toLowerCase(); }); }); })[0]; if (!names) return null; }
    if (a.s === "dmy" && us) W.forEach(function (w) { var x = w.d; w.d = w.m; w.m = x; });
    D = W.map(function (w) { var y = +w.y; return dayNo(y < 100 ? 2000 + y : y, w.w ? names.map(function (x) { return x.toLowerCase(); }).indexOf(w.w.toLowerCase()) : w.m - 1, +w.d); }); if (D.some(function (v) { return v === null; })) return null;
    M = D.map(function (v) { var t = new Date(DAY0 + v * 864e5); return [t.getUTCFullYear() * 12 + t.getUTCMonth(), t.getUTCDate()]; }); st = k > 1 ? D[1] - D[0] : 1;
    var last0 = function (mo) { return new Date(Date.UTC(Math.floor(mo / 12), mo % 12 + 1, 0)).getUTCDate(); }, even = k > 1 && M[1][0] !== M[0][0] && M.every(function (x, j) { return x[0] - M[0][0] === j * (M[1][0] - M[0][0]); }), ends = false;
    if (even && (M.every(function (x) { return x[1] === M[0][1]; }) || (ends = M.every(function (x) { return x[1] === last0(x[0]); })))) by = M[1][0] - M[0][0];
    else if (D.some(function (v, j) { return v - D[0] !== j * st; }) || !st) { for (i = 0; i < n; i++) out.push(src[(((back ? -1 - i : k + i) % k) + k) % k]); return out; }
    var two = function (v, q) { return (v < 10 && (q ? /^0/.test(a.d) : W.every(function (w) { return w.d.length > 1 && w.m.length > 1; })) ? "0" : "") + v; }, up = a.w && a.w === a.w.toUpperCase(), low = a.w && a.w === a.w.toLowerCase();
    for (i = 0; i < n; i++) {
      var at = back ? -1 - i : k + i, mo = M[0][0] + at * by, last1 = last0(mo), t = new Date(by ? Date.UTC(Math.floor(mo / 12), mo % 12, ends ? last1 : Math.min(M[0][1], last1)) : DAY0 + (D[0] + at * st) * 864e5), y = t.getUTCFullYear(), w = names && names[t.getUTCMonth()];
      if (!(y >= 1000 && y <= 9999)) { out.push(""); continue; } y = a.y.length === 2 ? ("0" + y % 100).slice(-2) : String(y); w = up ? w.toUpperCase() : low ? w.toLowerCase() : w; var d = two(t.getUTCDate(), names), m1 = names ? "" : two(t.getUTCMonth() + 1);
      out.push(a.s === "ymd" ? y + a.g[0] + m1 + a.g[1] + d : a.s === "dmy" ? (us ? m1 + a.g[0] + d : d + a.g[0] + m1) + a.g[1] + y : a.s === "dwy" ? d + a.g[0] + w + a.g[1] + y : w + a.g[0] + d + a.g[1] + y);
    }
    return out;
  }
  // a cell's words as a date where its format is a date: a date or a time as typed, or a day's number as a spreadsheet keeps one
  // (`p` "t": a cell written as a time, whose figure may be a part of one day alone: 0.75 is 18:00, step FN1)
  function tdOf(text, p) { var x = tdate(text); if (x) return x; var f = tnum(text); return f && !f.pre && !f.suf && !f.pct && f.v >= (p === "t" || p === "s" ? 0 : 1) && f.v < 2958466 ? { v: f.v, day: true, time: f.v % 1 !== 0 } : null; }
  // where a table's figures stand: the rows under its header row and over its total row ([first, one past the last])
  function tbody(q) { var n = (q.rows || []).length; return [q.head ? 1 : 0, q.total && n > 1 ? n - 1 : n]; }
  // a cell of a column of ticks reads as ticked (step N15d): TRUE as a spreadsheet writes it, or yes, x, a tick, 1 (in any capitals, in
  // the three languages); a tick set by the screen writes TRUE or FALSE
  function tunticked(t) { return /^\s*(false|no|n|0|-|\u2610|non|faux|falso)?\s*$/i.test(String(t == null ? "" : t)); }      // says no, or nothing (step SV1)
  function ttick(t) { return /^\s*(true|yes|y|x|1|\u2713|\u2714|\u2611|oui|s[ií]|vrai|verdadero)\s*$/i.test(String(t == null ? "" : t)); }
  // Since step TE1c its two halves are rules of their own, so a sheet of any size asks them for the one cell it draws: a column's total
  // cell by cell (`tsum0`, `tadd`, `tsumOf`) and what one cell says (`tword`: `sum` its column's total where it is the total row's
  // cell, `tick` whether it stands in a column of ticks)
  function said1(c) { return /\S/.test(c.t || ""); }
  function tsum0() { return { v: 0, any: false, all: true, like: null, d: 0, grp: false }; }
  function tadd(S, c, x) {                                            // every cell of it that holds words is a figure, and one of them at the least (`x`: its figure, where it was read already)
    if (!S.all || !said1(c)) return;
    if (x === undefined) x = tfig(c); if (!x) { S.all = false; return; }
    S.v += x.v; S.any = true; if (!S.like) S.like = { x: x, nf: c.nf || null }; S.d = Math.max(S.d, c.nf && c.nf.d != null ? c.nf.d : tdec(x, isPer(S.like.x, S.like.nf))); if (x.grp) S.grp = true;
  }
  // the facts of a column of any length, cell by cell: its total (`S`), its least and most figure, the largest without its sign, how many and
  // their sum (a heading cell's left out), and whether a cell of it is written as a date
  function tfact0() { return { S: tsum0(), lo: Infinity, hi: -Infinity, big: 0, n: 0, tot: 0, dt: false }; }
  function tfact(F, c) {
    if (c.t === "" || !said1(c)) return; var x = tfig(c); tadd(F.S, c, x); if (c.nf && c.nf.k === "date") F.dt = true; if (!x || c.r === "h") return;
    if (x.v < F.lo) F.lo = x.v; if (x.v > F.hi) F.hi = x.v; F.big = Math.max(F.big, Math.abs(x.v)); F.n++; F.tot += x.v;
  }
  function tsumOf(S) { return S.all && S.any && !(S.like.nf && S.like.nf.k === "date") ? { v: S.v, d: S.d, grp: S.grp, like: S.like } : null; }
  function tword(cell, o, sum, tick) {
    var s = { t: cell.t || "" };
    if (said1(cell) && cell.nf && cell.nf.k === "date") { var dx = tdOf(cell.t, cell.nf.p); if (dx) { s.t = tdfmt(dx.v, cell.nf.p); s.date = dx.v; } }      // a date written as its format says (step N15b)
    else if (said1(cell)) { var x1 = cell.nf ? tfig(cell) : null; if (x1) { if (cell.nf.h && x1.pct && cell.nf.k !== "pct") x1.v = hundred(x1.v), x1.pct = false; s.t = tfmt(x1, cell.nf, o); s.fig = x1.v; if (cell.nf.k === "acc") s.lr = tacc(x1, cell.nf, o); if (x1.v < 0 && /r/.test(cell.nf.ng || "") && /[1-9]/.test(s.t)) s.red = true; } }
    else if (sum) {                                                   // the total row's cell, left empty: its column's total, written as the cell says, else as the column's figures are written
      var nf = cell.nf || sum.like.nf, lx = sum.like.x, of = isPer(lx, sum.like.nf) || lx.pct, v = !nf || !nf.h || of === (nf.k === "pct") ? sum.v : of ? hundred(sum.v) : sum.v / 100;      // `h`: written another way than its column, in a table made before step TE1d
      s.t = tfmt({ v: v, d: sum.d, pre: lx.pre, suf: lx.suf, pct: lx.pct, grp: sum.grp }, nf && nf.k !== "date" ? Object.assign({}, nf, { d: nf.d != null ? nf.d : /^(short|sci|acc)$/.test(nf.k) ? undefined : v !== sum.v ? sum.d : tdec({ d: sum.d, pct: isPer(lx, sum.like.nf) }, nf.k === "pct") }) : null, o);
      s.fig = v; s.total = true; if (sum.sa) s.avg = true; if (sum.dv) s.div = true; if (nf && nf.k === "acc") s.lr = tacc(v, nf, o); if (v < 0 && nf && /r/.test(nf.ng || "") && /[1-9]/.test(s.t)) s.red = true;
    }
    if (cell.calc) s.fm = true; if (cell.err) s.err = cell.err; if (cell.why) s.why = cell.why; if (cell.web) s.web = cell.web; if (cell.ff && cell.fm) s.ff = true;      // a formula worked out, what went wrong, a result a file saved (step N15c)
    if (tick && !cell.sub && (ttick(cell.t) || tunticked(cell.t))) { s.tick = ttick(cell.t) ? 1 : 0; s.t = s.tick ? "\u2611" : "\u2610"; delete s.fig; delete s.red; }      // a tick in a cell (step N15d): ticked or not, as a box; any other word stays a word (step MN1)
    if (cell.sub) s.sub = cell.gkey != null ? "key" : 1;
    return s;
  }
  // how a total or a group's figure is made, in its word (step R-Total-2, decision 10236; PORTAL.howmade): `avg` whether it is averaged, `t` its words as they show, `head` its column's heading
  function thow(avg, head, t) {      // (`avg` "div": its two totals divided, step R-Total-3)
    var W = G.PORTAL.howmade, x = avg || !W ? null : tnum(t); return !W || (!avg && !x) ? "" : W.of(avg, head, x && { per: x.pct, money: !!(x.pre || x.suf) }); }
  // whether a formula in a total row is its column's own sum or its own average, over all the rows from `a` to `z` (their places): "sum", "avg", "" anything else
  function footOf(text, c, a, z) {
    var F = G.PORTAL.formula, m = /^=(SUM|AVERAGE|SUBTOTAL)\((?:(\d+),)?([A-Z]+\d+:[A-Z]+\d+)\)$/.exec(String(text == null ? "" : text).replace(/[\s$]/g, "").toUpperCase()); if (!m || m[3] !== F.addr(a, c) + ":" + F.addr(z, c)) return "";
    return m[1] === "SUBTOTAL" ? (+m[2] % 100 === 9 ? "sum" : +m[2] % 100 === 1 ? "avg" : "") : m[2] ? "" : m[1] === "SUM" ? "sum" : "avg";
  }
  function footAs(text, k) { return /^\s*=\s*SUBTOTAL/i.test(text) ? text.replace(/(\()\s*\d+/, "$1" + (k === "avg" ? 1 : 9)) : text.replace(/SUM|AVERAGE/i, k === "avg" ? "AVERAGE" : "SUM"); }      // the same formula, the other way
  function tsay(q, o) {
    q = tres(q);                                                      // every formula's result as its cell's words (step N15c)
    var R = Array.isArray(q.rows) ? q.rows : [], n = R.length, m = n ? R[0].length : 0, cov = tcover(q), B = tbody(q), sums = [], out = [], TK = {}, i, j;
    (Array.isArray(q.dv) ? q.dv : []).forEach(function (r) { if (r && r.k === "tick") TK[r.c] = 1; });
    var own = function (r, c) { return cov[r][c][0] === r && cov[r][c][1] === c; };
    if (q.total && n > 1) for (j = 0; j < m; j++) {                    // a column's total
      var S = tsum0(), cnt = 0, x0, T1;
      for (i = B[0]; i < B[1] && S.all; i++) { var c = R[i][j]; if (own(i, j) && !(c.sub && (!c.subShut || c.gkey != null))) { x0 = c.sa ? Object.assign(tfig(c), { v: c.sa[0], d: c.sa[2] }) : undefined; tadd(S, c, x0); cnt += c.sa ? c.sa[1] : said1(c) ? 1 : 0; } }      // a group's row of subtotals counts only where its group is shut (step N15d)
      T1 = tsumOf(S); if (T1 && cnt && averagedIn(q, j)) ttavg(T1, cnt); sums.push(T1);      // a column that is averaged has its average here, as in a data source's Total row (step RF2, decision 9905)
    }
    for (i = 0; i < n; i++) { out.push([]); for (j = 0; j < m; j++) out[i].push(tword(R[i][j], o, own(i, j) && i === n - 1 ? sums[j] : null, TK[j] && i >= B[0] && i < B[1] && own(i, j))); }
    out.forEach(function (l, i) {                                     // each total and each group's figure says how it is made, where that is not what everybody expects
      var foot = q.total && n > 1 && i === n - 1; if (foot || l.some(function (s) { return s.sub === 1; })) l.forEach(function (s, j) {
        var c = R[i][j], k = s.sub === 1 ? (c.sa ? "avg" : /\S/.test(s.t) ? "sum" : "") : !foot || !own(i, j) ? "" : s.total ? (s.avg ? "avg" : "sum") : c.fh || "";      // (`fh`: its formula is the column's own sum or average, said as it was worked out)
        k = k && (Array.isArray(q.ad) ? (k === "avg" ? k : q.ad.indexOf(j) >= 0 ? "sum" : "") : thow(k === "avg", q.head && R[0][j] ? R[0][j].t : "", s.t)); if (k) s.how = k;
      });
    });
    return out;
  }

  // ---- colour by value, its facts (step TE1c; before it they stood in the canvas's `tlook`, which keeps the drawing: the colours and
  // how strong each is). For a column that has a rule, the figures under the header row and over the total row, the least and the most
  // of them (`lo`, `hi`), the largest without its sign (`big`), and for the kinds of step N15b what each cell is (`cvLit`): lit (true), an
  // arrow or a dot (`{ s, lv }`), a small line or bars of the row's figures (`{ s, v, z }`)
  //   tcv(q) -> { column: { r: its rule, k, vals: [a figure a row or null], lo, hi, big, on: [what each row's cell is] } }
  //   cvLit(r, F, c, pts) -> what one cell is: `F` its column's facts ({ lo, hi, thr: the last figure of the top ones (cvThr), many(words)
  //                          how many cells hold them }), `c` the cell, `pts` the row's figures for a small line
  // the columns a small line or bars in a cell read ([first, last]): from its `f` to the column next to it; none said, the columns of
  // figures right before it (a column of figures: every body cell that holds words a figure, one at the least), else right after it
  function sparkCols(q, r) {
    var R = q.rows, B = tbody(q);
    return sparkAt(r.c, R[0].length, r.f, function (j) { var any = false; for (var i = B[0]; i < B[1]; i++) { var t = String(R[i][j].t || "").trim(); if (!t) continue; if (!tfig(R[i][j])) return false; any = true; } return any; });
  }
  function sparkAt(c, m, f, fig) {
    if (typeof f === "number" && f >= 0 && f < m && f !== c) return f < c ? [f, c - 1] : [c + 1, f];
    var a = c; while (a > 0 && fig(a - 1)) a--; if (a < c) return [a, c - 1];
    var b = c; while (b < m - 1 && fig(b + 1)) b++; return b > c ? [c + 1, b] : [c, c];
  }
  function cvFig(c) { return c.r !== "h" ? tfig(c) : null; }
  function cvKey(c) { return c.r !== "h" ? flat(String(c.t || "")).trim().toLowerCase() : ""; }
  function cvThr(r, fs) { fs.sort(function (x, y) { return r.low ? x - y : y - x; }); return fs.length ? fs[Math.min(Math.max(1, r.n || 3), fs.length) - 1] : null; }
  var GOALS = { g: "ok", a: "near", r: "behind" };
  // the sign before a cell's words, a path of 12 by 12: the arrows by value, and by goal a tick, a diamond (a line would read as a minus) or a warning, never the colour alone
  function signOf(s) { return { up: "M6 1.5L11 10H1z", down: "M6 10.5L1 2h10z", ok: "M1.2 6.5L2.7 5l2 2 4.6-4.7 1.5 1.5-6.1 6.2z", near: "M6 1L11 6 6 11 1 6z", behind: "M6 .8L11.6 11H.4zM5.3 4.2l.2 3.3h1l.2-3.3zM5.4 8.4v1.2h1.2V8.4z" }[s] || "M2 1.5L10.5 6 2 10.5z"; }
  function cvLit(r, F, c, pts) {
    if (r.k === "hi") {
      if (c.r === "h") return undefined;
      var t3 = String(c.t || ""), k3 = tkey(c), f3 = t3.trim() ? tnum(k3) || tdate(k3) : null;
      return r.op === "has" ? flat(t3).toLowerCase().indexOf(String(r.w || "").toLowerCase()) >= 0 && !!r.w : !!f3 && (r.op === "gt" ? f3.v > r.a : r.op === "lt" ? f3.v < r.a : f3.v >= r.a && f3.v <= r.b);
    }
    if (r.k === "dup") { var k5 = cvKey(c); return k5 && F.many(k5) > 1 ? true : undefined; }
    if (r.k === "spark") {                                            // the row's figures, from its left, in the columns of its range
      if (pts.length < (r.s === "bar" ? 1 : 2)) return undefined;
      var plo = Math.min.apply(null, pts), phi = Math.max.apply(null, pts); if (r.s === "bar") { plo = Math.min(0, plo); phi = Math.max(0, phi); }
      return { s: r.s === "bar" ? "bar" : "line", v: pts.map(function (z) { return phi > plo ? (z - plo) / (phi - plo) : 0.5; }), z: phi > plo ? (0 - plo) / (phi - plo) : 0 };
    }
    var x = r.k === "top" || r.k === "icons" || r.k === "goal" ? cvFig(c) : null; if (!x) return undefined;
    if (r.k === "goal") {                                             // the one rule of a figure and its goal (PORTAL.goal); no goal in this row: nothing
      var g0 = pts ? (pts.length ? pts[0] : null) : r.a, w0 = g0 == null ? null : G.PORTAL.goal.rate(x.v, g0, !!r.low, r.g);
      return w0 ? { s: GOALS[w0.tone], lv: { g: "up", a: "flat", r: "down" }[w0.tone], say: w0.word } : undefined;
    }
    if (r.k === "top") return F.thr !== null ? (r.low ? x.v <= F.thr : x.v >= F.thr) : undefined;
    var w3 = F.hi > F.lo ? (x.v - F.lo) / (F.hi - F.lo) : 0.5, lv = w3 >= 2 / 3 - 1e-9 ? "up" : w3 <= 1 / 3 + 1e-9 ? "down" : "flat";
    return { s: r.s === "dots" ? "dot" : lv, lv: lv };
  }
  function tcv(q) {
    q = tres(q); var R = q.rows, m = R[0].length, cov = tcover(q), B = tbody(q), out = {};
    var own = function (i, j) { return cov[i][j][0] === i && cov[i][j][1] === j; };
    (Array.isArray(q.cv) ? q.cv : []).forEach(function (r) {
      if (!isObj(r) || CVS.indexOf(r.k) < 0 || !(r.c >= 0 && r.c < m) || out[r.c]) return;
      var F = out[r.c] = { r: r, k: r.k, vals: [], lo: Infinity, hi: -Infinity, big: 0, on: [] }, fs = [], cnt = {}, i, j;
      for (i = B[0]; i < B[1]; i++) { var x = own(i, r.c) ? cvFig(R[i][r.c]) : null; F.vals[i] = x; if (x) { F.lo = Math.min(F.lo, x.v); F.hi = Math.max(F.hi, x.v); F.big = Math.max(F.big, Math.abs(x.v)); fs.push(x.v); } }
      if (r.k === "scale" || r.k === "bars") return;
      if (r.k === "top") F.thr = cvThr(r, fs);
      if (r.k === "dup") { for (i = B[0]; i < B[1]; i++) { var k4 = own(i, r.c) ? cvKey(R[i][r.c]) : ""; if (k4) cnt["~" + k4] = (cnt["~" + k4] || 0) + 1; } F.many = function (k) { return cnt["~" + k] || 0; }; }
      var rng = r.k === "spark" ? sparkCols(q, r) : r.k === "goal" && r.f != null && r.f < m ? [r.f, r.f] : null;
      for (i = B[0]; i < B[1]; i++) {
        var pts = null; if (rng) { pts = []; for (j = rng[0]; j <= rng[1]; j++) { if (j === r.c || !own(i, j)) continue; var x5 = tfig(R[i][j]); if (x5) pts.push(x5.v); } }
        if (r.gl) pts = r.gl[i] == null ? [] : [r.gl[i]];
        if ((rng && r.k === "spark") || own(i, r.c)) F.on[i] = cvLit(r, F, R[i][r.c], pts);
      }
    });
    return out;
  }

  // ---- a table's filters (plan step N15a; the owner's observation 84). One rule says which rows show (`tshow`): the renderer, the
  // presentation writer and the editing screen read it, so a table reads, is presented and is written to a file with the rows its
  // filters show. The header row and the total row always show; the rows between are shown where every filter of the table lets them
  // (a filter is the table's kept one, or one laid over it for the moment while the slide is read or presented: `fl`). Where a merged
  // cell reaches across rows no row is filtered out (`merged`), as no row is sorted. A table's total adds up the rows shown.
  //   tshow(q, fl?) -> { rows: [true | false a row], n: the rows shown between the header and the total row, of: how many there are,
  //                      on: how many filters act, cols: { column: its filter's kind }, merged? }
  //   tview(q, fl?) -> the table as it shows: its rows shown (and their heights), `of`: the place each had in the table; read as any
  //                    table is (tlook, tsay), so bands and totals follow the rows shown
  //   tvals(q, c, fl?) -> a column's values for its filter's list: [{ t: the cell's words as kept ("" an empty cell), say: as the cell
  //                    shows them, n: how many rows hold it }] in the order of `order`, from the rows the table's other filters show
  // Since step TE1c whether a filter lets a cell's words through is a rule of its own (`flTest`; `top`: the least figure of the largest
  // `n`, `flTop`), which a sheet's order asks too
  // what a rule (`k` "r", PORTAL.filters; step FL2) asks of a cell's words: its name, its figure as the column writes one (`nf`), its day. A month or a quarter by itself is one ("2026-03", "2026-Q1"): it stands in a
  // time that holds all of it
  function flAsks(nf) {
    return { name: function (t) { return String(t).trim(); }, val: function (t) { var x = tnum(String(nf ? tkey({ t: String(t), nf: nf }) : t).trim()); return x ? x.v : null; },
      day: function (t) { var x = tdate(t), k; if (!x || (x.time && !x.day)) return null; if (x.day) return x.v; k = monthKey(t); return /q/i.test(t) ? k.slice(0, 5) + "Q" + Math.ceil(+k.slice(5) / 3) : k; } };
  }
  function flRule(f, at, rows) {      // of a table's few rows: which of `rows` it lets through (`at(row)` a cell's words)
    var P9 = G.PORTAL, A = flAsks(null), hi = null; rows.forEach(function (r) { var d = P9.filters.daysOf(A.day(at(r))); if (d && (hi === null || d[0] > hi)) hi = d[0]; });
    A.top = hi === null ? "" : new Date(DAY0 + Math.floor(hi + 1e-9) * 864e5).toISOString().slice(0, 10); A.now = P9.kpiHost && P9.kpiHost.today ? P9.kpiHost.today() : ""; A.at = at;
    var ok = P9.filters.sieve(f.r, A), l = f.r.most || f.r.over ? rows : rows.filter(function (r) { return ok(at(r)); }), k = f.r.most || f.r.over || f.r.top ? P9.filters.rank(f.r, l, A) : null, on = {}; l.forEach(function (r) { if (!k || k.ok(r)) on[r] = 1; }); return on;
  }
  function flTop(f, figs) { figs.sort(function (a, b) { return b - a; }); return figs.length ? figs[Math.min(Math.max(1, f.n | 0), figs.length) - 1] : Infinity; }
  function flTest(f, top) {
    if (f.k === "v") {      // a month among the values ("2026-02") lets every day of it through, and a day its hours (step IN2)
      var v = {}, any = Array.isArray(f.v), mo = false; (any ? f.v : []).forEach(function (t) { v["~" + t] = 1; mo = mo || MO.test(t); });
      return function (t) { return any && (v["~" + t] === 1 || (mo && v["~" + monthKey(t)] === 1) || (HOUR.test(t) && v["~" + dayAlone(t)] === 1)); };
    }
    if (f.k === "mo") return function (t) { var m = monthKey(t); return !!m && (f.a === undefined || m >= f.a) && (f.b === undefined || m <= f.b); };
    return function (t) { var x = tnum(t); return !!x && (f.k === "gt" ? x.v > f.a : f.k === "lt" ? x.v < f.a : f.k === "bt" ? (f.a === undefined || x.v >= f.a) && (f.b === undefined || x.v <= f.b) : x.v >= top); };
  }
  function tshow(q, fl) {
    q = tres(q);
    var R = Array.isArray(q.rows) ? q.rows : [], n = R.length, m = n ? R[0].length : 0, B = tbody(q), F = fl !== undefined ? fl : q.fl, i, j;
    var show = R.map(function () { return true; }), out = { rows: show, n: Math.max(0, B[1] - B[0]), of: Math.max(0, B[1] - B[0]), on: 0, cols: {} };
    var HID = thid(q); if (HID.nr) { out.hid = HID.nr; for (i in HID.r) show[+i] = false; out.n -= HID.nr; }      // rows hidden by hand (step N15d) show no more than rows filtered out
    if (!q.fr || !q.head || !Array.isArray(F) || !F.length) return out;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) if ((R[i][j].rs || 1) > 1) { out.merged = true; return out; }
    var cov = tcover(q), key = function (r, c) { var a = cov[r][c], q1 = R[a[0]][a[1]]; return String(cond ? tkey(q1) : q1.t || "").trim(); }, cond = false;
    F.forEach(function (f) {
      cond = f && f.k !== "v" && f.k !== "mo"; if (!isObj(f) || FLS.indexOf(f.k) < 0 || !(f.c >= 0 && f.c < m) || out.cols[f.c] !== undefined) return;
      out.cols[f.c] = f.k; out.on++;
      if (f.k === "dye") { var s9 = G.PORTAL.cells.sheet(q), on8 = {}; G.PORTAL.cells.dyed(s9, f.c, f.v).forEach(function (r) { on8[r] = 1; }); for (i = B[0]; i < B[1]; i++) if (!on8[i]) show[i] = false; return; }
      if (f.k === "r") { if (!G.PORTAL.filters || !f.r) return; var rs = []; for (i = B[0]; i < B[1]; i++) if (show[i]) rs.push(i); var on9 = flRule(f, function (r) { return key(r, f.c); }, rs); rs.forEach(function (r) { show[r] = !!on9[r]; }); return; }
      var figs = []; if (f.k === "top") for (i = B[0]; i < B[1]; i++) { var x0 = tnum(key(i, f.c)); if (x0) figs.push(x0.v); }
      var ok = flTest(f, f.k === "top" ? flTop(f, figs) : Infinity);
      for (i = B[0]; i < B[1]; i++) if (show[i] && !ok(key(i, f.c))) show[i] = false;
    });
    out.n = 0; for (i = B[0]; i < B[1]; i++) if (show[i]) out.n++;
    return out;
  }
  // Since step N15d (`tgroups`, `o`): its hidden columns are left out (`oc`: the place each column shown had in the table), and where its
  // rows are grouped by a column each group's row of subtotals stands over its rows (`of` -1 there; `sub`: for each row of the view,
  // its group or null), the rows of a group shut left out. `o.shut`: the groups shut for the moment (read or presented), else the kept ones
  function tview(q, fl, o) {
    q = tres(q);                                                      // worked out on the whole table, before any row is left out (step N15c)
    o = o || {};
    var S = tshow(q, fl), of = [], v = {}, i, sub = [], G = tgroups(q, S, o.shut);
    var subAt = {}; G.forEach(function (g) { subAt[g.a] = g; });
    for (i = 0; i < S.rows.length; i++) {
      if (subAt[i]) { of.push(-1); sub.push(subAt[i]); }
      if (S.rows[i] && !(G.shutRow && G.shutRow[i])) { of.push(i); sub.push(null); }
    }
    Object.keys(q).forEach(function (k) { v[k] = q[k]; });
    var H = thid(q).c, oc = [], m = q.rows[0] ? q.rows[0].length : 0; for (i = 0; i < m; i++) if (!H[i]) oc.push(i);
    var cellAt = function (r, k) { var g = sub[k]; return g ? g.cells[oc[r]] : q.rows[of[k]][oc[r]]; };
    v.rows = of.map(function (r, k) { return oc.map(function (c, x) { return cellAt(x, k); }); });
    if (Array.isArray(q.rh)) v.rh = of.map(function (r) { return r >= 0 ? q.rh[r] || 0 : 0; });
    if (oc.length < m) {                                              // the columns that show: their widths, and the rules that name a column by its place
      if (Array.isArray(q.cw)) v.cw = oc.map(function (c) { return q.cw[c] || 0; });
      var at = function (c) { return oc.indexOf(c); };
      ["cv", "dv", "kd"].forEach(function (k) { if (Array.isArray(q[k])) { v[k] = q[k].filter(function (r) { return at(r.c) >= 0; }).map(function (r) { var x = Object.assign({}, r, { c: at(r.c) }); if (r.f != null) { if (at(r.f) >= 0) x.f = at(r.f); else { delete x.f; if (r.k === "goal") x.gl = of.map(function (i) { var y = i >= 0 ? tfig(q.rows[i][r.f]) : null; return y ? y.v : null; }); } } return x; }); if (!v[k].length) delete v[k]; } });      // a goal's column that is hidden still says the goals (`gl`)
    }
    var AV = averagesOf(q); v.av = oc.map(function (c, x) { return AV.indexOf(c) >= 0 ? x : -1; }).filter(function (x) { return x >= 0; }); if (Array.isArray(q.ad)) v.ad = oc.map(function (c, x) { return q.ad.indexOf(c) >= 0 ? x : -1; }).filter(function (x) { return x >= 0; });      // the view's own columns that are averaged (step RF2)
    delete v.hr; delete v.hc; delete v.gb;
    v.of = of; v.oc = oc; v.sub = sub; v.shown = S;
    return v;
  }
  // a table's rows grouped by a column (step N15d; the owner's observation 84: "group rows by a column with subtotals that open and
  // shut"), as a spreadsheet's subtotals are: each run of rows under the header row whose cells of that column say the same words is a
  // group, put together when the rows are grouped (the rows are then sorted by it). Each group has a row of its own over its rows: the
  // group's words in its column, and in every other column of figures the total of its rows that show (rows filtered out or hidden
  // are not counted, as the table's total row does not count them). A group shut shows its row of subtotals alone.
  //   tgroups(q, shown?, shut?) -> [{ a: its first row, b: one past its last, key: its words, n: rows that show, shut, cells: [the
  //                                row of subtotals' cells] }] (`.shutRow`: the rows a group shut leaves out); [] where it is not grouped
  // Since step TE1c a subtotal's figure (`tgadd`) and a cell of its row (`tgcell`: `key` its group's own words' cell) are rules of their own
  function tgadd(s0, c) { var f = tfig(c); s0 = s0 || { v: 0, d: 0, like: { nf: c.nf }, x: f }; s0.v += f.v; s0.d = Math.max(s0.d, tdec(f, s0.x.pct)); s0.n = (s0.n || 0) + 1; if (f.grp) s0.grp = true; return s0; }
  // a sum of figures as their average, with two decimals more at most (step RF2: one rule for a sheet's group, a table's group and a table's total); an empty cell was never added, so it is not counted.
  // `sa` keeps the sum, how many figures and its decimals, so a total over a folded group averages the rows and never the averages
  function tavg(o, n, pct) { o.sa = [o.v, n, o.d]; o.v /= n; for (var i = 0; i < 2; i++) { var k = Math.pow(10, o.d + (pct ? 2 : 0)); if (Math.abs(o.v * k - Math.round(o.v * k)) <= 1e-9) break; o.d++; } return o; }
  function ttavg(t, n) { return tavg(t, n, isPer(t.like.x, t.like.nf) || t.like.x.pct); }      // the same of a column's total
  function tgavg(s0) { return tavg(s0, s0.n, s0.x.pct); }
  function tgcell(g, key, S2) {
    var y = { t: "", sub: 1, f: { fw: 600 } }; if (g.shut) y.subShut = 1;
    if (key) { y.t = g.key || "—"; y.gkey = g.key; y.gn = g.n; }
    else if (S2) { var lx = S2.x; y.t = tfmt({ v: Math.round(S2.v * 1e9) / 1e9, d: S2.d, pre: lx.pre, suf: lx.suf, pct: lx.pct, grp: S2.grp }, null); y.r = "v"; if (S2.like.nf) y.nf = S2.like.nf; if (S2.sa) y.sa = S2.sa; if (S2.dv) y.dv = 1; }
    return y;
  }
  function tgroups(q, S, shut) {
    var out = []; out.shutRow = {};
    if (!isObj(q.gb)) return out;
    q = tres(q); S = S || tshow(q);
    var R = q.rows || [], m = R[0] ? R[0].length : 0, c = q.gb.c, B = tbody(q), i, j, SH = Array.isArray(shut) ? shut : q.gb.shut || [];
    if (!(c >= 0 && c < m) || S.merged) return out;
    for (i = 0; i < R.length; i++) for (j = 0; j < m; j++) if ((R[i][j].rs || 1) > 1) return out;
    var key = function (r) { return String(R[r][c].t || "").trim(); }, said = function (x) { return /\S/.test(x.t || ""); };
    for (i = B[0]; i < B[1];) { var k0 = key(i), e = i; while (e < B[1] && key(e) === k0) e++; out.push({ a: i, b: e, key: k0 }); i = e; }
    // the columns that add up: every cell of it under the header row that holds words is a figure (a date is not added up)
    var adds = []; for (j = 0; j < m; j++) { var any = false, all = true; for (i = B[0]; i < B[1]; i++) { var x = R[i][j]; if (!said(x)) continue; if (!tfig(x) || (x.nf && x.nf.k === "date")) { all = false; break; } any = true; } adds.push(j !== c && any && all); }
    out.forEach(function (g) {
      g.shut = SH.indexOf(g.key) >= 0; g.n = 0;
      var sums = adds.map(function () { return null; });
      for (i = g.a; i < g.b; i++) { if (g.shut) out.shutRow[i] = 1; if (!S.rows[i]) continue; g.n++; for (j = 0; j < m; j++) if (adds[j] && said(R[i][j])) sums[j] = tgadd(sums[j], R[i][j]); }
      g.cells = R[g.a].map(function (cell, j2) { return tgcell(g, j2 === c, sums[j2] && averagedIn(q, j2) ? tgavg(sums[j2]) : sums[j2]); });
    });
    return out;
  }
  function tvals(q, c, fl) {
    q = tres(q);
    var F = fl !== undefined ? fl : q.fl, rest = (Array.isArray(F) ? F : []).filter(function (f) { return isObj(f) && f.c !== c; });
    var S = tshow(q, rest), B = tbody(q), R = q.rows || [], cov = tcover(q), SAY = tsay(q), seen = {}, out = [];
    if (!(c >= 0 && R[0] && c < R[0].length)) return out;
    for (var i = B[0]; i < B[1]; i++) {
      if (!S.rows[i]) continue;
      var a = cov[i][c], t = String(R[a[0]][a[1]].t || "").trim();
      if (seen["~" + t]) { seen["~" + t].n++; continue; }
      seen["~" + t] = { t: t, say: String(SAY[a[0]][a[1]].t || "").trim(), n: 1, k: tkey(R[a[0]][a[1]]) }; out.push(seen["~" + t]);
    }
    return orderOf({ keys: out.map(function (x) { return x.k; }) }).map(function (k) { return out[k]; });      // in the order of the app's one rule (`order`)
  }

  function tlow(t) { return String(t == null ? "" : t).toLowerCase(); }
  // what is looked for (step TE1c: one rule for a table and a sheet): `o` { whole: 1 whole words alone, cell: 1 the whole cell and nothing beside it
  // (step TE2f), caps: 1 capitals as they are typed }; none said, any part of the words in any capitals. { hit(t), put(t, by) the words with each one found given way to `by` }; null: nothing
  function tmatch(w, o) {
    w = flat(String(w == null ? "" : w)); if (!w) return null; o = isObj(o) ? o : {};
    var low = o.caps ? w : tlow(w), rx = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "(?: |\\s*\\n\\s*)"), o.caps ? "g" : "gi"), letter = o.whole ? /[\p{L}\p{N}_]/u : null;
    var alone = function (t, at, len) { return !letter || (!letter.test(t.charAt(at - 1)) && !letter.test(t.charAt(at + len))); };
    if (o.cell) return { cell: true, hit: function (t) { t = flat(String(t == null ? "" : t)); return (o.caps ? t : tlow(t)) === low; }, put: function (t, by) { return this.hit(t) ? by : String(t || ""); } };
    return {
      hit: function (t) { t = flat(String(t == null ? "" : t)); if (!o.caps) t = tlow(t); for (var at = t.indexOf(low); at >= 0; at = t.indexOf(low, at + 1)) if (alone(t, at, low.length)) return true; return false; },
      put: function (t, by) { return String(t || "").replace(rx, function (m0, at, all) { return alone(all, at, m0.length) ? by : m0; }); }
    };
  }
  function tfind(q, w, o) {
    var R = q.rows || [], M = tmatch(w, o), out = [], cov; if (!M) return out; cov = tcover(q);
    R.forEach(function (row, i) { row.forEach(function (c, j) { if (cov[i][j][0] !== i || cov[i][j][1] !== j) return; if (M.hit(typeof c.fm === "string" ? c.fm : c.t)) out.push([i, j]); }); });
    return out;
  }
  function trepl(q, w, by, at, o) {
    var M = tmatch(w, o), n = 0; if (!M) return 0;
    (at ? [at] : tfind(q, w, o)).forEach(function (a) { var c = q.rows[a[0]] && q.rows[a[0]][a[1]]; if (c && treplOne(c, M, by)) { n++; if (typeof c.fm !== "string") tperIn(c, c.nf); } });
    return n;
  }
  // one cell's words, runs or formula with what was found given way; true when it changed
  function treplOne(c, M, by, most) {      // `most` the letters a cell holds where they are more than a slide's
    by = words(String(by == null ? "" : by), (most || LIMITS.cell)).replace(/\n/g, " ");
    if (typeof c.fm === "string") { var f = M.put(c.fm, by).slice(0, LIMITS.fm); if (f === c.fm) return false; if (/^=./.test(f)) { c.fm = f; delete c.ff; } else { delete c.fm; delete c.ff; c.t = f.slice(0, (most || LIMITS.cell)); } return true; }
    if (M.cell && Array.isArray(c.runs) && c.runs.length) { if (!M.hit(c.t)) return false; c.runs = by ? [Object.assign({}, c.runs[0], { t: by })] : []; if (!by) delete c.runs; var had = c.t; c.t = by; return by !== had; }      // the whole cell: its first run's look stays
    if (Array.isArray(c.runs) && c.runs.length) { var was = c.t; c.runs.forEach(function (r) { r.t = M.put(r.t, by); }); c.runs = c.runs.filter(function (r) { return r.t; }); c.t = c.runs.map(function (r) { return r.t; }).join("").slice(0, (most || LIMITS.cell)); if (!c.runs.length) delete c.runs; return c.t !== was; }
    var t = M.put(c.t, by).slice(0, (most || LIMITS.cell)); if (t === c.t) return false; c.t = t; return true;
  }

  // a table's tools follow their rows and columns through a step of the editing screen (step N15d), as references do (`formula.follow`):
  // `was` the cells as they stood (`formula.snap`). A row hidden stays hidden where it went (gone, it is forgotten), a column hidden
  // likewise; rows grouped by a column follow that column, a column's list or tick goes with it. True when one of them changed
  function tkeep(q, was) {
    var R = q.rows || [], n = R.length, m = n ? R[0].length : 0, n0 = was.length, m0 = n0 ? was[0].length : 0, i, j;
    if (!n0 || typeof Map !== "function" || !(q.hr || q.hc || q.gb || q.dv || q.kd)) return false;
    var now = new Map(); for (i = 0; i < n; i++) for (j = 0; j < m; j++) now.set(R[i][j], [i, j]);
    var most = function (list) { var cnt = {}, best = -1, bn = 0; list.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; if (cnt[v] > bn) { bn = cnt[v]; best = v; } }); return best; };
    var rm = [], cm = [];
    for (i = 0; i < n0; i++) { var h = []; for (j = 0; j < m0; j++) { var p = now.get(was[i][j]); if (p) h.push(p[0]); } rm.push(h.length ? most(h) : n === n0 ? i : -1); }
    for (j = 0; j < m0; j++) { var h2 = []; for (i = 0; i < n0; i++) { var p2 = now.get(was[i][j]); if (p2) h2.push(p2[1]); } cm.push(h2.length ? most(h2) : m === m0 ? j : -1); }
    var before = JSON.stringify([q.hr, q.hc, q.gb, q.dv, q.kd]), list = function (a, map) { var out = []; a.forEach(function (v) { var x = map[v]; if (x >= 0 && out.indexOf(x) < 0) out.push(x); }); return out.sort(function (a1, b1) { return a1 - b1; }); };
    if (Array.isArray(q.hr)) { q.hr = list(q.hr, rm); if (!q.hr.length) delete q.hr; }
    if (Array.isArray(q.hc)) { q.hc = list(q.hc, cm); if (!q.hc.length) delete q.hc; }
    if (isObj(q.gb)) { var g = cm[q.gb.c]; if (g >= 0) q.gb.c = g; else delete q.gb; }
    ["dv", "kd"].forEach(function (k) { if (!Array.isArray(q[k])) return; q[k] = q[k].map(function (r) { var c = cm[r.c]; return c >= 0 ? Object.assign({}, r, { c: c }) : null; }).filter(Boolean); if (!q[k].length) delete q[k]; });
    return JSON.stringify([q.hr, q.hc, q.gb, q.dv, q.kd]) !== before;
  }
    function on(f) { return function () { ready(); return f.apply(null, arguments); }; }
    return {
      reads: function (fn) { from = fn; got = false; },
      TMIN: TMIN, TPAD: TPAD, HAIR: HAIR, FIRM: FIRM, RULE: RULE, TSTYLES: TSTYLES, TSTYLE: TSTYLE, TPARTS: TPARTS, CELL_F: CELL_F, SIDES: SIDES, NFS: NFS, CVS: CVS, signOf: signOf, NF_P: NF_P, NF_NG: NF_NG, NF_FR: NF_FR, CV_OP: CV_OP, FLS: FLS, MON: MON, DAY0: DAY0,
      figWords: figWords, nfOf: on(nfOf), cvOf: on(cvOf), edgeOf: on(edgeOf), cellOf: on(cellOf), table: on(table), tmend: on(tmend), hundred: hundred, isPer: isPer, tper: on(tper), tperIn: on(tperIn), isPerCol: on(isPerCol), tkeys: on(tkeys), dvOf: on(dvOf), flOf: on(flOf), flAsks: on(flAsks), thid: on(thid), tcover: on(tcover), moneySigns: on(moneySigns), tnum: on(tnum), figTyped: on(figTyped), figField: figField, tfig: on(tfig), tkey: on(tkey), slant: slant, roundUp: on(roundUp), apartBy3: on(apartBy3), curSign: on(curSign), tfmt: on(tfmt), nfShown: on(nfShown), monthOf: on(monthOf), dayNo: on(dayNo), tdate: on(tdate), tdays: on(tdays), tunticked: on(tunticked), tdfmt: on(tdfmt), tdOf: on(tdOf), tbody: on(tbody), ttick: on(ttick), tsay: on(tsay), tfact0: tfact0, tfact: on(tfact), tsumOf: tsumOf, tword: on(tword), sparkCols: on(sparkCols), sparkAt: sparkAt, cvFig: on(cvFig), cvKey: cvKey, cvThr: cvThr, cvLit: on(cvLit), tcv: on(tcv), flTop: flTop, flTest: on(flTest), monthKey: on(monthKey), dayAlone: dayAlone, tgadd: on(tgadd), tgavg: on(tgavg), ttavg: on(ttavg), averagesOf: on(function (q) { return averagesOf(tres(q)); }), addedOf: on(function (q) { return addedOf(tres(q)); }), footOf: footOf, footAs: footAs, thow: on(thow), tgcell: on(tgcell), tmatch: on(tmatch), treplOne: on(treplOne), tshow: on(tshow), tview: on(tview), tgroups: on(tgroups), tvals: on(tvals), tfind: on(tfind), trepl: on(trepl), tkeep: on(tkeep)
    };
  }
  G.PORTAL.cells = { divides: divides, divSay: divSay, divTotals: divTotals, lies: lies, lying: function (s, near) { return lying(s, near); }, shown: shown, roomed: roomed, area: area, moved: moved, shifts: shifts, rowNow: rowNow, reread: reread, sheet: sheet, table: table, more: more, blank: blank, rows: rows, cols: cols, cell: cell, raw: raw, reaches: reaches, look: look, shows: shows, flat: flat, result: result, has: has, holds: holds, merges: merges, values: values, rich: rich, body: body, tells: tells, tone: tone, edges: edges, groups: groups, subtotal: subtotal, averages: averages, figuresOf: figuresOf, order: order, find: find, width: width, height: height, heights: heightsOf,
    select: select, box: box, act: act, why: why, said: said, text: text, fit: fit, letters: letters, wide: wide, colId: colId, visits: function () { return seen; }, rules: tableRules() };
  /*app<*/
  // ---- how a sheet is drawn (step TE2b of the one table engine; the owner, 23 December 2026: "the look and feel in the data source should be the same when
  // the sheet is added in slides or the dashboard"): the answer the canvas's `tview`, `tsay` and `tlook` give for a whole table, asked for the one line
  // and the one cell that come into view. The check holds the two alike, cell by cell; TE4 makes a slide's table ask these. In the app alone: a downloaded file draws no sheet until TE4.
  //   plan(s) -> null where every row shows in its place; else the lines the sheet is drawn in: { n, row: the row of each (-1: a group's subtotals), sub: { line: its
  //              group }, groups: whether there are any, rows: the rows of the body that show, open: those of the groups that are open, list: the groups, at(r): the line row r stands in (or the next one that shows), has(r):
  //              whether it shows, left(r): whether it is hidden or filtered out (a row of a group that is shut is not) }. Kept until a hidden row, a filter, the grouping or a cell of the column it reads changes: a cell typed in
  //              a filter's column moves no line until the filter is pressed again (step TE2c)
  //   merged(s, r, c) -> the merged cell a place belongs to, [row, column, rows, columns], or null
  //   framed(s, box) -> the box grown until no merged cell is cut by it, as every act takes it
  //   dressed as a table (`asTable(s)`): the sheet says a style or a part of one; else its lines and its heading row are its frame's own
  //   draws(s, r, c, o) -> { says: `tells`, K: the cell of `tlook` ({ part, fill, fill2, ink, bold, dark, bar?, icon?, spark?, lit? }), bg: [its fill over the ground, the
  //              second colour's], f: its own look, runs, num: it stands at the right, line: { t, r, b, l } the lines round it, each { c, a, w, d } or null }
  //              `r` a row or a group; `o` { P: the palette (PORTAL.canvas.palette), ground: "#RRGGBB", dark: the app's dark face (colours typed for a white ground are brought
  //              over by the canvas's `reface`), plan, line: its line (bands), up, down: the rows or groups before and after it (null: none), hand: only the lines set by
  //              hand, late: what its whole column would have to be read for left out (`owed`, `warm`), heads: the first row is the headings where the sheet says nothing of a header row }
  //   inkOn(K, colour, P) -> a colour of words on that cell, white where it cannot be read there
  var PLANS = new WeakMap(), PLANNED = null;
  function lined(a, b) { return a === b || (!!a && !!b && a.length === b.length && a.every(function (r, i) { return r === b[i]; })); }
  function plan(s) {
    var V = values(s), fl = V.fr && V.fl; var shutR = s.og && s.og.r ? shutRows(s) : null; if (!V.hr && !V.gb && !fl && !shutR) return null; if (PLANS.has(s)) return PLANS.get(s);
    var cs = [].concat(V.gb || []).map(function (x) { return s.co[x.c]; }), L = PLANNED, live = cs.some(function (x) { return s.ct[0][x] > 0; });
    if (L && !live && lined(L.V.hr, V.hr) && L.V.head === V.head && L.V.total === V.total && L.V.fr === V.fr && same(L.V.fl, V.fl) && same(L.V.gb, V.gb) && L.mg === s.mg && L.og === s.og && L.tr === s.tr && L.bands.length === s.bands.length && s.bands.every(function (b, k) { see(1); return b === L.bands[k] || (b.n === L.bands[k].n && b.x === L.bands[k].x && cs.every(function (x) { return b.c[x] === L.bands[k].c[x]; })); })) { L.bands = s.bands; PLANS.set(s, L.p); return L.p; }
    var rows = order(s), B = body(s), G = groups(s, rows), row = [], key = [], sub = {}, open = [], i = 0, add = function (r, k) { row.push(r); key.push(k); };
    if (B[0]) add(0, 0);
    G.forEach(function (g) { sub[row.length] = g; add(-1, g.a); for (; i < rows.length && rows[i] < g.b; i++) if (!g.shut) { add(rows[i], rows[i]); open.push(rows[i]); } });
    for (var z = 0; i < rows.length; i++) { while (shutR && z < shutR.length && shutR[z][1] < rows[i]) z++; if (!shutR || z >= shutR.length || rows[i] < shutR[z][0]) add(rows[i], rows[i]); } if (B[1] < s.n) add(s.n - 1, s.n - 1); see(row.length);
    var at = function (r) { var lo = 0, hi = row.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (key[mid] < r) lo = mid + 1; else hi = mid; } return row[lo] === -1 && row[lo + 1] === r ? lo + 1 : lo; };
    var p = { n: row.length, row: row, sub: sub, groups: G.length > 0, list: G, rows: rows, open: G.length ? open : rows, at: at, has: function (r) { return row[at(r)] === r; }, left: function (r) { var lo = 0, hi = rows.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (rows[mid] < r) lo = mid + 1; else hi = mid; } return r >= B[0] && r < B[1] && rows[lo] !== r; } };
    [p.rows, p.open].forEach(function (l) { if (!CUTS.has(l)) CUTS.set(l, { book: new WeakMap(), sums: new WeakMap(), l: null }); });      // what is read of these rows is kept a band
    PLANS.set(s, p); PLANNED = { V: V, mg: s.mg, og: s.og, tr: s.tr, bands: s.bands, p: p }; return p;
  }
  function merged(s, r, c) { return s.mg ? under(s, r, c) : null; }
  function asTable(s) { var V = values(s); return !!V.st || TR().TPARTS.some(function (k) { return V[k] !== undefined; }); }
  function mixed(hex, under, a) { if (a >= 1) return hex; var x = parseInt(hex.slice(1), 16), y = parseInt(under.slice(1), 16), o = "#"; [16, 8, 0].forEach(function (k) { var v = Math.round((x >> k & 255) * a + (y >> k & 255) * (1 - a)); o += (v < 16 ? "0" : "") + v.toString(16); }); return o.toUpperCase(); }
  function inkOn(K, col, P) { var hx = C().ink(col, P) || K.ink; return K.dark && hx && !C().legible(hx, K.dark) ? "#FFFFFF" : hx; }
  var OVER = new WeakMap();
  function overDark(f) { var x = OVER.get(f); if (!x) OVER.set(f, x = C().reface([{ f: f }], true)[0].f); return x; }
  function draws(s, r, c, o) {
    var g = isGroup(r) ? r : null, w = g ? null : merged(s, r, c), V = values(s), S = styleOf(V), L = columns(s), P = o.P, I = C().ink, gr = o.ground, p0 = o.plan, i = o.line != null && !(w && w[0] !== r) ? o.line : r;
    if (w) { r = w[0]; c = w[1]; } var q = { rows: p0 ? p0.rows : undefined, plan: p0, late: o.late }, skip = o.heads && r === 0 && V.head === undefined, t = skip ? { part: "", bold: false, f: look(s, r, c) } : tone(s, r, c, q), j = L.indexOf(c), cell1 = g ? subcell(s, g, c, q.rows, o.late) : cell(s, r, c);
    var hue = function (x) { var hx = x ? I(x[0], P) : ""; return hx ? { c: hx, a: x[1] / 100, k: x[0] } : null; };
    var f = t.f ? (o.dark ? overDark(t.f) : t.f) : {}, p = t.part, sp = S[p] || {}, cv = t.cv, on = cv && cv.on, tok = (cv && cv.col) || "brand", cc = cv ? I(tok, P) || P.brand || P.strong || "" : "", hand = I(f.fill, P), h2 = hand ? I(f.fill2, P) : "", fill = null;
    if (hand) fill = { c: hand, a: 1, k: f.fill };
    else if (f.fill !== "none") fill = (cc && cv.k === "scale" && cv.v !== null ? { c: cc, a: cv.hi > cv.lo ? 0.08 + 0.52 * (cv.v - cv.lo) / (cv.hi - cv.lo) : 0.34, k: tok } : null)
      || hue(sp.fill) || (p !== "head" && V.band && i % 2 === 1 ? hue(S.band) : null) || (p !== "head" && V.bcol && j % 2 === 1 ? hue(S.bcol) : null) || hue(S.body);
    if (cc && on === true && !hand && f.fill !== "none") fill = { c: cc, a: 0.24, k: tok };
    var g1 = fill ? mixed(fill.c, gr, fill.a) : gr, g2 = h2 || "", Y = C().lum, dk = (g2 ? (Y(g1) + Y(g2)) / 2 : Y(g1)) < 0.2 ? (g2 ? { a: g1, b: g2 } : { a: g1 }) : null, want = I(f.c, P) || (f.fill == null ? I(sp.c, P) : "") || P.dark || "";
    var K = { part: p, fill: fill, fill2: h2 ? { c: h2, a: 1, k: f.fill2 } : null, ink: dk && want && !C().legible(want, dk) ? "#FFFFFF" : want, bold: t.bold, dark: dk };
    if (cc && cv.k === "bars" && cv.v !== null) K.bar = { c: cc, a: 0.42, v: cv.big > 0 ? Math.abs(cv.v) / cv.big : 0, k: tok };
    if (cc && on === true) K.lit = cv.k;
    else if (cc && on && (cv.k === "icons" || cv.k === "goal")) { var lv = on.lv === "up" ? "ok" : on.lv === "down" ? "bad" : "warn"; K.icon = Object.assign({}, on, { c: I(lv, P) || P.strong || P.dark || "", k: lv }); }
    else if (cc && on) K.spark = Object.assign({}, on, { c: cc, k: tok });
    var says = g ? gsaid(s, g, c, cell1, o) : tells(s, r, c, { rows: q.rows, sign: o.sign, late: o.late }); if (skip && says.tick != null) { delete says.tick; says.t = shows(s, r, c); }
    return { says: says, K: K, bg: [g1, g2], f: f, runs: cell1.runs, num: cell1.r === "v" || !!says.total || (p === "head" && !o.late && standsRight(s, c, p0)), line: ruled(s, r, c, w, p, S, o) };
  }
  // whether a column's heading stands at the right: every cell under it that holds words is said to be a figure
  function standsRight(s, c, p) { if (!holds(s, "r", { c: c }) && (!(p && p.groups) || p.open.some(function (r) { see(1); return shows(s, r, c) !== ""; }))) return false; var z = values(s).total && s.n > 1 ? cell(s, s.n - 1, c) : null; var o = facts(s, c, p ? (p.groups ? p : p.rows) : undefined).role(); return !o.no && !(z && z.t && z.r !== "v") && (o.v || (!!z && z.r === "v")); }
  // the lines round a cell: the one set by hand on either side of it (`edges`), else the line under the header row or over the total row, else the style's
  function ruled(s, r, c, w, p, S, o) {
    var g = isGroup(r), L = columns(s), r1 = w ? w[0] + w[2] - 1 : r, c1 = w ? w[1] + w[3] - 1 : c, up = o.up !== undefined && !(w && w[2] > 1) ? o.up : r > 0 ? r - 1 : null, down = o.down !== undefined && !(w && w[2] > 1) ? o.down : r1 + 1 < s.n ? r1 + 1 : null, P = o.P;
    var no = function (x) { return isGroup(x) ? null : x; }, E = edges(s, g ? null : r, c, { up: no(up), down: no(down) }), E2 = c1 > c || r1 > r ? edges(s, r1, c, { up: null, down: no(down) }) : E, E3 = c1 > c ? edges(s, r, c1, { up: null, down: null }) : E;
    var part = function (x) { if (x == null) return ""; if (isGroup(x)) return "g"; var m = merged(s, x, c), v = m ? val(s, m[0], m[1]) : val(s, x, c); return partOf(s, values(s), m ? m[0] : x, m ? m[1] : c, typeof v === "string" ? "" : v.r, [L[0], L[L.length - 1]]); };
    var rule = function (x) { var hx = x ? C().ink(x[0], P) : ""; return hx ? { c: hx, a: x[1] / 100, w: x[2], d: "solid" } : null; }, mine = function (e) { if (e === 0 || e === null) return null; var hx = e ? C().ink(e.c, P) : ""; return hx ? { c: hx, a: 1, w: e.w != null ? e.w : 1, d: e.d || "solid" } : undefined; };
    var pick = function (e, fn) { var x = mine(e); return x !== undefined ? x : o.hand ? undefined : fn() || null; }, H = S.head || {}, Z = S.total || {};
    return {
      t: pick(E.t, function () { return up === null ? rule(S.top) : (part(up) === "head" && rule(H.under)) || (p === "total" && rule(Z.over)) || rule(S.h); }),
      b: pick(E2.b, function () { return down === null ? rule(S.foot) : (p === "head" && rule(H.under)) || (part(down) === "total" && rule(Z.over)) || rule(S.h); }),
      l: pick(E.l, function () { return rule(c === L[0] ? S.side : S.v); }), r: pick(E3.r, function () { return rule(c1 >= L[L.length - 1] ? S.side : S.v); })
    };
  }
  // what drawing a cell of a column still has to read of the whole column (step TE2b: its facts for a colour by value, its total and its subtotals, whether its heading stands right):
  // `owed` how many values, by the bands not read yet; `warm` reads some of them, `most` at a time, and says whether that was all. So a large sheet shows its cells first
  function needs(s, c, p) {
    var V = values(s), x = V.cv && ruleAt(V.cv, c), list = p ? p.rows : undefined, cv = p && p.groups ? p.open : list, out = [], L, j, F; if (!(x || V.total || (p && p.groups) || holds(s, "r", { c: c }))) return out;
    if (x || (p && p.groups) || (V.total && !p)) out.push([c, "all", p && p.groups ? undefined : cv]); if (V.total && p) out.push([c, "all", list]);
    if (x) { if (p && p.groups) out.push([c, "all", cv]); if (x.k === "top") out.push([c, "figs", cv]); if (x.k === "dup") out.push([c, "many", cv]); }
    if (V.head && holds(s, "r", { c: c })) out.push([c, "role", cv]);
    if (x && x.k === "spark" && x.f == null) for (L = columns(s), j = L.indexOf(c) - 1; j >= 0; j--) { out.push([L[j], "all", cv]); if (unread(s, out[out.length - 1])) break; if (!figd(s, L[j], p && p.groups ? p : list)) break; }
    return out;
  }
  function unread(s, q) { var n = 0; pieces(s, q[2]).forEach(function (p) { var e = bandOfFacts(s, p[0], q[0], p[1], p[2], p[3], p[4]); if (e && e[q[1]] === undefined) n += p[2] - p[1] + 1; }); return n; }
  function owed(s, c, p) { return needs(s, c, p).reduce(function (n, q) { return n + unread(s, q); }, 0); }
  function warm(s, c, p, most) {
    var did = 0; for (var l = needs(s, c, p), i = 0; i < l.length; i++) for (var q = l[i], ps = pieces(s, q[2]), k = 0; k < ps.length; k++) {
      var x = ps[k], e = bandOfFacts(s, x[0], q[0], x[1], x[2], x[3], x[4]); if (!e || e[q[1]] !== undefined) continue;
      inBand(s, x[0], q[0], x[1], x[2], q[1], x[3], x[4]); did += x[2] - x[1] + 1; if (did >= most) return false;
    }
    return did ? !owed(s, c, p) : true;
  }
  // ---- groups made by hand (step GR1, decisions 9824 to 9831; the owner, 24 December 2026: "Build the groups"): chosen rows or columns put away and brought back by one press. A group is
  // values, never a hidden line: `og` of a sheet, { r: { l: [[first, last, folded]], g } | null, c: [[its columns' own numbers, folded]] | null }: its rows kept as they stood and read through
  // the inserts and deletes since, as merged cells are, its columns by `colId`, as hidden ones are. One may stand in another, seven deep; two never cross, and two of one depth that touch are one.
  // A fold only leaves lines out of what is drawn (`plan`, `columns`): every total, formula, filter and file counts them.
  //   ties(s) -> { r: [[first, last, folded, depth]], c: the same, deep: [of rows, of columns] }, in the order they begin, an outer one before those in it; kept with the sheet's own value
  var TIES = new WeakMap(), DEEPEST = 7, TIED = { r: [], c: [], deep: [0, 0] };
  function tieTidy(l) {
    var out = [], on = [], last, q, i; l = l.slice().sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; }); see(l.length);
    for (i = 0; i < l.length; i++) {
      q = [l[i][0], l[i][1], l[i][2] ? 1 : 0, 0]; last = null; while (on.length && on[on.length - 1][1] < q[0]) last = on.pop();
      if (on.length && (q[1] > on[on.length - 1][1] || (q[0] === on[on.length - 1][0] && q[1] === on[on.length - 1][1]))) continue;
      if (last && last[1] === q[0] - 1) { last[1] = q[1]; last[2] = last[2] && q[2] ? 1 : 0; on.push(last); continue; }
      if (on.length >= DEEPEST) continue; q[3] = on.length + 1; on.push(q); out.push(q);
    }
    return out;
  }
  function tieGo(l, t) { return t.rows ? tieTidy(l.map(function (q) { var x = reach(t.rows, q[0], q[1]); return x && [x[0], x[1], q[2]]; }).filter(Boolean)) : l; }
  // the longest run of a group's columns as they now stand side by side
  function tieRun(at) { var best = null, i, a = 0; at.sort(function (x, y) { return x - y; }); for (i = 1; i <= at.length; i++) if (i === at.length || at[i] !== at[i - 1] + 1) { if (!best || i - a > best[1] - best[0] + 1) best = [at[a], at[i - 1]]; a = i; } return best; }
  function tiesOf(s) {
    if (!s.og) return TIED; var had = TIES.get(s); if (had) return had; var at = {}, r, c, deep = function (l) { return l.reduce(function (m, q) { return Math.max(m, q[3]); }, 0); }, B = [1, s.n - 1];
    r = s.og.r ? tieTidy(through(s, s.og.r, tieGo).l.map(function (q) { return [Math.max(q[0], B[0]), Math.min(q[1], B[1]), q[2]]; }).filter(function (q) { return q[0] <= q[1]; })) : [];
    if (s.og.c) s.co.forEach(function (x, j) { at[x] = j; }); c = s.og.c ? tieTidy(s.og.c.map(function (q) { var x = tieRun(q[0].map(function (id) { return at[id]; }).filter(function (j) { return j !== undefined; })); return x && [x[0], x[1], q[1]]; }).filter(Boolean)) : [];
    had = { r: r, c: c, deep: [deep(r), deep(c)] }; TIES.set(s, had); return had;
  }
  function tiePut(s, r, c) {      // the groups as they now are, as a sheet holds them
    var R = r && r.length ? { l: r.map(function (q) { return [q[0], q[1], q[2]]; }), g: s.tr.length } : null, L = c && c.length ? c.map(function (q) { return [s.co.slice(q[0], q[1] + 1), q[2]]; }) : null; hit = false; return next(s, { og: R || L ? { r: R, c: L } : null });
  }
  function tieKeep(s) { var T = tiesOf(s), o = {}, cut = function (q) { return q[2] ? [q[0], q[1], 1] : [q[0], q[1]]; }; if (T.r.length) o.r = T.r.map(cut); if (T.c.length) o.c = s.og.c.map(function (q) { var l = q[0].map(function (id) { return s.co.indexOf(id); }).filter(function (j) { return j >= 0; }).sort(function (a, b) { return a - b; }); return q[1] ? [l, 1] : [l]; }).filter(function (q) { return q[0].length; }); return o; }
  function tieRead(s, o) {
    var ok = function (q) { return Array.isArray(q) && q[0] % 1 === 0 && q[1] % 1 === 0 && q[0] >= 1 && q[0] <= q[1] && q[1] < s.n; }, r = tieTidy((Array.isArray(o.r) ? o.r : []).slice(0, 20000).filter(ok));
    var c = (Array.isArray(o.c) ? o.c : []).slice(0, 2000).filter(function (q) { return Array.isArray(q) && Array.isArray(q[0]); }).map(function (q) { return [q[0].filter(function (j) { return j % 1 === 0 && j >= 0 && j < s.m; }).map(function (j) { return s.co[j]; }), q[1] ? 1 : 0]; }).filter(function (q) { return q[0].length; });
    return r.length || c.length ? next(s, { og: { r: r.length ? { l: r, g: s.tr.length } : null, c: c.length ? c : null } }) : s;
  }
  // the lines a choice names, as runs: rows of the body, or columns
  function tieLines(s, a) {
    var col = a.what === "col", B = col ? [0, s.m] : body(s, 1), l = boxes0(s, a.box).map(function (b) { return col ? [b.c0, b.c1] : [Math.max(b.r0, B[0]), Math.min(b.r1, B[1] - 1)]; }).filter(function (q) { return q[0] <= q[1]; }).sort(function (x, y) { return x[0] - y[0]; }), out = [];
    l.forEach(function (q) { var z = out[out.length - 1]; if (z && q[0] <= z[1] + 1) z[1] = Math.max(z[1], q[1]); else out.push(q.slice()); }); return out;
  }
  function whyTie(s, a) {
    var col = a.what === "col", l = tieLines(s, a), T = tiesOf(s)[col ? "c" : "r"], i, j, q; if (!l.length) return SAY.tieNone; if (!col && values(s).gb) return SAY.tieBy; if (col && l[0][0] === 0 && l[0][1] === s.m - 1) return SAY.keep;
    for (i = 0; i < l.length; i++) {
      for (j = 0; j < T.length; j++) { q = T[j]; if (q[0] === l[i][0] && q[1] === l[i][1]) return SAY.tieSame; if (q[0] <= l[i][1] && q[1] >= l[i][0] && !(q[0] <= l[i][0] && q[1] >= l[i][1]) && !(q[0] >= l[i][0] && q[1] <= l[i][1])) return SAY.tieCross; }
      if (merges(s).some(function (m) { var x = m[col ? 1 : 0], y = x + m[col ? 3 : 2] - 1; see(1); return x <= l[i][1] && y >= l[i][0] && (x < l[i][0] || y > l[i][1]); })) return SAY.tieMerged;
      var over1 = T.filter(function (q) { return q[0] <= l[i][0] && q[1] >= l[i][1]; }).length, in1 = T.reduce(function (m, q) { return q[0] >= l[i][0] && q[1] <= l[i][1] ? Math.max(m, q[3] - over1) : m; }, 0); if (over1 + in1 >= DEEPEST) return SAY.tieDeep;
    }
    return "";
  }
  function tie(s, a) { if (whyTie(s, a)) return s; var T = tiesOf(s), col = a.what === "col", l = tieTidy(T[col ? "c" : "r"].concat(tieLines(s, a))); return tiePut(s, col ? T.r : l, col ? l : T.c); }
  // the groups Ungroup takes away: round the lines chosen the innermost, else the outermost of those that stand among them
  function tiesIn(s, a) {
    var T = tiesOf(s)[a.what === "col" ? "c" : "r"], out = []; if (a.all) return T; if (T.length) tieLines(s, a).forEach(function (l) {
      var round = T.filter(function (q) { return q[0] <= l[0] && q[1] >= l[1]; }), q = round[round.length - 1]; if (q) { if (out.indexOf(q) < 0) out.push(q); return; }
      var end = -1; T.forEach(function (q) { if (q[0] > end && q[0] <= l[1] && q[1] >= l[0] && (q[0] >= l[0] || q[1] <= l[1])) { if (out.indexOf(q) < 0) out.push(q); end = q[1]; } }); }); return out;
  }
  function untie(s, a) { var T = tiesOf(s), col = a.what === "col", go = tiesIn(s, a), l = tieTidy(T[col ? "c" : "r"].filter(function (q) { return go.indexOf(q) < 0; })); return go.length ? tiePut(s, col ? T.r : l, col ? l : T.c) : s; }
  function leaves(s, q) { var H = values(s).hc || []; for (var j = 0; j < s.m; j++) if ((j < q[0] || j > q[1]) && H.indexOf(j) < 0) return true; return false; }      // whether a column shows beside a group of them
  function whyFold(s, a) { return a.shut && a.at && a.what === "col" && !leaves(s, a.at) ? SAY.tieAll : ""; }
  function fold(s, a) {
    var T = tiesOf(s), any = false, box = a.box ? boxes0(s, a.box) : null, turn = function (l, col) {
      if (a.what && (a.what === "col") !== col) return l; return l.map(function (q) {
        var on = a.at ? q[0] === a.at[0] && q[1] === a.at[1] : box ? box.some(function (b) { return col ? b.c0 <= q[1] && b.c1 >= q[0] : b.r0 <= q[1] && b.r1 >= q[0]; }) : true, f = !on ? q[2] : a.level ? (q[3] >= a.level ? 1 : 0) : a.shut ? 1 : 0; if (col && f && !leaves(s, q)) f = q[2]; if (f === q[2]) return q; any = true; return [q[0], q[1], f, q[3]]; }); }, r = turn(T.r, false), c = turn(T.c, true);
    return any ? tiePut(s, r, c) : s;
  }
  // lines moved: a group moved whole goes along, lines dropped inside one are its own from then on, those taken out of it leave it. Known here, where the act says which lines were taken hold of
  function tieMoved(s, to, what, a, b, at, P) {
    var T = tiesOf(s), col = what === "col", go = function (q) {
      var x = q[0], y = q[1], i; if (a <= x && b >= y) return [went(P, x), went(P, y), q[2]]; if (a >= x && b <= y && at >= x && at <= y + 1) return [x, y, q[2]];
      if (at > x && at <= y) { var n0 = b < x || a > y ? b - a + 1 : 0; return n0 ? [went(P, x), went(P, y), q[2]] : [Math.min(went(P, a < x ? b + 1 : x), went(P, a)), Math.max(went(P, b > y ? a - 1 : y), went(P, b)), q[2]]; }
      while (x >= a && x <= b) x++; while (y >= a && y <= b) y--; return x > y ? null : [went(P, x), went(P, y), q[2]]; }, l = tieTidy(T[col ? "c" : "r"].map(go).filter(Boolean)), h0 = hit; to = tiePut(to, col ? T.r : l, col ? l : T.c); hit = h0; return to;
  }
  function tieGrown(s, to, at, n) { var h0 = hit, T = tiesOf(s), c = tieTidy(T.c.map(function (q) { return at > q[0] && at <= q[1] ? [q[0], q[1] + n, q[2]] : at <= q[0] ? [q[0] + n, q[1] + n, q[2]] : q; })), r = s.og.r; to = tiePut(to, null, c); hit = h0; return next(to, { og: { r: r, c: to.og && to.og.c } }); }
  function shutRows(s) { var out = [], end = -1; tiesOf(s).r.forEach(function (q) { if (q[2] && q[0] > end) { out.push(q); end = q[1]; } }); return out.length ? out : null; }      // the outermost folded ones
  function shutCols(s) { var o = {}; tiesOf(s).c.forEach(function (q) { if (q[2]) for (var c = q[0]; c <= q[1]; c++) o[c] = 1; }); return o; }
  // the groups round a line, the outermost first (`depth` finds them one by one); and the acts that bring a folded row and column into view
  function tiesAt(s, col, i) { return tiesOf(s)[col ? "c" : "r"].filter(function (q) { return q[0] <= i && q[1] >= i; }); }
  function unfolds(s, r, c) { var l = [], go = function (col, i) { tiesAt(s, col, i).forEach(function (q) { if (q[2]) l.push({ k: "fold", what: col ? "col" : "row", at: [q[0], q[1]], shut: 0 }); }); }; if (s.og) { go(false, r); go(true, c); } return l; }
  // which groups are folded, as the kept sheet names them: rows by place, columns by the numbers they had as it was read (`pages.fold`: a fold in the view keeps this alone)
  function folded(s) { var T = tiesOf(s); return { r: T.r.map(function (q) { return q[2]; }), c: (s.og && s.og.c ? s.og.c : []).map(function (q) { return [q[0].slice(), q[1]]; }) }; }
  var SHUTS = new WeakMap(); AWAY = function (s) { if (!s.og || !s.og.r) return null; var T = tiesOf(s), l = SHUTS.get(T); if (l === undefined) SHUTS.set(T, l = shutRows(s) && shutRows(s).map(function (q) { return [q[0], q[1]]; })); return l; };
  // where lines a to b go one step on (`down`) or back: past a closed group, never into it, and past what is hidden by hand to beyond the next line that shows; -1: nothing stands there
  function stepTo(s, what, a, b, down) {
    var col = what === "col", N = col ? s.m : s.n, T = tiesOf(s)[col ? "c" : "r"].filter(function (q) { return q[2]; }), H = {}, i = down ? b + 1 : a - 1, q, round = function (i) { return T.filter(function (q) { return q[0] <= i && q[1] >= i && !(q[0] <= a && q[1] >= b); })[0]; };
    if (col) (values(s).hc || []).forEach(function (x) { H[x] = 1; }); if (i < 0 || i >= N) return -1; if ((q = round(i))) return down ? q[1] + 1 : q[0];
    while (i >= 0 && i < N && (col ? H[i] : leftOut(s, i) === 2) && !round(i)) i += down ? 1 : -1; if (i < 0 || i >= N) return down ? N : col ? 0 : 1; if ((q = round(i))) return down ? q[1] + 1 : q[0]; return down ? i + 1 : i;
  }
  function tiesLaid(s, from, c1) { var r = from.og && from.og.r ? tiesOf(from).r : [], c = c1 || (from.og && from.og.c) || null; return r.length || (c && c.length) ? next(s, { og: { r: r.length ? { l: r.map(function (q) { return [q[0], q[1], q[2]]; }), g: s.tr.length } : null, c: c && c.length ? c : null } }) : s.og ? next(s, { og: null }) : s; }      // the groups as they stand on one sheet of these rows laid on another; `c1`: those of its columns anew, by their own numbers
  Object.assign(ACTS, { tie: tie, untie: untie, fold: fold });      // here, for a downloaded file carries none of it
  Object.assign(G.PORTAL.cells, { ties: tiesOf, outs: function (s) { var V = values(s); return !!(V.hr && V.hr.length) || !!AWAY(s) || !!(V.fr && V.fl); }, tiesLaid: tiesLaid, stepTo: stepTo, unfolds: unfolds, folded: folded, tiesKept: function (s) { return s.og ? tieKeep(s) : null; } });
  Object.assign(G.PORTAL.cells, { plan: plan, merged: merged, framed: function (s, b) { return boxes0(s, b, 1); }, asTable: asTable, columns: columns, draws: draws, owed: owed, warm: warm, inkOn: inkOn, mixed: mixed });
  // ---- a sheet whose cells are read when they are first asked (step TE2d of the one table engine; the owner, 23 December 2026: "Make data source view the same as edit
  // cell view. Do not create two engines; it should be one"). A file's rows, a handmade sheet's kept words and the rows a view's order lets through stand as a sheet like
  // any other, for the drawing, the choosing, the totals and the acts alike, and nothing is copied as it is made: a column of a band is written out the first time one
  // of its cells is asked, then kept; an act copies the band it writes in, as it always does. In the app alone.
  //   lazy({ n, m, at(slot, r), run(slot, r, many), own, way }) -> a sheet of n rows (row 0 the headings) by m columns, a cell's words from `at` (words alone, as typed; never
  //                    read as a formula), a run of a column's cells below the headings from `run` where the place has a quicker way to them than one by one. `own`: { slot: 1 } the columns that are worked out (nothing is written in them: `set`, `why`); `way`: { slot: 1 } those whose
  //                    figures are written as a file's page writes them (`reads`); `whose`: the source it is of (as `own` of `sheet`: no formula reads it as another)
  //   plus(s, k, at)   the sheet with k more columns at its end, worked out: `at(i, r)` the words of the i-th of them
  //   less(s)          the sheet without the columns that are worked out: what is kept of it. No formula is rewritten: one that reads such a column finds it again
  //                    where it stood, since they are laid at the end again as the sheet is opened
  //   picked(s, rows)  the headings and those rows of it, in that order, as a sheet of its own: what a view's search, filters and sort let through. A formula is its
  //                    result there; its look, format, borders, heights and the merged cells of one row go along, the header's and the bands' style too; what stands across
  //                    rows (a merge, a group, a filter it keeps) does not
  //   laid(s, { order, cw, hide })   a look laid on it (PORTAL.sources.look, by the columns' numbers): their order, widths in inches, those hidden; a width or a hidden column
  //                    of the sheet's own stands where the look says none
  //   isOwn(s, c)      whether column c is worked out
  // Where a list of a band's columns is asked for a column it does not hold yet, that column is made (`reading`); it is a list to every rule there is
  function reading(slots, make1) {
    var P = Object.create(Array.prototype), own = function (o, slot, v) { Object.defineProperty(o, slot, { value: v, writable: true, enumerable: true, configurable: true }); return v; };
    slots.forEach(function (slot) { Object.defineProperty(P, slot, { enumerable: true, configurable: true, get: function () { return own(this, slot, make1(this, slot)); }, set: function (v) { own(this, slot, v); } }); }); return P;
  }
  function bandsOf(n, P, wide) { var out = [], at, c; for (at = 0; at < n; at += BAND) { c = Object.create(P); Object.defineProperty(c, "length", { value: wide, writable: true }); c.from = at; c.many = Math.min(BAND, n - at); out.push({ n: c.many, c: c }); } see(out.length); return out; }
  // a record's rows of words laid in `bands` (`from`: the sheet's row -> the row of words, where empty ones were left out) -> how one of them is read
  function plainly(R, from, n, m, bands) {
    var at = function (slot, r) { var row = from ? (from[r] < 0 ? null : R[from[r]]) : R[r], v = row && slot < row.length ? row[slot] : ""; return words(v); };
    bandsOf(n, reading(places(m), function (c, slot) { var a = new Array(c.many), i, any = false; for (i = 0; i < c.many; i++) if ((a[i] = at(slot, c.from + i)) !== "") any = true; see(c.many); return any ? a : undefined; }), m).forEach(function (b) { bands.push(b); }); return at;
  }
  function lazy(o) {
    var n = whole(o.n, 1, ANY), m = whole(o.m, 1, ANY), P = reading(places(m), function (c, slot) { var a = new Array(c.many), most = C().LIMITS.long, up = c.from ? 0 : 1, l = o.run && c.many > up ? o.run(slot, c.from + up, c.many - up) : null, i, v; for (i = 0; i < c.many; i++) { v = l && i >= up ? l[i - up] : o.at(slot, c.from + i); a[i] = typeof v === "string" && v.length <= most ? v : words(v); } see(c.many); return a; });
    var s = make({ m: m, bands: bandsOf(n, P, m), co: places(m), free: m, cw: noughts(m), rh: {}, ct: counts(m), mg: null, hr: null, tv: null, wr: null, tr: [] }); if (o.own) s.ro = o.own; if (o.tg) s.tg = String(o.tg); if (o.way) s.way = o.way; if (o.nf) { s.wr = {}; Object.keys(o.nf).forEach(function (slot) { var q = TR().nfOf(o.nf[slot]); if (q) s.wr[slot] = { nf: q }; }); if (!Object.keys(s.wr).length) s.wr = null; } if (o.whose) s.own = String(o.whose); if (o.all) s.all = 1;      // (`all`: as in `sheet`)
    SRC.set(s.bands, function (slot, r) { return words(o.at(slot, r)); }); return s;
  }
  function plus(s, k, at) {
    if (!k) return s; var ro = Object.assign({}, s.ro), co = s.co.slice(), i, wide = s.free + k, was = SRC.get(s.bands), old = places(s.free); for (i = 0; i < k; i++) { co.push(s.free + i); ro[s.free + i] = 1; }
    var P = reading(places(wide), function (c, slot) { if (slot < s.free) return c.was[slot]; var a = new Array(c.many), i; for (i = 0; i < c.many; i++) a[i] = words(at(slot - s.free, c.from + i)); see(c.many); return a; });
    var bands = bandsOf0(s, P, wide); see(old.length); var to = next(s, { m: s.m + k, co: co, free: wide, cw: s.cw.concat(noughts(k)), ct: wider(s.ct, k), bands: bands, ro: ro });
    if (was) SRC.set(bands, function (slot, r) { return slot < s.free ? was(slot, r) : words(at(slot - s.free, r)); }); return to;
  }
  // the same bands with a list that reads more: each keeps its counts and its marks
  function bandsOf0(s, P, wide) { return s.bands.map(function (b, k) { var c = Object.create(P); Object.defineProperty(c, "length", { value: wide, writable: true }); c.from = s.at[k]; c.many = b.n; c.was = b.c; return Object.assign({}, b, { c: c }); }); }
  function less(s) {
    if (!s.ro) return s; var c, m = s.m, to = s, own = function (x) { return !!s.ro[x]; }, last1 = function (l) { return l.filter(function (x) { return !own(x); }).concat(l.filter(own)); };
    if (s.ko) {      // looked at in another order: each order lets them go for itself, and no other column moves
      to = settled(s, last1(s.ko)); m -= s.co.filter(own).length; var co = last1(s.co).slice(0, m), ko = last1(s.ko).slice(0, m); c = whereTo(co, s.co); to = next(to, { m: m, co: co, ko: koOf(ko, co), cw: c.map(function (x) { return s.cw[x]; }), tr: has(s) || s.mg ? to.tr.concat([{ look: 1, rows: null, cols: runsTo(whereTo(s.co, last1(s.co))), n: s.n, m: s.m }]) : to.tr }); delete to.ro; return to;
    }
    for (c = m - 1; c >= 0; c--) if (to.ro[to.co[c]]) { m--; if (c < m) { var y = move(to, { what: "col", from: c, to: c, at: m + 1 }); if (y === to) { to = remove(to, { what: "col", from: c, to: c }); } else to = y; } }      // those among the others go to the end first, as a column moved does
    to = next(to, { m: m, co: to.co.slice(0, m), cw: to.cw.slice(0, m) }); delete to.ro; return to;
  }
  // `all` (step OE1): every row of a sheet that takes looks alone in another order (`lineup`), so that the looks put on it are read off it as off the sheet itself: its table's values
  // and which rows a filter leaves out stay with it (a grouping, which holds only where its rows stand together, does not)
  function picked(s, rows, all) {
    s = shown(s); var high = !!s.mg && tall(s), n = rows.length + 1, src = SRC.get(s.bands), kinds1 = s.ct.map(function (x, i) { return i && i < 6 ? x : noughts(x.length); }), rich1 = s.ct.some(function (x) { return x.some(Boolean); }), k = places(s.free);
    var one = function (slot, r) { if (src && !rich1) return src(slot, r); var j = bandOf(s, r), hs1 = s.bands[j].h && s.bands[j].h[slot]; if (src && !(hs1 && hs1.some(Boolean))) return src(slot, r); var a = s.bands[j].c[slot], v = a ? a[r - s.at[j]] : ""; if (typeof v === "string" || typeof v.fm !== "string") return v; var c = at[slot], q = full(s, r, c), y = { t: q.t }; if (v.f !== undefined) y.f = v.f; if (v.nf !== undefined) y.nf = v.nf; if (v.bd !== undefined) y.bd = v.bd; if (v.r) y.r = v.r; return kept(y); }, at = {};
    s.co.forEach(function (slot, c) { at[slot] = c; });
    var P = reading(k, function (c, slot) { if (at[slot] === undefined) return undefined; var a = new Array(c.many), i, r; for (i = 0; i < c.many; i++) { r = c.from + i; a[i] = part(slot, r ? rows[r - 1] : 0); } see(c.many); return a; });
    // a cell merged over rows comes apart where they stand in another order or some are left out (step FF2): each row says what it says (`says1`), without the lines round the merged cell
    var part = !high ? one : function (slot, r) { var w = under(s, r, at[slot]), v; if (!w || w[2] < 2 || (w[0] === r && w[1] === at[slot])) return one(slot, r); w = s.own ? says1(s, r, at[slot]) : null; if (!w) return ""; v = one(slot, w[0]); return typeof v === "string" || v.bd === undefined ? v : kept(Object.assign({}, v, { bd: undefined })); };
    var bands = bandsOf(n, P, s.free), tv = null, rh = {}, mg = null, where = null, hs = Object.keys(s.rh), M = merges(s).filter(function (q) { return q[2] === 1; });
    if (hs.length || M.length) { where = new Map([[0, 0]]); rows.forEach(function (r, i) { where.set(r, i + 1); }); see(rows.length); hs.forEach(function (r) { if (where.has(+r)) rh[where.get(+r)] = s.rh[r]; }); M = M.filter(function (q) { return where.has(q[0]); }).map(function (q) { return [where.get(q[0]), q[1], 1, q[3]]; }).sort(inOrder); if (M.length) mg = { l: M, g: 0 }; }
    var foot = footRow(s) > 0 && rows[rows.length - 1] === s.n - 1;      // the total row stands last: it stays the total row, with its word, its bold and its line (step SV1)
    if (s.tv) { tv = Object.assign({}, s.tv); (all ? ["gb"] : ["fr", "fl", "gb", "fzr"].concat(foot ? [] : "total")).forEach(function (x) { delete tv[x]; }); if (!Object.keys(tv).length) tv = null; }
    var to = make({ m: s.m, bands: bands, co: s.co, free: s.free, cw: s.cw, rh: rh, ct: kinds1, mg: mg, hr: null, tv: tv, wr: s.wr, tr: [] }); if (s.og && s.og.c) to.og = { r: null, c: s.og.c };      // rows in another order are no group; the columns stand as they did (step GR1)
    if (rich1) bands.forEach(function (b) { b.h = []; kinds1[0].forEach(function (x, slot) { var any = kinds1.map(function (y) { return y[slot] ? 1 : 0; }); if (any.some(Boolean)) b.h[slot] = any; }); });      // (a column that holds a look anywhere is said to hold one in every band: only whether it does is asked of a view)
    if (s.own) to.own = s.own; if (s.all) to.all = 1; if (s.said) to.said = s.said; if (s.sums0) to.sums0 = 1; if (s.sums1) to.sums1 = 1; if (s.own && typeof addsUp === "function") addsTo(s, to, rows); if (s.tg) to.tg = s.tg; if (s.low) to.low = s.low; if (s.lead) to.lead = 1; if (s.rd) to.rd = 1; if (s.mv) to.mv = s.mv;
    if (s.ro) to.ro = s.ro; if (s.way) to.way = s.way; if (s.ra) to.ra = s.ra; if (all) { to.lk = s.lk; to.mo = s.mo; to.pkd = 1; outsOf(s, to, rows); }
    var z = footRow(to), B, c, g, f; if (z < 1) return to; B = body(s, 1); if (!all && z - 1 >= B[1] - B[0]) return to;      // its total row adds up the rows that stand here (step OE1); in an order alone they are every one of them
    for (g = open(to), c = 0; c < to.m; c++) if ((f = footOver(s, s.n - 1, c, to.n))) set(g, z, c, typed(z > 1 ? f : /\(1,|\)\//.test(f) ? "" : "0", wears(val(to, z, c)), to));      // no row shows: nothing is added up
    return done(g);
  }
  function outsOf(s, to, rows) {
    var H = s.hr ? through(s, s.hr, hiddenGo).l : null, h = {}; if (H) { H.forEach(function (r) { h[r] = 1; }); to.hr = { l: rows.map(function (r, i) { return h[r] ? i + 1 : 0; }).filter(Boolean), g: 0 }; } if (!s.bands.some(function (b) { return b.x; })) return;
    var x = new Uint8Array(s.n); s.bands.forEach(function (b, k) { if (b.x) x.set(b.x, s.at[k]); }); see(rows.length);
    to.bands.forEach(function (b, k) { var y = new Uint8Array(b.n), any = 0, i, r; for (i = 0; i < b.n; i++) { r = to.at[k] + i; if (r && x[rows[r - 1]]) any = y[i] = 1; } if (any) b.x = y; });
  }
  // the rows of a sheet that takes looks alone put in order by a column to look at them (step OE1; "the screen feel for the user should be the same"): every row under the headings by
  // its place, the total row last; the sheet itself is not touched. The words why not, where its rows cannot be put in order
  // ---- a column of a formula in a sheet that takes looks alone (step OE1; the owner: "In the change mode, the user can only add new columns"; "Formula only"): a column put in is one
  // whose every cell the one formula works out. `s.mk` the columns made or changed since the sheet was opened (by their own numbers: 1 a new one, 2 one the source had), `s.mo` the
  // reader's own columns the source has: { number: { fm: the formula that makes it by the columns' keys ("": made another way), of: [the columns it reads] } }. A formula put in one cell is put down the whole column.
  //   grows(s, a)      null: the act has nothing to do with such a column; "": it is done; else why not, in words
  //   gained(s, a)     the act done;  growing(s): the numbers of `mk`, a row each: { slot, was: the source had it, name, t: the formula of the first row, "" none }
  //   keyed(t, r, z, name) -> { t } | { why }: the formula of row r (0 the headings, z the last row of data) as a column keeps it, no cell in it but columns by `name(c)`:
  //                    {k} this row's value, {k<} the row above's, {k:} the whole column, {k^} from the first row down to this one
  //   unkeyed(t, z, at)  the same as the formula of the first row of a sheet, `at(k)` the column's place there; null where one is gone;  keysOf(t) the columns it reads
  var GROW = { line: "Save the new column first: its formula reads the rows in the order of the data source.", full: "A data source holds up to twelve columns of your own. Remove one first.", only: "This column is worked out by its formula: a value is not typed in it. Change the formula, and every row follows.",
    one: "A formula here reads columns, not one cell: a newer file has another value there. Type the figure itself, or use the whole column.", self: "A formula cannot read its own column.", far: "A formula here reads the columns of this data source. To use another one, join the two by a column they both have.",
    bad: "This formula cannot be read: look at its quotes and brackets.", none: "This formula reads a column that is not there.", table: "Here a column is made: the look of the others is changed in Edit.", fills: "This formula fills several cells; a column needs one answer for each row." };
  function keyed(t, r, z, name) {
    var T = F().lex(t), out = "=", at = 1, i, a, b, w, no = ""; if (!T) return { why: GROW.bad };
    var one = function (x) { return x.r === r && !x.ar ? "" : x.r === r - 1 && !x.ar && r > 0 ? "<" : null; }, put = function (c, how) { var k = name(c); if (k == null) { no = no || GROW.none; return ""; } return "{" + k + how + "}"; };
    for (i = 0; i < T.length && !no; i++) {
      a = T[i]; if (a.k === "far" || a.k === "sheet") return { why: GROW.far }; if (a.k !== "ref") continue; out += t.slice(at, a.a);
      b = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref" ? T[i + 2] : null;
      if (!b) { w = one(a); if (w === null) return { why: GROW.one }; out += put(a.c, w); at = a.b; continue; }
      var lo = a.r <= b.r ? a : b, hi = lo === a ? b : a, c0 = Math.min(a.c, b.c), c1 = Math.max(a.c, b.c), l = [], c;
      w = lo.r <= 1 && hi.r === r && lo.ar && !hi.ar ? "^" : lo.r <= 1 && hi.r >= z && (z > 1 || lo.ar) ? ":" : lo.r === hi.r ? one(lo) : null; if (w === null || (lo.r === hi.r && w !== ":" && w !== "^" && one(hi) !== w)) return { why: GROW.one };
      for (c = c0; c <= c1; c++) l.push(put(c, w)); out += l.join(","); at = b.b; i += 2;
    }
    return no ? { why: no } : { t: out + t.slice(at) };
  }
  var KEYED = /"(?:[^"]|"")*"|\{([^{}<:^]+)([<:^]?)\}/g;
  function unkeyed(t, z, at) {
    var gone = false, o = String(t).replace(KEYED, function (m, k, how) { if (!k) return m; var c = at(k), A = F().colAZ; if (!(c >= 0)) { gone = true; return m; } c = A(c); return how === "<" ? c + "1" : how === ":" ? "$" + c + "$2:$" + c + "$" + (z + 1) : how === "^" ? "$" + c + "$2:" + c + "2" : c + "2"; }); return gone ? null : o;
  }
  function keysOf(t) { var l = []; String(t).replace(KEYED, function (m, k) { if (k && l.indexOf(k) < 0) l.push(k); return m; }); return l; }
  function lastOf(s) { return body(s, 1)[1] - 1; }
  function first1(s, slot) { var c = s.co.indexOf(slot), v = c < 0 || s.n < 2 ? "" : val(s, 1, c); return isFm(v) ? fmSeen(s, v) : ""; }
  function firstFa(s, slot) { var c = s.co.indexOf(slot), v = c < 0 || s.n < 2 ? "" : val(s, 1, c); return isFm(v) && v.fa ? 1 : undefined; }
  function takes(s, slot) { return !!((s.mk && s.mk[slot]) || (s.mo && s.mo[slot] && (s.mo[slot].fm || s.mo[slot].turn))); }
  function turned(s, slot) { var o = Object.assign({}, s.mo); o[slot] = Object.assign({ fm: "", of: [] }, o[slot], { turn: 1 }); return next(s, { mo: o }); }      // a column of one's own made another way is given a formula: it takes one, in its place
  // An empty cell gives no value in a column of one's own, never a nought an average then counts (step OE1c; so the older window gave it): where a formula reckons with a cell of a row itself (+ - * / ^, also within the
  // functions that only round or turn a figure) and that cell is empty, the row has none. What an IF, a sum or any other function makes of an empty cell is theirs. The formula stays as it was written; it is worked out so
  var RECKONS = { ROUND: 1, ROUNDUP: 1, ROUNDDOWN: 1, TRUNC: 1, INT: 1, ABS: 1, SIGN: 1, SQRT: 1, POWER: 1, MOD: 1, CEILING: 1, FLOOR: 1, MROUND: 1 }, GUARDS = new Map();
  // a cell of a kept column of one's own that stands blank, for a formula that reads it: the column's own formula in that row, so the reader is handed the error it has no value for, or an empty cell (step OE1c;
  // `mo[slot].by`: the formula by the columns' own numbers). Its rows as they stand in the source alone: a sheet of them in another order (`pkd`) is only looked at
  var LESS = new WeakMap();
  function whyless(s, r, c) {
    var slot = s.co[c], q = s.mo[slot], L, z = lastOf(s); if (!q || !q.by || s.pkd || (s.mk && s.mk[slot]) || r > z) return null; L = LESS.get(s); if (!L) LESS.set(s, L = {});
    if (L[slot] === undefined) L[slot] = guarded(unkeyed(q.by, z, function (k) { return (s.ko || s.co).indexOf(+k.slice(1)); }) || "") || null; return L[slot] ? { t: "", fm: L[slot], sh: [r - 1, 0], fa: q.fa } : null;
  }
  // a formula by keys said by others (`at(key)`: the other key, null where there is none): "" where one is gone
  function rekeyed(t, at) { var gone = false, o = String(t || "").replace(KEYED, function (m, k, how) { if (!k) return m; k = at(k); if (k == null) gone = true; return "{" + k + how + "}"; }); return gone ? "" : o; }
  function guarded(t) {
    var had = GUARDS.get(t), T, i, a, b, deep = [], shut = 0, refs = [], no = false; if (had !== undefined) return had; T = F().lex(t) || [];
    for (i = 0; i < T.length; i++) {
      a = T[i]; b = T[i - 1]; if (a.k === "op" && a.v === "(") { deep.push(b && b.k === "id" && !RECKONS[String(b.v).toUpperCase()] ? 1 : 0); shut += deep[deep.length - 1]; } else if (a.k === "op" && a.v === ")") shut -= deep.pop() || 0;
      if (shut) continue; if (a.k === "op" && /^([<>=&]|<=|>=|<>)$/.test(a.v)) no = true;
      if (a.k === "ref" && !a.ar && !(T[i + 1] && T[i + 1].v === ":") && !(b && b.v === ":")) { b = t.slice(a.a, a.b) + '=""'; if (refs.indexOf(b) < 0) refs.push(b); }
    }
    a = no || !refs.length ? t : "=IF(" + (refs.length > 1 ? "OR(" + refs.join(",") + ")" : refs[0]) + ',"",' + t.replace(/^\s*=/, "") + ")"; if (GUARDS.size > 500) GUARDS.clear(); GUARDS.set(t, a); return a;
  }
  // the name such a column has until it is given one, from its formula by the columns' keys: [a fixed frame, the columns or the number in it]
  function called(t) {
    var K = "\\{([^{}<:^]+)\\}", m = new RegExp("^=" + K + "([-+*/])(?:" + K + "|\\(?(-?\\d+(?:\\.\\d+)?%?)\\)?)$").exec(t), l;
    if (m) return [{ "+": "$1 plus $2", "-": "$1 minus $2", "*": "$1 times $2", "/": "$1 divided by $2" }[m[2]], { k: m[1] }, m[3] ? { k: m[3] } : { n: m[4] }];
    m = new RegExp("^=" + K + "/SUM\\(\\{([^{}<:^]+):\\}\\)$").exec(t); if (m && m[1] === m[2]) return ["Share of $1", { k: m[1] }]; m = /^=SUM\(\{([^{}<:^]+)\^\}\)$/.exec(t); if (m) return ["Running total of $1", { k: m[1] }];
    l = keysOf(t); return l.length > 1 ? ["From $1 and $2", { k: l[0] }, { k: l[1] }] : l.length ? ["From $1", { k: l[0] }] : ["Calculation"];
  }
  // a column's name nobody else has (`on(name)`: taken), of `most` letters at most, its number among them, cut between two words where it can be
  function freeName(n0, on, most) {
    var cut = function (z) { if (n0.length <= z) return n0; var i = n0.slice(0, z + 1).lastIndexOf(" "); return n0.slice(0, i > z / 2 ? i : z).trim(); }, n = cut(most), k = 1, x; while (on(n)) { x = " " + (++k); n = cut(most - x.length) + x; } return n;
  }
  function grows(s, a) {
    var own = 0, l, c, x, k, p; if (!s.lk) return null;
    if (a.k === "insert" && a.what === "col") { if (s.gn) return s.gn; for (k in s.ro || {}) if (s.co.indexOf(+k) >= 0) own++; return own + whole(a.n == null ? 1 : a.n, 1, ANY) > 12 ? GROW.full : ""; }
    if (a.k === "delete" && a.what === "col") { p = span(s, a); for (c = p[0]; c <= p[1]; c++) if (!s.mk || s.mk[s.co[c]] !== 1) return null; return ""; }
    if (a.k !== "put" && a.k !== "edit") return null; if (a.name) return null; l = a.k === "put" ? [{ r0: a.at[0], c0: a.at[1], c1: a.at[1] }] : boxes0(s, a.box);
    for (k = 0; k < l.length; k++) for (c = l[k].c0; c <= l[k].c1; c++) if (!takes(s, s.co[c])) return null;
    if (a.t == null) return ""; x = l[0]; if (!x.r0) return a.k === "put" ? "" : GROW.only; if (!/^\s*=./.test(a.t)) return GROW.only;
    var slot = s.co[x.c0], q = keyed(F().home(String(a.t).trim()), x.r0, lastOf(s), function (c) { return c < s.m ? "s" + s.co[c] : null; }); if (q.why) return q.why; if (F().wide(F().home(String(a.t).trim()))) { p = calc(s).trial(F().home(String(a.t).trim()), x.r0, x.c0); if (p.box || p.no) return GROW.fills; }      // (step FN2)
    var todo = keysOf(q.t), had = {}; while (todo.length) { k = todo.pop(); if (k === "s" + slot) return GROW.self; if (had[k]) continue; had[k] = 1; k = +k.slice(1); todo = todo.concat(s.mk && s.mk[k] ? (function (t) { return t ? keysOf(keyed(t, 1, lastOf(s), function (c) { return "s" + s.co[c]; }).t || "") : []; })(first1(s, k)) : s.mo && s.mo[k] ? s.mo[k].of.map(function (y) { return "s" + y; }) : []); }
    return "";
  }
  function gained(s, a) {
    var mk = Object.assign({}, s.mk), ro = Object.assign({}, s.ro), nm = Object.assign({}, s.nm), to, i, l, z = lastOf(s), t, b, slot = a.k === "put" && a.at[0] ? s.co[a.at[1]] : a.k === "edit" ? s.co[boxes0(s, a.box)[0].c0] : -1; if (slot >= 0) mk[slot] = mk[slot] || 2; b = next(s, { lk: "", ro: null, mk: mk }); carry1(s, b);
    var free = function (sh, n0, c) { return freeName(n0, function (n) { for (var j = 0; j < sh.m; j++) if (j !== c && String(shows(sh, 0, j)).trim().toLowerCase() === n.toLowerCase()) return true; return false; }, 40); };
    if (a.k === "insert") {
      to = act(b, a); var had = {}; b.co.forEach(function (x) { had[x] = 1; }); l = []; to.co.forEach(function (x, c) { if (!had[x]) { mk[x] = ro[x] = 1; l.push(c); } });
      l.forEach(function (c) { var n = nm[to.co[c]] = free(to, a.word || "New column", c); to = act(to, { k: "put", at: [0, c], t: n }); });      // `word`: that name as the reader reads it; it stands until a formula says more
    } else if (a.k === "delete") { to = act(b, a); Object.keys(mk).forEach(function (x) { if (to.co.indexOf(+x) < 0) { delete mk[x]; delete ro[x]; } }); }
    else {
      l = a.k === "put" ? [{ r0: a.at[0], c0: a.at[1], c1: a.at[1] }] : boxes0(s, a.box); if (!l[0].r0) to = act(b, a);
      else { t = F().shift(F().home(String(a.t).trim()), 1 - l[0].r0, 0); i = keyed(t, 1, z, function (c) { return "s" + s.co[c]; }).t || ""; if (/\{[^{}"]*[:^]\}/.test(i)) t = unkeyed(i, z, function (k) { return s.co.indexOf(+k.slice(1)); }) || t; i = undefined;      // a whole column, and "down to this row", are written with their fixed ends, so that every row reads the same as it is kept
        // every row of it, whatever a filter shows: a filter narrows what is seen and never what the column holds, so it is off for the filling alone and stands again as it stood
        var bare = values(b).fl ? next(b, { tv: Object.assign({}, b.tv) }) : null; if (bare) { delete bare.tv.fl; carry1(b, bare); }
        to = act(bare || b, { k: "edit", box: { r0: 1, r1: z, c0: l[0].c0, c1: l[0].c0 }, t: t }); if (bare) { i = next(to, { tv: b.tv }); carry1(to, i); to = i; i = undefined; }
        // the kept columns that read one changed here (`mo[slot].of`), directly or through another, take their own formulas again, so that they follow it in the sheet as they will once it is kept
        for (var on1 = {}, more1 = !!(s.mo && s.mo[slot]), k1; more1;) { on1[slot] = 1; more1 = false; for (k1 in s.mo) if (!on1[k1] && s.mo[k1].by && s.co.indexOf(+k1) >= 0 && s.mo[k1].of.some(function (y) { return on1[y]; })) {
          on1[k1] = 1; more1 = true; if (mk[k1]) continue; mk[k1] = 2; i = s.co.indexOf(+k1); var by1 = unkeyed(s.mo[k1].by, z, function (y) { return s.co.indexOf(+y.slice(1)); }); if (!by1) continue; var tv1 = to.tv, bare1 = tv1 && tv1.fl ? next(to, { tv: Object.assign({}, tv1) }) : null; if (bare1) { delete bare1.tv.fl; carry1(to, bare1); }
          to = act(bare1 || to, { k: "edit", box: { r0: 1, r1: z, c0: i, c1: i }, t: by1, asis: !s.mo[k1].fa }); if (bare1) { by1 = next(to, { tv: tv1 }); carry1(to, by1); to = by1; } } } i = undefined;
        // a name nobody gave follows the formula (`say`: a frame as the reader reads it)
        if (mk[slot] === 1 && nm[slot] !== undefined && String(shows(to, 0, l[0].c0)) === nm[slot]) {
          i = called(keyed(t, 1, z, function (c) { return "s" + s.co[c]; }).t || ""); var W = i.slice(1).map(function (q) { return q.n || String(shows(to, 0, s.co.indexOf(+q.k.slice(1)))); }); i = (a.say ? a.say(i[0]) : i[0]).replace(/\$([12])/g, function (m, k) { return W[k - 1]; }).replace(/\s+/g, " ").trim(); nm[slot] = free(to, i, l[0].c0); i = undefined;
          to = act(to, { k: "put", at: [0, l[0].c0], t: nm[slot] });
        } }
    }
    for (i in mk) if (mk[i]) break; t = next(to, { lk: s.lk, mk: i === undefined || !Object.keys(mk).length ? null : mk, nm: nm, ro: Object.keys(ro).length ? ro : null }); carry1(to, t); return divSaid(t);
  }
  // (step R-Total-3) the Total row of a sheet whose columns of one's own were just made or changed: one that is a division now has its two totals divided there at once, one that is none any more its own sum or average, so
  // it says in Edit what it says once it is kept; every other total stays as it stands
  function divSaid(s) {
    var z = footRow(s), g = null, hits = [], c, t, two, was, to; if (z < 2) return s;
    for (c = 0; c < s.m; c++) {
      if (!((s.ro && s.ro[s.co[c]]) || (s.mk && s.mk[s.co[c]]))) continue; two = dividedIn(s, c); was = divAt(s, z, c); if (!two && !was) continue; t = String(raw(s, z, c)).trim(); if (two && !was && t && !TR().footOf(t, c, 1, z - 1)) continue;
      to = two ? divSay(two, z - 1) : "=SUBTOTAL(" + (averaged(s, c) ? 1 : 9) + "," + F().addr(1, c) + ":" + F().addr(z - 1, c) + ")"; if (to === t) continue; g = g || open(s); set(g, z, c, typed(to, wears(val(s, z, c)), s)); hits.push({ r0: z, r1: z, c0: c, c1: c });
    }
    if (!g) return s; to = done(g); hit = hits; carry(s, to); return to;
  }
  function carry1(s, to) { thrown(s, to, true); var K = CALC.get(s); if (K) { CALC.delete(s); K.src(source(to)); CALC.set(to, K); } }      // the same cells under another value of the sheet: what was worked out stays worked out
  function growing(s) { return Object.keys(s.mk || {}).map(Number).filter(function (x) { return s.co.indexOf(x) >= 0; }).sort(function (a, b) { return a - b; }).map(function (x) { return { slot: x, was: s.mk[x] === 2, name: String(shows(s, 0, s.co.indexOf(x))).replace(/\s+/g, " ").trim(), t: first1(s, x), fa: firstFa(s, x) }; }); }
  // `gn`: why no column can be made in this very sheet, in words (its rows are not one under the other as its table has them); `gt`: it is that table, shown only for a column to be made (decision 9940):
  // the look of the other columns is not changed there
  function owned(s, mo, gn, gt) { return next(s, { mo: mo, gn: gn === undefined ? s.gn || "" : gn || "", gt: gt === undefined ? s.gt || 0 : gt ? 1 : 0 }); }
  function onMade(s, a) { var l = a.box ? boxes0(s, a.box) : a.what === "col" && a.from != null ? [{ c0: Math.min(a.from, a.to == null ? a.from : a.to), c1: Math.max(a.from, a.to == null ? a.from : a.to) }] : [], c, i; for (i = 0; i < l.length; i++) for (c = l[i].c0; c <= l[i].c1; c++) if (!takes(s, s.co[c])) return false; return l.length > 0; }
  function lineup(s, c, down) {      // `c`: a column, or the levels as a sort takes them ([{ c, down, hand }], step FL2)
    var a = { by: Array.isArray(c) ? c : [{ c: c, down: !!down }], head: 1, look: 1 }, no = s.mk ? GROW.line : whySort(s, a); if (no) return no;
    var B = body(s, 1), rows = [], r; for (r = B[0]; r < B[1]; r++) rows.push(r); rows = ordered(s, rows, a.by); for (r = B[1]; r < s.n; r++) rows.push(r); return rows;
  }
  // ---- the columns an answer of several lies over are one thing in every order of columns (step FN2): it lies from its first cell on, so any other column between them would stand under its figures.
  // `co`: the columns' numbers in the order asked for -> the same with each such run together, where its first stands, in the order it has
  function overCols(s) { return fillsOf(s).length ? lying(s).filter(function (q) { return q[3] > 1; }) : []; }
  function together(s, co) {
    var link = {}, out = [], L = overCols(s), at = {}; if (!L.length) return co; L.forEach(function (q) { for (var c = q[1] + 1; c < q[1] + q[3]; c++) link[c] = 1; }); s.co.forEach(function (slot, c) { at[slot] = c; });
    co.forEach(function (x) { var c = at[x]; if (link[c]) return; do out.push(s.co[c]); while (link[++c]); }); return out;
  }
  // why columns are not moved, put in or taken out: they would leave a part of an answer behind, stand in the middle of one, or take away a column it fills without the formula itself; "" none
  function tornBy(s, a) {
    var p = a.k === "insert" ? null : span(s, a), at = whole(a.at, 0, s.m), k = a.k, q; if (k === "move" && at >= p[0] && at <= p[1] + 1) return "";
    q = overCols(s).filter(function (y) { var c = y[1], z = c + y[3] - 1, on = p && p[0] <= z && p[1] >= c; return k === "delete" ? on && p[0] > c : on ? p[0] > c || p[1] < z : at > c && at <= z; })[0]; return q ? liesSaid(k === "insert" ? SAY.liesPut : k === "delete" ? SAY.lies : SAY.liesMove, q) : "";
  }
  function lookLaid(s, o) {
    o = o || {}; var at = {}, had = {}, cw = o.cw || {}, hide = {}, P, tv = s.tv, n = 0; s.co.forEach(function (slot, c) { at[slot] = c; });
    var co = (o.order || []).filter(function (x) { if (at[x] === undefined || had[x]) return false; had[x] = 1; return true; }); co = co.concat(s.co.filter(function (x) { return !had[x]; }));
    if (co.some(function (x, c) { return x !== s.co[c]; })) co = together(s, co);      // (step FN2) the columns one answer lies over stay beside each other
    var moved = co.some(function (x, c) { return x !== s.co[c]; }); if (moved) P = co.map(function (x, c) { return [at[x], at[x], c - at[x]]; }).sort(inOrder);
    (o.hide || []).forEach(function (x) { if (at[x] !== undefined && !hide[x]) { hide[x] = 1; n++; } }); if (n) { ((tv && tv.hc) || []).forEach(function (x) { hide[x] = 1; }); tv = Object.assign({}, tv, { hc: co.filter(function (x) { return hide[x]; }) }); }
    see(co.length); return next(s, { co: co, ko: koOf(s.ko || s.co, co), cw: co.map(function (x) { return cw[x] > 0 ? inches(cw[x]) : s.cw[at[x]]; }), tv: tv, tr: moved ? trOf(s, null, P, true) : s.tr, mv: moved ? s.mv | 2 : s.mv });
  }
  // (step WB1b) a look laid and taken off again moves no column: where each of the columns `was` (their numbers, in the order the sheet was read in) stands at its own place, its columns count as not moved
  // (`shifts`), so an ordinary Save of a source whose columns the page shows in another order leaves what reads its cells as it is
  function stays(s, was) { return s.mv & 2 && was.every(function (x, c) { return s.co[c] === x; }) ? next(s, { mv: s.mv & 1 }) : s; }
  // ---- what a sheet wears by its columns (step OE1), as values to keep with a record beside its words, so a newer file wears it again: `worns(s, key)` reads it off
  // a sheet (`key(number)` a column's name), `wearing(s, l, slot)` lays it on one (`slot(name)` the column's number, -1: gone), `wornKept(l, has)` is its one cleaner:
  //   { wear: { key: { f?, nf?, bd? } } what a whole column wears;  top, end: the same of its heading and of its last cell where they wear another ({}: nothing);
  //     tb: the table's style, switches, colour by value (`cv`) and filters (`fl`), a column by its name;  high: [the row of headings, every other row] in inches, 0 as they need }
  // each only where there is one, never a row's. A sheet that keeps cells of its own look keeps them beside (`more`)
  var ELSE = { hr: 1, hc: 1, fzc: 1, dv: 1, kd: 1, gb: 1 };      // hidden and held columns are said by the look's own names; what is typed and how rows stand is no look
  function byName(tb, name) { var o = {}; Object.keys(tb).forEach(function (k) { o[k] = k === "cv" || k === "fl" ? tb[k].map(function (r) { var c = name(r.c), f = r.f === undefined || k === "fl" ? undefined : name(r.f), x = Object.assign({}, r, { c: c }); if (r.f !== undefined && k === "cv") { if (f === undefined) delete x.f; else x.f = f; } return c === undefined ? null : x; }).filter(Boolean) : tb[k]; }); return o; }
  function worns(s, key) {
    var o = {}, V = values(s), tb = {}, of = { wear: {}, top: {}, end: {} }, put1 = function (k, c, w) { of[k][key(s.co[c])] = w; };
    for (var c = 0; c < s.m; c++) { var W = wornBy(s, s.co[c]), a = eff("", W), t = eff(val(s, 0, c), W), z = s.lk && s.n > 2 ? eff(val(s, s.n - 1, c), W) : a; if (W !== BARE) put1("wear", c, a); if (!same(t, a)) put1("top", c, t); if (!same(z, a)) put1("end", c, z); }
    Object.keys(of).forEach(function (k) { if (Object.keys(of[k]).length) o[k] = of[k]; }); Object.keys(V).forEach(function (k) { if (!ELSE[k]) tb[k] = V[k]; }); tb = byName(tb, function (c) { return s.co[c] === undefined ? undefined : key(s.co[c]); }); if (Object.keys(tb).length) o.tb = tb; if (s.rh[0] || s.ra) o.high = [s.rh[0] || 0, s.ra || 0]; see(s.m); return o;
  }
  function wearing(s, l, slot, kind) {
    l = l || {}; var at = {}, was = s.lk, src, wr, g, tv, on = function (k) { var x = slot(k); return at[x] === undefined ? undefined : x; }; if (!(l.wear || l.top || l.end || l.tb || l.high)) return s; s.co.forEach(function (x, c) { at[x] = c; }); s = next(s, { lk: was || "-" });
    if (l.high) s = next(s, { rh: l.high[0] ? Object.assign({}, s.rh, { 0: l.high[0] }) : s.rh, ra: l.high[1] || 0 });
    if (l.tb) { tv = byName(l.tb, on); if (s.tv && s.tv.total) tv.total = 1; else delete tv.total; Object.keys(ELSE).forEach(function (k) { if (s.tv && s.tv[k] !== undefined) tv[k] = s.tv[k]; }); if (tv.fl && !tv.fl.length) { delete tv.fl; if (tv.fr === 2) delete tv.fr; } s = next(s, { tv: Object.keys(tv).length ? tv : null }); }
    if (l.wear) { wr = Object.assign({}, s.wr); Object.keys(l.wear).forEach(function (k) { var x = on(k), nf; if (x === undefined) return; nf = wr[x] && wr[x].nf; wr[x] = eff(l.wear[k], BARE); if (nf && !wr[x].nf) wr[x].nf = nf; });      // a look with no form of its own leaves the one the file writes it in (step IN2)
      s = next(s, { wr: Object.keys(wr).length ? wr : null }); }
    if (s.tv && s.tv.fl) s = marked(s); if (l.tb && l.tb.total) s = byTotal(s, 1, s.co.map(function (x) { return kind ? kind(x) : ""; }));      // its sums are worked out from the rows there are now, never kept
    src = SRC.get(s.bands); g = open(s); [["top", 0], ["end", s.n - 1]].forEach(function (q) { Object.keys(l[q[0]] || {}).forEach(function (k) { var x = on(k), v; if (x === undefined || (q[1] === 0 && q[0] === "end")) return; v = val(s, q[1], at[x]); v = clad(v, l[q[0]][k].nf ? l[q[0]][k] : Object.assign({}, l[q[0]][k], { nf: wornBy(s, x).nf }), wornBy(s, x)); if (!same(v, val(s, q[1], at[x]))) set(g, q[1], at[x], v); }); });
    s = done(g); if (src) SRC.set(s.bands, src); return next(s, { lk: was });
  }
  function wornKept(l, has) {
    var o = {}, ks = [], at = {}, tb = l && l.tb, ok = function (k) { return k.length <= 120 && (!has || has(k)); }, num = function (k) { k = String(k); if (!ok(k)) return undefined; if (at["k" + k] === undefined) { at["k" + k] = ks.length; ks.push(k); } return at["k" + k]; };
    ["wear", "top", "end"].forEach(function (n) { var q = l && l[n], x = {}; if (!q || typeof q !== "object") return; Object.keys(q).slice(0, 2000).forEach(function (k) { if (!ok(k) || !q[k] || typeof q[k] !== "object") return; var w = eff(TR().cellOf(Object.assign({}, q[k], { t: "" }), ANYS), BARE); if (n !== "wear" || Object.keys(w).length) x[k] = w; }); if (Object.keys(x).length) o[n] = x; });
    if (tb && typeof tb === "object") { tb = Object.assign({}, tb); ["cv", "fl"].forEach(function (k) { if (!Array.isArray(tb[k])) delete tb[k]; else tb[k] = tb[k].filter(function (r) { return r && typeof r === "object" && r.c != null; }).slice(0, 2000); }); Object.keys(ELSE).forEach(function (k) { delete tb[k]; }); delete tb.cw; delete tb.rh; tb = byName(tb, num); tb = byName(TR().tkeys(tb, {}, ANY, ks.length, ANYS), function (c) { return ks[c]; }); if (Object.keys(tb).length) o.tb = tb; }
    if (l && Array.isArray(l.high)) { var h = [inches(l.high[0]), inches(l.high[1])]; if (h[0] || h[1]) o.high = h; } return o;
  }
  // the same sheet with those columns' figures written as a file's page writes them;  whether two sheets hold the same rows of cells (an act that only sizes, hides or dresses a whole
  // column shares them), and whether column `slot` reads the same in both
  function asFile(s, way) { return next(s, { way: way }); }
  function sameRows(a, b) { return a.bands === b.bands; }
  function sameColumn(a, b, slot) { return a.bands.length === b.bands.length && a.bands.every(function (x, k) { see(1); var y = b.bands[k]; return x === y || (x.n === y.n && x.x === y.x && x.c[slot] === y.c[slot]); }); }
  function isOwn(s, c) { return !!s.ro && !!s.ro[s.co[c]]; }
  Object.assign(G.PORTAL.cells, { rekeyed: rekeyed, waysKnown: waysSaid, powered: powered, freeName: freeName, guarded: guarded, turned: turned, grows: grows, gained: gained, growing: growing, owned: owned, takes: function (s, c) { return !!s.lk && takes(s, s.co[c]); }, keyed: keyed, unkeyed: unkeyed, keysOf: keysOf, looks: looks, worns: worns, wearing: wearing, wornKept: wornKept, lazy: lazy, plus: plus, less: less, picked: picked, lineup: lineup, laid: lookLaid, otherwise: otherwise, keptAs: function (s) { return s.ko || null; }, tornBy: tornBy, stays: stays, isOwn: isOwn, asFile: asFile, namesIn: figured1, aparts: aparts, joins: joins, saysAt: says1, sameRows: sameRows, sameColumn: sameColumn, reads: reads, figured: figured, asFigures: asFigures });
  // ---- choosing and moving as the best spreadsheet program has it (step TE2a of the one table engine; the owner, 23 December 2026: "with
  // the mouse, I should be able to drag and select multiple columns and multiple rows: that smooth flow"). The rules of it, pure, for every
  // screen that shows a sheet (templates/grid.js first); in the app alone, a downloaded file chooses no cell.
  //   jump(s, r, c, dr, dc)   where Ctrl and an arrow lead: the last cell of the run it stands in, else the next that holds something, else the edge -> [r, c]
  //   block(s, r, c)          the table round a cell: grown until an empty row and column stand round it (a box; the cell alone where nothing does)
  //   last(s)                 the last row and the last column that hold anything -> [r, c]
  //   beside(s, box)          the row the column beside the box runs on to, at its left, else at its right (a double click on the fill square)
  //   lines(s, sel, what)     the columns ("col") or rows of a selection as runs [from, to], in order, none twice
  //   says(s, sel)            what is chosen in words: [the app's word, its letters and numbers]
  //   totals(s, box)          the chosen cells added up, a run at a time: { more(cells) -> true when done, sum() -> { cells, count, n, sum, avg, lo, hi, say } };
  //                           a cell two boxes share counts once; a column's figures are kept a band with the very list they were read from
  //   lands(s, a)             the box an act `carry` lays its range on
  //   act { k: "carry", from: box, to: box or [r, c], copy, of }   a range moved, or copied (`copy`), with its formulas, its look and its merged cells: moved, a formula that
  //                           read it reads it where it went (PORTAL.formula.carried); copied, each formula is shifted as the fill handle shifts it, and `to` an
  //                           exact number of times its size is filled whole. `of`: the sheet as it stood when it was copied (none said: this one)
  function stands(s, r, c) { var v = val(s, r, c); return (typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== "") || (!TWIN.has(s) && !!lies(s, r, c)); }
  function jump(s, r, c, dr, dc) {
    var d = dr || dc, len = dr ? s.n : s.m, i = dr ? r : c, on = function (x) { see(1); return dr ? stands(s, x, c) : stands(s, r, x); }, room = function () { return i + d >= 0 && i + d < len; };
    if (!room()) return [r, c];
    if (on(i) && on(i + d)) { i += d; while (room() && on(i + d)) i += d; } else { i += d; while (room() && !on(i)) i += d; }
    return dr ? [i, c] : [r, i];
  }
  function block(s, r, c) {
    var b = { r0: r, r1: r, c0: c, c1: c }, grew = true;
    var any = function (r0, r1, c0, c1) { r0 = Math.max(0, r0); r1 = Math.min(s.n - 1, r1); c0 = Math.max(0, c0); c1 = Math.min(s.m - 1, c1); for (var i = r0; i <= r1; i++) for (var j = c0; j <= c1; j++) { see(1); if (stands(s, i, j)) return true; } return false; };
    while (grew) {
      grew = false;
      while (b.r1 + 1 < s.n && any(b.r1 + 1, b.r1 + 1, b.c0 - 1, b.c1 + 1)) { b.r1++; grew = true; }
      while (b.r0 > 0 && any(b.r0 - 1, b.r0 - 1, b.c0 - 1, b.c1 + 1)) { b.r0--; grew = true; }
      while (b.c1 + 1 < s.m && any(b.r0 - 1, b.r1 + 1, b.c1 + 1, b.c1 + 1)) { b.c1++; grew = true; }
      while (b.c0 > 0 && any(b.r0 - 1, b.r1 + 1, b.c0 - 1, b.c0 - 1)) { b.c0--; grew = true; }
    }
    return b;
  }
  function last(s) {
    s = shown(s); var r = 0, c, k, i, j;
    for (k = s.bands.length - 1; k >= 0 && !r; k--) for (j = 0; j < s.m; j++) { if (!s.bands[k].c[s.co[j]]) continue; for (i = s.at[k] + s.bands[k].n - 1; i > r && i >= s.at[k]; i--) { see(1); if (stands(s, i, j)) { r = i; break; } } }
    for (c = s.m - 1; c > 0; c--) for (k = 0; k < s.bands.length; k++) { if (!s.bands[k].c[s.co[c]]) continue; for (i = s.at[k]; i < s.at[k] + s.bands[k].n; i++) { see(1); if (stands(s, i, c)) return [r, c]; } }
    return [r, 0];
  }
  function beside(s, b) {
    if (b.r1 + 1 >= s.n) return b.r1;      // (step XH1: an empty column between them is passed over)
    var side = function (c, by) { while (c >= 0 && c < s.m && !stands(s, b.r1, c)) c += by; return c < 0 || c >= s.m || !stands(s, b.r1 + 1, c) ? b.r1 : jump(s, b.r1, c, 1, 0)[0]; }, l = side(b.c0 - 1, -1);
    return l > b.r1 ? l : side(b.c1 + 1, 1);
  }
  // ---- a sum in one press (step FN1): where the total of what is chosen goes, as a reader would look for it, and what it takes. Pure: it answers the acts, never does them
  //   summed(s, { box, head? }, fn) -> { why } where there is nothing to add up or something stands in its place, `head`: the first row is the headings (a year there is no figure), else { acts: [act, ...], at: [r, c] the first
  //   total, took: [the cells each one reads] };  `fn` "sum" | "avg" | "count" | "max" | "min"
  // An empty cell in hand takes the figures over it, else those at its left; chosen columns (a run of rows, or whole) get theirs under them, one row
  // beside it; an empty last row or last column of what is chosen is where they go. With a filter on a column's total is a SUBTOTAL: of the rows that show
  var TOTALS = { sum: ["SUM", 9], avg: ["AVERAGE", 1], count: ["COUNT", 2], max: ["MAX", 4], min: ["MIN", 5] };
  function summed(s, q, fn) {
    var T = TOTALS[fn] || TOTALS.sum, K = runs(s), A = F().addr, acts = [], took = [], at = null, why = "", row1 = false, col1 = false, pre = [], heads = q.head || values(s).head ? 1 : 0;
    // On a data source's sheet (`own`, its first row the headings; not one that stands as its file has it, `q.free`) every row under the headings is a row of the data, so a column's
    // total stands in the table's Total row alone (points F346, decisions 10020, 10028): never in a cell of a row of data, whatever is chosen. `tot`: the columns that get theirs
    var tot = s.own && heads && !s.lk && !q.free ? [] : null;
    var fig = function (r, c) { see(1); if (r < heads || c < 0 || !stands(s, r, c)) return false; var q = cell(s, r, c); return !!TR().tfig({ t: q.fm === undefined ? q.t : shows(s, r, c), nf: q.nf }); }, free = function (r, c) { return r >= s.n || c >= s.m || !stands(s, r, c); };
    var said = function (b, over) { var t = A(b.r0, b.c0) + ":" + A(b.r1, b.c1); return K && !over ? "=SUBTOTAL(" + T[1] + "," + t + ")" : "=" + T[0] + "(" + t + ")"; };
    var lay = function (to, b, over) {      // one total, or a run of them down a column, in the empty cells `to`
      if (to.c0 >= s.m) col1 = true; if (tot && !over) { if (!tot.some(function (x) { return x.c === to.c0; })) tot.push({ c: to.c0, like: [b.r1, b.c1] }); return; }
      for (var r = to.r0; r <= to.r1; r++) if (!free(r, to.c0)) { why = SAY.stands; return; } if (to.r1 >= s.n) row1 = true;
      var nf = fn === "count" ? null : cell(s, b.r1, b.c1).nf, box1 = { r0: to.r0, r1: to.r1, c0: to.c0, c1: to.c0 }; acts.push({ k: "edit", box: box1, t: said(b, over) }); if (nf && nf.k !== "date" && !(to.r0 < s.n && to.c0 < s.m && cell(s, to.r0, to.c0).nf)) acts.push({ k: "nf", box: box1, nf: nf });
      took.push(over ? { r0: to.r0, r1: to.r1, c0: b.c0, c1: b.c1 } : b); if (!at) at = [to.r0, to.c0];
    };
    var own = function (r, c, across) { var v = val(s, r, c), L = typeof v !== "string" && typeof v.fm === "string" ? (F().lex(fmSeen(s, v)) || []).filter(function (t) { return t.k === "ref"; }) : []; return L.length > 0 && L.every(function (t) { return across ? t.r === r : t.c === c && t.r < r; }); };      // a total of its own row, or of the column over it
    // the Total row with the columns' totals in it: the one that stands (`footRow`), else put on right under the last row that holds something, as Table style's Total is (`totalled`:
    // a row put in where the data ends at the sheet's foot, empty rows under it let go); a last row that holds nothing but sums of the rows over it is that row (a source kept so
    // before). Each total adds up its whole column, every row of the data, and with a filter on the rows that show: a figure typed later into any of them is counted
    var footAll = function () {
      var z = footRow(s), z0, zt, n0 = acts.length;
      if (z > 0) { zt = z; z0 = z - 1; } else if (footWhole(s, zt = last(s)[0])) { z0 = zt - 1; if (zt < s.n - 1) pre.push({ k: "delete", what: "row", from: zt + 1, to: s.n - 1 }); pre.push({ k: "set", v: { total: 1 } }); }
      else { z0 = last(s)[0]; zt = z0 + 1; if (z0 === s.n - 1) pre.push({ k: "insert", what: "row", at: s.n }); else if (z0 < s.n - 2) pre.push({ k: "delete", what: "row", from: z0 + 2, to: s.n - 1 }); pre.push({ k: "set", v: { total: 1 } }); }
      if (z0 < heads) { why = SAY.noFigures; pre = []; return; }
      tot.forEach(function (x) {
        if (why) return; var j = x.c, rng = A(heads, j) + ":" + A(z0, j), nf = fn === "count" || !x.like || x.like[1] >= s.m ? null : cell(s, x.like[0], x.like[1]).nf, box1 = { r0: zt, r1: zt, c0: j, c1: j };
        if (zt < s.n && j < s.m && stands(s, zt, j)) { if (!own(zt, j)) why = SAY.stands; else if (!at) at = [zt, j]; return; }
        acts.push(Object.assign({ k: "put", at: [zt, j], t: K ? "=SUBTOTAL(" + T[1] + "," + rng + ")" : "=" + T[0] + "(" + rng + ")" }, j < s.m && isOwn(s, j) ? { own: 1 } : {}));
        if (nf && nf.k !== "date" && !(zt < s.n && j < s.m && cell(s, zt, j).nf)) acts.push({ k: "nf", box: box1, nf: nf }); took.push({ r0: heads, r1: z0, c0: j, c1: j }); if (!at) at = [zt, j];
      });
      if (!why && acts.length === n0 && !pre.length) why = SAY.summed;
    };
    var ends = function () {
      if (tot && tot.length && !why) footAll(); if (why || !(acts.length + pre.length)) return { why: why || SAY.noFigures };
      if (col1) acts.unshift({ k: "insert", what: "col", at: s.m, n: 1 }); if (row1) acts.unshift({ k: "insert", what: "row", at: s.n, n: 1 }); return { acts: pre.concat(acts), at: at, took: took };
    };
    var bs = boxesOf(s, q.box), b0 = bs[0], one = bs.length === 1 && (b0.r0 === b0.r1 && b0.c0 === b0.c1 || (s.mg && !!merged(s, b0.r0, b0.c0) && same(merged(s, b0.r0, b0.c0), [b0.r0, b0.c0, b0.r1 - b0.r0 + 1, b0.c1 - b0.c0 + 1])));
    if (one) {
      var r = b0.r0, c = b0.c0, u = r - 1, l = c - 1; if (!free(r, c)) return { why: SAY.inHand };
      if (tot && r > heads && (r === footRow(s) || r > last(s)[0])) { for (u = r - 1; u >= heads && u > r - 5000 && !fig(u, c); ) u--; if (u >= heads && u > r - 5000) { tot.push({ c: c, like: [u, c] }); return ends(); } u = r - 1; }      // in the Total row, or the empty last row: its column's total is meant
      while (fig(u, c)) u--; while (fig(r, l)) l--;
      var over = r - 1 - u, left = c - 1 - l; if (!over && !left) return { why: SAY.noFigures };
      if (left && (!over || (over === 1 && left > 1) || own(r - 1, c, true))) lay({ r0: r, r1: r, c0: c }, { r0: r, r1: r, c0: l + 1, c1: c - 1 }, true); else lay({ r0: r, r1: r, c0: c }, { r0: u + 1, r1: r - 1, c0: c, c1: c });
      return ends();
    }
    bs.forEach(function (b) {
      if (why) return; var cols = b.r0 === 0 && b.r1 === s.n - 1 && s.n > 1, rows = b.c0 === 0 && b.c1 === s.m - 1 && s.m > 1, r1 = b.r1, c1 = b.c1, i, j, a, z;
      var bareRow = function (r) { for (var c = b.c0; c <= b.c1; c++) { see(1); if (stands(s, r, c)) return false; } return true; }, bareCol = function (c) { for (var r = b.r0; r <= r1; r++) { see(1); if (stands(s, r, c)) return false; } return true; };
      if (cols) while (r1 > 0 && bareRow(r1)) r1--; if (rows) while (c1 > 0 && bareCol(c1)) c1--;
      var foot = !cols && r1 > b.r0 && bareRow(r1), edge = !rows && c1 > b.c0 && bareCol(c1), tr = foot ? r1 : r1 + 1, tc = edge ? c1 : c1 + 1, side = b.r0 === tr - 1 || edge || (rows && !cols), down = b.r0 !== tr - 1 && !(rows && !cols), top = -1, low = -1;
      if (side) for (i = b.r0; i < tr; i++) {      // beside each run of rows that hold figures
        for (j = b.c0; j < tc && !fig(i, j); ) j++; if (j >= tc) continue; for (a = i; i + 1 < tr && fig(i + 1, j); ) i++;
        lay({ r0: a, r1: i, c0: tc }, { r0: a, r1: a, c0: j, c1: tc - 1 }, true); if (top < 0) top = a; low = i;
      }
      if (down) for (j = b.c0; j < tc + (edge && top >= 0 ? 1 : 0); j++) {      // under each column that holds figures
        if (edge && j === tc) { a = top; z = low; } else { for (a = b.r0; a < tr && !fig(a, j); ) a++; if (a >= tr) continue; for (z = tr - 1; !fig(z, j); ) z--; }
        if (own(z, j)) { why = SAY.summed; return; } lay({ r0: tr, r1: tr, c0: j }, { r0: a, r1: z, c0: j, c1: j });
      }
    });
    return ends();
  }
  // the total row put on a sheet whose first row is its headings (step SV1): right under the last row that holds something, the sum of every column of figures in it at once,
  // the average under one that is averaged (`kind(c)` "sum" | "avg" | anything else: none). Pure: the acts, in their order, never done here; with a filter on, of the rows that show
  // `shown`: always of the rows that show, whichever is put on first, the total or a filter (a sheet of looks, step OE1)
  // `divs`: which of its columns are a division, by their places, where a sheet of looks has said so already (step R-Total-3)
  function totalled(s, kind, shown, divs) {
    if (s.lk) { var dv = s.co.map(function (x, c) { return dividedIn(s, c); }), on = { k: "set", v: { total: 1 }, sums: s.co.map(function (x, c) { return kind(c); }) }; if (dv.some(Boolean)) on.divs = dv; return [on]; }      // where looks are all it takes its switch says it all (step OE1)
    var z = last(s)[0], l = [], c, a, T, two, K = runs(s), A = F().addr, q, there = footWhole(s, z);      // (`there`: a source kept with a row of sums under its rows, decision 10029: that row is the Total row, the empty rows under it let go)
    if (there) { if (z < s.n - 1) l.push({ k: "delete", what: "row", from: z + 1, to: s.n - 1 }); z--; } else if (z === s.n - 1) l.push({ k: "insert", what: "row", at: s.n }); else if (z < s.n - 2) l.push({ k: "delete", what: "row", from: z + 2, to: s.n - 1 });
    l.push({ k: "set", v: { total: 1 } }); if (z < 1) return l;
    for (c = 0; c < s.m; c++) { q = kind(c); T = TOTALS[q]; if (!T || (q !== "sum" && q !== "avg") || (there && stands(s, z + 1, c) && !(q === "sum" && addText(String(raw(s, z + 1, c)), z + 1, c) === "sum" && String(raw(s, z + 1, c)).replace(/\$/g, "").toUpperCase().indexOf(A(1, c) + ":" + A(z, c)) < 0))) continue; a = A(1, c) + ":" + A(z, c);      // (one written before more rows came takes them in, step R-Twice)
      l.push(Object.assign({ k: "put", at: [z + 1, c], t: q === "avg" && (two = divs ? divs[c] : dividedIn(s, c)) ? divSay(two, z) : K || shown ? "=SUBTOTAL(" + T[1] + "," + a + ")" : "=" + T[0] + "(" + a + ")" }, isOwn(s, c) ? { own: 1 } : {})); }
    return l;
  }
  // (step R-Twice) the Total row's own formula of a column as another program has to read it: a row it passes by is named by nothing there, so the rows it adds up are said run by run; "" as it stands, null as its figure
  // (more runs than such a formula takes)
  function footText(s, c) {
    var z = footRow(s), A = z > 0 ? addsUp(s) : ADDNO, t, m, a, L = [], from = 1, two = z > 1 ? divAt(s, z, c) : null, B1, r1, bare1 = false;
    if (two) {      // (step R-Total-3) a division passes by the rows that have no figure of its own: where there is one, both sums are asked of the rows in which its column holds a figure
      for (r1 = 1; r1 < z && !bare1; r1++) bare1 = A.has(r1) || !divHeld(s, two, r1); if (!bare1) return ""; a = function (x) { return F().addr(1, x) + ":" + F().addr(z - 1, x); };
      B1 = "," + a(c) + ",\">-999999999999999\")"; return "=" + (two.n !== 1 ? F().numSay(two.n) + "*" : "") + "SUMIFS(" + a(two.a) + B1 + "/SUMIFS(" + a(two.b) + B1 + (two.m !== 1 ? "/" + F().numSay(two.m) : "");
    } if (!A.rows.length || !(t = footOver(s, z, c, s.n))) return ""; m = /^=SUBTOTAL\((\d+),/.exec(t); a = F().colAZ(c); A.rows.concat([z]).forEach(function (r) { if (r > from) L.push(a + (from + 1) + ":" + a + r); from = r + 1; }); if (!L.length || L.length > 30) return null;
    t = String(raw(s, z, c)).trim(); return /^=\s*SUBTOTAL/i.test(t) ? "=SUBTOTAL(" + m[1] + "," + L.join(",") + ")" : "=" + /^=\s*([A-Z]+)/i.exec(t)[1].toUpperCase() + "(" + L.join(",") + ")";
  }
  // the rows named (`addsUp(s).held`) made right by one press (F498): each total leaves its row of the data, which stays, and stands in the table's one Total row, put on where there is none (`totalled`); a row that holds sums alone
  // stays where it is and is counted no more. -> the sheet as it is then. Never done unasked
  function addsDone(s, kind) {
    var S = addSums(s), H = addsUp(s).held, cols = {}, to = s, z; H.forEach(function (r) { if (addAlone(s, r, S[r])) return; S[r].forEach(function (c) { cols[c] = 1; to = act(to, { k: "put", at: [r, c], t: "" }); }); });
    if (Object.keys(cols).length) { if (footRow(to) < 0) totalled(to, kind).forEach(function (a) { to = act(to, a); }); z = footRow(to); Object.keys(cols).forEach(function (c) { c = +c; if (z > 1 && !stands(to, z, c)) to = act(to, { k: "put", at: [z, c], t: (runs(to) ? "=SUBTOTAL(9," : "=SUM(") + F().addr(1, c) + ":" + F().addr(z - 1, c) + ")" }); }); }
    if (to === s) to = next(s, {}); to.sums0 = to.sums1 = 0; return to;
  }
  // whether the last row of a sheet kept before step SV1 is its total: the switch was a look alone then, and the row under it may be a row of the data. It is one only where nothing stands in it but
  // the word for it, or a formula in it adds up, averages or counts the rows over it; a row that holds a figure, or a name with no such formula, is data, and stays it
  // whether the last row holds nothing but sums of the rows over it and the word for it (the word alone too, as a file's own Total row comes in): a total row whatever the switch
  // says, never a row of the data (decisions 10028, 10029)
  function footOnly(s, z) {      // (`z`: the last row that holds something, where empty rows stand under it)
    var c, t, any = false; if (z == null) z = s.n - 1; if (z < 2 || z >= s.n || values(s).total) return false;
    for (c = 0; c < s.m; c++) {
      t = String(raw(s, z, c)).trim(); see(1); if (!t) continue; any = true; if (t.charAt(0) !== "=") { if (!/^((grand|sub)[\s-]?)?(totals?|totaux|totales|sum|somme|suma)\s*:?$/i.test(t)) return false; continue; }
      if (!/^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(/i.test(t) || !(t.match(/\$?[A-Z]{1,3}\$?\d+/gi) || [""]).every(function (x) { x = +(/\d+$/.exec(x) || [0])[0]; return x > 0 && x <= z; })) return false;
    }
    return any;
  }
  // whether that row is the table's own Total row: none of its sums begins under the first row of the data (step R-Twice), for then it is the last group's, stays where it is, and the Total row stands under it
  function footWhole(s, z) { for (var c = 0, t; z > 1 && c < s.m; c++) { t = String(raw(s, z, c)); if (addText(t, z, c) === "sum" && !/^[^A-Z]*[A-Z]+\s*\((?:\s*\d+\s*,)?\s*\$?[A-Z]+\$?[12]\b/i.test(t)) return false; } return footOnly(s, z); }
  function sumRow(s) { return s.own && footOnly(s) ? s.n - 1 : -1; }      // the place of such a row in a data source's sheet, whose totals say how they are made (step R-Total-2); -1: none
  function foots(s) {
    var z = s.n - 1, c, t, some = false, sums = false; if (z < 1) return false;
    for (c = 0; c < s.m; c++) {
      t = String(raw(s, z, c)).trim(); see(1); if (!t) continue; if (t.charAt(0) === "=") { some = true; if (/^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(/i.test(t) && (t.match(/\$?[A-Z]{1,3}\$?\d+/gi) || [""]).every(function (x) { x = +(/\d+$/.exec(x) || [0])[0]; return x > 0 && x <= z; })) sums = true; continue; }
      if (TR().tnum(t)) return false; if (!/^((grand|sub)[\s-]?)?(totals?|totaux|totales|sum|somme|suma)\s*:?$/i.test(t)) some = true;
    }
    return sums || !some;
  }
  // ---- what kind of thing is chosen (step PV2: the panel opens the card that fits), by what is counted already and the cell in hand alone, never a walk
  //   kind(s, { sel, box, cur, n, head? }) -> "cols" | "rows" | "all" | "figures" | "days" | "words" | "sum" (one empty cell right under or beside a figure: a total goes
  //   there, as `summed` finds) | "empty" | "" while it is not counted;  `n` what `totals` says of the choice ({ count, n }), null until then;  `head`: the first row is the headings
  function kind(s, q) {
    var by = [].concat(q.sel).map(function (x) { return x.by; }), bs = boxesOf(s, q.box), b = bs[0], n = q.n, h = q.head || values(s).head ? 1 : 0, M;
    if (by[0] !== "cells" && by.every(function (x) { return x === by[0]; })) return by[0]; if (!n) return "";
    var at = function (r, c) { see(1); var q = cell(s, r, c); return { t: q.fm === undefined ? q.t : shows(s, r, c), nf: q.nf }; }, fig = function (r, c) { return r >= h && c >= 0 && !!TR().tfig(at(r, c)); }, day = function (r, c) { var x = at(r, c); return r >= h && !!TR().tdate(x.t) && !(x.nf && x.nf.k === "text"); };
    if (!n.count) { M = merged(s, b.r0, b.c0); return bs.length === 1 && ((b.r0 === b.r1 && b.c0 === b.c1) || (M && same(M, [b.r0, b.c0, b.r1 - b.r0 + 1, b.c1 - b.c0 + 1]))) && (fig(b.r0 - 1, b.c0) || fig(b.r0, b.c0 - 1)) ? "sum" : "empty"; }
    if (h && bs.every(function (x) { return x.r1 === 0; })) return "words"; if (n.n * 2 >= n.count) return "figures";
    return day(q.cur[0], q.cur[1]) || day(b.r1, b.c1) ? "days" : "words";
  }
  function lines(s, sel, what) {
    var a = what === "col" ? "c0" : "r0", z = what === "col" ? "c1" : "r1", out = [];
    [].concat(box(s, sel)).map(function (b) { return [b[a], b[z]]; }).sort(inOrder).forEach(function (p) { var e = out[out.length - 1]; if (e && p[0] <= e[1] + 1) e[1] = Math.max(e[1], p[1]); else out.push(p); });
    return out;
  }
  function says(s, sel) {
    var A = F().colAZ, one = function (x) {
      var b = box(s, x), a = A(b.c0) + (b.r0 + 1), z = A(b.c1) + (b.r1 + 1);
      return x.by === "all" ? ["The whole sheet", ""] : x.by === "cols" ? (b.c0 === b.c1 ? ["Column", A(b.c0)] : ["Columns", A(b.c0) + "\u2013" + A(b.c1)])
        : x.by === "rows" ? (b.r0 === b.r1 ? ["Row", String(b.r0 + 1)] : ["Rows", (b.r0 + 1) + "\u2013" + (b.r1 + 1)]) : a === z ? ["Cell", a] : ["Cells", a + ":" + z];
    };
    if (!Array.isArray(sel)) return one(sel); if (sel.length === 1) return one(sel[0]);
    var l = sel.map(one), k = l.every(function (x) { return /^Col/.test(x[0]); }) ? "Columns" : l.every(function (x) { return /^Row/.test(x[0]); }) ? "Rows" : l.every(function (x) { return x[0] === "Cell"; }) ? "Cells" : "Ranges";
    return [k, l.slice(0, 4).map(function (x) { return x[1]; }).join(", ") + (l.length > 4 ? ", \u2026" : "")];
  }
  // boxes that share no cell, the same cells in all
  function apart(l) {
    var out = [];
    l.forEach(function (x) {
      var left = [x];
      out.forEach(function (y) {
        var to = [], put = function (r0, r1, c0, c1) { if (r0 <= r1 && c0 <= c1) to.push({ r0: r0, r1: r1, c0: c0, c1: c1 }); };
        left.forEach(function (p) {
          if (p.r1 < y.r0 || p.r0 > y.r1 || p.c1 < y.c0 || p.c0 > y.c1) { to.push(p); return; }
          var a = Math.max(p.r0, y.r0), z = Math.min(p.r1, y.r1);
          put(p.r0, y.r0 - 1, p.c0, p.c1); put(y.r1 + 1, p.r1, p.c0, p.c1); put(a, z, p.c0, y.c0 - 1); put(a, z, y.c1 + 1, p.c1);
        });
        left = to;
      });
      out = out.concat(left);
    });
    return out;
  }
  var SUMS = new WeakMap();
  function sum0() { return { by: {}, w: 0, n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0, like: null, mix: false }; }
  function adds(a, x) { var K = G.PORTAL.exact; return K ? K.add(a, x) : a + x; }
  function unlike(a, b) { var p = a.nf || BARE, q = b.nf || BARE; return a.x.pre !== b.x.pre || a.x.suf !== b.x.suf || TR().isPer(a.x, a.nf) !== TR().isPer(b.x, b.nf) || p.k !== q.k || p.cur !== q.cur || p.pre !== q.pre || p.suf !== q.suf; }
  // cells that say a figure with its unit ("2 days"), gathered by the unit (step SV1, F138): whether they are counted is the reader's one rule (PORTAL.ingest.units), asked once all of them are known
  function united(by, c) {
    var U = (G.PORTAL.ingest || {}).units, u, x, e; if (!U || typeof c.t !== "string" || (c.nf && c.nf.k === "text")) return; u = U.at(c.t); if (!u || u === "?") return; x = TR().tnum(U.bare(c.t)); if (!x) return;
    e = by[u] || (by[u] = { n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0 }); e.n++; e.tot = adds(e.tot, x.v); e.lo = Math.min(e.lo, x.v); e.hi = Math.max(e.hi, x.v); e.d = Math.max(e.d, x.d);
  }
  function meet(by, more) { Object.keys(more || {}).forEach(function (u) { var y = more[u], e = by[u] || (by[u] = { n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0 }); e.n += y.n; e.tot = adds(e.tot, y.tot); e.lo = Math.min(e.lo, y.lo); e.hi = Math.max(e.hi, y.hi); e.d = Math.max(e.d, y.d); }); }
  function agreed(by, w, n) { var U = (G.PORTAL.ingest || {}).units, m = {}, k; Object.keys(by).forEach(function (u) { m[u] = by[u].n; }); k = U ? U.one(m, w, n) : ""; return k ? by[k] : null; }
  WORKS.sum = function (each) {
    var S = sum0(); each(function (c) {
      if (c.t === "") return; S.w++; if (c.nf && c.nf.k === "date") return; var x = TR().tfig(c), nf = c.nf; if (!x) { united(S.by, c); return; }
      if (nf && nf.h && x.pct && nf.k !== "pct") { x.v = TR().hundred(x.v); x.pct = false; }      // a format of a table made before step TE1d: the figure its cell shows
      S.n++; S.tot = adds(S.tot, x.v); if (x.v < S.lo) S.lo = x.v; if (x.v > S.hi) S.hi = x.v; var d = nf && nf.d != null ? nf.d + (nf.k === "pct" ? 2 : 0) : x.d + (x.pct ? 2 : 0); if (d > S.d) S.d = d;      // the decimals of the figure itself: 12.5% is 0.125
      if (!S.like) S.like = { x: x, nf: c.nf || null }; else if (!S.mix && (x.pre || x.suf || x.pct || c.nf || S.like.x.pre || S.like.x.suf || S.like.x.pct || S.like.nf) && unlike(S.like, { x: x, nf: c.nf })) S.mix = true;
    }); return S;
  };
  // (step R-Twice) the boxes without the rows that add up those over them, as the Total row is no figure beside the ones it adds up; a box that holds such rows alone keeps them
  function addsCut(s, L) {
    var A = addsUp(s), out = []; L.forEach(function (b) { var from = b.r0, part = [], r; if (b.r0 === b.r1) { out.push(b); return; } A.rows.forEach(function (x) { if (x < b.r0 || x > b.r1) return; if (x > from) part.push({ r0: from, r1: x - 1, c0: b.c0, c1: b.c1 }); from = x + 1; }); if (from <= b.r1) part.push({ r0: from, r1: b.r1, c0: b.c0, c1: b.c1 }); out = out.concat(part.length ? part : [b]); }); return out;
  }
  function totals(s, bx) {
    // (step TE2c: while a filter is on, of the rows that show alone: `parts1` a box's rows, a piece a band, [band, from, to, book, rows])
    var foot = footRow(s), K = runs(s), Bd = body(s), L = apart((Array.isArray(bx) ? bx : [bx]).map(function (b) { b = boxOf(s, b); return foot > b.r0 && b.r1 >= foot ? { r0: b.r0, r1: foot - 1, c0: b.c0, c1: b.c1 } : b; })),      // the total row of a data source is no figure beside the ones it adds up (step SV1)
      Z = addsUp(s).rows.length ? L = addsCut(s, L) : null, T = sum0(), i = 0, j = 0, c = L.length ? L[0].c0 : 0, cells = L.reduce(function (n, b) { return n + (K ? K.many(b.r0, b.r1) : b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1); }, 0), PS = [];
    function parts1(b) {
      var out = [], run = function (a, z) { for (var k = bandOf(s, a); a <= z; k++) { var e = Math.min(z, s.at[k] + s.bands[k].n - 1); out.push([k, a - s.at[k], e - s.at[k], SUMS]); a = e + 1; } }, at = function (r) { var lo = 0, hi = K.rows.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (K.rows[mid] < r) lo = mid + 1; else hi = mid; } return lo; };
      if (!K) { run(b.r0, b.r1); return out; }
      if (b.r0 < Bd[0]) run(b.r0, Math.min(b.r1, Bd[0] - 1)); var lo = at(b.r0), hi = at(b.r1 + 1) - 1;
      pieces(s, K.rows).forEach(function (p) { var a = Math.max(lo, p[1]), z = Math.min(hi, p[2]); if (a <= z) out.push([p[0], a, z, CUTS.get(K.rows).sums, K.rows]); });
      if (b.r1 >= Bd[1]) run(Math.max(b.r0, Bd[1]), b.r1); return out;
    }
    function more(most) {
      for (var did = 0; i < L.length;) {
        var b = L[i], ps = PS[i] || (PS[i] = parts1(b)); if (!ps.length) { i++; j = 0; if (i < L.length) c = L[i].c0; continue; }      // a filter leaves no row of this box showing (a table on a page keeps what was chosen, step TE4a): nothing to add up
        var p = ps[j], k = p[0], arr = s.bands[k].c[s.co[c]], had = arr && p[3].get(arr), y = inBand(s, k, c, p[1], p[2], "sum", p[3], p[4]); did += arr && (!had || p[3].get(arr) !== had) ? p[2] - p[1] + 1 : 1;
        if (y) { meet(T.by, y.by); T.w += y.w; T.n += y.n; T.tot = adds(T.tot, y.tot); T.lo = Math.min(T.lo, y.lo); T.hi = Math.max(T.hi, y.hi); T.d = Math.max(T.d, y.d); if (!T.like) T.like = y.like; else if (y.like && unlike(T.like, y.like)) T.mix = true; T.mix = T.mix || y.mix; }
        if (++j >= ps.length) { j = 0; c++; if (c > b.c1) { i++; if (i < L.length) c = L[i].c0; } }
        if (did >= most) return i >= L.length;
      }
      return true;
    }
    // written as the figures are written (their sign, their format where they all have the one), their thousands apart, plain ones with no more
    // decimals than they need; an average with two decimals more at most
    function sum() {
      var o, e = s.own ? agreed(T.by, T.w, T.n) : null; if (e) { T = Object.assign({}, T, { by: {}, n: T.n + e.n, tot: adds(T.tot, e.tot), lo: Math.min(T.lo, e.lo), hi: Math.max(T.hi, e.hi), d: Math.max(T.d, e.d), like: T.like || { x: {}, nf: null } }); }
      o = { cells: cells, count: T.w, n: T.n }; if (!T.n) return o;
      var x = T.mix ? {} : T.like.x, nf = T.mix || !T.like.nf || T.like.nf.k === "date" ? null : T.like.nf, trim = function (v) { return parseFloat(v.toPrecision(15)); }, two = (nf ? nf.k === "pct" : x.pct) ? 2 : 0;      // written in per cent, a figure shows two decimals fewer
      var say = function (v, d) { if ((!nf || (nf.d == null && nf.k !== "cur")) && !x.pre && !x.suf) while (d > two && +v.toFixed(d - 1) === +v.toFixed(d)) d--; d = Math.max(0, d - two); var y = { v: v, d: d, pre: x.pre || "", suf: x.suf || "", pct: !!x.pct, grp: true }; return TR().tfmt(y, nf ? Object.assign({}, nf, { d: /^(short|sci|acc)$/.test(nf.k) ? nf.d : d }) : null); };
      o.sum = trim(T.tot); o.avg = trim(T.tot / T.n); o.lo = T.lo; o.hi = T.hi;
      var a = 0, top = Math.min(6 + two, T.d + 2), p = Math.pow(10, top), r1 = Math.round(Math.abs(o.avg) * p); while (top - a > T.d && r1 % 10 === 0) { r1 /= 10; a++; }
      o.say = { sum: say(o.sum, T.d), avg: say(o.avg, top - a), lo: say(o.lo, T.d), hi: say(o.hi, T.d) }; return o;
    }
    return { more: more, sum: sum };
  }
  // ---- what the chosen cells wear now (step TE3: the panel lights what they all wear, and nothing where they differ), read by the bands' counts: a
  // column of a band where no cell says its own is one answer, its column's. `worn(s, box)` -> { more(cells) -> true when done, now() -> { "f.b": true,
  // "f.fill": "brand", "nf.k": "num", "bd.t": a line, 0 or "" ... } }: a name not there where the cells differ, "" where none has it (`f.b`, `f.fw`
  // with their style's bold); what a merged cell covers is not asked, nor a row a filter leaves out (step TE2c: what is done is done to those that show). `percent(s, c)`: whether that column's figures are written in per cent
  var WORN = { f: ["font", "pt", "i", "u", "s", "c", "hl", "case", "al", "an", "lh", "fill", "fill2", "dir", "list", "wrap", "ind"], nf: ["k", "d", "p", "ng", "cur", "th", "pre", "suf"], bd: ["t", "r", "b", "l"] };
  function worn(s, bx) {
    var L = apart((Array.isArray(bx) ? bx : [bx]).map(function (b) { return boxOf(s, b); })), V = values(s), S = styleOf(V), M = merges(s), K = runs(s), W = null, had = [], i = 0, c = L.length ? L[0].c0 : 0, r = L.length ? L[0].r0 : 0;
    var bold = function (r, c, role) { return !!(S[partOf(s, V, r, c, role, [0, s.m - 1])] || {}).b; };
    function take(w, bold) {
      if (W && had[0] === w.f && had[1] === w.nf && had[2] === w.bd && had[3] === bold) return; had = [w.f, w.nf, w.bd, bold];
      var f = w.f || BARE, fw = f.fw || (f.b === 1 ? 700 : f.b === 0 ? 400 : bold ? 600 : 400), o = { "f.b": fw >= 600, "f.fw": fw }, first = !W; if (first) W = {};
      Object.keys(WORN).forEach(function (k) { var x = w[k] || BARE; WORN[k].forEach(function (j) { o[k + "." + j] = x[j] === undefined ? "" : x[j]; }); });
      Object.keys(o).forEach(function (k) { if (first) W[k] = o[k]; else if (k in W && !same(W[k], o[k])) delete W[k]; });
    }
    function more(most) {
      for (var did = 0; i < L.length;) {
        var b = L[i], k = bandOf(s, r), z = Math.min(b.r1, s.at[k] + s.bands[k].n - 1), slot = s.co[c], W0 = wornBy(s, slot), h = s.bands[k].h && s.bands[k].h[slot], x, v;
        if (K && !K.many(r, z)) see(1);
        else if ((h && (h[1] || h[2] || h[3] || h[5])) || (V.head && r === 0) || (V.total && z === s.n - 1) || M.some(function (q) { return meets(q, { r0: r, r1: z, c0: c, c1: c }); }))
          for (x = r; x <= z; x++) { if (K && !K.has(x)) continue; v = val(s, x, c); see(1); did++; if (!M.length || !isUnder(s, x, c)) take(eff(v, W0), bold(x, c, typeof v === "string" ? "" : v.r)); }
        else { see(1); did++; take(eff("", W0), bold(-1, c, "")); }
        r = z + 1; if (r > b.r1) { c++; r = b.r0; if (c > b.c1) { i++; if (i < L.length) { c = L[i].c0; r = L[i].r0; } } }
        if (did >= most) return i >= L.length;
      }
      return true;
    }
    return { more: more, now: function () { return Object.assign({}, W); } };
  }
  function percent(s, c) { for (var r = body(s)[0]; r < s.n; r++) { see(1); var q = full(s, r, c), x = q.t !== "" && TR().tfig(q); if (x) return TR().isPer(x, q.nf); } return false; }
  // ---- find on a sheet of any size (step TE2f; the owner, 23 December 2026: "search, and edit based on a word"): what `find` finds, read in runs so
  // the page keeps its turn, and held as places. `seek(s, w, o, was)`: `o` as `find` takes it, with `at` the row it begins at (the first one found
  // from there is known first); `was` the seek before it: what it read of a column of a band is kept with the very list it was read from, so
  // after a cell is changed one list is read again and never the sheet. The answer:
  //   more(most)            reads on, `most` cells at most and the band it is in; true once all is read
  //   rest(most)            then the totals its last row works out, each asking its whole column (step TE2b); true once none is left
  //   count()               how many cells hold it, as far as was read; hidden() how many more stand where nothing shows (a hidden row or column, a row
  //                         a filter leaves out, a shut group: step TE2b): these are only counted, never gone to and never given to `replace`
  //   next(r, c, dir, own)  the one after (-1: before) a cell in reading order, going round; own: that cell too; null: none, or not read yet
  //   place(r, c)           which one that cell is, from 1; 0: it is none of them
  //   within(b)             those in a box, for the rows in view;  bands(), cells(k)  those of one band, for `replace` in runs
  function seek(s, w, o, was) {
    o = o || {}; var M = TR().tmatch(w, o), shown = o.in === "shown", key = JSON.stringify([w, o.whole, o.cell, o.caps, shown]), kept = was && was.key === key, book = kept ? was.book : new WeakMap(), one = kept ? was.one : new Map();
    var L = o.box ? apart(boxesOf(s, o.box)) : [{ r0: 0, r1: s.n - 1, c0: 0, c1: s.m - 1 }], K = s.bands.length, B = new Array(K), k0 = bandOf(s, whole(o.at, 0, s.n - 1)), done = M ? 0 : K, total = 0, V = values(s), PL = plan(s), HC = null, hid = 0;
    if (V.hc) { HC = {}; columns(s).forEach(function (c) { HC[c] = 1; }); if (s.og && s.og.c) for (var c0 in shutCols(s)) if (V.hc.indexOf(+c0) < 0) HC[c0] = 1; }      // a folded line is not hidden: it is found, and its group opened (step GR1)
    // looking in what shows, the total a last row draws in an empty cell is found too (step TE2b): it asks its whole column, so it is read last, in runs of its own (`rest`)
    var sums = M && shown && V.total && s.n > 1 ? L.reduce(function (l, b) { for (var c = b.c0; b.r1 === s.n - 1 && c <= b.c1; c++) if (!/\S/.test(raw(s, b.r1, c))) l.push(c); return l; }, []) : [];
    function hits(t) { var y = one.get(t); if (y === undefined) { y = M.hit(t); if (one.size < 20000) one.set(t, y); } return y; }
    // the rows of a band's column that hold it, counted from the band's first
    function read(k, c, a, b) {
      var band = s.bands[k], slot = s.co[c], arr = band.c[slot], l = [], i, v; if (!arr) return l;
      if (shown && V.dv && ruleAt(V.dv, c)) { see(b - a + 1); for (i = a; i <= b; i++) if (arr[i] !== "" && hits(!(s.at[k] + i) && V.head === undefined ? shows(s, 0, c) : tells(s, s.at[k] + i, c, { late: 1 }).t)) l.push(i); return l; }      // a tick is a box, not its word; its heading is
      var fm = band.h && band.h[slot] && band.h[slot][0], nf = shown ? wornBy(s, slot).nf : 0, way = shown && !nf && filed(s, c), turn = !fm ? 0 : shown ? calc(s).turn(c) : s.tr, own = fm && shown ? calc(s) : 0, e = book.get(arr);
      if (e && e.a === a && e.b === b && e.nf === nf && e.turn === turn && e.own === own) return e.l;
      see(b - a + 1);
      for (i = a; i <= b; i++) { v = arr[i]; if (v !== "" && hits(typeof v === "string" ? (nf ? TR().tword({ t: v, nf: nf }).t : way && s.at[k] + i ? figured(v) : v) : shown ? TR().tword(full(s, s.at[k] + i, c)).t : isFm(v) ? fmSeen(s, v) : v.t)) l.push(i); }
      book.set(arr, { a: a, b: b, nf: nf, turn: turn, own: own, l: l }); return l;
    }
    function band(k) {
      var q = { n: 0, c: [], l: null }, did = 0, at = s.at[k], end = at + s.bands[k].n - 1;
      L.forEach(function (b) { var a = Math.max(b.r0, at), z = Math.min(b.r1, end), l; if (a > z) return; for (var c = b.c0; c <= b.c1; c++) { l = read(k, c, a - at, z - at); did += z - a + 1; l = open1(l, at, c); if (l.length) { q.c.push([c, l]); q.n += l.length; } } });
      B[k] = q; total += q.n; return did;
    }
    // of what was found, what shows; the rest is counted
    function open1(l, at, c) { var n = l.length, y = HC && !HC[c] ? [] : PL ? l.filter(function (i) { return PL.has(at + i) || (!PL.groups && !PL.left(at + i)); }) : l; hid += n - y.length; return y; }
    function sum1(most) {
      var c = sums[0], q = B[K - 1], at = s.at[K - 1], l; if (!warm(s, c, PL, most)) return; sums.shift(); if (!hits(tells(s, s.n - 1, c, { rows: PL ? PL.rows : undefined }).t)) return;
      l = open1([s.n - 1 - at], at, c); if (l.length) { q.c.push([c, l]); q.n++; q.l = null; total++; }
    }
    // a band's places in reading order, one number each, put in order when they are first asked
    function line(k) { var q = B[k], at = s.at[k]; if (!q.l) { q.l = []; q.c.forEach(function (x) { x[1].forEach(function (i) { q.l.push((at + i) * s.m + x[0]); }); }); q.l.sort(function (a, b) { return a - b; }); } return q.l; }
    function under2(l, v) { var lo = 0, hi = l.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (l[mid] < v) lo = mid + 1; else hi = mid; } return lo; }      // how many of them stand before `v`
    function rc(v) { return [Math.floor(v / s.m), v % s.m]; }
    return {
      key: key, book: book, one: one, sheet: s,
      more: function (most) { for (var did = 0; done < K;) { did += Math.max(1, band((k0 + done) % K)); done++; if (did >= most) break; } return done >= K; },
      rest: function (most) { if (sums.length && done >= K) sum1(most); return !sums.length; },
      count: function () { return total; }, hidden: function () { return hid; },
      next: function (r, c, dir, own) {
        var k = bandOf(s, r), v = r * s.m + c, j, l, i, q;
        for (j = 0; j <= K; j++) {
          q = ((k + j * dir) % K + K) % K; if (!B[q]) return null; if (!B[q].n) continue; l = line(q);
          if (j) return rc(l[dir > 0 ? 0 : l.length - 1]);
          i = dir > 0 ? under2(l, own ? v : v + 1) : under2(l, own ? v + 1 : v) - 1; if (i >= 0 && i < l.length) return rc(l[i]);
        }
        return null;
      },
      place: function (r, c) { var k = bandOf(s, r), v = r * s.m + c, l, i, n = 0; if (!B[k] || !B[k].n) return 0; l = line(k); i = under2(l, v); if (l[i] !== v) return 0; for (var j = 0; j < k; j++) n += B[j] ? B[j].n : 0; return n + i + 1; },
      within: function (b) { var out = []; for (var k = bandOf(s, b.r0); k < K && s.at[k] <= b.r1; k++) if (B[k] && B[k].n) { var l = line(k); for (var i = under2(l, b.r0 * s.m), v; i < l.length && l[i] < (b.r1 + 1) * s.m; i++) { v = rc(l[i]); if (v[1] >= b.c0 && v[1] <= b.c1) out.push(v); } } return out; },
      bands: function () { return K; }, cells: function (k) { return B[k] && B[k].n ? line(k).map(rc) : []; }
    };
  }
  // what a `replace` made of the cells it was given: { done, fm: those that show a formula's result and stay as they are, left: every other that
  // stayed (what its format writes, words apart in looks) }
  function replaced(s, to, cells) {
    var o = { done: 0, fm: 0, left: 0 }; cells.forEach(function (p) { var v = val(s, p[0], p[1]); if (v !== val(to, p[0], p[1])) o.done++; else if (isFm(v) || !/\S/.test(typeof v === "string" ? v : v.t)) o.fm++; else o.left++;      // (an empty one found shows its column's total, worked out too)
    }); return o;
  }
  // ---- a range carried: read first, then what it leaves is emptied (moved), then laid where it goes, a cell saying what it wears against
  // its new column's own; a column longer than half of its sheet hands on what its whole column wears, never an object a cell
  function carryOf(s, a) {
    var of = isSheet(a.of) ? a.of : s, f = Array.isArray(a.from) ? a.from : [a.from]; if (f.length !== 1) return null;
    // (step TE2c) a filter is on where it is copied from: the rows that show are copied (`S`; `every`: all of them, a table brought from elsewhere); on where it is laid: on the rows that show (`D`)
    var b = boxesOf(of, f[0])[0], t = Array.isArray(a.to) ? { r0: a.to[0], c0: a.to[1] } : a.to || {}, Kf = a.copy && !a.every ? runs(of) : null, Kt = a.copy ? runs(s) : null, S = Kf ? Kf.list(b.r0, b.r1) : null, h = S ? S.length : b.r1 - b.r0 + 1, w = b.c1 - b.c0 + 1, r = whole(t.r0, 0, s.n - 1), c = whole(t.c0, 0, s.m - 1);
    var H = t.r1 == null ? 1 : Kt ? Kt.many(t.r0, t.r1) : t.r1 - t.r0 + 1, W = t.c1 == null ? 1 : t.c1 - t.c0 + 1, fits = a.copy && H % h === 0 && W % w === 0, x = fits && H ? H / h : 1;
    return { of: of, b: b, h: h, w: w, r: r, c: c, x: x, y: fits ? W / w : 1, S: S && S.length <= b.r1 - b.r0 ? S : null, D: places1(s, Kt, r, h * x) };
  }
  function carryBox(q) { return { r0: q.r, r1: q.D ? q.D[q.D.length - 1] : q.r + q.h * q.x - 1, c0: q.c, c1: q.c + q.w * q.y - 1 }; }
  function whyCarry(s, a) {
    var q = carryOf(s, a); if (!q) return SAY.one; var t = carryBox(q), M = merges(s);
    if (runs(s)) { if (!a.copy && (apartBy(s, q.b.r0, q.b.r1) || apartBy(s, t.r0, Math.min(s.n - 1, t.r1)))) return SAY.left; if (merges(q.of).some(function (m) { return m[2] > 1 && meets(m, q.b); })) return SAY.mergeLeft; }
    if (!a.copy && merges(q.of).some(function (m) { return meets(m, q.b) && !inside(m, q.b); })) return SAY.merged;      // whole columns moved out from under a title
    return M.some(function (m) { see(1); return meets(m, t) && !(q.D && q.D.indexOf(m[0]) < 0) && !(m[0] >= t.r0 && m[0] + m[2] - 1 <= t.r1 && m[1] >= t.c0 && m[1] + m[3] - 1 <= t.c1) && (a.copy || !meets(m, q.b)); }) ? SAY.merged : "";
  }
  ACTS.carry = function (s, a) {
    if (whyCarry(s, a)) return s; var q = carryOf(s, a); if (!q.h) return s; var b = q.b, t = carryBox(q), S = q.S, D = q.D, isTo = null, sy = function (i) { return S ? S[i] : b.r0 + i; }, ty = function (i) { return D ? D[i] : t.r0 + i; }, dr = q.r - b.r0, dc = q.c - b.c0, of = q.of, len = s.tr.length, i, j, r, c, k; if (of === s && !dr && !dc && q.x * q.y === 1) return s;
    // (step FN2) cells an answer lies over, copied without its formula, are copied as the words and figures they show; with it they hold nothing, and the answer is laid where its formula goes
    var src = [], worn = [], M = merges(of).filter(function (m) { return inside(m, b); }), loose = a.copy ? lying(of, [b.r0, b.r1], [b.c0, b.c1]).filter(function (y) { return crosses(y, b) && !(within(y, b)); }) : [], seenOf = function (c) { return loose.some(function (y) { return c >= y[1] && c < y[1] + y[3]; }) ? shown(of) : of; };
    for (c = b.c0; c <= b.c1; c++) { var col = new Array(q.h); if (S) for (i = 0; i < q.h; i++) col[i] = val(seenOf(c), S[i], c); else for (k = bandOf(of, b.r0), r = b.r0; r <= b.r1; k++) { var arr = seenOf(c).bands[k].c[of.co[c]], z = Math.min(b.r1, of.at[k] + of.bands[k].n - 1); for (; r <= z; r++) col[r - b.r0] = arr ? arr[r - of.at[k]] : ""; } src.push(col); worn.push(wornBy(of, of.co[c])); }
    see(q.h * q.w);
    var s1 = grown(s, t.r1 + 1, t.c1 + 1), g = Object.assign(open(s1), { under: 1 }), wr = Object.assign({}, s1.wr), wrs = false;
    if (!a.copy) for (c = b.c0; c <= b.c1; c++) {      // what it leaves: nothing, wearing nothing
      var slot = s1.co[c], W0 = wornBy(s1, slot), full = b.r0 === 0 && b.r1 === s.n - 1; if (full && W0 !== BARE) { delete wr[slot]; wrs = true; }
      var none = full ? "" : clad("", {}, W0); for (r = b.r0; r <= b.r1; r++) if (src[c - b.c0][r - b.r0] !== none) set(g, r, c, none);
    }
    var at = function (r, c) { k = bandOf(s1, r); var x = (g.bands || s1.bands)[k].c[s1.co[c]]; return x ? x[r - s1.at[k]] : ""; };
    for (j = 0; j < q.w * q.y; j++) {
      var from = src[j % q.w], Wf = worn[j % q.w], sl = s1.co[t.c0 + j], Wt = wr[sl] || BARE, gone = Wt, tall = q.h * q.x; c = t.c0 + j;
      if (!same(Wf, Wt) && tall > MOST && tall * 2 > s1.n) { Wt = Wf; if (Wf === BARE) delete wr[sl]; else wr[sl] = Wf; wrs = true; if (D && !isTo) { isTo = new Uint8Array(s1.n); D.forEach(function (y) { isTo[y] = 1; }); } for (r = 0; r < s1.n; r++) { if (D) { if (isTo[r]) continue; } else if (r === t.r0) r = t.r1 + 1; if (r >= s1.n) break; var o = at(r, c), o1 = clad(o, eff(o, gone), Wt); if (o1 !== o) set(g, r, c, o1); } }
      for (i = 0; i < tall; i++) {
        var v = from[i % q.h], y = v, r1 = ty(i);
        if (a.copy && isFm(v)) {      // shifted as a filled formula is: where it was shifted the same way before, by one step the longer
          var sh = v.sh || [0, 0], sr = r1 - sy(i % q.h), sc = t.c0 + j - b.c0 - j % q.w, plain1 = of === s && !v.so && (v.g || 0) === len && sh[0] * sr >= 0 && sh[1] * sc >= 0;
          y = Object.assign({}, v, { fm: plain1 && !(s.ko && sc) ? v.fm : fmOf(of, v) }); delete y.so; delete y.sh; delete y.ol; if (len) y.g = len; else delete y.g; if ((s.ko && sc) || (of !== s && (s.ko || of.ko))) { y.fm = toKept(s, F().shift(fmSeen(of, v), sr, sc)); sr = sc = 0; } else if (plain1) { sr += sh[0]; sc += sh[1]; } if (sr || sc) y.sh = [sr, sc];
        }
        if (Wf !== BARE || Wt !== BARE) y = clad(y, eff(v, Wf), Wt); if (y !== at(r1, c)) set(g, r1, c, y);
      }
    }
    s = done(g); if (wrs) s = next(s, { wr: Object.keys(wr).length ? wr : null });
    if (!a.copy) s = next(s, { mv: s.mv | 1 }); if (!a.copy && (has(s) || s.rd)) s = next(s, { tr: s.tr.concat([among(s, { box: b, dr: dr, dc: dc, n: s.n, m: s.m })]) });
    if (M.length || s.mg) {
      var rest = merges(s1).filter(function (m) { return (!meets(m, t) || (D && D.indexOf(m[0]) < 0)) && (a.copy || !meets(m, b)); });
      for (i = 0; i < q.x; i++) for (j = 0; j < q.y; j++) M.forEach(function (m) { var k0 = S ? S.indexOf(m[0]) : m[0] - b.r0; if (k0 >= 0) rest.push([ty(k0 + i * q.h), m[1] + dc + j * q.w, m[2], m[3]]); });
      s = next(s, { mg: rest.length ? { l: rest.sort(inOrder), g: s.tr.length } : null });
    }
    hit = a.copy ? [t] : [b, t]; return s;
  };
  // ---- what was copied laid another way (step XH1): { k: "lay", from, of?, to, only: "words" | "look", turn } : what its cells show alone (a formula's answer), the target keeping
  // what it wears; what they wear alone, the target keeping its words; or all of it turned, its rows as columns (a formula's references turned with it: PORTAL.formula.turned)
  function layOf(s, a) {
    var of = isSheet(a.of) ? a.of : s, b = boxesOf(of, a.from)[0], t = Array.isArray(a.to) ? { r0: a.to[0], c0: a.to[1] } : a.to || {}, K = runs(of), S = K ? K.list(b.r0, b.r1) : null, h = S ? S.length : b.r1 - b.r0 + 1, w = b.c1 - b.c0 + 1, r = whole(t.r0, 0, s.n - 1), c = whole(t.c0, 0, s.m - 1);
    var H = a.turn ? w : h, W = a.turn ? h : w, Hn = t.r1 == null ? H : t.r1 - t.r0 + 1, Wn = t.c1 == null ? W : t.c1 - t.c0 + 1, fits = H && W && Hn % H === 0 && Wn % W === 0 && !runs(s); if (!fits) { Hn = H; Wn = W; }
    return { of: of, b: b, S: S, h: h, w: w, r: r, c: c, H: H, W: W, D: places1(s, runs(s), r, Hn), Hn: Hn, Wn: Wn };
  }
  function layBox(q) { return { r0: q.r, r1: q.D ? q.D[q.D.length - 1] : q.r + q.Hn - 1, c0: q.c, c1: q.c + q.Wn - 1 }; }
  function whyLay(s, a) { var q = layOf(s, a), t = layBox(q), M = function (y, b) { return merges(y).some(function (m) { see(1); return meets(m, b); }); }; return a.turn && runs(s) ? SAY.left : M(s, t) || (a.turn && M(q.of, q.b)) ? SAY.merged : ""; }
  ACTS.lay = function (s, a) {
    if (whyLay(s, a)) return s; var q = layOf(s, a), t = layBox(q), of = q.of, s1 = grown(s, t.r1 + 1, t.c1 + 1), g = open(s1), i, j; if (!q.h) return s; see(q.Hn * q.Wn);
    for (j = 0; j < q.Wn; j++) for (i = 0; i < q.Hn; i++) {
      var y = a.turn ? j % q.W : i % q.H, x = a.turn ? i % q.H : j % q.W, sr = q.S ? q.S[y] : q.b.r0 + y, sc = q.b.c0 + x, r = q.D ? q.D[i] : q.r + i, c = q.c + j, v = val(of, sr, sc), o = val(s1, r, c), Wf = wornBy(of, of.co[sc]), Wt = wornBy(s1, s1.co[c]), n;
      if (a.only === "words") n = plain(isFm(v) ? calc(of).at(sr, sc).t : typeof v === "string" ? v : v.t, wears(o)); else if (a.only === "look") n = clad(o, eff(v, Wf), Wt);
      else { n = v; if (isFm(v)) { n = typed(F().turned(fmSeen(of, v), sr, sc, r, c, of === s ? q.b : null), undefined, s1, v); } n = clad(n, eff(v, Wf), Wt); }
      set(g, r, c, n);
    }
    hit = a.only === "look" ? [t] : [t]; return done(g);
  };
  // ---- a few columns' (rows') own lines moved on, closed up or put in another order, the rest of the sheet where it stands (step XH1): { k: "slide", what, x0, x1: the columns (the rows)
  // they are, at, n: n empty lines put in before `at` | from, to: those taken out, what stands after them closing up | from, to, at: moved to stand before `at` }. A formula follows as
  // after the same with whole rows, where what it names lies in those columns whole (PORTAL.formula.moved with `only`): a SUM of all of them stays a SUM of all of them
  // The total row of a data source's sheet is none of it (step SV1, `footed`): it stands where it is, the lines slide over it, and room for the ones put in was made before
  function slideOf(s, a) {
    var col = a.what === "col", len = col ? s.m : s.n, wide1 = col ? s.n : s.m, x0 = whole(a.x0, 0, wide1 - 1), x1 = whole(a.x1, x0, wide1 - 1), put1 = a.n > 0, foot = !col && s.n > 1 && s.own && values(s).total ? s.n - 1 : 0, L = foot ? foot - (put1 ? +a.n : 0) : len, z = Math.min(last(s)[col ? 1 : 0], L - 1), f = whole(a.from, 0, L - 1), t = whole(a.to, f, L - 1), at = whole(a.at, 0, L), P, lo, hi;
    if (put1) { P = pIns(L, at, +a.n); lo = at; hi = Math.max(z, at - 1) + +a.n; } else if (a.at == null) { P = pDel(L, f, t); lo = f; hi = Math.max(z, t); } else { P = pMov(L, f, t, at); lo = Math.min(f, at); hi = Math.max(t, at - 1); }
    if (foot) { if (L < foot) P.push([L, foot - 1, null]); P.push([foot, foot, 0]); }
    return { col: col, len: len, x0: x0, x1: x1, P: P, lo: lo, hi: hi, box: col ? { r0: x0, r1: x1, c0: lo, c1: hi } : { r0: lo, r1: hi, c0: x0, c1: x1 } };
  }
  function whySlide(s, a) { var q = slideOf(s, a), c; if (runs(s)) return SAY.left; if (s.ro) for (c = q.box.c0; c <= q.box.c1 && c < s.m; c++) if (s.ro[s.co[c]]) return SAY.worked; return merges(s).some(function (m) { see(1); return meets(m, q.box); }) ? SAY.merged : ""; }
  ACTS.slide = function (s, a) {
    if (whySlide(s, a)) return s; var q = slideOf(s, a), s1 = q.col ? grown(s, 0, q.hi + 1) : grown(s, q.hi + 1, 0), g = open(s1), from = [], i, x, k, v; if (q.hi < q.lo) return s;
    q.P.forEach(function (p) { if (p[2] === null) return; for (var y = Math.max(q.lo, p[0] + p[2]); y <= Math.min(q.hi, p[1] + p[2]); y++) from[y - q.lo] = y - p[2]; }); see((q.hi - q.lo + 1) * (q.x1 - q.x0 + 1));
    for (x = q.x0; x <= q.x1; x++) {
      var was = []; for (i = q.lo; i <= q.hi; i++) { k = from[i - q.lo]; was.push(k === undefined || k >= q.len ? "" : q.col ? val(s, x, k) : val(s, k, x)); }
      for (i = q.lo; i <= q.hi; i++) { v = was[i - q.lo]; k = from[i - q.lo]; if (q.col) v = clad(v, k === undefined || k >= q.len ? {} : eff(v, wornBy(s, s.co[k])), wornBy(s1, s1.co[i])); if (v !== (q.col ? val(s1, x, i) : val(s1, i, x))) set(g, q.col ? x : i, q.col ? i : x, v); }
    }
    var to = done(g); if (to !== s) to = next(to, { mv: s.mv | 1 }); if (to !== s && (has(s) || s.rd)) to = next(to, { tr: to.tr.concat([among(s1, { band: { col: q.col, x0: q.x0, x1: q.x1, P: q.P }, n: s.n, m: s.m })]) }); hit = [q.box]; return to;
  };
  // ---- cells put in between others (step XH1): the box `b` taken out (`copy`: left where it is) and put in before row (`what` "row", from column `to` on) or column `at`; what stood
  // there and after it, in those columns (rows) alone, moves on, and what stood after the box closes up. Slides, and a carry where it goes to other columns
  //   between(s, b, { what, at, to: the first column (row) it goes to, copy }) -> { why } or { to: the sheet, box: where it stands, same: 1 where nothing moved }
  function between(s, b, o) {
    b = boxOf(s, b); var col = o.what === "col", n = col ? s.m : s.n, m = col ? s.n : s.m, a0 = col ? b.c0 : b.r0, a1 = col ? b.c1 : b.r1, x0 = col ? b.r0 : b.c0, x1 = col ? b.r1 : b.c1, h = a1 - a0 + 1, w = x1 - x0 + 1, at = whole(o.at, 0, n), x = whole(o.to, 0, m - w), now = s, why1 = "", same = x === x0;
    var bx = function (y, c) { return col ? { r0: c, r1: c + w - 1, c0: y, c1: y + h - 1 } : { r0: y, r1: y + h - 1, c0: c, c1: c + w - 1 }; }, go = function (a) { if (why1) return; why1 = why(now, a); if (!why1) now = act(now, a); };
    if (!col && s.n > 1 && s.own && values(s).total) { if (a1 >= s.n - 1) return { why: SAY.foot }; at = Math.min(at, s.n - 1); }
    if (runs(s)) return { why: SAY.left }; if ((!same && x <= x1 && x + w > x0) || (o.copy && same && at > a0 && at <= a1)) return { why: SAY.apart }; if (!o.copy && same && at >= a0 && at <= a1 + 1) return { to: s, box: b, same: 1 };
    if (same && !o.copy) { go({ k: "slide", what: o.what, x0: x0, x1: x1, from: a0, to: a1, at: at }); if (at > a1) at -= h; }
    else {
      go({ k: "slide", what: o.what, x0: x, x1: x + w - 1, at: at, n: h }); go({ k: "carry", from: bx(a0 + (same && a0 >= at ? h : 0), x0), to: bx(at, x), copy: o.copy ? 1 : 0 });
      if (!o.copy) go({ k: "slide", what: o.what, x0: x0, x1: x1, from: a0, to: a1 });
    }
    return why1 ? { why: why1 } : { to: now, box: bx(at, x) };
  }
  // the one word of a column that begins with what is being typed (step XH1): looked for in the cells that stand on, up and down from row `r`, never a heading, a figure or a
  // formula; "" where there is none, or more than one
  var WORDS = 2000;
  function wordFor(s, r, c, t) {
    var k = String(t).toLowerCase(), got = "", i, by, v; if (!r || !/\S/.test(k)) return "";
    for (by = -1; by < 2; by += 2) for (i = r + by; i > 0 && i < s.n && Math.abs(i - r) <= WORDS; i += by) {
      v = val(s, i, c); see(1); if (isFm(v)) continue; if (typeof v !== "string") v = v.t; if (v === "") break; if (v.length <= k.length || v.slice(0, k.length).toLowerCase() !== k || v.indexOf("\n") >= 0 || TR().tnum(v) || TR().tdate(v)) { if (v.toLowerCase() === k) return ""; continue; }
      if (got && got.toLowerCase() !== v.toLowerCase()) return ""; got = got || v;
    }
    return got;
  }
  // a table copied elsewhere (a slide's, a dashboard's: step TE2b), as the acts that lay its box `b` from the cell `at`: the whole of it on a sheet that holds no more
  // than it covers is that table itself, its style and its switches with it; a part of it is carried as a range copied here is, and its columns bring their colour
  // by value and their list or ticks
  //   { k: "take", of }      the sheet becomes the table `of`, with no fewer rows and columns than it had
  ACTS.take = function (s, a) { hit = null; if (!isSheet(a.of)) return s; var to = grown(a.of, s.n, s.m); return to.own === s.own ? to : next(to, { own: s.own }); };      // (it stays this data source's: what is averaged there is asked of it, step RF2)
  //   `flat`: a file's rows, which are never merged: the merged cells come apart, their words in the first
  function brings(s, of, b, at, flat) {
    var l = brought(s, of, b, at); if (flat) { b = boxesOf(of, b)[0]; var t = l[0].k === "carry" ? carryBox(carryOf(s, l[0])) : null; l.push({ k: "split", box: { r0: at[0], c0: at[1], r1: t ? t.r1 : at[0] + b.r1 - b.r0, c1: at[1] + b.c1 - b.c0 } }); } return l;
  }
  function brought(s, of, b, at) {
    b = boxesOf(of, b)[0]; var end = last(s), V = values(of), l, all = b.r0 === 0 && b.c0 === 0 && b.r1 === of.n - 1 && b.c1 === of.m - 1; if (all && !at[0] && !at[1] && end[0] < of.n && end[1] < of.m) return [{ k: "take", of: of }];
    var a = { k: "carry", from: b, to: at, copy: 1, of: of, every: 1 }; if (whyCarry(s, a)) return [a]; l = [a];
    ["cv", "dv"].forEach(function (k) { (V[k] || []).forEach(function (r) {
      if (r.c < b.c0 || r.c > b.c1) return; var x = Object.assign({}, r), c = r.c - b.c0 + at[1]; delete x.c; if (x.f !== undefined) { if (x.f < b.c0 || x.f > b.c1) delete x.f; else x.f += at[1] - b.c0; } l.push({ k: k, cols: [c], rule: x });
    }); }); if (!s.own && b.r0 === 0 && b.r1 === of.n - 1) (V.kd || []).forEach(function (r) { if (r.c >= b.c0 && r.c <= b.c1) l.push({ k: "kd", cols: [r.c - b.c0 + at[1]], kind: r.k }); }); return l;      // (a column copied whole takes what a person said of its total along)
  }
  // ---- tidying a sheet (step TL1; the owner, 23 December 2026, D-29: "Don't forget to add a capability to remove duplicates, things like that ...
  // Make that easy"). Six acts, each over whole columns (`cols`: their places; `head`: 1 where the first row is the headings though the
  // sheet has no switch for it) and the rows from under the headings to the last that holds anything:
  //   { k: "once", cols, keep: "first" | "last" }   rows that stand more than once taken out: two rows are the same where each of `cols` shows the
  //                          same words, spare spaces aside; a row that says nothing in any of them (PORTAL.profile.empty) is never one
  //   { k: "trim", cols }    spaces in front, behind and doubled inside taken out, as a save keeps words (each line of a cell by itself); `flat`: 1 each cell on one line
  //   { k: "caps", cols, as: "name" | "up" | "low" | "line" }   New York, NEW YORK, new york, New york; a figure and a date stay as they are
  //   { k: "parts", cols, by }   words split at a sign (" " any run of spaces, "-" any dash), the parts in new columns at the right, headed by the
  //                          column's own heading and a number; the column itself stays
  //   { k: "gaps", cols, from: "above" | "below", also }   a cell that says nothing (PORTAL.profile.empty) takes the value over it (under it); a row with nothing in it stays empty;
  //                          words a person wrote for nothing ("n/a", "unknown": PORTAL.profile.written) stay, a value like any other, unless `also` is 1; `sum().written` how many there are
  //   { k: "alike", cols, off: [key, ...] }   values that are probably one (PORTAL.profile.alike) written as the one met most, but the groups in `off`
  //   ahead(s, a)            what such an act would do, worked out in runs so the page keeps its turn: { more(cells) -> true when done, sum() -> { n: the
  //                          cells it changes (rows it takes out), rows: how many there are, fm: formulas it would have changed and leaves, eg: three
  //                          examples { r, c, was, to } (once: { words, rows, more }), cols: the new columns, groups: [{ key, c, to, of: [[value,
  //                          count], ...], n }] } }. The act asked right after takes what was worked out and reads nothing again
  // A formula is never written over: its cell stays, and is counted. A merged cell that would be cut refuses the act (`why`)
  var SPARE = /^\s|\s$|\s\s|[^\S ]/, SAYS = /\S/, AHEAD = new WeakMap(), EGS = 3, HELD = 20000;
  function spaced(t) { return !SPARE.test(t) ? t : t.indexOf("\n") < 0 ? t.replace(/\s+/g, " ").trim() : t.split("\n").map(function (l) { return l.replace(/\s+/g, " ").trim(); }).join("\n").trim(); }      // each line of a cell by itself: its lines stay
  var CAPS = {
    up: function (t) { return t.toUpperCase(); }, low: function (t) { return t.toLowerCase(); },
    name: function (t) { return t.toLowerCase().replace(/(^|[^\p{L}\p{M}\p{N}'\u2019])(\p{L})(?:(['\u2019])(\p{L})(?=\p{L}{2}))?/gu, function (m, a, b, q, d) { return a + b.toUpperCase() + (q ? q + d.toUpperCase() : ""); }); },      // O'Neil, but men's
    line: function (t) { return t.toLowerCase().replace(/(^[^\p{L}\p{N}]*|[.!?]\s+)(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); }
  };
  function wordsAt(s, r, c, v) { return typeof v === "string" ? v : isFm(v) ? String(shows(s, r, c)) : v.t; }
  // a cell with other words: what it wears stays, and the look of single words where each letter keeps its place
  function reworded(v, to) {
    to = words(to); if (typeof v === "string") return to; var y = Object.assign({}, v, { t: to }), at = 0;
    if (y.runs) { if (spaced(v.t) === to) y.runs = spelled(v.runs, to); else if (v.t.length === to.length) y.runs = v.runs.map(function (q) { var t = String(q.t || ""); at += t.length; return Object.assign({}, q, { t: to.slice(at - t.length, at) }); }); else delete y.runs; }
    return kept(y);
  }
  function tidyCols(s, a) { return (Array.isArray(a.cols) ? a.cols : []).filter(function (c, i, l) { return c >= 0 && c < s.m && c % 1 === 0 && l.indexOf(c) === i; }).sort(function (x, y) { return x - y; }); }
  function tidied(s, R) { var K = runs(s); return Math.max(0, K ? K.many(R[0], R[1] - 1) : R[1] - R[0]); }      // how many rows are looked at
  function headed(s, a) { return !!(a.head || values(s).head); }
  function tidyRows(s, a) { var B = body(s); return [Math.max(B[0], headed(s, a) ? 1 : 0), Math.min(B[1], last(s)[0] + 1)]; }
  // the cells of the columns, one column after another from the top (`up`: from its foot), a run at a time: `each(r, c, v)`; a column of a band never
  // typed is passed over whole, unless what is empty matters (`bare`); `next(c)` as a column begins
  function strolls(s, cols, R, o, each) {
    var i = 0, r = null, K = runs(s);
    return function (most) {
      for (; i < cols.length && R[1] > R[0]; ) {
        if (r === null) { r = o.up ? R[1] - 1 : R[0]; if (o.next) o.next(cols[i]); }
        if (K) { r = o.up ? K.back(r) : K.next(r); if (r < R[0] || r >= R[1]) { r = null; i++; continue; } }      // a filter is on: the rows that show
        if (most-- <= 0) return false; see(1);
        var k = bandOf(s, r), arr = s.bands[k].c[s.co[cols[i]]];
        if (arr || o.bare) { var v = arr ? arr[r - s.at[k]] : ""; if (v !== "" || !lies(s, r, cols[i])) each(r, cols[i], v); r += o.up ? -1 : 1; } else r = o.up ? s.at[k] - 1 : s.at[k] + s.bands[k].n;
        if (r < R[0] || r >= R[1]) { r = null; i++; }
      }
      return true;
    };
  }
  // the acts that write a cell where it stands: `to(was, r, c)` the words it is to hold, null: it stays. The sheet is made as they are counted
  function rewrites(s, a, o, to) {
    var R = tidyRows(s, a), g = open(s), out = { n: 0, rows: tidied(s, R), fm: 0, eg: [] }, met = {}, by = o.of || function (was) { return was; };
    return { more: strolls(s, tidyCols(s, a), R, o, function (r, c, v) {
      if (v === "" && !o.bare) return; var was = wordsAt(s, r, c, v), t = to(was, r, c, v); if (t === null || t === was) return; if (isFm(v)) { out.fm++; return; }
      out.n++; if (out.eg.length < EGS && !met[by(was, t)]) { met[by(was, t)] = 1; out.eg.push({ r: r, c: c, was: was, to: t }); } set(g, r, c, reworded(v, t));
    }), sum: function () { return out; }, sheet: function () { return done(g); } };
  }
  function mute(t) { return !SAYS.test(t) || G.PORTAL.profile.empty(t); }      // a cell that says nothing: empty, or the words a file's empty cell is read as ("Region not given"), by the profile's rule
  function once1(fn) { var had = new Map(); return function (t) { var y = had.get(t); if (y === undefined) { y = fn(t); if (had.size < HELD) had.set(t, y); } return y; }; }      // a value met again is not worked out again
  TIDIES.trim = function (s, a) { return rewrites(s, a, {}, a.flat ? function (t) { return spaced(flat(t)); } : spaced); };      // `flat`: each cell on one line, too (step XH2)
  TIDIES.caps = function (s, a) {
    var as = CAPS[a.as] || CAPS.name, R = TR(), to = once1(function (t) { var y = as(t); return y === t || mute(t) || R.tnum(t) || R.tdate(t) ? null : y; }); return rewrites(s, a, {}, to);
  };
  TIDIES.gaps = function (s, a) {
    var hold = null, holds1 = function (r) { for (var c = 0; c < s.m; c++) { see(1); var v = val(s, r, c); if (isFm(v) || SAYS.test(typeof v === "string" ? v : v.t)) return true; } return false; };
    var wrote = 0, w = rewrites(s, a, { bare: true, up: a.from === "below", next: function () { hold = null; }, of: function (was, t) { return t; } }, function (was, r, c) {
      if (s.mg && isUnder(s, r, c)) return null; var own = G.PORTAL.profile.written(was); if (own) wrote++; if (!mute(was) || (own && !a.also)) { hold = was; return null; } return hold === null || !holds1(r) ? null : hold;
    });
    return { more: w.more, sum: function () { return Object.assign({ written: wrote }, w.sum()); }, sheet: w.sheet };
  };
  // how words are split at a sign: the parts with their spare spaces gone, none empty at the end; null: the sign does not part them
  function cutter(by) {
    by = String(by == null ? "" : by); var at = by === " " ? /\s+/ : by === "-" ? /[-\u2010-\u2015\u2212]/ : by;
    return once1(function (t) { if (by === "" || mute(t)) return null; var l = (by === " " ? t.trim() : t).split(at).map(spaced); while (l.length && !l[l.length - 1]) l.pop(); return l.length > 1 ? l : null; });
  }
  TIDIES.parts = function (s, a) {
    var cols = tidyCols(s, a), R = tidyRows(s, a), cut = cutter(a.by), out = { n: 0, rows: tidied(s, R), fm: 0, eg: [], cols: 0 }, wide = {}, met = {};
    return { more: strolls(s, cols, R, {}, function (r, c, v) {
      if (v === "") return; var was = wordsAt(s, r, c, v), l = cut(was); if (!l) return; if (isFm(v)) { out.fm++; return; }
      out.n++; out.cols += Math.max(0, l.length - (wide[c] || 0)); wide[c] = Math.max(wide[c] || 0, l.length); if (out.eg.length < EGS && !met[was]) { met[was] = 1; out.eg.push({ r: r, c: c, was: was, to: l }); }
    }), sum: function () { return out; }, sheet: function () {
      var to = s, names = {}, c, i; if (headed(s, a)) for (c = 0; c < s.m; c++) names[spaced(flat(String(shows(s, 0, c)))).toLowerCase()] = 1;
      cols.slice().reverse().forEach(function (c) {      // from the last, so the places of those before it stand
        var k = wide[c]; if (!k) return; to = insert(to, { what: "col", at: c + 1, n: k }); var g = open(to), name = headed(s, a) ? spaced(flat(String(shows(s, 0, c)))) || "Part" : "", from = 1;
        var taken1 = function () { for (i = 0; i < k; i++) if (names[(name + " " + (from + i)).toLowerCase()]) return true; return false; };
        if (name) { while (taken1()) from++; for (i = 0; i < k; i++) { names[(name + " " + (from + i)).toLowerCase()] = 1; set(g, 0, c + 1 + i, words(name + " " + (from + i))); } }
        over(runs(s), R[0], R[1] - 1, function (r, z) { for (; r <= z; r++) { var v = val(s, r, c); see(1); if (v === "" || isFm(v)) continue; var was = wordsAt(s, r, c, v), l = cut(was) || (mute(was) ? [] : [spaced(was)]); for (i = 0; i < l.length; i++) if (l[i]) set(g, r, c + 1 + i, l[i]); } });
        to = done(g);
      });
      return to;
    } };
  };
  TIDIES.alike = function (s, a) {
    var cols = tidyCols(s, a), R = tidyRows(s, a), met = {}, L = null;
    var more1 = strolls(s, cols, R, { next: function (c) { met[c] = new Map(); } }, function (r, c, v) { if (v === "") return; var t = wordsAt(s, r, c, v), q = met[c].get(t); if (!q) met[c].set(t, q = { name: t, n: 0, fm: 0, ix: r }); if (isFm(v)) q.fm++; else q.n++; });
    // the groups, each written as the one met most: what stands in formulas counts for it, spare spaces aside
    var groups1 = function () {
      if (L) return L; L = []; cols.forEach(function (c) {
        if (!met[c]) return; var all = []; met[c].forEach(function (q) { if (!G.PORTAL.profile.empty(q.name)) all.push({ name: q.name, n: q.n + q.fm, ix: q.ix, q: q }); });
        G.PORTAL.profile.alike(all.sort(function (x, y) { return y.n - x.n || x.ix - y.ix; })).forEach(function (g) {
          var by = new Map(); g.forEach(function (x) { var t = spaced(x.name); by.set(t, (by.get(t) || 0) + x.n); }); var to = "", n = 0; g.slice().sort(function (x, y) { return x.ix - y.ix; }).forEach(function (x) { var t = spaced(x.name); if (by.get(t) > n) { n = by.get(t); to = t; } });
          L.push({ key: colId(s, c) + ":" + g[0].ix, c: c, to: to, of: g.map(function (x) { return [x.name, x.n]; }), n: g.reduce(function (k, x) { return k + (x.name === to ? 0 : x.q.n); }, 0), fm: g.reduce(function (k, x) { return k + (x.name === to ? 0 : x.q.fm); }, 0), at: g });
        });
      }); return L;
    };
    var on = function (a1) { var off = Array.isArray(a1.off) ? a1.off : []; return groups1().filter(function (g) { return off.indexOf(g.key) < 0; }); };
    return { more: more1, sum: function (a1) {
      var out = { n: 0, rows: tidied(s, R), fm: 0, eg: [], groups: groups1().map(function (g) { return { key: g.key, c: g.c, to: g.to, of: g.of, n: g.n }; }) };
      on(a1).forEach(function (g) { out.n += g.n; out.fm += g.fm; if (g.n && out.eg.length < EGS) { var x = g.at.filter(function (y) { return y.name !== g.to && y.q.n; })[0]; out.eg.push({ r: x.ix, c: g.c, was: x.name, to: g.to }); } }); return out;
    }, sheet: function (a1) {
      var by = {}, g = open(s), run; on(a1).forEach(function (x) { by[x.c] = by[x.c] || new Map(); x.at.forEach(function (y) { if (y.name !== x.to) by[x.c].set(y.name, x.to); }); });
      run = strolls(s, cols.filter(function (c) { return by[c]; }), R, {}, function (r, c, v) { if (v === "" || isFm(v)) return; var t = by[c].get(wordsAt(s, r, c, v)); if (t !== undefined) set(g, r, c, reworded(v, t)); }); run(ANY); return done(g);
    } };
  };
  // rows that stand more than once: each row's words made a number by the one rule lines are compared by (PORTAL.ledger.mix), and only rows
  // that share one read again and compared, so no text of 250,000 rows is kept
  TIDIES.once = function (s, a) {
    var cols = tidyCols(s, a), R = tidyRows(s, a), P = G.PORTAL, by = new Map(), of = new Map(), r = R[0], drops = {}, K = runs(s);
    var line = function (i) { see(cols.length); return cols.map(function (c) { return spaced(flat(String(under1(s, i, c)))); }); }, alike1 = function (x, y) { for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; };
    // the rows that go, in order; and the runs of one row kept, for the examples
    var gone = function (a1) {
      var k = a1.keep === "last" ? "last" : "first"; if (drops[k]) return drops[k]; if (k === "first") return drops[k] = Array.from(of.keys());
      var end = new Map(), l = []; of.forEach(function (f, i) { end.set(f, i); }); end.forEach(function (i, f) { l.push(f); }); of.forEach(function (f, i) { if (end.get(f) !== i) l.push(i); }); return drops[k] = l.sort(function (x, y) { return x - y; });
    };
    return { more: function (most) {
      for (; cols.length && r < R[1]; r++) {
        if (K && ((r = K.next(r)) < 0 || r >= R[1])) { r = R[1]; break; }
        if (most <= 0) return false; most -= cols.length; var x = line(r); if (x.every(P.profile.empty)) continue;
        var h = P.ledger.mix(x), b = by.get(h); if (b === undefined) { by.set(h, r); continue; }
        var l = typeof b === "number" ? [b] : b, f = -1; for (var i = 0; i < l.length && f < 0; i++) if (alike1(line(l[i]), x)) f = l[i];
        if (f >= 0) of.set(r, f); else by.set(h, l.concat([r]));
      }
      return true;
    }, sum: function () {
      var eg = [], at = new Map(); of.forEach(function (f, i) { var q = at.get(f); if (!q) { if (eg.length >= EGS) return; at.set(f, q = { words: line(f), rows: [f], more: 0 }); eg.push(q); } if (q.rows.length < 4) q.rows.push(i); else q.more++; });
      return { n: of.size, rows: tidied(s, R), fm: 0, eg: eg };
    }, cuts: function (a1) { var l = null; return merges(s).some(function (q) { if (q[2] < 2) return false; l = l || new Set(gone(a1)); for (var i = q[0]; i < q[0] + q[2]; i++) if (l.has(i)) return true; return false; }); },
    sheet: function (a1) { return taken(s, gone(a1)); } };
  };
  // rows taken out wherever they stand (`list`: in order), in one pass: a band that loses none is shared as it is, the others keep their cells that
  // stay; where every row went is noted once (`tr`), so no formula, height or hidden row is rewritten more than an ordinary delete does
  function taken(s, list) {
    if (!list.length || list.length >= s.n) return s;
    var P = [], ct = s.ct.map(function (x) { return x.slice(); }), bands = [], j = 0, at = 0, i;
    list.forEach(function (r, k) { var e = P[P.length - 1]; if (e && e[2] === null && e[1] === r - 1) { e[1] = r; at = r + 1; return; } if (r > at) P.push([at, r - 1, k ? -k : 0]); P.push([r, r, null]); at = r + 1; }); if (at < s.n) P.push([at, s.n - 1, -list.length]); P.still = 1;
    s.bands.forEach(function (b, k) {
      var z = s.at[k] + b.n, from = j; while (j < list.length && list[j] < z) j++; if (from === j) { bands.push(b); knit(bands, bands.length - 1); return; } if (j - from === b.n && !b.h) return;
      var out = new Uint8Array(b.n), nb = { n: b.n - (j - from), c: [] }; for (i = from; i < j; i++) out[list[i] - s.at[k]] = 1;
      b.c.forEach(function (arr, slot) {
        if (!arr) return; see(b.n); var hs = b.h && b.h[slot] ? b.h[slot].slice() : null, to = [];
        for (var x = 0; x < arr.length; x++) if (!out[x]) to.push(arr[x]); else if (hs && typeof arr[x] !== "string") tally(ct, hs, slot, kinds(arr[x]), -1);
        nb.c[slot] = to; if (hs) (nb.h = nb.h || [])[slot] = hs;
      });
      if (b.x) { nb.x = new Uint8Array(nb.n); for (i = 0, k = 0; i < b.n; i++) if (!out[i]) nb.x[k++] = b.x[i]; }
      if (nb.n) { bands.push(nb); knit(bands, bands.length - 1); }
    });
    return rowsDone(s, bands, P, ct);
  }
  // one act's walk, kept with its sheet (the last asked alone): what only chooses among what was found (which one is kept, a group left out)
  // asks for no other
  function walkOf(s, a) {
    var key = JSON.stringify([a.k, a.cols, a.head ? 1 : 0, a.as, a.by, a.from, a.also ? 1 : 0, a.flat ? 1 : 0]), had = AHEAD.get(s); if (had && had.key === key) return had.w;
    var w = TIDIES[a.k](s, a); AHEAD.set(s, { key: key, w: w }); return w;
  }
  function ahead(s, a) { var w = walkOf(a.apart && TAKESAPART[a.k] ? asunder(s) : s, a); return { more: w.more, sum: function () { return w.sum(a); } }; }
  function whyTidy(s, a) {
    if (!tidyCols(s, a).length) return SAY.cols; if (a.k === "parts") { if (!String(a.by == null ? "" : a.by)) return SAY.sign; return merges(s).some(function (q) { return tidyCols(s, a).some(function (c) { return q[1] <= c && q[1] + q[3] - 1 > c; }); }) ? SAY.merged : ""; }
    if (a.k !== "once") return ""; if (s.low) return SAY.low; var w = walkOf(s, a); w.more(ANY); return w.cuts(a) ? SAY.merged : "";
  }
  Object.keys(TIDIES).forEach(function (k) { ACTS[k] = function (s, a) { if (whyTidy(s, a)) return s; var w = walkOf(s, a), n; w.more(ANY); n = w.sum(a).n; return n ? w.sheet(a) : s; }; });
  // ---- a sheet's own tables, by their headings (step FS1; the owner, 23 December 2026, D-29: "a dropdown to select the header, rather than ...
  // click, click, click, click"). Asked by the card that builds a formula, on a sheet and, through the seam, on a slide's table.
  //   tables(s, head)       [{ r: the headings' row (-1: none), a, b: its first and last row under them, c0, c1, heads: [words] (null: no headings) }]:
  //                         the first row's table first, then a list kept to its right or below, a wholly empty column or rows apart (a column of formulas with no heading yet, one being made, parts them too). `head`: the
  //                         first row is the headings, whatever the sheet's own switch says. A lower or later start is a table only where its first
  //                         row reads as headings (words, no figure, none twice); else it is more rows of the one above. A row that says Total at the
  //                         foot, and the table's own total row, are no rows of it. Kept with the sheet; a band is read again only when it changed
  //   trial(s, text, r, c, nf, over)   what a formula would show in a cell, before it is put there: { v, t }; nothing is laid on the sheet (`over`: other words supposed in some cells, step R-Form-2)
  //   found(s, key, look)   how many rows' value in one column ({ c, r0, r1 }) stands in another, in runs: { more(rows) -> true when done, sum() -> { yes, no } }
  //   made(s, c)            what makes a column (step FV2): { own: true } worked out by the source; { r, text, n, of } a formula, as its first row reads it, in n of its `of` filled cells; null: typed
  //   listed(s, c, r0, r1)  what a column shows, each once, the most met first: [[words, how many]]
  var TABS = new WeakMap(), BARES = new WeakMap(), TOTAL = /^\s*(grand |sub-?)?(totals?|totaux|totales|sum|somme|suma)( g[e\u00e9]n[e\u00e9]ral)?\s*:?\s*$/i;
  // the rows of band k that hold nothing in the columns c0..c1 (true: none of them does), kept with the band while it stands
  function bareIn(s, k, c0, c1) {
    s = shown(s);
    var band = s.bands[k], slots = s.co.slice(c0, c1 + 1), key = slots.join(), had = BARES.get(band), out = [], L, i, j, v; if (!had) BARES.set(band, had = {}); if (had[key]) return had[key];
    L = slots.map(function (x) { return band.c[x]; }).filter(Boolean); if (!L.length) return (had[key] = true);
    for (i = 0; i < band.n; i++) { for (j = 0; j < L.length; j++) { see(1); v = L[j][i]; if (typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== "") break; } if (j === L.length) out.push(i); }
    return (had[key] = out.length === band.n ? true : out);
  }
  // whether a column holds nothing under the first row (its heading aside): a band at a time, kept with the band (step TE2c)
  function bare(s, c) {
    for (var k = 0, q; k < s.bands.length; k++) { q = bareIn(s, k, c, c); if (q !== true && (k || q[0] === 0 || q.length < s.bands[0].n - 1)) return false; }
    return true;
  }
  // what a column is made by (step FV2; the owner: "If a column is created using a formula, use the F icon"): most of its filled cells under the heading hold a formula, and most of those one and the
  // same, each reading its own row. How many hold one is counted already, how many are filled is kept with the bands; of the formulas LOOKED rows, spread over the column, are read, never all of them
  var MADE = new WeakMap(), LOOKED = 64;
  function made(s, c) {
    var kept1 = MADE.get(s); if (!kept1) MADE.set(s, kept1 = {}); if (kept1[c] !== undefined) return kept1[c]; return (kept1[c] = made1(s, c));
  }
  function made1(s, c) {
    if (c < 0 || c >= s.m) return null; if (s.ro && s.ro[s.co[c]] && !(s.mk && s.mk[s.co[c]])) return { own: true };
    var n = (s.ct[0][s.co[c]] || 0) - (isFm(val(s, 0, c)) ? 1 : 0), full = 0, k, q, i, r, v, r0 = -1, text = "", all = 0, one = 0, to = s.n - 1; if (n < 1 || (n < 2 && to > 1)) return null;
    for (k = 0; k < s.bands.length; k++) { q = bareIn(s, k, c, c); full += q === true ? 0 : s.bands[k].n - q.length; } if (stands(s, 0, c)) full--; if (n * 2 <= full) return null;
    // the formula they share is the first one's, else the second's: a running total or a change to the row above often begins with a line of its own (step SO1)
    for (k = 0; k < 2; k++) {
      for (r = r0 + 1 || 1, r0 = -1; r < s.n && r0 < 0; r++) { see(1); if (isFm(val(s, r, c))) r0 = r; } if (r0 < 0) return null; text = fmSeen(s, val(s, r0, c)); all = one = 0;
      for (i = 0; i < Math.min(LOOKED, to); i++) { r = to <= LOOKED ? i + 1 : 1 + Math.floor(i * to / LOOKED); see(1); v = val(s, r, c); if (!isFm(v)) continue; all++; if (F().shift(text, r - r0, 0) === fmSeen(s, v)) one++; }
      if (one * 2 > all || !all) return { r: r0, text: text, n: n, of: full };
    }
    return null;
  }
  function tables(s, head) {
    var key = head ? 1 : 0, had = TABS.get(s); if (had && had[key]) return had[key]; if (!had) TABS.set(s, had = {});
    var out = [], V = values(s), end = body(s)[1], c, g, on = function (c) { if (stands(s, 0, c)) return true; if (c && s.n > 1 && isFm(val(s, 1, c))) return false; for (var k = 0; k < s.bands.length; k++) if (bareIn(s, k, c, c) !== true) return true; return false; };
    if (!head && !V.head) { had[key] = [{ r: -1, a: 0, b: end - 1, c0: 0, c1: s.m - 1, heads: null }]; return had[key]; }
    var word = function (r, c) { return String(shows(s, r, c)).trim(); }, same = function (t) { return G.PORTAL.sources ? G.PORTAL.sources.header(t) : t.toLowerCase(); };
    function part(c0, c1) {                                             // the columns c0..c1, each of them holding something: their rows as blocks
      var from = -1, was = null, R = TR(), close = function (a, b) {
        var t = null, L = [], c, r, seen = {}, fine, fig = false; b = Math.min(b, end - 1); if (b < a) return;
        if (a === 0) t = { r: 0, a: 1, b: b, c0: c0, c1: c1 };
        else {
          for (c = c0; c <= c1; c++) if (stands(s, a, c)) L.push(c);
          fine = b > a && L.length > (c1 > c0 ? 1 : 0) && L[L.length - 1] - L[0] === L.length - 1 && L.every(function (c) { var t = word(a, c), h = same(t), ok = !!h && !seen[h] && !R.tnum(t) && !R.tdate(t) && !isFm(val(s, a, c)); seen[h] = 1; fig = fig || !!(R.tnum(word(a + 1, c)) || R.tdate(word(a + 1, c))); return ok; });
          if (fine && (!was || fig || was.c0 !== L[0] || was.c1 !== L[L.length - 1] || was.heads.some(function (h) { return seen[same(h)]; }))) t = { r: a, a: a + 1, b: b, c0: L[0], c1: L[L.length - 1] };
        }
        if (!t) { if (was) was.b = b; return; }
        // a column at the table's edge with a heading and nothing under it yet, or with no heading, is one being made: no part of the list beside it
        var idle = function (c) { if (!word(t.r, c)) return c > 0; for (var k = bandOf(s, t.a), i; k < s.bands.length && s.at[k] <= t.b; k++) if (bareIn(s, k, c, c) !== true) for (i = Math.max(t.a, s.at[k]); i <= t.b && i < s.at[k] + s.bands[k].n; i++) { see(1); if (stands(s, i, c)) return false; } return true; };
        while (t.c1 > t.c0 && idle(t.c1)) t.c1--; while (t.c0 < t.c1 && idle(t.c0)) t.c0++;
        t.heads = []; for (c = t.c0; c <= t.c1; c++) t.heads.push(word(t.r, c)); was = t; out.push(t);
      };
      for (var k = 0, i, B, at; k < s.bands.length; k++) {
        B = bareIn(s, k, c0, c1); at = s.at[k]; if (B === true) { if (from >= 0) { close(from, at - 1); from = -1; } continue; }
        for (i = 0, r = 0; i <= B.length; i++) { var stop = i < B.length ? B[i] : s.bands[k].n; if (stop > r && from < 0) from = at + r; if (i < B.length && from >= 0) { close(from, at + stop - 1); from = -1; } r = stop + 1; }
      }
      if (from >= 0) close(from, s.n - 1);
    }
    var r = 0; for (c = 0; c < s.m; c = g + 1) { g = c; if (!on(c)) continue; while (g + 1 < s.m && on(g + 1)) g++; part(c, g); }
    out.forEach(function (t) { for (var c = t.c0; c <= t.c1 && t.b > t.a; c++) if (stands(s, t.b, c)) { if (TOTAL.test(word(t.b, c))) t.b--; break; } });
    out = out.filter(function (t) { return t.b >= t.a; }); return (had[key] = out);
  }
  // (step R-Form-2) with `over` [[row, column, words]]: what it would show if those words stood in those cells, asked of a sheet beside this one, so the sheet and all that is worked out of it stay as they are
  function supposed(s, over) { var to = s; over.forEach(function (q) { if (q[1] < s.m && q[2] !== shows(to, q[0], q[1])) to = act(to === s ? Object.assign({}, s) : to, { k: "put", at: [q[0], q[1]], t: q[2] }); }); return to; }
  function trial(s, text, r, c, nf, over) { if (over) s = supposed(s, over); if (s.lk && r && takes(s, s.co[c])) text = guarded(text); var x = calc(s).trial(text, r, c, nf); var y = { v: x.v, t: TR().tword({ t: x.t, nf: nf || undefined, fm: text, calc: 1 }, undefined, null, false).t, aw: x.aw }; if (x.box) { y.box = x.box; y.rows = x.rows; } if (x.no) y.no = x.no; return y; }
  // ---- what the cell in hand has to do with an answer of several cells (step FN2), one rule for the line over the cells, the panel and every place that says it; null: nothing
  //   answer(s, r, c) -> { by: [row, column], box, fm } a cell the formula of another one fills
  //     | { box } the first cell of an answer
  //     | { no: the error, free: { n, box: [boxes] }, room: [rows, columns], go: [row, column] } an answer that cannot lie, and what helps: the typed cells in its way emptied, the rows it lacks put in, the other formula
  //     | { old: 1, box, t } a formula kept from before (9667) that answers something else once its cell is typed again
  // `most` ([rows, columns]) is what the place holds at the most. What a formula would answer is worked out once while what it shows is the same
  var ANSWERS = new WeakMap();
  function answer(s, r, c) {
    var v, x, y, q, k, had, out = null, b; if (!(r < s.n && c < s.m)) return null; v = val(s, r, c);
    if (!isFm(v)) { y = v === "" || typeof v !== "string" && !v.t ? lies(s, r, c) : null; b = y && spill(s, r, c); return b ? { by: y.at, box: b, fm: raw(s, y.at[0], y.at[1]) } : null; }
    if (v.ff) return null; b = spill(s, r, c); if (b) return { box: b }; x = result(s, r, c); q = x && x.v && x.v.e === "#SPILL!" ? x.v.q || ["none"] : null; k = raw(s, r, c); if (!q && (v.fa || !F().before(k))) return null;
    had = ANSWERS.get(s) || {}; ANSWERS.set(s, had); y = r + "," + c + "," + (x ? x.t : "") + "," + (q || []).join(); if (y in had) return had[y];
    var T = q ? { box: x.v.size } : trial(s, k, r, c, v.nf), h = T.box ? T.box[0] : 1, w = T.box ? T.box[1] : 1; if (T.aw) return null;
    if (!q) out = T.box || T.t !== (x ? x.t : "") ? { old: 1, t: T.t, box: { r0: r, r1: r + h - 1, c0: c, c1: c + w - 1 } } : null;
    else {
      out = { no: x.v }; if (q[0] === "lies") out.go = [q[3], q[4]]; if (q[0] === "merge") out.go = [q[1], q[2]];
      if (q[0] === "cell" && T.box) {
        var z = Math.min(s.n, r + h) - 1, g = Math.min(s.m, c + w) - 1, l = [], n = 0, i, a, e; if (g > c) l.push({ r0: r, r1: r, c0: c + 1, c1: g }); if (z > r) l.push({ r0: r + 1, r1: z, c0: c, c1: g });
        l.forEach(function (p) { for (i = p.c0; i <= p.c1; i++) for (e = bandOf(s, p.r0); e < s.bands.length && s.at[e] <= p.r1; e++) { a = s.bands[e].c[s.co[i]]; if (!a) continue; for (var j = Math.max(p.r0, s.at[e]), u = Math.min(p.r1, s.at[e] + s.bands[e].n - 1); j <= u; j++) if (a[j - s.at[e]] !== "" && stood1(a[j - s.at[e]])) n++; } });
        out.free = { n: n, box: l };
      }
      if ((q[0] === "room" || q[0] === "foot") && !(s.most && (s.n + q[1] > s.most[0] || s.m + q[2] > s.most[1]))) out.room = [q[1], q[2]];
    }
    return (had[y] = out);
  }
  function stood1(v) { return typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== ""; }      // a cell that holds something of its own, a format or a colour alone is nothing
  // what the panel says of a formula tried in a cell: its words, what is wrong with it, and how many cells it fills; rows and columns the act itself puts in are nothing wrong
  function tried(s, x) { var no = x.no && !(/^(room|foot)$/.test((x.no.q || [])[0]) && !(s.most && (s.n + x.no.q[1] > s.most[0] || s.m + x.no.q[2] > s.most[1]))) ? x.no : null, v = no || x.v; return { t: no ? no.e : x.t, e: v && (v.form || v.q ? v : v.e), box: x.box && !no ? x.box : null, rows: x.box && !no ? x.rows : null }; }
  function found(s, key, look) { see((look.far ? 0 : look.r1 - look.r0) + key.r1 - key.r0 + 2); return calc(s).found(key, look); }
  function listing(s, c, r0, r1) {
    var had = new Map(), out = [], r, t; for (r = r0; r <= r1; r++) { t = String(shows(s, r, c)); had.set(t, (had.get(t) || 0) + 1); }
    see(r1 - r0 + 1); had.forEach(function (n, t) { out.push([t, n]); }); return out.sort(function (a, b) { return b[1] - a[1]; });
  }
  Object.assign(G.PORTAL.cells, { asks: asks, saidOf: function (s, c, n) { var A = asks(s, c); return { count: n, old: !!A.now && A.top < A.now, kept: kept9(s, c) }; }, byAsk: function (s) { return sorts(s, 1).by; }, dyes: dyes, dyesIn: dyesIn, dyed: dyed, owner: owner, spill: spill, stands: stands, copied: copied, stayed: stayed, sparks: sparks, figd: function (s, c) { return figd(s, c); }, footRow: footRow, adds: addsUp, addsAlike: addsAlike, addsKnown: addsKnown, addsHeld: addsHeld, addsSaid: addsSaid, addsKept: addsKept, addsDone: addsDone, footText: footText, sumRow: sumRow, perSet: function (s, slot) { return (s.tn || {})[slot]; }, perNoted: perNoted, averaged: averaged, footTyped: function (was, s) { return footTyped(was, s) ? SAY.footTyped : ""; }, tables: tables, trial: trial, tried: tried, answer: answer, found: found, listed: listing, bare: bare, made: made, runs: runs, rowsFrom: function (s, r, h) { return places1(s, runs(s), r, h); }, writes: writes, readAs: readAs, offer: offer, wordy: wordy, stood: stood, filterOf: filterOf, filterAs: filterAs, ahead: ahead, brings: brings, between: between, wordFor: wordFor, jump: jump, block: block, last: last, beside: beside, lines: lines, says: says, follow: follow, steps: steps, asOne: asOne, sumsUnits: sumsUnits, summed: summed, totalled: totalled, foots: foots, kind: kind, totals: totals, worn: worn, percent: percent, seek: seek, replaced: replaced, lands: function (s, a) { var q = carryOf(s, a); return q && carryBox(q); } });
  /*>app*/
})();
