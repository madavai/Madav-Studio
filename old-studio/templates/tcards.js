// The cards of a table's right panel, one set for every table of cells (PORTAL.tcards; step TE3 of the one table engine; the owner, 23 December
// 2026, D-23: "can you think of making it really premium, very easy, and very super friendly to use? Maybe should we use icons rather than tile
// text?" and "one table engine ... it has to be one engine"). Six cards: Look, Number, Colour by value, Table style, Rows and columns, Cells;
// each shows what the chosen cells wear now, and writes values only: every act is PORTAL.cells', every control PORTAL.panel's, every colour
// PORTAL.colour's. No rule of a table stands here. A data source's sheet is the first place that asks for them; a slide's and a dashboard's table are the next (step TE4).
//
//   PORTAL.tcards(host) -> { secs(), get(k), set(k, v, o), does(k, button), why(k), menu(), said(), unfold(what), kind(), lately(), busy(), shut() }
//     secs()     the six cards, sections for PORTAL.panel.build
//     get, set   what a row of theirs shows and what it writes (the place's panel hands a key's rest on: `key`)
//     does(k)    an act by its name (the names of `ACTS`), for a key or a menu;  why(k): the words of why it cannot be done for what is chosen, "" when it can
//     menu()     the lines of the right click's menu: the same acts by the same words
//     said()     what is chosen: { name: [[words, own], ...], cells, figures (null while they are being counted) }
//     press(k)   what a key of the sheet does (step TE3b, the names of `KEYS`): how a figure is written, bold and the rest, a frame round what is chosen, no borders
//     kind()     what kind of thing is chosen (step PV2, PORTAL.cells `kind`);  busy()  whether a card waits for cells to be chosen: it is not shut under the reader
//     lately()   the reader's last choices of look, the newest first, as chips: [{ id, t: [[words, own], ...], say: [words, ...], dot, on, fn }]
//     A row says what Find a setting asks of it (step PV2; templates/tguide.js): `find`, more words it is found by; and its `when`, a function, says with `need`
//     ([[a row's key or id, the choices it waits for], ...]) or with `open` (what unfolds it) how it comes to stand there
//     unfold(w)  "mass" (set every chosen cell) or "borders" unfolded; answers the id of the field or tile to stand on
//
// The host is the place that holds the sheet. It is asked for this, and nothing else of the place is known here:
//   sheet()      the sheet as it stands (PORTAL.cells);  chosen()  { sel, box, last, cur } as PORTAL.grid's edit mode gives it
//   act(a, o)    one act of PORTAL.cells or a list of them, one step of the place's Undo -> true when it was made (`o.burst`: joined to the step before it);  undo()
//   ask(fn)      the next cells pressed or dragged over answer fn(box); null: no longer
//   sort(c, down)  the rows put in order by column c, as its heading's arrow does it and says it
//   go(r, c)     that cell chosen, its formula in hand (where a sum was put: step FN1)
//   fit(a, b)    columns a to b as wide as their words;  move(what, a, b, at)  what is chosen moved, and still chosen
//   inches(what, i)   how wide a column (how high a row) is drawn;  copy(), cut(), paste(), find()
//   colours()    { P: the palette, ground, dark } the sheet is drawn in;  fonts  { list, stack } as a "font" row takes them;  allowed()  whether the cards that dress cells stand
//   say(words), paint()   said to the reader; the place paints its panel again;  t(words)  words in the language in use, for a line that holds a value of the reader's own
// and what the place names: `id` (its elements' ids begin with it), `key` (its rows' keys begin with it), `head` (true: the first row is the headings, whatever the sheet's switches say), `flat()` (true: a file's rows, whose cells are not merged).
// Read after the shell (templates/shell.html): a place asks PORTAL.late.ask("shell-tcards", ...) before it builds its panel. In the same script as the sheet
// itself (templates/sheetface.js, gridsheet.js; step TE2d), so what a data source's page needs comes at once.
PORTAL.tcards = (function () {
  "use strict";
  var RUN = 20000, LOOKS_IN = 2000, NS = "http://www.w3.org/2000/svg";
  var SAY = { held: "Copy cells of this sheet first: their look goes with them.", first: "It stands first already.", last: "It stands last already.", two: "Choose two cells or more to merge them.", flat: "A file\u2019s rows hold a value in every cell: only a sheet made by hand merges cells.", one: "No merged cell is chosen.", kind: "This column has a filter of another kind: take it off first.", lone: "It is the only value of this column.",
    shown: "Nothing is hidden.", cols: "Choose two columns or more.", rows: "Choose two rows or more.", all: "All of it is chosen: choose the rows or the columns to take out." };
  var IC = {
    pasteas: ["M9 4h6v3H9z", "M15 5h3v15H6V5h3", "M9.5 12h5", "M9.5 16h5"], pturn: ["M4 4h6v6H4z", "M14 7h3a3 3 0 0 1 3 3v3", "M17.5 11l2.5 2.5 2.5-2.5", "M4 14h6v6H4z"],
    b: ["M7 5h6a3.5 3.5 0 0 1 0 7H7z", "M7 12h7a3.5 3.5 0 0 1 0 7H7z"], i: ["M10 5h7", "M7 19h7", "M14 5l-4 14"], u: ["M7 4v7a5 5 0 0 0 10 0V4", "M5 20h14"], s: ["M4 12h16", "M16.5 7.5C16 5.8 14.3 5 12 5c-2.6 0-4.5 1.2-4.5 3.2 0 1.3.8 2.2 2.2 2.8", "M7 16c.6 1.9 2.5 3 5 3 2.7 0 4.7-1.3 4.7-3.3 0-.6-.2-1.2-.5-1.7"],
    left: ["M4 6h16", "M4 12h10", "M4 18h13"], center: ["M4 6h16", "M7 12h10", "M5.5 18h13"], right: ["M4 6h16", "M10 12h10", "M7 18h13"], t: ["M4 4h16", "M12 20V9", "M8.5 12.5L12 9l3.5 3.5"], m: ["M4 12h16", "M12 3v5.5", "M9.5 6L12 8.5 14.5 6", "M12 21v-5.5", "M9.5 18l2.5-2.5 2.5 2.5"], bo: ["M4 20h16", "M12 4v11", "M8.5 11.5L12 15l3.5-3.5"],
    wrap: ["M4 6h16", "M4 12h12.5a3 3 0 0 1 0 6H12", "M14 15.8L11.8 18l2.2 2.2", "M4 18h4"], ball: ["M4 4h16v16H4z", "M12 4v16", "M4 12h16"],
    bout: ["M4 4h16v16H4z", "M12 8.5h.01", "M12 15.5h.01", "M8.5 12h.01", "M15.5 12h.01", "M12 12h.01"], bin: ["M12 4v16", "M4 12h16", "M4 4h.01", "M20 4h.01", "M4 20h.01", "M20 20h.01"], bnone: ["M4 4h.01", "M12 4h.01", "M20 4h.01", "M4 12h.01", "M12 12h.01", "M20 12h.01", "M4 20h.01", "M12 20h.01", "M20 20h.01"],
    bt: ["M4 4h16", "M4 12h.01", "M12 12h.01", "M20 12h.01", "M4 20h.01", "M12 20h.01", "M20 20h.01"], bb: ["M4 20h16", "M4 12h.01", "M12 12h.01", "M20 12h.01", "M4 4h.01", "M12 4h.01", "M20 4h.01"], bl: ["M4 4v16", "M12 4h.01", "M12 12h.01", "M12 20h.01", "M20 4h.01", "M20 12h.01", "M20 20h.01"], br: ["M20 4v16", "M12 4h.01", "M12 12h.01", "M12 20h.01", "M4 4h.01", "M4 12h.01", "M4 20h.01"],
    solid: ["M4 12h16"], dash: ["M4 12h4", "M10 12h4", "M16 12h4"], dot: ["M5 12h.01", "M9.7 12h.01", "M14.3 12h.01", "M19 12h.01"], brush: ["M5 4h12v5H5z", "M17 6.5h3v5h-8V14", "M10.5 14h3v6h-3z"], wipe: ["M5 19h14", "M7 15l8-8 3 3-8 8H7z"], more: ["M4 7h9", "M17 7h3", "M15 5v4", "M4 17h3", "M11 17h9", "M9 15v4"],
    irow: ["M4 13h16v7H4z", "M12 4v6", "M9 7h6"], irowb: ["M4 4h16v7H4z", "M12 14v6", "M9 17h6"], icol: ["M13 4h7v16h-7z", "M4 12h6", "M7 9v6"], icolr: ["M4 4h7v16H4z", "M14 12h6", "M17 9v6"], del: ["M4 7h16", "M10 11v6", "M14 11v6", "M6 7l1 13h10l1-13", "M9 7V4h6v3"],
    move: ["M12 3v18", "M3 12h18", "M9.5 5.5L12 3l2.5 2.5", "M9.5 18.5L12 21l2.5-2.5", "M5.5 9.5L3 12l2.5 2.5", "M18.5 9.5L21 12l-2.5 2.5"], hide: ["M3 3l18 18", "M10.6 6.2A9.6 9.6 0 0 1 12 6c5 0 9 6 9 6a15 15 0 0 1-3 3.4", "M6.3 7.7A15 15 0 0 0 3 12s4 6 9 6c1.2 0 2.3-.3 3.3-.8"], show: ["M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z", "M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"],
    fitw: ["M4 5v14", "M20 5v14", "M8 12h8", "M10.5 9.5L8 12l2.5 2.5", "M13.5 9.5L16 12l-2.5 2.5"], fith: ["M5 4h14", "M5 20h14", "M12 8v8", "M9.5 10.5L12 8l2.5 2.5", "M9.5 13.5L12 16l2.5-2.5"], evenc: ["M4 5h16v14H4z", "M9.33 5v14", "M14.67 5v14"], evenr: ["M4 5h16v14H4z", "M4 9.67h16", "M4 14.33h16"],
    fzr: ["M4 4h16v16H4z", "M4 9h16", "M4 9.6h16"], fzc: ["M4 4h16v16H4z", "M9 4v16", "M9.6 4v16"], group: ["M4 5h16", "M8 10h12", "M8 14h12", "M4 19h16", "M4 9v6"], tie: ["M10 6h10", "M10 12h10", "M10 18h10", "M6 6H4v12h2"], untie: ["M10 6h10", "M10 12h10", "M10 18h10", "M4 9.5l3 5", "M7 9.5l-3 5"], open: ["M6 9l6 6 6-6"], shut: ["M9 6l6 6-6 6"],
    copy: ["M9 9h11v11H9z", "M5 15V4h11"], cut: ["M6 6.5m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0", "M6 17.5m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0", "M8 8l12 9", "M8 16l12-9"], paste: ["M8 5h8v3H8z", "M6 6H5v15h14V6h-1"], find: ["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z", "M15.5 15.5L20 20"], mass: ["M4 7h16", "M4 12h16", "M4 17h9"],
    merge: ["M4 6h16v12H4z", "M7 12h3.5", "M8.75 10.25L10.5 12l-1.75 1.75", "M17 12h-3.5", "M15.25 10.25L13.5 12l1.75 1.75"], split: ["M4 6h16v12H4z", "M12 6v2.4", "M12 10.8v2.4", "M12 15.6V18"], up: ["M6 5v14", "M3 16l3 3 3-3", "M13 7h3", "M13 12h5", "M13 17h8"], down: ["M6 5v14", "M3 16l3 3 3-3", "M13 7h8", "M13 12h5", "M13 17h3"],
    only: ["M4 5h16l-6 7.5V19l-4-2v-4.5z"], not: ["M4 5h16l-6 7.5V19l-4-2v-4.5z", "M3 21L21 3"], list: ["M4 6h16v12H4z", "M14 10.5l2 2 2-2"], tick: ["M4 4h16v16H4z", "M8 12.5l3 3 5-6"], head: ["M4 5h16v14H4z", "M4 10h16", "M4 7.5h16"], total: ["M4 5h16v14H4z", "M4 14h16", "M4 16.5h16"], band: ["M4 5h16v14H4z", "M4 9.7h16", "M4 14.3h16", "M4 12h16"], bcol: ["M4 5h16v14H4z", "M9.3 5v14", "M14.7 5v14", "M12 5v14"], fcol: ["M4 5h16v14H4z", "M10 5v14", "M7 5v14"], lcol: ["M4 5h16v14H4z", "M14 5v14", "M17 5v14"],
    drop: ["M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"], num: ["M9 4L7 20", "M17 4l-2 16", "M4 9h16", "M4 15h16"], h: ["M4 12h15", "M15 8l4 4-4 4"], v90: ["M12 4v15", "M8 15l4 4 4-4"], v270: ["M12 20V5", "M8 9l4-4 4 4"], u45: ["M5 19L18 6", "M11 6h7v7"], d45: ["M5 5l13 13", "M18 11v7h-7"], none: ["M5 12h14"], bullet: ["M5 7h.01", "M5 12h.01", "M5 17h.01", "M9 7h11", "M9 12h11", "M9 17h11"], number: ["M4.5 6L6 5v4", "M4.5 15H7l-2.5 4H7", "M11 7h9", "M11 17h9"], plain: ["M5 5h14v14H5z"], look: ["M6 17l6-12 6 12", "M8.3 12.5h7.4", "M4 21h16"], cst: ["M4 5h16v6H4z", "M4 15h7", "M15 13.5l1.2 2.4 2.6.4-1.9 1.9.4 2.6-2.3-1.2-2.3 1.2.4-2.6-1.9-1.9 2.6-.4z"], grid: ["M4 5h16v14H4z", "M4 12h16", "M12 5v14"], lin: ["M5 5h14v14H5z", "M5 9h14", "M5 12h14", "M5 14.5h14", "M5 16.5h14"], back: ["M4 12a8 8 0 1 0 2.4-5.7", "M4 4v4h4"] };
  // the acts by their names: the short word a tile and a menu's line say, and its icon
  var ACTS = { irow: ["Row above", IC.irow], irowb: ["Row below", IC.irowb], icol: ["Column left", IC.icol], icolr: ["Column right", IC.icolr], del: ["Delete", IC.del], move: ["Move", IC.move], hide: ["Hide", IC.hide], show: ["Show all", IC.show],
    fitw: ["Fit width", IC.fitw], fith: ["Fit height", IC.fith], evenc: ["Even columns", IC.evenc], evenr: ["Even rows", IC.evenr], copy: ["Copy", IC.copy], cut: ["Cut", IC.cut], paste: ["Paste", IC.paste], pasteas: ["Paste only", IC.pasteas], pwords: ["The values", IC.pasteas], plook: ["The look", IC.brush], pturn: ["Turned", IC.pturn], clear: ["Clear", IC.wipe], find: ["Find", IC.find], mass: ["Set all", IC.mass], sum: ["Sum", ["M17 6V5H6l6 7-6 7h11v-1"]], avg: ["Average"], count: ["Count"], max: ["Largest"], min: ["Smallest"], merge: ["Merge", IC.merge], split: ["Split", IC.split],
    tie: ["Group", IC.tie], untie: ["Ungroup", IC.untie], trow: ["Group the rows", IC.tie], tcol: ["Group the columns", IC.tie], urow: ["Ungroup the rows", IC.untie], ucol: ["Ungroup the columns", IC.untie],
    up: ["Sort A to Z", IC.up], down: ["Sort Z to A", IC.down], drow: ["Delete the row", IC.del], dcol: ["Delete the column", IC.del], hrow: ["Hide the row", IC.hide], hcol: ["Hide the column", IC.hide], ml: ["To the left"], mr: ["To the right"], mu: ["Further up"], md: ["Further down"] };
  ACTS.mergec = ["Merge and centre", IC.merge];      // the quick bar's (step PV5): the two acts of a merge and Centre, one step of Undo
  var SHORT = { up: "A to Z", down: "Z to A" };
  ACTS.levels = ["By several", ["M6 5v14", "M3 16l3 3 3-3", "M12 6h9", "M12 12h6", "M12 18h3"]];      // first by, then by, and an order of one's own (step FL2): only where the place has them (`sorts`)
  var BARE = { "f.case": "typed", "f.list": "none", "f.grad": "none", "nf.ng": "m", "cv.k": "none" };      // the tile that stands for no value of its own
  var TOTAL = { sum: 1, avg: 1, count: 1, max: 1, min: 1 };
  var MORE = { irow: " rows above", irowb: " rows below", icol: " columns left", icolr: " columns right" };      // as many as are chosen (step XH1)
  var MANY = { drow: "Delete the rows", dcol: "Delete the columns", hrow: "Hide the rows", hcol: "Hide the columns" };
  var FORMS = [["typed", "As typed"], ["num", "Number"], ["cur", "Money"], ["acc", "Accounting"], ["pct", "Per cent"], ["short", "Short"], ["date", "Date"], ["text", "Text"], ["sci", "Scientific"], ["frac", "Fraction"], ["dur", "Duration"], ["own", "Your own"]], DAYS = [["d", "Day"], ["w", "Weekday"], ["l", "Full month"], ["n", "Figures"], ["m", "Month"], ["q", "Quarter"], ["t", "Time"], ["s", "Seconds"], ["dt", "Day and time"]];
  var PARTED = [["2", "Halves"], ["4", "Quarters"], ["8", "Eighths"], ["10", "Tenths"], ["99", "Two digits", "Up to two digits"]], LASTS = [["m", "Minutes"], ["s", "Seconds"]];
  // a cell's style in one click (step TE3b): a look, lines and, for a total, how its figure is written, put on the cells as values: nothing keeps the style's name.
  // A colour is one of the theme's by its name, or [one of them, on white or on black, how much of it]: a tint for the ground, a shade for the words
  var STYLES = [["title", "Title", { b: 1, pt: 16, c: "strong" }], ["total", "Total", { b: 1 }, { what: "t", c: "strong", w: 1.5 }, { k: "num" }], ["good", "Good", { fill: ["ok", 0, .13], c: ["ok", 1, .62] }], ["bad", "Bad", { fill: ["bad", 0, .13], c: ["bad", 1, .72] }],
    ["note", "Note", { i: 1, c: "tx2" }], ["input", "Input", { fill: ["warn", 0, .13] }, { what: "all", c: "grey", w: .75 }]], STYLED = ["b", "i", "pt", "c", "fill", "fill2"];
  var CODES = [["#,##0", "No decimal"], ["#,##0.00", "2 decimals"], ["#,##0.00;[Red](#,##0.00)", "Red brackets"], ["0.0%", "Per cent"], ["dd/mm/yyyy", "Date"], ["[h]:mm", "Duration"]];      // the ready codes to start from (step RC1)
  // the act a tile does, for the tiles whose reason is found here and not by the engine: asked of it where a sheet takes looks alone (step OE1)
  var NEEDS = { irow: { k: "insert", what: "row", at: 1 }, irowb: { k: "insert", what: "row", at: 1 }, icol: { k: "insert", what: "col", at: 1 }, icolr: { k: "insert", what: "col", at: 1 }, del: { k: "delete", what: "row" }, drow: { k: "delete", what: "row" }, dcol: { k: "delete", what: "col" }, mu: { k: "move", what: "row", from: 1, to: 1, at: 1 }, md: { k: "move", what: "row", from: 1, to: 1, at: 1 },
    cut: { k: "edit" }, paste: { k: "paste", at: [1, 0] }, clear: { k: "edit" }, mass: { k: "edit" }, pwords: { k: "paste", at: [1, 0] }, pturn: { k: "paste", at: [1, 0] }, merge: { k: "merge" }, split: { k: "split" }, group: { k: "group", by: 0 }, sum: { k: "edit" }, avg: { k: "edit" }, count: { k: "edit" }, max: { k: "edit" }, min: { k: "edit" } };
  var KEYS = { num: { k: "num", d: 2 }, cur: { k: "cur", d: 2 }, pct: { k: "pct", d: 0 }, date: { k: "date", p: "d" }, sci: { k: "sci", d: 2 } };
  var VALUES = [["none", "None"], ["scale", "Colour scale"], ["bars", "Data bars"], ["icons", "Arrows"], ["hi", "A rule"], ["top", "Top, bottom"], ["dup", "Duplicates"], ["spark", "Small chart"], ["goal", "By goal"]];
  var PARTS = [["head", "Header", IC.head], ["total", "Total", IC.total], ["band", "Banded rows", IC.band], ["bcol", "Banded columns", IC.bcol], ["fcol", "First column", IC.fcol], ["lcol", "Last column", IC.lcol]];
  var NAMES = [["strong", "Titles and figures"], ["brand", "Brand"], ["ink", "Small coloured text"], ["deep", "Dark background"], ["dark", "The house's text"], ["grey", "Quiet text"], ["white", "White"]];

  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "text") e.textContent = attrs[k]; else if (k === "cls") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); }); return e;
  }
  function drawn(w, hh, list) {      // a small picture: [tag, attributes] each, its colours the page's own
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 " + w + " " + hh); s.setAttribute("aria-hidden", "true");
    list.forEach(function (x) { var e = document.createElementNS(NS, x[0]), k; if (!x[1].stroke) e.style.stroke = "none"; for (k in x[1]) if (k === "fill" || k === "stroke") e.style[k] = x[1][k]; else e.setAttribute(k, x[1][k]); s.appendChild(e); }); return s;
  }
  function glyph(t, css) { return function () { var g = h("span", { cls: "pn-gl", "aria-hidden": "true", translate: "no", text: t }); if (css) g.style.cssText = css; return g; }; }

  // ---- the reader's last choices of look (step PV2; the owner: "Used lately"), on this device alone and never sent: [[what, value], ...], the newest first. What is no choice a card
  // offers is dropped as it is read (`chip`), so nothing but values is kept; an act that changes the data is not kept here. However long the list, the newest of each kind stays:
  // it is what the quick bar's button does (step QB2)
  var LATELY = "portal.lately", KEPT = 24, SHOWN = 5, LK_F = /^(f\.(b|i|u|s|al|an|font|pt|wrap|ind|fill|c|hl|fw|case|dir|list|lh)|nf\.(k|p|d|cur|th|ng)|cv\.k|cs|bd)$/, BRIEF = { "f.fill": "Fill", "f.c": "Words", "f.hl": "Highlight" };
  function lately(put) {
    var l = null; try { l = JSON.parse(localStorage.getItem(LATELY) || "null"); } catch (e) {}
    l = (Array.isArray(l) ? l : []).filter(function (x) { return Array.isArray(x) && x.length === 2 && LK_F.test(x[0]) && (typeof x[1] === "number" ? isFinite(x[1]) : typeof x[1] === "string" && x[1].length <= 80); });
    if (put) { l = [put].concat(l.filter(function (x) { return x[0] !== put[0] || (x[1] !== put[1] && !/^(f\.(pt|ind|lh)|nf\.d)$/.test(x[0])); })).filter(function (x, i, a) { return i < KEPT || !a.slice(0, i).some(function (y) { return y[0] === x[0]; }); }); try { localStorage.setItem(LATELY, JSON.stringify(l)); } catch (e) {} }
    return l;
  }

  function make(H) {
    var T = H.t || function (t) { return t; }, P = H.id, K = H.key + ".", X = PORTAL.cells, C = PORTAL.canvas, J = null, turn = 0, LIVE = false;
    var S = { more: false, borders: false, mass: null, text: "", code: "", sign: false, sure: "", brush: null, pen: { c: "grey", w: 1, d: "solid" } }, THUMB = {}, thumbs = "";

    // ---- what the chosen cells wear, asked once a choice and once an act (`worn`, by counts), with the figures among them; a large choice is read in
    // runs with the page's turn between, and the panel is painted again when it is known
    function now() {
      var s = H.sheet(), ch = H.chosen(), key = JSON.stringify(ch.sel); if (J && J.s === s && J.key === key) return J;
      J = { s: s, key: key, ch: ch, w: X.worn(s, ch.box), t: X.totals(s, ch.box), W: null, n: null, sm: {}, fig: undefined }; var mine = ++turn, me = J;
      var w = me.w.more(RUN), t = me.t.more(RUN), done = function () { me.W = me.w.now(); if (t) me.n = me.t.sum(); }; done();
      if (!w || !t) (function run() { setTimeout(function () {
        if (mine !== turn) return; var t0 = Date.now(); while (!(w && t) && Date.now() - t0 < 12) { if (!w) w = me.w.more(RUN); else t = me.t.more(RUN); }
        if (!(w && t)) { run(); return; } done(); H.paint();
      }, 0); })();
      return J;
    }
    function wears(k) { return now().W[k]; }      // undefined: they differ; "": none of them has it
    function lines(what) { var o = []; X.lines(H.sheet(), now().ch.sel, what).forEach(function (p) { for (var i = p[0]; i <= p[1]; i++) o.push(i); }); return o; }
    function by(k) { return [].concat(now().ch.sel).every(function (x) { return x.by === k; }); }
    // a value all the chosen columns have alike in one of the sheet's lists (`cv`, `dv`): the rule, null where none has one, undefined where they differ; `kind`: its kind alone (two columns with a list each have a list, whatever their values)
    function alike(list, kind) {
      var l = X.values(H.sheet())[list] || [], cs = lines("col"), one, sig; for (var i = 0; i < cs.length; i++) {
        var r = l.filter(function (x) { return x.c === cs[i]; })[0] || null, j = !r ? "" : kind ? r.k : JSON.stringify(Object.assign({}, r, { c: 0 })); if (i && j !== sig) return undefined; one = r; sig = j;
      } return one;
    }
    // the first chosen figure (else the first day), looked for among the first cells of the choice; none: a figure to show the forms by
    function figure() {
      var j = now(); if (j.fig !== undefined) return j.fig; var R = X.rules, day = null, left = LOOKS_IN, bs = [].concat(j.ch.box), K = X.runs(j.s);      // `runs`: the rows that show while a filter is on
      for (var i = 0; i < bs.length; i++) for (var r = bs[i].r0; r <= bs[i].r1; r++) for (var c = bs[i].c0; c <= bs[i].c1; c++) {
        if (K && !K.has(r)) break; if (!left--) return (j.fig = day); var t = X.shows(j.s, r, c); if (!/\d/.test(t)) continue;
        if (R.tnum(t) || R.tfig({ t: t, nf: X.cell(j.s, r, c).nf })) return (j.fig = { t: t, nf: X.cell(j.s, r, c).nf }); if (!day && R.tdate(t)) day = { t: t, nf: X.cell(j.s, r, c).nf };
      } return (j.fig = day);
    }
    // one decimal fewer than that figure shows now, where no number of decimals is set: 2.5 goes to none, a whole figure stays whole (never to the two the field starts from)
    function fewer() { var f = figure(), m = f && /\.(\d+)/.exec([].concat(sample(f.nf || { k: "typed" })).join(" ")); return m ? m[1].length - 1 : 0; }
    // what that figure would show in a form: the act itself on a sheet of that one cell, so a sample is what the cell will say
    function sample(nf, bare) {      // `bare` (step RC1): nothing of the form it has now, as a code is put
      var j = now(), k = JSON.stringify(nf) + (bare ? "b" : ""); if (j.sm[k] !== undefined) return j.sm[k]; var f = figure() || { t: { date: "2026-12-15", dur: "26:30", text: "00123" }[nf && nf.k] || "1234.5" }, one = X.sheet({ pc: 1, rows: [[{ t: f.t, nf: bare ? undefined : f.nf }]] }), y;
      y = X.tells(X.act(one, { k: "nf", box: { r0: 0, c0: 0 }, nf: nf }), 0, 0, {}); return (j.sm[k] = y.lr ? y.lr.slice(0, 2) : y.t);
    }
    // a day of a sample in the reader's language, as its name on hover says it, whatever its year (step LN1, F441)
    function daySample(p) { return [].concat(sample(p ? { k: "date", p: p } : { k: "date" })).map(function (x) { return (H.lang || T)(String(x)); }); }
    // a cell's style as values, and whether the chosen cells wear it
    function hue(c) { return Array.isArray(c) ? X.mixed(pal()[c[0]] || pal().strong, c[1] ? "#000000" : "#FFFFFF", c[2]) : c; }
    function styleAct(q, box, plain) {
      var f = {}, l; STYLED.forEach(function (k) { f[k] = q[2][k] === undefined ? "" : hue(q[2][k]); }); l = [{ k: "look", box: box, f: f }, { k: "border", box: box, what: "back" }]; if (q[3]) l.push({ k: "border", box: box, what: q[3].what, line: { c: q[3].c, w: q[3].w } });
      if (q[4] && plain) l.push({ k: "nf", box: box, nf: q[4] }); return l;      // a figure that is written some way already keeps it
    }
    function styleOn(q) { return STYLED.every(function (k) { var v = wears("f." + k), w = q[2][k]; return k === "b" ? !!v === !!w : (v || "") === (w ? hue(w) : ""); }) && (!q[3] || !!wears("bd." + (q[3].what === "all" ? "l" : "t"))); }
    function styleChip(q) {
      var o = H.colours(), s = X.sheet({ pc: 1, rows: [[{ t: q[4] ? "1234" : "Abc" }]] }), D, e; styleAct(q, { r0: 0, c0: 0 }, true).forEach(function (a) { s = X.act(s, a); }); D = X.draws(s, 0, 0, { P: o.P, ground: o.ground, dark: o.dark, line: 0, up: null, down: null, hand: true });
      e = h("span", { translate: "no", text: D.says.t }); e.style.cssText = "display:flex;align-items:center;justify-content:center;width:48px;height:24px;border-radius:" + (q[3] && q[3].what === "t" ? 0 : "var(--rd-6)") + ";background:" + D.bg[0] + ";color:" + D.K.ink + ";font-family:var(--font);font-size:" + (D.f.pt ? 16 : 13) + "px;font-weight:" + (D.f.b ? 700 : 400) + (D.f.i ? ";font-style:italic" : "");
      [["t", "Top"], ["r", "Right"], ["b", "Bottom"], ["l", "Left"]].forEach(function (x) { var y = D.line[x[0]]; if (y) e.style["border" + x[1]] = Math.max(1, y.w) + "px solid " + y.c; }); return e;
    }

    // ---- colours: kept by the theme's name where it is one of the theme's
    function pal() { return H.colours().P; }
    function ink(v) { return v && v !== "none" ? C.ink(v, pal()) || "" : ""; }
    function named(v) { var u = String(v || "").toUpperCase(), p = pal(), t = NAMES.filter(function (x) { return x[0] === v || (/^#/.test(u) && String(p[x[0]] || "").toUpperCase() === u); })[0]; return t; }
    function token(hex) { var u = String(hex || "").toUpperCase(), p = pal(), t = String(p.brand || "").toUpperCase() === u ? ["brand"] : named(u); return t ? t[0] : u; }
    function theme() { var p = pal(); return NAMES.filter(function (t) { return p[t[0]]; }).map(function (t) { return [p[t[0]], t[1]]; }); }
    function shade(k, label, of, def, when) {
      return { ctl: "colour", key: K + k, id: P + "-" + k.replace(/^f\./, "").replace(".", "-"), label: label, when: when || null, theme: theme, def: function () { return { hex: def(), words: "None" }; },
        show: function () { var v = of(), x = ink(v); return v === undefined ? { hex: "", words: "They differ", mixed: true } : { hex: x, words: x ? (named(v) || [0, "Your colour"])[1] : "None" }; } };
    }
    function ground() { return H.colours().ground; }
    function dark() { var g = ground(), d = pal().dark; return C.legible(d, { a: g }) ? d : "#FFFFFF"; }      // the words as the sheet draws them where none is chosen: light on a dark ground

    // ---- why an act cannot be done for what is chosen, "" when it can: the engine's own words where it has them
    function why(k) {
      if (k === "mergec") return why("merge"); if (NEEDS[k] && X.looks(H.sheet())) return X.why(H.sheet(), NEEDS[k]);      // (step OE1) a sheet that takes looks alone: the engine's reason
      var j = now(), s = j.s, ch = j.ch, b = ch.last, n = X.rows(s), m = X.cols(s), many = Array.isArray(ch.sel), len = function (w) { return X.lines(s, ch.sel, w).reduce(function (t, p) { return t + p[1] - p[0] + 1; }, 0); }, one = function () { return X.why(s, { k: "carry", from: ch.box, to: [0, 0] }); };
      if (k === "del") return by("rows") ? why("drow") : by("cols") ? why("dcol") : why("drow") && why("dcol") ? SAY.all : "";
      if (k === "drow") return len("row") >= n ? X.why(s, { k: "delete", what: "row", from: 0, to: n - 1 }) : ""; if (k === "dcol") return len("col") >= m ? X.why(s, { k: "delete", what: "col", from: 0, to: m - 1 }) : "";
      if (k === "hide") return by("rows") ? why("hrow") : by("cols") ? why("hcol") : why("hrow") && why("hcol") ? why("hcol") : "";
      if (k === "hrow" || k === "hcol") return X.why(s, hiding(k));
      if (k === "show") { var V = X.values(s); return V.hr || V.hc ? "" : SAY.shown; }
      if (k === "move") return many ? one() : ["ml", "mr", "mu", "md"].every(why) ? why("ml") : "";
      if (k === "ml" || k === "mr" || k === "mu" || k === "md") {
        var col = k === "ml" || k === "mr", first = k === "ml" || k === "mu", a = col ? b.c0 : b.r0, z = col ? b.c1 : b.r1; if (many) return one();
        return first ? (a === 0 ? SAY.first : X.why(s, { k: "move", what: col ? "col" : "row", from: a, to: z, at: step(s, col, a, z, false) })) : z >= (col ? m : n) - 1 ? SAY.last : X.why(s, { k: "move", what: col ? "col" : "row", from: a, to: z, at: step(s, col, a, z, true) });
      }
      if (k === "plook") return H.held() ? "" : SAY.held; if (k === "copy" || k === "cut") return many ? one() : ""; if (TOTAL[k]) return X.summed(s, { box: ch.box, head: H.head, free: !!(H.asIs && H.asIs()) }, k).why || "";
      if (k === "evenc") return len("col") < 2 ? SAY.cols : ""; if (k === "evenr") return len("row") < 2 ? SAY.rows : "";
      var held = X.merges(s).filter(function (q) { return [].concat(ch.box).some(function (x) { return q[0] <= x.r1 && q[0] + q[2] > x.r0 && q[1] <= x.c1 && q[1] + q[3] > x.c0; }); });
      if (k === "split") return held.length ? "" : SAY.one;
      if (k === "merge") return H.flat && H.flat() ? SAY.flat : [].concat(ch.box).some(function (x) { return (x.r1 > x.r0 || x.c1 > x.c0) && !held.some(function (q) { return q[0] === x.r0 && q[1] === x.c0 && q[2] === x.r1 - x.r0 + 1 && q[3] === x.c1 - x.c0 + 1; }); }) ? "" : SAY.two;
      if (k === "tie" || k === "untie") { var one1 = k === "tie" ? "t" : "u"; return by("rows") ? why(one1 + "row") : by("cols") ? why(one1 + "col") : why(one1 + "row") && why(one1 + "col") ? why(one1 + "row") : ""; }
      if (k === "trow" && X.values(s).gb) return ""; if (/^[tu](row|col)$/.test(k)) return X.why(s, tying(k));
      if (k === "up" || k === "down" || k === "levels") return X.why(s, order(k)); if (k === "group") return X.values(s).gb ? "" : X.why(s, { k: "group", by: ch.cur[1], head: H.head ? 1 : 0, apart: 1 });
      return "";
    }
    function order(k) { return { k: "sort", by: [{ c: now().ch.cur[1], down: k === "down" }], head: H.head ? 1 : 0, apart: 1 }; }      // `head`: the first row is the headings, and stays; `apart` (step FF2): a data source's merged cells are taken apart at the second press, so they grey nothing
    function tied(what) { var T = H.ties ? X.ties(H.sheet()) : null; return !!T && (T.r.length > 0 || (!what && T.c.length > 0)); }
    function tying(k) { return { k: k.charAt(0) === "t" ? "tie" : "untie", what: k.slice(1), box: now().ch.box }; }      // groups made by hand (step GR1): a data source's sheet alone hands in `ties`
    function hiding(k) { return { k: "hide", what: k.slice(1), box: now().ch.box, head: H.head ? 1 : 0 }; }

    // ---- the acts
    function act(a, o) { var ok = H.act(a, o); H.paint(); return ok; }
    function runs(what, fn) { return act(X.lines(H.sheet(), now().ch.sel, what).reverse().map(fn)); }      // what stands on lines is one act a run of them, from the last to the first, and one step of Undo
    function choose(k, button, at) {      // rows or columns, left or right: asked where the tile stands, or where the menu stood that led here
      var l = k === "move" ? (by("cols") ? ["ml", "mr"] : by("rows") ? ["mu", "md"] : ["ml", "mr", "mu", "md"]) : k === "del" ? ["drow", "dcol"] : k === "tie" ? ["trow", "tcol"] : k === "untie" ? ["urow", "ucol"] : k === "pasteas" ? ["pwords", "plook", "pturn"] : ["hrow", "hcol"];
      PORTAL.menu.open({ by: button, at: at || undefined, id: P + "-ask", label: ACTS[k][0], rows: l.map(line) });
    }
    // the lines put in beside those chosen, as many as they are; whole rows chosen cross every column and none of them is chosen, so one is put in at the cell in hand (and the other way round)
    function beside(what) { var i = what === "col" ? 1 : 0, c = now().ch.cur[i]; return by(i ? "rows" : "cols") ? [[c, c]] : X.lines(H.sheet(), now().ch.sel, what); }
    function word(k) { var what = /row/.test(k) ? "row" : "col", l = MORE[k] ? beside(what) : MANY[k] ? X.lines(H.sheet(), now().ch.sel, what) : [], n = MORE[k] ? l.reduce(function (t, p) { return t + p[1] - p[0] + 1; }, 0) : 0; if (n) return n > 1 ? n.toLocaleString("en-US") + MORE[k] : ACTS[k][0]; return l.length > 1 || (l[0] && l[0][0] < l[0][1]) ? MANY[k] : ACTS[k][0]; }
    function line(k) { var y = why(k); return { id: P.replace(/-s$/, "") + "-m-" + k, ic: ACTS[k][1], t: word(k), dim: !!y, title: y || null, fn: function (e, b, at) { if (y) H.say(y); else does(k, null, at); } }; }
    function does(k, button, at) {
      var y = why(k), j = now(), s = j.s, ch = j.ch, b = ch.last; if (y) { H.say(y); return false; }
      if (k === "levels") { H.sorts(button); return true; }
      if (k === "mergec") return act([{ k: "merge", box: ch.box }, { k: "look", box: ch.box, f: { al: "center" } }]);
      if (k === "irow" || k === "icol") return act(beside(k.slice(1)).reverse().map(function (p) { return { k: "insert", what: k.slice(1), at: p[0], n: p[1] - p[0] + 1 }; }));
      if (k === "irowb" || k === "icolr") return act(beside(k === "irowb" ? "row" : "col").reverse().map(function (p) { return { k: "insert", what: k === "irowb" ? "row" : "col", at: p[1] + 1, n: p[1] - p[0] + 1 }; }));
      if (k === "del" || k === "hide") { var w = by("rows") ? "row" : by("cols") ? "col" : ""; if (w) return does(k.charAt(0) + w); choose(k, button, at); return true; }
      if (k === "move" || k === "pasteas") { choose(k, button, at); return true; } if (k === "pwords" || k === "plook" || k === "pturn") { k = { pwords: "words", plook: "look", pturn: "turn" }[k]; if (H.pasteAs) H.pasteAs(k); else layHeld(k); return true; }
      if (k === "drow" || k === "dcol") return runs(k.slice(1), function (p) { return { k: "delete", what: k.slice(1), from: p[0], to: p[1] }; });
      if (k === "hrow" || k === "hcol") return act(hiding(k)); if (k === "show") return act({ k: "show" });
      if (k === "ml" || k === "mr") return moved("col", b.c0, b.c1, step(s, true, b.c0, b.c1, k === "mr")); if (k === "mu" || k === "md") return moved("row", b.r0, b.r1, step(s, false, b.r0, b.r1, k === "md"));
      if (k === "fitw") { X.lines(s, ch.sel, "col").forEach(function (p) { H.fit(p[0], p[1]); }); H.paint(); return true; } if (k === "fith") return runs("row", function (p) { return { k: "size", what: "row", from: p[0], to: p[1], v: 0 }; });
      if (k === "evenc" || k === "evenr") {      // the room they have now, shared alike; of a long run of rows, as the first of them stand
        var what = k === "evenc" ? "col" : "row", ls = X.lines(s, ch.sel, what), n = 0, sum = 0; ls.forEach(function (p) { for (var i = p[0]; i <= p[1] && n < LOOKS_IN; i++) { sum += H.inches(what, i); n++; } });
        return act(ls.map(function (p) { return { k: "size", what: what, from: p[0], to: p[1], v: Math.round(sum / n * 100) / 100 }; }));
      }
      if (k === "tie" || k === "untie") { var ln = by("rows") ? "row" : by("cols") ? "col" : ""; if (ln) return does(k.charAt(0) + ln); choose(k, button || (H.at && H.at()), at); return true; }
      if (k === "trow" && X.values(s).gb) return sure("tie", "The rows are grouped by a column. Press again to take that off and group these rows.", function () { return act([{ k: "group", by: null }, tying(k)]); });
      if (/^[tu](row|col)$/.test(k)) return act(tying(k));
      if (k === "clear") return act({ k: "edit", box: ch.box, t: "" }); if (k === "merge" || k === "split") return act({ k: k, box: ch.box });
      if (k === "up" || k === "down") { H.sort(ch.cur[1], k === "down"); H.paint(); return true; }
       if (k === "copy" || k === "cut" || k === "paste" || k === "find") { H[k](); return true; }
      if (k === "mass") { S.mass = S.mass ? null : 1; H.paint(); return true; }
      if (TOTAL[k]) { var q = X.summed(s, { box: ch.box, head: H.head, free: !!(H.asIs && H.asIs()) }, k); if (!act(q.acts)) return false; H.go(q.at[0], q.at[1]); return true; }      // a sum in one press (step FN1): the total is the cell in hand, so the cells it reads are lit
      return false;
    }
    function sure(k, words, fn) { if (S.sure === k + now().key) { S.sure = null; return fn(); } S.sure = k + now().key; H.say(words); H.paint(); return false; }      // what takes something else off is done at the second press
    function step(s, col, a, z, on) { return X.stepTo ? X.stepTo(s, col ? "col" : "row", a, z, on) : on ? z + 2 : a - 1; }      // past a closed group, never into it (step GR1)
    function moved(what, a, z, at) { var ok = H.move(what, a, z, at); H.paint(); return ok; }
    // what was copied from a table of a page (the place hands it in, `held`: { s: the sheet, box, text }) laid another way on this one (step XH1): the engine's act `lay`, the table grown first as far as it may; a place that keeps
    // what is copied itself (a sheet) hands in its own `pasteAs`. Something else copied since: its words are pasted as ever
    function layHeld(how) {
      var q = H.held(), words = how === "words", none = function () { H.say("Copy cells first."); }, go = function () {
        var s = H.sheet(), b = now().ch.last, L = C.LIMITS, f = Object.assign({}, q.box), turn = how === "turn", room = [L.rows - b.r0, L.cols - b.c0], h0 = f.r1 - f.r0 + 1, w0 = f.c1 - f.c0 + 1, h = Math.min(h0, turn ? room[1] : room[0]), w = Math.min(w0, turn ? room[0] : room[1]), n = b.r0 + (turn ? w : h) - X.rows(s), m = b.c0 + (turn ? h : w) - X.cols(s), l = [];
        f.r1 = f.r0 + h - 1; f.c1 = f.c0 + w - 1; if (n > 0) l.push({ k: "insert", what: "row", at: X.rows(s), n: n }); if (m > 0) l.push({ k: "insert", what: "col", at: X.cols(s), n: m });
        l.push({ k: "lay", of: q.s, from: f, to: n > 0 || m > 0 ? [b.r0, b.c0] : b, only: turn ? undefined : how, turn: turn ? 1 : 0 }); if (act(l) && (h < h0 || w < w0)) H.say("A table holds up to 60 rows and 12 columns: what is beyond was left out.");
      };
      if (!q) { if (words) H.paste(); else none(); return; } var N = typeof navigator === "undefined" ? null : navigator.clipboard;
      if (N && N.readText) N.readText().then(function (t) { if (String(t).replace(/\r\n?/g, "\n").replace(/\n$/, "") === q.text) go(); else if (words) H.paste(); else none(); }, go); else go();
    }
    // the look of the cell in hand given to the next cells pressed or dragged over
    function painter() {
      if (S.brush && !S.brush.stay && Date.now() - S.brush.t < 600) { S.brush.stay = 1; H.say("Look copied: it stays in hand until Escape."); return; }      // pressed twice (step XH1): for as many cells as the reader likes
      if (S.brush) { rested(); H.paint(); return; }
      var j = now(), q = X.cell(j.s, j.ch.cur[0], j.ch.cur[1]), f = {}; X.rules.CELL_F.forEach(function (n) { f[n] = q.f && q.f[n] !== undefined ? q.f[n] : ""; }); if (q.f && q.f.fw) delete f.b; else delete f.fw; S.brush = { f: f, nf: q.nf || null, t: Date.now() }; document.addEventListener("keydown", letGo, true);
      H.ask(function (b) { var u = S.brush; if (!u || !u.stay) rested(); if (u) { act([{ k: "look", box: b, f: u.f }, { k: "nf", box: b, nf: u.nf }]); if (!u.stay) H.say("The look is given."); } }); H.say("Look copied: press a cell, or drag over cells, to give it."); H.paint();
    }
    function rested() { if (S.brush) { S.brush = null; document.removeEventListener("keydown", letGo, true); H.ask(null); } }
    function letGo(e) { if (e.key !== "Escape") return; e.preventDefault(); e.stopPropagation(); rested(); H.paint(); }
    function total(on) {      // a total row under the last row that holds something; empty, so it adds up what stands over it and is no row of the data
      var s = H.sheet(), n = X.rows(s), l = []; if (H.head && H.kind) { act(on ? X.totalled(s, H.kind) : X.looks(s) ? { k: "set", v: { total: 0 } } : { k: "delete", what: "row", from: n - 1, to: n - 1 }); return; }      // a data source's: its sums stand in it at once, and go with it (step SV1)
      if (on && X.last(s)[0] === n - 1) l.push({ k: "insert", what: "row", at: n }); l.push({ k: "set", v: { total: on ? 1 : 0 } }); act(l);
    }

    // ---- what a row shows, and what it writes
    function get(k) {
      var v, r;
      if (k.slice(0, 3) === "is.") { v = X.values(H.sheet()); return k === "is.group" ? !!v.gb : !!v[k.slice(3)]; }
      if (k === "st") { v = X.values(H.sheet()); return X.asTable(H.sheet()) ? v.st || X.rules.TSTYLES[0][0] : ""; }
      if (k === "f.wrap") return wears(k) === "on"; if (/^f\.[bius]$/.test(k)) return !!wears(k); if (k === "f.an" || k === "f.dir") { v = wears(k); return v === "" ? (k === "f.an" ? "m" : "h") : v; }
      if (k === "f.font") { v = wears(k); return v === undefined ? "" : v || base(); }
      if (k === "nf.cur") return wears(k) || ""; if (k === "nf.k") { v = wears(k); return v === "" ? "typed" : v; } if (k === "nf.p") return wears("nf.k") === "date" ? wears(k) || "d" : wears(k) || (wears("nf.k") === "dur" && wears(k) === "" ? "m" : wears(k)); if (k === "nf.th") return wears(k) === 0 ? "joined" : "apart"; if (BARE[k] && k !== "cv.k") { v = k === "f.grad" ? wears("f.fill2") : wears(k); return v === "" ? BARE[k] : v && k === "f.grad" ? "lin" : v; } if (k === "f.ind") return wears(k) || 0;
      if (/^(f|nf)\./.test(k)) { v = wears(k); return v === "" && /\.(pt|lh|d)$/.test(k) ? null : v; }
      if (k === "bd") return S.borders; if (k.slice(0, 4) === "pen.") return S.pen[k.slice(4)];
      if (k === "cv.k") { r = alike("cv", true); return r === undefined ? undefined : r ? r.k : ""; }
      if (k === "cv.from") { r = alike("cv"); return !r ? undefined : r.f != null ? "col" : "type"; }
      if (k === "cv.g0" || k === "cv.g1") { r = alike("cv"); return r ? PORTAL.goal.borders(r.g)[+k.slice(4)] : undefined; }
      if (k.slice(0, 3) === "cv.") { r = alike("cv"); if (!r) return undefined; k = k.slice(3); v = r[k]; return k === "low" ? (v ? 1 : 0) : k === "f" ? (v == null ? null : v + 1) : k === "col" ? v || "brand" : (k === "a" || k === "b") && v != null && per() ? X.rules.hundred(v) : v; }
      if (k === "kd") { var K9 = kinds(), l9 = K9 ? lines("col").map(K9.of) : []; return l9.length && l9.every(function (x) { return x === l9[0]; }) ? l9[0] : undefined; }
      if (k === "dv.v") { r = alike("dv"); return r && r.v ? r.v.join(", ") : ""; } if (k.slice(0, 3) === "dv.") { r = alike("dv", true); return !!r && r.k === k.slice(3); }
      if (k === "w" || k === "hgt") { var b = now().ch.last, z = k === "w" ? X.width(H.sheet(), b.c0) : X.height(H.sheet(), b.r0); return z > 0 ? z : null; }
      return k === "text" ? S.text : k === "code" ? S.code : "";
    }
    function base() { return (((PORTAL.theme || {}).fonts || {}).reading || {}).family || ""; }
    function per() { return X.percent(H.sheet(), now().ch.cur[1]); }
    function set(k, v, o) {
      o = o || {}; var words, bare = BARE[k] === v ? v : ""; if (bare) v = ""; var box = now().ch.box, cols = lines("col"), live = !!o.live, a = null, colour = /^(f\.(fill2?|c|hl)|cv\.col|pen\.c)$/.test(k);
      if (colour) {      // the Colours window tries a colour as it is moved: what it tried is one step, and its Cancel gives that step back
        if (o.cancel) { if (k === "pen.c") { if (LIVE) S.pen.c = LIVE; } else if (LIVE) H.undo(); LIVE = false; H.paint(); return; }
        var none = !v || (k === "f.fill" || k === "f.hl" || k === "f.fill2" ? String(v).toUpperCase() === String(ground()).toUpperCase() : k === "f.c" && String(v).toUpperCase() === String(dark()).toUpperCase()); v = none ? "" : token(v);
      }
      if (k.slice(0, 4) === "pen.") { if (k === "pen.c") { v = v || "grey"; LIVE = live && (LIVE || S.pen.c); } S.pen[k.slice(4)] = v; if (!live) H.paint(); return; }
      if (k === "bd") { S.borders = !!v; H.paint(); return; } if (k === "text") { S.text = String(v == null ? "" : v); H.paint(); return; } if (k === "code" || k === "codes") { S.code = String(v == null ? "" : v).trim(); H.paint(); return; } if (k === "nf.k") S.code = "";
      if (k === "is.total") { total(v); return; }
      var merged = k === "is.group" && v && X.aparts(H.sheet(), { k: "group", by: now().ch.cur[1], head: H.head ? 1 : 0 }); if (merged && S.sure !== "apart" + now().key) { sure("apart", "Merged cells stand in the way. Press again to take them apart, each row with its word, and group.", String); return; } if (merged) S.sure = null;
      if (k === "is.group") a = v ? (H.head ? [{ k: "set", v: { head: 1 } }] : []).concat([{ k: "group", by: now().ch.cur[1], apart: merged ? 1 : 0 }]) : { k: "group", by: null };
      else if (k.slice(0, 3) === "is.") a = { k: "set", v: one(k.slice(3), v ? 1 : 0) };
      else if (k === "st") a = { k: "set", v: get("st") === v ? { st: 0, head: 0 } : { st: v, head: X.values(H.sheet()).head || H.head ? 1 : 0 } };      // pressed again: no style, as a sheet begins; a sheet whose first row is the headings wears its style's header
      else if (k === "f.grad") a = { k: "look", box: box, at: now().ch.cur, f: { fill2: v ? wears("f.fill2") || "white" : "" } };
      else if (/^f\.(al|an)$/.test(k)) a = { k: "look", box: box, f: one(k.slice(2), get(k) === v ? "" : v) }; else if (k === "f.wrap") a = { k: "look", box: box, f: { wrap: v ? "on" : "" } }; else if (k === "f.dir") a = { k: "look", box: box, f: { dir: v === "h" ? "" : v } };
      else if (k === "f.font") a = { k: "look", box: box, f: { font: v === base() ? "" : v } }; else if (/^f\.[bius]$/.test(k)) a = { k: "look", box: box, f: one(k.slice(2), v ? 1 : 0) }; else if (k.slice(0, 2) === "f.") a = { k: "look", box: box, at: now().ch.cur, f: one(k.slice(2), v == null ? "" : v) };
      else if (k === "nf.th") a = { k: "nf", box: box, nf: { th: v === "joined" ? 0 : "" } }; else if (k === "nf.pre" || k === "nf.suf") { if (!live && String(wears(k) || "").trim() === v) { H.paint(); return; } a = { k: "nf", box: box, nf: one(k.slice(3), v) }; }      // the space typed at its end stays, though the field lets it go
      else if (k === "nf.k") a = { k: "nf", box: box, nf: v === "typed" ? null : { k: v } }; else if (k === "nf.d" && wears("nf.k") === "") a = { k: "nf", box: box, nf: { k: "num", d: v } };
      else if (k === "nf.cur") { v = String(v || "").trim().toUpperCase(); if (live && !/^[A-Z]{3}$/.test(v)) return; a = { k: "nf", box: box, nf: { cur: v } }; }
      else if (k.slice(0, 3) === "nf.") a = { k: "nf", box: box, nf: one(k.slice(3), v) };
      else if (k === "cv.k") a = { k: "cv", cols: cols, at: now().ch.cur, rule: !v || get("cv.k") === v ? null : { k: v } };
      else if (k === "cv.from") { if ((get("cv.from") === "col") === (v === "col")) { H.paint(); return; } a = { k: "cv", cols: cols, at: now().ch.cur, rule: v === "col" ? { f: goalCols()[0], a: null } : { f: null } }; }
      else if (k === "cv.g0" || k === "cv.g1") { var gb = PORTAL.goal.borders((alike("cv") || {}).g); if (!(v > 0) || (k === "cv.g0" ? v < gb[1] : v > gb[0])) { H.say("Green starts at or above amber."); H.paint(); return; } gb[k === "cv.g0" ? 0 : 1] = v; a = { k: "cv", cols: cols, at: now().ch.cur, rule: { g: gb } }; }
      else if (k.slice(0, 3) === "cv.") {
        var x = k.slice(3), t = v; if (x === "f") t = v == null ? null : Math.round(v) - 1; else if ((x === "a" || x === "b") && per()) t = +(v / 100).toPrecision(15); else if (x === "w") { t = String(v || "").replace(/\s+/g, " "); if (!t.trim()) return; }
        a = { k: "cv", cols: cols, at: now().ch.cur, rule: one(x, t === "" ? null : t) };
      } else if (k === "dv.v") { if (live) return; a = { k: "dv", cols: cols, rule: { k: "list", v: String(v || "").split(",").map(function (t) { return t.trim(); }) } }; }
      else if (k === "dv.tick" && v && H.head && S.sure !== now().key && (words = X.wordy(H.sheet(), cols))) { S.sure = now().key; H.say(words === 1 ? "1 cell holds a word that is neither yes nor no: it keeps its word. Press again to put the tick on." : words.toLocaleString("en-US") + " cells hold words that are neither yes nor no: they keep their word. Press again to put the tick on."); H.paint(); return; }      // on a column of words it is put on at the second press (step SV1)
      else if (k.slice(0, 3) === "dv.") a = { k: "dv", cols: cols, head: H.head ? 1 : 0, rule: v ? { k: k.slice(3) } : null };
      else if (k === "kd") { if (get("kd") === v) { H.paint(); return; } a = { k: "kd", cols: cols, kind: v }; }
      else if (k === "w" || k === "hgt") a = X.lines(H.sheet(), now().ch.sel, k === "w" ? "col" : "row").map(function (p) { return { k: "size", what: k === "w" ? "col" : "row", from: p[0], to: p[1], v: v == null ? 0 : v }; });
      S.sure = ""; if (!a) return; var y = Array.isArray(a) ? "" : X.why(H.sheet(), a); if (y) { if (!live) { H.say(y); H.paint(); } return; }
      var ok = H.act(a, live || colour || /^(f\.(pt|lh|ind)|nf\.(d|pre|suf)|cv\.[abnwf]|w|hgt)$/.test(k) ? { burst: k } : undefined); if (colour) LIVE = live && (LIVE || ok); if (k === "dv.tick" && ok && H.head) H.say("");      // on: the message that asked for a second press goes (step MN1)
      if (!live) used(k, bare || v); if (!live || /^nf\.(pre|suf)$/.test(k)) H.paint();
    }
    function one(k, v) { var o = {}; o[k] = v; return o; }
    function border(what) { used("bd", what); act({ k: "border", box: now().ch.box, what: what, line: { c: S.pen.c, w: S.pen.w, d: S.pen.d } }); }
    // whether a side of what is chosen has a line set by hand all along it
    function edged(what) {
      var j = now(); if (what === "all") return ["t", "r", "b", "l"].every(function (k) { return !!j.W["bd." + k]; }); if (what === "none") return ["t", "r", "b", "l"].every(function (k) { return j.W["bd." + k] === 0; });
      if (what === "in") return false; if (what === "out") return ["t", "r", "b", "l"].every(edged); if (Array.isArray(j.ch.sel)) return false; j.e = j.e || {}; if (j.e[what] !== undefined) return j.e[what];
      var b = Object.assign({}, j.ch.last); if (what === "t") b.r1 = b.r0; else if (what === "b") b.r0 = b.r1; else if (what === "l") b.c1 = b.c0; else b.c0 = b.c1; var w = X.worn(j.s, b); return (j.e[what] = w.more(RUN) && !!w.now()["bd." + what]);
    }

    // ---- used lately (step PV2): what was just chosen kept, and each as a chip that puts it on the cells in hand: one act, one step of Undo
    function used(k, v) {
      if (!LK_F.test(k) || v == null || v === "" || v === false || (v === 0 && k !== "nf.d")) return;
      if (/^nf\.(p|cur|th|ng)$/.test(k)) { var form = wears("nf.k"); if (!form) return; v = form + "/" + v; }      // a part of a form is kept with its form
      lately([k, v === true ? 1 : v]);
    }
    var ROWS = null; function rowsAll() { return ROWS || (ROWS = secs().reduce(function (l, x) { return l.concat(x.rows); }, [])); }
    function chip(e) {
      if (/^(bd none|nf\.k (own|typed)|nf\.th .*apart|f\.dir h)$/.test(e.join(" "))) return null;      // what takes a look off is no look to use again: the quick bar alone remembers it
      var k = e[0], v = e[1], sub = /^nf\.(p|cur|th|ng)$/.test(k) && String(v).split("/"), form = sub && sub[0], x = sub ? sub[1] : v, own = k === "cs" || k === "bd", key = own ? P + "-" + k : K + k, o = null, r, on, go, t, dot = null, say;
      if (sub && !(x && FORMS.some(function (f) { return f[0] === form; }))) return null; var opt = function (r) { return (r.opts || []).filter(function (q) { return String(q[0]) === (r.kind === "many" ? key : String(x)); })[0]; };
      r = rowsAll().filter(function (r) { return own ? r.id === key : r.kind === "many" ? !!opt(r) : r.key === (k === "nf.cur" ? K + "sign" : key) && (k !== "nf.p" || (r.when.need[0][1][0] === form && !!opt(r))); })[0]; if (!r) return null;
      if (r.ctl === "tiles" || r.ctl === "samples") { o = opt(r); if (!o || (r.kind === "many" && v !== 1) || BARE[k] === x) return null; t = [[o[1]]]; say = [r.label, o[3] || o[1]]; }
      else if (r.ctl === "colour") { if (!/^#[0-9A-F]{6}$/.test(x) && x !== "brand" && !NAMES.some(function (n) { return n[0] === x; })) return null; dot = ink(x); t = [[BRIEF[k]]]; say = [r.label, (named(x) || [0, "Your colour"])[1]]; }
      else if (r.ctl === "num") { if (typeof x !== "number" || x < r.min || x > r.max) return null; t = [[r.label], [String(x), true]]; say = [r.label, String(x) + (r.unit ? " " + r.unit : "")]; }
      else if (r.ctl === "font") { if (typeof x !== "string" || /["\\;<>{}]/.test(x)) return null; t = [[x, true]]; say = [r.label, x]; }
      else { if (!/^[A-Z]{3}$/.test(x)) return null; o = (PORTAL.SIGNS || {})[x]; t = [[(o ? String(o).trim() + " " : "") + x, true]]; say = [r.label, x]; }
      on = function () { if (sub) return wears("nf.k") === form && String(get(k)) === x; if (k === "cs") return styleOn(STYLES.filter(function (q) { return q[0] === x; })[0]); return k === "bd" ? edged(x) : r.ctl === "colour" ? wears(k) === x : r.kind === "many" ? !!get(k) : get(k) === x; };
      go = function () {
        if (on()) { H.say("The chosen cells wear it already."); return; }
        if (sub) { act({ k: "nf", box: now().ch.box, nf: Object.assign({ k: form }, one(k.slice(3), k === "nf.th" ? 0 : x)) }); lately(e); H.paint(); } else if (k === "cs") style(x); else if (k === "bd") border(x); else set(k, r.ctl === "colour" ? ink(x) : r.kind === "many" ? true : o ? o[0] : x);
      };
      return { id: P + "-lt-" + (k + "-" + v).replace(/[^A-Za-z0-9]+/g, "-"), t: t, say: say, dot: dot, on: on(), fn: go };
    }
    function chosen5() { var l = [], i, c, all; if (H.allowed && !H.allowed()) return null; for (all = lately(), i = 0; i < all.length && l.length < SHOWN; i++) { c = chip(all[i]); if (c) l.push(c); } return l; }
    function style(k) { used("cs", k); act(styleAct(STYLES.filter(function (q) { return q[0] === k; })[0], now().ch.box, wears("nf.k") === "")); }

    // ---- small pictures: what a colour by value does to a column, and a table style in the sheet's own colours, drawn by the engine's own answer
    function picture(k) {
      var g = function (v) { return "var(" + v + ")"; }, A = g("--acc"), L = g("--line-firm"), row = function (y, w, o) { return ["rect", { x: 1, y: y, width: w, height: 5, rx: 1.2, fill: A, opacity: o }]; }, cell = function (y) { return ["rect", { x: 1, y: y, width: 30, height: 5, rx: 1.2, fill: L }]; }, l;
      if (k === "none") l = [cell(1), cell(7.5), cell(14)]; else if (k === "scale") l = [row(1, 30, .95), row(7.5, 30, .55), row(14, 30, .22)]; else if (k === "bars") l = [cell(1), row(1, 27, .8), cell(7.5), row(7.5, 17, .8), cell(14), row(14, 9, .8)];
      else if (k === "icons") l = [["path", { d: "M6 6l4.5 8h-9z", fill: ink("ok") }], ["path", { d: "M20 10l-8-4.5v9z", fill: g("--warn") }], ["path", { d: "M26 14l-4.5-8h9z", fill: g("--bad") }]];
      else if (k === "goal") l = [["circle", { cx: 6, cy: 3.5, r: 3, fill: ink("ok") }], ["path", { d: "M6 6.6l3.4 3.4L6 13.4 2.6 10z", fill: g("--warn") }], ["path", { d: "M6 13.5l3.4 6H2.6z", fill: g("--bad") }]].concat([1, 7.5, 14].map(function (y) { return ["rect", { x: 13, y: y, width: 18, height: 5, rx: 1.2, fill: L }]; }));
      else if (k === "hi") l = [cell(1), row(7.5, 30, .8), cell(14)]; else if (k === "dup") l = [row(1, 30, .7), cell(7.5), row(14, 30, .7)];
      else if (k === "top") l = [["rect", { x: 3, y: 9, width: 5, height: 10, rx: 1.2, fill: L }], ["rect", { x: 10, y: 1, width: 5, height: 18, rx: 1.2, fill: A }], ["rect", { x: 17, y: 12, width: 5, height: 7, rx: 1.2, fill: L }], ["rect", { x: 24, y: 6, width: 5, height: 13, rx: 1.2, fill: L }]];
      else l = [["polyline", { points: "2,15 9,8 15,11 22,4 30,7", fill: "none", stroke: A, "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }], ["circle", { cx: 22, cy: 4, r: 2.2, fill: A }]];
      return function () { return h("span", { cls: "tc-pic" }, [drawn(32, 20, l)]); };
    }
    function styled(k) { return function () { thumbs = ""; return (THUMB[k] = h("span", { cls: "tc-th" })); }; }
    // (its shapes of one colour are one path: a picture is a few elements, not a hundred, since the app fades every one as it turns light or dark)
    function thumb(k) {
      var D = H.colours(), V = X.values(H.sheet()), t = { pc: 1, rows: [], st: k, head: 1 }, W = 14, T = 7, by = {}, order = [], r, c; for (r = 0; r < 5; r++) t.rows.push([{ t: "" }, { t: "" }, { t: "" }, { t: "" }]); PARTS.slice(1).forEach(function (p) { if (V[p[0]]) t[p[0]] = 1; });
      var put = function (at, d) { var key = JSON.stringify(at); if (!by[key]) { by[key] = Object.assign({ d: "" }, at); order.push(key); } if (by[key].d.indexOf(d) < 0) by[key].d += d; }, box = function (x, y, w, h) { return "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "z"; };
      var s = X.sheet(t), o = { P: D.P, ground: D.ground, dark: D.dark }, cells = [], rule = function (e, d) { if (e) put({ stroke: e.c, "stroke-width": Math.max(.7, Math.min(1.6, e.w)), "stroke-opacity": e.a, fill: "none" }, d); };
      for (r = 0; r < 5; r++) for (c = 0; c < 4; c++) cells.push([c * W, r * T, X.draws(s, r, c, Object.assign({ line: r }, o))]);
      put({ fill: D.ground }, box(0, 0, 4 * W, 5 * T)); cells.forEach(function (q) { if (q[2].bg[0] !== D.ground) put({ fill: q[2].bg[0] }, box(q[0], q[1], W, T)); });
      cells.forEach(function (q) { put({ fill: q[2].K.ink || D.P.dark, opacity: q[2].K.bold ? .85 : .4 }, box(q[0] + 3, q[1] + 2.8, q[0] ? 6 : 8, 1.4)); });
      cells.forEach(function (q) { var x = q[0], y = q[1], L = q[2].line; rule(L.t, "M" + x + " " + y + "h" + W); rule(L.b, "M" + x + " " + (y + T) + "h" + W); rule(L.l, "M" + x + " " + y + "v" + T); rule(L.r, "M" + (x + W) + " " + y + "v" + T); });
      return drawn(4 * W, 5 * T, order.map(function (k) { return ["path", by[k]]; }));
    }
    function thumbAll() { var D = H.colours(), V = X.values(H.sheet()), sig = JSON.stringify([D.P, D.ground, PARTS.map(function (p) { return p[0] !== "head" && !!V[p[0]]; })]); if (sig === thumbs) return; thumbs = sig; Object.keys(THUMB).forEach(function (k) { THUMB[k].textContent = ""; THUMB[k].appendChild(thumb(k)); }); }
    var CHIP = {}, chips = ""; function chipAll() { var D = H.colours(), sig = JSON.stringify([D.P, D.ground, D.dark]); STYLES.forEach(function (q) { var e = CHIP[q[0]]; if (!e || (sig === chips && e.firstChild)) return; e.textContent = ""; e.appendChild(styleChip(q)); }); chips = sig; }

    // ---- the cards
    // (step PV1) a card is groups, each its heading over its options: `tiles`, an icon over a word, or `samples`, the reader's own value over it; `half`: two short groups side by side
    function tile(k) { var w = SHORT[k] || ACTS[k][0]; if (MORE[k]) { w = function () { return word(k); }; w.plain = ACTS[k][0]; } return [k, w, ACTS[k][1]]; }      // as many lines as are chosen: the tile says it as the menu does (`plain`: its name where nothing is chosen, for the quick bar)
    function acts(id, label, list, half) { return { ctl: "tiles", id: P + "-" + id, label: label, kind: "acts", half: half, opts: list.map(tile), act: function (c, k, b) { does(k, b); }, off: function (c, k) { return why(k); } }; }
    function pick(k, id, label, opts, when, half) { return { ctl: "tiles", kind: "one", key: K + k, id: P + "-" + id, label: label, opts: opts, when: when || null, half: half }; }
    function many(id, label, opts, half) { return { ctl: "tiles", kind: "many", id: P + "-" + id, label: label, opts: opts.map(function (o) { return [K + o[0]].concat(o.slice(1)); }), half: half }; }
    function known(find, r) { r.find = find; return r; }      // more words a row is found by, where its own do not say them (step PV2)
    function is(k) { var l = [].slice.call(arguments, 1); return waits(function () { var v = get(k); return l.indexOf(v) >= 0; }, [[K + k, l]]); }
    function waits(fn, need, open) { fn.need = need || null; fn.open = open || null; return fn; }      // how a row that is not there now comes to stand (step PV2)
    function rule(k) { return is("cv.k", k); }
    // by goal (step GF1b): the columns of figures the goals may stand in, but those chosen; a column's name as its heading says it
    // added up or averaged (step R-Total-1), where the place says it of its columns: every chosen column holds figures; asked once a painting
    function kinds() { var j = now(); return !H.kinds ? null : j.kinds || (j.kinds = H.kinds()); }
    function figured() { var j = now(), l = lines("col"); return j.fgs !== undefined ? j.fgs : (j.fgs = l.length > 0 && l.every(function (c) { return X.figd(j.s, c); })); }
    // the row of it, for the place's own card (a table on a page: its card Table): the cards here stay the same for every table of cells
    function kindRow() { return known("total sum average added up averaged", { ctl: "tiles", kind: "one", key: K + "kd", id: P + "-kd", label: "What it is", opts: PORTAL.sources.KINDS.filter(function (x) { return x[0] === "sum" || x[0] === "avg"; }), when: waits(figured), off: function () { var q = kinds(), l = lines("col").map(q.why).filter(Boolean); return l[0] || ""; } }); }
    function goalCols() { var j = now(), l = []; if (j.gcols) return j.gcols; var mine = lines("col"); for (var c = 0; c < X.cols(j.s); c++) if (mine.indexOf(c) < 0 && X.figd(j.s, c)) l.push(c); return (j.gcols = l); }
    function named1(c) { var s = H.sheet(), t = (H.head || X.values(s).head) && c < X.cols(s) ? String(X.shows(s, 0, c)).trim() : ""; return t || "Column " + PORTAL.formula.colAZ(c); }
    function signs() {      // the money's sign: the app's own, the signs the app knows, or three letters
      var S0 = PORTAL.SIGNS || {}, v = get("nf.cur"), own = wears("nf.k") === "short" ? "No sign" : "The app\u2019s own"; return [{ id: P + "-cur-own", t: own, s: wears("nf.k") === "short" ? null : String(PORTAL.sign()).trim(), key: true, on: v === "", fn: function () { S.sign = false; set("nf.cur", ""); } }, null]
        .concat(Object.keys(S0).map(function (c) { return { id: P + "-cur-" + c, t: String(S0[c]).trim(), own: true, s: c, key: true, on: v === c, fn: function () { S.sign = false; set("nf.cur", c); } }; }), [null, { id: P + "-cur-any", t: "Another\u2026", fn: function () { S.sign = true; H.paint(); var f = document.getElementById(P + "-ncur"); if (f) f.focus(); } }]);
    }
    // (step OE1) where looks go on whole columns, rows chosen take none: every row of the cards that dress cells is greyed with the engine's one reason
    function rowNo() { return X.looks(H.sheet()) && [].concat(H.chosen().sel).some(function (x) { return x.by === "rows" && Math.max(x.a[0], x.b[0]) > 0; }) ? X.why(H.sheet(), { k: "look", rows: 1 }) : ""; }
    function dressed(l) { l.forEach(function (c) { if (["-look", "-number", "-cst", "-value"].indexOf(c.id.slice(P.length)) >= 0) c.rows.forEach(function (r) { var was = r.off; r.off = function (x, k) { return rowNo() || (was ? was(x, k) : ""); }; }); }); return l; }
    function sparkNo() { var j = now(); if (j.spark === undefined) j.spark = lines("col").every(function (c) { return X.sparks(j.s, c) < 2; }) ? "A small chart needs two columns of figures beside it." : ""; return get("cv.k") === "spark" ? "" : j.spark; }
    function secs() {
      var on = function () { return !H.allowed || H.allowed(); }, W = is, HI = [K + "cv.k", ["hi"]], bad = "color:" + "var(--bad)", form = waits(function () { return !/^(date|text|frac|dur)$/.test(wears("nf.k")); }, [[K + "nf.k", ["num", "cur", "pct"]]]), figs = waits(function () { var v = wears("nf.k"); return !!v && !/^(date|text|acc)$/.test(v); }, [[K + "nf.k", ["num", "cur", "pct"]]]);
      var more = waits(function () { return S.more; }, null, function () { S.more = true; }), bord = waits(function () { return S.borders; }, null, function () { S.borders = true; }), pal1 = function (k) { return function () { return S.pen[k]; }; }, own = waits(function () { return wears("nf.k") === "own" || !!S.code; }, [[K + "nf.k", ["own"]]]);
      return dressed([
        { id: P + "-look", title: "Look", form: "top", icon: IC.look, when: on, fold: true, open: true, summary: function () { return ""; }, rows: [
          many("flags", "Style", [["f.b", "Bold", IC.b], ["f.i", "Italic", IC.i], ["f.u", "Underline", IC.u], ["f.s", "Strike", IC.s, "Strikethrough"]]),
          known("centre middle", pick("f.al", "al", "Align", [["left", "Left\u2060", IC.left], ["center", "Centre", IC.center], ["right", "Right", IC.right]])),
          pick("f.an", "an", "Up and down", [["t", "Top", IC.t], ["m", "Middle", IC.m], ["b", "Bottom", IC.bo]]),
          known("typeface", { ctl: "font", key: K + "f.font", id: P + "-font", label: "Font", half: true, list: H.fonts.list, stack: H.fonts.stack }),
          { ctl: "num", key: K + "f.pt", id: P + "-pt", label: "Size", half: true, unit: "pt", min: 6, max: 96, step: 1, dec: 1, place: "Auto", start: 11, none: true, under: function () { return wears("f.pt") === undefined ? "They differ" : ""; } },
          known("frame edge line", many("wrap", "Wrap and borders", [["f.wrap", "Wrap", IC.wrap], ["bd", "Borders", IC.ball]], true)), { ctl: "num", key: K + "f.ind", id: P + "-ind", label: "Indent", half: true, min: 0, max: 4, step: 1, dec: 0 },
          known("frame edge", { ctl: "tiles", id: P + "-bd", label: "Borders", kind: "acts", when: bord, opts: [["all", "All", IC.ball], ["out", "Outside", IC.bout], ["in", "Inside", IC.bin], ["none", "None", IC.bnone], ["t", "Above", IC.bt], ["b", "Under", IC.bb], ["l", "Left edge", IC.bl], ["r", "Right edge", IC.br]], act: function (c, k) { border(k); }, on: function (c, k) { return edged(k); } }),
          pick("pen.d", "pen-d", "Line style", [["solid", "Solid", IC.solid], ["dash", "Dashed", IC.dash], ["dot", "Dotted", IC.dot]], bord),
          shade("pen.c", "Line colour", pal1("c"), function () { return pal().grey; }, bord), { ctl: "num", key: K + "pen.w", id: P + "-pen-w", label: "Line width", half: true, unit: "pt", min: .25, max: 6, step: .25, dec: 2, when: bord },
          known("background shade", shade("f.fill", "Fill colour", function () { return wears("f.fill"); }, ground)), known("text font colour", shade("f.c", "Colour of the words", function () { return wears("f.c"); }, dark)), known("marker", shade("f.hl", "Highlight", function () { return wears("f.hl"); }, ground)),
          known("format painter", { ctl: "tiles", id: P + "-lk", label: "The look", kind: "acts", opts: [["copy", "Copy look", IC.brush], ["clear", "Clear look", IC.back], ["more", "More", IC.more]], on: function (c, k) { return k === "copy" ? !!S.brush : k === "more" ? S.more : null; },
            act: function (c, k) { if (k === "copy") painter(); else if (k === "clear") act({ k: "clear", box: now().ch.box, what: "look" }); else { S.more = !S.more; H.paint(); } } }),
          pick("f.fw", "fw", "Weight", [[300, "Light text", "Light\u2060"], [400, "Regular text", "Regular"], [500, "Medium text", "Medium"], [600, "Semibold text", "Semi-bold"], [700, "Bold text", "Bold"]].map(function (w) { return [w[0], w[2], glyph("Aa", "font-weight:" + w[0]), w[1]]; }), more),
          pick("f.case", "case", "Case", [["typed", "As typed", glyph("ab")], ["title", "Each word", glyph("Aa"), "Each word capitalised"], ["upper", "Capitals\u2060", glyph("AA")]], more),
          pick("f.dir", "dir", "Direction", [["h", "Across", IC.h], ["u45", "Slant up", IC.u45, "At an angle, upward"], ["d45", "Slant down", IC.d45, "At an angle, downward"], ["v270", "Upward", IC.v270], ["v90", "Downward", IC.v90]], more),
          pick("f.list", "list", "Bullets", [["none", "No list", IC.none], ["bullet", "Bullets", IC.bullet], ["number", "Numbers", IC.number]], more),
          pick("f.grad", "grad", "Gradient", [["none", "Solid", IC.plain], ["lin", "Linear", IC.lin]], more, true),
          { ctl: "num", key: K + "f.lh", id: P + "-lh", label: "Line height", half: true, unit: "\u00d7", min: .7, max: 3, step: .05, dec: 2, place: "Auto", start: 1.2, none: true, when: more },
          shade("f.fill2", "Second colour", function () { return wears("f.fill2"); }, ground, waits(function () { return S.more && !!wears("f.fill2"); }, [[K + "f.grad", ["lin"]]], more.open))] },
        { id: P + "-number", title: "Number", form: "top", icon: IC.num, when: on, fold: true, open: true, summary: function () { var v = get("nf.k"), f = FORMS.filter(function (x) { return x[0] === v; })[0]; return f ? f[1] : ""; }, rows: [
          known("currency euro dollar percent", { ctl: "samples", key: K + "nf.k", id: P + "-nf", label: "Format", opts: FORMS, sample: function (c, k) { return k === "date" ? daySample() : sample(k === "typed" ? null : k === "own" ? { k: k, pre: wears("nf.pre") || "", suf: wears("nf.suf") || "" } : { k: k }); } }),
          // the samples of a row that does not show are not asked: each is the act itself on a cell, and a paint asks every row (step TE4a)
          { ctl: "samples", key: K + "nf.p", id: P + "-nfr", label: "Fraction as", when: W("nf.k", "frac"), opts: PARTED, sample: function (c, k) { return wears("nf.k") === "frac" ? sample({ k: "frac", p: k }) : ""; } },
          { ctl: "samples", key: K + "nf.p", id: P + "-ndu", label: "Duration as", when: W("nf.k", "dur"), opts: LASTS, sample: function (c, k) { return wears("nf.k") === "dur" ? sample({ k: "dur", p: k }) : ""; } },
          { ctl: "samples", key: K + "nf.p", id: P + "-np", label: "Date as", when: W("nf.k", "date"), opts: DAYS, sample: function (c, k) { return wears("nf.k") === "date" ? daySample(k) : ""; } },
          // (step RC1) a form by its code, read by the one reader of a file's codes and shown on the cell's own figure before it is kept: the cell keeps the form it reads to
          known("#,##0.00 custom", { ctl: "text", key: K + "code", id: P + "-code", label: "By a code", max: 120, place: "#,##0.00", when: own, line: function () { var q = coded(); return !S.code ? "" : q.lost ? T("No form here has this part:") + " " + q.lost : T("It shows:") + " " + [].concat(sample(q.nf, true)).join(" "); }, enter: byCode }),
          { ctl: "button", key: K + "codego", id: P + "-codego", label: "", words: function () { return "Write it so"; }, when: waits(function () { return own() && !!S.code; }, null, function () {}), off: function () { return !!coded().lost; }, act: byCode },
          { ctl: "samples", key: K + "codes", id: P + "-codes", label: "Ready codes", opts: CODES, when: own, on: function (c, k) { return S.code === k; }, sample: function (c, k) { return own() ? sample(PORTAL.canvas.nfCode(k), true) : ""; } },
          { ctl: "text", key: K + "nf.pre", id: P + "-npre", label: "Words before", half: true, max: 20, place: "Q", when: is("nf.k", "own") },
          { ctl: "text", key: K + "nf.suf", id: P + "-nsuf", label: "Words after", half: true, max: 20, place: "kg", line: "A space typed here shows.", when: is("nf.k", "own") },
          known("round places", { ctl: "num", key: K + "nf.d", id: P + "-nd", label: "Decimals", half: true, min: 0, max: 6, step: 1, dec: 0, place: "Auto", start: 2, fewer: fewer, none: true, when: form, under: function () { return wears("nf.d") === undefined ? "They differ" : ""; } }),
          pick("nf.th", "nth", "Thousands", [["apart", "Apart", glyph("1,234")], ["joined", "Together", glyph("1234")]], is("nf.k", "num", "cur", "acc", "own"), true),
          known("currency euro dollar pound", { ctl: "button", key: K + "sign", id: P + "-cur", label: "Money\u2019s sign", half: true, when: is("nf.k", "cur", "short", "acc"), words: function () { var v = get("nf.cur"), g = (PORTAL.SIGNS || {})[v]; return v ? (g ? String(g).trim() + " " : "") + v : wears("nf.k") === "short" ? "No sign" : "The app\u2019s own"; }, act: function (c, b) { PORTAL.menu.open({ by: b, id: P + "-cur-list", label: "Money\u2019s sign", rows: signs(), side: "end" }); } }),
          { ctl: "text", key: K + "nf.cur", id: P + "-ncur", label: "Three letters", half: true, max: 3, place: "USD", when: waits(function () { var v = get("nf.cur"); return is("nf.k", "cur", "short", "acc")() && (S.sign || (!!v && !(PORTAL.SIGNS || {})[v])); }, [[K + "nf.k", ["cur", "short", "acc"]]], function () { S.sign = true; }) },
          known("negative", pick("nf.ng", "ng", "Below zero", [["m", "Minus", glyph("\u221212")], ["r", "In red", glyph("\u221212", bad)], ["b", "Brackets\u2060", glyph("(12)")], ["rb", "Red brackets", glyph("(12)", bad)]], figs))] },
        { id: P + "-cst", title: "Cell style", form: "top", icon: IC.cst, when: on, fold: true, summary: function () { var f = STYLES.filter(styleOn)[0]; return f ? f[1] : ""; }, rows: [
          { ctl: "tiles", id: P + "-cs", label: "Choose a style", kind: "acts", opts: STYLES.map(function (q) { return [q[0], q[1], function () { return (CHIP[q[0]] = h("span", { cls: "tc-th" })); }]; }), on: function (c, k) { chipAll(); return styleOn(STYLES.filter(function (q) { return q[0] === k; })[0]); },
            act: function (c, k) { style(k); } }] },
        { id: P + "-value", title: "Colour by value", form: "top", icon: IC.drop, when: on, fold: true, summary: function () { var v = get("cv.k"), f = v && VALUES.filter(function (x) { return x[0] === v; })[0]; return f ? f[1] : ""; }, rows: [
          known("conditional heat map", { ctl: "tiles", key: K + "cv.k", id: P + "-cv", label: "Colour the figures by", kind: "one", opts: VALUES.map(function (v) { return [v[0], v[1], picture(v[0])]; }), on: function (c, k) { return get("cv.k") === (k === "none" ? "" : k); }, off: function (c, k) { return k === "spark" ? sparkNo() : ""; } }),
          pick("cv.op", "cvop", "Where it is", [["gt", "Above", glyph(">")], ["lt", "Below", glyph("<")], ["bt", "Between", glyph("\u2194")], ["has", "Holds", glyph("Abc"), "Holds the words"]], rule("hi")),
          { ctl: "num", key: K + "cv.a", id: P + "-cva", label: "Figure", big: "typed", half: true, step: 1, dec: 4, min: -1e15, max: 1e15, when: waits(function () { return rule("hi")() && get("cv.op") !== "has"; }, [HI, [K + "cv.op", ["gt", "lt", "bt"]]]) }, { ctl: "num", key: K + "cv.b", id: P + "-cvb", label: "And", big: "typed", half: true, step: 1, dec: 4, min: -1e15, max: 1e15, when: waits(function () { return rule("hi")() && get("cv.op") === "bt"; }, [HI, [K + "cv.op", ["bt"]]]) },
          { ctl: "text", key: K + "cv.w", id: P + "-cvw", label: "Words", max: 60, place: "The words it holds", when: waits(function () { return rule("hi")() && get("cv.op") === "has"; }, [HI, [K + "cv.op", ["has"]]]) },
          pick("cv.s", "cvs", "Shown as", [["arrows", "Arrows", glyph("\u2191\u2193")], ["dots", "Dots", glyph("\u25cf")]], rule("icons")), pick("cv.s", "cvsp", "Shown as", [["line", "Line", ["M3 17l5-6 4 3 5-7 4 4"], "A small line"], ["bar", "Bars", ["M5 20v-6", "M10 20V9", "M15 20v-4", "M20 20V4"], "Small bars"]], rule("spark"), true),
          { ctl: "num", key: K + "cv.f", id: P + "-cvf", label: "From column", half: true, min: 1, max: 9999, step: 1, dec: 0, place: "Auto", none: true, when: rule("spark") },
          pick("cv.low", "cvlow", "Which", [[0, "Largest", glyph("\u2191")], [1, "Smallest", glyph("\u2193")]], rule("top"), true), { ctl: "num", key: K + "cv.n", id: P + "-cvn", label: "How many", half: true, min: 1, max: 9999, step: 1, dec: 0, when: rule("top") },
          { ctl: "tiles", kind: "one", key: K + "cv.from", id: P + "-cvfrom", label: "The goal", half: true, opts: [["type", "Type it", ["M4 20l1-4L16 5l3 3L8 19z"]], ["col", "A column", ["M5 4h14v16H5z", "M12 4v16"]]], when: rule("goal"), off: function (c, k) { return k === "col" && !goalCols().length ? "There is no other column of figures." : ""; } },
          pick("cv.low", "cvbetter", "Better", [[0, "Higher", glyph("\u2191")], [1, "Lower", glyph("\u2193")]], rule("goal"), true),
          { ctl: "num", key: K + "cv.a", id: P + "-cvgoal", label: "Goal", big: true, place: "Type a goal", step: 1, dec: 4, min: -1e15, max: 1e15, when: waits(function () { return rule("goal")() && get("cv.from") === "type"; }, [[K + "cv.k", ["goal"]], [K + "cv.from", ["type"]]]) },
          { ctl: "button", key: K + "cv.gc", id: P + "-cvgc", label: "Column", when: waits(function () { return rule("goal")() && get("cv.from") === "col"; }, [[K + "cv.k", ["goal"]], [K + "cv.from", ["col"]]]), words: function () { var r = alike("cv"); return r && r.f != null ? named1(r.f) : ""; },
            act: function (c, b) { var r = alike("cv"); PORTAL.menu.open({ by: b, id: P + "-gcs", label: "Column", rows: goalCols().map(function (i) { return { id: P + "-gc-" + i, t: named1(i), own: true, on: !!r && r.f === i, fn: function () { set("cv.f", i + 1); } }; }) }); } },
          { ctl: "num", key: K + "cv.g0", id: P + "-cvg0", label: "Green from, in %", late: true, min: 1, max: 1000, step: 1, dec: 1, when: rule("goal") }, { ctl: "num", key: K + "cv.g1", id: P + "-cvg1", label: "Amber from, in %", late: true, min: 1, max: 1000, step: 1, dec: 1, when: rule("goal") },
          shade("cv.col", "Its colour", function () { return get("cv.col"); }, function () { return pal().brand; }, waits(function () { return !!get("cv.k") && get("cv.k") !== "icons" && get("cv.k") !== "goal"; }, [[K + "cv.k", ["scale", "bars", "hi", "top"]]]))] },
        { id: P + "-style", title: "Table style", form: "top", icon: IC.head, when: on, fold: true, summary: function () { var v = get("st"), f = X.rules.TSTYLES.filter(function (x) { return x[0] === v; })[0]; return f ? f[1] : ""; }, rows: [
          known("banded theme", { ctl: "tiles", key: K + "st", id: P + "-st", label: "Choose a style", kind: "acts", opts: X.rules.TSTYLES.map(function (t) { return [t[0], t[1], styled(t[0])]; }), on: function (c, k) { thumbAll(); return get("st") === k; }, act: function (c, k) { set("st", k); } }),
          many("is", "Parts of the table", PARTS.map(function (p) { return ["is." + p[0], p[1], p[2]]; }))] },
        { id: P + "-lines", title: "Rows and columns", form: "top", icon: IC.grid, fold: true, summary: function () { var V = X.values(H.sheet()), n = (V.hr || []).length + (V.hc || []).length; return n ? n.toLocaleString("en-US") + " hidden" : ""; }, rows: [
          known("add new", acts("in", "Insert", ["irow", "irowb", "icol", "icolr"])), known("remove", acts("do", "Move and hide", ["del", "move", "hide", "show"])), acts("fit", "Fit", ["fitw", "fith", "evenc", "evenr"]),
          { ctl: "num", key: K + "w", id: P + "-w", label: "Column width", half: true, unit: "in", min: .4, max: 6, step: .1, dec: 2, place: "Auto", none: true }, { ctl: "num", key: K + "hgt", id: P + "-h", label: "Row height", half: true, unit: "in", min: .25, max: 6, step: .05, dec: 2, place: "Auto", none: true },
          known("pin lock", many("fz", "Freeze", [["is.fzr", "Headings", IC.fzr], ["is.fzc", "First column", IC.fzc]])),
          !H.ties ? null : { ctl: "tiles", id: P + "-tie", label: "Group", kind: "acts", opts: [["tie", "Chosen lines", IC.tie], ["untie", "Ungroup", IC.untie]], off: function (c, k) { return why(k); }, act: function (c, k, b) { does(k, b); } },
          { ctl: "tiles", id: P + "-grp", label: H.ties ? "Every group" : "Group", kind: "acts", opts: [["on", "By column", IC.group], ["open", "Open all", IC.open], ["shut", "Shut all", IC.shut]], on: function (c, k) { return k === "on" ? get("is.group") : null; }, off: function (c, k) { return k === "on" ? (tied("r") ? "" : why("group")) : get("is.group") || tied() ? "" : H.ties ? "Group rows or columns first." : "Group the rows by a column first."; },
            act: function (c, k) { if (k === "on" && tied("r")) sure("by", "Rows are grouped by hand. Press again to take those groups off and group by the column.", function () { return act([{ k: "untie", what: "row", all: 1 }, { k: "set", v: { head: 1 } }, { k: "group", by: now().ch.cur[1] }]); }); else if (k === "on") set("is.group", !get("is.group")); else act(get("is.group") ? { k: "group", shut: k === "shut" ? "all" : null } : { k: "fold", shut: k === "shut" ? 1 : 0 }); } }].filter(Boolean) },
        { id: P + "-cells", title: "Cells", form: "top", icon: IC.copy, fold: true, summary: false, rows: [
          acts("cl", "Copy and paste", ["copy", "cut", "paste", "pasteas", "clear"]), known("search replace", acts("cf", "Find and fill", ["find", "mass"], true)), known("join", acts("mg", "Merge", ["merge", "split"], true)),
          { ctl: "text", key: K + "text", id: P + "-mass", label: "Set all to", max: 400, place: "Words, a figure or a formula", when: waits(function () { return !!S.mass; }, null, function () { S.mass = 1; }), enter: mass }, { ctl: "button", key: K + "massgo", id: P + "-massgo", label: "", words: function () { return now().n && now().n.cells === 1 ? "Set the cell" : "Set the cells"; }, when: function () { return !!S.mass; }, off: function () { return !S.text; }, act: mass },
          known(H.sorts ? "order levels" : "order", acts("sort", "Sort", H.sorts ? ["up", "down", "levels"] : ["up", "down"], !H.sorts)), known("checkbox drop-down", Object.assign(many("dv", "In cells", [["dv.list", "A list", IC.list], ["dv.tick", "A tick", IC.tick]], true), { off: function () { return X.looks(H.sheet()) && X.why(H.sheet(), { k: "dv" }); } })),
          { ctl: "text", key: K + "dv.v", id: P + "-dvv", label: "Its values", max: 600, place: "Values, with commas between them", when: waits(function () { return get("dv.list"); }, [[K + "dv.list", [true]]]) }].filter(Boolean) }]);
    }
    // what the code typed reads to: { nf } or { lost }, the part no form here has
    function coded() { var q = PORTAL.canvas.nfCode(S.code, true); return !q ? { lost: S.code } : q.lost ? q : { nf: q }; }
    function byCode() { var q = S.code ? coded() : { lost: 1 }; if (q.lost) { if (S.code) H.say(T("No form here has this part:") + " " + q.lost); return; } if (act([{ k: "nf", box: now().ch.box, nf: null }, { k: "nf", box: now().ch.box, nf: q.nf }])) used("nf.k", q.nf.k); S.code = ""; H.paint(); }
    function mass() { if (S.text) act({ k: "edit", box: now().ch.box, t: S.text }); }

    // ---- what the quick bar asks of the cards beside their rows (step PV5; templates/quickbar.js, whose every button is a row of theirs): acts that stand
    // together as one button and have no tile or a tile each (`groups`), tiles that only unfold a card (`skip`; `to`: where one leads), a sign for what is too long
    // for a button, the choice a button holds: the one last used (`last`), before one was the usual, and rows as they are with the card unfolded (`unfolded`)
    function quick() {
      var put = function (id, name, l) { l = l.filter(function (k) { return ACTS[k]; }); return { id: id, name: name, at: P + "-cells", opts: l.map(function (k) { return [k, ACTS[k][0], ACTS[k][1]]; }), off: why, go: function (k, b) { does(k, b); } }; }, mod = /Mac|iP(hone|ad|od)/.test(navigator.platform || "") ? "\u2318" : "Ctrl+", up = mod === "Ctrl+" ? "Ctrl+Shift+" : "\u21e7\u2318", letter = function (px) { return glyph("A", "font-size:" + px + "px"); };
      // the choice last used of a look is the one list the row Used lately shows (step PV2), so a choice made in the panel is the bar's too; undefined for what is no look
      var last = function (id) { if (!LK_F.test(id)) return undefined; var x = lately().filter(function (x) { return x[0] === id; })[0], v = x ? x[1] : null; if (v != null && /^nf\.(p|cur|th|ng)$/.test(id)) v = String(v).split("/")[1]; return v != null && /^f\.(fill|c|hl)$/.test(id) ? (named(v) || [0, v])[1] : v; };
      return { key: K, last: last, groups: [put("mergec", "Merge", ["mergec", "merge", "split"]), put("sum", "Sum", ["sum", "avg", "count", "max", "min"])].filter(function (g) { return g.opts.length; }),
        skip: ["lk:more", "merge", "split", K + "bd", K + "text", K + "massgo", K + "nf.cur", K + "code", K + "codego"].concat(CODES.map(function (k) { return K + "codes:" + k[0]; })), to: { mass: function () { S.mass = 1; return P + "-mass"; } },
        // a drawing or a sign of three letters at most for what the panel shows as a sample, a word or a figure (step QB2), by its name in the bar
        signs: { "nf.k:typed": "1a", "nf.k:num": "1,2", "nf.k:cur": String(PORTAL.sign()).trim(), "nf.k:acc": ["M5 4h14v16H5z", "M8 9h.01", "M12 9h4", "M8 13h.01", "M12 13h4", "M8 16.5h8"], "nf.k:pct": "%", "nf.k:short": "K", "nf.k:date": ["M4 6h16v14H4z", "M4 10h16", "M8 3.5v4", "M16 3.5v4"], "nf.k:text": "T", "nf.k:sci": "E+", "nf.k:frac": "\u00bd", "nf.k:dur": ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 8v4.5l3 2"], "nf.k:own": "#",
          "nf.p:2": "/2", "nf.p:4": "/4", "nf.p:8": "/8", "nf.p:10": "/10", "nf.p:99": "/99", "nf.p:m": "h:m", "nf.p:s": "m:s", "nf.p:d": "D", "nf.p:w": "W", "nf.p:l": "MMM", "nf.p:n": "1/2", "nf.p:m:np": "M", "nf.p:q": "Q1", "nf.p:t": ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 8v4.5l3 2"], "nf.p:s:np": ":s", "nf.p:dt": "D:h",
          "nf.pre": "Q1", "nf.suf": "1kg", sign: "\u00a4", "nf.th:apart": "1,0", "nf.th:joined": "10", "nf.ng:b": "(1)", "nf.ng:rb": glyph("(1)", "color:" + "var(--bad)"), "cv.w": "abc", "dv.v": "a,b", "cv.op:has": "abc",
          "f.ind": ["M4 6h16", "M11 12h9", "M11 18h9", "M4 10l3 3-3 3"], "pen.w": ["M4 7h16", "M4 12h16", "M4 12.8h16", "M4 17h16", "M4 17.8h16", "M4 18.6h16"], "f.lh": ["M11 6h9", "M11 12h9", "M11 18h9", "M6 5v14", "M4 7l2-2 2 2", "M4 17l2 2 2-2"], w: IC.fitw, hgt: IC.fith, "cv.a": "x", "cv.b": "y", "cv.f": "c", "cv.n": "n", "cv.a:cvgoal": ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z"], "cv.gc": ["M5 4h14v16H5z", "M12 4v16"], "cv.g0": ["M5 12.5l4.5 4.5L19 7.5"], "cv.g1": ["M12 4l8 8-8 8-8-8z"],
          "mergec:mergec": ["M4 5h16v14H4z", "M8 9.8h8", "M9.8 14.2h4.4"], "sum:avg": ["M4 12h16", "M8 6v3", "M16 15v3"], "sum:count": IC.num, "sum:max": ["M12 20V7", "M7 12l5-5 5 5", "M5 4h14"], "sum:min": ["M12 4v13", "M7 12l5 5 5-5", "M5 20h14"] },
        // a style is a small picture, drawn anew where the theme, the ground or the sheet's own parts changed (`worn`)
        pics: { st: function (k) { return h("span", { cls: "tc-pic" }, [thumb(k)]); }, cs: function (k) { return h("span", { cls: "tc-chip" }, [styleChip(STYLES.filter(function (q) { return q[0] === k; })[0])]); } }, worn: function () { var D = H.colours(), V = X.values(H.sheet()); return JSON.stringify([D.P, D.ground, D.dark, PARTS.map(function (p) { return !!V[p[0]]; })]); },
        first: { "f.al": "center", "f.an": "m", "cv.k": "scale", "f.list": "bullet", "f.grad": "lin" }, inks: { "f.c": "A", "f.hl": "ab" }, drop: IC.drop, pairs: { "f.pt": [["Smaller words", letter(12)], ["Larger words", letter(17)]], "nf.d": [["One decimal fewer", ".0"], ["One decimal more", ".00"]] },
        named: /^(is\.fz|grp:|tie:)/, keys: { copy: mod + "C", cut: mod + "X", paste: mod + "V", find: mod + "F", "sum:sum": "Alt+=", "f.b": mod + "B", "f.i": mod + "I", "f.u": mod + "U", "f.s": mod + "5", "nf.k:num": up + "1", "nf.k:date": up + "3", "nf.k:cur": up + "4", "nf.k:pct": up + "5", "nf.k:sci": up + "6", "bd:out": up + "7", "bd:none": up + "\u2212" },
        unfolded: function (fn) { var m = S.more, b = S.borders; S.more = S.borders = true; try { return fn(); } finally { S.more = m; S.borders = b; } } };
    }

    // ---- the right click's menu (step RC1): what is used every day, in the order of use, at most twelve lines; a line with an arrow opens its choices beside it. Every word, icon and act is a card's own
    // row (`rowsAll`), read as the quick bar reads them; what is here is which of them stand in it and in which order. What never applies to what is chosen is left out, what cannot be done now says why.
    // What only the place has it hands in (`more`): lines under Insert (`insert`), Look (`look`), Sort and filter (`sort`), Formula (`formula`), the width (`size`), a line of its own at the end (`own`:
    // [name, title, icon, rows]), and `card(id)`, which opens the panel at a row
    function menu(more) {
      more = more || {}; var base = P.replace(/-s$/, "") + "-m-", how = by("all") ? "all" : by("rows") ? "rows" : by("cols") ? "cols" : "cells", Y = quick().keys, dress = !H.allowed || H.allowed(), c = now().ch.cur[1], hid = !why("show");
      var L = function (k) { var r = line(k); if (Y[k] || Y[k + ":" + k]) { r.s = Y[k] || Y[k + ":" + k]; r.key = true; } return r; }, some = function (l) { return l.filter(function (k) { return !why(k); }).map(L); };
      var sub = function (id, t, ic, rows) { return { id: base + id, ic: ic, t: t, rows: rows, sub: { id: base + id + "-in", cls: more.cls || null } }; }, put = function (id, t, ic, fn, o) { return Object.assign({ id: base + id, ic: ic, t: t, fn: fn }, o); };
      var row = function (id) { return rowsAll().filter(function (r) { return r.id === P + "-" + id; })[0]; };
      // the choices of a card's row as lines, by its own words, icons and act
      var picks = function (id, only) {
        var r = row(id); return r.opts.filter(function (o) { return !only || only.indexOf(tail(o[0])) >= 0; }).map(function (o) {
          var k = o[0], on = r.kind === "many" ? !!get(tail(k)) : r.on ? r.on(null, k) : r.key ? get(r.key.slice(K.length)) === k : null, y = (/\./.test(tail(k)) && Y[tail(k)]) || Y[(r.key || "").slice(K.length) + ":" + k] || Y[id + ":" + k], ic = typeof o[2] === "function" ? o[2]() : o[2];
          if (ic && ic.nodeType) ic.classList.add("mn-i");
          return held(put(id + "-" + tail(k).replace(/^(f|dv|is)\./, ""), o[3] || o[1], ic, function () { if (r.kind === "many") set(tail(k), !on); else if (r.act) r.act(null, k); else set(r.key.slice(K.length), k); }, Object.assign({ s: y, key: true }, on == null ? {} : r.kind === "one" || r.ctl === "samples" ? { one: !!on } : { tick: !!on })), no(r, k));
        });
      };
      // what its card greys is greyed here, by the same words (a source in use takes looks alone, on whole columns: step OE1)
      function no(r, k) { var y = r.off ? r.off(null, k) : ""; return typeof y === "string" ? y : ""; }
      function held(l, y) { return !y ? l : Object.assign(l, { dim: true, title: y, fn: function () { H.say(y); } }); }
      function tail(k) { return String(k).indexOf(K) === 0 ? k.slice(K.length) : String(k); }
      var circles = function (id) {      // the theme's colours, and none
        var r = row(id), k = r.key.slice(K.length), v = wears(k), y = no(r), n = v ? (named(v) || [""])[0] : "", dot = function (hex) { var e = h("span", { cls: "mn-dot" + (hex ? "" : " mn-no") }); if (hex) e.style.setProperty("--c", hex); return e; };
        return [{ head: r.label }, { label: r.label, cells: [put(id + "-none", "None", dot(""), function () { set(k, ""); }, { one: v === "" })].concat(NAMES.filter(function (t) { return pal()[t[0]]; }).map(function (t) { return put(id + "-" + t[0], t[1], dot(pal()[t[0]]), function () { set(k, pal()[t[0]]); }, { one: n === t[0] }); })).map(function (x) { return held(x, y); }) }];
      };
      var wipe = function () { return [Object.assign(L("clear"), { t: "Clear the words", s: "Del", key: true }), !dress ? null : held(put("cllook", "Clear the look", IC.back, function () { act({ k: "clear", box: now().ch.box, what: "look" }); }), rowNo()), !dress ? null : held(put("clall", "Clear all of it", IC.wipe, function () { act({ k: "clear", box: now().ch.box, what: "all" }); }), X.looks(H.sheet()) ? X.why(H.sheet(), { k: "clear", what: "all" }) : "")].filter(Boolean); };
      var card = function (id, t, ic, at, o) { return put(id, t, ic, function () { more.card(P + "-" + at); }, o); };
      var insert = function () { return (how === "cols" ? ["icol", "icolr"] : how === "rows" ? ["irow", "irowb"] : ["irow", "irowb", "icol", "icolr"]).map(L).concat(how === "rows" ? [] : [null], how === "rows" ? [] : picks("dv"), more.insert || []); };
      var number = function () {
        var k = wears("nf.k"), D = row("nd"), step = function (d) { return function () { var v = parseFloat(get("nf.d")); set("nf.d", Math.max(D.min, Math.min(D.max, isFinite(v) ? v + d : d < 0 ? D.fewer() : D.start))); }; }, pair = quick().pairs["nf.d"], ap = get("nf.th") !== "joined", y = rowNo();
        return picks("nf").map(function (x, i) { var f = row("nf").opts[i][0], t = [].concat(row("nf").sample(null, f)).join(" "); x.s = t.length > 18 ? t.slice(0, 17) + "\u2026" : t; x.title = x.title || Y["nf.k:" + f] || null; return x; }).concat([null], D.when() ? [held(put("less", pair[0][0], sign(pair[0][1]), step(-1)), y), held(put("mored", pair[1][0], sign(pair[1][1]), step(1)), y)] : [],
          k === "" || row("nth").when() ? [held(put("th", "Thousands", sign("1,2"), function () { if (k === "") set("nf.k", "num"); else set("nf.th", ap ? "joined" : "apart"); }, { tick: k !== "" && ap }), y)] : [], [null], more.card ? [card("number", "More forms\u2026", IC.num, "nf-num", how === "cells" ? null : more.keys && more.keys.card ? { s: more.keys.card, key: true } : null)] : []);
      };
      var look = function () {
        var plain = (H.flat && H.flat() ? [] : [L("merge")].concat(some(["split"]))).concat([null], more.brush ? [more.brush] : []);      // what dresses no cell, or stands in the menu whatever the switch Table says
        if (!dress) return plain.concat([null], more.look || []);
        return picks("flags", ["f.b", "f.i", "f.u"]).concat([sub("al", "Align", IC.left, function () { return picks("al"); }), null], circles("fill"), circles("c"), [null, sub("bd", "Borders", IC.ball, function () { return picks("bd"); }), sub("cs", row("cs").label && "Cell style", IC.cst, function () { chipAll(); return styles(); })],
          plain, picks("lk", more.brush ? ["clear"] : ["copy", "clear"]), more.look || []);
      };
      var styles = function () { return STYLES.map(function (q) { var e = styleChip(q), on = styleOn(q); e.classList.add("mn-chip"); return held(put("cs-" + q[0], q[1], e, function () { style(q[0]); }, { one: on }), rowNo()); }); };
      var sort = function () {
        var s = H.sheet(), r = now().ch.cur[0], V = X.values(s), v = String(X.shows(s, r, c)).trim(), says = v ? X.writes(s, c)(v) : "", mine = (V.fr && V.fl || []).filter(function (f) { return f.c === c; })[0], no = X.why(s, { k: "filter", c: c, f: { k: "v", v: [] }, head: 1 }), rest = null;
        var keep = function (id, t, ic, l, no1) { var y = no || no1; return put(id, t, ic, function () { if (y) H.say(y); else act({ k: "filter", c: c, head: 1, f: X.filterOf(c, { in: l() }) }, { list: 1 }); }, { s: says.length > 18 ? says.slice(0, 17) + "\u2026" : says, key: true, dim: !!y, title: y || null }); };
        var others = function () { return rest || (rest = (mine ? mine.v : X.offer(s, c, "text").list.map(function (x) { return x[0]; })).filter(function (t) { return t !== v; })); };
        return ["up", "down"].map(L).concat(how === "cells" && r > 0 && r >= X.body(s, 1)[0] && r < X.body(s, 1)[1] ? [null, keep("only", "Only this value", IC.only, function () { return [v]; }), keep("not", "Not this value", IC.not, others, mine && mine.k !== "v" ? SAY.kind : !others().length ? SAY.lone : "")] : [], [null], more.sort || []);
      };
      var size = function () {
        var w = how === "rows" ? "h" : "w"; return (how === "all" ? some(["fitw", "fith", "evenc", "evenr"]) : (more.card ? [card("size", w === "h" ? "Set the height\u2026" : "Set the width\u2026", w === "h" ? IC.fith : IC.fitw, w)] : []).concat(some(w === "h" ? ["fith", "evenr"] : ["fitw", "evenc"])))
          .concat(hid ? [L("show")] : [], [null], more.size || [], [null], H.ties && how !== "all" ? [L("tie")].concat(some(["untie"])) : []);
      };
      // twelve lines have no room for Formula beside the line of the place's own on a column and on a heading: it stands in that line, as a page's filter row does on a row, which has no Sort and filter
      var sums = sub("sums", "Formula", ACTS.sum[1], function () { return ["sum", "avg", "count", "max", "min"].map(function (k) { var x = L(k); x.ic = x.ic || sign(""); return x; }).concat([null], more.formula || []); }), under = !!more.own && (how === "cols" || (how === "cells" && !!more.head));
      var own = more.own ? sub(more.own[0], more.own[1], more.own[2], function () { return more.own[3]().concat(how === "rows" ? [null].concat(more.sort || []) : [], under ? [null, sums] : [], how === "rows" || how === "cols" ? [null].concat(wipe()) : []); }) : null, whole = how === "rows" ? "row" : "col";
      return ["copy", "cut", "paste"].map(L).concat([sub("pasteas", "Paste only", IC.pasteas, function () { return ["pwords", "plook", "pturn"].map(L); }), null, sub("insert", "Insert", IC.irowb, insert)],
        how === "all" ? [sub("wipe", "Clear", IC.wipe, wipe)] : how === "cells" ? [sub("delete", "Delete", IC.del, function () { return ["drow", "dcol"].map(L).concat([null], wipe()); }), sub("hide", "Hide", IC.hide, function () { return ["hrow", "hcol"].map(L).concat(hid ? [L("show")] : []); })] : [L("d" + whole), L("h" + whole)],
        how === "cells" ? [] : [sub("sizes", how === "rows" ? "Height" : "Width", how === "rows" ? IC.fith : IC.fitw, size)], [null],
        dress ? [sub("nums", "Number", IC.num, number)] : [], dress || look().some(Boolean) ? [sub("looks", "Look", IC.look, look)] : [], how === "rows" ? [] : [sub("sorts", "Sort and filter", IC.up, sort)], under ? [] : [sums],
        [null], own ? [own] : how === "rows" ? [sub("wipe", "Clear", IC.wipe, wipe)] : [], how === "cells" && dress && more.card ? [card("format", "Format cells\u2026", IC.more, "nf-num", more.keys && more.keys.card ? { s: more.keys.card, key: true } : null)] : []);
    }
    function sign(t) { var e = glyph(t)(); e.className += " mn-i mn-sg"; return e; }
    function said() {
      var j = now(), nm = X.says(j.s, j.ch.sel), l = [].concat(j.ch.sel), n = l.length, name = n > 1 ? [[n.toLocaleString("en-US") + " ranges"]] : [[nm[0]]];
      if (n === 1 && nm[1]) nm[1].split("\u2013").forEach(function (t, i) { if (i) name.push(["to"]); name.push([t, true]); }); var top = H.head && X.rows(j.s) > 1 ? l.reduce(function (n, x, i) { var b = [].concat(j.ch.box)[i]; return n + (b && (x.by === "cols" || x.by === "all") ? b.c1 - b.c0 + 1 : 0); }, 0) : 0;      // a whole column: the cells under its heading, as the line under the sheet counts them (step IN2, F56)
      return { name: name, cells: j.t.sum().cells - top, figures: j.n ? j.n.n : null };
    }
    function press(k) { if (KEYS[k]) { used("nf.k", KEYS[k].k); act({ k: "nf", box: now().ch.box, nf: KEYS[k] }); } else if (k === "bout" || k === "bnone") border(k.slice(1)); else set("f." + k, !get("f." + k)); }
    return { kind: function () { var j = now(); return X.kind(j.s, { sel: j.ch.sel, box: j.ch.box, cur: j.ch.cur, n: j.n, head: H.head }); }, lately: chosen5, busy: function () { return !!(S.mass || S.brush); }, press: press, secs: secs, get: get, set: set, kindRow: kindRow, does: does, why: why, menu: menu, quick: quick, said: said, unfold: function (w) { if (w === "mass") { S.mass = 1; return P + "-mass"; } S.borders = true; return P + "-bd-all"; }, rested: rested,
      shut: function () { J = null; turn++; if (S.brush) document.removeEventListener("keydown", letGo, true); S.brush = null; S.text = ""; S.code = ""; S.mass = null; S.borders = false; S.sign = false; THUMB = {}; thumbs = ""; CHIP = {}; LIVE = false; } };
  }
  return make;
})();
// their words in French and Spanish, handed to the app's one list as the file is read: nothing of them stands before the first screen
PORTAL.shell.lang.more([
  ["Looking for changes you have not saved…", "Recherche de modifications non enregistrées…", "Buscando cambios sin guardar…"], ["You have changes that are not saved, from", "Vous avez des modifications non enregistrées, depuis", "Tiene cambios sin guardar, desde"], ["Go on", "Continuer", "Continuar"], ["Let them go", "Les abandonner", "Descartarlos"], ["A new sheet that is not saved, from", "Une nouvelle feuille n’est pas enregistrée, depuis", "Una hoja nueva sin guardar, desde"], ["A new sheet that is not saved", "Une nouvelle feuille non enregistrée", "Una hoja nueva sin guardar"], ["Let it go", "L’abandonner", "Descartarla"], ["Your changes are back. Save keeps them.", "Vos modifications sont revenues. Enregistrer les garde.", "Sus cambios han vuelto. Guardar los conserva."], ["Bringing your changes back…", "Vos modifications reviennent…", "Recuperando sus cambios…"], ["This data source was changed since. What you typed before does not fit it any more:", "Cette source a changé depuis. Ce que vous aviez saisi ne lui correspond plus :", "Esta fuente ha cambiado desde entonces. Lo que escribió antes ya no encaja en ella:"], ["This data source was changed since. What was changed before does not fit it any more.", "Cette source a changé depuis. Ce qui avait été modifié ne lui correspond plus.", "Esta fuente ha cambiado desde entonces. Lo que se modificó antes ya no encaja en ella."], ["This browser had no room for the last thing you typed: it was not kept.", "Ce navigateur n’avait plus de place pour votre dernière saisie : elle n’a pas été gardée.", "Este navegador no tenía sitio para lo último que escribió: no se ha conservado."], ["This browser has no room to keep what is not saved: press Save.", "Ce navigateur n’a plus de place pour garder ce qui n’est pas enregistré : enregistrez.", "Este navegador no tiene sitio para conservar lo que no está guardado: guarde."],
  ["1 cell holds a word that is neither yes nor no: it keeps its word. Press again to put the tick on.", "1 cellule contient un mot qui n’est ni oui ni non : elle garde son mot. Appuyez de nouveau pour mettre la coche.", "1 celda contiene una palabra que no es ni sí ni no: conserva su palabra. Pulse de nuevo para poner la marca."], ["more rows are not printed.", "autres lignes ne sont pas imprimées.", "filas más no se imprimen."], ["1 more row is not printed.", "1 autre ligne n’est pas imprimée.", "1 fila más no se imprime."], ["Download writes every row.", "Télécharger écrit toutes les lignes.", "Descargar escribe todas las filas."],
  ["Only this value", "Cette valeur seulement", "Solo este valor"], ["Not this value", "Sauf cette valeur", "Este valor no"], ["This column has a filter of another kind: take it off first.", "Cette colonne a un filtre d’un autre genre : retirez-le d’abord.", "Esta columna tiene un filtro de otro tipo: quítelo primero."], ["It is the only value of this column.", "C’est la seule valeur de cette colonne.", "Es el único valor de esta columna."], ["Clear the words", "Effacer les mots", "Borrar las palabras"], ["Clear the look", "Effacer l’aspect", "Borrar el aspecto"], ["Clear all of it", "Tout effacer", "Borrar todo"], ["More forms…", "Autres formats…", "Más formatos…"], ["More looks…", "Autres aspects…", "Más aspectos…"], ["Set the width…", "Régler la largeur…", "Fijar el ancho…"], ["Set the height…", "Régler la hauteur…", "Fijar el alto…"], ["Sort and filter", "Trier et filtrer", "Ordenar y filtrar"], ["Format cells…", "Format des cellules…", "Formato de celdas…"], ["Offer words from this column", "Proposer les mots de cette colonne", "Ofrecer palabras de esta columna"], ["Filter this column…", "Filtrer cette colonne…", "Filtrar esta columna…"], ["Filter buttons", "Boutons de filtre", "Botones de filtro"], ["Build a formula…", "Construire une formule…", "Crear una fórmula…"], ["This column", "Cette colonne", "Esta columna"], ["By a code", "Par un code", "Con un código"], ["Ready codes", "Codes tout prêts", "Códigos listos"], ["Write it so", "L’écrire ainsi", "Escribirlo así"], ["It shows:", "Il s’affiche :", "Se muestra:"], ["No form here has this part:", "Aucun format d’ici n’a cette partie :", "Ningún formato de aquí tiene esta parte:"],
  ["Paste only", "Coller seulement", "Pegar solo"], ["The values", "Les valeurs", "Los valores"], ["Turned", "En tournant", "Girado"], ["Look copied: it stays in hand until Escape.", "Aspect copié : il reste en main jusqu’à Échap.", "Aspecto copiado: sigue en mano hasta Escape."],
  ["The data is as it was; how the sheet looks is kept.", "Les données n’ont pas changé ; l’aspect de la feuille est enregistré.", "Los datos siguen igual; se guarda el aspecto de la hoja."],
  ["A column without a heading is now called", "Une colonne sans titre s’appelle désormais", "Una columna sin título se llama ahora"], ["Columns without a heading are now called", "Des colonnes sans titre s’appellent désormais", "Unas columnas sin título se llaman ahora"], ["This is the total row: a figure typed here is no row of the data.", "C’est la ligne de total : un chiffre saisi ici n’est pas une ligne des données.", "Esta es la fila de total: una cifra escrita aquí no es una fila de los datos."], ["The total row stays the last row.", "La ligne de total reste la dernière ligne.", "La fila de total sigue siendo la última."], ["There is nothing to paste. Nothing was changed.", "Il n’y a rien à coller. Rien n’a été modifié.", "No hay nada que pegar. No se ha cambiado nada."], ["The values are pasted. Copied, not moved.", "Les valeurs sont collées. Copiées, non déplacées.", "Los valores están pegados. Copiados, no movidos."],
  ["A picture cannot stand in a cell yet. Nothing was changed.", "Une image ne peut pas encore se placer dans une cellule. Rien n’a été modifié.", "Una imagen aún no puede ponerse en una celda. No se ha cambiado nada."],
  ["Group", "Grouper", "Agrupar"], ["Ungroup", "Dégrouper", "Desagrupar"], ["Group the rows", "Grouper les lignes", "Agrupar las filas"], ["Group the columns", "Grouper les colonnes", "Agrupar las columnas"], ["Ungroup the rows", "Dégrouper les lignes", "Desagrupar las filas"], ["Ungroup the columns", "Dégrouper les colonnes", "Desagrupar las columnas"],
  ["Chosen lines", "La sélection", "La selección"], ["Every group", "Tous les groupes", "Todos los grupos"], ["The other columns are folded away: open a group first.", "Les autres colonnes sont repliées : dépliez d’abord un groupe.", "Las demás columnas están plegadas: abra antes un grupo."], ["It holds every column that shows: show another one first.", "Il contient toutes les colonnes affichées : affichez-en d’abord une autre.", "Contiene todas las columnas visibles: muestre antes otra."], ["Group rows or columns first.", "Groupez d’abord des lignes ou des colonnes.", "Agrupe primero filas o columnas."], ["No group is chosen.", "Aucun groupe n’est choisi.", "No hay ningún grupo elegido."], ["These are a group already.", "C’est déjà un groupe.", "Ya son un grupo."],
  ["Merged cells stand in the way. Press again to take them apart, each row with its word, and group.", "Des cellules fusionnées gênent. Appuyez encore pour les séparer, chaque ligne avec son mot, et grouper.", "Hay celdas combinadas en medio. Pulse otra vez para separarlas, cada fila con su palabra, y agrupar."], ["The merged cells are taken apart too, each row with its word.", "Les cellules fusionnées sont séparées aussi, chaque ligne avec son mot.", "Las celdas combinadas también se separan, cada fila con su palabra."],
  ["Choose rows under the headings to group them.", "Choisissez des lignes sous les titres pour les grouper.", "Elija filas bajo los títulos para agruparlas."], ["These would cut through a group that stands there: ungroup it first.", "Elles couperaient un groupe déjà en place : dégroupez-le d’abord.", "Cortarían un grupo que ya está ahí: desagrúpelo primero."], ["Groups stand seven deep at the most.", "Sept groupes au plus s’emboîtent.", "Como máximo, siete grupos uno dentro de otro."],
  ["A merged cell stands half in it: split it first, or choose all of it.", "Une cellule fusionnée n’y est qu’à moitié : scindez-la d’abord, ou choisissez-la en entier.", "Una celda combinada queda a medias: sepárela primero o elíjala entera."], ["The rows are grouped by a column: take that off first.", "Les lignes sont groupées par une colonne : retirez d’abord ce groupement.", "Las filas están agrupadas por una columna: quite eso primero."], ["Rows grouped by hand keep their places: ungroup them first.", "Les lignes groupées à la main gardent leur place : dégroupez-les d’abord.", "Las filas agrupadas a mano conservan su lugar: desagrúpelas primero."],
  ["The rows are grouped by a column. Press again to take that off and group these rows.", "Les lignes sont groupées par une colonne. Appuyez encore pour retirer ce groupement et grouper ces lignes.", "Las filas están agrupadas por una columna. Pulse otra vez para quitarlo y agrupar estas filas."], ["Rows are grouped by hand. Press again to take those groups off and group by the column.", "Des lignes sont groupées à la main. Appuyez encore pour retirer ces groupes et grouper par la colonne.", "Hay filas agrupadas a mano. Pulse otra vez para quitar esos grupos y agrupar por la columna."],
  ["The groups of rows went with the rows of the older file.", "Les groupes de lignes sont partis avec les lignes de l’ancien fichier.", "Los grupos de filas se fueron con las filas del archivo anterior."], ["Fold rows", "Replier les lignes", "Plegar filas"], ["Open rows", "Déplier les lignes", "Abrir filas"], ["Fold columns", "Replier les colonnes", "Plegar columnas"], ["Open columns", "Déplier les colonnes", "Abrir columnas"], ["Fold every group of rows", "Replier tous les groupes de lignes", "Plegar todos los grupos de filas"], ["Open every group of rows", "Déplier tous les groupes de lignes", "Abrir todos los grupos de filas"], ["Fold every group of columns", "Replier tous les groupes de colonnes", "Plegar todos los grupos de columnas"], ["Open every group of columns", "Déplier tous les groupes de colonnes", "Abrir todos los grupos de columnas"],
  ["Fold the rows from depth", "Replier les lignes à partir du niveau", "Plegar las filas desde el nivel"], ["Fold the columns from depth", "Replier les colonnes à partir du niveau", "Plegar las columnas desde el nivel"], ["The group it stands in was opened.", "Le groupe où elle se trouve a été déplié.", "Se abrió el grupo en el que está."], ["The groups it stands in were opened.", "Les groupes où elle se trouve ont été dépliés.", "Se abrieron los grupos en los que está."],
  ["It stands first already.", "C’est déjà la première place.", "Ya está en primer lugar."], ["It stands last already.", "C’est déjà la dernière place.", "Ya está en último lugar."], ["Choose two cells or more to merge them.", "Choisissez au moins deux cellules à fusionner.", "Elija al menos dos celdas para combinarlas."], ["A file’s rows hold a value in every cell: only a sheet made by hand merges cells.", "Les lignes d’un fichier ont une valeur par cellule : seule une feuille faite à la main fusionne des cellules.", "Las filas de un archivo tienen un valor en cada celda: solo una hoja hecha a mano combina celdas."], ["No merged cell is chosen.", "Aucune cellule fusionnée n’est choisie.", "No hay ninguna celda combinada elegida."], ["Nothing is hidden.", "Rien n’est masqué.", "No hay nada oculto."],
  ["Choose two columns or more.", "Choisissez au moins deux colonnes.", "Elija al menos dos columnas."], ["Choose two rows or more.", "Choisissez au moins deux lignes.", "Elija al menos dos filas."], ["All of it is chosen: choose the rows or the columns to take out.", "Tout est choisi : choisissez les lignes ou les colonnes à supprimer.", "Todo está elegido: elija las filas o las columnas que quiere quitar."], ["Row below", "Ligne en dessous", "Fila debajo"], ["Column left", "Colonne à gauche", "Columna izquierda"], ["Column right", "Colonne à droite", "Columna derecha"],
  ["Fit width", "Ajuster la largeur", "Ajustar ancho"], ["Fit height", "Ajuster la hauteur", "Ajustar alto"], ["Even columns", "Colonnes égales", "Columnas iguales"], ["Even rows", "Lignes égales", "Filas iguales"], ["Set all", "Tout remplir", "Poner en todas"], ["Sort A to Z", "Trier de A à Z", "Ordenar de A a Z"],
  ["Sort Z to A", "Trier de Z à A", "Ordenar de Z a A"], ["Hide the row", "Masquer la ligne", "Ocultar la fila"], ["Hide the column", "Masquer la colonne", "Ocultar la columna"], ["A rule", "Une règle", "Una regla"], ["Small chart", "Petit graphique", "Gráfico pequeño"], ["They differ", "Ils diffèrent", "Son distintos"],
  ["Accounting", "Comptable", "Contable"], ["Scientific", "Scientifique", "Científico"], ["Fraction", "Fraction", "Fracción"], ["Duration", "Durée", "Duración"], ["Your own", "Le vôtre", "El suyo"], ["Weekday", "Jour nommé", "Día escrito"], ["Full month", "Mois entier", "Mes entero"], ["Seconds", "Secondes", "Segundos"], ["Minutes", "Minutes", "Minutos"],
  ["Halves", "Demis", "Medios"], ["Quarters", "Quarts", "Cuartos"], ["Eighths", "Huitièmes", "Octavos"], ["Tenths", "Dixièmes", "Décimos"], ["Up to two digits", "Jusqu’à deux chiffres", "Hasta dos cifras"], ["Fraction as", "Fraction en", "Fracción en"], ["Duration as", "Durée en", "Duración en"],
  ["Words before", "Mots avant", "Palabras antes"], ["Words after", "Mots après", "Palabras después"], ["A space typed here shows.", "Une espace tapée ici se voit.", "Un espacio escrito aquí se ve."], ["At an angle, upward", "En biais, vers le haut", "En ángulo, hacia arriba"], ["At an angle, downward", "En biais, vers le bas", "En ángulo, hacia abajo"],
  ["Cell style", "Style de cellule", "Estilo de celda"], ["Good", "Bon", "Bueno"], ["Bad", "Mauvais", "Malo"], ["Input", "Saisie", "Entrada"],
  ["No sign", "Sans symbole", "Sin símbolo"], ["The app’s own", "Celui de l’application", "El de la aplicación"], ["Another…", "Un autre…", "Otro…"], ["Wrap and borders", "Renvoi et bordures", "Ajuste y bordes"], ["Wrap", "Retour à la ligne", "Ajustar texto"], ["Under", "En dessous", "Debajo"],
  ["Left edge", "Bord gauche", "Borde izquierdo"], ["Right edge", "Bord droit", "Borde derecho"], ["Fill colour", "Couleur de fond", "Color de relleno"], ["Line colour", "Couleur du trait", "Color de línea"], ["Line width", "Épaisseur du trait", "Grosor de línea"], ["The look", "L’aspect", "El aspecto"],
  ["Copy look", "Copier l’aspect", "Copiar aspecto"], ["Clear look", "Effacer l’aspect", "Borrar aspecto"], ["Money’s sign", "Symbole monétaire", "Símbolo monetario"], ["Three letters", "Trois lettres", "Tres letras"], ["Where it is", "Quand c’est", "Cuando es"], ["Parts of the table", "Parties du tableau", "Partes de la tabla"],
  ["By column", "Par colonne", "Por columna"], ["Open all", "Tout ouvrir", "Abrir todo"], ["Shut all", "Tout fermer", "Cerrar todo"], ["Group the rows by a column first.", "Groupez d’abord les lignes par une colonne.", "Agrupe primero las filas por una columna."], ["A to Z", "De A à Z", "De A a Z"], ["Z to A", "De Z à A", "De Z a A"],
  ["To the left", "Vers la gauche", "Hacia la izquierda"], ["To the right", "Vers la droite", "Hacia la derecha"], ["Further up", "Plus haut", "Más arriba"], ["Further down", "Plus bas", "Más abajo"], ["Cut: paste it here or into any spreadsheet program.", "Coupé : collez-le ici ou dans un tableur.", "Cortado: péguelo aquí o en cualquier hoja de cálculo."], ["This browser did not let the page copy: press Ctrl+X.", "Ce navigateur n’a pas laissé la page copier : appuyez sur Ctrl+X.", "Este navegador no dejó copiar a la página: pulse Ctrl+X."], ["Look…", "Aspect…", "Aspecto…"], ["Number…", "Nombre…", "Número…"],
  ["Colour by value…", "Couleur par valeur…", "Color por valor…"], ["Set all…", "Tout remplir…", "Poner en todas…"], ["1 figure", "1 chiffre", "1 cifra"],
  ["Strike", "Barré", "Tachado"], ["Colour of the words", "Couleur des mots", "Color de las palabras"], ["Each word", "Chaque mot", "Cada palabra"], ["Slant up", "Biais haut", "Sesgo arriba"], ["Slant down", "Biais bas", "Sesgo abajo"], ["Apart", "Séparés", "Separados"], ["Thousands", "Milliers", "Miles"],
  ["Red brackets", "Parenth. rouges", "Parént. rojos"], ["Choose a style", "Choisir un style", "Elegir un estilo"], ["Colour the figures by", "Colorer les chiffres par", "Colorear las cifras por"], ["Holds", "Contient", "Contiene"], ["Copy and paste", "Copier et coller", "Copiar y pegar"], ["Find and fill", "Trouver, remplir", "Buscar y rellenar"], ["Move and hide", "Déplacer et masquer", "Mover y ocultar"],
  ["Light\u2060", "Maigre", "Fina"], ["Left\u2060", "À gauche", "Izquierda"], ["Brackets\u2060", "Parenthèse", "Paréntesis"], ["Capitals\u2060", "Majuscules", "Mayúsculas"], ["Regular", "Normal", "Normal"], ["Semi-bold", "Demi-gras", "Semi-negrita"], ["Add up where", "Total si", "Sumar si"], ["Count where", "Compter si", "Contar si"], ["Average where", "Moyenne si", "Promedio si"], ["Two digits", "Deux chiffres", "Dos cifras"], ["Top, bottom", "Hauts, bas", "Altos, bajos"], ["Lower case", "Minuscules", "Minúsculas"], ["Look up\u2060", "Rechercher", "Buscar"],
  ["In one press", "En un clic", "Con un clic"], ["Largest where", "Maximum si", "Máximo si"], ["Smallest where", "Minimum si", "Mínimo si"],
  ["What to tidy", "Quoi ranger", "Qué ordenar"], ["Fill these too", "Remplir aussi", "Rellenar también"], ["n/a, unknown", "n/a, inconnu", "n/a, desconocido"], ["Sentence", "Phrase", "Frase"], ["A part", "Une partie", "Una parte"], ["Another cell", "Autre cellule", "Otra celda"],
  ["More than", "Plus de", "Más de"], ["Equal to", "Égal à", "Igual a"], ["Is not", "Différent", "Distinto"], ["No decimal", "Sans décimale", "Sin decimal"], ["1 decimal", "1 décimale", "1 decimal"], ["2 decimals", "2 décimales", "2 decimales"], ["The list", "La liste", "La lista"],
  // (step OE1) a data source whose data is not changed on its page
  ["A newer file keeps the look of a column, not of a row: choose columns, or the row of headings.", "Un fichier plus récent garde l’aspect d’une colonne, pas d’une ligne : choisissez des colonnes, ou la ligne des titres.", "Un archivo más nuevo conserva el aspecto de una columna, no el de una fila: elija columnas, o la fila de encabezados."],
  ["A small chart needs two columns of figures beside it.", "Un petit graphique a besoin de deux colonnes de chiffres à côté de lui.", "Un gráfico pequeño necesita dos columnas de cifras a su lado."],
  ["Look is open: here a look goes on whole columns.", "Aspect est ouvert : ici, un aspect s’applique à des colonnes entières.", "Aspecto está abierto: aquí un aspecto se aplica a columnas enteras."],
  ["A dashboard draws on it now, so its data is kept. These words can be copied:", "Un tableau de bord y puise maintenant, ses données sont donc conservées. Ces mots peuvent être copiés :", "Un panel la usa ahora, por eso sus datos se conservan. Estas palabras se pueden copiar:"],
  ["A chart draws on it now, so its data is kept. These words can be copied:", "Un graphique y puise maintenant, ses données sont donc conservées. Ces mots peuvent être copiés :", "Un gráfico la usa ahora, por eso sus datos se conservan. Estas palabras se pueden copiar:"],
  ["Copy them", "Les copier", "Copiarlas"],
  ["Its look can be changed.", "Son aspect peut être modifié.", "Su aspecto se puede cambiar."], ["Its data is kept as it was brought in.", "Ses données restent telles qu’elles ont été importées.", "Sus datos se conservan tal como se trajeron."],
  ["Its data is kept as it was brought in, because a chart on a slide or another page reads it.", "Ses données restent telles qu’elles ont été importées, car un graphique d’une diapositive ou d’une autre page les lit.", "Sus datos se conservan tal como se trajeron, porque los lee un gráfico de una diapositiva o de otra página."],
  ["Its data is kept as it was brought in, because charts on slides or other pages read it.", "Ses données restent telles qu’elles ont été importées, car des graphiques de diapositives ou d’autres pages les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen gráficos de diapositivas o de otras páginas."],
  ["To change it, copy this data source or correct the file.", "Pour les modifier, copiez cette source de données ou corrigez le fichier.", "Para cambiarlos, copie esta fuente de datos o corrija el archivo."], ["To change it, correct the file and bring it in again.", "Pour les modifier, corrigez le fichier et importez-le de nouveau.", "Para cambiarlos, corrija el archivo y vuelva a traerlo."],
  ["Copy this data source", "Copier cette source de données", "Copiar esta fuente de datos"], ["Save the look", "Enregistrer l’aspect", "Guardar el aspecto"], ["The look is kept: this data source shows it from now on.", "L’aspect est enregistré : cette source de données le montre désormais.", "El aspecto se ha guardado: esta fuente de datos lo muestra desde ahora."],
  ["Here a look goes on the whole column: a newer file keeps it by its column, and could not keep that of one cell.", "Ici, un aspect s’applique à toute la colonne : un fichier plus récent le garde par sa colonne et ne pourrait pas garder celui d’une seule cellule.", "Aquí un aspecto se aplica a toda la columna: un archivo más nuevo lo conserva por su columna y no podría conservar el de una sola celda."],
  ["Here a look goes on whole columns: a newer file could not keep that of one row.", "Ici, un aspect s’applique à des colonnes entières : un fichier plus récent ne pourrait pas garder celui d’une seule ligne.", "Aquí un aspecto se aplica a columnas enteras: un archivo más nuevo no podría conservar el de una sola fila."],
  ["A formula", "Une formule", "Una fórmula"],
  ["A column is made here: the cells of the data source stay as they are.", "Une colonne se fait ici : les cellules de la source de données restent telles quelles.", "Aquí se hace una columna: las celdas de la fuente de datos quedan como están."],
  ["A column is made here, so the cells stay as they are. To change them, press Save or Cancel, then Edit.", "Une colonne se fait ici, les cellules restent donc telles quelles. Pour les modifier, appuyez sur Enregistrer ou Annuler, puis sur Modifier.", "Aquí se hace una columna, así que las celdas quedan como están. Para cambiarlas, pulse Guardar o Cancelar y luego Editar."],
  ["Its table as the app reads it. A column is made here: the sheet itself stays as it is.", "Son tableau tel que l’application le lit. Une colonne se fait ici : la feuille elle-même reste telle quelle.", "Su tabla tal como la lee la aplicación. Aquí se hace una columna: la hoja misma queda como está."],
  ["This sheet is not one table from its first row on. Press Add a column, then Calculate: the column is made on its table.", "Cette feuille n’est pas un seul tableau dès sa première ligne. Appuyez sur Ajouter une colonne, puis Calculer : la colonne se fait sur son tableau.", "Esta hoja no es una sola tabla desde su primera fila. Pulse Añadir una columna y luego Calcular: la columna se hace en su tabla."],
  ["Here a column is made: the look of the others is changed in Edit.", "Ici se fait une colonne : l’aspect des autres se change dans Modifier.", "Aquí se hace una columna: el aspecto de las demás se cambia en Editar."],
  ["The column is kept: it is worked out again when the figures change.", "La colonne est enregistrée : elle est recalculée quand les chiffres changent.", "La columna se ha guardado: se vuelve a calcular cuando cambian las cifras."],
  ["Its look can be changed, and columns added.", "Son aspect peut être modifié et des colonnes ajoutées.", "Su aspecto se puede cambiar y se pueden añadir columnas."],
  ["Add a column worked out by a formula", "Ajouter une colonne calculée par une formule", "Añadir una columna calculada con una fórmula"],
  ["The formula of this column", "La formule de cette colonne", "La fórmula de esta columna"],
  ["Working out the new figures…", "Calcul des nouveaux chiffres…", "Calculando las nuevas cifras…"],
  ["The column is kept: a newer file works it out again.", "La colonne est enregistrée : un fichier plus récent la recalcule.", "La columna se ha guardado: un archivo más nuevo la vuelve a calcular."],
  ["A column without a formula was left out.", "Une colonne sans formule a été laissée de côté.", "Una columna sin fórmula se ha dejado fuera."],
  ["Save the new column first: its formula reads the rows in the order of the data source.", "Enregistrez d’abord la nouvelle colonne : sa formule lit les lignes dans l’ordre de la source de données.", "Guarde antes la columna nueva: su fórmula lee las filas en el orden de la fuente de datos."],
  ["A data source holds up to twelve columns of your own. Remove one first.", "Une source de données contient jusqu’à douze colonnes à vous. Retirez-en une d’abord.", "Una fuente de datos admite hasta doce columnas propias. Quite una antes."],
  ["This column is worked out by its formula: a value is not typed in it. Change the formula, and every row follows.", "Cette colonne est calculée par sa formule : on n’y saisit pas de valeur. Modifiez la formule et chaque ligne suit.", "Esta columna se calcula con su fórmula: no se escribe un valor en ella. Cambie la fórmula y todas las filas la siguen."],
  ["A formula here reads columns, not one cell: a newer file has another value there. Type the figure itself, or use the whole column.", "Ici, une formule lit des colonnes, pas une seule cellule : un fichier plus récent y a une autre valeur. Saisissez le chiffre lui-même ou utilisez toute la colonne.", "Aquí una fórmula lee columnas, no una sola celda: un archivo más nuevo tiene ahí otro valor. Escriba la cifra misma o use toda la columna."],
  ["A formula cannot read its own column.", "Une formule ne peut pas lire sa propre colonne.", "Una fórmula no puede leer su propia columna."],
  ["A formula here reads the columns of this data source. To use another one, join the two by a column they both have.", "Ici, une formule lit les colonnes de cette source de données. Pour en utiliser une autre, joignez les deux par une colonne commune.", "Aquí una fórmula lee las columnas de esta fuente de datos. Para usar otra, una las dos por una columna que ambas tengan."],
  ["This formula cannot be read: look at its quotes and brackets.", "Cette formule est illisible : vérifiez ses guillemets et ses parenthèses.", "Esta fórmula no se puede leer: revise sus comillas y paréntesis."],
  ["This formula reads a column that is not there.", "Cette formule lit une colonne qui n’existe pas.", "Esta fórmula lee una columna que no está."],
  ["Worked out for every row:", "Calculé pour chaque ligne :", "Calculado para cada fila:"],
  [", every row", ", toutes les lignes", ", todas las filas"], [", the row above", ", la ligne au-dessus", ", la fila de arriba"], [", so far", ", jusqu’ici", ", hasta aquí"],
  ["This formula gives words now.", "Cette formule donne maintenant des mots.", "Esta fórmula da ahora palabras."],
  ["This formula gives figures now.", "Cette formule donne maintenant des chiffres.", "Esta fórmula da ahora cifras."]
], [[/^Its data is kept as it was brought in, because (.+), (.+) and (\d+) more read it\.$/, ["Ses données restent telles qu’elles ont été importées, car $1, $2 et $3 de plus les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen $1, $2 y $3 más."], "own"],
  [/^Its data is kept as it was brought in, because (.+) and (.+) read it\.$/, ["Ses données restent telles qu’elles ont été importées, car $1 et $2 les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen $1 y $2."], "own"],
  [/^Its data is kept as it was brought in, because (.+) reads it\.$/, ["Ses données restent telles qu’elles ont été importées, car $1 les lit.", "Sus datos se conservan tal como se trajeron, porque los lee $1."], "own"]]);
