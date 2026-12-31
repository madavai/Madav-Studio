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
// How a sheet is held, and what each name answers, stands where those rules have moved: at the top of packages/ground-sheet/src/cells.ts. What is left here is how a
// sheet is drawn, its groups made by hand, its columns that calculate, its totals and its tidying: a downloaded file carries none of it (between the marks below).
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var SAY = { least: "A sheet keeps at least one row and one column.", colour: "That is not a colour this sheet can use.", merged: "A merged cell is in the way: split it first.",
    under: "What was pasted under a merged cell was left out.", cur: "A currency is its three letters (USD, EUR, GBP…).", ends: "The header and the total row always show: choose rows under the header row.", keep: "A table keeps at least one column showing.",
    hideRow: "A merged cell reaches across rows: split it before hiding rows.", hideCol: "A merged cell reaches across these columns: split it before hiding them.", filter: "A filter needs a header row and a row under it.", filterTall: "Rows with a merged cell across them are not filtered: split it first.",
    mergeLeft: "Cells across rows are not merged while a filter is on: clear the filter first.", left: "Rows the filter leaves out stand among these: clear the filter first.",
    low: "The headings of this sheet stand under other rows, so its rows are not sorted, filtered or cleared of duplicates here.",
    sortTall: "Rows with a merged cell across them are not sorted: split it first.", sortLone: "A formula here reads another row by its place, among typed cells: sorted, it would be wrong. Give it a column of its own first.", sortFew: "Nothing to sort: it takes two rows or more under the header row.",
    groupTall: "Rows with a merged cell across them are not grouped: split it first.", groupFew: "It takes two rows or more under the header row to group them.", list: "A list needs one value at the least: write them with commas between them.",
    apart: "Drop them clear of where they stand, or above or below in the same columns.", one: "Several ranges are chosen: choose one to copy, move or fill it.", worked: "This column is worked out from the others: it is changed in its card.", cols: "Choose at least one column.", sign: "Type the sign the words are split at.",
    foot: "The total row stays the last row.", tieNone: "Choose rows under the headings to group them.", tieCross: "These would cut through a group that stands there: ungroup it first.", tieSame: "These are a group already.", tieDeep: "Groups stand seven deep at the most.", tieLeft: "The other columns are folded away: open a group first.", tieAll: "It holds every column that shows: show another one first.", tieMerged: "A merged cell stands half in it: split it first, or choose all of it.",
    tieBy: "The rows are grouped by a column: take that off first.", tieSort: "Rows grouped by hand keep their places: ungroup them first.", untie: "No group is chosen.", stands: "Something stands where the total would go: nothing was written over.", summed: "Its total stands there already.", oneRow: "Here a look goes on whole columns: a newer file could not keep that of one row.", rowLook: "A newer file keeps the look of a column, not of a row: choose columns, or the row of headings.", inHand: "This cell holds something: choose the figures, or the empty cell under or beside them.", noFigures: "No figures there: choose figures, or the empty cell under or beside them.", footTyped: "This is the total row: a figure typed here is no row of the data.",
    places: "This formula counts the columns as the source keeps them, not as they show now.", fileSays: "The file says {a} here; the app\u2019s own formula says the figure that shows.",
    lies: "This cell belongs to the answer of {a}. Change the formula there.", liesMove: "The answer of {a} lies over these columns: move them all together.", liesPut: "The answer of {a} lies over these columns: put the new one before or after them.", liesSort: "The answer of {a} lies over these rows, beside words typed there: give it columns of its own first.", copied: "The copies answer as the formula they come from does, the way it was written. \u201cWork it out anew\u201d in the panel for formulas changes them.", liesBy: "This column is the answer of {a} and stands in its own order: use SORT in the formula." }, TIDIES = {};
  function C() { return G.PORTAL.canvas; }
  function F() { return G.PORTAL.formula; }
  function TR() { return G.PORTAL.cells.rules; }                    // a table's rules (below): the one cleaner of a cell and of a table's values
  // The sheet itself has moved (packages/ground-sheet, src/cells.ts): how it is held, what a cell holds, says and wears, and every change a person makes to it. It is
  // read before the canvas, in the script of a table's rules, and made once, here. What it asks of the canvas, the formula engine, a table's rules and the page is
  // handed in and asked each time a rule runs, as before. The names the lines below use are taken back; `hit` and `AWAY`, which are given another value from here,
  // stand there alone and are asked and set there (`SHEET.hit`). `stayed` stays until its old fault is mended (step 293): it asks for a name nobody declares
  var SHEET = G.PORTAL.cutCellsTableRules.cellsSheet({
    canvas: C, formula: F, rules: TR, SAY: SAY, TIDIES: TIDIES, chance: function () { return Math.random(); },
    page: {
      shell: function () { return G.PORTAL.shell; }, grid: function () { return G.PORTAL.grid; }, plot: function () { return G.PORTAL.plot; }, names: function () { return G.PORTAL.names; },
      exact: function () { return G.PORTAL.exact; }, ingest: function () { return G.PORTAL.ingest; }, cells: function () { return G.PORTAL.cells; }
    }
  });
  var see = SHEET.see, flat = SHEET.flat, isFm = SHEET.isFm, sheet = SHEET.sheet, more = SHEET.more, blank = SHEET.blank, val = SHEET.val,
    moved = SHEET.moved, reread = SHEET.reread, rows = SHEET.rows, cols = SHEET.cols, figuresOf = SHEET.figuresOf, cell = SHEET.cell, raw = SHEET.raw,
    look = SHEET.look, width = SHEET.width, height = SHEET.height, heightsOf = SHEET.heightsOf, holds = SHEET.holds, has = SHEET.has, colId = SHEET.colId,
    rich = SHEET.rich, merges = SHEET.merges, values = SHEET.values, lies = SHEET.lies, lying = SHEET.lying, shown = SHEET.shown, result = SHEET.result,
    area = SHEET.area, shows = SHEET.shows, reaches = SHEET.reaches, table = SHEET.table, select = SHEET.select, box = SHEET.box, shifts = SHEET.shifts,
    rowNow = SHEET.rowNow, body = SHEET.body, inOrder1 = SHEET.inOrder1, find = SHEET.find, tells = SHEET.tells, tone = SHEET.tone, edges = SHEET.edges,
    groups = SHEET.groups, subtotal = SHEET.subtotal, averages = SHEET.averages, divides = SHEET.divides, divSay = SHEET.divSay, divTotals = SHEET.divTotals,
    averagedIn = SHEET.averagedIn, addedOf = SHEET.addedOf, averagesOf = SHEET.averagesOf, order = SHEET.order, said = SHEET.said, text = SHEET.text,
    letters = SHEET.letters, fit = SHEET.fit, wide = SHEET.wide, act = SHEET.act, roomed = SHEET.roomed, why = SHEET.why;

  // what was typed over cells of such a column stays where it stands as well, and that is said: after the sort `a` of `s` ("" when there is none)
  function stayed(s, a) {
    var B = body(s, a.head), out = []; for (var c = 0; c < s.m; c++) {
      if (!inOrder1(s, c, a.head)) continue; var n = 0; for (var r = B[0]; r < B[1]; r++) { var v = val(s, r, c); if (!isFm(v) && /\S/.test(typeof v === "string" ? v : v.t)) n++; } see(B[1] - B[0]); if (!n) continue;
      var name = String(shows(s, 0, c)).trim() || F().colAZ(c); out.push(n === 1 ? "1 typed figure in " + name + " stayed in its place." : apartBy3(String(n)) + " typed figures in " + name + " stayed in their places.");
    }
    return out.slice(0, 2).join(" ");
  }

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
  // the names of the sheet itself (packages/ground-sheet) that only the lines a downloaded file leaves out use
  var BAND = SHEET.BAND, ANY = SHEET.ANY, ANYS = SHEET.ANYS, SRC = SHEET.SRC, whole = SHEET.whole, words = SHEET.words, kinds = SHEET.kinds,
    tally = SHEET.tally, counts = SHEET.counts, kept = SHEET.kept, wears = SHEET.wears, BARE = SHEET.BARE, MOST = SHEET.MOST, wornBy = SHEET.wornBy,
    eff = SHEET.eff, same = SHEET.same, clad = SHEET.clad, typed = SHEET.typed, plain = SHEET.plain, inches = SHEET.inches, places = SHEET.places,
    noughts = SHEET.noughts, isSheet = SHEET.isSheet, make = SHEET.make, next = SHEET.next, inOrder = SHEET.inOrder, spelled = SHEET.spelled,
    bandOf = SHEET.bandOf, runsTo = SHEET.runsTo, whereTo = SHEET.whereTo, koOf = SHEET.koOf, toKept = SHEET.toKept, fmSeen = SHEET.fmSeen, fmOf = SHEET.fmOf,
    powered = SHEET.powered, waysSaid = SHEET.waysSaid, through = SHEET.through, reach = SHEET.reach, hiddenGo = SHEET.hiddenGo, under = SHEET.under,
    CALC = SHEET.CALC, TWIN = SHEET.TWIN, fillsOf = SHEET.fillsOf, spill = SHEET.spill, source = SHEET.source, footOver = SHEET.footOver,
    leftOut = SHEET.leftOut, calc = SHEET.calc, thrown = SHEET.thrown, carry = SHEET.carry, otherwise = SHEET.otherwise, pIns = SHEET.pIns, pDel = SHEET.pDel,
    pMov = SHEET.pMov, went = SHEET.went, among = SHEET.among, trOf = SHEET.trOf, knit = SHEET.knit, rowsDone = SHEET.rowsDone, wider = SHEET.wider,
    settled = SHEET.settled, insert = SHEET.insert, span = SHEET.span, remove = SHEET.remove, move = SHEET.move, grown = SHEET.grown, open = SHEET.open,
    set = SHEET.set, done = SHEET.done, boxOf = SHEET.boxOf, meets = SHEET.meets, boxesOf = SHEET.boxesOf, boxes0 = SHEET.boxes0, runs = SHEET.runs,
    over = SHEET.over, places1 = SHEET.places1, apartBy = SHEET.apartBy, marked = SHEET.marked, partOf = SHEET.partOf, styleOf = SHEET.styleOf,
    inside = SHEET.inside, byTotal = SHEET.byTotal, ruleAt = SHEET.ruleAt, tall = SHEET.tall, ordered = SHEET.ordered, dyes = SHEET.dyes,
    dyesIn = SHEET.dyesIn, dyed = SHEET.dyed, under1 = SHEET.under1, says1 = SHEET.says1, asunder = SHEET.asunder, aparts = SHEET.aparts,
    TAKESAPART = SHEET.TAKESAPART, figured1 = SHEET.figured1, joins = SHEET.joins, whySort = SHEET.whySort, liesSaid = SHEET.liesSaid, full = SHEET.full,
    WORKS = SHEET.WORKS, bandOfFacts = SHEET.bandOfFacts, inBand = SHEET.inBand, CUTS = SHEET.CUTS, pieces = SHEET.pieces, wordy = SHEET.wordy,
    offer = SHEET.offer, readAs = SHEET.readAs, writes = SHEET.writes, stood = SHEET.stood, filterOf = SHEET.filterOf, filterAs = SHEET.filterAs,
    figd = SHEET.figd, sparks = SHEET.sparks, facts = SHEET.facts, columns = SHEET.columns, gsaid = SHEET.gsaid, filed = SHEET.filed,
    asFigures = SHEET.asFigures, figured = SHEET.figured, reads = SHEET.reads, isUnder = SHEET.isUnder, isGroup = SHEET.isGroup, dividedIn = SHEET.dividedIn,
    divAt = SHEET.divAt, divHeld = SHEET.divHeld, averaged = SHEET.averaged, subcell = SHEET.subcell, asks = SHEET.asks, kept9 = SHEET.kept9,
    sorts = SHEET.sorts, ACTS = SHEET.ACTS, follow = SHEET.follow, asOne = SHEET.asOne, steps = SHEET.steps, crosses = SHEET.crosses, within = SHEET.within,
    owner = SHEET.owner, copied = SHEET.copied, footRow = SHEET.footRow, ADDNO = SHEET.ADDNO, addText = SHEET.addText, addSums = SHEET.addSums,
    addAlone = SHEET.addAlone, addsUp = SHEET.addsUp, addsAlike = SHEET.addsAlike, addsHeld = SHEET.addsHeld, addsKnown = SHEET.addsKnown,
    addsKept = SHEET.addsKept, addsSaid = SHEET.addsSaid, addsTo = SHEET.addsTo, perNoted = SHEET.perNoted, sumsUnits = SHEET.sumsUnits,
    footTyped = SHEET.footTyped, looks = SHEET.looks;
  // ---- how a sheet is drawn (step TE2b of the one table engine; the owner, 23 December 2026: "the look and feel in the data source should be the same when
  // the sheet is added in slides or the dashboard"): the answer the canvas's `tview`, `tsay` and `tlook` give for a whole table, asked for the one line
  // and the one cell that come into view. The check holds the two alike, cell by cell; TE4 makes a slide's table ask these. In the app alone: a downloaded file draws no sheet until TE4.
  //   plan(s) -> null where every row shows in its place; else the lines the sheet is drawn in: { n, row: the row of each (-1: a group's subtotals), sub: { line: its
  //              group }, groups: whether there are any, rows: the rows of the body that show, open: those of the groups that are open, list: the groups, at(r): the line row r stands in (or the next one that shows), has(r):
  //              whether it shows, left(r): whether it is hidden or filtered out (a row of a group that is shut is not) }. Kept until a hidden row, a filter, the grouping or a cell of the column it reads changes: a cell typed in
  //              a filter's column moves no line until the filter is pressed again (step TE2c)
  //   merged(s, r, c) -> the merged cell a place belongs to, [row, column, rows, columns], or null
  //   framed(s, box) -> the box grown until no merged cell is cut by it, as every act takes it
  //   dressed as a table (`asTable(s)`): the sheet says a style or a part of one; else its lines and its heading row are its frame's own
  //   draws(s, r, c, o) -> { says: `tells`, K: the cell of `tlook` ({ part, fill, fill2, ink, bold, dark, bar?, icon?, spark?, lit? }), bg: [its fill over the ground, the
  //              second colour's], f: its own look, runs, num: it stands at the right, line: { t, r, b, l } the lines round it, each { c, a, w, d } or null }
  //              `r` a row or a group; `o` { P: the palette (PORTAL.canvas.palette), ground: "#RRGGBB", dark: the app's dark face (colours typed for a white ground are brought
  //              over by the canvas's `reface`), plan, line: its line (bands), up, down: the rows or groups before and after it (null: none), hand: only the lines set by
  //              hand, late: what its whole column would have to be read for left out (`owed`, `warm`), heads: the first row is the headings where the sheet says nothing of a header row }
  //   inkOn(K, colour, P) -> a colour of words on that cell, white where it cannot be read there
  var PLANS = new WeakMap(), PLANNED = null;
  function lined(a, b) { return a === b || (!!a && !!b && a.length === b.length && a.every(function (r, i) { return r === b[i]; })); }
  function plan(s) {
    var V = values(s), fl = V.fr && V.fl; var shutR = s.og && s.og.r ? shutRows(s) : null; if (!V.hr && !V.gb && !fl && !shutR) return null; if (PLANS.has(s)) return PLANS.get(s);
    var cs = [].concat(V.gb || []).map(function (x) { return s.co[x.c]; }), L = PLANNED, live = cs.some(function (x) { return s.ct[0][x] > 0; });
    if (L && !live && lined(L.V.hr, V.hr) && L.V.head === V.head && L.V.total === V.total && L.V.fr === V.fr && same(L.V.fl, V.fl) && same(L.V.gb, V.gb) && L.mg === s.mg && L.og === s.og && L.tr === s.tr && L.bands.length === s.bands.length && s.bands.every(function (b, k) { see(1); return b === L.bands[k] || (b.n === L.bands[k].n && b.x === L.bands[k].x && cs.every(function (x) { return b.c[x] === L.bands[k].c[x]; })); })) { L.bands = s.bands; PLANS.set(s, L.p); return L.p; }
    var rows = order(s), B = body(s), G = groups(s, rows), row = [], key = [], sub = {}, open = [], i = 0, add = function (r, k) { row.push(r); key.push(k); };
    if (B[0]) add(0, 0);
    G.forEach(function (g) { sub[row.length] = g; add(-1, g.a); for (; i < rows.length && rows[i] < g.b; i++) if (!g.shut) { add(rows[i], rows[i]); open.push(rows[i]); } });
    for (var z = 0; i < rows.length; i++) { while (shutR && z < shutR.length && shutR[z][1] < rows[i]) z++; if (!shutR || z >= shutR.length || rows[i] < shutR[z][0]) add(rows[i], rows[i]); } if (B[1] < s.n) add(s.n - 1, s.n - 1); see(row.length);
    var at = function (r) { var lo = 0, hi = row.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (key[mid] < r) lo = mid + 1; else hi = mid; } return row[lo] === -1 && row[lo + 1] === r ? lo + 1 : lo; };
    var p = { n: row.length, row: row, sub: sub, groups: G.length > 0, list: G, rows: rows, open: G.length ? open : rows, at: at, has: function (r) { return row[at(r)] === r; }, left: function (r) { var lo = 0, hi = rows.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (rows[mid] < r) lo = mid + 1; else hi = mid; } return r >= B[0] && r < B[1] && rows[lo] !== r; } };
    [p.rows, p.open].forEach(function (l) { if (!CUTS.has(l)) CUTS.set(l, { book: new WeakMap(), sums: new WeakMap(), l: null }); });      // what is read of these rows is kept a band
    PLANS.set(s, p); PLANNED = { V: V, mg: s.mg, og: s.og, tr: s.tr, bands: s.bands, p: p }; return p;
  }
  function merged(s, r, c) { return s.mg ? under(s, r, c) : null; }
  function asTable(s) { var V = values(s); return !!V.st || TR().TPARTS.some(function (k) { return V[k] !== undefined; }); }
  function mixed(hex, under, a) { if (a >= 1) return hex; var x = parseInt(hex.slice(1), 16), y = parseInt(under.slice(1), 16), o = "#"; [16, 8, 0].forEach(function (k) { var v = Math.round((x >> k & 255) * a + (y >> k & 255) * (1 - a)); o += (v < 16 ? "0" : "") + v.toString(16); }); return o.toUpperCase(); }
  function inkOn(K, col, P) { var hx = C().ink(col, P) || K.ink; return K.dark && hx && !C().legible(hx, K.dark) ? "#FFFFFF" : hx; }
  var OVER = new WeakMap();
  function overDark(f) { var x = OVER.get(f); if (!x) OVER.set(f, x = C().reface([{ f: f }], true)[0].f); return x; }
  function draws(s, r, c, o) {
    var g = isGroup(r) ? r : null, w = g ? null : merged(s, r, c), V = values(s), S = styleOf(V), L = columns(s), P = o.P, I = C().ink, gr = o.ground, p0 = o.plan, i = o.line != null && !(w && w[0] !== r) ? o.line : r;
    if (w) { r = w[0]; c = w[1]; } var q = { rows: p0 ? p0.rows : undefined, plan: p0, late: o.late }, skip = o.heads && r === 0 && V.head === undefined, t = skip ? { part: "", bold: false, f: look(s, r, c) } : tone(s, r, c, q), j = L.indexOf(c), cell1 = g ? subcell(s, g, c, q.rows, o.late) : cell(s, r, c);
    var hue = function (x) { var hx = x ? I(x[0], P) : ""; return hx ? { c: hx, a: x[1] / 100, k: x[0] } : null; };
    var f = t.f ? (o.dark ? overDark(t.f) : t.f) : {}, p = t.part, sp = S[p] || {}, cv = t.cv, on = cv && cv.on, tok = (cv && cv.col) || "brand", cc = cv ? I(tok, P) || P.brand || P.strong || "" : "", hand = I(f.fill, P), h2 = hand ? I(f.fill2, P) : "", fill = null;
    if (hand) fill = { c: hand, a: 1, k: f.fill };
    else if (f.fill !== "none") fill = (cc && cv.k === "scale" && cv.v !== null ? { c: cc, a: cv.hi > cv.lo ? 0.08 + 0.52 * (cv.v - cv.lo) / (cv.hi - cv.lo) : 0.34, k: tok } : null)
      || hue(sp.fill) || (p !== "head" && V.band && i % 2 === 1 ? hue(S.band) : null) || (p !== "head" && V.bcol && j % 2 === 1 ? hue(S.bcol) : null) || hue(S.body);
    if (cc && on === true && !hand && f.fill !== "none") fill = { c: cc, a: 0.24, k: tok };
    var g1 = fill ? mixed(fill.c, gr, fill.a) : gr, g2 = h2 || "", Y = C().lum, dk = (g2 ? (Y(g1) + Y(g2)) / 2 : Y(g1)) < 0.2 ? (g2 ? { a: g1, b: g2 } : { a: g1 }) : null, want = I(f.c, P) || (f.fill == null ? I(sp.c, P) : "") || P.dark || "";
    var K = { part: p, fill: fill, fill2: h2 ? { c: h2, a: 1, k: f.fill2 } : null, ink: dk && want && !C().legible(want, dk) ? "#FFFFFF" : want, bold: t.bold, dark: dk };
    if (cc && cv.k === "bars" && cv.v !== null) K.bar = { c: cc, a: 0.42, v: cv.big > 0 ? Math.abs(cv.v) / cv.big : 0, k: tok };
    if (cc && on === true) K.lit = cv.k;
    else if (cc && on && (cv.k === "icons" || cv.k === "goal")) { var lv = on.lv === "up" ? "ok" : on.lv === "down" ? "bad" : "warn"; K.icon = Object.assign({}, on, { c: I(lv, P) || P.strong || P.dark || "", k: lv }); }
    else if (cc && on) K.spark = Object.assign({}, on, { c: cc, k: tok });
    var says = g ? gsaid(s, g, c, cell1, o) : tells(s, r, c, { rows: q.rows, sign: o.sign, late: o.late }); if (skip && says.tick != null) { delete says.tick; says.t = shows(s, r, c); }
    return { says: says, K: K, bg: [g1, g2], f: f, runs: cell1.runs, num: cell1.r === "v" || !!says.total || (p === "head" && !o.late && standsRight(s, c, p0)), line: ruled(s, r, c, w, p, S, o) };
  }
  // whether a column's heading stands at the right: every cell under it that holds words is said to be a figure
  function standsRight(s, c, p) { if (!holds(s, "r", { c: c }) && (!(p && p.groups) || p.open.some(function (r) { see(1); return shows(s, r, c) !== ""; }))) return false; var z = values(s).total && s.n > 1 ? cell(s, s.n - 1, c) : null; var o = facts(s, c, p ? (p.groups ? p : p.rows) : undefined).role(); return !o.no && !(z && z.t && z.r !== "v") && (o.v || (!!z && z.r === "v")); }
  // the lines round a cell: the one set by hand on either side of it (`edges`), else the line under the header row or over the total row, else the style's
  function ruled(s, r, c, w, p, S, o) {
    var g = isGroup(r), L = columns(s), r1 = w ? w[0] + w[2] - 1 : r, c1 = w ? w[1] + w[3] - 1 : c, up = o.up !== undefined && !(w && w[2] > 1) ? o.up : r > 0 ? r - 1 : null, down = o.down !== undefined && !(w && w[2] > 1) ? o.down : r1 + 1 < s.n ? r1 + 1 : null, P = o.P;
    var no = function (x) { return isGroup(x) ? null : x; }, E = edges(s, g ? null : r, c, { up: no(up), down: no(down) }), E2 = c1 > c || r1 > r ? edges(s, r1, c, { up: null, down: no(down) }) : E, E3 = c1 > c ? edges(s, r, c1, { up: null, down: null }) : E;
    var part = function (x) { if (x == null) return ""; if (isGroup(x)) return "g"; var m = merged(s, x, c), v = m ? val(s, m[0], m[1]) : val(s, x, c); return partOf(s, values(s), m ? m[0] : x, m ? m[1] : c, typeof v === "string" ? "" : v.r, [L[0], L[L.length - 1]]); };
    var rule = function (x) { var hx = x ? C().ink(x[0], P) : ""; return hx ? { c: hx, a: x[1] / 100, w: x[2], d: "solid" } : null; }, mine = function (e) { if (e === 0 || e === null) return null; var hx = e ? C().ink(e.c, P) : ""; return hx ? { c: hx, a: 1, w: e.w != null ? e.w : 1, d: e.d || "solid" } : undefined; };
    var pick = function (e, fn) { var x = mine(e); return x !== undefined ? x : o.hand ? undefined : fn() || null; }, H = S.head || {}, Z = S.total || {};
    return {
      t: pick(E.t, function () { return up === null ? rule(S.top) : (part(up) === "head" && rule(H.under)) || (p === "total" && rule(Z.over)) || rule(S.h); }),
      b: pick(E2.b, function () { return down === null ? rule(S.foot) : (p === "head" && rule(H.under)) || (part(down) === "total" && rule(Z.over)) || rule(S.h); }),
      l: pick(E.l, function () { return rule(c === L[0] ? S.side : S.v); }), r: pick(E3.r, function () { return rule(c1 >= L[L.length - 1] ? S.side : S.v); })
    };
  }
  // what drawing a cell of a column still has to read of the whole column (step TE2b: its facts for a colour by value, its total and its subtotals, whether its heading stands right):
  // `owed` how many values, by the bands not read yet; `warm` reads some of them, `most` at a time, and says whether that was all. So a large sheet shows its cells first
  function needs(s, c, p) {
    var V = values(s), x = V.cv && ruleAt(V.cv, c), list = p ? p.rows : undefined, cv = p && p.groups ? p.open : list, out = [], L, j, F; if (!(x || V.total || (p && p.groups) || holds(s, "r", { c: c }))) return out;
    if (x || (p && p.groups) || (V.total && !p)) out.push([c, "all", p && p.groups ? undefined : cv]); if (V.total && p) out.push([c, "all", list]);
    if (x) { if (p && p.groups) out.push([c, "all", cv]); if (x.k === "top") out.push([c, "figs", cv]); if (x.k === "dup") out.push([c, "many", cv]); }
    if (V.head && holds(s, "r", { c: c })) out.push([c, "role", cv]);
    if (x && x.k === "spark" && x.f == null) for (L = columns(s), j = L.indexOf(c) - 1; j >= 0; j--) { out.push([L[j], "all", cv]); if (unread(s, out[out.length - 1])) break; if (!figd(s, L[j], p && p.groups ? p : list)) break; }
    return out;
  }
  function unread(s, q) { var n = 0; pieces(s, q[2]).forEach(function (p) { var e = bandOfFacts(s, p[0], q[0], p[1], p[2], p[3], p[4]); if (e && e[q[1]] === undefined) n += p[2] - p[1] + 1; }); return n; }
  function owed(s, c, p) { return needs(s, c, p).reduce(function (n, q) { return n + unread(s, q); }, 0); }
  function warm(s, c, p, most) {
    var did = 0; for (var l = needs(s, c, p), i = 0; i < l.length; i++) for (var q = l[i], ps = pieces(s, q[2]), k = 0; k < ps.length; k++) {
      var x = ps[k], e = bandOfFacts(s, x[0], q[0], x[1], x[2], x[3], x[4]); if (!e || e[q[1]] !== undefined) continue;
      inBand(s, x[0], q[0], x[1], x[2], q[1], x[3], x[4]); did += x[2] - x[1] + 1; if (did >= most) return false;
    }
    return did ? !owed(s, c, p) : true;
  }
  // ---- groups made by hand (step GR1, decisions 9824 to 9831; the owner, 24 December 2026: "Build the groups"): chosen rows or columns put away and brought back by one press. A group is
  // values, never a hidden line: `og` of a sheet, { r: { l: [[first, last, folded]], g } | null, c: [[its columns' own numbers, folded]] | null }: its rows kept as they stood and read through
  // the inserts and deletes since, as merged cells are, its columns by `colId`, as hidden ones are. One may stand in another, seven deep; two never cross, and two of one depth that touch are one.
  // A fold only leaves lines out of what is drawn (`plan`, `columns`): every total, formula, filter and file counts them.
  //   ties(s) -> { r: [[first, last, folded, depth]], c: the same, deep: [of rows, of columns] }, in the order they begin, an outer one before those in it; kept with the sheet's own value
  var TIES = new WeakMap(), DEEPEST = 7, TIED = { r: [], c: [], deep: [0, 0] };
  function tieTidy(l) {
    var out = [], on = [], last, q, i; l = l.slice().sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; }); see(l.length);
    for (i = 0; i < l.length; i++) {
      q = [l[i][0], l[i][1], l[i][2] ? 1 : 0, 0]; last = null; while (on.length && on[on.length - 1][1] < q[0]) last = on.pop();
      if (on.length && (q[1] > on[on.length - 1][1] || (q[0] === on[on.length - 1][0] && q[1] === on[on.length - 1][1]))) continue;
      if (last && last[1] === q[0] - 1) { last[1] = q[1]; last[2] = last[2] && q[2] ? 1 : 0; on.push(last); continue; }
      if (on.length >= DEEPEST) continue; q[3] = on.length + 1; on.push(q); out.push(q);
    }
    return out;
  }
  function tieGo(l, t) { return t.rows ? tieTidy(l.map(function (q) { var x = reach(t.rows, q[0], q[1]); return x && [x[0], x[1], q[2]]; }).filter(Boolean)) : l; }
  // the longest run of a group's columns as they now stand side by side
  function tieRun(at) { var best = null, i, a = 0; at.sort(function (x, y) { return x - y; }); for (i = 1; i <= at.length; i++) if (i === at.length || at[i] !== at[i - 1] + 1) { if (!best || i - a > best[1] - best[0] + 1) best = [at[a], at[i - 1]]; a = i; } return best; }
  function tiesOf(s) {
    if (!s.og) return TIED; var had = TIES.get(s); if (had) return had; var at = {}, r, c, deep = function (l) { return l.reduce(function (m, q) { return Math.max(m, q[3]); }, 0); }, B = [1, s.n - 1];
    r = s.og.r ? tieTidy(through(s, s.og.r, tieGo).l.map(function (q) { return [Math.max(q[0], B[0]), Math.min(q[1], B[1]), q[2]]; }).filter(function (q) { return q[0] <= q[1]; })) : [];
    if (s.og.c) s.co.forEach(function (x, j) { at[x] = j; }); c = s.og.c ? tieTidy(s.og.c.map(function (q) { var x = tieRun(q[0].map(function (id) { return at[id]; }).filter(function (j) { return j !== undefined; })); return x && [x[0], x[1], q[1]]; }).filter(Boolean)) : [];
    had = { r: r, c: c, deep: [deep(r), deep(c)] }; TIES.set(s, had); return had;
  }
  function tiePut(s, r, c) {      // the groups as they now are, as a sheet holds them
    var R = r && r.length ? { l: r.map(function (q) { return [q[0], q[1], q[2]]; }), g: s.tr.length } : null, L = c && c.length ? c.map(function (q) { return [s.co.slice(q[0], q[1] + 1), q[2]]; }) : null; SHEET.hit = false; return next(s, { og: R || L ? { r: R, c: L } : null });
  }
  function tieKeep(s) { var T = tiesOf(s), o = {}, cut = function (q) { return q[2] ? [q[0], q[1], 1] : [q[0], q[1]]; }; if (T.r.length) o.r = T.r.map(cut); if (T.c.length) o.c = s.og.c.map(function (q) { var l = q[0].map(function (id) { return s.co.indexOf(id); }).filter(function (j) { return j >= 0; }).sort(function (a, b) { return a - b; }); return q[1] ? [l, 1] : [l]; }).filter(function (q) { return q[0].length; }); return o; }
  function tieRead(s, o) {
    var ok = function (q) { return Array.isArray(q) && q[0] % 1 === 0 && q[1] % 1 === 0 && q[0] >= 1 && q[0] <= q[1] && q[1] < s.n; }, r = tieTidy((Array.isArray(o.r) ? o.r : []).slice(0, 20000).filter(ok));
    var c = (Array.isArray(o.c) ? o.c : []).slice(0, 2000).filter(function (q) { return Array.isArray(q) && Array.isArray(q[0]); }).map(function (q) { return [q[0].filter(function (j) { return j % 1 === 0 && j >= 0 && j < s.m; }).map(function (j) { return s.co[j]; }), q[1] ? 1 : 0]; }).filter(function (q) { return q[0].length; });
    return r.length || c.length ? next(s, { og: { r: r.length ? { l: r, g: s.tr.length } : null, c: c.length ? c : null } }) : s;
  }
  // the lines a choice names, as runs: rows of the body, or columns
  function tieLines(s, a) {
    var col = a.what === "col", B = col ? [0, s.m] : body(s, 1), l = boxes0(s, a.box).map(function (b) { return col ? [b.c0, b.c1] : [Math.max(b.r0, B[0]), Math.min(b.r1, B[1] - 1)]; }).filter(function (q) { return q[0] <= q[1]; }).sort(function (x, y) { return x[0] - y[0]; }), out = [];
    l.forEach(function (q) { var z = out[out.length - 1]; if (z && q[0] <= z[1] + 1) z[1] = Math.max(z[1], q[1]); else out.push(q.slice()); }); return out;
  }
  function whyTie(s, a) {
    var col = a.what === "col", l = tieLines(s, a), T = tiesOf(s)[col ? "c" : "r"], i, j, q; if (!l.length) return SAY.tieNone; if (!col && values(s).gb) return SAY.tieBy; if (col && l[0][0] === 0 && l[0][1] === s.m - 1) return SAY.keep;
    for (i = 0; i < l.length; i++) {
      for (j = 0; j < T.length; j++) { q = T[j]; if (q[0] === l[i][0] && q[1] === l[i][1]) return SAY.tieSame; if (q[0] <= l[i][1] && q[1] >= l[i][0] && !(q[0] <= l[i][0] && q[1] >= l[i][1]) && !(q[0] >= l[i][0] && q[1] <= l[i][1])) return SAY.tieCross; }
      if (merges(s).some(function (m) { var x = m[col ? 1 : 0], y = x + m[col ? 3 : 2] - 1; see(1); return x <= l[i][1] && y >= l[i][0] && (x < l[i][0] || y > l[i][1]); })) return SAY.tieMerged;
      var over1 = T.filter(function (q) { return q[0] <= l[i][0] && q[1] >= l[i][1]; }).length, in1 = T.reduce(function (m, q) { return q[0] >= l[i][0] && q[1] <= l[i][1] ? Math.max(m, q[3] - over1) : m; }, 0); if (over1 + in1 >= DEEPEST) return SAY.tieDeep;
    }
    return "";
  }
  function tie(s, a) { if (whyTie(s, a)) return s; var T = tiesOf(s), col = a.what === "col", l = tieTidy(T[col ? "c" : "r"].concat(tieLines(s, a))); return tiePut(s, col ? T.r : l, col ? l : T.c); }
  // the groups Ungroup takes away: round the lines chosen the innermost, else the outermost of those that stand among them
  function tiesIn(s, a) {
    var T = tiesOf(s)[a.what === "col" ? "c" : "r"], out = []; if (a.all) return T; if (T.length) tieLines(s, a).forEach(function (l) {
      var round = T.filter(function (q) { return q[0] <= l[0] && q[1] >= l[1]; }), q = round[round.length - 1]; if (q) { if (out.indexOf(q) < 0) out.push(q); return; }
      var end = -1; T.forEach(function (q) { if (q[0] > end && q[0] <= l[1] && q[1] >= l[0] && (q[0] >= l[0] || q[1] <= l[1])) { if (out.indexOf(q) < 0) out.push(q); end = q[1]; } }); }); return out;
  }
  function untie(s, a) { var T = tiesOf(s), col = a.what === "col", go = tiesIn(s, a), l = tieTidy(T[col ? "c" : "r"].filter(function (q) { return go.indexOf(q) < 0; })); return go.length ? tiePut(s, col ? T.r : l, col ? l : T.c) : s; }
  function leaves(s, q) { var H = values(s).hc || []; for (var j = 0; j < s.m; j++) if ((j < q[0] || j > q[1]) && H.indexOf(j) < 0) return true; return false; }      // whether a column shows beside a group of them
  function whyFold(s, a) { return a.shut && a.at && a.what === "col" && !leaves(s, a.at) ? SAY.tieAll : ""; }
  function fold(s, a) {
    var T = tiesOf(s), any = false, box = a.box ? boxes0(s, a.box) : null, turn = function (l, col) {
      if (a.what && (a.what === "col") !== col) return l; return l.map(function (q) {
        var on = a.at ? q[0] === a.at[0] && q[1] === a.at[1] : box ? box.some(function (b) { return col ? b.c0 <= q[1] && b.c1 >= q[0] : b.r0 <= q[1] && b.r1 >= q[0]; }) : true, f = !on ? q[2] : a.level ? (q[3] >= a.level ? 1 : 0) : a.shut ? 1 : 0; if (col && f && !leaves(s, q)) f = q[2]; if (f === q[2]) return q; any = true; return [q[0], q[1], f, q[3]]; }); }, r = turn(T.r, false), c = turn(T.c, true);
    return any ? tiePut(s, r, c) : s;
  }
  // lines moved: a group moved whole goes along, lines dropped inside one are its own from then on, those taken out of it leave it. Known here, where the act says which lines were taken hold of
  function tieMoved(s, to, what, a, b, at, P) {
    var T = tiesOf(s), col = what === "col", go = function (q) {
      var x = q[0], y = q[1], i; if (a <= x && b >= y) return [went(P, x), went(P, y), q[2]]; if (a >= x && b <= y && at >= x && at <= y + 1) return [x, y, q[2]];
      if (at > x && at <= y) { var n0 = b < x || a > y ? b - a + 1 : 0; return n0 ? [went(P, x), went(P, y), q[2]] : [Math.min(went(P, a < x ? b + 1 : x), went(P, a)), Math.max(went(P, b > y ? a - 1 : y), went(P, b)), q[2]]; }
      while (x >= a && x <= b) x++; while (y >= a && y <= b) y--; return x > y ? null : [went(P, x), went(P, y), q[2]]; }, l = tieTidy(T[col ? "c" : "r"].map(go).filter(Boolean)), h0 = SHEET.hit; to = tiePut(to, col ? T.r : l, col ? l : T.c); SHEET.hit = h0; return to;
  }
  function tieGrown(s, to, at, n) { var h0 = SHEET.hit, T = tiesOf(s), c = tieTidy(T.c.map(function (q) { return at > q[0] && at <= q[1] ? [q[0], q[1] + n, q[2]] : at <= q[0] ? [q[0] + n, q[1] + n, q[2]] : q; })), r = s.og.r; to = tiePut(to, null, c); SHEET.hit = h0; return next(to, { og: { r: r, c: to.og && to.og.c } }); }
  function shutRows(s) { var out = [], end = -1; tiesOf(s).r.forEach(function (q) { if (q[2] && q[0] > end) { out.push(q); end = q[1]; } }); return out.length ? out : null; }      // the outermost folded ones
  function shutCols(s) { var o = {}; tiesOf(s).c.forEach(function (q) { if (q[2]) for (var c = q[0]; c <= q[1]; c++) o[c] = 1; }); return o; }
  // the groups round a line, the outermost first (`depth` finds them one by one); and the acts that bring a folded row and column into view
  function tiesAt(s, col, i) { return tiesOf(s)[col ? "c" : "r"].filter(function (q) { return q[0] <= i && q[1] >= i; }); }
  function unfolds(s, r, c) { var l = [], go = function (col, i) { tiesAt(s, col, i).forEach(function (q) { if (q[2]) l.push({ k: "fold", what: col ? "col" : "row", at: [q[0], q[1]], shut: 0 }); }); }; if (s.og) { go(false, r); go(true, c); } return l; }
  // which groups are folded, as the kept sheet names them: rows by place, columns by the numbers they had as it was read (`pages.fold`: a fold in the view keeps this alone)
  function folded(s) { var T = tiesOf(s); return { r: T.r.map(function (q) { return q[2]; }), c: (s.og && s.og.c ? s.og.c : []).map(function (q) { return [q[0].slice(), q[1]]; }) }; }
  var SHUTS = new WeakMap(); SHEET.AWAY = function (s) { if (!s.og || !s.og.r) return null; var T = tiesOf(s), l = SHUTS.get(T); if (l === undefined) SHUTS.set(T, l = shutRows(s) && shutRows(s).map(function (q) { return [q[0], q[1]]; })); return l; };
  // where lines a to b go one step on (`down`) or back: past a closed group, never into it, and past what is hidden by hand to beyond the next line that shows; -1: nothing stands there
  function stepTo(s, what, a, b, down) {
    var col = what === "col", N = col ? s.m : s.n, T = tiesOf(s)[col ? "c" : "r"].filter(function (q) { return q[2]; }), H = {}, i = down ? b + 1 : a - 1, q, round = function (i) { return T.filter(function (q) { return q[0] <= i && q[1] >= i && !(q[0] <= a && q[1] >= b); })[0]; };
    if (col) (values(s).hc || []).forEach(function (x) { H[x] = 1; }); if (i < 0 || i >= N) return -1; if ((q = round(i))) return down ? q[1] + 1 : q[0];
    while (i >= 0 && i < N && (col ? H[i] : leftOut(s, i) === 2) && !round(i)) i += down ? 1 : -1; if (i < 0 || i >= N) return down ? N : col ? 0 : 1; if ((q = round(i))) return down ? q[1] + 1 : q[0]; return down ? i + 1 : i;
  }
  function tiesLaid(s, from, c1) { var r = from.og && from.og.r ? tiesOf(from).r : [], c = c1 || (from.og && from.og.c) || null; return r.length || (c && c.length) ? next(s, { og: { r: r.length ? { l: r.map(function (q) { return [q[0], q[1], q[2]]; }), g: s.tr.length } : null, c: c && c.length ? c : null } }) : s.og ? next(s, { og: null }) : s; }      // the groups as they stand on one sheet of these rows laid on another; `c1`: those of its columns anew, by their own numbers
  Object.assign(ACTS, { tie: tie, untie: untie, fold: fold });      // here, for a downloaded file carries none of it
  Object.assign(G.PORTAL.cells, { ties: tiesOf, outs: function (s) { var V = values(s); return !!(V.hr && V.hr.length) || !!SHEET.AWAY(s) || !!(V.fr && V.fl); }, tiesLaid: tiesLaid, stepTo: stepTo, unfolds: unfolds, folded: folded, tiesKept: function (s) { return s.og ? tieKeep(s) : null; } });
  Object.assign(G.PORTAL.cells, { plan: plan, merged: merged, framed: function (s, b) { return boxes0(s, b, 1); }, asTable: asTable, columns: columns, draws: draws, owed: owed, warm: warm, inkOn: inkOn, mixed: mixed });
  // ---- a sheet whose cells are read when they are first asked (step TE2d of the one table engine; the owner, 23 December 2026: "Make data source view the same as edit
  // cell view. Do not create two engines; it should be one"). A file's rows, a handmade sheet's kept words and the rows a view's order lets through stand as a sheet like
  // any other, for the drawing, the choosing, the totals and the acts alike, and nothing is copied as it is made: a column of a band is written out the first time one
  // of its cells is asked, then kept; an act copies the band it writes in, as it always does. In the app alone.
  //   lazy({ n, m, at(slot, r), run(slot, r, many), own, way }) -> a sheet of n rows (row 0 the headings) by m columns, a cell's words from `at` (words alone, as typed; never
  //                    read as a formula), a run of a column's cells below the headings from `run` where the place has a quicker way to them than one by one. `own`: { slot: 1 } the columns that are worked out (nothing is written in them: `set`, `why`); `way`: { slot: 1 } those whose
  //                    figures are written as a file's page writes them (`reads`); `whose`: the source it is of (as `own` of `sheet`: no formula reads it as another)
  //   plus(s, k, at)   the sheet with k more columns at its end, worked out: `at(i, r)` the words of the i-th of them
  //   less(s)          the sheet without the columns that are worked out: what is kept of it. No formula is rewritten: one that reads such a column finds it again
  //                    where it stood, since they are laid at the end again as the sheet is opened
  //   picked(s, rows)  the headings and those rows of it, in that order, as a sheet of its own: what a view's search, filters and sort let through. A formula is its
  //                    result there; its look, format, borders, heights and the merged cells of one row go along, the header's and the bands' style too; what stands across
  //                    rows (a merge, a group, a filter it keeps) does not
  //   laid(s, { order, cw, hide })   a look laid on it (PORTAL.sources.look, by the columns' numbers): their order, widths in inches, those hidden; a width or a hidden column
  //                    of the sheet's own stands where the look says none
  //   isOwn(s, c)      whether column c is worked out
  // Where a list of a band's columns is asked for a column it does not hold yet, that column is made (`reading`); it is a list to every rule there is
  function reading(slots, make1) {
    var P = Object.create(Array.prototype), own = function (o, slot, v) { Object.defineProperty(o, slot, { value: v, writable: true, enumerable: true, configurable: true }); return v; };
    slots.forEach(function (slot) { Object.defineProperty(P, slot, { enumerable: true, configurable: true, get: function () { return own(this, slot, make1(this, slot)); }, set: function (v) { own(this, slot, v); } }); }); return P;
  }
  function bandsOf(n, P, wide) { var out = [], at, c; for (at = 0; at < n; at += BAND) { c = Object.create(P); Object.defineProperty(c, "length", { value: wide, writable: true }); c.from = at; c.many = Math.min(BAND, n - at); out.push({ n: c.many, c: c }); } see(out.length); return out; }
  // a record's rows of words laid in `bands` (`from`: the sheet's row -> the row of words, where empty ones were left out) -> how one of them is read
  function plainly(R, from, n, m, bands) {
    var at = function (slot, r) { var row = from ? (from[r] < 0 ? null : R[from[r]]) : R[r], v = row && slot < row.length ? row[slot] : ""; return words(v); };
    bandsOf(n, reading(places(m), function (c, slot) { var a = new Array(c.many), i, any = false; for (i = 0; i < c.many; i++) if ((a[i] = at(slot, c.from + i)) !== "") any = true; see(c.many); return any ? a : undefined; }), m).forEach(function (b) { bands.push(b); }); return at;
  }
  function lazy(o) {
    var n = whole(o.n, 1, ANY), m = whole(o.m, 1, ANY), P = reading(places(m), function (c, slot) { var a = new Array(c.many), most = C().LIMITS.long, up = c.from ? 0 : 1, l = o.run && c.many > up ? o.run(slot, c.from + up, c.many - up) : null, i, v; for (i = 0; i < c.many; i++) { v = l && i >= up ? l[i - up] : o.at(slot, c.from + i); a[i] = typeof v === "string" && v.length <= most ? v : words(v); } see(c.many); return a; });
    var s = make({ m: m, bands: bandsOf(n, P, m), co: places(m), free: m, cw: noughts(m), rh: {}, ct: counts(m), mg: null, hr: null, tv: null, wr: null, tr: [] }); if (o.own) s.ro = o.own; if (o.tg) s.tg = String(o.tg); if (o.way) s.way = o.way; if (o.nf) { s.wr = {}; Object.keys(o.nf).forEach(function (slot) { var q = TR().nfOf(o.nf[slot]); if (q) s.wr[slot] = { nf: q }; }); if (!Object.keys(s.wr).length) s.wr = null; } if (o.whose) s.own = String(o.whose); if (o.all) s.all = 1;      // (`all`: as in `sheet`)
    SRC.set(s.bands, function (slot, r) { return words(o.at(slot, r)); }); return s;
  }
  function plus(s, k, at) {
    if (!k) return s; var ro = Object.assign({}, s.ro), co = s.co.slice(), i, wide = s.free + k, was = SRC.get(s.bands), old = places(s.free); for (i = 0; i < k; i++) { co.push(s.free + i); ro[s.free + i] = 1; }
    var P = reading(places(wide), function (c, slot) { if (slot < s.free) return c.was[slot]; var a = new Array(c.many), i; for (i = 0; i < c.many; i++) a[i] = words(at(slot - s.free, c.from + i)); see(c.many); return a; });
    var bands = bandsOf0(s, P, wide); see(old.length); var to = next(s, { m: s.m + k, co: co, free: wide, cw: s.cw.concat(noughts(k)), ct: wider(s.ct, k), bands: bands, ro: ro });
    if (was) SRC.set(bands, function (slot, r) { return slot < s.free ? was(slot, r) : words(at(slot - s.free, r)); }); return to;
  }
  // the same bands with a list that reads more: each keeps its counts and its marks
  function bandsOf0(s, P, wide) { return s.bands.map(function (b, k) { var c = Object.create(P); Object.defineProperty(c, "length", { value: wide, writable: true }); c.from = s.at[k]; c.many = b.n; c.was = b.c; return Object.assign({}, b, { c: c }); }); }
  function less(s) {
    if (!s.ro) return s; var c, m = s.m, to = s, own = function (x) { return !!s.ro[x]; }, last1 = function (l) { return l.filter(function (x) { return !own(x); }).concat(l.filter(own)); };
    if (s.ko) {      // looked at in another order: each order lets them go for itself, and no other column moves
      to = settled(s, last1(s.ko)); m -= s.co.filter(own).length; var co = last1(s.co).slice(0, m), ko = last1(s.ko).slice(0, m); c = whereTo(co, s.co); to = next(to, { m: m, co: co, ko: koOf(ko, co), cw: c.map(function (x) { return s.cw[x]; }), tr: has(s) || s.mg ? to.tr.concat([{ look: 1, rows: null, cols: runsTo(whereTo(s.co, last1(s.co))), n: s.n, m: s.m }]) : to.tr }); delete to.ro; return to;
    }
    for (c = m - 1; c >= 0; c--) if (to.ro[to.co[c]]) { m--; if (c < m) { var y = move(to, { what: "col", from: c, to: c, at: m + 1 }); if (y === to) { to = remove(to, { what: "col", from: c, to: c }); } else to = y; } }      // those among the others go to the end first, as a column moved does
    to = next(to, { m: m, co: to.co.slice(0, m), cw: to.cw.slice(0, m) }); delete to.ro; return to;
  }
  // `all` (step OE1): every row of a sheet that takes looks alone in another order (`lineup`), so that the looks put on it are read off it as off the sheet itself: its table's values
  // and which rows a filter leaves out stay with it (a grouping, which holds only where its rows stand together, does not)
  function picked(s, rows, all) {
    s = shown(s); var high = !!s.mg && tall(s), n = rows.length + 1, src = SRC.get(s.bands), kinds1 = s.ct.map(function (x, i) { return i && i < 6 ? x : noughts(x.length); }), rich1 = s.ct.some(function (x) { return x.some(Boolean); }), k = places(s.free);
    var one = function (slot, r) { if (src && !rich1) return src(slot, r); var j = bandOf(s, r), hs1 = s.bands[j].h && s.bands[j].h[slot]; if (src && !(hs1 && hs1.some(Boolean))) return src(slot, r); var a = s.bands[j].c[slot], v = a ? a[r - s.at[j]] : ""; if (typeof v === "string" || typeof v.fm !== "string") return v; var c = at[slot], q = full(s, r, c), y = { t: q.t }; if (v.f !== undefined) y.f = v.f; if (v.nf !== undefined) y.nf = v.nf; if (v.bd !== undefined) y.bd = v.bd; if (v.r) y.r = v.r; return kept(y); }, at = {};
    s.co.forEach(function (slot, c) { at[slot] = c; });
    var P = reading(k, function (c, slot) { if (at[slot] === undefined) return undefined; var a = new Array(c.many), i, r; for (i = 0; i < c.many; i++) { r = c.from + i; a[i] = part(slot, r ? rows[r - 1] : 0); } see(c.many); return a; });
    // a cell merged over rows comes apart where they stand in another order or some are left out (step FF2): each row says what it says (`says1`), without the lines round the merged cell
    var part = !high ? one : function (slot, r) { var w = under(s, r, at[slot]), v; if (!w || w[2] < 2 || (w[0] === r && w[1] === at[slot])) return one(slot, r); w = s.own ? says1(s, r, at[slot]) : null; if (!w) return ""; v = one(slot, w[0]); return typeof v === "string" || v.bd === undefined ? v : kept(Object.assign({}, v, { bd: undefined })); };
    var bands = bandsOf(n, P, s.free), tv = null, rh = {}, mg = null, where = null, hs = Object.keys(s.rh), M = merges(s).filter(function (q) { return q[2] === 1; });
    if (hs.length || M.length) { where = new Map([[0, 0]]); rows.forEach(function (r, i) { where.set(r, i + 1); }); see(rows.length); hs.forEach(function (r) { if (where.has(+r)) rh[where.get(+r)] = s.rh[r]; }); M = M.filter(function (q) { return where.has(q[0]); }).map(function (q) { return [where.get(q[0]), q[1], 1, q[3]]; }).sort(inOrder); if (M.length) mg = { l: M, g: 0 }; }
    var foot = footRow(s) > 0 && rows[rows.length - 1] === s.n - 1;      // the total row stands last: it stays the total row, with its word, its bold and its line (step SV1)
    if (s.tv) { tv = Object.assign({}, s.tv); (all ? ["gb"] : ["fr", "fl", "gb", "fzr"].concat(foot ? [] : "total")).forEach(function (x) { delete tv[x]; }); if (!Object.keys(tv).length) tv = null; }
    var to = make({ m: s.m, bands: bands, co: s.co, free: s.free, cw: s.cw, rh: rh, ct: kinds1, mg: mg, hr: null, tv: tv, wr: s.wr, tr: [] }); if (s.og && s.og.c) to.og = { r: null, c: s.og.c };      // rows in another order are no group; the columns stand as they did (step GR1)
    if (rich1) bands.forEach(function (b) { b.h = []; kinds1[0].forEach(function (x, slot) { var any = kinds1.map(function (y) { return y[slot] ? 1 : 0; }); if (any.some(Boolean)) b.h[slot] = any; }); });      // (a column that holds a look anywhere is said to hold one in every band: only whether it does is asked of a view)
    if (s.own) to.own = s.own; if (s.all) to.all = 1; if (s.said) to.said = s.said; if (s.sums0) to.sums0 = 1; if (s.sums1) to.sums1 = 1; if (s.own && typeof addsUp === "function") addsTo(s, to, rows); if (s.tg) to.tg = s.tg; if (s.low) to.low = s.low; if (s.lead) to.lead = 1; if (s.rd) to.rd = 1; if (s.mv) to.mv = s.mv;
    if (s.ro) to.ro = s.ro; if (s.way) to.way = s.way; if (s.ra) to.ra = s.ra; if (all) { to.lk = s.lk; to.mo = s.mo; to.pkd = 1; outsOf(s, to, rows); }
    var z = footRow(to), B, c, g, f; if (z < 1) return to; B = body(s, 1); if (!all && z - 1 >= B[1] - B[0]) return to;      // its total row adds up the rows that stand here (step OE1); in an order alone they are every one of them
    for (g = open(to), c = 0; c < to.m; c++) if ((f = footOver(s, s.n - 1, c, to.n))) set(g, z, c, typed(z > 1 ? f : /\(1,|\)\//.test(f) ? "" : "0", wears(val(to, z, c)), to));      // no row shows: nothing is added up
    return done(g);
  }
  function outsOf(s, to, rows) {
    var H = s.hr ? through(s, s.hr, hiddenGo).l : null, h = {}; if (H) { H.forEach(function (r) { h[r] = 1; }); to.hr = { l: rows.map(function (r, i) { return h[r] ? i + 1 : 0; }).filter(Boolean), g: 0 }; } if (!s.bands.some(function (b) { return b.x; })) return;
    var x = new Uint8Array(s.n); s.bands.forEach(function (b, k) { if (b.x) x.set(b.x, s.at[k]); }); see(rows.length);
    to.bands.forEach(function (b, k) { var y = new Uint8Array(b.n), any = 0, i, r; for (i = 0; i < b.n; i++) { r = to.at[k] + i; if (r && x[rows[r - 1]]) any = y[i] = 1; } if (any) b.x = y; });
  }
  // the rows of a sheet that takes looks alone put in order by a column to look at them (step OE1; "the screen feel for the user should be the same"): every row under the headings by
  // its place, the total row last; the sheet itself is not touched. The words why not, where its rows cannot be put in order
  // ---- a column of a formula in a sheet that takes looks alone (step OE1; the owner: "In the change mode, the user can only add new columns"; "Formula only"): a column put in is one
  // whose every cell the one formula works out. `s.mk` the columns made or changed since the sheet was opened (by their own numbers: 1 a new one, 2 one the source had), `s.mo` the
  // reader's own columns the source has: { number: { fm: the formula that makes it by the columns' keys ("": made another way), of: [the columns it reads] } }. A formula put in one cell is put down the whole column.
  //   grows(s, a)      null: the act has nothing to do with such a column; "": it is done; else why not, in words
  //   gained(s, a)     the act done;  growing(s): the numbers of `mk`, a row each: { slot, was: the source had it, name, t: the formula of the first row, "" none }
  //   keyed(t, r, z, name) -> { t } | { why }: the formula of row r (0 the headings, z the last row of data) as a column keeps it, no cell in it but columns by `name(c)`:
  //                    {k} this row's value, {k<} the row above's, {k:} the whole column, {k^} from the first row down to this one
  //   unkeyed(t, z, at)  the same as the formula of the first row of a sheet, `at(k)` the column's place there; null where one is gone;  keysOf(t) the columns it reads
  var GROW = { line: "Save the new column first: its formula reads the rows in the order of the data source.", full: "A data source holds up to twelve columns of your own. Remove one first.", only: "This column is worked out by its formula: a value is not typed in it. Change the formula, and every row follows.",
    one: "A formula here reads columns, not one cell: a newer file has another value there. Type the figure itself, or use the whole column.", self: "A formula cannot read its own column.", far: "A formula here reads the columns of this data source. To use another one, join the two by a column they both have.",
    bad: "This formula cannot be read: look at its quotes and brackets.", none: "This formula reads a column that is not there.", table: "Here a column is made: the look of the others is changed in Edit.", fills: "This formula fills several cells; a column needs one answer for each row." };
  function keyed(t, r, z, name) {
    var T = F().lex(t), out = "=", at = 1, i, a, b, w, no = ""; if (!T) return { why: GROW.bad };
    var one = function (x) { return x.r === r && !x.ar ? "" : x.r === r - 1 && !x.ar && r > 0 ? "<" : null; }, put = function (c, how) { var k = name(c); if (k == null) { no = no || GROW.none; return ""; } return "{" + k + how + "}"; };
    for (i = 0; i < T.length && !no; i++) {
      a = T[i]; if (a.k === "far" || a.k === "sheet") return { why: GROW.far }; if (a.k !== "ref") continue; out += t.slice(at, a.a);
      b = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref" ? T[i + 2] : null;
      if (!b) { w = one(a); if (w === null) return { why: GROW.one }; out += put(a.c, w); at = a.b; continue; }
      var lo = a.r <= b.r ? a : b, hi = lo === a ? b : a, c0 = Math.min(a.c, b.c), c1 = Math.max(a.c, b.c), l = [], c;
      w = lo.r <= 1 && hi.r === r && lo.ar && !hi.ar ? "^" : lo.r <= 1 && hi.r >= z && (z > 1 || lo.ar) ? ":" : lo.r === hi.r ? one(lo) : null; if (w === null || (lo.r === hi.r && w !== ":" && w !== "^" && one(hi) !== w)) return { why: GROW.one };
      for (c = c0; c <= c1; c++) l.push(put(c, w)); out += l.join(","); at = b.b; i += 2;
    }
    return no ? { why: no } : { t: out + t.slice(at) };
  }
  var KEYED = /"(?:[^"]|"")*"|\{([^{}<:^]+)([<:^]?)\}/g;
  function unkeyed(t, z, at) {
    var gone = false, o = String(t).replace(KEYED, function (m, k, how) { if (!k) return m; var c = at(k), A = F().colAZ; if (!(c >= 0)) { gone = true; return m; } c = A(c); return how === "<" ? c + "1" : how === ":" ? "$" + c + "$2:$" + c + "$" + (z + 1) : how === "^" ? "$" + c + "$2:" + c + "2" : c + "2"; }); return gone ? null : o;
  }
  function keysOf(t) { var l = []; String(t).replace(KEYED, function (m, k) { if (k && l.indexOf(k) < 0) l.push(k); return m; }); return l; }
  function lastOf(s) { return body(s, 1)[1] - 1; }
  function first1(s, slot) { var c = s.co.indexOf(slot), v = c < 0 || s.n < 2 ? "" : val(s, 1, c); return isFm(v) ? fmSeen(s, v) : ""; }
  function firstFa(s, slot) { var c = s.co.indexOf(slot), v = c < 0 || s.n < 2 ? "" : val(s, 1, c); return isFm(v) && v.fa ? 1 : undefined; }
  function takes(s, slot) { return !!((s.mk && s.mk[slot]) || (s.mo && s.mo[slot] && (s.mo[slot].fm || s.mo[slot].turn))); }
  function turned(s, slot) { var o = Object.assign({}, s.mo); o[slot] = Object.assign({ fm: "", of: [] }, o[slot], { turn: 1 }); return next(s, { mo: o }); }      // a column of one's own made another way is given a formula: it takes one, in its place
  // An empty cell gives no value in a column of one's own, never a nought an average then counts (step OE1c; so the older window gave it): where a formula reckons with a cell of a row itself (+ - * / ^, also within the
  // functions that only round or turn a figure) and that cell is empty, the row has none. What an IF, a sum or any other function makes of an empty cell is theirs. The formula stays as it was written; it is worked out so
  var RECKONS = { ROUND: 1, ROUNDUP: 1, ROUNDDOWN: 1, TRUNC: 1, INT: 1, ABS: 1, SIGN: 1, SQRT: 1, POWER: 1, MOD: 1, CEILING: 1, FLOOR: 1, MROUND: 1 }, GUARDS = new Map();
  // a cell of a kept column of one's own that stands blank, for a formula that reads it: the column's own formula in that row, so the reader is handed the error it has no value for, or an empty cell (step OE1c;
  // `mo[slot].by`: the formula by the columns' own numbers). Its rows as they stand in the source alone: a sheet of them in another order (`pkd`) is only looked at
  var LESS = new WeakMap();
  function whyless(s, r, c) {
    var slot = s.co[c], q = s.mo[slot], L, z = lastOf(s); if (!q || !q.by || s.pkd || (s.mk && s.mk[slot]) || r > z) return null; L = LESS.get(s); if (!L) LESS.set(s, L = {});
    if (L[slot] === undefined) L[slot] = guarded(unkeyed(q.by, z, function (k) { return (s.ko || s.co).indexOf(+k.slice(1)); }) || "") || null; return L[slot] ? { t: "", fm: L[slot], sh: [r - 1, 0], fa: q.fa } : null;
  }
  // a formula by keys said by others (`at(key)`: the other key, null where there is none): "" where one is gone
  function rekeyed(t, at) { var gone = false, o = String(t || "").replace(KEYED, function (m, k, how) { if (!k) return m; k = at(k); if (k == null) gone = true; return "{" + k + how + "}"; }); return gone ? "" : o; }
  function guarded(t) {
    var had = GUARDS.get(t), T, i, a, b, deep = [], shut = 0, refs = [], no = false; if (had !== undefined) return had; T = F().lex(t) || [];
    for (i = 0; i < T.length; i++) {
      a = T[i]; b = T[i - 1]; if (a.k === "op" && a.v === "(") { deep.push(b && b.k === "id" && !RECKONS[String(b.v).toUpperCase()] ? 1 : 0); shut += deep[deep.length - 1]; } else if (a.k === "op" && a.v === ")") shut -= deep.pop() || 0;
      if (shut) continue; if (a.k === "op" && /^([<>=&]|<=|>=|<>)$/.test(a.v)) no = true;
      if (a.k === "ref" && !a.ar && !(T[i + 1] && T[i + 1].v === ":") && !(b && b.v === ":")) { b = t.slice(a.a, a.b) + '=""'; if (refs.indexOf(b) < 0) refs.push(b); }
    }
    a = no || !refs.length ? t : "=IF(" + (refs.length > 1 ? "OR(" + refs.join(",") + ")" : refs[0]) + ',"",' + t.replace(/^\s*=/, "") + ")"; if (GUARDS.size > 500) GUARDS.clear(); GUARDS.set(t, a); return a;
  }
  // the name such a column has until it is given one, from its formula by the columns' keys: [a fixed frame, the columns or the number in it]
  function called(t) {
    var K = "\\{([^{}<:^]+)\\}", m = new RegExp("^=" + K + "([-+*/])(?:" + K + "|\\(?(-?\\d+(?:\\.\\d+)?%?)\\)?)$").exec(t), l;
    if (m) return [{ "+": "$1 plus $2", "-": "$1 minus $2", "*": "$1 times $2", "/": "$1 divided by $2" }[m[2]], { k: m[1] }, m[3] ? { k: m[3] } : { n: m[4] }];
    m = new RegExp("^=" + K + "/SUM\\(\\{([^{}<:^]+):\\}\\)$").exec(t); if (m && m[1] === m[2]) return ["Share of $1", { k: m[1] }]; m = /^=SUM\(\{([^{}<:^]+)\^\}\)$/.exec(t); if (m) return ["Running total of $1", { k: m[1] }];
    l = keysOf(t); return l.length > 1 ? ["From $1 and $2", { k: l[0] }, { k: l[1] }] : l.length ? ["From $1", { k: l[0] }] : ["Calculation"];
  }
  // a column's name nobody else has (`on(name)`: taken), of `most` letters at most, its number among them, cut between two words where it can be
  function freeName(n0, on, most) {
    var cut = function (z) { if (n0.length <= z) return n0; var i = n0.slice(0, z + 1).lastIndexOf(" "); return n0.slice(0, i > z / 2 ? i : z).trim(); }, n = cut(most), k = 1, x; while (on(n)) { x = " " + (++k); n = cut(most - x.length) + x; } return n;
  }
  function grows(s, a) {
    var own = 0, l, c, x, k, p; if (!s.lk) return null;
    if (a.k === "insert" && a.what === "col") { if (s.gn) return s.gn; for (k in s.ro || {}) if (s.co.indexOf(+k) >= 0) own++; return own + whole(a.n == null ? 1 : a.n, 1, ANY) > 12 ? GROW.full : ""; }
    if (a.k === "delete" && a.what === "col") { p = span(s, a); for (c = p[0]; c <= p[1]; c++) if (!s.mk || s.mk[s.co[c]] !== 1) return null; return ""; }
    if (a.k !== "put" && a.k !== "edit") return null; if (a.name) return null; l = a.k === "put" ? [{ r0: a.at[0], c0: a.at[1], c1: a.at[1] }] : boxes0(s, a.box);
    for (k = 0; k < l.length; k++) for (c = l[k].c0; c <= l[k].c1; c++) if (!takes(s, s.co[c])) return null;
    if (a.t == null) return ""; x = l[0]; if (!x.r0) return a.k === "put" ? "" : GROW.only; if (!/^\s*=./.test(a.t)) return GROW.only;
    var slot = s.co[x.c0], q = keyed(F().home(String(a.t).trim()), x.r0, lastOf(s), function (c) { return c < s.m ? "s" + s.co[c] : null; }); if (q.why) return q.why; if (F().wide(F().home(String(a.t).trim()))) { p = calc(s).trial(F().home(String(a.t).trim()), x.r0, x.c0); if (p.box || p.no) return GROW.fills; }      // (step FN2)
    var todo = keysOf(q.t), had = {}; while (todo.length) { k = todo.pop(); if (k === "s" + slot) return GROW.self; if (had[k]) continue; had[k] = 1; k = +k.slice(1); todo = todo.concat(s.mk && s.mk[k] ? (function (t) { return t ? keysOf(keyed(t, 1, lastOf(s), function (c) { return "s" + s.co[c]; }).t || "") : []; })(first1(s, k)) : s.mo && s.mo[k] ? s.mo[k].of.map(function (y) { return "s" + y; }) : []); }
    return "";
  }
  function gained(s, a) {
    var mk = Object.assign({}, s.mk), ro = Object.assign({}, s.ro), nm = Object.assign({}, s.nm), to, i, l, z = lastOf(s), t, b, slot = a.k === "put" && a.at[0] ? s.co[a.at[1]] : a.k === "edit" ? s.co[boxes0(s, a.box)[0].c0] : -1; if (slot >= 0) mk[slot] = mk[slot] || 2; b = next(s, { lk: "", ro: null, mk: mk }); carry1(s, b);
    var free = function (sh, n0, c) { return freeName(n0, function (n) { for (var j = 0; j < sh.m; j++) if (j !== c && String(shows(sh, 0, j)).trim().toLowerCase() === n.toLowerCase()) return true; return false; }, 40); };
    if (a.k === "insert") {
      to = act(b, a); var had = {}; b.co.forEach(function (x) { had[x] = 1; }); l = []; to.co.forEach(function (x, c) { if (!had[x]) { mk[x] = ro[x] = 1; l.push(c); } });
      l.forEach(function (c) { var n = nm[to.co[c]] = free(to, a.word || "New column", c); to = act(to, { k: "put", at: [0, c], t: n }); });      // `word`: that name as the reader reads it; it stands until a formula says more
    } else if (a.k === "delete") { to = act(b, a); Object.keys(mk).forEach(function (x) { if (to.co.indexOf(+x) < 0) { delete mk[x]; delete ro[x]; } }); }
    else {
      l = a.k === "put" ? [{ r0: a.at[0], c0: a.at[1], c1: a.at[1] }] : boxes0(s, a.box); if (!l[0].r0) to = act(b, a);
      else { t = F().shift(F().home(String(a.t).trim()), 1 - l[0].r0, 0); i = keyed(t, 1, z, function (c) { return "s" + s.co[c]; }).t || ""; if (/\{[^{}"]*[:^]\}/.test(i)) t = unkeyed(i, z, function (k) { return s.co.indexOf(+k.slice(1)); }) || t; i = undefined;      // a whole column, and "down to this row", are written with their fixed ends, so that every row reads the same as it is kept
        // every row of it, whatever a filter shows: a filter narrows what is seen and never what the column holds, so it is off for the filling alone and stands again as it stood
        var bare = values(b).fl ? next(b, { tv: Object.assign({}, b.tv) }) : null; if (bare) { delete bare.tv.fl; carry1(b, bare); }
        to = act(bare || b, { k: "edit", box: { r0: 1, r1: z, c0: l[0].c0, c1: l[0].c0 }, t: t }); if (bare) { i = next(to, { tv: b.tv }); carry1(to, i); to = i; i = undefined; }
        // the kept columns that read one changed here (`mo[slot].of`), directly or through another, take their own formulas again, so that they follow it in the sheet as they will once it is kept
        for (var on1 = {}, more1 = !!(s.mo && s.mo[slot]), k1; more1;) { on1[slot] = 1; more1 = false; for (k1 in s.mo) if (!on1[k1] && s.mo[k1].by && s.co.indexOf(+k1) >= 0 && s.mo[k1].of.some(function (y) { return on1[y]; })) {
          on1[k1] = 1; more1 = true; if (mk[k1]) continue; mk[k1] = 2; i = s.co.indexOf(+k1); var by1 = unkeyed(s.mo[k1].by, z, function (y) { return s.co.indexOf(+y.slice(1)); }); if (!by1) continue; var tv1 = to.tv, bare1 = tv1 && tv1.fl ? next(to, { tv: Object.assign({}, tv1) }) : null; if (bare1) { delete bare1.tv.fl; carry1(to, bare1); }
          to = act(bare1 || to, { k: "edit", box: { r0: 1, r1: z, c0: i, c1: i }, t: by1, asis: !s.mo[k1].fa }); if (bare1) { by1 = next(to, { tv: tv1 }); carry1(to, by1); to = by1; } } } i = undefined;
        // a name nobody gave follows the formula (`say`: a frame as the reader reads it)
        if (mk[slot] === 1 && nm[slot] !== undefined && String(shows(to, 0, l[0].c0)) === nm[slot]) {
          i = called(keyed(t, 1, z, function (c) { return "s" + s.co[c]; }).t || ""); var W = i.slice(1).map(function (q) { return q.n || String(shows(to, 0, s.co.indexOf(+q.k.slice(1)))); }); i = (a.say ? a.say(i[0]) : i[0]).replace(/\$([12])/g, function (m, k) { return W[k - 1]; }).replace(/\s+/g, " ").trim(); nm[slot] = free(to, i, l[0].c0); i = undefined;
          to = act(to, { k: "put", at: [0, l[0].c0], t: nm[slot] });
        } }
    }
    for (i in mk) if (mk[i]) break; t = next(to, { lk: s.lk, mk: i === undefined || !Object.keys(mk).length ? null : mk, nm: nm, ro: Object.keys(ro).length ? ro : null }); carry1(to, t); return divSaid(t);
  }
  // (step R-Total-3) the Total row of a sheet whose columns of one's own were just made or changed: one that is a division now has its two totals divided there at once, one that is none any more its own sum or average, so
  // it says in Edit what it says once it is kept; every other total stays as it stands
  function divSaid(s) {
    var z = footRow(s), g = null, hits = [], c, t, two, was, to; if (z < 2) return s;
    for (c = 0; c < s.m; c++) {
      if (!((s.ro && s.ro[s.co[c]]) || (s.mk && s.mk[s.co[c]]))) continue; two = dividedIn(s, c); was = divAt(s, z, c); if (!two && !was) continue; t = String(raw(s, z, c)).trim(); if (two && !was && t && !TR().footOf(t, c, 1, z - 1)) continue;
      to = two ? divSay(two, z - 1) : "=SUBTOTAL(" + (averaged(s, c) ? 1 : 9) + "," + F().addr(1, c) + ":" + F().addr(z - 1, c) + ")"; if (to === t) continue; g = g || open(s); set(g, z, c, typed(to, wears(val(s, z, c)), s)); hits.push({ r0: z, r1: z, c0: c, c1: c });
    }
    if (!g) return s; to = done(g); SHEET.hit = hits; carry(s, to); return to;
  }
  function carry1(s, to) { thrown(s, to, true); var K = CALC.get(s); if (K) { CALC.delete(s); K.src(source(to)); CALC.set(to, K); } }      // the same cells under another value of the sheet: what was worked out stays worked out
  function growing(s) { return Object.keys(s.mk || {}).map(Number).filter(function (x) { return s.co.indexOf(x) >= 0; }).sort(function (a, b) { return a - b; }).map(function (x) { return { slot: x, was: s.mk[x] === 2, name: String(shows(s, 0, s.co.indexOf(x))).replace(/\s+/g, " ").trim(), t: first1(s, x), fa: firstFa(s, x) }; }); }
  // `gn`: why no column can be made in this very sheet, in words (its rows are not one under the other as its table has them); `gt`: it is that table, shown only for a column to be made (decision 9940):
  // the look of the other columns is not changed there
  function owned(s, mo, gn, gt) { return next(s, { mo: mo, gn: gn === undefined ? s.gn || "" : gn || "", gt: gt === undefined ? s.gt || 0 : gt ? 1 : 0 }); }
  function onMade(s, a) { var l = a.box ? boxes0(s, a.box) : a.what === "col" && a.from != null ? [{ c0: Math.min(a.from, a.to == null ? a.from : a.to), c1: Math.max(a.from, a.to == null ? a.from : a.to) }] : [], c, i; for (i = 0; i < l.length; i++) for (c = l[i].c0; c <= l[i].c1; c++) if (!takes(s, s.co[c])) return false; return l.length > 0; }
  function lineup(s, c, down) {      // `c`: a column, or the levels as a sort takes them ([{ c, down, hand }], step FL2)
    var a = { by: Array.isArray(c) ? c : [{ c: c, down: !!down }], head: 1, look: 1 }, no = s.mk ? GROW.line : whySort(s, a); if (no) return no;
    var B = body(s, 1), rows = [], r; for (r = B[0]; r < B[1]; r++) rows.push(r); rows = ordered(s, rows, a.by); for (r = B[1]; r < s.n; r++) rows.push(r); return rows;
  }
  // ---- the columns an answer of several lies over are one thing in every order of columns (step FN2): it lies from its first cell on, so any other column between them would stand under its figures.
  // `co`: the columns' numbers in the order asked for -> the same with each such run together, where its first stands, in the order it has
  function overCols(s) { return fillsOf(s).length ? lying(s).filter(function (q) { return q[3] > 1; }) : []; }
  function together(s, co) {
    var link = {}, out = [], L = overCols(s), at = {}; if (!L.length) return co; L.forEach(function (q) { for (var c = q[1] + 1; c < q[1] + q[3]; c++) link[c] = 1; }); s.co.forEach(function (slot, c) { at[slot] = c; });
    co.forEach(function (x) { var c = at[x]; if (link[c]) return; do out.push(s.co[c]); while (link[++c]); }); return out;
  }
  // why columns are not moved, put in or taken out: they would leave a part of an answer behind, stand in the middle of one, or take away a column it fills without the formula itself; "" none
  function tornBy(s, a) {
    var p = a.k === "insert" ? null : span(s, a), at = whole(a.at, 0, s.m), k = a.k, q; if (k === "move" && at >= p[0] && at <= p[1] + 1) return "";
    q = overCols(s).filter(function (y) { var c = y[1], z = c + y[3] - 1, on = p && p[0] <= z && p[1] >= c; return k === "delete" ? on && p[0] > c : on ? p[0] > c || p[1] < z : at > c && at <= z; })[0]; return q ? liesSaid(k === "insert" ? SAY.liesPut : k === "delete" ? SAY.lies : SAY.liesMove, q) : "";
  }
  function lookLaid(s, o) {
    o = o || {}; var at = {}, had = {}, cw = o.cw || {}, hide = {}, P, tv = s.tv, n = 0; s.co.forEach(function (slot, c) { at[slot] = c; });
    var co = (o.order || []).filter(function (x) { if (at[x] === undefined || had[x]) return false; had[x] = 1; return true; }); co = co.concat(s.co.filter(function (x) { return !had[x]; }));
    if (co.some(function (x, c) { return x !== s.co[c]; })) co = together(s, co);      // (step FN2) the columns one answer lies over stay beside each other
    var moved = co.some(function (x, c) { return x !== s.co[c]; }); if (moved) P = co.map(function (x, c) { return [at[x], at[x], c - at[x]]; }).sort(inOrder);
    (o.hide || []).forEach(function (x) { if (at[x] !== undefined && !hide[x]) { hide[x] = 1; n++; } }); if (n) { ((tv && tv.hc) || []).forEach(function (x) { hide[x] = 1; }); tv = Object.assign({}, tv, { hc: co.filter(function (x) { return hide[x]; }) }); }
    see(co.length); return next(s, { co: co, ko: koOf(s.ko || s.co, co), cw: co.map(function (x) { return cw[x] > 0 ? inches(cw[x]) : s.cw[at[x]]; }), tv: tv, tr: moved ? trOf(s, null, P, true) : s.tr, mv: moved ? s.mv | 2 : s.mv });
  }
  // (step WB1b) a look laid and taken off again moves no column: where each of the columns `was` (their numbers, in the order the sheet was read in) stands at its own place, its columns count as not moved
  // (`shifts`), so an ordinary Save of a source whose columns the page shows in another order leaves what reads its cells as it is
  function stays(s, was) { return s.mv & 2 && was.every(function (x, c) { return s.co[c] === x; }) ? next(s, { mv: s.mv & 1 }) : s; }
  // ---- what a sheet wears by its columns (step OE1), as values to keep with a record beside its words, so a newer file wears it again: `worns(s, key)` reads it off
  // a sheet (`key(number)` a column's name), `wearing(s, l, slot)` lays it on one (`slot(name)` the column's number, -1: gone), `wornKept(l, has)` is its one cleaner:
  //   { wear: { key: { f?, nf?, bd? } } what a whole column wears;  top, end: the same of its heading and of its last cell where they wear another ({}: nothing);
  //     tb: the table's style, switches, colour by value (`cv`) and filters (`fl`), a column by its name;  high: [the row of headings, every other row] in inches, 0 as they need }
  // each only where there is one, never a row's. A sheet that keeps cells of its own look keeps them beside (`more`)
  var ELSE = { hr: 1, hc: 1, fzc: 1, dv: 1, kd: 1, gb: 1 };      // hidden and held columns are said by the look's own names; what is typed and how rows stand is no look
  function byName(tb, name) { var o = {}; Object.keys(tb).forEach(function (k) { o[k] = k === "cv" || k === "fl" ? tb[k].map(function (r) { var c = name(r.c), f = r.f === undefined || k === "fl" ? undefined : name(r.f), x = Object.assign({}, r, { c: c }); if (r.f !== undefined && k === "cv") { if (f === undefined) delete x.f; else x.f = f; } return c === undefined ? null : x; }).filter(Boolean) : tb[k]; }); return o; }
  function worns(s, key) {
    var o = {}, V = values(s), tb = {}, of = { wear: {}, top: {}, end: {} }, put1 = function (k, c, w) { of[k][key(s.co[c])] = w; };
    for (var c = 0; c < s.m; c++) { var W = wornBy(s, s.co[c]), a = eff("", W), t = eff(val(s, 0, c), W), z = s.lk && s.n > 2 ? eff(val(s, s.n - 1, c), W) : a; if (W !== BARE) put1("wear", c, a); if (!same(t, a)) put1("top", c, t); if (!same(z, a)) put1("end", c, z); }
    Object.keys(of).forEach(function (k) { if (Object.keys(of[k]).length) o[k] = of[k]; }); Object.keys(V).forEach(function (k) { if (!ELSE[k]) tb[k] = V[k]; }); tb = byName(tb, function (c) { return s.co[c] === undefined ? undefined : key(s.co[c]); }); if (Object.keys(tb).length) o.tb = tb; if (s.rh[0] || s.ra) o.high = [s.rh[0] || 0, s.ra || 0]; see(s.m); return o;
  }
  function wearing(s, l, slot, kind) {
    l = l || {}; var at = {}, was = s.lk, src, wr, g, tv, on = function (k) { var x = slot(k); return at[x] === undefined ? undefined : x; }; if (!(l.wear || l.top || l.end || l.tb || l.high)) return s; s.co.forEach(function (x, c) { at[x] = c; }); s = next(s, { lk: was || "-" });
    if (l.high) s = next(s, { rh: l.high[0] ? Object.assign({}, s.rh, { 0: l.high[0] }) : s.rh, ra: l.high[1] || 0 });
    if (l.tb) { tv = byName(l.tb, on); if (s.tv && s.tv.total) tv.total = 1; else delete tv.total; Object.keys(ELSE).forEach(function (k) { if (s.tv && s.tv[k] !== undefined) tv[k] = s.tv[k]; }); if (tv.fl && !tv.fl.length) { delete tv.fl; if (tv.fr === 2) delete tv.fr; } s = next(s, { tv: Object.keys(tv).length ? tv : null }); }
    if (l.wear) { wr = Object.assign({}, s.wr); Object.keys(l.wear).forEach(function (k) { var x = on(k), nf; if (x === undefined) return; nf = wr[x] && wr[x].nf; wr[x] = eff(l.wear[k], BARE); if (nf && !wr[x].nf) wr[x].nf = nf; });      // a look with no form of its own leaves the one the file writes it in (step IN2)
      s = next(s, { wr: Object.keys(wr).length ? wr : null }); }
    if (s.tv && s.tv.fl) s = marked(s); if (l.tb && l.tb.total) s = byTotal(s, 1, s.co.map(function (x) { return kind ? kind(x) : ""; }));      // its sums are worked out from the rows there are now, never kept
    src = SRC.get(s.bands); g = open(s); [["top", 0], ["end", s.n - 1]].forEach(function (q) { Object.keys(l[q[0]] || {}).forEach(function (k) { var x = on(k), v; if (x === undefined || (q[1] === 0 && q[0] === "end")) return; v = val(s, q[1], at[x]); v = clad(v, l[q[0]][k].nf ? l[q[0]][k] : Object.assign({}, l[q[0]][k], { nf: wornBy(s, x).nf }), wornBy(s, x)); if (!same(v, val(s, q[1], at[x]))) set(g, q[1], at[x], v); }); });
    s = done(g); if (src) SRC.set(s.bands, src); return next(s, { lk: was });
  }
  function wornKept(l, has) {
    var o = {}, ks = [], at = {}, tb = l && l.tb, ok = function (k) { return k.length <= 120 && (!has || has(k)); }, num = function (k) { k = String(k); if (!ok(k)) return undefined; if (at["k" + k] === undefined) { at["k" + k] = ks.length; ks.push(k); } return at["k" + k]; };
    ["wear", "top", "end"].forEach(function (n) { var q = l && l[n], x = {}; if (!q || typeof q !== "object") return; Object.keys(q).slice(0, 2000).forEach(function (k) { if (!ok(k) || !q[k] || typeof q[k] !== "object") return; var w = eff(TR().cellOf(Object.assign({}, q[k], { t: "" }), ANYS), BARE); if (n !== "wear" || Object.keys(w).length) x[k] = w; }); if (Object.keys(x).length) o[n] = x; });
    if (tb && typeof tb === "object") { tb = Object.assign({}, tb); ["cv", "fl"].forEach(function (k) { if (!Array.isArray(tb[k])) delete tb[k]; else tb[k] = tb[k].filter(function (r) { return r && typeof r === "object" && r.c != null; }).slice(0, 2000); }); Object.keys(ELSE).forEach(function (k) { delete tb[k]; }); delete tb.cw; delete tb.rh; tb = byName(tb, num); tb = byName(TR().tkeys(tb, {}, ANY, ks.length, ANYS), function (c) { return ks[c]; }); if (Object.keys(tb).length) o.tb = tb; }
    if (l && Array.isArray(l.high)) { var h = [inches(l.high[0]), inches(l.high[1])]; if (h[0] || h[1]) o.high = h; } return o;
  }
  // the same sheet with those columns' figures written as a file's page writes them;  whether two sheets hold the same rows of cells (an act that only sizes, hides or dresses a whole
  // column shares them), and whether column `slot` reads the same in both
  function asFile(s, way) { return next(s, { way: way }); }
  function sameRows(a, b) { return a.bands === b.bands; }
  function sameColumn(a, b, slot) { return a.bands.length === b.bands.length && a.bands.every(function (x, k) { see(1); var y = b.bands[k]; return x === y || (x.n === y.n && x.x === y.x && x.c[slot] === y.c[slot]); }); }
  function isOwn(s, c) { return !!s.ro && !!s.ro[s.co[c]]; }
  Object.assign(G.PORTAL.cells, { rekeyed: rekeyed, waysKnown: waysSaid, powered: powered, freeName: freeName, guarded: guarded, turned: turned, grows: grows, gained: gained, growing: growing, owned: owned, takes: function (s, c) { return !!s.lk && takes(s, s.co[c]); }, keyed: keyed, unkeyed: unkeyed, keysOf: keysOf, looks: looks, worns: worns, wearing: wearing, wornKept: wornKept, lazy: lazy, plus: plus, less: less, picked: picked, lineup: lineup, laid: lookLaid, otherwise: otherwise, keptAs: function (s) { return s.ko || null; }, tornBy: tornBy, stays: stays, isOwn: isOwn, asFile: asFile, namesIn: figured1, aparts: aparts, joins: joins, saysAt: says1, sameRows: sameRows, sameColumn: sameColumn, reads: reads, figured: figured, asFigures: asFigures });
  // ---- choosing and moving as the best spreadsheet program has it (step TE2a of the one table engine; the owner, 23 December 2026: "with
  // the mouse, I should be able to drag and select multiple columns and multiple rows: that smooth flow"). The rules of it, pure, for every
  // screen that shows a sheet (templates/grid.js first); in the app alone, a downloaded file chooses no cell.
  //   jump(s, r, c, dr, dc)   where Ctrl and an arrow lead: the last cell of the run it stands in, else the next that holds something, else the edge -> [r, c]
  //   block(s, r, c)          the table round a cell: grown until an empty row and column stand round it (a box; the cell alone where nothing does)
  //   last(s)                 the last row and the last column that hold anything -> [r, c]
  //   beside(s, box)          the row the column beside the box runs on to, at its left, else at its right (a double click on the fill square)
  //   lines(s, sel, what)     the columns ("col") or rows of a selection as runs [from, to], in order, none twice
  //   says(s, sel)            what is chosen in words: [the app's word, its letters and numbers]
  //   totals(s, box)          the chosen cells added up, a run at a time: { more(cells) -> true when done, sum() -> { cells, count, n, sum, avg, lo, hi, say } };
  //                           a cell two boxes share counts once; a column's figures are kept a band with the very list they were read from
  //   lands(s, a)             the box an act `carry` lays its range on
  //   act { k: "carry", from: box, to: box or [r, c], copy, of }   a range moved, or copied (`copy`), with its formulas, its look and its merged cells: moved, a formula that
  //                           read it reads it where it went (PORTAL.formula.carried); copied, each formula is shifted as the fill handle shifts it, and `to` an
  //                           exact number of times its size is filled whole. `of`: the sheet as it stood when it was copied (none said: this one)
  function stands(s, r, c) { var v = val(s, r, c); return (typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== "") || (!TWIN.has(s) && !!lies(s, r, c)); }
  function jump(s, r, c, dr, dc) {
    var d = dr || dc, len = dr ? s.n : s.m, i = dr ? r : c, on = function (x) { see(1); return dr ? stands(s, x, c) : stands(s, r, x); }, room = function () { return i + d >= 0 && i + d < len; };
    if (!room()) return [r, c];
    if (on(i) && on(i + d)) { i += d; while (room() && on(i + d)) i += d; } else { i += d; while (room() && !on(i)) i += d; }
    return dr ? [i, c] : [r, i];
  }
  function block(s, r, c) {
    var b = { r0: r, r1: r, c0: c, c1: c }, grew = true;
    var any = function (r0, r1, c0, c1) { r0 = Math.max(0, r0); r1 = Math.min(s.n - 1, r1); c0 = Math.max(0, c0); c1 = Math.min(s.m - 1, c1); for (var i = r0; i <= r1; i++) for (var j = c0; j <= c1; j++) { see(1); if (stands(s, i, j)) return true; } return false; };
    while (grew) {
      grew = false;
      while (b.r1 + 1 < s.n && any(b.r1 + 1, b.r1 + 1, b.c0 - 1, b.c1 + 1)) { b.r1++; grew = true; }
      while (b.r0 > 0 && any(b.r0 - 1, b.r0 - 1, b.c0 - 1, b.c1 + 1)) { b.r0--; grew = true; }
      while (b.c1 + 1 < s.m && any(b.r0 - 1, b.r1 + 1, b.c1 + 1, b.c1 + 1)) { b.c1++; grew = true; }
      while (b.c0 > 0 && any(b.r0 - 1, b.r1 + 1, b.c0 - 1, b.c0 - 1)) { b.c0--; grew = true; }
    }
    return b;
  }
  function last(s) {
    s = shown(s); var r = 0, c, k, i, j;
    for (k = s.bands.length - 1; k >= 0 && !r; k--) for (j = 0; j < s.m; j++) { if (!s.bands[k].c[s.co[j]]) continue; for (i = s.at[k] + s.bands[k].n - 1; i > r && i >= s.at[k]; i--) { see(1); if (stands(s, i, j)) { r = i; break; } } }
    for (c = s.m - 1; c > 0; c--) for (k = 0; k < s.bands.length; k++) { if (!s.bands[k].c[s.co[c]]) continue; for (i = s.at[k]; i < s.at[k] + s.bands[k].n; i++) { see(1); if (stands(s, i, c)) return [r, c]; } }
    return [r, 0];
  }
  function beside(s, b) {
    if (b.r1 + 1 >= s.n) return b.r1;      // (step XH1: an empty column between them is passed over)
    var side = function (c, by) { while (c >= 0 && c < s.m && !stands(s, b.r1, c)) c += by; return c < 0 || c >= s.m || !stands(s, b.r1 + 1, c) ? b.r1 : jump(s, b.r1, c, 1, 0)[0]; }, l = side(b.c0 - 1, -1);
    return l > b.r1 ? l : side(b.c1 + 1, 1);
  }
  // ---- a sum in one press (step FN1): where the total of what is chosen goes, as a reader would look for it, and what it takes. Pure: it answers the acts, never does them
  //   summed(s, { box, head? }, fn) -> { why } where there is nothing to add up or something stands in its place, `head`: the first row is the headings (a year there is no figure), else { acts: [act, ...], at: [r, c] the first
  //   total, took: [the cells each one reads] };  `fn` "sum" | "avg" | "count" | "max" | "min"
  // An empty cell in hand takes the figures over it, else those at its left; chosen columns (a run of rows, or whole) get theirs under them, one row
  // beside it; an empty last row or last column of what is chosen is where they go. With a filter on a column's total is a SUBTOTAL: of the rows that show
  var TOTALS = { sum: ["SUM", 9], avg: ["AVERAGE", 1], count: ["COUNT", 2], max: ["MAX", 4], min: ["MIN", 5] };
  function summed(s, q, fn) {
    var T = TOTALS[fn] || TOTALS.sum, K = runs(s), A = F().addr, acts = [], took = [], at = null, why = "", row1 = false, col1 = false, pre = [], heads = q.head || values(s).head ? 1 : 0;
    // On a data source's sheet (`own`, its first row the headings; not one that stands as its file has it, `q.free`) every row under the headings is a row of the data, so a column's
    // total stands in the table's Total row alone (points F346, decisions 10020, 10028): never in a cell of a row of data, whatever is chosen. `tot`: the columns that get theirs
    var tot = s.own && heads && !s.lk && !q.free ? [] : null;
    var fig = function (r, c) { see(1); if (r < heads || c < 0 || !stands(s, r, c)) return false; var q = cell(s, r, c); return !!TR().tfig({ t: q.fm === undefined ? q.t : shows(s, r, c), nf: q.nf }); }, free = function (r, c) { return r >= s.n || c >= s.m || !stands(s, r, c); };
    var said = function (b, over) { var t = A(b.r0, b.c0) + ":" + A(b.r1, b.c1); return K && !over ? "=SUBTOTAL(" + T[1] + "," + t + ")" : "=" + T[0] + "(" + t + ")"; };
    var lay = function (to, b, over) {      // one total, or a run of them down a column, in the empty cells `to`
      if (to.c0 >= s.m) col1 = true; if (tot && !over) { if (!tot.some(function (x) { return x.c === to.c0; })) tot.push({ c: to.c0, like: [b.r1, b.c1] }); return; }
      for (var r = to.r0; r <= to.r1; r++) if (!free(r, to.c0)) { why = SAY.stands; return; } if (to.r1 >= s.n) row1 = true;
      var nf = fn === "count" ? null : cell(s, b.r1, b.c1).nf, box1 = { r0: to.r0, r1: to.r1, c0: to.c0, c1: to.c0 }; acts.push({ k: "edit", box: box1, t: said(b, over) }); if (nf && nf.k !== "date" && !(to.r0 < s.n && to.c0 < s.m && cell(s, to.r0, to.c0).nf)) acts.push({ k: "nf", box: box1, nf: nf });
      took.push(over ? { r0: to.r0, r1: to.r1, c0: b.c0, c1: b.c1 } : b); if (!at) at = [to.r0, to.c0];
    };
    var own = function (r, c, across) { var v = val(s, r, c), L = typeof v !== "string" && typeof v.fm === "string" ? (F().lex(fmSeen(s, v)) || []).filter(function (t) { return t.k === "ref"; }) : []; return L.length > 0 && L.every(function (t) { return across ? t.r === r : t.c === c && t.r < r; }); };      // a total of its own row, or of the column over it
    // the Total row with the columns' totals in it: the one that stands (`footRow`), else put on right under the last row that holds something, as Table style's Total is (`totalled`:
    // a row put in where the data ends at the sheet's foot, empty rows under it let go); a last row that holds nothing but sums of the rows over it is that row (a source kept so
    // before). Each total adds up its whole column, every row of the data, and with a filter on the rows that show: a figure typed later into any of them is counted
    var footAll = function () {
      var z = footRow(s), z0, zt, n0 = acts.length;
      if (z > 0) { zt = z; z0 = z - 1; } else if (footWhole(s, zt = last(s)[0])) { z0 = zt - 1; if (zt < s.n - 1) pre.push({ k: "delete", what: "row", from: zt + 1, to: s.n - 1 }); pre.push({ k: "set", v: { total: 1 } }); }
      else { z0 = last(s)[0]; zt = z0 + 1; if (z0 === s.n - 1) pre.push({ k: "insert", what: "row", at: s.n }); else if (z0 < s.n - 2) pre.push({ k: "delete", what: "row", from: z0 + 2, to: s.n - 1 }); pre.push({ k: "set", v: { total: 1 } }); }
      if (z0 < heads) { why = SAY.noFigures; pre = []; return; }
      tot.forEach(function (x) {
        if (why) return; var j = x.c, rng = A(heads, j) + ":" + A(z0, j), nf = fn === "count" || !x.like || x.like[1] >= s.m ? null : cell(s, x.like[0], x.like[1]).nf, box1 = { r0: zt, r1: zt, c0: j, c1: j };
        if (zt < s.n && j < s.m && stands(s, zt, j)) { if (!own(zt, j)) why = SAY.stands; else if (!at) at = [zt, j]; return; }
        acts.push(Object.assign({ k: "put", at: [zt, j], t: K ? "=SUBTOTAL(" + T[1] + "," + rng + ")" : "=" + T[0] + "(" + rng + ")" }, j < s.m && isOwn(s, j) ? { own: 1 } : {}));
        if (nf && nf.k !== "date" && !(zt < s.n && j < s.m && cell(s, zt, j).nf)) acts.push({ k: "nf", box: box1, nf: nf }); took.push({ r0: heads, r1: z0, c0: j, c1: j }); if (!at) at = [zt, j];
      });
      if (!why && acts.length === n0 && !pre.length) why = SAY.summed;
    };
    var ends = function () {
      if (tot && tot.length && !why) footAll(); if (why || !(acts.length + pre.length)) return { why: why || SAY.noFigures };
      if (col1) acts.unshift({ k: "insert", what: "col", at: s.m, n: 1 }); if (row1) acts.unshift({ k: "insert", what: "row", at: s.n, n: 1 }); return { acts: pre.concat(acts), at: at, took: took };
    };
    var bs = boxesOf(s, q.box), b0 = bs[0], one = bs.length === 1 && (b0.r0 === b0.r1 && b0.c0 === b0.c1 || (s.mg && !!merged(s, b0.r0, b0.c0) && same(merged(s, b0.r0, b0.c0), [b0.r0, b0.c0, b0.r1 - b0.r0 + 1, b0.c1 - b0.c0 + 1])));
    if (one) {
      var r = b0.r0, c = b0.c0, u = r - 1, l = c - 1; if (!free(r, c)) return { why: SAY.inHand };
      if (tot && r > heads && (r === footRow(s) || r > last(s)[0])) { for (u = r - 1; u >= heads && u > r - 5000 && !fig(u, c); ) u--; if (u >= heads && u > r - 5000) { tot.push({ c: c, like: [u, c] }); return ends(); } u = r - 1; }      // in the Total row, or the empty last row: its column's total is meant
      while (fig(u, c)) u--; while (fig(r, l)) l--;
      var over = r - 1 - u, left = c - 1 - l; if (!over && !left) return { why: SAY.noFigures };
      if (left && (!over || (over === 1 && left > 1) || own(r - 1, c, true))) lay({ r0: r, r1: r, c0: c }, { r0: r, r1: r, c0: l + 1, c1: c - 1 }, true); else lay({ r0: r, r1: r, c0: c }, { r0: u + 1, r1: r - 1, c0: c, c1: c });
      return ends();
    }
    bs.forEach(function (b) {
      if (why) return; var cols = b.r0 === 0 && b.r1 === s.n - 1 && s.n > 1, rows = b.c0 === 0 && b.c1 === s.m - 1 && s.m > 1, r1 = b.r1, c1 = b.c1, i, j, a, z;
      var bareRow = function (r) { for (var c = b.c0; c <= b.c1; c++) { see(1); if (stands(s, r, c)) return false; } return true; }, bareCol = function (c) { for (var r = b.r0; r <= r1; r++) { see(1); if (stands(s, r, c)) return false; } return true; };
      if (cols) while (r1 > 0 && bareRow(r1)) r1--; if (rows) while (c1 > 0 && bareCol(c1)) c1--;
      var foot = !cols && r1 > b.r0 && bareRow(r1), edge = !rows && c1 > b.c0 && bareCol(c1), tr = foot ? r1 : r1 + 1, tc = edge ? c1 : c1 + 1, side = b.r0 === tr - 1 || edge || (rows && !cols), down = b.r0 !== tr - 1 && !(rows && !cols), top = -1, low = -1;
      if (side) for (i = b.r0; i < tr; i++) {      // beside each run of rows that hold figures
        for (j = b.c0; j < tc && !fig(i, j); ) j++; if (j >= tc) continue; for (a = i; i + 1 < tr && fig(i + 1, j); ) i++;
        lay({ r0: a, r1: i, c0: tc }, { r0: a, r1: a, c0: j, c1: tc - 1 }, true); if (top < 0) top = a; low = i;
      }
      if (down) for (j = b.c0; j < tc + (edge && top >= 0 ? 1 : 0); j++) {      // under each column that holds figures
        if (edge && j === tc) { a = top; z = low; } else { for (a = b.r0; a < tr && !fig(a, j); ) a++; if (a >= tr) continue; for (z = tr - 1; !fig(z, j); ) z--; }
        if (own(z, j)) { why = SAY.summed; return; } lay({ r0: tr, r1: tr, c0: j }, { r0: a, r1: z, c0: j, c1: j });
      }
    });
    return ends();
  }
  // the total row put on a sheet whose first row is its headings (step SV1): right under the last row that holds something, the sum of every column of figures in it at once,
  // the average under one that is averaged (`kind(c)` "sum" | "avg" | anything else: none). Pure: the acts, in their order, never done here; with a filter on, of the rows that show
  // `shown`: always of the rows that show, whichever is put on first, the total or a filter (a sheet of looks, step OE1)
  // `divs`: which of its columns are a division, by their places, where a sheet of looks has said so already (step R-Total-3)
  function totalled(s, kind, shown, divs) {
    if (s.lk) { var dv = s.co.map(function (x, c) { return dividedIn(s, c); }), on = { k: "set", v: { total: 1 }, sums: s.co.map(function (x, c) { return kind(c); }) }; if (dv.some(Boolean)) on.divs = dv; return [on]; }      // where looks are all it takes its switch says it all (step OE1)
    var z = last(s)[0], l = [], c, a, T, two, K = runs(s), A = F().addr, q, there = footWhole(s, z);      // (`there`: a source kept with a row of sums under its rows, decision 10029: that row is the Total row, the empty rows under it let go)
    if (there) { if (z < s.n - 1) l.push({ k: "delete", what: "row", from: z + 1, to: s.n - 1 }); z--; } else if (z === s.n - 1) l.push({ k: "insert", what: "row", at: s.n }); else if (z < s.n - 2) l.push({ k: "delete", what: "row", from: z + 2, to: s.n - 1 });
    l.push({ k: "set", v: { total: 1 } }); if (z < 1) return l;
    for (c = 0; c < s.m; c++) { q = kind(c); T = TOTALS[q]; if (!T || (q !== "sum" && q !== "avg") || (there && stands(s, z + 1, c) && !(q === "sum" && addText(String(raw(s, z + 1, c)), z + 1, c) === "sum" && String(raw(s, z + 1, c)).replace(/\$/g, "").toUpperCase().indexOf(A(1, c) + ":" + A(z, c)) < 0))) continue; a = A(1, c) + ":" + A(z, c);      // (one written before more rows came takes them in, step R-Twice)
      l.push(Object.assign({ k: "put", at: [z + 1, c], t: q === "avg" && (two = divs ? divs[c] : dividedIn(s, c)) ? divSay(two, z) : K || shown ? "=SUBTOTAL(" + T[1] + "," + a + ")" : "=" + T[0] + "(" + a + ")" }, isOwn(s, c) ? { own: 1 } : {})); }
    return l;
  }
  // (step R-Twice) the Total row's own formula of a column as another program has to read it: a row it passes by is named by nothing there, so the rows it adds up are said run by run; "" as it stands, null as its figure
  // (more runs than such a formula takes)
  function footText(s, c) {
    var z = footRow(s), A = z > 0 ? addsUp(s) : ADDNO, t, m, a, L = [], from = 1, two = z > 1 ? divAt(s, z, c) : null, B1, r1, bare1 = false;
    if (two) {      // (step R-Total-3) a division passes by the rows that have no figure of its own: where there is one, both sums are asked of the rows in which its column holds a figure
      for (r1 = 1; r1 < z && !bare1; r1++) bare1 = A.has(r1) || !divHeld(s, two, r1); if (!bare1) return ""; a = function (x) { return F().addr(1, x) + ":" + F().addr(z - 1, x); };
      B1 = "," + a(c) + ",\">-999999999999999\")"; return "=" + (two.n !== 1 ? F().numSay(two.n) + "*" : "") + "SUMIFS(" + a(two.a) + B1 + "/SUMIFS(" + a(two.b) + B1 + (two.m !== 1 ? "/" + F().numSay(two.m) : "");
    } if (!A.rows.length || !(t = footOver(s, z, c, s.n))) return ""; m = /^=SUBTOTAL\((\d+),/.exec(t); a = F().colAZ(c); A.rows.concat([z]).forEach(function (r) { if (r > from) L.push(a + (from + 1) + ":" + a + r); from = r + 1; }); if (!L.length || L.length > 30) return null;
    t = String(raw(s, z, c)).trim(); return /^=\s*SUBTOTAL/i.test(t) ? "=SUBTOTAL(" + m[1] + "," + L.join(",") + ")" : "=" + /^=\s*([A-Z]+)/i.exec(t)[1].toUpperCase() + "(" + L.join(",") + ")";
  }
  // the rows named (`addsUp(s).held`) made right by one press (F498): each total leaves its row of the data, which stays, and stands in the table's one Total row, put on where there is none (`totalled`); a row that holds sums alone
  // stays where it is and is counted no more. -> the sheet as it is then. Never done unasked
  function addsDone(s, kind) {
    var S = addSums(s), H = addsUp(s).held, cols = {}, to = s, z; H.forEach(function (r) { if (addAlone(s, r, S[r])) return; S[r].forEach(function (c) { cols[c] = 1; to = act(to, { k: "put", at: [r, c], t: "" }); }); });
    if (Object.keys(cols).length) { if (footRow(to) < 0) totalled(to, kind).forEach(function (a) { to = act(to, a); }); z = footRow(to); Object.keys(cols).forEach(function (c) { c = +c; if (z > 1 && !stands(to, z, c)) to = act(to, { k: "put", at: [z, c], t: (runs(to) ? "=SUBTOTAL(9," : "=SUM(") + F().addr(1, c) + ":" + F().addr(z - 1, c) + ")" }); }); }
    if (to === s) to = next(s, {}); to.sums0 = to.sums1 = 0; return to;
  }
  // whether the last row of a sheet kept before step SV1 is its total: the switch was a look alone then, and the row under it may be a row of the data. It is one only where nothing stands in it but
  // the word for it, or a formula in it adds up, averages or counts the rows over it; a row that holds a figure, or a name with no such formula, is data, and stays it
  // whether the last row holds nothing but sums of the rows over it and the word for it (the word alone too, as a file's own Total row comes in): a total row whatever the switch
  // says, never a row of the data (decisions 10028, 10029)
  function footOnly(s, z) {      // (`z`: the last row that holds something, where empty rows stand under it)
    var c, t, any = false; if (z == null) z = s.n - 1; if (z < 2 || z >= s.n || values(s).total) return false;
    for (c = 0; c < s.m; c++) {
      t = String(raw(s, z, c)).trim(); see(1); if (!t) continue; any = true; if (t.charAt(0) !== "=") { if (!/^((grand|sub)[\s-]?)?(totals?|totaux|totales|sum|somme|suma)\s*:?$/i.test(t)) return false; continue; }
      if (!/^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(/i.test(t) || !(t.match(/\$?[A-Z]{1,3}\$?\d+/gi) || [""]).every(function (x) { x = +(/\d+$/.exec(x) || [0])[0]; return x > 0 && x <= z; })) return false;
    }
    return any;
  }
  // whether that row is the table's own Total row: none of its sums begins under the first row of the data (step R-Twice), for then it is the last group's, stays where it is, and the Total row stands under it
  function footWhole(s, z) { for (var c = 0, t; z > 1 && c < s.m; c++) { t = String(raw(s, z, c)); if (addText(t, z, c) === "sum" && !/^[^A-Z]*[A-Z]+\s*\((?:\s*\d+\s*,)?\s*\$?[A-Z]+\$?[12]\b/i.test(t)) return false; } return footOnly(s, z); }
  function sumRow(s) { return s.own && footOnly(s) ? s.n - 1 : -1; }      // the place of such a row in a data source's sheet, whose totals say how they are made (step R-Total-2); -1: none
  function foots(s) {
    var z = s.n - 1, c, t, some = false, sums = false; if (z < 1) return false;
    for (c = 0; c < s.m; c++) {
      t = String(raw(s, z, c)).trim(); see(1); if (!t) continue; if (t.charAt(0) === "=") { some = true; if (/^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(/i.test(t) && (t.match(/\$?[A-Z]{1,3}\$?\d+/gi) || [""]).every(function (x) { x = +(/\d+$/.exec(x) || [0])[0]; return x > 0 && x <= z; })) sums = true; continue; }
      if (TR().tnum(t)) return false; if (!/^((grand|sub)[\s-]?)?(totals?|totaux|totales|sum|somme|suma)\s*:?$/i.test(t)) some = true;
    }
    return sums || !some;
  }
  // ---- what kind of thing is chosen (step PV2: the panel opens the card that fits), by what is counted already and the cell in hand alone, never a walk
  //   kind(s, { sel, box, cur, n, head? }) -> "cols" | "rows" | "all" | "figures" | "days" | "words" | "sum" (one empty cell right under or beside a figure: a total goes
  //   there, as `summed` finds) | "empty" | "" while it is not counted;  `n` what `totals` says of the choice ({ count, n }), null until then;  `head`: the first row is the headings
  function kind(s, q) {
    var by = [].concat(q.sel).map(function (x) { return x.by; }), bs = boxesOf(s, q.box), b = bs[0], n = q.n, h = q.head || values(s).head ? 1 : 0, M;
    if (by[0] !== "cells" && by.every(function (x) { return x === by[0]; })) return by[0]; if (!n) return "";
    var at = function (r, c) { see(1); var q = cell(s, r, c); return { t: q.fm === undefined ? q.t : shows(s, r, c), nf: q.nf }; }, fig = function (r, c) { return r >= h && c >= 0 && !!TR().tfig(at(r, c)); }, day = function (r, c) { var x = at(r, c); return r >= h && !!TR().tdate(x.t) && !(x.nf && x.nf.k === "text"); };
    if (!n.count) { M = merged(s, b.r0, b.c0); return bs.length === 1 && ((b.r0 === b.r1 && b.c0 === b.c1) || (M && same(M, [b.r0, b.c0, b.r1 - b.r0 + 1, b.c1 - b.c0 + 1]))) && (fig(b.r0 - 1, b.c0) || fig(b.r0, b.c0 - 1)) ? "sum" : "empty"; }
    if (h && bs.every(function (x) { return x.r1 === 0; })) return "words"; if (n.n * 2 >= n.count) return "figures";
    return day(q.cur[0], q.cur[1]) || day(b.r1, b.c1) ? "days" : "words";
  }
  function lines(s, sel, what) {
    var a = what === "col" ? "c0" : "r0", z = what === "col" ? "c1" : "r1", out = [];
    [].concat(box(s, sel)).map(function (b) { return [b[a], b[z]]; }).sort(inOrder).forEach(function (p) { var e = out[out.length - 1]; if (e && p[0] <= e[1] + 1) e[1] = Math.max(e[1], p[1]); else out.push(p); });
    return out;
  }
  function says(s, sel) {
    var A = F().colAZ, one = function (x) {
      var b = box(s, x), a = A(b.c0) + (b.r0 + 1), z = A(b.c1) + (b.r1 + 1);
      return x.by === "all" ? ["The whole sheet", ""] : x.by === "cols" ? (b.c0 === b.c1 ? ["Column", A(b.c0)] : ["Columns", A(b.c0) + "\u2013" + A(b.c1)])
        : x.by === "rows" ? (b.r0 === b.r1 ? ["Row", String(b.r0 + 1)] : ["Rows", (b.r0 + 1) + "\u2013" + (b.r1 + 1)]) : a === z ? ["Cell", a] : ["Cells", a + ":" + z];
    };
    if (!Array.isArray(sel)) return one(sel); if (sel.length === 1) return one(sel[0]);
    var l = sel.map(one), k = l.every(function (x) { return /^Col/.test(x[0]); }) ? "Columns" : l.every(function (x) { return /^Row/.test(x[0]); }) ? "Rows" : l.every(function (x) { return x[0] === "Cell"; }) ? "Cells" : "Ranges";
    return [k, l.slice(0, 4).map(function (x) { return x[1]; }).join(", ") + (l.length > 4 ? ", \u2026" : "")];
  }
  // boxes that share no cell, the same cells in all
  function apart(l) {
    var out = [];
    l.forEach(function (x) {
      var left = [x];
      out.forEach(function (y) {
        var to = [], put = function (r0, r1, c0, c1) { if (r0 <= r1 && c0 <= c1) to.push({ r0: r0, r1: r1, c0: c0, c1: c1 }); };
        left.forEach(function (p) {
          if (p.r1 < y.r0 || p.r0 > y.r1 || p.c1 < y.c0 || p.c0 > y.c1) { to.push(p); return; }
          var a = Math.max(p.r0, y.r0), z = Math.min(p.r1, y.r1);
          put(p.r0, y.r0 - 1, p.c0, p.c1); put(y.r1 + 1, p.r1, p.c0, p.c1); put(a, z, p.c0, y.c0 - 1); put(a, z, y.c1 + 1, p.c1);
        });
        left = to;
      });
      out = out.concat(left);
    });
    return out;
  }
  var SUMS = new WeakMap();
  function sum0() { return { by: {}, w: 0, n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0, like: null, mix: false }; }
  function adds(a, x) { var K = G.PORTAL.exact; return K ? K.add(a, x) : a + x; }
  function unlike(a, b) { var p = a.nf || BARE, q = b.nf || BARE; return a.x.pre !== b.x.pre || a.x.suf !== b.x.suf || TR().isPer(a.x, a.nf) !== TR().isPer(b.x, b.nf) || p.k !== q.k || p.cur !== q.cur || p.pre !== q.pre || p.suf !== q.suf; }
  // cells that say a figure with its unit ("2 days"), gathered by the unit (step SV1, F138): whether they are counted is the reader's one rule (PORTAL.ingest.units), asked once all of them are known
  function united(by, c) {
    var U = (G.PORTAL.ingest || {}).units, u, x, e; if (!U || typeof c.t !== "string" || (c.nf && c.nf.k === "text")) return; u = U.at(c.t); if (!u || u === "?") return; x = TR().tnum(U.bare(c.t)); if (!x) return;
    e = by[u] || (by[u] = { n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0 }); e.n++; e.tot = adds(e.tot, x.v); e.lo = Math.min(e.lo, x.v); e.hi = Math.max(e.hi, x.v); e.d = Math.max(e.d, x.d);
  }
  function meet(by, more) { Object.keys(more || {}).forEach(function (u) { var y = more[u], e = by[u] || (by[u] = { n: 0, tot: 0, lo: Infinity, hi: -Infinity, d: 0 }); e.n += y.n; e.tot = adds(e.tot, y.tot); e.lo = Math.min(e.lo, y.lo); e.hi = Math.max(e.hi, y.hi); e.d = Math.max(e.d, y.d); }); }
  function agreed(by, w, n) { var U = (G.PORTAL.ingest || {}).units, m = {}, k; Object.keys(by).forEach(function (u) { m[u] = by[u].n; }); k = U ? U.one(m, w, n) : ""; return k ? by[k] : null; }
  WORKS.sum = function (each) {
    var S = sum0(); each(function (c) {
      if (c.t === "") return; S.w++; if (c.nf && c.nf.k === "date") return; var x = TR().tfig(c), nf = c.nf; if (!x) { united(S.by, c); return; }
      if (nf && nf.h && x.pct && nf.k !== "pct") { x.v = TR().hundred(x.v); x.pct = false; }      // a format of a table made before step TE1d: the figure its cell shows
      S.n++; S.tot = adds(S.tot, x.v); if (x.v < S.lo) S.lo = x.v; if (x.v > S.hi) S.hi = x.v; var d = nf && nf.d != null ? nf.d + (nf.k === "pct" ? 2 : 0) : x.d + (x.pct ? 2 : 0); if (d > S.d) S.d = d;      // the decimals of the figure itself: 12.5% is 0.125
      if (!S.like) S.like = { x: x, nf: c.nf || null }; else if (!S.mix && (x.pre || x.suf || x.pct || c.nf || S.like.x.pre || S.like.x.suf || S.like.x.pct || S.like.nf) && unlike(S.like, { x: x, nf: c.nf })) S.mix = true;
    }); return S;
  };
  // (step R-Twice) the boxes without the rows that add up those over them, as the Total row is no figure beside the ones it adds up; a box that holds such rows alone keeps them
  function addsCut(s, L) {
    var A = addsUp(s), out = []; L.forEach(function (b) { var from = b.r0, part = [], r; if (b.r0 === b.r1) { out.push(b); return; } A.rows.forEach(function (x) { if (x < b.r0 || x > b.r1) return; if (x > from) part.push({ r0: from, r1: x - 1, c0: b.c0, c1: b.c1 }); from = x + 1; }); if (from <= b.r1) part.push({ r0: from, r1: b.r1, c0: b.c0, c1: b.c1 }); out = out.concat(part.length ? part : [b]); }); return out;
  }
  function totals(s, bx) {
    // (step TE2c: while a filter is on, of the rows that show alone: `parts1` a box's rows, a piece a band, [band, from, to, book, rows])
    var foot = footRow(s), K = runs(s), Bd = body(s), L = apart((Array.isArray(bx) ? bx : [bx]).map(function (b) { b = boxOf(s, b); return foot > b.r0 && b.r1 >= foot ? { r0: b.r0, r1: foot - 1, c0: b.c0, c1: b.c1 } : b; })),      // the total row of a data source is no figure beside the ones it adds up (step SV1)
      Z = addsUp(s).rows.length ? L = addsCut(s, L) : null, T = sum0(), i = 0, j = 0, c = L.length ? L[0].c0 : 0, cells = L.reduce(function (n, b) { return n + (K ? K.many(b.r0, b.r1) : b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1); }, 0), PS = [];
    function parts1(b) {
      var out = [], run = function (a, z) { for (var k = bandOf(s, a); a <= z; k++) { var e = Math.min(z, s.at[k] + s.bands[k].n - 1); out.push([k, a - s.at[k], e - s.at[k], SUMS]); a = e + 1; } }, at = function (r) { var lo = 0, hi = K.rows.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (K.rows[mid] < r) lo = mid + 1; else hi = mid; } return lo; };
      if (!K) { run(b.r0, b.r1); return out; }
      if (b.r0 < Bd[0]) run(b.r0, Math.min(b.r1, Bd[0] - 1)); var lo = at(b.r0), hi = at(b.r1 + 1) - 1;
      pieces(s, K.rows).forEach(function (p) { var a = Math.max(lo, p[1]), z = Math.min(hi, p[2]); if (a <= z) out.push([p[0], a, z, CUTS.get(K.rows).sums, K.rows]); });
      if (b.r1 >= Bd[1]) run(Math.max(b.r0, Bd[1]), b.r1); return out;
    }
    function more(most) {
      for (var did = 0; i < L.length;) {
        var b = L[i], ps = PS[i] || (PS[i] = parts1(b)); if (!ps.length) { i++; j = 0; if (i < L.length) c = L[i].c0; continue; }      // a filter leaves no row of this box showing (a table on a page keeps what was chosen, step TE4a): nothing to add up
        var p = ps[j], k = p[0], arr = s.bands[k].c[s.co[c]], had = arr && p[3].get(arr), y = inBand(s, k, c, p[1], p[2], "sum", p[3], p[4]); did += arr && (!had || p[3].get(arr) !== had) ? p[2] - p[1] + 1 : 1;
        if (y) { meet(T.by, y.by); T.w += y.w; T.n += y.n; T.tot = adds(T.tot, y.tot); T.lo = Math.min(T.lo, y.lo); T.hi = Math.max(T.hi, y.hi); T.d = Math.max(T.d, y.d); if (!T.like) T.like = y.like; else if (y.like && unlike(T.like, y.like)) T.mix = true; T.mix = T.mix || y.mix; }
        if (++j >= ps.length) { j = 0; c++; if (c > b.c1) { i++; if (i < L.length) c = L[i].c0; } }
        if (did >= most) return i >= L.length;
      }
      return true;
    }
    // written as the figures are written (their sign, their format where they all have the one), their thousands apart, plain ones with no more
    // decimals than they need; an average with two decimals more at most
    function sum() {
      var o, e = s.own ? agreed(T.by, T.w, T.n) : null; if (e) { T = Object.assign({}, T, { by: {}, n: T.n + e.n, tot: adds(T.tot, e.tot), lo: Math.min(T.lo, e.lo), hi: Math.max(T.hi, e.hi), d: Math.max(T.d, e.d), like: T.like || { x: {}, nf: null } }); }
      o = { cells: cells, count: T.w, n: T.n }; if (!T.n) return o;
      var x = T.mix ? {} : T.like.x, nf = T.mix || !T.like.nf || T.like.nf.k === "date" ? null : T.like.nf, trim = function (v) { return parseFloat(v.toPrecision(15)); }, two = (nf ? nf.k === "pct" : x.pct) ? 2 : 0;      // written in per cent, a figure shows two decimals fewer
      var say = function (v, d) { if ((!nf || (nf.d == null && nf.k !== "cur")) && !x.pre && !x.suf) while (d > two && +v.toFixed(d - 1) === +v.toFixed(d)) d--; d = Math.max(0, d - two); var y = { v: v, d: d, pre: x.pre || "", suf: x.suf || "", pct: !!x.pct, grp: true }; return TR().tfmt(y, nf ? Object.assign({}, nf, { d: /^(short|sci|acc)$/.test(nf.k) ? nf.d : d }) : null); };
      o.sum = trim(T.tot); o.avg = trim(T.tot / T.n); o.lo = T.lo; o.hi = T.hi;
      var a = 0, top = Math.min(6 + two, T.d + 2), p = Math.pow(10, top), r1 = Math.round(Math.abs(o.avg) * p); while (top - a > T.d && r1 % 10 === 0) { r1 /= 10; a++; }
      o.say = { sum: say(o.sum, T.d), avg: say(o.avg, top - a), lo: say(o.lo, T.d), hi: say(o.hi, T.d) }; return o;
    }
    return { more: more, sum: sum };
  }
  // ---- what the chosen cells wear now (step TE3: the panel lights what they all wear, and nothing where they differ), read by the bands' counts: a
  // column of a band where no cell says its own is one answer, its column's. `worn(s, box)` -> { more(cells) -> true when done, now() -> { "f.b": true,
  // "f.fill": "brand", "nf.k": "num", "bd.t": a line, 0 or "" ... } }: a name not there where the cells differ, "" where none has it (`f.b`, `f.fw`
  // with their style's bold); what a merged cell covers is not asked, nor a row a filter leaves out (step TE2c: what is done is done to those that show). `percent(s, c)`: whether that column's figures are written in per cent
  var WORN = { f: ["font", "pt", "i", "u", "s", "c", "hl", "case", "al", "an", "lh", "fill", "fill2", "dir", "list", "wrap", "ind"], nf: ["k", "d", "p", "ng", "cur", "th", "pre", "suf"], bd: ["t", "r", "b", "l"] };
  function worn(s, bx) {
    var L = apart((Array.isArray(bx) ? bx : [bx]).map(function (b) { return boxOf(s, b); })), V = values(s), S = styleOf(V), M = merges(s), K = runs(s), W = null, had = [], i = 0, c = L.length ? L[0].c0 : 0, r = L.length ? L[0].r0 : 0;
    var bold = function (r, c, role) { return !!(S[partOf(s, V, r, c, role, [0, s.m - 1])] || {}).b; };
    function take(w, bold) {
      if (W && had[0] === w.f && had[1] === w.nf && had[2] === w.bd && had[3] === bold) return; had = [w.f, w.nf, w.bd, bold];
      var f = w.f || BARE, fw = f.fw || (f.b === 1 ? 700 : f.b === 0 ? 400 : bold ? 600 : 400), o = { "f.b": fw >= 600, "f.fw": fw }, first = !W; if (first) W = {};
      Object.keys(WORN).forEach(function (k) { var x = w[k] || BARE; WORN[k].forEach(function (j) { o[k + "." + j] = x[j] === undefined ? "" : x[j]; }); });
      Object.keys(o).forEach(function (k) { if (first) W[k] = o[k]; else if (k in W && !same(W[k], o[k])) delete W[k]; });
    }
    function more(most) {
      for (var did = 0; i < L.length;) {
        var b = L[i], k = bandOf(s, r), z = Math.min(b.r1, s.at[k] + s.bands[k].n - 1), slot = s.co[c], W0 = wornBy(s, slot), h = s.bands[k].h && s.bands[k].h[slot], x, v;
        if (K && !K.many(r, z)) see(1);
        else if ((h && (h[1] || h[2] || h[3] || h[5])) || (V.head && r === 0) || (V.total && z === s.n - 1) || M.some(function (q) { return meets(q, { r0: r, r1: z, c0: c, c1: c }); }))
          for (x = r; x <= z; x++) { if (K && !K.has(x)) continue; v = val(s, x, c); see(1); did++; if (!M.length || !isUnder(s, x, c)) take(eff(v, W0), bold(x, c, typeof v === "string" ? "" : v.r)); }
        else { see(1); did++; take(eff("", W0), bold(-1, c, "")); }
        r = z + 1; if (r > b.r1) { c++; r = b.r0; if (c > b.c1) { i++; if (i < L.length) { c = L[i].c0; r = L[i].r0; } } }
        if (did >= most) return i >= L.length;
      }
      return true;
    }
    return { more: more, now: function () { return Object.assign({}, W); } };
  }
  function percent(s, c) { for (var r = body(s)[0]; r < s.n; r++) { see(1); var q = full(s, r, c), x = q.t !== "" && TR().tfig(q); if (x) return TR().isPer(x, q.nf); } return false; }
  // ---- find on a sheet of any size (step TE2f; the owner, 23 December 2026: "search, and edit based on a word"): what `find` finds, read in runs so
  // the page keeps its turn, and held as places. `seek(s, w, o, was)`: `o` as `find` takes it, with `at` the row it begins at (the first one found
  // from there is known first); `was` the seek before it: what it read of a column of a band is kept with the very list it was read from, so
  // after a cell is changed one list is read again and never the sheet. The answer:
  //   more(most)            reads on, `most` cells at most and the band it is in; true once all is read
  //   rest(most)            then the totals its last row works out, each asking its whole column (step TE2b); true once none is left
  //   count()               how many cells hold it, as far as was read; hidden() how many more stand where nothing shows (a hidden row or column, a row
  //                         a filter leaves out, a shut group: step TE2b): these are only counted, never gone to and never given to `replace`
  //   next(r, c, dir, own)  the one after (-1: before) a cell in reading order, going round; own: that cell too; null: none, or not read yet
  //   place(r, c)           which one that cell is, from 1; 0: it is none of them
  //   within(b)             those in a box, for the rows in view;  bands(), cells(k)  those of one band, for `replace` in runs
  function seek(s, w, o, was) {
    o = o || {}; var M = TR().tmatch(w, o), shown = o.in === "shown", key = JSON.stringify([w, o.whole, o.cell, o.caps, shown]), kept = was && was.key === key, book = kept ? was.book : new WeakMap(), one = kept ? was.one : new Map();
    var L = o.box ? apart(boxesOf(s, o.box)) : [{ r0: 0, r1: s.n - 1, c0: 0, c1: s.m - 1 }], K = s.bands.length, B = new Array(K), k0 = bandOf(s, whole(o.at, 0, s.n - 1)), done = M ? 0 : K, total = 0, V = values(s), PL = plan(s), HC = null, hid = 0;
    if (V.hc) { HC = {}; columns(s).forEach(function (c) { HC[c] = 1; }); if (s.og && s.og.c) for (var c0 in shutCols(s)) if (V.hc.indexOf(+c0) < 0) HC[c0] = 1; }      // a folded line is not hidden: it is found, and its group opened (step GR1)
    // looking in what shows, the total a last row draws in an empty cell is found too (step TE2b): it asks its whole column, so it is read last, in runs of its own (`rest`)
    var sums = M && shown && V.total && s.n > 1 ? L.reduce(function (l, b) { for (var c = b.c0; b.r1 === s.n - 1 && c <= b.c1; c++) if (!/\S/.test(raw(s, b.r1, c))) l.push(c); return l; }, []) : [];
    function hits(t) { var y = one.get(t); if (y === undefined) { y = M.hit(t); if (one.size < 20000) one.set(t, y); } return y; }
    // the rows of a band's column that hold it, counted from the band's first
    function read(k, c, a, b) {
      var band = s.bands[k], slot = s.co[c], arr = band.c[slot], l = [], i, v; if (!arr) return l;
      if (shown && V.dv && ruleAt(V.dv, c)) { see(b - a + 1); for (i = a; i <= b; i++) if (arr[i] !== "" && hits(!(s.at[k] + i) && V.head === undefined ? shows(s, 0, c) : tells(s, s.at[k] + i, c, { late: 1 }).t)) l.push(i); return l; }      // a tick is a box, not its word; its heading is
      var fm = band.h && band.h[slot] && band.h[slot][0], nf = shown ? wornBy(s, slot).nf : 0, way = shown && !nf && filed(s, c), turn = !fm ? 0 : shown ? calc(s).turn(c) : s.tr, own = fm && shown ? calc(s) : 0, e = book.get(arr);
      if (e && e.a === a && e.b === b && e.nf === nf && e.turn === turn && e.own === own) return e.l;
      see(b - a + 1);
      for (i = a; i <= b; i++) { v = arr[i]; if (v !== "" && hits(typeof v === "string" ? (nf ? TR().tword({ t: v, nf: nf }).t : way && s.at[k] + i ? figured(v) : v) : shown ? TR().tword(full(s, s.at[k] + i, c)).t : isFm(v) ? fmSeen(s, v) : v.t)) l.push(i); }
      book.set(arr, { a: a, b: b, nf: nf, turn: turn, own: own, l: l }); return l;
    }
    function band(k) {
      var q = { n: 0, c: [], l: null }, did = 0, at = s.at[k], end = at + s.bands[k].n - 1;
      L.forEach(function (b) { var a = Math.max(b.r0, at), z = Math.min(b.r1, end), l; if (a > z) return; for (var c = b.c0; c <= b.c1; c++) { l = read(k, c, a - at, z - at); did += z - a + 1; l = open1(l, at, c); if (l.length) { q.c.push([c, l]); q.n += l.length; } } });
      B[k] = q; total += q.n; return did;
    }
    // of what was found, what shows; the rest is counted
    function open1(l, at, c) { var n = l.length, y = HC && !HC[c] ? [] : PL ? l.filter(function (i) { return PL.has(at + i) || (!PL.groups && !PL.left(at + i)); }) : l; hid += n - y.length; return y; }
    function sum1(most) {
      var c = sums[0], q = B[K - 1], at = s.at[K - 1], l; if (!warm(s, c, PL, most)) return; sums.shift(); if (!hits(tells(s, s.n - 1, c, { rows: PL ? PL.rows : undefined }).t)) return;
      l = open1([s.n - 1 - at], at, c); if (l.length) { q.c.push([c, l]); q.n++; q.l = null; total++; }
    }
    // a band's places in reading order, one number each, put in order when they are first asked
    function line(k) { var q = B[k], at = s.at[k]; if (!q.l) { q.l = []; q.c.forEach(function (x) { x[1].forEach(function (i) { q.l.push((at + i) * s.m + x[0]); }); }); q.l.sort(function (a, b) { return a - b; }); } return q.l; }
    function under2(l, v) { var lo = 0, hi = l.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (l[mid] < v) lo = mid + 1; else hi = mid; } return lo; }      // how many of them stand before `v`
    function rc(v) { return [Math.floor(v / s.m), v % s.m]; }
    return {
      key: key, book: book, one: one, sheet: s,
      more: function (most) { for (var did = 0; done < K;) { did += Math.max(1, band((k0 + done) % K)); done++; if (did >= most) break; } return done >= K; },
      rest: function (most) { if (sums.length && done >= K) sum1(most); return !sums.length; },
      count: function () { return total; }, hidden: function () { return hid; },
      next: function (r, c, dir, own) {
        var k = bandOf(s, r), v = r * s.m + c, j, l, i, q;
        for (j = 0; j <= K; j++) {
          q = ((k + j * dir) % K + K) % K; if (!B[q]) return null; if (!B[q].n) continue; l = line(q);
          if (j) return rc(l[dir > 0 ? 0 : l.length - 1]);
          i = dir > 0 ? under2(l, own ? v : v + 1) : under2(l, own ? v + 1 : v) - 1; if (i >= 0 && i < l.length) return rc(l[i]);
        }
        return null;
      },
      place: function (r, c) { var k = bandOf(s, r), v = r * s.m + c, l, i, n = 0; if (!B[k] || !B[k].n) return 0; l = line(k); i = under2(l, v); if (l[i] !== v) return 0; for (var j = 0; j < k; j++) n += B[j] ? B[j].n : 0; return n + i + 1; },
      within: function (b) { var out = []; for (var k = bandOf(s, b.r0); k < K && s.at[k] <= b.r1; k++) if (B[k] && B[k].n) { var l = line(k); for (var i = under2(l, b.r0 * s.m), v; i < l.length && l[i] < (b.r1 + 1) * s.m; i++) { v = rc(l[i]); if (v[1] >= b.c0 && v[1] <= b.c1) out.push(v); } } return out; },
      bands: function () { return K; }, cells: function (k) { return B[k] && B[k].n ? line(k).map(rc) : []; }
    };
  }
  // what a `replace` made of the cells it was given: { done, fm: those that show a formula's result and stay as they are, left: every other that
  // stayed (what its format writes, words apart in looks) }
  function replaced(s, to, cells) {
    var o = { done: 0, fm: 0, left: 0 }; cells.forEach(function (p) { var v = val(s, p[0], p[1]); if (v !== val(to, p[0], p[1])) o.done++; else if (isFm(v) || !/\S/.test(typeof v === "string" ? v : v.t)) o.fm++; else o.left++;      // (an empty one found shows its column's total, worked out too)
    }); return o;
  }
  // ---- a range carried: read first, then what it leaves is emptied (moved), then laid where it goes, a cell saying what it wears against
  // its new column's own; a column longer than half of its sheet hands on what its whole column wears, never an object a cell
  function carryOf(s, a) {
    var of = isSheet(a.of) ? a.of : s, f = Array.isArray(a.from) ? a.from : [a.from]; if (f.length !== 1) return null;
    // (step TE2c) a filter is on where it is copied from: the rows that show are copied (`S`; `every`: all of them, a table brought from elsewhere); on where it is laid: on the rows that show (`D`)
    var b = boxesOf(of, f[0])[0], t = Array.isArray(a.to) ? { r0: a.to[0], c0: a.to[1] } : a.to || {}, Kf = a.copy && !a.every ? runs(of) : null, Kt = a.copy ? runs(s) : null, S = Kf ? Kf.list(b.r0, b.r1) : null, h = S ? S.length : b.r1 - b.r0 + 1, w = b.c1 - b.c0 + 1, r = whole(t.r0, 0, s.n - 1), c = whole(t.c0, 0, s.m - 1);
    var H = t.r1 == null ? 1 : Kt ? Kt.many(t.r0, t.r1) : t.r1 - t.r0 + 1, W = t.c1 == null ? 1 : t.c1 - t.c0 + 1, fits = a.copy && H % h === 0 && W % w === 0, x = fits && H ? H / h : 1;
    return { of: of, b: b, h: h, w: w, r: r, c: c, x: x, y: fits ? W / w : 1, S: S && S.length <= b.r1 - b.r0 ? S : null, D: places1(s, Kt, r, h * x) };
  }
  function carryBox(q) { return { r0: q.r, r1: q.D ? q.D[q.D.length - 1] : q.r + q.h * q.x - 1, c0: q.c, c1: q.c + q.w * q.y - 1 }; }
  function whyCarry(s, a) {
    var q = carryOf(s, a); if (!q) return SAY.one; var t = carryBox(q), M = merges(s);
    if (runs(s)) { if (!a.copy && (apartBy(s, q.b.r0, q.b.r1) || apartBy(s, t.r0, Math.min(s.n - 1, t.r1)))) return SAY.left; if (merges(q.of).some(function (m) { return m[2] > 1 && meets(m, q.b); })) return SAY.mergeLeft; }
    if (!a.copy && merges(q.of).some(function (m) { return meets(m, q.b) && !inside(m, q.b); })) return SAY.merged;      // whole columns moved out from under a title
    return M.some(function (m) { see(1); return meets(m, t) && !(q.D && q.D.indexOf(m[0]) < 0) && !(m[0] >= t.r0 && m[0] + m[2] - 1 <= t.r1 && m[1] >= t.c0 && m[1] + m[3] - 1 <= t.c1) && (a.copy || !meets(m, q.b)); }) ? SAY.merged : "";
  }
  ACTS.carry = function (s, a) {
    if (whyCarry(s, a)) return s; var q = carryOf(s, a); if (!q.h) return s; var b = q.b, t = carryBox(q), S = q.S, D = q.D, isTo = null, sy = function (i) { return S ? S[i] : b.r0 + i; }, ty = function (i) { return D ? D[i] : t.r0 + i; }, dr = q.r - b.r0, dc = q.c - b.c0, of = q.of, len = s.tr.length, i, j, r, c, k; if (of === s && !dr && !dc && q.x * q.y === 1) return s;
    // (step FN2) cells an answer lies over, copied without its formula, are copied as the words and figures they show; with it they hold nothing, and the answer is laid where its formula goes
    var src = [], worn = [], M = merges(of).filter(function (m) { return inside(m, b); }), loose = a.copy ? lying(of, [b.r0, b.r1], [b.c0, b.c1]).filter(function (y) { return crosses(y, b) && !(within(y, b)); }) : [], seenOf = function (c) { return loose.some(function (y) { return c >= y[1] && c < y[1] + y[3]; }) ? shown(of) : of; };
    for (c = b.c0; c <= b.c1; c++) { var col = new Array(q.h); if (S) for (i = 0; i < q.h; i++) col[i] = val(seenOf(c), S[i], c); else for (k = bandOf(of, b.r0), r = b.r0; r <= b.r1; k++) { var arr = seenOf(c).bands[k].c[of.co[c]], z = Math.min(b.r1, of.at[k] + of.bands[k].n - 1); for (; r <= z; r++) col[r - b.r0] = arr ? arr[r - of.at[k]] : ""; } src.push(col); worn.push(wornBy(of, of.co[c])); }
    see(q.h * q.w);
    var s1 = grown(s, t.r1 + 1, t.c1 + 1), g = Object.assign(open(s1), { under: 1 }), wr = Object.assign({}, s1.wr), wrs = false;
    if (!a.copy) for (c = b.c0; c <= b.c1; c++) {      // what it leaves: nothing, wearing nothing
      var slot = s1.co[c], W0 = wornBy(s1, slot), full = b.r0 === 0 && b.r1 === s.n - 1; if (full && W0 !== BARE) { delete wr[slot]; wrs = true; }
      var none = full ? "" : clad("", {}, W0); for (r = b.r0; r <= b.r1; r++) if (src[c - b.c0][r - b.r0] !== none) set(g, r, c, none);
    }
    var at = function (r, c) { k = bandOf(s1, r); var x = (g.bands || s1.bands)[k].c[s1.co[c]]; return x ? x[r - s1.at[k]] : ""; };
    for (j = 0; j < q.w * q.y; j++) {
      var from = src[j % q.w], Wf = worn[j % q.w], sl = s1.co[t.c0 + j], Wt = wr[sl] || BARE, gone = Wt, tall = q.h * q.x; c = t.c0 + j;
      if (!same(Wf, Wt) && tall > MOST && tall * 2 > s1.n) { Wt = Wf; if (Wf === BARE) delete wr[sl]; else wr[sl] = Wf; wrs = true; if (D && !isTo) { isTo = new Uint8Array(s1.n); D.forEach(function (y) { isTo[y] = 1; }); } for (r = 0; r < s1.n; r++) { if (D) { if (isTo[r]) continue; } else if (r === t.r0) r = t.r1 + 1; if (r >= s1.n) break; var o = at(r, c), o1 = clad(o, eff(o, gone), Wt); if (o1 !== o) set(g, r, c, o1); } }
      for (i = 0; i < tall; i++) {
        var v = from[i % q.h], y = v, r1 = ty(i);
        if (a.copy && isFm(v)) {      // shifted as a filled formula is: where it was shifted the same way before, by one step the longer
          var sh = v.sh || [0, 0], sr = r1 - sy(i % q.h), sc = t.c0 + j - b.c0 - j % q.w, plain1 = of === s && !v.so && (v.g || 0) === len && sh[0] * sr >= 0 && sh[1] * sc >= 0;
          y = Object.assign({}, v, { fm: plain1 && !(s.ko && sc) ? v.fm : fmOf(of, v) }); delete y.so; delete y.sh; delete y.ol; if (len) y.g = len; else delete y.g; if ((s.ko && sc) || (of !== s && (s.ko || of.ko))) { y.fm = toKept(s, F().shift(fmSeen(of, v), sr, sc)); sr = sc = 0; } else if (plain1) { sr += sh[0]; sc += sh[1]; } if (sr || sc) y.sh = [sr, sc];
        }
        if (Wf !== BARE || Wt !== BARE) y = clad(y, eff(v, Wf), Wt); if (y !== at(r1, c)) set(g, r1, c, y);
      }
    }
    s = done(g); if (wrs) s = next(s, { wr: Object.keys(wr).length ? wr : null });
    if (!a.copy) s = next(s, { mv: s.mv | 1 }); if (!a.copy && (has(s) || s.rd)) s = next(s, { tr: s.tr.concat([among(s, { box: b, dr: dr, dc: dc, n: s.n, m: s.m })]) });
    if (M.length || s.mg) {
      var rest = merges(s1).filter(function (m) { return (!meets(m, t) || (D && D.indexOf(m[0]) < 0)) && (a.copy || !meets(m, b)); });
      for (i = 0; i < q.x; i++) for (j = 0; j < q.y; j++) M.forEach(function (m) { var k0 = S ? S.indexOf(m[0]) : m[0] - b.r0; if (k0 >= 0) rest.push([ty(k0 + i * q.h), m[1] + dc + j * q.w, m[2], m[3]]); });
      s = next(s, { mg: rest.length ? { l: rest.sort(inOrder), g: s.tr.length } : null });
    }
    SHEET.hit = a.copy ? [t] : [b, t]; return s;
  };
  // ---- what was copied laid another way (step XH1): { k: "lay", from, of?, to, only: "words" | "look", turn } : what its cells show alone (a formula's answer), the target keeping
  // what it wears; what they wear alone, the target keeping its words; or all of it turned, its rows as columns (a formula's references turned with it: PORTAL.formula.turned)
  function layOf(s, a) {
    var of = isSheet(a.of) ? a.of : s, b = boxesOf(of, a.from)[0], t = Array.isArray(a.to) ? { r0: a.to[0], c0: a.to[1] } : a.to || {}, K = runs(of), S = K ? K.list(b.r0, b.r1) : null, h = S ? S.length : b.r1 - b.r0 + 1, w = b.c1 - b.c0 + 1, r = whole(t.r0, 0, s.n - 1), c = whole(t.c0, 0, s.m - 1);
    var H = a.turn ? w : h, W = a.turn ? h : w, Hn = t.r1 == null ? H : t.r1 - t.r0 + 1, Wn = t.c1 == null ? W : t.c1 - t.c0 + 1, fits = H && W && Hn % H === 0 && Wn % W === 0 && !runs(s); if (!fits) { Hn = H; Wn = W; }
    return { of: of, b: b, S: S, h: h, w: w, r: r, c: c, H: H, W: W, D: places1(s, runs(s), r, Hn), Hn: Hn, Wn: Wn };
  }
  function layBox(q) { return { r0: q.r, r1: q.D ? q.D[q.D.length - 1] : q.r + q.Hn - 1, c0: q.c, c1: q.c + q.Wn - 1 }; }
  function whyLay(s, a) { var q = layOf(s, a), t = layBox(q), M = function (y, b) { return merges(y).some(function (m) { see(1); return meets(m, b); }); }; return a.turn && runs(s) ? SAY.left : M(s, t) || (a.turn && M(q.of, q.b)) ? SAY.merged : ""; }
  ACTS.lay = function (s, a) {
    if (whyLay(s, a)) return s; var q = layOf(s, a), t = layBox(q), of = q.of, s1 = grown(s, t.r1 + 1, t.c1 + 1), g = open(s1), i, j; if (!q.h) return s; see(q.Hn * q.Wn);
    for (j = 0; j < q.Wn; j++) for (i = 0; i < q.Hn; i++) {
      var y = a.turn ? j % q.W : i % q.H, x = a.turn ? i % q.H : j % q.W, sr = q.S ? q.S[y] : q.b.r0 + y, sc = q.b.c0 + x, r = q.D ? q.D[i] : q.r + i, c = q.c + j, v = val(of, sr, sc), o = val(s1, r, c), Wf = wornBy(of, of.co[sc]), Wt = wornBy(s1, s1.co[c]), n;
      if (a.only === "words") n = plain(isFm(v) ? calc(of).at(sr, sc).t : typeof v === "string" ? v : v.t, wears(o)); else if (a.only === "look") n = clad(o, eff(v, Wf), Wt);
      else { n = v; if (isFm(v)) { n = typed(F().turned(fmSeen(of, v), sr, sc, r, c, of === s ? q.b : null), undefined, s1, v); } n = clad(n, eff(v, Wf), Wt); }
      set(g, r, c, n);
    }
    SHEET.hit = a.only === "look" ? [t] : [t]; return done(g);
  };
  // ---- a few columns' (rows') own lines moved on, closed up or put in another order, the rest of the sheet where it stands (step XH1): { k: "slide", what, x0, x1: the columns (the rows)
  // they are, at, n: n empty lines put in before `at` | from, to: those taken out, what stands after them closing up | from, to, at: moved to stand before `at` }. A formula follows as
  // after the same with whole rows, where what it names lies in those columns whole (PORTAL.formula.moved with `only`): a SUM of all of them stays a SUM of all of them
  // The total row of a data source's sheet is none of it (step SV1, `footed`): it stands where it is, the lines slide over it, and room for the ones put in was made before
  function slideOf(s, a) {
    var col = a.what === "col", len = col ? s.m : s.n, wide1 = col ? s.n : s.m, x0 = whole(a.x0, 0, wide1 - 1), x1 = whole(a.x1, x0, wide1 - 1), put1 = a.n > 0, foot = !col && s.n > 1 && s.own && values(s).total ? s.n - 1 : 0, L = foot ? foot - (put1 ? +a.n : 0) : len, z = Math.min(last(s)[col ? 1 : 0], L - 1), f = whole(a.from, 0, L - 1), t = whole(a.to, f, L - 1), at = whole(a.at, 0, L), P, lo, hi;
    if (put1) { P = pIns(L, at, +a.n); lo = at; hi = Math.max(z, at - 1) + +a.n; } else if (a.at == null) { P = pDel(L, f, t); lo = f; hi = Math.max(z, t); } else { P = pMov(L, f, t, at); lo = Math.min(f, at); hi = Math.max(t, at - 1); }
    if (foot) { if (L < foot) P.push([L, foot - 1, null]); P.push([foot, foot, 0]); }
    return { col: col, len: len, x0: x0, x1: x1, P: P, lo: lo, hi: hi, box: col ? { r0: x0, r1: x1, c0: lo, c1: hi } : { r0: lo, r1: hi, c0: x0, c1: x1 } };
  }
  function whySlide(s, a) { var q = slideOf(s, a), c; if (runs(s)) return SAY.left; if (s.ro) for (c = q.box.c0; c <= q.box.c1 && c < s.m; c++) if (s.ro[s.co[c]]) return SAY.worked; return merges(s).some(function (m) { see(1); return meets(m, q.box); }) ? SAY.merged : ""; }
  ACTS.slide = function (s, a) {
    if (whySlide(s, a)) return s; var q = slideOf(s, a), s1 = q.col ? grown(s, 0, q.hi + 1) : grown(s, q.hi + 1, 0), g = open(s1), from = [], i, x, k, v; if (q.hi < q.lo) return s;
    q.P.forEach(function (p) { if (p[2] === null) return; for (var y = Math.max(q.lo, p[0] + p[2]); y <= Math.min(q.hi, p[1] + p[2]); y++) from[y - q.lo] = y - p[2]; }); see((q.hi - q.lo + 1) * (q.x1 - q.x0 + 1));
    for (x = q.x0; x <= q.x1; x++) {
      var was = []; for (i = q.lo; i <= q.hi; i++) { k = from[i - q.lo]; was.push(k === undefined || k >= q.len ? "" : q.col ? val(s, x, k) : val(s, k, x)); }
      for (i = q.lo; i <= q.hi; i++) { v = was[i - q.lo]; k = from[i - q.lo]; if (q.col) v = clad(v, k === undefined || k >= q.len ? {} : eff(v, wornBy(s, s.co[k])), wornBy(s1, s1.co[i])); if (v !== (q.col ? val(s1, x, i) : val(s1, i, x))) set(g, q.col ? x : i, q.col ? i : x, v); }
    }
    var to = done(g); if (to !== s) to = next(to, { mv: s.mv | 1 }); if (to !== s && (has(s) || s.rd)) to = next(to, { tr: to.tr.concat([among(s1, { band: { col: q.col, x0: q.x0, x1: q.x1, P: q.P }, n: s.n, m: s.m })]) }); SHEET.hit = [q.box]; return to;
  };
  // ---- cells put in between others (step XH1): the box `b` taken out (`copy`: left where it is) and put in before row (`what` "row", from column `to` on) or column `at`; what stood
  // there and after it, in those columns (rows) alone, moves on, and what stood after the box closes up. Slides, and a carry where it goes to other columns
  //   between(s, b, { what, at, to: the first column (row) it goes to, copy }) -> { why } or { to: the sheet, box: where it stands, same: 1 where nothing moved }
  function between(s, b, o) {
    b = boxOf(s, b); var col = o.what === "col", n = col ? s.m : s.n, m = col ? s.n : s.m, a0 = col ? b.c0 : b.r0, a1 = col ? b.c1 : b.r1, x0 = col ? b.r0 : b.c0, x1 = col ? b.r1 : b.c1, h = a1 - a0 + 1, w = x1 - x0 + 1, at = whole(o.at, 0, n), x = whole(o.to, 0, m - w), now = s, why1 = "", same = x === x0;
    var bx = function (y, c) { return col ? { r0: c, r1: c + w - 1, c0: y, c1: y + h - 1 } : { r0: y, r1: y + h - 1, c0: c, c1: c + w - 1 }; }, go = function (a) { if (why1) return; why1 = why(now, a); if (!why1) now = act(now, a); };
    if (!col && s.n > 1 && s.own && values(s).total) { if (a1 >= s.n - 1) return { why: SAY.foot }; at = Math.min(at, s.n - 1); }
    if (runs(s)) return { why: SAY.left }; if ((!same && x <= x1 && x + w > x0) || (o.copy && same && at > a0 && at <= a1)) return { why: SAY.apart }; if (!o.copy && same && at >= a0 && at <= a1 + 1) return { to: s, box: b, same: 1 };
    if (same && !o.copy) { go({ k: "slide", what: o.what, x0: x0, x1: x1, from: a0, to: a1, at: at }); if (at > a1) at -= h; }
    else {
      go({ k: "slide", what: o.what, x0: x, x1: x + w - 1, at: at, n: h }); go({ k: "carry", from: bx(a0 + (same && a0 >= at ? h : 0), x0), to: bx(at, x), copy: o.copy ? 1 : 0 });
      if (!o.copy) go({ k: "slide", what: o.what, x0: x0, x1: x1, from: a0, to: a1 });
    }
    return why1 ? { why: why1 } : { to: now, box: bx(at, x) };
  }
  // the one word of a column that begins with what is being typed (step XH1): looked for in the cells that stand on, up and down from row `r`, never a heading, a figure or a
  // formula; "" where there is none, or more than one
  var WORDS = 2000;
  function wordFor(s, r, c, t) {
    var k = String(t).toLowerCase(), got = "", i, by, v; if (!r || !/\S/.test(k)) return "";
    for (by = -1; by < 2; by += 2) for (i = r + by; i > 0 && i < s.n && Math.abs(i - r) <= WORDS; i += by) {
      v = val(s, i, c); see(1); if (isFm(v)) continue; if (typeof v !== "string") v = v.t; if (v === "") break; if (v.length <= k.length || v.slice(0, k.length).toLowerCase() !== k || v.indexOf("\n") >= 0 || TR().tnum(v) || TR().tdate(v)) { if (v.toLowerCase() === k) return ""; continue; }
      if (got && got.toLowerCase() !== v.toLowerCase()) return ""; got = got || v;
    }
    return got;
  }
  // a table copied elsewhere (a slide's, a dashboard's: step TE2b), as the acts that lay its box `b` from the cell `at`: the whole of it on a sheet that holds no more
  // than it covers is that table itself, its style and its switches with it; a part of it is carried as a range copied here is, and its columns bring their colour
  // by value and their list or ticks
  //   { k: "take", of }      the sheet becomes the table `of`, with no fewer rows and columns than it had
  ACTS.take = function (s, a) { SHEET.hit = null; if (!isSheet(a.of)) return s; var to = grown(a.of, s.n, s.m); return to.own === s.own ? to : next(to, { own: s.own }); };      // (it stays this data source's: what is averaged there is asked of it, step RF2)
  //   `flat`: a file's rows, which are never merged: the merged cells come apart, their words in the first
  function brings(s, of, b, at, flat) {
    var l = brought(s, of, b, at); if (flat) { b = boxesOf(of, b)[0]; var t = l[0].k === "carry" ? carryBox(carryOf(s, l[0])) : null; l.push({ k: "split", box: { r0: at[0], c0: at[1], r1: t ? t.r1 : at[0] + b.r1 - b.r0, c1: at[1] + b.c1 - b.c0 } }); } return l;
  }
  function brought(s, of, b, at) {
    b = boxesOf(of, b)[0]; var end = last(s), V = values(of), l, all = b.r0 === 0 && b.c0 === 0 && b.r1 === of.n - 1 && b.c1 === of.m - 1; if (all && !at[0] && !at[1] && end[0] < of.n && end[1] < of.m) return [{ k: "take", of: of }];
    var a = { k: "carry", from: b, to: at, copy: 1, of: of, every: 1 }; if (whyCarry(s, a)) return [a]; l = [a];
    ["cv", "dv"].forEach(function (k) { (V[k] || []).forEach(function (r) {
      if (r.c < b.c0 || r.c > b.c1) return; var x = Object.assign({}, r), c = r.c - b.c0 + at[1]; delete x.c; if (x.f !== undefined) { if (x.f < b.c0 || x.f > b.c1) delete x.f; else x.f += at[1] - b.c0; } l.push({ k: k, cols: [c], rule: x });
    }); }); if (!s.own && b.r0 === 0 && b.r1 === of.n - 1) (V.kd || []).forEach(function (r) { if (r.c >= b.c0 && r.c <= b.c1) l.push({ k: "kd", cols: [r.c - b.c0 + at[1]], kind: r.k }); }); return l;      // (a column copied whole takes what a person said of its total along)
  }
  // ---- tidying a sheet (step TL1; the owner, 23 December 2026, D-29: "Don't forget to add a capability to remove duplicates, things like that ...
  // Make that easy"). Six acts, each over whole columns (`cols`: their places; `head`: 1 where the first row is the headings though the
  // sheet has no switch for it) and the rows from under the headings to the last that holds anything:
  //   { k: "once", cols, keep: "first" | "last" }   rows that stand more than once taken out: two rows are the same where each of `cols` shows the
  //                          same words, spare spaces aside; a row that says nothing in any of them (PORTAL.profile.empty) is never one
  //   { k: "trim", cols }    spaces in front, behind and doubled inside taken out, as a save keeps words (each line of a cell by itself); `flat`: 1 each cell on one line
  //   { k: "caps", cols, as: "name" | "up" | "low" | "line" }   New York, NEW YORK, new york, New york; a figure and a date stay as they are
  //   { k: "parts", cols, by }   words split at a sign (" " any run of spaces, "-" any dash), the parts in new columns at the right, headed by the
  //                          column's own heading and a number; the column itself stays
  //   { k: "gaps", cols, from: "above" | "below", also }   a cell that says nothing (PORTAL.profile.empty) takes the value over it (under it); a row with nothing in it stays empty;
  //                          words a person wrote for nothing ("n/a", "unknown": PORTAL.profile.written) stay, a value like any other, unless `also` is 1; `sum().written` how many there are
  //   { k: "alike", cols, off: [key, ...] }   values that are probably one (PORTAL.profile.alike) written as the one met most, but the groups in `off`
  //   ahead(s, a)            what such an act would do, worked out in runs so the page keeps its turn: { more(cells) -> true when done, sum() -> { n: the
  //                          cells it changes (rows it takes out), rows: how many there are, fm: formulas it would have changed and leaves, eg: three
  //                          examples { r, c, was, to } (once: { words, rows, more }), cols: the new columns, groups: [{ key, c, to, of: [[value,
  //                          count], ...], n }] } }. The act asked right after takes what was worked out and reads nothing again
  // A formula is never written over: its cell stays, and is counted. A merged cell that would be cut refuses the act (`why`)
  var SPARE = /^\s|\s$|\s\s|[^\S ]/, SAYS = /\S/, AHEAD = new WeakMap(), EGS = 3, HELD = 20000;
  function spaced(t) { return !SPARE.test(t) ? t : t.indexOf("\n") < 0 ? t.replace(/\s+/g, " ").trim() : t.split("\n").map(function (l) { return l.replace(/\s+/g, " ").trim(); }).join("\n").trim(); }      // each line of a cell by itself: its lines stay
  var CAPS = {
    up: function (t) { return t.toUpperCase(); }, low: function (t) { return t.toLowerCase(); },
    name: function (t) { return t.toLowerCase().replace(/(^|[^\p{L}\p{M}\p{N}'\u2019])(\p{L})(?:(['\u2019])(\p{L})(?=\p{L}{2}))?/gu, function (m, a, b, q, d) { return a + b.toUpperCase() + (q ? q + d.toUpperCase() : ""); }); },      // O'Neil, but men's
    line: function (t) { return t.toLowerCase().replace(/(^[^\p{L}\p{N}]*|[.!?]\s+)(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); }
  };
  function wordsAt(s, r, c, v) { return typeof v === "string" ? v : isFm(v) ? String(shows(s, r, c)) : v.t; }
  // a cell with other words: what it wears stays, and the look of single words where each letter keeps its place
  function reworded(v, to) {
    to = words(to); if (typeof v === "string") return to; var y = Object.assign({}, v, { t: to }), at = 0;
    if (y.runs) { if (spaced(v.t) === to) y.runs = spelled(v.runs, to); else if (v.t.length === to.length) y.runs = v.runs.map(function (q) { var t = String(q.t || ""); at += t.length; return Object.assign({}, q, { t: to.slice(at - t.length, at) }); }); else delete y.runs; }
    return kept(y);
  }
  function tidyCols(s, a) { return (Array.isArray(a.cols) ? a.cols : []).filter(function (c, i, l) { return c >= 0 && c < s.m && c % 1 === 0 && l.indexOf(c) === i; }).sort(function (x, y) { return x - y; }); }
  function tidied(s, R) { var K = runs(s); return Math.max(0, K ? K.many(R[0], R[1] - 1) : R[1] - R[0]); }      // how many rows are looked at
  function headed(s, a) { return !!(a.head || values(s).head); }
  function tidyRows(s, a) { var B = body(s); return [Math.max(B[0], headed(s, a) ? 1 : 0), Math.min(B[1], last(s)[0] + 1)]; }
  // the cells of the columns, one column after another from the top (`up`: from its foot), a run at a time: `each(r, c, v)`; a column of a band never
  // typed is passed over whole, unless what is empty matters (`bare`); `next(c)` as a column begins
  function strolls(s, cols, R, o, each) {
    var i = 0, r = null, K = runs(s);
    return function (most) {
      for (; i < cols.length && R[1] > R[0]; ) {
        if (r === null) { r = o.up ? R[1] - 1 : R[0]; if (o.next) o.next(cols[i]); }
        if (K) { r = o.up ? K.back(r) : K.next(r); if (r < R[0] || r >= R[1]) { r = null; i++; continue; } }      // a filter is on: the rows that show
        if (most-- <= 0) return false; see(1);
        var k = bandOf(s, r), arr = s.bands[k].c[s.co[cols[i]]];
        if (arr || o.bare) { var v = arr ? arr[r - s.at[k]] : ""; if (v !== "" || !lies(s, r, cols[i])) each(r, cols[i], v); r += o.up ? -1 : 1; } else r = o.up ? s.at[k] - 1 : s.at[k] + s.bands[k].n;
        if (r < R[0] || r >= R[1]) { r = null; i++; }
      }
      return true;
    };
  }
  // the acts that write a cell where it stands: `to(was, r, c)` the words it is to hold, null: it stays. The sheet is made as they are counted
  function rewrites(s, a, o, to) {
    var R = tidyRows(s, a), g = open(s), out = { n: 0, rows: tidied(s, R), fm: 0, eg: [] }, met = {}, by = o.of || function (was) { return was; };
    return { more: strolls(s, tidyCols(s, a), R, o, function (r, c, v) {
      if (v === "" && !o.bare) return; var was = wordsAt(s, r, c, v), t = to(was, r, c, v); if (t === null || t === was) return; if (isFm(v)) { out.fm++; return; }
      out.n++; if (out.eg.length < EGS && !met[by(was, t)]) { met[by(was, t)] = 1; out.eg.push({ r: r, c: c, was: was, to: t }); } set(g, r, c, reworded(v, t));
    }), sum: function () { return out; }, sheet: function () { return done(g); } };
  }
  function mute(t) { return !SAYS.test(t) || G.PORTAL.profile.empty(t); }      // a cell that says nothing: empty, or the words a file's empty cell is read as ("Region not given"), by the profile's rule
  function once1(fn) { var had = new Map(); return function (t) { var y = had.get(t); if (y === undefined) { y = fn(t); if (had.size < HELD) had.set(t, y); } return y; }; }      // a value met again is not worked out again
  TIDIES.trim = function (s, a) { return rewrites(s, a, {}, a.flat ? function (t) { return spaced(flat(t)); } : spaced); };      // `flat`: each cell on one line, too (step XH2)
  TIDIES.caps = function (s, a) {
    var as = CAPS[a.as] || CAPS.name, R = TR(), to = once1(function (t) { var y = as(t); return y === t || mute(t) || R.tnum(t) || R.tdate(t) ? null : y; }); return rewrites(s, a, {}, to);
  };
  TIDIES.gaps = function (s, a) {
    var hold = null, holds1 = function (r) { for (var c = 0; c < s.m; c++) { see(1); var v = val(s, r, c); if (isFm(v) || SAYS.test(typeof v === "string" ? v : v.t)) return true; } return false; };
    var wrote = 0, w = rewrites(s, a, { bare: true, up: a.from === "below", next: function () { hold = null; }, of: function (was, t) { return t; } }, function (was, r, c) {
      if (s.mg && isUnder(s, r, c)) return null; var own = G.PORTAL.profile.written(was); if (own) wrote++; if (!mute(was) || (own && !a.also)) { hold = was; return null; } return hold === null || !holds1(r) ? null : hold;
    });
    return { more: w.more, sum: function () { return Object.assign({ written: wrote }, w.sum()); }, sheet: w.sheet };
  };
  // how words are split at a sign: the parts with their spare spaces gone, none empty at the end; null: the sign does not part them
  function cutter(by) {
    by = String(by == null ? "" : by); var at = by === " " ? /\s+/ : by === "-" ? /[-\u2010-\u2015\u2212]/ : by;
    return once1(function (t) { if (by === "" || mute(t)) return null; var l = (by === " " ? t.trim() : t).split(at).map(spaced); while (l.length && !l[l.length - 1]) l.pop(); return l.length > 1 ? l : null; });
  }
  TIDIES.parts = function (s, a) {
    var cols = tidyCols(s, a), R = tidyRows(s, a), cut = cutter(a.by), out = { n: 0, rows: tidied(s, R), fm: 0, eg: [], cols: 0 }, wide = {}, met = {};
    return { more: strolls(s, cols, R, {}, function (r, c, v) {
      if (v === "") return; var was = wordsAt(s, r, c, v), l = cut(was); if (!l) return; if (isFm(v)) { out.fm++; return; }
      out.n++; out.cols += Math.max(0, l.length - (wide[c] || 0)); wide[c] = Math.max(wide[c] || 0, l.length); if (out.eg.length < EGS && !met[was]) { met[was] = 1; out.eg.push({ r: r, c: c, was: was, to: l }); }
    }), sum: function () { return out; }, sheet: function () {
      var to = s, names = {}, c, i; if (headed(s, a)) for (c = 0; c < s.m; c++) names[spaced(flat(String(shows(s, 0, c)))).toLowerCase()] = 1;
      cols.slice().reverse().forEach(function (c) {      // from the last, so the places of those before it stand
        var k = wide[c]; if (!k) return; to = insert(to, { what: "col", at: c + 1, n: k }); var g = open(to), name = headed(s, a) ? spaced(flat(String(shows(s, 0, c)))) || "Part" : "", from = 1;
        var taken1 = function () { for (i = 0; i < k; i++) if (names[(name + " " + (from + i)).toLowerCase()]) return true; return false; };
        if (name) { while (taken1()) from++; for (i = 0; i < k; i++) { names[(name + " " + (from + i)).toLowerCase()] = 1; set(g, 0, c + 1 + i, words(name + " " + (from + i))); } }
        over(runs(s), R[0], R[1] - 1, function (r, z) { for (; r <= z; r++) { var v = val(s, r, c); see(1); if (v === "" || isFm(v)) continue; var was = wordsAt(s, r, c, v), l = cut(was) || (mute(was) ? [] : [spaced(was)]); for (i = 0; i < l.length; i++) if (l[i]) set(g, r, c + 1 + i, l[i]); } });
        to = done(g);
      });
      return to;
    } };
  };
  TIDIES.alike = function (s, a) {
    var cols = tidyCols(s, a), R = tidyRows(s, a), met = {}, L = null;
    var more1 = strolls(s, cols, R, { next: function (c) { met[c] = new Map(); } }, function (r, c, v) { if (v === "") return; var t = wordsAt(s, r, c, v), q = met[c].get(t); if (!q) met[c].set(t, q = { name: t, n: 0, fm: 0, ix: r }); if (isFm(v)) q.fm++; else q.n++; });
    // the groups, each written as the one met most: what stands in formulas counts for it, spare spaces aside
    var groups1 = function () {
      if (L) return L; L = []; cols.forEach(function (c) {
        if (!met[c]) return; var all = []; met[c].forEach(function (q) { if (!G.PORTAL.profile.empty(q.name)) all.push({ name: q.name, n: q.n + q.fm, ix: q.ix, q: q }); });
        G.PORTAL.profile.alike(all.sort(function (x, y) { return y.n - x.n || x.ix - y.ix; })).forEach(function (g) {
          var by = new Map(); g.forEach(function (x) { var t = spaced(x.name); by.set(t, (by.get(t) || 0) + x.n); }); var to = "", n = 0; g.slice().sort(function (x, y) { return x.ix - y.ix; }).forEach(function (x) { var t = spaced(x.name); if (by.get(t) > n) { n = by.get(t); to = t; } });
          L.push({ key: colId(s, c) + ":" + g[0].ix, c: c, to: to, of: g.map(function (x) { return [x.name, x.n]; }), n: g.reduce(function (k, x) { return k + (x.name === to ? 0 : x.q.n); }, 0), fm: g.reduce(function (k, x) { return k + (x.name === to ? 0 : x.q.fm); }, 0), at: g });
        });
      }); return L;
    };
    var on = function (a1) { var off = Array.isArray(a1.off) ? a1.off : []; return groups1().filter(function (g) { return off.indexOf(g.key) < 0; }); };
    return { more: more1, sum: function (a1) {
      var out = { n: 0, rows: tidied(s, R), fm: 0, eg: [], groups: groups1().map(function (g) { return { key: g.key, c: g.c, to: g.to, of: g.of, n: g.n }; }) };
      on(a1).forEach(function (g) { out.n += g.n; out.fm += g.fm; if (g.n && out.eg.length < EGS) { var x = g.at.filter(function (y) { return y.name !== g.to && y.q.n; })[0]; out.eg.push({ r: x.ix, c: g.c, was: x.name, to: g.to }); } }); return out;
    }, sheet: function (a1) {
      var by = {}, g = open(s), run; on(a1).forEach(function (x) { by[x.c] = by[x.c] || new Map(); x.at.forEach(function (y) { if (y.name !== x.to) by[x.c].set(y.name, x.to); }); });
      run = strolls(s, cols.filter(function (c) { return by[c]; }), R, {}, function (r, c, v) { if (v === "" || isFm(v)) return; var t = by[c].get(wordsAt(s, r, c, v)); if (t !== undefined) set(g, r, c, reworded(v, t)); }); run(ANY); return done(g);
    } };
  };
  // rows that stand more than once: each row's words made a number by the one rule lines are compared by (PORTAL.ledger.mix), and only rows
  // that share one read again and compared, so no text of 250,000 rows is kept
  TIDIES.once = function (s, a) {
    var cols = tidyCols(s, a), R = tidyRows(s, a), P = G.PORTAL, by = new Map(), of = new Map(), r = R[0], drops = {}, K = runs(s);
    var line = function (i) { see(cols.length); return cols.map(function (c) { return spaced(flat(String(under1(s, i, c)))); }); }, alike1 = function (x, y) { for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; };
    // the rows that go, in order; and the runs of one row kept, for the examples
    var gone = function (a1) {
      var k = a1.keep === "last" ? "last" : "first"; if (drops[k]) return drops[k]; if (k === "first") return drops[k] = Array.from(of.keys());
      var end = new Map(), l = []; of.forEach(function (f, i) { end.set(f, i); }); end.forEach(function (i, f) { l.push(f); }); of.forEach(function (f, i) { if (end.get(f) !== i) l.push(i); }); return drops[k] = l.sort(function (x, y) { return x - y; });
    };
    return { more: function (most) {
      for (; cols.length && r < R[1]; r++) {
        if (K && ((r = K.next(r)) < 0 || r >= R[1])) { r = R[1]; break; }
        if (most <= 0) return false; most -= cols.length; var x = line(r); if (x.every(P.profile.empty)) continue;
        var h = P.ledger.mix(x), b = by.get(h); if (b === undefined) { by.set(h, r); continue; }
        var l = typeof b === "number" ? [b] : b, f = -1; for (var i = 0; i < l.length && f < 0; i++) if (alike1(line(l[i]), x)) f = l[i];
        if (f >= 0) of.set(r, f); else by.set(h, l.concat([r]));
      }
      return true;
    }, sum: function () {
      var eg = [], at = new Map(); of.forEach(function (f, i) { var q = at.get(f); if (!q) { if (eg.length >= EGS) return; at.set(f, q = { words: line(f), rows: [f], more: 0 }); eg.push(q); } if (q.rows.length < 4) q.rows.push(i); else q.more++; });
      return { n: of.size, rows: tidied(s, R), fm: 0, eg: eg };
    }, cuts: function (a1) { var l = null; return merges(s).some(function (q) { if (q[2] < 2) return false; l = l || new Set(gone(a1)); for (var i = q[0]; i < q[0] + q[2]; i++) if (l.has(i)) return true; return false; }); },
    sheet: function (a1) { return taken(s, gone(a1)); } };
  };
  // rows taken out wherever they stand (`list`: in order), in one pass: a band that loses none is shared as it is, the others keep their cells that
  // stay; where every row went is noted once (`tr`), so no formula, height or hidden row is rewritten more than an ordinary delete does
  function taken(s, list) {
    if (!list.length || list.length >= s.n) return s;
    var P = [], ct = s.ct.map(function (x) { return x.slice(); }), bands = [], j = 0, at = 0, i;
    list.forEach(function (r, k) { var e = P[P.length - 1]; if (e && e[2] === null && e[1] === r - 1) { e[1] = r; at = r + 1; return; } if (r > at) P.push([at, r - 1, k ? -k : 0]); P.push([r, r, null]); at = r + 1; }); if (at < s.n) P.push([at, s.n - 1, -list.length]); P.still = 1;
    s.bands.forEach(function (b, k) {
      var z = s.at[k] + b.n, from = j; while (j < list.length && list[j] < z) j++; if (from === j) { bands.push(b); knit(bands, bands.length - 1); return; } if (j - from === b.n && !b.h) return;
      var out = new Uint8Array(b.n), nb = { n: b.n - (j - from), c: [] }; for (i = from; i < j; i++) out[list[i] - s.at[k]] = 1;
      b.c.forEach(function (arr, slot) {
        if (!arr) return; see(b.n); var hs = b.h && b.h[slot] ? b.h[slot].slice() : null, to = [];
        for (var x = 0; x < arr.length; x++) if (!out[x]) to.push(arr[x]); else if (hs && typeof arr[x] !== "string") tally(ct, hs, slot, kinds(arr[x]), -1);
        nb.c[slot] = to; if (hs) (nb.h = nb.h || [])[slot] = hs;
      });
      if (b.x) { nb.x = new Uint8Array(nb.n); for (i = 0, k = 0; i < b.n; i++) if (!out[i]) nb.x[k++] = b.x[i]; }
      if (nb.n) { bands.push(nb); knit(bands, bands.length - 1); }
    });
    return rowsDone(s, bands, P, ct);
  }
  // one act's walk, kept with its sheet (the last asked alone): what only chooses among what was found (which one is kept, a group left out)
  // asks for no other
  function walkOf(s, a) {
    var key = JSON.stringify([a.k, a.cols, a.head ? 1 : 0, a.as, a.by, a.from, a.also ? 1 : 0, a.flat ? 1 : 0]), had = AHEAD.get(s); if (had && had.key === key) return had.w;
    var w = TIDIES[a.k](s, a); AHEAD.set(s, { key: key, w: w }); return w;
  }
  function ahead(s, a) { var w = walkOf(a.apart && TAKESAPART[a.k] ? asunder(s) : s, a); return { more: w.more, sum: function () { return w.sum(a); } }; }
  function whyTidy(s, a) {
    if (!tidyCols(s, a).length) return SAY.cols; if (a.k === "parts") { if (!String(a.by == null ? "" : a.by)) return SAY.sign; return merges(s).some(function (q) { return tidyCols(s, a).some(function (c) { return q[1] <= c && q[1] + q[3] - 1 > c; }); }) ? SAY.merged : ""; }
    if (a.k !== "once") return ""; if (s.low) return SAY.low; var w = walkOf(s, a); w.more(ANY); return w.cuts(a) ? SAY.merged : "";
  }
  Object.keys(TIDIES).forEach(function (k) { ACTS[k] = function (s, a) { if (whyTidy(s, a)) return s; var w = walkOf(s, a), n; w.more(ANY); n = w.sum(a).n; return n ? w.sheet(a) : s; }; });
  // ---- a sheet's own tables, by their headings (step FS1; the owner, 23 December 2026, D-29: "a dropdown to select the header, rather than ...
  // click, click, click, click"). Asked by the card that builds a formula, on a sheet and, through the seam, on a slide's table.
  //   tables(s, head)       [{ r: the headings' row (-1: none), a, b: its first and last row under them, c0, c1, heads: [words] (null: no headings) }]:
  //                         the first row's table first, then a list kept to its right or below, a wholly empty column or rows apart (a column of formulas with no heading yet, one being made, parts them too). `head`: the
  //                         first row is the headings, whatever the sheet's own switch says. A lower or later start is a table only where its first
  //                         row reads as headings (words, no figure, none twice); else it is more rows of the one above. A row that says Total at the
  //                         foot, and the table's own total row, are no rows of it. Kept with the sheet; a band is read again only when it changed
  //   trial(s, text, r, c, nf, over)   what a formula would show in a cell, before it is put there: { v, t }; nothing is laid on the sheet (`over`: other words supposed in some cells, step R-Form-2)
  //   found(s, key, look)   how many rows' value in one column ({ c, r0, r1 }) stands in another, in runs: { more(rows) -> true when done, sum() -> { yes, no } }
  //   made(s, c)            what makes a column (step FV2): { own: true } worked out by the source; { r, text, n, of } a formula, as its first row reads it, in n of its `of` filled cells; null: typed
  //   listed(s, c, r0, r1)  what a column shows, each once, the most met first: [[words, how many]]
  var TABS = new WeakMap(), BARES = new WeakMap(), TOTAL = /^\s*(grand |sub-?)?(totals?|totaux|totales|sum|somme|suma)( g[e\u00e9]n[e\u00e9]ral)?\s*:?\s*$/i;
  // the rows of band k that hold nothing in the columns c0..c1 (true: none of them does), kept with the band while it stands
  function bareIn(s, k, c0, c1) {
    s = shown(s);
    var band = s.bands[k], slots = s.co.slice(c0, c1 + 1), key = slots.join(), had = BARES.get(band), out = [], L, i, j, v; if (!had) BARES.set(band, had = {}); if (had[key]) return had[key];
    L = slots.map(function (x) { return band.c[x]; }).filter(Boolean); if (!L.length) return (had[key] = true);
    for (i = 0; i < band.n; i++) { for (j = 0; j < L.length; j++) { see(1); v = L[j][i]; if (typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== "") break; } if (j === L.length) out.push(i); }
    return (had[key] = out.length === band.n ? true : out);
  }
  // whether a column holds nothing under the first row (its heading aside): a band at a time, kept with the band (step TE2c)
  function bare(s, c) {
    for (var k = 0, q; k < s.bands.length; k++) { q = bareIn(s, k, c, c); if (q !== true && (k || q[0] === 0 || q.length < s.bands[0].n - 1)) return false; }
    return true;
  }
  // what a column is made by (step FV2; the owner: "If a column is created using a formula, use the F icon"): most of its filled cells under the heading hold a formula, and most of those one and the
  // same, each reading its own row. How many hold one is counted already, how many are filled is kept with the bands; of the formulas LOOKED rows, spread over the column, are read, never all of them
  var MADE = new WeakMap(), LOOKED = 64;
  function made(s, c) {
    var kept1 = MADE.get(s); if (!kept1) MADE.set(s, kept1 = {}); if (kept1[c] !== undefined) return kept1[c]; return (kept1[c] = made1(s, c));
  }
  function made1(s, c) {
    if (c < 0 || c >= s.m) return null; if (s.ro && s.ro[s.co[c]] && !(s.mk && s.mk[s.co[c]])) return { own: true };
    var n = (s.ct[0][s.co[c]] || 0) - (isFm(val(s, 0, c)) ? 1 : 0), full = 0, k, q, i, r, v, r0 = -1, text = "", all = 0, one = 0, to = s.n - 1; if (n < 1 || (n < 2 && to > 1)) return null;
    for (k = 0; k < s.bands.length; k++) { q = bareIn(s, k, c, c); full += q === true ? 0 : s.bands[k].n - q.length; } if (stands(s, 0, c)) full--; if (n * 2 <= full) return null;
    // the formula they share is the first one's, else the second's: a running total or a change to the row above often begins with a line of its own (step SO1)
    for (k = 0; k < 2; k++) {
      for (r = r0 + 1 || 1, r0 = -1; r < s.n && r0 < 0; r++) { see(1); if (isFm(val(s, r, c))) r0 = r; } if (r0 < 0) return null; text = fmSeen(s, val(s, r0, c)); all = one = 0;
      for (i = 0; i < Math.min(LOOKED, to); i++) { r = to <= LOOKED ? i + 1 : 1 + Math.floor(i * to / LOOKED); see(1); v = val(s, r, c); if (!isFm(v)) continue; all++; if (F().shift(text, r - r0, 0) === fmSeen(s, v)) one++; }
      if (one * 2 > all || !all) return { r: r0, text: text, n: n, of: full };
    }
    return null;
  }
  function tables(s, head) {
    var key = head ? 1 : 0, had = TABS.get(s); if (had && had[key]) return had[key]; if (!had) TABS.set(s, had = {});
    var out = [], V = values(s), end = body(s)[1], c, g, on = function (c) { if (stands(s, 0, c)) return true; if (c && s.n > 1 && isFm(val(s, 1, c))) return false; for (var k = 0; k < s.bands.length; k++) if (bareIn(s, k, c, c) !== true) return true; return false; };
    if (!head && !V.head) { had[key] = [{ r: -1, a: 0, b: end - 1, c0: 0, c1: s.m - 1, heads: null }]; return had[key]; }
    var word = function (r, c) { return String(shows(s, r, c)).trim(); }, same = function (t) { return G.PORTAL.sources ? G.PORTAL.sources.header(t) : t.toLowerCase(); };
    function part(c0, c1) {                                             // the columns c0..c1, each of them holding something: their rows as blocks
      var from = -1, was = null, R = TR(), close = function (a, b) {
        var t = null, L = [], c, r, seen = {}, fine, fig = false; b = Math.min(b, end - 1); if (b < a) return;
        if (a === 0) t = { r: 0, a: 1, b: b, c0: c0, c1: c1 };
        else {
          for (c = c0; c <= c1; c++) if (stands(s, a, c)) L.push(c);
          fine = b > a && L.length > (c1 > c0 ? 1 : 0) && L[L.length - 1] - L[0] === L.length - 1 && L.every(function (c) { var t = word(a, c), h = same(t), ok = !!h && !seen[h] && !R.tnum(t) && !R.tdate(t) && !isFm(val(s, a, c)); seen[h] = 1; fig = fig || !!(R.tnum(word(a + 1, c)) || R.tdate(word(a + 1, c))); return ok; });
          if (fine && (!was || fig || was.c0 !== L[0] || was.c1 !== L[L.length - 1] || was.heads.some(function (h) { return seen[same(h)]; }))) t = { r: a, a: a + 1, b: b, c0: L[0], c1: L[L.length - 1] };
        }
        if (!t) { if (was) was.b = b; return; }
        // a column at the table's edge with a heading and nothing under it yet, or with no heading, is one being made: no part of the list beside it
        var idle = function (c) { if (!word(t.r, c)) return c > 0; for (var k = bandOf(s, t.a), i; k < s.bands.length && s.at[k] <= t.b; k++) if (bareIn(s, k, c, c) !== true) for (i = Math.max(t.a, s.at[k]); i <= t.b && i < s.at[k] + s.bands[k].n; i++) { see(1); if (stands(s, i, c)) return false; } return true; };
        while (t.c1 > t.c0 && idle(t.c1)) t.c1--; while (t.c0 < t.c1 && idle(t.c0)) t.c0++;
        t.heads = []; for (c = t.c0; c <= t.c1; c++) t.heads.push(word(t.r, c)); was = t; out.push(t);
      };
      for (var k = 0, i, B, at; k < s.bands.length; k++) {
        B = bareIn(s, k, c0, c1); at = s.at[k]; if (B === true) { if (from >= 0) { close(from, at - 1); from = -1; } continue; }
        for (i = 0, r = 0; i <= B.length; i++) { var stop = i < B.length ? B[i] : s.bands[k].n; if (stop > r && from < 0) from = at + r; if (i < B.length && from >= 0) { close(from, at + stop - 1); from = -1; } r = stop + 1; }
      }
      if (from >= 0) close(from, s.n - 1);
    }
    var r = 0; for (c = 0; c < s.m; c = g + 1) { g = c; if (!on(c)) continue; while (g + 1 < s.m && on(g + 1)) g++; part(c, g); }
    out.forEach(function (t) { for (var c = t.c0; c <= t.c1 && t.b > t.a; c++) if (stands(s, t.b, c)) { if (TOTAL.test(word(t.b, c))) t.b--; break; } });
    out = out.filter(function (t) { return t.b >= t.a; }); return (had[key] = out);
  }
  // (step R-Form-2) with `over` [[row, column, words]]: what it would show if those words stood in those cells, asked of a sheet beside this one, so the sheet and all that is worked out of it stay as they are
  function supposed(s, over) { var to = s; over.forEach(function (q) { if (q[1] < s.m && q[2] !== shows(to, q[0], q[1])) to = act(to === s ? Object.assign({}, s) : to, { k: "put", at: [q[0], q[1]], t: q[2] }); }); return to; }
  function trial(s, text, r, c, nf, over) { if (over) s = supposed(s, over); if (s.lk && r && takes(s, s.co[c])) text = guarded(text); var x = calc(s).trial(text, r, c, nf); var y = { v: x.v, t: TR().tword({ t: x.t, nf: nf || undefined, fm: text, calc: 1 }, undefined, null, false).t, aw: x.aw }; if (x.box) { y.box = x.box; y.rows = x.rows; } if (x.no) y.no = x.no; return y; }
  // ---- what the cell in hand has to do with an answer of several cells (step FN2), one rule for the line over the cells, the panel and every place that says it; null: nothing
  //   answer(s, r, c) -> { by: [row, column], box, fm } a cell the formula of another one fills
  //     | { box } the first cell of an answer
  //     | { no: the error, free: { n, box: [boxes] }, room: [rows, columns], go: [row, column] } an answer that cannot lie, and what helps: the typed cells in its way emptied, the rows it lacks put in, the other formula
  //     | { old: 1, box, t } a formula kept from before (9667) that answers something else once its cell is typed again
  // `most` ([rows, columns]) is what the place holds at the most. What a formula would answer is worked out once while what it shows is the same
  var ANSWERS = new WeakMap();
  function answer(s, r, c) {
    var v, x, y, q, k, had, out = null, b; if (!(r < s.n && c < s.m)) return null; v = val(s, r, c);
    if (!isFm(v)) { y = v === "" || typeof v !== "string" && !v.t ? lies(s, r, c) : null; b = y && spill(s, r, c); return b ? { by: y.at, box: b, fm: raw(s, y.at[0], y.at[1]) } : null; }
    if (v.ff) return null; b = spill(s, r, c); if (b) return { box: b }; x = result(s, r, c); q = x && x.v && x.v.e === "#SPILL!" ? x.v.q || ["none"] : null; k = raw(s, r, c); if (!q && (v.fa || !F().before(k))) return null;
    had = ANSWERS.get(s) || {}; ANSWERS.set(s, had); y = r + "," + c + "," + (x ? x.t : "") + "," + (q || []).join(); if (y in had) return had[y];
    var T = q ? { box: x.v.size } : trial(s, k, r, c, v.nf), h = T.box ? T.box[0] : 1, w = T.box ? T.box[1] : 1; if (T.aw) return null;
    if (!q) out = T.box || T.t !== (x ? x.t : "") ? { old: 1, t: T.t, box: { r0: r, r1: r + h - 1, c0: c, c1: c + w - 1 } } : null;
    else {
      out = { no: x.v }; if (q[0] === "lies") out.go = [q[3], q[4]]; if (q[0] === "merge") out.go = [q[1], q[2]];
      if (q[0] === "cell" && T.box) {
        var z = Math.min(s.n, r + h) - 1, g = Math.min(s.m, c + w) - 1, l = [], n = 0, i, a, e; if (g > c) l.push({ r0: r, r1: r, c0: c + 1, c1: g }); if (z > r) l.push({ r0: r + 1, r1: z, c0: c, c1: g });
        l.forEach(function (p) { for (i = p.c0; i <= p.c1; i++) for (e = bandOf(s, p.r0); e < s.bands.length && s.at[e] <= p.r1; e++) { a = s.bands[e].c[s.co[i]]; if (!a) continue; for (var j = Math.max(p.r0, s.at[e]), u = Math.min(p.r1, s.at[e] + s.bands[e].n - 1); j <= u; j++) if (a[j - s.at[e]] !== "" && stood1(a[j - s.at[e]])) n++; } });
        out.free = { n: n, box: l };
      }
      if ((q[0] === "room" || q[0] === "foot") && !(s.most && (s.n + q[1] > s.most[0] || s.m + q[2] > s.most[1]))) out.room = [q[1], q[2]];
    }
    return (had[y] = out);
  }
  function stood1(v) { return typeof v === "string" ? v !== "" : typeof v.fm === "string" || v.t !== ""; }      // a cell that holds something of its own, a format or a colour alone is nothing
  // what the panel says of a formula tried in a cell: its words, what is wrong with it, and how many cells it fills; rows and columns the act itself puts in are nothing wrong
  function tried(s, x) { var no = x.no && !(/^(room|foot)$/.test((x.no.q || [])[0]) && !(s.most && (s.n + x.no.q[1] > s.most[0] || s.m + x.no.q[2] > s.most[1]))) ? x.no : null, v = no || x.v; return { t: no ? no.e : x.t, e: v && (v.form || v.q ? v : v.e), box: x.box && !no ? x.box : null, rows: x.box && !no ? x.rows : null }; }
  function found(s, key, look) { see((look.far ? 0 : look.r1 - look.r0) + key.r1 - key.r0 + 2); return calc(s).found(key, look); }
  function listing(s, c, r0, r1) {
    var had = new Map(), out = [], r, t; for (r = r0; r <= r1; r++) { t = String(shows(s, r, c)); had.set(t, (had.get(t) || 0) + 1); }
    see(r1 - r0 + 1); had.forEach(function (n, t) { out.push([t, n]); }); return out.sort(function (a, b) { return b[1] - a[1]; });
  }
  Object.assign(G.PORTAL.cells, { asks: asks, saidOf: function (s, c, n) { var A = asks(s, c); return { count: n, old: !!A.now && A.top < A.now, kept: kept9(s, c) }; }, byAsk: function (s) { return sorts(s, 1).by; }, dyes: dyes, dyesIn: dyesIn, dyed: dyed, owner: owner, spill: spill, stands: stands, copied: copied, stayed: stayed, sparks: sparks, figd: function (s, c) { return figd(s, c); }, footRow: footRow, adds: addsUp, addsAlike: addsAlike, addsKnown: addsKnown, addsHeld: addsHeld, addsSaid: addsSaid, addsKept: addsKept, addsDone: addsDone, footText: footText, sumRow: sumRow, perSet: function (s, slot) { return (s.tn || {})[slot]; }, perNoted: perNoted, averaged: averaged, footTyped: function (was, s) { return footTyped(was, s) ? SAY.footTyped : ""; }, tables: tables, trial: trial, tried: tried, answer: answer, found: found, listed: listing, bare: bare, made: made, runs: runs, rowsFrom: function (s, r, h) { return places1(s, runs(s), r, h); }, writes: writes, readAs: readAs, offer: offer, wordy: wordy, stood: stood, filterOf: filterOf, filterAs: filterAs, ahead: ahead, brings: brings, between: between, wordFor: wordFor, jump: jump, block: block, last: last, beside: beside, lines: lines, says: says, follow: follow, steps: steps, asOne: asOne, sumsUnits: sumsUnits, summed: summed, totalled: totalled, foots: foots, kind: kind, totals: totals, worn: worn, percent: percent, seek: seek, replaced: replaced, lands: function (s, a) { var q = carryOf(s, a); return q && carryBox(q); } });
  // what the sheet itself asks of the lines above, where they are there: handed to it once they are read
  SHEET.theirs({ plainly: plainly, tieRead: tieRead, tieKeep: tieKeep, reading: reading, bandsOf0: bandsOf0, whyless: whyless, guarded: guarded,
    tieGrown: tieGrown, taken: taken, tieMoved: tieMoved, plan: plan, totalled: totalled, tiesOf: tiesOf, made: made, stands: stands, shutCols: shutCols,
    sumRow: sumRow, carryOf: carryOf, carryBox: carryBox, layBox: layBox, layOf: layOf, slideOf: slideOf, whyCarry: whyCarry, whyLay: whyLay, isOwn: isOwn,
    meet: meet, agreed: agreed, onMade: onMade, GROW: GROW, whyTie: whyTie, tiesIn: tiesIn, whyFold: whyFold, whySlide: whySlide, whyTidy: whyTidy,
    united: united });
  /*>app*/
})();
