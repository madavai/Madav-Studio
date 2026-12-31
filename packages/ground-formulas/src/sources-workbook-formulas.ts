// A workbook's formulas, come in alive: what the reader found beside a sheet's figures becomes what a data source keeps, each formula said anew for where its cells stand here, with the workbook round it,
// or left to the file's own figure with its reason; the same formulas said anew when rows are added under a sheet that stands; and the sentences that say what came in, what stayed and why.
// The words are the file's own figures: nothing is worked out as a file comes in. Values in, values out: no page, no store.
//   fm: { list: [[the sheet's row, its column, the formula's text or null, a shared formula's number?]] in the sheet's order (a shared formula's first cell holds its text, the others null: the same formula
//         so many rows and columns on), rows: [the sheet's row of the headings, then of each kept row], cols: [the sheet's column of each column here] }
// What stays with the source and the page is handed in once (`ask`) and asked each time, for some of it comes later or may be missing.
// A set remembers of which records it has asked whether their file may write its days in another language: a page makes one set.

type Loose = Record<string, any>;                                    // a kept record, a sheet, a file's formulas: as the reader and the store hold them
type Line = [row: number, column: number, formula: string, kept?: 1];      // a formula of a sheet; `kept`: the app does not work it out, the file's figure stands
export interface Came { typed: any[][] | null; sheet: Loose; said: Loose; reads: string[] }      // the table as words, its sheet with its formulas, how many came in and why some stay the file's, the tabs it reads
export interface Stood { fm: Line[]; ov: number[][]; fa: number[][]; by: Record<string, string>; same?: boolean }
export interface StoodAt {
  at: number[]; head: number; cols: number[]; n: number; m: number; own?: unknown;      // the sheet's row of each row of the table and of its headings, the sheet's column of each of its columns, and the sheet's size
  words(row: number, column: number): unknown; was(row: number, column: number): any; nf?(row: number, column: number): Loose | null | undefined;      // what a cell shows, what it answers, its form
}
export interface Engine {                                            // what may be missing on a page is looked for before it is asked, `come` too
  come(text: string, o: Loose): Loose; tongues?(sheets: Loose[]): Loose[]; ready?(now?: boolean): Promise<unknown>; dayNames?(formula: unknown): unknown;
  born(): unknown; later(text: string): unknown; shift(formula: string, rows: number, columns: number): string; fars(formula: string): any[][]; before(formula: string): unknown;
  moved(formula: string, rows: unknown, columns: unknown, lastRow: number, lastColumn: number): string; lex(formula: string): Loose[] | null | undefined; here(formula: string, now: string, at: number[]): string | null | undefined;
}
export interface SheetEngine { sheet(o: Loose): Loose; result(sheet: Loose, row: number, column: number): any; trial(sheet: Loose, formula: string, row: number, column: number, form: unknown): any }
export interface WorkbookAsk {
  formula(): Engine | null; cells(): SheetEngine | null;             // the formula engine and the sheet, where the page has them
  numSay(v: number): string; tnum(words: unknown): unknown; tdate(words: unknown): Loose | null | undefined;      // a figure in words, words read as a figure, as a day
  sheets(name: unknown, file: unknown, map: unknown): Promise<Loose[]>;      // the reader of a workbook
  words(d: Loose): any[][]; saidAt(d: Loose, key: string): number; shapeOf(d: Loose): string; edited(d: Loose): unknown;
}

export function workbookFormulas(ask: WorkbookAsk) {
  function holds(o: unknown, k: string): boolean { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function sheets(name: unknown, file: unknown, map: unknown): Promise<Loose[]> {
    return ask.sheets(name, file, map).then(function (all: Loose[]): Loose[] | Promise<Loose[]> {
      // formulas that ask a later function are read once those functions' rules are there, so each comes in as it will stay; where they do not come the file is refused in words
      var F = ask.formula()!; return F && F.ready && !F.born() && all.some(function (o) { var fm = o.notes && o.notes.fm; return !!fm && F.later(JSON.stringify(fm.list)); }) ? F.ready!(true).then(function () { return all; }) : all;
    }).then(function (all) {
      var F = ask.formula()!, l: Loose[] = all.filter(function (o) { return o.notes && o.notes.grid; }); if (!F || !F.tongues) return all;
      var by: Record<string, Loose> = {}, names: unknown[] = l.map(function (o, i) { by[String(o.sheet).toLowerCase()] = { id: "sheet" + i }; return o.sheet; });      // each with the workbook round it, as its formulas are read below
      F.tongues(l.map(function (o, i) { var g = o.notes.grid; return { list: o.notes.fm ? o.notes.fm.list : [], rows: g.rows, at: g.at, n: g.n, m: g.m, id: "sheet" + i, round: round({ id: "sheet" + i, sheet: o.sheet, book: o.notes.book }, by, names, {}) }; })).forEach(function (x, i) { var t = l[i]!.notes; t.tg = x; if (t.fm) t.fm.tg = x; }); return all;
    });
  }
  // `fm.tg` { id, still } (the engine’s tongues): the language the workbook writes its months and days in, found as the file was read; names of one the app does not know stay the file's (the reason "tongue")
  function tongued(sheet: Loose, tg: Loose | null | undefined): Loose { if (tg && tg.id && tg.id !== "en" && tg.id !== "?") sheet.tg = tg.id; return sheet; }      // the sheet keeps it (`tg`), so TEXT answers in it wherever the sheet is worked out
  // `whole` the sheet as the reader hands it ({ rows: its words, at: the sheet's row of each, n, m }). It stands as it is, every cell at its own address, so nothing is said anew: a formula
  // reads what it read there (a cell over the headings, a total row, an empty row), and its place is the sheet's own. A cell's words are read from it here, by that address: no caller hands them, so none leaves them out
  // `bk` the workbook round the sheet, as the engine’s come asks it ({ name, table, sheet, run }, made by `formulasAll`); the result then says what the sheet reads of other tabs (`reads`: their ids)
  function formulas(d: Loose, fm: Loose | null | undefined, whole?: Loose | null, bk?: Loose | null): Came | null {
    var F = ask.formula()!; if (!F || !F.come || !d || !fm || !Array.isArray(fm.list) || !fm.list.length || !Array.isArray(fm.rows) || !Array.isArray(fm.cols)) return null;
    var tg = fm.tg || (whole && F.tongues ? F.tongues([Object.assign({ list: fm.list }, whole)])[0] : { id: "en" }), rowAt = new Map<unknown, number>(), colAt = new Map<unknown, number>(), first: Loose = {}, out: any[] = [], kept = 0, why: Record<string, number> = {}, by: Record<string, string> = {}, mon: number = d.cols.indexOf("month"), reads: string[] = [];
    if (!whole) fm.rows.forEach(function (r: unknown, i: number) { rowAt.set(r, i); }); fm.cols.forEach(function (c: unknown, j: number) { colAt.set(c, j); });
    // `own(c)`: which of the table's columns stands in the place `c` (the sheet's own column where the sheet stands whole), -1 for none
    var own: (c: number) => number = whole ? function (c) { return colAt.has(c) ? colAt.get(c)! : -1; } : function (c) { return c; }, day = function (c: number) { return !!days[own(c)]; };
    var o: Loose = whole ? { row: function (r: number) { return r >= 0 && r < whole.n ? r : -1; }, col: function (c: number) { return c >= 0 && c < whole.m ? c : -1; }, days: day } : { row: function (r: number) { return rowAt.has(r) ? rowAt.get(r) : -1; }, col: function (c: number) { return colAt.has(c) ? colAt.get(c) : -1; }, days: day };
    // the columns that show months where the file holds days (the month's own, and a grouping whose every name is a month or a day): a formula
    // that stands in one or reads one keeps the file's figure, until the day itself is kept (else 18 Apr is written 46112); a column that keeps its days (`d.said`) is read as they are
    var days: Record<number, number> = {}; if (mon >= 0 && ask.saidAt(d, "month") < 0) days[mon] = 1; d.cols.forEach(function (k: string, j: number) { if (ask.saidAt(d, k) >= 0) return; var n = (d.dims || {})[k]; if (Array.isArray(n) && n.length && n.every(function (w: unknown) { return w == null || w === "Not given" || /^\d{4}-\d{2}(-\d{2})?$/.test(String(w)); }) && n.some(function (w: unknown) { return /^\d{4}-\d{2}/.test(String(w)); })) days[j] = 1; });
    var typed: any[][] | null = whole ? null : ask.words(d), line: Map<unknown, any> | null = whole ? new Map(whole.at.map(function (r: unknown, i: number) { return [r, whole.rows[i]]; })) : null; o.text = function (r: number, c: number) { var w = whole ? line!.get(r) : typed![r]; return (w && w[c]) || ""; }; if (bk && whole) { o.name = bk.name; o.table = bk.table; o.sheet = bk.sheet; o.run = bk.run; o.all = bk.all; o.named = bk.named; }
    o.stands = !!whole || (fm.rows.every(function (r: unknown, i: number) { return r === i; }) && fm.cols.every(function (c: unknown, i: number) { return c === i; })); o.asks = [];      // whether every cell stands here at its own address of the file, and the tabs a formula names by words
    var take = function (q: any) {
      if (!Array.isArray(q)) return; var t = q[2], si = q[3], m;
      if (si != null) { if (typeof t === "string") first[si] = { r: q[0], c: q[1], t: t }; else { m = first[si]; t = m ? F.shift("=" + m.t.replace(/^=/, ""), q[0] - m.r, q[1] - m.c) : null; } }
      var r = o.row(q[0]), c = o.col(q[1]); if (r < (whole ? 0 : 1) || c < 0 || typeof t !== "string" || !t) return;      // a cell the table does not hold (a total under it, a title over it): none of its formulas
      o.at = [q[0], q[1], r, c]; o.names = false; o.asks = []; var big = Array.isArray(q[4]) ? q[4] : null; o.arr = q[4] ? 1 : 0; var x: Loose = q[4] === 1 || q[4] === true ? { fm: ("=" + t.replace(/^=/, "")).slice(0, 2000), ff: 1, why: "array" } : F.come(t, o); if (!x.ff && day(c)) x = { fm: x.fm, ff: 1, why: "day" };
      if (!x.ff && F.later(x.fm) && Math.abs(Number(o.text(r, c))) > 1e15) x = { fm: x.fm, ff: 1, why: "big" };      // an answer beyond what a cell here holds to its last digit (FACT(20)): the file's figure stays, with its reason, as before the function was known
      if (!x.ff && o.names && (tg.id === "?" || (tg.still || []).indexOf(q[1]) >= 0)) x = { fm: x.fm, ff: 1, why: tg.why || "tongue" };
      if ((q[4] === 2 || big) && !x.ff && x.fm.indexOf("'#") >= 0) x = { fm: ("=" + t.replace(/^=/, "")).slice(0, 2000), ff: 1, why: "array1" };      // an array formula of one cell that reads another sheet kept the file's figure before it could be read, and keeps it: the engine works no array out over another sheet's cells      // an array over several cells is worked out by the file alone      // the month's column shows months: a day worked out there waits for the day itself to be kept
      if (x.ff) { kept++; why[x.why] = (why[x.why] || 0) + 1; var k = d.cols[own(c)]; if (k && !/^(fn|name|sheet):|^sheet$/.test(x.why) && !by[k]) by[k] = x.why; }      // `by`: a column's reason where the formula's own words do not say it
      else if (x.fm.indexOf("'#") >= 0) F.fars(x.fm).forEach(function (q) { if (reads.indexOf(q[0]) < 0) reads.push(q[0]); });      // the tabs it reads
      if (!x.ff) o.asks.forEach(function (id: string) { if (reads.indexOf(id) < 0) reads.push(id); });
      if (x.ff && q[5] && typed && typed[r] && !typed[r][c]) typed[r][c] = String(q[5]);      // the file's own error is its answer, not an empty cell
      out.push(x.ff ? [r, c, x.fm, 1] : [r, c, x.fm]); if (x.ff) return; if (q[4] && F.before(x.fm)) fa.push([r, c]);
      // one that fills several cells: they stand together here too, none of the table left out between them
      if (big) { var in1 = r + big[0] <= (whole ? whole.n : typed!.length) && c + big[1] <= Math.max(whole ? whole.m : 0, d.cols.length); for (var i1 = 1; in1 && i1 < big[0]; i1++) in1 = o.row(q[0] + i1) === r + i1; for (i1 = 1; in1 && i1 < big[1]; i1++) in1 = o.col(q[1] + i1) === c + i1; (in1 ? ov : lone).push([r, c, big[0], big[1]]); }
    }, fa: number[][] = [], ov: number[][] = [], lone: number[][] = [];
    fm.list.forEach(take);
    if (!out.length) return null;
    // an answer of several cells is the app's own only where it has the very size it has in its file; else the file's figures stay, every one of them
    if (ov.length || lone.length) {
      var X = ask.cells(), sh1 = X && X.sheet ? X.sheet(tongued(Object.assign({ v: 2, plain: 1, own: "~" }, whole ? { rows: whole.rows, at: whole.at, n: whole.n, m: whole.m } : { rows: typed }, { fm: out, fa: fa, ov: ov }), tg)) : null;
      lone = lone.concat(ov.filter(function (q) { var x = sh1 ? X!.result(sh1, q[0], q[1]) : null; return !x || !x.box || x.box[0] !== q[2] || x.box[1] !== q[3]; })); ov = ov.filter(function (q) { return lone.indexOf(q) < 0; });
      lone.forEach(function (q) { fa = fa.filter(function (y) { return y[0] !== q[0] || y[1] !== q[1]; }); out.forEach(function (y) { if (y[0] === q[0] && y[1] === q[1] && !y[3]) { y[3] = 1; kept++; why.array = (why.array || 0) + 1; var k = d.cols[own(q[1]!)]; if (k && !by[k]) by[k] = "array"; } }); });
    }
    out.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var said: Loose = { n: out.length, kept: kept, why: why, at: 1, tg: tg.id }; if (Object.keys(by).length) said.by = by;
    return { typed: typed, sheet: tongued(Object.assign({ v: 2, fm: out }, ov.length ? { ov: ov.sort(function (a, b) { return a[0]! - b[0]! || a[1]! - b[1]!; }) } : null, fa.length ? { fa: fa } : null), tg), said: said, reads: reads };
  }
  // the formulas of a sheet that stands, said anew for the table that rows are added to: that table has its headings in row 1 and its rows one under another, where the sheet may have a title over them, an
  // empty row among them or a total under them. `L`: { at: the sheet's row of each row of the table, head: of its headings, cols: the sheet's column of each of its columns, n, m, words(r, c): what a cell shows, nf(r, c) }.
  // `was(r, c)`: what a cell of it answers, as the sheet’s result has it.
  // A formula goes to the row its line now has and lives on only where it answers there, over the figures that stood, what it answered (`sameSaid`); one that reads a cell the table does not hold, or answers another figure,
  // keeps the figure it had, with why ("cell"). -> { fm, ov, fa, by: { a column's place: "cell" }, same } , `same` where every row and column stands where it stood, so nothing is said anew
  // whether two answers are one: figures by what they are, never by the words they are drawn with (12% is 0.12 under every form; a day and an hour their number), to the last digit a figure is worked out to, words by their
  // letters, an error by its sign. `x` the answer that stood, `y` the new one, each { v, t }: a day or an hour whose words cannot say its figure whole is the same within those words' own last digit, and only then. `nf`: the
  // form the cell had (under Text a figure is its words)
  function sameSaid(x: any, y: any, nf: Loose | null | undefined): boolean {
    var one = function (q: any) { var v = q ? q.v : null; return v === null || v === undefined ? "" : typeof v === "object" ? (v.e ? v.e : v.w !== undefined ? v.w : v) : typeof v === "number" && nf && nf.k === "text" ? ask.numSay(v) : v; }, a = one(x), b = one(y), d: number, w: Loose | null | undefined; if (a === b) return true;
    if (typeof a !== "number" || typeof b !== "number") return false; d = Math.abs(a - b); if (d <= 1e-12 * (a && b ? Math.max(Math.abs(a), Math.abs(b)) : 1)) return true;
    if (x.t !== y.t || ask.tnum(x.t)) return false; w = ask.tdate(x.t); return !!w && Math.abs(w.v - a) > 1e-12 * Math.abs(a);
  }
  function stoodFm(k: Loose, L: StoodAt): Stood {
    var F = ask.formula()!, X = ask.cells()!, l: any = Array.isArray(k.fm) ? k.fm : [], ov: number[][] = k.ov || [], fa: number[][] = k.fa || [], n = L.at.length, R = new Map<number, number>(), C = new Map<number, number>(), i: number, plain: string[][] | undefined, s: Loose | undefined, out: Stood = { fm: [], ov: [], fa: [], by: {} }, dead: Record<string, number> = {}, doubt: any[] = [], live: Loose, is = function (q: any) { return q[0] + "," + q[1]; };
    if (!L.head && L.n <= n + 1 && L.at.every(function (r, j) { return r === j + 1; }) && L.cols.every(function (c, j) { return c === j; })) return { fm: l, ov: ov, fa: fa, by: {}, same: true };
    R.set(L.head, 0); L.at.forEach(function (r, j) { R.set(r, j + 1); }); L.cols.forEach(function (c, j) { if (c >= 0) C.set(c, j); });
    // where the lines of the sheet went, in runs as the engine’s moved takes them; what lies past its end goes on lying past the end
    var runs = function (M: Map<number, number>, end: number, far: number, to: number | null) { var o: any = []; for (i = 0; i < end; i++) { var b = M.has(i) ? M.get(i)! - i : null, e = o[o.length - 1]; if (e && e[2] === b) e[1] = i; else o.push([i, i, b]); } o.push([end, far, to]); o.still = 1; return o; }, up = function (M: Map<number, number>) { var a = -1; return Array.from(M.keys()).sort(function (x, y) { return x - y; }).every(function (x) { var y = M.get(x)!, ok = y > a; a = y; return ok; }); };
    var PR = runs(R, L.n, 9999999, n + 1 - L.n), PC = runs(C, L.m, 99999, null); if (!up(R) || !up(C)) return out;
    var word = function (r: number, c: number) { var a = r ? L.at[r - 1]! : L.head, b = L.cols[c]!; return b < 0 ? "" : String(L.words(a, b)); }, had = function (r: number, c: number) { return L.was(L.at[r - 1]!, L.cols[c]!); }, form = function (q: any) { return L.nf ? L.nf(q[0], q[1]) : null; };
    var big: Record<string, number[]> = {}; ov.forEach(function (q) { big[is(q)] = q; });
    l.forEach(function (q: any) {
      var r = R.get(q[0]), c = C.get(q[1]), t: string, x: string | null, b: any; if (!r || c === undefined) return; if (q[3]) { out.fm.push([r, c, q[2], 1]); return; }      // (a title's, a total's: none of the table)
      t = F.moved(q[2], PR, PC, 10000000, 100000); x = t.split("#REF!").length > q[2].split("#REF!").length ? null : t; b = big[is(q)];
      if (x && b) { for (i = 1; i < b[2]; i++) if (R.get(q[0] + i) !== r + i) x = null; for (i = 1; i < b[3]; i++) if (C.get(q[1] + i) !== c + i) x = null; }
      if (x && !/\bRAND(BETWEEN|ARRAY)?\(/i.test(x) && !(F.lex(x) || []).some(function (t) { return t.k === "ref" && t.all === "col"; })) {      // (a whole column named, =SUM(B:B): it is to follow its column, whatever comes under it)
        if (!s) { plain = []; for (i = 0; i <= n; i++) plain.push(L.cols.map(function (z, j) { return word(i, j); })); s = X.sheet({ rows: plain, plain: 1, own: L.own, tg: k.tg }); }
        var says = function (t: string) { var z0, y = X.trial(s!, t, r!, c!, form(q)); z0 = had(r!, c!); return !!y && (!!y.aw || !!(z0 && z0.aw) || sameSaid(z0, y, form(q))); };      // (`aw`: what it reads is not read yet)
        if (!says(x)) { if (/\b(ROW|COLUMN)\(/i.test(x) && (b = F.here(q[2], x, [q[0], q[1], r, c])) && says(b)) x = b; else doubt.push([r, c, q]); }      // (one that asks which row it stands in, a number for each line, goes on counting as it did)
      }
      if (x) out.fm.push([r, c, x]); else { out.fm.push([r, c, q[2], 1]); out.by[c] = "cell"; dead[is(q)] = 1; }
    });
    // one that says another figure over the figures as they are written is asked once more over the formulas themselves, all of them alive, so that no last digit decides; still another one, it keeps the figure it had
    if (doubt.length) { live = X.sheet({ v: 2, rows: plain, plain: 1, own: L.own, tg: k.tg, fm: out.fm }); doubt = doubt.filter(function (y) { return !sameSaid(had(y[0], y[1]), X.result(live, y[0], y[1]), form(y[2])); }); l = {}; doubt.forEach(function (y) { l[is(y)] = y[2]; }); out.fm = out.fm.map(function (y) { var q = l[is(y)]; if (!q) return y; out.by[y[1]] = "cell"; dead[is(q)] = 1; return [y[0], y[1], q[2], 1]; }); }
    ov.forEach(function (q) { if (!dead[is(q)] && R.get(q[0]!) && C.has(q[1]!)) out.ov.push([R.get(q[0]!)!, C.get(q[1]!)!, q[2]!, q[3]!]); }); fa.forEach(function (q) { if (!dead[is(q)] && R.get(q[0]!) && C.has(q[1]!)) out.fa.push([R.get(q[0]!)!, C.get(q[1]!)!]); }); return out;
  }
  // the workbook round a sheet, as the engine’s come asks it: `me` { id, sheet, book }, `by` the sheets there are by their names, `names` theirs in order where the book does not say, `no` the circles found.
  // Asked for the formulas as they come in and for the language the workbook writes in, so both read a formula alike
  function round(me: Loose, by: Record<string, Loose>, names: unknown[], no: Record<string, Record<string, number>>): Loose {
    var low = function (t: unknown) { return String(t == null ? "" : t).toLowerCase(); }, B = me.book || {}, T: Loose[] = (B.tables || []), order: unknown[] = B.sheets || names;
    return { all: order.every(function (n) { return !!by[low(n)]; }), named: !!B.names && Object.keys(B.names).length > 0, name: function (w: string) { var n = B.names; return n && holds(n, w) ? n[w] : null; },
      table: function (w: string, at: number[] | null | undefined) { return (w ? T.filter(function (t) { return String(t.name).toUpperCase() === w; })[0] : T.filter(function (t) { return low(t.sheet) === low(me.sheet) && !!at && at[0]! >= t.r0 && at[0]! <= t.r1 && at[1]! >= t.c0 && at[1]! < t.c0 + t.cols.length; })[0]) || null; },      // ("": the table the formula stands in)
      sheet: function (n: unknown) { if (low(n) === low(me.sheet)) return { own: true }; var t = by[low(n)]; if (!t) return null; return (no[me.id] || {})[t.id] ? { circle: true } : { id: t.id, mark: ask.shapeOf(t.d) }; },
      run: function (a: unknown, b: unknown) { var L = order.map(low), i = L.indexOf(low(a)), j = L.indexOf(low(b)); return i < 0 || j < 0 ? null : order.slice(Math.min(i, j), Math.max(i, j) + 1); } };
  }
  // Every sheet of a workbook at once: each sheet's formulas are read with the workbook round it, so a cell of another sheet is that sheet's tab's cell ('#id'!B2), a name is what it stands
  // for and a table's column the cells it names (the engine’s come). Only a sheet that stands as it does in its file is read by its addresses. Tabs that read each
  // other in a circle: in the workbook's order, the tab that would close the circle keeps the file's figures for what it reads of that tab ("circle").
  //   tabs: [{ id, sheet: its name in the file, d: its record, fm: the reader's `notes.fm` | null, whole: its grid as the reader hands it { rows, at, n, m } | null (it stands as it is), book: the reader's
  //            `notes.book` { names, tables, sheets } | null }] in the workbook's order
  //   -> a tab: null | what `formulas` gives, `reads` the ids of the tabs it reads
  function formulasAll(tabs: (Loose | null)[]): (Came | null)[] {
    var by: Record<string, Loose> = {}, no: Record<string, Record<string, number>> = {}, live: Record<string, string[]> = {}, got: (Came | null)[] = [], names: unknown[] = tabs.map(function (t) { return t!.sheet; });
    tabs.forEach(function (t) { if (t && t.d && t.whole && t.id) by[String(t.sheet == null ? "" : t.sheet).toLowerCase()] = t; });
    var reach = function (a: string, b: string, seen: Record<string, number>): boolean { if (a === b) return true; if (seen[a]) return false; seen[a] = 1; return (live[a] || []).some(function (x) { return reach(x, b, seen); }); };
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
  function formulasWhy(x: Loose | null | undefined): string {
    var W = (x && x.why) || {}, of = function (re: RegExp) { return Object.keys(W).filter(function (k) { return re.test(k); }).map(function (k) { return k.replace(re, ""); }).sort(); }, few = function (l: string[]) { return l.slice(0, 12).join(", ") + (l.length > 12 ? " and " + (l.length - 12) + " more" : ""); };
    var fn = of(/^fn:/), sh = of(/^sheet:/), out: string[] = [];
    if (fn.length) out.push("Not known here: " + few(fn) + "."); if (sh.length) out.push("Not read, no tab here: " + few(sh) + "."); if (W.sheet) out.push("Another file is not read.");
    if (W.circle) out.push("Sheets that read each other in a circle keep the file's figures."); if (x && x.other) out.unshift(formulasOther(x.other));
    return out.join(" ");
  }
  // whether a source's rows may be numbered otherwise than in its file: brought in before ROW and COLUMN were said anew for where a table stands (`at` of what came in), and one of its formulas asks
  function rowsOld(d: any): boolean { var f = d && d.source && d.source.fm, l = d && d.sheet && d.sheet.fm; return !!f && !f.at && !d.source.whole && Array.isArray(l) && l.some(function (q: any) { return !q[3] && /(^|[^A-Z0-9_.])(ROW|COLUMN)\s*\(/i.test(q[2]); }); }
  // whether a workbook brought in before its language was asked for may write its months and days otherwise than its file: one of its formulas writes such a name. Not while its words are
  // still the file's own and English (`edits`: no cell changed since). Asked once a record
  var OLDS = new WeakMap<Loose, boolean>(), WRITES: Record<string, string> = { fr: "This file writes its months and days in French.", es: "This file writes its months and days in Spanish.", de: "This file writes its months and days in German.", en: "This file writes its months and days in English.", "?": "This file writes its months and days in a language the app does not know." };
  // a newer file whose workbook writes its months and days in another language than the one before: the sentence that says so, "" where it does not (or the one before was never asked)
  function tongueSaid(old: Loose | null | undefined, d: Loose | null | undefined): string {
    var a = old && old.source && old.source.fm && old.source.fm.tg, b = d && d.source && d.source.fm && d.source.fm.tg, F = ask.formula()!, l = d && d.sheet && d.sheet.fm; if (!a || !b || a.slice(0, 2) === b.slice(0, 2)) return "";
    return b === "en" && !(F && F.dayNames && Array.isArray(l) && l.some(function (q: any) { return F.dayNames!(q[2]); })) ? "" : WRITES[b.slice(0, 2)] || "";
  }
  function namesOld(d: any): boolean {
    var f = d && d.source && d.source.fm, k = d && d.sheet, F = ask.formula()!, x: boolean; if (!f || f.tg || !d.source.whole || !k || !Array.isArray(k.fm) || !Array.isArray(d.typed) || !F || !F.tongues) return false; if (OLDS.has(d)) return OLDS.get(d)!;
    x = k.fm.some(function (q: any) { return !q[3] && F.dayNames!(q[2]); }); if (x && !ask.edited(d)) x = F.tongues!([{ list: k.fm.filter(function (q: any) { return !q[3]; }), rows: d.typed, at: Array.isArray(k.at) ? k.at : d.typed.map(function (r: unknown, i: number) { return i; }), n: k.n || d.typed.length, m: d.typed.reduce(function (a: number, r: unknown[]) { return Math.max(a, r.length); }, 1) }])[0]!.id !== "en";
    OLDS.set(d, x); return x;
  }
  // a workbook with macros comes in as any workbook its cells are read and nothing else of it, and one line says so ("" for any other file)
  function macros(name: unknown): string { return /\.xlsm$/i.test(String(name || "")) ? "Its macros did not come along." : ""; }
  function formulasSaid(x: Loose | null | undefined): string {
    var n = x ? Math.floor(+x.n || 0) : 0, k = x ? Math.floor(+x.kept || 0) : 0; if (n < 1) return "";
    return (n === 1 ? "1 formula came in" : n.toLocaleString("en-US") + " formulas came in") + (k ? "; " + (k === n && n === 1 ? "it keeps" : k === 1 ? "1 keeps" : k.toLocaleString("en-US") + " keep") + " the file's figure." : ".");
  }
  // how many of a file's formulas answer otherwise here than the file says the app's own figure stands, and it is said. `of`: whose they are, as a place names it; "" where every one is the file's
  function formulasOther(n: any, of?: unknown): string { n = Math.floor(+n || 0); return n < 1 ? "" : (n === 1 ? "1 figure" : n.toLocaleString("en-US") + " figures") + (of ? " of " + of : "") + (n === 1 ? " differs" : " differ") + " from the file: the app\u2019s own " + (n === 1 ? "stands" : "stand") + ", in the cells, the totals and the charts."; }
  return { sheets: sheets, tongued: tongued, formulas: formulas, stoodFm: stoodFm, formulasAll: formulasAll, formulasWhy: formulasWhy, rowsOld: rowsOld, tongueSaid: tongueSaid, namesOld: namesOld, macros: macros, formulasSaid: formulasSaid, formulasOther: formulasOther };
}
