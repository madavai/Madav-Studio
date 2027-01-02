// Callouts on data points (plan step Y2): node tools/check-callouts.mjs
// templates/callouts.js (PORTAL.callouts) is pure but for `lay` (the notes laid over a chart's drawing). Read here with the canvas (its
// one naming rule, `partName`), it must clean a chart's notes (a point once, two lines at most, six at most), say which notes stand and
// how many are hidden by the points a drawing holds ("Hide, come back"), and place a note for any chart form inside the chart's box.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
const CANVAS = fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });
const W = {}; new Function("window", "globalThis", CANVAS)(W, W); new Function("window", "globalThis", read("templates", "callouts-kept-note-notes.js") + read("templates", "callouts.js"))(W, W);
const CO = W.PORTAL.callouts, SRC = read("templates", "callouts.js"), pure = read("..", "packages", "ground-values", "src", "callouts-kept-note-notes.ts") + read("templates", "callouts-kept-note-notes.js") + SRC.slice(0, SRC.indexOf("// ---- the drawing"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
// 1. clean
check(J(CO.clean([{ p: " 2026-03 ", t: "Peak  month", x: 1 }])) === J([{ p: "2026-03", t: "Peak month" }]), "a note kept: its point by the canvas's naming rule, its words; anything else dropped");
check(CO.clean([{ p: "a", t: "one\ntwo\nthree" }])[0].t === "one\ntwo" && CO.clean([{ p: "a", t: "<b>x</b>" }])[0].t === "b x /b", "two lines at most; no markup");
check(CO.clean([{ p: "a", t: "" }, { p: "", t: "x" }]) === null && CO.clean("x") === null, "a note with no point or no words is no note");
check(CO.clean([{ p: "a", t: "1" }, { p: "a", t: "2" }]).length === 1 && CO.clean(Array.from({ length: 9 }, (_, i) => ({ p: "p" + i, t: "n" }))).length === 6, "a point holds one note; six notes at most");
check(CO.clean([{ p: "a", t: "x".repeat(200) }])[0].t.length === CO.LIM.t, "the words cut to the limit");
// 2. ways: hide, come back
const co = [{ p: "2026-02", t: "A" }, { p: "2026-03", t: "B" }];
check(J(CO.ways(co, ["2026-01", "2026-02", "2026-03"])) === J({ on: [{ p: "2026-02", t: "A", i: 0 }, { p: "2026-03", t: "B", i: 1 }], hid: 0 }), "every point there: every note stands");
check(J(CO.ways(co, ["2026-03"])) === J({ on: [{ p: "2026-03", t: "B", i: 1 }], hid: 1 }) && CO.ways(co, []).hid === 2, "a point filtered out: its note hides and is counted; back, it stands again");
// 3. place: any chart form, inside the box
const box = { w: 400, h: 300 }, N = { w: 120, h: 24 };
const col = CO.place({ box, mark: { x: 100, y: 150, w: 20, h: 140 }, note: N });
check(col.side === "above" && col.y + col.h <= 150 && col.ay === col.y + col.h && col.bx >= 100 && col.bx <= 120 && col.by === 150, "a column: the note above it, its arrow from the note's foot to the column's top", J(col));
const tall = CO.place({ box, mark: { x: 100, y: 10, w: 20, h: 280 }, note: N });
check(tall.side === "below" && tall.y >= 4 && tall.y + tall.h <= box.h - 4, "a column as tall as the chart: below its top, inside the box", J(tall));
const bar = CO.place({ box, mark: { x: 10, y: 100, w: 150, h: 18 }, note: N });
check(bar.side === "right" && bar.x >= 160 && bar.ax === bar.x && bar.bx === 160, "a bar lying down: the note to its right, the arrow from its left edge to the bar's end", J(bar));
const edge = CO.place({ box, mark: { x: 385, y: 200, w: 12, h: 80 }, note: N });
check(edge.x + edge.w <= box.w - 4 && edge.x >= 4, "a point at the chart's edge: the note kept inside the box", J(edge));
const two = CO.place({ box, mark: { x: 100, y: 150, w: 20, h: 140 }, note: N, taken: [col] });
check(!(two.x < col.x + col.w && col.x < two.x + two.w && two.y < col.y + col.h && col.y < two.y + two.h), "a second note does not lie on the first", J([col, two]));
check(J(CO.place({ box, mark: { x: 100, y: 150, w: 20, h: 140 }, note: N })) === J(col), "the same chart, the same place: a fixed rule");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
