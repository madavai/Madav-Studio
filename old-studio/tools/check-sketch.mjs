// Sketch to slide (plan step F17): node tools/check-sketch.mjs
// templates/sketch.js (PORTAL.sketch) is pure: read here alone, a rough stroke must be read as what it is (a line, a round, a box, a
// triangle, a diamond, a corner, a point, a wave), strokes that touch must be one drawing, each drawing must be read as the first of the
// thirteen it is, what is not read must be left, and a chart must be filled from a page's figures by rule. The strokes here are drawn
// by rule with a hand's wobble (a sine, never chance), so the same check always gives the same answer.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), W = {}, SRC = read("sketch-strokes-read.js") + read("sketch.js");
new Function("window", "globalThis", SRC)(W, W); new Function("window", "globalThis", read("blocks.js"))(W, W); new Function("window", "globalThis", read("register-json-sentence-patterns-names.js"))(W, W); new Function("window", "globalThis", read("register-descriptions.js"))(W, W); new Function("window", "globalThis", read("register.js"))(W, W);
const S = W.PORTAL.sketch, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|setTimeout)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance");
check(S.KINDS.length === 13 && S.CHARTS.every((k) => S.KINDS.indexOf(k) >= 0) && S.KINDS.every((k) => S.NAMES[k]), "thirteen readings, each with its words; five of them charts");
// a hand's wobble: every point pushed a little off its way, by a sine of where it stands
const wob = (pts, amt = 0.025) => pts.map((p, i) => [p[0] + amt * Math.sin(i * 1.7), p[1] + amt * Math.cos(i * 2.3)]);
const seg = (a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
const poly = (...c) => c.slice(1).reduce((out, p, i) => out.concat(seg(c[i], p).slice(1)), [c[0]]);
const line = (a, b) => wob(seg(a, b));
const box = (x, y, w, h) => wob(poly([x, y], [x + w, y], [x + w, y + h], [x, y + h], [x + 0.03, y + 0.04]));
const tri = (x, y, w, h) => wob(poly([x + w / 2, y], [x + w, y + h], [x, y + h], [x + w / 2 - 0.03, y + 0.05]));
const dia = (x, y, w, h) => wob(poly([x + w / 2, y], [x + w, y + h / 2], [x + w / 2, y + h], [x, y + h / 2], [x + w / 2 - 0.04, y + 0.03]));
const round = (cx, cy, rx, ry, turn = 6.2) => wob(Array.from({ length: 41 }, (_, i) => [cx + rx * Math.cos(0.4 + turn * i / 40), cy + ry * Math.sin(0.4 + turn * i / 40)]), 0.02);
const wave = (x, y, w, h) => wob(Array.from({ length: 41 }, (_, i) => [x + w * i / 40, y + h / 2 - (h / 2) * Math.sin(i / 40 * 9) * (0.5 + i / 80)]), 0.015);
const k = (s) => S.what(s).k;
check(k(line([1, 1], [4, 1.1])) === "h" && k(line([1, 1], [1.1, 3])) === "v" && k(line([1, 1], [3, 3])) === "d", "a stroke: a line across, a line up, a slanted line", J([k(line([1, 1], [4, 1.1])), k(line([1, 1], [1.1, 3])), k(line([1, 1], [3, 3]))]));
check(k(box(1, 1, 3, 2)) === "box" && k(box(1, 1, 0.5, 2.2)) === "box" && k(box(2, 2, 1, 1)) === "box", "a stroke: a box, tall, wide or square", J([k(box(1, 1, 3, 2)), k(box(1, 1, 0.5, 2.2)), k(box(2, 2, 1, 1))]));
check(k(round(3, 3, 1, 1)) === "round" && k(round(3, 3, 1.6, 0.9)) === "round" && k(round(3, 3, 1, 1, 6.6)) === "round", "a stroke: a round, an oval, one that overlaps its start", J([k(round(3, 3, 1, 1)), k(round(3, 3, 1.6, 0.9)), k(round(3, 3, 1, 1, 6.6))]));
check(k(tri(1, 1, 2, 1.8)) === "tri" && k(dia(1, 1, 2, 2)) === "dia" && k(dia(1, 1, 2.6, 1.6)) === "dia", "a stroke: a triangle, a diamond", J([k(tri(1, 1, 2, 1.8)), k(dia(1, 1, 2, 2)), k(dia(1, 1, 2.6, 1.6))]));
check(k(wob(poly([1, 1], [1, 3], [4, 3]))) === "ell" && k(wob(poly([1, 1], [1.6, 1.5], [1, 2]))) === "vee" && k(wave(1, 1, 4, 1.5)) === "wave", "a stroke: a corner (two axes), a point, a wave", J([k(wob(poly([1, 1], [1, 3], [4, 3]))), k(wob(poly([1, 1], [1.6, 1.5], [1, 2]))), k(wave(1, 1, 4, 1.5))]));
check(k([[1, 1], [1.01, 1.01]]) === "dot" && k([]) === "dot" && k(wob(poly([1, 1], [2, 3], [1.2, 1.4], [3, 2], [1.5, 3]))) === "open", "a tap is nothing; a tangle is not read");
const as = (strokes) => { const r = S.read(strokes); return r.things.map((t) => t.as).join(",") + (r.left.length ? " left " + r.left.length : ""); };
const cols = [line([1, 3], [1, 2]), line([1.6, 3], [1.6, 1.2]), line([2.2, 3], [2.2, 1.6]), line([2.8, 3.02], [2.8, 0.9])];
check(as(cols) === "columns" && S.read(cols).things[0].n === 4, "four uprights side by side: a column chart", as(cols));
check(as(cols.concat([line([0.8, 3.1], [3.1, 3.1])])) === "columns" && as([box(1, 2, 0.4, 1), box(1.6, 1.2, 0.4, 1.8), box(2.2, 1.6, 0.4, 1.4)]) === "columns", "uprights on a ground line, or as tall boxes: a column chart still");
const bars = [line([1, 1], [3, 1]), line([1, 1.5], [3.8, 1.5]), line([1.02, 2], [2.2, 2])];
check(as(bars) === "bars" && as(bars.concat([line([0.9, 0.8], [0.9, 2.3])])) === "bars" && as([box(1, 1, 2, 0.35), box(1, 1.5, 3, 0.35)]) === "bars", "lying strokes from one side, with or without their axis: a bar chart", as(bars));
check(as([wave(1, 1, 4, 1.5)]) === "line" && as([wave(1.2, 1, 3.6, 1.4), wob(poly([1, 0.8], [1, 2.8], [5, 2.8]))]) === "line", "a wave, alone or over its axes: a line chart", as([wave(1.2, 1, 3.6, 1.4), wob(poly([1, 0.8], [1, 2.8], [5, 2.8]))]));
check(as([round(3, 3, 1, 1)]) === "oval" && as([round(3, 3, 1, 1), line([3, 3], [3.8, 2.5])]) === "pie" && as([round(3, 3, 1, 1), line([3, 3], [3.8, 2.5]), line([3, 3], [3, 2.1])]) === "pie" && as([round(3, 3, 1.2, 1.2), round(3, 3, 0.55, 0.55)]) === "ring",
  "a round: alone an oval, with lines inside a pie, with a round inside a ring", J([as([round(3, 3, 1, 1)]), as([round(3, 3, 1, 1), line([3, 3], [3.8, 2.5])]), as([round(3, 3, 1.2, 1.2), round(3, 3, 0.55, 0.55)])]));
const grid = [box(1, 1, 3, 2), line([1, 1.7], [4, 1.7]), line([1, 2.4], [4, 2.4]), line([2, 1], [2, 3]), line([3, 1], [3, 3])];
const hash = [line([1, 1.6], [4, 1.6]), line([1, 2.4], [4, 2.4]), line([2, 0.9], [2, 3.1]), line([3, 0.9], [3, 3.1])];
check(as(grid) === "table" && S.read(grid).things[0].rows === 3 && S.read(grid).things[0].cols === 3 && as(hash) === "table" && S.read(hash).things[0].rows === 3, "a box with lines across and up, or two and two crossing lines: a table of that many rows and columns", as(grid) + " / " + as(hash));
check(as([box(1, 1, 3, 2), line([1.3, 1.6], [3.6, 1.6]), line([1.3, 2.2], [3, 2.2])]) === "text" && as([box(1, 1, 3, 2)]) === "rect", "a box with lines across only: a text; a box alone: a rectangle");
check(as([tri(1, 1, 2, 1.8)]) === "triangle" && as([dia(1, 1, 2, 2)]) === "diamond", "a triangle; a diamond");
const arrR = [line([1, 2], [4, 2]), wob(poly([3.6, 1.7], [4, 2], [3.6, 2.3]))], arrL = [line([4, 2], [1, 2]), wob(poly([1.4, 1.7], [1, 2], [1.4, 2.3]))];
check(as(arrR) === "arrow" && !S.read(arrR).things[0].fh && as(arrL) === "arrow" && S.read(arrL).things[0].fh === 1 && as([line([1, 2], [4, 2])]) === "straight", "a line with a point at an end: an arrow that way; a line alone: a line", as(arrR) + " / " + as(arrL));
check(S.read([line([1, 3], [3, 1])]).things[0].fv === 1 && !S.read([line([1, 1], [3, 3])]).things[0].fv, "a line that rises keeps its way");
// drawings apart are read each on its own; what is not read is left, never lost
const page = cols.concat([round(7, 2, 1, 1), line([7, 2], [7.8, 1.6])], [wob(poly([1, 5], [2, 7], [1.2, 5.4], [3, 6], [1.5, 7]))]);
const R = S.read(page);
check(R.things.map((t) => t.as).join() === "columns,pie" && J(R.left) === J([6]) && J(R.things[0].ids) === J([0, 1, 2, 3]) && J(R.things[1].ids) === J([4, 5]), "drawings apart are read each on its own; a tangle is left as drawn", J(R));
check(R.things[0].box.x < 1.1 && R.things[0].box.w > 1.6 && R.things[1].box.x > 5.8, "each reading stands where it was drawn", J(R.things.map((t) => t.box)));
check(J(S.read(page)) === J(S.read(page)) && S.groups(page).length === 3, "the same strokes always give the same reading");
check(S.read([]).things.length === 0 && S.read(null).things.length === 0 && S.read([[["x", 1]], "no", [[1, 1]]]).things.length === 0, "nothing drawn, or what is no stroke: nothing read");
// a chart filled by rule
const A = { measures: [["amount", "Amount"], ["hours", "Hours"]], dims: [["month", "Month"], ["team", "Team"]], months: ["2026-01", "2026-02", "2026-03"] };
const A1 = { measures: [["amount", "Amount"]], dims: [["team", "Team"]], months: [] }, A2 = { measures: [["amount", "Amount"]], dims: [["month", "Month"]], months: ["2026-01", "2026-02"] };
check(J(S.fill("columns", A)) === J({ form: "columns", m: "amount", dims: ["month"] }) && J(S.fill("bars", A)) === J({ form: "bars", m: "amount", dims: ["team"] }) && J(S.fill("line", A)) === J({ form: "line", m: "amount", dims: ["month"] }) && J(S.fill("pie", A)) === J({ form: "pie", m: "amount", dims: ["team"] }) && S.fill("ring", A).form === "ring",
  "filled by rule: the first measure; columns and a line by month, bars and a pie by the first grouping");
check(J(S.fill("columns", A1).dims) === J(["team"]) && J(S.fill("pie", A2).dims) === J(["month"]) && S.fill("line", { measures: [["a", "A"]], dims: [] }) === null && S.fill("rect", A) === null && S.fill("bars", null) === null, "each the other way where its own is missing; nothing where there is neither; a shape has no figures");
check(S.CHARTS.every((c) => W.PORTAL.blocks.KINDS.indexOf(S.BLOCK[c]) >= 0), "where no page has figures: a living block of the gallery for each chart", J(S.BLOCK));
const RAW = JSON.parse(read("register.json")), reg = W.PORTAL.register.take(RAW), core = JSON.parse(read("../../packages/ground-switchboard/src/register-table.json")).core.rows.filter((r) => r.id === "sketch")[0];
check(["deck:sketch", "dash:sketch"].every((id) => reg.caps.some((c) => c.id === id && c.step === "F17" && c.words.fr.name && c.words.es.name)) && core && core.slides === "on" && core.dashboards === "on" && J(core.caps) === J(["deck:sketch", "dash:sketch"]), "described in the register for a slide and a dashboard, in three languages, step F17; its row of the core table switches both");
console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
