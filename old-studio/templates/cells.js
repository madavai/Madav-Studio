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
// The rules have moved. How a sheet is held, and what each name answers, stands at the top of packages/ground-sheet/src/cells.ts; how a sheet is drawn, its groups made
// by hand, its columns that calculate, its totals and its tidying in packages/ground-sheet/src/cells-app-alone.ts: a downloaded file carries none of those. What is left
// here makes both, once, hands in what they ask of the page, and hangs what they answer.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // the sentences of why something cannot be done (packages/ground-words, src/cells-sentences.ts); the acts that tidy columns, which the rules of the app alone fill
  var SAY = G.PORTAL.cutCellsTableRules.SHEET_WHY, TIDIES = {};
  function C() { return G.PORTAL.canvas; }
  function F() { return G.PORTAL.formula; }
  function TR() { return G.PORTAL.cells.rules; }                    // a table's rules (below): the one cleaner of a cell and of a table's values
  // The sheet itself has moved (packages/ground-sheet, src/cells.ts): how it is held, what a cell holds, says and wears, and every change a person makes to it. It is
  // read before the canvas, in the script of a table's rules, and made once, here. What it asks of the canvas, the formula engine, a table's rules and the page is
  // handed in and asked each time a rule runs, as before. The names hung below are taken back
  var SHEET = G.PORTAL.cutCellsTableRules.cellsSheet({
    canvas: C, formula: F, rules: TR, SAY: SAY, TIDIES: TIDIES, chance: function () { return Math.random(); },
    page: {
      shell: function () { return G.PORTAL.shell; }, grid: function () { return G.PORTAL.grid; }, plot: function () { return G.PORTAL.plot; }, names: function () { return G.PORTAL.names; },
      exact: function () { return G.PORTAL.exact; }, ingest: function () { return G.PORTAL.ingest; }, cells: function () { return G.PORTAL.cells; }
    }
  });
  var flat = SHEET.flat, sheet = SHEET.sheet, more = SHEET.more, blank = SHEET.blank, moved = SHEET.moved, reread = SHEET.reread, rows = SHEET.rows,
    cols = SHEET.cols, figuresOf = SHEET.figuresOf, cell = SHEET.cell, raw = SHEET.raw, look = SHEET.look, width = SHEET.width, height = SHEET.height,
    heightsOf = SHEET.heightsOf, holds = SHEET.holds, has = SHEET.has, colId = SHEET.colId, rich = SHEET.rich, merges = SHEET.merges, values = SHEET.values,
    lies = SHEET.lies, lying = SHEET.lying, shown = SHEET.shown, result = SHEET.result, area = SHEET.area, shows = SHEET.shows, reaches = SHEET.reaches,
    table = SHEET.table, select = SHEET.select, box = SHEET.box, shifts = SHEET.shifts, rowNow = SHEET.rowNow, body = SHEET.body, find = SHEET.find,
    tells = SHEET.tells, tone = SHEET.tone, edges = SHEET.edges, groups = SHEET.groups, subtotal = SHEET.subtotal, averages = SHEET.averages,
    divides = SHEET.divides, divSay = SHEET.divSay, divTotals = SHEET.divTotals, averagedIn = SHEET.averagedIn, addedOf = SHEET.addedOf,
    averagesOf = SHEET.averagesOf, order = SHEET.order, said = SHEET.said, text = SHEET.text, letters = SHEET.letters, fit = SHEET.fit, wide = SHEET.wide,
    act = SHEET.act, roomed = SHEET.roomed, why = SHEET.why;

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
  // the sign before a cell's words, a path of 12 by 12: the arrows by value, and by goal a tick, a diamond (a line would read as a minus) or a warning, never the colour alone
  function signOf(s) { return { up: "M6 1.5L11 10H1z", down: "M6 10.5L1 2h10z", ok: "M1.2 6.5L2.7 5l2 2 4.6-4.7 1.5 1.5-6.1 6.2z", near: "M6 1L11 6 6 11 1 6z", behind: "M6 .8L11.6 11H.4zM5.3 4.2l.2 3.3h1l.2-3.3zM5.4 8.4v1.2h1.2V8.4z" }[s] || "M2 1.5L10.5 6 2 10.5z"; }
  // the rules themselves have moved (step 43: packages/ground-sheet; how a figure and a day are read and written, step 30: packages/ground-figures). What they ask of this file and of the
  // page is handed in here, and asked each time a rule runs, as before; what they ask of the canvas the canvas hands in (`reads`). They are read before the canvas, as a script of their own
    return G.PORTAL.cutCellsTableRules.cellsTableRules({
      averagedIn: averagedIn, averagesOf: averagesOf, addedOf: addedOf, HAIR: HAIR, FIRM: FIRM, RULE: RULE, TSTYLES: TSTYLES, TSTYLE: TSTYLE, signOf: signOf,
      page: {
        SIGNS: function () { return G.PORTAL.SIGNS; }, sign: function () { return G.PORTAL.sign; }, shell: function () { return G.PORTAL.shell; }, formula: function () { return G.PORTAL.formula; }, howmade: function () { return G.PORTAL.howmade; },
        goal: function () { return G.PORTAL.goal; }, filters: function () { return G.PORTAL.filters; }, kpiHost: function () { return G.PORTAL.kpiHost; }, cells: function () { return G.PORTAL.cells; }
      }
    });
  }
  G.PORTAL.cells = { divides: divides, divSay: divSay, divTotals: divTotals, lies: lies, lying: function (s, near) { return lying(s, near); }, shown: shown, roomed: roomed, area: area, moved: moved, shifts: shifts, rowNow: rowNow, reread: reread, sheet: sheet, table: table, more: more, blank: blank, rows: rows, cols: cols, cell: cell, raw: raw, reaches: reaches, look: look, shows: shows, flat: flat, result: result, has: has, holds: holds, merges: merges, values: values, rich: rich, body: body, tells: tells, tone: tone, edges: edges, groups: groups, subtotal: subtotal, averages: averages, figuresOf: figuresOf, order: order, find: find, width: width, height: height, heights: heightsOf,
    select: select, box: box, act: act, why: why, said: said, text: text, fit: fit, letters: letters, wide: wide, colId: colId, visits: SHEET.visits, rules: tableRules() };
  /*app<*/
  // The rules a downloaded file leaves out: a script of their own (cells-app-alone.js), which the page alone reads, before the canvas. They are made once, here, of the
  // made sheet: what the two remember together stands there once. What they answer is hung beside the rest, and what the sheet itself asks of them is handed to it
  var ALONE = G.PORTAL.cutCellsAppAlone.cellsAppAlone(SHEET, {
    canvas: C, formula: F, rules: TR, SAY: SAY, GROW: G.PORTAL.cutCellsAppAlone.COLUMN_WHY, TIDIES: TIDIES, white: "#FFFFFF",
    page: {
      exact: function () { return G.PORTAL.exact; }, ingest: function () { return G.PORTAL.ingest; },
      empty: function (t) { return G.PORTAL.profile.empty(t); }, written: function (t) { return G.PORTAL.profile.written(t); }, alike: function (l) { return G.PORTAL.profile.alike(l); },
      sourced: function () { return !!G.PORTAL.sources; }, header: function (t) { return G.PORTAL.sources.header(t); }, mix: function (l) { return G.PORTAL.ledger.mix(l); }
    }
  });
  Object.assign(G.PORTAL.cells, ALONE.names); SHEET.theirs(ALONE.theirs);
  /*>app*/
})();
