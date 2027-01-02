// The sheet itself: how a sheet of any size is held, what a cell holds, says and wears, and every change a person makes to it. Values in, values out: an act
// gives a new sheet and never changes the one it was given.
// It is one closed function of rules that ask each other (`cellsSheet`). It is called once, by the old script that hangs what it gives; what it keeps between two
// calls (the results worked out, which rows show, which columns are averaged ...) stands inside it, once, and goes with the sheet it was read from.
// What it needs of others is handed in (`ask`), and asked each time a rule runs: some of it comes later, and a downloaded file has not all of it. The rules a
// downloaded file leaves out hand theirs in by `theirs`, once they are read; where they are not there, the rules here go without them (`typeof app.x`).
//
// How a sheet is held. The table's own shape, { rows: [[cell]], cw, rh }, is an object a cell: twelve and a half million of them at 250,000 rows by 50 columns, and
// a copy an act. A sheet is held so that a plain cell costs its words alone and an act shares what it does not touch: `Sheet` and `Band`, below. An act copies the
// list of bands, the band it writes in and that band's one column: a cell typed there visits about a thousand values, never the sheet. Nobody outside this
// file and the rules a downloaded file leaves out reads that shape. No ceiling: a sheet holds what its device's memory holds.
import type { Cell, FormulaRules, Loose, Raw, Said } from '@madav-studio/ground-figures';
import type { Edge } from '@madav-studio/ground-values';
import type { cellsTableRules } from './cells-table-rules.ts';

// A cell as it is held: its words alone, or an object where it holds more than words, by the table's own keys, with a formula's own `g`, `sh` and `so`: how many
// changes of rows and columns there were when it was written, how far it was filled from where it was typed, and the sorts it went through.
export type Kept = Raw;
// Up to 256 rows of a sheet: `c` its cells a column, by the column's own number, top to bottom; a column of it never typed is not there at all. `h` how many cells
// of each column hold each kind of thing beyond words (`KINDS`); `x` a mark for each row a filter leaves out, set as the filter is pressed, so typing hides none.
export interface Band { n: number; c: Kept[][]; h?: number[][]; x?: Uint8Array }
// Where lines went in one change, in pieces: the lines from..to stand `by` further on; null: they are gone. `still`: many rows taken out in one pass.
export type Pieces = ([from: number, to: number, by: number | null][]) & { still?: Raw };
// One change of the rows and columns: pieces of each, how large the sheet was before it, and what an order to look at, a range carried or columns slid need besides.
export interface Change { rows?: Pieces | null; cols?: Pieces | null; n: number; m: number; look?: 1; kcols?: Pieces | null; [more: string]: any }
// What names lines by their places, as it stood when it was set (`g`: how many changes there were then); it is read through every one since.
export interface Placed { l: Raw[]; g: number }
// A sheet: `n` rows and `m` columns; `bands`, `at` the first row of each; `co` the columns' own numbers in the order they stand, `free` the next one, `ko` the kept
// order where another one is looked at; `cw`, `rh` widths a column, and the heights that were set, by row; `ct` the counts of `KINDS` a column; `mg` merges
// [row, column, rows, columns], `hr` hidden rows; `tv` the table's own values (header row, style, filters ...), their columns by their own numbers; `wr` what whole
// columns wear; `tr` the changes of rows and columns since it was read in; `mv` whether rows (1) or columns (2) stand elsewhere since; `og` groups made by hand.
// On a data source's sheet: `own` its id, `way` the columns its file made figures, `lk` why its data is not changed here, `ro` the columns that are worked out.
export interface Sheet {
  n: number; m: number; bands: Band[]; at: number[]; co: number[]; free: number; ko?: number[] | null; cw: number[]; rh: Record<number, number>; ct: number[][];
  mg: Placed | null; hr: Placed | null; tv: Loose | null; wr: Record<number, Worn> | null; tr: Change[]; mv?: number; og?: Raw; own?: string; lk?: string; [more: string]: any;
}
// What a cell or a whole column wears: a look, a number format, borders, a role.
export interface Worn { f?: Raw; nf?: Raw; bd?: Raw; r?: string; [kind: string]: Raw }
// A range of cells, first and last row and column; a selection, where it began and where it ends; a merged cell [row, column, rows, columns].
export interface Box { r0: number; r1: number; c0: number; c1: number }
export interface Selection { by: 'cells' | 'cols' | 'rows' | 'all'; a: number[]; b: number[] }
export type Merge = Raw[];
// An act: its kind `k`, and what that kind asks for.
export interface Act { k?: Raw; [more: string]: any }
// An act at work: the sheet it was given, its own copy of the bands and which of them it has made, the counts it keeps.
export interface Work { s: Sheet; bands: Band[] | null; mine: Record<number, Record<number, 1>>; ct: number[][] | null; under?: number }
// The rows that show while a filter is on, as runs.
export interface Runs { n: number; rows: number[]; size: number; has(r: number): boolean; many(a: number, z: number): number; next(r: number): number; back(r: number): number; each(a: number, z: number, fn: (from: number, to: number) => void): void; list(a: number, z: number): number[] }
// What the old script hands in: the canvas's rules, the one formula engine, a table's rules (`cellsTableRules`), each asked when it is needed; the sentences of
// why something cannot be done, and the table of the acts that tidy columns, which the rules a downloaded file leaves out fill; what the page holds.
export interface SheetAsk {
  canvas(): Loose; formula(): FormulaRules; rules(): ReturnType<typeof cellsTableRules>;
  readonly SAY: Record<string, string>; readonly TIDIES: Record<string, (s: Sheet, a: Act) => Raw>;
  chance(): number;                                                   // a figure by chance, from 0 to under 1: where the numbers of the sheets that hold RAND begin
  readonly page: { shell(): Loose | undefined; grid(): Loose; plot(): Loose | undefined; names(): Loose; exact(): Loose | undefined; ingest(): Loose | undefined; cells(): Loose };
}

//
// What it answers. What a downloaded file leaves out adds acts of its own (`tie`, `untie`, `fold`, `carry`, the tidying of columns) by `ACTS`.
//   sheet(o)              a sheet from the table's shape (rows of cells or of plain words), cleaned: every row as wide as the
//                         widest, at least one cell; a sheet handed in is itself
//                         nothing a table holds is lost: every key of its cells, its merges and its own values
//   table(s)              the sheet in the table's shape, word for word what the table's cleaner gives for it (canvas.table):
//                         table(sheet(T)) is T. A cell an object: for small sheets (a slide, a download), never a large one
//   more(s, r0?, r1?)     what those rows hold beyond their words, as short lists: { fm: [[r, c, text]], f: [[r, c, look]] }; `sheet`
//                         reads them back with the rows of words ({ rows, at?, n?, fm, f, cw, rh }: `at` the sheet's row of each
//                         row of words where empty rows were left out). What a record keeps of a sheet and
//                         each only where there is one: nf, bd, runs, r [[r, c, value]], mg [[r, c, rows, columns]],
//                         hr [row], and with the first row tb, the table's own values with their columns by place; wr [column, { f?, nf?,
//                         bd? }], and 0 for a cell's value where it has none beside its column's. `word` (more(s, r0, r1, word)): how a save tidies words
//   blank(rows, cols)     a sheet of empty cells
//   reaches(s)            the columns of other data sources its formulas read, each once: [{ c: the column that reads, to: the source's id, key }];
//                         a sheet of a data source says whose it is (`own`, handed in with `sheet(o)`), so none reads itself. What is typed names a
//                         source by its name; it is held by its id (formula.home) and `raw` says the names as they are now
//   rows(s), cols(s)      how many
//   cell(s, r, c)         a cell as the table's (its merge too: cs?, rs?), read and never changed;  raw(s, r, c) what is typed in it (a formula its text);
//   look(s, r, c)         its look or null;  width(s, c), height(s, r) in inches (0: as it comes);  heights(s) the heights that
//                         were set, [[row, inches]] in the rows' order
//   shows(s, r, c)        what a cell shows: a formula its result, worked out when first asked and kept with the sheet (who reads
//                         whom is noted, so a later act forgets only what read the cells it changed)
//   reread(s, text, id, was, now)   a formula of another sheet that reads this one by its cells, said anew for the rows and columns put in, taken out and moved here; moved(s): whether any were
//   shifts(s)             whether rows (1) or columns (2) stand elsewhere than as the sheet was read in, whatever it holds
//   area(s, r0, r1, c0, c1) the values of those cells as a formula reads them (what a formula of another sheet is answered with); a whole column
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
//   box(s, sel)           the cells a selection covers on the sheet as it now stands: { r0, r1, c0, c1 }; several ranges are a list: a list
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
//     { k: "look", box, f }                          a look on the chosen cells: bold (`b`: 1 or 0), how its words stand
//                                                    (`al`: "left" | "center" | "right", "" as it comes); cleaned by the canvas's one rule
//     (what a table can be given on a slide, on a sheet; `box` one box or a list of them)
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
//     { k: "kd", cols, kind }                        what a person says of columns of figures: "sum" added up, "avg" averaged, null as the rule says
//     { k: "hide", what: "row" | "col", box }, { k: "show", what?, box? }
//     { k: "tie", what, box }, { k: "untie", what, box | all: 1 }   chosen lines grouped by hand, and no longer
//     { k: "fold", what?, at: [first, last]?, box?, level?, shut: 1 | 0 }   groups put away or brought back: those that begin and end there, those round the box, a whole level, else all
//     { k: "group", by } | { k: "group", shut }      by: a column or null; shut: words, "all" or null
//     { k: "filter", c, f }                          a table's filter ({ k: "v" | "gt" | "lt" | "bt" | "mo" | "top", ... }) or null; no `c`: every one cleared; `again`: 1 those there are pressed again
//     { k: "sort", by: [{ c, down? }] }              whole rows moved under the header row and over the total row (`head`: 1, here and in a filter: the first row is the headings by its place)
//                                                    While a filter is on every act is done to the rows that show and to them alone (`runs`)
//     { k: "replace", w, by, box?, cells?, whole?, cell?, caps?, in? }   `cells` what `find` gave; how many: as many as `find` answers
//     { k: "size", what, from, to, v }               the width of columns (the height of rows) from .. to in inches, as the table's
//                                                    (0: as it comes)
//                         A formula's references follow an insert, a delete and a move (`formula.moved`: #REF! where its
//                         cell is gone); a put, a paste, an edit and a fill change no other formula. A cell whose words change keeps
//                         what it wears (look, number format, borders, role); a merge grows by a line put in inside it and goes on
//                         from its first line left when one is taken out; a move that would tear one is not made (`why`)
//   said(s, r0?, r1?)     the sheet as words: every cell what it shows (a formula its result), rows of strings (what is saved, step
//                         DA4a2); with r0 and r1 only those rows
//   text(s, box)          the chosen cells as a spreadsheet program's clipboard takes them: tabs and new lines, a formula its result
//   fit(s, c)             the width in inches that holds the longest words of column c (the head's double click)
//   letters(s, c, r0?, r1?)  the longest words column c shows in those rows, in letters (a long column is fitted in runs)
//   wide(n)               the width in inches that holds n letters, by that same rule (a column with no width of its own is as
//                         wide as its heading and its cells need on screen)
//   why(s, a)             the words of what an act cannot do, by sizes alone ("" when it can do all of it)
//   body(s)               the rows between the header row and the total row: [first, one past the last]
//   tells(s, r, c, o?), tone(s, r, c, o?), edges(s, r, c, o?)   what one cell says, wears and how its value colours it, and the edges round it, asked for that
//                         cell alone as it is drawn (written where they stand below); groups(s, rows?), subtotal(s, group, c, rows?, o?) likewise
//   order(s, st, memo)    sort, filter and search as an order over the rows, nothing moved;  find(s, w, o) where something stands
//   an answer that fills several cells stands in its formula's cell alone, and the cells it lies over hold nothing: `lies(s, r, c)` -> { v, t, at: [the row, the column of its formula] },
//                         null where none does; `lying(s)` -> [[row, column, how many rows, how many columns]]; `shown(s)` the sheet with those words in their cells, for whatever only reads it. An act that
//                         would write in such a cell is not done (`why`). A record keeps where they lie beside its words (`ov`), so that read again they are no typed words
//   visits()              how many values the acts have visited since the page began (the budget's count, never a time)
export function cellsSheet(ask: SheetAsk) {
  // What the rules a downloaded file leaves out hand in (`theirs`); none of it in such a file.
  var app: Loose = {};
  // (`ANYS.cell`: the letters a cell of a data source's sheet holds, `LIMITS.long`; a slide's table its own 120)
  var seen = 0, BAND = 256, hit: Raw = null, ANY = Infinity, ANYS = { rows: ANY, cols: ANY, cell: 32767 }, SRC = new WeakMap();      // `SRC`: how the words of a sheet read as they are asked are read (`lazy`)
  var SAY = ask.SAY, TIDIES = ask.TIDIES;
  var C = ask.canvas, F = ask.formula, TR = ask.rules;                 // the canvas, the one formula engine, a table's rules: the one cleaner of a cell and of a table's values
  function see(k: number): void { seen += k; }
  function whole(v: Raw, lo: number, hi: number): number { v = Math.floor(+v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo; }
  // words of several lines as one line: what is looked for, compared, put in order or said in a list reads a new line as a space; a cell without one costs a look and nothing more
  function flat(t: string): string { return t.indexOf("\n") < 0 ? t : t.replace(/\s*\n\s*/g, " "); }
  function words(t: Raw): Raw { t = String(t == null ? "" : t); return (t.indexOf("\r") < 0 ? t : t.replace(/\r\n?/g, "\n")).slice(0, C().LIMITS.long); }      // a new line in a cell is one mark, \n 
  function isFm(v: Kept): boolean { return typeof v !== "string" && typeof v.fm === "string"; }
  // what a cell can hold beyond its words, by the table's own keys: a formula, a look, a number format, borders, runs of
  // words, a role. Each is counted a column (`ct`) and a column of a band (`h`), in this order
  var KINDS = ["fm", "f", "nf", "bd", "runs", "r", "wide"], NK = KINDS.length;      // ("wide": a formula that may fill several cells, told by its shape, formula.wide)
  function kinds(v: Kept): number { return typeof v === "string" ? 0 : (typeof v.fm === "string" ? 1 : 0) | (v.f !== undefined ? 2 : 0) | (v.nf !== undefined ? 4 : 0) | (v.bd !== undefined ? 8 : 0) | (v.runs ? 16 : 0) | (v.r ? 32 : 0) | (typeof v.fm === "string" && F().fills(v) ? 64 : 0); }
  function tally(ct: number[][], hs: number[], slot: number, b: number, by: number): void { for (var i = 0; i < NK; i++) if (b & (1 << i)) { ct[i][slot] += by; hs[i] += by; } }
  function counts(m: number): number[][] { return KINDS.map(function () { return noughts(m); }); }
  function kept(q: Raw): Raw { return kinds(q) ? q : q.t; }                      // a cell that holds no more than its words is its words alone
  // a cell as it is kept: its words alone, or an object where it holds more. A cell typed: "=" and something after it is a formula
  // (its words are its result, worked out when it shows). `w` what the cell wears and keeps when its words change (`wears`): its
  // look, its number format, its borders, its role
  function wears(v: Kept): Raw { return typeof v !== "string" && kinds(v) & 46 ? v : undefined; }
  function dress(q: Raw, w: Worn): Raw { if (w.f !== undefined) q.f = w.f; if (w.nf !== undefined) q.nf = w.nf; if (w.bd !== undefined) q.bd = w.bd; if (w.r) q.r = w.r; return q; }
  // what a column wears: a look, a number format or borders put on a whole column are held once, for the column (`wr`, by its own
  // number), never a cell each; a cell's own stands before it, and one that has none where its column has says so (0). `eff` what a
  // cell shows it wears, `clad` a cell that is to show `w` as it is kept beside its column's `W`
  var DRESS = ["f", "nf", "bd"], BARE = {}, MOST = 256;
  function wornBy(s: Sheet, slot: number): Worn { return (s.wr && s.wr[slot]) || BARE; }
  function eff(v: Kept, W: Worn): Loose { var o: Loose = {}; DRESS.forEach(function (k) { var x = typeof v !== "string" && v[k] !== undefined ? v[k] : W[k]; if (x) o[k] = x; }); return o; }
  function same(a: unknown, b: unknown): boolean { return a === b || (!!a && !!b && JSON.stringify(a) === JSON.stringify(b)); }
  function clad(v: Kept, w: Worn, W: Worn): Raw {
    var y = typeof v === "string" ? { t: v } : Object.assign({}, v);
    DRESS.forEach(function (k) { if (same(w[k], W[k])) delete y[k]; else y[k] = w[k] === undefined ? 0 : w[k]; }); return kept(y);
  }
  // a formula typed from now on whose reading changed says so (`fa`: several cells where one value belongs are worked out one by one); one kept from before is worked out as it was. `of`: the cell
  // whose formula this is, said another way: it is what that one is
  function typed(t: Raw, w: Worn, s: Sheet | null, of?: Raw): Raw {
    t = t == null ? "" : String(t);
    var fm = t.trim(), q: Raw; if (!/^=./.test(fm)) return plain(t, w);
    fm = F().home(fm, s ? s.own : undefined); if (s && s.ko) fm = toKept(s, fm); q = { t: "", fm: fm.slice(0, C().LIMITS.fm).replace(/\n/g, " ") }; if (w) dress(q, w); if (s && s.tr.length) q.g = s.tr.length; if (of ? of.fa : F().before(q.fm)) q.fa = 1; return q;
  }
  // what is typed as the cell (r, c) keeps it: a figure typed into a cell written as a per cent is so many per cent (the table's `tper`)
  function entry(s: Sheet, r: number, c: number, t: Raw): Raw { var nf = r < s.n && c < s.m ? eff(val(s, r, c), wornBy(s, s.co[c])).nf : null; return nf ? TR().tper(t, nf) : t; }
  function plain(t: Raw, w: Worn): Raw { return w ? dress({ t: words(t) }, w) : words(t); }      // words carried as they are, never read as a formula
  // a formula filled or copied from another: the other's text and how far it went, shifted when it is asked
  function shifted(text: string, dr: number, dc: number, w: Worn, s: Sheet, of: Raw): Raw { if (s && s.ko && dc && /^\s*=./.test(text)) { text = F().shift(String(text).trim(), 0, dc); dc = 0; } var q = typed(text, w, s, of); if (isFm(q) && (dr || dc)) q.sh = [dr, dc]; return q; }
  // a cell read in: words alone stay a string; one that holds more is cleaned by the table's one cleaner (its merge is the sheet's, `mg`)
  function cellOf(c: Raw): Raw {
    if (typeof c === "string") return words(c);
    if (!c || typeof c !== "object") return "";
    if (!(c.fm || c.f || c.nf || c.bd || c.runs || c.r)) return words(c.t);
    return kept(TR().cellOf(Object.assign({}, c, { t: c.t == null ? "" : String(c.t), cs: 1, rs: 1 }), ANYS));
  }
  function inches(v: Raw): number { v = +v; return isFinite(v) && v > 0 ? Math.min(60, v) : 0; }
  function sizes(a: unknown, n: number): number[] { var out = []; for (var i = 0; i < n; i++) out.push(Array.isArray(a) ? inches(a[i]) : 0); return out; }
  function heights(a: Raw, n: number): Loose { var out: Loose = {}; if (a && typeof a === "object") Object.keys(a).forEach(function (k) { var v = inches(a[k]); if (v && +k >= 0 && +k < n && Math.floor(+k) === +k) out[+k] = v; }); return out; }
  function blanks(n: number): Raw[] { var a = new Array(n); for (var i = 0; i < n; i++) a[i] = ""; return a; }
  function places(n: number): number[] { var out = []; for (var i = 0; i < n; i++) out.push(i); return out; }
  function noughts(n: number): number[] { var out = []; for (var i = 0; i < n; i++) out.push(0); return out; }
  function isSheet(o: Raw): boolean { return !!o && typeof o === "object" && Array.isArray(o.bands) && Array.isArray(o.at) && Array.isArray(o.co); }
  // the sheet made: where each band begins, and how many rows that is
  function make(o: Raw): Raw { var at = [], k = 0; for (var i = 0; i < o.bands.length; i++) { at.push(k); k += o.bands[i].n; } o.at = at; o.n = k; return o; }
  // the sheet an act gives: what the act changed, the rest shared
  function next(s: Sheet, change: Loose): Raw { var o = make(Object.assign({}, s, change)), d = DICE.get(s); if (d !== undefined) DICE.set(o, d); return o; }
  // a table or a record's sheet read in. One made before per cents had one meaning (no mark `pc`) whose cells are written by a number format, or that holds a
  // table's values, is read once the new way by the table's own rule (`tmend`); a sheet in hand always reads that way, and says so where
  // it is handed on (`table`, `more`)
  // `most` ([rows, columns]): what the place holds at the most, a page's table: an answer of several cells puts rows and columns in up to there
  function sheet(o: Raw, most: Raw): Raw {
    if (isSheet(o)) return o;
    var s = readIn(o), T: Raw, M; if (!((o && o.pc === 1) || !(s.tv || holds(s, "nf")))) { T = table(s); delete T.pc; M = TR().tmend(T, ANYS); if (M !== T) s = readIn(M); }
    if (o && o.read) s.rd = 1;      // another sheet's formulas read this one by its cells: the rows and columns put in, taken out and moved are noted whatever it holds (`trOf`, `reread`)
    if (o && o.low) s.low = Math.max(1, Math.floor(+o.low) || 1);      // a file's sheet whose headings do not stand in its first row: `whyLow`
    if (o && o.lead) s.lead = 1;      // a data source's sheet whose first row is no row of headings (none, or further down): a formula reads its cells as the file does (`source`)
    if (o && o.tg) s.tg = String(o.tg);      // the language its workbook writes months and days in, kept with the sheet (`more`)
    if (o && o.said) s.said = o.said;      // the names as its file says them again on each page (`addNames`)
    if (o && o.all) s.all = 1;      // its reader has the title and total rows counted ("Count them"): a row that adds up others is a row like any other (`addsUp`)
    if (Array.isArray(most)) s.most = most; if (o && o.own) s.own = String(o.own); return pressed0(s);      // whose it is first, then its filters pressed once, as they were kept 
  }
  function pressed0(s: Sheet): Raw { return s.tv && s.tv.fl ? marked(s) : s; }
  function readIn(o: Raw): Raw {
    o = o && typeof o === "object" ? o : {};
    var R = Array.isArray(o.rows) ? o.rows : [], n = Math.max(1, R.length), m = 1, bands: Raw[] = [], i, j, k, from = null;
    // `at` (a sheet kept as its words and short lists, `more`): the sheet's row each row of words stands on; the rows between are empty
    if (Array.isArray(o.at) && o.at.length === R.length && R.length) {
      n = Math.max(whole(o.n, 1, ANY), whole(o.at[R.length - 1], 0, ANY) + 1); from = new Int32Array(n).fill(-1);
      for (i = 0; i < R.length; i++) { k = whole(o.at[i], 0, n - 1); if (from[k] < 0) from[k] = i; }
    }
    for (i = 0; i < R.length; i++) if (Array.isArray(R[i])) m = Math.max(m, R[i].length);
    if (o.m !== undefined) m = Math.max(m, whole(o.m, 1, ANY));      // a record's sheet: as many columns as it had, as its rows (`n`)
    var ct = counts(m), spans = [], plain1 = o.plain === 1 && n > 0 ? app.plainly(R, from, n, m, bands) : false;      // `plain`: the rows are words alone, a record's: they are read when they are asked
    for (i = 0; i < n && !plain1; i += BAND) {
      var len = Math.min(BAND, n - i), c = [], h: Raw = null;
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
    var poke = function (r: number, j: number, fn: Raw) {
      r = Math.floor(+r); j = Math.floor(+j); if (!(r >= 0 && r < n && j >= 0 && j < m)) return;
      var b = bands[Math.floor(r / BAND)], a = b.c[j] || (b.c[j] = blanks(b.n)), at = r - Math.floor(r / BAND) * BAND, was = a[at], to = kept(fn(typeof was === "string" ? { t: was } : Object.assign({}, was))), hs; see(1);
      a[at] = to; if (kinds(was) === kinds(to)) return;
      if (!b.h) b.h = []; hs = b.h[j] || (b.h[j] = noughts(NK)); tally(ct, hs, j, kinds(was), -1); tally(ct, hs, j, kinds(to), 1);
    };
    (Array.isArray(o.fm) ? o.fm : []).forEach(function (q: Raw) { if (!Array.isArray(q) || typeof q[2] !== "string" || !/^=./.test(q[2].trim())) return; poke(q[0], q[1], function (x: Raw) { var y = typed(q[2], x, null, x); y.t = x.t; if (q[3] === 1) y.ff = 1; return y; }); });
    (Array.isArray(o.fa) ? o.fa : []).forEach(function (q: Raw) { if (Array.isArray(q)) poke(q[0], q[1], function (x: Raw) { if (typeof x.fm === "string" && !x.ff) x.fa = 1; return x; }); });
    // the cells an answer lies over hold nothing of their own: the words they were kept with go to its formula (`ol`), which shows them where it cannot be worked out
    (Array.isArray(o.ov) ? o.ov : []).forEach(function (q: Raw) {
      if (!Array.isArray(q)) return; var r0 = whole(q[0], 0, n - 1), c0 = whole(q[1], 0, m - 1), h = Math.min(whole(q[2], 1, ANY), n - r0), w = Math.min(whole(q[3], 1, ANY), m - c0), ol = [], r, c, b, a, v, k; b = bands[Math.floor(r0 / BAND)]; a = b.c[c0]; v = a && a[r0 % BAND]; if (!v || typeof v.fm !== "string" || v.ff) return;
      for (r = 0; r < h; r++) { k = Math.floor((r0 + r) / BAND); ol.push([] as Raw[]); for (c = 0; c < w; c++) { b = bands[k]; a = b.c[c0 + c]; var x = a ? a[r0 + r - k * BAND] : ""; ol[r].push(typeof x === "string" ? x : x.t); if ((r || c) && x !== "") a[r0 + r - k * BAND] = typeof x === "string" ? "" : typeof x.fm === "string" ? x : kept(Object.assign({}, x, { t: "" })); } } see(h * w); v.ol = ol;
    });
    // what whole columns wear, [column, { f?, nf?, bd? }]; in the lists after it 0 is a cell that has none where its column has
    var wr: Raw = null;
    (Array.isArray(o.wr) ? o.wr : []).forEach(function (q: Raw) { var c = Array.isArray(q) ? Math.floor(+q[0]) : -1, w = c >= 0 && c < m ? eff(TR().cellOf(Object.assign({}, q[1], { t: "" }), ANYS), BARE) : BARE; if (Object.keys(w).length) (wr = wr || {})[c] = w; });
    ["f", "nf", "bd", "runs", "r"].forEach(function (k) {
      (Array.isArray(o[k]) ? o[k] : []).forEach(function (q) {
        if (Array.isArray(q) && q[2] === 0 && wr && wr[q[1]] && wr[q[1]][k]) { poke(q[0], q[1], function (x: Raw) { x[k] = 0; return x; }); return; }
        if (!Array.isArray(q) || !q[2]) return;
        poke(q[0], q[1], function (x: Raw) { var y: Loose = { t: x.t }; y[k] = q[2]; y = TR().cellOf(y)[k]; if (y !== undefined && !(k === "runs" && isFm(x))) x[k] = y; return x; });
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
    var to = make({ m: m, bands: bands, co: places(m), free: m, cw: sizes(o.cw, m), rh: heights(o.rh, n), ct: ct, mg: mg.length ? { l: mg, g: 0 } : null, hr: hr, tv: tv, wr: wr, tr: [] }); if (o.tb && o.tb.og && typeof app.tieRead === "function") to = app.tieRead(to, o.tb.og); return to;
  }
  // merges [row, column, rows, columns] in reading order as the table's cleaner reads them: cut at the edge; one that would lie over an
  // earlier one is none, nor one that starts under one. Counted by the columns it reaches across, never by its cells
  function laid(list: Raw, n: number, m: number): Raw[] {
    if (!list.length) return [];
    var down = new Float64Array(m).fill(-1), out: Raw[] = [];
    list = list.map(function (q: Raw) { var x = TR().cellOf({ t: "", rs: q[2], cs: q[3] }, ANYS); return [q[0], q[1], x.rs || 1, x.cs || 1]; })
      .filter(function (q: Raw) { return q[0] >= 0 && q[0] < n && q[1] >= 0 && q[1] < m && q[0] % 1 === 0 && q[1] % 1 === 0; }).sort(inOrder);
    list.forEach(function (q: Raw) {
      var rs = Math.min(q[2], n - q[0]), cs = Math.min(q[3], m - q[1]), c; if (rs < 2 && cs < 2) return; see(cs);
      for (c = q[1]; c < q[1] + cs; c++) if (down[c] >= q[0]) return;
      for (c = q[1]; c < q[1] + cs; c++) down[c] = q[0] + rs - 1;
      out.push([q[0], q[1], rs, cs]);
    });
    return out;
  }
  function inOrder(a: Merge, b: Merge): number { return a[0] - b[0] || a[1] - b[1]; }
  // what a sheet holds beyond its words, as short lists (what is kept with a record's words, never an object a cell): of the
  // rows r0..r1 (all of them when left out), each [row, column, value] (a formula's text, and 1 after it where a file worked it out);
  // the number formats, borders, runs and roles, the merges that start in those rows and the hidden rows among them,
  // each only where there is one, and with the sheet's first row its table's values (`tb`: their columns by place)
  // what whole columns wear, with the first row (`wr`: [column, { f?, nf?, bd? }]). `word`: how the words are tidied as they are
  // kept (spaces made one ...): the runs are cut to spell them still, and the words a filter, a group and a list name are tidied alike
  function more(s: Sheet, r0: number, r1: number, word: ((words: string) => string) | null): Loose {
    var out: Loose = { fm: [], f: [] }, a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), r = a, c, i;
    var add = function (k: Raw, x: Raw) { (out[k] || (out[k] = [])).push(x); };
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
    lying(s, [a, b]).forEach(function (q: Raw) { if (q[0] >= a && q[0] <= b) add("ov", q); });
    merges(s).forEach(function (q: Raw) { if (q[0] >= a && q[0] <= b && q[2] * q[3] > 1) add("mg", q.slice(0, 4)); });
    var tb = values(s); if (tb.hr) tb.hr.forEach(function (x: Raw) { if (x >= a && x <= b) add("hr", x); });
    if (a === 0 && Object.keys(tb).some(function (k) { return k !== "hr"; })) { out.tb = Object.assign({}, tb); delete out.tb.hr; if (word) out.tb = named(out.tb, word); }
    if (a === 0 && s.og) { out.tb = out.tb || {}; out.tb.og = app.tieKeep(s); }
    if (a === 0) for (c = 0; c < s.m; c++) if (wornBy(s, s.co[c]) !== BARE) add("wr", [c, wornBy(s, s.co[c])]);
    if (a === 0 && s.tg) out.tg = s.tg;
    if (a === 0 && (s.tv || holds(s, "nf"))) out.pc = 1;              // its figures are read the new way 
    return out;
  }
  // runs of words whose spaces were tidied: each letter of `to` stays with the run it stood in
  function spelled(runs: Raw, to: string): Raw[] {
    var src = "", own: Raw[] = [], out = [], p = 0, ws = /\s/; runs.forEach(function (r: Raw, i: number) { var t = String(r.t || ""); src += t; for (var k = 0; k < t.length; k++) own.push(i); });
    for (var j = 0; j < to.length; j++) {
      var gap = to.charAt(j) === " ", at; if (!gap) while (p < src.length && ws.test(src.charAt(p))) p++;
      at = own[Math.min(p, own.length - 1)]; p++; if (gap) while (p < src.length && ws.test(src.charAt(p))) p++;
      if (out.length && out[out.length - 1].i === at) out[out.length - 1].r.t += to.charAt(j); else out.push({ i: at, r: Object.assign({}, runs[at], { t: to.charAt(j) }) });
    }
    return out.map(function (x) { return x.r; });
  }
  function named(tb: Raw, word: (words: string) => string): Raw {
    var say = function (l: Raw) { return l.map(word); };
    ["fl", "dv"].forEach(function (k) { if (tb[k]) tb[k] = tb[k].map(function (r: Raw) { return r.v ? Object.assign({}, r, { v: say(r.v) }) : r; }); });
    if (tb.gb && tb.gb.shut) tb.gb = Object.assign({}, tb.gb, { shut: say(tb.gb.shut) }); return tb;
  }
  function blankBands(n: number): { n: number; c: never[]; }[] { var out = []; for (var i = 0; i < n; i += BAND) out.push({ n: Math.min(BAND, n - i), c: [] }); return out; }
  function blank(n: number, m: number): Raw {
    n = whole(n, 1, ANY); m = whole(m, 1, ANY); see(Math.ceil(n / BAND) + m);
    return make({ m: m, bands: blankBands(n), co: places(m), free: m, cw: noughts(m), rh: {}, ct: counts(m), mg: null, hr: null, tv: null, wr: null, tr: [] });
  }

  // ---- what a sheet holds
  var lastS: Raw = null, lastK = 0;
  function bandOf(s: Sheet, r: number): number {
    var at = s.at, k = lastS === s ? lastK : 0;
    if (!(at[k] <= r && r < at[k] + s.bands[k].n)) { var lo = 0, hi = at.length - 1; while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (at[mid] <= r) lo = mid; else hi = mid - 1; } k = lo; }
    lastS = s; lastK = k; return k;
  }
  function val(s: Sheet, r: number, c: number): Raw { var k = bandOf(s, r), a = s.bands[k].c[s.co[c]]; return a ? a[r - s.at[k]] : ""; }
  // a kept formula as it reads on this sheet: shifted from where it was filled, then through every insert, delete and move since
  // it was written (worked out once a cell and a sheet's history, then remembered)
  var NOW = new WeakMap();
  // ---- the order a source is kept in and the order one looks at. `s.co` is the order that shows; `s.ko`, only while another one is looked at, the order the
  // sheet is kept in. A formula is kept and worked out over the kept order alone, whatever counts places (INDEX(2:2,4), COLUMN, OFFSET, INDIRECT, a range that ends in a function) with it, so an order to look at
  // reaches no figure; what it reads as on the page (`fmSeen`) is said anew from it, and what is typed there is said in the kept order as it is put (`toKept`).
  //   seat(s) -> { shown: [the column that shows, of each kept one], kept: [the other way], out, back: the same as pieces (`went`) }
  var SEATS = new WeakMap();
  function runsTo(to: number[]): Raw[] { var P: Raw[] = [], q: Raw = null; to.forEach(function (x, i) { var d = x < 0 ? null : x - i; if (q && q[2] === d) q[1] = i; else P.push(q = [i, i, d]); }); return P; }      // where each line goes (-1: nowhere), in pieces
  function whereTo(a: number[], b: number[]): Raw[] { var at = new Map(); b.forEach(function (x, i) { at.set(x, i); }); return a.map(function (x) { return at.has(x) ? at.get(x) : -1; }); }
  function seat(s: Sheet): Raw {
    var had = SEATS.get(s.co); if (had && had.ko === s.ko) return had; had = { ko: s.ko, shown: whereTo(s.ko!, s.co), kept: whereTo(s.co, s.ko!), of: new WeakMap() }; had.out = runsTo(had.shown); had.back = runsTo(had.kept); see(s.m); SEATS.set(s.co, had); return had;
  }
  function koOf(ko: number[] | null, co: number[]): number[] | null { return ko && ko.some(function (x, i) { return x !== co[i]; }) ? ko : null; }
  function sayOnce(s: Sheet, text: string, P: Pieces, k: string): Raw { var O = seat(s), q = O[k]; if (!q || q.t !== text || q.n !== s.n) q = O[k] = { t: text, n: s.n, to: F().viewed(text, P, s.n, s.m) }; return q.to; }      // (the very text again, as a fill puts it in every row, is said once)
  function toKept(s: Sheet, text: string): Raw { return s.ko ? sayOnce(s, text, seat(s).back, "mine") : text; }
  function fmSeen(s: Sheet, v: Kept): Raw { return s.ko ? sayOnce(s, fmOf(s, v), seat(s).out, "seen") : fmOf(s, v); }
  // a formula's words after one change of the sheet's rows and columns: `kcols` where its columns went in the kept order (an order to look at has none and changes nothing); `vs`, `vb` the pieces from the kept order
  // to the one that showed and back, for a change made among the columns as they showed. `look` with `kcols`: that order became the kept one
  function stepped(text: string, q: Raw): Raw {
    var go = function (t: Raw) { return q.band ? F().slid(t, q.band, q.n, q.m) : F().carried(t, q.box, q.dr, q.dc, q.n, q.m); }, a, b;
    if (q.band || q.box) { if (!q.vs) return go(text); a = F().viewed(text, q.vs, q.n, q.m); b = go(a); return a === b ? text : F().viewed(b, q.vb, q.n, q.m); }
    // columns put in while another order shows: a range takes them in where they were put between two of its columns as it showed, as every range does, and nowhere else
    if (q.put) return F().viewed(text, q.kcols, q.n, q.m, function (c: number, lo: Raw, hi: Raw) { var i = q.put; return i.shown[c] === i.at - 1 && i.shown.slice(lo, hi + 1).indexOf(i.at) >= 0 ? places(i.n).map(function (j) { return i.k + j; }) : []; });
    if (!q.look && q.kcols && text.indexOf("HSTACK(") >= 0) return F().moved(text, q.rows, q.kcols, q.n, q.m).replace(/HSTACK\(((?:[^()"]+,)*#REF!(?:,[^()"]+)*)\)/g, function (m: number, l: Raw) { l = l.split(",").filter(function (x: Raw) { return x !== "#REF!"; }); return l.length > 1 ? "HSTACK(" + l.join(",") + ")" : l[0] || "#REF!"; });      // a range side by side less a column taken out whole
    return q.look ? (q.kcols ? F().viewed(text, q.kcols, q.n, q.m) : text) : F().moved(text, q.rows, q.kcols || q.cols, q.n, q.m);
  }
  var LASTS = new WeakMap();
  function lastTr(s: Sheet): Raw { var k = LASTS.get(s.tr); if (k === undefined) { for (k = s.tr.length; k && s.tr[k - 1].look && !s.tr[k - 1].kcols;) k--; LASTS.set(s.tr, k); } return k; }      // how many changes there were up to the last that a formula follows
  function fmOf(s: Sheet, v: Kept): Raw {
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
  // a formula of another sheet that reads this one by its cells ('#id'!B2), said anew for the rows and columns put in, taken out and moved here since
  // the sheet was read in: each such term goes through them as this sheet's own formulas do; `moved`: whether there were any
  function moved(s: Sheet): boolean { return s.tr.length > 0; }
  function apartOn(s: Sheet, i: number, t: Raw): string {      // an area that is several side by side by now: each goes on through the changes after it by itself
    t = /^=HSTACK\((.+)\)$/.exec(t)![1].split(",").map(function (x) { x = "=" + x; for (var j = i; j < s.tr.length; j++) x = stepped(x, s.tr[j]).replace(/HSTACK\(|\)/g, ""); return x.slice(1); }); return t.some(function (x: Raw) { return x.indexOf("#REF!") >= 0; }) ? "#REF!" : "HSTACK(" + t.join(",") + ")";
  }
  function reread(s: Sheet, text: string, id: Raw, was: Raw, now: Raw, out: Raw): Raw {      // `out`: rows of the sheet as they stood that no address may read: one that does stays as it is written 
    if (!s.tr.length) return text;
    return F().farAreas(text, id, function (area: Raw) { var t = "=" + area, i, q, R: Raw = out && out.length ? /^\$?[A-Z]*\$?(\d+)(?::\$?[A-Z]*\$?(\d+))?$/i.exec(area) : null; if (R && out.some(function (r: number) { return r + 1 >= +R[1] && r + 1 <= +(R[2] || R[1]); })) return false; for (i = 0; i < s.tr.length; i++) { q = s.tr[i];
      t = stepped(t, q); if (/\(/.test(t) && !/^=HSTACK\([^()]+\)$/.test(t)) t = "=#REF!"; if (/^=H/.test(t)) return apartOn(s, i + 1, t); }
      see(s.tr.length); return t.slice(1); }, was, now);
  }
  function rows(s: Sheet): number { return s.n; }
  function cols(s: Sheet): number { return s.m; }
  // the table's cell, its keys in the order the table's cleaner gives them; what it holds is read, never changed (acts share it)
  // ---- a figure written with its power of ten ("1e3", "2.5E-3"), in a column a file made figures (`way`): the reader of a file has it as that figure and the column writes it as one
  // (`figured`), so it is read as its plain digits by everything a sheet hands the cell to: a formula, a total, an order, a file. What is typed is kept as typed
  // (`raw`), and elsewhere such words are a figure under their own form alone (`tnum` never reads them). Sixteen digits or more stay words, as `tnum` has them (F282)
  var POWER = /^[-+]?\d*\.?(\d+)[eE]([-+]?\d{1,3})$/;
  function powered(t: Raw): Raw {
    var m, v, d; if (typeof t !== "string" || t.length > 26 || !/\d[eE]/.test(t) || !(m = POWER.exec(t = t.trim()))) return t; v = Number(t); d = Math.max(0, (t.indexOf(".") < 0 ? 0 : m[1].length) - +m[2]);
    if (!isFinite(v) || Math.abs(v) >= 1e21 || d > 12) return t; t = v.toFixed(d);
    return /^-?\d{16}/.test(t) ? t.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : t;      // sixteen digits or more with their thousands apart, so that `tnum` reads the figure and no account number (F282)
  }
  // whether a column is figures as it stands: a file's own (`way`), or what the page says of a column typed since by its words, the rule a file's column follows at the next Save
  // (`figuresOf`, as `averages`: a rule a data source, asked once a column of a sheet), so a cell reads the same before and after it 
  // While a column is asked, its page reads the words of its cells, a formula's answer among them, which may add up that very column: such a formula is worked out by a calculator of the asking
  // alone (`asks`, one a question, let go with it), in which the column is taken for the figures it may be. So no answer worked out before the column's own is known is ever kept, and the
  // sheet's calculator, which may be in the middle of a formula, is not asked anew. `y`: the answers kept; `mid`: those of the columns met on the way, while the first is asked
  var FIGS: Loose = {}, FIGC = new WeakMap();
  function figuresOf(whose: string, fn: ((s: Sheet, column: number) => unknown) | null): void { if (fn) FIGS["~" + whose] = fn; else delete FIGS["~" + whose]; }
  function waysSaid(whose: string): boolean { return !!FIGS["~" + whose]; }      // whether such a rule is there: a source whose page was not opened yet has none of its page's 
  function wayCol(s: Sheet, c: number): Raw {
    s = TWIN.get(s) || s; if (s.way && s.way[s.co[c]]) return true; var fn = s.own ? FIGS["~" + s.own] : null, B, y; if (!fn) return false;
    B = FIGC.get(s); if (!B) FIGC.set(s, B = { y: {}, mid: {}, asks: [] }); if (B.y[c] !== undefined) return B.y[c]; if (B.mid[c] !== undefined) return B.mid[c];
    B.mid[c] = true; B.asks.push(null); try { B.mid[c] = y = !!fn(s, c); } finally { B.asks.pop(); if (!B.asks.length) B.mid = {}; }
    if (!B.asks.length) B.y[c] = y; return y;
  }
  function wayOf(s: Sheet, r: number, c: number): Raw { return r > 0 && wayCol(s, c); }      // whether the cell stands under the heading of a column of figures
  function cell(s: Sheet, r: number, c: number): Loose {
    var w = s.mg ? under(s, r, c) : null; if (w && (w[0] !== r || w[1] !== c)) return { t: "" };      // under a merged cell: nothing
    var v = val(s, r, c), q: Loose = { t: typeof v === "string" ? v : v.t }, o = typeof v !== "string", d: Raw = o || s.wr ? eff(v, wornBy(s, s.co[c])) : BARE;
    if (o && v.runs) q.runs = v.runs; if (o && v.r) q.r = v.r; if (w && w[3] > 1) q.cs = w[3]; if (w && w[2] > 1) q.rs = w[2];
    if (d.f) q.f = d.f; if (d.nf) q.nf = d.nf; if (o && typeof v.fm === "string") { q.fm = fmSeen(s, v); if (v.ff) q.ff = 1; if (v.fa) q.fa = 1; if (v.ol) q.ol = v.ol; } if (d.bd) q.bd = d.bd;
    if ((s.way || s.own) && r > 0 && q.fm === undefined && !q.runs && typeof q.t === "string" && /\d[eE]/.test(q.t) && !(q.nf && q.nf.k === "text") && wayOf(s, r, c)) q.t = powered(q.t);
    return q;
  }
  function raw(s: Sheet, r: number, c: number): Raw { var v = val(s, r, c); return typeof v === "string" ? v : typeof v.fm === "string" ? F().spoken(fmSeen(s, v), s.own) : v.t; }
  function look(s: Sheet, r: number, c: number): Raw { var w = s.mg ? under(s, r, c) : null; return w && (w[0] !== r || w[1] !== c) ? null : eff(val(s, r, c), wornBy(s, s.co[c])).f || null; }
  function width(s: Sheet, c: number): number { return s.cw[c] || 0; }
  function height(s: Sheet, r: number): Raw { return s.rh[r] || (r && s.ra) || 0; }      // `ra`: one height of every row under the headings 
  function heightsOf(s: Sheet): number[][] { return Object.keys(s.rh).map(function (k: Raw) { return [+k, s.rh[k]]; }).sort(function (a, b) { return a[0] - b[0]; }); }
  // whether the sheet (`at.c`: that column; `at.r`: the band of rows that row stands in; both: that column of that band) holds a kind of
  // what a cell can carry (`k`: one of KINDS, or "mg" a merge), by the counts, never by a walk of its cells
  function holds(s: Sheet, k: string, at?: { r?: number; c?: number } | null): Raw {
    var c = at && at.c != null ? at.c : null, b = at && at.r != null ? bandOf(s, at.r) : -1, i = KINDS.indexOf(k), j;
    if (k === "mg") return merges(s).some(function (q: Raw) { return (c == null || (c >= q[1] && c < q[1] + q[3])) && (b < 0 || (q[0] < s.at[b] + s.bands[b].n && q[0] + q[2] > s.at[b])); });
    if (i < 0) return false;
    var h = b < 0 ? null : s.bands[b].h || [], one = function (slot: number) { return !!wornBy(s, slot)[k] || (h ? !!h[slot] && h[slot][i] > 0 : s.ct[i][slot] > 0); };
    if (c != null) return one(s.co[c]);
    for (j = 0; j < s.m; j++) if (one(s.co[j])) return true;
    return false;
  }
  function has(s: Sheet, c?: number): Raw { return holds(s, "fm", { c: c }); }
  function colId(s: Sheet, c: number): number { return s.co[c]; }
  function rich(s: Sheet): boolean {
    var j; if (s.tv || s.hr || s.wr || s.og || merges(s).length || KINDS.some(function (k) { return holds(s, k); })) return true;
    for (j = 0; j < s.m; j++) if (s.cw[j] > 0) return true;
    for (var k in s.rh) if (Object.prototype.hasOwnProperty.call(s.rh, k)) return true;
    return false;
  }
  // ---- what names a line by its place: a merge (its rows and its columns) and a hidden row are kept as they stood when they
  // were set (`l`, `g`: how many inserts, deletes and moves there were then) and are read through every one since when asked, as a
  // formula's references are; worked out once a kept list and a sheet's history, then remembered. No act rewrites a list
  var WENT = new WeakMap();
  function through(s: Sheet, held: Placed, go: (l: Raw[], t: Change) => Raw[]): Raw {
    var len = s.tr.length, had = WENT.get(held), from = held.g, l = held.l, i;
    if (had && had.len <= len && (had.len <= held.g || s.tr[had.len - 1] === had.last)) { if (had.len === len) return had; l = had.l; from = had.len; }
    for (i = from; i < len; i++) { l = go(l, s.tr[i]); see(l.length); }
    had = { len: len, last: len ? s.tr[len - 1] : null, l: l }; WENT.set(held, had); return had;
  }
  // the lines a..b after pieces: from the first to the last of them that is left (a line put in between them is theirs), null: none is
  function reach(P: Pieces | null | undefined, a: number, b: number): Raw {
    if (!P) return [a, b]; if (P.still) return F().stays(P, a, b); var lo = Infinity, hi = -1;
    P.forEach(function (p) { var x = Math.max(a, p[0]), y = Math.min(b, p[1]); if (p[2] === null || x > y) return; lo = Math.min(lo, x + p[2]); hi = Math.max(hi, y + p[2]); });
    return hi < 0 ? null : [lo, hi];
  }
  function mergesGo(l: Raw[], t: Raw): Raw[] {
    var out: Raw[] = []; l.forEach(function (q) {
      // an order to look at that takes the columns of a merged cell apart, or another one to its front: its word stands in its own column, over its rows, and where all of them were is kept beside it (a fifth value), so
      // that the columns put back make it whole again. Never a cell over a column that is none of its own
      if (t.cols && (q[4] || (t.look && q[3] > 1))) {
        var K = (q[4] || places(q[3]).map(function (j) { return q[1] + j; })).map(function (c: number) { return went(t.cols, c); }).filter(function (c: number) { return c >= 0; }), y = reach(t.rows, q[0], q[0] + q[2] - 1); if (!y || !K.length) return;
        out.push(K.every(function (c: number, j: number) { return c === K[0] + j; }) ? [y[0], K[0], y[1] - y[0] + 1, K.length] : [y[0], K[0], y[1] - y[0] + 1, 1, K]); return;
      }
      var a = reach(t.rows, q[0], q[0] + q[2] - 1), b = reach(t.cols, q[1], q[1] + q[3] - 1); if (a && b && (a[1] > a[0] || b[1] > b[0])) out.push([a[0], b[0], a[1] - a[0] + 1, b[1] - b[0] + 1].concat(q[4] ? [q[4]] : [])); });
    return out.sort(inOrder);
  }
  function hiddenGo(l: Raw[], t: Raw): Raw[] { return t.rows ? l.map(function (r) { return went(t.rows, r); }).filter(function (r) { return r >= 0; }).sort(function (a, b) { return a - b; }) : l; }
  // the merges, each [row, column, rows, columns], in reading order; and the one that starts at a cell
  function merges(s: Sheet): Raw { return s.mg ? through(s, s.mg, mergesGo).l : []; }
  // the merge a cell belongs to, its own or one it lies under; null: none. Found by the columns the merges reach across, each a list
  // from the top down, made once a kept list and a sheet's history
  function under(s: Sheet, r: number, c: number): Raw {
    var x = through(s, s.mg!, mergesGo), L, lo, hi, mid;
    if (!x.by) { x.by = new Map(); x.l.forEach(function (q: Raw) { see(q[3]); for (var j = q[1]; j < q[1] + q[3]; j++) { L = x.by.get(j); if (L) L.push(q); else x.by.set(j, [q]); } }); }
    L = x.by.get(c); if (!L) return null; lo = 0; hi = L.length - 1;
    while (lo < hi) { mid = (lo + hi + 1) >> 1; if (L[mid][0] <= r) lo = mid; else hi = mid - 1; }
    return L[lo][0] <= r && r < L[lo][0] + L[lo][2] ? L[lo] : null;
  }
  // ---- the table's own values on a sheet: held as the table's cleaner gives them, but what names a column (colour by value and
  // the column a small line starts from, filters, lists and ticks, the grouping, hidden columns) by the column's own number (`colId`),
  // so a column put in, taken out or moved rewrites none. `placed` gives them with their columns by place, a column gone left out;
  // `values` the same through the one cleaner, as a table of this size holds them ({} none)
  var TKEYS = ["head", "band", "total", "fcol", "lcol", "bcol", "st", "fit", "cpad", "cv", "fr", "fl", "fzr", "fzc", "fd", "hr", "hc", "gb", "dv", "kd", "ln"];
  function placed(s: Sheet): Loose {
    var o = Object.assign({}, s.tv), at: Loose = {}, j; for (j = 0; j < s.m; j++) at[s.co[j]] = j;
    var by = function (q: Raw) { if (at[q.c] === undefined) return null; var x = Object.assign({}, q, { c: at[q.c] }); if (x.f !== undefined) { if (at[x.f] === undefined) delete x.f; else x.f = at[x.f]; } return x; };
    ["cv", "fl", "dv", "kd"].forEach(function (k) { if (o[k]) o[k] = o[k].map(by); });
    if (o.gb) o.gb = by(o.gb);
    if (o.hc) o.hc = o.hc.map(function (c: number) { return at[c]; }).filter(function (c: number) { return c !== undefined; });
    if (s.hr) o.hr = through(s, s.hr, hiddenGo).l;
    return o;
  }
  var VALS = new WeakMap();
  function values(s: Sheet): Raw {
    var key = s.tv || s.hr, had = key ? VALS.get(key) : null; if (!key) return {};
    if (!had || had.co !== s.co || had.tr !== s.tr || had.n !== s.n || had.hr !== s.hr) { had = { co: s.co, tr: s.tr, n: s.n, hr: s.hr, v: TR().tkeys(placed(s), {}, s.n, s.m, ANYS) }; VALS.set(key, had); }
    return had.v;
  }
  // the formulas of a sheet, worked out by the one engine when a cell is asked: one calculator a sheet's value, carried on to the
  // sheet an act gives (told which cells changed), so what an act did not reach is not worked out again
  var CALC = new WeakMap();
  // ---- an answer that fills several cells (the rules: docs/briefs/FN2-rules.md; worked out and laid by the one engine, formula.live)
  // where the formulas stand that may fill cells: [[row, column]], none in a column of one's own, which has one answer a row. A band's column is looked through once, its places kept with the very list, so a
  // cell typed reads one band again; the very same list as before while none of them changed
  var FILLED = new WeakMap(), WIDES = new WeakMap(), ASSHOWN = new WeakMap(), TWIN = new WeakMap(), FILLS: Raw = null;
  function fillsOf(s: Sheet): Raw {
    var out = FILLED.get(s), P: Raw[] = [], W = s.ct[6], k, c, i, slot, h, a, l; if (out) return out; out = []; if (!W.some(Boolean)) { FILLED.set(s, out); return out; }
    for (c = 0; c < s.m; c++) {
      slot = s.co[c]; if (!W[slot] || (s.mk && s.mk[slot]) || (s.lk && s.mo && s.mo[slot])) continue;
      for (k = 0; k < s.bands.length; k++) {
        h = s.bands[k].h && s.bands[k].h![slot]; see(1); if (!h || !h[6]) continue; a = s.bands[k].c[slot]; l = WIDES.get(a); if (!l) { l = []; see(a.length); for (i = 0; i < a.length; i++) if (typeof a[i] !== "string" && F().fills(a[i])) l.push(i); WIDES.set(a, l); }
        if (l.length) P.push(a, s.at[k], c); for (i = 0; i < l.length; i++) out.push([s.at[k] + l[i], c]);
      }
    }
    if (FILLS && FILLS.P.length === P.length && FILLS.P.every(function (x: Raw, j: number) { return x === P[j]; })) out = FILLS.l; else FILLS = { P: P, l: out }; FILLED.set(s, out); return out;
  }
  function lies(s: Sheet, r: number, c: number): Raw { return fillsOf(s).length ? calc(s).over(r, c) : null; }
  // the cells one answer fills, its first cell with them, asked of any of them: { r0, r1, c0, c1 }; null where none lies 
  function spill(s: Sheet, r: number, c: number): { r0: Raw; r1: number; c0: Raw; c1: number; } | null { var q = lying(s, [r, r], [c, c]).filter(function (y: Raw) { return r >= y[0] && r < y[0] + y[2] && c >= y[1] && c < y[1] + y[3]; })[0]; return q ? { r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 } : null; }
  function lying(s: Sheet, near?: Raw, cols?: number[]): Raw { return fillsOf(s).length ? calc(s).lying(near, cols) : []; }
  // the sheet as it shows: the words of every answer in the cells it lies over, for whatever reads a column, a row or the whole sheet (its facts, its totals, a Save, a search). It is made a band's column at a
  // time, as that is asked, and kept while no answer is worked out anew; nothing is written on it, and its formulas are the sheet's own
  function shown(s: Sheet): Raw {
    if (TWIN.has(s) || typeof app.reading !== "function" || !fillsOf(s).length) return s; var K = calc(s), mark = K.mark(), had = ASSHOWN.get(s), at: Loose = {}, P, to; if (had && had.said === mark) return had.to; s.co.forEach(function (slot, c) { at[slot] = c; });
    P = app.reading(places(s.free), function (c: Raw, slot: number) {
      var was = c.was[slot], j = at[slot], z = c.from + c.many, L = j === undefined ? [] : K.lying([c.from, z - 1], [j, j]).filter(function (q: Raw) { return q[1] <= j && q[1] + q[3] > j && q[0] < z && q[0] + q[2] > c.from; }), out: Raw; if (!L.length) return was; out = was ? was.slice() : blanks(c.many); see(c.many);
      L.forEach(function (q: Raw) { for (var r = Math.max(q[0], c.from), y, v; r < Math.min(q[0] + q[2], z); r++) { if (r === q[0] && j === q[1]) continue; y = K.over(r, j); v = out[r - c.from]; if (y) out[r - c.from] = typeof v === "string" ? y.t : Object.assign({}, v, { t: y.t }); } }); return out;
    });
    to = next(s, { bands: app.bandsOf0(s, P, s.free) }); TWIN.set(to, s); ASSHOWN.set(s, { mark: mark, to: to }); return to;
  }
  // the first cell that holds something among rows r0..r1 of the columns c0..c1, their own first cell aside: [row, column, its words], null where there is none
  // `at`: the column that shows of each of them, where they are counted in the kept order
  function takenIn(s: Sheet, r0: number, r1: number, c0: number, c1: number, at?: number[] | null): Raw[] | null {
    var best = null, j, c, k, a, r, z, v; for (j = c0; j <= c1; j++) for (c = at ? at[j] : j, k = bandOf(s, r0); k < s.bands.length && s.at[k] <= (best ? best[0] : r1); k++) {
      a = s.bands[k].c[s.co[c]]; if (!a) continue; z = Math.min(r1, s.at[k] + s.bands[k].n - 1); for (r = Math.max(r0, s.at[k]); r <= z; r++) { v = a[r - s.at[k]]; if (v === "" || (r === r0 && j === c0) || (typeof v !== "string" && v.t === "" && typeof v.fm !== "string")) continue; if (!best || r < best[0]) best = [r, j, typeof v === "string" ? v : v.fm && !v.ff ? raw(s, r, c) : v.t]; break; } see(z - r0 + 1);
    } return best;
  }
  function source(s: Sheet): Loose {
    var O = s.ko ? seat(s) : null, shown1 = O && O.shown;      // the columns stand here as the sheet is kept, whatever order one looks at
    var inKept = function (l: Raw, one: Raw) { if (!O) return l; var x = O.of.get(l); if (!x) O.of.set(l, x = ([] as Raw[]).concat.apply([], l.map(one))); return x; };
    return { fills: function () { return inKept(fillsOf(s), function (p: Raw) { return [[p[0], O.kept[p[1]]]]; }); }, merged: function () { return inKept(merges(s), function (q: Raw) { return places(q[3]).map(function (j) { return [q[0], O.kept[q[1] + j], q[2], 1]; }); }); }, taken: function (r0: number, r1: number, c0: number, c1: number) { return takenIn(s, r0, r1, c0, c1, shown1); }, n: s.n, m: s.m, days: 1, own: s.own, tg: s.tg, of: s, dice: function () { var d = DICE.get(s); return d === undefined ? null : d; }, quiet: s.mk || (s.lk && s.mo) ? function (c: number) { var x = (s.ko || s.co)[c]; return !!((s.mk && s.mk[x]) || (s.lk && s.mo && s.mo[x])); } : null, body: function () { return body(s, s.own && !s.lead ? 1 : 0); }, left: function (r: number) { return leftOut(s, r); }, passes: s.own && typeof addsUp === "function" ? function (r: number, c0: number) { return r > 0 && r === footRow(s) && footOver(s, r, shown1 ? shown1[c0] : c0, s.n, c0) ? (ADDS.get(s) || addsUp(s)).has : null; } : null, pair: s.own && s.n > 2 ? function (r: number, c0: number) { if (r !== s.n - 1) return null; var q = divAt(s, r, shown1 ? shown1[c0] : c0); return !q ? null : O ? [O.kept[q.a], O.kept[q.b]] : [q.a, q.b]; } : null, alike: function (was: Raw) { return showAlike(s, was.of); }, at: function (r: number, c0: number) {
      var c = shown1 ? shown1[c0] : c0, v = val(s, r, c), W = s.wr ? wornBy(s, s.co[c]).nf : null, o = typeof v !== "string", y = null, over1;
      if (v === "" && r && s.lk && s.mo && (over1 = app.whyless(s, r, c))) return over1;
      if (o && r === s.n - 1 && s.own && typeof v.fm === "string" && (over1 = footOver(s, r, c, s.n, c0))) y = Object.assign({}, v, { fm: over1, sh: undefined, g: undefined, so: undefined });      // the total row adds up the rows that show 
      else if (o && typeof v.fm === "string" && (v.so || (v.g || 0) < lastTr(s))) y = Object.assign({}, v, { fm: fmOf(s, v), sh: undefined });      // a filled formula (`sh`) is read by the engine as it stands; one written before an insert, a delete, a move or a sort as its text now reads
      if (o && r && s.mk && s.mk[s.co[c]] && typeof (y || v).fm === "string" && (over1 = app.guarded((y || v).fm)) !== (y || v).fm) y = Object.assign({}, y || v, { fm: over1 });      // a column of one's own gives none where a figure of its row is empty 
      if (W && /^(date|pct|text|dur|frac|sci)$/.test(W.k) && !(o && v.nf !== undefined)) { y = y || Object.assign({}, o ? v : { t: v }); y.nf = W; }      // its column's format, where it says how a cell is read
      if ((s.way || s.own) && !y && r > 0 && /\d[eE]/.test(o ? String(v.t) : v) && wayOf(s, r, c)) { if (!o) return powered(v); if (typeof v.fm !== "string" && !v.runs && !(v.nf && v.nf.k === "text") && (over1 = powered(v.t)) !== v.t) y = Object.assign({}, v, { t: over1 }); }      // a figure with its power of ten, as its plain digits 
      return y || v;
    } };
  }
  // the total row's own sum of its column, said of the rows that show: what stands in it says
  // SUM or SUBTOTAL, by which was put on first, the total or a filter, and it adds up the same. `n`: how many rows the sheet has it is asked for. "": no such formula, it is worked out as it stands
  var OVERS: Loose = { SUM: 9, AVERAGE: 1, COUNT: 2, COUNTA: 3, MAX: 4, MIN: 5 };
  function footOver(s: Sheet, r: number, c: number, n: number, k0?: Raw): string {
    var two = divAt(s, r, c), K; if (two) { K = k0 === undefined || !s.ko ? null : seat(s).kept; return values(s).total ? divSay({ a: K ? K[two.a] : two.a, b: K ? K[two.b] : two.b, n: two.n, m: two.m }, n - 2) : ""; }      // `k0`: the column's place in the kept order, where the sum is worked out there
    if (!values(s).total) return ""; var v = val(s, r, c), a = F().colAZ(c), q = isFm(v) && /^=\s*([A-Z]+)\s*\(\s*(?:(\d+)\s*,\s*)?([A-Z]{1,3})([12]):([A-Z]{1,3})(\d+)\s*\)\s*$/.exec(fmSeen(s, v).replace(/\$/g, "").toUpperCase()); if (!q || q[3] !== a || q[5] !== a || +q[6] !== r) return "";
    a = k0 === undefined ? a : F().colAZ(k0); var k = q[1] === "SUBTOTAL" ? q[2] : q[2] ? 0 : OVERS[q[1]]; return k ? "=SUBTOTAL(" + k + "," + a + "2:" + a + (n - 1) + ")" : "";
  }
  // whether a row stands out of sight, for SUBTOTAL: 1 by a filter (its mark), 2 hidden by hand, 0 it shows
  var HANDS = new WeakMap(), AWAY: (s: Sheet) => Raw = function () { return null; };      // `AWAY`: the folded runs of rows, where groups are made by hand: out of sight as those hidden by hand are, so a file's own figure stays its figure
  function leftOut(s: Sheet, r: number): 0 | 1 | 2 {
    var V = values(s), k: Raw, H; if (V.fr && V.fl) { k = bandOf(s, r); if (s.bands[k].x && s.bands[k].x![r - s.at[k]]) return 1; } k = AWAY(s); if (k) { for (var lo = 0, hi = k.length, m; lo < hi;) { m = (lo + hi) >> 1; if (k[m][1] < r) lo = m + 1; else hi = m; } if (k[lo] && k[lo][0] <= r) return 2; } if (!V.hr) return 0;
    H = HANDS.get(V); if (!H) { H = new Set(tall0(s) ? [] : V.hr); HANDS.set(V, H); } return H.has(r) ? 2 : 0;
  }
  function showAlike(a: Sheet, b: Sheet): boolean { see(a.bands.length); return a.bands.length === b.bands.length && same(values(a).hr, values(b).hr) && same(AWAY(a), AWAY(b)) && a.bands.every(function (x, k) { return x.x === b.bands[k].x; }) && (!a.own || typeof addsUp !== "function" || footRow(a) < 1 || (!addsLoose(a) && !addsLoose(b) && addsAlike(a, b))); }
  function calc(s: Sheet): Raw { s = TWIN.get(s) || s; if (s.own && typeof addsUp === "function" && footRow(s) > 0 && !ADDING.has(s) && !((FIGC.get(s) || {}).asks || []).length && addsLoose(s)) addsUp(s);      // (which rows add up the others is known before the Total row asks it, never found out in the middle of working it out)
    return s.ko ? asked(s, worker(s)) : worker(s); }
  // the calculator of a sheet looked at in another order, asked by the columns that show: it works in the kept order, and every place it names is said in the order that shows
  var ASKED = new WeakMap();
  function asked(s: Sheet, K: Raw): Raw {
    var had = ASKED.get(s), O = seat(s), at = O.shown, to = O.kept; if (had && had.K === K) return had.by;
    var err = function (v: Raw) { var q = v && v.e && v.q; if (!q || !/^(cell|merge|lies|hash)$/.test(q[0])) return v; q = q.slice(); q[2] = at[q[2]] === undefined ? q[2] : at[q[2]]; if (q[0] === "lies") q[4] = at[q[4]]; return Object.assign({}, v, { q: q }); };
    var out = function (x: Raw) { var v = x && err(x.v), no = x && err(x.no); return !x || (v === x.v && no === x.no) ? x : Object.assign({}, x, { v: v }, no ? { no: no } : null); };
    var by = {
      at: function (r: number, c: number) { return out(K.at(r, to[c])); }, over: function (r: number, c: number) { var x = K.over(r, to[c]); return x && Object.assign({}, x, { at: [x.at[0], at[x.at[1]]] }); },
      lying: function (near: Raw, cols: Raw) {      // an answer whose columns stand beside each other as they show is one, else each of its columns by itself
        var L: Raw[] = []; K.lying(near).forEach(function (q: Raw) { var c = at[q[1]], j; for (j = 1; j < q[3] && at[q[1] + j] === c + j;) j++; if (j >= q[3]) L.push([q[0], c, q[2], q[3]]); else for (j = 0; j < q[3]; j++) L.push([q[0], at[q[1] + j], q[2], 1]); });
        return cols ? L.filter(function (q) { return q[1] <= cols[1] && q[1] + q[3] > cols[0]; }) : L;
      },
      mark: K.mark, size: K.size, turn: function (c: number) { return K.turn(to[c]); }, named: function () { return K.named().map(function (x: Raw) { return { c: at[x.c], to: x.to }; }); },
      read: function (r0: number, r1: number, c0: number, c1: number) { var g: Raw[] = [], c; for (c = c0; c <= c1; c++) K.read(r0, r1, c < s.m ? to[c] : c, c < s.m ? to[c] : c).forEach(function (l: Raw, i: number) { (g[i] = g[i] || []).push(l[0]); }); return g; },
      trial: function (text: Raw, r: number, c: number, nf: Raw) { return out(K.trial(toKept(s, text), r, to[c], nf)); },
      found: function (key: Raw, look: Raw) { return K.found(Object.assign({}, key, { c: to[key.c] }), look.far ? look : Object.assign({}, look, { c: to[look.c] })); }
    }; ASKED.set(s, { K: K, by: by }); return by;
  }
  function worker(s: Sheet): Raw { var K = CALC.get(s), B = FIGC.get(s), i = B ? B.asks.length - 1 : -1; if (i >= 0) return B.asks[i] || (B.asks[i] = F().live(source(s)));      // (`asks`: while the page is asked what a column is)
    if (!K) { K = F().live(source(s)); CALC.set(s, K); } return K; }
  // the number of a sheet for what is by chance (RAND): another one after each act that changed a word, the same through Undo and any look; none while nothing was changed since the
  // sheet was read, so its cells keep the figures they were kept with, here and on every dashboard. It stands beside the sheet, no part of what it holds, and goes with whatever is made of it
  // (`next`), so a Save keeps the figures that show
  var DICE = new WeakMap(), THROWS = Math.floor(ask.chance() * 4294967296);
  function thrown(s: Sheet, to: Sheet, same: Raw): void { if (to === s) return; var d = same ? DICE.get(s) : (THROWS = (THROWS + 1) >>> 0); if (d === undefined) DICE.delete(to); else DICE.set(to, d); }
  function carry(s: Sheet, to: Sheet): void {
    thrown(s, to, hit === false || (!!s.lk && to.bands === s.bands)); var K = CALC.get(s); if (!K || hit === null || to.m !== s.m) return;
    CALC.delete(s); K.src(source(to)); CALC.set(to, K);
    if (hit) { hit = to.n > s.n ? hit.concat([{ r0: s.n, r1: to.n - 1, c0: 0, c1: to.m - 1 }]) : hit; K.touch(to.ko ? inKept1(to, hit) : hit); }
    turnedOver(s, to, K, hit);
  }
  // a cell written "1e3" is a figure where its column is figures and a word where it is not (`wayCol`), so an act that turns the column over changes what that cell says to whoever reads it though nobody
  // wrote in it: such a column's cells are forgotten as changed ones are. Asked of the columns somebody asked about (`y`), and of them only where the act wrote in it or where it holds formulas; what is known of the
  // others goes along, so that the next act knows by which answer the results it finds were worked out
  function turnedOver(s: Sheet, to: Sheet, K: Raw, hit: Raw): void {
    var A = FIGC.get(TWIN.get(s) || s), l: Raw[] = [], B; if (!A) return; Object.keys(A.y).forEach(function (c: Raw) {
      c = +c; if (hit && (hit.some(function (b: Raw) { return b.c0 <= c && b.c1 >= c; }) || holds(to, "fm", { c: c }))) { if (wayCol(to, c) !== A.y[c]) l.push({ r0: 0, r1: to.n - 1, c0: c, c1: c }); return; }
      B = FIGC.get(to); if (!B) FIGC.set(to, B = { y: {}, mid: {}, asks: [] }); if (B.y[c] === undefined) B.y[c] = A.y[c];
    }); if (l.length) K.touch(to.ko ? inKept1(to, l) : l);
  }
  function inKept1(s: Sheet, boxes: Box[]): Raw[] {      // boxes of the columns that show, by the kept ones
    var to = seat(s).kept; return ([] as Raw[]).concat.apply([], boxes.map(function (b) { var l = to.slice(b.c0, b.c1 + 1).sort(function (x: Raw, y: Raw) { return x - y; }), out: Raw[] = []; l.forEach(function (c: number) { var q = out[out.length - 1]; if (q && q.c1 === c - 1) q.c1 = c; else out.push({ r0: b.r0, r1: b.r1, c0: c, c1: c }); }); return out; }));
  }
  function result(s: Sheet, r: number, c: number): Raw { var v = val(s, r, c); return isFm(v) ? calc(s).at(r, c) : (typeof v === "string" ? v : v.t) || TWIN.has(s) ? null : lies(s, r, c); }
  // the values of an area as a formula reads them, for a formula of another sheet: a row a list, a cell past the sheet's end empty; a whole column ends at the sheet's last row
  function area(s: Sheet, r0: number, r1: number, c0: number, c1: number): Raw { r1 = r1 >= 1e8 ? Math.max(r0, body(s, s.own ? 1 : 0)[1] - 1) : Math.min(r1, Math.max(r0, s.n - 1)); see((r1 - r0 + 1) * (c1 - c0 + 1)); return calc(s).read(r0, r1, c0, c1); }      // (a whole column ends over the sheet's own total row, which is passed by as on the sheet itself)
  // what a formula's cell says of itself on hover beside its figure: that it counts places while another order shows; what a workbook just brought in said there where its own formula says otherwise here
  // (F667), as long as rows and columns stand as they came; "" nothing
  function otherwise(s: Sheet, r: number, c: number): string {
    var P = (ask.page.shell() || {}).pages, v = s && s.own && r < s.n && c < s.m && P && P.fileSaid ? val(s, r, c) : "", t; if (isFm(v) && !v.ff && s.ko && F().counting(v.fm)) return SAY.places; if (!isFm(v) || v.ff || v.so || lastTr(s) || s.mv! & 1) return ""; t = P.fileSaid(s.own, r, s.co[c]); return t ? SAY.fileSays.replace("{a}", t) : "";
  }
  function shows(s: Sheet, r: number, c: number): Raw { var v = val(s, r, c), y; if (typeof v === "string" ? !v : !v.t && typeof v.fm !== "string") { y = TWIN.has(s) ? null : lies(s, r, c); return y ? y.t : ""; } if (typeof v === "string") return v; if (typeof v.fm !== "string") return v.t; var x = calc(s).at(r, c); return x ? x.t : v.t; }
  function reaches(s: Sheet): Raw[] {
    var out: Raw[] = [], c: Raw, k, a, i, had: Raw, seen: Raw; for (c = 0; c < s.m; c++) {
      if (!holds(s, "fm", { c: c })) continue; had = {}; seen = {};
      for (k = 0; k < s.bands.length; k++) { a = s.bands[k].c[s.co[c]]; if (!a) continue; see(a.length); for (i = 0; i < a.length; i++) if (typeof a[i] !== "string" && typeof a[i].fm === "string" && a[i].fm.indexOf("'#") >= 0 && !seen["~" + a[i].fm]) { seen["~" + a[i].fm] = 1; F().fars(a[i].fm).forEach(function (x: Raw) { var id = x.join("|"); if (!had[id]) { had[id] = 1; out.push({ c: c, to: x[0], key: x[1] }); } }); } }
    }
    // and the tabs a formula names by words of its own (INDIRECT), known once it is worked out
    k = CALC.has(s) ? calc(s) : null; if (k) k.named().forEach(function (x: Raw) { if (!out.some(function (y) { return y.c === x.c && y.to === x.to && y.key === "!"; })) out.push({ c: x.c, to: x.to, key: "!" }); }); return out;
  }
  function table(s: Sheet): Loose {
    var out: Raw = [], rh = [], r, c; for (r = 0; r < s.n; r++) { var row = []; for (c = 0; c < s.m; c++) row.push(cell(s, r, c)); out.push(row); rh.push(s.rh[r] || 0); }
    see(s.n * s.m); out = TR().tkeys(Object.assign(placed(s), { cw: s.cw, rh: rh }), { rows: out }, s.n, s.m, ANYS); out.pc = 1; if (s.tg) out.tg = s.tg; return out;
  }

  // ---- the selection
  function select(s: Sheet, sel: Selection | null, how: Raw): { by: string; a: number[]; b: number[]; } {
    var n = s.n, m = s.m, from = how && how.shift && sel ? sel.a : null;
    how = how || {};
    if (how.all) return { by: "all", a: [0, 0], b: [n - 1, m - 1] };
    if (how.col != null) { var c = whole(how.col, 0, m - 1); return { by: "cols", a: [0, from ? from[1] : c], b: [n - 1, c] }; }
    if (how.row != null) { var r = whole(how.row, 0, n - 1); return { by: "rows", a: [from ? from[0] : r, 0], b: [r, m - 1] }; }
    var at = Array.isArray(how.cell) ? [whole(how.cell[0], 0, n - 1), whole(how.cell[1], 0, m - 1)] : [0, 0];
    return { by: "cells", a: from ? from.slice() : at, b: at };
  }
  function box(s: Sheet, sel: Raw): Raw {
    if (Array.isArray(sel)) return sel.map(function (x) { return box(s, x); });      // several ranges: a list of selections, a list of boxes
    var n = s.n, m = s.m, a = sel.a, b = sel.b;
    var r0 = Math.min(a[0], b[0]), r1 = Math.max(a[0], b[0]), c0 = Math.min(a[1], b[1]), c1 = Math.max(a[1], b[1]);
    if (sel.by === "all" || sel.by === "cols") { r0 = 0; r1 = n - 1; }
    if (sel.by === "all" || sel.by === "rows") { c0 = 0; c1 = m - 1; }
    return { r0: whole(r0, 0, n - 1), r1: whole(r1, 0, n - 1), c0: whole(c0, 0, m - 1), c1: whole(c1, 0, m - 1) };
  }

  // ---- rows and columns put in, taken out and moved. Where each line went is said in pieces, [from, to, by] (the lines from..to
  // now stand `by` further on; null: gone): the heights follow them at once, a formula when it is asked (`tr`)
  function pIns(len: number, at: number, n: number): Pieces { return [[0, at - 1, 0], [at, len - 1, n]]; }
  function pDel(len: number, a: number, b: number): Pieces { return [[0, a - 1, 0], [a, b, null], [b + 1, len - 1, -(b - a + 1)]]; }
  function pMov(len: number, a: number, b: number, at: number): Pieces { var L = b - a + 1; return at < a ? [[0, at - 1, 0], [at, a - 1, L], [a, b, at - a], [b + 1, len - 1, 0]] : [[0, a - 1, 0], [a, b, at - L - a], [b + 1, at - 1, -L], [at, len - 1, 0]]; }
  function went(P: Pieces, i: number): Raw { return F().went(P, i); }
  // whether rows (1) or columns (2) were put in, taken out or moved since the sheet was read in, whatever it holds and whoever reads it: `mv`, kept beside the notes, which only a
  // sheet that needs them writes; so a Save knows that its cells stand elsewhere also where what was put in is empty (sources.shapeNext). Undo gives the sheet of before, and its mark with it
  function shifts(s: Sheet): number { return s.mv || 0; }
  function rowNow(s: Sheet, r: number): number { s.tr.forEach(function (t) { if (r >= 0 && t.rows) r = went(t.rows, r); }); return r; }      // where row `r` of the sheet as it was read in stands now, -1 taken out (the tables a data source's sheet holds; noted where the sheet notes its moves, `trOf`)
  function gave(s: Sheet, P: Pieces, n: number, bit: Raw): number | undefined { return P.some(function (q) { return q[2] !== 0 && q[1] >= q[0]; }) || P.reduce(function (k, q) { return k + q[1] - q[0] + 1; }, 0) < n ? (s.mv || 0) | bit : s.mv; }      // (`P`: the runs that stay, [from, to, how far]: a row put under the last one moves no other)
  function among(s: Sheet, q: Raw): Raw { return s.ko ? Object.assign(q, { vs: seat(s).out, vb: seat(s).back }) : q; }      // a change among the columns as they show, for a formula that is kept in the other order
  // `ko`: the kept order after a change of the columns, where another one is looked at; `kcols` where each kept column went, noted for the formulas beside where each that shows went (`cols`: merges)
  function putAt(s: Sheet, at: number, n: number, ko: number[] | null, co: number[]): Loose {      // (`kcols`: a cell past the last column is the one that stands there now)
    var to = whereTo(s.ko!, ko!); whereTo(co.slice(s.m), ko!).forEach(function (x) { to.push(x); }); return { kcols: runsTo(to), put: { shown: seat(s).shown, at: at, n: n, k: ko!.indexOf(s.free) } }; }
  function trOf(s: Sheet, rowsP: Raw, colsP: Raw, look?: unknown, kcols?: Raw): Change[] { return has(s) || s.mg || s.hr || s.og || s.rd ? s.tr.concat([Object.assign({ rows: rowsP, cols: colsP, n: s.n, m: s.m }, look ? { look: 1 } : null, kcols ? (kcols.kcols ? kcols : { kcols: kcols }) : null)]) : s.tr; }      // `look`: an order to look at, no column moved for good
  // a band begins at row r: the index of that band (the list's length at the sheet's end); `bands` is the act's own list
  function cutAt(bands: Band[], r: number): number {
    var k = 0, at = 0; while (k < bands.length && at + bands[k].n <= r) { at += bands[k].n; k++; }
    if (k === bands.length || at === r) return k;
    var b = bands[k], o = r - at, L: Raw = { n: o, c: [] }, R: Raw = { n: b.n - o, c: [] };
    b.c.forEach(function (a, slot) { if (a) { L.c[slot] = a.slice(0, o); R.c[slot] = a.slice(o); see(b.n); } });
    if (b.h) { L.h = []; R.h = []; b.h.forEach(function (hs, slot) {      // its counts, split where it is cut
      var x = noughts(NK), i, j; for (i = 0; i < o; i++) { var v = kinds(b.c[slot][i]); for (j = 0; v && j < NK; j++) if (v & (1 << j)) x[j]++; }
      L.h[slot] = x; R.h[slot] = hs.map(function (k, j1) { return k - x[j1]; });
    }); }
    if (b.x) { L.x = b.x.slice(0, o); R.x = b.x.slice(o); }
    bands.splice(k, 1, L, R); return k + 1;
  }
  // the bands at k - 1 and k made one where both are small, so a sheet worked on for long keeps few bands
  function knit(bands: Band[], k: number): void {
    if (k <= 0 || k >= bands.length) return; var a = bands[k - 1], b = bands[k]; if (a.n + b.n > BAND) return;
    var c = [], len = Math.max(a.c.length, b.c.length); for (var slot = 0; slot < len; slot++) if (a.c[slot] || b.c[slot]) { c[slot] = (a.c[slot] || blanks(a.n)).concat(b.c[slot] || blanks(b.n)); see(a.n + b.n); }
    var one: Raw = { n: a.n + b.n, c: c };
    if (a.h || b.h) { one.h = (a.h || []).slice(); (b.h || []).forEach(function (hs, slot) { var x = one.h[slot]; one.h[slot] = x ? x.map(function (k1: Raw, j: number) { return k1 + hs[j]; }) : hs; }); }
    if (a.x || b.x) { one.x = new Uint8Array(one.n); if (a.x) one.x.set(a.x); if (b.x) one.x.set(b.x, a.n); }
    bands.splice(k - 1, 2, one);
  }
  function rowsDone(s: Sheet, bands: Band[], P: Pieces, ct?: number[][]): Raw {
    var rh: Loose = {}; Object.keys(s.rh).forEach(function (k: Raw) { var to = went(P, +k); if (to >= 0) rh[to] = s.rh[k]; });
    see(bands.length); return next(s, { bands: bands, rh: rh, ct: ct || s.ct, tr: trOf(s, P, null), mv: gave(s, P, s.n, 1) });
  }
  function colsDone(s: Sheet, co: number[], cw: Raw, P: Pieces, more: Raw, look: unknown, ko: number[] | null | undefined): Raw {      // `ko`: the kept order as it is then (none: it goes with what shows)
    var kept1: Raw = s.ko && ko && !look ? runsTo(whereTo(s.ko, ko)) : null; if (kept1 && more) kept1 = Object.assign({ kcols: kept1 }, putAt(s, P[0][1] + 1, more, ko!, co)); see(co.length); return next(s, { ko: koOf(ko!, co), m: co.length, co: co, free: s.free + (more || 0), cw: cw, ct: wider(s.ct, more || 0), tr: trOf(s, null, P, look, kept1), mv: gave(s, P, s.m, 2) });
  }
  function wider(ct: number[][], k: number): number[][] { return k ? ct.map(function (a) { return a.concat(noughts(k)); }) : ct; }
  function lineOf(what: unknown, s: Sheet): number { return what === "col" ? s.m : s.n; }
  // the kept order with n new columns right after the one they were put behind as it shows, where a Save lays them too (sheetface)
  function koWith(s: Sheet, slot: number | null, n: number): number[] | null { if (!s.ko) return null; var ko = s.ko.slice(), at = slot == null ? 0 : ko.indexOf(slot) + 1; Array.prototype.splice.apply(ko, ([at, 0] as Raw).concat(places(n).map(function (i) { return s.free + i; }))); return ko; }
  // the order that shows, or `ko`, made the kept one for good: a column moved for good, a copy that is kept so. Every formula names the very cells it named
  function settled(s: Sheet, ko?: number[] | null): Raw {
    if (!s.ko) return s; ko = ko || s.co; return next(s, { ko: koOf(ko, s.co), tr: has(s) || s.rd ? s.tr.concat([{ look: 1, rows: null, cols: null, kcols: runsTo(whereTo(s.ko, ko)), n: s.n, m: s.m }]) : s.tr });
  }
  function insert(s: Sheet, a: Act): Raw {
    var len = lineOf(a.what, s), at = whole(a.at, 0, len), n = whole(a.n == null ? 1 : a.n, 1, ANY), i;
    if (a.what === "col") { var co = s.co.slice(), cw = s.cw.slice(); for (i = 0; i < n; i++) { co.splice(at + i, 0, s.free + i); cw.splice(at, 0, 0); } var wide = colsDone(s, co, cw, pIns(len, at, n), n, false, koWith(s, at ? s.co[at - 1] : null, n)); return s.og && s.og.c ? app.tieGrown(s, wide, at, n) : wide; }
    var bands = s.bands.slice(), k = cutAt(bands, at), put: Raw = blankBands(n);
    Array.prototype.splice.apply(bands, ([k, 0] as Raw).concat(put)); knit(bands, k + put.length); knit(bands, k);
    return rowsDone(s, bands, pIns(len, at, n));
  }
  function span(s: Sheet, a: Act): number[] { var len = lineOf(a.what, s), x = whole(a.from, 0, len - 1), y = whole(a.to == null ? a.from : a.to, 0, len - 1); return [Math.min(x, y), Math.max(x, y), len]; }
  function remove(s: Sheet, a: Act): Raw {
    var p = span(s, a), K = a.what === "col" ? null : runs(s); if (K && K.many(p[0], p[1]) <= p[1] - p[0]) return app.taken(s, K.list(p[0], p[1]));      // a filter is on: the rows that show go, the others stay
    if (p[1] - p[0] + 1 >= p[2]) return s;
    s = handed(s, a.what, p[0], p[1]);
    if (a.what === "col") { var co = s.co.slice(), cw = s.cw.slice(); co.splice(p[0], p[1] - p[0] + 1); cw.splice(p[0], p[1] - p[0] + 1); return colsDone(s, co, cw, pDel(p[2], p[0], p[1]), 0, false, s.ko && s.ko.filter(function (x) { return co.indexOf(x) >= 0; })); }
    var bands = s.bands.slice(), k1 = cutAt(bands, p[0]), k2 = cutAt(bands, p[1] + 1), out = bands.splice(k1, k2 - k1), ct: Raw = null;
    out.forEach(function (b) { if (b.h) b.h.forEach(function (hs, slot) { ct = ct || s.ct.map(function (x) { return x.slice(); }); hs.forEach(function (k, i) { ct[i][slot] -= k; }); }); });      // what goes with the rows, by their bands' own counts
    knit(bands, k1);
    return rowsDone(s, bands, pDel(p[2], p[0], p[1]), ct);
  }
  // a merge whose first row (column) is taken out while others of it stay goes on from the first that stays, with all its cell holds, as
  // the table's own editing has it: the cell is handed on before the lines go
  function handed(s: Sheet, what: unknown, a: number, b: number): Raw {
    var i = what === "col" ? 1 : 0, g: Raw = null;
    merges(s).forEach(function (q: Raw) { see(1); if (q[i] < a || q[i] > b || q[i] + q[i + 2] - 1 <= b) return; g = g || Object.assign(open(s), { under: 1 }); set(g, i ? q[0] : b + 1, i ? b + 1 : q[1], val(s, q[0], q[1])); });
    return g ? done(g) : s;
  }
  // whether lines a..b moved to `at` would tear a merge: some of its lines go and some stay, or they would land inside it. Such a
  // move is not made (`why` says so), as a table's own editing makes none
  function torn(s: Sheet, what: unknown, a: number, b: number, at: number): Raw {
    var i = what === "col" ? 1 : 0;
    // on a data source's sheet lines may change their places within one (a column under a title over all of them, a row of North's), but its first, which holds the word
    return merges(s).some(function (q: Raw) { var x = q[i], y = x + q[i + 2] - 1; see(1); if (s.own && a > x && b <= y && at > x && at <= y + 1) return false; return x <= b && y >= a ? x < a || y > b : at > x && at <= y; });
  }
  function move(s: Sheet, a: Act): Raw {
    var p = span(s, a), at = whole(a.at, 0, p[2]); if ((at >= p[0] && at <= p[1] + 1) || torn(s, a.what, p[0], p[1], at) || (a.what !== "col" && apartBy(s, p[0], p[1]))) return s;
    if (a.what === "col" && !s.lk) s = settled(s);      // moved for good, the order that showed is the source's own from now on
    var L = p[1] - p[0] + 1, to = at > p[1] ? at - L : at, P: Raw = pMov(p[2], p[0], p[1], at);
    var tied = s.og ? function (x: Raw) { return app.tieMoved(s, x, a.what, p[0], p[1], at, P); } : function (x: Raw) { return x; };
    if (a.what === "col") { var co = s.co.slice(), cw = s.cw.slice(), b1 = co.splice(p[0], L), b2 = cw.splice(p[0], L); Array.prototype.splice.apply(co, ([to, 0] as Raw).concat(b1)); Array.prototype.splice.apply(cw, ([to, 0] as Raw).concat(b2)); return tied(colsDone(s, co, cw, P, 0, !!s.lk, s.lk ? s.ko || s.co : null)); }      // (a sheet that takes looks alone: an order to look at)
    var bands = s.bands.slice(), kA, kB, kT, block: Raw;
    if (at < p[0]) { kT = cutAt(bands, at); kA = cutAt(bands, p[0]); kB = cutAt(bands, p[1] + 1); block = bands.splice(kA, kB - kA); Array.prototype.splice.apply(bands, ([kT, 0] as Raw).concat(block)); knit(bands, kB); knit(bands, kT + block.length); knit(bands, kT); }
    else { kA = cutAt(bands, p[0]); kB = cutAt(bands, p[1] + 1); kT = cutAt(bands, at); block = bands.splice(kA, kB - kA); Array.prototype.splice.apply(bands, ([kT - block.length, 0] as Raw).concat(block)); knit(bands, kT); knit(bands, kT - block.length); knit(bands, kA); }
    return tied(rowsDone(s, bands, P));
  }

  // ---- cells set where they stand: the list of bands copied once, each band that changes once, each of its columns once; the
  // sheet grown to (n, m) first
  function grown(s: Sheet, n: number, m: number): Raw {
    var N = Math.max(s.n, n), M = Math.max(s.m, m); if (N === s.n && M === s.m) return s;
    var bands = s.bands, co = s.co, cw = s.cw, free = s.free;
    if (M > s.m) { co = co.concat(places(M - s.m).map(function (i) { return free + i; })); cw = cw.concat(noughts(M - s.m)); free += M - s.m; }
    if (N > s.n) { bands = bands.concat(blankBands(N - s.n)); knit(bands, s.bands.length); }
    see(bands.length + M);
    var ko = M > s.m ? koWith(s, s.co[s.m - 1], M - s.m) : s.ko || null;      // (kept beside the column it was put behind: where that is not the last one, the kept columns after it stand further on)
    return next(s, { m: M, bands: bands, co: co, ko: koOf(ko, co), free: free, cw: cw, ct: wider(s.ct, M - s.m), tr: ko && M > s.m && (has(s) || s.rd) ? s.tr.concat([Object.assign({ rows: null, cols: null, kcols: runsTo(whereTo(s.ko!, ko)), n: s.n, m: s.m }, putAt(s, s.m, M - s.m, ko, co))]) : s.tr });
  }
  function open(s: Sheet): { s: Sheet; bands: null; mine: {}; ct: null; } { return { s: s, bands: null, mine: {}, ct: null }; }
  // band k as the act's own copy, made once
  function mine(g: Work, k: number): Band {
    if (!g.bands) { g.bands = g.s.bands.slice(); see(g.bands.length); }
    if (g.mine[k]) return g.bands[k]; var band = g.bands[k] = Object.assign({}, g.bands[k], { c: g.bands[k].c.slice() }); if (band.h) band.h = band.h.slice(); g.mine[k] = {}; see(band.c.length); return band;
  }
  function set(g: Work, r: number, c: number, v: Kept): void {
    var s = g.s; if (r >= s.n || c >= s.m) return;
    if (s.mg && !g.under) { var w = under(s, r, c); if (w && (w[0] !== r || w[1] !== c)) return; }      // what lies under a merged cell takes nothing: the merged cell stays whole 
    if (s.ro && s.ro[s.co[c]] && !s.lk && r !== footRow(s)) return;      // a column that is worked out takes nothing, but a look where looks are all a sheet takes 
    var k = bandOf(s, r), slot = s.co[c], band = mine(g, k), bm = g.mine[k], arr, was;
    arr = band.c[slot]; if (!bm[slot]) { arr = band.c[slot] = arr ? arr.slice() : blanks(band.n); bm[slot] = 1; see(band.n); if (band.h && band.h[slot]) band.h[slot] = band.h[slot].slice(); }
    was = arr[r - s.at[k]]; arr[r - s.at[k]] = v; see(1);
    var b0 = kinds(was), b1 = kinds(v); if (b0 === b1) return;
    if (!g.ct) g.ct = s.ct.map(function (a) { return a.slice(); }); if (!band.h) band.h = [];
    var hs = band.h[slot] || (band.h[slot] = noughts(NK)); tally(g.ct, hs, slot, b0, -1); tally(g.ct, hs, slot, b1, 1);
  }
  function done(g: Work): Raw { return g.bands ? next(g.s, { bands: g.bands, ct: g.ct || g.s.ct }) : g.s; }
  // whether words of a paste would stand under a merged cell: they are left out, and said
  function pastesUnder(s: Sheet, a: Act): Raw {
    var M = merges(s); if (!M.length) return false; if (runs(s)) { var g0 = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY }), D0: Raw = g0 ? places1(s, runs(s), whole(a.at && a.at[0], 0, s.n - 1), g0.cells.length) : [], c0 = whole(a.at && a.at[1], 0, s.m - 1); return M.some(function (q: Raw) { var i = D0.indexOf(q[0]); for (var j = Math.max(c0, q[1] + 1); i >= 0 && j < Math.min(c0 + g0.cells[0].length, q[1] + q[3]); j++) if (/\S/.test(g0.cells[i][j - c0])) return true; return false; }); }
    var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1), got = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY }), B = got ? got.cells : [];
    return M.some(function (q: Raw) { for (var i = Math.max(r, q[0]); i < Math.min(r + B.length, q[0] + q[2]); i++) for (var j = Math.max(c, q[1]); j < Math.min(c + B[0].length, q[1] + q[3]); j++) if ((i !== q[0] || j !== q[1]) && /\S/.test(B[i - r][j - c])) return true; return false; });
  }
  function boxOf(s: Sheet, b: Raw): { r0: number; r1: number; c0: number; c1: number; } { b = b || {}; var r0 = whole(b.r0, 0, s.n - 1), r1 = whole(b.r1 == null ? b.r0 : b.r1, 0, s.n - 1), c0 = whole(b.c0, 0, s.m - 1), c1 = whole(b.c1 == null ? b.c0 : b.c1, 0, s.m - 1); return { r0: Math.min(r0, r1), r1: Math.max(r0, r1), c0: Math.min(c0, c1), c1: Math.max(c0, c1) }; }
  function put(s: Sheet, a: Act): Raw {
    var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1), g = open(s);
    var q0 = typed(entry(s, r, c, a.t), wears(val(s, r, c)), s, a.asis ? {} : null), b = a.was || s; if (isFm(q0) && r < b.n && c < b.m && isFm(val(b, r, c)) && toKept(s, F().home(raw(b, r, c))) === q0.fm) { if (s.ko && b.tr === s.tr && (s.ko === b.ko)) q0.fm = fmOf(b, val(b, r, c)); q0.t = val(b, r, c).t; if (val(b, r, c).ol) q0.ol = val(b, r, c).ol; }      // the very formula typed again (`was`: the sheet as the typing began) keeps its last words, which it shows where its source is gone 
    set(g, r, c, q0); hit = [{ r0: r, r1: r, c0: c, c1: c }]; return done(g);
  }
  function edit(s: Sheet, a: Act): Raw {
    var bs = boxesOf(s, a.box), b0 = bs[0], t = String(a.t == null ? "" : a.t), fm = /^=./.test(t.trim()), g = open(s);      // several ranges: a formula shifted from the first one's first cell
    var K = runs(s), r0 = K ? K.next(b0.r0) : b0.r0;
    bs.forEach(function (b) { over(K, b.r0, b.r1, function (a1, z1) { for (var r = a1; r <= z1; r++) for (var c = b.c0; c <= b.c1; c++) { var f = wears(val(s, r, c)); set(g, r, c, fm ? shifted(t, r - r0, c - b0.c0, f, s, a.asis ? {} : null) : plain(entry(s, r, c, t), f)); } }); });
    hit = bs; return done(g);
  }
  function fillOf(x: unknown): Raw { if (x === "" || x === "none" || x == null) return ""; var f = C().fmt({ fill: x }); return f && f.fill && f.fill !== "none" ? f.fill : null; }
  function colour(s: Sheet, a: Act): Sheet {
    var fill = fillOf(a.fill); if (fill === null) return s;
    return dressed(s, boxesOf(s, a.box), function (w) { return Object.assign({}, w, { f: Object.assign({}, w.f, fill ? { fill: fill } : { fill: undefined, fill2: undefined }) }); });
  }
  function paste(s: Sheet, a: Act): Raw {
    var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1);
    var got = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY });
    if (!got) return put(s, { at: [r, c], t: a.text == null ? "" : String(a.text).replace(/[\r\n]+$/, "") });      // one cell's text
    var B = got.cells.slice(0, got.rows), w = B[0].length, D = places1(s, runs(s), r, B.length), z = D ? D[D.length - 1] : r + B.length - 1, s1 = grown(s, z + 1, c + w), g = open(s1), i, j, y;
    see(B.length * w);
    for (i = 0; i < B.length; i++) for (y = D ? D[i] : r + i, j = 0; j < w; j++) set(g, y, c + j, typed(entry(s1, y, c + j, B[i][j]), y < s.n && c + j < s.m ? wears(val(s, y, c + j)) : undefined, s1));
    hit = [{ r0: r, r1: z, c0: c, c1: c + w - 1 }]; return done(g);
  }
  // the fill handle: the cells of `from` carried into `to` (which holds `from` and runs on from one of its sides)
  function seriesOf(src: string[], n: number, copy: boolean, back: boolean): Raw[] {
    var out = [], cur = src;
    while (out.length < n) {
      var part: Raw = C().series({ src: cur, n: Math.min(1000, n - out.length), copy: copy, back: back });     // the canvas's rule answers a thousand at a time
      for (var i = 0; i < part.length; i++) out.push(part[i]); cur = back ? part.slice(-src.length).reverse() : part.slice(-src.length);
    }
    return out;
  }
  // `flip`: Ctrl held on the fill square, the other way round: what is carried on is copied, and one figure, which is copied, is counted on by one. A figure written as a
  // day is a day: carried on, and copied with Ctrl
  function carried(src: Cell[], n: number, a: Act, back: boolean): Raw[] {
    var w = src.map(function (x) { return x.t; }), one = src.length === 1 && TR().tnum(w[0]), day = one && src[0].nf && src[0].nf.k === "date";
    if (a.copy || !one || !!a.flip === !!day) return seriesOf(w, n, !!(a.copy || a.flip), back);
    var by = one.pct ? 0.01 : 1, other = TR().tfmt(Object.assign({}, one, { v: +(one.v + (back ? by : -by)).toPrecision(15) }), null); return seriesOf(back ? [w[0], other] : [other, w[0]], n, false, back);
  }
  // a merged cell among the cells a fill starts from or fills: nothing is filled, as in a table
  function fillsOver(s: Sheet, f: Raw, tall: Raw, near: Raw, far: Raw): Raw {
    var a = Math.min(near, far, tall ? f.r0 : f.c0), b = Math.max(near, far, tall ? f.r1 : f.c1), x = tall ? { r0: a, r1: b, c0: f.c0, c1: f.c1 } : { r0: f.r0, r1: f.r1, c0: a, c1: b };
    return merges(s).some(function (q: Raw) { see(1); return meets(q, x); });
  }
  function meets(q: Merge, b: Box): boolean { return q[0] <= b.r1 && q[0] + q[2] > b.r0 && q[1] <= b.c1 && q[1] + q[3] > b.c0; }
  function fill(s: Sheet, a: Act): Raw {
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
      var src: Raw[] = []; for (i = from[0]; i <= from[1]; i++) src.push(cell(s, tall ? (P0 ? P0[i] : i) : L, tall ? L : i));
      var k = src.length, fm = src.some(function (x: Raw) { return typeof x.fm === "string"; }), said: Raw = fm ? null : carried(src, n, a, back);
      see(k);
      for (j = 0; j < n; j++) {
        var at = P1 ? P1[j] : back ? near - j : near + j, ix = back ? (((-1 - j) % k) + k) % k : j % k, one: Raw = src[ix], dist = at - (P0 ? P0[ix] : from[0] + ix);
        var v = fm && typeof one.fm === "string" ? shifted(one.fm, tall ? dist : 0, tall ? 0 : dist, wears(one), s1, one) : plain(fm ? one.t : said[j], wears(one));
        set(g, tall ? at : L, tall ? L : at, s1.wr ? clad(v, one, wornBy(s1, s1.co[tall ? L : at])) : v);      // it wears what the cell it was filled from shows, said against what its own column wears
      }
    }
    hit = [tall ? { r0: Math.min(near, far), r1: Math.max(near, far), c0: f.c0, c1: f.c1 } : { r0: f.r0, r1: f.r1, c0: Math.min(near, far), c1: Math.max(near, far) }];
    return done(g);
  }
  // ---- the acts a table can be given, on a sheet of any size. One table
  // engine, and no ceiling. Each does what the editing screen
  // of slides and dashboards does to its table, and leaves the sheet it was given as it was; what each value may be is asked of the
  // table's own cleaner, never said again here
  // the boxes an act works on: one, or a list of them (several ranges); each grown until no merged cell is cut by it
  // a sheet that takes looks alone (`lk`) takes them on whole columns or on its row of headings, whatever range is handed in
  // on a data source's sheet, whose title often stands merged over every column, whole columns or whole rows chosen are those alone: nothing done to a column reaches the others by its title (`full`: grown all the same)
  function boxesOf(s: Sheet, b: Raw): { r0: number; r1: number; c0: number; c1: number; }[] { return s.lk ? boxes0(s, b).map(function (x) { return x.r1 ? Object.assign(x, { r0: 0, r1: s.n - 1 }) : x; }) : boxes0(s, b); }
  function kept1(s: Sheet): Raw { return s.lk ? null : runs(s); }      // the rows a look is put on: those that show while a filter is on; every one where a column wears it
  function boxes0(s: Sheet, b: Raw, full?: Raw): { r0: number; r1: number; c0: number; c1: number; }[] {
    var l = (Array.isArray(b) ? b : [b]).map(function (x) { return boxOf(s, x); }), M = merges(s); if (!M.length) return l;
    l.forEach(function (x) { var one = s.own && !full, cs = one && s.n > 1 && x.r0 === 0 && x.r1 === s.n - 1, rs = one && s.m > 1 && x.c0 === 0 && x.c1 === s.m - 1; if (cs || rs) return; for (var on = true; on;) { on = false; M.forEach(function (q: Raw) { see(1); if (!meets(q, x)) return; var y = [Math.min(x.r0, q[0]), Math.max(x.r1, q[0] + q[2] - 1), Math.min(x.c0, q[1]), Math.max(x.c1, q[1] + q[3] - 1)]; if (y[0] !== x.r0 || y[1] !== x.r1 || y[2] !== x.c0 || y[3] !== x.c1) { x.r0 = y[0]; x.r1 = y[1]; x.c0 = y[2]; x.c1 = y[3]; on = true; } }); } });
    return l;
  }
  // `head`: the first row is the headings though the sheet has no switch for it; a filter put on such a sheet says so itself (`fr` 2)
  function body(s: Sheet, head?: unknown): [first: number, past: number] { var V = values(s); return TR().tbody({ rows: { length: s.n }, head: V.head || V.fr || head, total: V.total }); }
  // ---- the rows that show while a filter is on.
  // What is done then is done to them alone, and here is the one place every act asks: the chosen rows as runs, [from, to], in order. `runs(s)` is null
  // where no filter acts (every act then works as it always did); it is made once a filter, never once an act, as two short lists of numbers:
  //   many(a, z)   how many of the rows a..z show;  has(r);  next(r), back(r) the row itself or the nearest one that shows under it, over it (-1: none)
  //   list(a, z)   those rows, one number each (rows, never cells);  each(a, z, fn)  fn(from, to) for every run of them
  // A row hidden by hand is left alone too while a filter is on; the headings and the total row always show
  var RUNS = new WeakMap();
  function runs(s: Sheet): Raw {
    var V = values(s); if (!V.fr || !V.fl) return null; var p = app.plan(s); if (!p || tall0(s)) return null; var K = RUNS.get(p); if (K && K.n === s.n) return K;
    var A: Raw[] = [], Z: Raw[] = [], N: Raw[] = [], sum = 0, add = function (r: number) { if (A.length && Z[Z.length - 1] === r - 1) Z[Z.length - 1] = r; else { if (A.length) sum += Z[Z.length - 1] - A[A.length - 1] + 1; A.push(r); Z.push(r); N.push(sum); } }, B = body(s);
    if (B[0]) add(0); p.rows.forEach(add); if (B[1] < s.n) add(s.n - 1); see(p.rows.length);
    var find = function (r: number) { var lo = 0, hi = A.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (Z[mid] < r) lo = mid + 1; else hi = mid; } return lo; };      // the first run that ends at r or after it
    var under0 = function (r: number) { var i = find(r); return i === A.length ? (A.length ? N[i - 1] + Z[i - 1] - A[i - 1] + 1 : 0) : N[i] + Math.max(0, r - A[i]); };      // how many show before r
    K = { n: s.n, rows: p.rows, size: A.length, has: function (r: number) { var i = find(r); return i < A.length && A[i] <= r; }, many: function (a: Raw, z: number) { return Math.max(0, under0(z + 1) - under0(a)); },
      next: function (r: number) { var i = find(r); return i < A.length ? Math.max(r, A[i]) : -1; }, back: function (r: number) { var i = find(r); return i < A.length && A[i] <= r ? r : i ? Z[i - 1] : -1; },
      each: function (a: Raw, z: number, fn: Raw) { for (var i = find(a); i < A.length && A[i] <= z; i++) fn(Math.max(a, A[i]), Math.min(z, Z[i])); },
      list: function (a: Raw, z: number) { var o: Raw[] = []; K.each(a, z, function (x: Raw, y: Raw) { for (; x <= y; x++) o.push(x); }); see(o.length); return o; } };
    RUNS.set(p, K); return K;
  }
  function over(K: Runs | null, a: number, z: number, fn: (from: number, to: number) => void): void { if (K) K.each(a, z, fn); else fn(a, z); }
  function beyond(K: Runs | null, b: Box, n: number, fn: (from: number, to: number) => void): void { var at = 0; over(K, b.r0, b.r1, function (a, z) { if (a > at) fn(at, a - 1); at = z + 1; }); if (at < n) fn(at, n - 1); }      // every row that is not one of them
  // where h rows of a paste or a copy are laid from row r on: the rows that show, then past the sheet's end; null: one under the other, as they come
  function places1(s: Sheet, K: Runs | null, r: number, h: number): number[] | null { if (!K) return null; var o = [], i = r; while (o.length < h && i >= 0 && i < s.n) { i = K.next(i); if (i >= 0) o.push(i++); } for (i = s.n; o.length < h; i++) o.push(i); see(h); return o; }
  function apartBy(s: Sheet, a: number, z: number): boolean { var K = runs(s); return !!K && K.many(a, z) < z - a + 1; }      // whether rows the filter leaves out stand among them
  // the marks of what the filters the sheet keeps leave out, set on its bands: as a filter is pressed (`filter`, "Apply again") and as a sheet is read in,
  // never as something is typed, so no row goes from under the reader's hand. `any`: whether some row has a mark
  function marked(s: Sheet): Raw {
    var V = values(s), on = V.fr && V.fl && !tall0(s), show: Raw = on ? new Uint8Array(s.n) : null, B = body(s), off = false, moved = false;
    if (on) { show[0] = B[0] ? 1 : 0; if (B[1] < s.n) show[s.n - 1] = 1; order(s, { fl: V.fl, hand: 1 }).forEach(function (r: number) { show[r] = 1; }); }
    var bands = s.bands.map(function (b: Raw, k) {
      var x = null, i, at = s.at[k]; if (on) for (i = 0; i < b.n; i++) if (!show[at + i]) { x = x || new Uint8Array(b.n); x[i] = 1; off = true; }
      if (!x && !b.x) return b; if (x && b.x && x.every(function (v, j) { return v === b.x[j]; })) return b; moved = true; b = Object.assign({}, b); if (x) b.x = x; else delete b.x; return b;
    }); see(on ? s.n : bands.length);
    if (!moved) return s; if (SRC.get(s.bands)) SRC.set(bands, SRC.get(s.bands)); return next(s, { bands: bands });
  }
  // which part of the table a cell is, as the table's look has it (`F`: the first and the last column that show)
  function partOf(s: Sheet, V: Loose, r: number, c: number, role: unknown, F: number[]): "" | "head" | "total" | "fcol" | "lcol" { return (V.head && r === 0) || role === "h" ? "head" : V.total && s.n > 1 && r === s.n - 1 ? "total" : V.fcol && c === F[0] ? "fcol" : V.lcol && F[1] > F[0] && c === F[1] ? "lcol" : ""; }
  function styleOf(V: Loose): Raw { var R = TR(); return R.TSTYLE[V.st] || R.TSTYLES[0][2]; }
  // what the cells of the boxes wear changed: `fn(w, bold)` answers what a cell wearing `w` ({ f?, nf?, bd? }) is to wear (`bold`: whether its
  // style writes it bold). A whole column, or more than half of one longer than MOST rows, is worn by the column: held once, and only the
  // cells that then differ say their own; anything smaller is said cell by cell
  function dressed(s: Sheet, bs: Box[], fn: (w: Worn, bold: boolean) => Worn): Sheet {
    var V = values(s), S = styleOf(V), ends: Raw[] = [], had: Raw[] = [];
    var ask = function (w: Raw, bold: Raw) { if (had[0] && had[0].f === w.f && had[0].nf === w.nf && had[0].bd === w.bd && had[2] === bold) return had[1]; had = [w, eff(TR().cellOf(Object.assign({ t: "" }, fn(w, bold)), ANYS), BARE), bold]; return had[1]; };
    var bold = function (r: number, c: number, v: Raw) { return !!(S[partOf(s, V, r, c, typeof v === "string" ? "" : v.r, [0, s.m - 1])] || {}).b; };
    if (V.head) ends.push(0); if (V.total && s.n > 1) ends.push(s.n - 1);
    bs.forEach(function (b) {
      var g = open(s), wr = null, K = kept1(s), len = K ? K.many(b.r0, b.r1) : b.r1 - b.r0 + 1, all = len === s.n || (len > MOST && len * 2 > s.n) || (!!s.lk && b.r1 > 0 && !(b.r0 === s.n - 1 && s.n > 2)), mine1 = function (r: number) { return r >= b.r0 && r <= b.r1 && (!K || K.has(r)); };
      for (var c = b.c0; c <= b.c1; c++) {
        var slot = s.co[c], W0 = wornBy(s, slot), r, k, i; if (s.ro && s.ro[slot] && !s.lk) continue;
        if (!all) { over(K, b.r0, b.r1, function (a, z) { for (r = a; r <= z; r++) { var v = val(s, r, c); set(g, r, c, clad(v, ask(eff(v, W0), bold(r, c, v)), W0)); } }); continue; }
        var W1 = ask(eff("", W0), bold(-1, c, ""));
        var put1 = function (r: number, v: Raw) { var to = clad(v, mine1(r) ? ask(eff(v, W0), bold(r, c, v)) : eff(v, W0), W1); if (to !== v) set(g, r, c, to); };
        for (k = 0; k < s.bands.length; k++) {                        // the cells that wear something of their own, found by the bands' counts
          var h = s.bands[k].h && s.bands[k].h![slot]; see(1); if (!h || !(h[1] || h[2] || h[3] || h[5])) continue;
          var arr = s.bands[k].c[slot]; for (i = 0; i < arr.length; i++) if (kinds(arr[i]) & 46) put1(s.at[k] + i, arr[i]);
        }
        var bare = function (r: number) { var v = val(s, r, c); see(1); if (!(kinds(v) & 46)) put1(r, v); };
        beyond(K, b, s.n, function (a, z) { for (; a <= z; a++) bare(a); }); ends.forEach(function (r) { if (mine1(r)) bare(r); });
        wr = wr || Object.assign({}, s.wr); if (Object.keys(W1).length) wr[slot] = W1; else delete wr[slot];
      }
      s = done(g); if (wr) s = next(s, { wr: Object.keys(wr).length ? wr : null });
    });
    hit = false; return s;
  }
  // a look of words: every name the table's cleaner lets a cell carry (`CELL_F`: b, i, u, s, font, pt, fw, c, hl, case, al, an, lh, fill, fill2,
  // dir, list), "" or null: as its style has it; kept only where it differs from what its style shows (its weight, the middle of its height)
  function lookOf(s: Sheet, a: Act): Sheet {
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
  function format(s: Sheet, a: Act): Sheet {
    var x = a.nf, R = TR(), bs = boxesOf(s, a.box); if (whyFormat(a)) return s;
    s = dressed(s, bs, function (w) {
      var o = w.nf, to: Raw = null;
      if (x && x.k !== undefined) { to = Object.assign({}, o, { k: x.k }); if (o && o.k !== x.k) { delete to.h; delete to.p; } }      // what of it the new kind has stays: the cleaner knows
      else if (x && o) to = Object.assign({}, o);
      if (to) Object.keys(x).forEach(function (k) { if (k === "k") return; if (x[k] === "" || x[k] == null) delete to[k]; else to[k] = x[k]; });
      return Object.assign({}, w, { nf: R.nfOf(to) || undefined });
    });
    hit = bs; return s;                                               // a day and a per cent are read by their format, so what reads these cells is worked out again
  }
  function whyFormat(a: Act): string { var c = a.nf && a.nf.cur; return c && !/^[A-Z]{3}$/.test(c) ? SAY.cur : ""; }
  // borders as the table's: `what` every edge of the box ("all"), its outer ones ("out"), its inner ones ("in"), a side ("t", "r", "b", "l"), none of
  // them ("none": an edge set to none hides its style's line too), or as the style has them ("back"); `line` { c, w, d } the pen. An edge
  // between two cells is written on both; none runs through a merged cell. The box is taken in the few parts whose cells take the same
  // edges (its corners, sides and middle, and the cells round it), so a whole column's are held once
  var EDGES = ["all", "out", "in", "t", "r", "b", "l", "none", "back"];
  function edgeNow(a: Act): Edge | 0 | null | undefined { return a.what === "none" ? 0 : a.what === "back" ? null : TR().edgeOf(Object.assign({ c: "dark" }, a.line)); }
  function border(s: Sheet, a: Act): Sheet {
    var what = a.what, e = edgeNow(a); if (EDGES.indexOf(what) < 0 || e === undefined) return s;
    var want = function (outer: Raw, side: Raw) { return what === "all" || what === "none" || what === "back" || (what === "out" && outer) || (what === "in" && !outer) || (outer && what === side); };
    boxesOf(s, a.box).forEach(function (b) {
      // a filter is on: the edges run round and between the rows that show, as if they stood one under the other (`b` those rows, the first and the last of
      // them; `near`: the ones that show before and after them)
      var K = kept1(s), before = b.r0 - 1, after = s.lk ? -1 : b.r1 + 1; if (K && !K.many(b.r0, b.r1)) return; if (K) { b = Object.assign({}, b, { r0: K.next(b.r0), r1: K.back(b.r1) }); before = b.r0 ? K.back(b.r0 - 1) : -1; after = b.r1 + 1 < s.n ? K.next(b.r1 + 1) : -1; }
      var row = function (i: number) { return i >= b.r0 && i <= b.r1 + 1 && want(i === b.r0 || i === b.r1 + 1, i === b.r0 ? "t" : "b"); }, col = function (j: number) { return j >= b.c0 && j <= b.c1 + 1 && want(j === b.c0 || j === b.c1 + 1, j === b.c0 ? "l" : "r"); };
      var sides = function (r0: number, r1: number, c0: number, c1: number) { var o = []; if (c0 <= b.c1 && c1 >= b.c0) { if (row(r0)) o.push("t"); if (row(r1 + 1)) o.push("b"); } if (r0 <= b.r1 && r1 >= b.r0) { if (col(c0)) o.push("l"); if (col(c1 + 1)) o.push("r"); } return o; };
      var lined: Raw = function (w: Raw, ks: Raw, by: Raw) { var bd = Object.assign({}, w.bd); ks.forEach(function (k: Raw) { if (e === null || (by && s.lk)) delete bd[k]; else bd[k] = e; });      // `by`: a column beside the box; where columns wear their looks its edge gives way and is not said twice, so a column moved leaves no line behind
        return Object.assign({}, w, { bd: Object.keys(bd).length ? bd : undefined }); };
      var cut = function (a: Raw, z: number, n: number) { return [[a - 1, a - 1], [a, a], [a + 1, z - 1], [z, z], [z + 1, z + 1]].filter(function (p, i) { return p[0] <= p[1] && p[0] >= 0 && p[1] < n && !(i === 3 && z === a); }); };
      var round = { r0: b.r0 - 1, r1: b.r1 + 1, c0: b.c0 - 1, c1: b.c1 + 1 }, was = merges(s).filter(function (q: Raw) { see(1); return meets(q, round); }).map(function (q: Raw) { var c = cell(s, q[0], q[1]); return [q, lined(c, sides(q[0], q[0] + q[2] - 1, q[1], q[1] + q[3] - 1))]; });
      cut(b.r0, b.r1, s.n).forEach(function (y) { var y0 = y[0] === b.r0 - 1 ? before : y[0] === b.r1 + 1 ? after : y[0], y1 = y0 === y[0] ? y[1] : y0; if (y0 >= 0) cut(b.c0, b.c1, s.m).forEach(function (x) { var ks = sides(y[0], y[0], x[0], x[0]); if (ks.length) s = dressed(s, [{ r0: y0, r1: y1, c0: x[0], c1: x[1] }], function (w) { return lined(w, ks, x[0] < b.c0 || x[0] > b.c1); }); }); });
      var g = open(s); was.forEach(function (x: Raw) { set(g, x[0][0], x[0][1], clad(val(s, x[0][0], x[0][1]), x[1], wornBy(s, s.co[x[0][1]]))); }); s = done(g);      // a merged cell's edges are those round it
    });
    hit = false; return s;
  }
  // every cell of the boxes answered anew by `fn(v)`, a column of a band never typed passed over (`only`: a kind; the bands that hold none of it too).
  // A column of a band that lies whole in a box, whose cells are words alone, is let go whole where they are to be empty
  function eachIn(s: Sheet, bs: Box[], fn: Raw, only?: Raw): Sheet {
    bs.forEach(function (b) {
      var g: Raw = open(s), i = only ? KINDS.indexOf(only) : -1, K = kept1(s); g.under = 1;
      for (var k = bandOf(s, b.r0); k < s.bands.length && s.at[k] <= b.r1; k++) for (var c = b.c0, B = s.bands[k]; c <= b.c1; c++) {
        var slot = s.co[c], arr = B.c[slot], h = B.h && B.h[slot], at = s.at[k]; see(1);
        if (!arr || (i >= 0 && !(h && h[i])) || (s.ro && s.ro[slot] && !s.lk)) continue;
        over(K, Math.max(at, b.r0), Math.min(at + B.n - 1, b.r1), function (x, y) {
          x -= at; y -= at; if (i < 0 && !(h && h.some(Boolean)) && x === 0 && y === B.n - 1) { mine(g, k).c[slot] = undefined as never; g.mine[k][slot] = 0; return; }
          for (; x <= y; x++) { var to = fn(arr[x]); if (to !== arr[x]) set(g, at + x, c, to); }
        });
      }
      s = done(g);
    });
    return s;
  }
  function emptied(s: Sheet, bs: Box[]): Sheet { return eachIn(s, bs, function (v: Raw) { var w = wears(v); return w ? dress({ t: "" }, w) : ""; }); }
  // clear the look ("look": look, number format, borders, the look of single words), the words ("words": what a cell wears stays) or both ("all")
  function clear(s: Sheet, a: Act): Sheet {
    var bs = boxesOf(s, a.box), w = a.what || "all";
    if (w !== "words") { s = border(s, { box: bs, what: "back" }); s = dressed(s, bs, function () { return BARE; }); s = eachIn(s, bs, function (v: Raw) { if (typeof v === "string" || !v.runs) return v; v = Object.assign({}, v); delete v.runs; return kept(v); }, "runs"); }
    if (w !== "look") s = emptied(s, bs);
    hit = w === "look" ? false : bs; return s;
  }
  // a box of cells made one, as the table's: its words those of its first cell that shows some, its look and number format its first cell's,
  // its edges those the box had round it; what else it covers is gone. Merged cells inside it are taken into it
  function merge(s: Sheet, a: Act): Sheet {
    var bs = boxes0(s, a.box, 1); if (whyMerge(s, a)) return s;
    bs.forEach(function (b0, x) { var b = x ? boxes0(s, b0, 1)[0] : b0; s = joined(s, b); }); hit = bs; return s;
  }
  function whyMerge(s: Sheet, a: Act): string { return runs(s) && boxes0(s, a.box, 1).some(function (b) { return b.r1 > b.r0; }) ? SAY.mergeLeft : ""; }      // a cell across rows would put an end to the filter
  function inside(m: Merge, b: Box): boolean { return m[0] >= b.r0 && m[0] + m[2] - 1 <= b.r1 && m[1] >= b.c0 && m[1] + m[3] - 1 <= b.c1; }
  function joined(s: Sheet, b: Box): Raw {
    var M = merges(s), tl: Raw = cell(s, b.r0, b.c0), br = cell(s, b.r1, b.c1).bd || {}, near = tl.bd || {}, bd: Loose = {}, first: Raw = null, r, c;
    if ((b.r0 === b.r1 && b.c0 === b.c1) || (tl.rs || 1) * (tl.cs || 1) === (b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1)) return s;
    for (r = b.r0; r <= b.r1 && !first; r++) for (c = b.c0; c <= b.c1 && !first; c++) { see(1); if (val(s, r, c) !== "" && /\S/.test(shows(s, r, c))) { first = cell(s, r, c); if (first.fm) { first.fm = toKept(s, first.fm); if (s.tr.length) first.g = s.tr.length; } } }
    ["t", "l"].forEach(function (k) { if (near[k] !== undefined) bd[k] = near[k]; }); ["r", "b"].forEach(function (k) { if (br[k] !== undefined) bd[k] = br[k]; });
    M = M.filter(function (q: Raw) { return !meets(q, b); });
    s = eachIn(s, [b], function () { return ""; });
    var g = Object.assign(open(s), { under: 1 }), v: Loose = { t: first ? first.t : "" }; if (first) ["fm", "ff", "fa", "g", "runs", "r"].forEach(function (k) { if (first[k] !== undefined) v[k] = first[k]; });
    set(g, b.r0, b.c0, clad(v, { f: tl.f, nf: tl.nf, bd: Object.keys(bd).length ? bd : undefined }, wornBy(s, s.co[b.c0])));
    M.push([b.r0, b.c0, b.r1 - b.r0 + 1, b.c1 - b.c0 + 1]); see(M.length);
    return next(done(g), { mg: { l: M.sort(inOrder), g: s.tr.length } });
  }
  // the merged cells in the boxes given back: the cells each covered wear its look and its number format
  function split(s: Sheet, a: Act): Sheet {
    var bs = boxesOf(s, a.box), out: Raw[] = [], rest = merges(s).filter(function (q: Raw) { see(1); if (!bs.some(function (b) { return meets(q, b); })) return true; out.push(q); return false; }); if (!out.length) return s;
    var was = out.map(function (q) { return [q, cell(s, q[0], q[1])]; }); s = next(s, { mg: rest.length ? { l: rest, g: s.tr.length } : null });
    was.forEach(function (x) {
      var q = x[0], w = x[1], g; s = dressed(s, [{ r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 }], function () { return { f: w.f, nf: w.nf }; });
      g = open(s); set(g, q[0], q[1], clad(val(s, q[0], q[1]), w, wornBy(s, s.co[q[1]]))); s = done(g);
    });
    hit = fillsOf(s).length ? out.map(function (q) { return { r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 }; }) : false; return s;      // an answer it was in the way of has room now, all of it
  }
  // ---- the table's own values changed: `change(v)` works on a copy of them as they now read (columns by place); cleaned by the one cleaner, held
  // by the columns' own numbers
  function valued(s: Sheet, change: Raw): Raw {
    var v = Object.assign({}, values(s)), was = values(s), by = function (q: Raw) { var x = Object.assign({}, q, { c: s.co[q.c] }); if (x.f !== undefined) x.f = s.co[x.f]; return x; }; hit = false;
    change(v); v = TR().tkeys(v, {}, s.n, s.m, ANYS); see(TKEYS.length); if (same(v, was)) return s;
    ["cv", "fl", "dv", "kd"].forEach(function (k) { if (v[k]) v[k] = v[k].map(by); }); if (v.gb) v.gb = by(v.gb); if (v.hc) v.hc = v.hc.map(function (c: number) { return s.co[c]; });
    var hr = v.hr ? { l: v.hr, g: s.tr.length } : null; delete v.hr; return next(s, { tv: Object.keys(v).length ? v : null, hr: hr });
  }
  // switches, style and the like by their names (`v`: { head, band, total, fcol, lcol, bcol, st, fit, cpad, fzr, fzc, fr, ... }; 0, "" or null: off, as every table
  // starts). The filter row and a frozen heading row put the header row on; the filter row off takes its filters along
  function setting(s: Sheet, a: Act): Raw {
    if (s.lk && a.v && a.v.total !== undefined) s = byTotal(s, a.v.total, a.sums, a.divs);
    var was = values(s).fl, to = valued(s, function (v: Raw) { Object.keys(a.v || {}).forEach(function (k) { if (TKEYS.indexOf(k) < 0) return; if (a.v[k]) v[k] = a.v[k]; else delete v[k]; if (a.v[k] && (k === "fr" || k === "fzr")) v.head = 1; if (!a.v[k] && k === "fr") delete v.fl; }); });
    return same(values(to).fl, was) ? to : pressed(s, to);
  }
  // the total row of a sheet that takes looks alone is the one total row (`totalled`), put on or taken away by its switch: worked out from the rows, never kept. `sums`
  // what each column adds up as; what the last cells wear stands at the end still: the line under a column
  function byTotal(s: Sheet, on: Raw, sums: Raw, divs?: Raw): Raw {
    var n = s.n, src = SRC.get(s.bands), u = looks(s, ""), z = on ? n : n - 2, g, c, W, e; if (!!on === !!values(s).total || n < 2) return s;
    (on ? app.totalled(u, function (c: number) { return sums && sums[c]; }, true, divs || []) : [{ k: "delete", what: "row", from: n - 1, to: n - 1 }, { k: "set", v: { total: 0 } }]).forEach(function (a: Raw) { u = act(u, a); });
    g = open(u); for (c = 0; c < s.m && z > 0 && z < u.n; c++) { W = wornBy(s, s.co[c]); e = eff(val(s, n - 1, c), W); if (same(e, eff("", W))) continue; set(g, z, c, clad(val(u, z, c), e, W)); if (on) set(g, n - 1, c, clad(val(u, n - 1, c), eff("", W), W)); }
    u = done(g); if (src) SRC.set(u.bands, function (slot: number, r: number) { if (r < n) return src(slot, r); var k = bandOf(u, r), a = u.bands[k].c[slot]; return a ? a[r - u.at[k]] : ""; }); hit = null; return looks(u, s.lk);
  }
  function pressed(s: Sheet, to: Sheet): Raw { if (to !== s) carry(s, to); var x = marked(to); if (x !== to) carry(to, x); hit = false; return x; }      // the formulas worked out so far go along: a filter changes no word
  function colsOf(s: Sheet, a: Act): Raw { if (a.cols) return a.cols; var o: Loose = {}; boxesOf(s, a.box).forEach(function (b) { for (var c = b.c0; c <= b.c1; c++) o[c] = 1; }); return Object.keys(o).map(Number); }
  function ruleAt(l: Raw[], c: number): Raw { return (l || []).filter(function (r) { return r.c === c; })[0]; }
  // colour by value on the columns of the boxes: `rule` null: none; { k, ... } a rule of that kind (one of the same kind is changed, another keeps
  // the colour there was); values without `k` change the rule there is (null: given back). A figure's condition changed to another kind
  // starts from the column's own figures, as on a slide
  function byValue(s: Sheet, a: Act): Raw {
    var x = a.rule, cols = colsOf(s, a);
    return valued(s, function (v: Raw) {
      var l = (v.cv || []).filter(function (r: Raw) { return cols.indexOf(r.c) < 0; });
      if (x) cols.forEach(function (c: number) {
        var was = ruleAt(v.cv, c), k = x.k || (was && was.k); if (!k) return;
        var r = was && was.k === k ? Object.assign({}, was) : Object.assign({ c: c, k: k }, k === "hi" ? { op: "gt", a: 0 } : k === "goal" && v.head && ask.page.plot() && ask.page.plot()!.less(shows(s, 0, c)) ? { low: 1 } : {}, was && was.col ? { col: was.col } : {}), op = r.op;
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
  function listed(s: Sheet, a: Act): Raw {
    var x = a.rule, cols = colsOf(s, a), B = body(s, a.head);
    return valued(s, function (v: Raw) {
      var l = (v.dv || []).filter(function (r: Raw) { return cols.indexOf(r.c) < 0; });
      if (x) cols.forEach(function (c: number) {
        var r: Loose = { c: c, k: x.k }, seen: Loose = {}; if (x.k === "list") r.v = x.v || [];
        if (x.k === "list" && !x.v) { for (var i = B[0]; i < B[1] && r.v.length < 30; i++) { var t = cell(s, i, c).fm ? shows(s, i, c) : String(shows(s, i, c)); t = t.replace(/\s+/g, " ").trim(); see(1); if (t && !seen["~" + t.toLowerCase()]) { seen["~" + t.toLowerCase()] = 1; r.v.push(t); } } if (!r.v.length) r.v = ["Yes", "No"]; }
        l.push(r);
      });
      v.dv = l;
    });
  }
  // what a person says of the table's columns of figures: added up or averaged, by the columns' places; `kind` null: the rule says it again
  function kinded(s: Sheet, a: Act): Raw { var cols = colsOf(s, a); return valued(s, function (v: Raw) { v.kd = (v.kd || []).filter(function (r: Raw) { return cols.indexOf(r.c) < 0; }).concat(a.kind ? cols.map(function (c: number) { return { c: c, k: a.kind }; }) : []); }); }
  // rows or columns hidden (those of the boxes; the header and the total row always show) and shown again (no box: every one; no `what`:
  // rows and columns)
  function hide(s: Sheet, a: Act): Raw { return whyHide(s, a) ? s : valued(s, function (v: Raw) { if (a.what === "col") v.hc = (v.hc || []).concat(colsOf(s, a)); else v.hr = (v.hr || []).concat(rowsIn(s, a)); }); }
  function rowsIn(s: Sheet, a: Act): Raw[] { var o: Raw[] = [], B = body(s, a.head), K = runs(s); boxesOf(s, a.box).forEach(function (b) { over(K, Math.max(b.r0, B[0]), Math.min(b.r1, B[1] - 1), function (r, z) { for (; r <= z; r++) o.push(r); }); }); see(o.length); return o; }
  function show(s: Sheet, a: Act): Raw {
    var bs: Raw = a.box ? boxesOf(s, a.box) : null, out = function (l: Raw, x: Raw, y: Raw) { return bs ? (l || []).filter(function (i: number) { return !bs.some(function (b: Raw) { return i >= b[x] && i <= b[y]; }); }) : []; };
    return valued(s, function (v: Raw) { if (a.what !== "col") v.hr = out(v.hr, "r0", "r1"); if (a.what !== "row") v.hc = out(v.hc, "c0", "c1"); });
  }
  function tall(s: Sheet, B?: number[]): Raw { return merges(s).some(function (q: Raw) { see(1); return q[2] > 1 && (!B || (q[0] < B[1] && q[0] + q[2] > B[0])); }); }
  function tall0(s: Sheet, B?: number[]): Raw { return !s.own && tall(s, B); }      // on a data source's sheet a row under a merged cell says what it says (`says1`), so rows are filtered and hidden there one by one 
  function whyHide(s: Sheet, a: Act): string {
    if (a.what !== "col") return !rowsIn(s, a).length ? SAY.ends : tall0(s) ? SAY.hideRow : "";
    var cols = colsOf(s, a), H = values(s).hc || [], left = 0; for (var c = 0; c < s.m; c++) if (H.indexOf(c) < 0 && cols.indexOf(c) < 0) left++; if (left && s.og && s.og.c && s.co.length && !columns(s).some(function (c: number) { return cols.indexOf(c) < 0; })) return SAY.tieLeft;
    return !left ? SAY.keep : !s.own && merges(s).some(function (q: Raw) { return q[3] > 1 && cols.some(function (c: number) { return c >= q[1] && c < q[1] + q[3]; }); }) ? SAY.hideCol : "";
  }
  // rows grouped by a column (`by`; they are sorted by it, as a table's are; null: no longer grouped), its groups shut (`shut`: their words, "all", or
  // null: every one open)
  function group(s: Sheet, a: Act): Raw {
    if (whySort(s, a)) return s;
    if (a.by != null) { if (a.head || s.own) s = setting(s, { v: { head: 1 } });      // a data source's first row is its headings, though no switch says so: never a row to be grouped 
      var to = sort(s, { by: [{ c: a.by }] }), h0 = hit; to = valued(to, function (v: Raw) { v.gb = { c: whole(a.by, 0, s.m - 1) }; }); hit = to.bands === s.bands ? false : h0; return to; }
    return valued(s, function (v: Raw) { if ("by" in a) delete v.gb; else if (v.gb) { var ks = a.shut === "all" ? groups(s).map(function (g: Raw) { return g.key; }) : a.shut; if (a.shut === "all" && !ks.length) return; v.gb = { c: v.gb.c }; if (ks) v.gb.shut = ks; } });
  }
  // a column's filter (`c`, `f`: as a table keeps one, { k: "v" | "gt" | "lt" | "bt" | "top", ... }; null: none of its own; no `c`: every filter cleared). A
  // filter put on puts the filter row on, and the header row with it; where the first row is the headings by its place (`head` 1: a data source's sheet) it only says so (`fr` 2), and no
  // header row's look is put on. Which rows show is found here and stays until a filter is pressed again (`again`: those there are, over the rows as they now stand)
  function filter(s: Sheet, a: Act): Raw {
    if (whyFilter(s, a)) return s; if (a.again) { hit = false; return marked(s); }
    return pressed(s, valued(s, function (v: Raw) {
      v.fl = a.c == null ? [] : (v.fl || []).filter(function (r: Raw) { return r.c !== a.c; }); if (a.f && a.c != null) { v.fl.push(Object.assign({}, a.f, { c: a.c })); if (a.head && !v.head) v.fr = 2; else v.fr = v.head = 1; }
      if (v.fr === 2 && !v.fl.length) delete v.fr;
    }));
  }
  // a sheet whose headings stand under other rows (a title, a filter line): what puts rows in order or leaves rows out takes the first row for the
  // headings, so it would carry the title and the headings in among the rows. Refused in words until the table's own place is known to the acts
  function whyFilter(s: Sheet, a: Act): string { return a.f && s.low ? SAY.low : a.f && s.n < 2 ? SAY.filter : a.f && a.head && tall0(s, body(s, 1)) ? SAY.filterTall : ""; }
  // ---- sort. `by`: [{ c, down }], the first column first; the one rule of a table's order (canvas.order: figures before words, nothing last)
  // asked once a column from the last to the first, so rows it finds alike keep the order of the column before. `ordered` answers the
  // rows given in that order, nothing moved; the act moves whole rows with all their cells wear, their heights and what is hidden or merged
  // along them. A formula's references to its own row go with it, every other stays as it is written, as a table's do
  function ordered(s: Sheet, rows: number[], by: Raw): number[] {
    by = (Array.isArray(by) ? by : []).filter(function (x) { return x && x.c >= 0 && x.c < s.m; });
    for (var i = by.length - 1; i >= 0; i--) { var c = by[i].c, own = lead(s, c), hand = Array.isArray(by[i].hand) && by[i].hand.length ? by[i].hand : null, keys = rows.map(function (r) { if (!own) return under1(s, r, c); var w = says1(s, r, c); return w ? TR().tkey(full(s, w[0], w[1])) : ""; }), was = rows; see(rows.length); if (by[i].top) { var T9 = new Set(dyed(s, c, [by[i].top])); keys = rows.map(function (r) { return T9.has(r) ? "0" : "1"; }); } else if (hand) keys = ownPlaces(keys, hand); rows = C().order({ keys: keys, down: !!by[i].down }).map(function (k: Raw) { return was[k]; }); }
    return rows;
  }
  // an order of one's own: each name's place in it, in digits all of one length, so the one rule of an order takes it as it takes a figure; an empty cell stays empty
  function ownPlaces(keys: Raw, hand: Raw): Raw { var t = keys.map(function (k: Raw) { return String(k).trim(); }), M = ask.page.names().places(hand, t); return t.map(function (k: Raw) { return k === "" ? "" : String(M.get(k)); }); }
  // ---- the colours a cell wears, as one sees them there: its fill ("g:"), its words' colour ("w:"), what a rule gives it by its value ("l:", a mark "i:"); a scale's shades and bars are none, nor is a
  // table's style. `dyesIn` a column's, the most met first: [[key, how many]]; `dyed` the rows that wear one of them. Read once a sheet and a column, and only where the column can wear any
  var DYED = new WeakMap();
  function dyes(s: Sheet, r: number, c: number): string[] {
    var V = values(s), t: Raw = V.cv && ruleAt(V.cv, c) ? tone(s, r, c, {}) : { f: look(s, r, c) }, f = t.f || {}, out = [], on = t.cv && t.cv.on; if (f.fill && f.fill !== "none") out.push("g:" + f.fill); if (f.c) out.push("w:" + f.c);
    if (on === true && !f.fill) out.push("l:" + (t.cv.col || "brand")); else if (on && on.lv) out.push("i:" + (on.lv === "up" ? "ok" : on.lv === "down" ? "bad" : "warn")); return out;
  }
  function dyeing(s: Sheet, c: number): Raw {
    var m = DYED.get(s), k = s.co[c], V, B, r: Raw, M: Raw, w; if (!m) DYED.set(s, m = {}); if (m[k]) return m[k]; M = m[k] = new Map(); V = values(s); w = wornBy(s, k).f; if (!(V.cv && ruleAt(V.cv, c)) && !holds(s, "f", { c: c }) && !(w && (w.fill || w.c))) return M;
    B = body(s, 1); for (r = B[0]; r < B[1]; r++) dyes(s, r, c).forEach(function (x) { var l = M.get(x); if (l) l.push(r); else M.set(x, [r]); }); see(B[1] - B[0]); return M;
  }
  function dyesIn(s: Sheet, c: number): Raw[][] { return Array.from(dyeing(s, c)).map(function (x: Raw) { return [x[0], x[1].length]; }).sort(function (a, b) { return b[1] - a[1]; }); }
  function dyed(s: Sheet, c: number, keys: Raw): Raw { var M = dyeing(s, c), l = (keys || []).map(function (k: Raw) { return M.get(k) || []; }); if (l.length === 1) return l[0]; return Array.from(new Set(([] as Raw[]).concat.apply([], l))).sort(function (a, b) { return a - b; }); }
  // what a cell shows, one under a merged cell what that one shows; on a data source's sheet as its record has it: in a column of names or days on each row the merged cell covers, in its first column
  // alone, in one of figures on its first row alone. `says1`: the cell that says it, null: none does. `mf` of a sheet: its columns' numbers -> whether they hold figures, as the record says (`namesIn`; `h` the row of its headings: what is merged there or over it is no row's); one it does not know by what stands in the merged cell
  function under1(s: Sheet, r: number, c: number): Raw { var w = says1(s, r, c); return w ? shows(s, w[0], w[1]) : ""; }
  function says1(s: Sheet, r: number, c: number): Raw {
    var w = s.mg ? under(s, r, c) : null, f; if (!w || (w[0] === r && w[1] === c)) return [r, c]; if (!s.own) return w; if (w[1] !== c || w[0] <= (s.mh || 0)) return null;
    f = s.mf && s.mf[s.co[c]]; if (f === undefined) f = !!TR().tnum(shows(s, w[0], c)); return f ? null : w;
  }
  // every cell merged over rows of the data taken apart, each row with what it says (`says1`): a name or a day on every one, a figure on its first alone; each wears what the merged cell wore. A data source's sheet alone
  //: first in an act that moves or takes out rows and says `apart`, so both are one step of Undo. `aparts(s, a)`: whether such an act needs it and may be done with it
  var APARTS = new WeakMap();
  function asunder(s: Sheet): Raw {
    if (!s.own || !s.mg) return s; if (APARTS.has(s)) return APARTS.get(s); var B = body(s, 1), out: Raw[] = [], rest = merges(s).filter(function (q: Raw) { see(1); if (q[2] < 2 || q[0] < B[0] || q[0] >= B[1]) return true; out.push(q); return false; }), g: Raw; if (!out.length) return s;
    g = Object.assign(open(s), { under: 1 }); out.forEach(function (q) {
      var v = val(s, q[0], q[1]), W = wornBy(s, s.co[q[1]]), w: Raw = cell(s, q[0], q[1]), t = isFm(v) ? shows(s, q[0], q[1]) : typeof v === "string" ? v : v.t, r, c;
      for (r = q[0]; r < q[0] + q[2]; r++) for (c = q[1]; c < q[1] + q[3]; c++) set(g, r, c, r === q[0] && c === q[1] ? clad(v, w, W) : clad(says1(s, r, c) ? t : "", { f: w.f, nf: w.nf }, wornBy(s, s.co[c])));
    });
    g = next(done(g), { mg: rest.length ? { l: rest, g: s.tr.length } : null }); APARTS.set(s, g); return g;
  }
  function aparts(s: Sheet, a: Act): boolean { return asunder(s) !== s && (a.k === "once" || !!why(s, Object.assign({}, a, { apart: 0 }))) && !why(s, Object.assign({}, a, { apart: 1 })); }
  var TAKESAPART: Loose = { sort: 1, group: 1, once: 1 };
  function figured1(s: Sheet, mf: Raw, h: number): Raw { return next(s, { mf: mf, mh: h || 0 }); }
  // the merged cells of a table that leaves the app: `rows`, `cols` the lines of the sheet it holds, in their order -> { merges: [[row, column, rows, columns]] by their places in it: those that go whole and stand together,
  // words: [[row, column of it, the sheet's row, the sheet's column]]: a cell of one that comes apart (`apart`: every one, for a text, which has none) and the cell that says what it says (`says1`) }
  function joins(s: Sheet, rows: number[], cols: number[], apart: Raw): { merges: Raw[]; words: Raw[]; } {
    var out = { merges: [] as Raw[], words: [] as Raw[] }, M = merges(s).filter(function (q: Raw) { return q[2] * q[3] > 1; }), at: Raw, to = new Map(); if (!M.length) return out; at = new Map(); rows.forEach(function (r, i) { at.set(r, i); }); cols.forEach(function (c, i) { to.set(c, i); }); see(rows.length);
    M.forEach(function (q: Raw) {
      var r0 = at.get(q[0]), c0 = to.get(q[1]), all = !apart && r0 !== undefined && c0 !== undefined, i, w, p; for (i = 1; all && i < q[2]; i++) all = at.get(q[0] + i) === r0 + i; for (i = 1; all && i < q[3]; i++) all = to.get(q[1] + i) === c0 + i;
      if (all) { out.merges.push([r0, c0, q[2], q[3]]); return; } if (c0 === undefined) return; for (i = 1; i < q[2]; i++) if ((p = at.get(q[0] + i)) !== undefined && (w = says1(s, q[0] + i, q[1]))) out.words.push([p, c0, w[0], w[1]]);
    }); return out;
  }
  function whySort(s: Sheet, a: Act): Raw { if (a.k === "group" && a.by == null) return ""; if (s.low) return SAY.low; if (s.og && s.og.r && app.tiesOf(s).r.length) return SAY.tieSort; var g = a.k === "group", B = body(s, a.head || (g && s.own)); return tall(s, B) && !(a.look && s.own) ? (g ? SAY.groupTall : SAY.sortTall) : !g && merges(s).some(function (q: Raw) { see(1); if (q[0] < B[0] || q[0] >= B[1]) return false; for (var c = q[1]; c < q[1] + q[3]; c++) if (inOrder1(s, c, a.head)) return true; return false; }) ? SAY.merged : B[1] - B[0] < 2 ? (g ? SAY.groupFew : SAY.sortFew) : s.co.some(function (x, c) { return few1(s, c, a.head) === 2; }) ? SAY.sortLone : whyOver(s, a); }
  // the answer that lies over a column's sorted rows, [row, column, rows, columns] of it, or null: its columns stay where they stand and it is worked out anew of the rows in their new order. Such a column
  // that also holds typed words there is not sorted, nor is the sheet put in order by it: both said (`liesSort`, `liesBy`)
  function overRows(s: Sheet, c: number, head: unknown): Raw { if (!fillsOf(s).length) return null; var B = body(s, head || s.own); return lying(s, [B[0], B[1] - 1], [c, c]).filter(function (q: Raw) { return c >= q[1] && c < q[1] + q[3] && q[0] < B[1] && q[0] + q[2] > B[0]; })[0] || null; }
  function whyOver(s: Sheet, a: Act): Raw {
    if (!fillsOf(s).length) return ""; var by = a.k === "group" ? [{ c: a.by }] : a.by, B = body(s, a.head || s.own), c: Raw, q, r: Raw, L = lying(s); for (c = 0; Array.isArray(by) && c < by.length; c++) if ((q = by[c] && overRows(s, by[c].c, a.head))) return liesSaid(SAY.liesBy, q);
    for (c = 0; c < s.m; c++) { q = overRows(s, c, a.head); if (!q) continue; for (r = B[0]; r < B[1]; r++) { var v = val(s, r, c); see(1); if (v === "" || (typeof v !== "string" && v.t === "" && typeof v.fm !== "string") || L.some(function (y: Raw) { return y[0] === r && y[1] === c; })) continue; return liesSaid(SAY.liesSort, q); } } return "";
  }
  function liesSaid(t: Raw, q: Raw): Raw { return t.replace("{a}", F().addr(q[0], q[1])); }
  // a column made by one formula that reads other rows (a running total, the change to the row above) says something of the order the rows stand in: its formulas keep their places as rows are
  // put in order, and are worked out for the new one. Every other formula goes with its row, what it reads of its own row with it, what it reads elsewhere where it stands
  function inOrder1(s: Sheet, c: number, head: unknown): boolean { if (overRows(s, c, head)) return true; var m = s.ct[0][s.co[c]] && typeof app.made === "function" ? app.made(s, c) : null; if (m ? m.own || !F().ranks(m.text, m.r) : few1(s, c, head) !== 1) return false;
    var slot = s.co[c]; see(s.n); return !s.bands.some(function (b) { return !!b.c[slot] && b.c[slot].some(function (v) { return typeof v !== "string" && !!v.ff; }); });      // a figure kept from a file is its row's, whatever its formula said there 
  }
  // a column of one or two formulas is too few for `made` to know what they share: 1 where one of them says something of the order and nothing else stands
  // in the column: they keep their places as above; 2 where typed words or figures stand beside it: they would go with their rows and it would be wrong wherever it stood, so the sort is not done and says why; 0 none
  var FEW = new WeakMap();
  function few1(s: Sheet, c: number, head: unknown): Raw {
    var slot = s.co[c], n = s.ct[0][slot] || 0, kept = FEW.get(s), key = c + (head ? "h" : ""), B, L = [], k, r, other = 0; if (!n || n > 4 || (s.ro && s.ro[slot])) return 0; if (!kept) FEW.set(s, kept = {}); if (kept[key] !== undefined) return kept[key]; if (typeof app.made !== "function" || app.made(s, c)) return (kept[key] = 0);
    if (overRows(s, c, head)) return (kept[key] = 1); B = body(s, head || s.own); for (k = 0; k < s.bands.length; k++) if (s.bands[k].h && s.bands[k].h![slot] && s.bands[k].h![slot][0]) for (r = Math.max(B[0], s.at[k]); r < Math.min(B[1], s.at[k] + s.bands[k].n); r++) { see(1); if (isFm(val(s, r, c))) L.push(r); }
    if (!L.length || L.length > 2 || !L.some(function (r) { return !val(s, r, c).ff && F().steps(fmOf(s, val(s, r, c)), r); })) return (kept[key] = 0);
    for (k = 0; k < s.bands.length && !other; k++) if (s.bands[k].c[slot]) for (r = Math.max(B[0], s.at[k]); r < Math.min(B[1], s.at[k] + s.bands[k].n) && !other; r++) { see(1); if (L.indexOf(r) < 0 && app.stands(s, r, c)) other = 1; }
    return (kept[key] = other ? 2 : 1);
  }
  function worn1(v: Kept, w: Worn): Raw {
    var y = typeof v === "string" ? { t: v } : Object.assign({}, v); DRESS.concat("r").forEach(function (k) { if (typeof w !== "string" && w[k] !== undefined) y[k] = w[k]; else delete y[k]; }); return kept(y);
  }
  function sort(s: Sheet, a: Act): Raw {
    if (whySort(s, a)) return s;
    // with a filter on every row is put in order, as on a slide, each with its mark: those that show stand sorted, and still do once the filter goes
    var B = body(s, a.head), rows = [], r, T = typeof addsTail === "function" ? addsTail(s) : -1; if (T > B[0]) B = [B[0], T]; for (r = B[0]; r < B[1]; r++) rows.push(r);      // a written total under the data stays under it, as the Total row does
    var to = ordered(s, rows, a.by), at: Loose = {}, moved = false, i; to.forEach(function (r, k) { if (r !== B[0] + k) moved = true; }); if (!moved) return s;
    at = new Int32Array(s.n); for (r = 0; r < s.n; r++) at[r] = r; to.forEach(function (r, k) { at[r] = B[0] + k; });      // where each row goes
    var from = new Int32Array(s.n); for (r = 0; r < s.n; r++) from[at[r]] = r;
    var bands: Raw = s.bands.map(function (b) { return { n: b.n, c: [] }; }), len = s.tr.length, X0 = s.bands.some(function (b) { return b.x; }), outs: Raw = X0 ? new Uint8Array(s.n) : null;
    if (X0) { s.bands.forEach(function (b, k) { if (b.x) outs.set(b.x, s.at[k]); }); bands.forEach(function (b: Raw, k: Raw) { var x = new Uint8Array(b.n), any = 0; for (i = 0; i < b.n; i++) if (outs[from[s.at[k] + i]]) any = x[i] = 1; if (any) b.x = x; }); }
    s.co.forEach(function (slot, c1) {
      var stays1 = inOrder1(s, c1, a.head), bare1 = stays1 && s.ct.every(function (x, i1) { return !i1 || !x[slot]; });      // its formulas stay, what its cells wear goes with their rows
      if (bare1) { for (var k1 = 0; k1 < bands.length; k1++) { var a1 = s.bands[k1].c[slot], h1 = s.bands[k1].h && s.bands[k1].h![slot]; if (a1) bands[k1].c[slot] = a1; if (h1) (bands[k1].h = bands[k1].h || [])[slot] = h1; } return; }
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
    var rh: Loose = {}; Object.keys(s.rh).forEach(function (k: Raw) { rh[at[+k]] = s.rh[k]; });
    var M = merges(s).map(function (q: Raw) { return [at[q[0]], q[1], q[2], q[3]]; }).sort(inOrder), H = s.hr ? through(s, s.hr, hiddenGo).l.map(function (r: number) { return at[r]; }).sort(function (a: Raw, b: Raw) { return a - b; }) : null;
    hit = null; var res = next(s, { bands: bands, rh: rh, mg: M.length ? { l: M, g: len } : null, hr: H && H.length ? { l: H, g: len } : null });
    if (s.own && !s.all && !s.lead && typeof addsKnown === "function") { var A = addsUp(s), bare2 = new Set(A.bare); addsKnown(res, A.rows.filter(function (r: number) { return !bare2.has(r); }).map(function (r: number) { return at[r]; })); }      // which rows hold a word for a total goes along with them, so no cell is read again for it
    return res;
  }
  // ---- find and replace, by the table's one rule of what is looked for (`tmatch`). `o` { box (none: the whole sheet; several too), from, to: only
  // those rows (a run, so the page keeps its turn), whole: 1 whole words alone, cell: 1 the whole cell, caps: 1 capitals as typed, in: "typed" (none said: what is
  // typed in a cell, a formula its text) | "shown" (what it shows, written by its format) } -> [[row, column]] in reading order
  function find(s: Sheet, w: Worn, o: Raw): Raw[] {
    o = o || {}; var M: Raw = TR().tmatch(w, o), out: Raw[] = [], a = whole(o.from, 0, s.n - 1), z = o.to == null ? s.n - 1 : whole(o.to, 0, s.n - 1), one = new Map(); if (!M) return out;
    var hits = function (t: Raw) { var y = one.get(t); if (y === undefined) { y = M.hit(t); if (one.size < 20000) one.set(t, y); } return y; }, shown = o.in === "shown", had: Loose = {};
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
  function replace(s: Sheet, a: Act): Raw {
    var M: Raw = TR().tmatch(a.w, a), g = open(s), hits: Raw[] = [], len = s.tr.length; if (!M) return s;
    var K = Array.isArray(a.cells) ? null : runs(s);
    (Array.isArray(a.cells) ? a.cells : find(s, a.w, a)).forEach(function (p) {
      if (K && !K.has(p[0])) return;
      var v = val(s, whole(p[0], 0, s.n - 1), whole(p[1], 0, s.m - 1)), fm = isFm(v), y = typeof v === "string" ? { t: v } : Object.assign({}, v); see(1); if (fm && a.in === "shown") return;
      if (fm) { y.fm = fmSeen(s, v); delete y.sh; delete y.so; if (len) y.g = len; else delete y.g; } if (y.runs) y.runs = y.runs.map(function (r: number) { return Object.assign({}, r); });
      if (!TR().treplOne(y, M, a.by, ANYS.cell)) return; if (isFm(y)) y.fm = toKept(s, y.fm); else { delete y.g; TR().tperIn(y, eff(v, wornBy(s, s.co[p[1]])).nf); } set(g, p[0], p[1], kept(y)); hits.push({ r0: p[0], r1: p[0], c0: p[1], c1: p[1] });
    });
    hit = hits.length > 200 ? null : hits; return done(g);
  }
  // ---- what one cell shows, asked for the cell alone when it is drawn: the table's own rules (`tword`, `cvLit`) with a column's facts beside
  // them. A column's facts (its total, its least and most figure, the last of the top ones, how often its words are met) are worked out
  // band by band from what its cells say, each band's kept with the very list it was worked out of: a cell typed makes one new list,
  // so one band is read again and every other column keeps its own. A band that holds formulas keeps its facts until a result of that
  // column is forgotten (formula's `turn`)
  function full(s: Sheet, r: number, c: number): Raw {
    var q: Raw = cell(s, r!, c!), v = q.ff || (q.fm === undefined && q.t) || (s.mg && isUnder(s, r!, c!)) ? null : result(s, r!, c!); if (!v) return q;
    var y: Raw = Object.assign({}, q, { t: v.t, calc: 1 }); delete y.fm; if (v.v && v.v.e) y.err = v.v.e; return y;
  }
  var BANDS = new WeakMap(), COLS = new WeakMap(), WORKS: Loose = {
    all: function (each: Raw) { var F = TR().tfact0(), add = TR().tfact; each(function (c: Raw) { add(F, c); }); return F; },
    figs: function (each: Raw) { var l: Raw[] = []; each(function (c: Raw) { var x = c.t === "" ? null : TR().cvFig(c); if (x) l.push(x.v); }); return l.sort(function (a, b) { return a - b; }); },
    many: function (each: Raw) { var M = new Map(); each(function (c: Raw) { var k = TR().cvKey(c); if (k) M.set(k, (M.get(k) || 0) + 1); }); return M; },
    role: function (each: Raw) { var o = { v: false, no: false }; each(function (c: Raw) { if (c.r === "v") o.v = true; else if (c.t) o.no = true; }); return o; }
  };
  // `rows`: a list of rows from the top down, of which a..b stand in that band; what is read of them is kept in that list's own book
  function bandOfFacts(s: Sheet, k: number, c: number, a: number, b: number, book: Raw, rows: number[]): Raw {
    var B = s.bands[k], slot = s.co[c], arr = B.c[slot]; if (!arr) return null;
    var nf = wornBy(s, slot).nf, K = B.h && B.h[slot] && B.h[slot][0] ? calc(s) : null, turn = K ? K.turn(c) : "", e = book.get(arr);
    if (!e || e.a !== a || e.b !== b || e.nf !== nf || e.K !== K || e.turn !== turn) { e = { a: a, b: b, nf: nf, K: K, turn: turn }; book.set(arr, e); } return e;
  }
  function inBand(s: Sheet, k: number, c: number, a: number, b: number, what: string, book: Raw, rows?: number[]): Raw {
    s = shown(s); var e = bandOfFacts(s, k, c, a, b, book || BANDS, rows!), arr = s.bands[k].c[s.co[c]], at = s.at[k]; if (!e) return null;
    if (e[what] === undefined) { var may = (s.way || s.own) && !(e.nf && e.nf.k === "text"); see(b - a + 1); e[what] = WORKS[what](function (fn: Raw) { for (var i: Raw = a; i <= b; i++) { var r: Raw = rows ? rows[i] - at : i, v = arr[r]; fn(typeof v === "string" ? { t: may && at + r > 0 && /\d[eE]/.test(v) && wayCol(s, c) ? powered(v) : v, nf: e.nf } : full(s, at + r, c)); } }); }      // (`may`: a figure with its power of ten as its plain digits)
    return e[what];
  }
  // where a column's facts are read, a piece a band: [band, from, to, book, rows]. Every row under the header and over the total row; or the rows of a `plan`, which run from the top down
  var CUTS = new WeakMap();
  function pieces(s: Sheet, rows: number[] | null | undefined, head?: unknown): Raw {
    var B = body(s, head), out: Raw[] = [], k, i, j; if (rows) {
      var x = CUTS.get(rows); if (x.l) return x.l; x.l = out; see(s.bands.length);
      for (i = 0; i < rows.length; i = j) { k = bandOf(s, rows[i]); var end = s.at[k] + s.bands[k].n, lo: Raw = i, hi = rows.length; while (lo < hi) { var mid = (lo + hi) >> 1; if (rows[mid] < end) lo = mid + 1; else hi = mid; } j = lo; out.push([k, i, j - 1, x.book, rows]); }
      return out;
    }
    for (k = B[1] > B[0] ? bandOf(s, B[0]) : s.bands.length; k < s.bands.length && s.at[k] < B[1]; k++) out.push([k, Math.max(0, B[0] - s.at[k]), Math.min(s.bands[k].n, B[1] - s.at[k]) - 1, BANDS]); see(out.length); return out;
  }
  // ---- what a heading's buttons ask of its column, read a band and kept with the band's own list as every fact is, the first row always
  // the headings: `offer(s, c, kind)` what its filter offers, { kind: "text", list: [[words, how many], ...] the commonest first, the empty cells last (what a cell shows, trimmed) } |
  // { kind: "num", lo, hi, per: its figures are per cents } | { kind: "month", list: [["2026-03", how many], ...] in their order }; `kind` is what the column is, and
  // stands where nine of ten of its words are such, else its words are ticked. `stood(s, c, down)`: whether the rows that show stand in the order a sort by it gives
  WORKS.words = function (each: Raw) { var M = new Map(); each(function (c: Raw) { var t = String(c.t).trim(); M.set(t, (M.get(t) || 0) + 1); }); return M; };
  WORKS.kin = function (each: Raw) { var o: Loose = { by: {}, w: 0, n: 0, m: 0, lo: Infinity, hi: -Infinity, per: null }; each(function (c: Raw) { if (!/\S/.test(c.t)) return; o.w++; if (c.nf && c.nf.k === "text") return; var x = TR().tnum(c.t); if (x) { o.n++; if (x.v < o.lo) o.lo = x.v; if (x.v > o.hi) o.hi = x.v; if (o.per === null) o.per = TR().isPer(x, c.nf); } else if (TR().monthKey(c.t)) o.m++; else app.united(o.by, c); }); return o; };
  WORKS.months = function (each: Raw) { var M = new Map(); each(function (c: Raw) { var k = TR().monthKey(c.t); if (k) M.set(k, (M.get(k) || 0) + 1); }); return M; };
  WORKS.stood = function (each: Raw) { var O = C().order, o = { a: null, z: null, up: true, down: true }; each(function (c: Raw) { var k = O.rank(TR().tkey(c)); if (o.z) { if (O.apart(o.z, k) > 0) o.up = false; if (O.apart(o.z, k, true) > 0) o.down = false; } else o.a = k; o.z = k; }); return o; };
  // whether one of these columns holds words a tick does not say: anything but yes, no and empty cells; read a band and kept with it
  // -> how many cells that is; what stands over headings that are not the sheet's first row, and the headings themselves, is none of them
  function odd(t: Raw): boolean { return /\S/.test(t) && !TR().ttick(t) && !TR().tunticked(t); }
  WORKS.wordy = function (each: Raw) { var n = 0; each(function (c: Raw) { if (odd(String(c.t))) n++; }); return n; };
  function wordy(s: Sheet, cols: number[]): number { return cols.reduce(function (n, c) { n += ofHead(s, c, "wordy").reduce(function (a: Raw, b: Raw) { return a + (b || 0); }, 0); for (var r = 1; r <= (s.low || 0) && r < s.n; r++) if (odd(String(shows(s, r, c)))) n--; return n; }, 0); }
  var HEADS = new WeakMap();
  function ofHead(s: Sheet, c: number, what: string, rows?: number[]): Raw { return pieces(s, rows!, 1).map(function (p: Raw) { return inBand(s, p[0], c, p[1], p[2], what, rows ? p[3] : HEADS, p[4]); }); }      // null: a column of a band never typed
  function counted(l: Raw[]): [Raw, Raw][] { var M = new Map(); l.forEach(function (m) { if (m) { see(m.size); m.forEach(function (n: number, k: Raw) { M.set(k, (M.get(k) || 0) + n); }); } }); return Array.from(M); }
  function offer(s: Sheet, c: number, kind: Raw, sure: Raw): Loose {      // `sure`: the place knows what the column is, so half of its words are enough (days with words among them have their ready times in Edit as in the view)
    var most = sure ? 0.5 : 0.9, o = { w: 0, n: 0, m: 0, lo: Infinity, hi: -Infinity, per: null }; if (kind !== "text") ofHead(s, c, "kin").forEach(function (x: Raw) { if (!x) return; o.w += x.w; o.n += x.n; o.m += x.m; o.lo = Math.min(o.lo, x.lo); o.hi = Math.max(o.hi, x.hi); if (o.per === null) o.per = x.per; });
    if (kind === "num" && o.w && o.n >= o.w * most) return { kind: "num", lo: o.lo, hi: o.hi, per: !!o.per };
    if (kind === "month" && o.w && o.m >= o.w * most) return { kind: "month", list: daysIn(s, c) || counted(ofHead(s, c, "months")).sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }) };
    var ps = pieces(s, undefined, 1), l = counted(overTold(s, c, ofHead(s, c, "words").map(function (m: number, i: number) { return m || new Map([["", ps[i][2] - ps[i][1] + 1]]); })));
    return { kind: "text", list: l.sort(function (a, b) { return ((a[0] === "") as Raw) - ((b[0] === "") as Raw) || b[1] - a[1]; }) };
  }
  // the words of a column of a data source's sheet with those under a merged cell counted as that cell's: a filter's list says "North 3", as the filter keeps three rows
  function overTold(s: Sheet, c: number, maps: Raw): Raw {
    if (!s.own || !s.mg) return maps; var B = body(s, 1), more = new Map(), n = 0; merges(s).forEach(function (q: Raw) { var a = Math.max(q[0] + 1, B[0]), z = Math.min(q[0] + q[2], B[1]), w, t; if (q[1] !== c || q[2] < 2 || z <= a) return; w = says1(s, a, c); if (!w) return; t = shows(s, w[0], w[1]); if (t === "") return; more.set(t, (more.get(t) || 0) + z - a); n += z - a; }); if (!n) return maps;
    maps = maps.map(function (m: Raw) { var k = m.get("") || 0, out; if (!n || !k) return m; out = new Map(m); if (k > n) out.set("", k - n); else out.delete(""); n -= Math.min(k, n); return out; }); return maps.concat([more]);
  }
  // a column of dates written with their days: each month with its days under it, as their cells say them, then the words that are no date; null: months alone
  function daysIn(s: Sheet, c: number): Raw[][] | null {
    var any = false, M: Loose = {}, out: Raw[] = [], ps = pieces(s, undefined, 1), l = counted(overTold(s, c, ofHead(s, c, "words").map(function (m: number, i: number) { return m || new Map([["", ps[i][2] - ps[i][1] + 1]]); })));
    l.forEach(function (w) { var k = TR().monthKey(w[0]), t = TR().dayAlone(w[0]), g = t.match(/\d+/g) || [], x = k && (g.length > 2 || (g.length === 2 && /[^\d\s.\/-]{3}/.test(t))), at; if (!k) { out.push(w); return; } any = any || !!x; at = M[k] || (M[k] = { n: 0, d: {} }); at.n += w[1]; if (x) at.d[t] = (at.d[t] || 0) + w[1]; });
    if (!any) return null; var when = function (t: Raw) { return TR().tdate(t)!.v; };
    return Object.keys(M).sort().map(function (k) { var d = Object.keys(M[k].d); return [k, M[k].n].concat(d.length ? [d.sort(function (a, b) { return when(a) - when(b); }).map(function (t) { return [t, M[k].d[t]]; })] : []); }).concat(out.sort(function (a, b) { return ((a[0] === "") as Raw) - ((b[0] === "") as Raw) || b[1] - a[1]; }));
  }
  // how a value of a column is written: as the first of its cells that has a number format says (a filter's list and its chip show what the cells show)
  function lead(s: Sheet, c: number): Raw { var nf = wornBy(s, s.co[c]).nf || null, r, n = Math.min(s.n, 1000); if (!nf && holds(s, "nf", { c: c })) for (r = 1; r < n && !nf; r++) nf = eff(val(s, r, c), BARE).nf || null; return nf; }
  // a column's words as they are read where no form is known, its kind and a save: null as they stand; "text": every one of them is
  // written as words, so the column names things; else fn(words), its `form` named: a duration, a fraction and a power of ten as plain digits
  function readAs(s: Sheet, c: number): Raw {
    // under a tick every yes is one and every no is one, said as the column first says it, so a chart counts yes, Yes and TRUE together; what is typed stays 
    if ((values(s).dv || []).some(function (d: Raw) { return d.c === c && d.k === "tick"; })) { var yes = "", no = "", i, w; for (i = 1; i < Math.min(s.n, 1000) && !(yes && no); i++) { w = shows(s, i, c).trim(); if (!w) continue; if (TR().ttick(w)) yes = yes || w; else if (TR().tunticked(w)) no = no || w; } return function (t: Raw) { return !/\S/.test(t) ? t : TR().ttick(t) ? yes || t : TR().tunticked(t) ? no || t : t; }; }
    var nf = lead(s, c), k = nf && nf.k, W = wornBy(s, s.co[c]), r, n = Math.min(s.n, 1000), v: Raw; if (/^(dur|frac|sci)$/.test(k)) { v = function (t: Raw) { return TR().tkey({ t: t, nf: nf }); }; v.form = k; return v; } if (k !== "text") return null;
    for (r = 1; r < n; r++) { v = val(s, r, c); if (/\S/.test(typeof v === "string" ? v : v.t || v.fm) && (eff(v, W).nf || BARE).k !== "text") return null; } return "text";
  }
  function writes(s: Sheet, c: number): (t: Raw) => Raw { var nf = lead(s, c); return function (t: Raw) { return nf ? TR().tword({ t: t, nf: nf }).t : t; }; }
  var TAILED = new WeakMap();
  function stood(s: Sheet, c: number, down: Raw): Raw {
    var K = runs(s), last: Raw = null, O = C().order, k = down ? "down" : "up", nil = O.rank("");
    var T = K || typeof addsTail !== "function" ? -1 : addsTail(s), L = T < 0 ? ofHead(s, c, "stood", K ? K.rows : undefined) : pieces(s, undefined, 1).filter(function (p: Raw) { return s.at[p[0]] + p[1] < T; }).map(function (p: Raw) { return inBand(s, p[0], c, p[1], Math.min(p[2], T - 1 - s.at[p[0]]), "stood", TAILED); });      // the written total under the data is none of the order
    return L.every(function (x: Raw) { x = x || { a: nil, z: nil, up: true, down: true }; if (!x.a) return true; var ok = x[k] && (!last || O.apart(last, x.a, !!down) <= 0); last = x.z; return ok; });
  }
  // The two forms of a column's filter: the table's (`flOf`: { c, k, ... }) is the one that is kept, with a slide's table and with a sheet. The one list
  // that shows a filter speaks in what is ticked and in two ends ({ in: [words] }, { min, max }, { from, to }: the grid's form, which a file's rows keep for the visit):
  // `filterOf(c, x)` reads that into the table's, null where it filters nothing; `filterAs(f)` gives it back, null for a condition the list has no field for (`gt`, `lt`, `top`)
  function filterOf(c: number, x: Raw): Loose | null {
    x = x || {}; if (x.dye) return x.dye.length ? { c: c, k: "dye", v: x.dye.slice() } : null; if (x.r) return { c: c, k: "r", r: x.r }; if (Array.isArray(x.in)) return x.in.length ? { c: c, k: "v", v: x.in.map(String) } : null; var f: Loose = { c: c, k: "min" in x || "max" in x ? "bt" : "mo" }, a = f.k === "bt" ? x.min : x.from, b = f.k === "bt" ? x.max : x.to, none = function (v: Raw) { return v === undefined || v === null || v === ""; };
    if (none(a) && none(b)) return null; if (!none(a)) f.a = a; if (!none(b)) f.b = b; return f;
  }
  function filterAs(f: Raw): Loose | null { if (!f) return {}; var o: Loose = {}; if (f.k === "v") return { in: f.v.slice() }; if (f.k === "r") return { r: f.r }; if (f.k === "dye") return { dye: f.v.slice() }; if (f.k !== "bt" && f.k !== "mo") return null; if (f.a !== undefined) o[f.k === "bt" ? "min" : "from"] = f.a; if (f.b !== undefined) o[f.k === "bt" ? "max" : "to"] = f.b; return o; }
  // a column's facts: of every row under the header and over the total row, or of the rows given alone (`rows`: what `order` answered, the rows that show;
  // or a grouped sheet's `plan`, whose rows of subtotals count for a colour by value as they do in a table)
  // whether a column holds figures alone, for a small chart beside it: in a data source's sheet its first row is the headings, whatever the table's own switch says (a heading counted as a word, so none ever drew)
  // (counted a band, and kept with it: a cell typed counts one band of one column again; the answer for the whole column stays with the sheet, since several cards of one paint ask it
  // and each walk goes over every band; a column that holds a formula is asked each time: what it shows can change while the sheet stands)
  var FIGD = new WeakMap();
  function figd(s: Sheet, c: number, rows?: number[]): Raw {
    if (!s.own || values(s).head) return facts(s, c, rows).fig; if (has(s, c)) return figures(s, c, 1) > 0;
    var l = FIGD.get(s); if (!l) FIGD.set(s, l = []); if (l[c] === undefined) l[c] = figures(s, c, 1) > 0; return l[c];
  }
  function sparks(s: Sheet, c: number): number { var L = columns(s), at = L.indexOf(c), g = at < 0 ? [0, -1] : TR().sparkAt(at, L.length, undefined, function (j) { return figd(s, L[j]); }); return g[1] - g[0] + 1 - (at >= g[0] && at <= g[1] ? 1 : 0); }      // how many columns of figures a small chart put on column c would draw
  function facts(s: Sheet, c: number, rows?: Raw): Raw {
    var book = COLS.get(rows || s); if (!book || (rows && book.s !== s)) { book = { s: rows ? s : 0 }; COLS.set(rows || s, book); } if (book[c]) return book[c];
    var g: Raw = rows && rows.sub ? rows : null, list = g ? g.open : rows, cut = !list || CUTS.has(list) ? pieces(s, list) : null, own: Loose = {};
    var of = function (what: Raw) {
      if (own[what]) return own[what];
      var l = own[what] = cut ? cut.map(function (p: Raw) { return inBand(s, p[0], c, p[1], p[2], what, p[3], p[4]); }).filter(Boolean) : [WORKS[what](function (fn: Raw) { see(list.length); list.forEach(function (r: number) { fn(full(s, r, c)); }); })];
      if (g) l.push(WORKS[what](function (fn: Raw) { subcells(s, g, c).forEach(fn); })); return l;
    };
    var F: Raw = TR().tfact0(), S = F.S;
    of("all").forEach(function (x: Raw) {
      var y = x.S; S.v += y.v; S.any = S.any || y.any; S.all = S.all && y.all; S.like = S.like || y.like; S.d = Math.max(S.d, y.d); S.grp = S.grp || y.grp;
      F.lo = Math.min(F.lo, x.lo); F.hi = Math.max(F.hi, x.hi); F.big = Math.max(F.big, x.big); F.n += x.n; F.tot += x.tot; F.dt = F.dt || x.dt;
    });
    // the most figures a rule of the top ones asks are among each band's own most
    F.figs = function (n: number, low: Raw) { var l: Raw[] = []; of("figs").forEach(function (x: Raw) { see(Math.min(n, x.length)); (x.length <= n ? x : low ? x.slice(0, n) : x.slice(x.length - n)).forEach(function (y: Raw) { l.push(y); }); }); return l; };
    F.many = function (key: Raw) { var n = 0, L = of("many"); see(L.length); for (var i = 0; i < L.length && n < 2; i++) n += L[i].get(key) || 0; return n; };
    F.role = function () { var o = { v: false, no: false }; of("role").forEach(function (x: Raw) { o.v = o.v || x.v; o.no = o.no || x.no; }); return o; };      // whether a cell of it is said to be a figure, and whether one with words is not
    F.fig = S.any && S.all; return (book[c] = F);
  }
  // the subtotals of a column, a cell a group: kept with the lists they were read from, so after a key only the groups of that band are added up again
  var SUBS = new WeakMap();
  function subcells(s: Sheet, p: Raw, c: number): Raw {
    var book = SUBS.get(p), slot = s.co[c], F = c === values(s).gb.c ? null : facts(s, c), K = has(s, c) ? calc(s) : null, now: Loose = { on: !!F && F.fig && !F.dt, av: averaged(s, c), dv: JSON.stringify(dividedIn(s, c)), nf: wornBy(s, slot).nf, K: K, turn: K ? K.turn(c) : "", arr: s.bands.map(function (b) { return b.c[slot]; }) }, e: Raw, off: Raw[] = [];
    if (!book) SUBS.set(p, book = {}); e = book[slot]; see(now.arr.length);
    if (e && e.on === now.on && e.av === now.av && e.dv === now.dv && now.dv === "null" && e.nf === now.nf && e.K === K && e.turn === now.turn) { now.arr.forEach(function (a: Raw, k: Raw) { if (a !== e.arr[k]) off.push([s.at[k], s.at[k] + s.bands[k].n]); }); if (!off.length) return e.cells; } else e = null;
    now.cells = p.list.map(function (g: Raw, i: number) { return e && !off.some(function (x) { return g.a < x[1] && g.b > x[0]; }) ? e.cells[i] : subcell(s, g, c, p.rows); }); book[slot] = now; return now.cells;
  }
  // the columns that show, and the hidden ones as they act (the table's `thid`): a column a merged cell reaches across stays, one always shows
  var SHOWN = new WeakMap();
  // `all`: those a group folds too, which are not hidden 
  function columns(s: Sheet, all?: Raw): Raw {
    if (all && s.og && s.og.c) return columns(next(s, { og: s.og.r ? { r: s.og.r, c: null } : null }));
    var V = values(s), had = SHOWN.get(s), out = [], span: Loose = {}, c, n = 0, H: Loose = {}, W = s.og && s.og.c ? app.shutCols(s) : null; if (had && had.V === V && had.og === s.og) return had.l;
    if (V.hc) { if (!s.own) merges(s).forEach(function (q: Raw) { see(1); if (q[3] > 1) for (var j = q[1]; j < q[1] + q[3]; j++) span[j] = 1; }); V.hc.forEach(function (c: number) { if (!span[c] && n < s.m - 1) { H[c] = 1; n++; } }); }
    for (c = 0; c < s.m; c++) if (!H[c] && !(W && W[c])) out.push(c); if (!out.length) for (c = 0; c < s.m; c++) if (!H[c]) out.push(c); see(s.m); SHOWN.set(s, { V: V, og: s.og, l: out }); return out;
  }
  // a total cell left empty: its column's sum, or its average where the column is averaged, by the one rule (a table pasted from a slide says the same here)
  function totalIn(s: Sheet, c: number, F: Raw, rows: number[]): Raw {
    var t = TR().tsumOf(F.S), two = t && F.n ? dividedIn(s, c) : null, B: Raw, v; if (two) { B = body(s, 1); v = divSum(s, two, function (fn: Raw) { var A = addsUp(s), i; if (rows) rows.forEach(function (r) { if (!isGroup(r) && !A.has(r)) fn(r); }); else for (i = B[0]; i < B[1]; i++) if (!A.has(i)) fn(i); }); return v === null ? null : divided(t, v); } return t && F.n && averaged(s, c) ? TR().ttavg(t, F.n) : t; }
  // what a cell says, as the table's `tsay` answers it: { t: its words by its number format, fig?, date?, red?, total?, fm?, err?, ff?, tick? }. `o` { rows: the
  // rows that show (`order`), so the total adds those alone; sign: the currency's }
  function tells(s: Sheet, r: number, c: number, o?: Raw): Said {
    var q: Raw = full(s, r, c), V = values(s), B, own = !s.mg || !isUnder(s, r, c), last = !(o && o.late) && own && V.total && s.n > 1 && r === s.n - 1 && !/\S/.test(q.t), d = V.dv && ruleAt(V.dv, c);
    if (d && d.k === "tick") B = body(s);
    var x = TR().tword(q, o, last ? totalIn(s, c, facts(s, c, o && o.rows), o && o.rows) : null, !!B && own && r >= B[0] && r < B[1]); if (r && !q.nf && filed(s, c) && !worded(s, r, c)) x.t = figured(x.t); if (own && r > 1 && r === s.n - 1 && !(o && o.late) && (V.total || (q.calc && app.sumRow(s) === r))) saysHow(s, c, x, x.total ? (x.div ? "div" : x.avg ? "avg" : "sum") : q.calc ? (divAt(s, r, c) ? "div" : TR().footOf(raw(s, r, c), c, 1, r - 1)) : ""); return x;
  }
  // a total or a group's figure of a sheet says how it is made, by the table's one rule; a file's own row of sums under its rows is such a total too, whether or not the switch Total is on
  function saysHow(s: Sheet, c: number, x: Raw, k: Raw): Raw { var h = k && TR().thow(k === "div" ? k : k === "avg", shows(s, 0, c), x.t); if (h) x.how = h; return x; }
  function gsaid(s: Sheet, g: Raw, c: number, q: Raw, o: Raw): Raw { var x = TR().tword(q, o, null, false); return x.sub === 1 && /\S/.test(x.t) ? saysHow(s, c, x, q.dv ? "div" : q.sa ? "avg" : "sum") : x; }
  // a file's figures are written as its page writes them where a cell has no format of its own: thousands apart, four decimals at most. `way`: the columns
  // it holds for, by their numbers; it is how they are shown, never what is typed in them, and it is not kept. `reads` what a cell shows, so written
  var PLAIN = /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i;
  // A column a formula makes (`made`) is written so too from the moment it is filled, where the formula reads a column of figures, here or of another source: a year or a code is none of them
  var WAYS = new WeakMap();
  function filed(s: Sheet, c: number): Raw {
    if (!s.way) return false; if (s.way[s.co[c]]) return true; if (!holds(s, "fm", { c: c })) return false; var had = WAYS.get(s), m; if (!had) WAYS.set(s, had = {}); if (had[c] !== undefined) return had[c]; had[c] = false; m = app.made(s, c);
    return (had[c] = !!m && !m.own && asFigures(s, m.text, c));
  }
  // whether what a formula of column c gives is written so: it reads a column that is
  function asFigures(s: Sheet, text: string, c: number): Raw { return !!s.way && ((F().lex(text) || []).some(function (t: Raw) { return t.k === "ref" && t.c !== c && t.c < s.m && filed(s, t.c); }) || (!!F().farFig && F().fars(text).some(function (x: Raw) { return F().farFig(x[0], x[1]); }))); }
  function figured(t: Raw): Raw { if (!PLAIN.test(t) || !isFinite(+t)) return t; /* (1e999 is no figure: it stays the words typed) */ var q = (+t).toFixed(4).replace(/\.?0+$/, "").split("."); return q[0].replace(/\B(?=(\d{3})+$)/g, ",") + (q[1] ? "." + q[1] : ""); }
  // a formula that answers words ("010" of TEXT) is shown as it answers, also where all of its column could be read as figures
  function worded(s: Sheet, r: number, c: number): boolean { var x = result(s, r, c); return !!x && typeof x.v === "string"; }
  function reads(s: Sheet, r: number, c: number): Raw { var t = String(shows(s, r, c)); return r && s.way && filed(s, c) && !(s.wr && wornBy(s, s.co[c]).nf) && !worded(s, r, c) ? figured(t) : t; }
  function isUnder(s: Sheet, r: number, c: number): boolean { var w = under(s, r, c); return !!w && (w[0] !== r || w[1] !== c); }
  // what a cell wears and how its value colours it, as the table's `tlook` reads it, before any colour is drawn: { part: "head" | "total" | "fcol" | "lcol" | "",
  // bold: its style's, f?: its own look, cv?: { k, col?, v: its figure or null, lo, hi, big, on: what its rule makes of it (`cvLit`) } }. A cell under a
  // merged one answers for that one. `o` { rows } as `tells`; `r` may be a group of a grouped sheet, its row of subtotals (`o.plan` then)
  function tone(s: Sheet, r: number, c: number, o: Raw): Loose {
    var G0 = isGroup(r) ? r : null, w = !G0 && s.mg ? under(s, r, c) : null; if (w) { r = w[0]; c = w[1]; }
    var at1 = function (c: number) { return G0 ? subcell(s, G0, c, o.rows, o.late) : full(s, r, c); };
    var V = values(s), L = columns(s), q = at1(c), p = partOf(s, V, G0 ? -1 : r, c, q.r, [L[0], L[L.length - 1]]), out: Loose = { part: p, bold: !!(styleOf(V)[p] || {}).b }, B = body(s), x = V.cv && !(o && o.late) && (G0 || (r >= B[0] && r < B[1])) ? ruleAt(V.cv, c) : null;
    if (q.f) out.f = q.f; if (!x || L.indexOf(c) < 0) return out;
    var rows = o && (o.plan && o.plan.groups ? o.plan : o.rows), F = facts(s, c, rows), R = TR(), fig = R.cvFig(q), pts = null, cv: Raw = out.cv = { k: x.k, v: fig ? fig.v : null, lo: F.lo, hi: F.hi, big: F.big }; if (x.col) cv.col = x.col;
    if (x.k === "scale" || x.k === "bars") return out;
    if (x.k === "spark") { var at = L.indexOf(c), g = R.sparkAt(at, L.length, x.f != null && L.indexOf(x.f) >= 0 ? L.indexOf(x.f) : undefined, function (j) { return figd(s, L[j], rows); }); pts = []; for (var j = g[0]; j <= g[1]; j++) { if (j === at) continue; var y = R.tfig(at1(L[j])); if (y) pts.push(y.v); } }
    if (x.k === "goal" && x.f != null) { var yg = R.tfig(at1(x.f)); pts = yg ? [yg.v] : []; }
    if (x.k === "top") { F["t" + x.n + (x.low || "")] = F["t" + x.n + (x.low || "")] || [R.cvThr(x, F.figs(x.n, x.low))]; F.thr = F["t" + x.n + (x.low || "")][0]; }
    cv.on = R.cvLit(x, F, q, pts); return out;
  }
  // the edges set by hand round the place (r, c), as the table's lines are read: { t, r, b, l }, each a line { c, w?, d? }, 0 for none, or not there where the style
  // says it; null where a merged cell runs on through that side. The upper and the left cell's edge stands first. `o` { up, down }: the rows
  // that show before and after it (none said: the sheet's), the columns beside it those that show
  function edges(s: Sheet, r: number, c: number, o: Raw): Loose {
    var L = columns(s), at = L.indexOf(c), up = o && o.up !== undefined ? o.up : r - 1, down = o && o.down !== undefined ? o.down : r + 1, out: Loose = {};
    var of = function (r: number, c: number) { if (r == null || !(r >= 0 && r < s.n) || c === undefined) return null; var w = s.mg ? under(s, r, c) : null; return w ? [w[0], w[1]] : [r, c]; };
    var line: Raw = function (k: Raw, A: Raw, a: Raw, Z: Raw, z: Raw) { if (A && Z && A[0] === Z[0] && A[1] === Z[1]) { out[k] = null; return; } var e = A ? (cell(s, A[0], A[1]).bd || {})[a] : undefined; if (e === undefined && Z) e = (cell(s, Z[0], Z[1]).bd || {})[z]; if (e !== undefined) out[k] = e; };
    var me = of(r, c); line("t", of(up, c), "b", me, "t"); line("b", me, "b", of(down, c), "t"); line("l", of(r, L[at - 1]), "r", me, "l"); line("r", me, "r", of(r, L[at + 1]), "l"); return out;
  }
  // a grouped sheet's groups (the table's `tgroups`): [{ a: its first row, b: one past its last, key: its words, n: rows that show, shut }], made once a sheet; the
  // figures of a group's row of subtotals are added up when its cell is asked (`subtotal`), never before. `rows` as `tells`
  var GROUPS = new WeakMap(), SEEN = new WeakMap();
  function showing(s: Sheet, rows: number[]): Raw { var m = SEEN.get(rows); if (!m || m.length !== s.n) { m = new Uint8Array(s.n); see(rows.length); rows.forEach(function (r) { m[r] = 1; }); SEEN.set(rows, m); } return m; }
  function groups(s: Sheet, rows?: number[]): Raw {
    var V = values(s), B, out: Raw[] = [], had = GROUPS.get(s), on, i; if (!V.gb || tall(s)) return out; if (had && had.V === V && had.rows === rows) return had.l;
    B = body(s); on = rows ? showing(s, rows) : null; see(B[1] - B[0]);
    for (i = B[0]; i < B[1]; i++) { var k = String(full(s, i, V.gb.c).t).trim(), g: Raw = out[out.length - 1]; if (!g || g.key !== k) out.push(g = { a: i, b: i, key: k, n: 0, shut: false }); g.b = i + 1; if (!on || on[i]) g.n++; }
    var sh: Loose = {}; (V.gb.shut || []).forEach(function (t: Raw) { sh["~" + t] = 1; }); out.forEach(function (g) { g.shut = sh["~" + g.key] === 1; });
    GROUPS.set(s, { V: V, rows: rows, l: out }); return out;
  }
  function isGroup(r: number): boolean { return !!r && typeof r === "object"; }
  function subtotal(s: Sheet, g: Work, c: number, rows: number[], o: Raw): Raw { return gsaid(s, g, c, subcell(s, g, c, rows), o); }
  // whether a data source's column is averaged, by the one rule its Total row asks: handed by its page under the source's own name, asked as `fn(sheet, c)`; a sheet of no source has none
  var AVGS: Loose = {};
  function averages(whose: string, fn: Raw): void { if (fn) AVGS["~" + whose] = fn; else delete AVGS["~" + whose]; }
  // (the point F421) a column of one's own that is one division: its total is its two totals divided, over the rows in which both hold a figure and the lower is no nought. Its page hands the
  // question as it hands `averages`: fn(sheet, c) -> { a, b: the places of its two columns in that sheet, n, m: what their totals are multiplied and divided by }, null for any other column
  //   divSay(q, z)       its formula in a Total row right under the row z (its place): =100*SUBTOTAL(9,B2:B6)/SUBTOTAL(9,C2:C6)      divRead(t, r)  the same read back from a row r, null for any other
  //   divAt(s, r, c)     that formula where a sheet's Total row holds it under such a column, null for any other cell: a total typed under a sheet's own column stays the formula it is
  //   divSum(s, q, on)   the figure itself, over the rows `on(fn)` names; null where none of them counts
  var DIVS: Loose = {};
  function divides(whose: string, fn: Raw): void { if (fn) DIVS["~" + whose] = fn; else delete DIVS["~" + whose]; }
  function dividedIn(s: Sheet, c: number): Raw { var fn = s.own ? DIVS["~" + s.own] : null; return (fn && fn(s, c)) || null; }
  function divSay(q: Raw, z: number): string { var A = F().addr, say = function (c: number) { return "SUBTOTAL(9," + A(1, c) + ":" + A(z, c) + ")"; }; return "=" + (q.n !== 1 ? F().numSay(q.n) + "*" : "") + say(q.a) + "/" + say(q.b) + (q.m !== 1 ? "/" + F().numSay(q.m) : ""); }
  var DIVT = /^=(?:(-?\d+(?:\.\d+)?)\*)?SUBTOTAL\(9,([A-Z]{1,3})2:([A-Z]{1,3})(\d+)\)\/SUBTOTAL\(9,([A-Z]{1,3})2:([A-Z]{1,3})(\d+)\)(?:\/(-?\d+(?:\.\d+)?))?$/;
  function divRead(t: Raw, r: number): { a: Raw; b: Raw; n: number; m: number; } | null { var x = DIVT.exec(String(t).replace(/[\s$]/g, "").toUpperCase()); return !x || x[2] !== x[3] || x[5] !== x[6] || +x[4] !== r || +x[7] !== r ? null : { a: F().colNo(x[2]), b: F().colNo(x[5]), n: x[1] === undefined ? 1 : +x[1], m: x[8] === undefined ? 1 : +x[8] }; }
  function divAt(s: Sheet, r: number, c: number): { a: Raw; b: Raw; n: number; m: number; } | null { if (r < 2 || r !== footRow(s) || !((s.ro && s.ro[s.co[c]]) || (s.mk && s.mk[s.co[c]]) || (s.mo && s.mo[s.co[c]]))) return null; var v = val(s, r, c); return isFm(v) ? divRead(fmSeen(s, v), r) : null; }
  function divSum(s: Sheet, q: Raw, on: Raw): number | null { var T = divState(s, q); on(T.take); return T.sum(); }
  function divState(s: Sheet, q: Raw): { take: (r: number) => void; sum: () => number | null; } {
    var a: Raw, b: Raw, add = (ask.page.exact() || {}).add || function (x: Raw, y: Raw) { return (x || 0) + y; }, fig = function (r: number, c: number) { var x: Raw = full(s, r, c); x = /\S/.test(x.t) && !x.err ? TR().tfig(x) : null; return x ? x.v : null; };
    return { take: function (r: number) { var x = fig(r, q.a), y = fig(r, q.b); if (x === null || !y) return; a = add(a, x); b = add(b, y); }, sum: function () { return b ? q.n * a / b / q.m : null; } };
  }
  //   divTotals(s, q, boxes)   the same for the line under a sheet, a run of rows at a time as `totals` is: { more(most) whether all is in, sum() }, over the rows of the boxes ([from, to]) that show, a row that adds up others never
  function divTotals(s: Sheet, q: Raw, boxes: Raw[]): { sum: () => number | null; more: (most: Raw) => boolean; } {
    var T = divState(s, q), K = runs(s), A = addsUp(s), i = 0, k = 0, r = boxes.length ? boxes[0][0] : 0;
    return { sum: T.sum, more: function (most: Raw) {
      for (; i < boxes.length; i++, k = 0, r = boxes[i] ? boxes[i][0] : 0) {
        if (K) { for (; k < K.rows.length; k++) { if (most-- <= 0) return false; if (K.rows[k] >= boxes[i][0] && K.rows[k] <= boxes[i][1] && !A.has(K.rows[k])) T.take(K.rows[k]); } } else for (; r <= boxes[i][1]; r++) { if (most-- <= 0) return false; if (!A.has(r)) T.take(r); }
      } return true; } };
  }
  function divHeld(s: Sheet, q: Raw, r: number): boolean { return divSum(s, q, function (fn: Raw) { fn(r); }) !== null; }      // whether a row counts in such a total
  function divided(o: Raw, v: Kept): Raw { var most = TR().isPer(o.x || o.like.x, o.like.nf) ? 4 : 2; delete o.sa; o.dv = 1; o.v = v; for (var i = 0; i < most; i++) { var k = Math.pow(10, o.d); if (Math.abs(v * k - Math.round(v * k)) <= 1e-9) break; o.d++; } return o; }      // its figure in the place of a sum, written with two decimals more at most, as an average is (under a per cent two of the per cent's own)
  function averaged(s: Sheet, c: number): boolean { var fn = s.own ? AVGS["~" + s.own] : null; return !!(fn && fn(s, c)); }
  // the same asked of a table that stands on a slide or a dashboard: handed once by the shell under no source's name, asked as `fn(table, c)`, its formulas worked out;
  // `av` (the places of its averaged columns) is said already where a view of it is drawn, or where a downloaded file holds it without its source
  function averagedIn(q: Raw, c: number): boolean { if (Array.isArray(q.av)) return q.av.indexOf(c) >= 0; var fn = AVGS["~"]; return !!(fn && fn(q, c)); }
  // the columns whose totals say that they are added up, for a downloaded file, which has not the reader's rule (`ad`, beside `av`)
  function addedOf(q: Raw): Raw[] {
    var V = TR().tview(q, [], { shut: [] }), out: Raw[] = []; TR().tsay(V).forEach(function (l) { l.forEach(function (s, j) { if (s.how === "sum" && out.indexOf(V.oc[j]) < 0) out.push(V.oc[j]); }); }); return out.sort(function (a, b) { return a - b; });
  }
  function averagesOf(q: Raw): number[] { var out = [], m = q.rows && q.rows[0] ? q.rows[0].length : 0, c; for (c = 0; c < m; c++) if (averagedIn(q, c)) out.push(c); return out; }
  function subcell(s: Sheet, g: Raw, c: number, rows: number[], late?: Raw): Raw {
    var R = TR(), key = c === values(s).gb.c, on = rows ? showing(s, rows) : null, F = key || late ? null : facts(s, c), sum = null, i;
    var A = s.own && typeof addsUp === "function" ? addsUp(s) : null; if (A && !A.rows.length) A = null;      // a row that adds up the rows over it is none of a group's figures
    if (F && F.fig && !F.dt) { see(g.b - g.a); for (i = g.a; i < g.b; i++) { if ((on && !on[i]) || (A && A.has(i))) continue; var q = full(s, i, c); if (/\S/.test(q.t)) sum = R.tgadd(sum, q); } }
    var two = sum ? dividedIn(s, c) : null, v; if (two) { v = divSum(s, two, function (fn: Raw) { for (i = g.a; i < g.b; i++) if (!(on && !on[i]) && !(A && A.has(i))) fn(i); }); sum = v === null ? null : divided(sum, v); }
    else if (sum && averaged(s, c)) R.tgavg(sum);
    return R.tgcell(g, key, sum);
  }
  // ---- sort, filter and search as an order over the sheet's rows, nothing moved (what the page's view asks): the rows between the header and the total row
  // that show, in their order, by their place on the sheet. `st` { q: a search over what the cells show, fl: the filters (none said: those the sheet keeps),
  // by: [{ c, down }], only: { rows } the rows a place names, head: the first row is the headings by its place }; `memo` an object the caller keeps, as grid.order's: a sort alone passes over no row,
  // a key typed after another looks among the rows found. What a search and a filter let through is that one rule's (grid.order), the test of a filter
  // the table's own (`flTest`), the order `ordered`'s; hidden rows are left out; where a merged cell reaches across rows none is filtered or hidden, but on a data source's sheet, whose rows each say what it says (`says1`)
  var ORDERS = new WeakMap();
  function asks(s: Sheet, c: number): Raw { return ask.page.grid().askOf(sorts(s, 1), c); }      // what a rule asks of a column's cells, with its newest day and today
  function kept9(s: Sheet, c: number): Raw { return ask.page.grid().kept(sorts(s, 1), c); }
  function byCol(s: Sheet): number { for (var c = 0; c < s.m; c++) { if (offer(s, c, "num", true).kind === "num") return c; } return -1; }      // the first column of figures: what the largest are counted by 
  function sorts(s: Sheet, head: unknown): Raw {
    var B = body(s, head), d = ORDERS.get(s); if (d && d.b0 === B[0] && d.n === B[1] - B[0]) return d;
    d = { n: B[1] - B[0], b0: B[0], at: function (i: number, c: number) { return under1(s, B[0] + i, c); }, get by() { return this._by === undefined ? (this._by = byCol(s)) : this._by; }, cols: s.co.map(function (x, c) { var A: Raw = null; return { label: "", get asks() { return A || (A = TR().flAsks(lead(s, c))); }, keeps: function (f: Raw) { f = TR().flOf(Object.assign({}, f, { c: c }), s.m, ANYS); if (!f) return null; var ok = TR().flTest(f, f.k === "top" ? TR().flTop(f, facts(s, c).figs(f.n)) : Infinity); var nf = f.k === "v" || f.k === "mo" ? null : lead(s, c); return function (v: Raw) { return ok(String(nf ? TR().tkey({ t: v, nf: nf }) : v).trim()); }; } }; }) };
    ORDERS.set(s, d); return d;
  }
  function order(s: Sheet, st?: Raw, memo?: Raw): Raw {
    st = st || {}; memo = memo || {}; var V = values(s), high = tall0(s), fl: Loose = {}, d = sorts(s, st.head), out, hr = V.hr, by = JSON.stringify(st.by || []);
    // the filters the sheet keeps leave out the rows that were marked when they were pressed; filters handed in (`fl`) are asked of the rows as they stand (`hand`: with those hidden by hand)
    var held = !high && st.fl === undefined && V.fr && V.fl;
    (high ? [] : st.fl || []).forEach(function (f: Raw) { if (f && fl[f.c] === undefined) fl[f.c] = f; }); if (st.hand) hr = null;
    // a filter by colour leaves its rows before any other is asked, so what ranks ranks among them 
    var dy = Object.keys(fl).filter(function (c) { return fl[c].k === "dye"; }), on0: Raw = null; dy.forEach(function (c) { var rs = dyed(s, +c, fl[c].v); delete fl[c]; if (on0) { var h9 = new Set(rs); on0 = on0.filter(function (r: number) { return h9.has(r); }); } else on0 = rs; });
    if (on0) { if (st.only) { var h8 = new Set(st.only.rows || []); on0 = on0.filter(function (r: number) { return h8.has(r); }); } st = Object.assign({}, st, { only: { rows: on0 } }); }
    out = ask.page.grid().order(d, { q: st.q, key: -1, filters: fl, only: st.only ? { rows: (st.only.rows || []).map(function (r: number) { return r - d.b0; }) } : null }, memo.g || (memo.g = {}));
    if (memo.found === out && memo.held === held && memo.hr === hr && memo.high === high && memo.by === by && memo.s === s) return memo.rows;
    var off: Raw = null; if ((hr && !high) || held) { off = new Uint8Array(s.n); if (held) s.bands.forEach(function (b, k) { if (b.x) off.set(b.x, s.at[k]); }); if (hr) hr.forEach(function (r: number) { off[r] = 1; }); }
    var rows: Raw[] = []; out.forEach(function (i: number) { if (!off || !off[i + d.b0]) rows.push(i + d.b0); }); see(out.length);
    rows = ordered(s, rows, st.by); memo.found = out; memo.held = held; memo.hr = hr; memo.high = high; memo.by = by; memo.s = s; memo.rows = rows; return rows;
  }
  function size(s: Sheet, a: Act): Raw {
    var p = span(s, a), v = +a.v, i, cw = s.cw, rh = s.rh;
    if (Array.isArray(a.by)) { cw = cw.slice(); a.by.forEach(function (q) { var c = +q[0], w = +q[1]; if (c >= 0 && c < s.m) cw[c] = w > 0 ? Math.min(60, Math.round(w * 100) / 100) : 0; }); see(a.by.length); hit = false; return next(s, { cw: cw }); }      // each column its own width, in one act 
    v = isFinite(v) && v > 0 ? Math.min(60, Math.round(v * 100) / 100) : 0;
    if (a.what !== "col" && s.lk) { rh = Object.assign({}, rh); if (!p[0]) { if (v) rh[0] = v; else delete rh[0]; } see(1); hit = false; return next(s, p[1] ? { rh: rh, ra: v } : { rh: rh }); }      // the row of headings its own, every other row one
    if (a.what === "col") { cw = cw.slice(); for (i = p[0]; i <= p[1]; i++) cw[i] = v; }
    else { rh = Object.assign({}, rh); over(runs(s), p[0], p[1], function (i, z) { for (; i <= z; i++) { if (v) rh[i] = v; else delete rh[i]; } }); }
    see(p[1] - p[0] + 1); hit = false;
    return next(s, { cw: cw, rh: rh });
  }
  // what every cell shows: a formula its result (worked out by the one formula engine when it is asked)
  function said(s: Sheet, r0: number, r1: number): Raw[] {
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
  // a cell's words as copied text writes them: in quotes where a tab or a new line of its own, or a quote it begins with, would be read as something else (grid.paste reads them back)
  function quoted(t: Raw): Raw { return /[\t\n]|^"/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }
  function text(s: Sheet, b0: Raw): string {
    var b = boxOf(s, b0), out: Raw[] = [];
    over(runs(s), b.r0, b.r1, function (r, z) { for (; r <= z; r++) { var line = []; for (var c = b.c0; c <= b.c1; c++) line.push(quoted(String(shows(s, r, c)))); out.push(line.join("\t")); } });      // a filter is on: the rows that show
    see((b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1)); return out.join("\n");
  }
  // the longest words column c shows in the rows r0..r1 (all of them when left out), in letters
  function letters(s: Sheet, c: number, r0?: number, r1?: number): number {
    s = shown(s); var m = 0, a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), r = a, nf; c = whole(c, 0, s.m - 1); nf = holds(s, "nf", { c: c }); var way = !nf && filed(s, c);      // written by a format, or as a file's page writes a figure: the words it shows
    while (r <= b) {
      var k = bandOf(s, r), band = s.bands[k], o = r - s.at[k], len = Math.min(band.n - o, b - r + 1), arr = band.c[s.co[c]], i, v;
      if (arr) for (i = 0; i < len; i++) { v = arr[o + i]; if (nf || typeof v !== "string") v = nf ? tells(s, r + i, c).t : String(shows(s, r + i, c)); if (way && r + i && !worded(s, r + i, c)) v = figured(v); if (v.length > m) m = v.length; }
      r += len;
    }
    see(b - a + 1); return m;
  }
  function fit(s: Sheet, c: number): number { return wide(letters(s, c)); }
  function wide(n: number): number { return Math.max(0.5, Math.min(6, Math.round((0.3 + Math.max(0, +n || 0) * 0.085) * 100) / 100)); }
  var ACTS: Loose = { put: put, look: lookOf, size: size, insert: insert, "delete": remove, move: move, fill: fill, paste: paste, edit: edit, colour: colour,
    nf: format, border: border, clear: clear, merge: merge, split: split, set: setting, cv: byValue, dv: listed, kd: kinded, hide: hide, show: show, group: group, filter: filter, sort: sort, replace: replace, anew: anew };
  // the acts a sheet was made by, noted from the sheet that is followed on and for nothing else (unsaved): a step holds the act and the step before it, never a sheet
  //   follow(s) the sheet it begins from;  steps(s) -> [{ a: the act, of: the step of the sheet it was copied from, n }, ...] from there to s
  var STEPS = new WeakMap();
  function follow(s: Sheet): Sheet { STEPS.set(s, { n: 0 }); return s; }
  function asOne(from: Raw, to: Sheet): void { var q = STEPS.get(to), z = STEPS.get(from), n = z ? z.n : 0; while (q && q.n > n + 1) { q.j = 1; q = q.up; } }      // the acts between are one press: one step of Undo, also done again (`j`: with the one before it)
  function steps(s: Sheet): Raw[] { var q = STEPS.get(s), l = []; while (q && q.n) { l.push(q); q = q.up; } return l.reverse(); }
  function act(s: Sheet, a: Act): Raw {
    var to = act0(s, a), up = to !== s && STEPS.get(s); if (up && !STEPS.has(to)) STEPS.set(to, { up: up, a: a, of: a.of ? STEPS.get(a.of) : null, n: up.n + 1 }); return to;
  }
  // ---- what is written where an answer lies: one question for every act, whichever place asks it. The cells an act writes words in (`aimsAt`), none for one that only dresses; an answer whose own
  // formula is written over with them goes, and is no hindrance. Emptying cells empties the typed ones among them; where there are only filled ones it says why nothing happened
  function crosses(q: Raw, b: Box): boolean { return q[0] <= b.r1 && q[0] + q[2] > b.r0 && q[1] <= b.c1 && q[1] + q[3] > b.c0; }
  function within(q: Raw, b: Box): boolean { return q[0] >= b.r0 && q[0] <= b.r1 && q[1] >= b.c0 && q[1] <= b.c1; }      // whether its formula stands among those cells
  function aimsAt(s: Sheet, a: Act): Raw[] | null {
    var b, p, r, c; if (a.k === "put") return [boxOf(s, { r0: a.at && a.at[0], c0: a.at && a.at[1] })]; if (a.k === "edit" || a.k === "merge") return a.k === "merge" ? boxes0(s, a.box, 1) : boxesOf(s, a.box);
    if (a.k === "paste") { p = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY }); r = whole(a.at && a.at[0], 0, s.n - 1); c = whole(a.at && a.at[1], 0, s.m - 1); return [{ r0: r, r1: r + (p ? p.rows : 1) - 1, c0: c, c1: c + (p ? p.cells[0].length : 1) - 1 }]; }
    if (a.k === "fill") { b = boxOf(s, a.from); p = a.to || {}; return [+p.r1 > b.r1 ? { r0: b.r1 + 1, r1: +p.r1, c0: b.c0, c1: b.c1 } : +p.r0 < b.r0 ? { r0: +p.r0, r1: b.r0 - 1, c0: b.c0, c1: b.c1 } : +p.c1 > b.c1 ? { r0: b.r0, r1: b.r1, c0: b.c1 + 1, c1: +p.c1 } : { r0: b.r0, r1: b.r1, c0: +p.c0 || 0, c1: b.c0 - 1 }]; }
    if (a.k === "carry" && ACTS.carry) { p = app.carryOf(s, a); return p ? [app.carryBox(p)].concat(a.copy ? [] : [p.b]) : []; } if (a.k === "lay" && a.only !== "look") return [app.layBox(app.layOf(s, a))]; if (a.k === "slide") return [app.slideOf(s, a).box]; return null;
  }
  function liesIn(s: Sheet, a: Act): Raw {      // the answer whose cells it is, [row, column, ...], or null
    var B: Raw, L: Raw, q; if (!a || !fillsOf(s).length) return null; if (a.k === "clear") { if (a.what === "look") return null; B = boxesOf(s, a.box); } else B = aimsAt(s, a); if (!B || !B.length) return null; L = []; B.forEach(function (b: Raw) { lying(s, [b.r0, Math.min(s.n - 1, b.r1)], [b.c0, b.c1]).forEach(function (y: Raw) { L.push(y); }); });
    q = L.filter(function (y: Raw) { return B.some(function (b: Raw) { return crosses(y, b); }) && !B.some(function (b: Raw) { return within(y, b); }); })[0]; if (!q || (a.k === "clear" && B.some(function (b: Raw) { var v = val(s, b.r0, b.c0); return (typeof v === "string" ? v !== "" : v.t !== "" || typeof v.fm === "string") || !!takenIn(s, b.r0, b.r1, b.c0, b.c1); }))) return null;
    return q;
  }
  function whyLies(s: Sheet, a: Act): Raw { if (a && a.what === "col" && /^(move|insert|delete)$/.test(a.k!)) return ask.page.cells().tornBy && fillsOf(s).length ? ask.page.cells().tornBy(s, a) : ""; var q = liesIn(s, a); return q ? liesSaid(SAY.lies, q) : ""; }
  // the cell that holds the formula whose answer an act would write in, [row, column]: where "Go to" leads; null: none
  function owner(s: Sheet, a: Act): Raw[] | null { var q = liesIn(s, a); return q ? [q[0], q[1]] : null; }
  // a formula kept from before (9667) worked out as one typed now: every such formula among the cells, one act; nothing where there is none
  function anew(s: Sheet, a: Act): Sheet {
    var bs = boxesOf(s, a.box), to = eachIn(s, bs, function (v: Raw) { return isFm(v) && !v.ff && !v.fa && F().before(v.fm) ? kept(Object.assign({}, v, { fa: 1 })) : v; }, "fm"); hit = to === s ? false : bs; return to;
  }
  // what is said where such a formula was filled down, copied or laid elsewhere: the new ones go by the rule of the one they come from, never some by one and some by the other
  function copied(s: Sheet, a: Act): string {
    if ((a.k === "put" || a.k === "edit") && s.ko && !a.name && /^\s*=./.test(String(a.t)) && F().counting(String(a.t))) return SAY.places;      // typed while another order shows
    var q = a.k === "fill" ? { of: s, b: boxOf(s, a.from) } : a.k === "carry" && a.copy ? app.carryOf(s, a) : a.k === "lay" && a.only !== "look" ? app.layOf(s, a) : null, r, c, v, n = 0; if (!q || !q.b || !q.of || !has(q.of)) return "";
    for (r = q.b.r0; r <= q.b.r1 && r < q.of.n; r++) for (c = q.b.c0; c <= q.b.c1 && c < q.of.m && n < 500; c++) { n++; v = val(q.of, r, c); if (isFm(v) && !v.ff && !v.fa && F().before(v.fm)) return SAY.copied; } return "";
  }
  // an answer that has too few rows or columns under it or beside it gets them in the act that made it so, as a paste does; in a data source over its total row. What is asked: the formulas written by the act and,
  // where they are few, every other; past `s.most` ([rows, columns], a page's table) none is put in, and the cell says how many are missing
  function roomy(s: Sheet): Sheet {
    for (var t = 0, L, K: Raw, n: Raw, m: Raw, z, s0 = s, was = null; t < 4 && !s.lk; t++) {
      L = fillsOf(s); if (!L.length) return s; K = calc(s); n = m = 0; if (L.length > FEWS) L = L.filter(function (p: Raw) { return ROOMS.some(function (b) { return p[0] >= b.r0 && p[0] <= b.r1 && p[1] >= b.c0 && p[1] <= b.c1; }); }).slice(0, FEWS);
      L.forEach(function (p: Raw) { var x = K.at(p[0], p[1]), q = x && x.v && x.v.e === "#SPILL!" && x.v.q; if (q && (q[0] === "room" || q[0] === "foot")) { n = Math.max(n, q[1]); m = Math.max(m, q[2]); } }); if (!n && !m) return s; if (was && n >= was[0] && m >= was[1]) return s0; was = [n, m];      // it reads whole columns and is longer with every row put in: none is, and it says so
      if (s.most && (s.n + n > s.most[0] || s.m + m > s.most[1])) return s;
      hit = []; z = s.most && s.n > 1 && values(s).total ? s.n - 1 : footRow(s); var to = z > 0 && n ? grown(taking(insert(s, { what: "row", at: z, n: n }), [z, n]), 0, s.m + m) : grown(s, s.n + n, s.m + m); if (z > 0 && n) hit = null; carry(s, to); s = to;
    } return s;
  }
  // an answer that fills more columns than its own, put there while the columns show in another order than the kept one: it lies over the columns beside it as they show, so those are laid beside it in the
  // kept order too, as a Save would lay them (`together`); columns it lacks at the end of the sheet are put in first
  function seated(s: Sheet): Sheet {
    fillsOf(s).filter(function (p: Raw) { return ROOMS.some(function (b) { return p[0] >= b.r0 && p[0] <= b.r1 && p[1] >= b.c0 && p[1] <= b.c1; }); }).slice(0, FEWS).forEach(function (p: Raw) {
      var c = p[1], x, w, l: Raw, ko, i: Raw; if (!s.ko) return; x = calc(s).at(p[0], c); w = x && (x.box || (x.v && x.v.size) || [1, 1])[1]; if (!(w > 1)) return; if (c + w > s.m) { if (s.most && c + w > s.most[1]) return; s = grown(s, 0, c + w); if (!s.ko) return; }
      l = s.co.slice(c, c + w); i = s.ko.indexOf(l[0]); if (l.every(function (y: Raw, j: number) { return s.ko![i + j] === y; })) return; ko = s.ko.filter(function (y) { return y === l[0] || l.indexOf(y) < 0; }); Array.prototype.splice.apply(ko, ([ko.indexOf(l[0]) + 1, 0] as Raw).concat(l.slice(1))); s = settled(s, ko);
    }); return s;
  }
  var FEWS = 500, ROOMS: Raw[] = [];
  // the same with no act: the list an answer reads grew with a newer file, another source or another tab's Save, and nobody pressed anything: the rows it lacks come by themselves, empty,
  // at the foot (over the total row); nothing typed moves, nothing is covered. The very sheet where it has the room
  function roomed(s: Sheet): Sheet { if (!fillsOf(s).length) return s; ROOMS = [{ r0: 0, r1: s.n, c0: 0, c1: s.m }]; hit = null; var to = roomy(s); hit = null; return to; }
  function act0(s: Sheet, a: Act): Raw {
    if (a && a.k === "room") return s.lk ? s : roomed(s); if (!a || !Object.prototype.hasOwnProperty.call(ACTS, a.k!) || (s.lk && whyLooks(s, a)) || whyLies(s, a)) return s; ROOMS = []; if (a.apart && TAKESAPART[a.k] && why(s, a)) return s; var to = act1(a.apart && TAKESAPART[a.k] ? asunder(s) : s, a); return to === s || a.hold ? to : roomy(to.ko ? seated(to) : to);      // `hold`: a formula still being typed: the rows it needs come once it is typed to its end (`room`)
  }
  function act1(s: Sheet, a: Act): Raw {
    if (s.lk && ask.page.cells().grows && ask.page.cells().grows(s, a) !== null) return ask.page.cells().gained(s, a);
    hit = null; var T = footed(s, a); if (T) { if (!T.a) return s; if (T.s !== s) carry(s, T.s); s = T.s; a = T.a; }
    var to = noting(s, ACTS[a.k](s, a), a); if (T && T.off && to !== s) { carry(s, to); to = setting(to, { v: { total: 0 } }); } if (T && T.foot && to !== s && has(s)) { carry(s, to); to = standing(s, to); } if (T && T.grew && to !== s) { carry(s, to); to = taking(to, T.grew); } if (to !== s) { var U = summing(s, to, a) || turning(s, to); if (U) { carry(s, to); hit = U.hit; carry(to, U.s); return U.s; } ROOMS = hit || [{ r0: 0, r1: to.n, c0: 0, c1: to.m }]; carry(s, to); if (hit === false && ORDERS.has(s)) ORDERS.set(to, ORDERS.get(s)); } return to;      // no word changed: the view's columns stand
  }
  // ---- the total row is a look with its formulas and stays the last row (`total` of the table's values): rows put in, pasted or carried under the data go over it and its sums
  // take them in, a fill stops over it, it is moved nowhere, and taken out it takes the switch along, so no row of the data is ever read as the total. A data source's
  // sheet alone (`own`: whose it is): a table of a slide or a dashboard is no data, and its last row is its total as it always was.
  //   footed(s, a) -> null where the act has nothing to do with it, else { s, a: the act as it is then done (null: not at all), grew: [the first row put in, how many], off: the total goes, foot: its own sums stay as they stand }
  function footed(s: Sheet, a: Act): Loose | null {
    var z = s.n - 1; if (z < 1 || !s.own || !values(s).total) return null; var row = a.what !== "col", p, n, r, h, b;
    if (a.k === "insert" && row) { r = whole(a.at, 0, s.n); if (r < z) return null; n = whole(a.n == null ? 1 : a.n, 1, ANY); return { s: s, a: Object.assign({}, a, { at: z }), grew: [z, n] }; }
    if (a.k === "move" && row) { p = span(s, a); return p[1] === z ? { s: s, a: null } : whole(a.at, 0, s.n) > z ? { s: s, a: Object.assign({}, a, { at: z }) } : null; }
    if (a.k === "delete" && row) { p = span(s, a); return p[1] === z && p[0] > 0 ? { s: s, a: a, off: 1 } : null; }
    if (a.k === "fill") { b = boxOf(s, a.from); if (!a.to || !(+a.to.r1 > b.r1) || +a.to.r1 < z) return null; return b.r1 >= z - 1 ? { s: s, a: null } : { s: s, a: Object.assign({}, a, { to: Object.assign({}, a.to, { r1: z - 1 }) }) }; }
    if (a.k === "paste") { p = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY }); r = whole(a.at && a.at[0], 0, z); h = p ? p.rows : 1; b = places1(s, runs(s), r, h); }
    else if (a.k === "carry" && ACTS.carry) { p = app.carryOf(s, a); if (!p || app.whyCarry(s, a)) return null; h = p.h * p.x; r = p.r; b = p.D; }
    else if (a.k === "lay") { p = app.layOf(s, a); if (app.whyLay(s, a)) return null; h = p.Hn; r = p.r; b = p.D; if (a.only === "look") return (b ? b[h - 1] : r + h - 1) > z ? { s: s, a: null } : null; }
    else if (a.k === "slide" && row) { n = a.n > 0 ? whole(a.n, 1, ANY) : 0; return { s: n ? taking(insert(s, { what: "row", at: z, n: n }), [z, n]) : s, a: a, foot: 1 }; }      // room over it first: the slide itself never reaches it (`slideOf`)
    else return null;
    if (h < 2 || (b ? b[h - 1] : r + h - 1) < z) return null; n = (b ? b.filter(function (y: Raw) { return y >= z; }).length : r + h - z); p = insert(s, { what: "row", at: z, n: n });
    return { s: taking(p, [z, n]), a: a };
  }
  function footRow(s: Sheet): number { return s.own && s.n > 1 && values(s).total ? s.n - 1 : -1; }      // the total row's place in a data source's sheet, -1 where it has none
  // ---- which rows add up the rows over them, of a data source's sheet as it is typed in: the reader's one question (`rowsOut` of templates/ingest.js) asked of the
  // cells that stand. A row is one by the reader's own word for a total in any of its cells, or by its formulas alone: everything it holds adds up, averages or counts rows over it in its own column and one of them
  // is a SUM or a SUBTOTAL that adds up. Such a row is counted by nothing: the line of totals, the Total row, a group's line, a Save. One that holds such a sum beside something of its own is a row of the data: it is
  // counted, and named (`held`), but where five and more stand one right under the other: they run down the column.
  //   addsUp(s) -> { rows: [every such row, from the top], has(r), bare: [those without a word], held: [the rows named: a total among things of its own, or, in a source kept before, a row of sums that was counted] }
  // `s.sums0`: a source kept before this step whose record counts such a row without a word goes on counting it until its reader says otherwise (`addsKept`), so no figure changes by itself
  // What a column of a band says is kept with its own list, so a key reads one band again and never the sheet
  var ADDS = new WeakMap(), ADDW = new WeakMap(), ADDF = new WeakMap(), ADDK = new WeakMap(), ADDB = new WeakMap(), ADDNO = { rows: [], bare: [], held: [], has: function () { return false; } };
  function addWord(t: Raw): boolean { var IN = ask.page.ingest(); return t.length > 2 && /tot|sum|ove/i.test(t) && !!(IN && IN.totalWord && IN.totalWord(t)); }
  function addWords(s: Sheet, k: number): Raw {      // the places in a band of the rows with a word for a total: read off its columns' lists, or known since the record was laid (`addsKnown`)
    var b = s.bands[k], had = ADDK.get(b.c), out, any = false; if (had) return had; out = {};
    s.co.forEach(function (slot) {
      if (s.ro && s.ro[slot]) return; var a = b.c[slot], l, i, v; if (!a) return; l = ADDW.get(a); if (!l) { l = []; see(a.length); for (i = 0; i < a.length; i++) { v = a[i]; if (typeof v !== "string") v = v.t; if (v && addWord(v)) l.push(i); } ADDW.set(a, l); }
      l.forEach(function (i: number) { out[i] = 1; any = true; });
    }); return any ? Object.keys(out).map(Number) : [];
  }
  // whether a formula takes rows over its own in its own column and nothing else -> "sum" | "agg" | ""
  function addText(t: Raw, r: number, c: number): "" | "sum" | "agg" {
    var m = /^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(([^()]*)\)\s*$/i.exec(t), l, way = "", a, i, q; if (!m) return ""; l = m[2].split(","); way = m[1].toUpperCase();
    if (way === "SUBTOTAL") { q = l.shift()!.trim(); if (!/^\d{1,3}$/.test(q)) return ""; way = +q % 100 === 9 ? "SUM" : "AGG"; } if (!l.length) return ""; a = F().colAZ(c);
    for (i = 0; i < l.length; i++) { q = /^\s*\$?([A-Z]{1,3})\$?(\d+)\s*(?::\s*\$?([A-Z]{1,3})\$?(\d+)\s*)?$/i.exec(l[i]); if (!q || q[1].toUpperCase() !== a || (q[3] && q[3].toUpperCase() !== a) || !(+q[2] >= 1 && +q[2] <= r) || (q[4] && !(+q[4] >= 1 && +q[4] <= r))) return ""; } return way === "SUM" ? "sum" : "agg";
  }
  function addSums(s: Sheet): Raw {      // the rows with such a sum: { r: [the columns it stands in] }, by the formulas alone
    var had = ADDB.get(s), out: Loose = {}; if (had) return had; ADDB.set(s, out); var low = (s.low || 0) + 1, z = footRow(s);
    var mark = s.tr.length ? s.tr[s.tr.length - 1] : null, still = !s.ko && s.tr.every(function (x) { return x.rows && !x.cols && !x.kcols; });      // (`still`: no column was moved, put in or taken out, so a formula's letters are the ones it was written with)
    s.co.forEach(function (slot, c) {
      if ((s.ro && s.ro[slot]) || !holds(s, "fm", { c: c })) return; var me = F().colAZ(c);
      s.bands.forEach(function (b, k) {      // read off a band's list once, for as long as it stands where it stood
        var a = b.c[slot], at = s.at[k], e, i: Raw, v, q; if (!a) return; e = ADDF.get(a);
        if (!e || e.at !== at || e.c !== c || e.mark !== mark || e.ko !== s.ko) {
          e = { at: at, c: c, mark: mark, ko: s.ko, l: [] as number[] }; see(a.length);
          for (i = 0; i < a.length; i++) { v = a[i]; if (typeof v === "string" || typeof v.fm !== "string" || v.ff || !(q = /^=\s*(?:SUM|SUBTOTAL)\s*\((?:\s*\d+\s*,)?\s*\$?([A-Z]{1,3})/i.exec(v.fm))) continue; if (still && !(v.sh && v.sh[1]) && q[1].toUpperCase() !== me) continue; if (addText(fmSeen(s, v), at + i, c) === "sum") e.l.push(i); }
          ADDF.set(a, e);
        }
        e.l.forEach(function (i: number) { var r = at + i; if (r >= low && r !== z) (out[r] = out[r] || []).push(c); });
      });
    }); return out;
  }
  // whether such a row holds nothing else, known of every cell it shows: the reader's own columns aside, each is empty or adds up, averages or counts the rows over it too. A cell that a longer answer beside or over it
  // fills with something (`lies`; one that shows nothing is empty, so the same words always give the same answer), or that a cell merged over several rows says a name for (`says1`), holds something of its own
  function addAlone(s: Sheet, r: number, cols: number[]): boolean {
    for (var c = 0, v, w; c < s.m; c++) {
      see(1); if (cols.indexOf(c) >= 0 || (s.ro && s.ro[s.co[c]])) continue; v = val(s, r, c); if (isFm(v)) { if (!addText(fmSeen(s, v), r, c)) return false; continue; } if (/\S/.test(typeof v === "string" ? v : v.t)) return false;
      if (!TWIN.has(s) && lies(s, r, c) && /\S/.test(shows(s, r, c))) return false; w = s.mg ? says1(s, r, c) : null; if (w && w[0] !== r && /\S/.test(shows(s, w[0], w[1]))) return false;
    } return true;
  }
  // whether that asks what a formula answers (one that fills cells, one in a merged cell): it may be another one later though the sheet is the same (another source, a function whose rules came late), so what was found
  // stands as long as the calculator's mark does (`mark`). While it is being found out (`ADDING`) nothing is left out; a Total row worked out meanwhile is forgotten again
  var ADDING = new Set(), ADDL = new WeakMap();
  function addsLoose(s: Sheet): Raw { var had = ADDL.get(s); if (had === undefined) ADDL.set(s, had = !!s.own && !s.all && !s.lead && has(s) && !TWIN.has(s) && !!(s.mg || fillsOf(s).length) && Object.keys(addSums(s)).length > 0); return had; }
  function addsUp(s: Sheet): Raw {
    if (ADDING.has(s)) return ADDNO; var had = ADDS.get(s), K, out: Raw, z; if (had && had.fixed) return had; K = addsLoose(s) ? worker(s) : null; if (had && (!K || had.said === K.mark())) return had; if (!K) return addsFind(s);
    ADDING.add(s); try { out = Object.assign({}, addsFind(s)); } finally { ADDING.delete(s); } z = footRow(s); if (z > 0 && !(had && same(had.rows, out.rows))) K.touch([{ r0: z, r1: z, c0: 0, c1: s.m - 1 }]); out.said = K.mark(); ADDS.set(s, out); return out;
  }
  // the lines that say the names again, on each page of a printed list: no rows either, by the reader's own rule. Of a band whose rows are known since the record was laid nothing is asked; of one that was typed
  // in, first the column of the first name, then the rows where it stands. `s.said`: the line as the file says it, so a heading typed anew makes no row of the others; without it the reader is asked of the first rows
  function addNames(s: Sheet): Raw[] {
    var IN = ask.page.ingest(), P = IN && IN.page, h = s.low || 0, out: Raw[] = [], open = s.bands.map(function (b, k) { return k; }).filter(function (k) { return !ADDK.has(s.bands[k].c); }), norm = function (t: Raw) { return String(t).toLowerCase().replace(/\s+/g, " ").trim(); }; if (!P || !P.sameLine || !open.length) return out;
    var ks = s.co.map(function (x, c) { return c; }).filter(function (c) { return !(s.ro && s.ro[s.co[c]]); }), words = function (r: number) { return ks.map(function (c) { return shows(s, r, c); }); }, H = words(h), on = ks.filter(function (c, i) { return norm(H[i]); }), was = s.said && !P.sameLine(H, s.said) ? s.said : null; if (on.length < 2) return out;
    var find = function (c: number, w: Raw) { open.forEach(function (k) { var a = s.bands[k].c[s.co[c]], i, v: Raw, r; if (!a) return; see(a.length); for (i = 0; i < a.length; i++) { v = a[i]; v = typeof v === "string" ? v : v.t; if (!v || !w[norm(v)]) continue; r = s.at[k] + i; if (r > h && out.indexOf(r) < 0 && (v = words(r)) && (H.every(function (t, j) { return norm(t) === norm(v[j]); }) || (was && P.sameLine(v, was)))) out.push(r); } }); }, w1: Loose = {}, i, rest = [], r;
    w1[norm(H[ks.indexOf(on[0])])] = 1; find(on[0], w1); if (was) { was.names.forEach(function (t: Raw) { w1[t] = 1; }); for (i = 0; i < ks.length && i < 12 && !out.length; i++) find(ks[i], w1); }
    if (out.length && !s.said) { for (r = h + 1; r < s.n && rest.length < 200; r++) if (out.indexOf(r) < 0) { i = words(r); if (i.some(Boolean)) rest.push(i); } if (!P.saysNames(H, rest, rest)) return []; } return out;
  }
  function addsFind(s: Sheet): Loose {
    if (!s.own || s.lead || s.all || s.n < 2 || !ask.page.ingest()) return ADDNO; var on: Loose = {}, bare1: Raw[] = [], held: Raw[] = [], low = (s.low || 0) + 1, z = footRow(s), S = addSums(s), out;
    s.bands.forEach(function (b, k) { addWords(s, k).forEach(function (i: number) { var r = s.at[k] + i; if (r >= low && r !== z) on[r] = 1; }); });
    addNames(s).forEach(function (r) { if (r !== z) on[r] = 1; });
    merges(s).forEach(function (q: Raw) { if (q[2] < 2 || q[0] < low || !addWord(String(shows(s, q[0], q[1])))) return; for (var r = q[0]; r < q[0] + q[2]; r++) if (r !== z) on[r] = 1; });
    Object.keys(S).forEach(function (r: Raw) {
      r = +r; if (on[r]) return; if (!s.sums0 && addAlone(s, r, S[r])) { on[r] = 1; bare1.push(r); } else held.push(r);
    });
    var from = 0; held = held.filter(function (r, i) { if (i && held[i - 1] !== r - 1) from = i; return held[from + 4] !== held[from] + 4; });      // (five and more one right under the other run down the column: no totals to name)
    out = Object.keys(on).map(Number); if (!out.length && !held.length) { ADDS.set(s, ADDNO); return ADDNO; } see(out.length);
    ADDS.set(s, out = { rows: out, bare: bare1, held: held, has: function (r: number) { return on[r] === 1; } }); return out;
  }
  // where the written totals under the data begin: the last rows that hold something, as far as each adds up those over it; -1 where there is none
  function addsTail(s: Sheet): number {
    if (!s.own) return -1; var A = addsUp(s), B = body(s, 1), r = B[1] - 1, at = -1; if (!A.rows.length) return -1; var blank = function (r: number) { for (var c = 0; c < s.m; c++) { see(1); if (app.stands(s, r, c)) return false; } return true; };
    for (; r >= B[0]; r--) if (A.has(r)) at = r; else if (!blank(r)) break; return at;
  }
  function addsAlike(a: Sheet, b: Sheet): boolean { return same(addsUp(a).rows, addsUp(b).rows); }
  function addsHeld(s: Sheet): Raw { if (!s.own || s.all || !has(s) || !Object.keys(addSums(s)).length) return []; return addsUp(s).held.map(function (r: number) { return { r: r, own: !addAlone(s, r, addSums(s)[r]) }; }); }      // the rows named, each with whether it holds something of its own
  // the sheet of a record as it is laid (`rows`: those of its rows with a word for a total, which its reader left out; every other is known to hold none), so nothing of a large file is read to find it out
  function addsKnown(s: Sheet, rows: number[]): Sheet { var by = s.bands.map(function (): number[] { return []; }); rows.forEach(function (r) { var k = bandOf(s, r); by[k].push(r - s.at[k]); }); s.bands.forEach(function (b, k) { if (!ADDK.has(b.c)) ADDK.set(b.c, by[k]); }); return s; }
  // a source kept before this step: `counted`, its record says nothing of rows left out by their formulas; where there is one it goes on counting it
  function addsKept(s: Sheet, counted: Raw): Raw { if (!s || !s.own || s.all || !counted || !has(s) || s.sums0) return s; var S = addSums(s), l = Object.keys(S); return !l.length ? s : next(s, l.some(function (r) { return addAlone(s, +r, S[r]); }) ? { sums0: 1, sums1: 1 } : { sums1: 1 }); }      // (a sheet of its own: what was found out of the other before it was known is none of its answers)
  // what a record says of the rows it is made of (`source.adds`, written wherever rows are made of a sheet): the rows left out by their formulas alone; an empty list where its sums were asked and none was such a row, so
  // that one that comes to be is known for what it is; null where there is nothing to say: no sum, its reader has them counted, or a source kept before (`sums1`), which goes on as it was
  // (a sheet whose headings stand under other rows, one table under another: of its own rows none is known, as it is laid; those over its headings are the other table's, asked as that table has them)
  function addsSaid(s: Sheet): Raw { if (s.lead) return s.own && !s.all && s.low && has(s) ? addsUp(next(s, { lead: 0, low: 0 })).bare.filter(function (r: number) { return r < s.low; }) : null; var A = addsUp(s); return A.bare.length ? A.bare : !s.own || s.all || s.sums0 || s.sums1 || !has(s) || !Object.keys(addSums(s)).length ? null : []; }
  function addsTo(s: Sheet, to: Sheet, rows: number[]): void { var A = addsUp(s), on: Loose = {}, out; if (!A.rows.length) { if (!A.held.length) ADDS.set(to, Object.assign({}, ADDNO, { fixed: 1 })); return; } rows.forEach(function (r, i) { if (A.has(r)) on[i + 1] = 1; }); see(rows.length); out = Object.keys(on).map(Number); ADDS.set(to, { rows: out, bare: [], held: [], fixed: 1, has: function (r: number) { return on[r] === 1; } }); }      // (`fixed`: rows taken out of another sheet, which knows them)
  // a column that comes to its first figures under the total row gets its sum there at once, and one emptied of them lets it go: a column put in with Total on has its total as the ones that stood
  // had, kept with the sheet as they are (never a sum that only shows). A total the reader emptied or wrote stays as it is
  var FIRSTS: Loose = { put: 1, edit: 1, paste: 1, fill: 1, carry: 1, lay: 1 };
  function summing(s: Sheet, to: Sheet, a: Act): Loose | null {
    var z = footRow(to), g = null, hits = [], c, c1, t, now, was, auto, p, r; if (z < 1 || !FIRSTS[a.k]) return null; c = a.k === "put" ? whole(a.at && a.at[1], 0, s.m - 1) : 0; c1 = a.k === "put" ? c : to.m - 1;
    for (; c <= c1; c++) {
      t = String(raw(to, z, c)).trim(); p = F().addr(1, c) + ":" + F().addr(z - 1, c); auto = "=" + (runs(to) ? "SUBTOTAL(9," : "SUM(") + p + ")"; if ((t && t !== auto) || app.isOwn(to, c) || (to.ro && to.ro[to.co[c]])) continue;
      now = figures(to, c, 0.9); was = c < s.m && s.n > 1 ? figures(s, c, 0) : 0; if (t ? figures(to, c, 0) || !was : !now || was || String(c < s.m && footRow(s) > 0 ? raw(s, footRow(s), c) : "").trim()) continue;
      if (!t) { for (r = 1; r < Math.min(z, 50) && !/^0\d/.test(shows(to, r, c)); ) r++; if (r < Math.min(z, 50)) continue; }      // "00012" names a thing
      g = g || open(to); set(g, z, c, typed(t ? "" : auto, wears(val(to, z, c)), to)); hits.push({ r0: z, r1: z, c0: c, c1: c });
    }
    return g ? { s: done(g), hit: hits } : null;
  }
  // ---- an act that puts the per cent on a whole column, or takes it off (the point F459): its letter, its card and the bar with the whole column chosen, a form pasted or painted over it.
  // The sheet notes the act itself (`tn`, by the column's own number: 1 put on, 0 taken off), so a step of Undo takes the note back with the form, and nothing ever reads it off the cells: single cells, a row put in or
  // taken out and whatever is typed leave it as it is. Where all looks are the columns' (a source whose data is not changed here) one cell's form is its column's
  var PUTS: Loose = { nf: 1, clear: 1, carry: 1, fill: 1, lay: 1 };
  function wornPer(s: Sheet, c: number): boolean { var nf = wornBy(s, s.co[c]).nf; return !!nf && nf.k === "pct"; }
  function ownForms(s: Sheet, c: number): boolean { return s.ct[KINDS.indexOf("nf")][s.co[c]] > 0; }      // whether a cell of it wears a form of its own
  // whether every cell of a column wears the per cent an act has just laid over it, one that holds nothing asked only where all are empty
  function allPer(s: Sheet, c: number): boolean {
    var B = body(s, 1), r, v, x, per = wornPer(s, c), any = false, bare = true; if (!ownForms(s, c)) return per;
    for (r = Math.max(1, B[0]); r < B[1]; r++) { v = val(s, r, c); x = typeof v === "string" || v.nf === undefined ? per : !!v.nf && v.nf.k === "pct"; if (typeof v === "string" ? !/\S/.test(v) : !/\S/.test(v.t || "") && !v.fm) { bare = bare && x; continue; } any = true; if (!x) return false; } return any || bare;
  }
  function noting(s: Sheet, to: Sheet, a: Act): Raw {
    var tn: Raw = null, put1 = function (c: number, on: Raw) { var x = to.co[c]; if ((on && c < s.m && wornPer(s, c) && !ownForms(s, c)) || (s.ro && s.ro[x] && !s.lk)) return; tn = tn || Object.assign({}, to.tn); tn[x] = on ? 1 : 0; }, full = function (b: Raw) { return b.r0 === 0 && b.r1 >= s.n - 1; }, each = function (b: Raw, fn: Raw) { for (var c = b.c0; c <= b.c1; c++) fn(c); }, q, b, n: Raw;      // (one that is a per cent as a whole already is made none by the same form given again)
    if (to === s || (a.k === "nf" && a.nf && a.nf.k === undefined) || !PUTS[a.k] || (runs(s) && !s.lk)) return to;
    if (a.k === "nf" || (a.k === "clear" && a.what !== "words")) { n = !!a.box && a.box.all === "col"; boxesOf(s, a.box).filter(function (x) { return n || full(x); }).forEach(function (x) { each(x, function (c: number) { put1(c, allPer(to, c)); }); }); }      // (`all`: the painter pressed on a letter, which leaves the heading as it is)
    else if (a.k === "carry") { q = app.carryOf(s, a); b = app.carryBox(q); if (!a.copy && full(q.b)) each(q.b, function (c: number) { put1(c, false); }); if (full(b)) each(b, function (c: number) { put1(c, allPer(to, c)); }); }
    else if (a.k === "lay" && a.only !== "words") { b = app.layBox(app.layOf(s, a)); if (full(b)) each(b, function (c: number) { put1(c, allPer(to, c)); }); }
    else if (a.k === "fill") { q = boxOf(s, a.from); if (full(q)) for (n = 0; n < to.m; n++) if ((n > q.c1 && n <= +(a.to || {}).c1) || (n < q.c0 && n >= +(a.to || {}).c0)) put1(n, allPer(to, n)); }
    return tn ? next(to, { tn: tn }) : to;
  }
  // its own sum in the total row goes along in the same act, so one step of Undo takes back both. What a column is its source says (`averaged`); a total typed another way stays as it was typed
  function turning(s: Sheet, to: Sheet): Loose | null {
    var z = footRow(to), z0 = footRow(s), g = null, hits = [], c, c0, t, k; if (z < 2 || z0 < 0 || to.tn === s.tn) return null;
    for (c = 0; c < to.m; c++) {
      t = String(raw(to, z, c)); k = TR().footOf(t, c, 1, z - 1); c0 = k ? s.co.indexOf(to.co[c]) : -1; if (c0 < 0 || (to.tn || {})[to.co[c]] === (s.tn || {})[to.co[c]] || TR().footOf(raw(s, z0, c0), c0, 1, z0 - 1) !== k || averaged(s, c0) !== (k === "avg") || averaged(to, c) === (k === "avg")) continue;
      g = g || open(to); set(g, z, c, typed(TR().footAs(t, k === "avg" ? "sum" : "avg"), wears(val(to, z, c)), to)); hits.push({ r0: z, r1: z, c0: c, c1: c });
    }
    return g ? { s: done(g), hit: hits } : null;
  }
  // what was noted of the columns, laid on a sheet opened with changes that were not saved, their sums in its total row with it: `on(slot)` 1, 0 or undefined
  function perNoted(s: Sheet, on: Raw): Raw { var tn: Raw = null; s.co.forEach(function (x) { var v = on(x); if (v === 0 || v === 1) (tn = tn || Object.assign({}, s.tn))[x] = v; }); if (!tn) return s; var to = next(s, { tn: tn }), T = turning(s, to); return T ? T.s : to; }
  // whether a formula adds up or counts figures written with their unit ("2 days"): another program reads those as words, so a file carries its result 
  function sumsUnits(s: Sheet, t: Raw): boolean {
    if (s.ko && F().counting(t)) return true;      // its columns stand in the file as the page shows them, in another order than it counts them in
    if (!s.own || !/\b(SUM|SUBTOTAL|AVERAGE|MIN|MAX|COUNT|MEDIAN|PRODUCT|LARGE|SMALL|RANK|MODE|STDEV|VAR|PERCENTILE|QUARTILE|AGGREGATE|D(?:SUM|COUNT|AVERAGE|MAX|MIN|GET)|HARMEAN|TRIMMEAN|AVEDEV|DEVSQ|SKEW|KURT|PERCENTRANK|CORREL|PEARSON|RSQ|SLOPE|INTERCEPT|STEYX|FORECAST|COVAR|XNPV|XIRR|MIRR|FVSCHEDULE|GCD|LCM|SERIESSUM)/i.test(t)) return false; var m, R = /\$?([A-Z]{1,3})\$?\d*:\$?([A-Z]{1,3})\$?\d*/gi, no = function (w: Raw) { return w.toUpperCase().split("").reduce(function (n: number, x: Raw) { return n * 26 + x.charCodeAt(0) - 64; }, 0) - 1; }, c;
    while ((m = R.exec(t))) for (c = no(m[1]); c <= Math.min(no(m[2]), s.m - 1); c++) { var n = 0, w = 0, by = {}; ofHead(s, c, "kin").forEach(function (x: Raw) { if (x) { n += x.n; w += x.w; app.meet(by, x.by); } }); if (app.agreed(by, w, n)) return true; } return false;
  }
  function figures(s: Sheet, c: number, most: Raw): number { var n = 0, w = 0, by = {}, e; ofHead(s, c, "kin").forEach(function (x: Raw) { if (x) { n += x.n; w += x.w; app.meet(by, x.by); } }); e = s.own ? app.agreed(by, w, n) : null; if (e) n += e.n; return n >= w * most ? n : 0; }      // how many figures a column holds; none where fewer than so many of its words are
  // whether a figure was typed or pasted in the total row since the sheet `was`: it is no row of the data, and the place says so
  function footTyped(was: Raw, s: Sheet): boolean { var z = footRow(s), y = footRow(was), c; if (z < 0 || y < 0 || was === s) return false; for (c = 0; c < s.m; c++) if (TR().tnum(raw(s, z, c)) && !(c < was.m && raw(was, y, c) === raw(s, z, c))) return true; return false; }
  function taking(s: Sheet, q: Raw): Raw {      // the total row's own sums that ended right over the rows put in take them in
    if (!has(s)) return s; var g = null, r = s.n - 1, c, v, t; for (c = 0; c < s.m; c++) { v = val(s, r, c); see(1); if (!isFm(v)) continue; t = F().grown(fmSeen(s, v), q[0] - 1, q[1]); if (t !== null) { g = g || open(s); set(g, r, c, typed(t, wears(v), s, v)); } } return g ? done(g) : s;
  }
  function standing(s: Sheet, to: Sheet): Raw {      // the total row's own sums as they stood: lines that slide in a few columns take none of the data out of them
    var g = open(to), r = s.n - 1, c, v; for (c = 0; c < s.m; c++) { v = val(s, r, c); see(1); if (isFm(v)) set(g, r, c, typed(fmSeen(s, v), wears(v), to, v)); } return done(g);
  }
  // ---- a sheet that takes looks alone: its look is changed, and not the data in its
  // cells. One value of the sheet, `lk`, the place's words of why its data is not changed there. Every act that would write data, put a row or a column in, take one out or
  // move a row answers those words, for every place that asks `why`, and does nothing; what dresses it is done on whole columns or the row of headings (`boxesOf`), a
  // column that is worked out too. `looks(s, why)` makes a sheet one ("": it takes everything again), `looks(s)` says the words, "" where it takes everything
  var DRESSES: Loose = { look: 1, colour: 1, nf: 1, border: 1, cv: 1, set: 1, size: 1, filter: 1 }, ONCOLS: Loose = { hide: 1, show: 1, move: 1 }, PUTAWAY: Loose = { tie: 1, untie: 1, fold: 1 };
  function whyLooks(s: Sheet, a: Act): Raw {
    if (s.gt && a.k !== "size" && !a.name && (DRESSES[a.k] || a.k === "clear" || ONCOLS[a.k]) && !app.onMade(s, a)) return app.GROW.table;
    if (s.lk && a.rows && (DRESSES[a.k] || a.k === "clear")) return SAY.rowLook;      // `rows`: the place says that whole rows are chosen
    if (!s.lk || DRESSES[a.k] || PUTAWAY[a.k] || (a.k === "clear" && a.what === "look") || (ONCOLS[a.k] && a.what !== "row") || (a.k === "put" && a.name && Array.isArray(a.at) && a.at[0] === 0) || (a.k === "carry" && Array.isArray(a.from) && a.from.length > 1)) return "";      // (several ranges: said below, what is chosen can be copied one by one)
    var y = ask.page.cells().grows ? ask.page.cells().grows(s, a) : null; return y !== null ? y : a.k === "hide" ? SAY.oneRow : s.lk;
  }
  function looks(s: Sheet, why1: Raw): Raw { return why1 === undefined ? s.lk || "" : next(s, { lk: String(why1 || "") }); }
  // whether an act would write in a column that is worked out 
  var WRITES: Loose = { put: 1, edit: 1, look: 1, colour: 1, nf: 1, border: 1, clear: 1, merge: 1, fill: 1, paste: 1, carry: 1, lay: 1, cv: 1, dv: 1, once: 0, trim: 1, caps: 1, parts: 1, gaps: 1, alike: 1 };
  function onWorked(s: Sheet, a: Act): boolean {
    if (!s.ro || !WRITES[a.k] || s.lk || (a.own && a.k === "put" && a.at[0] === footRow(s))) return false;      // (`own`: its sum in the total row, put there by the app)
    var hit1 = function (c0: number, c1: number) { for (var c = Math.max(0, c0); c <= c1 && c < s.m; c++) if (s.ro[s.co[c]]) return true; return false; }, at = function (b: Raw) { return Array.isArray(b) && typeof b[0] === "number" ? hit1(b[1], b[1]) : [].concat(b || []).some(function (x: Raw) { x = boxOf(s, x); return hit1(x.c0, x.c1); }); };
    return Array.isArray(a.cols) ? a.cols.some(function (c) { return hit1(c, c); }) : a.k === "put" || a.k === "paste" ? at(a.at) : at(a.k === "fill" || a.k === "carry" || a.k === "lay" ? (Array.isArray(a.to) ? [a.to] : a.to) : a.box) || (a.k === "carry" && !a.copy && at(a.from));
  }
  function why(s: Sheet, a: Act): Raw {
    a = a || {}; if (a.apart && TAKESAPART[a.k]) s = asunder(s); if (s.lk) { var no = whyLooks(s, a); if (no) return no; } if (onWorked(s, a)) return SAY.worked; no = whyLies(s, a); if (no) return no;
    if (a.k === "delete") { var p = span(s, a); return (a.what !== "col" && runs(s) ? runs(s).many(p[0], p[1]) : p[1] - p[0] + 1) >= p[2] ? SAY.least : ""; }
    if ((a.k === "move" || a.k === "fill" || a.k === "lay") && (footed(s, a) || {}).a === null) return SAY.foot;
    if (a.k === "move") { var v = span(s, a), at = whole(a.at, 0, v[2]); return at >= v[0] && at <= v[1] + 1 ? "" : torn(s, a.what, v[0], v[1], at) ? SAY.merged : a.what !== "col" && apartBy(s, v[0], v[1]) ? SAY.left : ""; }
    if (a.k === "merge") return whyMerge(s, a);
    if (a.k === "colour") return fillOf(a.fill) === null ? SAY.colour : "";
    if (a.k === "border") return edgeNow(a) === undefined ? SAY.colour : "";
    if (a.k === "nf") return whyFormat(a);
    if (a.k === "hide") return whyHide(s, a);
    if (a.k === "tie") return app.whyTie(s, a); if (a.k === "untie") return app.tiesIn(s, a).length ? "" : SAY.untie; if (a.k === "fold") return app.whyFold(s, a);
    if (a.k === "sort" || a.k === "group") return whySort(s, a);
    if (a.k === "filter") return whyFilter(s, a);
    if (a.k === "dv") return a.rule && a.rule.k === "list" && a.rule.v && !a.rule.v.some(function (t: Raw) { return /\S/.test(String(t)); }) ? SAY.list : "";
    if (a.k === "fill") { var f = boxOf(s, a.from), t = a.to || {}, tall0 = +t.r1 > f.r1 || +t.r0 < f.r0; return fillsOver(s, f, tall0, tall0 ? Math.min(f.r0, +t.r0 || 0) : Math.min(f.c0, +t.c0 || 0), tall0 ? Math.max(f.r1, +t.r1 || 0) : Math.max(f.c1, +t.c1 || 0)) ? SAY.merged : ""; }
    if (a.k === "paste") return pastesUnder(s, a) ? SAY.under : "";
    if (a.k === "carry" && ACTS.carry) return app.whyCarry(s, a); if (a.k === "lay") return app.whyLay(s, a); if (a.k === "slide") return app.whySlide((footed(s, a) || { s: s }).s, a);
    if (TIDIES[a.k]) return app.whyTidy(s, a);
    return "";
  }
  // What the old script takes back by its name. `hit` and `AWAY` are given another value from outside: they are asked and set here, where they stand once.
  return {
    BAND: BAND, ANY: ANY, ANYS: ANYS, SRC: SRC, see: see, whole: whole, flat: flat, words: words, isFm: isFm, kinds: kinds, tally: tally, counts: counts,
    kept: kept, wears: wears, BARE: BARE, MOST: MOST, wornBy: wornBy, eff: eff, same: same, clad: clad, typed: typed, plain: plain, inches: inches,
    places: places, noughts: noughts, isSheet: isSheet, make: make, next: next, sheet: sheet, inOrder: inOrder, more: more, spelled: spelled, blank: blank,
    bandOf: bandOf, val: val, runsTo: runsTo, whereTo: whereTo, koOf: koOf, toKept: toKept, fmSeen: fmSeen, fmOf: fmOf, moved: moved, reread: reread,
    rows: rows, cols: cols, powered: powered, figuresOf: figuresOf, waysSaid: waysSaid, cell: cell, raw: raw, look: look, width: width, height: height,
    heightsOf: heightsOf, holds: holds, has: has, colId: colId, rich: rich, through: through, reach: reach, hiddenGo: hiddenGo, merges: merges, under: under,
    values: values, CALC: CALC, TWIN: TWIN, fillsOf: fillsOf, lies: lies, spill: spill, lying: lying, shown: shown, source: source, footOver: footOver,
    leftOut: leftOut, calc: calc, thrown: thrown, carry: carry, result: result, area: area, otherwise: otherwise, shows: shows, reaches: reaches,
    table: table, select: select, box: box, pIns: pIns, pDel: pDel, pMov: pMov, went: went, shifts: shifts, rowNow: rowNow, among: among, trOf: trOf,
    knit: knit, rowsDone: rowsDone, wider: wider, settled: settled, insert: insert, span: span, remove: remove, move: move, grown: grown, open: open,
    set: set, done: done, boxOf: boxOf, meets: meets, boxesOf: boxesOf, boxes0: boxes0, body: body, runs: runs, over: over, places1: places1,
    apartBy: apartBy, marked: marked, partOf: partOf, styleOf: styleOf, inside: inside, byTotal: byTotal, ruleAt: ruleAt, tall: tall, ordered: ordered,
    dyes: dyes, dyesIn: dyesIn, dyed: dyed, under1: under1, says1: says1, asunder: asunder, aparts: aparts, TAKESAPART: TAKESAPART, figured1: figured1,
    joins: joins, whySort: whySort, liesSaid: liesSaid, inOrder1: inOrder1, find: find, full: full, WORKS: WORKS, bandOfFacts: bandOfFacts, inBand: inBand,
    CUTS: CUTS, pieces: pieces, wordy: wordy, offer: offer, readAs: readAs, writes: writes, stood: stood, filterOf: filterOf, filterAs: filterAs, figd: figd,
    sparks: sparks, facts: facts, columns: columns, tells: tells, gsaid: gsaid, filed: filed, asFigures: asFigures, figured: figured, reads: reads,
    isUnder: isUnder, tone: tone, edges: edges, groups: groups, isGroup: isGroup, subtotal: subtotal, averages: averages, divides: divides,
    dividedIn: dividedIn, divSay: divSay, divAt: divAt, divTotals: divTotals, divHeld: divHeld, averaged: averaged, averagedIn: averagedIn, addedOf: addedOf,
    averagesOf: averagesOf, subcell: subcell, asks: asks, kept9: kept9, sorts: sorts, order: order, said: said, text: text, letters: letters, fit: fit,
    wide: wide, ACTS: ACTS, follow: follow, asOne: asOne, steps: steps, act: act, crosses: crosses, within: within, owner: owner, copied: copied,
    roomed: roomed, footRow: footRow, ADDNO: ADDNO, addText: addText, addSums: addSums, addAlone: addAlone, addsUp: addsUp, addsAlike: addsAlike,
    addsHeld: addsHeld, addsKnown: addsKnown, addsKept: addsKept, addsSaid: addsSaid, addsTo: addsTo, perNoted: perNoted, sumsUnits: sumsUnits,
    footTyped: footTyped, looks: looks, why: why,
    visits: function (): number { return seen; }, theirs: function (given: Loose): void { app = given; },
    get hit() { return hit; }, set hit(v) { hit = v; }, get AWAY() { return AWAY; }, set AWAY(fn) { AWAY = fn; },
  };
}
