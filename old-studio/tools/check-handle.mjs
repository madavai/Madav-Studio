// A handle on the chart, the chart as the slider, a pour between marks (plan steps CT4, CT7, TD3): node tools/check-handle.mjs
// templates/handle.js (PORTAL.handle) is pure: read here alone, it must give the drag's per cent within the dashboard's what-if limits,
// the figures with the marks moved, keep the total of a pour, never pour more than a mark holds, and clean the
// plans' table (a table of its own beside the data).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), W = {}, SRC = read("handle.js");
new Function("window", "globalThis", read("handle-sentence-if-plan.js") + SRC)(W, W);
const H = W.PORTAL.handle, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|setTimeout)\b/.test((SRC + read("../../packages/ground-counting/src/handle.ts") + read("../../packages/ground-values/src/handle-marks-person-moved.ts")).replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance");
const DC = fs.readFileSync(path.join(ROOT, "templates/views/lib/widgets/dctl.js"), "utf8");
check(J(H.LIM) === J([-50, 50]) && /WHAT = \[-50, 50\]/.test(DC) && /Math\.max\(-50, Math\.min\(50, v\)\)/.test(fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "dctl-does-line-pass.ts"), "utf8")), "the handle's limits are the dashboard's what-if limits (-50 to 50)");
check(H.by(100, 120) === 20 && H.by(100, 300) === 50 && H.by(100, 10) === -50 && H.by(0, 50) === 0 && H.by(80, 90) === 13, "by: the per cent a dragged mark stands for, whole, within the limits; a figure of zero gives nothing");
check(J(H.marks({ North: 12, "": 5, South: 0, "<b>": 3, East: 90 })) === J({ North: 12, b: 3, East: 50 }), "marks: by name, no empty name, no zero, clamped, no markup", J(H.marks({ North: 12, "": 5, South: 0, "<b>": 3, East: 90 })));
const q = { keys: ["a", "b", "c"], v: { a: 100, b: 200, c: null } }, nm = { a: "North", b: "South", c: "East" };
const w = H.what(q, { name: (k) => nm[k], marks: { South: 10 } });
check(w.v.a === 100 && Math.abs(w.v.b - 220) < 1e-9 && w.total === 320 && w.real === 300 && J(w.moved) === J([["South", 10]]) && !("c" in w.v), "what: the moved member's figure follows its per cent, the total follows, the real total beside it", J(w));
const w2 = H.what(q, { name: (k) => nm[k], marks: { South: 10 }, f: 1.1 });
check(Math.abs(w2.total - 352) < 1e-9, "what: on top of the tile's own factor, one factor (no second scenario)");
check(J(H.moves([["A", "B", 10.004], ["A", "A", 5], ["A", "B", -1], ["", "B", 3], "x", ["A", "C", "7"]])) === J([["A", "B", 10], ["A", "C", 7]]), "moves: cleaned by name, from one to another, an amount above zero");
const v = { A: 100, B: 50, C: 0 };
let p = H.pour([], "A", "B", 30, v); p = H.pour(p.m, "A", "B", 20, v);
check(J(p.m) === J([["A", "B", 50]]) && p.got === 20, "pour: the same pair poured again adds to its last move", J(p));
const after = H.poured(v, p.m); const sum = (o) => Object.keys(o).reduce((s, k) => s + o[k], 0);
check(after.A === 50 && after.B === 100 && sum(after) === sum(v), "poured: the total never changes", J(after));
let p2 = H.pour(p.m, "A", "C", 500, v);
check(p2.got === 50 && H.poured(v, p2.m).A === 0 && H.pour(p2.m, "A", "B", 1, v).got === 0 && H.pour([], "A", "Z", 5, v).got === 0, "pour: never more than the mark still holds; nothing into a member that is not there");
check(J(H.table({ "chargeback|k1": [["A", "B", 3]], "bad key": [["A", "B", 3]], "p|k2": [] })) === J({ "chargeback|k1": [["A", "B", 3]] }), "table: the plans' own table, by page and chart, empty rows dropped");
check(H.under(12, 0, 600) === 0 && H.under(12, 599, 600) === 11 && H.under(12, 260, 600) === 5 && H.under(12, 900, 600) === 11 && H.under(0, 5, 100) === -1, "under: the period under the pointer, kept within the chart");
const f = (x) => String(Math.round(x));
check(H.says({ kind: "what", total: 320, real: 300, fmt: f }) === "What if 320 \u00b7 really 300, +20" && H.says({ kind: "plan", n: 2, total: 150, fmt: f }) === "Plan, not data: 2 moves \u00b7 the total stays 150", "says: a what-if and a plan said as such, not data");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
