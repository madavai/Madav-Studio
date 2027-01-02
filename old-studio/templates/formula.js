/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
*/
// The formula rules (PORTAL.formula). The engine itself, which works a formula out for slides, dashboards and the Data Factory alike, stands in packages/ground-formulas/src/formula.ts,
// with what each name answers written at its top; it is made here once, handed what it asks of the page, and hung name by name. This file is the first part of the canvas
// (templates/canvas/parts.txt), so it is read before the canvas wherever the canvas is read: the app, a downloaded file, the checks.
//
// A column or a cell of another data source, a term of its own (home, spoken, fars, far, farAreas, farFits, farRuns), stands in packages/ground-links/src/formula-term-names-another.ts.
// A formula as a spreadsheet file holds it, become the app's own (come, kept, bare, here, placed, tongues), and the language a workbook writes its months in stand in
// packages/ground-reading/src. All are made here once.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // what the engine and the lines that stay here both look at: the place that knows the sources (`host`, handed in by `away`; null: none), and what the canvas handed in (`read`)
  var AT = { host: null, read: null };
  // a term that names another source or tab: made first, for the engine is handed eight names of it as it is made, and then hands its own readers back (`reads`), once
  var terms = G.PORTAL.cutCellsTableRules.sourceTerms({ at: AT }), farHome = terms.farHome, farSay = terms.farSay, farSpoken = terms.farSpoken;
  // the engine: made once, handed what it asks of the outside
  var engine = G.PORTAL.cutCellsTableRules.formulaEngine({ at: AT, units: function () { return (G.PORTAL.ingest || {}).units; }, late: function () { return G.PORTAL.late; }, rules: function () { var C = G.PORTAL.cells; return C && C.rules; },
    now: function () { var d = new Date(); return [d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds()]; }, time: function () { return Date.now(); },
    farOf: terms.farOf, farSay: farSay, areaOf: terms.areaOf, FAR_AT: terms.FAR_AT, NAME1: terms.NAME1, sheetSay: terms.sheetSay, farHome: farHome, farSpoken: farSpoken });
  var inner = engine.inner, on = inner.on, FNS = inner.FNS, MAYBE = inner.MAYBE, colAZ = inner.colAZ, fmKnown = inner.fmKnown, fmLex = inner.fmLex, fmShift = inner.fmShift, fmTree = inner.fmTree, numSay = inner.numSay, refSay = inner.refSay;
  terms.reads(inner);
  // a formula as a spreadsheet file holds it, become the app's own, and the language a workbook writes its months in: packages/ground-reading/src/formula-file-taken.ts and
  // formula-language-workbook-writes.ts. Each is made once, handed the engine's readers and the links' helpers
  var taken = G.PORTAL.cutCellsTableRules.fileFormula({ at: AT, engine: inner, links: terms });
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
    lost: engine.lost, later: engine.later, away: function (host) { AT.host = host || null; }, home: on(farHome), spoken: on(farSpoken), fars: on(terms.fars), far: farSay, farAreas: on(terms.farAreas),
    farFits: terms.farFits, farRuns: terms.farRuns, paced: engine.paced
  };
  /*app<*/
  // what the picks and the words of a formula ask of the engine (templates/fpicks.js, read after the first screen with the card: step FS2)
  G.PORTAL.formula.inner = {
    host: function () { return AT.host; }, limits: inner.limits, on: on, FNS: FNS, colAZ: colAZ, farHome: farHome, farFind: terms.farFind, farLow: terms.farLow, farName: terms.farName, farPast: terms.farPast,
    farSay: farSay, farSpoken: farSpoken, fmKnown: fmKnown, fmLex: fmLex, fmShift: fmShift, fmSome: fmSome, fmTree: fmTree, numSay: numSay, refSay: refSay, tnum: inner.tnum };
  /*>app*/
})();
