// The card that builds a formula by clicks (PORTAL.fcard; step FC1 of section 17, after step DA4b of docs/plan-data.md, Part A, A7:
// "avoid the user typing ... select, click"). ONE card, one code, for every place that holds a table of cells: a handmade sheet in the
// Data Factory (templates/views/data.js, the first host), a table on a slide and a table of one's own on a dashboard (templates/editor/).
// It was `fcSec` and its state in templates/views/data.js, moved here as it stood; nothing of it is written a second time anywhere.
//
// The card is a description for PORTAL.panel.build made from the values of PORTAL.formula.cards: "What should this cell show?" as cards
// in plain words; a card asks its parts one at a time (a click or a drag in the table, a short list, a count; typed only where the
// reader wants); the result shows before it is put; a cell that holds a formula a card writes opens the card filled in, in plain words.
// A formula's rule stands only in templates/formula.js (PORTAL.formula: `cards`, `parts`, `write`, `told`, `term`, `shown`, `refs`,
// `why`, `about`, `all`): this file reads and writes no formula itself (tests/test_cells.py).
//
//   PORTAL.fcard(host) -> { sec(), load(), show(), sync(), get(k), set(k, v, o), refs(), waits(), rest(), shut() }
//     sec(): the card, a section for PORTAL.panel.build; load(): the cell in hand read into the card; show(): the place painted again
//
// The host is the place that holds the table. Five things are asked of it, and nothing else of the place is known here:
//   cur()               the cell in hand and what is typed in it -> { r, c, text } (none: null)
//   ask(fn | null)      while `fn` stands, the next click or drag in the table answers it with its box ({ r0, c0, r1, c1 }) and the cell
//                       in hand stays where it is; null: a click is the place's own again
//   shows(r, c)         what a cell shows (null where the table has no such cell); would(text): what the cell in hand would show were
//                       `text` typed in it -> { t, e: the engine's error or none } (none: null)
//   put(text)           the one act that puts a formula into the cell in hand: one step of the place's one Undo
//   paint(refs)         the place draws its panel again and lights the cells the formula in hand names (`refs`: PORTAL.formula.refs'
//                       own list, or null where the card holds no formula)
// Since step FS1 (D-29: "a dropdown to select the header, rather than ... click, click, click, click ... where the user has to understand the
// formula") a formula is also a sentence with headings: Look up, Add up where, Count where, Average where, Share of the total, Growth, Running
// total, Rank, and If ... then. Each chip of the sentence is a list of the table's headings (or of a column's own values); a click in the table answers
// it as before. The first rows' results stand under it before it is put, and how many rows a look-up finds; then This cell, or The whole column in one
// act. Which tables stand there, what they show and what a formula would give is asked of PORTAL.cells and PORTAL.formula, never worked out here. Three
// more things are asked of a host for it (none: the card without headings, as before):
// Since step FS2 the lists hold every other data source too, by its name with its headings (PORTAL.formula.others: those with a heading in common
// first, the rest behind "Every data source"); a source that reads this one already is there, greyed, with its reason; a column filled under an empty
// heading is given one (`fill`'s fourth: { r, t } the row of the headings and the words).
//   sheet()             the table as a sheet of PORTAL.cells;  `head`: its first row is the headings, whatever its own switch says
//   fill(box, text, nf) the one act that puts a formula into a run of rows of one column (`text`: as its first row reads it), one step of Undo; `put`
//                       takes `nf` too: how the answer is written (a share: a per cent) where the cell has no format of its own
//   act(a), go(r, c)    (step FN2) one act of PORTAL.cells on the table, and a cell gone to: what helps an answer that fills several cells (whose it is, what is in its way emptied, the rows it lacks
//                       put in, a formula kept from before worked out anew); none: nothing of it is said
//   sum(k)              a sum in one press (step FN1): "sum" | "avg" | "count" | "max" | "min" of what is chosen put where it belongs, by the place's one act
//                       (PORTAL.tcards `does`, PORTAL.cells `summed`); none: no tile Sum
//   column()            whether the cell in hand stands in a column one formula works out (step OE1): then "Only in" that cell is not offered
//   say(words)          words of the app in the reader's language, where they are kept in a cell or searched ("Not found")
// Since step FV1 a place may give the card its whole panel (`room: true`; the owner, 23 December 2026: "can you make the right panel only for formulas"): the tiles stand by what they
// do for a person, every sentence is its chips alone, the answer stands large, one button carries, and "How it works" says it in plain words with the reader's own names and figures
// (PORTAL.formula.how, templates/fhow.js). A place without it has its card as before. It is asked for, then:
//   typed()             the formula being typed in the place's own field -> { text, caret } or null;  type(text, a, b): written there, the letters a to b chosen;  drop(): what is typed there let go
//   fold(v)             whether "How it works" is folded: kept by the place (no `v`: read)
// and the card gives, beside the rest: `low`, the element of "How it works", for the place to put where it likes (under the formula, or beside it); `aim()`, what the sheet shows of the
// formula in hand before it is kept: { use: [boxes read], skip: { r0, r1, text(r) } | null: the rows left out, give: { c, r0, r1, at, text, nf } | null: the answers }; `moved()`, another cell
// in hand: a formula not yet put goes with the reader; `again()`: the sheet changed (Undo): one that was put and is there no more waits for its button again; `home()`, back to all formulas; `name()`, what is in hand
// and what the place names: `id` (its elements' ids begin with it), `key` (its rows' keys begin with it: the place's `get` and `set`
// hand a key's rest to this card's), `sec` and `title` (the card's own id and name there), `on` ("sheet" or "table": the word its
// sentences use), `follows` (true: the place does not say when the cell in hand changes, so the card looks as it is painted) and
// `type(text)` (a formula begun in the place's own formula field, for the list Every function).
PORTAL.fcard = function (H) {
  "use strict";
  // a card and a part's choice as tiles (step PV1; asked where the host says `form`): [its short word, its drawing or a sign]. One without a line here says its own name under the sign of a formula
  var CARD = { find: ["Look up\u2060", ["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z", "M15.5 15.5L20 20"]], sumif: ["Add up where", ["M17 5H7l6 7-6 7h10"]], countif: ["Count where", ["M9 4L7 20", "M17 4l-2 16", "M4 9h16", "M4 15h16"]], avgif: ["Average where", ["M4 12h16", "M8 6v3", "M16 15v3"]], maxif: ["Largest where", ["M12 20V7", "M7 12l5-5 5 5", "M5 4h14"]], minif: ["Smallest where", ["M12 4v13", "M7 12l5 5 5-5", "M5 20h14"]],
    share: ["Share", ["M12 4a8 8 0 1 0 8 8h-8z", "M15 4.6A8 8 0 0 1 19.4 9H15z"]], grow: ["Growth", ["M4 17l5-5 4 3 7-8", "M15 7h5v5"]], run: ["Running total", ["M5 20v-4", "M10 20v-7", "M15 20V9", "M20 20V5"]], rank: ["Rank", ["M4 20v-6h5v6", "M9 20V8h6v12", "M15 20v-4h5v4"]],
    sum: ["Add up", ["M17 5H7l6 7-6 7h10"]], avg: ["Average", ["M4 12h16", "M8 6v3", "M16 15v3"]], count: ["Count", ["M9 4L7 20", "M17 4l-2 16", "M4 9h16", "M4 15h16"]], min: ["Smallest", ["M12 4v13", "M7 12l5 5 5-5", "M5 20h14"]], max: ["Largest", ["M12 20V7", "M7 12l5-5 5 5", "M5 4h14"]], round: ["Round", "1.0"],
    if: ["If \u2026 then", ["M6 4v6a4 4 0 0 0 4 4h8", "M14 10l4 4-4 4", "M6 14v6"]], join: ["Join words", ["M4 8h6v8H4z", "M14 8h6v8h-6z", "M10 12h4"]], part: ["A part", ["M4 7h16v10H4z", "M10 7v10"]], today: ["Today", ["M5 6h14v14H5z", "M5 10h14", "M9 3v4", "M15 3v4", "M12 14.5h.01"]],
    days: ["Days between", ["M4 6v12", "M20 6v12", "M8 12h8", "M10 10l-2 2 2 2", "M14 10l2 2-2 2"]], work: ["Working days", ["M5 6h14v14H5z", "M5 10h14", "M9 3v4", "M15 3v4", "M9 15l2 2 4-4"]], month: ["Month of", ["M5 6h14v14H5z", "M5 10h14", "M9 3v4", "M15 3v4"]], math: ["Multiply", ["M7 7l10 10", "M17 7L7 17"]], look: ["Another cell", ["M4 5h16v14H4z", "M4 12h16", "M12 5v14"]] }, FX = ["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4", "M8 11h7"];
  var PICK = { ">": ["More than", ">"], "<": ["Less than", "<"], "=": ["Equal to", "="], ">=": ["At least", "\u2265"], "<=": ["At most", "\u2264"], "<>": ["Is not", "\u2260"], " ": ["Space", "\u2423"], "": ["Nothing", "AB"], ", ": ["Comma", ","], " - ": ["Hyphen", "\u2013"], "0": ["No decimal", "0"], "1": ["1 decimal", "0.0"], "2": ["2 decimals", "0.00"], LEFT: ["Start", ["M4 5v14", "M8 12h12", "M12 8l-4 4 4 4"]], RIGHT: ["End", ["M20 5v14", "M4 12h12", "M12 8l4 4-4 4"]] };
  function sign(x) { return typeof x === "string" ? function () { return h("span", { cls: "pn-gl", translate: "no", text: x }); } : x; }
  var FC = { card: "", vals: [], wait: -1, from: false, own: false, list: false, key: null, menu: null, q: "", prev: null, job: null, every: false, row: 0, know: null }, P = H.id, K = H.key + ".", LOW = null, LIST = PORTAL.formula.cards.filter(function (c) { return !c.room || H.room; });
  var W = H.on === "table"
    ? { cells: "Click or drag in the table\u2026", cell: "Click a cell in the table\u2026", own: "This cell holds a formula typed by hand. Change it in the card Formula, or pick what the cell should show instead." }
    : { cells: "Click or drag in the sheet\u2026", cell: "Click a cell in the sheet\u2026", own: "This cell holds a formula typed by hand. Change it in the bar over the sheet, or pick what the cell should show instead." };
  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "text") e.textContent = attrs[k]; else if (k === "cls") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function fcCard() { return PORTAL.formula.cards.filter(function (c) { return c.k === FC.card; })[0] || null; }
  function fcText() { return FC.card ? PORTAL.formula.write({ k: FC.card, vals: FC.vals }) : ""; }
  // the cell in hand as the card last read it (a place that `follows`): another cell in hand, or other words in it, is read afresh
  function fcKey() { var cur = H.follows ? H.cur() : null; return cur ? cur.r + "," + cur.c + "," + cur.text : null; }
  function fcSync() { if (H.follows && fcKey() !== FC.key) fcLoad(); }
  // the cell in hand read into the card: a formula a card writes opens it filled in, any other is the reader's own
  function fcLoad() {
    var cur = H.cur(); if (!cur) return; fsShut(); FC.every = false; if (FC.wait >= 0) { FC.wait = -1; H.ask(null); }
    var t = cur.text, p = PORTAL.formula.parts(t); if (p && !LIST.some(function (c) { return c.k === p.k; })) p = null; FC.row = rowNow(); FC.card = p ? p.k : ""; FC.vals = p ? p.vals : []; FC.from = FC.said = !!p; FC.own = !p && /^=./.test(t); FC.key = fcKey();
  }
  function rowNow() { var A = H.room && fsAt(); return A ? A.r : 0; }
  // another cell in hand while a formula waits to be put (step FV1): it goes with the reader, its parts of this row read the new one; a cell that holds a formula opens as itself
  function fcMoved() {
    var cur = H.cur(), c = fcCard(), F = PORTAL.formula, r; if (!cur || !c || FC.from || /^=./.test(cur.text)) { fcLoad(); return; }
    r = rowNow(); FC.vals = FC.vals.map(function (v, i) { return typeof v === "string" && v && c.parts[i].k !== "pick" ? F.shift("=" + v, r - FC.row, 0).slice(1) : v; }); FC.row = r;
  }
  // the cells a part names; a whole column (step WC1) the rows of the table under its heading, or to the table's end where no heading is known
  function fcBox(v) {
    var F = PORTAL.formula, s = H.sheet && H.sheet(), X = PORTAL.cells, b = F.box(v, s ? X.rows(s) : 0, s ? X.cols(s) : 0), A = b && F.isAll(v) ? fsAt() : null, y = A && F.heading(v, A.T, A.r);
    return y && y.all ? { r0: A.T[y.tab].a, r1: A.T[y.tab].b, c0: y.c, c1: y.c } : b;
  }
  function fcRefs(t) { var s = H.sheet && H.sheet(), X = PORTAL.cells; return PORTAL.formula.refs(t, s ? X.rows(s) : 0, s ? X.cols(s) : 0); }      // a whole column's frame ends with the table
  function fcShow() { FC.key = fcKey(); var t = fcText(); H.paint(t ? fcRefs(t) : null); }
  function fcSame(t, cur) { return PORTAL.formula.home(cur.text) === t; }
  // how the answer is written where its cell has no format of its own: the card's own form (a share: a per cent), else that of the cells it reads (money stays money, step FV2)
  function form(t) { var s = H.sheet && H.sheet(), X = PORTAL.cells; return fcCard().nf || (s ? PORTAL.formula.form(t, function (r, c) { return r < X.rows(s) && c < X.cols(s) ? X.cell(s, r, c).nf : null; }) : null); }
  function fcPut() { var V = fnV(), t = V ? V.shut : fcText(), cur = H.cur(); if (!t || !cur || fcSame(t, cur)) return; H.put(t, V ? null : form(t)); if (V) fcLoad(); FC.from = true; FC.key = fcKey(); }
  // a change of a part: a formula that stands in its cell already is changed at once (one step of Undo), a new one waits for its button
  function fcSet() { if (FC.from) fcPut(); fcShow(); }
  // a part waits for a click or a drag in the table (again: it waits no longer); answered, the next part still empty is asked
  function fcWait(i) {
    var F = PORTAL.formula, c = fcCard(), q = c && c.parts[i];
    if (!q || (FC.wait === i && (FC.menu || !fsHas(c, i)))) { fsShut(); FC.wait = -1; H.ask(null); fcShow(); return; }
    FC.wait = i;
    if (fsWhole(c)) { H.ask(q.k === "pick" ? null : function (b) { var v = fsBox(q, b); if (v !== null) fsSet(i, v); }); fcShow(); fsList(i); return; }
    H.ask(function (b) { FC.vals[i] = q.k === "cells" ? F.nameOf(b) : F.addr(b.r0, b.c0); fsShut(); FC.wait = -1; H.ask(null); fcNext(); });
    fcShow(); if (fsHas(c, i)) fsList(i);
  }
  function fcNext() {
    var ps = fcCard().parts, i = 0; while (i < ps.length && !(fcAsks(ps[i]) && !FC.vals[i] && PORTAL.formula.asked(ps[i], FC.vals))) i++;
    if (i < ps.length) fcWait(i); else fcSet();
  }
  function fcAsks(q) { return q.k !== "pick" && q.k !== "num"; }
  function fcChoose(k) { FC.row = rowNow(); FC.card = k; FC.from = FC.said = false; FC.own = false; FC.vals = fcCard().parts.map(function (q) { return q.on ? null : q.k === "else" ? PORTAL.formula.lit(say(q.list[0])) : q.k === "pick" ? q.list[0][0] : q.k === "num" ? 3 : ""; }); fcNext(); }
  // what the formula in hand would show in its cell, worked out by the one engine on the table as it would stand
  function fcPrev() {
    var V = fnV(), t = V ? (V.short ? "" : PORTAL.formula.home(V.shut)) : fcText(); if (!t) return null;
    var x = H.would(t, V || !H.room ? null : form(t));
    return x ? { t: String(x.t), why: x.e ? PORTAL.formula.why(x.e) : "", e: x.e || "", box: x.box || null, rows: x.rows || null } : null;
  }
  // (step FN2) what the cell in hand has to do with an answer that fills several cells (PORTAL.cells.answer): a cell another one's formula fills says whose it is and leads there, and nothing else of the card
  // stands; an answer that cannot lie is helped by one press; a formula kept from before is worked out anew. Every way is one act of the place (`act`), one step of Undo
  function flNow() { var c = H.cur(), s = c && H.act && H.sheet && H.sheet(); return s ? PORTAL.cells.answer(s, c.r, c.c) : null; }
  function flBy() { var x = flNow(); return !!x && !!x.by; }
  function flAt(p) { return PORTAL.formula.addr(p[0], p[1]); }
  function flSaid(x) {
    if (!x) return ""; if (x.by) return "This cell belongs to the answer of " + flAt(x.by) + ". Change the formula there."; if (x.old) return PORTAL.formula.why({ e: "#VALUE!", q: ["before"] });
    return x.box ? "It fills " + flAt([x.box.r0, x.box.c0]) + " to " + flAt([x.box.r1, x.box.c1]) + "." : "";
  }
  function flShown() { return flBy() || !any() || held(); }      // a formula in hand that is another one than the cell's has the card for itself
  // what helps, as the words of a button, and what more its hover says
  function flWay(k, x) {
    if (!x || !flShown()) return null; if (k === "go") return x.by || x.go ? ["Go to " + flAt(x.by || x.go), ""] : null; if (k === "room") return x.room ? ["Add them", ""] : null; if (k === "anew") return x.old ? ["Work it out anew", ""] : null;
    return x.free && x.free.n ? ["Empty what is in the way", x.free.n === 1 ? "1 cell is emptied" : x.free.n + " cells are emptied"] : null;
  }
  function flDo(k) {
    var x = flNow(), c = H.cur(), to = x && (x.by || x.go); if (!x || !c) return; if (k === "go") { if (to) H.go(to[0], to[1]); return; }
    H.act(k === "free" ? { k: "clear", box: x.free.box, what: "words" } : k === "room" ? { k: "room" } : { k: "anew", box: { r0: c.r, r1: c.r, c0: c.c, c1: c.c } });
  }
  var WAYS = ["go", "free", "room", "anew"];
  function flRow(rows) {      // what a cell has to do with an answer, right under the sentence
    rows.push({ ctl: "custom", wide: true, key: K + "fills", when: function () { var x = flNow(); return !!x && !x.by && !!flSaid(x) && flShown(); }, make: function (ctx, paint) {
      var p = h("p", { cls: "ds-f-fl", id: P + "-fills", role: "status" }); paint(function () { var t = flSaid(flNow()); if (p._t !== t) { p._t = t; p.textContent = t; } }); return p;
    } });
  }
  function flWaysRow(rows) {      // what helps, right under what is wrong
    rows.push({ ctl: "custom", wide: true, key: K + "ways", when: function () { var x = flNow(); return WAYS.some(function (k) { return !!flWay(k, x); }); }, make: function (ctx, paint) {
      var B = WAYS.map(function (k) { var b = h("button", { type: "button", cls: "tb", id: P + "-way-" + k }); b.addEventListener("click", function () { flDo(k); }); return b; }), d = h("div", { cls: "ds-f-go3 ds-f-ways" }, B);
      paint(function () { var x = flNow(); WAYS.forEach(function (k, i) { var o = flWay(k, x), b = B[i]; b.hidden = !o; if (o && b._t !== o[0]) { b._t = o[0]; b.textContent = o[0]; } b.title = o ? o[1] : ""; }); }); return d;
    } });
  }
  // a part's words on its button: the cells with their first values ("B2:B9 · 12, 15, 9…"), a value as it reads
  function fcWords(q, i) {
    var v = FC.vals[i], F = PORTAL.formula; if (FC.wait === i) return q.k === "cells" ? W.cells : W.cell;
    if (!v) return "Choose\u2026";
    var b = (F.isAll(v) ? {} : F.refs("=" + v)[0] || {}).box, out = [], n = 0; if (!b || H.shows(b.r1, b.c1) == null) return F.shown(v);
    for (var r = b.r0; r <= b.r1; r++) for (var c = b.c0; c <= b.c1; c++) { n++; if (out.length < 3) out.push(H.shows(r, c)); }
    return v + " \u00b7 " + out.join(", ") + (n > 3 ? "\u2026" : "");
  }
  // ---- a sentence with headings (step FS1)
  function say(t) { return H.say ? H.say(t) : t; }
  function big(n) { return n.toLocaleString("en-US"); }
  function own(t) { return h("span", { translate: "no", text: t }); }
  function fsWhole(c) { return !!H.sheet && !!c && (!!H.room || c.parts.some(function (q) { return /^(col|mine|run)$/.test(q.k); })); }      // a card that is its sentence alone: every part a chip with its list
  function fsHas(c, i) { var q = c.parts[i]; return !!H.sheet && (fsWhole(c) || (!!q.row && fcAsks(q))); }
  // where the formula in hand stands: the sheet, its tables, the table whose rows the cell in hand is one of (else the one it stands beside), and the row
  // its sentence is said of (`r`): the cell's own; from a heading or beside no row, the first under the headings
  function fsAt() {
    var cur = H.cur(); if (!cur || !H.sheet) return null; var s = H.sheet(), T = PORTAL.cells.tables(s, !!H.head), O2;
    var far = function (t) { return cur.c < t.c0 ? 100000 + t.c0 - cur.c : Math.max(0, cur.c - t.c1 - 1); }, near = function (l) { return l.slice().sort(function (a, b) { return far(a) - far(b); })[0] || null; };
    var on = near(T.filter(function (t) { return cur.r >= t.a && cur.r <= t.b; })), up = near(T.filter(function (t) { return t.r === cur.r; })), t = on || up || near(T), F = PORTAL.formula;
    // a formula that stands there already says itself whose row it reads
    F.refs(cur.text).some(function (x) { var b = x.box, o = b.r0 === cur.r && b.r1 === cur.r && b.c0 === b.c1 && T.filter(function (y) { return cur.r >= y.a && cur.r <= y.b && b.c0 >= y.c0 && b.c0 <= y.c1; })[0]; if (o) t = on = o; return !!o; });
    O2 = F.others(s.own, t && t.heads); if (O2.length) T = T.concat(O2);      // the other data sources after this sheet's own tables (step FS2)
    return { s: s, T: T, own: t, rows: !!on, r: on || !t || /^=./.test(cur.text) ? cur.r : t.a, c: cur.c, at: cur };
  }
  function fsName(t, c) { return (t.heads && t.heads[c - t.c0]) || say("Column") + " " + PORTAL.formula.colAZ(c); }
  function fsHeadName(t, c) { return fsName(t, c) + (t.far ? " \u00b7 " + t.name : ""); }
  function fsHead(A, i) { var v = FC.vals[i]; return v && A ? PORTAL.formula.heading(v, A.T, A.r) : null; }
  // whether a heading holds figures: a source's own kind; in the sheet, the first twenty cells that hold anything
  function fsFig(t, c) {
    if (t.far) return t.figs[c - t.c0]; var n = 0, r, x; for (r = t.a; r <= t.b && n < 20; r++) { x = H.shows(r, c); if (!x) continue; if (!PORTAL.cells.rules.tnum(x)) return false; n++; } return n > 0;
  }
  function fsLike(t) { return PORTAL.sources.header(t); }
  // a click or a drag in the table as a part takes it: for a column a cell names its whole column, for this row's a cell of its own row's table the heading
  // it stands under; a cell of another table stays that very cell
  function fsBox(q, b) {
    var F = PORTAL.formula, A = fsAt(), one = b.r0 === b.r1 && b.c0 === b.c1, a = F.addr(b.r0, b.c0), z = F.addr(b.r1, b.c1), inT = A.T.filter(function (t) { return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && b.r0 >= t.r && b.r0 <= t.b; })[0];
    // a letter pressed where the part asks for this row's cell, or for a column from its first row down to this one, means that column as a cell of it pressed says it; a row's
    // number cannot stand there: the part stays open and the card's note says what to press (point F388, decision 10024; the rule: PORTAL.formula `letter`)
    if (b.all) { var T1 = A.T.filter(function (t) { return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && A.r >= t.r && A.r <= t.b; })[0] || A.own, v = F.letter(q.k, b.all, b.c0, A.r, T1 ? T1.a : Math.min(1, A.r)); if (v !== undefined) return v; }
    if (b.all) return q.k === "col" ? F.fixed(F.nameOf(b)) : F.nameOf(b);      // a letter or a number pressed: the whole column or row (step WC1)
    if (q.k === "col") return one && inT ? F.column(inT, b.c0, "col") : F.fixed(a + ":" + z);
    if (q.k === "cells") return one && inT ? F.column(inT, b.c0, "col") : one ? a : a + ":" + z;      // (step FV1) a heading's figures, or the very cells dragged over
    if (q.k === "cell") return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : a;
    if (q.k === "run") return F.column({ a: !one || !inT ? b.r0 : inT.a, b: 0 }, b.c0, "run", A.r);
    return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : F.fixed(a);
  }
  function fsSet(i, term) {
    var c = fcCard(); if (c.parts[i].k === "num") { term = Math.floor(+term); if (!(term >= 1 && term <= 999)) return; } FC.vals[i] = term; fsShut(); FC.wait = -1; H.ask(null);
    c.parts.forEach(function (q, j) { if (!q.on) return; if (!PORTAL.formula.asked(q, FC.vals)) FC.vals[j] = null; else if (FC.vals[j] == null) FC.vals[j] = q.k === "pick" ? q.list[0][0] : ""; });
    fsGive(i); fcNext(); var b = FC.wait < 0 && fsChipOf(i); if (b) b.focus({ preventScroll: true });
  }
  // what follows from part i as it was just answered: the same heading where another part takes it first, the heading a look-up finds by (the one rule
  // headings are compared by), and what no longer goes with it asked again
  function fsGive(i) {
    var F = PORTAL.formula, c = fcCard(), v = FC.vals, A = fsAt(), x = fsHead(A, i), best = null, O = A && A.own; if (c.parts[i].k === "else") FC.said = true; if (!x) return; var T = A.T[x.tab];
    c.parts.forEach(function (q, j) {
      if (q.from === i && !x.part) v[j] = F.column(T, x.c, q.k, A.r);
      if (q.of !== i || !v[j]) return; var y = fsHead(A, j);
      if (q.k === "col" && y && y.tab !== x.tab) { v[j] = ""; c.parts.forEach(function (p, k) { if (p.of === j && /^"/.test(v[k])) v[k] = ""; }); }
      if (q.k === "val" && c.parts[i].k === "col" && /^"/.test(v[j])) v[j] = "";      // words of the column before
    });
    // a row not found: where a figure is brought an empty cell is proposed, so the column stays figures; else the words; what the reader says stays
    if (c.k === "find" && !i && !FC.said) v[3] = fsFig(T, x.c) ? '""' : F.lit(say(c.parts[3].list[0]));
    if (c.k !== "find" || !O || i > 1) return;
    var from = i ? [x.c] : T.heads ? T.heads.map(function (t, k) { return T.c0 + k; }).filter(function (k) { return k !== x.c; }).sort(function (a, b) { return Math.abs(a - x.c) - Math.abs(b - x.c); }) : [];
    if (!v[i ? 2 : 1]) from.forEach(function (a) { if (!best && O.heads) O.heads.forEach(function (t, k) { var b = O.c0 + k; if (!best && b !== A.c && fsLike(t) && fsLike(t) === fsLike(fsName(T, a)) && !(O === T && a === b)) best = [a, b]; }); });
    if (best) { v[1] = F.column(T, best[0], "col"); v[2] = F.column(O, best[1], "mine", A.r); }
  }
  // the lines a part's list offers: [{ v: the part's value, t: its words, own: the reader's, mine: said as this row's, s: its note } | { head }]
  function fsLines(i) {
    var F = PORTAL.formula, c = fcCard(), q = c.parts[i], A = fsAt(), l = [], O = A && A.own, of = q.of == null ? null : fsHead(A, q.of), op = c.parts[i - 1], k;
    var mine = function (only) { if (O) for (k = O.c0; k <= O.c1; k++) if ((only == null || k === only) && (k !== A.c || (O.heads && O.heads[k - O.c0]))) l.push({ v: F.column(O, k, "mine", A.r), t: fsName(O, k), own: 1, mine: 1, s: F.colAZ(k) }); };
    if (q.k === "pick") return q.list.map(function (o) { return { v: o[0], t: o[1] }; });
    if (q.k === "num") return [1, 2, 3, 4, 5, 6, 8, 10].map(function (n) { return { v: n, t: String(n), own: 1 }; });
    if (q.k === "else") return [{ v: F.lit(say(q.list[0])), t: q.list[0] }, { v: '""', t: "an empty cell" }];
    if (/^(col|run|cells)$/.test(q.k)) {
      var rest = false;
      A.T.slice().sort(function (a, b) { return (a.far ? a.near ? 1 : 2 : 0) - (b.far ? b.near ? 1 : 2 : 0); }).forEach(function (t) {
        var n = A.T.indexOf(t); if ((of && of.tab !== n) || (q.k === "run" && t !== O)) return;
        if (t.far) {      // another data source: offered at once where a heading is the same, else behind "Every data source"
          var off = !t.near && !of && !FC.every; if (off && !rest) { rest = true; l.push({ every: 1 }); }
          if (t.loop) { l.push({ loop: 1, t: t.name, own: 1, off: off }); return; } if (!of) l.push({ head: t.name, own: 1, off: off });
          for (k = 0; k <= t.c1; k++) l.push({ v: F.column(t, k, "col"), t: t.heads[k], own: 1, src: of ? "" : t.name, off: off }); return;
        }
        if (A.T.length > 1 && !of && q.k === "col") l.push({ head: t === O ? "This table" : "Another list, at " + F.addr(Math.max(0, t.r), t.c0) });
        for (k = t.c0; k <= t.c1; k++) l.push({ v: F.column(t, k, q.k === "cells" ? "col" : q.k, A.r), t: fsName(t, k), own: 1, s: F.colAZ(k) });
      }); return l;
    }
    if (of && q.k === "val" && op.k === "pick" && /^(=|<>)$/.test(FC.vals[i - 1])) {
      var t = A.T[of.tab]; if (t === O) mine(of.c); else if (O && O.heads) O.heads.forEach(function (x, n) { if (fsLike(x) && fsLike(x) === fsLike(fsName(t, of.c))) mine(O.c0 + n); });
      (t.far ? F.farListed(t.far, t.keys[of.c]) : PORTAL.cells.listed(A.s, of.c, t.a, t.b)).forEach(function (x) { l.push(x[0] === "" ? { v: '""', t: "an empty cell", s: big(x[1]) } : { v: F.lit(x[0]), t: x[0], own: 1, s: big(x[1]) }); });
    } else mine();
    return l;
  }
  // the list of a part, on the app's one menu (PORTAL.menu): a field over it finds in a long list and takes what is typed (a figure, a date, words, a cell)
  var FEW = 200;
  function fsChipOf(i) { return document.querySelector("#" + P + "-say [data-i='" + i + "']"); }
  function fsShut() { var m = FC.menu; FC.menu = null; if (m) m.shut(); }
  function fsWords(x) { var e = h("span"); if (x.mine) { e.appendChild(h("span", { text: "this row\u2019s" })); e.appendChild(document.createTextNode(" ")); } e.appendChild(h("span", { text: x.t, translate: x.own ? "no" : null })); return e; }
  function fsList(i) {
    var c = fcCard(), q = c.parts[i], L = fsLines(i), types = q.k !== "pick", F = PORTAL.formula, box = h("div", { cls: "ds-f-ls" }), hint = q.k === "num" ? "Or type how many" : /^(col|run|cells)$/.test(q.k) ? "Find, or click a cell" : q.k === "else" ? "Or words of your own" : "Find, type or click a cell";
    var inp = types ? h("input", { type: "search", id: P + "-find-in", placeholder: say(hint), "aria-label": say(q.name), autocomplete: "off", spellcheck: "false" }) : null;
    function fill() {
      var t = inp ? inp.value.trim() : "", s = fsFold(t), n = 0, more = false, cells = F.box(F.term(t)); box.textContent = "";
      L.forEach(function (x) {
        if (x.every) { if (!s) box.appendChild(PORTAL.menu.row({ id: P + "-every", t: "Every data source", key: true, stay: true, ic: ["M6 9l6 6 6-6"], fn: function () { FC.every = true; L = fsLines(i); fill(); } })); return; }
        if (x.off && !s) return;
        if (x.head) { if (!s) box.appendChild(PORTAL.menu.row({ head: x.head, own: x.own })); return; }
        if (s && fsFold(x.t + " " + (x.src || "")).indexOf(s) < 0) return; if (x.loop) { box.appendChild(PORTAL.menu.row({ t: own(x.t), s: "It reads this data source", dim: true, title: "It reads this data source already, so this one cannot read it back.", stay: true, fn: function () {} })); n++; return; } if (++n > FEW) { more = true; return; }
        box.appendChild(PORTAL.menu.row({ t: fsWords(x), s: x.src ? (s ? x.src : "") : x.s, key: true, role: "menuitemradio", on: FC.vals[i] === x.v, at: { "data-v": x.v }, fn: function () { fsSet(i, x.v); } }));
      });
      if (t && (cells || F.isFar(F.term(t)) || !/^(col|run)$/.test(q.k)) && !(q.k === "num" && !/^\d+$/.test(t)) && !(q.k === "cells" && !cells)) box.appendChild(PORTAL.menu.row({ id: P + "-use", t: h("span", {}, [h("span", { text: "Use" }), document.createTextNode(" "), h("b", { translate: "no", text: t })]), fn: function () { fsSet(i, q.k === "col" ? F.fixed(F.term(t)) : q.k === "else" ? F.lit(t) : q.k === "num" ? +t : F.term(t)); } }));
      else if (!n) box.appendChild(h("div", { cls: "muted ds-f-none", text: s ? "No match." : "Type a figure, a date or words." }));
      if (more) box.appendChild(h("div", { cls: "muted ds-f-none", text: "Showing the first 200. Type to narrow." }));
    }
    fill(); if (inp) inp.addEventListener("input", fill);
    var chip = fsChipOf(i), touch = window.matchMedia && window.matchMedia("(pointer:coarse)").matches, m; if (!chip) return;
    m = PORTAL.menu.open({ by: chip, at: function () { return fsChipOf(i); }, box: PORTAL.menu.box({ cls: "ds-f-mn", id: P + "-mn", label: q.name }, inp ? [inp, box] : [box]), focus: inp && !touch ? "field" : "", back: function () { return fsChipOf(i); }, shut: function () { if (FC.menu === m) FC.menu = null; } });
    FC.menu = m;
  }
  // a chip's words: the heading it stands for, this row's value under one, words, a figure, or what is still asked
  function fsChip(e, i, x) {
    var q = fcCard().parts[i], v = FC.vals[i], A = fsAt(), y = fsHead(A, i), t = y && A.T[y.tab]; if (fsHas(fcCard(), i)) e.className += " ds-f-dn";
    if (!v && q.k !== "pick" && FC.wait !== i) e.className += " ds-f-ask";
    if (!v && q.k !== "pick") { e.appendChild(h("span", { text: q.k === "val" ? "a value\u2026" : "a heading\u2026" })); return true; }
    var W = PORTAL.formula.words(q, v, x, y, y && fsHeadName(t, y.c)); if (!W) return false;
    var all = h("span"); W.forEach(function (w, k) { if (k) all.appendChild(document.createTextNode(" ")); all.appendChild(w[1] ? own(w[0]) : h("span", { text: w[0] })); }); e.appendChild(all);
    if (y && (y.mine || q.k !== "cell") && y.part && !(y.part[0] === t.a + 1 && PORTAL.cells.letters(A.s, y.c, y.part[1], t.b) === 0)) { e.appendChild(document.createTextNode(" ")); e.appendChild(h("small", { text: "rows " + y.part[0] + " to " + y.part[1] })); }
    return true;
  }
  // what the formula in hand would give: the first three rows under the headings, and what stands in its way; kept while the sheet, the cell and the
  // formula are the same. A formula that says the same on every row has one result, said as before
  function fsPrev() {
    var V = fnV(), c = V ? { k: "", parts: [] } : fcCard(), A = c && !(V && V.short) && (H.sheet && V || fsWhole(c) || c.k === "if") ? fsAt() : null, F = PORTAL.formula, X = PORTAL.cells, t = A && (V ? F.home(V.shut) : fcText()), T = A && A.own, k; if (!t) return null;
    k = [t, A.at.r, A.c].join(); var fs = V ? [] : FC.vals.map(F.farAt); if (FC.prev && FC.prev.s === A.s && FC.prev.k === k && FC.prev.fs.every(function (x, i) { return x === fs[i]; })) return FC.prev;
    var o = FC.prev = { s: A.s, k: k, fs: fs, away: fs.filter(function (x) { return typeof x === "string"; })[0] || "", A: A, rows: [], fills: false, same: F.shift(t, 1, 0) === t || c.parts.some(function (q) { return q.k === "cells"; }), whole: "", cell: "", over: false }, at0 = T ? fsFirst(A) : 0, from = T ? F.shift(V ? t : F.write({ k: c.k, vals: FC.vals.map(function (v, i) { return c.parts[i].k === "col" && v ? F.fixed(v) : v; }) }), at0 - A.r, 0) : t, R = F.refs(t).map(function (x) { return x.box; }), r, key = c.k === "find" ? fsHead(A, 2) : null, by;
    var SELF = "This formula reads the column it would stand in. Choose a cell in an empty column first.";
    o.text = from; o.r0 = at0; if (F.wide(t)) { r = X.trial(A.s, t, A.at.r, A.c); r = r.box || (r.no && r.no.size); if (r && r[0] > 1) o.same = o.fills = true; }      // (step FN2) one that fills rows by itself is put once, never in every row
    if (R.some(function (b) { return A.c >= b.c0 && A.c <= b.c1 && A.at.r >= b.r0 && A.at.r <= b.r1; })) o.cell = SELF;
    else if (T && A.at.r === T.r) o.cell = H.room ? "This is the row of the headings: fill the whole column, or press a cell under it." : "This is the row of the headings: The whole column puts it in every row under it.";
    else if (!A.rows && !o.same && A.r !== A.at.r) o.cell = "This cell stands beside no row under the headings.";
    if (T && R.some(function (b) { return A.c >= b.c0 && A.c <= b.c1 && T.a <= b.r1 && T.b >= b.r0; })) o.whole = SELF;
    if (!T) return o; if (!o.whole) { o.over = !/^=/.test(X.raw(A.s, T.a, A.c)) && X.letters(A.s, A.c, T.a, T.b) > 0; }
    if (o.same || o.whole || o.away) return o; if ((r = fsRises(A, t, at0))) { o.whole = r; return o; }
    by = key && key.mine ? key.c : T.c0 === A.c ? Math.min(T.c1, T.c0 + 1) : T.c0;
    for (r = at0; r >= 0 && r <= T.b && o.rows.length < 3; r = fsNext(A, r + 1)) { var x = X.trial(A.s, F.shift(from, r - at0, 0), r, A.c, X.cell(A.s, r, A.c).nf || (V ? null : form(from))); o.rows.push({ r: r, name: String(X.shows(A.s, r, by)), t: String(x.t), e: x.v && x.v.e ? x.v : "" }); }      // `e` the mistake itself, so its own reason is said here as on the hover (point F105)
    if (key && key.mine && fs[1]) o.look = [{ c: key.c, r0: T.a, r1: T.b }, { far: { s: A.T[fsHead(A, 1).tab].far, c: A.T[fsHead(A, 1).tab].keys[fsHead(A, 1).c] }, n: fs[1].vals.length }];
    else if (key && key.mine && fcBox(FC.vals[1])) o.look = [{ c: key.c, r0: T.a, r1: T.b }, fcBox(FC.vals[1])];
    return o;
  }
  // (step R-Form-2, F451) the rows The whole column writes: every row of the table; on a data source's sheet the ones a filter lets through, as every act there, but of a column that holds one formula for all its rows
  function fsRuns(A) { var X = PORTAL.cells; return H.room && X.runs && !(X.takes && X.takes(A.s, A.c)) ? X.runs(A.s) : null; }
  function fsNext(A, r) { var K = fsRuns(A); return K ? K.next(r) : r; }
  function fsFirst(A) { var r = fsNext(A, A.own.a); return r < 0 || r > A.own.b ? A.own.a : r; }
  // why the formula in hand, said of row A.r, cannot be written into the rows of its table from `r0` on (PORTAL.formula.rise); "" where it can. Asked once a formula, a cell and a sheet (`fsPrev`)
  function fsRises(A, t, r0) {
    // (a heading the column has not is the one it will be given, `fsFill`)
    var F = PORTAL.formula, X = PORTAL.cells, T = A.own, bare = fsBare(A), title = bare ? fsTitle(A) : "", words = function (r, c) { return bare && r === T.r && c === A.c ? title : c < X.cols(A.s) ? X.shows(A.s, r, c) : ""; }, q = F.rise(t, A.r, r0, T.b, T.a, { own: A.s.own, words: words, next: function (r) { return fsNext(A, r); }, figure: function (w) { return !!X.rules.tnum(w) || F.day(w) || /^\s*(TRUE|FALSE)\s*$/i.test(w); }, ask: function (x, r, cells) { return X.trial(A.s, x, r, A.c, null, cells); } });
    return !q ? "" : (q.at || q.far ? "In row " + (q.r + 1) + " this formula would read " + (q.far || F.addr(q.at[0], q.at[1])) + ", over the first row of the data." : "In row " + (q.r + 1) + " this formula would name a cell over the sheet.") + " Hold that cell with $, or fill down from here.";
  }
  // how many rows a look-up finds, counted in runs so the page keeps its turn at any size
  function fsFound() {
    var o = fsPrev(), J; if (!o || !o.look || (!o.look[1].far && o.look[1].c0 !== o.look[1].c1)) return ""; J = FC.job;
    if (!J || J.of !== o) {
      J = FC.job = { of: o, w: PORTAL.cells.found(o.s, o.look[0], o.look[1].far ? o.look[1] : { c: o.look[1].c0, r0: o.look[1].r0, r1: o.look[1].r1 }), sum: null };
      if (J.w.more((o.look[1].far ? o.look[1].n : o.look[1].r1 - o.look[1].r0) < 20000 ? 20000 : 0)) J.sum = J.w.sum(); else (function run() { setTimeout(function () { if (FC.job !== J) return; if (!J.w.more(20000)) { run(); return; } J.sum = J.w.sum(); H.paint(fcRefs(fcText())); }, 0); })();
    }
    if (!J.sum) return "Counting\u2026"; var y = J.sum.yes, n = J.sum.no, rows = function (k) { return k === 1 ? "1 row" : big(k) + " rows"; };
    return !n ? "Found for every row." : !y ? "Found for no row." : "Found for " + rows(y) + ", not for " + big(n) + ".";
  }
  // the heading a filled column is given where it has none (left over from step FS1): what the sentence is about, in the reader's words, told apart from
  // a heading of the table that says the same; never the condition's heading, whose "ID" would make a file's reader take the figures for codes
  function fsTitle(A) {
    var k = FC.card, at = function (i) { var y = fsHead(A, i); return y ? fsName(A.T[y.tab], y.c) : ""; }, a = at(0), of = function (w) { return say(w) + " " + a; }, had = (A.own.heads || []).map(fsLike), t, n = 1;
    t = k === "find" ? a : k === "sumif" ? of("Total of") : k === "avgif" ? of("Average of") : k === "maxif" ? of("Largest of") : k === "minif" ? of("Smallest of") : k === "work" ? say("Working days") : k === "countif" ? say("Number of rows") : k === "share" ? of("Share of") : k === "grow" ? of("Growth of") : k === "run" ? of("Running total of") : k === "rank" ? of("Rank by") : k === "math" ? a + " " + told1(1) + " " + (at(2) || PORTAL.formula.shown(FC.vals[2])) : k === "join" ? a + ", " + at(2) : k === "round" ? of("Rounded") : k === "days" ? say("Days") : k === "month" ? say("Month") : k === "part" ? at(2) : k === "look" ? a : ""; t = String(t).trim() || say("Result");
    a = t; while (had.indexOf(fsLike(t)) >= 0) t = a + " " + (++n); return t;
  }
  function fsBare(A) { return A.own.r >= 0 && !String(PORTAL.cells.raw(A.s, A.own.r, A.c)).trim(); }      // whether the column has no heading yet: it is given one as it is filled
  function fsFill() {
    var o = fsPrev(), T = o && o.A.own, V = fnV(), K, n, away, bare, dark; if (!T || o.whole) return; K = fsRuns(o.A); n = K ? K.many(o.r0, T.b) : T.b - T.a + 1; away = K ? T.b - T.a + 1 - n : 0; dark = K ? 0 : (PORTAL.cells.values(o.A.s).hr || []).filter(function (r) { return r >= T.a && r <= T.b; }).length; bare = fsBare(o.A); H.fill({ r0: o.r0, r1: T.b, c0: o.A.c, c1: o.A.c }, o.text, V ? null : form(o.text), bare ? { r: T.r, t: fsTitle(o.A) } : null); fcLoad();
    if (PORTAL.said) PORTAL.said.say((n === 1 ? "1 row filled" : big(n) + " rows filled") + (away ? ". Left out by the filter: " + big(away) + "." : dark ? ". Hidden among them: " + big(dark) + "." : "")); fcShow();
  }
  function told1(i) { return fcCard().parts[i].list.filter(function (o) { return o[0] === FC.vals[i]; })[0][2]; }      // the short sign of a choice
  // the search over the cards: by what one wants or by a function's name, in the reader's language and in English
  function fsFold(t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
  function fsFinds(words) { var l = fsFold(FC.q).split(/\s+/), w = fsFold(words); return l.every(function (x) { return w.indexOf(x) >= 0; }); }
  function fsSearch() {
    return { ctl: "custom", wide: true, key: K + "find", when: function () { return bare(); }, make: function (ctx, paint) {
      var F = PORTAL.formula, i = h("input", { type: "search", cls: "pn-in ds-f-q", id: P + "-q", placeholder: say(H.room ? "Say it in your words: total, how many, find" : "What do you want? Or a function\u2019s name"), "aria-label": say("Find what the cell should show"), autocomplete: "off", spellcheck: "false" }), l = h("div", { cls: "ds-f-hits", id: P + "-hits" }), was = "";
      i.addEventListener("input", function () { FC.q = i.value; fcShow(); }); i.addEventListener("keydown", function (e) { if (!H.room || e.key !== "Escape" || i.value) e.stopPropagation(); var b = l.querySelector("button"); if (e.key === "Enter" && b) { e.preventDefault(); b.click(); } });
      paint(function () {
        if (i.value !== FC.q && document.activeElement !== i) i.value = FC.q; if (was === FC.q) return; was = FC.q; l.textContent = ""; if (!FC.q.trim()) return;
        var words = function (c) { return [c.name, say(c.name), c.say, say(c.say), c.find, F.about(c.k), c.k, H.room ? F.how.asks(c.k) : ""].join(" "); }, said = function (n) { return n + " " + F.about(n) + " " + say(F.about(n)) + " " + F.how.asks(n); }, got = H.room ? F.how.find(FC.q, function (x) { return x.k ? words(x) : said(x.n); }, F.how.groups.reduce(function (l, g) { return l.concat(g[2].map(function (k) { return LIST.filter(function (c) { return c.k === k; })[0]; })); }, []).concat(F.all.map(function (n) { return { n: n }; }))) : null;      // (step FV1) with the panel for itself the reader's own words, the best first
        (got ? got.filter(function (x) { return x.k; }) : LIST.filter(function (c) { return fsFinds(words(c)); })).forEach(function (c) { var b = h("button", { type: "button", cls: "pn-word", "data-k": c.k }, [h("span", { text: c.name })]); b.addEventListener("click", function () { fcChoose(c.k); }); l.appendChild(b); });
        // beside what people use most, the rarer functions a word finds too (step FN3) stand folded under it, so what is seen first does not grow; one whose very name was typed stands with the first
        var all = got ? got.filter(function (x) { return x.n; }).map(function (x) { return x.n; }) : F.all.filter(function (n) { return fsFinds(said(n)); }), rare = all.filter(function (n) { return F.after.indexOf(n) >= 0 && fsFold(n) !== fsFold(FC.q); }), first = all.filter(function (n) { return rare.indexOf(n) < 0; });
        if (!l.firstChild && !first.length) { first = rare; rare = []; } first.forEach(function (n) { l.appendChild(fnRow(n)); });
        if (rare.length) { var f = folded("and " + rare.length + " more", null, P + "-rare", rare); l.appendChild(f.t); l.appendChild(f.b); f.t.addEventListener("click", function () { f.open(f.b.hidden); }); }
        if (!l.firstChild) l.appendChild(h("small", { cls: "ds-cnote", text: H.room ? "Nothing by that word yet. Try \u201ctotal\u201d, \u201chow many\u201d or \u201cfind\u201d." : "Nothing by that name. Try \u201cadd up\u201d, \u201clook up\u201d or \u201cshare\u201d." }));
      });
      return h("div", { cls: "ds-f-find" }, [i, l]);
    } };
  }
  function fnRow(n) { var b = h("button", { type: "button", cls: "ds-f-fn", "data-fn": n }, [h("b", { translate: "no", text: n }), h("span", { text: PORTAL.formula.about(n) }), h("code", { translate: "no", text: PORTAL.formula.example(n) })]); b.addEventListener("click", function () { H.type("=" + n + "("); }); return b; }
  // the rows under a sentence: the first rows' results, what a look-up finds, what stands in the way, and the two buttons
  function fsRows(rows, any) {
    rows.push({ ctl: "custom", wide: true, key: K + "eg", when: function () { var o = any() && fsPrev(); return !!o && (!!o.rows.length || !!(o.whole || o.cell || o.over || o.away)); }, make: function (ctx, paint) {
      var l = h("div", { cls: "td-eg", id: P + "-eg" }), f = h("p", { cls: "ds-f-found", id: P + "-found", role: "status" }), w = h("small", { cls: "ds-cnote ds-f-warn", id: P + "-warn" }), was = null;
      paint(function () {
        var o = any() ? fsPrev() : null, t = o && !fnV() ? fsFound() : ""; f.textContent = t; f.hidden = !t; if (o === was) return; was = o; l.textContent = ""; w.textContent = ""; if (!o) return;
        if (o.rows.length) l.appendChild(h("small", { cls: "ds-cnote", text: o.rows.length === 1 ? "The first row" : "The first rows" }));
        o.rows.forEach(function (x) { var e = x.e ? PORTAL.formula.why(x.e) : ""; l.appendChild(h("div", { cls: "td-x", "data-r": String(x.r) }, [h("span", { cls: "td-pair" }, [h("small", { translate: "no", text: String(x.r + 1) }), h("span", { cls: "td-was", translate: "no", text: x.name }), h("span", { cls: "td-to", "aria-hidden": "true", text: "\u2192" }), x.t === "" ? h("em", { cls: "td-new", text: "an empty cell" }) : h("b", { cls: "td-new", translate: "no", text: x.t })]), e ? h("small", { text: e }) : null])); });
        w.textContent = (o.away && PORTAL.formula.whyAway(o.away)) || o.whole || o.cell || (o.over && !(H.room && (o.same || held())) ? (H.room ? "What stands in this column now is replaced when you fill it." : "What stands in this column now is replaced by The whole column.") : ""); w.hidden = !w.textContent;
      });
      return h("div", { cls: "td-will" }, [f, l, w]);
    } });
    rows.push({ ctl: "custom", wide: true, key: K + "put", when: any, make: function (ctx, paint) {
      var a = h("button", { type: "button", cls: "tb", id: P + "-put" }, [h("span")].concat(H.room ? [document.createTextNode(" "), h("span", { translate: "no" })] : [])), b = h("button", { type: "button", cls: "tb pz-go", id: P + "-col" }, [h("span", { text: H.room ? "Fill the whole column" : "The whole column" })]);
      var again = H.room ? h("button", { type: "button", cls: "tb ds-f-again", id: P + "-else-other" }, [h("span", { text: "Start again" })]) : null; if (again) again.addEventListener("click", fcHome);
      a.addEventListener("click", function () { fcPut(); fcShow(); }); b.addEventListener("click", fsFill);
      paint(function () {
        var V = fnV(), t = V ? (V.short ? "" : V.shut) : fcText(), cur = H.cur(), c = V ? null : fcCard(), two = !!H.fill && (V ? !!t && PORTAL.formula.shift(t, 1, 0) !== t : !!c && (fsWhole(c) || c.k === "if") && !(H.room && (!c.parts.length || c.parts[0].k === "cells"))), o = two || H.room ? fsPrev() : null, many = !!o && !o.same && !!o.A.own, w = H.room ? (many ? "Only in" : "Put it in") : two ? "This cell" : "Put it in the cell"; if (H.room) a.lastChild.textContent = cur ? PORTAL.formula.addr(cur.r, cur.c) : ""; if (a.firstChild.textContent !== w) a.firstChild.textContent = w;
        var F = PORTAL.formula, T = many && o.A.own, kept = !!T && !o.whole && [T.a, T.b].every(function (r) { return F.home(PORTAL.cells.raw(o.A.s, r, o.A.c)) === F.shift(o.text, r - T.a, 0); });      // the column holds it already
        if (o && o.fills) two = false; a.disabled = !t || !cur || fcSame(t, cur) || !!(o && (o.cell || o.away)); b.hidden = !two; a.hidden = two && !!H.column && H.column(); b.disabled = !o || !o.A.own || !!o.whole || !!o.away || (!!H.room && kept);
        var col = two && !!o && !o.whole && !o.over && o.rows.length > 0; if (H.room) { b.classList.toggle("pz-go", many && !o.whole && !o.over); a.classList.toggle("pz-go", !!t && !a.disabled && (!many || !!(o.whole || o.over))); b.style.order = many ? "-1" : ""; return; } b.classList.toggle("pz-go", col); a.classList.toggle("pz-go", two && !!o && !col && !o.cell);      // a column that holds something is never the button that stands out
      });
      return h("div", { cls: "ds-f-go" + (H.room ? " ds-f-go3" : "") }, [a, b, again]);
    } });
  }
  function bare() { return !FC.card && !fnV(); }
  function any() { return !bare(); }
  function fcHome() { fsShut(); if (H.drop) H.drop(); if (FC.wait >= 0) { FC.wait = -1; H.ask(null); } FC.card = ""; FC.q = ""; FC.vals = []; FC.from = false; FC.own = false; fcShow(); }
  function fcName() { var V = fnV(), c = V ? null : fcCard(); return V ? (V.I ? V.I.n : "Formula") : c ? c.name : ""; }
  function held() { var V = fnV(), t = V ? V.shut : fcText(), c = H.cur(); return !!t && !!c && fcSame(PORTAL.formula.home(t), c); }      // the cell in hand holds the very formula already: nothing of it is shown ahead, and nothing warned of

  // ---- the panel for formulas alone (step FV1), asked where the place gives the room. A formula typed in the bar, or one of the reader's own in the cell: the function round the caret, or the
  // one it begins with, its parts in plain words. `shut`: the text with its brackets closed; `short`: a part it needs is not there yet, so it has no answer
  function fnV() {
    if (!H.room) return null; var y = H.typed(), cur = H.cur(), F = PORTAL.formula, t = "", I, n, q;
    if (y && /^=./.test(y.text) && cur && y.text !== cur.text) t = y.text; else if (!FC.card && FC.own && cur) t = cur.text; if (!t) return null;
    I = F.how.inside(t, y ? y.caret : null); n = I ? I.open : 0; q = I ? I.quote : ""; if (I && (F.all.indexOf(I.n) < 0 || (!y && !I.whole))) I = null;
    return { text: t, typed: !!y, I: I, shut: (n && !q ? t.replace(/[,;\s]+$/, "") : t) + q + new Array(n + 1).join(")"), short: !!I && I.args.filter(function (a) { return a.t; }).length < F.how.parts(I.n).filter(function (q) { return !q.opt; }).length };
  }
  // the function as a line of parts: each a chip, its name until it is filled in; pressed, the caret stands in it in the bar, where a click in the sheet answers it as it does today
  function fnSay(p, V) {
    var F = PORTAL.formula, P1 = F.how.parts(V.I.n), n = Math.max(P1.length, V.I.args.length); p.appendChild(h("b", { cls: "ds-f-v", translate: "no", text: V.I.n }));
    for (var i = 0; i < n; i++) (function (i) {
      var q = F.how.part(V.I.n, i, n) || P1[P1.length - 1], a = V.I.args[i]; if (!q) return;
      var b = h("button", { type: "button", cls: "ds-f-chip" + (a && a.t ? "" : " ds-f-ask") + (V.typed && V.I.i === i ? " on" : ""), "data-i": String(i), title: q.takes }, [a && a.t ? own(a.t) : h("span", { text: q.name })]);
      b.addEventListener("click", function () {
        var t = V.text, l = V.I.args, e = l.length ? l[l.length - 1].b : t.length, k = i - l.length, sep = new Array(Math.max(0, k + (l.length ? 1 : 0)) + 1).join(",");
        if (a) H.type(t, a.a + (/^\s*/.exec(t.slice(a.a, a.b))[0].length), a.b); else H.type(t.slice(0, e) + sep + t.slice(e), e + sep.length, e + sep.length);
      });
      p.appendChild(document.createTextNode(" ")); p.appendChild(b);
    })(i);
  }
  // what is asked of the sheet about the formula in hand, each once while the sheet stays the same: a small formula tried by the one engine, never a second reader of the cells
  function know(t) { var s = H.sheet(), cur = H.cur(), k = t + "|" + cur.r + "," + cur.c; if (!FC.know || FC.know.s !== s) FC.know = { s: s, m: {} }; return FC.know.m[k] || (FC.know.m[k] = PORTAL.cells.trial(s, t, cur.r, cur.c)); }
  function numb(t) { var x = know(t).v; return typeof x === "number" ? x : null; }
  function conds() { var c = fcCard(), i = c && c.more ? c.more - 4 : -1; return i < 0 ? null : { i: i, v: FC.vals.slice(i, i + 8) }; }
  function condText(v) { return PORTAL.formula.write({ k: "countif", vals: v }); }
  // the rows a condition lets through and leaves out: the box of its column in this sheet, and what asks one row of it (the same condition on that row's own cells)
  function condRows() {
    var K1 = conds(), F = PORTAL.formula, t = K1 && condText(K1.v), b = t && fcBox(K1.v[0]); if (!b) return null;
    return { b: b, t: t, one: function (r) { return condText(K1.v.map(function (x, j) { var q = j % 4 ? null : fcBox(x); return q ? F.fixed(F.addr(q.r0 + r - b.r0, q.c0) + ":" + F.addr(q.r0 + r - b.r0, q.c0)) : x; })); } };
  }
  function lets(R, r) { return !!numb(R.one(r)); }
  // what "How it works" asks: a part in the reader's own words, a count, the figures of the first rows (`of` of PORTAL.formula.how's read)
  function fvAsk() {
    var F = PORTAL.formula, c = fcCard(), v = FC.vals, A = fsAt(), o = fsPrev(), T = A.own, R = condRows(), cur = H.cur(), many = !!o && !o.same && o.rows.length > 0, r0 = many ? o.rows[0].r : T && !(o && !o.same && o.whole) ? T.a : A.r;      // (`r0`: the row its first answer is of: the first one written, or the one in hand where the column is not filled)
    var full = !!fcText(), word = function (i) {
      var q = c.parts[i], y, n; if (!F.asked(q, v) || (q.k === "else" && v[i] === null)) return null; if (v[i] == null || v[i] === "") return [{ ask: 1, t: "\u2026" }];
      if (q.k === "pick") return [{ t: say(q.list.filter(function (x) { return x[0] === v[i]; })[0][1]), b: 1 }]; if (v[i] === '""') return [{ t: say("an empty cell"), b: 1 }]; if (q.k === "num") return [{ v: String(v[i]) }];
      y = fsHead(A, i); n = y && A.T[y.tab]; if (y && (y.mine || q.k !== "cell")) return [{ v: fsName(n, y.c) + (n.far ? " \u00b7 " + n.name : "") }]; y = F.isFar(v[i]) && F.farPast(v[i]); return [{ v: y ? y.head : F.shown(v[i]).replace(/\$/g, "") }];
    }, cell = function (i, r) {      // what part i shows on row r
      var y = fsHead(A, i), b = fcBox(v[i]), x; if (r == null || v[i] == null || v[i] === "") return null; if (y && A.T[y.tab].far) return null; x = y && (y.mine || c.parts[i].k !== "cell") ? H.shows(r, y.c) : b ? H.shows(b.r0, b.c0) : F.shown(v[i]); return x == null ? null : String(x) || "\u2026";
    }, ans = function (n) { var x = many ? (o.rows[n] || {}).t : n ? null : (fcPrev() || {}).t; return x == null ? null : [{ v: x === "" ? "\u2026" : String(x), ans: 1 }]; };
    return { say: say, of: function (k) {
      var m = /^([a-z]+)(\d)([+,]?)$/.exec(k), i = m ? +m[2] : 0, l = [], r, n, b, y; if (/^\d$/.test(k)) return word(+k);
      if (k === "at") return F.addr(cur.r, cur.c); if (k === "=") return full ? ans(0) : null; if (k === "=b") return full ? ans(1) : null;
      if (k === "when") { var K1 = conds(), j; for (j = K1.i; j < K1.i + 8; j++) { y = word(j); if (!y) continue; if (l.length) l.push({ t: " " + (j === K1.i + 4 ? say("and where") + " " : c.parts[j].join && j % 4 !== K1.i % 4 ? say(c.parts[j].join) + " " : "") }); l = l.concat(y); if (y[0].ask) break; } return l; }
      if (k === "yes") { n = full && conds() && numb(condText(conds().v)); return typeof n === "number" ? big(n) : null; }
      if (k === "all") { n = full && conds() && conds().v[0]; y = n && F.farAt(n); return !n ? null : R ? big(R.b.r1 - R.b.r0 + 1) : y && y.vals ? big(y.vals.length) : null; }
      if (k === "w") { if (!R) return null; for (r = R.b.r0; r <= R.b.r1 && r < R.b.r0 + 4; r++) l.push({ v: H.shows(r, R.b.c0) + (conds().i && fcBox(v[0]) ? " " + H.shows(fcBox(v[0]).r0 + r - R.b.r0, fcBox(v[0]).c0) : ""), no: lets(R, r) ? 0 : 1 }); return R.b.r1 >= r ? l.concat({ t: "\u2026" }) : l; }
      if (k === "src") { y = fsHead(A, 1); return [{ t: y && A.T[y.tab].far ? A.T[y.tab].name : say("this list") }]; }
      if (k === "test") { y = full && know(F.shift("=IF(" + v[0] + v[1] + v[2] + ",1,0)", r0 - A.r, 0)).v; return typeof y === "number" ? [{ t: say(y ? "yes" : "no") }] : null; }
      if (!m) return null; if (m[1] === "op") return [{ t: c.parts[i].list.filter(function (x) { return x[0] === v[i]; })[0][2] }];
      if (m[1] === "a" || m[1] === "b") return cell(i, r = m[1] !== "b" ? r0 : many && o.rows[1] ? o.rows[1].r : r0 + 1, T && r > T.b ? null : r);
      if (m[1] === "n" || m[1] === "s") { if (!v[i]) return null; y = know("=" + (m[1] === "n" ? "COUNT(" : "SUM(") + v[i] + ")"); return typeof y.v === "number" ? (m[1] === "n" ? big(y.v) : y.t) : null; }
      if (m[1] === "l") { b = v[i] && fcBox(v[i]); if (!b || !full) return null; for (r = b.r0; r <= b.r1 && r < b.r0 + 50 && l.length < 4; r++) if (PORTAL.cells.rules.tnum(String(H.shows(r, b.c0)))) l.push({ v: String(H.shows(r, b.c0)) }); n = l.length > 3; l = l.slice(0, 3); if (m[3] === "+") l = l.reduce(function (a, x, j) { return a.concat(j ? [{ t: " + " }, x] : x); }, []); return n ? l.concat({ t: m[3] === "+" ? " + \u2026" : "\u2026" }) : l; }
      return null;
    } };
  }
  // what is off, and what to do about it (D-4), the first that holds: the words of PORTAL.formula.how's `kind` and `mend`
  function fvKind(x) {
    var F = PORTAL.formula, Y = F.how, c = fcCard(), cur = H.cur(), o, i, y, b, t, n, w, m, A, fill = function (k, n) { return say(Y.kind(k)).replace("{n}", big(n || 0)).replace("{at}", F.addr(cur.r, cur.c)); }, out = [];
    if (fnV()) { if (x && x.e) out.push(say(Y.mend(x.e))); return out; } if (!c) return out; if (!fcText()) return FC.menu ? out : [fill("ask")]; o = fsPrev(); A = fsAt();
    FC.off = false; if (conds() && numb(condText(conds().v)) === 0) { FC.off = true; out.push(fill("norow")); }
    ({ math: [0, 2], share: [0], grow: [0], rank: [0], round: [0], sum: [0], avg: [0], min: [0], max: [0], sumif: [0], avgif: [0], maxif: [0], minif: [0], run: [0] }[c.k] || []).forEach(function (i) {
      if (out.length) return; y = fsHead(A, i); m = c.parts[i].k === "mine" || c.parts[i].k === "val" || c.parts[i].k === "cell"; b = m ? (y && !A.T[y.tab].far ? F.column(A.T[y.tab], y.c, "col") : "") : c.parts[i].k === "run" ? (y ? F.column(A.T[y.tab], y.c, "col") : "") : FC.vals[i]; if (!b) return;
      n = numb("=COUNT(" + b + ")"); w = numb("=COUNTIF(" + b + ",\"?*\")") - (/^\$?[A-Z]+:/.test(b) ? numb("=COUNTIF(" + b.replace(/^\$?([A-Z]+):.*$/, "$11") + ",\"?*\")") : 0); /* a whole column's heading is no word passed by */ if (n === null || !(w > 0)) return; if (!n) { FC.off = true; out.push(fill("nofig")); return; } out.push(fill((m ? "row" : "word") + (w === 1 ? "1" : "s"), w));
    });
    if (!out.length && x && x.e) out.push(say(Y.mend(x.e))); if (/, not for /.test(o ? fsFound() : "")) out.push(fill("lost"));
    if (o && (o.same || !o.A.own) && !FC.from && cur.text.trim()) out.push(fill("here")); return out;
  }
  // a long figure as a person reads it: two decimals at the most from 1 upward, under it the first four figures that count; the cell keeps all of it, said on hover
  function brief(t) { var v = /^-?\d+\.\d{3,}$/.test(t) ? +t : NaN, a = Math.abs(v); return !isFinite(v) || !a ? t : a >= 1 ? String(+v.toFixed(2)) : a >= 0.0001 ? String(+v.toPrecision(4)) : t; }
  // the answer, large, with what it is said of; what is off and what to do; the formula as it is written, small
  function fvRows(rows) {
    rows.push({ ctl: "custom", wide: true, key: K + "prev", when: function () { return any(); }, make: function (ctx, paint) {
      var b = h("b", { id: P + "-res", translate: "no" }), l = h("span", { id: P + "-of" }), w = h("small", { id: P + "-why" }), p = h("div", { cls: "ds-f-ans", id: P + "-prev", role: "status" }, [b, l, w]);
      paint(function () {
        if (bare()) return; var x = fcPrev(), o = fsPrev(), many = !!o && !o.same && !!o.A.own, first = many && !o.A.rows; if (first && o.rows.length) x = { t: o.rows[0].t, why: o.rows[0].e ? PORTAL.formula.why(o.rows[0].e) : "", e: o.rows[0].e };
        b.textContent = x ? (x.t === "" ? "\u2013" : brief(x.t)) : "\u2026"; b.title = x && brief(x.t) !== x.t ? x.t : ""; FC.off = false; FC.kinds = fvKind(x); FC.box = x && x.box ? x.box : null; FC.rows = FC.box && x.rows; l.textContent = FC.box ? "the first of " + (FC.box[0] === 1 ? "1 row" : FC.box[0] + " rows") + " and " + (FC.box[1] === 1 ? "1 column" : FC.box[1] + " columns") : !many ? "the answer" : held() ? "for this row" : first ? "for the first row; every row is shown in the sheet" : "for this row; every row is shown in the sheet"; l.hidden = !x; w.textContent = x && !FC.off ? x.why : "";      // (what is off says it better than the code does)
      }); return p;
    } });
    rows.push({ ctl: "custom", wide: true, key: K + "kind", when: function () { return any() || /^#[A-Z0-9/]+[!?]?$/.test(((H.cur() || {}).text) || ""); }, make: function (ctx, paint) {
      var l = h("div", { cls: "ds-f-kind", id: P + "-kind", role: "status", translate: "no" });
      paint(function () { var F = PORTAL.formula, e = ((H.cur() || {}).text) || "", t = any() ? FC.kinds || [] : F.why(e) ? [e + ": " + say(F.why(e)) + " " + say(F.how.mend(e))] : [], k = t.join("|"); if (l._k === k) return; l._k = k; l.textContent = ""; t.forEach(function (x) { l.appendChild(h("p", { text: x })); }); l.hidden = !t.length; }); return l;
    } });
    flWaysRow(rows);
    rows.push({ ctl: "custom", wide: true, key: K + "code", when: function () { return any(); }, make: function (ctx, paint) {
      var c = h("code", { translate: "no", id: P + "-code" }), p = h("p", { cls: "ds-f-code" }, [h("span", { text: "Written as" }), document.createTextNode(" "), c]); paint(function () { var V = fnV(), t = V ? V.shut : fcText(); c.textContent = t ? PORTAL.formula.spoken(t) : ""; p.hidden = !t; }); return p;
    } });
  }
  // "How it works", under the formula or beside it, as the place lays it
  function bits(l, chips) { return l.map(function (x) { return x.ans ? h("b", { cls: "ds-h-ans", text: x.v }) : x.v != null ? h("b", { cls: x.no ? "ds-h-no" : null, text: x.v }) : x.b ? h("b", { text: x.t }) : x.ask ? h("i", { cls: "ds-h-ask", text: x.t }) : chips ? h("span", { text: x.t }) : document.createTextNode(x.t); }); }
  function lowMake() {
    var ttl = h("button", { type: "button", cls: "ds-h-t", id: P + "-how-t", "aria-controls": P + "-how-b" }, [h("span", { text: "How it works" }), drawn(["M6 9l6 6 6-6"])]), b = h("div", { cls: "ds-h-b", id: P + "-how-b" });
    LOW = h("section", { cls: "ds-h", id: P + "-how", "aria-labelledby": P + "-how-t" }, [ttl, b]); LOW._b = b; LOW._t = ttl; ttl.addEventListener("click", function () { H.fold(!H.fold()); lowPaint(); }); LOW.hidden = true; return LOW;
  }
  function drawn(p) { var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.forEach(function (d) { var x = document.createElementNS(NS, "path"); x.setAttribute("d", d); s.appendChild(x); }); return s; }
  function lowPaint() {
    var F = PORTAL.formula, Y = F.how, V = fnV(), shut = H.fold(), R, l = [], k; LOW.hidden = bare() || (!!V && !V.I && !Y.used(V.text).length); LOW._t.setAttribute("aria-expanded", String(!shut)); LOW._b.hidden = shut; if (LOW.hidden || shut) return;
    if (V && V.I) R = { what: say(F.about(V.I.n)), steps: Y.parts(V.I.n).map(function (q) { return [{ t: say(q.name) + ". ", b: 1 }, { t: say(q.takes) + (q.opt ? " " + say("You may leave this out.") : q.many ? " " + say("You may give several.") : "") }]; }), pic: [], eg: F.example(V.I.n), tip: V.I.n && Y.parts(V.I.n).length ? say("Press a part to fill it in: its cells can be pressed in the sheet.") : "" };
    else if (V) R = { what: say("This formula uses:"), steps: [], pic: [], tip: "", uses: Y.used(V.text) }; else R = Y.read(FC.card, fvAsk());
    k = JSON.stringify(R) + say("How it works"); if (LOW._k === k) return; LOW._k = k; LOW._b.textContent = "";
    l.push(h("p", { cls: "ds-h-what", translate: "no", text: R.what })); if (R.steps.length) l.push(h("ol", { cls: "ds-h-steps", translate: "no" }, R.steps.map(function (s) { return h("li", {}, [h("span", {}, bits(s))]); })));
    if (R.uses) l.push(h("ul", { cls: "ds-h-uses", translate: "no" }, R.uses.map(function (n) { return h("li", {}, [h("b", { text: n }), h("span", { text: say(F.about(n)) })]); })));
    if (R.pic.length) l.push(h("div", {}, [h("small", { cls: "ds-h-l", text: "With your own numbers" }), h("p", { cls: "ds-h-pic", id: P + "-how-pic", translate: "no" }, bits(R.pic, true))]));
    if (R.eg) l.push(h("div", {}, [h("small", { cls: "ds-h-l", text: "An example" }), h("p", { cls: "ds-h-pic", translate: "no" }, [h("code", { text: R.eg })])]));
    if (R.tip) l.push(h("p", { cls: "ds-h-tip" }, [h("b", { text: "Good to know:" }), document.createTextNode(" "), h("span", { translate: "no", text: R.tip })])); l.forEach(function (e) { LOW._b.appendChild(e); });
  }
  // functions folded under one heading (step FN3): `n` how many, said beside it
  function folded(name, n, id, list) {
    var t = h("button", { type: "button", cls: "ds-h-t", id: id + "-t", "aria-expanded": "false", "aria-controls": id }, [h("span", {}, [h("span", { text: name })].concat(n ? h("small", { translate: "no", text: " " + n }) : [])), drawn(["M6 9l6 6 6-6"])]), b = h("div", { cls: "ds-f-in", id: id, role: "group", "aria-labelledby": id + "-t" }, list.map(fnRow)); b.hidden = true;
    return { t: t, b: b, open: function (on) { b.hidden = !on; t.setAttribute("aria-expanded", String(on)); } };
  }
  // what the sheet shows of the formula in hand before it is kept: values, never an act
  function fvAim() {
    var V = fnV(), c = V ? null : fcCard(), F = PORTAL.formula, A = (V || c) && fsAt(), o, R, T, t, use = [], cur; if (!A) return null; o = fsPrev(); T = A.own; cur = A.at; t = V ? (V.short ? "" : F.home(V.shut)) : fcText();
    if (V) use = F.refs(V.text).map(function (x) { return x.box; }); else FC.vals.forEach(function (v, i) { var y = v && c.parts[i].k !== "pick" && typeof v === "string" ? fsHead(A, i) : null, b = v && c.parts[i].k !== "pick" && fcBox(v); if (y && !A.T[y.tab].far && (y.mine || y.run)) use.push({ r0: A.T[y.tab].a, r1: A.T[y.tab].b, c0: y.c, c1: y.c }); else if (b) use.push(b); });
    R = V ? null : condRows(); var one = !o || o.same || !T, no = !t || !o || (one ? o.cell : o.whole) || o.away || held();
    return { use: use, fills: !no && FC.box ? { r0: cur.r, r1: cur.r + FC.box[0] - 1, c0: cur.c, c1: cur.c + FC.box[1] - 1, rows: FC.rows } : null, skip: R ? { r0: R.b.r0, r1: R.b.r1, text: R.one } : null, give: no ? null : one ? { c: cur.c, r0: cur.r, r1: cur.r, at: cur.r, text: t, nf: c ? form(t) : null } : { c: cur.c, r0: o.r0, r1: T.b, at: o.r0, text: o.text, nf: c ? form(o.text) : null } };
  }
  function fcSec() {
    var F = PORTAL.formula, rows = [], groups = [], gid = function (g) { return P + "-" + g.toLowerCase().replace(/^by /, ""); }, needs = function (fn, l, open) { fn.need = l; fn.open = open; return fn; }, on = function (k) { return needs(function () { return FC.card === k; }, [[gid(F.cards.filter(function (c) { return c.k === k; })[0].g), [k]]]); }, W1 = H.room ? "What do you want to work out?" : "What should this cell show?";
    LIST.forEach(function (c) { if (groups.indexOf(c.g) < 0) groups.push(c.g); });
    rows.push({ ctl: "custom", wide: true, key: K + "say", make: function (ctx, paint) {
      var p = h("p", { cls: "ds-f-say", id: P + "-say" });
      paint(function () {
        fcSync(); p.textContent = ""; var V = fnV(), c = V ? null : fcCard(); p.classList.toggle("ds-f-home", !V && !c); if (LOW) lowPaint(); if (flBy()) { p.classList.add("ds-f-home"); p.appendChild(h("span", { text: flSaid(flNow()) })); return; } if (V && V.I) { fnSay(p, V); return; }
        if (!c) { p.appendChild(h("span", { text: FC.own ? (/^=subtotal\(/i.test((H.cur() || {}).text) ? "This is a total of the rows that show: it follows the filter. Pick what the cell should show instead, or change it where it stands." : H.room ? "This cell holds a formula written by hand. Change it in the bar over the sheet, or start again with what you want to work out." : W.own) : W1 })); return; }
        (H.room ? F.short : F.told)({ k: FC.card, vals: FC.vals }).forEach(function (x, j) {
          if (j) p.appendChild(document.createTextNode(" "));
          if (x.i == null) { p.appendChild(h("span", { text: x.t })); return; }
          var q = c.parts[x.i], e = fcAsks(q) || fsHas(c, x.i) ? h("button", { type: "button", cls: "ds-f-chip" + (FC.wait === x.i ? " on" : ""), "data-i": String(x.i), title: q.name }) : h("b", { cls: "ds-f-v" });
          if (H.sheet && (fsHas(c, x.i) || F.isAll(FC.vals[x.i])) && fsChip(e, x.i, x)) { } else if (x.t) e.appendChild(h("span", { text: x.t })); else { e.setAttribute("translate", "no"); e.textContent = x.v; }
          if (e.tagName === "BUTTON") e.addEventListener("click", function () { fcWait(x.i); });
          p.appendChild(e);
        });
        if (!fsWhole(c) || !c.more) return; var i = c.more, two = FC.vals[i] != null; if (!two && !PORTAL.formula.full({ k: FC.card, vals: FC.vals })) return;      // a second condition, once the first is whole; or off again
        var b = h("button", { type: "button", cls: "ds-f-chip ds-f-more", id: P + (two ? "-less" : "-more"), title: two ? "Take the second condition off" : "One more condition", "aria-label": two ? "Take the second condition off" : "One more condition" }, [h("span", { text: two ? "\u00d7" : "and where\u2026" })]);
        b.addEventListener("click", function () { fsSet(i, two ? null : ""); }); p.appendChild(document.createTextNode(" ")); p.appendChild(b);
      });
      return p;
    } });
    flRow(rows); if (H.room) rows.push(fsSearch());      // the field right under the question
    // a sum in one press (step FN1), and the other totals in the small list beside it
    if (H.sum) rows.push({ ctl: "tiles", id: P + "-sum", label: "In one press", kind: "acts", cols: 2, when: needs(function () { return bare(); }, null, fcHome), find: "total add up", opts: [["sum", "Sum", ["M17 6V5H6l6 7-6 7h11v-1"]], ["more", "Another total", ["M6 9l6 6 6-6"]]],
      act: function (ctx, k, b) { if (k === "sum") { H.sum(k); return; } PORTAL.menu.open({ by: b, id: P + "-sums", label: "Another total", rows: [["avg", "Average"], ["count", "Count"], ["max", "Largest"], ["min", "Smallest"]].map(function (o) { return { id: P + "-sum-" + o[0], t: o[1], fn: function () { H.sum(o[0]); } }; }) }); } });
    if (!H.room) rows.push(fsSearch());
    if (H.room) F.how.groups.forEach(function (g) { rows.push({ pick: true, ctl: "tiles", kind: "acts", id: P + "-" + g[0], label: g[1], opts: g[2].map(function (k) { var c = LIST.filter(function (y) { return y.k === k; })[0], x = CARD[k] || [c.name, FX]; return [k, x[0], sign(x[1]), c.name]; }), act: function (ctx, k) { fcChoose(k); }, when: needs(function () { return bare() && !FC.q.trim(); }, null, fcHome) }); });
    else if (H.form) groups.forEach(function (g) { rows.push({ pick: true, ctl: "tiles", kind: "acts", id: P + "-" + g.toLowerCase().replace(/^by /, ""), label: g, opts: LIST.filter(function (c) { return c.g === g; }).map(function (c) { var x = CARD[c.k] || [c.name, FX]; return [c.k, x[0], sign(x[1]), c.name]; }), act: function (ctx, k) { fcChoose(k); }, when: needs(function () { return !FC.card && !FC.q.trim(); }, null, fcHome) }); });
    else groups.forEach(function (g) { rows.push({ pick: true, ctl: "words", key: K + "g." + g, id: P + "-" + g.toLowerCase().replace(/^by /, ""), label: g, cols: 2, opts: LIST.filter(function (c) { return c.g === g; }).map(function (c) { return [c.k, c.name]; }), act: function (ctx, k) { fcChoose(k); }, when: function () { return !FC.card && !FC.q.trim(); } }); });
    LIST.forEach(function (c) { if (fsWhole(c)) return; c.parts.forEach(function (q, i) {      // a sentence with headings has no rows of its own: its chips are its parts
      var id = P + "-" + c.k + "-" + i;
      if (q.k === "pick" && H.form) rows.push({ ctl: "tiles", kind: "one", key: K + "p." + i, id: id, label: q.name, opts: q.list.map(function (o, j) { var x = PICK[o[0]] || [o[2], FX]; return [String(j), x[0], sign(x[1]), o[1]]; }), when: on(c.k) });
      else if (q.k === "pick") rows.push({ ctl: "seg", key: K + "p." + i, dkey: id, id: id, label: q.name, say: false, opts: q.list.map(function (o, j) { return [String(j), o[2], null, o[1]]; }), when: on(c.k) });
      else if (q.k === "num") rows.push({ ctl: "num", key: K + "n." + i, dkey: id, id: id, label: q.name, say: false, min: 1, max: 99, step: 1, dec: 0, when: on(c.k) });
      else {
        rows.push({ ctl: "button", key: id, id: id, label: q.name, words: function () { return fcWords(q, i); }, pressed: function () { return FC.wait === i; }, act: function () { fcWait(i); }, when: on(c.k) });
        rows.push({ ctl: "text", key: K + "t." + i, dkey: id + "-t", id: id + "-t", label: "\u2026 or type it", say: false, max: 120, place: q.k === "cells" ? "B2:B9" : q.k === "cell" ? "B2" : "A figure, words or a cell", when: needs(function () { return FC.card === c.k && FC.wait === i; }, on(c.k).need) });      // only while its part waits: a click in the table, or typed
      }
    }); });
    if (H.room) fvRows(rows); else rows.push({ ctl: "custom", wide: true, key: K + "prev", when: function () { var o; return any() && (!fsWhole(fcCard()) || !(o = fsPrev()) || (!o.cell && (o.same || (o.A.rows && o.A.at.r > o.A.own.a + 2)))); }, make: function (ctx, paint) {
      var b = h("b", { id: P + "-res", translate: "no" }), w = h("small", { id: P + "-why" }), p = h("p", { cls: "ds-f-prev", id: P + "-prev" }, [h("span", { text: "Result" }), b, w]);
      paint(function () { var x = FC.card ? fcPrev() : null; b.textContent = x ? x.t : "\u2026"; w.textContent = x ? x.why : ""; }); return p;
    } });
    if (!H.room) flWaysRow(rows); fsRows(rows, any);
    var other = fcHome, every = function () { FC.list = !FC.list; fcShow(); var l = FC.list && document.getElementById(P + "-list"); if (l) l.scrollIntoView({ block: "nearest" }); };      // opened, it stands in sight: it lay under the edge of the panel (step FN3)
    if (H.room) rows.push({ ctl: "tiles", kind: "acts", id: P + "-fns", label: "Every function", opts: [["all", "The list", ["M5 7h.01", "M5 12h.01", "M5 17h.01", "M9 7h11", "M9 12h11", "M9 17h11"]]], on: function () { return FC.list; }, act: every, when: bare });
    else if (H.form) rows.push({ ctl: "tiles", kind: "acts", id: P + "-else", label: "Something else", half: true, opts: [["other", "Choose another", ["M4 12a8 8 0 1 0 2.4-5.7", "M4 4v4h4"]]], act: other, when: any }, { ctl: "tiles", kind: "acts", id: P + "-fns", label: "Every function", half: true, opts: [["all", "The list", ["M5 7h.01", "M5 12h.01", "M5 17h.01", "M9 7h11", "M9 12h11", "M9 17h11"]]], on: function () { return FC.list; }, act: every });
    else rows.push({ ctl: "button", key: K + "other", id: P + "-other", label: "Something else", words: "Choose another", act: other, when: any }, { ctl: "button", key: K + "all", id: P + "-all", label: "Every function", words: function () { return FC.list ? "Hide the list" : "Show the list"; }, act: every });
    rows.push({ ctl: "custom", wide: true, key: K + "list", when: function () { return FC.list && (!H.room || bare()); }, make: function (ctx, paint) {
      var l = h("div", { cls: "ds-f-list", id: P + "-list", role: "group", "aria-label": "Every function" });
      paint(function () {                                               // made when first shown: a panel built for a cell makes no list nobody asked for
        if (!FC.list || l.firstChild) return;
        // by what they do, the most used first, each group folded: what is seen first is nine names, never every function there is (step FN3); one open at a time, so the next heading stays near
        var all = F.how.kinds.map(function (g) {
          var f = folded(g[1], g[2].length, P + "-in-" + g[0], g[2]); l.appendChild(f.t); l.appendChild(f.b);
          f.t.addEventListener("click", function () { var on = f.b.hidden; all.forEach(function (x) { x.open(false); }); f.open(on); if (on) l.scrollTop += f.t.getBoundingClientRect().top - l.getBoundingClientRect().top; }); return f;
        });
      });
      return l;
    } });
    // (step FN2) in a cell another one's formula fills nothing of the card but whose it is and the way there
    if (H.act) rows.forEach(function (r) { if (r.key === K + "say" || r.key === K + "ways") return; var w = r.when, to = function () { return !flBy() && (!w || w.apply(r, arguments)); }; if (w) { to.need = w.need; to.open = w.open; } r.when = to; });
    return { id: H.sec, title: H.title, form: H.form, icon: H.form ? FX : null, open: true, summary: fcName, rows: rows };
  }
  // a row's value, by the rest of its key ("p.1" a short list, "n.2" a count, "t.0" what is typed for a part)
  function fcGet(k) { var i = +k.slice(2), v = FC.vals[i], c = fcCard(), q = c && c.parts[i]; return k.charAt(0) === "n" ? (typeof v === "number" ? v : null) : k.charAt(0) === "t" ? PORTAL.formula.shown(v || "") : q && q.list ? String(q.list.map(function (o) { return o[0]; }).indexOf(v)) : ""; }
  function fcCtxSet(k, v, o) {
    var i = +k.slice(2), c = fcCard(), q = c && c.parts[i]; if (!q) return;
    if (FC.wait === i) { fsShut(); FC.wait = -1; H.ask(null); }
    FC.vals[i] = k.charAt(0) === "n" ? (v == null ? "" : v) : k.charAt(0) === "t" ? PORTAL.formula.term(v) : q.list && q.list[+v] ? q.list[+v][0] : FC.vals[i];
    if (o && o.live) return;
    if (k.charAt(0) === "t") fcNext(); else fcSet();      // a part typed is answered: the next part still empty is asked
  }
  return { low: H.room ? lowMake() : null, aim: fvAim, moved: fcMoved, again: function () { var c = H.cur(), t = fcText(); if (FC.from && t && c && !fcSame(t, c)) FC.from = false; }, home: fcHome, name: fcName, sec: fcSec, load: fcLoad, sync: fcSync, show: fcShow, get: fcGet, set: fcCtxSet,
    // the cells the formula in hand names, for a place that lights them as it draws its table
    refs: function () { fcSync(); var V = fnV(), t = V ? V.text : fcText(); return t ? fcRefs(t) : null; },
    // whether a part waits for a click; `rest`: it waits no longer and the place's `ask` is not told (the place took the click for itself)
    waits: function () { return FC.wait >= 0; }, rest: function () { fsShut(); FC.wait = -1; },
    // the place is left: nothing of the card in hand is kept
    shut: function () { fsShut(); FC.prev = FC.job = FC.know = null; FC.every = false; FC.q = ""; FC.card = ""; FC.vals = []; FC.wait = -1; FC.list = false; FC.key = null; } };
};
