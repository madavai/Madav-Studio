// A board to decide at (plan step TD6 of docs/plan-editor.md, section 17; the owner's observation 176, T6: "The meeting moves the
// cards: keep, grow or cut. Next year's budget follows each move, and the board is kept as the decision." "Drag a card, or press it to
// move it on"). A chart of one grouping drawn as a board: its members are cards, moved between named columns, each column a rule on
// the figure (a per cent: Keep 0, Grow 10, Cut -100), the total following. Values in, values out: no page, no screen, no store, no
// clock (the day a board is decided is handed in). The KPI engine draws it on a dashboard's tile and on a slide's chart alike
// (observation 274). Where it is kept: this browser, a table of its own ("portal.boards"), as a plan of SC-D
// (observation 332); shared needs the shared store, and waits on the owner. tools/check-board.mjs runs it, tests/test_board.py that.
//
//   COLS                         the columns when none are given: [["Keep", 0], ["Grow", 10], ["Cut", -100]]
//   clean(bd)                    a board's columns as kept on the description: { c: [[name, per cent]] } (2 to 5, names up to 24
//                                letters, per cents whole from -100 to 200), or null; `true` or {} gives the columns of COLS
//   parse(names, rules, bd)      the two rows of the panel ("Keep, Grow, Cut" and "0, 10, -100") made one board's columns, or { why }
//   names(bd), rules(bd)         the two rows' words back
//   row(r), table(t)             one board's row ({ p: { member: column }, at: "YYYY-MM-DD" | "" }) and the boards' table cleaned
//                                ({ "<page>|<chart>": row }, at most 200 boards, 200 places a board)
//   move(r, card, col, n)        the row with the card in column `col` (0 the first: no place kept); a move clears the day decided
//   next(r, card, n, by)         the row with the card moved on by `by` (1 or -1; past the last back to the first)
//   col(r, card, n)              the column a card stands in
//   figs(cards, r, bd)           -> { cols: [{ n, p, cards: [keys], now, after }], now, after }: cards [{ k, v }], each column's figure
//                                the sum of its cards and after its rule that times (1 + p / 100)
//   decide(r, day), undecide(r)  the row stamped with the day it was decided, and taken back
//   decision(cards, r, bd)       the decision's table: [[card, column, figure, after]] in the cards' order
//   says(f, o)                   the foot's words: o { fmt(v), at, lang } -> text
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // a board's columns and rows cleaned, and its cards moved, stand in board-foot-words-three.js (packages/ground-values): made once, here
  var KEPT = G.PORTAL.cutBoardFootWordsThree.boardCards();
  // the sum of each column's cards, and the decision with its day, stand in board-foot-words-three.js too: made once, here, and handed how a board is cleaned
  var MADE = G.PORTAL.cutBoardFootWordsThree.boardRules({ cols: KEPT.cols, row: KEPT.row, col: KEPT.col });
  // the foot's words stand in board-foot-words-three.js (step 32); what is asked of it here goes through the bridge
  function says(f, o) { return G.PORTAL.cutBoardFootWordsThree.boardSays.apply(this, arguments); }
  G.PORTAL.board = { COLS: KEPT.COLS, clean: KEPT.clean, parse: KEPT.parse, names: KEPT.names, rules: KEPT.rules, row: KEPT.row, table: KEPT.table, move: KEPT.move, next: KEPT.next, col: KEPT.col, figs: MADE.figs, decide: MADE.decide, undecide: MADE.undecide, decision: MADE.decision, says: says };
})();
