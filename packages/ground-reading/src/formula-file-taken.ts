// A formula as a spreadsheet file holds it, become the app's own, and why one keeps the figure its file saved. A file writes a formula as the app does (the same names, A1, per cents, TRUE and
// FALSE), so what differs is the mark a file puts before a newer function's name, and where a reference stands here. The table kept from a sheet leaves rows out (a title over it, a total under it)
// and may hold its columns in another order, so every reference is said anew by the reader's own map and still means the cell it meant; where one cannot (a cell the table does not hold, a range
// that is not one run of cells here) the formula keeps the file's figure. Never one that looks right and means another row.
//   come(text, o) -> { fm: the formula from its "=" on, ff: 1 where the app does not work it out (its cell keeps the file's figure), why }
//     o.row(r), o.col(c): where the sheet's row r and column c stand here, from 0 (-1: not in the table); rows keep the file's order
//     o.days(c): whether column c here shows months where the file holds days (left out: none does)
//     o.at: [the row and the column of the sheet the formula stands in, those it stands in here]: ROW and COLUMN are said anew by it (`here`); left out: the same
//     o.text(r, c): the words of a cell here (a form TEXT reads from one)
//     o.names: set here, whether TEXT writes a month's or a day's name in it (2: a short one)
//     o.name, o.table, o.sheet, o.run: the workbook round the sheet (below); without them every other sheet is kept
//     why: "" | "part:NAME" a part of it the app does not take (one more, or a form, a unit it does not know) | "fn:NAME" a function the app does not know | "name:WORD" a name of the workbook |
//          "sheet" another file, "sheet:Name" a sheet that is no tab here | "circle" | "cell" a cell the table does not hold | "order" a range that is not one here: its rows or columns stand
//          otherwise | "column" a whole column or row | "day" it reads the column of months | "read" it cannot be read
//   kept(text)    -> why a formula keeps the figure its file saved, as far as its own words say it: { fn: a function the app does not know } | { name: a name of the workbook } | { sheet: its
//                    name, or true } another sheet | { file: true } another file | { column: true } | { part: a function whose parts the app does not take } | {} (nothing of it in the words)
//   bare(text)    -> a formula without a file's own marks; here(f, g, P): ROW and COLUMN said anew; placed(text): whether a formula of a part of a file's sheet may be worked out where that stands
//   odd(tree, o)  -> the function whose parts the app does not take as they are written, "" where it takes them all; some(tree, fn): whether a part of a formula is what `fn` says
// What a file's formula says beyond its own sheet's cells is made the app's own before the rest reads it; text in, text out, or why the file's figure is kept:
//   o.name(WORD)  -> what a name of the workbook stands for ("Rates!$B$2", "0.2"), null where it is none
//   o.table(NAME) -> a table of the workbook ("": the one the formula stands in): { sheet: its sheet's name, r0, r1: its first and last row from 0, headings and totals with them, c0: its first
//                    column, cols: [its columns' names], head, foot: how many rows of headings and of totals, filtered: the file's filter leaves rows of it out }, null where it is none
//   o.sheet(name) -> null (no sheet of that name came in as a tab that stands as it does in its file) | { own: true } this very sheet | { circle: true } | { id: the tab's id, mark: its shape's }
//   o.run(a, b)   -> the names of the sheets from a to b in the workbook's order, null where they are not two of its sheets
// A name is read as what it stands for; a table's column (tblPeople[Salary], [@Salary], tblPeople[[#Totals],[Salary]]) as the cells it names; a cell or an area of another sheet as that tab's
// ('#id'!B2), a run of sheets (Jan:Jun!B6) as one term a sheet. A sheet that is no tab here, another file, and a tab that reads this one already keep the file's figure.
// It has no reader of a formula of its own: the one engine's are handed in (`TakenAsk`), and so are the links' (a term that names another sheet), which stand in the old formula.js until they move.

type Loose = any;
type Tree = Record<string, any>;                                      // a formula, or a part of one, as the engine reads it
type Token = Record<string, any>;                                     // one sign of a formula, with where it begins and ends (`a`, `b`)
export interface Table { sheet: string | null; r0: number; r1: number; c0: number; cols: string[]; head: number; foot: number; filtered?: unknown }
export interface Tab { own?: boolean; circle?: boolean; id?: string; mark?: string }
export type At = [row: number, column: number, rowHere: number, columnHere: number];
// What `odd` asks of the workbook round a formula, and what it notes there (`names`, `asks`).
export interface Round {
  text?: (row: number, column: number) => unknown; sheet?: (name: string) => Tab | null; stands?: boolean; all?: unknown; named?: unknown; asks?: string[]; names?: number | boolean;
}
export interface Book extends Round {
  row(r: number): number; col(c: number): number; days?: (column: number) => unknown; at?: At; arr?: unknown;
  name?: (word: string) => string | null | undefined; table?: (name: string, at?: At) => Table | null; run?: (a: string, b: string) => string[] | null;
}
export interface Came { fm: string; ff: number; why: string }
export interface Kept { fn?: string; name?: string; sheet?: string | true; file?: true; column?: true; part?: string }
// A formula with its names, tables and other sheets read, and the words before the other sheets were; or why the file's figure is kept.
type Beyond = { why: string; f: string; f0?: undefined } | { why?: undefined; f: string; f0: string };
export interface TakenAsk {
  at: { read: Loose };                                                // what the canvas hands the engine, its limits among it: asked each time, for it comes later
  // the engine's own readers
  engine: {
    FNS: Record<string, Loose[]>; LATER: string[]; REFS: Record<string, number>; colAZ(c: number): string; refSay(ref: Loose): string; fForm(form: string): Loose;
    fmLex(f: string): Token[] | null; fmTree(f: string): Tree; fmKnown(f: string): boolean; fmSingle(f: string): string;
    fmSay(f: string, one: (t: Token) => string | null, two: (a: Token, b: Token) => string | null): string;
  };
  // the links' helpers
  links: {
    fmMask(f: string): string; sheetSay(name: Loose): string; sheetEach(f: string, fn: (a: string, b: string | undefined, area: string) => string | null): string; runArea(area: string, b: Loose): string;
    NAME1: string; AREA_RE: string;
  };
}

export function fileFormula(ask: TakenAsk) {
  var AT = ask.at, FNS = ask.engine.FNS, LATER = ask.engine.LATER, REFS = ask.engine.REFS, colAZ = ask.engine.colAZ, refSay = ask.engine.refSay, fForm = ask.engine.fForm, fmLex = ask.engine.fmLex,
    fmTree = ask.engine.fmTree, fmKnown = ask.engine.fmKnown, fmSingle = ask.engine.fmSingle, fmSay = ask.engine.fmSay;
  var fmMask = ask.links.fmMask, sheetSay = ask.links.sheetSay, sheetEach = ask.links.sheetEach, runArea = ask.links.runArea, NAME1 = ask.links.NAME1, AREA_RE = ask.links.AREA_RE;
  var SPEC: Record<string, number> = { "#all": 1, "#data": 1, "#headers": 1, "#totals": 1, "#this row": 1 };
  // what stands between a table's brackets from the one at `i` on: { items: [a column's name, a part (#Totals), ":" between two columns], row: this row alone (@), end: the place after it }; a ' before a letter means the letter itself
  function fmSpec(f: string, i: number): { items: string[]; row: boolean; end: number } | null {
    var n = f.length, j = i + 1, d = 1, inner = "", items: string[] = [], row = false, cur: string | null = null, ch;
    for (; j < n && d; j++) { ch = f.charAt(j); if (ch === "'" && j + 1 < n) { inner += ch + f.charAt(++j); continue; } if (ch === "[") d++; else if (ch === "]" && !--d) break; inner += ch; }
    if (d) return null; var plain = function (t: string) { return t.replace(/'([\s\S])/g, "$1").trim(); };
    if (!/(^|[^'])\[/.test(inner)) { inner = inner.trim(); if (inner.charAt(0) === "@") { row = true; inner = inner.slice(1); } if (plain(inner)) items.push(plain(inner)); return { items: items, row: row, end: j + 1 }; }
    for (var k = 0; k < inner.length; k++) {
      ch = inner.charAt(k); if (cur !== null) { if (ch === "'" && k + 1 < inner.length) { cur += ch + inner.charAt(++k); continue; } if (ch === "]") { if (plain(cur)) items.push(plain(cur)); cur = null; } else cur += ch; continue; }
      if (ch === "[") cur = ""; else if (ch === "@") row = true; else if (ch === ":") items.push(":");
    }
    return { items: items, row: row, end: j + 1 };
  }
  function fmTables(f: string, o: Book): { why: string; f?: undefined } | { why?: undefined; f: string } {
    var mask = fmMask(f), out = "", last = 0, i = 0, why = "", n = mask.length;
    while (i < n && !why) {
      if (mask.charAt(i) === "'") { var q = mask.indexOf("'", i + 1); if (q < 0) break; i = q + 1; continue; }      // a sheet's name in quotes
      if (mask.charAt(i) !== "[") { i++; continue; }
      var a = i; while (a > 0 && /[A-Za-z0-9_.\\\u00C0-\uFFFF]/.test(mask.charAt(a - 1))) a--;
      var name = f.slice(a, i); if (/[!\]]/.test(mask.charAt(a - 1)) || (name && !/^[A-Za-z_\\\u00C0-\uFFFF]/.test(name))) { i++; continue; }      // "[1]Sheet1!A1", a cell of another file
      var sp = fmSpec(f, i); if (!sp) break; var j = sp.end - 1, items = sp.items, row = sp.row, at = o.at, t = (o.table ? o.table(name.toUpperCase(), at) : null)!;
      if (!name && /^[A-Za-z0-9_'\u00C0-\uFFFF]/.test(f.charAt(sp.end))) { i = sp.end; continue; }      // "[1]Sheet1!A1" after a sign
      if (!t) { why = name ? "name:" + name.toUpperCase() : "read"; break; }      // a table the workbook does not name, or a cell that stands in none
      var part: Record<string, number> = {}, cols: number[] = [], rng = false, bad = false; items.forEach(function (x) { var lo = x.toLowerCase(); if (x === ":") rng = true; else if (SPEC[lo]) { if (lo === "#this row") row = true; else part[lo] = 1; } else { var k = t.cols.map(function (c) { return String(c).toLowerCase(); }).indexOf(lo); if (k < 0) bad = true; else cols.push(k); } });
      if (bad || cols.length > 2 || (cols.length === 2 && !rng)) { why = "name:" + (name || "TABLE").toUpperCase(); break; }
      var c0 = t.c0 + (cols.length ? Math.min.apply(null, cols) : 0), c1 = t.c0 + (cols.length ? Math.max.apply(null, cols) : t.cols.length - 1), d0 = t.r0 + t.head, d1 = t.r1 - t.foot, r0, r1;
      if (row) { if (!at || at[0] < d0 || at[0] > d1) { why = "cell"; break; } r0 = r1 = at[0]; }
      else if (part["#all"]) { r0 = t.r0; r1 = t.r1; } else if (part["#headers"] || part["#totals"]) { r0 = part["#headers"] ? t.r0 : part["#data"] ? d0 : d1 + 1; r1 = part["#totals"] ? t.r1 : part["#data"] ? d1 : d0 - 1; }
      else { r0 = d0; r1 = d1; }
      if (r1 < r0 || c1 < c0) { why = "cell"; break; }
      if (t.filtered && /(^|[^A-Za-z0-9_.])(SUBTOTAL|AGGREGATE)\s*\(/i.test(mask)) { why = "part:SUBTOTAL"; break; }      // which rows the file's filter leaves out is not known here: what counts the rows that show keeps the file's figure
      var own = o.sheet && t.sheet != null ? o.sheet(t.sheet) : { own: true }, pre = own && own.own ? "" : sheetSay(t.sheet) + "!", cell = function (c: number, r: number) { return "$" + colAZ(c) + (row ? "" : "$") + (r + 1); };
      out += f.slice(last, a) + pre + cell(c0, r0) + (r1 > r0 || c1 > c0 ? ":" + cell(c1, r1) : ""); last = i = j + 1;
    }
    return why ? { why: why } : { f: out + f.slice(last) };
  }
  function fmBeyond(f: string, o: Book): Beyond {
    var why = "", i, mask: string, T0 = o.table && f.indexOf("[") >= 0 ? fmTables(f, o) : null; if (T0 && T0.why) return { why: T0.why, f: f }; if (T0) f = T0.f!;
    // the workbook's names, as what they stand for (a name inside a name too, a few times over)
    for (i = 0; i < 4 && o.name; i++) {
      var any = false; mask = fmMask(f).replace(/'(?:[^']|'')*'/g, function (x) { return new Array(x.length + 1).join("'"); });
      f = f.replace(/[A-Za-z_\\][A-Za-z0-9_.\\]*/g, function (w: string, at: number): string {
        if (mask.substr(at, w.length) !== w || /[A-Za-z0-9_.$!'\]\[]/.test(mask.charAt(at - 1)) || /^\s*[(!\[]/.test(mask.slice(at + w.length)) || /^(?:[A-Za-z]{1,3}[0-9]{1,7}|TRUE|FALSE)$/i.test(w)) return w;
        var d = o.name!(w.toUpperCase()); if (typeof d !== "string" || !d.trim()) return w; d = d.trim().replace(/^=/, ""); any = true;
        return new RegExp("^(?:(?:'(?:[^']|'')+'|" + NAME1 + "(?::" + NAME1 + ")?)!)?" + AREA_RE + "$|^[0-9.]+$").test(d) ? d : "(" + d + ")";
      });
      if (!any) break; if (o.table && f.indexOf("[") >= 0) { T0 = fmTables(f, o); if (T0.why) return { why: T0.why, f: f }; f = T0.f!; }
    }
    var f0 = f; if (fmMask(f).indexOf("!") < 0) return { f: f, f0: f0 };      // `f0`: the words with the names read, which a kept figure shows
    f = sheetEach(f, function (a, b, area): string | null {
      if (why || /^\[/.test(a)) return null; var L = b ? (o.run ? o.run(a, b) : null) : [a], out: string[] = []; if (!L || !L.length) { why = "sheet:" + a; return null; }
      L.forEach(function (name) { var s = o.sheet ? o.sheet(name) : null; if (why) return; if (!s) why = "sheet:" + name; else if (s.circle) why = "circle"; else out.push(s.own ? runArea(area, b) : "'#" + s.id + (s.mark ? "~" + s.mark : "") + "'!" + runArea(area, b)); });
      return why ? null : out.join(",");
    });
    return why ? { why: why, f: f0 } : { f: f, f0: f0 };
  }
  var FILE_MARK = /_xl(?:fn|ws|udf)\./gi, WHOLE = /(^|[^A-Za-z0-9_.$!])\$?(?:[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|[0-9]{1,7}:\$?[0-9]{1,7})(?![A-Za-z0-9_.(!])/;
  // a file's own marks taken off: before a later function's name, before the names a formula gives itself (_xlpm., _xlop. for one that may be left out: [y] where it is given), before a function
  // handed on by its name (_xleta.); "_xlfn.SINGLE(A2:A9)" is @A2:A9 and "_xlfn.ANCHORARRAY(D2)" is D2#
  function fmBare(text: unknown): string {
    var f = String(text), Q: string[] = [], i, j, d, m: RegExpExecArray | null, re = /_xlfn\.(SINGLE|ANCHORARRAY)\(/i; f = f.replace(/"(?:[^"]|"")*"|'(?:[^']|'')*'/g, function (x) { return "\u0001" + (Q.push(x) - 1) + "\u0001"; });
    while ((m = re.exec(f))) { for (i = m.index + m[0].length, d = 1, j = i; j < f.length && d; j++) d += f.charAt(j) === "(" ? 1 : f.charAt(j) === ")" ? -1 : 0; if (d) break; f = f.slice(0, m.index) + (/^s/i.test(m[1]) ? "@" + f.slice(i, j - 1) : f.slice(i, j - 1) + "#") + f.slice(j); }
    f = f.replace(/([(,]\s*)_xlop\.([\p{L}_][\p{L}\p{N}_.]*)(?=\s*,)/giu, function (x: string, a: string, b: string, at: number, all: string) { return new RegExp("_xlop\\." + b.replace(/\./g, "\\.") + "(?![\\p{L}\\p{N}_.])", "iu").test(all.slice(0, at)) ? x : a + "[" + b + "]"; }).replace(/_xl(?:pm|op|eta)\./gi, "").replace(FILE_MARK, "");
    return f.replace(/\u0001(\d+)\u0001/g, function (x: string, k: string) { return Q[+k]!; });
  }
  function fmCome(text: unknown, o: Book): Came {
    var f = fmBare("=" + String(text == null ? "" : text).replace(/^\s*=/, "")), said = f, lost: boolean | "order" = false, i;
    var plain = f, keep = function (why: string): Came { return { fm: (said.indexOf("'#") >= 0 ? plain : said).slice(0, AT.read.LIMITS.fm), ff: 1, why: why }; };      // a kept figure shows the file's own words, never a term of this app
    if (f.length > AT.read.LIMITS.fm) return keep("read");
    if (f.indexOf("'#") >= 0) return keep("sheet");      // (no file writes a term of this app)
    var far0 = fmBeyond(f, o); if (far0.why) { said = plain = far0.f; return keep(far0.why); } f = far0.f; plain = far0.f0!; if (f.length > AT.read.LIMITS.fm) return keep("read");      // names, a table's columns and other sheets, made the app's own first
    var bare = f.replace(/"(?:[^"]|"")*"/g, '""'), T = fmLex(f)!; if (!T || !T.length) return keep(/[\[!]/.test(bare) ? "sheet" : WHOLE.test(bare) ? "column" : "read");      // "[1]Sheet1!A1": a cell of another file
    if (T.some(function (t) { return t.k === "sheet" || (t.k === "op" && t.v === "!"); })) return keep("sheet");
    if (WHOLE.test(bare)) return keep("column");
    var day = false, at = function (t: Token) { var r = o.row(t.r), c = o.col(t.c); if (!(r >= 0) || !(c >= 0)) { lost = true; return null; } if (o.days && o.days(c)) day = true; return { r: r, c: c, ar: t.ar, ac: t.ac }; };
    var g = fmSay(f, function (t) { var x = at(t); return x ? refSay(x) : null; }, function (a, b) {
      var x = at(a), y = at(b); if (!x || !y) return null;
      // one run of cells here too: as many rows and columns apart as in the file, and every column between them in its place
      if (b.r < a.r || b.c < a.c || y.r - x.r !== b.r - a.r || y.c - x.c !== b.c - a.c) { lost = lost || "order"; return null; }
      for (i = a.c + 1; i < b.c; i++) if (o.col(i) !== x.c + (i - a.c)) { lost = lost || (o.col(i) < 0 ? true : "order"); return null; }
      return refSay(x) + ":" + refSay(y);
    });
    if (lost) return keep(lost === "order" ? "order" : "cell");
    if (day) { said = g; return keep("day"); }      // it reads the column that shows months here, where the file holds days: its figure is the file's until the day itself is kept
    o.names = false; said = g; if (fmKnown(g)) { var odd = fmOdd(fmTree(g), o); if (odd) return keep("part:" + odd); if (o.at) g = fmHere(f, g, o.at); if (!o.arr) g = fmSingle(g); return g.length > AT.read.LIMITS.fm ? keep("read") : { fm: g, ff: 0, why: "" }; }
    var why = "read"; T.some(function (t, k) {
      if (t.k !== "id" || t.v === "TRUE" || t.v === "FALSE") return false; var fn = T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "(";
      if (fn && Object.prototype.hasOwnProperty.call(FNS, t.v)) return false; why = (fn ? "fn:" : "name:") + t.v; return true;
    });
    return keep(why);
  }
  // ROW and COLUMN say where a cell stands, and a table kept from a sheet may stand higher than it did there (a title over it left out): each is said anew with what lies between, as a
  // reference is, so the formula stays alive and follows: "=ROW()-3" of the sheet's row 4 is "=ROW()-1" in row 2 here. Two taken from each other by the same way need nothing: "=ROW()-ROW($A$1)".
  // `f` as the file has it, `g` the same with its references said anew, `P` [the row and column there, those here]
  function fmHere(f: string, g: string, P: At): string {
    var T = fmLex(f)!, U = fmLex(g)!, L: { i: number; z: number; k: number; col: boolean; out?: boolean }[] = [], out = "", last = 0; if (!T || !U || T.length !== U.length) return g;
    var is = function (t: Token | undefined, v: string[]) { return !!t && t.k === "op" && v.indexOf(t.v) >= 0; }, tight = ["*", "/", "^", "%"];
    U.forEach(function (t, i) {
      var col = t.v === "COLUMN", a = i + 2, z, k; if (t.k !== "id" || (t.v !== "ROW" && !col) || !is(U[i + 1], ["("])) return; z = is(U[a], [")"]) ? a : U[a] && U[a].k === "ref" ? (is(U[a + 1], [":"]) ? a + 3 : a + 1) : 0; if (!z || !is(U[z], [")"])) return;
      k = z === a ? P[col ? 1 : 0] - P[col ? 3 : 2] : col ? T[a].c - U[a].c : T[a].r - U[a].r; if (k) L.push({ i: i, z: z, k: k, col: col });
    });
    L.forEach(function (x, n) {
      var y = L[n + 1], free = !is(U[x.i - 1], ["-"].concat(tight)); if (x.out) return;
      if (y && free && y.i === x.z + 2 && is(U[x.z + 1], ["-"]) && y.k === x.k && y.col === x.col && !is(U[y.z + 1], tight)) { y.out = true; return; }
      var a = U[x.i].a, b = U[x.z].b, by = x.k, own: Loose = U[x.z + 2]; if (free && is(U[x.z + 1], ["+", "-"]) && own && own.k === "n" && !is(U[x.z + 3], tight)) { by += U[x.z + 1].v === "-" ? -own.v : own.v; own = own.b; } else own = 0;
      var say = g.slice(a, b) + (by ? (by > 0 ? "+" : "") + +by.toPrecision(15) : ""); out += g.slice(last, a) + (own || (free && !U[x.z + 1] && U[x.i].a === 1) ? say : "(" + say + ")"); last = own || b;
    });
    return out + g.slice(last);
  }
  function fmSome(x: Loose, fn: (part: Tree) => unknown): boolean { return !!x && !!x.k && (fn(x) || fmSome(x.a, fn) || fmSome(x.b, fn) || fmSome(x.f, fn) || (x.args || []).some(function (y: Tree) { return fmSome(y, fn); })); }
  // the function whose parts the app does not take as they are written: too few or too many, a form TEXT does not know, a unit or a way that is none here; "" where it takes them all.
  // `o.text(r, c)` a cell's words
  var ODD: Record<string, [part: number, words: string[]]> = { DATEDIF: [2, ["D", "M", "Y", "YM", "YD"]], WEEKDAY: [1, ["1", "2", "3", "11", "12", "13", "14", "15", "16", "17"]] };
  // whether the cells OFFSET or INDIRECT names here are those it named in its file: the sheet must stand here as it does there (`o.stands`), and what INDIRECT reads by words must be an
  // address, of this sheet or of a sheet that is a tab here (`o.sheet`); words worked out by a formula only where every sheet of the file is a tab (`o.all`) and the file gives no names (`o.named`).
  // The tabs so named are noted (`o.asks`), as those a formula names itself are read off its text
  function fmStays(y: Tree, o: Round): boolean {
    var c = y.args[0], T: string | null, m, q; if (o.stands === false) return false; if (y.n === "OFFSET" || !c) return true; T = c.k === "s" || c.k === "n" ? String(c.v) : c.k === "ref" && o.text ? String(o.text(c.r, c.c)) : null;
    if (T === null || (c.k === "ref" && !T)) return !o.named && (!!o.all || !fmSome(c, function (x) { return x.k === "s" && x.v.indexOf("!") >= 0; }));
    m = /^\s*(?:(?:'((?:[^']|'')+)'|([^'!]+))!)?([^!]+?)\s*$/.exec(T); if (!m || !/^(?:\$?[A-Z]{1,3}\$?[0-9]{1,7}(?::\$?[A-Z]{1,3}\$?[0-9]{1,7})?|\$?[A-Z]{1,3}:\$?[A-Z]{1,3}|\$?[0-9]{1,7}:\$?[0-9]{1,7}|R(?:\d+|\[-?\d+\])?(?:C(?:\d+|\[-?\d+\])?)?(?::R?(?:\d+|\[-?\d+\])?(?:C(?:\d+|\[-?\d+\])?)?)?)$/i.test(m[3])) return false;
    if (!m[1] && !m[2]) return true; q = o.sheet ? o.sheet(m[1] ? m[1].replace(/''/g, "'") : m[2].trim()) : null; if (!q || q.circle) return false; if (q.id && o.asks) o.asks.push(q.id); return true;
  }
  // whether a formula of a part of a file's sheet, its references said from that part's first cell (a table on a slide), may be worked out there: a later function that names cells by a distance or by
  // words, or asks which sheet it is, means the sheet it came from, and one with more or fewer parts than it takes is the file's
  function fmPlaced(text: string): boolean { return fmKnown(text) && !fmSome(fmTree(text), function (y) { return y.k === "fn" && LATER.indexOf(y.n) >= 0 && (REFS[y.n] === 1 || /^(CELL|SHEETS?)$/.test(y.n) || y.args.length < FNS[y.n][0] || y.args.length > FNS[y.n][1]); }); }
  // `o.names` is set where TEXT writes a day's or a month's name in it: whose names they are is the workbook's (formula-language-workbook-writes.ts)
  function fmOdd(x: Tree, o?: Loose): string {
    o = o || {}; var bad = "", text = o.text; fmSome(x, function (y) {
      if (y.k !== "fn") return false; var F = FNS[y.n], c, T, u = ODD[y.n]; if (y.args.length < F[0] || y.args.length > F[1]) return !!(bad = y.n);
      if (u && (c = y.args[u[0]]) && (c.k === "s" || c.k === "n") && u[1].indexOf(String(c.v).toUpperCase()) < 0) return !!(bad = y.n);
      if (REFS[y.n] && !fmStays(y, o)) return !!(bad = y.n);
      if (y.n === "CELL" && (o.stands === false || y.args.length < 2 || y.args[0].k !== "s" || !/^(address|col|row|contents|type)$/i.test(y.args[0].v.trim()))) return !!(bad = y.n);      // (without a cell named the file means the one last changed there; of a cell's look the app says nothing)
      if (/^SHEETS?$/.test(y.n) && !o.all) return !!(bad = y.n);      // (the sheets are counted here as there only where each of them is a tab)
      if (y.n !== "TEXT") return false; c = y.args[1]; T = c.k === "s" || c.k === "n" ? String(c.v) : c.k === "ref" && text ? String(text(c.r, c.c)) : null; if (T === null) return !!(bad = y.n);
      T = fForm(T); if (T.bad) return !!(bad = y.n); if (T.names) o.names = Math.max(o.names || 0, T.names); return false;
    });
    return bad;
  }
  function fmKept(text: any): Kept {
    var T = (typeof text === "string" ? fmLex(text) : null)!, out: Kept = {}, sh = -1; if (!T) return typeof text === "string" && /\[[^\]]*\][^!]*!/.test(text.replace(/"(?:[^"]|"")*"/g, '""')) ? { file: true } : out;      // "[1]Sheet1!A1": another file
    var un = T.filter(function (t, k) { return t.k === "id" && T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "(" && !Object.prototype.hasOwnProperty.call(FNS, t.v); })[0]; if (un) return { fn: un.v };      // a function the app does not know says so first, whatever it reads
    if (T.some(function (t, k) { if (t.k === "sheet" || (t.k === "op" && t.v === "!")) { sh = t.k === "sheet" ? k : k - 1; return true; } return false; })) {      // the sheet's own name where the words give it
      var st = T[sh], nm = st && st.k === "sheet" ? text.slice(st.a + 1, st.b - 1).replace(/''/g, "'") : st && (st.k === "id" || st.k === "ref") ? text.slice(st.a, st.b) : ""; return /^\[/.test(nm) ? { file: true } : { sheet: nm || true };
    }
    if (WHOLE.test(text.replace(/"(?:[^"]|"")*"/g, '""'))) return { column: true };
    var colon = function (x: Token | undefined) { return !!x && x.k === "op" && x.v === ":"; };      // "B:B" is a whole column, never a name B
    T.some(function (t, k) { if (t.k !== "id" || t.v === "TRUE" || t.v === "FALSE") return false; var fn = T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "("; if (fn && Object.prototype.hasOwnProperty.call(FNS, t.v)) return false; if (!fn && /^[A-Z]{1,3}$/.test(t.v) && (colon(T[k + 1]) || colon(T[k - 1]))) { out = { column: true }; return false; } out = fn ? { fn: t.v } : { name: t.v }; return true; });
    if (out.fn || out.name || out.column || !fmKnown(text)) return out; var odd = fmOdd(fmTree(text)); return odd ? { part: odd } : out;
  }
  return { come: fmCome, kept: fmKept, here: fmHere, bare: fmBare, placed: fmPlaced, odd: fmOdd, some: fmSome };
}
