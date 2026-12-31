/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
*/
// The formula rules (PORTAL.formula). The engine itself, which works a formula out for slides, dashboards and the Data Factory alike, stands in packages/ground-formulas/src/formula.ts,
// with what each name answers written at its top; it is made here once, handed what it asks of the page, and hung name by name. This file is the first part of the canvas
// (templates/canvas/parts.txt), so it is read before the canvas wherever the canvas is read: the app, a downloaded file, the checks.
//
// One thing has not moved and stands here:
//   away(host), home, spoken, fars, far, farAreas, farFits, farRuns (steps FS2 and WB1b): a column or a cell of another data source, a term of its own
// It asks the engine for its readers of a formula (`inner`), never a second one of its own. A formula as a spreadsheet file holds it, become the app's own (come, kept, bare, here,
// placed, tongues), and the language a workbook writes its months in stand in packages/ground-reading/src; both are made here once.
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
  var inner = engine.inner, on = inner.on, END = inner.END, FNS = inner.FNS, LISTS = inner.LISTS, MAYBE = inner.MAYBE, colAZ = inner.colAZ, colNo = inner.colNo,
    fmJoined = inner.fmJoined, fmKnown = inner.fmKnown, fmLex = inner.fmLex, fmShift = inner.fmShift, fmTree = inner.fmTree, numSay = inner.numSay, refSay = inner.refSay;
  // a formula as a spreadsheet file holds it, become the app's own, and the language a workbook writes its months in: packages/ground-reading/src/formula-file-taken.ts and
  // formula-language-workbook-writes.ts. Each is made once, handed the engine's readers and what stands here of the links (they stay here until the links move)
  var taken = G.PORTAL.cutCellsTableRules.fileFormula({ at: AT, engine: inner, links: { fmMask: fmMask, sheetSay: sheetSay, sheetEach: sheetEach, runArea: runArea, NAME1: NAME1, AREA_RE: AREA_RE } });
  var fmSome = taken.some, fmOdd = taken.odd, tongues = G.PORTAL.cutCellsTableRules.workbookLanguage({ at: AT, come: taken.come, some: taken.some, engine: inner }).tongues;
  G.PORTAL.formula = {
    reads: engine.reads, come: on(taken.come), headed: engine.headed, kept: on(taken.kept), tcalc: engine.tcalc, tres: engine.tres, tput: engine.tput, has: engine.has, columns: engine.columns,
    live: engine.live, tongues: on(tongues), dayNames: on(function (text) { var o = {}; return MAYBE.test(text) && fmKnown(text) && (fmOdd(fmTree(text), o), !!o.names); }), moved: engine.moved,
    viewed: engine.viewed, counting: engine.counting, grown: engine.grown, went: engine.went, stays: engine.stays, sorted: engine.sorted, turned: engine.turned, slid: engine.slid,
    carried: engine.carried, here: on(taken.here), spilt: engine.spilt, wide: engine.wide, before: engine.before, fills: engine.fills, asWas: engine.asWas, newly: engine.newly,
    byCells: engine.byCells, bare: on(taken.bare), single: engine.single, byWhy: engine.byWhy, known: engine.known, placed: on(taken.placed), ranks: engine.ranks, steps: engine.steps,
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
