// What the card Formula, the bar over a sheet and a sheet being edited ask of PORTAL.formula, and nothing that works a formula out. A formula taken apart into choices and said as a
// sentence stands in packages/ground-formulas/src/fpicks.ts; it is made here once and hung where it always was. What stays here is how a formula is written into a spreadsheet file:
// plan step 107 takes it. Read after the shell, with the card (templates/fcard.js), in the script `shell-tcards`; a place that needs it asks PORTAL.late. Never in a downloaded file.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, I = G.PORTAL.formula.inner, on = I.on, FNS = I.FNS, fmKnown = I.fmKnown, fmLex = I.fmLex, fmTree = I.fmTree;
  var SPOKEN = G.PORTAL.cutFpicksFunctionsDoExamples, PICKS = SPOKEN.formulaPicks({
    inner: I, said: SPOKEN,
    engine: { addr: G.PORTAL.formula.addr, kept: G.PORTAL.formula.kept, lost: G.PORTAL.formula.lost, ref: G.PORTAL.formula.ref, shift: G.PORTAL.formula.shift, spoken: G.PORTAL.formula.spoken },
    sources: function () { var S = G.PORTAL.sources; return S && { linkable: S.linkable }; }
  }), quote = PICKS.quote;
  // ---- a formula as a spreadsheet file carries it (step DA4g2; docs/plan-data.md A7: "Out again: a data source downloaded as a
  // spreadsheet file with its formulas"). out(text) -> the file's formula text (after its "=", as the file keeps it), or null where the
  // file cannot carry it, and the cell is then written as its result. Read by the one reader of a formula's letters (`fmLex`) and asked
  // of the one table (`FNS`: a line's fifth value its name in the file, `false` none): a formula the app does not work out (`fmKnown`:
  // a name it does not know, another sheet, a text it cannot read) is none; references and ranges are the same letters and figures, a
  // cell past the file's last column or row none; words in quotes are written in the file's quotes, `;` between values as `,`, a figure
  // as typed (its point is the file's), the spaces between parts left out (a space is the file's own operator); #CYCLE! and #ERROR!,
  // which the file does not know, none. Values in, values out.
  var FILE_COLS = 16384, FILE_ROWS = 1048576, FILE_LEN = 8192, FILE_ERR = { "#CYCLE!": 1, "#ERROR!": 1 };
  // `at` { n: the sheet's rows, a, z: its first row under the heading and one past its last before the total row, total, fig(c): whether column c's heading is a figure }: a whole
  // column goes as its rows (C$2:C$6) where the file's own C:C would say something else: a total row or a figure for a heading would be in it, or the rows with nothing under the sheet (step WC1)
  // `cells` (step FN2): the formula works out its cells one by one, so a heading and the empty rows under the sheet would be among them: always its rows
  function fileRows(text, at) {
    var by = {}, L = [], all = !!at.total || !!at.cells, walk = function (x, fn) {
      if (!x || typeof x !== "object") return; if (x.k === "fn") { x.args.forEach(function (y) { walk(y, x); }); return; } if (x.k !== "rng") { walk(x.a, fn); walk(x.b, fn); return; } if (x.a.all !== "col") return;
      var fig = false, c, open = fn && (/^(COUNTBLANK|SUMPRODUCT)$/.test(fn.n) || (/^COUNTIFS?$/.test(fn.n) && fn.args.some(function (y) { return y.k === "s" && (/^(=|<>)|[*?]/.test(y.v) || !y.v); }))); for (c = Math.min(x.a.c, x.b.c); c <= Math.max(x.a.c, x.b.c); c++) fig = fig || at.fig(c);
      if (open || (fig && !x.top)) all = true; L.push(x);
    }; walk(fmTree(text), null);
    // one of them with its rows: all of the formula's are, so no two parts of it ever stand a row apart (point F122)
    L.forEach(function (x) { var r = x.top === 2 ? [0, at.n] : all && [x.top ? 0 : at.a, at.z]; if (r && r[1] > r[0]) { by[x.a.a] = r[0]; by[x.b.a] = r[1] - 1; } }); return by;
  }
  // whether a formula that reads typed days says the same in a file, where they are days and no words (`isDay(c)`: column c's go so): what takes a day does; what takes words (&, LEN ...), what
  // adds up and a day compared with words in quotes does not, so its result is written (point D110)
  var DAYFN = /^(MIN|MAX|AVERAGE|MEDIAN|MODE|LARGE|SMALL|RANK|COUNT|COUNTA|COUNTBLANK|COUNTIFS?|MAXIFS|MINIFS|AVERAGEIFS?|SUMIFS?|XLOOKUP|VLOOKUP|LOOKUP|INDEX|MATCH|ROWS?|COLUMNS?|IF|IFS|IFERROR|IFNA|AND|OR|NOT|DAY|MONTH|YEAR|WEEKDAY|WEEKNUM|ISOWEEKNUM|EDATE|EOMONTH|DATEDIF|DAYS|NETWORKDAYS|WORKDAY|XMATCH|OFFSET|AREAS|ISREF|ISFORMULA|RANK\.EQ|RANK\.AVG|MODE\.SNGL|DAYS360|YEARFRAC|NETWORKDAYS\.INTL|WORKDAY\.INTL|XNPV|XIRR|SORT|SORTBY|FILTER|UNIQUE|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|VSTACK|HSTACK|TOCOL|TOROW|WRAPROWS|WRAPCOLS|EXPAND|TRANSPOSE|ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T)$/;
  // what hands on the days it is given, as their words here and as days in the file (step FN2): the first part of some, every part of others
  var HANDS1 = /^(INDEX|OFFSET|SORT|SORTBY|FILTER|UNIQUE|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|TOCOL|TOROW|WRAPROWS|WRAPCOLS|EXPAND|TRANSPOSE)$/, HANDS = /^(IF|IFS|IFERROR|IFNA|SWITCH|CHOOSE|XLOOKUP|VLOOKUP|HLOOKUP|LOOKUP|VSTACK|HSTACK)$/;
  // `isMix(c)` (steps FN2, DY1): whether column c holds days beside figures, which are words in the file and days here wherever cells are compared or looked for one by one (`all`: anywhere, a formula of several cells).
  // `isWord(c)`: a column of quarters, words in the file, and a day here to whatever takes one of them for a figure; `isTwo(columns)`: one day stands in them written two ways that are not alike here (1-2-26, 01-02-26).
  // What says another thing there goes as its result
  var CMPS = { "=": 1, "<>": 1, "<": 1, ">": 1, "<=": 1, ">=": 1 }, SEEKS = { MATCH: 1, XMATCH: 1, XLOOKUP: 1, VLOOKUP: 1, HLOOKUP: 1, LOOKUP: 1 }, ASKS = /^(COUNT|SUM|AVERAGE|MAX|MIN)IFS?$/,
    PLAINLY = /^(COUNTA|COUNTBLANK|ROWS?|COLUMNS?|INDEX|OFFSET|IF|IFS|IFERROR|IFNA|CHOOSE|LEN|LEFT|RIGHT|MID|UPPER|LOWER|PROPER|TRIM|CLEAN|CONCAT|CONCATENATE|TEXTJOIN|SUBSTITUTE|REPLACE|FIND|SEARCH|EXACT|ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T|ISBLANK|ISERROR|ISERR|ISNA|SUM|SORTBY|FILTER|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|TOCOL|TOROW|TRANSPOSE|VSTACK|HSTACK)$/;
  function reads(x, is) {      // the first answer `is` gives of the columns a part names or hands on
    var a, b, c, y = 0; if (!x) return 0; if (x.k === "one") return reads(x.a, is); if (x.k === "fn") { (HANDS1.test(x.n) ? x.args.slice(0, 1) : HANDS.test(x.n) ? x.args : []).forEach(function (z) { y = y || reads(z, is); }); return y; }
    a = x.k === "ref" ? x : x.k === "rng" ? x.a : null; b = x.k === "rng" ? x.b : x; if (a) for (c = Math.min(a.c, b.c); !y && c <= Math.max(a.c, b.c) && (a.all !== "row" || c < 200); c++) y = is(c) || 0; return y;
  }
  var KINDS1 = /^(ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T)$/;
  var BYLAND = /^\s*(?:[<>=]{1,2})?\s*\d{1,2}([-\/.])\d{1,2}\1\d{2,4}\s*$/;      // a condition's day in figures, day or month first by the country of whoever opens the file
  function dayLit(x) { return !!x && x.k === "s" && !!G.PORTAL.formula.dayOf(x.v); }      // a day written in the formula in quotes
  function first(x) { return x && x.k === "rng" && !x.a.all ? { k: "rng", a: x.a, b: { c: x.a.c } } : x; }      // of the cells VLOOKUP looks in, the first column
  var HOURLY = /^(COUNTA|COUNTBLANK|ROWS?|COLUMNS?|INDEX|OFFSET|IF|IFS|IFERROR|IFNA|CHOOSE|LEN|LEFT|RIGHT|MID|UPPER|LOWER|PROPER|TRIM|CLEAN|CONCAT|CONCATENATE|TEXTJOIN|SUBSTITUTE|REPLACE|FIND|SEARCH|EXACT|ISBLANK|ISERROR|ISERR|ISNA|HOUR|MINUTE|SECOND|TEXT|VALUE|TIMEVALUE)$/;      // what says the same of hours in words there (step FM2)
  function fmDayed(text, isDay, isMix, all, isWord, isTwo, isHour, isCode) {
    var hr = function (y) { return !!isHour && !!reads(y, isHour); }, coded = function (y) { return !isCode || !!reads(y, isCode); };
    var mix = function (y) { return !!isMix && !!reads(y, isMix); }, word = function (y) { return !!isWord && !!reads(y, isWord); }, says = function (y) { return y.k === "s" ? !dayLit(y) || !!G.PORTAL.formula.dayOf(y.v).q : !!word(y); };
    var hit = function (x) { if (!x) return false; if (x.k === "one") return hit(x.a); if (x.k === "fn") return HANDS1.test(x.n) ? hit(x.args[0]) || (x.n === "FILTER" && hit(x.args[2])) : HANDS.test(x.n) && x.args.some(hit); return !!reads(x, isDay); };
    var two = function (L) { var C = []; if (isTwo) L.forEach(function (y) { reads(y, function (c) { C.push(c); return 0; }); }); return C.length > 0 && isTwo(C); };
    var same = function (x) {      // whether the days it reads that are words there say the same there
      var A = x.args, w; if (x.k === "op") {
        if (CMPS[x.o] === 1 && (hr(x.a) || hr(x.b))) return false; if (CMPS[x.o] !== 1) return x.o === "&" || !(word(x.a) || word(x.b)); if (mix(x.a) || mix(x.b) || ((x.o === "=" || x.o === "<>") && two([x.a, x.b]))) return false;
        if (word(x.a) || word(x.b)) return (x.o === "=" || x.o === "<>") && says(x.a) && says(x.b); return !(dayLit(x.a) && /^(fn|op|n|neg|pct|call)$/.test(x.b.k)) && !(dayLit(x.b) && /^(fn|op|n|neg|pct|call)$/.test(x.a.k));
      }
      if (x.k === "neg" || x.k === "pct") return !word(x.a); if (x.k !== "fn") return true;
      if (all && A.some(mix)) return false; if (x.n === "SWITCH") return !A.some(function (y, i) { return (!i || i % 2 === 1) && (mix(y) || word(y)); }) && !two(A.filter(function (y, i) { return !i || i % 2 === 1; }));
      if (SEEKS[x.n]) { w = /^[VH]/.test(x.n) ? first(A[1]) : A[1]; if (hr(A[0]) || hr(w)) return false; if (mix(A[0]) || mix(w) || (dayLit(A[0]) && hit(w)) || two([A[0], w])) return false; if (!word(A[0]) && !word(w)) return true; w = x.n === "XLOOKUP" ? A[4] : x.n === "LOOKUP" ? { v: 1 } : A[x.n === "MATCH" || x.n === "XMATCH" ? 2 : 3]; return says(A[0]) && (x.n === "XLOOKUP" || x.n === "XMATCH" ? !w || w.k === "nil" || w.v === 0 : !!w && (w.v === 0 || w.v === false)); }
      // (step FM2) what a cell holds: a day is a figure there where it goes as one; a day among figures goes as words and is a figure here alone; a quarter is words on both sides. Two part numbers written differently go as one day and are counted apart here
      if (!HOURLY.test(x.n) && A.some(hr)) return false; if (KINDS1.test(x.n) && A.some(function (y) { return mix(y); })) return false; if (ASKS.test(x.n)) for (w = /IFS$/.test(x.n) && x.n !== "COUNTIFS" ? 1 : 0; w + 1 < A.length; w += 2) { var c = A[w + 1], by = c.k === "op" && c.o === "&" && c.a.k === "s"; if ((c.k === "ref" || (by && !/^\s*[<>](?!>)/.test(c.a.v))) && coded(A[w]) && two([A[w], by ? c.b : c])) return false; }
      if (ASKS.test(x.n) && A.some(function (y) { return y.k === "s" && BYLAND.test(y.v); }) && A.some(hit)) return false;
      if (!A.some(word)) return true;
      if (ASKS.test(x.n)) { w = /IFS$/.test(x.n) ? (x.n === "COUNTIFS" ? 0 : 1) : 0; return A.every(function (y, i) { var k = word(y), c = A[i + 1]; if (!k) return true; if (i < w || (w === 0 && !/IFS$/.test(x.n) && i === 2)) return !/^(AVERAGE|MAX|MIN)/.test(x.n); if ((i - w) % 2) return true; return !!c && (c.k === "s" ? !/^\s*[<>](?!>)/.test(c.v) : !!word(c)); }); }
      return PLAINLY.test(x.n);
    };
    var ok = function (x) {
      if (!x || typeof x !== "object") return true; if (!same(x)) return false;
      if (x.k === "fn") return x.args.every(function (y, i) { return ok(y) && (!hit(y) || (DAYFN.test(x.n) && !(x.n === "SUMIF" && (i === 2 || x.args.length < 3)) && !(x.n === "SUMIFS" && !i))); }) && !(/^COUNTIFS?$/.test(x.n) && x.args.some(hit) && x.args.some(function (y) { return y.k === "s" && /[*?]/.test(y.v); }));
      if (x.k === "op") return ok(x.a) && ok(x.b) && !((hit(x.a) || hit(x.b)) && (x.o === "&" || x.a.k === "s" || x.b.k === "s"));
      return x.k === "rng" || x.k === "ref" || ok(x.a);
    }; return ok(fmTree(text));
  }
  // what asks for cells themselves in a spreadsheet file, never for columns laid side by side (step DY1: a range whose columns stand apart in the view): it goes as its result
  var CELLS1 = /^(SUBTOTAL|AGGREGATE|COUNTBLANK|RANK(\.EQ|\.AVG)?|(COUNT|SUM|AVERAGE|MAX|MIN)IFS?|D(SUM|COUNTA?|AVERAGE|MAX|MIN|GET|PRODUCT|STDEVP?|VARP?))$/;
  function fmOut(text, at) {
    if (typeof text !== "string" || text.length > FILE_LEN + 1 || !fmKnown(text)) return null;
    if (/HSTACK/i.test(text) && I.fmSome(fmTree(text), function (y) { return y.k === "fn" && CELLS1.test(y.n) && y.args.some(function (z) { return z.k === "fn" && z.n === "HSTACK"; }); })) return null;
    var T = fmLex(text), out = "", i, t, F, nm, R, own = {}, shut = {}, deep = 0, j; if (!T || !T.length) return null; R = at && /:/.test(text) ? fileRows(text, at) : {}; if (at && at.cells && T.some(function (x) { return x.k === "ref" && x.all === "row"; })) return null;      // (a whole row has no end there that is its end here)
    // (step FN2) the names a formula gives itself, a function handed on by its name, a part that may be left out, and "@" and "#" have marks of their own in a file
    I.fmSome(fmTree(text), function (y) { if (y.k === "fn" && (y.n === "LET" || y.n === "LAMBDA")) y.args.forEach(function (z) { if (z.k === "nm" && z.n) own[z.n] = z.opt ? 2 : own[z.n] || 1; }); return false; });
    var after = function (k) {      // the last part of what "@" stands before: a cell, a run of cells, a function with its brackets
      var x = T[k], d = 0; if (x && x.k === "id") k++; else if (x && x.k === "ref") return T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === ":" ? k + 2 : k; for (; k < T.length; k++) { if (T[k].k !== "op") continue; if (T[k].v === "(") d++; else if (T[k].v === ")" && --d <= 0) return k; } return T.length - 1;
    };
    for (i = 0; i < T.length; i++) {
      t = T[i];
      if (t.k === "s") out += quote(t.v);
      else if (t.k === "n") out += text.slice(t.a, t.b);
      else if (t.k === "err") { if (FILE_ERR[t.v]) return null; out += t.v; }
      else if (t.k === "ref") { if (t.all ? (t.all === "col" ? t.c >= FILE_COLS : t.r >= FILE_ROWS) : t.c >= FILE_COLS || t.r >= FILE_ROWS) return null; nm = text.slice(t.a, t.b).toUpperCase() + (R[t.a] === undefined ? "" : "$" + (R[t.a] + 1)); if (T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === "#") { out += "_xlfn.ANCHORARRAY(" + nm + ")"; i++; } else out += nm; }
      else if (t.k === "id") {
        if (own[t.v]) out += (own[t.v] === 2 ? "_xlop." : "_xlpm.") + text.slice(t.a, t.b); else if (T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === "(") { F = FNS[t.v]; nm = F[4]; if (nm === false) return null; out += typeof nm === "string" ? nm : t.v; }
        else out += t.v === "TRUE" || t.v === "FALSE" ? t.v : "_xleta." + t.v;
      }
      else if (t.k === "op") {
        if (t.v === "@") { j = after(i + 1); shut[j] = (shut[j] || 0) + 1; out += "_xlfn.SINGLE("; continue; } if (t.v === "{") deep++; else if (t.v === "}") deep--; if (t.v === "[" || t.v === "]") continue;      // (a part in brackets: its mark says so)
        out += t.v === ";" && !deep ? "," : t.v;
      }
      else return null;
      while (shut[i]) { out += ")"; shut[i]--; }
    }
    return out;
  }
  // the part of a workbook that says a formula fills as many cells as its answer has (`cm` of its cell names it), put among its files
  function fileMeta(files) {
    var X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    files["xl/metadata.xml"] = X0 + '<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray"><metadataTypes count="1"><metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/></metadataTypes><futureMetadata name="XLDAPR" count="1"><bk><extLst><ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}"><xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/></ext></extLst></bk></futureMetadata><cellMetadata count="1"><bk><rc t="1" v="0"/></bk></cellMetadata></metadata>';
    files["[Content_Types].xml"] = files["[Content_Types].xml"].replace("</Types>", '<Override PartName="/xl/metadata.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml"/></Types>');
    files["xl/_rels/workbook.xml.rels"] = files["xl/_rels/workbook.xml.rels"].replace("</Relationships>", '<Relationship Id="rIdM" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata" Target="metadata.xml"/></Relationships>'); return files;
  }
  var F = G.PORTAL.formula; F.cards = PICKS.cards; F.parts = PICKS.parts; F.write = PICKS.write; F.told = PICKS.told; F.short = PICKS.short; F.words = PICKS.words;
  F.sentence = PICKS.sentence; F.form = PICKS.form; F.farFig = PICKS.farFig; F.term = PICKS.term; F.shown = PICKS.shown; F.refs = PICKS.refs; F.rise = PICKS.rise; F.insert = PICKS.insert;
  F.nameOf = PICKS.nameOf; F.isAll = PICKS.isAll; F.hold = PICKS.hold; F.out = on(fmOut); F.fileMeta = fileMeta; F.dayed = on(fmDayed); F.asked = PICKS.asked; F.heading = PICKS.heading;
  F.column = PICKS.column; F.letter = PICKS.letter; F.fixed = PICKS.fixed; F.full = PICKS.full; F.isFar = PICKS.isFar; F.others = PICKS.others; F.namesAt = PICKS.namesAt;
  F.farAt = PICKS.farAt; F.farPast = PICKS.farPast; F.farListed = PICKS.farListed; F.whyAway = PICKS.whyAway; F.lit = PICKS.lit; F.box = PICKS.box; F.whyKept = PICKS.whyKept;
  F.why = PICKS.why; F.about = PICKS.about; F.example = PICKS.example;
})();
