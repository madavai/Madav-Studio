/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
*/
// The formula rules (PORTAL.formula; step DA4a1 of docs/plan-data.md, Part A, A7: "One engine: the table engine of slides and
// dashboards is the one sheet engine; its formula rules move into one file read by all three surfaces"). The owner, 21 December 2026:
// "Allow this one move": the rules of a table's formulas (plan step N15c) stand here, moved word for word out of
// templates/canvas/tables.js, which keeps its names (`tcalc`, `tres`, `tput`, `formula`, ...) as thin calls of these. Slides,
// dashboards and the Data Factory (a handmade sheet, PORTAL.cells) work a formula out by these rules alone: never a second formula
// engine. Values in, values out: no element, no store; the one clock read is TODAY's, as it was.
//
// This file is the first part of the canvas (templates/canvas/parts.txt), so it is read before the canvas wherever the canvas is
// read: the app, a downloaded file, the checks. It reads a figure and a date as the table does: the table's own readers and the
// canvas's limits are handed in once by the canvas (`reads`, asked when a rule is first used), never a second reader of a figure or
// a date: LIMITS (`cell`, `fm`), MON, DAY0, RUNS_ON (the names that follow one another), tnum, tdate, tdOf, dayNo, roundUp, apartBy3.
//
//   reads(fn)           the canvas hands in `fn`, which answers those readers by their names
//   tcalc, tres, tput   as written below; has(q): whether a table holds a formula the app works out
//   live(src), moved(text, rows, cols, n0, m0)   a table's formulas worked out when asked, and a formula after its lines moved (step
//     DA4a3: a sheet of 250,000 rows), written where they stand below; sorted(text, r, to, n0, m0) after a sort (step TE1c)
//   known, shift, snap, follow, dated, names, errors, addr, at: the table's `formula` (below)
//   lex, say, ref, colNo, colAZ, numSay: a formula's letters, its references said anew, a reference's words, a column's letters and
//     back, a figure as a formula writes it
//   all: every function's name (`names` stays N15c's); in the app alone (step DA4b): cards, parts, write, told, term, shown, refs,
//     why, about: a formula as picks and back, written where they stand below; insert (step DA4b2): a cell's name clicked into it
//     out (step DA4g2): a formula as a spreadsheet file carries it, or null where the file cannot (its cell then its result)
//   away(host), home, spoken, fars (step FS2): a column of another data source, a term of its own, written where it stands below
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var from = null, LIMITS, MON, DAY0, RUNS_ON, tnum, tfig, tdate, tdOf, dayNo, roundUp, apartBy3;
  function ready() {
    if (LIMITS) return; var H = from();
    LIMITS = H.LIMITS; MON = H.MON; DAY0 = H.DAY0; RUNS_ON = H.RUNS_ON; tnum = H.tnum; tfig = H.tfig; tdate = H.tdate; tdOf = H.tdOf; dayNo = H.dayNo; roundUp = H.roundUp; apartBy3 = H.apartBy3;
  }
  // ---- a table's formulas (plan step N15c; the owner's observations 84 and 85: "formulas (=SUM, AVERAGE, MIN, MAX, COUNT, IF, per
  // cent, cell references A1 and B2:B9, worked out live)", "The common set"). What is kept is values: a cell's formula is its text
  // (`fm`, from its "=" on) beside the words it shows (`t`: its result as it was last worked out); `ff` 1 says a formula the app does
  // not work out, whose `t` is the result a file saved ("from the file"). A formula is data read by fixed rules: letters are read
  // into a tree by one small reader, and the tree is worked out by the lines of one table (`FNS`); nothing of it is ever run as a
  // script, and it reaches nothing but the cells of its own table. Columns are lettered and rows numbered as the table stands (its
  // header row is row 1). A cell says what went wrong, as a spreadsheet does: #REF! (a cell that is not there), #DIV/0!, #NAME? (a
  // name the table does not know), #VALUE! (words where a figure is needed), #N/A (nothing found), #NUM!, #CYCLE! (it points back at
  // itself), #ERROR! (it cannot be read). A new function is a line of `FNS`, never code in a screen.
  //   tcalc(q)  -> for each cell with a formula the app works out: { v: its value, t: the words it shows }, else null ([[...]])
  //   tres(q)   -> the table with every formula's result as its cell's words (itself where it has no formula): what `tsay`, `tlook`,
  //                `tshow` and the writer read, so a result is written by its cell's format, filtered, sorted and totalled
  //                a table that says `days` (a handmade sheet, whose cells keep no format: step DA4b) has a formula that answers a day
  //                written as a day ("15 Mar 2026")
  //   tput(q)   -> the results written into the cells' words in place (the editing screen, at each change): true when one changed
  //   formula   -> { known(text), shift(text, rows, cols), snap(q), follow(q, snap, sort?), addr(r, c), at(words), names, dated(q, r, c) }
  var FERR = ["#REF!", "#DIV/0!", "#NAME?", "#VALUE!", "#N/A", "#NUM!", "#CYCLE!", "#ERROR!", "#SPILL!", "#CALC!"];      // (the last two, step FN2: an answer of several cells has something in its way; an answer that holds nothing)
  // `q` (step MN1): why, where the word alone would say another reason: ["few" | "many", a function, how many parts it takes], ["row" | "col", which was asked, how many there are], ["cells"]; of an answer of several cells (step FN2) what is in its way:
  // ["cell", row, column, its words] | ["merge", row, column] | ["lies", row, column, the row and the column of the formula it belongs to] | ["foot", how many rows more] the total row | ["room", how many rows more, how many columns more]; ["none"] nothing answered; ["hash", row, column] no such answer stands there
  // `why` (step WB1b): what a place says of it on its hover, a sheet taken out ("tabgone") or one whose cells stand elsewhere ("moved"), columns its page does not show side by side ("order")
  function fE(e, q, why) { var o = { e: e }; if (q) o.q = q; if (why) o.why = why; return o; }
  function isE(v) { return v !== null && typeof v === "object" && typeof v.e === "string"; }
  function isR(v) { return v !== null && typeof v === "object" && (v.core !== undefined || Array.isArray(v.g)); }
  // a range that goes on past its table's last row or column (step FN3, OFFSET and INDIRECT): `core` the cells that are there, `high` and `wide` how far it was asked. What passes empty cells by reads the
  // core alone and a count of them is arithmetic; what needs each cell in its place asks `g`: they are there, empty, as many as were asked, or, over MOST_CELLS of them, it is refused in words: never fewer in silence
  var MOST_CELLS = 2000000, OVER = "It names more than 2,000,000 cells, too many to go through one by one. Name fewer rows or columns.", BIG = "The answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit. Divide it by a thousand or a million inside the formula.";
  // a rule that stops by a fault of its own (step FN3) says so in its own cell; the sheet, a Save and a slide's table stand as they are. The fault is never swallowed: the page hears it, once for each kind
  var BROKE = "The app could not work this formula out: the fault is the app's own. The rest of the sheet stands. Try the formula written another way.", HEARD = {};
  function fBroke(e) { var k = String(e && e.message); if (!HEARD[k]) { HEARD[k] = 1; Promise.resolve().then(function () { throw e; }); } return fE("#ERROR!", null, BROKE); }
  function fWider(q, high, wide) {
    var core = q.g, all = null, o = { core: core, high: high, wide: wide, fig: q.fig, own: q.own, tx: q.tx };
    Object.defineProperty(o, "g", { get: function () {
      if (all) return all; if (high * wide > MOST_CELLS) throw { over: 1 }; var none = [], i; while (none.length < wide) none.push(null); all = new Array(high); LOOKED += core.length;
      for (i = 0; i < high; i++) all[i] = !core[i] ? none : core[i].length === wide ? core[i] : core[i].concat(none.slice(core[i].length)); return all;
    } }); return o;
  }
  function colNo(s) { var n = 0; s = s.toUpperCase(); for (var i = 0; i < s.length; i++) n = n * 26 + s.charCodeAt(i) - 64; return n - 1; }
  function colAZ(c) { var s = ""; c++; while (c > 0) { s = String.fromCharCode(65 + (c - 1) % 26) + s; c = Math.floor((c - 1) / 26); } return s; }
  // a whole column (C:C, $C:$C, A:C) or whole rows (2:2, 2:4) named in a formula (step WC1): two ends as any range's, each marked `all`: "col" stands from the first row to END,
  // "row" from the first column to END, held there as by a `$`, so what follows a cell never moves them; where they begin and end in the table is asked as they are read (`boxOf`)
  var END = 1e9;
  function refSay(r) { if (r.all) return r.all === "col" ? (r.ac ? "$" : "") + colAZ(r.c) : (r.ar ? "$" : "") + (r.r + 1); return (r.ac ? "$" : "") + colAZ(r.c) + (r.ar ? "$" : "") + (r.r + 1); }
  // a formula's letters as tokens, each with its place in the text ([a, b)); null where a letter is none of a formula's
  // (step FN2) names a formula gives itself, by LET and by LAMBDA: a name begins with a letter of any language, one in brackets may be left out where the formula is called
  var GIVES = /\b(?:LET|LAMBDA)\s*\(/i, WORD1 = /^[\p{L}_][\p{L}\p{N}_.]*/u;
  function fmLex(s) {
    var out = [], i = 1, n = s.length, m, rest, ap, named = GIVES.test(s);
    while (i < n) {
      var ch = s.charAt(i);
      if (/\s/.test(ch)) { i++; continue; }
      if (out.length >= 400) return null;
      rest = s.slice(i, i + 260);
      if (ch === '"') { var j = i + 1, t = ""; for (;;) { if (j >= n) return null; if (s.charAt(j) === '"') { if (s.charAt(j + 1) === '"') { t += '"'; j += 2; continue; } break; } t += s.charAt(j); j++; } out.push({ k: "s", v: t, a: i, b: j + 1 }); i = j + 1; continue; }
      if (ch === "'" && (m = /^'((?:[^']|'')+)'\[((?:[^\]]|\]\])+)\]/.exec(s.slice(i, i + 600)))) { out.push(Object.assign({ k: "far", a: i, b: i + m[0].length }, farOf(m[1], m[2]))); i += m[0].length; continue; }
      if (ch === "'" && (m = FAR_AT.exec(s.slice(i, i + 80))) && (ap = areaOf(m[3]))) { out.push({ k: "far", a: i, b: i + m[0].length, s: m[1], c: "!", p: ap, w: m[2] || "" }); i += m[0].length; continue; }      // a cell or an area of another source, by its address (step WB1b)
      if (ch === "'") { var j2 = s.indexOf("'", i + 1); if (j2 < 0) return null; out.push({ k: "sheet", a: i, b: j2 + 1 }); i = j2 + 1; continue; }
      if ((m = /^(\$?)([A-Za-z]{1,3})(\s*:\s*)(\$?)([A-Za-z]{1,3})(?![A-Za-z0-9_.(!$:])/.exec(rest)) || ((m = /^(\$?)([0-9]{1,7})(\s*:\s*)(\$?)([0-9]{1,7})(?![A-Za-z0-9_.(!$:])/.exec(rest)) && +m[2] > 0 && +m[5] > 0)) {
        var cols = /[A-Za-z]/.test(m[2]), mid = i + m[1].length + m[2].length, whole = function (d, w, far, a, b) { return cols ? { k: "ref", all: "col", ac: !!d, c: colNo(w), ar: true, r: far, a: a, b: b } : { k: "ref", all: "row", ar: !!d, r: +w - 1, ac: true, c: far, a: a, b: b }; };
        out.push(whole(m[1], m[2], 0, i, mid), { k: "op", v: ":", a: mid, b: mid + m[3].length }, whole(m[4], m[5], END, mid + m[3].length, i + m[0].length)); i += m[0].length; continue;
      }
      if ((m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(rest))) { out.push({ k: "n", v: parseFloat(m[0]), a: i, b: i + m[0].length }); i += m[0].length; continue; }
      if ((m = /^#(?:REF!|DIV\/0!|NAME\?|VALUE!|N\/A|NUM!|CYCLE!|ERROR!|SPILL!|CALC!)/i.exec(rest))) { out.push({ k: "err", v: m[0].toUpperCase(), a: i, b: i + m[0].length }); i += m[0].length; continue; }
      if ((m = /^(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7})(?![A-Za-z0-9_.(])/.exec(rest)) && +m[4] > 0) { out.push({ k: "ref", ac: !!m[1], c: colNo(m[2]), ar: !!m[3], r: +m[4] - 1, a: i, b: i + m[0].length }); i += m[0].length; if (s.charAt(i) === "#") { out.push({ k: "op", v: "#", a: i, b: i + 1 }); i++; } continue; }      // "D2#": all D2 answers (step FN2)
      if (named && (ch === "[" || ch === "]")) { out.push({ k: "op", v: ch, a: i, b: i + 1 }); i++; continue; }
      if ((m = named ? WORD1.exec(rest) : /^[A-Za-z_][A-Za-z0-9_.]*/.exec(rest))) { out.push({ k: "id", v: m[0].toUpperCase(), a: i, b: i + m[0].length }); i += m[0].length; continue; }
      if ((m = /^(?:<=|>=|<>|[-+*\/^&%=<>:!(),;{}@])/.exec(rest))) { out.push({ k: "op", v: m[0], a: i, b: i + m[0].length }); i += m[0].length; continue; }
      return null;
    }
    return out;
  }
  // ---- a column of another data source (step FS2; D-29: "the user selects the formula and then has a dropdown to select the header"): one
  // more kind of term. What is kept names the source's id and the column's key, never a name: '#ab12cd34'[m3] (an older version of the app
  // cannot read it and says #ERROR!). Shown and typed it is its names, 'Price list'[Price] (a ' in a name twice, a ] twice): `spoken` gives
  // them as they are now, `home` puts ids and keys for names typed; a name no source has stays as typed and says #NAME?.
  // The place that knows the sources hands itself in once (`away(host)`; none in a downloaded file):
  //   list() -> [{ id, name, cols: [{ key, label, kind }] }]
  //   column(id, key, own) -> { vals: [a figure, words or null, a row each] }, the same object while nothing of it changed; or { why }:
  //     "gone" | "nocol" (the source or its column is not there), "reading", "lost" (its rows cannot be read), "loop" (it reads `own`)
  //   past() -> [{ id, key, name, head }]: columns that are gone, by the names they were last known by
  //   turn() -> another figure each time the columns may be others (asked before a result is given)
  // A formula whose source cannot answer keeps the words its cell had (`aw` of its result says why); a loop is #CYCLE!
  var AWAY = null, FAR_ID = /^#([a-z0-9]{4,12})(?:~([a-z0-9]{1,12}))?$/, FAR_KEY = /^[a-z0-9_]{1,40}$/;
  function farOf(a, b) { var m = FAR_ID.exec(a); return m && !m[2] && FAR_KEY.test(b) ? { s: m[1], c: b } : { n: a.replace(/''/g, "'"), h: b.replace(/\]\]/g, "]") }; }
  function farSay(t) { return t.p ? "'#" + t.s + (t.w ? "~" + t.w : "") + "'!" + areaSay(t.p) : "'#" + t.s + "'[" + t.c + "]"; }
  // ---- a cell or an area of another data source, by its address (step WB1b, decisions 9945 to 9959; the owner, 24 December 2026: "a workbook opens here as it is
  // there", so a cell of another sheet is that sheet's cell). One more form of the term above: '#ab12cd34'!B2, '#ab12cd34'!$A$2:$C$9, '#ab12cd34'!A:B (`p`: its two
  // ends as any reference's, `b` null for one cell; `c` is "!" for every such term, so a source read by address is one entry of `fars`). Shown and typed by the
  // name of the tab or of the source: Rates!B2, 'Price list'!A2:C9 (`spoken`, `home`: a tab of the same source by its own name where `own` is given); a run of
  // tabs typed, Jan:Jun!B6, becomes a term a tab. The place that knows the sources answers `area(id, [r0, r1, c0, c1], own)` -> { g: [[a figure, words, null or
  // an error, a cell each]] }, the same object while nothing of it changed, or { why } as a column's; its list says of a tab `book` (its source), `tab` (its own name), `no` (its place).
  // (after the reviews) every such term, in a data source's sheet and in a table on a slide or a dashboard, says itself for which shape of that sheet its address was written: '#ab12cd34~k3x9'!B3
  // (`w`, the mark of PORTAL.sources.shapeOf as it was then; none: the sheet had none yet). `home` writes it, `shape(id)` of the host gives it, and `area` is asked with it: a sheet of another
  // shape answers "moved", so the cell says #REF! and why, never the figure of another cell; the formula written again carries the mark of now, that cell alone
  var FAR_AT = /^'#([a-z0-9]{4,12})(?:~([a-z0-9]{1,12}))?'!(\$?[A-Za-z]{1,3}\$?[0-9]{1,7}(?::\$?[A-Za-z]{1,3}\$?[0-9]{1,7})?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3})(?![A-Za-z0-9_.(!$:])/;
  var NAME1 = "[A-Za-z_\\u00C0-\\uFFFF][A-Za-z0-9_.\\u00C0-\\uFFFF]*", AREA_RE = "(?:\\$?[A-Za-z]{1,3}\\$?[0-9]{1,7}(?::\\$?[A-Za-z]{1,3}\\$?[0-9]{1,7})?|\\$?[A-Za-z]{1,3}:\\$?[A-Za-z]{1,3})";
  var SHEET_AT = new RegExp("(?:'((?:[^']|'')+)'|(" + NAME1 + ")(?::(" + NAME1 + "))?)!(" + AREA_RE + ")(?![A-Za-z0-9_.(!$:])", "g");
  function areaOf(t) {
    var e = function (d, w, d2, n) { return { ac: !!d, c: colNo(w), ar: !!d2, r: +n - 1 }; }, m = /^(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7})(?::(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7}))?$/.exec(t);
    if (m) return !+m[4] || (m[6] && !+m[8]) ? null : { a: e(m[1], m[2], m[3], m[4]), b: m[6] ? e(m[5], m[6], m[7], m[8]) : null };
    m = /^(\$?)([A-Za-z]{1,3}):(\$?)([A-Za-z]{1,3})$/.exec(t); return m ? { a: { all: "col", ac: !!m[1], c: colNo(m[2]), ar: true, r: 0 }, b: { all: "col", ac: !!m[3], c: colNo(m[4]), ar: true, r: END } } : null;
  }
  function areaSay(p) { return refSay(p.a) + (p.b ? ":" + refSay(p.b) : ""); }
  function fmMask(f) { return f.replace(/"(?:[^"]|"")*"/g, function (m) { return '"' + new Array(m.length - 1).join(" ") + '"'; }); }      // a string's own words hidden, every place kept
  function sheetSay(n) { n = String(n); return new RegExp("^" + NAME1 + "$").test(n) && !/^(?:[A-Za-z]{1,3}[0-9]{1,7}|TRUE|FALSE)$/i.test(n) ? n : "'" + n.replace(/'/g, "''") + "'"; }
  // every reference to a sheet by its name in a formula's words, said anew: fn(its name, the last name of a run of sheets or "", the area's words) -> its new words (null: as it stands)
  function sheetEach(f, fn) {
    var mask = fmMask(f), out = "", last = 0, m, w; SHEET_AT.lastIndex = 0;
    while ((m = SHEET_AT.exec(mask))) {
      if (/[A-Za-z0-9_.$'\]!:\u00C0-\uFFFF]/.test(mask.charAt(m.index - 1))) continue;
      var q = m[1] != null ? f.substr(m.index + 1, m[1].length).replace(/''/g, "'") : null, two = q != null && !/^\[/.test(q) ? /^([^:]+):([^:]+)$/.exec(q) : null;
      w = fn(q != null ? (two ? two[1] : q) : m[2], q != null ? (two ? two[2] : "") : m[3] || "", m[4], m.index, m.index + m[0].length); if (typeof w === "string") { out += f.slice(last, m.index) + w; last = m.index + m[0].length; }
    }
    return out + f.slice(last);
  }
  // the source a name typed stands for: a tab of the same source as `own` by its own name, a source or a tab by its whole name, else the one tab of that name ("" none)
  function farFind(name, own) {
    var L = AWAY.list(), lo = farLow(name), me = own ? L.filter(function (x) { return x.id === own; })[0] : null, is = function (k) { return function (x) { return !!x[k] && farLow(x[k]) === lo; }; }, hit;
    hit = me && me.book ? L.filter(function (x) { return x.book === me.book && is("tab")(x); })[0] : null; if (hit) return hit.id;
    hit = L.filter(is("name"))[0]; if (hit) return hit.id; hit = L.filter(is("tab")); return hit.length === 1 ? hit[0].id : "";
  }
  // the tabs of one source from the one named first to the one named last, in their order ([] where they are not two tabs of one source)
  function farRun(a, b, own) {
    var L = AWAY.list(), by = function (id) { return L.filter(function (x) { return x.id === id; })[0]; }, A = by(farFind(a, own)), B = A && by(farFind(b, A.id)), T, i, j;
    if (!A || !B || !A.book || A.book !== B.book) return []; T = L.filter(function (x) { return x.book === A.book; }).sort(function (x, y) { return x.no - y.no; }); i = T.indexOf(A); j = T.indexOf(B);
    return T.slice(Math.min(i, j), Math.max(i, j) + 1).map(function (x) { return x.id; });
  }
  // (a cell named through a run of sheets is a range of one cell, B6:B6, so words in one of the sheets are passed by as in any range: a file's sum through sheets does the same)
  function runArea(area, b) { return b && area.indexOf(":") < 0 ? area + ":" + area : area; }
  function farShape(id) { return (AWAY && AWAY.shape && AWAY.shape(id)) || ""; }
  // ---- whose letters an address is said in (step WB1b, decision 9945; the coordinator, 25 December 2026). A person types the letters the source's page shows, and a page may show its columns in another
  // order than its sheet keeps them (one moved by its letter is a look) and columns of the reader's own after them; a term is kept by the sheet's own columns, so it stays with its column wherever that is
  // moved. The host's one list says both ways, `letters(id)`: { kept: [the sheet's column of each letter of the page, -1 one of the reader's own], shown: [the page's letter of each column of the sheet] },
  // null where they are the same. An area is said the other way only where its columns stand side by side in the same order there too:
  //   farCols(p, l)  -> the area through that list, null where it cannot be said so: the term is kept as it was typed under the mark OFF, which is no sheet's, so it says #REF! and why ("order")
  var OFF = "off";
  function farLetters(id) { return (AWAY && AWAY.letters && AWAY.letters(id)) || null; }
  function farRuns(l, a, b) { var at = function (c) { return c < l.length ? l[c] : c; }, x = at(a), c; if (x < 0) return -1; for (c = a + 1; c <= b && c <= l.length; c++) if (at(c) !== x + c - a) return -1; return x; }
  function farCols(p, l) {
    var a = p.b ? Math.min(p.a.c, p.b.c) : p.a.c, b = p.b ? Math.max(p.a.c, p.b.c) : a, x = farRuns(l, a, b), to = function (e) { return Object.assign({}, e, { c: e.c - a + x }); }; return x < 0 ? null : { a: to(p.a), b: p.b ? to(p.b) : null };
  }
  // (step FM2, decision 10190) one whose columns stand in several runs there is those runs side by side, in the order it names them: HSTACK(Rates!C2:C9,Rates!B2:B9), the very same cells; it is one range still, so
  // an order to look at takes no figure of another source away. null: a column of the reader's own is among them, which the sheet does not keep. `alone`: it is all that a sum or a count is given, for which
  // the order of its columns says nothing: one range where they stand in one run in any order
  function farSides(p, l, alone) {
    if (!p.b) return null; var a = Math.min(p.a.c, p.b.c), b = Math.max(p.a.c, p.b.c), R = [], c, x, lo, hi; for (c = a; c <= b; c++) { if (c >= l.length && R.length) { if (R[R.length - 1][1] === c - 1) R[R.length - 1][1] = b; else R.push([c, b]); break; } x = c < l.length ? l[c] : c; if (x < 0) return null; if (R.length && R[R.length - 1][1] === x - 1) R[R.length - 1][1] = x; else R.push([x, x]); }
    lo = Math.min.apply(null, R.map(function (q) { return q[0]; })); hi = Math.max.apply(null, R.map(function (q) { return q[1]; })); if (alone && hi - lo === b - a) R = [[lo, hi]];
    return R.map(function (q) { return { a: Object.assign({}, p.a, { c: q[0] }), b: Object.assign({}, p.b, { c: q[1] }) }; });
  }
  function farBeside(P, say) { return P.length > 1 ? "HSTACK(" + P.map(say).join(",") + ")" : say(P[0]); }
  function farAlone(text, a, b) { var m = /([A-Za-z.]+)\($/.exec(text.slice(0, a)); return !!m && LISTS.test(m[1].toUpperCase()) && text.charAt(b) === ")"; }
  // the letters of a term as its source's page has them
  function farPage(t, alone) { var l = t.w === OFF ? null : farLetters(t.s), p = l ? farCols(t.p, l.shown) : t.p; return p ? [p] : (l && farSides(t.p, l.shown, alone)) || [t.p]; }
  function farAtHome(text, own) {
    var any = false, to = sheetEach(text, function (a, b, area, from, to) {
      if (FAR_ID.test(a)) return null; var ids = b ? farRun(a, b, own) : [farFind(a, own)], L, me, e;
      if (!b && !ids[0]) { L = AWAY.list(); me = own ? L.filter(function (x) { return x.id === own; })[0] : null; e = farWas(function (x) { return x.key === "!" && (farLow(x.name) === farLow(a) || (!!x.tab && !!me && me.book === x.book && farLow(x.tab) === farLow(a))); }); if (e) ids = [e.id]; }      // a sheet taken out, written by the name it had: the same sheet, so it reads again once it is put back
      return ids.length && ids[0] ? ids.map(function (id) { var w = farShape(id), l = farLetters(id), p = l && areaOf(area), q; any = any || !!l; q = p && !l.late ? farCols(p, l.kept) : null; q = q ? [q] : p && !l.late ? farSides(p, l.kept, farAlone(text, from, to)) : null; if (p && !q) w = OFF; return farBeside(q || [null], function (x) { return "'#" + id + (w ? "~" + w : "") + "'!" + runArea(x ? areaSay(x) : area, b); }); }).join(",") : null;
    }); return any ? fmJoined(to) : to;
  }
  // what a formula reads of the source `id` by its cells, said anew: fn(the area's words, "B2:C9") -> its new words; one that is no area any more (a cell taken out) is #REF!
  // `was`, `now`: the marks of the sheet's shape before and after: a term written for the one is said anew for the other, one written for yet another stays as it is (it says #REF! already)
  function farAreas(text, id, fn, was, now) {
    if (typeof text !== "string" || !new RegExp("'#" + id + "(?:~[a-z0-9]{1,12})?'!").test(text)) return text;
    return farEach(text, function (t) { if (!t.p || t.s !== id || !farFits(t.w, was, !!t.p.a.all)) return null; var w = fn(areaSay(t.p)); if (w === false) return null; var l = typeof w === "string" && /^HSTACK\((.+)\)$/.exec(w); if (l && l[1].split(",").every(areaOf)) return "HSTACK(" + l[1].split(",").map(function (x) { return farSay({ s: id, w: now || "", p: areaOf(x) }); }).join(",") + ")";      // (step FM2) its columns stand apart now: the very cells still, side by side
      return typeof w === "string" && areaOf(w) ? farSay({ s: id, w: now || "", p: areaOf(w) }) : "#REF!"; });
  }
  // (`fn` answers false: the term stays as it is written)
  // whether an address written for the shape `w` holds in the shape `now` (PORTAL.sources.shapeNext: five letters that change with the columns, five with the rows): the same shape, or a whole
  // column where only rows were moved, since a column is a column however its rows stand
  function farFits(w, now, all) { w = w || ""; now = now || ""; return w === now || (all && (w || "00000").slice(0, 5) === (now || "00000").slice(0, 5)); }
  function farAtSay(t, own, alone) {
    var L = AWAY.list(), q = L.filter(function (x) { return x.id === t.s; })[0], me = own && q && q.book ? L.filter(function (x) { return x.id === own; })[0] : null, e;
    if (q) return farBeside(farPage(t, alone), function (p) { return sheetSay(me && me.book === q.book && q.tab ? q.tab : q.name) + "!" + areaSay(p); });
    // a sheet that is there no longer by the name it had last, its own name for a tab of the same source: never the id the app keeps it by
    e = farWas(function (x) { return x.id === t.s; }); me = e && e.book && own ? L.filter(function (x) { return x.id === own; })[0] : null; return e ? sheetSay(me && me.book === e.book && e.tab ? e.tab : e.name) + "!" + areaSay(t.p) : null;
  }
  function farWas(is) { var l = (AWAY.past ? AWAY.past() : []).filter(is); return l.filter(function (x) { return x.key === "!"; })[0] || l[0] || null; }
  function farName(n, h) { return "'" + String(n).replace(/'/g, "''") + "'[" + String(h).replace(/\]/g, "]]") + "]"; }
  function farLow(t) { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }
  function farEach(text, fn) {                                          // each such term said anew: `fn(token)` its new words (null: as it stands)
    var T = fmLex(text), out = "", last = 0; if (!T) return text;
    T.forEach(function (t) { var w = t.k === "far" ? fn(t) : null; if (typeof w === "string") { out += text.slice(last, t.a) + w; last = t.b; } }); return out + text.slice(last);
  }
  function farHome(text, own) {
    if (!AWAY || typeof text !== "string" || !/^=/.test(text)) return text; if (text.indexOf("!") >= 0) text = farAtHome(text, own);
    if (!/(^|[^'])'(?!#[a-z0-9]{4,12}(?:~[a-z0-9]{1,12})?'[\[!])/.test(text)) return text;
    return farEach(text, function (t) { return t.s ? null : farPut(t.n, t.h); });
  }
  // the term two names stand for: a source and a column that are there, else the first that is gone and was last known so; null: none
  function farPut(n, h) {
    var q = AWAY.list().filter(function (x) { return farLow(x.name) === farLow(n); })[0], c = q && q.cols.filter(function (x) { return farLow(x.label) === farLow(h); })[0]; if (c) return farSay({ s: q.id, c: c.key });
    c = (AWAY.past ? AWAY.past() : []).filter(function (x) { return x.key !== "!" && farLow(x.name) === farLow(n) && farLow(x.head) === farLow(h); })[0]; return c ? farSay({ s: c.id, c: c.key }) : null;
  }
  // a term whose source or column is gone, by its last names; none where those names are another's now, so what is shown typed back is the same term
  function farPast(t) { var e = (AWAY && AWAY.past ? AWAY.past() : []).filter(function (x) { return x.id === t.s && x.key === t.c; })[0]; return e && farPut(e.name, e.head) === farSay(t) ? e : null; }
  function farSpoken(text, own) {
    if (!AWAY || typeof text !== "string" || text.indexOf("'#") < 0) return text; var L = AWAY.list();
    var any = false, to = farEach(text, function (t) { if (t.p) any = any || !!farLetters(t.s); if (t.p) return farAtSay(t, own, farAlone(text, t.a, t.b)) || "#REF!"; var q = t.s && L.filter(function (x) { return x.id === t.s; })[0], c = q && q.cols.filter(function (x) { return x.key === (AWAY.key ? AWAY.key(t.s, t.c) : t.c); })[0]; if (c) return farName(q.name, c.label); c = t.s && farPast(t); return c ? farName(c.name, c.head) : null; }); return any ? fmJoined(to) : to;
  }
  function fars(text) { var out = []; if (typeof text !== "string" || text.indexOf("'#") < 0) return out; (fmLex(text) || []).forEach(function (t) { if (t.k === "far" && t.s && !out.some(function (x) { return x[0] === t.s && x[1] === t.c; })) out.push([t.s, t.c]); }); return out; }
  // what counts or finds reads a whole column as its rows on the screen, from the heading row on (1; `top` of the range), as a file does, the total row passed by; how many rows
  // there are is the sheet's own number (2). What adds up or averages reads the rows under the heading (step WC1, decision 9800)
  var TOP = { INDEX: 1, MATCH: 1, COUNTA: 1, COUNTBLANK: 1, COUNTIF: 1, COUNTIFS: 1, XLOOKUP: 1, VLOOKUP: 1, LOOKUP: 1, ROWS: 2, ROW: 2, XMATCH: 1, AVERAGEA: 1, MAXA: 1, MINA: 1, STDEVA: 1, VARA: 1, DSUM: 1, DCOUNT: 1, DCOUNTA: 1, DAVERAGE: 1, DMAX: 1, DMIN: 1, DGET: 1, N: 1 };
  // the tree of a formula: { k: "n" | "s" | "b" | "err" | "nil" | "ref" | "rng" | "far" (another source's column) | "x" (another sheet's) | "op" | "neg" | "pct" | "fn" }
  // (step FN2) and "arr" a list written in the formula ({1,2;3,4}: `g`), "one" of several cells the one of the formula's own row or column (@A2:A9), a "ref" with `hash`: all that cell answers (D2#)
  var FM_SEEN = {}, FM_N = 0;
  var KEEPDAY = {}; "LARGE SMALL MAX MIN MAXA MINA MEDIAN AVERAGE AVERAGEA MODE MODE.SNGL PERCENTILE PERCENTILE.INC PERCENTILE.EXC QUARTILE QUARTILE.INC QUARTILE.EXC TRIMMEAN".split(" ").forEach(function (n) { KEEPDAY[n] = 1; });      // what answers a day of days
  var ENDS = { OFFSET: 1, INDIRECT: 1, INDEX: 1, XLOOKUP: 1 }, FAMILY = { MAP: 1, REDUCE: 1, SCAN: 1, BYROW: 1, BYCOL: 1, MAKEARRAY: 1, GROUPBY: 1, PIVOTBY: 1, LET: 1, LAMBDA: 1, HSTACK: 1, VSTACK: 1 };      // what may name the end of a range; what takes a function as one of its parts
  function fmTree(text) {
    var key = "~" + text; if (FM_SEEN[key]) return FM_SEEN[key];
    var T = fmLex(text), p = 0, deep = 0, areas = 0, scope = [], fam = 0, bad = { k: "err", v: "#ERROR!" };
    function peek(v) { var t = T[p]; return !!t && t.k === "op" && t.v === v; }
    function bin(next, ops) { return function () { var a = next(); while (T[p] && T[p].k === "op" && ops.indexOf(T[p].v) >= 0) { var o = T[p++].v; a = { k: "op", o: o, a: a, b: next() }; } return a; }; }
    function prim() {
      var t = T[p]; if (!t) throw 0;
      if (++deep > 60) throw 0;
      try {
        if (t.k === "n" || t.k === "s" || t.k === "err") { p++; return { k: t.k, v: t.v }; }
        if (t.k === "op" && t.v === "(") {
          p++; var e = expr(), l = [e]; if (areas) while (peek(",") || peek(";")) { p++; l.push(expr()); }      // several areas in brackets of their own: AREAS alone counts them (step FN3)
          if (!peek(")")) throw 0; p++; return l.length > 1 ? { k: "areas", l: l } : called(e);
        }
        if (t.k === "op" && t.v === "{") { p++; return listed(); } if (t.k === "op" && t.v === "@") { p++; return { k: "one", a: prim() }; }
        if (t.k === "far") { p++; return t.s ? (t.p ? { k: "far", s: t.s, c: "!", p: t.p, w: t.w } : { k: "far", s: t.s, c: t.c }) : { k: "err", v: "#NAME?" }; }
        if (t.k === "sheet" || (t.k === "id" && T[p + 1] && T[p + 1].k === "op" && T[p + 1].v === "!")) {      // a cell of another sheet: not this table's
          p++; if (!peek("!")) throw 0; p++; if (!T[p] || T[p].k !== "ref") throw 0; p++; if (peek(":")) { p++; if (!T[p] || T[p].k !== "ref") throw 0; p++; }
          return { k: "x" };
        }
        if (t.k === "ref") { p++; if (peek(":")) { var b = T[p + 1]; if (b && b.k === "id" && ENDS[b.v] && !t.all) { p++; return { k: "span", a: { k: "ref", r: t.r, c: t.c, ar: t.ar, ac: t.ac }, b: prim() }; } if (!b || b.k !== "ref" || b.all !== t.all) throw 0; p += 2; return { k: "rng", a: t, b: b }; } if (peek("#")) { p++; return { k: "ref", r: t.r, c: t.c, ar: t.ar, ac: t.ac, hash: 1 }; } return { k: "ref", r: t.r, c: t.c, ar: t.ar, ac: t.ac }; }
        if (t.k === "id") {
          p++;
          if (peek("(")) {
            p++; if (scope.indexOf(t.v) >= 0) return called({ k: "call", f: { k: "nm", n: t.v }, args: listing() }); if (t.v === "LET" || t.v === "LAMBDA") return called(naming(t.v));
            var args = [], wide = areas, own1 = fam; areas = t.v === "AREAS" ? 1 : 0; fam = FAMILY[t.v] ? 1 : 0;
            if (peek(")")) { p++; areas = wide; fam = own1; return { k: "fn", n: t.v, args: args }; }
            for (;;) {
              if (peek(",") || peek(";") || peek(")")) args.push({ k: "nil" }); else args.push(expr());
              if (peek(")")) { p++; break; }
              if (!peek(",") && !peek(";")) throw 0; p++;
              if (peek(")")) { args.push({ k: "nil" }); p++; break; }
              if (args.length > 99) throw 0;
            }
            areas = wide; fam = own1;
            var top = TOP[t.v] || ((t.v === "SUBTOTAL" && args[0] && /^(3|103)$/.test(args[0].v)) || (t.v === "AGGREGATE" && args[0] && args[0].v === 3) ? 1 : 0); if (top) args.forEach(function (x) { if (x.k === "rng" && x.a.all === "col") x.top = top; });
            if (ENDS[t.v] && peek(":")) { p++; return { k: "span", a: { k: "fn", n: t.v, args: args }, b: prim() }; }      // a range that begins or ends in the cell a function names (step FN2, F634)
            return { k: "fn", n: t.v, args: args };
          }
          if (scope.indexOf(t.v) >= 0) return { k: "nm", n: t.v }; if (fam && Object.prototype.hasOwnProperty.call(FNS, t.v)) return { k: "eta", n: t.v };      // a function handed on by its name alone: BYROW(A2:C9,SUM)
          if (t.v === "TRUE" || t.v === "FALSE") return { k: "b", v: t.v === "TRUE" };
          return { k: "err", v: "#NAME?" };
        }
        throw 0;
      } finally { deep--; }
    }
    // the parts of a function up to its closing bracket, the opening one read
    function listing() {
      var l = [], own1 = fam; fam = 0; if (peek(")")) { p++; fam = own1; return l; }
      for (;;) { l.push(peek(",") || peek(";") || peek(")") ? { k: "nil" } : expr()); if (peek(")")) { p++; break; } if ((!peek(",") && !peek(";")) || l.length > 99) throw 0; p++; if (peek(")")) { l.push({ k: "nil" }); p++; break; } }
      fam = own1; return l;
    }
    function called(x) { while (peek("(") && (x.k === "call" || (x.k === "fn" && x.n === "LAMBDA"))) { p++; x = { k: "call", f: x, args: listing() }; } return x; }      // LAMBDA(x,x*2)(5)
    // LET(name, value, ..., the formula) and LAMBDA(name, ..., the formula), their opening bracket read: a name holds from where it was given to the end of its own function
    function naming(n) {
      var args = [], at0 = scope.length, own1 = fam, t, bad1 = null, sep = function (i) { var x = T[i]; return !!x && x.k === "op" && (x.v === "," || x.v === ";"); }, given = function (x) { if (x.k === "id" && x.v !== "TRUE" && x.v !== "FALSE") return { k: "nm", n: x.v }; bad1 = bad1 || { k: "err", v: "#NAME?", q: ["name", text.slice(x.a, x.b)] }; return { k: "nm", n: "" }; }; fam = 1;
      if (peek(")")) { p++; fam = own1; return { k: "fn", n: n, args: args }; }
      for (;;) {
        t = T[p]; if (!t) throw 0;
        if (n === "LAMBDA" && t.k === "op" && t.v === "[") { t = T[p + 1]; if (!t || !T[p + 2] || T[p + 2].v !== "]" || !sep(p + 3)) throw 0; args.push(Object.assign(given(t), { opt: 1 })); scope.push(t.v); p += 4; continue; }
        if ((t.k === "id" || t.k === "ref" || t.k === "s" || t.k === "n") && sep(p + 1)) {
          args.push(given(t)); p += 2; if (n === "LAMBDA") { scope.push(t.v); continue; } args.push(peek(",") || peek(";") || peek(")") ? { k: "nil" } : expr()); if (t.k === "id") scope.push(t.v); if (sep(p)) { p++; continue; }
          if (!peek(")")) throw 0; p++; bad1 = bad1 || { k: "err", v: "#ERROR!", q: ["last"] }; break;      // the formula itself is missing
        }
        args.push(peek(")") ? { k: "nil" } : expr()); if (!peek(")")) throw 0; p++; break;
      }
      scope.length = at0; fam = own1; if (args.length > 255) throw 0; return bad1 || { k: "fn", n: n, args: args };
    }
    // a list written in the formula: figures, words, yes and no, errors; a comma between columns, a semicolon between rows, every row as long
    function listed() {
      var g = [[]], v, sign, t; for (;;) {
        sign = 1; while (peek("-") || peek("+")) { if (T[p].v === "-") sign = -sign; p++; } t = T[p++]; if (!t) throw 0;
        if (t.k === "n") v = sign * t.v; else if (sign < 0) throw 0; else if (t.k === "s") v = t.v; else if (t.k === "err") v = fE(t.v); else if (t.k === "id" && (t.v === "TRUE" || t.v === "FALSE")) v = t.v === "TRUE"; else throw 0;
        g[g.length - 1].push(v); if (peek("}")) { p++; break; } if (peek(";")) g.push([]); else if (!peek(",")) throw 0; p++;
      }
      if (g.some(function (r) { return r.length !== g[0].length; })) throw 0; return { k: "arr", g: g };
    }
    function post() { var a = prim(); while (peek("%")) { p++; a = { k: "pct", a: a }; } return a; }
    function un() { if (peek("-") || peek("+")) { var o = T[p++].v; if (++deep > 60) throw 0; try { var a = un(); return o === "-" ? { k: "neg", a: a } : a; } finally { deep--; } } return post(); }
    var pow = bin(un, ["^"]), mul = bin(pow, ["*", "/"]), add = bin(mul, ["+", "-"]), cat = bin(add, ["&"]), expr = bin(cat, ["=", "<>", "<", ">", "<=", ">="]);
    var tree = bad;
    if (T && T.length) { try { tree = expr(); if (p < T.length) tree = bad; } catch (x) { tree = bad; } }
    if (++FM_N > 4000) { FM_SEEN = {}; FM_N = 0; }
    FM_SEEN[key] = tree; return tree;
  }
  // a number as plain words (fifteen figures at the most, never a power of ten), which `tnum` reads back
  function numSay(v) {
    var x = parseFloat(v.toPrecision(15)); if (!x) return "0";
    var a = Math.abs(x); return a >= 1e-6 ? String(x) : x.toFixed(12).replace(/\.?0+$/, "") || "0";
  }
  // TRUE or FALSE typed in a cell (step FM1, F577) is a tick that keeps its word, a value of its own made by `words` alone, so that it is known as typed however far it is handed on (a look-up, IF, another
  // cell, another sheet): beside a yes or a no it is one (`on`), beside words the word as it was typed (`w`: "TRUE" in quotes meets it, as a text does), in a sum on it 1 or 0. A yes or a no a formula worked
  // out is a boolean and meets no word; ="TRUE" and a cell of the form Text are texts and no tick
  function Tick(w) { this.w = w; this.on = w.length === 4; }
  Tick.prototype.toString = function () { return this.w; };
  var TICKS = {};
  function fTick(w) { return TICKS[w] || (TICKS[w] = new Tick(w)); }
  function isT(v) { return v instanceof Tick; }
  function isTF(w) { return /^(?:TRUE|FALSE)$/i.test(w); }      // the word TRUE or FALSE: asked for by it, a typed tick is that word; before, after or near any other word it is none
  function isB(v) { return typeof v === "boolean" || isT(v); }      // a yes or a no, typed or worked out
  // words that are a day or an hour, by the table's one reader; hours past a whole day (26:30) are hours too, as a cell of the form Duration has them (step FM2, the point F703)
  function fDated(t) { var m = /^\s*(\d{1,6}):([0-5]\d)(?::([0-5]\d))?\s*$/.exec(t); return m && +m[1] > 23 ? { v: (m[1] * 3600 + m[2] * 60 + (+m[3] || 0)) / 86400, time: true } : tdate(t); }
  function fNum(v) {
    if (isE(v)) return v; if (v === null) return 0; if (typeof v === "number") return v; if (typeof v === "boolean") return v ? 1 : 0; if (isT(v)) return v.on ? 1 : 0;
    var s = String(v).trim(), x = s ? tnum(s) : null; if (x) return x.v;
    var d = s ? fDated(s) : null; return d ? d.v : fE("#VALUE!");
  }
  function fStr(v) { return isE(v) ? v : v === null ? "" : typeof v === "number" ? numSay(v) : typeof v === "boolean" ? (v ? "TRUE" : "FALSE") : String(v); }
  function fBool(v) {
    if (isE(v)) return v; if (typeof v === "boolean") return v; if (isT(v)) return v.on; if (v === null) return false; if (typeof v === "number") return v !== 0;
    var s = String(v).trim().toUpperCase(); return s === "TRUE" ? true : s === "FALSE" ? false : fE("#VALUE!");
  }
  // two figures are the same where they read the same, to fifteen digits, as people see them (step MN1: 0.1+0.2 is 0.3, 1-0.9 is 0.1)
  function f15(v) { return v === Math.floor(v) ? v : +v.toPrecision(15); }
  // a sum of two figures; where they cancel to what is only the rounding of the machine, it is nought (0.3-(0.1+0.2))
  function fPlus(a, b) { var x = a + b; return x && Math.abs(x) < 1e-14 * Math.abs(a) && f15(a) === f15(-b) ? 0 : x; }
  // the same of a whole list (point F172): what is left of figures that come to nothing as they are written (0.1, 0.2, -0.3) is 0; any other sum as it was, a small figure between two large ones too
  function fSum(x) { var a = 0, top = 0, i; for (i = 0; i < x.length; i++) { a += x[i]; top = Math.max(top, Math.abs(a)); } return a && Math.abs(a) < 1e-14 * top && fNil(x) ? 0 : a; }
  // whether figures, each as it is written (fifteen digits), come to exactly nothing: added as whole numbers of their last decimal; false where they are too large for that
  function fNil(x) {
    x = x.map(function (v) { return +v.toPrecision(15); }); var d = 0, i, m, p, t = 0, v; for (i = 0; i < x.length; i++) { m = /^-?\d+(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(String(x[i])); if (!m) return false; d = Math.max(d, (m[1] || "").length - (+m[2] || 0)); }
    if (d > 15) return false; for (p = Math.pow(10, d), i = 0; i < x.length; i++) { v = Math.round(x[i] * p); t += v; if (Math.abs(v) > 9007199254740991 || Math.abs(t) > 9007199254740991) return false; } return t === 0;
  }
  // how many rows and columns several cells are; one of each: that very value (step FN2)
  function fHigh1(v) { return v.core ? v.high : v.g.length; }
  function fWide1(v) { return v.core ? v.wide : v.g[0].length; }
  function fLone(v) { return isR(v) && fHigh1(v) === 1 && fWide1(v) === 1 ? (v.core && !v.core.length ? null : v.g[0][0]) : v; }
  function fTop(v) { return isR(v) ? v.g[0][0] : v; }
  function fHas(v, is) { return (v.core || v.g).some(function (r) { return r.some(is); }); }
  // a part of several cells, its rows r0..r1 and its columns c0..c1, with where it stands (`pl`) or how its days are written (`wd`) along
  function fPartOf(v, r0, r1, c0, c1) {
    var g = v.g.slice(r0, r1 + 1), o; if (c0 > 0 || c1 < fWide1(v) - 1) { LOOKED += g.length; g = g.map(function (r) { return r.slice(c0, c1 + 1); }); } o = { g: g }; if (v.own) o.own = 1;
    if (v.pl) o.pl = [v.pl[0] + r0, v.pl[1] + c0]; if (v.wd) o.wd = function (i, j) { return v.wd(i + r0, j + c0); }; if (v.tx) o.tx = function (i, j) { return v.tx(i + r0, j + c0); }; return o;
  }
  function fOne(v) { return isR(v) ? (v.g.length === 1 && v.g[0].length === 1 ? v.g[0][0] : fE("#VALUE!", ["cells"])) : v; }
  // two values in order, as a spreadsheet puts them: figures, then words (whatever their capitals), then yes and no; an empty cell as nought or as no words
  function fCmp(a, b) {
    if (isT(a)) a = typeof b === "string" && isTF(b) ? a.w : a.on; if (isT(b)) b = typeof a === "string" && isTF(a) ? b.w : b.on;
    if (a === null) a = typeof b === "string" ? "" : typeof b === "boolean" ? false : 0; if (b === null) b = typeof a === "string" ? "" : typeof a === "boolean" ? false : 0;
    var ra = typeof a === "number" ? 0 : typeof a === "string" ? 1 : 2, rb = typeof b === "number" ? 0 : typeof b === "string" ? 1 : 2;
    if (ra !== rb) return ra - rb;
    if (ra === 1) { a = a.toLowerCase(); b = b.toLowerCase(); } else if (!ra && a !== b) { a = f15(a); b = f15(b); }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function fUnit(t) { var U = (G.PORTAL.ingest || {}).units; return U ? U.at(t) : ""; }
  function fEach(v, fn) { if (isR(v)) (v.core || v.g).forEach(function (row) { row.forEach(function (x) { fn(x, true); }); }); else fn(v, false); }      // (the empty cells past a table's end are not told one by one: `fWider`)
  // a range of typed days ("1 Feb 2026", "14/06/2026"): the same range with each day its number, so what takes a day takes them (point D110). A range that holds one figure is a range of
  // figures, its words passed by as ever: a stray day never stands among amounts. Found once and kept with the range (`dy`); null: no such range
  // words in figures alone that may be a part's number as well as a day (1-2-26, 12-05-2026, 2026-01; step DY1, decision 10130): beside a day or a figure they are the day they read as, as MAX, a condition and an
  // order have them; two of them written differently are not made one by a comparison or a look-up. Told of each cell by itself, never by what stands beside it
  var LOOKS = /^(?:\d{1,2}-\d{1,2}-(?:\d{4}|\d{2})|\d{1,2}([.\/])\d{1,2}\1\d{2}|\d{4}-\d{1,2})$/;
  // of those, the ones a condition may take for two parts (step FM2, decision 10194): a year of two figures (1-2-26). A whole year (01-03-2026) and a month in figures (2026-01) are always the day or the month they are
  var PARTS = /^\d{1,2}([-.\/])\d{1,2}\1\d{2}$/;
  function fDayNo(t) { var x = /\d/.test(t) && DAYISH.test(t) && !tnum(t) ? tdate(t) : null; return x && (x.day || !x.time) ? x.v : null; }
  // (step FM2, F703) a range whose words are hours alone ("1:30", "2:45 pm", "26:30") is a range of hours in the same way (`day` 0), its other words passed by; beside a day an hour stays words, as before
  function fDays(v) {
    if (!isR(v)) return null; if (v.dy !== undefined) return v.dy; var any = false, hour = false, g = v.core || v.g, to = function (one) { return g.map(function (row) { return row.map(function (x) { var d = typeof x === "string" ? one(x) : null; return d === null ? x : d; }); }); };
    if (v.fig !== undefined ? v.fig : g.some(function (row) { return row.some(function (x) { return typeof x === "number"; }); })) return (v.dy = null);
    LOOKED += g.length; var out = to(function (x) { var d = fDayNo(x); if (d === null) hour = hour || fHourNo(x) !== null; else any = true; return d; }); if (!any && hour) out = to(fHourNo); if (!any && !hour) return (v.dy = null);
    out = v.core ? fWider({ g: out }, v.high, v.wide) : { g: out }; out.day = any ? 1 : 0; return (v.dy = out);
  }
  // (step FM2, F706, decision 10194) whether a list holds a code: words with a digit in them that are no day, no month and no hour (A-7, 3-4, TBC1), or a plain figure. Only beside one are two that may be a part's number
  // (`PARTS`) the words they are to a condition; in a list where each of them reads as a day they are days, however they are written, as they always were. "n/a" and the like say nothing of it. Kept with the range
  // (a year's or a half's name and a month written 1/2026 are no codes either: FY26, H1 2026, W12 2026)
  var SPANS = /^\s*(?:(?:FY|CY)\s*'?\d{2,4}|\d{1,2}[\/.]\d{4}|(?:H|S|W|CW|KW)\s?\d{1,2}[\s-]*\d{4}|\d{4}[\s-]*(?:H|S|W|CW|KW)\s?\d{1,2})\s*$/i;
  function fCode(x) { return /\d/.test(x) && fWhen(x) === null && !SPANS.test(x); }
  function fCoded(v) {
    if (!isR(v)) return false; if (v.cd !== undefined) return v.cd; if (v.fig) return (v.cd = true); LOOKED += v.g.length;
    return (v.cd = (v.core || v.g).some(function (row) { return row.some(function (x) { return typeof x === "number" ? v.fig === undefined && !v.day : typeof x === "string" && fCode(x); }); }));
  }
  function fHourNo(t) { var x = t.indexOf(":") > 0 && !tnum(t) ? fDated(t) : null; return x && x.time && !x.day ? x.v : null; }
  function fHours(v) { var D = fDays(v); return D && !D.day ? D : null; }      // the same of a range of hours alone, for what adds up and multiplies: days it passes by, as before
  function fMid(x, A) { return A.some(function (v) { var D = fDays(v); return !!D && !!D.day; }) ? Math.floor(x) : x; }      // the middle of days is a day, with no hour
  // the figures of what a function was given: in a range only its figures count (words and empty cells are passed by); a value given
  // by itself must be a figure. The first error met is the answer
  // a cell of a data source's range as a figure (step SV1, F138): "2 days" is 2 where the range agrees on its unit, by the reader's own rule (PORTAL.ingest.units), so a total is what the record holds
  function fFig(v, x) {
    if (typeof x === "number") return x; if (typeof x !== "string" || !v || !v.own) return undefined; var U = (G.PORTAL.ingest || {}).units, u, y; if (!U || !(u = U.at(x))) return undefined;
    if (v.unit === undefined) { var by = {}, w = 0, n = 0; (v.core || v.g).forEach(function (r) { r.forEach(function (c) { if (c === null || c === undefined) return; w++; if (typeof c === "number") { n++; return; } var k = typeof c === "string" ? U.at(c) : ""; if (k && k !== "?") by[k] = (by[k] || 0) + 1; }); }); v.unit = U.one(by, w, n); }
    y = u === v.unit ? tnum(U.bare(x)) : null; return y ? y.v : undefined;
  }
  // one cell named by itself where a function takes a range (step FM1, F437) is a range of one cell (`cell` 1): its words are passed by, as among several cells. What it read right by itself it
  // still reads: a typed day is that day (=SUM(A2,30)). Which parts of a function take a range: `fTakes`
  function fCellDay(v, x) { var d = v.cell && typeof x === "string" ? fDated(x.trim()) : null; return d ? d.v : undefined; }
  function fNums(A, days) {
    var out = [], err = null;
    A.forEach(function (v) { var D = days ? fDays(v) : fHours(v); fEach(D || v, function (x, inR) {
      var y; if (err) return; if (isE(x)) { err = x; return; }
      if (inR) { if (!D) { y = fFig(v, x); x = y === undefined ? fCellDay(v, x) : y; } if (typeof x === "number") out.push(x); return; }
      if (x === null) return; y = fNum(x); if (isE(y)) err = y; else out.push(y);
    }); });
    return err || out;
  }
  function fVec(v) { if (!isR(v)) return [v]; if (v.g.length === 1) return v.g[0].slice(); if (v.g[0].length === 1) return v.g.map(function (r) { return r[0]; }); return null; }
  function fWild(pat) { return new RegExp("^" + pat.replace(/[.+^${}()|[\]\\\/-]/g, "\\$&").replace(/~\*/g, "\u0001").replace(/~\?/g, "\u0002").replace(/\*/g, "[\\s\\S]*").replace(/\?/g, "[\\s\\S]").replace(/\u0001/g, "\\*").replace(/\u0002/g, "\\?") + "$", "i"); }
  // where a pattern stands inside words, from a place on (SEARCH; step FN1): its pieces between the * found one after the other, so no pattern is slow
  function fInside(pat, s, from) {
    var at = from, first = -1, P = pat.replace(/~\*/g, "\u0001").replace(/~\?/g, "\u0002").split("*"), i, re, m;
    for (i = 0; i < P.length; i++) {
      re = new RegExp(P[i].replace(/[.+^${}()|[\]\\\/-]/g, "\\$&").replace(/\?/g, "[\\s\\S]").replace(/\u0001/g, "\\*").replace(/\u0002/g, "\\?"), "ig"); re.lastIndex = at; m = re.exec(s);
      if (!m) return -1; if (first < 0) first = m.index; at = m.index + m[0].length;
    }
    return first;
  }
  // what SUMIF, COUNTIF and AVERAGEIF look for: a value alike, or words that start with >, <, >=, <=, <> or = and a figure or words (* and ? stand for any letters)
  // (step WB1b) a condition against a figure, written as the figure or as words (">=46054", what ">="&DATE(2026,2,1) makes): over a list of typed days and no
  // plain figure the days are days (`fDays`, the one rule of point D110), so such a condition finds them; a word that reads as a day among figures stays a word
  function fNumCrit(c) { if (typeof c === "number") return true; if (typeof c !== "string") return false; var t = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c)[2].trim(); return !!t && !!tnum(t); }
  function fCrit(c, coded) {      // `coded`: whether what it is asked of holds a code (`fCoded`)
    if (c === null) c = ""; if (typeof c === "boolean") return function (v) { return isB(v) && fBool(v) === c; };      // TRUE or FALSE: a yes or a no worked out, or typed in the cell; the word as a text is passed by (point F569)
    if (isT(c)) c = c.w;
    if (typeof c !== "string") return function (v) { return v !== null && !isE(v) && typeof v === typeof c && fCmp(v, c) === 0; };
    var m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c), op = m[1] || "=", rest = m[2], x = rest.trim() ? tnum(rest.trim()) : null, d = !x && rest.trim() ? fDated(rest.trim()) : null, n = x ? f15(x.v) : d ? f15(d.v) : null, part = d && coded && PARTS.test(rest.trim()) ? rest.trim() : "";
    // (step FM2, F706) in a list that holds a code two that may be a part's number are the same by their letters alone, as `=` has them; beside any other way to write that day they are the day
    if (n !== null) return function (v) { if (part && typeof v === "string" && (op === "=" || op === "<>") && PARTS.test(v.trim())) return (v.trim() === part) === (op === "="); if (d && typeof v === "string") { var y = fDated(v); if (y) v = y.v; }
      var ok = typeof v === "number"; if (ok) v = f15(v); return op === "=" ? ok && v === n : op === "<>" ? !ok || v !== n : ok && (op === "<" ? v < n : op === ">" ? v > n : op === "<=" ? v <= n : v >= n); };
    var re = fWild(rest);
    return function (v) {
      if (isE(v)) return false; var s = v === null ? "" : fStr(v);
      var no = v === null && /[*?]/.test(rest);      // an empty cell is no words, "*" neither
      if (op === "=") return typeof v !== "number" && !no && re.test(s); if (op === "<>") return typeof v === "number" || no || !re.test(s);
      if (typeof v !== "string" && !(isT(v) && isTF(rest))) return false; var k = fCmp(v, rest); return op === "<" ? k < 0 : op === ">" ? k > 0 : op === "<=" ? k <= 0 : k >= 0;
    };
  }
  function asks(c) { return typeof c === "string" && PARTS.test(c.replace(/^\s*(?:<>|=)/, "").trim()); }      // whether a condition asks for words that may be a part's number
  function fIfs(A, how) {
    if (isE(A[0])) return A[0]; if (A.length > 2 && isE(A[2])) return A[2];
    var one = function (r) { return isR(r) && r.g[0].length === 1; };
    if (one(A[0]) && A[0].g.length >= WIDE && (A.length < 3 || (one(A[2]) && A[2].g.length === A[0].g.length))) return fWhere(how === "count" ? null : A.length > 2 ? A[2] : A[0], [A[0], A[1]], how);
    var rg = isR(A[0]) ? A[0] : { g: [[A[0]]] }, by = A.length > 2 && A[2] !== null ? (isR(A[2]) ? A[2] : { g: [[A[2]]] }) : rg, c = fOne(A[1]); if (isE(c)) return c; if (fNumCrit(c)) rg = fDays(rg) || rg; by = (how === "avg" ? fDays(by) : fHours(by)) || by;
    var test = fCrit(c, asks(c) && fCoded(rg)), sum = [], n = 0, err = null;
    rg.g.forEach(function (row, i) { row.forEach(function (v, j) {
      if (!test(v)) return; if (how === "count") { n++; return; }
      var y = by.g[i] ? by.g[i][j] : undefined; if (isE(y)) { err = err || y; return; } y = fFig(by, y); if (y !== undefined) { sum.push(y); n++; }
    }); });
    return err || (how === "count" ? n : how === "sum" ? fSum(sum) : n ? (by.day ? Math.floor(fSum(sum) / n) : fSum(sum) / n) : fE("#DIV/0!"));
  }
  // where a value stands in a line of values: `mode` 0 the same value, -1 that or the next smaller, 1 that or the next larger; -1: none
  function fKin(a, b) { return isT(a) ? isB(b) || typeof b === "string" : isT(b) ? fKin(b, a) : typeof a === typeof b; }      // values of one kind; a typed tick is of both
  function fFind(key, vec, mode, plain) {      // `plain`: a * and a ? are themselves
    var i, best = -1, words = mode === 0 || typeof key !== "string" || isTF(key), wild = mode === 0 && !plain && typeof key === "string" && /[*?]/.test(key) ? fWild(key) : null;
    for (i = 0; i < vec.length; i++) {
      var v = vec[i]; if (v === null || isE(v) || !fKin(v, key) || (!words && isT(v))) continue;
      var k = fCmp(v, key); if (k === 0 || (wild && wild.test(v))) return i;
      if (mode < 0 && k < 0 && (best < 0 || fCmp(v, vec[best]) > 0)) best = i;
      if (mode > 0 && k > 0 && (best < 0 || fCmp(v, vec[best]) < 0)) best = i;
    }
    return best;
  }
  // ---- a column looked into by every row under a heading (step FS1; "at 250,000 rows a whole column of look-ups must not be a search a
  // row"): what a range of WIDE cells or more is asked again and again is worked out once and kept with the range itself, so it goes as
  // the range goes, when one of its cells changes (`rg` of fmLive). LOOKED counts the cells passed over, for the check at volume
  var LOOKED = 0, WIDE = 64;
  // a long walk down a column, kept (`o.at`) with what it makes. Inside `paced(ms, fn)` it stops when the time is up and the next ask goes on
  // from that row, so a save at volume never holds the screen (step FS2); anyone else who asks meanwhile walks it to its end
  var UNTIL = 0, WAIT = { wait: 1 };
  function fWalk(o, n, fn) { for (var i = o.at || 0; i < n; i++) { fn(i); if (UNTIL && (i & 1023) === 1023 && Date.now() > UNTIL) { o.at = i + 1; throw WAIT; } } o.at = n; }
  // fn() given that long: true when it is done, false when its time was up (ask again)
  function paced(ms, fn) { var was = UNTIL; UNTIL = Date.now() + ms; try { fn(); return true; } catch (e) { if (e !== WAIT) throw e; return false; } finally { UNTIL = was; } }
  function fKey(v) { return typeof v === "string" ? "s" + v.toLowerCase() : typeof v === "number" ? f15(v) : v; }
  // the first row of a range's first column that holds the very value (`fFind`'s own answer for mode 0, no * or ? in it)
  function fPlace(rg, key) {
    if (key === null) return -1;
    if (!rg.ix) { rg.ix = new Map(); rg.iw = {}; LOOKED += rg.g.length; }
    if (rg.iw.at !== rg.g.length) fWalk(rg.iw, rg.g.length, function (i) { var v = rg.g[i][0]; if (v === null || isE(v)) return; (isT(v) ? [v.on, fKey(v.w)] : [fKey(v)]).forEach(function (k) { if (!rg.ix.has(k)) rg.ix.set(k, i); }); });
    var i = rg.ix.get(fKey(isT(key) ? key.w : key)), j = isT(key) ? rg.ix.get(key.on) : undefined; if (j !== undefined && !(i < j)) i = j; return i === undefined ? -1 : i;
  }
  function fBack(v) { var n1, m1; if (!isR(v) || v.bk) return isR(v) ? v.bk : v; n1 = v.g.length; m1 = v.g[0].length; return (v.bk = { g: n1 === 1 ? [v.g[0].slice().reverse()] : v.g.slice().reverse(), tx: v.tx && function (i, j) { return n1 === 1 ? v.tx(0, m1 - 1 - j) : v.tx(n1 - 1 - i, j); } }); }      // a line of cells from its last to its first, kept with it
  // a day is looked for among typed days as a day, not by its letters (steps FN2, DY1): `fAsDay` the line looked in and what is looked for where the nearest will do (words that may be a part's number and stand there themselves are found as they are); the very same: its own words first, so whatever
  // was found before is found still, and only where there are none the same day however it is written (`fSameDay`): two that may be a part's number are the same by their letters alone (`LOOKS`), as `=` has them, and so are words of the form Text
  function fAsDay(rg, key) { if (typeof key === "string" && LOOKS.test(key) && isR(rg) && fSeek1(rg, key, 0, true) >= 0) return [rg, key]; var w = typeof key === "number" ? key : fWhen(key), D = w === null || !isR(rg) ? null : rg.day ? rg : fDays(rg); return D ? [D, w] : [rg, key]; }
  function fSameDay(rg, key) {
    var g = typeof key === "number" ? "n" + (f15(key) || 0) : fGrain(key), v, w, a, b; if (!g) return -1; if (!isR(rg)) rg = { g: [[rg]] }; v = rg.gv || (rg.gv = fVec(rg)); w = rg.gw || (rg.gw = { m: new Map(), l: new Map() });
    if (w.at !== v.length) { if (!w.at) LOOKED += v.length; fWalk(w, v.length, function (i) { var x = v[i], k = typeof x === "number" ? "n" + (f15(x) || 0) : typeof x === "string" ? fGrain(x) : "", m; if (!k || (typeof x === "string" && rg.tx && (rg.g.length === 1 ? rg.tx(0, i) : rg.tx(i, 0)))) return; m = typeof x === "string" && LOOKS.test(x) ? w.l : w.m; if (!m.has(k)) m.set(k, i); }); }
    a = w.m.get(g); b = typeof key === "string" && LOOKS.test(key) ? undefined : w.l.get(g); return a === undefined ? (b === undefined ? -1 : b) : b === undefined ? a : Math.min(a, b);
  }
  function fSeek(rg, key, mode, plain) {
    var q = mode || typeof key === "number" ? fAsDay(rg, key) : [rg, key], at = fSeek1(q[0], q[1], mode, plain); return at < 0 && !mode ? fSameDay(rg, key) : at;
  }
  function fSeek1(rg, key, mode, plain) {
    if (mode === 0 && isR(rg) && rg.g.length >= WIDE && rg.g[0].length === 1 && !(!plain && typeof key === "string" && /[*?]/.test(key))) return fPlace(rg, key);
    var vec = fVec(rg); LOOKED += vec.length; return fFind(key, vec, mode, plain);
  }
  // SUMIFS, COUNTIFS and AVERAGEIFS (and SUMIF, COUNTIF and AVERAGEIF of columns as long as each other): the rows every condition holds in.
  // P: [range, what it looks for, ...]; `by` what is added up (null: counted). Conditions that ask for the very value are answered from one
  // walk of the columns, a sum for each value met; the first ask of a kind walks, the second makes the sums, every later one looks
  function fExact(c) {                                                  // the value a condition asks for as `fMet` keys a cell, else undefined
    if (typeof c === "number") return f15(c); if (typeof c === "boolean") return "s" + c; if (isT(c)) c = c.w; if (typeof c !== "string") return undefined;
    var m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c), t = m[2].trim(), x; if ((m[1] || "=") !== "=") return undefined;
    x = t ? tnum(t) : null; if (x) return f15(x.v); if (t && fDated(t)) return undefined;
    t = m[2].replace(/~[*?]/g, ""); return /[*?]/.test(t) ? undefined : "s" + m[2].replace(/~([*?])/g, "$1").toLowerCase();
  }
  function fMet(v, tick) { return tick && !isB(v) && typeof v !== "number" && !isE(v) ? "" : typeof v === "number" ? f15(v) : isE(v) ? null : "s" + fStr(v).toLowerCase(); }
  function fWhere(by, P, how) {
    var R = [], C = [], T = [], i, n, w, err = null; if (by && isE(by)) return by;
    for (i = 0; i < P.length; i += 2) { if (isE(P[i])) return P[i]; w = fOne(P[i + 1]); if (isE(w)) return w; R.push(isR(P[i]) ? (fNumCrit(w) && fDays(P[i])) || P[i] : { g: [[P[i]]] }); C.push(w); }
    if (by && !isR(by)) by = { g: [[by]] }; if (by) by = (how !== "sum" ? fDays(by) : fHours(by)) || by; n = R[0].g.length; w = R[0].g[0].length;
    if (R.concat(by || []).some(function (r) { return r.g.length !== n || r.g[0].length !== w; })) return fE("#VALUE!");
    function end(q) { return !q ? (how === "avg" ? fE("#DIV/0!") : 0) : how === "count" ? q.c : q.e || (how === "sum" ? q.s : how === "max" ? q.hi || 0 : how === "min" ? q.lo || 0 : q.n ? (by.day ? Math.floor(q.s / q.n) : q.s / q.n) : fE("#DIV/0!")); }
    function take(q, r, j) { q.c++; if (!by) return; var y = by.g[r][j]; if (isE(y)) q.e = q.e || y; else if ((y = fFig(by, y)) !== undefined) { q.s += y; if (!q.n || y > q.hi) q.hi = y; if (!q.n || y < q.lo) q.lo = y; q.n++; } }
    var K = C.map(fExact), rest = [], j, r, key, q;
    if (n >= WIDE && w === 1 && K.some(function (k) { return k !== undefined; })) {
      var sig = K.map(function (k, z) { if (k !== undefined) return typeof C[z] === "boolean" ? "?" : "="; rest.push(z); return typeof C[z] + C[z]; }).join("\u0001"), had = (R[0].wh || (R[0].wh = [])).filter(function (e) { return e.sig === sig && e.by === by && e.R.length === R.length && e.R.every(function (x, z) { return x === R[z]; }); })[0];
      if (had && had.at !== n) {
        if (!had.m) { had.m = new Map(); LOOKED += n * R.length; } T = rest.map(function (z) { return fCrit(C[z], asks(C[z]) && fCoded(R[z])); });
        fWalk(had, n, function (r) {
          if (!rest.every(function (z, k) { return T[k](R[z].g[r][0]); })) return;
          key = K.length === 1 ? fMet(R[0].g[r][0], typeof C[0] === "boolean") : joined(K.map(function (k, z) { return k === undefined ? k : fMet(R[z].g[r][0], typeof C[z] === "boolean"); })); q = had.m.get(key); if (!q) had.m.set(key, q = { s: 0, n: 0, c: 0, e: null }); take(q, r, 0);
        });
      }
      if (had) return end(had.m.get(K.length === 1 ? K[0] : joined(K)));
      if (R[0].wh.length > 5) R[0].wh.shift(); R[0].wh.push({ sig: sig, by: by, R: R, m: null });
    }
    function joined(l) { return l.map(function (k) { return k === undefined ? "" : typeof k + k; }).join("\u0001"); }
    T = C.map(function (c, z) { return fCrit(c, asks(c) && fCoded(R[z])); }); LOOKED += n * w * R.length; var all = { s: 0, n: 0, c: 0, e: null };
    for (r = 0; r < n; r++) for (j = 0; j < w; j++) if (T.every(function (t, z) { return t(R[z].g[r][j]); })) take(all, r, j);
    return end(all);
  }
  function fIfsOf(how) { return function (A) { var by = how === "count" ? null : A[0], P = by === null && how === "count" ? A : A.slice(1); return P.length % 2 ? fE("#ERROR!") : fWhere(by, P, how); }; }
  // a range's figures in order, the smallest first, put so once and kept with it (`re`: the first error in it): RANK, LARGE, SMALL, PERCENTILE and QUARTILE share it
  function fOrder(v) {
    var rg = fDays(v) || (isR(v) ? v : { g: [[v]] }); if (rg.rk) return rg;
    if (!rg.rw) { rg.rw = { l: [] }; LOOKED += rg.g.length; } fWalk(rg.rw, rg.g.length, function (i) { rg.g[i].forEach(function (x) { var y = fFig(rg, x); if (y !== undefined) rg.rw.l.push(y); else if (isE(x)) rg.re = rg.re || x; }); }); rg.rk = rg.rw.l.sort(function (a, b) { return a - b; }); return rg;
  }
  // where a figure stands among a range's figures (`up`: the smallest first)
  function fRank(x, rg, up) {
    var L = fOrder(rg).rk, cut = function (over) { var lo = 0, hi = L.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (over ? L[mid] <= x : L[mid] < x) lo = mid + 1; else hi = mid; } return lo; }, a = cut(false), b = cut(true);
    return a === b ? fE("#N/A") : up ? a + 1 : L.length - b + 1;
  }
  function fRound(x, d) { var k = Math.pow(10, Math.max(-15, Math.min(15, Math.trunc(d)))), a = Math.round(Math.abs(x) * k + 1e-9) / k; return x < 0 ? -a : a; }
  // ---- TEXT's way of writing (step MN1): the form of a figure ("000", "#,##0.0#", "0%", "0.00;(0.00)", "(000) 000-0000", with words round it) or of a day or an hour
  // ("dddd d mmm yyyy", "h:mm AM/PM", "[h]:mm"), read once into its parts by one reader; the rounding and the thousands are the table's own (`roundUp`, `apartBy3`'s rule).
  //   fForm(code) -> { secs: [the parts for a figure over nought, under it, nought, words], names: whether it writes a day's or a month's name } | { bad: the piece it does not know }
  // A form read another way elsewhere ("0,00", "# ##0", "jj/mm/aaaa") is not known, never guessed. Names are English, as every day of a table is written, or the workbook's own (`TONGUES`, step MN2)
  var FORMS = {}, FORM_N = 0;
  // the names of months and days a workbook may be written in: [months, short months (each way they are written), days from Monday, short days]
  var TONGUES = {
    fr: ["janvier février mars avril mai juin juillet août septembre octobre novembre décembre", ["janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc."], "lundi mardi mercredi jeudi vendredi samedi dimanche", ["lun. mar. mer. jeu. ven. sam. dim."]],
    es: ["enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre", ["ene feb mar abr may jun jul ago sep oct nov dic", "ene feb mar abr may jun jul ago sept oct nov dic", "ene. feb. mar. abr. may. jun. jul. ago. sep. oct. nov. dic.", "ene. feb. mar. abr. may. jun. jul. ago. sept. oct. nov. dic."], "lunes martes miércoles jueves viernes sábado domingo", ["lun mar mié jue vie sáb dom", "lun. mar. mié. jue. vie. sáb. dom."]],
    de: ["Januar Februar März April Mai Juni Juli August September Oktober November Dezember", ["Jan Feb Mrz Apr Mai Jun Jul Aug Sep Okt Nov Dez", "Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez", "Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez."], "Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag", ["Mo Di Mi Do Fr Sa So", "Mo. Di. Mi. Do. Fr. Sa. So."]]
  }, TONGUE = {}, NAMED = null, EXACT = null, NONE = function (n) { return Array.from({ length: n }, function (x, i) { return new Array(4).join(String.fromCharCode(57344 + n + i)); }); };
  TONGUE.zz = { M: NONE(12), m: NONE(13), D: NONE(7), d: NONE(8) };      // names that are none: what a formula says by them it says whatever a month is called
  var MAYBE = /TEXT\s*\(/i;
  function fForm(code) {
    var key = "~" + code, had = FORMS[key], S, i, c, m, run, bad = "", names = false; if (had) return had; if (++FORM_N > 500) { FORMS = {}; FORM_N = 1; }
    function sec() { return { t: [], date: false, fig: false, gen: false, word: false, ap: false, loose: "" }; }
    var out = [S = sec()], put = function (k, v) { S.t.push({ k: k, v: v }); };
    for (i = 0; i < code.length && !bad;) {
      c = code.charAt(i); run = code.slice(i);
      if (c === ";") { out.push(S = sec()); i++; }
      else if (c === '"') { m = code.indexOf('"', i + 1); if (m < 0) bad = run; else { put("l", code.slice(i + 1, m)); i = m + 1; } }
      else if (c === "\\") { put("l", code.charAt(i + 1)); i += 2; }
      else if (c === "_") { put("l", " "); i += 2; } else if (c === "*") i += 2;
      else if (c === "[") {
        m = /^\[([^\]]*)\]/.exec(run); if (!m) { bad = run; break; } i += m[0].length;
        if (/^(h+|m+|s+)$/i.test(m[1])) { put("e", m[1].charAt(0).toLowerCase()); S.date = true; }
        else if (/^\$/.test(m[1])) { c = /^\$([^-]*)(?:-([0-9a-f]+))?$/i.exec(m[1]); if (!c || (c[2] && (parseInt(c[2], 16) & 1023) !== 9 && !c[1])) bad = m[0]; else put("l", c[1]); }      // money's sign; names of another language are the file's
        else if (!/^(black|blue|cyan|green|magenta|red|white|yellow|color ?\d+)$/i.test(m[1])) bad = m[0];
      }
      else if ((m = /^general/i.exec(run))) { put("g"); S.gen = true; i += 7; }
      else if ((m = /^(am\/pm|a\/p)/i.exec(run))) { put("ap", m[0]); S.ap = S.date = true; i += m[0].length; }
      else if (/^e[+-]0/i.test(run) && S.fig) bad = run;
      else if ((m = /^[A-Za-z\u00c0-\u024f]+/.exec(run))) { put("w", m[0]); if (/^[dmyhs]+$/i.test(m[0])) S.date = true; else S.loose = S.loose || m[0]; i += m[0].length; }
      else if (/[0#?]/.test(c)) { put("n", c); S.fig = true; i++; }
      else if (c === "." || c === "," || c === "%") { put(c); i++; }
      else if (c === "@") { put("@"); S.word = true; i++; }
      else { put("l", c); i++; }
    }
    out.forEach(function (S) {
      if (bad) return; var whole = S.t.map(function (x) { return x.k === "n" ? x.v : x.k === "." || x.k === "," ? x.k : x.k === "l" && x.v === " " ? " " : x.k === "w" ? "" : "|"; }).join("");
      if (S.fig) {      // a figure: its letters are words round it, but those only a day has
        S.t.forEach(function (x) { if (bad) return; if (x.k === "e" || x.k === "ap" || (x.k === "w" && /^([dmyhs])\1+$/i.test(x.v))) bad = x.v; if (x.k === "w") x.k = "l"; });
        m = /[0#?]\/[0#?]/.exec(code) || /# #+0/.exec(whole) || /\.[0#?]*,[0#?]/.exec(whole) || /\.0*#+0/.exec(whole) || (whole.indexOf(".") < 0 && /,0{1,2}(?![0#?,])/.exec(whole)); if (m && !bad) bad = m[0]; S.date = false; return;
      }
      if (S.loose && !S.word) { bad = S.loose; return; } if (!S.date) return;
      var L = []; S.t.forEach(function (x) { if (x.k !== "w") { L.push(x); return; } (x.v.match(/d+|m+|y+|h+|s+/gi) || []).forEach(function (r) { L.push({ k: r.charAt(0).toLowerCase(), v: r.length }); }); });
      var at = L.filter(function (x) { return /^[dmyhse]$/.test(x.k); }), of = function (x) { return x && (x.k === "e" ? x.v : x.k); };      // an m after the hours or before the seconds is minutes
      at.forEach(function (x, j) { if (x.k === "m" && x.v < 3 && (of(at[j - 1]) === "h" || of(at[j + 1]) === "s")) x.k = "i"; }); S.t = L;
      if (L.some(function (x) { return (x.k === "d" || x.k === "m") && x.v > 2; })) names = L.some(function (x) { return (x.k === "d" || x.k === "m") && x.v === 3; }) ? 2 : names || 1;      // 2: a short name among them
    });
    return (FORMS[key] = bad ? { bad: bad } : { secs: out, names: names });
  }
  function fMomentSay(x, S, L) {      // `L` (`tongue`): the names of another language, English where none is handed
    if (x < 0 || x >= 2958466) return fE("#VALUE!"); var days = Math.floor(x + 1e-9), all = Math.round((x - days) * 86400), two = function (n) { return (n < 10 ? "0" : "") + n; }; if (all > 86399) all = 86399;
    if (!S.t.some(function (q) { return q.k === "s" || (q.k === "e" && q.v === "s"); })) all = Math.min(86399, Math.floor((x - days) * 1440 + 1e-6) * 60);      // with no seconds asked, the minute that is running
    var dt = new Date(DAY0 + days * 864e5), Mo = dt.getUTCMonth(), D = dt.getUTCDate(), wd = (dt.getUTCDay() + 6) % 7, H = Math.floor(all / 3600), Mi = Math.floor(all / 60) % 60, tot = days * 86400 + all, num = function (n, q) { return q.v > 1 ? two(n) : String(n); };
    return S.t.map(function (q) {
      if (q.k === "l") return q.v; if (q.k === "ap") return H < 12 ? q.v.split("/")[0] : q.v.split("/")[1]; if (q.k === "e") return String(Math.floor(tot / (q.v === "h" ? 3600 : q.v === "m" ? 60 : 1)));
      if (q.k === "h") return num(S.ap ? H % 12 || 12 : H, q); if (q.k === "i") return num(S.t.some(function (y) { return y.k === "e" && y.v === "m"; }) ? 0 : Mi, q); if (q.k === "s") return num(all % 60, q);
      if (q.k === "d") return q.v > 2 ? (q.v > 3 ? (L ? L.D : RUNS_ON[3])[wd] : (L ? L.d : RUNS_ON[2])[wd]) : num(D, q); if (q.k === "m") return q.v === 3 ? (L ? L.m : MON)[Mo] : q.v === 5 ? (L ? L.M : MON)[Mo].charAt(0) : q.v > 3 ? (L ? L.M : RUNS_ON[1])[Mo] : num(Mo + 1, q);
      return q.k === "y" ? (q.v > 2 ? String(dt.getUTCFullYear()) : two(dt.getUTCFullYear() % 100)) : q.k === "g" || q.k === "@" ? "" : q.k;
    }).join("");
  }
  function fFigSay(a, S) {
    var T = S.t, dot = -1, last = -1, i, per = 0, by = 1, group = false, dec = [], many = 0;
    T.forEach(function (x, j) { if (x.k === "%") per++; else if (x.k === "." && dot < 0) dot = j; else if (x.k === "n") { last = j; if (dot < 0) many++; else dec.push(x.v); } });
    T.forEach(function (x, j) { if (x.k !== ",") return; var on = T.slice(j + 1, dot < 0 || j > dot ? T.length : dot).some(function (y) { return y.k === "n"; }), had = T.slice(0, j).some(function (y) { return y.k === "n"; }); if (!had) return; if (on) group = true; else by *= 1000; });      // between digits: thousands apart; after the last: a thousand of them
    var body = roundUp(+(a * Math.pow(100, per) / by).toPrecision(15), Math.min(15, dec.length)).split("."), I = body[0] === "0" ? "" : body[0], D = (body[1] || "").split(""), first = true, left = Math.max(many, I.length), n = 0;
    for (i = D.length - 1; i >= 0 && D[i] === "0" && dec[i] !== "0"; i--) D[i] = dec[i] === "?" ? " " : "";
    var digits = function (upto, sign) { var o = ""; for (; left > upto; left--) { var d = left <= I.length ? I.charAt(I.length - left) : sign === "0" ? "0" : sign === "?" ? " " : ""; o += d + (d && d !== " " && group && left > 1 && (left - 1) % 3 === 0 ? "," : ""); } return o; };
    var s = T.map(function (x, j) {
      if (x.k === "l") return x.v; if (x.k === "%") return "%"; if (x.k === "g") return numSay(a); if (x.k === "@") return numSay(a);
      if (x.k === ".") return j !== dot ? "." : (many ? "" : digits(0, "#")) + (last < 0 ? "" : "."); if (x.k === ",") return S.fig && j > 0 && T.slice(0, j).some(function (y) { return y.k === "n"; }) ? "" : ",";
      if (dot >= 0 && j > dot) return D[n++] || ""; var q = many--; return digits(q - 1, x.v);
    }).join("");
    return { t: s, none: !/[1-9]/.test(body.join("")) };
  }
  function fText(v, f, L) {
    f = String(f); var F = fForm(f), S, x, y; if (F.bad) { x = fE("#VALUE!"); x.form = F.bad; return x; }
    S = F.secs; if (!f) return ""; if (isB(v)) return fStr(v);
    x = typeof v === "number" ? v : v === null ? 0 : fNum(v); if (isE(v)) return v;
    if (isE(x) || (S[0].word && S.length === 1)) { S = S.length > 3 ? S[3] : S.filter(function (q) { return q.word; })[0]; return S ? S.t.map(function (q) { return q.k === "l" || q.k === "w" ? q.v : q.k === "@" ? fStr(v) : ""; }).join("") : fStr(v); }
    if (S[0].date) return fMomentSay(x, S[0], L);
    S = S.filter(function (q, i) { return i < 3 && !(q.word && i); }); var neg = x < 0, own = S.length > 1 && neg; y = fFigSay(Math.abs(x), own ? S[1] : !x && S.length > 2 ? S[2] : S[0]);
    return (neg && !own && !y.none ? "-" : "") + y.t;
  }
  function fNow() { var d = new Date(); return dayNo(d.getFullYear(), d.getMonth(), d.getDate()) + (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()) / 86400; }      // the one place a clock is read
  function fToday() { return Math.floor(fNow()); }
  function fEdge(x, way) { return x.length ? x.reduce(function (a, b) { return (b - a) * way > 0 ? b : a; }) : 0; }      // the largest (1) or the smallest (-1), of a column of any length
  function fInt(v) { var x = fNum(v); return isE(x) ? x : Math.trunc(x + (x < 0 ? -1e-9 : 1e-9)); }
  // the common set (the owner's list, word for word): a name, the fewest and the most values it takes, and what it answers. A line
  // marked `raw` is given its values as they are (errors too); one marked `lazy` is given the tree and works out only what it needs
  // (step DA4g2) a fifth value says the function's name in a spreadsheet file where it is another (`_xlfn.` before a later function's
  // name, as the file format writes it) and `false` where the file has none; none: the same name (`out` below)
  var FNS = {
    SUM: [1, 99, function (A) { var x = fNums(A); return isE(x) ? x : fSum(x); }],
    AVERAGE: [1, 99, function (A) { var x = fNums(A, true); return isE(x) ? x : x.length ? fMid(fSum(x) / x.length, A) : fE("#DIV/0!"); }],
    MIN: [1, 99, function (A) { var x = fNums(A, true); return isE(x) ? x : fEdge(x, -1); }],
    MAX: [1, 99, function (A) { var x = fNums(A, true); return isE(x) ? x : fEdge(x, 1); }],
    COUNT: [1, 99, function (A) { var n = 0; A.forEach(function (v) { var D = fDays(v); fEach(D || v, function (x, inR) { if ((inR && !D ? fFig(v, x) !== undefined || fCellDay(v, x) !== undefined : typeof x === "number") || (!inR && x !== null && !isE(x) && !isE(fNum(x)))) n++; }); }); return n; }, "raw"],
    COUNTA: [1, 99, function (A) { var n = 0; A.forEach(function (v) { fEach(v, function (x) { if (x !== null && x !== "") n++; }); }); return n; }, "raw"],
    IF: [2, 3, function (A, ev, T) { var c = fLone(ev(A[0])); if (isR(c)) return T.pick([c, ev(A[1]), A.length > 2 ? ev(A[2]) : false], function (L) { var t = fBool(L[0]); return isE(t) ? t : t ? 1 : 2; }, A); c = fBool(c); return isE(c) ? c : c ? ev(A[1]) : A.length > 2 ? ev(A[2]) : false; }, "lazy"],
    AND: [1, 99, function (A) { return fAll(A, true); }],
    OR: [1, 99, function (A) { return fAll(A, false); }],
    ROUND: [1, 2, function (A) { var x = fNum(A[0]), d = A.length > 1 ? fNum(A[1]) : 0; return isE(x) ? x : isE(d) ? d : fRound(x, d); }],
    ABS: [1, 1, function (A) { var x = fNum(A[0]); return isE(x) ? x : Math.abs(x); }],
    SUMIF: [2, 3, function (A) { return fIfs(A, "sum"); }, "raw"],
    COUNTIF: [2, 2, function (A) { return fIfs(A, "count"); }, "raw"],
    AVERAGEIF: [2, 3, function (A) { return fIfs(A, "avg"); }, "raw"],
    IFERROR: [2, 2, function (A, ev, T) { var x = ASWAS ? fOne(ev(A[0])) : fLone(ev(A[0])); return isR(x) ? T.pick([x, fHas(x, isE) ? ev(A[1]) : null], function (L) { return isE(L[0]) ? 1 : 0; }, A) : isE(x) ? ev(A[1]) : x; }, "lazy"],
    VLOOKUP: [3, 4, function (A) {
      var key = fOne(A[0]), rg = A[1], col = fInt(fOne(A[2])), near = A.length > 3 && A[3] !== null ? fBool(fOne(A[3])) : true;
      if (isE(key)) return key; if (isE(rg)) return rg; if (!isR(rg)) return fE("#VALUE!"); if (isE(col)) return col; if (isE(near)) return near;
      if (col < 1 || col > rg.g[0].length) return fE("#REF!", ["col", col, rg.g[0].length]);
      var once = !near && rg.g.length >= WIDE && !(typeof key === "string" && /[*?]/.test(key)), at = once ? fPlace(rg, key) : -1; if (at < 0 && !(once && typeof key === "string" && !fGrain(key))) at = fSeek(rg.c1 || (rg.c1 = { g: rg.g.map(function (r) { return [r[0]]; }), tx: rg.tx }), key, near ? -1 : 0); return at < 0 ? fE("#N/A") : rg.g[at][col - 1];
    }, "raw"],
    XLOOKUP: [3, 6, function (A, ev, T) {
      var key = fLone(ev(A[0])); if (isR(key)) { var rest = [{ k: "is", v: T.cells(A[1], ev(A[1])) }, { k: "is", v: ev(A[2]) }].concat(A.slice(3)); return fEach1([key], function (L) { return fTop(FNS.XLOOKUP[2]([{ k: "is", v: L[0] }].concat(rest), ev, T)); }); }      // several looked for: an answer each
      var look = T.cells(A[1], ev(A[1])), ret = ev(A[2]), mode = A.length > 4 && A[4].k !== "nil" ? fInt(fOne(ev(A[4]))) : 0, way = A.length > 5 && A[5].k !== "nil" ? fInt(fOne(ev(A[5]))) : 1;
      if (isE(key)) return key; if (isE(look)) return look; if (isE(ret)) return ret; if (isE(mode)) return mode; if (isE(way)) return way;
      if ([-1, 0, 1, 2].indexOf(mode) < 0 || [-2, -1, 1, 2].indexOf(way) < 0) return fE("#VALUE!");
      if (isR(look) && look.g.length > 1 && look.g[0].length > 1 || !isR(ret) && isR(look) && look.g.length * look.g[0].length !== 1) return fE("#VALUE!");
      // the fifth part: 0 the very same (a * is a star), -1 or 1 else the next smaller or larger, 2 with * and ? for any letters; the sixth: from the first row (1, 2) or from the last (-1, -2)
      var at = fSeek(way < 0 ? fBack(look) : look, key, mode === 2 ? 0 : mode, mode === 0); if (at >= 0 && way < 0 && isR(look)) at = Math.max(look.g.length, look.g[0].length) - 1 - at;
      if (at < 0) return A.length > 3 && A[3].k !== "nil" ? ev(A[3]) : fE("#N/A", mode !== 2 && typeof key === "string" && /[*?]/.test(key) ? ["wild"] : undefined);
      if (!isR(ret)) return ret;
      var down = !isR(look) || look.g[0].length === 1; if (down ? at >= fHigh1(ret) : at >= fWide1(ret)) return fE("#VALUE!");
      if (ASWAS) return down ? ret.g[at][0] : ret.g[0][at]; return fLone(down ? fPartOf(ret, at, at, 0, fWide1(ret) - 1) : fPartOf(ret, 0, look.g.length === 1 && look.g[0].length > 1 ? fHigh1(ret) - 1 : 0, at, at));      // the whole row (the whole column) it stands in (step FN2)
    }, "lazy", "_xlfn.XLOOKUP"],
    INDEX: [2, 3, function (A) {
      var rg = isR(A[0]) ? A[0] : { g: [[A[0]]] }, r = fInt(fOne(A[1])), c = A.length > 2 && A[2] !== null ? fInt(fOne(A[2])) : null;
      if (isE(r)) return r; if (isE(c)) return c; if (!isE(A[0]) && ((r === 0 && !fNum(fOne(A[1])) && (c === null || c >= 0)) || (c === 0 && r > 0 && !fNum(fOne(A[2]))))) {      // 0: every row, every column (step FN2)
        if (ASWAS) return fE("#VALUE!", ["before"]); if (r > fHigh1(rg)) return fE("#REF!", ["row", r, fHigh1(rg)]); if (c > fWide1(rg)) return fE("#REF!", ["col", c, fWide1(rg)]); return fLone(fPartOf(rg, r ? r - 1 : 0, r ? r - 1 : fHigh1(rg) - 1, c ? c - 1 : 0, c ? c - 1 : fWide1(rg) - 1)); }
      if (c === null) { if (rg.g.length === 1 && rg.g[0].length > 1) { c = r; r = 1; } else c = 1; }
      if (r < 1 || c < 1) return fE("#VALUE!"); if (isE(A[0]) && (r > 1 || c > 1)) return fE("#REF!"); if (r > rg.g.length) return fE("#REF!", ["row", r, rg.g.length]); if (c > rg.g[0].length) return fE("#REF!", ["col", c, rg.g[0].length]);
      return rg.g[r - 1][c - 1];
    }, "raw"],
    MATCH: [2, 3, function (A) {
      var key = fOne(A[0]), flat = !isR(A[1]) || A[1].g.length === 1 || A[1].g[0].length === 1, how = A.length > 2 && A[2] !== null ? fInt(fOne(A[2])) : 1;
      if (isE(key)) return key; if (isE(A[1])) return A[1]; if (!flat) return fE("#N/A"); if (isE(how)) return how;
      var at = fSeek(A[1], key, how > 0 ? -1 : how < 0 ? 1 : 0); return at < 0 ? fE("#N/A") : at + 1;
    }, "raw"],
    TEXT: [2, 2, function (A, ev) { return fText(A[0], fStr(A[1]), ev && ev.tg); }],      // `tg`: the names of the workbook's language (step MN2)
    CONCAT: [1, 99, function (A) { var s = "", err = null; A.forEach(function (v) { fEach(v, function (x) { if (isE(x)) err = err || x; else s += fStr(x); }); }); return err || s; }, null, "_xlfn.CONCAT"],
    LEFT: [1, 2, function (A) { var n = A.length > 1 ? fInt(A[1]) : 1; return isE(n) ? n : n < 0 ? fE("#VALUE!") : fStr(A[0]).slice(0, n); }],
    RIGHT: [1, 2, function (A) { var n = A.length > 1 ? fInt(A[1]) : 1, s = fStr(A[0]); return isE(n) ? n : n < 0 ? fE("#VALUE!") : n ? s.slice(-n) : ""; }],
    MID: [3, 3, function (A) { var a = fInt(A[1]), n = fInt(A[2]); return isE(a) ? a : isE(n) ? n : a < 1 || n < 0 ? fE("#VALUE!") : fStr(A[0]).substr(a - 1, n); }],
    LEN: [1, 1, function (A) { return fStr(A[0]).length; }],
    TODAY: [0, 0, function () { return fToday(); }],
    DATE: [3, 3, function (A) {
      var y = fInt(A[0]), m = fInt(A[1]), d = fInt(A[2]); if (isE(y)) return y; if (isE(m)) return m; if (isE(d)) return d;
      if (y >= 0 && y < 1900) y += 1900; if (!(y >= 0 && y <= 9999) || Math.abs(m) > 120000 || Math.abs(d) > 4000000) return fE("#NUM!");
      var v = Math.round((Date.UTC(y, m - 1, d) - DAY0) / 864e5); return v >= 0 && v <= 2958465 ? v : fE("#NUM!");
    }]
  };
  // ---- more of a spreadsheet's everyday set (step DA4b of docs/plan-data.md, Part A, A7: "the larger list of functions"): lines of
  // the same table, so a table on a slide or a dashboard and a handmade sheet work them out alike. A line marked `one` takes single
  // values (a range of one cell at the most). N15c's list (`names`) stays as it was; `all` names every function
  var N15C = Object.keys(FNS);
  function fYmd(v) { var d = new Date(DAY0 + Math.floor(v + 1e-9) * 864e5); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; }
  function fDay(y, m, d) { var v = Math.round((Date.UTC(y, m, d) - DAY0) / 864e5); return v >= 0 && v <= 2958465 ? v : fE("#NUM!"); }
  function fDate1(A, fn) { var x = fNum(A[0]); return isE(x) ? x : x < 0 || x >= 2958466 ? fE("#NUM!") : fn(fYmd(x), x); }      // (31 December 9999 is the last day there is; step FN2, F635)
  function fMonths(A, end) {                                           // a day so many months on: the same day of the month (the month's last where it has none), or the month's last day
    var x = fNum(A[0]), k = fInt(A[1]); if (isE(x)) return x; if (isE(k)) return k; if (x < 0) return fE("#NUM!");
    var p = fYmd(x), last = new Date(Date.UTC(p[0], p[1] + k + 1, 0)).getUTCDate(); return fDay(p[0], p[1] + k, end ? last : Math.min(p[2], last));
  }
  function fUpDown(A, up) {
    var x = fNum(A[0]), d = A.length > 1 ? fNum(A[1]) : 0; if (isE(x)) return x; if (isE(d)) return d;
    var k = Math.pow(10, Math.max(-15, Math.min(15, Math.trunc(d)))), a = Math.abs(x) * k, r = (up ? Math.ceil(a - 1e-9) : Math.floor(a + 1e-9)) / k; return x < 0 ? -r : r;
  }
  function fIs(test) { return [1, 1, function (A) { return test(fOne(A[0])); }, "is"]; }
  var MORE = {
    ROUNDUP: [1, 2, function (A) { return fUpDown(A, true); }, "one"],
    ROUNDDOWN: [1, 2, function (A) { return fUpDown(A, false); }, "one"],
    INT: [1, 1, function (A) { var x = fNum(A[0]); return isE(x) ? x : Math.floor(x + 1e-9); }, "one"],
    MOD: [2, 2, function (A) { var a = fNum(A[0]), b = fNum(A[1]); return isE(a) ? a : isE(b) ? b : b === 0 ? fE("#DIV/0!") : a - b * Math.floor(a / b); }, "one"],
    POWER: [2, 2, function (A) { var a = fNum(A[0]), b = fNum(A[1]); if (isE(a)) return a; if (isE(b)) return b; var p = Math.pow(a, b); return isFinite(p) ? p : fE("#NUM!"); }, "one"],
    SQRT: [1, 1, function (A) { var x = fNum(A[0]); return isE(x) ? x : x < 0 ? fE("#NUM!") : Math.sqrt(x); }, "one"],
    MEDIAN: [1, 99, function (A) { var x = fNums(A, true); if (isE(x)) return x; if (!x.length) return fE("#NUM!"); x.sort(function (a, b) { return a - b; }); var h = x.length >> 1; return x.length % 2 ? x[h] : fMid((x[h - 1] + x[h]) / 2, A); }],
    PRODUCT: [1, 99, function (A) { var x = fNums(A); return isE(x) ? x : x.reduce(function (a, b) { return a * b; }, 1); }],
    COUNTBLANK: [1, 99, function (A) { var n = 0; A.forEach(function (v) { if (v && v.core) n += v.high * v.wide - v.core.reduce(function (k, r) { return k + r.length; }, 0); fEach(v, function (x) { if (x === null || x === "") n++; }); }); return n; }, "raw"],
    NOT: [1, 1, function (A) { var b = fBool(A[0]); return isE(b) ? b : !b; }, "one"],
    IFS: [2, 98, function (A, ev, T) { for (var i = 0; i + 1 < A.length; i += 2) { var c = fLone(ev(A[i])); if (isR(c)) return T.pick(A.slice(i, A.length - (A.length - i) % 2).map(function (x, k) { return k ? ev(x) : c; }), function (L) { for (var k = 0; k < L.length; k += 2) { var t = fBool(L[k]); if (isE(t)) return t; if (t) return k + 1; } return fE("#N/A"); }, A.slice(i)); c = fBool(c); if (isE(c)) return c; if (c) return ev(A[i + 1]); } return fE("#N/A"); }, "lazy", "_xlfn.IFS"],
    ISBLANK: fIs(function (v) { return v === null; }),
    ISNUMBER: fIs(function (v) { return typeof v === "number"; }),
    ISTEXT: fIs(function (v) { return typeof v === "string"; }),
    TRIM: [1, 1, function (A) { return fStr(A[0]).replace(/ +/g, " ").trim(); }, "one"],
    UPPER: [1, 1, function (A) { return fStr(A[0]).toUpperCase(); }, "one"],
    LOWER: [1, 1, function (A) { return fStr(A[0]).toLowerCase(); }, "one"],
    PROPER: [1, 1, function (A) { return fStr(A[0]).toLowerCase().replace(/(^|[^a-z\u00df-\u00ff])([a-z\u00df-\u00ff])/g, function (m, a, b) { return a + b.toUpperCase(); }); }, "one"],
    SUBSTITUTE: [3, 4, function (A) {
      var s = fStr(A[0]), a = fStr(A[1]), n = A.length > 3 ? fInt(A[3]) : 0, i, at = -1; if (isE(n)) return n;
      if (A.length > 3) { if (n < 1) return fE("#VALUE!"); if (!a) return s; for (i = 0; i < n; i++) { at = s.indexOf(a, i ? at + a.length : 0); if (at < 0) return s; } return (s.slice(0, at) + fStr(A[2]) + s.slice(at + a.length)).slice(0, LIMITS.long); }
      return a ? s.split(a).join(fStr(A[2])).slice(0, LIMITS.long) : s; }, "one"],
    FIND: [2, 3, function (A) { var k = A.length > 2 ? fInt(A[2]) : 1; if (isE(k)) return k; if (k < 1) return fE("#VALUE!"); var at = fStr(A[1]).indexOf(fStr(A[0]), k - 1); return at < 0 ? fE("#VALUE!") : at + 1; }, "one"],
    VALUE: [1, 1, function (A) { return fNum(A[0]); }, "one"],
    TEXTJOIN: [3, 99, function (A) {
      var sep = fStr(fOne(A[0])), skip = fBool(fOne(A[1])), out = [], err = null; if (isE(sep)) return sep; if (isE(skip)) return skip;
      A.slice(2).forEach(function (v) { fEach(v && v.core && !skip ? { g: v.g } : v, function (x) { if (isE(x)) { err = err || x; return; } var t = fStr(x); if (t || !skip) out.push(t); }); }); return err || out.join(sep).slice(0, LIMITS.long);
    }, null, "_xlfn.TEXTJOIN"],
    YEAR: [1, 1, function (A) { return fDate1(A, function (p) { return p[0]; }); }, "one"],
    MONTH: [1, 1, function (A) { return fDate1(A, function (p) { return p[1] + 1; }); }, "one"],
    DAY: [1, 1, function (A) { return fDate1(A, function (p) { return p[2]; }); }, "one"],
    WEEKDAY: [1, 2, function (A) { var how = A.length > 1 ? fInt(A[1]) : 1; if (isE(how)) return how; if ([1, 2, 3, 11, 12, 13, 14, 15, 16, 17].indexOf(how) < 0) return fE("#NUM!"); return fDate1(A, function (p, x) { var w = new Date(DAY0 + Math.floor(x + 1e-9) * 864e5).getUTCDay(); return how === 1 ? w + 1 : how === 3 ? (w + 6) % 7 : (w + 7 - (how > 10 ? (how - 10) % 7 : 1)) % 7 + 1; }); }, "one"],
    DAYS: [2, 2, function (A) { var b = fInt(A[0]), a = fInt(A[1]); return isE(b) ? b : isE(a) ? a : b - a; }, "one", "_xlfn.DAYS"],
    DATEDIF: [3, 3, function (A) {
      var a = fInt(A[0]), b = fInt(A[1]), u = fStr(A[2]).toUpperCase(); if (isE(a)) return a; if (isE(b)) return b; if (a < 0 || b < a) return fE("#NUM!");
      if (u === "D") return b - a; if (["M", "Y", "YM", "YD"].indexOf(u) < 0) return fE("#NUM!");
      var p = fYmd(a), q = fYmd(b), m = (q[0] - p[0]) * 12 + q[1] - p[1] - (q[2] < p[2] ? 1 : 0);
      if (u === "YD") return b - fDay(q[0] - (q[1] < p[1] || (q[1] === p[1] && q[2] < p[2]) ? 1 : 0), p[1], p[2]); return u === "M" ? m : u === "YM" ? m % 12 : Math.floor(m / 12);
    }, "one"],
    EDATE: [2, 2, function (A) { return fMonths(A, false); }, "one"],
    EOMONTH: [2, 2, function (A) { return fMonths(A, true); }, "one"],
    SUMIFS: [3, 99, fIfsOf("sum"), "raw"],
    COUNTIFS: [2, 98, fIfsOf("count"), "raw"],
    AVERAGEIFS: [3, 99, fIfsOf("avg"), "raw"],
    RANK: [2, 3, function (A) {
      var x = fOne(A[0]), up = A.length > 2 && A[2] !== null ? fNum(fOne(A[2])) : 0; if (isE(x)) return x; x = x === null ? fE("#N/A") : fNum(x);
      return isE(x) ? x : isE(A[1]) ? A[1] : isE(up) ? up : fRank(x, isR(A[1]) ? A[1] : { g: [[A[1]]] }, up !== 0);
    }, "raw"]
  };
  Object.keys(MORE).forEach(function (k) { FNS[k] = MORE[k]; });
  // ---- the functions people use most (step FN1; the owner, D-23: "more formulas ... the best, most used, must-use functionalities"): lines of the
  // same table. A line's rule may take a third value, what the table itself answers (`T` of fmLive): `many(tree)` a sum on whole ranges worked out
  // cell by cell (A2:A9="North"), `box(tree)` the cells a range names, `at()` where the formula stands, `sub`, `prod` for SUBTOTAL and SUMPRODUCT.
  // Where a spreadsheet's published definition leaves a choice, docs/reference/data-formula.md (step FN1) says which was taken
  function fTidy(v) { return isFinite(v) ? +v.toPrecision(15) : fE("#NUM!"); }
  function fFigs(A, fn) {                                              // single figures, a part left out as nought; the first error is the answer
    var x = A.map(fNum), i; for (i = 0; i < x.length; i++) if (isE(x[i])) return x[i]; return fn(x[0] || 0, x[1] || 0, x[2] || 0, x[3] || 0, x[4] || 0, x);
  }
  function f1(fn) { return [1, 1, function (A) { return fFigs(A, fn); }, "one"]; }
  function f2(least, most, fn) { return [least, most, function (A) { return fFigs(A, fn); }, "one"]; }
  function fKth(way) { return [2, 2, function (A) { var L = fOrder(A[0]), k = fInt(fOne(A[1])), n = L.rk.length; return L.re || (isE(k) ? k : k < 1 || k > n ? fE("#NUM!") : L.rk[way > 0 ? n - k : k - 1]); }, "raw"]; }
  function fPart(v, k) { var L = fOrder(v), n = L.rk.length, p, lo; if (L.re) return L.re; if (isE(k)) return k; if (!n || k < 0 || k > 1) return fE("#NUM!"); p = k * (n - 1); lo = Math.floor(p + 1e-12); return lo + 1 < n ? L.rk[lo] + Math.max(0, p - lo) * (L.rk[lo + 1] - L.rk[lo]) : L.rk[n - 1]; }
  function fSpread(whole, root) {
    return [1, 99, function (A) {
      var x = fNums(A), n = x.length, mid, v; if (isE(x)) return x; if (n < (whole ? 1 : 2)) return fE("#DIV/0!");
      mid = x.reduce(function (a, b) { return a + b; }, 0) / n; v = x.reduce(function (a, b) { return a + (b - mid) * (b - mid); }, 0) / (whole ? n : n - 1); return root ? Math.sqrt(v) : v;
    }];
  }
  function fStep(x, s, up) {                                           // CEILING and FLOOR: the next multiple; of a figure below zero away from zero only where the multiple is below zero too (CEILING), or is not (FLOOR)
    if (!x) return 0; if (!s) return up ? 0 : fE("#DIV/0!"); if (x > 0 && s < 0) return fE("#NUM!");
    var k = x / s, n = Math.round(k); if (Math.abs(k - n) > 1e-10 * Math.max(1, Math.abs(k))) n = up ? Math.ceil(k) : Math.floor(k); return fTidy(n * s);
  }
  function fEven(odd) { return f1(function (x) { var a = Math.abs(x), n = 2 * Math.ceil((a - odd) / 2) + odd; return x < 0 ? -n : n; }); }
  function fParity(odd) { return [1, 1, function (A) { var x = isB(A[0]) ? fE("#VALUE!") : fNum(A[0]); return isE(x) ? x : Math.abs(Math.trunc(x)) % 2 === odd; }, "one"]; }
  var HIGH = "";
  function fHigh() { if (!HIGH) { var b = new Uint8Array(128), i; for (i = 0; i < 128; i++) b[i] = 128 + i; HIGH = new TextDecoder("windows-1252").decode(b); } return HIGH; }      // the letters 128 to 255 of a spreadsheet's CHAR
  function fCut(A, after) {                                            // the words before or after a mark, the n-th of them, counted from the end where n is below zero
    var s = fStr(A[0]), d = fStr(A[1]), k = A.length > 2 && A[2] !== null ? fInt(A[2]) : 1, low = A.length > 3 ? fNum(A[3]) : 0, end = A.length > 4 ? fNum(A[4]) : 0, S, D, P = [], i = 0, p;
    if (isE(k)) return k; if (isE(low)) return low; if (isE(end)) return end; if (!k || Math.abs(k) > s.length) return fE("#VALUE!"); if (!d) return after === k > 0 ? s : "";
    S = low ? s.toLowerCase() : s; D = low ? d.toLowerCase() : d; while ((i = S.indexOf(D, i)) >= 0) { P.push([i, i + d.length]); i += d.length; }
    if (end) { if (k > 0) P.push([s.length, s.length]); else P.unshift([0, 0]); }
    p = P[k > 0 ? k - 1 : P.length + k]; return p ? (after ? s.slice(p[1]) : s.slice(0, p[0])) : A.length > 5 && A[5] !== null ? A[5] : fE("#N/A");
  }
  function fPlain(A) {                                                 // NUMBERVALUE: a figure whose decimal and thousands signs are said
    var s = fStr(A[0]).replace(/\s/g, ""), d = (A.length > 1 && fStr(A[1]).charAt(0)) || ".", g = (A.length > 2 && fStr(A[2]).charAt(0)) || ",", m = /^(.*?)(%*)$/.exec(s), P = m[1].split(d); if (!s) return 0;
    s = P[0].split(g).join("") + (P.length > 1 ? "." + P[1] : ""); return P.length > 2 || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? fE("#VALUE!") : fTidy(+s / Math.pow(100, m[2].length));
  }
  // days: a day's number, 0 a Saturday when divided by seven. The holidays of a range are read once and kept with it, in order, Saturdays and Sundays left out
  function fMoment(at) { return f1(function (x) { return x < 0 ? fE("#NUM!") : at(Math.round((x - Math.floor(x)) * 86400) % 86400); }); }
  function fYear1(y) { return Math.round((Date.UTC(y, 0, 1) - DAY0) / 864e5); }
  function fWeek(x, how) {
    var first = how === 1 || how === 17 ? 1 : how === 2 ? 2 : how >= 11 && how <= 16 ? how - 9 : 0, y; x = Math.floor(x); if (x < 0 || (!first && how !== 21)) return fE("#NUM!");
    if (how === 21) { x += 3 - (x + 5) % 7; y = fYear1(fYmd(x)[0]); return Math.floor((x - y) / 7) + 1; }      // the week its Thursday stands in
    y = fYear1(fYmd(x)[0]); return Math.floor((x - y + (y + 7 - first) % 7) / 7) + 1;
  }
  function fWorks(x) { x -= 2; return Math.floor(x / 7) * 5 + Math.min(5, ((x % 7) + 7) % 7 + 1); }      // how many Mondays to Fridays up to a day
  function fDaysOff(v) {
    if (v === undefined || v === null) return []; var rg = isR(v) ? v : { g: [[v]] }, l; if (rg.off) return rg.off; if (!rg.ow) { rg.ow = { l: [], e: null }; LOOKED += rg.g.length; }
    fWalk(rg.ow, rg.g.length, function (i) { rg.g[i].forEach(function (x) { if (x === null || x === "") return; x = fNum(x); if (isE(x)) { rg.ow.e = rg.ow.e || x; return; } x = Math.floor(x); if (x % 7 > 1) rg.ow.l.push(x); }); }); l = rg.ow.l;
    return rg.off = rg.ow.e || l.sort(function (a, b) { return a - b; }).filter(function (x, i) { return !i || x !== l[i - 1]; });
  }
  function fUnder(L, x) { var lo = 0, hi = L.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (L[mid] < x) lo = mid + 1; else hi = mid; } return lo; }      // how many of a list in order stand before x
  function fDays2(A, fn) { var a = fInt(fOne(A[0])), b = fInt(fOne(A[1])), H = fDaysOff(A[2]); return isE(a) ? a : isE(b) ? b : isE(H) ? H : fn(a, b, H); }
  function fOn(x, n) {                                                 // so many working days on from a day (back, below zero)
    var w = (x + 5) % 7; if (!n) return x; if (n > 0) { if (w > 4) { x -= w - 4; w = 4; } return x + n + 2 * Math.floor((w + n) / 5); }
    if (w > 4) { x += 7 - w; w = 0; } return x + n - 2 * Math.floor((4 - w - n) / 5);
  }
  // money over time: what is left of the sum of all payments at a rate `r`, nought where the parts belong together (`t`: paid at each period's start)
  function fGrow(r, n) { return r ? Math.expm1(n * Math.log1p(r)) / r : n; }
  function fLeft(r, n, pmt, pv, fv, t) { return pv * Math.pow(1 + r, n) + pmt * (1 + r * (t ? 1 : 0)) * fGrow(r, n) + fv; }
  function fSolve(f, r) {                                              // the rate at which `f` is nought, from a first guess: a hundred steps at the most
    if (r <= -1) return fE("#NUM!");
    for (var i = 0; i < 100; i++) {
      var y = f(r), h = 1e-6 * Math.max(1, Math.abs(r)), to = r - y * 2 * h / (f(r + h) - f(r - h)); if (y === 0) return r; if (!isFinite(to)) return fE("#NUM!");
      if (to <= -1) { r = (r - 1) / 2; continue; } if (Math.abs(to - r) < 1e-12 * Math.max(1, Math.abs(to))) return to; r = to;
    }
    return fE("#NUM!");
  }
  // where a value stands in a line put in order once and kept with it: the last of the largest that is no larger; no smaller than all of them, the
  // last of its kind, as a spreadsheet's own halving finds it in a line in no order (LOOKUP)
  function fLine(rg) { return rg.g.length === 1 || rg.g[0].length === 1; }
  function fNear(rg, key) {
    var q = fAsDay(rg, key); rg = q[0]; key = q[1]; var k = typeof key, L, lo = 0, hi, mid; if (!rg.nr) {
      if (!rg.nw) { rg.nw = { v: fVec(rg), t: {} }; LOOKED += rg.g.length; } fWalk(rg.nw, rg.nw.v.length, function (i) { var v = rg.nw.v[i]; if (v !== null && !isE(v)) { var t = rg.nw.t; if (isT(v)) { (t.tick || (t.tick = [])).push([v.w, i]); v = v.on; } (t[typeof v] || (t[typeof v] = [])).push([v, i]); } }); rg.nr = rg.nw.t; if (rg.nr.tick) rg.nr.tick = rg.nr.tick.concat(rg.nr.string || []); Object.keys(rg.nr).forEach(function (t) { rg.nr[t].sort(function (a, b) { return fCmp(a[0], b[0]) || a[1] - b[1]; }); });
    }
    if (isT(key)) { key = rg.nr["boolean"] ? key.on : key.w; k = typeof key; } L = (k === "string" && isTF(key) && rg.nr.tick) || rg.nr[k] || []; hi = L.length; if (hi && fCmp(L[hi - 1][0], key) <= 0) return L.z === undefined ? L.z = L.reduce(function (z, x) { return Math.max(z, x[1]); }, -1) : L.z; while (lo < hi) { mid = (lo + hi) >> 1; if (fCmp(L[mid][0], key) <= 0) lo = mid + 1; else hi = mid; } return lo ? L[lo - 1][1] : -1;
  }
  function fSpan(k) { return [1, 1, function (A, ev, T) { var B = T.box(A[0]), v; if (B) return B[k + 1] - B[k] + 1; v = T.many(A[0]); return isE(v) ? v : !isR(v) ? 1 : k ? v.g[0].length : v.g.length; }, "lazy"]; }
  function fHere(k) { return [0, 1, function (A, ev, T) { if (!A.length) return T.at()[k ? 1 : 0] + 1; var v = T.lines(A[0], k); return ASWAS ? fTop(v) : v; }, "lazy"]; }      // (of several rows each one's number; a formula that is no more than this answers the first, as it always did: `one` of fmLive)
  var XL = "_xlfn.", MOST = {
    MAXIFS: [3, 99, fIfsOf("max"), "raw", XL + "MAXIFS"], MINIFS: [3, 99, fIfsOf("min"), "raw", XL + "MINIFS"],
    SUMPRODUCT: [1, 99, function (A, ev, T) { return T.prod(A); }, "lazy"],
    SUBTOTAL: [2, 99, function (A, ev, T) { return T.sub(A); }, "lazy"],
    LARGE: fKth(1), SMALL: fKth(-1),
    PERCENTILE: [2, 2, function (A) { return fPart(A[0], fNum(fOne(A[1]))); }, "raw"],
    QUARTILE: [2, 2, function (A) { var q = fInt(fOne(A[1])); return fPart(A[0], isE(q) ? q : q / 4); }, "raw"],
    MODE: [1, 99, function (A) { var x = fNums(A, true), M = new Map(), best = null, n = 1; if (isE(x)) return x; x.forEach(function (v) { M.set(v, (M.get(v) || 0) + 1); }); M.forEach(function (c, v) { if (c > n) { n = c; best = v; } }); return best === null ? fE("#N/A") : best; }],
    "STDEV": fSpread(false, true), "STDEV.S": fSpread(false, true).concat(null, XL + "STDEV.S"), "STDEVP": fSpread(true, true), "STDEV.P": fSpread(true, true).concat(null, XL + "STDEV.P"),
    "VAR": fSpread(false), "VAR.S": fSpread(false).concat(null, XL + "VAR.S"), "VARP": fSpread(true), "VAR.P": fSpread(true).concat(null, XL + "VAR.P"),
    GEOMEAN: [1, 99, function (A) { var x = fNums(A); return isE(x) ? x : !x.length || x.some(function (v) { return v <= 0; }) ? fE("#NUM!") : fTidy(Math.exp(x.reduce(function (a, b) { return a + Math.log(b); }, 0) / x.length)); }],
    IFNA: [2, 2, function (A, ev, T) { var no = function (v) { return isE(v) && v.e === "#N/A"; }, x = fLone(ev(A[0])); return isR(x) ? T.pick([x, fHas(x, no) ? ev(A[1]) : null], function (L) { return no(L[0]) ? 1 : 0; }, A) : no(x) ? ev(A[1]) : x; }, "lazy", XL + "IFNA"],
    SWITCH: [3, 99, function (A, ev, T) {
      var x = fLone(ev(A[0])), i, v, all = function () { return T.pick([x].concat(A.slice(1).map(ev)), function (L) { if (isE(L[0])) return L[0]; for (var k = 1; k + 1 < L.length; k += 2) { if (isE(L[k])) return L[k]; if (fSameAt(A, k, L[0], L[k], T)) return k + 1; } return k < L.length ? k : fE("#N/A"); }, A); };
      if (isE(x)) return x; if (isR(x)) return all(); for (i = 1; i + 1 < A.length; i += 2) { v = fLone(ev(A[i])); if (isR(v)) return ASWAS ? fE("#VALUE!", ["before"]) : all(); if (isE(v)) return v; if (fSameAt(A, i, x, v, T)) return ev(A[i + 1]); } return i < A.length ? ev(A[i]) : fE("#N/A"); }, "lazy", XL + "SWITCH"],
    CHOOSE: [2, 99, function (A, ev, T) { var k = fLone(ev(A[0])); if (isR(k)) return T.pick([k].concat(A.slice(1).map(ev)), function (L) { var i = fInt(L[0]); return isE(i) ? i : i < 1 || i >= L.length ? fE("#VALUE!") : i; }, A); k = fInt(k); return isE(k) ? k : k < 1 || k >= A.length ? fE("#VALUE!") : ev(A[k]); }, "lazy"],
    XOR: [1, 99, function (A) { var x = fTests(A); return isE(x) ? x : x.filter(Boolean).length % 2 === 1; }, null, XL + "XOR"],
    ISERROR: fIs(isE), ISNA: fIs(function (v) { return isE(v) && v.e === "#N/A"; }), ISEVEN: fParity(0), ISODD: fParity(1), NA: [0, 0, function () { return fE("#N/A"); }],
    HLOOKUP: [3, 4, function (A) {
      var key = fOne(A[0]), rg = A[1], row = fInt(fOne(A[2])), near = A.length > 3 && A[3] !== null ? fBool(fOne(A[3])) : true, at;
      if (isE(key)) return key; if (isE(rg)) return rg; if (!isR(rg)) return fE("#VALUE!"); if (isE(row)) return row; if (isE(near)) return near; if (row < 1) return fE("#VALUE!"); if (row > rg.g.length) return fE("#REF!", ["row", row, rg.g.length]);
      at = fSeek(rg.l1 || (rg.l1 = { g: [rg.g[0]], tx: rg.tx }), key, near ? -1 : 0); return at < 0 ? fE("#N/A") : rg.g[row - 1][at];
    }, "raw"],
    LOOKUP: [2, 3, function (A, ev, T) {
      var key = fLone(ev(A[0])); if (isR(key)) { var rest = A.slice(1).map(function (x) { return { k: "is", v: T.many(x) }; }); return fEach1([key], function (L) { return FNS.LOOKUP[2]([{ k: "is", v: L[0] }].concat(rest), ev, T); }); }
      var rg = T.cells(A[1], T.many(A[1])), to = A.length > 2 ? T.many(A[2]) : null, g, wide, at; if (isE(key)) return key; if (isE(rg)) return rg; if (isE(to)) return to; if (!isR(rg)) rg = { g: [[rg]] };
      g = rg.g; if (!fLine(rg)) { if (to) return fE("#N/A"); wide = g[0].length > g.length; at = fNear(wide ? { g: [g[0]] } : rg.c1 || (rg.c1 = { g: g.map(function (r) { return [r[0]]; }) }), key === null ? 0 : key); return at < 0 ? fE("#N/A") : wide ? g[g.length - 1][at] : g[at][g[0].length - 1]; }      // of a block: its longer edge is looked in, the edge across from it answers
      at = fNear(rg, key === null ? 0 : key); if (at < 0) return fE("#N/A"); to = to === null ? rg : isR(to) ? to : { g: [[to]] }; if (!fLine(to)) return fE("#N/A"); at = to.g.length === 1 ? to.g[0][at] : (to.g[at] || [])[0]; return at === undefined ? fE("#N/A") : at;
    }, "lazy"],
    ROW: fHere(0), COLUMN: fHere(2), ROWS: fSpan(0), COLUMNS: fSpan(2),
    CEILING: f2(2, 2, function (x, s) { return fStep(x, s, true); }), FLOOR: f2(2, 2, function (x, s) { return fStep(x, s, false); }),
    MROUND: f2(2, 2, function (x, s) { return !x || !s ? 0 : x * s < 0 ? fE("#NUM!") : fTidy(Math.floor(x / s + 0.5 + 1e-10) * s); }),
    TRUNC: [1, 2, function (A) { return fUpDown(A, false); }, "one"], SIGN: f1(function (x) { return x > 0 ? 1 : x < 0 ? -1 : 0; }), EVEN: fEven(0), ODD: fEven(1),
    EXP: f1(Math.exp), LN: f1(function (x) { return x > 0 ? Math.log(x) : fE("#NUM!"); }), LOG10: f1(function (x) { return x > 0 ? fTidy(Math.log10(x)) : fE("#NUM!"); }),
    LOG: f2(1, 2, function (x, b, c, d, e, all) { if (all.length < 2) b = 10; return x <= 0 || b <= 0 ? fE("#NUM!") : b === 1 ? fE("#DIV/0!") : fTidy(Math.log(x) / Math.log(b)); }), PI: [0, 0, function () { return Math.PI; }],
    SEARCH: [2, 3, function (A) { var k = A.length > 2 ? fInt(A[2]) : 1, s = fStr(A[1]), at; if (isE(k)) return k; if (k < 1 || k > Math.max(1, s.length)) return fE("#VALUE!"); at = fInside(fStr(A[0]), s, k - 1); return at < 0 ? fE("#VALUE!") : at + 1; }, "one"],
    REPLACE: [4, 4, function (A) { var s = fStr(A[0]), a = fInt(A[1]), n = fInt(A[2]); return isE(a) ? a : isE(n) ? n : a < 1 || n < 0 ? fE("#VALUE!") : s.slice(0, a - 1) + fStr(A[3]) + s.slice(a - 1 + n); }, "one"],
    EXACT: [2, 2, function (A) { return fStr(A[0]) === fStr(A[1]); }, "one"],
    REPT: [2, 2, function (A) { var s = fStr(A[0]), n = fInt(A[1]); return isE(n) ? n : n < 0 || s.length * n > 32767 ? fE("#VALUE!") : s ? s.repeat(n) : ""; }, "one"],
    CHAR: [1, 1, function (A) { var n = fInt(A[0]); return isE(n) ? n : n < 1 || n > 255 ? fE("#VALUE!") : n < 128 ? String.fromCharCode(n) : fHigh().charAt(n - 128); }, "one"],
    CODE: [1, 1, function (A) { var c = fStr(A[0]).charAt(0), at = c ? fHigh().indexOf(c) : 0; return !c ? fE("#VALUE!") : c < "\u0080" ? c.charCodeAt(0) : at < 0 ? 63 : 128 + at; }, "one"],
    CLEAN: [1, 1, function (A) { return fStr(A[0]).replace(/[\u0000-\u001f]/g, ""); }, "one"],
    TEXTBEFORE: [2, 6, function (A) { return fCut(A, false); }, "one", XL + "TEXTBEFORE"], TEXTAFTER: [2, 6, function (A) { return fCut(A, true); }, "one", XL + "TEXTAFTER"],
    NUMBERVALUE: [1, 3, fPlain, "one", XL + "NUMBERVALUE"],
    NOW: [0, 0, function () { return fNow(); }],
    TIME: [3, 3, function (A) { var h = fInt(A[0]), m = fInt(A[1]), s = fInt(A[2]), t; if (isE(h)) return h; if (isE(m)) return m; if (isE(s)) return s; t = h * 3600 + m * 60 + s; return Math.max(h, m, s) > 32767 || t < 0 ? fE("#NUM!") : t % 86400 / 86400; }, "one"],
    HOUR: fMoment(function (s) { return Math.floor(s / 3600); }), MINUTE: fMoment(function (s) { return Math.floor(s / 60) % 60; }), SECOND: fMoment(function (s) { return s % 60; }),
    WEEKNUM: f2(1, 2, function (x, how, c, d, e, all) { return fWeek(x, all.length < 2 ? 1 : Math.trunc(how)); }), ISOWEEKNUM: f1(function (x) { return fWeek(x, 21); }).concat(XL + "ISOWEEKNUM"),
    WORKDAY: [2, 3, function (A) { return fDays2(A, function (x, n, H) { var to, i; if (x < 0) return fE("#NUM!"); to = fOn(x, n); if (n > 0) for (i = fUnder(H, x + 1); i < H.length && H[i] <= to; i++) to = fOn(to, 1); if (n < 0) for (i = fUnder(H, x) - 1; i >= 0 && H[i] >= to; i--) to = fOn(to, -1); return to < 0 || to > 2958465 ? fE("#NUM!") : to; }); }, "raw"],
    NETWORKDAYS: [2, 3, function (A) { return fDays2(A, function (a, b, H) { if (a < 0 || b < 0) return fE("#NUM!"); var lo = Math.min(a, b), hi = Math.max(a, b), n = fWorks(hi) - fWorks(lo - 1) - fUnder(H, hi + 1) + fUnder(H, lo); return a > b ? -n : n; }); }, "raw"],
    PMT: f2(3, 5, function (r, n, pv, fv, t) { return !n || r <= -1 ? fE("#NUM!") : -(pv * Math.pow(1 + r, n) + fv) / ((1 + r * (t ? 1 : 0)) * fGrow(r, n)); }),
    PV: f2(3, 5, function (r, n, pmt, fv, t) { return r <= -1 ? fE("#NUM!") : -fLeft(r, n, pmt, 0, fv, t) / Math.pow(1 + r, n); }),
    FV: f2(3, 5, function (r, n, pmt, pv, t) { return r <= -1 ? fE("#NUM!") : -fLeft(r, n, pmt, pv, 0, t); }),
    NPER: f2(3, 5, function (r, pmt, pv, fv, t) { if (!r) return pmt ? -(pv + fv) / pmt : fE("#NUM!"); var z = pmt * (1 + r * (t ? 1 : 0)), n = Math.log((z - fv * r) / (z + pv * r)) / Math.log(1 + r); return isFinite(n) ? n : fE("#NUM!"); }),
    RATE: f2(3, 6, function (n, pmt, pv, fv, t, all) { return n <= 0 ? fE("#NUM!") : fSolve(function (r) { return fLeft(r, n, pmt, pv, fv, t); }, all.length > 5 ? all[5] : 0.1); }),
    NPV: [2, 99, function (A) { var r = fNum(fOne(A[0])), x = fNums(A.slice(1)); return isE(r) ? r : isE(x) ? x : r === -1 ? fE("#DIV/0!") : x.reduce(function (s, v, i) { return s + v / Math.pow(1 + r, i + 1); }, 0); }],
    IRR: [1, 2, function (A) { var x = fNums([A[0]]), g = A.length > 1 && A[1] !== null ? fNum(fOne(A[1])) : 0.1; return isE(x) ? x : isE(g) ? g : fEdge(x, 1) <= 0 || fEdge(x, -1) >= 0 ? fE("#NUM!") : fSolve(function (r) { return x.reduce(function (s, v, i) { return s + v / Math.pow(1 + r, i); }, 0); }, g); }]
  };
  Object.keys(MOST).forEach(function (k) { FNS[k] = MOST[k]; });
  // ---- the functions still missing (step FN3): their rules stand in a file of their own, templates/morefns.js, read after the first screen (the script `shell-formulas`), which hands its lines in
  // once by `more`. Their names are known from the start, so a formula that asks one is never a name the app does not know: until the rules are there its cell keeps the words it had, as one whose
  // source is still being read does (`away`, "reading"), and it is worked out once they have come (`waited`: whether one was asked meanwhile, so what shows is drawn again)
  // (step FN2) those that answer with several cells, their rules in templates/fillfns.js, read with them
  var FILLS = "LET LAMBDA MAP REDUCE SCAN BYROW BYCOL MAKEARRAY ISOMITTED GROUPBY PIVOTBY PERCENTOF FILTER SORT SORTBY UNIQUE SEQUENCE TRANSPOSE TAKE DROP CHOOSECOLS CHOOSEROWS VSTACK HSTACK TOCOL TOROW WRAPROWS WRAPCOLS EXPAND TEXTSPLIT RANDARRAY FREQUENCY MODE.MULT MMULT TREND GROWTH LINEST";
  var LATER = ("XMATCH OFFSET INDIRECT ADDRESS AREAS FORMULATEXT HYPERLINK" +
    " AVERAGEA MAXA MINA STDEVA VARA MODE.SNGL RANK.EQ RANK.AVG PERCENTILE.INC PERCENTILE.EXC QUARTILE.INC QUARTILE.EXC PERCENTRANK PERCENTRANK.INC PERCENTRANK.EXC CORREL PEARSON RSQ SLOPE INTERCEPT STEYX FORECAST FORECAST.LINEAR COVARIANCE.P COVARIANCE.S COVAR TRIMMEAN HARMEAN AVEDEV DEVSQ SKEW KURT STANDARDIZE NORM.DIST NORM.INV NORM.S.DIST NORM.S.INV CONFIDENCE.NORM BINOM.DIST POISSON.DIST NORMDIST NORMINV NORMSDIST NORMSINV CONFIDENCE BINOMDIST POISSON" +
    " DATEVALUE TIMEVALUE DAYS360 YEARFRAC NETWORKDAYS.INTL WORKDAY.INTL" +
    " IPMT PPMT CUMIPMT CUMPRINC SLN SYD DB DDB VDB EFFECT NOMINAL XNPV XIRR MIRR RRI PDURATION FVSCHEDULE DOLLARDE DOLLARFR" +
    " RAND RANDBETWEEN SUMSQ SUMXMY2 SUMX2MY2 SUMX2PY2 SERIESSUM QUOTIENT GCD LCM FACT COMBIN COMBINA PERMUT AGGREGATE CEILING.MATH FLOOR.MATH ROMAN ARABIC BASE DECIMAL CONVERT SIN COS TAN ASIN ACOS ATAN ATAN2 SINH COSH TANH RADIANS DEGREES SQRTPI" +
    " CONCATENATE FIXED DOLLAR T N UNICHAR UNICODE VALUETOTEXT ARRAYTOTEXT REGEXTEST REGEXEXTRACT REGEXREPLACE ENCODEURL" +
    " TRUE FALSE ISERR ISLOGICAL ISNONTEXT ISFORMULA ISREF TYPE ERROR.TYPE SHEET SHEETS CELL DSUM DCOUNT DCOUNTA DAVERAGE DMAX DMIN DGET" + " " + FILLS).split(" "), BORN = 0, WAITED = false, REFS = { OFFSET: 1, INDIRECT: 1 };
  LATER.forEach(function (k) { FNS[k] = [0, 99, function () { WAITED = true; if (LOST) lostSaid(); throw { away: "rules" }; }, "lazy", null, null, "later"]; });
  // Until they are there nothing is worked out as if they were: once a table met one of them every formula of it worked out after it waits too (`due` of `fmLive`), for it may read that cell. Whatever keeps, reads
  // in or hands out what formulas answer asks `ready(must)` first: a promise kept once they are there; they did not come: asked for once more, then refused in words (`must`: also where no cell asked one yet)
  var RULESID = "shell-formulas", AGAIN = null, CAME = [], LOST = false, TELL = null, NORULES = "Some formulas could not be read, so nothing is worked out with them. Open the app again.";
  function fmReady(must) {
    var L = G.PORTAL.late; if (BORN || !L || !L.again) return Promise.resolve();
    return L.of(RULESID).then(function () { return BORN ? null : AGAIN || (AGAIN = L.again(RULESID));
    }).then(function () { if (!BORN) { AGAIN = null; LOST = true; if (WAITED) lostSaid(); if (must || WAITED) throw new Error(NORULES); } });
  }
  function lostSaid() { var fn = TELL; TELL = null; if (fn) Promise.resolve().then(function () { fn(NORULES); }); }      // said once, as the first cell that asks one is met
  function fmMore(fn) { var L = fn(HAND()); Object.keys(L).forEach(function (k) { FNS[k] = L[k]; }); BORN++; var l = CAME; CAME = []; if (l.length) Promise.resolve().then(function () { l.forEach(function (fn1) { fn1(); }); }); return WAITED; }
  function fTests(A) {                                                 // the yes and no of what AND, OR and XOR were given: words in a range are passed by, TRUE as a text among them; one typed in a cell is a yes or a no there too (point F569)
    var out = [], err = null;
    A.forEach(function (v) { fEach(v, function (x, inR) {
      if (err) return; if (isE(x)) { err = x; return; }
      if (inR && typeof x !== "number" && !isB(x)) return; if (x === null) return;
      var b = fBool(x); if (isE(b)) err = b; else out.push(b);
    }); });
    return err || (out.length ? out : fE("#VALUE!"));
  }
  function fAll(A, every) { var x = fTests(A); return isE(x) ? x : x.indexOf(!every) < 0 ? every : !every; }
  // whether the i-th part a function is given (the first: 0) is a range to it, so one cell there is a range of one cell
  var EVERY = {}, TAKES = { IRR: [1], LARGE: [1], SMALL: [1], PERCENTILE: [1], QUARTILE: [1], SUMIF: [1, 0, 1], AVERAGEIF: [1, 0, 1], COUNTIF: [1], RANK: [0, 1], MATCH: [0, 1], VLOOKUP: [0, 1], HLOOKUP: [0, 1], XLOOKUP: [0, 1], LOOKUP: [0, 1] };
  "SUM AVERAGE MIN MAX COUNT MEDIAN PRODUCT MODE STDEV STDEV.S STDEVP STDEV.P VAR VAR.S VARP VAR.P GEOMEAN AND OR XOR CONCAT".split(" ").forEach(function (n) { EVERY[n] = 1; });
  function fTakes(n, i) { var t = FNS[n][5]; if (t) return t === 1 || (typeof t === "function" ? t(i) : !!t[i]); return EVERY[n] === 1 || (n === "NPV" ? i > 0 : n === "TEXTJOIN" ? i > 1 : n === "COUNTIFS" ? i % 2 === 0 : /^(SUM|AVERAGE|MAX|MIN)IFS$/.test(n) ? !i || i % 2 === 1 : !!(TAKES[n] || [])[i]); }
  function fmHas(q) { var R = q && Array.isArray(q.rows) ? q.rows : []; for (var i = 0; i < R.length; i++) for (var j = 0; j < R[i].length; j++) if (R[i][j] && typeof R[i][j].fm === "string" && !R[i][j].ff) return true; return false; }
  // the columns the formulas of a table name, by a cell or a range of them: { column: 1 }
  function fmColumns(q) {
    var out = {}, wide = q && q.rows && q.rows[0] ? q.rows[0].length - 1 : 0, walk = function (x) {
      if (!x || typeof x !== "object") return; if (x.k === "ref") out[x.c] = 1; if (x.k === "rng") for (var c = Math.min(x.a.c, x.b.c), z = Math.max(x.a.c, x.b.c); c <= (x.a.all ? Math.min(z, wide) : z); c++) out[c] = 1;
      if (x.k !== "rng") [x.a, x.b].concat(x.args || []).forEach(walk);
    };
    if (fmHas(q)) q.rows.forEach(function (r) { r.forEach(function (c) { if (typeof c.fm === "string" && !c.ff) walk(fmTree(c.fm)); }); });
    return out;
  }
  function fSign(o, c) { return o === "=" ? c === 0 : o === "<>" ? c !== 0 : o === "<" ? c < 0 : o === ">" ? c > 0 : o === "<=" ? c <= 0 : c >= 0; }
  function fOp(o, a, b) {
    if (isE(a)) return a; if (isE(b)) return b; if (o === "&") return fStr(a) + fStr(b);
    if (CMPS[o] === 1) { if (typeof a === "string" && typeof b === "string" && o !== "=" && o !== "<>") { var da = fDated(a), db = da && fDated(b); if (db) { a = da.v; b = db.v; } } return fSign(o, fCmp(a, b)); }
    a = fNum(a); if (isE(a)) return a; b = fNum(b); if (isE(b)) return b;
    if (o === "+") return fPlus(a, b); if (o === "-") return fPlus(a, -b); if (o === "*") return a * b;
    if (o === "/") return b === 0 ? fE("#DIV/0!") : a / b;
    var p = Math.pow(a, b); return isFinite(p) ? p : fE("#NUM!");
  }
  // the same worked out cell by cell where a value is a range (step FN1): a range of one row or one column goes with every one of the others
  // (step FN2, 9667) a formula kept from before that gives several cells where one value belongs is worked out by the rule of before, so what it said it says still, until its cell is typed again (`fa` of a
  // cell: typed since; `fmBefore`). `ASWAS`: such a one is being worked out now
  var ASWAS = false;
  // ---- a comparison reads a typed day, month or hour as the number it is, in every formula, one kept from before too (steps FN2 and DY1, decisions 10131 and 10132): beside a figure or a day worked out, beside a day
  // written another way, beside one written in the formula in quotes. Two that are one day are the same however each is written; a month is alike to that month alone, a quarter to its very words; two that
  // may be a part's number (1-2-26 and 01-02-26) to their letters. `na`, `nb`: whether the words of either side stand in a cell of the form Text or in a heading, which are words whatever they look like
  var CMPS = { "=": 1, "<>": 1, "<": 1, ">": 1, "<=": 1, ">=": 1 };
  var READ = new Map();      // (a file writes few days many times: what words are read as is remembered, 5,000 of them)
  function fTyped(v) { if (typeof v !== "string" || v.length > 40 || !/\d/.test(v)) return null; var x = READ.get(v); if (x === undefined) { x = tnum(v) ? null : fDated(v); if (READ.size > 5000) READ.clear(); READ.set(v, x); } return x; }
  function isQ(t) { return /q/i.test(t); }      // whether words that read as a day are a quarter
  function fWhen(v) { var x = fTyped(v); return x ? x.v : null; }
  function fGrain(v) { var x = fTyped(v); return !x || /q/i.test(v) ? "" : (x.day || x.time ? "n" : "m") + (f15(x.v) || 0); }      // what two ways to write one day share; a month is no day, a quarter is its words
  function fSameAt(A, i, a, b, T) { return fOpAt({ o: "=", a: A[0], b: A[i] }, a, b, T.name(A[0], a), T.name(A[i], b)) === true; }
  function fOpAt(x, a, b, na, nb) {
    var o = x.o, s = typeof a === "string", t = typeof b === "string", d, as = function (y, v, n) { return n || ((y.k === "s" || y.k === "arr") && (LOOKS.test(v) || !fGrain(v) || fDayNo(v) === null)) ? null : fWhen(v); };      // (words in the formula itself: a whole date or a month by its name; "1:10" beside a figure stays words)
    if (CMPS[o] !== 1 || (!s && !t)) return fOp(o, a, b); if (isE(a)) return a; if (isE(b)) return b; if (s && t && (na || nb)) return fOp(o, a, b);
    if (s && t) { if ((o === "=" || o === "<>") && a !== b && !(LOOKS.test(a) && LOOKS.test(b)) && (d = fGrain(a)) && fGrain(b) === d) return o === "="; }
    else if (typeof a === "number") { d = as(x.b, b, nb); if (d !== null) b = d; } else if (typeof b === "number") { d = as(x.a, a, na); if (d !== null) a = d; } return fOp(o, a, b);
  }
  function fEach1(L, fn) { if (ASWAS) for (var i = 0; i < L.length; i++) { if (isE(L[i])) return L[i]; if (isR(L[i])) return fE("#VALUE!", ["before"]); } return fEachOf(L, fn); }
  function fEachOf(L, fn) {
    var n = 1, m = 1, g = [], i, j, row, at = function (v) { if (!isR(v)) return v; var r = v.g[v.g.length === 1 ? 0 : i], x = r && r[r.length === 1 ? 0 : j]; return x === undefined ? fE("#N/A") : x; };
    if (!L.some(isR)) return fn(L, 0, 0); L.forEach(function (v) { if (isR(v)) { n = Math.max(n, fHigh1(v)); m = Math.max(m, fWide1(v)); } }); if (n * m > MOST_CELLS) throw { over: 1 }; LOOKED += n * m;
    for (i = 0; i < n; i++) { row = []; for (j = 0; j < m; j++) row.push(fn(L.map(at), i, j)); g.push(row); } return { g: g };
  }
  var ONES = { ROUND: 1, ABS: 1, TEXT: 1, LEFT: 1, RIGHT: 1, MID: 1, LEN: 1, DATE: 1 };      // N15c's functions of single values; a later one says `one` in its line
  function fSingle(n, F) { return F[3] === "one" || F[3] === "is" || ONES[n] === 1; }
  // whether the i-th part of a function is one value to it (step FN2): given several cells there, it answers for each of them. The functions of single values: every part; those that say which of
  // their parts take a range (`fTakes`): the others; TEXTJOIN's sign is none, a function that says nothing takes what it is given whole
  var LIFTS = { INDEX: [0, 1, 1], WORKDAY: [1, 1], NETWORKDAYS: [1, 1], VALUETOTEXT: [1] };
  function fLifts(n, i, F) { return fSingle(n, F) || (LIFTS[n] ? !!LIFTS[n][i] : F[3] !== "lazy" && n !== "TEXTJOIN" && FILLED[n] !== 1 && (F[5] ? F[5] !== 1 : !!TAKES[n] || /IFS$/.test(n)) && !fTakes(n, i)); }
  // ---- how large an answer can be at the most, before anything is worked out (step FN2, 9656): [rows, columns] of a formula's tree, END where only the working out tells. By it a formula that may lie over
  // other cells is known from one that never does (`fmWide`), and which of them may reach a cell. `B(x)` the size of a range as the formula stands; `env` the sizes of LET's names
  var FILLED = {}, ONE1 = [1, 1], ALL1 = [END, END]; FILLS.split(" ").forEach(function (n) { FILLED[n] = 1; });
  function fMost(L) { return L.reduce(function (a, b) { return [Math.max(a[0], b[0]), Math.max(a[1], b[1])]; }, ONE1); }
  function fLit(x, none) { return !x || x.k === "nil" ? none : x.k === "n" ? Math.max(1, Math.abs(Math.trunc(x.v))) : END; }
  function fTimes(a) { return a[0] * a[1] >= END ? END : a[0] * a[1]; }
  function fSize(x, B, env) {
    var k = x.k, A = x.args, of = function (y) { return fSize(y, B, env); }, F, a, b; if (k === "rng") return B(x); if (k === "far") return !x.p ? [END, 1] : x.p.b ? B({ k: "rng", a: x.p.a, b: x.p.b }) : ONE1;
    if (k === "nm") { for (a = env; a; a = a.up) if (a.n === x.n) return a.s; return ONE1; } if (k === "eta") return ONE1; if (k === "span") return ALL1; if (k === "call") return fCallSize(x.f, x.args.map(of), B, env, 0);
    if (k === "fn" && x.n === "LET") { a = env; for (b = 0; b + 1 < A.length; b += 2) a = { n: A[b].n, s: fSize(A[b + 1], B, a), f: A[b + 1], e: a, up: a }; return A.length % 2 ? fSize(A[A.length - 1], B, a) : ONE1; } if (k === "fn" && (x.n === "LAMBDA" || x.n === "ISOMITTED" || x.n === "PERCENTOF")) return ONE1;
    if (k === "ref") return x.hash ? ALL1 : ONE1; if (k === "arr") return [x.g.length, x.g[0].length]; if (k === "op") return fMost([of(x.a), of(x.b)]); if (k === "neg" || k === "pct") return of(x.a); if (k !== "fn") return ONE1;
    F = Object.prototype.hasOwnProperty.call(FNS, x.n) ? FNS[x.n] : null; if (!F || !A.length || A.length < F[0] || A.length > F[1]) return ONE1;
    if (x.n === "MAP" || x.n === "BYROW" || x.n === "BYCOL" || x.n === "SCAN" || x.n === "REDUCE") {      // one value a cell, a row, a column; all of them made one, as large as what its function makes of a single value
      a = x.n === "MAP" ? fMost(A.slice(0, -1).map(of)) : of(A[x.n === "SCAN" || x.n === "REDUCE" ? 1 : 0] || A[0]); if (x.n === "BYROW") return [a[0], 1]; if (x.n === "BYCOL") return [1, a[1]]; if (x.n !== "REDUCE") return a;
      b = A[0].k === "nil" ? ONE1 : of(A[0]); return fTimes(b) > 1 || !A[2] || fTimes(fCallSize(A[2], [ONE1, ONE1], B, env, 0)) > 1 ? ALL1 : ONE1;
    }
    if (F[7] && B !== fRough) return F[7](A, of, fLit); if (FILLED[x.n]) return ALL1;
    if (x.n === "IF" || x.n === "IFS" || x.n === "IFERROR" || x.n === "IFNA" || x.n === "SWITCH" || x.n === "CHOOSE") return fMost(A.map(of)); if (x.n === "ROW") return [of(A[0])[0], 1]; if (x.n === "COLUMN") return [1, of(A[0])[1]]; if (x.n === "LOOKUP") return of(A[0]);
    if (x.n === "XLOOKUP") { if (A.length < 3) return ONE1; a = of(A[1]); b = of(A[2]); return fMost([of(A[0]), a[1] > 1 ? [b[0], 1] : [1, b[1]], A[3] ? of(A[3]) : ONE1]); }
    if (x.n === "INDEX") { a = of(A[0]); b = fMost(A.slice(1).map(of)); return fMost([b, [A[1] && (A[1].k === "nil" || A[1].v === 0) ? a[0] : 1, A[2] && A[2].v === 0 ? a[1] : 1]]); }
    if (x.n === "OFFSET") { a = of(A[0]); return [fLit(A[3], a[0]), fLit(A[4], a[1])]; } if (x.n === "INDIRECT") return A[0].k === "s" && A[0].v.indexOf(":") < 0 ? ONE1 : ALL1;
    if (x.n === "REGEXEXTRACT") return A[2] && A[2].k !== "nil" && A[2].v !== 0 ? ALL1 : fMost(A.slice(0, 2).map(of)); return fMost(A.filter(function (y, i) { return fLifts(x.n, i, F); }).map(of));
  }
  // how large what a LAMBDA answers can be, its parts so large (`S`): the function itself, or the name it was given
  function fCallSize(f, S, B, env, deep) {
    var e = env, i, body; if (deep > 20) return ALL1; if (f.k === "nm") { while (e && e.n !== f.n) e = e.up; return e && e.f ? fCallSize(e.f, S, B, e.e, deep + 1) : ALL1; } if (f.k === "eta") return ONE1; if (f.k !== "fn" || f.n !== "LAMBDA" || !f.args.length) return ALL1;
    body = f.args[f.args.length - 1]; for (i = 0; i < f.args.length - 1; i++) e = { n: f.args[i].n, s: S[i] || ONE1, up: e }; return fSize(body, B, e);
  }
  function fRough(x) { return x.a.all ? ALL1 : x.a.r === x.b.r && x.a.c === x.b.c && x.a.ar === x.b.ar && x.a.ac === x.b.ac ? ONE1 : [2, 2]; }
  // whether a formula may answer several cells: told by its shape alone, its figures aside, so a column of one formula is asked once
  var FILLSAID = new Map(), MAYFILL = null, WIDE1 = ["", false];      // (the same answer before the later functions' rules have come and after; the very text asked last: a column filled from one formula)
  function fmWide(text) { if (text !== WIDE1[0]) WIDE1 = [text, wide0(text)]; return WIDE1[1]; }
  // of a cell: whether its formula may fill cells; one kept from before never does (`asWas`)
  function asWas(q) { return !q.fa && fmBefore(q.fm); }
  // of a cell: whether its formula could not be written, or answered #VALUE!, before that step
  function newly(q) { var T = fmTree(q.fm); if (T.nu === undefined) T.nu = newWay(T); return T.nu || (!!q.fa && fmBefore(q.fm)); }
  // whether a formula has to say in a file that it works out several cells at once (else another program would read one cell of each list): one that does, or that reads a list where one value belongs
  // (`box`: what it fills now, if it does; `err`: the error it shows. One that answers a single cell, as INDEX with MATCH or an INDIRECT mostly does, goes out as it always did: what it might answer another day is no reason)
  function byCells(q, box, err) { if (typeof q.fm !== "string" || q.ff || asWas(q)) return false; if (box || err === "#SPILL!") return true; var T = fmTree(q.fm); return newWay(T) || (T.k !== "fn" && many1(T)) || lifted(T, false, true, LISTED); }
  var LISTED = function () { return true; }; LISTED.rows = true;
  function mayFill(q) { return typeof q.fm === "string" && !q.ff && fmWide(q.fm) && !asWas(q); }
  // whether a formula was worked out otherwise before (step FN2, 9667): somewhere in it several cells stand where one value belongs. One that holds what no formula could say before (FILTER, D2#, @, a written list) is none of them
  var BEFORES = new Map(), WAS1 = ["", false];
  function fmBefore(text) {
    if (text === WAS1[0]) return WAS1[1]; var key, had, T; WAS1 = [text, false]; if (typeof text !== "string" || !/[:'(]/.test(text)) return false; key = fmShape(text); had = BEFORES.get(key);
    if (had === undefined) { T = fmTree(text); had = !newWay(T) && ((T.k !== "fn" || (T.n !== "ROW" && T.n !== "COLUMN")) && many1(T) || lifted(T, false, true)); if (BEFORES.size > 4000) BEFORES.clear(); BEFORES.set(key, had); } return (WAS1[1] = had);
  }
  function many1(x) { return fTimes(fSize(x, fRough)) > 1; }
  function newWay(x) { return x.k === "arr" || x.k === "one" || x.k === "span" || x.k === "call" || !!x.hash || (x.k === "fn" ? !!FILLED[x.n] || x.args.some(newWay) : x.k === "op" ? newWay(x.a) || newWay(x.b) : x.k === "neg" || x.k === "pct" ? newWay(x.a) : false); }
  var CHOOSES = { IF: function (i) { return !i; }, IFERROR: function (i) { return !i; }, IFNA: function (i) { return !i; }, CHOOSE: function (i) { return !i; }, IFS: function (i) { return i % 2 === 0; }, SWITCH: function (i, n) { return !i || (i % 2 === 1 && i < n - 1); } };
  // `each`: inside SUMPRODUCT and LOOKUP, which have always worked cell by cell; `top`: no more than this formula; `hit(y)`: told of each such place, false: go on to the next
  function lifted(x, each, top, hit) {
    var at = function (y) { return many1(y) && (!hit || hit(y)); };
    if (x.k === "op") return (!each && (at(x.a) || at(x.b))) || lifted(x.a, each, false, hit) || lifted(x.b, each, false, hit); if (x.k === "neg" || x.k === "pct") return (!each && at(x.a)) || lifted(x.a, each, false, hit); if (x.k !== "fn") return false;
    var n = x.n, A = x.args, F = Object.prototype.hasOwnProperty.call(FNS, n) ? FNS[n] : null, on; if (n === "ROW" || n === "COLUMN") return !each && !top && (!hit || !!hit.rows) && A.length > 0 && many1(A[0]);
    if (n === "LOOKUP" && A.length && at(A[0])) return true; if (CELLWISE[n]) return A.some(function (y) { return lifted(y, true, false, hit); }); on = each && !!F && fSingle(n, F); if (on) return A.some(function (y) { return lifted(y, true, false, hit); });
    if (n === "INDEX" && !hit && A.slice(1).some(function (y) { return y.k !== "n" || y.v < 1; })) return true;      // a place worked out can be 0, all of them now, #VALUE! before
    if ((n === "XLOOKUP" || n === "INDEX" || n === "REGEXEXTRACT") && !hit && many1(x)) return true; if (CHOOSES[n] ? A.some(function (y, i) { return CHOOSES[n](i, A.length) && at(y); }) : !!F && A.some(function (y, i) { return fLifts(n, i, F) && at(y); })) return true;
    return A.some(function (y) { return lifted(y, false, false, hit); });
  }
  // an older formula of a file, one that is not marked as working out several cells at once: a range where one value belongs means the cell of its own row or column there ("=A2:A7*2" is "=@A2:A7*2").
  // As it is where nothing of that kind stands in it, or where what stands there is worked out itself
  function fmSingle(g) {
    if (!fmBefore(g)) return g; var T = fmTree(g), L = [], h = g, one = function (y) { if (y.k === "rng") L.push(Math.min(y.a.a, y.b.a)); else if (y.k === "fn" && CHOOSES[y.n]) y.args.forEach(function (z, i) { if (!CHOOSES[y.n](i, y.args.length) || y.n.slice(0, 3) === "IFE" || y.n === "IFNA") one(z); }); return false; };
    one(T); lifted(T, false, true, one); L.sort(function (a, b) { return b - a; }).forEach(function (i, k, l) { if (i !== l[k - 1]) h = h.slice(0, i) + "@" + h.slice(i); }); T = fmTree(h); return L.length && !many1(T) && !lifted(T, false, true) ? h : g;
  }
  // a formula's text with its numbers by the order they come in: a column of one formula has one shape (1 stays, and so does 0: INDEX asks for them)
  function fmShape(text) { var N = []; return text.replace(/[1-9]\d*/g, function (d) { var i = d === "1" ? -1 : N.indexOf(d); if (d === "1") return "1"; if (i < 0) i = N.push(d) - 1; return "~" + i + "~"; }); }
  function wide0(text) {
    if (!MAYFILL) MAYFILL = new RegExp("[:#{]|(?:^|[^A-Za-z0-9_.])(?:" + (FILLS + " OFFSET INDIRECT REGEXEXTRACT").replace(/\./g, "\\.").split(" ").join("|") + ")\\(", "i"); if (typeof text !== "string" || !MAYFILL.test(text)) return false;
    var key = fmShape(text), had = FILLSAID.get(key), T, S; if (had !== undefined) return had;
    T = fmTree(text); S = T.k === "fn" && (T.n === "ROW" || T.n === "COLUMN") ? ONE1 : fSize(T, fRough); if (FILLSAID.size > 4000) FILLSAID.clear(); FILLSAID.set(key, S[0] * S[1] > 1); return S[0] * S[1] > 1;
  }
  // a day worked out, written as the day it was worked out from is (`like`, step SV1: its words, or ":" and the form of its cell); one written with the month first is
  // written with its month's name, for "04/05/2026" would be read as another day. From a month ("Mar 2026", "2026-03": its first day) a first day is written as a month, any other as a day
  function inDays(y) { if (typeof y !== "string" || y.charAt(0) !== "~") return y; var m = /^~\d{4}([-\/.])/.exec(y); return m ? "2026" + m[1] + "01" + m[1] + "01" : "1 " + (/[^~\d\s.]{4,}/.test(y) ? "March" : "Mar") + " 2026"; }      // days added to a month, or taken from one, answer a day
  function fDayWords(v, like) {
    if (v < 0) return numSay(v); var t = String(typeof like === "string" ? like : "").trim(), m, f = "d mmm yyyy", two = function (a, x) { return a.length > 1 && !/^[1-9]\d$/.test(a) ? x + x : x; };
    if (t.charAt(0) === "~") { t = t.slice(1); m = /^\d{4}([-\/.])\d{1,2}$/.exec(t); if (fText(v, "d") === "1") return fText(v, m ? "yyyy" + m[1] + "mm" : /[^\d\s.]{4,}/.test(t) ? "mmmm yyyy" : "mmm yyyy"); t = inDays("~" + t); }
    if (t === ":n") f = "dd/mm/yyyy"; else if (t === ":l" || /^\d{1,2} [^\d\s.]{4,} \d{4}$/.test(t)) f = "d mmmm yyyy";
    else if ((m = /^\d{4}([-\/.])(\d{1,2})\1(\d{1,2})$/.exec(t))) f = "yyyy" + m[1] + (m[2].length + m[3].length > 3 ? "mm" + m[1] + "dd" : "m" + m[1] + "d");
    else if ((m = /^(\d{1,2})([-\/.])(\d{1,2})\2(\d{4}|\d{2})$/.exec(t)) && !(+m[1] <= 12 && +m[3] > 12)) f = (m[1].length + m[3].length > 3 ? "dd" + m[2] + "mm" : "d" + m[2] + "m") + m[2] + (m[4].length > 2 ? "yyyy" : "yy");
    return fText(v, v - Math.floor(v) > 1e-9 ? f + " hh:mm" : f);
  }
  // a result as the words its cell keeps: a figure plainly (a cell written as a per cent keeps it as one, as a per cent typed is kept)
  function fWords(v, cell) {
    if (isE(v)) return v.e; if (typeof v === "number") return cell && cell.nf && cell.nf.k === "pct" ? numSay(v * 100) + "%" : numSay(v);
    return fStr(v).slice(0, LIMITS.long);
  }
  // ---- a table's formulas worked out when asked (step DA4a3: a handmade sheet of 250,000 rows; the owner, 22 December 2026: "No
  // ceiling, 250,000 fast"). `live(src)` works a formula out the first time its cell is asked and keeps its result; it notes who
  // read whom, so a change forgets only what read the changed cells (and what read those). `tcalc` below is this, asked for every
  // cell in the table's order: one set of rules for a slide's table, a dashboard's and a sheet.
  //   src  { body()? -> [the first row of the data, one past the last]: what a whole column names, without its heading row and its total row (step WC1; left out: every row), n, m, at(r, c) -> a cell ({ t, fm?, ff?, nf? }) or its plain words, days?, left(r)? -> 1 a row a filter leaves out, 2 one hidden by hand,
  //          else 0 (SUBTOTAL asks it, step FN1), tg? the language TEXT writes months and days in (`fmTongues`, step MN2), alike(src)? whether the rows that show are those of the source before }
  //   live(src) -> { at(r, c) -> { v, t } for a formula the app works out, else null,
  //                  touch([{ r0, r1, c0, c1 }]) the cells that changed: what read them is forgotten (how many results),
  //                  src(src) the table as it now stands (as many columns; else everything is forgotten), size() the results held,
  //                  turn(c) another word each time a result of column c was forgotten (what was worked out of them no longer holds) }
  // A chain of formulas deeper than the browser's own stack is worked out from its far end (`need`); a range of many cells is read
  // once until one of its cells changes, and so is what a function made of ranges alone (a SUM of a whole column under every row).
  var MOST_CALLS = 250;      // how deep a function made by LAMBDA may call itself
  var KINDOF = { ISNUMBER: 1, ISTEXT: 1, ISNONTEXT: 1, TYPE: 1, T: 1 }, HANDS = { INDEX: 1, XLOOKUP: 1, VLOOKUP: 1, HLOOKUP: 1, LOOKUP: 1, CHOOSE: 1, IF: 1, IFERROR: 1, IFNA: 1 };      // what asks what a value is; what hands a cell on
  var TRIED = 200, DEEP = 200, EVS = 1500, HOLD = 4000, CLOCK = { TODAY: 1, NOW: 1 }, CELLWISE = { SUMPRODUCT: 1, LOOKUP: 1 }, EYED = { SUBTOTAL: 1, AGGREGATE: 1 }, TOTALS = /(?:subtotal|aggregate)\s*\(/i;      // `EYED`: what asks which rows show
  function words(t, nf) {                                             // a cell with no formula of the app's: a figure, a day, an error said, words, or nothing
    var h = nf && nf.h;                                              // a cell of a table made before step TE1d, whose formulas read 25% there as 25 (`tmend` of templates/cells.js)
    if (nf && nf.k === "text") return String(t || "") || null;       // a cell written as words is no figure to a formula (step TE3b)
    if (typeof t === "string" && t.length < 16 && /^-?\d+(?:\.\d+)?$/.test(t)) return +t;      // a plain figure, as `tnum` reads it
    t = String(t || "").trim(); if (!t) return null;
    if (nf && nf.k === "date") { var d = tdOf(t); if (d) return d.v; }
    var x = nf ? tfig({ t: t, nf: nf }) : tnum(t); if (x) return h && nf.k === "pct" && x.pct ? +(x.v * 100).toPrecision(15) : x.v;
    if ((t.length === 4 || t.length === 5) && isTF(t)) return fTick(t);      // typed: a tick (F577)
    return FERR.indexOf(t) >= 0 ? fE(t) : t;
  }
  function fmLive(src) {
    var n = 0, m = 0, get = null, days = false, val = new Map(), st = new Map(), by1 = new Map(), byR = [], rg = new Map(), agg = new Map(), run = new Map(), stamp = 0, cur = -1, curId = 0, deep = 0, evs = 0, dr = 0, dc = 0, era = 0, turns = [], own = null, FR = new Map(), seen = null, S0 = null, ends = null, pr = 0, pc = 0, eyes = [], dice = [], rolls = 0, stay = false, link = "", reach = false, born = BORN, due = false, turned = 0, CD = null, CD0 = null, LD = new Map(), owed = [], OW = new Set(), SL = [], far1 = 0, PB = 0, marks = 0, env = null, calls = 0, LW = new WeakMap(), rings = 0, RINGED = new Map();
    // (`get`: the one way to a cell, for whatever goes through a range: one the table does not have is an empty cell, asked here and nowhere else, step FN3)
    function open(s) { var at0 = s.at; n = s.n; m = s.m; get = function (r, c) { return r >= 0 && r < n && c >= 0 && c < m ? at0(r, c) : ""; }; days = !!s.days; own = s.own || null; ev.tg = tongue(s.tg); S0 = s; ends = bodyOf(); ends[1] = n - ends[1]; if (CD) CD0 = CD; CD = null; }
    function wipe() { marks++; LD = new Map(); CD = CD0 = null; owed = []; OW.clear(); FR = new Map(); val = new Map(); st = new Map(); by1 = new Map(); byR = []; rg = new Map(); agg = new Map(); run = new Map(); eyes = []; dice = []; era++; }
    function lost(c) { turns[c] = (turns[c] || 0) + 1; return 1; }                          // a result of column c is forgotten
    function note1(i) { if (cur < 0) return; var L = by1.get(i); if (L) L.push(cur, curId); else by1.set(i, [cur, curId]); }
    function noteR(c, r0, r1) { if (cur < 0) return; (byR[c] || (byR[c] = [])).push(r0, r1, cur, curId); }
    // another source's column (step FS2) as a range of one column, kept with the column itself, so every sheet and table shares it and what is
    // worked out of it (`ix`, `wh`, `rk`); who read it is noted, and forgotten when the column is another one than it was (`farNow`)
    // an area of another source as the formula now stands (step WB1b: a row or a column not held by a $ goes with a filled formula): the term with its box, `B` null where it left the sheet
    function farHere(x) {
      if (!x.p || x.B !== undefined) return x; var a = x.p.a, b = x.p.b || a, r0 = a.all ? 0 : rowOf(a), r1 = a.all ? END : rowOf(b), c0 = colOf(a), c1 = colOf(b);
      if (r0 < 0 || r1 < 0 || c0 < 0 || c1 < 0) return { k: "far", s: x.s, c: "!", p: x.p, w: x.w, B: null, dyn: x.dyn };
      var B = [Math.min(r0, r1), Math.max(r0, r1), Math.min(c0, c1), Math.max(c0, c1)]; return { k: "far", s: x.s, c: "!" + B.join(","), p: x.p, w: x.w, B: B, dyn: x.dyn };
    }
    // the tabs of the data source this sheet stands in, in their order, as one line of words, so that a formula that counts them is worked out again when they are others (step FN3): [[name, its number, whether it is this one, its id]]
    function tabs() { return farNote({ s: own || "", c: "#tabs", tabs: 1 }); }
    function tabsNow() { var l = own && AWAY ? AWAY.list() : [], me = l.filter(function (x) { return x.id === own; })[0]; return JSON.stringify(me && me.book ? l.filter(function (x) { return x.book === me.book; }).sort(function (x, y) { return x.no - y.no; }).map(function (x, i) { return [String(x.tab || ""), i + 1, x.id === own, x.id]; }) : []); }
    function farAt(x) { return x.tabs ? tabsNow() : (AWAY && (x.B ? AWAY.area && AWAY.area(x.s, x.B, own, x.w || "") : AWAY.column(x.s, x.c, own))) || { why: AWAY || !x.p ? "gone" : "file" }; }      // ("file": a downloaded page has no sources to ask: the figure the cell had as the page was written stays)
    function farNote(x) {
      x = farHere(x); if (x.p && !x.B) return { why: "gone" };
      var key = x.s + "|" + x.c + (x.w ? "|" + x.w : ""), e = FR.get(key), q = farAt(x); if (!e) FR.set(key, e = { x: x, q: q.why || q, l: [] });
      if (x.dyn) e.dyn = reach = true; if (cur >= 0) e.l.push(cur, curId); return q;
    }
    function farRange(x) {
      x = farHere(x); if (x.p && !x.B) return fE("#REF!");
      var q = farNote(x); if (q.why === "loop") return fE("#CYCLE!"); if (q.why === "gone" && x.p) return fE("#REF!", "", "tabgone"); if (q.why === "moved" || q.why === "order") return fE("#REF!", "", q.told || q.why); if (q.why) throw { away: q.why };      // a cell of a sheet that is not there is #REF!, never the figure it had (a column of a source that is gone keeps its last words: step FS2)
      if (x.B) { if (!q.rg) { q.rg = { g: q.g.length ? q.g : [[null]] }; LOOKED += q.g.length; } if (x.dyn && x.B[1] < END && q.rg.g.length < x.B[1] - x.B[0] + 1) return q.rw || (q.rw = fWider(q.rg, x.B[1] - x.B[0] + 1, x.B[3] - x.B[2] + 1)); return q.rg; }      // the cells as that sheet's own formulas read them
      if (!q.rg) { if (!q.gw) { q.gw = { g: [] }; LOOKED += q.vals.length; } fWalk(q.gw, q.vals.length, function (i) { var v = q.vals[i]; q.gw.g.push([typeof v === "string" ? words(v, null) : v]); }); q.rg = { g: q.gw.g }; if (!q.rg.g.length) q.rg.g.push([null]); } return q.rg;
    }
    function farNow() {
      if (born !== BORN) { born = BORN; due = false; if (val.size) wipe(); }      // the rules of the later functions have come: every cell is worked out anew when it is next asked
      if (!FR.size || !AWAY) return; var t = AWAY.turn(), hit = [], todo = 0; if (t === seen) return; seen = t;
      FR.forEach(function (e, key) { var q = farAt(e.x); if ((q.why || q) !== e.q) { hit.push(e); todo += e.l.length / 2; FR.delete(key); } }); if (!hit.length) return;
      if (todo > 500) { wipe(); return; }
      agg.forEach(function (e, key) { if (e.far) agg.delete(key); });
      touch([].concat.apply([], hit.map(function (e) { var b = [], i; for (i = 0; i < e.l.length; i += 2) { var x = val.get(e.l[i]), r = Math.floor(e.l[i] / m), c = e.l[i] - r * m; if (x && x.id === e.l[i + 1]) b.push({ r0: r, r1: r, c0: c, c1: c }); } return b; })));
    }
    // ---- an answer that fills several cells (step FN2, decisions 9656 to 9667; the cases: docs/briefs/FN2-rules.md). A formula that may answer several cells (`fmWide`, told before anything is worked
    // out) stands in `may()` with the most it can reach. Its answer is kept with its own result (`ar` the cells, `box` how many) and lies over the empty cells beside and under it; which answer
    // lies over a cell is found by halves in `LD`, column by column. An empty cell is read only once every formula that may reach it was worked out (`settle`); a formula that is being worked out
    // and reads such a cell takes it for empty and is held to it: an answer that then lies over it is a ring. Nothing is ever written in the cells an answer lies over
    function may() {
      if (CD) return CD; var l = S0.fills ? S0.fills() : [], D; if (CD0 && CD0.l === l && CD0.size === n + "," + m) return (CD = CD0); D = { l: l, size: n + "," + m, n: 0, by: new Map(), of: new Map() }; CD = D; CD0 = null;
      l.forEach(function (p) {
        var q = get(p[0], p[1]), B, k, e, wr = dr, wc = dc; if (typeof q === "string" || typeof q.fm !== "string" || q.ff || asWas(q)) return; dr = q.sh ? q.sh[0] : 0; dc = q.sh ? q.sh[1] : 0;
        try { B = fSize(fmTree(q.fm), function (x) { var b = x.a.all ? null : box2(x); return b ? [b[1] - b[0] + 1, b[3] - b[2] + 1] : x.a.all === "col" ? [END, Math.abs(x.a.c - x.b.c) + 1] : x.a.all ? [Math.abs(x.a.r - x.b.r) + 1, END] : ONE1; }); } finally { dr = wr; dc = wc; }
        if (B[0] * B[1] < 2) return; k = { r: p[0], c: p[1], i: p[0] * m + p[1], h: B[0], w: B[1], sup: null, ring: 0 }; D.n++; D.of.set(k.i, k); e = D.by.get(k.c); if (!e) D.by.set(k.c, e = { l: [], h: 1, w: 1, at: 0 }); e.l.push(k); e.h = Math.max(e.h, k.h); e.w = Math.max(e.w, k.w);
      });
      D.by.forEach(function (e) { e.l.sort(function (a, b) { return a.r - b.r; }); }); return D;
    }
    function reachOf(k) { return [k.r, Math.min(n - 1, k.r + k.h - 1), k.c, Math.min(m - 1, k.c + k.w - 1)]; }
    // every formula that may lie over a cell of rows r0..r1, columns c0..c1 is worked out, `first`: only those that begin before that one, above it or left of it in its row
    function settle(r0, r1, c0, c1, first) {
      may().by.forEach(function (e, c) {
        if (c > c1 || c + e.w <= c0) return; while (e.at < e.l.length && val.has(e.l[e.at].i)) e.at++; if (e.at >= e.l.length) return;
        var lo = e.at, hi = e.l.length, mid, k; while (lo < hi) { mid = (lo + hi) >> 1; if (e.l[mid].r + e.h <= r0) lo = mid + 1; else hi = mid; }
        for (; lo < e.l.length && (k = e.l[lo]).r <= r1; lo++) {
          if (val.has(k.i) || k.r + k.h <= r0 || c + k.w <= c0 || (first && !(k.r < first.r || (k.r === first.r && c < first.c)))) continue;
          if (!first && k.r >= r0 && c >= c0 && c <= c1 && !(k.r === r0 && c === c0 && r1 === r0 && c1 === c0)) { if (!st.has(k.i)) one(k.r, k.c); continue; }      // it stands among what is read: read as any cell
          if (OW.has(k.i)) { if (!first) owed.push([k, [r0, r1, c0, c1]]); continue; }
          if (st.has(k.i)) { if (!first && PB && st.get(k.i) <= PB) throw { loop: 1 };      // asked only whether it reaches a cell: it is asked again once that answer is there
            if (!first && (k.r !== r0 || c !== c0 || r1 > r0 || c1 > c0)) { (k.sup || (k.sup = [])).push([r0, r1, c0, c1]); SL.push(k); } continue; }
          var was = PB, a0 = SL.length, a1 = owed.length; PB = stamp; try { one(k.r, k.c); } catch (x) { if (!x || !(x.loop || x.deep)) throw x; while (SL.length > a0) { mid = SL.pop(); if (mid.sup) mid.sup.pop(); } owed.splice(a1).forEach(function (q) { if (!owed.some(function (y) { return y[0] === q[0]; })) OW.delete(q[0].i); });      // (what was not worked out to its end has read nothing)
            if (x.deep) { x.base = x.base === undefined ? PB : x.base; throw x; }
            owed.push([k, first ? null : [r0, r1, c0, c1]]); OW.add(k.i); } finally { PB = was; }
        }
      });
    }
    function fromRow(L, r) { var lo = 0, hi = L.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (L[mid][1] < r) lo = mid + 1; else hi = mid; } return lo; }      // the first answer of a column's that ends at row r or under it
    // the formula whose answer lies over a cell, or null. `known`: what may reach it was settled before
    function liesOver(r, c, known) {
      if (!known) { if (!may().n) return null; settle(r, r, c, c); } var L = LD.get(c), i; if (!L) return null; i = fromRow(L, r); return L[i] && L[i][0] <= r ? L[i][2] : null;
    }
    // a cell of an answer: its value (an empty one is 0, as wherever a formula names an empty cell), how it is written where it is a day, its words
    function pieceOf(k, r, c) {
      var x = val.get(k.i), v = x.ar.g[r - k.r][c - k.c], q; if (v === undefined) v = fE("#N/A"); if (v === null) return 0; if (typeof v === "number") { if (!isFinite(v) || Math.abs(v) > 1e15) return fE("#NUM!", null, isFinite(v) ? BIG : ""); q = get(r, c); return typeof q !== "string" && q.nf && q.nf.k === "text" ? numSay(v) : v || 0; }
      return typeof v === "string" ? v.slice(0, LIMITS.long) : isR(v) ? fE("#VALUE!", ["cells"]) : v;
    }
    function dayOfPiece(k, r, c) { var x = val.get(k.i), f = daysOf(x.ar); return f ? f(r - k.r, c - k.c) : x.w; }
    function wordsOf(k, r, c, v) { var w = typeof v === "number" && dayOfPiece(k, r, c), q = get(r, c); return w && !(typeof q !== "string" && q.nf) ? fDayWords(v, w === "dt" ? true : w) : fWords(v, typeof q === "string" ? null : q); }
    // how the days among several cells are written, by their place in them: as the cell each came from is
    function daysOf(v) { return v.wd || (v.pl ? function (i, j) { return dayWay(v.pl[0] + i, v.pl[1] + j); } : null); }
    // how a cell of several is written where it is a day: words by themselves, a figure as where it came from; undefined of an empty one, which is neither
    function wayAt(v, i, j) { var r = fHigh1(v) === 1 ? 0 : i, c = fWide1(v) === 1 ? 0 : j, x = (v.g[r] || [])[c], d; if (x === null) return undefined; if (typeof x === "string") return fDayCell({ t: x }); d = typeof x === "number" ? daysOf(v) : null; return d ? d(r, c) : false; }
    // several cells worked out one by one: a day more a number is a day in its own cell alone, so what stands beside an empty cell or an amount is a number
    function opDays(x, a, b, out) {
      if (!isR(out)) return out; if (x.o !== "+" && x.o !== "-") { out.wd = function () { return false; }; return out; } var one1 = function (v, y) { return isR(v) ? 0 : v === null ? undefined : typeof v === "string" ? fDayCell({ t: v }) : typeof v === "number" ? like(y) : false; }, wa = one1(a, x.a), wb = one1(b, x.b);
      out.wd = function (i, j) { var p = isR(a) ? wayAt(a, i, j) : wa, q = isR(b) ? wayAt(b, i, j) : wb; return !!p !== !!q && (p || x.o === "+") ? inDays(p || q) : !p && !q && (p === undefined || q === undefined) ? undefined : false; }; return out;
    }
    // several cells a function gave the one round it: like which their days are written where every figure among them is a day (the first 400 are asked), else false
    function dayIn(v) {
      var d = daysOf(v), w = false, k = 0, i, j, x, z, f = null; for (i = 0; i < v.g.length && k < 400; i++) for (j = 0; j < v.g[i].length && k < 400; j++) {
        x = v.g[i][j]; if (typeof x === "number") { k++; z = d && d(i, j); if (z === undefined && d) continue; if (!z) { if (!x && v.pl && may().n && bareAt(v.pl[0] + i, v.pl[1] + j)) continue; return false; } w = w || z; continue; } if (typeof x !== "string" || !x) continue; k++; z = fDayCell({ t: x }); if (z && f === null) f = !!(fDays(v) || {}).day; if (z && f) w = w || z;      // (typed days are words still, days where nothing among them is a figure)
      } return w;
    }
    // like which the day of a cell of an answer is written: a figure as it was where it came from, a day in words by those words (step FN2)
    function laidDay(r, c) { var w = dayWay(r, c), q, k, x, v; if (w) return w; q = get(r, c); k = typeof q !== "string" && typeof q.fm === "string" ? (val.get(r * m + c) || {}).k : liesOver(r, c); x = k && val.get(k.i); v = x && x.ar ? (x.ar.g[r - k.r] || [])[c - k.c] : null; return typeof v === "string" ? fDayCell({ t: v }) : false; }
    function dayWay(r, c) {      // (answers made of one another's cells are followed forty at the most: two that are a ring are not yet known as one here)
      if (far1 > 40) return false; far1++; try { return dayWay0(r, c); } finally { far1--; }
    }
    function dayWay0(r, c) {
      var q = r < n && c < m ? get(r, c) : null, z; if (q === null) return false; if (typeof q === "string" || typeof q.fm !== "string") { if (typeof q !== "string" && q.t) return q.nf ? fDayCell(q) : false; z = !q || typeof q !== "string" ? liesOver(r, c) : null; return z ? dayOfPiece(z, r, c) : false; }
      if (q.nf) return fDayCell(q); z = val.get(r * m + c); return !q.ff && !!z && z.w ? z.w : false;
    }
    // an answer laid from its formula's cell on: null where it lies there, else why it does not. The first that begins has the place; whatever stands in the way stays as it is
    function sized(e, h, w) { e.size = [h, w]; return e; }      // how many cells it needs, for what helps it (PORTAL.cells.answer)
    function lay(k, v) {
      var h = fHigh1(v), w = fWide1(v), r = k.r, c = k.c, y, z, i, j, q, L; for (j = c; j < Math.min(m, c + w); j++) noteR(j, r, r + h - 1);      // a word put in one of its cells, or taken out of one, works it out anew
      settle(r, Math.min(n, r + h) - 1, c, Math.min(m, c + w) - 1, k); q = wayOf(k, h, w); if (q) return sized(fE("#SPILL!", q), h, w);
      if (k.ring || (rings && RINGED.get(k.i) === st.get(k.i)) || (k.sup || []).some(function (b) { return b[0] < r + h && b[1] >= r && b[2] < c + w && b[3] >= c; })) return fE("#CYCLE!"); y = [r, r + h - 1, k];
      for (j = c; j < c + w; j++) { L = LD.get(j); if (!L) LD.set(j, L = []); L.splice(fromRow(L, r), 0, y); } return null;
    }
    // what is in the way of an answer of h rows and w columns: the first of its cells, row by row, that holds something, a merged cell, a cell of another answer, the total row; no room
    function wayOf(k, h, w) {
      var r = k.r, c = k.c, r1 = Math.min(n, r + h), c1 = Math.min(m, c + w), i, j, q, best = null, L, foot = n - ends[1]; if (ends[1] && r < foot && r + h > foot) { best = ["foot", r + h - foot, Math.max(0, c + w - m)]; r1 = foot; }
      var near = function (a, x) { if (!best || best[0] === "foot" || a[1] < best[1] || (a[1] === best[1] && a[2] < best[2])) best = a.concat(x || []); };
      if (S0.taken) { q = S0.taken(r, r1 - 1, c, c1 - 1); if (q) near(["cell", q[0], q[1]], [q[2]]); }
      else for (i = r; i < r1 && !(best && best[0] === "cell"); i++) for (j = c; j < c1; j++) { if (i === r && j === c) continue; q = get(i, j); if (typeof q === "string" ? q !== "" : (q.t !== "" && q.t != null) || typeof q.fm === "string") { near(["cell", i, j], [typeof q === "string" ? q : String(q.t || q.fm)]); break; } }
      (S0.merged ? S0.merged() : []).forEach(function (g) { if (g[0] < r1 && g[0] + g[2] > r && g[1] < c1 && g[1] + g[3] > c) near(["merge", Math.max(g[0], r), Math.max(g[1], c)]); });
      for (j = c; j < c1; j++) { L = LD.get(j); i = L ? fromRow(L, r) : 0; if (L && L[i] && L[i][0] < r1) near(["lies", Math.max(L[i][0], r), j], [L[i][2].r, L[i][2].c]); }
      return best || (r + h > n || c + w > m ? ["room", Math.max(0, r + h - n), Math.max(0, c + w - m)] : null);
    }
    // an answer let go: its cells are empty again, and whoever read a cell it could have reached is told (`touch`)
    function forget(i, x) {
      if (!x.k) return null; marks++; var k = x.k, D = CD || CD0, e = D && D.by.get(k.c), y = D && D.of.get(i), j, L, z; if (e) e.at = 0; if (y) { y.ring = 0; y.sup = null; }
      if (x.box) for (j = k.c; j < k.c + x.box[1]; j++) { L = LD.get(j); z = L ? fromRow(L, k.r) : 0; if (L && L[z] && L[z][2] === k) L.splice(z, 1); } return reachOf(k);
    }
    // what was taken for empty while a formula that may reach it waited for this very answer: that formula is worked out now, and is a ring where it lies over what was read
    function after() {      // (of several rings the one that begins first is said so, then the rest are looked at again: each turn says one more, so it ends)
      SL = []; for (var A, V, ringed = {}; owed.length;) {
        A = owed; owed = []; OW.clear(); A.forEach(function (q) { if (!val.has(q[0].i)) need(q[0].r, q[0].c); });
        V = A.filter(function (q) { var x = val.get(q[0].i), b = q[1]; return x && x.box && b && !ringed[q[0].i] && b[0] < q[0].r + x.box[0] && b[1] >= q[0].r && b[2] < q[0].c + x.box[1] && b[3] >= q[0].c; }).sort(function (a, b) { return a[0].i - b[0].i; }); if (!V.length) continue;
        A = V[0][0]; ringed[A.i] = 1; touch([{ r0: A.r, r1: A.r, c0: A.c, c1: A.c }]); Object.keys(ringed).forEach(function (i) { var k = may().of.get(+i); if (k) k.ring = 1; }); owed = V.concat(owed);
      }
    }
    // the values chosen cell by cell among several: `which(L)` the number of the one, or an error; a day stays written as it was where it came from
    function pick(V, which, X) {      // `X`: the tree of each, so one value chosen for many cells is written as the day it is
      var S = V.map(function (v, k) { return typeof v === "number" && X && X[k] ? like(X[k]) : false; }), P = [], n1 = 1, m1 = 1, at1 = function (v, i, j) { return !isR(v) ? null : [fHigh1(v) === 1 ? 0 : i, fWide1(v) === 1 ? 0 : j]; }, D = V.map(function (v) { return isR(v) ? daysOf(v) : null; }), out; V.forEach(function (v) { if (isR(v)) { n1 = Math.max(n1, fHigh1(v)); m1 = Math.max(m1, fWide1(v)); } });
      out = fEach1(V, function (L) { var k = which(L); P.push(isE(k) ? -1 : k); return isE(k) ? k : L[k]; }); if (isR(out)) out.wd = function (i, j) { var k = P[i * m1 + j], a; if (k < 0) return false; if (!D[k]) return S[k]; a = at1(V[k], i, j); return a[0] < fHigh1(V[k]) && a[1] < fWide1(V[k]) && D[k](a[0], a[1]); }; return out;
    }
    function one(r, c, known) {
      var cell = get(r, c), lies; if ((typeof cell === "string" ? !cell : !cell.t && typeof cell.fm !== "string") && (lies = liesOver(r, c, known))) return pieceOf(lies, r, c); if (typeof cell === "string") return own && r < ends[0] ? cell || null : words(cell, null);      // a data source's heading is a word, a year too, as in its file (point F123)
      if (typeof cell.fm !== "string" || cell.ff) return own && r < ends[0] ? cell.t || null : words(cell.t, cell.nf);
      var i = r * m + c, x = val.get(i); if (x) return x.v;
      if (st.has(i)) { if (PB && st.get(i) <= PB) throw { loop: 1 }; if (may().n) ringOf(st.get(i)); return fE("#CYCLE!"); }
      var tree = fmTree(cell.fm), ar = null, k = may().n ? CD.of.get(i) || null : null, was = cur, wasId = curId, wr = dr, wc = dc, wp = pr, wq = pc, wl = rolls, ws = stay, wk = link, wf = reach, wb = ASWAS, wn = env, wx = calls, id = ++stamp, v, w = false, aw = "", more = null; ASWAS = asWas(cell); env = null; calls = 0; st.set(i, id); if (k) k.sup = null; cur = i; curId = id; pr = r; pc = c; rolls = 0; stay = !!cell.t; link = ""; reach = false; deep++;
      if (cell.sh) { dr = cell.sh[0]; dc = cell.sh[1]; } else dr = dc = 0;      // a formula filled from another reads the other's cells so far on (a sheet's `sh`)
      try { try { if (deep > DEEP || evs > EVS) throw { deep: [r, c] }; v = ev(tree); lies = loneWay(v); v = tree.k === "fn" && (tree.n === "ROW" || tree.n === "COLUMN") ? fTop(v) : fLone(v); if (v && v.lam) v = fE("#CALC!", ["lambda"]); if (isR(v)) { if (k) ar = v; v = k ? null : fE("#VALUE!", [ASWAS ? "before" : "cells"]); } if ((days && typeof v === "number" && v) || ar) w = (!ar && lies) || like(tree); }
      catch (e) { if (e && e.over) v = fE("#NUM!", null, OVER); else if (e && e.turns) v = fE("#NUM!", ["turns"]); else if (e instanceof Error) v = fBroke(e); else { if (!e || !(e.away || e.stay)) { st.delete(i); throw e; } aw = e.away || ""; if (aw === "rules") due = true; v = words(cell.t, cell.nf); if (v === null) v = ""; if (k && cell.ol) ar = { g: cell.ol.map(function (l) { return l.map(function (t) { return words(t, null); }); }) }; } }      // its source cannot answer: the words it had stay
        if (due && !aw) { aw = "rules"; ar = k && cell.ol ? { g: cell.ol.map(function (l) { return l.map(function (t) { return words(t, null); }); }) } : null; v = words(cell.t, cell.nf); if (v === null) v = ""; }      // it may read a cell that waits for the later functions' rules: it waits with it
        if (ar) { lies = fLone(ar); if (isR(lies)) lies = null; else ar = null; lies = ar ? (rings && ringIn(ar) ? fE("#CYCLE!") : lay(k, ar)) : null; if (lies) { v = lies; ar = null; } }
        if (rings && !ar && RINGED.get(i) === id) { v = fE("#CYCLE!"); w = false; } }
      catch (e) { st.delete(i); throw e; }
      finally { if (link || reach) more = { web: link || undefined, far: reach || undefined }; cur = was; curId = wasId; dr = wr; dc = wc; pr = wp; pc = wq; rolls = wl; stay = ws; link = wk; reach = wf; ASWAS = wb; env = wn; calls = wx; deep--; }
      if (ar) { val.set(i, { v: null, t: null, id: id, w: w, k: k, ar: ar, box: [fHigh1(ar), fWide1(ar)] }); v = pieceOf(k, r, c); st.delete(i); Object.assign(val.get(i), { v: v }, aw ? { aw: aw } : null, more); return v; }
      if (v === null) v = 0; else if (typeof v === "number") { if (!isFinite(v) || Math.abs(v) > 1e15) v = fE("#NUM!", null, isFinite(v) ? BIG : ""); else if (!v) v = 0; }
      else if (typeof v === "string") v = v.slice(0, LIMITS.long);
      if (cell.nf && cell.nf.k === "text") { if (typeof v === "number") v = numSay(v); else if (isT(v)) v = v.w; }
      st.delete(i); val.set(i, aw ? { v: v, t: String(cell.t || ""), id: id, aw: aw } : { v: v, t: null, id: id, w: w }); if (k) val.get(i).k = k; if (more) Object.assign(val.get(i), more); return v;
    }
    // a ring of formulas in a table where one may fill several cells (step FN2): each of them is #CYCLE!, whole, whichever cell is asked first; an answer that holds a cell of a ring is one too. Without such a formula
    // a ring says what it always said. `from`: when the cell it came back to was begun; what is being worked out since then is the ring
    function ringOf(from) { rings++; st.forEach(function (id, j) { if (id >= from) RINGED.set(j, id); }); }
    function ringIn(ar) { return ar.g.some(function (l) { return l.some(function (y) { return isE(y) && y.e === "#CYCLE!"; }); }); }
    // how a day a formula answered is written (step SV1; `w` of its result): asked as the cell is worked out, of what it reads as that was worked out, so each cell
    // looks one step back however long the chain is, and of an IF the part it took
    function like(x) {
      return fDayLike(x, function (y) { var r = rowOf(y), c = colOf(y), o = r >= 0 && r < n && c >= 0 && c < m ? get(r, c) : null, z; if (o === null) return false; if (o === "" || (typeof o !== "string" && !o.t && typeof o.fm !== "string")) return laidDay(r, c); if (typeof o === "string") return fDayCell({ t: o }); if (o.nf || typeof o.fm !== "string" || o.ff) return fDayCell(o); z = val.get(r * m + c); return !z ? false : z.w ? (z.w === "dt" ? true : z.w) : z.k ? laidDay(r, c) : false; },
        function (y) { var v = fOne(ev(y.args[0])); return y.n === "IF" ? (fBool(v) === true ? 0 : 1) : isE(v) ? 1 : 0; },
        function (y, x1) { var o = get(rowOf(y), colOf(y)); return (typeof o !== "string" && !!(o.nf || typeof o.fm === "string")) || ((o === "" || !o.t) && !!dayWay(rowOf(y), colOf(y))) || !!(fDays(ev(x1)) || {}).day; }, function (y) { return REFS[y.n] ? real(y) : FNS[y.n][6] ? FNS[y.n][6](y.args, ev, T) : null; }, function (y) { var q; if (y.k !== "nm") return LW.get(y) || false; q = nameOf1(y.n); return !q ? false : q.k === "is" ? q.w || (typeof q.v === "string" ? fDayCell({ t: q.v }) : isR(q.v) && !!(fDays(q.v) || {}).day) : q; });
    }
    // a cell's value for a formula that reads it; a chain too deep for one go is worked out from its far end: the cells that wait
    // stay marked, so a formula that points back at one of them says #CYCLE!
    function need(r, c) {
      var stack = [[r, c]], p, v;
      for (;;) {
        p = stack[stack.length - 1]; st.delete(p[0] * m + p[1]);
        PB = p[2] || 0; try { v = one(p[0], p[1]); stack.pop(); if (!stack.length) return v; }
        catch (e) {      // (a formula asked only whether it reaches a cell waits for one that waits for it: it is left for `after`)
          if (e && e.loop && stack.length > 1) { do { p = stack.pop(); st.delete(p[0] * m + p[1]); } while (stack.length > 1 && stack[stack.length - 1][2] === p[2]); v = p[0] * m + p[1]; OW.add(v); owed.push([may().of.get(v) || { r: p[0], c: p[1], i: v }, null]); continue; }
          if (!e || !e.deep) { PB = 0; stack.forEach(function (q) { st.delete(q[0] * m + q[1]); }); throw e; } st.set(p[0] * m + p[1], ++stamp); stack.push(e.deep.concat(e.base === undefined ? p[2] || 0 : stamp)); }
        finally { PB = 0; }
      }
    }
    function at(r, c) {
      if (!(r >= 0 && c >= 0 && c < m)) return fE("#REF!");
      note1(r * m + c); if (r >= n) return fE("#REF!");
      var v = one(r, c); return v === "" && S0.quiet && S0.quiet(c) ? null : v;
    }
    // where a reference points as the formula now stands: a row or a column not held by a $ goes with a filled formula
    function rowOf(t) { return t.ar ? t.r : t.r + dr; }
    function colOf(t) { return t.ac ? t.c : t.c + dc; }
    function bodyOf() { var b = S0.body ? S0.body() : [0, n]; return [b[0], b[1]]; }
    // (a whole column or whole rows, step WC1: [2] is where who reads it is noted to, so a row that comes under the last one is noticed)
    function boxOf(x) {
      if (x.a.all) {
        var D = bodyOf(), col = x.a.all === "col", a = col ? colOf(x.a) : rowOf(x.a), b = col ? colOf(x.b) : rowOf(x.b); if (a < 0 || b < 0) return null;
        return col ? [x.top ? 0 : D[0], (x.top === 2 ? n : D[1]) - 1, Math.min(a, b), Math.max(a, b), END] : [Math.min(a, b), Math.max(a, b), 0, m - 1];
      }
      return box2(x);
    }
    function noteB(B) { for (var j = B[2]; j <= Math.min(B[3], m - 1); j++) noteR(j, B[0], B[4] || B[1]); }
    function box2(x) { var ar = rowOf(x.a), br = rowOf(x.b), ac = colOf(x.a), bc = colOf(x.b); return ar < 0 || br < 0 || ac < 0 || bc < 0 ? null : [Math.min(ar, br), Math.max(ar, br), Math.min(ac, bc), Math.max(ac, bc)]; }
    // whether the number a cell answers is a day: its form says so, or its formula does (a day worked out among typed ones, point D110)
    function dayAt(r, c) { var q = get(r, c); if (!q || (typeof q !== "string" && !q.t && typeof q.fm !== "string")) return !!dayWay(r, c); if (typeof q === "string") return false; if (q.nf) return q.nf.k === "date"; if (typeof q.fm !== "string" || q.ff) return false; return days ? !!(val.get(r * m + c) || {}).w : !!like(fmTree(q.fm)); }
    // a 0 an answer shows for an empty cell of its list (step FN2): no figure among its days, so MAX of a sorted list of days is still a day
    function bareAt(r, c) { var q = get(r, c), k = (typeof q === "string" ? q : q.t || typeof q.fm === "string") ? (val.get(r * m + c) || {}).k : liesOver(r, c, true), x = k && val.get(k.i); return !!x && !!x.ar && (x.ar.g[r - k.r] || [])[c - k.c] === null; }
    // a row in which a column of one's own has no value (`src.quiet(c)`, step OE1c), one rule for every formula that reads it, in Edit and as columns are kept: named by itself the cell hands on its error where it
    // has one (IF, a sum of the row, a chain carry it on; IFERROR answers it), and is an empty cell where it answers nothing at all, as an empty cell of the file is; a range passes both by
    function inR(r, c, known) { var v = one(r, c, known); return (v === "" || (isE(v) && v.e !== "#CYCLE!")) && S0.quiet && S0.quiet(c) ? null : v; }
    function range(x) {
      var B = boxOf(x); if (!B) return fE("#REF!");
      var r0 = B[0], r1 = B[1], c0 = B[2], c1 = B[3], i, j;
      if (x.loose && (r1 >= n || c1 >= m)) return past(B);
      if (c1 >= m) return fE("#REF!");
      noteB(B); if (r1 >= n) return fE("#REF!"); if (r1 < r0) { for (i = [], j = c0; j <= c1; j++) i.push(null); return { g: [i] }; }      // a whole column of a table with no row yet
      var wide = (r1 - r0 + 1) * (c1 - c0 + 1) >= WIDE, key = wide ? r0 + "," + r1 + "," + c0 + "," + c1 : "", had = wide ? rg.get(key) : null; if (had) return had.v;
      var g = [], was = cur, fig = false, v; cur = -1;                                  // its cells are read for the range, which is noted above once for all of them
      if (may().n) settle(r0, r1, c0, c1); i = 0;
      try { for (i = r0; i <= r1; i++) { var row = []; for (j = c0; j <= c1; j++) { v = inR(i, j, true); if (!fig && typeof v === "number" && !dayAt(i, j) && !(v === 0 && may().n && bareAt(i, j))) fig = true; row.push(v); } g.push(row); } } finally { cur = was; }
      var out = own ? { g: g, fig: fig, own: 1, pl: [r0, c0] } : { g: g, fig: fig, pl: [r0, c0] }; /* `fig`: a figure that is no day stands in it */ out.tx = function (i, j) { return wordy(r0 + i, c0 + j); }; if (wide && rg.size < HOLD) rg.set(key, { v: out, b: [[r0, r1, c0, c1]] });
      return out;
    }
    // (step FN3) the cells OFFSET or INDIRECT names, some of them past the table's last row or column: empty there, as a spreadsheet's are, as many as were asked (`fWider`)
    function past(B) {
      var r0 = B[0], c0 = B[2], z = Math.min(B[1], n - 1), y = Math.min(B[3], m - 1), on = z >= r0 && y >= c0, key = "+" + r0 + "," + B[1] + "," + c0 + "," + B[3], had = rg.get(key), q; noteB(B); if (had) return had.v;
      q = on ? range({ a: held(r0, c0), b: held(z, y) }) : { g: [] }; if (isE(q)) return q; q = fWider(q, B[1] - r0 + 1, B[3] - c0 + 1); if (rg.size < HOLD) rg.set(key, { v: q, b: [[r0, B[1], c0, B[3]]] }); return q;
    }
    function held(r, c) { return { k: "ref", r: r, c: c, ar: true, ac: true }; }
    // OFFSET and INDIRECT said as the cells they name (step FN3), so whatever takes a range takes them: a cell or a range of this table, of another sheet, or why there is none
    // ---- names a formula gives itself (step FN2): LET, LAMBDA and what takes a function. `env` the names in force, the last given first: { n, x: what it stands for, up }: cells stay cells, so ROWS(x), OFFSET(x, ...)
    // and a filter's own functions read them as they would the range itself; anything else is the value it had when it was named, worked out once
    function nameOf1(n1) { for (var e = env; e; e = e.up) if (e.n === n1) return e.x; return null; }
    function bound(x) {
      if (x.k === "nm") return nameOf1(x.n) || { k: "err", v: "#NAME?" }; if (x.k === "nil") return { k: "is", v: null }; if (x.k === "ref" || x.k === "rng" || x.k === "far" || x.k === "span" || (x.k === "fn" && REFS[x.n])) { x = real(x); if (x.k !== "fn") return x; }
      var v = ev(x), w = false; if (v && v.lam) return { k: "is", v: v }; if (typeof v === "number" || isR(v)) w = like(x); return { k: "is", v: v, w: w };
    }
    function let1(x) {
      var A = x.args, was1 = env, i, v; if (A.length % 2 === 0) return fE("#ERROR!", ["last"]);
      try { for (i = 0; i + 1 < A.length; i += 2) env = { n: A[i].n, x: bound(A[i + 1]), up: env }; v = ev(A[i]); if (typeof v === "number" || isR(v)) LW.set(x, like(A[i])); return v; } finally { env = was1; }
    }
    // a function made by LAMBDA, or one named alone (SUM): standing by itself it is no value (#CALC!), called it is worked out
    function lam1(x) { var v = fE("#CALC!", ["lambda"]), A = x.args; v.lam = x.k === "eta" ? { nat: x.n } : { ps: A.slice(0, -1), body: A[A.length - 1], env: env }; return v; }
    // f called with these parts, each a tree in the names in force; `want`: how a day it answers is written is noted for the tree `want`
    function call1(f, A, want) {
      var L = f && f.lam, was1 = env, e, i, v; if (!L) return isE(f) ? f : fE("#VALUE!", ["nofn"]); if (L.nat) { v = ev({ k: "fn", n: L.nat, args: A }); if (want && typeof v === "number") wayTo(want, !!KEEPDAY[L.nat] && A.every(function (y) { return y.k === "is" && (isR(y.v) ? dayIn(y.v) : like(y)); })); return v; }
      if (A.length > L.ps.length || L.ps.slice(A.length).some(function (q) { return !q.opt; })) return fE("#VALUE!", ["called", L.ps.length, A.length]);
      if (calls > MOST_CALLS) throw { turns: 1 }; e = L.env; for (i = 0; i < L.ps.length; i++) e = { n: L.ps[i].n, x: A[i] || { k: "nil", om: 1 }, up: e };
      calls++; env = e; try { v = ev(L.body); if (want && (typeof v === "number" || isR(v))) wayTo(want, like(L.body)); return v; } finally { env = was1; calls--; }
    }
    function wayTo(want, w) { if (want.k) LW.set(want, w); else want.w = w; }      // noted for a tree, or handed to a rule that asks for each of its answers (`want` { w })
    function callOf(x) { var f = x.f.k === "nm" ? (nameOf1(x.f.n) || {}).v : ev(x.f); return call1(f, x.args.map(function (y) { return y.k === "nil" ? y : bound(y); }), x); }
    // a range that begins or ends in the cell a function names (F634: SUM(B1:OFFSET(B1,3,0)), A1:INDEX(A:A,9)): the whole box round both
    function endOf(x) {
      var y = x, v, B, r, c; if (x.k === "fn" && REFS[x.n]) y = real(x); if (y.k === "err") return y; B = boxAt(y); if (B) return B; if (y.k === "span") return endOf(real(y)); if (y.k !== "fn") return null;
      y = realArgs(y); if (y.n === "INDEX") { B = boxAt(y.args[0]); if (!B) return null; r = fInt(fOne(ev(y.args[1] || { k: "nil" }))); c = y.args[2] ? fInt(fOne(ev(y.args[2]))) : null; if (isE(r) || isE(c)) return isE(r) ? r : c; if (c === null) { if (B[0] === B[1] && B[3] > B[2]) { c = r; r = 1; } else c = 1; }
        if (r < 0 || c < 0 || r > B[1] - B[0] + 1 || c > B[3] - B[2] + 1) return fE("#REF!"); return [r ? B[0] + r - 1 : B[0], r ? B[0] + r - 1 : B[1], c ? B[2] + c - 1 : B[2], c ? B[2] + c - 1 : B[3]]; }
      B = boxAt(y.args[2] || { k: "nil" }); if (!B) return null; r = B[0] < B[1]; v = { g: [] }; for (c = r ? B[0] : B[2]; c <= (r ? B[1] : B[3]); c++) { if (r) v.g.push([c + 1]); else (v.g[0] = v.g[0] || []).push(c + 1); }
      v = fTop(ev({ k: "fn", n: "XLOOKUP", args: y.args.slice(0, 2).concat([{ k: "is", v: v }], y.args.slice(3)) })); return typeof v !== "number" ? (isE(v) ? v : fE("#REF!")) : r ? [v - 1, v - 1, B[2], B[3]] : [B[0], B[1], v - 1, v - 1];
    }
    function spanned(x) {
      var a = endOf(x.a), b = endOf(x.b), no = isE(a) || (a && a.k === "err") ? a : isE(b) || (b && b.k === "err") ? b : null; if (no) return no.k === "err" ? no : { k: "err", v: no.e, q: no.q }; if (!a || !b) return { k: "err", v: "#REF!" };
      return { k: "rng", a: held(Math.min(a[0], b[0]), Math.min(a[2], b[2])), b: held(Math.max(a[1], b[1]), Math.max(a[3], b[3])) };
    }
    function real(x) {
      if (x && x.k === "nm") return nameOf1(x.n) || { k: "err", v: "#NAME?" }; if (x && x.k === "span") return spanned(x);
      if (x && x.hash) return whole1(x); if (!x || x.k !== "fn" || !REFS[x.n]) return x; var F = FNS[x.n], y; if (F[6] === "later") return F[2](); if (x.args.length < F[0] || x.args.length > F[1]) return x;
      y = F[6](x.args, ev, T); return isE(y) ? { k: "err", v: y.e, why: y.why } : y;
    }
    // D2#: the cells D2's answer lies over, as a range (step FN2)
    function whole1(x) {
      var r = rowOf(x), c = colOf(x), v = at(r, c), y = val.get(r * m + c); if (isE(v) && !(y && y.box)) return { k: "err", v: v.e, why: v.why, q: v.q }; if (!y || !y.k) return { k: "err", v: "#REF!", q: ["hash", r, c] };
      return y.box ? { k: "rng", a: held(r, c), b: held(r + y.box[0] - 1, c + y.box[1] - 1) } : { k: "rng", a: held(r, c), b: held(r, c) };
    }
    var PART = { IF: 1, IFS: 1, IFERROR: 1, IFNA: 1, SWITCH: 1, CHOOSE: 1 };      // these work out only the part they take: it is asked then
    function realArgs(x) { if (x.rf === undefined) x.rf = x.args.some(function (y) { return y.k === "nm" || (!PART[x.n] && (y.hash === 1 || y.k === "span" || (y.k === "fn" && REFS[y.n] === 1))); }); return x.rf ? { k: "fn", n: x.n, args: x.args.map(real) } : x; }
    // a figure by chance (step FN3, RAND): the same while nothing of the table changes, another one once a cell of it did. The table says its number (`dice()`: a handmade sheet one for each
    // change; a table of a slide or a dashboard one made of its cells); null: nothing was changed since the sheet was read, so the cell keeps the figure it was kept with
    function die() {
      var d = S0.dice ? S0.dice() : 1, k, a, b; if (cur >= 0 && dice[dice.length - 1] !== curId) dice.push(cur, curId); if (d === null) { if (stay) throw { stay: 1 }; d = 1; } k = ++rolls;
      a = fStir(fStir(fStir(d >>> 0, pr + 1), pc + 1), k); b = fStir(a, k + 77); return ((a >>> 5) * 67108864 + (b >>> 6)) / 9007199254740992;
    }
    // a cell as it stands, nothing of it worked out: its formula as it is read there, whether it has one
    function raw1(r, c) { if (r < n && c < m) note1(r * m + c); var q = get(r, c); return typeof q !== "string" && typeof q.fm === "string" ? { fm: q.sh ? fmShift(q.fm, q.sh[0], q.sh[1]) : q.fm } : { fm: "" }; }
    // a running total (step FS1): SUM(C$2:C9), its first row held by a $ and its last not. The sums down a column are kept as they are
    // added, first row to last as SUM adds them, so the total of each next row is one more figure, never the column from its top again
    function running(x) {
      var a = x.args[0]; if (x.n !== "SUM" || x.args.length !== 1 || a.k !== "rng" || a.a.all || !a.a.ar || a.b.ar) return null;
      var B = boxOf(a); if (!B || B[2] !== B[3] || B[1] >= n || B[3] >= m || rowOf(a.b) < rowOf(a.a)) return null;
      var c = B[2], key = c + "," + B[0], q = run.get(key), was = cur, v; noteR(c, B[0], B[1]); if (!q) run.set(key, q = { c: c, r0: B[0], v: [], bad: -1, e: null }); if (q.unit) return null;      // figures with their unit: the range is read whole
      cur = -1; try { while (q.v.length <= B[1] - B[0] && q.bad < 0) { v = inR(B[0] + q.v.length, c); if (isE(v)) { q.bad = q.v.length; q.e = v; } else if (own && typeof v === "string" && fUnit(v)) { q.unit = 1; break; } else q.v.push((q.v.length ? q.v[q.v.length - 1] : 0) + (typeof v === "number" ? v : 0)); } } finally { cur = was; } if (q.unit) return null;
      return q.bad >= 0 && q.bad <= B[1] - B[0] ? q.e : q.v[B[1] - B[0]];
    }
    // a function that works its ranges out cell by cell (step FN1): the ranges and values its sums are made of, with the signs between them, or null where a cell stands among them
    function parts(x) {
      var L = [], ok = true, walk = function (y) { if (y.k === "op") { L.push("(" + y.o); walk(y.a); walk(y.b); L.push(")"); } else if (y.k === "neg" || y.k === "pct") { L.push(y.k); walk(y.a); } else if (y.k !== "rng" && y.k !== "n" && y.k !== "s" && y.k !== "b" && y.k !== "nil" && y.k !== "far" && y.k !== "arr") ok = false; else L.push(y); };
      x.args.forEach(function (y) { walk(y); L.push(","); }); return ok ? L : null;
    }
    function rangesOf(x, k) { return (CELLWISE[x.n] ? parts(x) : x.args).filter(function (y) { return y.k === k; }); }
    // a value worked out cell by cell: a range as it stands, a sum on ranges as a range, a function of single values asked for each
    function many(x) {
      var F; if (x.hash) return ev(x); if (x.k === "op") { F = [many(x.a), many(x.b)]; return fEachOf(F, function (L, i, j) { return opAt(x, F, L, i, j); }); }
      if (x.k === "neg" || x.k === "pct") return fEachOf([many(x.a)], function (L) { var a = fNum(L[0]); return isE(a) ? a : x.k === "neg" ? -a : a / 100; });
      if (x.k === "fn") x = REFS[x.n] ? real(x) : realArgs(x);      // (step FN3) the cells OFFSET or INDIRECT names
      F = x.k === "fn" && Object.prototype.hasOwnProperty.call(FNS, x.n) ? FNS[x.n] : null; if (F && (x.n === "ROW" || x.n === "COLUMN") && x.args.length === 1) return lines(x.args[0], x.n === "ROW" ? 0 : 2);
      if (!F || !fSingle(x.n, F) || x.args.length < F[0] || x.args.length > F[1]) return ev(x);
      return fEachOf(x.args.map(function (y, i) { var v = many(y); return i || !KINDOF[x.n] ? v : told(y, v); }), function (L) { if (F[3] !== "is") for (var i = 0; i < L.length; i++) if (isE(L[i])) return L[i]; return F[2](L, ev); });
    }
    // whether a value stands in a cell whose words are words alone (step DY1): one of the form Text, a heading; `v` the several cells it is one of, by its place in them
    function nameAt(y, s, v, i, j) {
      if (typeof s !== "string" || !/\d/.test(s)) return false; if (isR(v)) return !!v.tx && v.tx(fHigh1(v) === 1 ? 0 : i, fWide1(v) === 1 ? 0 : j); if (y.k === "nm") y = nameOf1(y.n) || y; return y.k === "ref" && wordy(rowOf(y), colOf(y));
    }
    function wordy(r, c) { var q = get(r, c); return (typeof q !== "string" && (q.nf || {}).k === "text") || (!!own && r < ends[0]); }
    function opAt(x, V, L, i, j) { return CMPS[x.o] === 1 && (typeof L[0] === "string" || typeof L[1] === "string") ? fOpAt(x, L[0], L[1], nameAt(x.a, L[0], V[0], i, j), nameAt(x.b, L[1], V[1], i, j)) : fOp(x.o, L[0], L[1]); }
    function boxAt(x) { return x.k === "rng" ? boxOf(x) : x.k === "ref" ? boxOf({ a: x, b: x }) : null; }
    // the numbers of the rows (k 0) or the columns (2) a range names: nothing of the cells is read
    // columns of a range that stand apart in the view (`fmLooked`: HSTACK(B2:B4,D2:D4)) are the one range they were, for SUBTOTAL and AGGREGATE too (step DY1): `fn` of each, side by side; null: no such thing
    function aside(x, fn) {
      if (x.k !== "fn" || x.n !== "HSTACK" || !x.args.length || !x.args.every(boxAt)) return null; var L = x.args.map(fn), e = L.filter(isE)[0]; if (e) return e;
      return { own: L[0].own, g: (L[0].core || L[0].g).map(function (row, r) { return L.reduce(function (s, v) { return s.concat((v.core || v.g)[r]); }, []); }) };
    }
    function lines(x, k) { var B = boxAt(x), g = [], i; if (!B) return x.k === "err" ? fE(x.v) : x.k === "ref" || x.k === "rng" ? fE("#REF!") : fE("#VALUE!"); if (k) { g.push([]); for (i = B[2]; i <= B[3]; i++) g[0].push(i + 1); } else for (i = B[0]; i <= B[1]; i++) g.push([i + 1]); return { g: g }; }
    // SUBTOTAL: the rows a filter leaves out are passed by, those hidden by hand too from 101 on, and so is every cell that is a SUBTOTAL itself
    var SUBS = ["AVERAGE", "COUNT", "COUNTA", "MAX", "MIN", "PRODUCT", "STDEV", "STDEVP", "SUM", "VAR", "VARP"];
    function eye() { if (cur >= 0) eyes.push(cur, curId); }
    function isSub(r, c, too) { var q = get(r, c); return typeof q !== "string" && typeof q.fm === "string" && !q.ff && (too ? TOTALS : /subtotal\s*\(/i).test(q.fm); }
    // (step FN3) the cells AGGREGATE reads, what it is told to pass by left out: rows that do not show, other totals, errors; null: no cells are named. A long column's are kept with it until the table is another
    function seen1(x, hide, totals, errors) {
      var B = boxAt(x), v, key, q; eye(); if (!B && (v = aside(x, function (y) { return seen1(y, hide, totals, errors); }))) return hide || totals || errors ? v : ev(x); if (!B && x.k !== "far") return null; if (!B) { v = ev(x); return isE(v) || !errors ? (isR(v) || isE(v) ? v : { g: [[v]] }) : { g: (isR(v) ? v.core || v.g : [[v]]).map(function (r) { return r.map(function (y) { return isE(y) ? null : y; }); }) }; }
      v = ev(x); if (isE(v) && x.k === "rng") return v; if (!isR(v)) v = { g: [[v]] }; if (!hide && !totals && !errors) return v; key = "g" + (hide ? 1 : 0) + (totals ? 1 : 0) + (errors ? 1 : 0); if (v[key] && v[key].now === turned) return v[key]; LOOKED += (v.core || v.g).length;
      q = { own: v.own, now: turned, g: (v.core || v.g).map(function (row, r) { return hide && S0.left && B[0] + r < n && S0.left(B[0] + r) ? [] : row.map(function (y, c) { return (errors && isE(y)) || (totals && isSub(B[0] + r, B[2] + c, true)) ? null : y; }); }) }; return v[key] = q;
    }
    // (step R-Total-3, F421) the Total row of a column that is one division: its two sums take the rows in which both sides hold a figure and the lower is no nought, both or neither (`src.pair(r, c)`: the places of
    // the two columns, null for any other cell) -> by row from r0, whether it is taken
    function pairAt() { return S0.pair && cur >= 0 ? S0.pair(Math.floor(cur / m), cur % m) : null; }
    function paired(two, r0, r1) {
      var L = two.map(function (c) { var v = range({ k: "rng", a: held(r0, c), b: held(r1, c) }), D = isE(v) ? null : fHours(v) || v; return !D ? [] : (D.core || D.g).map(function (row) { return D === v ? fFig(v, row[0]) : row[0]; }); });
      return L[0].map(function (x, i) { return typeof x === "number" && typeof L[1][i] === "number" && L[1][i] !== 0; });
    }
    function sub(A) {
      var k = fInt(fOne(ev(A[0]))), hand = k > 100, F, L = [], i, B, v; if (isE(k)) return k; F = SUBS[(hand ? k - 100 : k) - 1]; if (!F) return fE("#VALUE!"); eye();
      var foot = S0.passes && cur >= 0 ? S0.passes(Math.floor(cur / m), cur % m) : null;      // (step R-Twice, F460) the Total row of a data source, where it adds up its whole column, passes by a row that adds up the rows over it, as every place that counts does; a formula there that names cells of its own takes the cells it names
      var two = pairAt(), part = function (x) {
        var B = boxAt(x), v, on; if (!B) { v = aside(x, part) || ev(x); return isE(v) || x.k === "far" || x.k === "fn" && x.n === "HSTACK" && x.args.every(boxAt) ? v : fE("#VALUE!"); }
        v = x.k === "rng" ? range(x) : x.loose ? ev(x) : at(B[0], B[2]); if (isE(v) && x.k === "rng") return v; if (!isR(v)) v = { g: [[v]] }; if ((v.core || v.g).length >= WIDE) LOOKED += (v.core || v.g).length; on = two ? paired(two, B[0], B[1]) : null;
        return { own: v.own, g: (v.core || v.g).map(function (row, r) { if (on && !on[r]) return []; var out = S0.left && B[0] + r < n ? S0.left(B[0] + r) : 0; return out === 1 || (hand && out) || (foot && foot(B[0] + r)) ? [] : row.map(function (x, c) { return isSub(B[0] + r, B[2] + c) ? null : x; }); }) };
      };
      for (i = 1; i < A.length; i++) { v = part(A[i]); if (isE(v)) return v; L.push(v); }
      return FNS[F][2](L);
    }
    // SUMPRODUCT: the ranges multiplied cell by cell and added up; words and empty cells of a range given by itself count as nought.
    // Made of long columns and conditions that ask for this row's value ((A$2:A$9=A2)*B$2:B$9), it is answered from one walk of them, a sum for each value met
    function prod(A) {
      var out = asked(A), L, n, m, i, j, z, p, v, sum = 0; if (out !== null) return out;
      L = A.map(many); for (z = 0; z < L.length; z++) { if (isE(L[z])) return L[z]; L[z] = !isR(L[z]) ? { g: [[L[z]]] } : fHours(L[z]) || L[z]; } n = L[0].g.length; m = L[0].g[0].length;
      if (L.some(function (q) { return q.g.length !== n || q.g[0].length !== m; })) return fE("#VALUE!"); LOOKED += n * m;
      for (i = 0; i < n; i++) for (j = 0; j < m; j++) { for (p = 1, z = 0; z < L.length; z++) { v = L[z].g[i][j]; if (isE(v)) return v; p *= typeof v === "number" ? v : 0; } sum += p; }
      return sum;
    }
    function asked(A) {
      var Q = [], K = [], ok = true, by1n = 1, wide = function (x) { return x.k === "rng" || x.k === "far"; }, n, had, sig, i, z, R, v, p, key;
      var take = function (x, strict) {
        if (x.k === "op" && x.o === "*") { take(x.a, true); take(x.b, true); return; } if (x.k === "neg" && x.a.k === "neg") { take(x.a.a, true); return; }
        if (x.k === "op" && x.o === "=" && strict && wide(x.a) !== wide(x.b)) { v = wide(x.a) ? x.b : x.a; if (/^(ref|n|s|b)$/.test(v.k)) { Q.push({ x: wide(x.a) ? x.a : x.b, by: v }); return; } }
        if (wide(x)) Q.push({ x: x, strict: strict }); else if (x.k === "n" && strict) by1n *= x.v; else ok = false;
      };
      A.forEach(function (x) { take(x, false); }); if (!ok || !Q.some(function (q) { return q.by; })) return null;
      R = Q.map(function (q) { var v = wide(q.x) && q.x.k === "rng" ? range(q.x) : farRange(q.x); return (!q.by && fHours(v)) || v; }); n = isR(R[0]) ? R[0].g.length : 0; if (n < WIDE || R.some(function (r) { return !isR(r) || r.g.length !== n || r.g[0].length !== 1; })) return null;
      for (i = 0; i < Q.length; i++) if (Q[i].by) { v = ev(Q[i].by); if (isE(v)) return v; K.push(v); }
      sig = Q.map(function (q) { return q.by ? "=" : q.strict ? "*" : ","; }).join(""); had = (R[0].pd || (R[0].pd = [])).filter(function (e) { return e.sig === sig && e.R.every(function (r, z) { return r === R[z]; }); })[0];
      if (!had) { had = { sig: sig, R: R, m: new Map(), e: null }; if (R[0].pd.length > 5) R[0].pd.shift(); R[0].pd.push(had); LOOKED += n * R.length; }
      if (had.at !== n) {
        fWalk(had, n, function (i) {
          if (had.e) return; for (key = "", p = 1, z = 0; z < R.length; z++) { v = R[z].g[i][0]; if (isE(v)) { had.e = v; break; } if (Q[z].by) key += met(v) + "\u0001"; else if (typeof v === "number") p *= v; else if (Q[z].strict) { v = fNum(v); if (isE(v)) { had.e = v; break; } p *= v; } else p = 0; }
          if (!had.e) had.m.set(key, (had.m.get(key) || 0) + p);
        });
      }
      if (had.e) return had.e; var keys = [""];
      K.forEach(function (v, z) {
        z = Q.filter(function (q) { return q.by; })[z]; z = alsoDay(R[Q.indexOf(z)], v, z); var like = v === null ? ["", "n0", "s", "bfalse", "tfalse"] : v === 0 || v === "" || v === false ? [met(v), ""] : [met(v)]; if (isT(v)) like.push("b" + v.on, "s" + v.w.toLowerCase()); if (isT(v) && !v.on) like.push(""); if (typeof v === "boolean") like.push("t" + v); if (typeof v === "string" && isTF(v)) like.push("t" + v.toLowerCase()); like = like.concat(z);      // a typed tick is alike to a yes or a no and to its word
        keys = [].concat.apply([], keys.map(function (k) { return like.map(function (l) { return k + l + "\u0001"; }); })); });      // an empty cell is alike to nought, to no words and to no
      return by1n * keys.reduce(function (s, k) { return s + (had.m.get(k) || 0); }, 0);
    }
    // the other ways a line of cells writes the day looked for (step DY1), each as `met` keys it: gathered once by their number
    function alsoDay(rg, v, q) {
      var w = typeof v === "number" ? v : fWhen(v), L, o = { o: "=", a: q.x, b: q.by }, n1 = nameAt(q.by, v); if (w === null || n1) return [];
      if (!rg.dl) { rg.dl = { m: new Map() }; LOOKED += rg.g.length; } if (rg.dl.at !== rg.g.length) fWalk(rg.dl, rg.g.length, function (i) { var x = rg.g[i][0], k = typeof x !== "string" ? null : fWhen(x), l; if (k === null || (rg.tx && rg.tx(i, 0))) return; k = f15(k); x = x.toLowerCase(); l = rg.dl.m.get(k); if (!l) rg.dl.m.set(k, [x]); else if (l.indexOf(x) < 0) l.push(x); });
      L = (rg.dl.m.get(f15(w)) || []).filter(function (x) { return x !== String(v).toLowerCase() && fOpAt(o, x, v, false, n1) === true; }).map(met); return typeof v === "string" && fOpAt(o, w, v, false, n1) === true ? L.concat(met(w)) : L;
    }
    function met(v) { return isT(v) ? "t" + v.on : v === null ? "" : typeof v === "number" ? "n" + (f15(v) || 0) : typeof v === "boolean" ? "b" + v : "s" + v.toLowerCase(); }
    // what a part that takes a range is given: one cell, of this table or of another sheet, as a range of one cell (step FM1). A cell written as words (step TE3b) and a heading are words alone, no day
    function cells(y, v) {
      if (isR(v) || !(y.k === "ref" || (y.k === "far" && y.p && !y.p.b))) return v; var plain = y.k === "ref" && typeof v === "string" && wordy(rowOf(y), colOf(y));
      return { g: [[v]], cell: plain ? 0 : 1, tx: plain ? function () { return true; } : undefined, own: own && y.k === "ref" ? 1 : undefined };
    }
    var T = { call: function (f, L, want, W) { return call1(f, L.map(function (v, i) { return { k: "is", v: v, w: W ? W[i] : false }; }), want); }, pick: pick, days: daysOf, dayIn: dayIn, like: like, said: wayTo, many: many, cells: cells, name: nameAt, lines: lines, box: boxAt, at: function () { return [pr, pc]; }, sub: sub, prod: prod, real: real, farBox: function (x) { return farHere(x).B; }, held: held, die: die, raw: raw1, far: farRange, own: function () { return own; }, web: function (u) { link = u; }, seen: seen1, tabs: tabs, size: function () { return [n, m]; } };
    // what a function made of ranges and plain values alone answers is kept until a cell of a range changes
    function kept(x) {
      if (CLOCK[x.n] || !x.args.length) return ""; var key = x.n, wide = false, L = CELLWISE[x.n] ? parts(x) : x.args, i, a; if (!L) return "";
      for (i = 0; i < L.length; i++) {
        a = L[i]; if (typeof a === "string") { key += "|" + a; continue; } while (a.k === "neg" || a.k === "pct") { key += "|" + a.k; a = a.a; if (a.k !== "n") a = { k: "" }; }
        if (a.k === "rng") { var B = boxOf(a); if (!B) return ""; var r0 = B[0], r1 = B[1], c0 = B[2], c1 = B[3]; if (r1 >= n || c1 >= m) return ""; if ((r1 - r0 + 1) * (c1 - c0 + 1) >= WIDE) wide = true; key += "|" + r0 + "," + r1 + "," + c0 + "," + c1; }
        else if (a.k === "far") { wide = true; key += "|" + (a.p ? a.s + (a.w ? "~" + a.w : "") + farHere(a).c : farSay(a)); }
        else if (a.k === "n" || a.k === "b") key += "|" + a.k + a.v; else if (a.k === "s") key += "|s" + a.v.length + ":" + a.v; else if (a.k === "nil") key += "|"; else if (a.k === "arr") key += "|a" + JSON.stringify(a.g); else if (a.k === "fn" && a.n === "HSTACK" && (B = kept(a))) { wide = true; key += "|(" + B + ")"; } else return "";
      }
      return wide ? key : "";
    }
    // what a cell holds, asked of its kind (step FM2, the point F704): a typed day, month or hour is the figure every other function takes it for (COUNT counts it), so ISNUMBER says TRUE of it and ISTEXT FALSE. Words of
    // the form Text, a heading, a quarter (Q1 2026: its words, as in a workbook) and words written in the formula or made by it stay words. `y`: the tree the value came from
    function kindOf1(t) { var d = fWhen(t); return d === null || isQ(t) ? null : d; }
    function told(y, v) {
      var from = y && y.k === "nm" ? nameOf1(y.n) || y : y, d; if (typeof v === "string") { if (!from || !(from.k === "ref" || from.k === "far" || from.k === "one" || (from.k === "fn" && HANDS[from.n] === 1)) || (d = kindOf1(v)) === null) return v; return nameAt(y, v, v, 0, 0) ? v : d; }
      if (!isR(v) || (from && from.k !== "rng" && from.k !== "far" && !v.pl)) return v; if (v.td) return v.td; var any = false, g = (v.core || v.g).map(function (row, i) { return row.map(function (x, j) { var z = typeof x === "string" ? kindOf1(x) : null; if (z === null || (v.tx && v.tx(i, j))) return x; any = true; return z; }); });
      return (v.td = !any ? v : v.core ? fWider({ g: g }, v.high, v.wide) : { g: g });
    }
    function ev(x) { evs++; try { return ev1(x); } finally { evs--; } }
    function ev1(x) {
      var k = x.k, a, b;
      if (k === "n" || k === "s" || k === "b" || k === "is") return x.v; if (k === "nil") return null; if (k === "err") return fE(x.v, x.q || null, x.why); if (k === "x") return fE("#REF!"); if (k === "arr") return { g: x.g }; if (k === "one") return mine1(x.a);
      if (k === "nm" || k === "span") return ev(real(x)); if (k === "eta") return lam1(x); if (k === "call") return callOf(x);
      if (x.hash) return ev(whole1(x));
      if (k === "ref") { if (x.loose && (x.r >= n || x.c >= m)) { if (x.c < m) note1(x.r * m + x.c); return null; } return at(rowOf(x), colOf(x)); }
      if (k === "rng") return range(x); if (k === "far") { a = farRange(x); return x.p && !x.p.b && isR(a) ? a.g[0][0] : a; }      // one cell of another source is its value
      if (k === "neg" || k === "pct") { a = fLone(ev(x.a)); if (isR(a)) return fEach1([a], function (L) { var v = fNum(L[0]); return isE(v) ? v : k === "neg" ? -v : v / 100; }); a = fNum(a); return isE(a) ? a : k === "neg" ? -a : a / 100; }
      if (k === "op") {      // several cells on either side: worked out cell by cell (step FN2)
        a = fLone(ev(x.a)); if (isE(a) && (x.wide === undefined ? (x.wide = fTimes(fSize(x.b, fRough)) > 1) : x.wide) === false) return a; b = fLone(ev(x.b)); return isR(a) || isR(b) ? opDays(x, a, b, fEach1([a, b], function (L, i, j) { return opAt(x, [a, b], L, i, j); })) : opAt(x, [a, b], [a, b], 0, 0);
      }
      if (k === "fn") {
        var F = Object.prototype.hasOwnProperty.call(FNS, x.n) ? FNS[x.n] : null; if (!F) return fE("#NAME?");
        if (x.n === "LAMBDA" && x.args.length) return lam1(x); if (x.args.length < F[0]) return fE("#ERROR!", ["few", x.n, F[0]]); if (x.args.length > F[1]) return fE("#ERROR!", ["many", x.n, F[1]]);
        if (REFS[x.n]) return ev(real(x)); if (x.n === "LET") return let1(x); var x00 = x; x = realArgs(x);
        var sum = running(x); if (sum !== null) return sum;
        var key = kept(x), had, out, ways = null, two = x.n === "SUBTOTAL" ? pairAt() : null; if (key && ASWAS) key = "b" + key; if (key && two) key = "/" + two + "/" + key; had = key ? agg.get(key) : null;
        // (who read it is noted by its own ends: a whole column and the rows it stands for today share one answer, not who is told of a new row)
        if (had) { rangesOf(x, "rng").forEach(function (y) { noteB(boxOf(y)); }); if (had.far) rangesOf(x, "far").forEach(farNote); if (EYED[x.n]) eye(); if (had.ways) had.ways.forEach(function (q) { LW.set(q[0], q[1]); }); return had.v; }
        try { if (F[3] === "lazy") out = F[2](x.args, ev, T, x00);
        else {
          var A = x.args.map(ev), up = null; if (KINDOF[x.n]) A[0] = told(x.args[0], A[0]);
          var run1 = function (A) {
            var z, bad = null; if (F[3] !== "raw" && F[3] !== "is") { for (z = 0; z < A.length && !bad; z++) { if (isE(A[z])) { bad = A[z]; break; } if (!isR(A[z]) || fSingle(x.n, F)) { A[z] = fOne(A[z]); if (isE(A[z])) bad = A[z]; } } }
            return bad || F[2](A, ev, T, x00);
          };
          x.args.forEach(function (y, i) { if (fTakes(x.n, i)) A[i] = cells(y, A[i]); else if (!ASWAS && isR(A[i]) && fLifts(x.n, i, F)) { A[i] = fLone(A[i]); if (isR(A[i])) (up = up || []).push(i); } });
          if (FILLED[x.n]) x.args.forEach(function (y, i) { var q = A[i], w; if (isR(q) && !q.wd && !q.pl && (y.k === "op" || y.k === "fn" || y.k === "nm" || y.k === "call") && (w = like(y))) q.wd = function () { return w; }; });      // days worked out (B2:B9+1) stay days in what a function makes of them
          if (KEEPDAY[x.n]) x00.args.forEach(function (y, i) { if (!y.hash && (y.k !== "fn" || FAMILY[y.n])) return; var w = isR(A[i]) && dayIn(A[i]); if (w) (ways = ways || []).push([y, w]); else LW.delete(y); }); if (ways) ways.forEach(function (q) { LW.set(q[0], q[1]); });
          out = up ? fEachOf(up.map(function (i) { return A[i]; }), function (L) { var B = A.slice(); up.forEach(function (i, z) { B[i] = L[z]; }); return fTop(run1(B)); }) : run1(A);      // several cells where one value belongs: an answer for each (step FN2)
        } } catch (e) { if (!e || !e.over) throw e; out = fE("#NUM!", null, OVER); }      // more cells than can be gone through (`fWider`): an answer IFERROR meets as any error
        if (key && agg.size < HOLD) agg.set(key, { v: out, b: rangesOf(x, "rng").map(boxOf).concat(two ? two.map(function (c) { return [0, n - 1, c, c]; }) : []), far: rangesOf(x, "far").length > 0, eye: EYED[x.n] === 1, ways: ways });
        return out;
      }
      return fE("#ERROR!");
    }
    // "@A2:A9": of several cells the one of the formula's own row or column (step FN2; what an older formula of a file means by a range where one value belongs)
    function mine1(x) {
      x = real(x); var B = x.k === "rng" ? boxOf(x) : null, F1 = x.k === "far" && x.p && x.p.b ? farHere(x).B : null, v, r, c, b = B || F1; if (x.k === "rng" && !B) return fE("#REF!"); if (!b) { v = ev(x); return fTop(v); }
      r = b[0] === b[1] ? b[0] : pr; c = b[2] === b[3] ? b[2] : pc; if (r < b[0] || r > b[1] || c < b[2] || c > b[3]) return fE("#VALUE!", ["mine"]); if (B) return at(r, c); v = farRange(x); return isR(v) ? (v.g[r - b[0]] || [])[c - b[2]] || null : v;
    }
    function ask(r, c) {
      farNow(); if (!(r >= 0 && r < n && c >= 0 && c < m)) return null;
      var cell = get(r, c); if (typeof cell === "string" || typeof cell.fm !== "string" || cell.ff) return null;
      var i = r * m + c, x = val.get(i); for (var t1 = 0; !x && t1 < 9; t1++) { cur = -1; deep = 0; evs = 0; dr = dc = 0; need(r, c); if (owed.length) after(); x = val.get(i); }
      if (!x) return { v: fE("#CYCLE!"), t: "#CYCLE!" }; if (x.t === null && x.box) x.t = wordsOf(x.k, r, c, x.v); if (x.t === null) x.t = x.w && typeof x.v === "number" ? fDayWords(x.v, x.w) : fWords(x.v, cell);
      return isT(x.v) ? Object.assign({}, x, { v: x.v.w }) : x;      // outside the formulas a typed tick is its word, as the cell it was typed in
    }
    // what an answer shows in a cell it lies over (step FN2): { v, t, at: [the row, the column of its formula] }, null where none does
    function over1(r, c) {
      farNow(); if (!(r >= 0 && r < n && c >= 0 && c < m) || !may().n) return null; var q = get(r, c), k, v, x, t1; if (typeof q === "string" ? q : q.t || typeof q.fm === "string") return null;
      for (t1 = 0; t1 < 9; t1++) { cur = -1; deep = 0; evs = 0; dr = dc = 0; k = whole(function () { return liesOver(r, c); }); if (!owed.length) break; after(); } if (!k) return null;
      v = pieceOf(k, r, c); x = val.get(k.i); t1 = { v: isT(v) ? v.w : v, t: wordsOf(k, r, c, v), at: [k.r, k.c] }; if (x.aw) t1.aw = x.aw; return t1;
    }
    // every answer that lies over other cells, worked out: [[its first row and column, how many rows, how many columns]]; `near` [r0, r1]: only those that may reach those rows, `cols` [c0, c1] those columns
    function lying(near, cols) {
      farNow(); if (!may().n) return []; var out = []; may().by.forEach(function (e, c) {
        if (cols && (c > cols[1] || c + e.w <= cols[0])) return;
        var lo = 0, hi = near ? e.l.length : 0, mid, k, x; while (lo < hi) { mid = (lo + hi) >> 1; if (e.l[mid].r + e.h <= near[0]) lo = mid + 1; else hi = mid; }
        for (; lo < e.l.length && (!near || e.l[lo].r <= near[1]); lo++) { k = e.l[lo]; if (near && k.r + k.h <= near[0]) continue; x = val.get(k.i) || (ask(k.r, k.c), val.get(k.i)); if (x && x.box) out.push([k.r, k.c, x.box[0], x.box[1]]); }
      }); return out;
    }
    // the cells that changed: every result that read one of them is forgotten, then what read those; past a fixed amount of
    // looking everything is forgotten (each is worked out again when it is next asked)
    function touch(boxes) {
      var todo = (boxes || []).map(function (b) { return [b.r0, b.r1, b.c0, b.c1]; }), gone = 0, work = 0, D = dice; if (D.length && todo.length) { dice = []; for (var y = 0; y < D.length; y += 2) { var z = val.get(D[y]), zr = Math.floor(D[y] / m); if (z && z.id === D[y + 1]) todo.push([zr, zr, D[y] - zr * m, D[y] - zr * m]); } }      // (what is by chance is another figure after each change)
      function drop(i, id) { var x = val.get(i), f; if (!x || x.id !== id) return; val.delete(i); f = forget(i, x); if (f) todo.push(f); var r = Math.floor(i / m), c = i - r * m; gone += lost(c); todo.push([r, r, c, c]); }
      function over(L, b) { for (var k = 0; k < L.length; k++) if (L[k][0] <= b[1] && L[k][1] >= b[0] && L[k][2] <= b[3] && L[k][3] >= b[2]) return true; return false; }
      function out(i, c) { var x = val.get(i), f; if (!x) return; val.delete(i); gone += lost(c); f = forget(i, x); if (f) todo.push(f); }
      todo.slice().forEach(function (b) {                               // a changed cell's own result goes first; a formula there that may fill cells is told to whoever reads one of them
        may().by.forEach(function (e, c) { if (c < b[2] || c > b[3]) return; var lo = 0, hi = e.l.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (e.l[mid].r < b[0]) lo = mid + 1; else hi = mid; } for (; lo < e.l.length && e.l[lo].r <= b[1]; lo++) { work++; todo.push(reachOf(e.l[lo])); } });
        if ((b[1] - b[0] + 1) * (b[3] - b[2] + 1) <= val.size) { for (var r = b[0]; r <= b[1]; r++) for (var c = b[2]; c <= b[3]; c++) out(r * m + c, c); }
        else { var mine = []; val.forEach(function (x, i) { var r1 = Math.floor(i / m), c1 = i - r1 * m; if (r1 >= b[0] && r1 <= b[1] && c1 >= b[2] && c1 <= b[3]) mine.push(i); }); mine.forEach(function (i) { out(i, i % m); }); }
      });
      while (todo.length) {
        var b = todo.pop(), c, k, L, w;
        if (work > 4000000) { gone += val.size; wipe(); return gone; }
        if (by1.size) {
          if ((b[1] - b[0] + 1) * (b[3] - b[2] + 1) <= by1.size) { for (var r = b[0]; r <= b[1]; r++) for (c = b[2]; c <= b[3]; c++) { L = by1.get(r * m + c); work++; if (L) { by1.delete(r * m + c); for (k = 0; k < L.length; k += 2) drop(L[k], L[k + 1]); } } }
          else { var hit = []; by1.forEach(function (L1, i) { var r1 = Math.floor(i / m), c1 = i - r1 * m; if (r1 >= b[0] && r1 <= b[1] && c1 >= b[2] && c1 <= b[3]) hit.push(i); }); work += by1.size; hit.forEach(function (i) { var L1 = by1.get(i); by1.delete(i); for (var q = 0; q < L1.length; q += 2) drop(L1[q], L1[q + 1]); }); }
        }
        for (c = b[2]; c <= b[3]; c++) {
          L = byR[c]; if (!L || !L.length) continue; w = 0; work += L.length / 4;
          for (k = 0; k < L.length; k += 4) {
            var x = val.get(L[k + 2]); if (!x || x.id !== L[k + 3]) continue;      // a reader forgotten since: its note goes
            if (L[k] <= b[1] && L[k + 1] >= b[0]) { drop(L[k + 2], L[k + 3]); continue; }
            L[w] = L[k]; L[w + 1] = L[k + 1]; L[w + 2] = L[k + 2]; L[w + 3] = L[k + 3]; w += 4;
          }
          L.length = w;
        }
        if (rg.size) rg.forEach(function (e, key) { if (over(e.b, b)) rg.delete(key); });
        if (agg.size) agg.forEach(function (e, key) { if (over(e.b, b)) agg.delete(key); });
        run.forEach(function (q) { if (q.c < b[2] || q.c > b[3] || b[1] < q.r0) return; var k = Math.max(0, b[0] - q.r0); if (q.v.length > k) q.v.length = k; if (q.bad >= k) q.bad = -1; });
        work += rg.size + agg.size + run.size;
      }
      return gone;
    }
    // the rows that show are others (a filter, rows hidden or shown): every SUBTOTAL is worked out anew when it is next asked (step FN1)
    function looked() { var L = eyes, b = [], i, x, r; eyes = []; agg.forEach(function (e, key) { if (e.eye) agg.delete(key); }); for (i = 0; i < L.length; i += 2) { x = val.get(L[i]); r = Math.floor(L[i] / m); if (x && x.id === L[i + 1]) b.push({ r0: r, r1: r, c0: L[i] - r * m, c1: L[i] - r * m }); } if (b.length > 500) wipe(); else if (b.length) touch(b); }
    // work that may meet a chain too deep for one go: the chain is worked out from its far end, then asked again
    function whole(fn) { for (;;) { try { return fn(); } catch (e) { if (!e || !e.deep) throw e; deep = 0; evs = 0; need(e.deep[0], e.deep[1]); } } }
    var LONE1 = false;
    // what a formula would answer in a cell, before it is put there (step FS1): worked out where it would stand, nothing laid on the table and
    // nothing noted, so all that is kept stays and is used
    // (step FN2) one that answers several cells says how many (`box`), its words (`rows`: the first of them) and what is in its way (`no`: the error that says it)
    function loneWay(v) { return isR(v) && v.wd && !v.core && fHigh1(v) === 1 && fWide1(v) === 1 && typeof v.g[0][0] === "number" ? v.wd(0, 0) || false : false; }      // several cells that are one: like which its day is written
    function tried(x) { var v = ev(x); LONE1 = loneWay(v); return x.k === "fn" && (x.n === "ROW" || x.n === "COLUMN") ? fTop(v) : fLone(v); }
    function afresh(text, r, c, nf) {      // over a formula that fills cells now: asked of the table as it would stand, so that what the old one fills is no part of it
      var S1 = Object.assign({}, S0, { at: function (a, b) { return a === r && b === c ? { t: "", fm: text, nf: nf || undefined, fa: 1 } : S0.at(a, b); }, fills: function () { return (S0.fills ? S0.fills() : []).filter(function (p) { return p[0] !== r || p[1] !== c; }).concat(fmWide(text) ? [[r, c]] : []); }, taken: null }), K = fmLive(S1), x = K.at(r, c), out, q, j;
      if (!x) return { aw: "", v: "", t: "" }; out = { aw: x.aw || "", v: x.v, t: x.t }; if (isE(x.v) && x.v.q && x.v.e === "#SPILL!") out.no = x.v; if (x.box) { out.box = x.box; out.rows = []; for (q = 0; q < Math.min(x.box[0], TRIED); q++) { out.rows.push([]); for (j = 0; j < Math.min(x.box[1], 50); j++) out.rows[q].push(q || j ? K.over(r + q, c + j).t : x.t); } } return out;
    }
    function trial(text, r, c, nf) {
      farNow(); if (may().n && CD.of.get(r * m + c)) return afresh(text, r, c, nf); var i = r * m + c, was = val.get(i), v, cell = { t: "", fm: text, nf: nf || undefined, fa: 1 }, real = get, own = false, aw = "", w = false, ar = null, no, x0; cur = -1; deep = 0; evs = 0; dr = dc = 0; pr = r; pc = c; rolls = 0; stay = false;
      val.delete(i); st.set(i, ++stamp); get = function (a, b) { if (a !== r || b !== c) return real(a, b); own = true; return cell; };      // read by itself or through another: it points back at itself, and what was worked out so is forgotten again
      try { v = whole(function () { var x = tried(fmTree(text)); if (isR(x)) { ar = x; x = null; } if ((days && typeof x === "number") || ar) w = (!ar && LONE1) || like(fmTree(text)); return x; }); } catch (e) { if (e && e.over) v = fE("#NUM!", null, OVER); else if (e && e.turns) v = fE("#NUM!", ["turns"]); else if (e instanceof Error) v = fBroke(e); else { if (!e || !e.away) throw e; v = "\u2026"; aw = e.away; } } finally { get = real; st.delete(i); if (was) val.set(i, was); if (own) touch([{ r0: r, r1: r, c0: c, c1: c }]); }
      if (due && !aw) { v = "\u2026"; aw = "rules"; ar = null; }
      if (ar) {
        x0 = { r: r, c: c, i: i, h: Infinity, w: Infinity }; val.set(i, { k: x0, ar: ar, w: w }); st.delete(i); settle(r, Math.min(n, r + fHigh1(ar)) - 1, c, Math.min(m, c + fWide1(ar)) - 1, x0); no = wayOf(x0, fHigh1(ar), fWide1(ar)); no = no ? sized(fE("#SPILL!", no), fHigh1(ar), fWide1(ar)) : null;
        own = { aw: "", v: pieceOf(x0, r, c), box: [fHigh1(ar), fWide1(ar)], rows: ar.g.slice(0, TRIED).map(function (l, a) { return l.slice(0, 50).map(function (y, b) { return wordsOf(x0, r + a, c + b, pieceOf(x0, r + a, c + b)); }); }) }; own.t = own.rows[0][0]; if (no) own.no = no; if (was) val.set(i, was); else val.delete(i); if (isT(own.v)) own.v = own.v.w; owed = []; OW.clear(); return own;
      }
      if (v === null) v = 0; else if (typeof v === "number" && (!isFinite(v) || Math.abs(v) > 1e15)) v = fE("#NUM!", null, isFinite(v) ? BIG : "");
      return { aw: aw, v: isT(v) ? v.w : v, t: w && typeof v === "number" ? fDayWords(v, w) : fWords(v, cell) };
    }
    // how many rows' value in one column stands in another, before a look-up is put (step FS1): `more(most)` reads so many rows, true when done
    function found(key, look) {
      var r = key.r0, yes = 0, V = null, end = function (r) { return { r: r, c: look.c, ar: true, ac: true }; };
      return { more: function (most) {
        farNow(); cur = -1; deep = 0; evs = 0; dr = dc = 0;
        if (!V) V = whole(function () { return look.far ? farRange(look.far) : range({ a: end(look.r0), b: end(look.r1) }); }); if (isE(V)) { r = key.r1 + 1; return true; }      // the column as the look-up itself will read it, kept for it
        for (; r <= key.r1 && most > 0; r++, most--) if (fPlace(V, need(r, key.c)) >= 0) yes++;
        return r > key.r1;
      }, sum: function () { return { yes: yes, no: r - key.r0 - yes }; } };
    }
    open(src);
    // (`src`: where a heading row or a total row came or went, what names a whole column is another: who read either is forgotten)
    // the values of an area as a formula reads them (step WB1b: what another source's formula is answered with), a cell past the sheet's end empty
    function read(r0, r1, c0, c1) {
      farNow(); cur = -1; deep = 0; evs = 0; dr = dc = 0; var g = [], i, j, row, t1;
      for (t1 = 0; t1 < 9; t1++) { g = []; for (i = r0; i <= r1; i++) { row = []; for (j = c0; j <= c1; j++) row.push(i < n && j < m ? need(i, j) : null); g.push(row); } if (!owed.length) break; after(); } return g;
    }
    // the sheets a formula reads by words of its own (INDIRECT, step FN3), which its text does not name: [{ c: the column it stands in, to: the source's id }]
    function named() { var out = []; FR.forEach(function (e) { if (!e.dyn) return; for (var i = 0; i < e.l.length; i += 2) { var x = val.get(e.l[i]), c = e.l[i] % m; if (x && x.id === e.l[i + 1] && !out.some(function (y) { return y.c === c && y.to === e.x.s; })) out.push({ c: c, to: e.x.s }); } }); return out; }
    return { at: ask, over: over1, lying: lying, mark: function () { farNow(); return marks; }, read: read, named: named, found: found, trial: trial, touch: touch, size: function () { return val.size; }, turn: function (c) { farNow(); return era + ":" + (turns[c] || 0); },
      src: function (s) { turned++; var same = s.m === m, was = S0, e = ends; open(s); if (!same) wipe(); else if (e[0] !== ends[0] || e[1] !== ends[1]) { touch([{ r0: 0, r1: 0, c0: 0, c1: m - 1 }, { r0: n - 1, r1: END, c0: 0, c1: m - 1 }]); looked(); } else if (eyes.length && !(s.alike && s.alike(was))) looked(); return same; } };
  }
  // two whole numbers stirred into one (for `die`): every bit of both counts in it
  function fStir(a, b) { var h = Math.imul(a ^ Math.imul(b + 0x3c6ef372, 0x2545f491), 0x5bd1e995); h ^= h >>> 13; h = Math.imul(h, 0x1b873593); return (h ^ (h >>> 16)) >>> 0; }
  // a table's own number for what is by chance: made of what stands in its cells, never of what its formulas answer, so the same table gives the same figures wherever it is drawn
  function fmDice(R) { var h = R.length; R.forEach(function (row) { row.forEach(function (c) { var t = c && typeof c.fm === "string" && !c.ff ? c.fm : String((c && c.t) || ""); h = fStir(h, t.length); for (var i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0; }); }); return h >>> 0; }
  // the rows between a table's heading row and its total row, by the one rule of a table's body
  function bodyIn(q) { var C = G.PORTAL.cells, R = q.rows || []; return C && C.rules && C.rules.tbody ? C.rules.tbody({ rows: R, head: q.head || q.fr, total: q.total }) : [0, R.length]; }
  function tcalc(q) {
    var R = Array.isArray(q.rows) ? q.rows : [], B = bodyIn(q), seed = null, H, hid, shown, wide = [], M = []; R.forEach(function (row, r) { row.forEach(function (c, j) { if (!c) return; if (mayFill(c)) wide.push([r, j]); if (c.rs > 1 || c.cs > 1) M.push([r, j, c.rs || 1, c.cs || 1]); }); });
    var go = function (left) { var K = fmLive({ fills: function () { return wide; }, merged: function () { return M; }, body: function () { return B; }, n: R.length, m: R.length ? R[0].length : 0, days: q.days, own: q.own, tg: q.tg, left: left, dice: function () { return seed === null ? seed = fmDice(R) : seed; }, at: function (r, c) { return R[r][c]; } });
      return R.map(function (row, r) { return row.map(function (cell, c) { var x = K.at(r, c) || (wide.length ? K.over(r, c) : null), y; if (!x) return null; y = { v: x.v, t: x.t }; if (x.aw) y.aw = x.aw; else if (x.web) y.web = x.web; if (x.box) y.box = x.box; if (x.at) y.of = x.at; if (q.days && x.w && !x.box && !x.at && typeof x.v === "number") y.day = x.w; return y; }); });
    };
    // a table's SUBTOTAL (step FN1) asks the one rule of what shows, on its results with no row filtered yet, and is then worked out on the rows that do
    if (!((q.hr && q.hr.length) || (q.fr && q.fl && q.fl.length)) || !R.some(function (row) { return row.some(function (c) { return typeof c.fm === "string" && !c.ff && TOTALS.test(c.fm); }); })) return go();
    H = from(); hid = H.thid(q).r; shown = H.tshow(Object.assign(tdone(q, go(function (r) { return hid[r] ? 2 : 0; })), { hr: undefined })).rows; return go(function (r) { return !shown[r] ? 1 : hid[r] ? 2 : 0; });
  }
  function tres(q) {
    return fmHas(q) ? tdone(q, tcalc(q)) : q;
  }
  function tdone(q, G) {                                               // the table with those results as its cells' words
    var out = {}; Object.keys(q).forEach(function (k) { out[k] = q[k]; });
    out.rows = q.rows.map(function (row, r) { return row.map(function (cell, c) {
      var x = G[r][c]; if (!x) return cell;
      var y = {}; Object.keys(cell).forEach(function (k) { if (k !== "fm" && k !== "runs") y[k] = cell[k]; }); y.t = x.t; y.calc = 1; if (x.of) y.of = x.of; if (x.box) y.box = x.box; delete y.ol; if (x.aw) y.aw = x.aw; if (x.web) y.web = x.web; if (isE(x.v)) { y.err = x.v.e; if (x.v.q) y.q = x.v.q; if (x.v.why) y.why = x.v.why; }
      if (q.total && r === q.rows.length - 1 && r > 1) { var h = PORTAL.cells.rules.footOf(cell.fm, c, q.head ? 1 : 0, r - 1); if (h) y.fh = h; } return y;      // a total typed as a formula: its column's own sum or average (step R-Total-2)
    }); });
    return out;
  }
  // (step FN2) an answer that cannot lie says why wherever the table is only read (the show, a print, a file): the sign alone would leave the reader guessing. `t` puts the words into the reader's language
  function spilt(q, t) { var a = q && q[0] !== "room" && q[0] !== "foot" && q[0] !== "none" ? colAZ(q[2]) + (q[1] + 1) : ""; return !q ? "" : a ? a + " " + t("is in the way") : q[0] === "none" ? "" : q[1] ? q[1] + " " + t(q[1] === 1 ? "row is missing" : "rows are missing") : q[2] + " " + t(q[2] === 1 ? "column is missing" : "columns are missing"); }
  function tput(q) {
    if (!fmHas(q)) return false; var G = tcalc(q), any = false;
    q.rows.forEach(function (row, r) { row.forEach(function (cell, c) { var x = G[r][c], ol; if (!x || x.aw || x.of) return;      // (a cell an answer lies over holds nothing of its own: the answer's words are kept with its formula, `ol`, step FN2)
      if (x.box) { ol = G.slice(r, r + x.box[0]).map(function (l) { return l.slice(c, c + x.box[1]).map(function (y) { return y ? y.t : ""; }); }); if (JSON.stringify(ol) !== JSON.stringify(cell.ol)) { cell.ol = ol; any = true; } } else if (cell.ol) { delete cell.ol; any = true; }
      if (cell.runs) { delete cell.runs; any = true; } if (cell.t !== x.t) { cell.t = x.t; any = true; } }); });
    return any;
  }
  // a formula's text with each of its own table's references said anew: `one(ref, own)` and `two(a, b)` answer the reference's new
  // words (null: as it stands); a reference to another sheet is left as it is
  function fmSay(text, one, two, far) {      // `far` (step WB1b): a cell of another sheet is said anew too, by `far(term)` where the term is the app's own, as any reference where the file's words name the sheet
    var T = fmLex(text); if (!T) return text;
    var out = "", last = 0, i = 0;
    while (i < T.length) {
      var t = T[i]; if (far && t.k === "far" && t.p) { var fs = far(t); if (typeof fs === "string") { out += text.slice(last, t.a) + fs; last = t.b; } i++; continue; }
      if (t.k !== "ref" || (!far && i > 0 && T[i - 1].k === "op" && T[i - 1].v === "!")) { i++; continue; }
      var rng = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref", end = rng ? T[i + 2] : t, say = rng ? two(t, end, T, i) : one(t);
      if (typeof say === "string") { out += text.slice(last, t.a) + say; last = end.b; var k = i + (rng ? 3 : 1); if (say === "#REF!" && T[k] && T[k].k === "op" && T[k].v === "#") { last = T[k].b; i++; } }      // (step FN2) D2# of a cell taken out is #REF! alone
      i += rng ? 3 : 1;
    }
    return (out + text.slice(last)).slice(0, LIMITS.fm);
  }
  // a formula copied `dr` rows down and `dc` columns across (the fill handle): its references move with it, but a row or a column
  // held by a `$`
  function fmShift(text, dr, dc) {
    var mv = function (t) { var r = t.ar ? t.r : t.r + dr, c = t.ac ? t.c : t.c + dc; return r < 0 || c < 0 ? null : { r: r, c: c, ar: t.ar, ac: t.ac, all: t.all }; };
    return fmSay(text, function (t) { var x = mv(t); return x ? refSay(x) : "#REF!"; }, function (a, b) { var x = mv(a), y = mv(b); return x && y ? refSay(x) + ":" + refSay(y) : "#REF!"; },
      function (t) { var x = mv(t.p.a), y = t.p.b ? mv(t.p.b) : null; return x && (y || !t.p.b) ? farSay({ s: t.s, w: t.w, p: { a: x, b: y } }) : "#REF!"; });      // a cell of another sheet goes with the formula as any other
  }
  // a formula laid turned, rows as columns (step XH1): it stood in [sr, sc] and goes to [tr, tc]; a reference so many rows down is so many columns across there, and the other way
  // round; one held by both its `$` stays
  // `box`: the cells copied, in the same sheet: what a formula reads among them is read where it now stands, what it reads beside them stays that very cell, so its answer is the one it gave
  function fmTurned(text, sr, sc, tr, tc, box) {
    var among = function (t) { return !box || (!t.all && t.r >= box.r0 && t.r <= box.r1 && t.c >= box.c0 && t.c <= box.c1); };
    var mv = function (t) { if (t.ar && t.ac) return t; var r = tr + t.c - sc, c = tc + t.r - sr; if (t.all === "col") return r < 0 ? null : { r: r, c: t.r, ar: false, ac: true, all: "row" }; if (t.all) return c < 0 ? null : { r: t.c, c: c, ar: true, ac: false, all: "col" }; return r < 0 || c < 0 ? null : { r: r, c: c, ar: t.ac, ac: t.ar }; };
    return fmSay(text, function (t) { if (!among(t)) return null; var x = mv(t); return x ? refSay(x) : "#REF!"; }, function (a, b) { if (!among(a) || !among(b)) return null; var x = mv(a), y = mv(b); return x && y ? refSay(x) + ":" + refSay(y) : "#REF!"; });
  }
  // where whole columns (or rows) went, `to(first, last, col)` answering for their run: they follow their lines as a range's ends do, and are gone (#REF!) with the last of them
  function wholeTo(a, b, n0, m0, to) {
    var col = a.all === "col", x = col ? a.c : a.r, y = col ? b.c : b.r, S, end = function (t, i) { return refSay({ all: t.all, r: i, c: i, ar: t.ar, ac: t.ac }); }; if (Math.max(x, y) >= (col ? m0 : n0)) return null;
    S = to(Math.min(x, y), Math.max(x, y), col); return S ? end(a, S[0]) + ":" + end(b, S[1]) : "#REF!";
  }
  // the cells of a table as they stand, to say afterwards where each one went
  function fmSnap(q) { return (q.rows || []).map(function (r) { return r.slice(); }); }
  // rows put in right under row `r`: a range that ends there takes them in (a total row's sums as rows are added over it, step SV1); null: none does
  function fmGrown(text, r, by) {
    var say = fmSay(text, function () { return null; }, function (a, b) { var e = b.r >= a.r ? b : a; if (a.all || e.r !== r) return null; var z = refSay({ r: r + by, c: e.c, ar: e.ar, ac: e.ac }); return e === b ? refSay(a) + ":" + z : z + ":" + refSay(b); }); return say === text ? null : say;
  }
  // references follow their cells (as a spreadsheet's do) after rows or columns were put in, taken out or moved: `was` the cells as
  // they stood (`fmSnap`). A reference goes where its cell went (#REF! where it is gone); a range's two ends follow their cells, so it
  // takes in what is put in among them. After a sort (`sort`) only a reference to a cell of the formula's
  // own row goes with its row (never one whose row a $ holds); every other stays as it is written, as a spreadsheet's does. True when a formula's text changed
  function fmFollow(q, was, sort) {
    var R = q.rows || [], n = R.length, m = n ? R[0].length : 0, n0 = was.length, m0 = n0 ? was[0].length : 0, now = typeof Map === "function" ? new Map() : null, i, j, any = false;
    if (!now || !n0) return false;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) now.set(R[i][j], [i, j]);
    var most = function (list) { var cnt = {}, best = -1, bn = 0; list.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; if (cnt[v] > bn) { bn = cnt[v]; best = v; } }); return best; };
    var rm = [], cm = [], home = typeof Map === "function" ? new Map() : null;
    for (i = 0; i < n0; i++) { var hits = []; for (j = 0; j < m0; j++) { var p = now.get(was[i][j]); if (p) hits.push(p[0]); home.set(was[i][j], [i, j]); } rm.push(hits.length ? most(hits) : n === n0 ? i : -1); }
    for (j = 0; j < m0; j++) { var hit2 = []; for (i = 0; i < n0; i++) { var p2 = now.get(was[i][j]); if (p2) hit2.push(p2[1]); } cm.push(hit2.length ? most(hit2) : m === m0 ? j : -1); }
    if (n === n0 && m === m0 && rm.every(function (v, k) { return v === k; }) && cm.every(function (v, k) { return v === k; })) return false;
    // a run of rows (or columns) [a, b] as it now stands: its two ends follow their cells (an end that is gone gives way to the next
    // one inward that still stands), so a row put in or moved in among them is one of them, and one moved out is not
    var span = function (a, b, map) {
      var lo = a, hi = b, k, mn = Infinity, mx = -1, cnt = 0; while (lo <= b && map[lo] < 0) lo++; while (hi >= a && map[hi] < 0) hi--; if (lo > hi) return null;
      for (k = lo; k <= hi; k++) if (map[k] >= 0) { cnt++; mn = Math.min(mn, map[k]); mx = Math.max(mx, map[k]); }
      return mx - mn + 1 === cnt ? [mn, mx] : [Math.min(map[lo], map[hi]), Math.max(map[lo], map[hi])];      // still side by side, in whatever order: all of them
    };
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) {
      var cell = R[i][j]; if (typeof cell.fm !== "string") continue;
      var h = home.get(cell), ownR = h ? h[0] : -1;
      var text = sort ? (ownR >= 0 ? fmSorted(cell.fm, ownR, i, n0, m0) : cell.fm) : fmSay(cell.fm, function (t) {
        if (t.r >= n0 || t.c >= m0) return null;
        var r = rm[t.r], c = cm[t.c]; return r < 0 || c < 0 ? "#REF!" : refSay({ r: r, c: c, ar: t.ar, ac: t.ac });
      }, function (a, b) {
        if (a.all) return wholeTo(a, b, n0, m0, function (x, y, col) { return span(x, y, col ? cm : rm); });
        if (a.r >= n0 || a.c >= m0 || b.r >= n0 || b.c >= m0) return null;
        var rs = span(Math.min(a.r, b.r), Math.max(a.r, b.r), rm), cs = span(Math.min(a.c, b.c), Math.max(a.c, b.c), cm); if (!rs || !cs) return "#REF!";
        return refSay({ r: rs[0], c: cs[0], ar: a.ar, ac: a.ac }) + ":" + refSay({ r: rs[1], c: cs[1], ar: b.ar, ac: b.ac });
      });
      if (text !== cell.fm) { cell.fm = text; any = true; }
    }
    return any;
  }
  // a formula's text after a sort took its row r to row `to` (n0, m0 the table's size): the references to cells of its own row go with
  // it (never one whose row a $ holds), every other stays as it is written (asked by `follow`, and by a sheet: step TE1c)
  function fmSorted(text, r, to, n0, m0) {
    var mine = function (t) { return t.r === r && !t.ar && t.c < m0 && r < n0; }, say = function (t) { return refSay({ r: to, c: t.c, ar: t.ar, ac: t.ac }); };
    return r === to ? text : fmSay(text, function (t) { return mine(t) ? say(t) : null; }, function (a, b) { return mine(a) && mine(b) ? say(a) + ":" + say(b) : null; });
  }
  // a formula's text after rows or columns were put in, taken out or moved, said by where each line went (step DA4a3: a sheet of
  // 250,000 rows cannot ask each cell where it went, as `follow` does). `rows`, `cols`: null (as they were) or pieces in order,
  // [from, to, by]: the lines from..to, as numbered before, now stand `by` further on (null: gone); `n0`, `m0` the table as it was.
  // The same answers as `follow` gives for the same change: a reference goes where its cell went (#REF! where it is gone), a
  // range's two ends follow their cells and give way inward where one is gone
  // Many rows taken out at once (step TL1: Remove duplicates) are many pieces: the piece a line stands in is found by halves (`pieceAt`), and
  // where every line left keeps its order (`P.still`) a range is its first and its last line left, never a walk of the pieces (`stays`)
  function pieceAt(P, i) { var lo = 0, hi = P.length - 1, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (P[mid][1] < i) lo = mid + 1; else hi = mid; } return P[lo]; }
  function wentTo(P, i) { var p = P ? pieceAt(P, i) : null; return !p || i < p[0] || i > p[1] ? i : p[2] === null ? -1 : i + p[2]; }
  function stays(P, a, b) { var p = pieceAt(P, a), q = pieceAt(P, b), lo = p[2] === null ? p[1] + 1 : a, hi = q[2] === null ? q[0] - 1 : b; return lo > hi ? null : [wentTo(P, lo), wentTo(P, hi)]; }
  // `only` (step XH1): where the lines of a few columns (rows) alone moved, whether what is named lies in them; what does not stays as it is written
  function fmSlid(text, q, n0, m0) { return fmMoved(text, q.col ? null : q.P, q.col ? q.P : null, n0, m0, function (t) { var x = q.col ? t.r : t.c; return x >= q.x0 && x <= q.x1; }); }
  // ---- an order of columns to look at (step DY1, decision 10133): `cols` says where each stands now, and a formula names the very cells it named, in the order it named them, so its figure is the one it was. Columns that
  // stand in one run still are named as one (`LISTS`: also in another order, where that says nothing); taken apart they are side by side, HSTACK(B2:B4,D2:D4), one range still: never two parts of a function, since a
  // range is judged whole, whether it holds days or figures and in which unit. What takes cells for their place alone (OFFSET, AREAS, ROW) keeps the run round them. A column moved for good (Edit) is `fmMoved`'s, as a spreadsheet has it
  var LISTS = /^(SUM|AVERAGE|MIN|MAX|COUNT|COUNTA|MEDIAN|PRODUCT|STDEV(\.[SP]|P)?|VAR(\.[SP]|P)?|GEOMEAN|HARMEAN|SUMSQ|DEVSQ|AVEDEV|AND|OR|XOR|SUBTOTAL|AGGREGATE)$/, PLACED = /^(OFFSET|AREAS|ISREF|CELL|SHEET|SHEETS|ROW|COLUMN)$/;
  // `more(c)` (step FM2): the columns put in right behind column c that are the range's own too, by their places after it
  function fmLooked(text, cols, n0, m0, more) {
    return fmJoined(fmSay(text, function (t) { return t.r >= n0 ? null : refSay({ r: t.r, c: wentTo(cols, t.c), ar: t.ar, ac: t.ac }); }, function (a, b, T, i) {
      if (a.all === "row" || (!a.all && (a.r >= n0 || b.r >= n0))) return null; var lo = Math.min(a.c, b.c), hi = Math.max(a.c, b.c), L = [], c, k, d = 0, z = Math.max(m0, cols && cols.length ? cols[cols.length - 1][1] + 1 : 0), fn = "", one = false, op = function (x, l) { return !!x && x.k === "op" && l.indexOf(x.v) >= 0; };
      var add = function (k) { cnt++; if (L.length && L[L.length - 1][1] === k - 1) L[L.length - 1][1] = k; else L.push([k, k]); }, cnt = 0; for (c = lo; c <= hi; c++) { if (c >= z && hi > c && L.length) { cnt += hi - c + 1; if (L[L.length - 1][1] === c - 1) L[L.length - 1][1] = hi; else L.push([c, hi]); break; } add(wentTo(cols, c)); if (more) more(c, lo, hi).forEach(add); }
      var say = function (q) { return refSay({ all: a.all, r: a.r, c: q[0], ar: a.ar, ac: a.ac }) + ":" + refSay({ all: b.all, r: b.r, c: q[1], ar: b.ar, ac: b.ac }); }; if (L.length === 1) return say(L[0]);
      for (k = i - 1; k >= 0; k--) { if (op(T[k], [")"])) d++; else if (op(T[k], ["("]) && --d < 0) { fn = T[k - 1] && T[k - 1].k === "id" ? T[k - 1].v : ""; break; } } one = op(T[i - 1], ["(", ","]) && op(T[i + 3], [")", ","]);
      k = [Math.min.apply(null, L.map(function (q) { return q[0]; })), Math.max.apply(null, L.map(function (q) { return q[1]; }))]; return PLACED.test(fn) || (one && LISTS.test(fn) && k[1] - k[0] === cnt - 1) ? say(k) : "HSTACK(" + L.map(say).join(",") + ")";
    }));
  }
  // columns side by side that stand beside each other again are the one range they were named as (step FM2): HSTACK(B2:B4,C2:C4) reads B2:C4, a range typed while another order shows reads as it was typed
  function fmJoined(text) {
    if (text.indexOf("HSTACK(") < 0) return text; var one = "(?:(?:'(?:[^']|'')+'|" + NAME1 + ")!)?\\$?[A-Z]{1,3}(?:\\$?\\d+)?:\\$?[A-Z]{1,3}(?:\\$?\\d+)?", P = /^(.*!)?(\$?)([A-Z]+)(\$?\d*):(\$?)([A-Z]+)(\$?\d*)$/;
    return text.replace(new RegExp('"(?:[^"]|"")*"|HSTACK\\((' + one + "(?:," + one + ")+)\\)", "g"), function (m, l) {
      if (!l) return m; var out = []; l.match(new RegExp(one, "g")).forEach(function (x) { var q = P.exec(x), w = out[out.length - 1]; if (w && [1, 2, 4, 5, 7].every(function (i) { return w[i] === q[i]; }) && colNo(q[3]) === colNo(w[6]) + 1) { w[6] = q[6]; return; } out.push(q); });
      out = out.map(function (w) { return (w[1] || "") + w[2] + w[3] + w[4] + ":" + w[5] + w[6] + w[7]; }); return out.length > 1 ? "HSTACK(" + out.join(",") + ")" : out[0]; });
  }
  // whether a formula counts places (step FM2): the cells of a whole row, a column's number, an address, a range that ends in a function. Among columns that stand in another order it says another thing, so a file that holds
  // them as the page shows them carries its result
  var COUNTING = /^(OFFSET|INDIRECT|COLUMN|ADDRESS|CELL|FORMULATEXT)$/;
  function fmCounting(text) {
    var T = fmLex(text) || [], i, k, d, fn, end = function (t) { return !!t && (t.k === "id" || (t.k === "op" && t.v === ")")); };
    for (i = 0; i < T.length; i++) {
      if (T[i].k === "id" && COUNTING.test(String(T[i].v).toUpperCase())) return true; if (T[i].k === "op" && T[i].v === ":" && (end(T[i - 1]) || end(T[i + 1]))) return true; if (T[i].k !== "ref" || T[i].all !== "row") continue;
      for (k = i - 1, d = 0, fn = ""; k >= 0; k--) { if (T[k].k !== "op") continue; if (T[k].v === ")") d++; else if (T[k].v === "(" && --d < 0) { fn = T[k - 1] && T[k - 1].k === "id" ? String(T[k - 1].v).toUpperCase() : ""; break; } } if (!LISTS.test(fn)) return true;
    } return false;
  }
  function fmMoved(text, rows, cols, n0, m0, only) {
    var to = wentTo;
    var span = function (a, b, P) {
      if (!P) return [a, b]; if (P.still) return stays(P, a, b);
      var lo = a, hi = b, k, mn = Infinity, mx = -1, cnt = 0;
      for (k = 0; k < P.length; k++) if (P[k][2] === null && lo >= P[k][0] && lo <= P[k][1]) lo = P[k][1] + 1;
      for (k = P.length - 1; k >= 0; k--) if (P[k][2] === null && hi >= P[k][0] && hi <= P[k][1]) hi = P[k][0] - 1;
      if (lo > hi) return null;
      for (k = 0; k < P.length; k++) { var x = Math.max(lo, P[k][0]), y = Math.min(hi, P[k][1]); if (P[k][2] === null || x > y) continue; cnt += y - x + 1; mn = Math.min(mn, x + P[k][2]); mx = Math.max(mx, y + P[k][2]); }
      return mx - mn + 1 === cnt ? [mn, mx] : [Math.min(to(P, lo), to(P, hi)), Math.max(to(P, lo), to(P, hi))];
    };
    return fmSay(text, function (t) {
      if (t.r >= n0 || t.c >= m0 || (only && !only(t))) return null;
      var r = to(rows, t.r), c = to(cols, t.c); return r < 0 || c < 0 ? "#REF!" : refSay({ r: r, c: c, ar: t.ar, ac: t.ac });
    }, function (a, b) {
      if (a.all) return only ? null : wholeTo(a, b, n0, m0, function (x, y, col) { return span(x, y, col ? cols : rows); });      // a few cells of it alone moved: it is that column still
      if (a.r >= n0 || a.c >= m0 || b.r >= n0 || b.c >= m0 || (only && !(only(a) && only(b)))) return null;
      var rs = span(Math.min(a.r, b.r), Math.max(a.r, b.r), rows), cs = span(Math.min(a.c, b.c), Math.max(a.c, b.c), cols); if (!rs || !cs) return "#REF!";
      return refSay({ r: rs[0], c: cs[0], ar: a.ar, ac: a.ac }) + ":" + refSay({ r: rs[1], c: cs[1], ar: b.ar, ac: b.ac });
    });
  }
  // a formula's text after a range of cells was carried `dr` rows down and `dc` columns across (step TE2a: a range dragged by its frame, a
  // cut one pasted), as a spreadsheet program has it: what names a cell of it, or a range that lies whole in it, names it where it went;
  // what names a cell it was laid over is gone (#REF!); every other stays as it is written, a range it was only a part of too
  // (`n0`, `m0` the table's size: a whole column carried from its first row to its last is named where it went, step WC1; only some of its rows, and it is that column still)
  function fmCarried(text, b, dr, dc, n0, m0) {
    var over = { r0: b.r0 + dr, r1: b.r1 + dr, c0: b.c0 + dc, c1: b.c1 + dc }, is = function (t, x) { return t.r >= x.r0 && t.r <= x.r1 && t.c >= x.c0 && t.c <= x.c1; }, say = function (t) { return refSay({ r: t.r + dr, c: t.c + dc, ar: t.ar, ac: t.ac }); };
    var all = function (t, z) {
      var col = t.all === "col", d = col ? dc : dr, full = function (x) { return col ? x.r0 <= 0 && x.r1 >= n0 - 1 : x.c0 <= 0 && x.c1 >= m0 - 1; }, inn = function (x) { return full(x) && [t, z].every(function (e) { var i = col ? e.c : e.r; return i >= (col ? x.c0 : x.r0) && i <= (col ? x.c1 : x.r1); }); }, go = function (e) { return refSay({ all: e.all, r: e.r + d, c: e.c + d, ar: e.ar, ac: e.ac }); };
      return !(n0 > 0) ? null : inn(b) ? go(t) + ":" + go(z) : inn(over) ? "#REF!" : null;
    };
    return fmSay(text, function (t) { return is(t, b) ? say(t) : is(t, over) ? "#REF!" : null; }, function (t, z) { return t.all ? all(t, z) : is(t, b) && is(z, b) ? say(t) + ":" + say(z) : is(t, over) && is(z, over) && !is(t, b) && !is(z, b) ? "#REF!" : null; });
  }
  // whether the app works a formula out: it reads, every name in it is one of the set, and it points to no other sheet (one that is
  // not keeps the result a file saved, "from the file")
  function fmKnown(text) {
    if (typeof text !== "string" || !/^=./.test(text)) return false;
    var ok = true, walk = function (x) { if (!x || !ok) return; if (x.k === "x" || (x.k === "err" && (x.v === "#ERROR!" || x.v === "#NAME?")) || (x.k === "fn" && !Object.prototype.hasOwnProperty.call(FNS, x.n))) { ok = false; return; } walk(x.a && x.a.k ? x.a : null); walk(x.b && x.b.k ? x.b : null); walk(x.f && x.f.k ? x.f : null); (x.args || []).forEach(walk); };
    walk(fmTree(text)); return ok;
  }
  // ---- a formula as a spreadsheet file holds it, become the app's own (step MS1b; the owner, 23 December 2026: "if the file has formulas, our
  // engine should be able to handle that very well", "Keep them live"). A file writes a formula as the app does (the same names, A1, per
  // cents, TRUE and FALSE), so the rule is what differs: the mark a file puts before a newer function's name, and WHERE a reference stands
  // here. The table kept from a sheet leaves rows out (a title over it, a total under it) and may hold its columns in another order, so
  // every reference is said anew by the reader's own map and still means the cell it meant; where one cannot (a cell the table does not
  // hold, a range that is not one run of cells here) the formula keeps the file's figure. Never one that looks right and means another row.
  //   come(text, o) -> { fm: the formula from its "=" on, ff: 1 where the app does not work it out (its cell keeps the file's figure), why }
  //     o.row(r), o.col(c): where the sheet's row r and column c stand here, from 0 (-1: not in the table); rows keep the file's order
  //     o.days(c): whether column c here shows months where the file holds days (left out: none does)
  //     o.at: [the row and the column of the sheet the formula stands in, those it stands in here]: ROW and COLUMN are said anew by it (`fmHere`, step MN1); left out: the same.
  //     o.text(r, c): the words of a cell here (a form TEXT reads from one)
  //     o.names: set here, whether TEXT writes a month's or a day's name in it (2: a short one)
  //     o.name, o.table, o.sheet, o.run: the workbook round the sheet (`fmBeyond` below); without them every other sheet is kept
  //     why: "" | "part:NAME" a part of it the app does not take (one more, or a form, a unit it does not know) | "fn:NAME" a function the app does not know | "name:WORD" a name of the workbook | "sheet" another file, "sheet:Name" a sheet that is no tab here | "circle" |
  //          "cell" a cell the table does not hold, | "order" a range that is not one here: its rows or columns stand otherwise | "column" a whole column or row | "day" it reads the column of months | "read" it cannot be read
  // ---- What a file's formula says beyond its own sheet's cells (step WB1b, decisions 9945 to 9959; the owner, 24 December 2026: a workbook opens here as it is there, so a
  // cell of another sheet is that sheet's cell), made the app's own before the rule below reads it; text in, text out, or why the file's figure is kept.
  //   o.name(WORD)  -> what a name of the workbook stands for ("Rates!$B$2", "0.2"), null where it is none
  //   o.table(NAME) -> a table of the workbook ("": the one the formula stands in): { sheet: its sheet's name, r0, r1: its first and last row from 0, headings and totals with
  //                    them, c0: its first column, cols: [its columns' names], head, foot: how many rows of headings and of totals, filtered: the file's filter leaves rows of it out }, null where it is none
  //   o.sheet(name) -> null (no sheet of that name came in as a tab that stands as it does in its file) | { own: true } this very sheet | { circle: true } | { id: the tab's id, mark: its shape's }
  //   o.run(a, b)   -> the names of the sheets from a to b in the workbook's order, null where they are not two of its sheets
  // A name is read as what it stands for; a table's column (tblPeople[Salary], [@Salary], tblPeople[[#Totals],[Salary]]) as the cells it names; a cell or an area of another
  // sheet as that tab's ('#id'!B2), a run of sheets (Jan:Jun!B6) as one term a sheet. A sheet that is no tab here, another file, and a tab that reads this one already keep the file's figure.
  var SPEC = { "#all": 1, "#data": 1, "#headers": 1, "#totals": 1, "#this row": 1 };
  // what stands between a table's brackets from the one at `i` on: { items: [a column's name, a part (#Totals), ":" between two columns], row: this row alone (@), end: the place after it }; a ' before a letter means the letter itself
  function fmSpec(f, i) {
    var n = f.length, j = i + 1, d = 1, inner = "", items = [], row = false, cur = null, ch;
    for (; j < n && d; j++) { ch = f.charAt(j); if (ch === "'" && j + 1 < n) { inner += ch + f.charAt(++j); continue; } if (ch === "[") d++; else if (ch === "]" && !--d) break; inner += ch; }
    if (d) return null; var plain = function (t) { return t.replace(/'([\s\S])/g, "$1").trim(); };
    if (!/(^|[^'])\[/.test(inner)) { inner = inner.trim(); if (inner.charAt(0) === "@") { row = true; inner = inner.slice(1); } if (plain(inner)) items.push(plain(inner)); return { items: items, row: row, end: j + 1 }; }
    for (var k = 0; k < inner.length; k++) {
      ch = inner.charAt(k); if (cur !== null) { if (ch === "'" && k + 1 < inner.length) { cur += ch + inner.charAt(++k); continue; } if (ch === "]") { if (plain(cur)) items.push(plain(cur)); cur = null; } else cur += ch; continue; }
      if (ch === "[") cur = ""; else if (ch === "@") row = true; else if (ch === ":") items.push(":");
    }
    return { items: items, row: row, end: j + 1 };
  }
  function fmTables(f, o) {
    var mask = fmMask(f), out = "", last = 0, i = 0, why = "", n = mask.length;
    while (i < n && !why) {
      if (mask.charAt(i) === "'") { var q = mask.indexOf("'", i + 1); if (q < 0) break; i = q + 1; continue; }      // a sheet's name in quotes
      if (mask.charAt(i) !== "[") { i++; continue; }
      var a = i; while (a > 0 && /[A-Za-z0-9_.\\\u00C0-\uFFFF]/.test(mask.charAt(a - 1))) a--;
      var name = f.slice(a, i); if (/[!\]]/.test(mask.charAt(a - 1)) || (name && !/^[A-Za-z_\\\u00C0-\uFFFF]/.test(name))) { i++; continue; }      // "[1]Sheet1!A1", a cell of another file
      var sp = fmSpec(f, i); if (!sp) break; var j = sp.end - 1, items = sp.items, row = sp.row, at = o.at, t = o.table ? o.table(name.toUpperCase(), at) : null;
      if (!name && /^[A-Za-z0-9_'\u00C0-\uFFFF]/.test(f.charAt(sp.end))) { i = sp.end; continue; }      // "[1]Sheet1!A1" after a sign
      if (!t) { why = name ? "name:" + name.toUpperCase() : "read"; break; }      // a table the workbook does not name, or a cell that stands in none
      var part = {}, cols = [], rng = false, bad = false; items.forEach(function (x) { var lo = x.toLowerCase(); if (x === ":") rng = true; else if (SPEC[lo]) { if (lo === "#this row") row = true; else part[lo] = 1; } else { var k = t.cols.map(function (c) { return String(c).toLowerCase(); }).indexOf(lo); if (k < 0) bad = true; else cols.push(k); } });
      if (bad || cols.length > 2 || (cols.length === 2 && !rng)) { why = "name:" + (name || "TABLE").toUpperCase(); break; }
      var c0 = t.c0 + (cols.length ? Math.min.apply(null, cols) : 0), c1 = t.c0 + (cols.length ? Math.max.apply(null, cols) : t.cols.length - 1), d0 = t.r0 + t.head, d1 = t.r1 - t.foot, r0, r1;
      if (row) { if (!at || at[0] < d0 || at[0] > d1) { why = "cell"; break; } r0 = r1 = at[0]; }
      else if (part["#all"]) { r0 = t.r0; r1 = t.r1; } else if (part["#headers"] || part["#totals"]) { r0 = part["#headers"] ? t.r0 : part["#data"] ? d0 : d1 + 1; r1 = part["#totals"] ? t.r1 : part["#data"] ? d1 : d0 - 1; }
      else { r0 = d0; r1 = d1; }
      if (r1 < r0 || c1 < c0) { why = "cell"; break; }
      if (t.filtered && /(^|[^A-Za-z0-9_.])(SUBTOTAL|AGGREGATE)\s*\(/i.test(mask)) { why = "part:SUBTOTAL"; break; }      // which rows the file's filter leaves out is not known here: what counts the rows that show keeps the file's figure
      var own = o.sheet && t.sheet != null ? o.sheet(t.sheet) : { own: true }, pre = own && own.own ? "" : sheetSay(t.sheet) + "!", cell = function (c, r) { return "$" + colAZ(c) + (row ? "" : "$") + (r + 1); };
      out += f.slice(last, a) + pre + cell(c0, r0) + (r1 > r0 || c1 > c0 ? ":" + cell(c1, r1) : ""); last = i = j + 1;
    }
    return why ? { why: why } : { f: out + f.slice(last) };
  }
  function fmBeyond(f, o) {
    var why = "", i, mask, T0 = o.table && f.indexOf("[") >= 0 ? fmTables(f, o) : null; if (T0 && T0.why) return { why: T0.why, f: f }; if (T0) f = T0.f;
    // the workbook's names, as what they stand for (a name inside a name too, a few times over)
    for (i = 0; i < 4 && o.name; i++) {
      var any = false; mask = fmMask(f).replace(/'(?:[^']|'')*'/g, function (x) { return new Array(x.length + 1).join("'"); });
      f = f.replace(/[A-Za-z_\\][A-Za-z0-9_.\\]*/g, function (w, at) {
        if (mask.substr(at, w.length) !== w || /[A-Za-z0-9_.$!'\]\[]/.test(mask.charAt(at - 1)) || /^\s*[(!\[]/.test(mask.slice(at + w.length)) || /^(?:[A-Za-z]{1,3}[0-9]{1,7}|TRUE|FALSE)$/i.test(w)) return w;
        var d = o.name(w.toUpperCase()); if (typeof d !== "string" || !d.trim()) return w; d = d.trim().replace(/^=/, ""); any = true;
        return new RegExp("^(?:(?:'(?:[^']|'')+'|" + NAME1 + "(?::" + NAME1 + ")?)!)?" + AREA_RE + "$|^[0-9.]+$").test(d) ? d : "(" + d + ")";
      });
      if (!any) break; if (o.table && f.indexOf("[") >= 0) { T0 = fmTables(f, o); if (T0.why) return { why: T0.why, f: f }; f = T0.f; }
    }
    var f0 = f; if (fmMask(f).indexOf("!") < 0) return { f: f, f0: f0 };      // `f0`: the words with the names read, which a kept figure shows
    f = sheetEach(f, function (a, b, area) {
      if (why || /^\[/.test(a)) return null; var L = b ? (o.run ? o.run(a, b) : null) : [a], out = []; if (!L || !L.length) { why = "sheet:" + a; return null; }
      L.forEach(function (name) { var s = o.sheet ? o.sheet(name) : null; if (why) return; if (!s) why = "sheet:" + name; else if (s.circle) why = "circle"; else out.push(s.own ? runArea(area, b) : "'#" + s.id + (s.mark ? "~" + s.mark : "") + "'!" + runArea(area, b)); });
      return why ? null : out.join(",");
    });
    return why ? { why: why, f: f0 } : { f: f, f0: f0 };
  }
  var FILE_MARK = /_xl(?:fn|ws|udf)\./gi, WHOLE = /(^|[^A-Za-z0-9_.$!])\$?(?:[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|[0-9]{1,7}:\$?[0-9]{1,7})(?![A-Za-z0-9_.(!])/;
  // a file's own marks taken off (step FN2): before a later function's name, before the names a formula gives itself (_xlpm., _xlop. for one that may be left out: [y] where it is given), before a function
  // handed on by its name (_xleta.); "_xlfn.SINGLE(A2:A9)" is @A2:A9 and "_xlfn.ANCHORARRAY(D2)" is D2#
  function fmBare(text) {
    var f = String(text), Q = [], i, j, d, m, re = /_xlfn\.(SINGLE|ANCHORARRAY)\(/i; f = f.replace(/"(?:[^"]|"")*"|'(?:[^']|'')*'/g, function (x) { return "\u0001" + (Q.push(x) - 1) + "\u0001"; });
    while ((m = re.exec(f))) { for (i = m.index + m[0].length, d = 1, j = i; j < f.length && d; j++) d += f.charAt(j) === "(" ? 1 : f.charAt(j) === ")" ? -1 : 0; if (d) break; f = f.slice(0, m.index) + (/^s/i.test(m[1]) ? "@" + f.slice(i, j - 1) : f.slice(i, j - 1) + "#") + f.slice(j); }
    f = f.replace(/([(,]\s*)_xlop\.([\p{L}_][\p{L}\p{N}_.]*)(?=\s*,)/giu, function (x, a, b, at, all) { return new RegExp("_xlop\\." + b.replace(/\./g, "\\.") + "(?![\\p{L}\\p{N}_.])", "iu").test(all.slice(0, at)) ? x : a + "[" + b + "]"; }).replace(/_xl(?:pm|op|eta)\./gi, "").replace(FILE_MARK, "");
    return f.replace(/\u0001(\d+)\u0001/g, function (x, k) { return Q[+k]; });
  }
  function fmCome(text, o) {
    var f = fmBare("=" + String(text == null ? "" : text).replace(/^\s*=/, "")), said = f, lost = false, i;
    var plain = f, keep = function (why) { return { fm: (said.indexOf("'#") >= 0 ? plain : said).slice(0, LIMITS.fm), ff: 1, why: why }; };      // a kept figure shows the file's own words, never a term of this app
    if (f.length > LIMITS.fm) return keep("read");
    if (f.indexOf("'#") >= 0) return keep("sheet");      // (no file writes a term of this app)
    var far0 = fmBeyond(f, o); if (far0.why) { said = plain = far0.f; return keep(far0.why); } f = far0.f; plain = far0.f0; if (f.length > LIMITS.fm) return keep("read");      // names, a table's columns and other sheets, made the app's own first (step WB1b)
    var bare = f.replace(/"(?:[^"]|"")*"/g, '""'), T = fmLex(f); if (!T || !T.length) return keep(/[\[!]/.test(bare) ? "sheet" : WHOLE.test(bare) ? "column" : "read");      // "[1]Sheet1!A1": a cell of another file
    if (T.some(function (t) { return t.k === "sheet" || (t.k === "op" && t.v === "!"); })) return keep("sheet");
    if (WHOLE.test(bare)) return keep("column");
    var day = false, at = function (t) { var r = o.row(t.r), c = o.col(t.c); if (!(r >= 0) || !(c >= 0)) { lost = true; return null; } if (o.days && o.days(c)) day = true; return { r: r, c: c, ar: t.ar, ac: t.ac }; };
    var g = fmSay(f, function (t) { var x = at(t); return x ? refSay(x) : null; }, function (a, b) {
      var x = at(a), y = at(b); if (!x || !y) return null;
      // one run of cells here too: as many rows and columns apart as in the file, and every column between them in its place
      if (b.r < a.r || b.c < a.c || y.r - x.r !== b.r - a.r || y.c - x.c !== b.c - a.c) { lost = lost || "order"; return null; }
      for (i = a.c + 1; i < b.c; i++) if (o.col(i) !== x.c + (i - a.c)) { lost = lost || (o.col(i) < 0 ? true : "order"); return null; }
      return refSay(x) + ":" + refSay(y);
    });
    if (lost) return keep(lost === "order" ? "order" : "cell");
    if (day) { said = g; return keep("day"); }      // it reads the column that shows months here, where the file holds days: its figure is the file's until the day itself is kept
    o.names = false; said = g; if (fmKnown(g)) { var odd = fmOdd(fmTree(g), o); if (odd) return keep("part:" + odd); if (o.at) g = fmHere(f, g, o.at); if (!o.arr) g = fmSingle(g); return g.length > LIMITS.fm ? keep("read") : { fm: g, ff: 0, why: "" }; }
    var why = "read"; T.some(function (t, k) {
      if (t.k !== "id" || t.v === "TRUE" || t.v === "FALSE") return false; var fn = T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "(";
      if (fn && Object.prototype.hasOwnProperty.call(FNS, t.v)) return false; why = (fn ? "fn:" : "name:") + t.v; return true;
    });
    return keep(why);
  }
  // ROW and COLUMN say where a cell stands, and a table kept from a sheet may stand higher than it did there (a title over it left out): each is said anew with what lies between (step MN1), as a
  // reference is, so the formula stays alive and follows: "=ROW()-3" of the sheet's row 4 is "=ROW()-1" in row 2 here. Two taken from each other by the same way need nothing: "=ROW()-ROW($A$1)".
  // `f` as the file has it, `g` the same with its references said anew, `P` [the row and column there, those here]
  function fmHere(f, g, P) {
    var T = fmLex(f), U = fmLex(g), L = [], out = "", last = 0; if (!T || !U || T.length !== U.length) return g;
    var is = function (t, v) { return !!t && t.k === "op" && v.indexOf(t.v) >= 0; }, tight = ["*", "/", "^", "%"];
    U.forEach(function (t, i) {
      var col = t.v === "COLUMN", a = i + 2, z, k; if (t.k !== "id" || (t.v !== "ROW" && !col) || !is(U[i + 1], ["("])) return; z = is(U[a], [")"]) ? a : U[a] && U[a].k === "ref" ? (is(U[a + 1], [":"]) ? a + 3 : a + 1) : 0; if (!z || !is(U[z], [")"])) return;
      k = z === a ? P[col ? 1 : 0] - P[col ? 3 : 2] : col ? T[a].c - U[a].c : T[a].r - U[a].r; if (k) L.push({ i: i, z: z, k: k, col: col });
    });
    L.forEach(function (x, n) {
      var y = L[n + 1], free = !is(U[x.i - 1], ["-"].concat(tight)); if (x.out) return;
      if (y && free && y.i === x.z + 2 && is(U[x.z + 1], ["-"]) && y.k === x.k && y.col === x.col && !is(U[y.z + 1], tight)) { y.out = true; return; }
      var a = U[x.i].a, b = U[x.z].b, by = x.k, own = U[x.z + 2]; if (free && is(U[x.z + 1], ["+", "-"]) && own && own.k === "n" && !is(U[x.z + 3], tight)) { by += U[x.z + 1].v === "-" ? -own.v : own.v; own = own.b; } else own = 0;
      var say = g.slice(a, b) + (by ? (by > 0 ? "+" : "") + +by.toPrecision(15) : ""); out += g.slice(last, a) + (own || (free && !U[x.z + 1] && U[x.i].a === 1) ? say : "(" + say + ")"); last = own || b;
    });
    return out + g.slice(last);
  }
  function fmSome(x, fn) { return !!x && !!x.k && (fn(x) || fmSome(x.a, fn) || fmSome(x.b, fn) || fmSome(x.f, fn) || (x.args || []).some(function (y) { return fmSome(y, fn); })); }
  // the function whose parts the app does not take as they are written: too few or too many, a form TEXT does not know, a unit or a way that is none here; "" where it takes them all.
  // `o.text(r, c)` a cell's words
  var ODD = { DATEDIF: [2, ["D", "M", "Y", "YM", "YD"]], WEEKDAY: [1, ["1", "2", "3", "11", "12", "13", "14", "15", "16", "17"]] };
  // (step FN3) whether the cells OFFSET or INDIRECT names here are those it named in its file: the sheet must stand here as it does there (`o.stands`), and what INDIRECT reads by words must be an
  // address, of this sheet or of a sheet that is a tab here (`o.sheet`); words worked out by a formula only where every sheet of the file is a tab (`o.all`) and the file gives no names (`o.named`).
  // The tabs so named are noted (`o.asks`), as those a formula names itself are read off its text
  function fmStays(y, o) {
    var c = y.args[0], T, m, q; if (o.stands === false) return false; if (y.n === "OFFSET" || !c) return true; T = c.k === "s" || c.k === "n" ? String(c.v) : c.k === "ref" && o.text ? String(o.text(c.r, c.c)) : null;
    if (T === null || (c.k === "ref" && !T)) return !o.named && (!!o.all || !fmSome(c, function (x) { return x.k === "s" && x.v.indexOf("!") >= 0; }));
    m = /^\s*(?:(?:'((?:[^']|'')+)'|([^'!]+))!)?([^!]+?)\s*$/.exec(T); if (!m || !/^(?:\$?[A-Z]{1,3}\$?[0-9]{1,7}(?::\$?[A-Z]{1,3}\$?[0-9]{1,7})?|\$?[A-Z]{1,3}:\$?[A-Z]{1,3}|\$?[0-9]{1,7}:\$?[0-9]{1,7}|R(?:\d+|\[-?\d+\])?(?:C(?:\d+|\[-?\d+\])?)?(?::R?(?:\d+|\[-?\d+\])?(?:C(?:\d+|\[-?\d+\])?)?)?)$/i.test(m[3])) return false;
    if (!m[1] && !m[2]) return true; q = o.sheet ? o.sheet(m[1] ? m[1].replace(/''/g, "'") : m[2].trim()) : null; if (!q || q.circle) return false; if (q.id && o.asks) o.asks.push(q.id); return true;
  }
  // whether a formula of a part of a file's sheet, its references said from that part's first cell (a table on a slide), may be worked out there: a later function that names cells by a distance or by
  // words, or asks which sheet it is, means the sheet it came from, and one with more or fewer parts than it takes is the file's
  function fmPlaced(text) { return fmKnown(text) && !fmSome(fmTree(text), function (y) { return y.k === "fn" && LATER.indexOf(y.n) >= 0 && (REFS[y.n] === 1 || /^(CELL|SHEETS?)$/.test(y.n) || y.args.length < FNS[y.n][0] || y.args.length > FNS[y.n][1]); }); }
  // `o.names` is set where TEXT writes a day's or a month's name in it: whose names they are is the workbook's (`fmTongues`, step MN2)
  function fmOdd(x, o) {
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
  // ---- the language a workbook writes its months and days in (step MN2, decisions 10074 to 10076): TEXT answers in it, for every sheet of that workbook. It is a value found once, as the file
  // comes in. **Names decide, never how many answers differ** (the coordinator, 25 December 2026): a stale figure is only worked out anew. In this order, a sheet at a time:
  //   1. the names TEXT itself wrote, in the answers the file kept ("janvier", "5 gennaio 2026");
  //   2. where none is shown, the names a formula compares TEXT with (a word in it, a cell) or looks it up in (a list), unless the file's own answers speak against them;
  //   3. no name anywhere: the language of the workbook's first sheet that has one, else English, never kept still.
  // A name of no language of `TONGUES` counts only where the file proves it: TEXT wrote it, or a formula found something by it. The app's own language never counts, nor does the reader's
  //   fmTongues(sheets) -> for each sheet { id, still } : `id` "en", a language of `TONGUES`, or "?" (names the app does not know: the file's words and figures stay); `still` the columns whose
  //     names that language writes another way. sheets: [{ list: the reader's formulas, rows: the sheet's words, at: the sheet's row of each, n, m, id?, round? }] in the workbook's order; `round`: the workbook round the
  //     sheet as `fmCome` asks it ({ name, table, sheet, run }, step WB1b), so a formula that reads a day of another sheet, a named cell or a table's column is read too; `id`: what `round.sheet` calls that sheet by
  var RUNG = /[A-Za-z\u00c0-\u024f]+\.?/g, TRIES = 366, FEWER = 40;      // of a column its first 40 formulas are read, then one for each new answer in words (a year of days) and 40 more that found something
  // names that languages without names here write alike (Italian "marzo", Portuguese "abril", Danish "januar", Dutch "september"): by them alone a language is not told for sure
  var SHARED = {}; "april august september november december jan feb mar apr jun jul aug sep sept nov dec januar februar juni juli oktober mai okt marzo abril agosto abr ago dic dom sáb domingo sábado mars novembre oct".split(" ").forEach(function (n) { SHARED[n] = 1; });
  function tongue(id) {
    var q, k; if (!id || id === "en" || id === "?") return null; if (TONGUE[id]) return TONGUE[id]; q = TONGUES[id.slice(0, 2)]; if (!q) return null; k = id.slice(3);
    return (TONGUE[id] = { M: q[0].split(" "), m: q[1][+k.charAt(0) || 0].split(" "), D: q[2].split(" "), d: q[3][+k.charAt(1) || 0].split(" ") });
  }
  function tongueIds() { var out = []; Object.keys(TONGUES).forEach(function (l) { TONGUES[l][1].forEach(function (x, a) { TONGUES[l][3].forEach(function (y, b) { out.push(a || b ? l + "-" + a + b : l); }); }); }); return out; }
  // every name with the languages that write it so: `EXACT` as it is written, `NAMED` whatever its capitals and its full stop
  function allNames() {
    if (NAMED) return; NAMED = {}; EXACT = {}; ["en"].concat(tongueIds()).forEach(function (id) { var q = tongue(id) || { M: RUNS_ON[1], m: MON.concat(["Sept"]), D: RUNS_ON[3], d: RUNS_ON[2] };
      [q.M, q.m, q.D, q.d].forEach(function (l) { l.forEach(function (n) { (EXACT[n] = EXACT[n] || {})[id] = 1; n = low1(n); (NAMED[n] = NAMED[n] || {})[id] = 1; }); }); });
  }
  function low1(w) { return String(w).toLowerCase().replace(/\.$/, ""); }
  // the words the file has where English writes its months and days ("5 gennaio 2026" for "25 December 2026": ["gennaio"]); null where the answer is another one
  function wrote(en, w) {
    var last = 0, re = "", any = false, m; en = String(en); en.replace(RUNG, function (x, i) { var q = NAMED[low1(x)]; if (!q || !q.en) return x; any = true; re += plainRe(en.slice(last, i)) + "([^\\s\\d]+)"; last = i + x.length; return x; });
    m = any ? new RegExp("^" + re + plainRe(en.slice(last)) + "$").exec(w) : null; return m && m.slice(1).every(function (x) { return /^[^\x00-\x26\x28-\x2c\x2f-\x40\x5b-\x60\x7b-\x7f]+$/.test(x) && /[^\x00-\x40\x5b-\x60\x7b-\x7f]/.test(x); }) ? m.slice(1) : null;
  }
  function plainRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\d+/g, "\\d+"); }
  // (never a reason to stop a file or a page: a fault in here is heard as an error of the page, and the workbook is read as English, as before)
  function fmTongues(sheets) { var was = AWAY; try { return tonguesOf(sheets); } catch (e) { Promise.reject(e); return sheets.map(function () { return { id: "en", still: [] }; }); } finally { AWAY = was; } }
  function tonguesOf(sheets) {
    allNames(); var BY = {}, BOX = {}; AWAY = { turn: function () { return 0; }, column: function () { return { why: "nocol" }; }, area: boxed };      // the other sheets' cells, as the file has them, while it is asked
    var ALL = ["en"].concat(tongueIds()), BASE = ALL.filter(function (id) { return id.length === 2; }), S = sheets.map(function (g) { var s = { g: g, L: [], K: {}, R: {}, line: new Map(), r: -1, c: -1, fm: "", id: "" }; g.at.forEach(function (r, i) { s.line.set(r, g.rows[i]); }); if (g.id) BY[g.id] = s; return s; }), first = "";
    S.forEach(function (s) { asked(s); if (!shown(s)) named(s); });
    S.forEach(function (s) { if (s.id && !first) first = s.id; });
    return S.map(function (s) {
      if (!s.id) s.id = first && first !== "?" && (!s.may || s.may[first]) && !against(s, first) ? first : "en"; var still = {};
      if (s.id !== "en" && s.id !== "?") s.L.forEach(function (q) { var l = q.fig || fits(s, q, s.id) ? null : names1(s, q); if (l && l.some(function (w) { return !knownBy(s, q, w)[s.id]; })) still[q.c] = 1; });
      return { id: s.id, still: Object.keys(still).map(Number) };
    });
    // the formulas of a sheet that write such a name, not every one of a long column
    function asked(s) {
      var had = {}, first1 = {}; (s.g.list || []).forEach(function (q) {
        var t = q[2], si = q[3], o, x, w, seen, k, fig; if (si != null) { if (typeof t === "string") first1[si] = { t: t, r: q[0], c: q[1], on: MAYBE.test(t) }; else { o = first1[si]; if (!o || !o.on) return; } } else if (typeof t !== "string") return; if ((q[4] && q[4] !== 2) || (t && !MAYBE.test(t))) return;
        w = word(s, q[0], q[1]); if (!w) return; k = q[1]; seen = had[k] || (had[k] = { by: new Set(), n: 0, hit: 0 }); if (seen.n >= FEWER && (seen.by.has(w) || seen.by.size >= TRIES)) return; fig = !!tnum(w); if (seen.n >= FEWER && fig && (none(w) || ++seen.hit > FEWER)) return; seen.by.add(w); seen.n++;
        t = typeof t === "string" ? t : fmShift("=" + first1[si].t.replace(/^=/, ""), q[0] - first1[si].r, q[1] - first1[si].c); o = Object.assign({ row: same, col: same, text: function (r, c) { return word(s, r, c); }, at: [q[0], q[1], q[0], q[1]] }, s.g.round); x = fmCome(t, o); if (x.ff || !o.names || (q[4] === 2 && x.fm.indexOf("'#") >= 0)) return;
        var T = fmTree(x.fm), of = function (re) { return fmSome(T, function (y) { return y.k === "fn" && re.test(y.n); }); }; s.L.push({ r: q[0], c: q[1], fm: x.fm, T: T, w: w, by: {}, fig: fig, brief: o.names > 1, clock: of(/^(TODAY|NOW)$/), cased: of(/^(UPPER|LOWER|PROPER)$/) });
      });
    }
    // an area of another sheet, its words as a formula reads them; the same one while it is asked
    function boxed(id, B) {
      var s = BY[id], key = id + "|" + B.join(), g = [], r, c, l; if (!s) return { why: "gone" }; if (BOX[key]) return BOX[key];
      for (r = B[0]; r <= Math.min(B[1], s.g.n - 1); r++) { l = []; for (c = B[2]; c <= B[3]; c++) l.push(words(word(s, r, c), null)); g.push(l); } return (BOX[key] = { g: g });
    }
    function same(i) { return i; }
    function word(s, r, c) { var w = (s.line.get(r) || [])[c]; return w == null ? "" : String(w); }
    // what a formula answers in a language, its neighbours as the file has them (`zz`: names that are none)
    function told(s, q, id) {
      if (q.by[id] !== undefined) return q.by[id]; var K = s.K[id] || (s.K[id] = fmLive({ n: s.g.n, m: s.g.m, days: 1, tg: id, at: function (r, c) { var w = word(s, r, c); return r === s.r && c === s.c ? { t: w, fm: s.fm } : w; } })), x; s.r = q.r; s.c = q.c; s.fm = q.fm;
      try { x = K.at(q.r, q.c); x = x ? (isE(x.v) ? x.v.e : typeof x.v === "number" ? x.v : fStr(x.v)) : ""; } catch (e) { x = ""; } s.r = s.c = -1; return (q.by[id] = x);
    }
    function fits(s, q, id) { var x = told(s, q, id), n; if (typeof x !== "number") return x === q.w; n = tnum(q.w); return !!n && Math.abs(n.v - x) <= 1e-9 * Math.max(1, Math.abs(x)); }
    function none(x) { return x === 0 || x === "" || x === "0" || x === "#N/A" || x === "FALSE"; }
    // the names TEXT wrote in an answer; none where it is a word a list gave ("april", looked up): that one stands whatever TEXT writes
    function names1(s, q) { return q.fig || !/[\ue000-\uf8ff]/.test(told(s, q, "zz")) ? null : wrote(told(s, q, "en"), q.w); }
    // whether the file found something by a name where names that are none find nothing; and whether a language finds nothing there
    function found(s, q) { return !q.clock && !none(q.w) && none(told(s, q, "zz")); }
    function lost(s, q, id) { return told(s, q, id) === told(s, q, "zz"); }
    // a language speaks against the file where it finds something and the file found nothing by any name: a list in French beside a TEXT that writes English
    function against(s, id) { return id !== "en" && !s.L.some(function (q) { return found(s, q); }) && s.L.some(function (q) { return !q.clock && none(q.w) && none(told(s, q, "zz")) && !lost(s, q, id); }); }
    // the languages a written word speaks for: those that write it so, and those that give the very answer (a name cut in pieces)
    function knownBy(s, q, w) { var out = Object.assign({}, q.cased ? NAMED[low1(w)] : EXACT[w]); (q.brief ? ALL : BASE).forEach(function (id) { if (fits(s, q, id)) out[id] = 1; }); return out; }
    // the language with the most names, the first of `ALL` among its own ways of writing; "" where two languages have as many (`may`: which)
    function most(s, by) {
      var top = "", l; ALL.forEach(function (id) { if (by[id] > (by[top] || 0)) top = id; }); if (!top) return ""; l = ALL.filter(function (id) { return by[id] === by[top]; });
      if (l.some(function (id) { return id.slice(0, 2) !== top.slice(0, 2); })) { s.may = {}; l.forEach(function (id) { s.may[id] = 1; }); return ""; } return top;
    }
    // 1. the names TEXT wrote -> whether they tell it ("April" alone is English and German: then the names in the formulas are asked too)
    function shown(s) {
      var by = {}, had = {}, strange = 0, n = 0; s.L.forEach(function (q) { (names1(s, q) || []).forEach(function (w) {
        if (had[w]) return; had[w] = 1; n++; var l = Object.keys(knownBy(s, q, w)); if (!l.length) strange++; l.forEach(function (id) { by[id] = (by[id] || 0) + 1; }); }); });
      if (n) s.id = strange > Math.max.apply(null, [0].concat(Object.keys(by).map(function (id) { return by[id]; }))) ? "?" : most(s, by); return !!s.id;
    }
    // the words a formula compares TEXT with or looks it up in
    function asks(s, q) {
      if (q.asks) return q.asks; var out = q.asks = [], has = function (x) { return fmSome(x, function (y) { return y.k === "fn" && y.n === "TEXT"; }); }, put = function (w) { if (/^[^\s\d]{2,}$/.test(w)) out.push(low1(w)); };
      var take = function (x) {
        var c, k, r, l, o = s, b; if (x.k === "s") put(x.v); else if (x.k === "ref") put(word(s, x.r, x.c)); else if (x.k === "far" && x.p && (o = BY[x.s])) { b = x.p.b; if (!b) { put(word(o, x.p.a.r, x.p.a.c)); return; } x = { k: "rng", a: x.p.a, b: b }; } if (x.k !== "rng") return;
        c = Math.min(x.a.c, x.b.c); r = x.a.all ? 0 : Math.min(x.a.r, x.b.r); b = x.a.all ? o.g.n - 1 : Math.max(x.a.r, x.b.r); k = (o.g.id || "") + "," + c + "," + r + "," + b;
        if (!(l = s.R[k])) { var by = {}; for (var z = Math.min(b, r + 2000); r <= z; r++) by[word(o, r, c)] = 1; l = s.R[k] = Object.keys(by).slice(0, 400); } l.forEach(put); };
      fmSome(q.T, function (x) {
        if (x.k === "op" && (x.o === "=" || x.o === "<>")) { if (has(x.a)) take(x.b); else if (has(x.b)) take(x.a); } else if (x.k === "fn" && x.n === "SWITCH" && has(x.args[0])) x.args.forEach(function (y, i) { if (i % 2 && i < x.args.length - 1) take(y); });
        else if (x.k === "fn" && x.args.some(function (y) { return y.k !== "rng" && has(y); })) x.args.forEach(function (y) { if (y.k === "rng" || (y.k === "far" && y.p && y.p.b)) take(y); }); return false; }); return out;
    }
    // 2. the names in the formulas and in what they ask. One language alone writes one of them: it is told, however many figures are stale; two do: the one by which the file found something. Names that others
    // write too ("mai", "sept.", "april"), or that none here writes: the file tells, by what it found. The language gives such a figure, and it lacks no name the file found one by; where none does, it is one the app does not know
    function named(s) {
      var by = {}, words = {}, sure = {}, l, top, ids, F, brief = s.L.some(function (q) { return q.brief; }); s.L.forEach(function (q) { asks(s, q).forEach(function (w) { words[w] = 1; }); });
      Object.keys(words).forEach(function (w) { var k = Object.keys(NAMED[w] || {}), a = k[0]; k.forEach(function (x) { by[x] = (by[x] || 0) + 1; }); if (a && !SHARED[w] && k.every(function (x) { return x.slice(0, 2) === a.slice(0, 2); })) sure[a.slice(0, 2)] = 1; });
      ids = ALL.filter(function (x) { return by[x] && (brief || x.length === 2); }).sort(function (a, b) { return by[b] - by[a] || ALL.indexOf(a) - ALL.indexOf(b); });
      var gives = function (x) { return F.some(function (q) { return !lost(s, q, x); }); }, lacks = function (x) { return F.some(function (q) { return lost(s, q, x) && asks(s, q).some(function (w) { return !(NAMED[w] || {})[x]; }); }); };
      l = Object.keys(sure); if (l.length > 1) { F = s.L.filter(function (q) { return found(s, q); }); l = l.filter(gives); if (l.length !== 1) { s.may = {}; return; } }
      if (l.length) { ids = ids.filter(function (x) { return x.slice(0, 2) === l[0]; }); if (against(s, ids[0])) { s.may = {}; return; } if (ids.length > 1) { F = s.L.filter(function (q) { return found(s, q); }); s.id = ids.filter(gives)[0]; } s.id = s.id || ids[0]; return; }
      F = s.L.filter(function (q) { return found(s, q); }); if (!ids.length) ids = ["en"];
      if (F.length) { for (var i = 0; i < ids.length; i++) if (gives(ids[i]) && !lacks(ids[i])) { s.id = ids[i]; return; } if (ids.every(lacks)) { s.id = BASE.filter(function (x) { return F.every(function (q) { return fits(s, q, x); }); })[0] || "?"; return; } }
      top = most(s, by); if (top && against(s, top)) s.may = {}; else s.id = top;
    }
  }
  // a formula said with the cells of its own row by their headings (step MS1b: "=D2*E2" in row 2 reads "[Units]*[Price]"); every other reference
  // stays as it is written. `name(c)`: a column's heading ("" where it has none). "" where no cell of its row is named in it
  function fmHeaded(text, r, name) {
    if (typeof text !== "string" || !/^=./.test(text)) return ""; var any = false;
    var out = fmSay(text, function (t) { var n = t.r === r ? String(name(t.c) || "") : ""; if (!n) return null; any = true; return "[" + n.replace(/\]/g, "]]") + "]"; }, function () { return null; });
    return any ? out.slice(1) : "";
  }
  // why a formula keeps the figure a file saved, as far as its own words say it: { fn: a function the app does not know } | { name: a name of the
  // workbook } | { sheet: its name, or true } another sheet | { file: true } another file | { part: a function whose parts the app does not take } | {} (a cell the table does not hold, a whole column, an array: nothing of it in the words)
  function fmKept(text) {
    var T = typeof text === "string" ? fmLex(text) : null, out = {}, sh = -1; if (!T) return typeof text === "string" && /\[[^\]]*\][^!]*!/.test(text.replace(/"(?:[^"]|"")*"/g, '""')) ? { file: true } : out;      // "[1]Sheet1!A1": another file
    var un = T.filter(function (t, k) { return t.k === "id" && T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "(" && !Object.prototype.hasOwnProperty.call(FNS, t.v); })[0]; if (un) return { fn: un.v };      // a function the app does not know says so first, whatever it reads
    if (T.some(function (t, k) { if (t.k === "sheet" || (t.k === "op" && t.v === "!")) { sh = t.k === "sheet" ? k : k - 1; return true; } return false; })) {      // the sheet's own name where the words give it
      var st = T[sh], nm = st && st.k === "sheet" ? text.slice(st.a + 1, st.b - 1).replace(/''/g, "'") : st && (st.k === "id" || st.k === "ref") ? text.slice(st.a, st.b) : ""; return /^\[/.test(nm) ? { file: true } : { sheet: nm || true };
    }
    if (WHOLE.test(text.replace(/"(?:[^"]|"")*"/g, '""'))) return { column: true };
    var colon = function (x) { return !!x && x.k === "op" && x.v === ":"; };      // "B:B" is a whole column, never a name B (the hand press's F128)
    T.some(function (t, k) { if (t.k !== "id" || t.v === "TRUE" || t.v === "FALSE") return false; var fn = T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "("; if (fn && Object.prototype.hasOwnProperty.call(FNS, t.v)) return false; if (!fn && /^[A-Z]{1,3}$/.test(t.v) && (colon(T[k + 1]) || colon(T[k - 1]))) { out = { column: true }; return false; } out = fn ? { fn: t.v } : { name: t.v }; return true; });
    if (out.fn || out.name || out.column || !fmKnown(text)) return out; var odd = fmOdd(fmTree(text)); return odd ? { part: odd } : out;
  }
  // whether the formula of row `r` says something of the order the rows stand in: it reads another row by its place, or a run of rows from a fixed one to its own (a running total)
  function fmRanks(text, r) {
    var T = fmLex(text) || []; return T.some(function (t, i) { if (t.k !== "ref" || t.all) return false; var b = T[i + 1] && T[i + 1].v === ":" && T[i + 2]; return (!t.ar && t.r !== r) || !!(b && b.k === "ref" && t.ar !== b.ar); });
  }
  // (point F273, decision 9902) whether a formula says something wrong once its row alone is carried elsewhere: a cell of its own row beside a cell of another row by its place, or a run from a fixed row to its own
  function fmSteps(text, r) {
    var T = fmLex(text) || [], own = false, far = false, run = false; T.forEach(function (t, i) {
      if (t.k !== "ref" || t.all) return; var z = T[i + 1] && T[i + 1].v === ":" && T[i + 2], a = T[i - 1] && T[i - 1].v === ":" && T[i - 2]; if (z && z.k === "ref") { if (t.ar !== z.ar && (t.ar ? z : t).r === r) run = true; return; } if (a && a.k === "ref") return;
      if (!t.ar) { if (t.r === r) own = true; else far = true; } }); return run || (own && far);
  }
  // whether a formula answers a day (TODAY, DATE, a day's cell, and days added to or taken from one): its cell is then written as a date
  // ("dt" for NOW: as a day and its time, step FN1). A day is a cell of a day's form, one whose words are a day, or a formula that answers one (step SV1); what is answered is
  // true, or how that day is written (`fDayWords`)
  function fmDated(q, r, c) { var R = q.rows || []; var y = datedAt(function (i, j) { return R[i] && R[i][j]; }, R.length, r, c), o = R[r] && R[r][c]; if (!y && o && typeof o.fm === "string" && !o.ff && newly(o)) y = (tcalc(Object.assign({}, q, { days: 1 }))[r][c] || {}).day; return y === "dt" ? y : !!y; }      // (step FN2: a formula whose shape does not say it, MAX(FILTER(...)), is asked for its answer)
  function datedAt(get, n, r, c) {
    var cellAt = function (i, j) { var o = i >= 0 && i < n ? get(i, j) : null; return typeof o === "string" ? { t: o } : o && typeof o === "object" ? o : null; }, cell = cellAt(r, c); if (!cell || typeof cell.fm !== "string" || cell.ff) return false;
    var tree = function (o, deep) { return fDayLike(fmTree(o.fm), function (x) { var y = deep < 20 ? cellAt(x.r, x.c) : null; return !y ? false : y.nf || typeof y.fm !== "string" || y.ff ? fDayCell(y) : tree(y, deep + 1); }, null, function (p, x1) {
      var y = cellAt(p.r, p.c), i, z; if (y.nf || typeof y.fm === "string") return true; for (i = x1.a.all ? 1 : Math.min(x1.a.r, x1.b.r); i <= Math.min(n - 1, Math.max(x1.a.r, x1.b.r)); i++) { z = cellAt(i, p.c); if (z && z.t && tnum(z.t)) return false; } return true; }); };
    return tree(cell, 0);
  }
  // how a cell's own words say a day, for what is worked out from it: ":" and its form, its words ("~" before a month's); an hour alone, a figure and other words say none
  var DAYISH = /[A-Za-z\u00c0-\u00ff]|\d[-\/.]\d+[-\/.]\d|\d{4}[-\/.]\d|\d[-\/.]\d{4}/;
  function fDayCell(o) { if (o.nf) return o.nf.k === "date" && ":" + (o.nf.p || "d"); var t = o.t, x = t && /\d/.test(t) && DAYISH.test(t) && !tnum(t) ? tdate(t) : null; return !!x && (x.day || !x.time) && (x.day ? "" : "~") + String(t); }
  // whether a formula answers a day, and like which it is written. `of(ref)` what the cell it names says; `took(x)` which of an IF's or an IFERROR's parts was taken (0, 1; not
  // known while nothing is worked out: the first that is a day)
  // `pure(cell, range)`: whether the range that holds this day is one of days (words that are days among figures are words)
  function fDayLike(x, of, took, pure, real, named) {      // `named`: what a name, or a formula with names of its own, comes to (step FN2): another tree, or how its day is written
    var n = 0, is = function (x) {
      if (!x || n++ > 200) return false; var L, y;
      if (x.hash || (x.k === "fn" && !FAMILY[x.n])) { y = named ? named(x) : false; if (y) return y; if (x.hash) return false; }      // (step FN2) several days a function gave the one round it: MAX(FILTER(...)) is a day as MAX(D2:D9) is
      if (x.k === "nm" || x.k === "call" || (x.k === "fn" && FAMILY[x.n])) { y = named ? named(x) : null; return y && y.k ? is(y) : y || false; }
      if (x.k === "fn") {
        if (x.n === "TODAY" || x.n === "DATE" || x.n === "NOW") return true; if (/^(EDATE|EOMONTH|WORKDAY(\.INTL)?|DATEVALUE)$/.test(x.n)) return is(x.args[0]) || true;
        if (x.n === "IF" || x.n === "IFERROR") { L = x.args.slice(x.n === "IF" ? 1 : 0).map(is); y = L.filter(Boolean)[0]; return !y ? false : took ? L[took(x)] || false : y; }
        if (/^(LARGE|SMALL|MAXIFS|MINIFS|AVERAGEIFS|PERCENTILE(\.INC|\.EXC)?|QUARTILE(\.INC|\.EXC)?|TRIMMEAN)$/.test(x.n)) return is(x.args[0]); if (x.n === "AVERAGEIF") return is(x.args[2] || x.args[0]);
        if (REFS[x.n] || (FNS[x.n] && typeof FNS[x.n][6] === "function")) { y = real ? real(x) : null; return !!y && y.k !== "fn" && is(y); }
        return /^(MINA?|MAXA?|MEDIAN|AVERAGEA?|MODE(\.SNGL)?)$/.test(x.n) && x.args.length > 0 && x.args.every(is) && is(x.args[0]);
      }
      if (x.k === "one") return is(x.a); if (x.k === "ref") return of(x); if (x.k === "rng") { L = x.a.all === "col" ? 1 : Math.min(x.a.r, x.b.r); for (var i = L, z = Math.min(L + 999, Math.max(x.a.r, x.b.r)); i <= z; i++) { y = of(L = { k: "ref", r: i, c: x.a.c, ar: x.a.ar || !!x.a.all, ac: x.a.ac }); if (y) return !pure || pure(L, x) ? y : false; } return false; }      // the first day among its cells
      if (x.k !== "op" || (x.o !== "+" && x.o !== "-")) return false; y = sum(x); return y[0] === 1 && inDays(y[1]);
    };
    // days counted through + and -: a day more a number is a day, a day less a day none, and the two together (=J2+J4-J2) a day again -> [how many days, like which]
    function sum(x) {
      if (!x || x.k !== "op" || (x.o !== "+" && x.o !== "-")) { var z = is(x); return z ? [1, z] : [0, false]; }
      var A = sum(x.a), B = sum(x.b); return [A[0] + (x.o === "+" ? B[0] : -B[0]), A[1] || B[1]];
    }
    return x && x.k === "fn" && x.n === "NOW" ? "dt" : is(x);
  }
  // what the rules of the later functions ask of this file (`more`): its readers of a value, of a range and of a day, never a second one of theirs
  function HAND() {
    return { fE: fE, isE: isE, isR: isR, isB: isB, isT: isT, fNum: fNum, fStr: fStr, fBool: fBool, fOne: fOne, fInt: fInt, fNums: fNums, fSum: fSum, fEach: fEach, fVec: fVec, fDays: fDays, fFig: fFig, fCellDay: fCellDay, fWhen: fWhen, fGrain: fGrain,  fOrder: fOrder, fPart: fPart, fRank: fRank, fWalk: fWalk, fUnder: fUnder, fDaysOff: fDaysOff,
      fSolve: fSolve, fTidy: fTidy, fCmp: fCmp, fCrit: fCrit, fSeek: fSeek, fBack: fBack, fFigs: fFigs, fYmd: fYmd, fDay: fDay, fRound: fRound, fNow: fNow, fMid: fMid, fText: fText, fGrow: fGrow, fLeft: fLeft, fTests: fTests, fSpread: fSpread, fStep: fStep, fLone: fLone, fHigh: fHigh1, fWide: fWide1, fPartOf: fPartOf, fEachOf: fEachOf, keepDay: KEEPDAY, fF15: f15, fKey: fKey, most: MOST_CELLS, FNS: FNS, FERR: FERR,
      numSay: numSay, colAZ: colAZ, colNo: colNo, refSay: refSay, sheetSay: sheetSay, tree: fmTree, lex: fmLex, home: farHome, spoken: farSpoken, host: function () { return AWAY; }, limits: function () { return LIMITS; }, tnum: function (t) { return tnum(t); }, tdate: function (t) { return tdate(t); }, tdOf: function (t, p) { return tdOf(t, p); }, looked: function (k) { LOOKED += k; } };
  }
  var formula = {
    hour: function (t) { return fHourNo(String(t)) !== null; }, code: function (t) { return fCode(String(t)); }, part: function (t) { return PARTS.test(String(t).trim()); },      // (step FM2) whether typed words are an hour, a code
    dayOf: function (t) { t = String(t); var n = fDayNo(t); return n === null ? null : { v: n, m: tdate(t).day ? 0 : 1, q: isQ(t) ? 1 : 0 }; },      // typed words that are a day (m: a month, q: a quarter) and its number, as every function reads them (point D110)
    day: function (t) { return typeof t === "string" && /\d/.test(t) && !tnum(t) && !!tdate(t); },      // whether words are a day or a month (step SV1)
    known: fmKnown, ranks: fmRanks, steps: fmSteps, shift: fmShift, snap: fmSnap, follow: fmFollow, dated: fmDated, names: N15C, errors: FERR,
    addr: function (r, c) { return colAZ(c) + (r + 1); },
    at: function (s) { var m = /^\s*\$?([A-Za-z]{1,3})\$?([0-9]{1,7})\s*$/.exec(String(s || "")); return m && +m[2] > 0 ? [+m[2] - 1, colNo(m[1])] : null; }
  };
  function on(f) { return function () { ready(); return f.apply(null, arguments); }; }
  G.PORTAL.formula = {
    reads: function (fn) { from = fn; LIMITS = null; },
    come: on(fmCome), headed: on(fmHeaded), kept: on(fmKept),      // a formula as a spreadsheet file holds it, become the app's own (step MS1b)
    tcalc: on(tcalc), tres: on(tres), tput: on(tput), has: on(fmHas), columns: on(fmColumns), live: on(fmLive), tongues: on(fmTongues), dayNames: on(function (text) { var o = {}; return MAYBE.test(text) && fmKnown(text) && (fmOdd(fmTree(text), o), !!o.names); }), moved: on(fmMoved), viewed: on(fmLooked), counting: on(fmCounting), grown: on(fmGrown), went: wentTo, stays: stays, sorted: on(fmSorted), turned: on(fmTurned), slid: on(fmSlid), carried: on(fmCarried),
    here: on(fmHere), spilt: spilt, wide: on(fmWide), before: on(fmBefore), fills: mayFill, asWas: asWas, newly: newly, byCells: on(byCells), bare: on(fmBare), single: on(fmSingle), byWhy: function (v) { return v.why === BIG || v.why === OVER; }, known: on(formula.known), placed: on(fmPlaced), ranks: on(formula.ranks), steps: on(formula.steps), shift: on(formula.shift), snap: on(formula.snap), follow: on(formula.follow), dated: on(formula.dated), day: on(formula.day), dayOf: on(formula.dayOf), hour: on(formula.hour), code: on(formula.code), part: on(formula.part), looks: function (t) { return LOOKS.test(String(t).trim()); },
    names: formula.names, errors: formula.errors, addr: on(formula.addr), at: on(formula.at),
    lex: on(fmLex), say: on(fmSay), ref: on(refSay), colNo: on(colNo), colAZ: on(colAZ), numSay: on(numSay),
    all: Object.keys(FNS), after: LATER, looked: function () { return LOOKED; }, more: on(fmMore), waited: function () { return WAITED; }, born: function () { return BORN > 0; }, ready: fmReady, came: function (fn) { if (!BORN) CAME.push(fn); }, lost: function (fn) { if (fn) { TELL = fn; if (LOST && WAITED) lostSaid(); } return LOST && !BORN; }, later: function (text) { return new RegExp("(?:^|[^A-Za-z0-9_.])(?:" + LATER.join("|").replace(/\./g, "\\.") + ")\\(", "i").test(text); },
    away: function (host) { AWAY = host || null; }, home: on(farHome), spoken: on(farSpoken), fars: on(fars), far: farSay, farAreas: on(farAreas), farFits: farFits, farRuns: farRuns, paced: paced
  };
  /*app<*/
  // what the picks and the words of a formula ask of the engine (templates/fpicks.js, read after the first screen with the card: step FS2)
  G.PORTAL.formula.inner = { host: function () { return AWAY; }, limits: function () { ready(); return LIMITS; }, on: on, FNS: FNS, colAZ: colAZ, farHome: farHome, farFind: farFind, farLow: farLow, farName: farName, farPast: farPast, farSay: farSay, farSpoken: farSpoken, fmKnown: fmKnown, fmLex: fmLex, fmShift: fmShift, fmSome: fmSome, fmTree: fmTree, numSay: numSay, refSay: refSay, tnum: function (t) { return tnum(t); } };
  /*>app*/
})();
