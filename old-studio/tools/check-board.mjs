// A board to decide at (plan step TD6): node tools/check-board.mjs
// templates/board.js (PORTAL.board) is pure: read here alone, it must clean a board's columns and its table of places, move a card and
// move it on, sum each column after its rule with the total following, stamp and clear the day decided, and give the decision's table.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), W = {}, SRC = read("board.js");
new Function("window", "globalThis", read("board-foot-words-three.js") + SRC)(W, W);
const B = W.PORTAL.board, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|setTimeout)\b/.test((SRC + read("../../packages/ground-counting/src/board.ts") + read("../../packages/ground-values/src/board-cleaning-moving-cards.ts") + read("board-foot-words-three.js")).replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance");
check(J(B.clean(true)) === J({ c: [["Keep", 0], ["Grow", 10], ["Cut", -100]] }) && B.clean(null) === null && J(B.clean({})) === J(B.clean(true)), "clean: none given, Keep 0, Grow 10, Cut -100");
check(J(B.clean({ c: [["<b>Hold", 0], ["Grow", 500], ["grow", 3], ["Cut", -300], ["x"], ["E", 1], ["F", 2], ["G", 3]] })) === J({ c: [["b Hold", 0], ["Grow", 200], ["Cut", -100], ["E", 1], ["F", 2]] }), "clean: names without markup, once each, per cents -100 to 200, at most five", J(B.clean({ c: [["<b>Hold", 0], ["Grow", 500], ["grow", 3], ["Cut", -300], ["x"], ["E", 1], ["F", 2], ["G", 3]] })));
const pr = B.parse("Keep, Invest, Stop", "0, 25%, -100", null);
check(J(pr) === J({ bd: { c: [["Keep", 0], ["Invest", 25], ["Stop", -100]] } }) && /2 to 5/.test(B.parse("Only", "0").why) && /per cent/.test(B.parse("A, B", "x, 1").why) && /own/.test(B.parse("A, a", "0, 1").why), "parse: the panel's two rows made columns; too few, a word for a rule or a name twice refused");
check(B.names(pr.bd) === "Keep, Invest, Stop" && B.rules(pr.bd) === "0, 25, -100", "names and rules: the two rows' words back");
let r = B.move({}, "Finance", 1, 3); r = B.move(r, "Sales", 2, 3);
check(J(r) === J({ p: { Finance: 1, Sales: 2 }, at: "" }) && B.col(r, "Finance", 3) === 1 && B.col(r, "HR", 3) === 0, "move: a card's column kept by its name; the first column keeps no place");
check(J(B.next(r, "Sales", 3).p) === J({ Finance: 1 }) && B.next(r, "HR", 3).p.HR === 1 && B.next(r, "HR", 3, -1).p.HR === 2, "next: moved on (the last back to the first), and back with -1");
const cards = [{ k: "Finance", v: 100 }, { k: "Sales", v: 50 }, { k: "HR", v: 30 }], f = B.figs(cards, r, null);
check(J(f.cols.map((x) => [x.n, x.cards, x.now, x.after])) === J([["Keep", ["HR"], 30, 30], ["Grow", ["Finance"], 100, 110], ["Cut", ["Sales"], 50, 0]]) && f.now === 180 && Math.abs(f.after - 140) < 1e-9, "figs: each column the sum of its cards, after its rule; the total now and after", J(f));
const d = B.decide(r, "2026-12-18");
check(d.at === "2026-12-18" && B.decide(r, "today").at === "" && B.move(d, "HR", 2, 3).at === "" && B.undecide(d).at === "", "decide: the day handed in kept; a move after it clears it");
check(J(B.decision(cards, r, null)) === J([["Finance", "Grow", 100, 110], ["Sales", "Cut", 50, 0], ["HR", "Keep", 30, 30]]), "decision: the table of the decisions (card, column, figure, after)");
check(J(B.table({ "kpis|t1": { p: { A: 1, B: 9 }, at: "x" }, "bad key": { p: { A: 1 } }, "kpis|t2": { p: {} } })) === J({ "kpis|t1": { p: { A: 1 }, at: "" } }), "table: the boards' table cleaned (a page and a chart a key; places 1 to 4; empty rows dropped)");
check(B.says(f, { fmt: (v) => String(Math.round(v)), at: "2026-12-18" }) === "Now 180 \u00b7 after the board 140, \u221240 \u00b7 Decided on 2026-12-18" && /Pas décidé/.test(B.says(f, { lang: "fr" })), "says: the total now and after, the change, and the day decided, in three languages");
console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
