// A file's bytes read into tables of cells, as the file holds them: text of any encoding with any delimiter, a web page's tables, a list in JSON, and a workbook sheet by
// sheet with its number formats, merged cells, hidden rows, names, formulas and what its cells wear. What a cell says is asked of the figures (`ingest-figures.ts`), which row
// holds the names of the tables (`ingest-tables.ts`). One closed function, made once by `fileReader` (`ingest.ts`).
// It remembers what it worked out of a cell's words (`fact`) for as long as one file is read (`forgetCells`), and counts it (`RULED`).
export type Raw = any;                              // a value as a file has it, or a record of the app: only the rule that reads it knows which
export type Loose = Record<string, any>;            // a record by its fields

// Rules of the two other files, which are made after this one: asked when a file is read, never before.
export interface AskedLater {
  currencyOf(h: Raw): string | null;                // the currency a heading or a cell names
  wideOf(r: Raw[]): number;                         // how many cells of a line hold something, counted to the last one
  wordAt(r: Raw[], c: number): boolean;
  figCols(rows: Raw[], W: number, sep?: Raw, words?: Raw): number[];
  sizeOf(ref: string): Raw;                         // how many rows and columns a reference takes
  signOf(code: string): string;
  linesOf(name: string, rows: Raw, count: Raw, head: Raw, of1?: Raw): Raw;
}

export function fileCells(later: AskedLater) {
  // Python's round(): to the nearest, and an exact half goes to the even neighbour. Number.toFixed takes the larger
  // neighbour on an exact half, so those are found from the number's exact decimal expansion and settled here.
  function entire(x: number) { return x === Math.floor(x) ? x : +x.toPrecision(15); }      // a figure as a file has it: its fifteen digits, never cut
  function round(x: number, d: number) {
    if (!isFinite(x)) return x;
    var neg = x < 0, a = Math.abs(x), long = a.toFixed(d + 60), cut = long.length - 60, rest = long.slice(cut);
    var out;
    if (/^50*$/.test(rest)) {                                        // exactly half way
      var head = long.slice(0, cut).replace(".", ""), last = +head.charAt(head.length - 1), n = Number(long.slice(0, cut));
      out = last % 2 === 0 ? n : Number((n + Math.pow(10, -d)).toFixed(d));
    } else out = Number(a.toFixed(d));
    return neg ? -out : out;
  }
  // ================================================================ reading a table out of any file
  // The same rules as engine/ingest/table.py, function by function: what is accepted is listed there. Characters are
  // named one by one (no \s, no \d) because the two languages do not agree on what those mean.
  // A text that holds none of what is cleaned out of it is itself: one look says so, and the four passes are made only where there is something to clean
  var DIRTY = /[\ufeff\u200b\u00a0\u202f\u2007\u2009\r]|^[ \t\n]|[ \t\n]$/;
  function clean(s: Raw) { return DIRTY.test(s) ? s.replace(/[\ufeff\u200b]/g, "").replace(/[\u00a0\u202f\u2007\u2009]/g, " ").replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, "").replace(/\r\n?/g, "\n") : s; }      // a new line in it is one mark
  // ---- a cell's rules are worked out once a text. The reader asks the same cell what it is many times over (is it a figure, with which decimal sign, a unit, a
  // size, a month: for what its column is, again for the column's form, again for its row); each of these rules answers by the text alone, so its answer is kept with the text while a file is
  // read and given again. `fact(s)`: the one record of a text, its answers on it as they are first worked out (`undefined`: not yet). A text with no digit in it is no figure, has no unit, no
  // size and no month, whatever else it says: every such text has the one record that says so (`FACT_WORDS`), and none of its own; one with no letter in it has no unit and no size (both are
  // letters after the digits), said as its record is made. The record of the text asked last is at hand at once; a
  // column asked from its top several times over finds each record by its cell's place (`factRun`, `RUN`); the others stand in a table of two places a mark of the text (the
  // newer takes the older's place, so the table never grows past `FACT_MOST` and a file of any size is read with the same room; a text that lost its place is worked out again, to the same
  // answer). An answer that is a list is the very list again: nobody changes one. `forgetCells()` lets them all go as a reading ends, so nothing of a file stays behind.
  // `ingest.ruled()`: how often a rule was worked out, how often one was asked and how many places were looked at for it, counted for the budgets (tools/perf/budget.js)
  var FACT_K: Raw = null, FACT_R: Raw = null, FACT_N = 0, FACT_IN = 0, FACT_MOST = 262144, FACT_LAST: Raw = null, FACT_REC: Raw = null, RUN: Raw = null, RUN_R: Raw = null, RUN_AT = 0, RULED = { worked: 0, asked: 0, looked: 0 };
  var FACT_WORDS = { pa: null, ne: null, nu: null, un: "", sz: null, md: null, mm: null, st: null }, DIGIT = /[0-9]/, LETTER = /[A-Za-z\u00c0-\u024f]/;
  function factRoom(n: number) { FACT_N = n; FACT_K = new Array(n * 2); FACT_R = new Array(n * 2); FACT_IN = 0; }
  // a column's cells in hand (`colKind`: it asks them from the top several times over): the record of each stands beside it by its place, so one asked in its turn is found without a look in the table.
  // Its texts alone, one that repeats at once written once (figures are never asked, a repeat is the text asked last): the next text stands at the next place, and none is ever walked for
  // (a word again after 47,000 figures sent the place back to the top, and every code after it walked those figures anew). `RULED.looked`: how many places were looked at (tools/perf/shapes.js)
  function factRun(vals: Raw[] | null) { var i, v: Raw, last; RUN = vals ? [] : null; if (vals) for (i = 0; i < vals.length; i++) { v = vals[i]; if (typeof v === "string" && v !== last) { RUN.push(v); last = v; } } RUN_R = vals ? new Array(RUN.length) : null; RUN_AT = 0; }
  function fact(s: string) {
    RULED.asked++; if (s === FACT_LAST) return FACT_REC;
    var r, i;
    if (RUN) {
      i = RUN_AT; RULED.looked++;
      if (RUN[i] !== s) { RULED.looked += 3; i = RUN[0] === s ? 0 : i > 0 && RUN[i - 1] === s ? i - 1 : RUN[i + 1] === s ? i + 1 : -1; }      // the column again from its top, the one just asked, or one that was not asked passed over; none of them: the table says
      if (i >= 0) { r = RUN_R[i]; if (r === undefined) r = RUN_R[i] = factOf(s); RUN_AT = i + 1; FACT_LAST = s; FACT_REC = r; return r; }
    }
    r = factOf(s); FACT_LAST = s; FACT_REC = r; return r;
  }
  function factOf(s: string) {
    if (!DIGIT.test(s)) return FACT_WORDS;
    if (!FACT_K) factRoom(4096); else if (FACT_IN > FACT_N && FACT_N < FACT_MOST) factRoom(FACT_N * 8);      // more texts than places: a larger table, begun anew
    var h = 2166136261 ^ s.length, n = s.length, i, a, r: Raw;
    if (n <= 40) for (i = 0; i < n; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); else { for (i = 0; i < 24; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); for (i = n - 16; i < n; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); }
    a = ((h ^ (h >>> 15)) & (FACT_N - 1)) * 2;
    if (FACT_K[a] === s) return FACT_R[a];
    if (FACT_K[a + 1] === s) { r = FACT_R[a + 1]; FACT_K[a + 1] = FACT_K[a]; FACT_R[a + 1] = FACT_R[a]; FACT_K[a] = s; FACT_R[a] = r; return r; }
    r = { pa: undefined, ne: undefined, nu: undefined, un: undefined, sz: undefined, md: undefined, mm: undefined, st: undefined };
    if (!LETTER.test(s)) { r.un = ""; r.sz = null; }
    FACT_K[a + 1] = FACT_K[a]; FACT_R[a + 1] = FACT_R[a]; FACT_K[a] = s; FACT_R[a] = r; FACT_IN++; return r;
  }
  function forgetCells() { FACT_K = FACT_R = FACT_LAST = FACT_REC = RUN = RUN_R = null; FACT_N = FACT_IN = RUN_AT = 0; }
  var EMPTY = ["", "null", "none", "n/a", "nan", "-", "#n/a", "#null!", "#div/0!", "#value!", "#ref!", "#name?", "#num!", "#getting_data", "#spill!", "#calc!", "#error!", "#cycle!"];      // nothing to group by or to add up; what such a cell says stays in the sheet (`saysIn`)
  // what says nothing, by its length and its first letter: taken from the list, so a word added there is looked up too
  var EMPTY_LEN = 0, EMPTY_AT: Raw[] = []; EMPTY.forEach(function (w) { EMPTY_LEN = Math.max(EMPTY_LEN, w.length); if (w) EMPTY_AT[w.charCodeAt(0)] = EMPTY_AT[w.toUpperCase().charCodeAt(0)] = 1; });
  function isNum(v: Raw) { return typeof v === "number"; }
  function saysIn(v: Raw) { return typeof v === "string" ? clean(v) : v == null ? "" : text(v) || ""; }      // what a cell says, "-", "N/A" and an error too
  function text(v: Raw) {                                                 // a cell as text, or null when it holds nothing
    if (v == null) return null;
    if (v === true || v === false) return v ? "TRUE" : "FALSE";
    if (isNum(v)) return isFinite(v) ? String(v) : null;
    if (typeof v !== "string") return null;
    var s = clean(v), c;
    if (s.length > EMPTY_LEN) return s; c = s.charCodeAt(0); if (c === c && !EMPTY_AT[c]) return s;      // longer than any word that says nothing, or begun as none of them is: it is not looked up
    return EMPTY.indexOf(s.toLowerCase()) >= 0 ? null : s;
  }
  function decode(b: Uint8Array) {                                               // UTF-8, UTF-16 (with or without its mark) or, failing those, Windows-1252
    if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) return new TextDecoder("utf-8").decode(b.subarray(3));
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b.subarray(2));
    if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b.subarray(2));
    var n = Math.min(b.length, 2000), odd = 0, even = 0, i;
    if (n >= 4) {
      for (i = 0; i < n; i++) if (b[i] === 0) { if (i % 2) odd++; else even++; }
      if (odd * 10 > n * 3 && even * 10 < n) return new TextDecoder("utf-16le").decode(b);
      if (even * 10 > n * 3 && odd * 10 < n) return new TextDecoder("utf-16be").decode(b);
    }
    try { return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(b); }
    catch (e) { return new TextDecoder("windows-1252").decode(b); }
  }
  var NAMED: Loose = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  function entities(s: string) {
    if (s.indexOf("&") < 0) return s;
    return s.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, function (all, e) {
      if (e.charAt(0) !== "#") return Object.prototype.hasOwnProperty.call(NAMED, e) ? NAMED[e] : all;
      var n = /[xX]/.test(e.charAt(1)) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : all;
    });
  }
  function delimiter(source: string) {                                       // comma, semicolon, tab or bar: whichever the first lines use most outside quotes
    var lines: Raw[] = [], all = source.slice(0, 20000).split(/\r\n|\r|\n/), i, j, best = ",", top = 0;
    for (i = 0; i < all.length && lines.length < 20; i++) if (clean(all[i]) !== "") lines.push(all[i]);
    [",", ";", "\t", "|"].forEach(function (d) {
      var n = 0;
      lines.forEach(function (line) { var q = false; for (j = 0; j < line.length; j++) { var c = line.charAt(j); if (c === '"') q = !q; else if (c === d && !q) n++; } });
      if (n > top) { best = d; top = n; }
    });
    return best;
  }
  function delimited(source: string, d: string) {                                    // quotes may hold the delimiter, line breaks and doubled quotes
    var rows: Raw = [], row: Raw[] = [], cell = "", q = false, i, c, n = source.length;
    function endRow() { row.push(cell); cell = ""; if (row.length > 1 || row[0] !== "") rows.push(row); else (rows.gap || (rows.gap = [])).push(rows.length); row = []; }      // `gap`: how many rows stood before each line with nothing on it, so a row can be said by its line in the file
    rows.sep = d;
    for (i = 0; i < n; i++) {
      c = source.charAt(i);
      if (q) { if (c === '"') { if (source.charAt(i + 1) === '"') { cell += '"'; i++; } else q = false; } else { cell += c; if (c === "\n") (rows.gap || (rows.gap = [])).push(rows.length + 1); } }      // a line break inside quotes: the rows after it stand a line further down
      else if (c === '"') q = true;
      else if (c === d) { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && source.charAt(i + 1) === "\n") i++; endRow(); }
      else cell += c;
    }
    endRow();
    return rows;
  }
  function all(re: RegExp, s: string, fn: Raw) { var m; re.lastIndex = 0; while ((m = re.exec(s))) fn(m); }
  function htmlTable(source: string) {
    var rows: Raw = [];
    all(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, source, function (r: string[]) {
      var row: Raw[] = []; rows.push(row);
      all(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi, r[1], function (c: string[]) { row.push(entities(c[1].replace(/<[^>]*>/g, ""))); });
    });
    if (/<t[dh]\b[^>]*\b(?:row|col)span\s*=/i.test(source)) rows.laid = htmlLaid(source); return rows;
  }
  // the same rows for a file that becomes a data source, each cell where the page shows it: one that reaches over several columns or rows (`colspan`, `rowspan`) leaves those it covers empty, so what
  // follows it stands in its own column. `cov`: what is written over a row from one above it, { its column: [the word, the row it is written in] } a row. The built-in readers keep the cells one after another, as before
  function htmlLaid(source: Raw) {
    var rows: Raw = [], cov = new Map(), over: Raw[] = [];
    all(/<tr\b[^>]*>([\s\S]*?)<\/tr>|<\/table\b/gi, source, function (r: Raw) {
      if (r[1] === undefined) { over = []; return; }      // nothing reaches out of its table
      var row: Raw[] = [], at = 0, on: Loose = {}, next = [], free = function () { while (over[at]) row[at++] = ""; }; rows.push(row);
      all(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/gi, r[1], function (c: Raw) {
        var v = entities(c[2].replace(/<[^>]*>/g, "")), n = function (k: Raw) { var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*[\"']?\\s*([0-9]+)", "i").exec(c[1]); return m ? Math.max(1, Math.min(+m[1], k === "colspan" ? 1000 : 65534)) : 1; }, w = n("colspan"), h = n("rowspan"), i;
        free(); for (i = 0; i < w; i++) { row[at] = i ? "" : v; if (h > 1) next[at] = { n: h - 1, v: i ? "" : v, r: row }; at++; }
      });
      for (at = 0; at < over.length || at < row.length; at++) { if (over[at]) { if (row[at] === undefined) row[at] = ""; if (text(over[at].v) !== null) on[at] = [over[at].v, over[at].r]; if (over[at].n > 1 && !next[at]) next[at] = { n: over[at].n - 1, v: over[at].v, r: over[at].r }; } else if (row[at] === undefined) row[at] = ""; }
      if (Object.keys(on).length) cov.set(row, on); over = next;
    });
    if (cov.size) rows.cov = cov; return rows;
  }
  // ---- cells merged over several rows. What is written in them counts for each row they cover where their column holds names or days, and once, on
  // its first row, where it holds figures: which it is, the one rule of a column's kind says (`colKind`, or the kind a person chose). The sheet keeps the word once, with its merges beside it (`mg`).
  //   coveredIn(rows, no, mg, fn): fn(the place of a covered row, the column, the place of the row it is written in) for each merge [row, column, rows, columns]; `no` the sheet's own number of each row (null: its place). A merge over several columns too counts in its first
  //   mergesOf(t): the merges of a sheet as it is read, without those over cells that hold something of their own (other programs leave it there): such cells stand as they are, so nothing is hidden and no formula reads another figure
  function coveredIn(rows: Raw[][], no: number[], mg: Raw[][], fn: Raw) {
    var n = rows.length, find = function (r: number) { var a = 0, b = n, m; if (!no) return r; while (a < b) { m = (a + b) >> 1; if (no[m] < r) a = m + 1; else b = m; } return a; };
    (mg || []).forEach(function (q) { if (!Array.isArray(q) || !(q[2] > 1)) return; var i0 = find(q[0]), i, v; if (!(i0 >= 0 && i0 < n) || (no && no[i0] !== q[0])) return; v = (rows[i0] || [])[q[1]]; if (v == null || v === "") return; for (i = i0 + 1; i < n && (no ? no[i] : i) < q[0] + q[2]; i++) fn(i, q[1], i0); });
  }
  function mergesOf(t: Raw) {
    if (!t || !t.mg || !t.mg.length) return null; if (t.mgs) return t.mgs; var no = t.no || null, own = new Set(), n = t.length, key = function (r: number, c: number) { return r * 16384 + c; };
    (t.fx || []).forEach(function (q: Raw[]) { own.add(key(no ? no[q[0]] : q[0], q[1])); }); (t.aside || []).forEach(function (q: Raw) { own.add(key(q[0], q[1])); });
    return t.mgs = t.mg.filter(function (q: number[]) {
      var a = 0, b = n, i, c, r, sr; while (a < b) { i = (a + b) >> 1; if ((no ? no[i] : i) < q[0]) a = i + 1; else b = i; }
      for (i = a; i < n && (sr = no ? no[i] : i) < q[0] + q[2]; i++) { r = t[i] || []; for (c = q[1]; c < q[1] + q[3] && (c < r.length || own.size) && c < 16384; c++) { if (sr === q[0] && c === q[1]) continue; if ((r[c] != null && r[c] !== "") || own.has(key(sr, c))) return false; } } return true;
    });
  }
  // the rows of a table that stand under such a cell -> a row -> { its column: [what is written, the row it is written in] }, null where none does. `mg`: those of a sheet kept here (a Save), { l: its merges, at: the sheet's own number of each row (null: its place) }
  function coversOf(t: Raw, mg?: Raw) {
    if (t && t.cov) return t.cov; var M = new Map(), l = mg ? mg.l : mergesOf(t); if (!t || !l) return null;
    coveredIn(t, mg ? mg.at || null : t.no || null, l, function (i: number, c: number, i0: number) { var o = M.get(t[i]); if (!o) M.set(t[i], o = {}); if (!o[c]) o[c] = [t[i0][c], t[i0]]; }); return M.size ? M : null;
  }
  // those of them that count for the rows of a list: what is written in the row of names or over it (a title, a heading over two lines) is no row's
  function coversIn(rows: Raw[][], hi: number, cov: Raw) {
    if (!cov) return null; var top = new Set(rows.slice(0, hi + 1)), M = new Map(); cov.forEach(function (o: Loose, r: Raw[]) { var k = Object.keys(o), l = k.filter(function (c) { return !top.has(o[c][1]); }), x: Raw; if (!l.length) return; if (l.length < k.length) { x = {}; l.forEach(function (c) { x[c] = o[c]; }); o = x; } M.set(r, o); }); return M.size ? M : null;
  }
  // ---- the tables of a page, each by itself, for a file that becomes a data source; the built-in readers keep every row of the page as one (`htmlTable`). A table within a table is one of its own. What
  // was cut in two stays one table: the names alone in a table over the rows, a table that says the same names again, one with no names whose columns hold what those over it hold, each with no heading between them. A table's name
  // is its caption, else the heading over it, else "Table 2". A table's first row is its names only where it can be told from a row. -> [rows, …] with `names` and `beside`, null where the page has one table;
  // of a table `joined` [[the name of one that went on with it, its rows]], `bare`: its columns have no names
  function htmlTables(source: string) {
    var S = source.replace(/<!--[\s\S]*?-->|<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, ""), open: Raw[] = [], found: Raw[] = [], heads: Raw[] = [], words = function (t: string) { return clean(entities(t.replace(/<[^>]*>/g, " "))).replace(/\s+/g, " ").slice(0, 60); };
    all(/<(\/?)table\b[^>]*>|<(h[1-6])\b[^>]*>([\s\S]*?)<\/\2\s*>/gi, S, function (m: Raw) {
      if (m[2]) { if (words(m[3])) heads.push({ at: m.index, t: words(m[3]) }); return; }
      if (!m[1]) { var t = { a: m.index, b: S.length, kids: [], up: open[open.length - 1] || null }; if (t.up) t.up.kids.push(t); open.push(t); found.push(t); } else if (open.length) open.pop().b = m.index;
    });
    if (found.length < 2) return null;
    var full = function (r: string[]) { return r.filter(function (c: string) { return text(c) !== null; }).length; }, wide = function (l: Raw[][]) { return l.reduce(function (n: number, r: string[]) { return Math.max(n, later.wideOf(r)); }, 0); }, last: Loose = {}, out: Raw[] = [], names: Raw[] = [];
    found.forEach(function (t) {
      var own = "", at = t.a, cap; t.kids.forEach(function (k: Loose) { own += S.slice(at, k.a); at = k.b; }); own += S.slice(at, t.b); cap = /<caption\b[^>]*>([\s\S]*?)<\/caption/i.exec(own);
      var l0: Raw = htmlTable(own), l = (l0.laid || l0).filter(full), cov = (l0.laid || l0).cov, h = heads.filter(function (x) { return x.at < t.a; }).pop(), id = t.up ? t.up.a : -1, p = last[id], first = /<tr\b[^>]*>([\s\S]*?)<\/tr>/i.exec(own), th = !!first && /<th\b/i.test(first[1]) && !/<td\b/i.test(first[1]); if (!l.length) return;
      if (cov) l.cov = cov;
      var x: Loose = { rows: l, name: (cap && words(cap[1])) || "", h: h && (!p || h.at > p.a) ? h.t : "", a: t.a, joined: [] }, said = !!x.name || (p && !!x.h);
      // whether the first row can be told from a row: marked as headings, or words over columns of figures. Where it cannot it stays a row: of the table over it where the columns are the same, else under names of the app's own (`bare`)
      var W = wide(l), figs = later.figCols(l.slice(1), W, ""), told = th || (figs.length > 0 && figs.every(function (c) { return later.wordAt(l[0], c); })), low = function (r: string[]) { return r.map(function (c: string) { return clean(c).toLowerCase(); }).join("\n"); };
      if (p && !t.kids.length && wide(p.rows) === W) {
        var again = low(p.rows[0]) === low(l[0]), over = p.rows.length > 1 ? later.figCols(p.rows.slice(1), W, "") : [];
        if ((again && !said) || (!told && over.every(function (c) { return !later.wordAt(l[0], c); }))) {
          var more = again ? l.slice(1) : l; more.forEach(function (r: string[]) { p.rows.push(r); }); if (cov) { if (p.rows.cov) cov.forEach(function (o: Raw, r: Raw) { p.rows.cov.set(r, o); }); else p.rows.cov = cov; } if (said) p.joined.push([x.name || x.h, more.length]); p.a = t.a; return;
        }
      }
      if (out.length && !told && l.length > 1) { x.bare = true; x.rows = [Array.from({ length: W }, function (n, c) { return "Column " + (c + 1); })].concat(l); if (cov) x.rows.cov = cov; }
      last[id] = x; out.push(x);
    });
    // a table of one row is no table of its own: its words are named as not brought in, never dropped unsaid (`beside`)
    var small = out.filter(function (x) { return x.rows.length < 2; }).map(function (x) { return x.rows[0].filter(function (c: string) { return text(c) !== null; }).map(clean).join(" ").slice(0, 60); });
    out = out.filter(function (x) { return x.rows.length > 1; }); if (!out.length) return null; out.forEach(function (x) { if (x.joined.length) x.rows.joined = x.joined; if (x.bare) x.rows.bare = 1; });
    var l: Raw = out.map(function (x) { return x.rows; }); l.beside = small; l.names = out.map(function (x, i) { var t = x.name || x.h || "Table " + (i + 1), n = 1, b = t; while (names.indexOf(t.toLowerCase()) >= 0) t = b.slice(0, 56) + " " + (++n); names.push(t.toLowerCase()); return t; }); return l;
  }
  var NS = "(?:[a-zA-Z0-9]+:)?", PLAIN = /^-?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?$/, HID = /\bhidden="(1|true)"/;
  function inner(xml: string) {                                              // the text of every <t> in a piece of a workbook, without phonetic runs
    var out = "";
    all(new RegExp("<" + NS + "t\\b[^>]*>([\\s\\S]*?)</" + NS + "t>", "g"), xml.replace(new RegExp("<" + NS + "rPh\\b[\\s\\S]*?</" + NS + "rPh>", "g"), ""), function (m: string[]) { out += m[1]; });
    return entities(out);
  }
  // ---- what a workbook's number format says a cell is. A day in a workbook is a number whose format alone says
  // so; the formats are read once a file (`xl/styles.xml`), for days, times and leading noughts alone:
  //   "day", "day time" (the format shows the hour too), "month" (a month and a year, no day), "year", "time" (an hour of the day),
  //   "dur" (hours counted past 24), "zero <n>" (a figure shown with n digits, 00012), "" (any other: the figure as it is)
  function formatKind(code: string) {
    var c = String(code).replace(/"[^"]*"|\\.|_.|\*./g, "").split(";")[0].toLowerCase();      // words, single signs and what fills the cell are no part of it; the first form is the one of a day
    if (/\[(h+|m+|s+)\]/.test(c)) return "dur";
    c = c.replace(/\[[^\]]*\]/g, "").trim();                                               // a colour, a country, a condition
    if (/^0{2,}$/.test(c)) return "zero " + c.length;
    c = c.replace(/am\/pm|a\/p/g, "h").replace(/a{3,}/g, "d").replace(/(s)\.0+/g, "$1").replace(/(d)t(h)/g, "$1 $2");
    if (/[0#?@]/.test(c) || /[a-z]/.test(c.replace(/[ymdhsgeb]/g, ""))) return "";       // a figure's form, or a word ("General")
    c = c.replace(/(h[^a-z]*)m+/g, "$1").replace(/m+([^a-z]*s)/g, "$1");                   // minutes stand beside an hour or a second
    var hour = /[hs]/.test(c), day = /d/.test(c), mon = /m/.test(c), year = /[yegb]/.test(c);
    return day ? (hour ? "day time" : "day") : mon ? "month" : year ? "year" : hour ? "time" : "";
  }
  // the formats every workbook knows by number, never written in the file; 27 to 36 and 50 to 58 are those of the reader's own country
  function formatOf(id: number) {
    return id === 17 ? "month" : id === 22 ? "day time" : (id >= 14 && id <= 16) || (id >= 27 && id <= 31) || (id >= 34 && id <= 36) || (id >= 50 && id <= 58) ? "day"
      : (id >= 18 && id <= 21) || id === 32 || id === 33 || id === 45 || id === 47 ? "time" : id === 46 ? "dur" : "";
  }
  // what a number format says of a figure (part B): "cur USD 2" its money's sign and how many decimals, "pct 1" a per cent, "num 2 1" a figure with two decimals, its thousands apart, "" none. For a page's own reader alone: a form is how a
  // column is written, never what is added up, so the readers of a fixed shape and the twin in Python ask nothing of it
  function figureKind(code: string) {
    var c = String(code), bare = c.replace(/"[^"]*"|\\.|\[[^\]]*\]|_.|\*./g, "").split(";")[0], d = (/\.([0#?]+)/.exec(bare) || ["", ""])[1].length, sign = (c.split(";")[0].match(/\[\$[^\]-]*|"[^"]*"|\\?[$\u20ac\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1]/g) || []).join(" ").replace(/\[\$(?=[^ ])/g, ""), cur;
    if (!/[0#?]/.test(bare)) return ""; if (bare.indexOf("%") >= 0) return "pct " + d; cur = sign ? later.currencyOf(sign) : null; if (cur) return "cur " + cur + " " + d;
    return /[eE?\/]/.test(bare) || /^\s*0{2,}\s*$/.test(bare) || /"[^"]*[^\s"][^"]*"|\\[A-Za-z]/.test(c.split(";")[0]) ? "" : "num " + d + (/,[0#]/.test(bare) ? " 1" : " 0");      // words beside the figure, a fraction, a power of ten, leading noughts: none of the app's forms
  }
  function figureOf(id: number) { return id === 5 || id === 6 || id === 42 ? "cur USD 0" : id === 7 || id === 8 || id === 44 ? "cur USD 2" : id === 9 ? "pct 0" : id === 10 ? "pct 2" : id === 1 ? "num 0 0" : id === 2 ? "num 2 0" : id === 3 || id === 37 || id === 38 || id === 41 ? "num 0 1" : id === 4 || id === 39 || id === 40 || id === 43 ? "num 2 1" : ""; }
  // -> { of: a cell's style number -> what it is, fig: the same for its money and per cents, late: the workbook counts its days from 1904, any: whether a style says anything }
  function formats(styles: string, wb: string) {
    var own: Loose = {}, figs: Loose = {}, of: Raw[] = [], fig: Raw[] = [], any = false, at = function (tag: string, k: string) { var q = new RegExp("[ \\t\\r\\n]" + k + '="([^"]*)"').exec(tag); return q ? entities(q[1]) : ""; };
    var part = function (tag: string) { var m = new RegExp("<" + NS + tag + "\\b[^>]*>([\\s\\S]*?)</" + NS + tag + ">").exec(styles || ""); return m ? m[1] : ""; };
    all(new RegExp("<" + NS + "numFmt\\b[^>]*>", "g"), part("numFmts"), function (m: string[]) { own[at(m[0], "numFmtId")] = formatKind(at(m[0], "formatCode")); figs[at(m[0], "numFmtId")] = figureKind(at(m[0], "formatCode")); });
    all(new RegExp("<" + NS + "xf\\b[^>]*>", "g"), part("cellXfs"), function (m: string[]) { var id = at(m[0], "numFmtId"), k = has(own, id) ? own[id] : formatOf(+id); if (k) any = true; of.push(k); k = has(figs, id) ? figs[id] : figureOf(+id); if (k) any = true; fig.push(k); });
    return { of: of, fig: fig, late: /<(?:[a-zA-Z0-9]+:)?workbookPr\b[^>]*[ \t\r\n]date1904="(1|true)"/.test(wb || ""), any: any };
  }
  // a workbook's formats, read once: open(part) -> a promise of its text; a part that is not there or cannot be read says nothing
  function bookForms(files: Loose, open: Raw) {
    var part = function (n: string) { return files[n] ? Promise.resolve().then(function () { return open(n); }).then(null, function (e) { if (e && e.unreadable) throw e; return ""; }) : ""; };
    return Promise.all([part("xl/styles.xml"), part("xl/workbook.xml")]).then(function (x) { return formats(x[0], x[1]); });
  }
  // a figure as its format says it: "2026-02-15", "2026-02-15 14:30", "2026-02", 2026, "00012"; what is no day of 1900 to 2100, a time and a
  // duration stay the figure
  function formatted(v: number, kind: string, late: boolean) {
    if (!kind || kind === "time" || kind === "dur") return v;
    if (kind.slice(0, 4) === "zero") { if (v < 0 || v !== Math.floor(v) || v > 1e15) return v; var t = String(v); while (t.length < +kind.slice(5)) t = "0" + t; return t; }
    var secs = kind === "day time" ? Math.round((v - Math.floor(v)) * 86400) : 0, n = Math.floor(v) + (late ? 1462 : 0) + (secs === 86400 ? 1 : 0); if (secs === 86400) secs = 0;
    if (v < (late ? 0 : 1) || n > 73415) return v;
    if (n < 60) n++;                                                                        // the count holds a 29 February 1900 that never was
    var d = new Date(Date.UTC(1970, 0, 1) + (n - 25569) * 86400000).toISOString().slice(0, 10), two = function (x: number) { return (x < 10 ? "0" : "") + x; };
    if (kind === "year") return +d.slice(0, 4);
    if (kind === "month") return d.slice(0, 7);
    return kind === "day" ? d : d + " " + two(Math.floor(secs / 3600)) + ":" + two(Math.floor(secs / 60) % 60) + (secs % 60 ? ":" + two(secs % 60) : "");
  }
  // the same cell in words, for the sheet that stands as it does in its file: "5 Jan 2026", "5 Jan 2026 14:30", the whole day whatever part of it the format shows; "" where it is none
  function dayText(v: number, late: boolean) {
    var d = formatted(v, v !== Math.floor(v) ? "day time" : "day", late); if (typeof d !== "string") return "";
    return +d.slice(8, 10) + " " + I_MON3[+d.slice(5, 7) - 1] + " " + d.slice(0, 4) + d.slice(10).replace(/ 00:00$/, "");
  }
  function strings(xml: string) {
    var out: Raw[] = [];
    all(new RegExp("<" + NS + "si\\b[^>]*?(?:/>|>([\\s\\S]*?)</" + NS + "si>)", "g"), xml, function (m: string[]) { out.push(inner(m[1] || "")); });
    return out;
  }
  // `fm`: what the workbook's styles say (`formats`), so a day is a day under any heading; `tm` how many cells of a column are an hour or a duration
  // `wk` what each figure of a column wears, cell by cell, kept short: { column: [the row's place in this list, its kind, ...] }, a pair only where the kind changes
  // `nf` what the figures of a column wear (`figureKind`): { column: { k: the first one met, x: the rows of another } }, `into` the one the sheet's earlier parts filled
  // `after`: the own number of the last row read before this text, where a sheet is read a part at a time; a row that carries no number stands one after the row before it, in whichever part that row was
  function sheet(xml: string, shared: string[], num: boolean, fm: Loose, into?: Loose, after?: Raw) {      // `num`: the rows' own numbers are kept too (`no`, from 0; an array's `at` is its own), for a sheet whose pivot tables stand on cells named by them
    var rows: Raw = [], CELL = new RegExp("<" + NS + "c\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "c>)", "g"), V = new RegExp("<" + NS + "v\\b[^>]*>([\\s\\S]*?)</" + NS + "v>");
    // a cell's formula beside its last figure: `fx` [[the row's place in this list, the column, its
    // text | null, a shared formula's number | null, 1 for an array over several cells]]; a shared formula's first cell holds the text, the others
    // none. Nothing of it is read here: what it becomes is the formula rules' to say (formula.come), once the table is kept
    var FX = new RegExp("<" + NS + "f\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "f>)"), fms = xml.indexOf("f>") >= 0 || /<(?:[a-zA-Z0-9]+:)?f[\s\/]/.test(xml); rows.fx = [];
    // what the file hides is a look, read as any row and column: the hidden rows that hold a cell are counted (`hidR`) and the
    // hidden columns' places kept (`hidC`: [first, last] from 0), so a workbook's sheet can say that they were read too, never in silence
    rows.mg = []; rows.dy = []; rows.hidR = 0; rows.hidC = []; rows.tm = {}; rows.nf = into || {}; rows.wk = {};
    var sd = xml.search(new RegExp("<" + NS + "sheetData\\b"));
    if (sd > 0) all(new RegExp("<" + NS + "col\\b([^>]*?)/?>", "g"), xml.slice(0, sd), function (c: string[]) {
      var a = /\bmin="([0-9]+)"/.exec(c[1]), b = /\bmax="([0-9]+)"/.exec(c[1]); if (a && b && HID.test(c[1])) rows.hidC.push([+a[1] - 1, +b[1] - 1]);
    });
    all(new RegExp("<" + NS + "row\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "row>)", "g"), xml, function (r: Raw[]) {
      var row: Raw[] = [], at = 0; rows.push(row); if (r[2] && HID.test(r[1])) rows.hidR++;
      { var rn = /\br="([0-9]+)"/.exec(r[1]); if (!rows.no) rows.no = []; rows.no.push(rn ? +rn[1] - 1 : rows.no.length ? rows.no[rows.no.length - 1] + 1 : after >= 0 ? after + 1 : 0); }      // every row's own number, always
      all(CELL, r[2] || "", function (c: string[]) {
        var attrs = c[1], body = c[2] || "", ref = /\br="([A-Z]+)[0-9]+"/.exec(attrs), kind: Raw = /\bt="([a-zA-Z]+)"/.exec(attrs), v = V.exec(body), raw = v ? v[1] : null, value, i;
        if (ref) { at = 0; for (i = 0; i < ref[1].length; i++) at = at * 26 + ref[1].charCodeAt(i) - 64; at -= 1; }
        kind = kind ? kind[1] : "n";
        if (kind === "inlineStr") value = inner(body);
        else if (raw === null) value = null;
        else if (kind === "e") value = entities(raw);                 // an error as the file shows it: no figure and no name (`EMPTY`)
        else if (kind === "s") value = /^[0-9]+$/.test(raw) && +raw < shared.length ? shared[+raw] : null;
        else if (kind === "b") value = raw === "1";
        else if (kind === "str" || kind === "d") value = entities(raw);
        else {
          value = PLAIN.test(raw) ? Number(raw) : null;
          if (fm && fm.any && value !== null) { i = /\bs="([0-9]+)"/.exec(attrs); wears1(rows, row, at, fm.fig[i ? +i[1] : 0] || (/^(time|dur)$/.test(fm.of[i ? +i[1] : 0]) ? "dur" : ""));
          i = fm.of[i ? +i[1] : 0]; if (i === "time" || i === "dur") rows.tm[at] = (rows.tm[at] || 0) + 1; else if (i) { kind = i.slice(0, 4) === "zero" ? "" : dayText(value, fm.late); if (kind && at < 16384) rows.dy.push([rows.length - 1, at, kind]); value = formatted(value, i, fm.late); } }      // `dy`: [the row's place in this list, the column, the day in words]
        }
        if (at < 16384) { while (row.length < at) row.push(null); row.push(value); }
        if (fms && at < 16384 && body.indexOf("f") >= 0) { var fx = FX.exec(body); if (fx) { var fk = /\bt="([a-zA-Z]+)"/.exec(fx[1]), si = /\bsi="([0-9]+)"/.exec(fx[1]), fr = /\bref="([^"]*)"/.exec(fx[1]), ft = fx[2] ? entities(fx[2]) : null;
          if (ft || si) rows.fx.push([rows.length - 1, at, ft, fk && fk[1] === "shared" && si ? +si[1] : null, fk && fk[1] === "array" ? (fr && /:/.test(fr[1]) && fr[1].split(":")[0] !== fr[1].split(":")[1] ? later.sizeOf(fr[1]) : 2) : null].concat(kind === "e" && raw ? [entities(raw)] : [])); } }      // (2: an array formula of one cell; its own error, where that is the file's answer)
        at += 1;
      });
    });
    // the merged cells stand after the rows: `mg` [the sheet's row, the column, how many rows, how many columns]
    if (xml.indexOf("mergeCell ") >= 0) all(new RegExp("<" + NS + "mergeCell\\b[^>]*?\\bref=\"\\$?([A-Z]{1,3})\\$?([0-9]+):\\$?([A-Z]{1,3})\\$?([0-9]+)\"", "g"), xml, function (m: string[]) {
      var col = function (w: string) { for (var n = 0, i = 0; i < w.length; i++) n = n * 26 + w.charCodeAt(i) - 64; return n - 1; }, a = col(m[1]), b = col(m[3]), q = [Math.min(+m[2], +m[4]) - 1, Math.min(a, b), Math.abs(+m[4] - +m[2]) + 1, Math.abs(b - a) + 1]; if (q[0] >= 0 && q[1] < 16384 && q[2] * q[3] > 1) rows.mg.push(q);
    });
    return rows;
  }
  // what one figure of a workbook wears, put into the lists of its sheet (`wk`, `nf`): asked as a file's cell is read and as a kept sheet is made the reader's own again (`keptIn`). The row is the last of `rows`
  function wears1(rows: Raw, row: Raw[], at: number, kind: string) {
    worn(rows.wk, at, rows.length - 1, kind); if (kind === "dur") kind = ""; if (!kind && !(rows.nf[at] && rows.nf[at].k.charAt(0) === "p")) return;
    if (!rows.nf[at]) { rows.nf[at] = { k: kind, x: new Map() }; if (kind.charAt(0) === "p") rows.forEach(function (o: Raw[]) { if (isNum(o[at])) rows.nf[at].x.set(o, ""); }); } else if (rows.nf[at].k !== kind) rows.nf[at].x.set(row, kind);      // beside per cents a figure with no form says so: 1200 is not 120000 %
  }
  function worn(wk: Loose, c: number | string, i: number, kind: string) { var l = wk[c] || (wk[c] = []); if (!l.length || l[l.length - 1] !== kind) l.push(i, kind); }
  function sheetNames(wb: string, rels: string) {                                    // { "xl/worksheets/sheetN.xml": { name, hidden } } from the workbook's own list and its relations
    var rel: Loose = {}, by: Loose = {}, m, n = 0, R = /<Relationship\b[^>]*>/g, S2 = /<sheet\b[^>]*>/g, at = function (tag: string, k: string) { var q = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag); return q ? q[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'") : ""; };
    while ((m = R.exec(rels))) rel[at(m[0], "Id")] = at(m[0], "Target").replace(/^\/?(xl\/)?/, "xl/");
    while ((m = S2.exec(wb))) { var f = rel[at(m[0], "r:id")]; if (f) by[f] = { name: at(m[0], "name"), hidden: /^(hidden|veryHidden)$/.test(at(m[0], "state")), at: n++ }; }
    Object.defineProperty(by, "defined", { value: bookNames(wb) }); return by;      // (beside the list, never one of its sheets)
  }
  // the workbook's names: { all: { WORD: what it stands for }, at: { a sheet's place in the workbook's list: { WORD: … } } } (a
  // name of one sheet alone); the file's own (print areas, filters), hidden ones and one that points nowhere are none
  function bookNames(wb: string) {
    var out: Loose = { all: {}, at: {} }, D = /<definedName\b([^>]*)>([^<]*)<\/definedName>/g, m, k = 0;
    while ((m = D.exec(wb)) && k++ < 2000) {
      var nm = /(?:^|\s)name="([^"]*)"/.exec(m[1]), loc = /(?:^|\s)localSheetId="([0-9]+)"/.exec(m[1]), t = entities(m[2]).trim();
      if (!nm || /^_xlnm\./i.test(nm[1]) || /(?:^|\s)hidden="(?:1|true)"/.test(m[1]) || !t || /#REF!/.test(t) || t.length > 500 || !/^[A-Za-z_\\][A-Za-z0-9_.\\]*$/.test(nm[1])) continue;
      var to = loc ? (out.at[loc[1]] || (out.at[loc[1]] = {})) : out.all; to[nm[1].toUpperCase()] = t;
    }
    return out;
  }
  // A workbook's tables as its own list has them: in the workbook's order, never the order of their files' numbers (a sheet
  // moved in the file stands where it was moved to); `names`, `hidden`; `hid` what each hides and holds ({ rows, cols }: read too, and said);
  // `charts` the sheets that hold charts alone, which are no table and were not listed before ([{ name, hidden, at: how many tables stand
  // before it }]), so the reader is told why such a sheet is no tab. (the sheets' files by number, their tables, `sheetNames`' answer)
  // What a sheet holds beside its cells:
  // its pivot tables, each with the cells it stands on (`ref`: [first row, first column, last row, last column] from 0, the fields over it
  // too) and where its rows come from (`from` a sheet's name; `inside`: they are this file's), and how many charts are drawn on it. Read
  // from the sheet's relations: has(part), text(part) -> a promise of its text; a part that cannot be read is passed over.
  // -> a promise of { "<the sheet's file>": { pivots: [{ ref, from, inside }], charts: n } }, a sheet with neither left out
  function beside(names: string[], has: Raw, text: Raw) {
    var out: Loose = {}, at = function (tag: string, k: string) { var q = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag); return q ? entities(q[1]) : ""; };
    var path = function (from: string, to: string) { if (to.charAt(0) === "/") return to.slice(1); var p = from.split("/").slice(0, -1); to.split("/").forEach(function (x: string) { if (x === "..") p.pop(); else if (x !== ".") p.push(x); }); return p.join("/"); };
    var rels = function (part: string) {
      var p = part.replace(/([^\/]+)$/, "_rels/$1.rels"); if (!has(p)) return Promise.resolve([]);
      return text(p).then(function (x: string) { var l = [], m, R = /<Relationship\b[^>]*>/g; while ((m = R.exec(x))) l.push({ type: at(m[0], "Type"), to: path(part, at(m[0], "Target")) }); return l; });
    };
    var cell = function (a: string) { var m = /^\$?([A-Z]+)\$?([0-9]+)$/.exec(a), c = 0, i; if (!m) return null; for (i = 0; i < m[1].length; i++) c = c * 26 + m[1].charCodeAt(i) - 64; return [+m[2] - 1, c - 1]; };
    var pivot = function (part: string) {
      return text(part).then(function (x: string) {
        var loc: Raw = new RegExp("<" + NS + "location\\b[^>]*>").exec(x), ref = loc ? at(loc[0], "ref").split(":") : [], a = cell(ref[0] || ""), b = cell(ref[1] || ref[0] || ""); if (!a || !b) return null;
        var over = +at(loc[0], "rowPageCount") || 0, p = { ref: [Math.max(0, a[0] - (over ? over + 1 : 0)), a[1], b[0], Math.max(b[1], a[1] + (over ? 1 : 0))], from: "", inside: false, body: a[0] };      // the fields over a pivot table stand above it, a row left empty between (`body`: its own first row)
        return rels(part).then(function (l: Raw[]) { var c = l.filter(function (r: Loose) { return /\/pivotCacheDefinition$/.test(r.type); })[0]; return c && has(c.to) ? text(c.to) : ""; }).then(function (d: string) {
          var src = new RegExp("<" + NS + "cacheSource\\b[^>]*>").exec(d), ws = new RegExp("<" + NS + "worksheetSource\\b[^>]*>").exec(d);
          if (src && at(src[0], "type") === "worksheet" && ws && !at(ws[0], "r:id")) { p.inside = true; p.from = at(ws[0], "sheet"); }
          return p;
        });
      }).then(null, function () { return null; });
    };
    // a table the file names: { name, r0, r1, c0, cols: [its columns' names], head, foot: its rows of headings and of totals }
    var named = function (part: string) {
      return text(part).then(function (x: string) {
        var tg: Raw = new RegExp("<" + NS + "table\\b[^>]*>").exec(x), ref = tg ? at(tg[0], "ref").split(":") : [], a = cell(ref[0] || ""), b = cell(ref[1] || ref[0] || ""), nm = tg ? at(tg[0], "displayName") || at(tg[0], "name") : "", cols = [], m, C = new RegExp("<" + NS + "tableColumn\\b[^>]*>", "g"); if (!a || !b || !nm) return null;
        while ((m = C.exec(x)) && cols.length < 2000) cols.push(at(m[0], "name").replace(/_x000a_/gi, "\n")); if (cols.length !== b[1] - a[1] + 1) return null;
        var hd = at(tg[0], "headerRowCount"), ft = at(tg[0], "totalsRowCount"); return { name: nm, r0: a[0], r1: b[0], c0: a[1], cols: cols, head: hd === "" ? 1 : +hd || 0, foot: +ft || 0, filtered: new RegExp("<" + NS + "filterColumn\\b").test(x) };
      }).then(null, function () { return null; });
    };
    return Promise.all(names.map(function (n) {
      return rels(n).then(function (l: Raw[]) {
        var pv = l.filter(function (r: Loose) { return /\/pivotTable$/.test(r.type) && has(r.to); }), dr = l.filter(function (r: Loose) { return /\/drawing$/.test(r.type) && has(r.to); }), tb = l.filter(function (r: Loose) { return /\/table$/.test(r.type) && has(r.to); });
        return Promise.all([Promise.all(pv.map(function (r: Loose) { return pivot(r.to); })), Promise.all(dr.map(function (r: Loose) { return rels(r.to).then(function (k: Raw[]) { return k.filter(function (c: Loose) { return /\/chart(Ex)?$/.test(c.type); }).length; }); })), Promise.all(tb.map(function (r: Loose) { return named(r.to); }))]);
      }).then(function (x: Raw[][]) { var pivots = x[0].filter(Boolean), charts = x[1].reduce(function (q: number, v: number) { return q + v; }, 0), tabled = x[2].filter(Boolean); if (pivots.length || charts) out[n] = { pivots: pivots, charts: charts }; if (tabled.length) Object.defineProperty(out, "tabled", { value: (out.tabled || []).concat(tabled.map(function (t: Loose) { t.part = n; return t; })), configurable: true }); }, function () {});
    })).then(function () { return out; });
  }
  function listed(names: string[], tables: Raw[][], by: Loose, bs: Loose) {
    var ix = names.map(function (n, i) { return i; }), place = function (i: number) { var b = by[names[i]]; return b && b.at >= 0 ? b.at : 1e6 + i; };
    ix.sort(function (x, y) { return place(x) - place(y); });
    var out: Raw = ix.map(function (i) { return tables[i]; });
    out.names = ix.map(function (i) { return (by[names[i]] && by[names[i]].name) || "Sheet " + (i + 1); });
    out.hidden = ix.map(function (i) { return !!(by[names[i]] && by[names[i]].hidden); });
    // the workbook round each sheet: its names as that sheet reads them (the workbook's own, then the sheet's), the tables it names, each with its sheet's name
    var df = by && by.defined, nameOf = function (part: string) { return (by[part] && by[part].name) || "Sheet " + (names.indexOf(part) + 1); };
    out.defined = ix.map(function (i) { var at = by[names[i]] ? by[names[i]].at : -1, l = df && df.at[String(at)]; return df && (l || Object.keys(df.all).length) ? Object.assign({}, df.all, l || null) : null; });
    out.tabled = ((bs && bs.tabled) || []).map(function (t: Loose) { return { name: t.name, sheet: nameOf(t.part), r0: t.r0, r1: t.r1, c0: t.c0, cols: t.cols, head: t.head, foot: t.foot, filtered: !!t.filtered }; });
    out.hid = out.map(function (t: Raw) { var w = 0, c = 0; (t || []).forEach(function (r: Raw[]) { if (r.length > w) w = r.length; }); ((t || []).hidC || []).forEach(function (x: number[]) { c += Math.max(0, Math.min(x[1], w - 1) - x[0] + 1); }); return { rows: (t || []).hidR || 0, cols: c }; });
    // what a sheet holds beside its cells (`beside`): `drawn` its charts, which are never brought in; `pivot` its summaries: one that stands
    // alone on its sheet ({ alone, from, inside }: listed, and read as the values it shows only where the reader asks for it), or
    // summaries beside a table ({ beside: n }): their cells are emptied here, so the table is read without them
    bs = bs || {};
    out.drawn = ix.map(function (i) { return bs[names[i]] ? bs[names[i]].charts : 0; });
    out.pivot = ix.map(function (i, k) {
      var b = bs[names[i]], t: Raw = out[k] || [], no = t.no || null, r, c: Raw, n: Raw, far = false; if (!b || !b.pivots.length) return null;
      var hit = function (r: number, c: number) { return b.pivots.some(function (p: Loose) { return r >= p.ref[0] && r <= p.ref[2] && c >= p.ref[1] && c <= p.ref[3]; }); };
      // a title or a filter line over the summary (at most two cells a row, every one above its first row) is no table: the summary stands alone
      var top = Math.min.apply(null, b.pivots.map(function (p: Loose) { return p.ref[0]; })), k1;
      for (r = 0; r < t.length && !far; r++) for (c = 0, k1 = 0, n = no ? no[r] : r; c < t[r].length; c++) if (t[r][c] != null && t[r][c] !== "" && !hit(n, c) && (n >= top || ++k1 > 2)) { far = true; break; }
      if (!far) {      // the fields over it are no row of its values: emptied, so its own row of names is read as one
        for (r = 0; r < t.length; r++) for (c = 0, n = no ? no[r] : r; c < t[r].length; c++) if (b.pivots.some(function (p: Loose) { return n >= p.ref[0] && n < p.body && c >= p.ref[1] && c <= p.ref[3]; })) { if (t[r][c] != null && t[r][c] !== "") (t.aside = t.aside || []).push([n, c, t[r][c]]); t[r][c] = null; }      // (they stand in the sheet as it is all the same: `aside`)
        t.set = b.pivots.filter(function (p: Loose) { return p.body > p.ref[0]; }).map(function (p: Raw) { return [p.ref[0], p.ref[1], p.body - 1, p.ref[3]]; });      // (`set`: the cells emptied here, by which a kept sheet is read again, `keptIn`)
        return { alone: true, from: b.pivots[0].from, inside: b.pivots[0].inside };
      }
      for (r = 0; r < t.length; r++) for (c = 0, n = no ? no[r] : r; c < t[r].length; c++) if (hit(n, c)) { if (t[r][c] != null && t[r][c] !== "") (t.aside = t.aside || []).push([n, c, t[r][c]]); t[r][c] = null; }      // (`aside`: its cells still stand in the sheet as it is,; they are none of the table)
      if (t.fx && t.fx.length) t.fx = t.fx.filter(function (q: Raw) { return !hit(no ? no[q[0]] : q[0], q[1]); });
      t.set = b.pivots.map(function (p: Raw) { return p.ref.slice(0, 4); }); return { beside: b.pivots.length };
    });
    out.charts = Object.keys(by).filter(function (f) { return /^xl\/chartsheets\//.test(f); }).sort(function (x, y) { return by[x].at - by[y].at; })
      .map(function (f) { return { name: by[f].name, hidden: by[f].hidden, at: ix.filter(function (i) { return place(i) < by[f].at; }).length }; });
    return out;
  }
  function Unreadable(message: string) { var e: Raw = new Error(message); e.unreadable = true; return e; }
  var NOT_BOOK = "This Excel file could not be opened. If it is protected with a password, save a copy without one.";
  function workbook(b: Uint8Array) {                                             // every sheet of a spreadsheet workbook, in the order of their numbers -> a promise of tables
    if (typeof DecompressionStream === "undefined") return Promise.reject(Unreadable("This browser cannot open Excel files. Save the sheet as CSV and choose that file."));
    var files: Loose = {}, v = new DataView(b.buffer, b.byteOffset, b.byteLength), end = -1, i;
    try {
      for (i = b.length - 22; i >= 0 && i >= b.length - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
      if (end < 0) throw 0;
      var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
      for (i = 0; i < count; i++) {
        if (v.getUint32(at, true) !== 0x02014b50) throw 0;
        var nameLen = v.getUint16(at + 28, true), name = new TextDecoder("utf-8").decode(b.subarray(at + 46, at + 46 + nameLen));
        files[name] = { method: v.getUint16(at + 10, true), size: v.getUint32(at + 20, true), local: v.getUint32(at + 42, true) };
        at += 46 + nameLen + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
      }
    } catch (e) { return Promise.reject(Unreadable(NOT_BOOK)); }
    function open(name: string) {
      var f = files[name], start = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true), raw: Raw = b.subarray(start, start + f.size);
      if (f.method === 0) return Promise.resolve(new TextDecoder("utf-8").decode(raw));
      if (f.method !== 8) return Promise.reject(0);
      return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function (a) { return new TextDecoder("utf-8").decode(a); });
    }
    var SHEET: Raw = /^xl\/worksheets\/sheet([0-9]+)\.xml$/, names = Object.keys(files).filter(function (n) { return SHEET.test(n); }).sort(function (x, y) { return SHEET.exec(x)[1] - SHEET.exec(y)[1]; });
    if (!names.length) return Promise.reject(Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it."));
    // the sheets' own names and which are hidden (xl/workbook.xml and its relations), for a workbook read sheet by sheet: `names`
    // on the list of tables. A workbook without them still reads: its sheets are then "Sheet 1", "Sheet 2"...
    function titles() {
      if (!files["xl/workbook.xml"]) return Promise.resolve({});
      return Promise.all([open("xl/workbook.xml"), files["xl/_rels/workbook.xml.rels"] ? open("xl/_rels/workbook.xml.rels") : ""]).then(function (x) { return sheetNames(x[0], x[1]); }).then(null, function () { return {}; });
    }
    return Promise.resolve().then(function () { return Promise.all([files["xl/sharedStrings.xml"] ? open("xl/sharedStrings.xml").then(strings) : [], bookForms(files, open)]); }).then(function (x) {
      var shared = x[0], fm = x[1];
      return beside(names, function (n: string) { return !!files[n]; }, open).then(function (bs: Loose) {
        return Promise.all([Promise.all(names.map(function (n) { return open(n).then(function (xml) { return sheet(xml, shared, !!bs[n], fm); }); })), titles(), bs]);
      });
    }).then(function (x) {
      return listed(names, x[0], x[1], x[2]);
    }).then(null, function (e) { throw e && e.unreadable ? e : Unreadable(NOT_BOOK); });
  }
  var LISTS = ["rows", "data", "records", "items", "lines"], BAD_JSON = "This JSON file could not be read: it is not complete or not valid.";
  function isRecord(r: Raw) { return !!r && typeof r === "object" && !Array.isArray(r); }
  function records(doc: Raw) {                                            // a JSON document as one table
    var rows = null, i;
    if (isRecord(doc) && Array.isArray(doc.cols) && Array.isArray(doc.rows)) return [doc.cols.slice()].concat(doc.rows.filter(Array.isArray));
    if (Array.isArray(doc)) rows = doc;
    else if (isRecord(doc)) for (i = 0; i < LISTS.length; i++) if (Array.isArray(doc[LISTS[i]])) { rows = doc[LISTS[i]]; break; }
    if (rows === null) throw Unreadable("This file does not have the shape of an export: its columns and rows were not found.");
    if (rows.length && rows.every(Array.isArray)) return rows;
    var keys: Raw[] = [], seen = new Set();
    rows.forEach(function (r: Raw) { if (isRecord(r)) Object.keys(r).forEach(function (k) { if (!seen.has(k)) { seen.add(k); keys.push(k); } }); });
    return [keys].concat(rows.filter(isRecord).map(function (r: Loose) { return keys.map(function (k) { return r[k] === undefined ? null : r[k]; }); }));
  }
  // ---- everything a JSON file holds, for a file that becomes a data source. A list is read by `records`, cell for cell as the built-in readers read it, so a record is a record and no column is changed by what
  // stands beside it. Each further list, at any depth of the file's groups, is a table of its own. What is brought in by none is named: `beside` the values outside every list, each table's `inside` the lists and groups within its records (a
  // list of records with how many it holds), and what stands among its records and is none. -> [rows, …] with `names` and `beside`, null where the file is one plain list, as `records` reads it
  function jsonTables(doc: Loose | Raw[]) {
    var out: Raw[] = [], names: Raw[] = [], beside: Raw[] = [], word = function (v: Raw) { return String(typeof v === "object" ? JSON.stringify(v) : v).slice(0, 40); }, held = function (v: Raw) { return !!v && typeof v === "object" && (Array.isArray(v) ? v.length : Object.keys(v).length) > 0; };
    function table(name: string, list: Raw[], all?: Loose | null) {      // `all`: the document whose columns and rows stand apart, read whole
      if (!list.length) return; var T, own = list.filter(isRecord), says: Raw[] = [], many: Loose = {};
      if (all || own.length || list.every(Array.isArray)) T = records(all || list); else T = [[name.split(".").pop() || "Value"]].concat(list.map(function (v) { return [v]; }));
      if (own.length && !all) { own.forEach(function (r) { Object.keys(r).forEach(function (k) { if (held(r[k])) many[k] = (many[k] || 0) + (Array.isArray(r[k]) ? r[k].filter(isRecord).length : 0); }); }); says = Object.keys(many).map(function (k) { return many[k] ? k + " (" + many[k] + ")" : k; }).concat(list.filter(function (v) { return !isRecord(v) && v !== null; }).map(word)); }
      T = T.slice(); T.inside = says; out.push(T); names.push(name);
    }
    function walk(o: Loose, pre: string) {
      var whole = !pre && Array.isArray(o.cols) && Array.isArray(o.rows);
      Object.keys(o).forEach(function (k) {
        var v = o[k]; if (whole && k === "cols") return; if (Array.isArray(v)) table(pre + k, v, whole && k === "rows" ? o : null); else if (isRecord(v)) walk(v, pre + k + "."); else beside.push(pre + k);
      });
    }
    if (Array.isArray(doc)) table("", doc); else if (isRecord(doc)) walk(doc, "");
    var ix = out.map(function (t, i) { return i; }), L: Raw, pick = Array.isArray(doc) ? undefined : ix.filter(function (i) { return LISTS.indexOf(names[i]) >= 0; }).sort(function (a, b) { return LISTS.indexOf(names[a]) - LISTS.indexOf(names[b]); })[0];
    if (pick !== undefined) ix = [pick].concat(ix.filter(function (i) { return i !== pick; }));      // the list a file was read by before stands first, so a source kept from it goes on with it
    L = ix.map(function (i) { return out[i]; }); if (!L.length || (L.length === 1 && !L[0].inside.length && !beside.length && (Array.isArray(doc) || LISTS.indexOf(names[ix[0]]) >= 0))) return null;
    L.names = ix.map(function (i) { return names[i] || "List"; }); L.beside = beside; return L;
  }
  // a file's tables as its built-in readers take them, with those of the whole file beside them (`apart`), which the job `sheets` reads
  function withApart(tables: Raw[][], apart: Raw[][] | null) { if (apart) Object.defineProperty(tables, "apart", { value: apart }); return tables; }
  function starts(b: Uint8Array, sig: number[]) { for (var i = 0; i < sig.length; i++) if (b[i] !== sig[i]) return false; return b.length >= sig.length; }
  // the wrapping of the old spreadsheet format; a workbook locked with a password is one too, and names in it the part that holds the locked file
  var OLD = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
  function locked(b: Uint8Array) { var w = "EncryptedPackage", i = 0, k; while ((i = b.indexOf(69, i)) >= 0) { for (k = 0; k < w.length && b[i + 2 * k] === w.charCodeAt(k) && b[i + 2 * k + 1] === 0; ) k++; if (k === w.length) return true; i++; } return false; }
  // another program's workbook, or one of an older kind: what helps is said, never that it does not fit
  var OTHER = "This kind of workbook cannot be read here. Save it as .xlsx and bring it in again.";
  function openDoc(b: Uint8Array) { return starts(b, [0x50, 0x4b]) && String.fromCharCode.apply(null, Array.prototype.slice.call(b, 30, 90)).indexOf("opendocument") >= 0; }
  function readFile(name: string, b: Uint8Array) {                                       // a file's bytes -> a promise of [kind, tables, doc]
    if (b.length === 0) throw Unreadable("This file is empty.");
    if (openDoc(b)) throw Unreadable(OTHER);
    if (starts(b, [0x50, 0x4b])) return workbook(b).then(function (tables) { return ["xlsx", tables, {}]; });
    if (starts(b, OLD) && locked(b)) throw Unreadable("This file is locked with a password. Open it, save it without one, and bring it in again.");
    if (starts(b, OLD)) throw Unreadable(OTHER);
    if (starts(b, [0x25, 0x50, 0x44, 0x46])) throw Unreadable("This is a PDF. Choose the export as Excel, CSV, HTML or JSON.");
    var source = decode(b), m = /<script type="application\/json" id="sed-data">([\s\S]*?)<\/script>/.exec(source), doc, isJson = /\.json$/.test(name.toLowerCase());
    if (m) {
      try { doc = JSON.parse(m[1]); } catch (e) { throw Unreadable("The data inside this HTML file could not be read: it is not complete."); }
      return Promise.resolve(["page", [records(doc)], isRecord(doc) ? doc : {}]);
    }
    var start = clean(source.slice(0, 200)).slice(0, 1);
    if (start === "{" || start === "[") {
      doc = undefined;
      try { doc = JSON.parse(source); } catch (e) { if (isJson) throw Unreadable(BAD_JSON); }
      if (doc !== undefined && doc !== null) { var J = jsonTables(doc), one; try { one = [records(doc)]; } catch (e) { if (!J) throw e; one = [J[0]]; } return Promise.resolve(["json", withApart(one, J), isRecord(doc) ? doc : {}]); }
    } else if (isJson) throw Unreadable(BAD_JSON);
    if (/<table\b/i.test(source)) return Promise.resolve(["table", withApart([htmlTable(source)], htmlTables(source)), {}]);
    if (/<html\b|<!doctype/i.test(source.slice(0, 2000))) throw Unreadable("No data was found inside this HTML file. It should be the page as exported, or hold a table.");
    return Promise.resolve(["text", [delimited(source, delimiter(source))], {}]);
  }
  // three small ones the rules of the other files ask too
  function has(o: Loose, k: string) { return Object.prototype.hasOwnProperty.call(o, k); }
  function pgLow(t: string | null) { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }
  var I_MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return {
    entire, round, clean, RULED, factRun, fact, forgetCells, isNum, saysIn, text, delimiter, coveredIn, mergesOf, coversOf, coversIn, NS, PLAIN,
    formatKind, formatOf, figureKind, formats, bookForms, formatted, strings, sheet, wears1, worn, sheetNames, beside, listed, Unreadable, NOT_BOOK,
    isRecord, starts, OLD, OTHER, openDoc, readFile, has, pgLow, I_MON3,
  };
}
