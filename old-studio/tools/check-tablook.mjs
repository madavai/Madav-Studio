// How a chart's table looks (step GF1b): node tools/check-tablook.mjs
// The rule of templates/views/lib/widgets/tablook.js (PORTAL.tablook), and the colour By goal of PORTAL.cells it shares with a data source's sheet
// and a slide's table: values in, values out, read as the parts they are, the answers worked out by hand.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...p) => fs.readFileSync(path.join(ROOT, "templates", ...p), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(fs.readFileSync(path.join(ROOT, "themes", "house.json"), "utf8")) };
new Function(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
["exact.js", "names-value-named-ordered.js", "names.js", "profile-findings-facts-said.js", "profile.js", "grid-pasted-text-split.js", "grid.js", "views/lib/widgets-plot-whether-less-measure.js", "views/lib/widgets/plot.js", "views/lib/widgets-figures-rules-right.js", "views/lib/widgets/figures.js", "views/lib/widgets-goal-borders-change-same.js", "views/lib/widgets/goal.js", "views/lib/widgets-tablook-totals-averages-changes.js", "views/lib/widgets/tablook.js"].forEach((f) => new Function(read(...f.split("/")))());
const X = PORTAL.cells, C = PORTAL.canvas, T = PORTAL.tablook, P = C.palette({ brand: "#1F6FEB" });

// By goal, on a sheet: each cell as the sheet draws it and as a slide's table does
const rows = [["Name", "Late", "Goal"], ["a", "10", "8"], ["b", "", "8"], ["c", "n/a", "8"], ["d", "-3", "8"], ["e", "7", "0"], ["f", "7", "x"], ["g", "8.5", "8"]].map((r) => r.map((t) => ({ t })));
const say = (s) => rows.slice(1).map((x, i) => (X.draws(s, i + 1, 1, { P, ground: "#FFFFFF" }).K.icon || {}).say || ""), table = (q) => C.tlook(q, P, "#FFFFFF").cell.slice(1).map((r) => (r[1].icon || {}).say || "");
const s0 = X.act(X.sheet({ pc: 1, head: 1, rows }), { k: "cv", cols: [1], rule: { k: "goal" } }), s1 = X.act(s0, { k: "cv", cols: [1], rule: { f: 2 } }), want = ["Behind", "", "", "On goal", "Behind", "", "Nearly"];
check(J(X.values(s0).cv) === J([{ c: 1, k: "goal", low: 1 }]) && say(s0).every((x) => !x), "By goal starts with less is better where the heading says so (Late), and says nothing before there is a goal", J(X.values(s0).cv));
check(J(say(s1)) === J(want) && J(table(X.table(s1))) === J(want), "each row against its own goal: 10 of 8 behind, 8.5 nearly, below zero on goal; an empty cell, words and a goal that is no figure say nothing; the sheet and a slide's table alike", J([say(s1), table(X.table(s1))]));
const s2 = X.act(s1, { k: "cv", cols: [1], rule: { f: null, a: 8.5, low: null } });
check(J(say(s2)) === J(["On goal", "", "", "Behind", "Behind", "Behind", "On goal"]), "a goal typed, more is better: the other way round", J(say(s2)));
const hid = X.act(s1, { k: "hide", what: "col", box: { r0: 0, r1: 7, c0: 2, c1: 2 } });
check(J(say(hid)) === J(want) && J(table(X.rules.tview(X.table(hid)))) === J(want), "the goals' column hidden: the colours stay", J(table(X.rules.tview(X.table(hid)))));
check(J(X.values(X.act(s1, { k: "insert", what: "col", at: 1 })).cv) === J([{ c: 2, k: "goal", f: 3, low: 1 }]), "a column put in before them: the rule and its goals move along");
const s3 = X.act(s1, { k: "cv", cols: [1], rule: { g: [100, 50] } });
check(say(s3)[0] === "Nearly" && X.values(X.act(s3, { k: "cv", cols: [1], rule: { g: [100, 90] } })).cv[0].g === undefined, "borders of one's own; the usual ones are not kept");
check(new Set(["ok", "near", "behind", "up", "down", "flat"].map(X.rules.signOf)).size === 6, "six signs, six drawings");

// what a table keeps, and its total
check(J(T.clean({ form: "table", tot: "sum", cv: [{ c: "total", k: "bars" }, { c: "total", k: "top" }, { c: "x:m1", k: "goal", f: "x:m2" }, { c: "", k: "bars" }, { c: "a", k: "no" }, "x"] })) === J({ tot: "sum", cv: [{ c: "total", k: "bars" }, { c: "x:m1", k: "goal", f: "x:m2" }] }), "a table keeps one rule a column, by the columns' keys, and nothing that is no rule");
check(J(T.clean({ form: "bars", tot: "sum", cv: [{ c: "total", k: "bars" }] })) === "{}" && J(T.clean({ form: "table", tot: "most" })) === "{}", "no other chart keeps them");
const ks = ["n", "s", "e", "~"], M = { n: 10, s: -4, "~": 20 };
check(T.whole("sum", ks, M, 99, true) === 26 && T.whole("sum", ks, M, 99, false) === 99 && T.whole("avg", ks, M, 99, true) === 3 && T.whole("avg", ["e"], M, 1, true) === null, "the total adds the rows that show, the rest together too; a measure that does not add up says the whole's own; an average leaves out the empty and the rest together");
const cols = [{ key: "d0", label: "Region", val: (r) => r.k }, { key: "total", label: "Sales", num: true, val: (r) => (M[r.k] == null ? -Infinity : M[r.k]) }, { key: "share", label: "Share", num: true, val: (r) => 0, fig: (r) => (M[r.k] == null ? null : M[r.k] / 26 * 100) }], list = ks.map((k) => ({ k }));
const L = T.make(cols, list, { cv: [{ c: "total", k: "bars" }, { c: "gone", k: "bars" }] }), F = C.cvFacts(L.q, P);
check(T.count(cols[1], list) === 2 && J(L.q.rows.map((r) => r[1].t)) === J(["Sales", "10", "-4", "", ""]) && F[1].lo === -4 && F[1].hi === 10 && !F[2], "the rest together and a row with nothing are no member: they count in no scale; a rule of a column that is gone rests", J(L.q.rows));
check(J(T.rules(X.act(L.sheet(), { k: "cv", cols: [1], rule: { k: "goal", f: 2 } }), cols)) === J([{ c: "total", k: "goal", f: "share" }]), "the rules come back by the columns' keys");
const had = T.had([["e", null], ["e", ""], ["n", 0], ["s", -4]], (r) => r[0], (r) => r[1]); check(J(had) === J({ n: 1, s: 1 }) && T.had([], null, null) === null, "a member whose cells are all empty holds no figure; 0 and below are figures", J(had));
const G4 = { o: 1500, b: 750, r: 0, l: -200, k: 0, "~": 40 }, H4 = { o: 1, b: 1, r: 1, l: 1 }, k4 = Object.keys(G4); check(T.whole("avg", k4, G4, 0, true, H4) === 512.5 && T.whole("sum", k4, G4, 0, true, H4) === 2090 && T.whole("avg", ["k"], G4, 0, true, H4) === null && T.whole("avg", k4, G4, 0, true, null) === 410, "a row whose cells are all empty stands at 0 in the sums and is in no average; a typed 0 is", String(T.whole("avg", k4, G4, 0, true, H4)));
const CH = T.change(["o", "b", "r", "k"], { o: 400 }, { b: 500, k: 0 }, { o: 1, b: 1, r: 1 }); check(J(CH) === J({ a: { o: 400, b: 0, k: 0 }, b: { o: 0, b: 500, k: 0 }, had: { o: 1, b: 1 }, none: {} }) && T.whole("avg", ["o", "b", "r", "k"], CH.b, 0, true, CH.had) - T.whole("avg", ["o", "b", "r", "k"], CH.a, 0, true, CH.had) === 50, "a change's average is the average of the rows' changes (-400 and 500: 50), a month with nothing being 0 there", J(CH));
check(T.counts({ tot: "avg" }) && T.counts({ tot: "count" }) && T.counts({ cv: [{}] }) && !T.counts({ tot: "sum" }) && !T.counts({ cv: [] }) && !T.counts({}), "who holds a figure is asked for an average, a count and a colour, and for nothing else");
// when the figures were brought in (PORTAL.stamp, B68)
new Function(read("stamp.js"))(); const now = new Date(2026, 11, 24, 9, 0), at = (...a) => new Date(...a).toISOString();
const ST = PORTAL.stamp.rows([{ at: at(2026, 11, 23, 22, 40), name: "Orders" }, { at: at(2025, 0, 5, 7, 5), name: "Staff" }, { at: at(2026, 11, 23, 22, 40), name: "Orders" }, { at: "", name: "Typed" }, { name: "None" }, { at: "soon", name: "Odd" }], now);
check(J(ST) === J([{ t: "23 December, 22:40", name: "Orders" }, { t: "5 January 2025, 07:05", name: "Staff" }]) && J(PORTAL.stamp.rows(null, now)) === "[]", "the newest source first, each once, the year where it is not this one; a source with no time is not named, none is made up", J(ST));
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
