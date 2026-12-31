/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
*/
// The formula rules (PORTAL.formula). The engine itself, which works a formula out for slides, dashboards and the Data Factory alike, stands in packages/ground-formulas/src/formula.ts,
// with what each name answers written at its top; it is made here once, handed what it asks of the page, and hung name by name. This file is the first part of the canvas
// (templates/canvas/parts.txt), so it is read before the canvas wherever the canvas is read: the app, a downloaded file, the checks.
//
// Two things have not moved and stand here:
//   away(host), home, spoken, fars, far, farAreas, farFits, farRuns (steps FS2 and WB1b): a column or a cell of another data source, a term of its own
//   come, kept, bare, here, placed, tongues, dayNames (steps MS1b, WB1b, MN1 and MN2): a formula as a spreadsheet file holds it, become the app's own
// Both ask the engine for its readers of a formula (`inner`), never a second one of theirs.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // what the engine and the lines that stay here both look at: the place that knows the sources (`host`, handed in by `away`; null: none), and what the canvas handed in (`read`)
  var AT = { host: null, read: null };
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
  var FAR_ID = /^#([a-z0-9]{4,12})(?:~([a-z0-9]{1,12}))?$/, FAR_KEY = /^[a-z0-9_]{1,40}$/;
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
    var L = AT.host.list(), lo = farLow(name), me = own ? L.filter(function (x) { return x.id === own; })[0] : null, is = function (k) { return function (x) { return !!x[k] && farLow(x[k]) === lo; }; }, hit;
    hit = me && me.book ? L.filter(function (x) { return x.book === me.book && is("tab")(x); })[0] : null; if (hit) return hit.id;
    hit = L.filter(is("name"))[0]; if (hit) return hit.id; hit = L.filter(is("tab")); return hit.length === 1 ? hit[0].id : "";
  }
  // the tabs of one source from the one named first to the one named last, in their order ([] where they are not two tabs of one source)
  function farRun(a, b, own) {
    var L = AT.host.list(), by = function (id) { return L.filter(function (x) { return x.id === id; })[0]; }, A = by(farFind(a, own)), B = A && by(farFind(b, A.id)), T, i, j;
    if (!A || !B || !A.book || A.book !== B.book) return []; T = L.filter(function (x) { return x.book === A.book; }).sort(function (x, y) { return x.no - y.no; }); i = T.indexOf(A); j = T.indexOf(B);
    return T.slice(Math.min(i, j), Math.max(i, j) + 1).map(function (x) { return x.id; });
  }
  // (a cell named through a run of sheets is a range of one cell, B6:B6, so words in one of the sheets are passed by as in any range: a file's sum through sheets does the same)
  function runArea(area, b) { return b && area.indexOf(":") < 0 ? area + ":" + area : area; }
  function farShape(id) { return (AT.host && AT.host.shape && AT.host.shape(id)) || ""; }
  // ---- whose letters an address is said in (step WB1b, decision 9945; the coordinator, 25 December 2026). A person types the letters the source's page shows, and a page may show its columns in another
  // order than its sheet keeps them (one moved by its letter is a look) and columns of the reader's own after them; a term is kept by the sheet's own columns, so it stays with its column wherever that is
  // moved. The host's one list says both ways, `letters(id)`: { kept: [the sheet's column of each letter of the page, -1 one of the reader's own], shown: [the page's letter of each column of the sheet] },
  // null where they are the same. An area is said the other way only where its columns stand side by side in the same order there too:
  //   farCols(p, l)  -> the area through that list, null where it cannot be said so: the term is kept as it was typed under the mark OFF, which is no sheet's, so it says #REF! and why ("order")
  var OFF = "off";
  function farLetters(id) { return (AT.host && AT.host.letters && AT.host.letters(id)) || null; }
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
      if (!b && !ids[0]) { L = AT.host.list(); me = own ? L.filter(function (x) { return x.id === own; })[0] : null; e = farWas(function (x) { return x.key === "!" && (farLow(x.name) === farLow(a) || (!!x.tab && !!me && me.book === x.book && farLow(x.tab) === farLow(a))); }); if (e) ids = [e.id]; }      // a sheet taken out, written by the name it had: the same sheet, so it reads again once it is put back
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
    var L = AT.host.list(), q = L.filter(function (x) { return x.id === t.s; })[0], me = own && q && q.book ? L.filter(function (x) { return x.id === own; })[0] : null, e;
    if (q) return farBeside(farPage(t, alone), function (p) { return sheetSay(me && me.book === q.book && q.tab ? q.tab : q.name) + "!" + areaSay(p); });
    // a sheet that is there no longer by the name it had last, its own name for a tab of the same source: never the id the app keeps it by
    e = farWas(function (x) { return x.id === t.s; }); me = e && e.book && own ? L.filter(function (x) { return x.id === own; })[0] : null; return e ? sheetSay(me && me.book === e.book && e.tab ? e.tab : e.name) + "!" + areaSay(t.p) : null;
  }
  function farWas(is) { var l = (AT.host.past ? AT.host.past() : []).filter(is); return l.filter(function (x) { return x.key === "!"; })[0] || l[0] || null; }
  function farName(n, h) { return "'" + String(n).replace(/'/g, "''") + "'[" + String(h).replace(/\]/g, "]]") + "]"; }
  function farLow(t) { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }
  function farEach(text, fn) {                                          // each such term said anew: `fn(token)` its new words (null: as it stands)
    var T = fmLex(text), out = "", last = 0; if (!T) return text;
    T.forEach(function (t) { var w = t.k === "far" ? fn(t) : null; if (typeof w === "string") { out += text.slice(last, t.a) + w; last = t.b; } }); return out + text.slice(last);
  }
  function farHome(text, own) {
    if (!AT.host || typeof text !== "string" || !/^=/.test(text)) return text; if (text.indexOf("!") >= 0) text = farAtHome(text, own);
    if (!/(^|[^'])'(?!#[a-z0-9]{4,12}(?:~[a-z0-9]{1,12})?'[\[!])/.test(text)) return text;
    return farEach(text, function (t) { return t.s ? null : farPut(t.n, t.h); });
  }
  // the term two names stand for: a source and a column that are there, else the first that is gone and was last known so; null: none
  function farPut(n, h) {
    var q = AT.host.list().filter(function (x) { return farLow(x.name) === farLow(n); })[0], c = q && q.cols.filter(function (x) { return farLow(x.label) === farLow(h); })[0]; if (c) return farSay({ s: q.id, c: c.key });
    c = (AT.host.past ? AT.host.past() : []).filter(function (x) { return x.key !== "!" && farLow(x.name) === farLow(n) && farLow(x.head) === farLow(h); })[0]; return c ? farSay({ s: c.id, c: c.key }) : null;
  }
  // a term whose source or column is gone, by its last names; none where those names are another's now, so what is shown typed back is the same term
  function farPast(t) { var e = (AT.host && AT.host.past ? AT.host.past() : []).filter(function (x) { return x.id === t.s && x.key === t.c; })[0]; return e && farPut(e.name, e.head) === farSay(t) ? e : null; }
  function farSpoken(text, own) {
    if (!AT.host || typeof text !== "string" || text.indexOf("'#") < 0) return text; var L = AT.host.list();
    var any = false, to = farEach(text, function (t) { if (t.p) any = any || !!farLetters(t.s); if (t.p) return farAtSay(t, own, farAlone(text, t.a, t.b)) || "#REF!"; var q = t.s && L.filter(function (x) { return x.id === t.s; })[0], c = q && q.cols.filter(function (x) { return x.key === (AT.host.key ? AT.host.key(t.s, t.c) : t.c); })[0]; if (c) return farName(q.name, c.label); c = t.s && farPast(t); return c ? farName(c.name, c.head) : null; }); return any ? fmJoined(to) : to;
  }
  function fars(text) { var out = []; if (typeof text !== "string" || text.indexOf("'#") < 0) return out; (fmLex(text) || []).forEach(function (t) { if (t.k === "far" && t.s && !out.some(function (x) { return x[0] === t.s && x[1] === t.c; })) out.push([t.s, t.c]); }); return out; }
  // the engine: made once, handed what it asks of the outside
  var engine = G.PORTAL.cutCellsTableRules.formulaEngine({ at: AT, units: function () { return (G.PORTAL.ingest || {}).units; }, late: function () { return G.PORTAL.late; }, rules: function () { var C = G.PORTAL.cells; return C && C.rules; },
    now: function () { var d = new Date(); return [d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds()]; }, time: function () { return Date.now(); },
    farOf: farOf, farSay: farSay, areaOf: areaOf, FAR_AT: FAR_AT, NAME1: NAME1, sheetSay: sheetSay, farHome: farHome, farSpoken: farSpoken });
  var inner = engine.inner, on = inner.on, END = inner.END, FNS = inner.FNS, LATER = inner.LATER, LISTS = inner.LISTS, MAYBE = inner.MAYBE, REFS = inner.REFS, TONGUES = inner.TONGUES, colAZ = inner.colAZ, colNo = inner.colNo,
    fForm = inner.fForm, fStr = inner.fStr, fmJoined = inner.fmJoined, fmKnown = inner.fmKnown, fmLex = inner.fmLex, fmLive = inner.fmLive, fmSay = inner.fmSay, fmShift = inner.fmShift,
    fmSingle = inner.fmSingle, fmTree = inner.fmTree, isE = inner.isE, numSay = inner.numSay, refSay = inner.refSay, tongue = inner.tongue, words = inner.words;
  var NAMED = null, EXACT = null;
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
    var plain = f, keep = function (why) { return { fm: (said.indexOf("'#") >= 0 ? plain : said).slice(0, AT.read.LIMITS.fm), ff: 1, why: why }; };      // a kept figure shows the file's own words, never a term of this app
    if (f.length > AT.read.LIMITS.fm) return keep("read");
    if (f.indexOf("'#") >= 0) return keep("sheet");      // (no file writes a term of this app)
    var far0 = fmBeyond(f, o); if (far0.why) { said = plain = far0.f; return keep(far0.why); } f = far0.f; plain = far0.f0; if (f.length > AT.read.LIMITS.fm) return keep("read");      // names, a table's columns and other sheets, made the app's own first (step WB1b)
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
    o.names = false; said = g; if (fmKnown(g)) { var odd = fmOdd(fmTree(g), o); if (odd) return keep("part:" + odd); if (o.at) g = fmHere(f, g, o.at); if (!o.arr) g = fmSingle(g); return g.length > AT.read.LIMITS.fm ? keep("read") : { fm: g, ff: 0, why: "" }; }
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
  function tongueIds() { var out = []; Object.keys(TONGUES).forEach(function (l) { TONGUES[l][1].forEach(function (x, a) { TONGUES[l][3].forEach(function (y, b) { out.push(a || b ? l + "-" + a + b : l); }); }); }); return out; }
  // every name with the languages that write it so: `EXACT` as it is written, `NAMED` whatever its capitals and its full stop
  function allNames() {
    if (NAMED) return; NAMED = {}; EXACT = {}; ["en"].concat(tongueIds()).forEach(function (id) { var q = tongue(id) || { M: AT.read.RUNS_ON[1], m: AT.read.MON.concat(["Sept"]), D: AT.read.RUNS_ON[3], d: AT.read.RUNS_ON[2] };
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
  function fmTongues(sheets) { var was = AT.host; try { return tonguesOf(sheets); } catch (e) { Promise.reject(e); return sheets.map(function () { return { id: "en", still: [] }; }); } finally { AT.host = was; } }
  function tonguesOf(sheets) {
    allNames(); var BY = {}, BOX = {}; AT.host = { turn: function () { return 0; }, column: function () { return { why: "nocol" }; }, area: boxed };      // the other sheets' cells, as the file has them, while it is asked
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
        w = word(s, q[0], q[1]); if (!w) return; k = q[1]; seen = had[k] || (had[k] = { by: new Set(), n: 0, hit: 0 }); if (seen.n >= FEWER && (seen.by.has(w) || seen.by.size >= TRIES)) return; fig = !!AT.read.tnum(w); if (seen.n >= FEWER && fig && (none(w) || ++seen.hit > FEWER)) return; seen.by.add(w); seen.n++;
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
    function fits(s, q, id) { var x = told(s, q, id), n; if (typeof x !== "number") return x === q.w; n = AT.read.tnum(q.w); return !!n && Math.abs(n.v - x) <= 1e-9 * Math.max(1, Math.abs(x)); }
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
  G.PORTAL.formula = {
    reads: engine.reads, come: on(fmCome), headed: engine.headed, kept: on(fmKept), tcalc: engine.tcalc, tres: engine.tres, tput: engine.tput, has: engine.has, columns: engine.columns,
    live: engine.live, tongues: on(fmTongues), dayNames: on(function (text) { var o = {}; return MAYBE.test(text) && fmKnown(text) && (fmOdd(fmTree(text), o), !!o.names); }), moved: engine.moved,
    viewed: engine.viewed, counting: engine.counting, grown: engine.grown, went: engine.went, stays: engine.stays, sorted: engine.sorted, turned: engine.turned, slid: engine.slid,
    carried: engine.carried, here: on(fmHere), spilt: engine.spilt, wide: engine.wide, before: engine.before, fills: engine.fills, asWas: engine.asWas, newly: engine.newly,
    byCells: engine.byCells, bare: on(fmBare), single: engine.single, byWhy: engine.byWhy, known: engine.known, placed: on(fmPlaced), ranks: engine.ranks, steps: engine.steps,
    shift: engine.shift, snap: engine.snap, follow: engine.follow, dated: engine.dated, day: engine.day, dayOf: engine.dayOf, hour: engine.hour, code: engine.code, part: engine.part,
    looks: engine.looks, names: engine.names, errors: engine.errors, addr: engine.addr, at: engine.at, lex: engine.lex, say: engine.say, ref: engine.ref, colNo: engine.colNo, colAZ: engine.colAZ,
    numSay: engine.numSay, all: engine.all, after: engine.after, looked: engine.looked, more: engine.more, waited: engine.waited, born: engine.born, ready: engine.ready, came: engine.came,
    lost: engine.lost, later: engine.later, away: function (host) { AT.host = host || null; }, home: on(farHome), spoken: on(farSpoken), fars: on(fars), far: farSay, farAreas: on(farAreas),
    farFits: farFits, farRuns: farRuns, paced: engine.paced
  };
  /*app<*/
  // what the picks and the words of a formula ask of the engine (templates/fpicks.js, read after the first screen with the card: step FS2)
  G.PORTAL.formula.inner = {
    host: function () { return AT.host; }, limits: inner.limits, on: on, FNS: FNS, colAZ: colAZ, farHome: farHome, farFind: farFind, farLow: farLow, farName: farName, farPast: farPast,
    farSay: farSay, farSpoken: farSpoken, fmKnown: fmKnown, fmLex: fmLex, fmShift: fmShift, fmSome: fmSome, fmTree: fmTree, numSay: numSay, refSay: refSay, tnum: inner.tnum };
  /*>app*/
})();
