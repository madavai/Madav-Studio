// Two or three measures of a chart beside each other, and the colours a press on a legend's words puts away (step CP1a, points C1 and C4): node tools/check-beside.mjs
// templates/views/lib/widgets/beside.js (PORTAL.beside) read alone, with the exact sum it asks: what a chart keeps of its further measures, the figures as the
// drawings take them, what is left when a colour is put away and what the totals then say. That the app and the downloaded page draw it alike is tools/charts-file.js.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said == null ? "" : "  (" + J(said) + ")")); if (!ok) bad++; };
const SRC = read("views/lib/widgets/beside.js"), bare = (read("../../packages/ground-counting/src/beside-figures-several-measures.ts") + SRC).replace(/\/\/.*$/gm, ""), P = { exact: { add: (a, b) => Math.round(((a || 0) + b) * 1e4) / 1e4 } }; new Function("PORTAL", "window", "document", read("views/lib/widgets-beside-figures-several-measures.js") + SRC)(P, { PORTAL: P }, {}); const B = P.beside;
check(!/window|localStorage|innerHTML|Date\b|env\.|LIVE/.test(bare), "it names no window, no store, no clock and no engine");
const has = (k) => /^m\d$/.test(k), d = (x) => Object.assign({ form: "columns", m: "m0", split: "", xm: ["m1"] }, x);
check(J(B.keep(["m1", "m0", "m1", "zz", "m2", "m3"], "m0", has)) === J(["m1", "m2"]) && J(B.keep("m1", "m0", has)) === "[]", "the further measures: known ones, none twice, never the first, two at most");
check(["columns", "bars", "line", "area", "radar"].every((f) => B.on(d({ form: f }))) && !B.on(d({ form: "pie" })) && !B.on(d({ form: "table" })) && !B.on(d({ split: "d1" })) && !B.on(d({ xm: [] })) && !B.on(null), "columns, bars, a line, an area and a radar show them; never one split by colour, nor a table, whose further columns have the same name");
const m = (n) => ({ label: n, fmt: String, full: (v) => v + " " + n }), q0 = { m: m("Sales"), keys1: ["a", "b", "~"], keys2: [], v1: { a: 10, b: -4, "~": 3 }, cell: {}, total: 9 };
const q = B.cube(q0, [{ m: m("Cost"), v1: { a: 6, "~": 2 } }]);
check(J(q.keys2) === J(["=0", "=1"]) && B.name("=0") === "Sales" && B.name("=1") === "Cost" && q.cell["a|=1"] === 6 && !("b|=1" in q.cell) && q.ms["=1"].label === "Cost" && q0.keys2.length === 0, "each measure is a colour by its name; a figure that is not there stays missing, never a nought; what was handed in is not written", q);
check(B.rest(q0)("a") === "a" && B.rest(q0)("c") === "~" && B.rest({ keys1: ["a"] }) === null, "where only the largest stand apart, the others of every measure are the same ones");
const s = { m: m("Sales"), keys1: ["a", "b"], keys2: ["x", "y", "z"], v1: { a: 0.6, b: 5 }, total: 5.6, cell: { "a|x": 0.1, "a|y": 0.2, "a|z": 0.3, "b|x": 5 } }, c = B.cut(s, { x: 1 });
check(J(c.keys2) === J(["y", "z"]) && J(c.all2) === J(["x", "y", "z"]) && c.v1.a === 0.5 && c.v1.b === null && c.total === 0.5 && c.off && s.total === 5.6, "a colour put away: the totals are those of what shows, exactly; a member with nothing left says no figure", c);
check(!B.cut(s, {}).off && B.cut(s, {}).total === 5.6 && !B.cut(s, { x: 1, y: 1, z: 1 }).off && B.cut(s, { x: 1 }, () => ({ v1: { a: 7 }, total: 7 })).total === 7, "nothing put away, or all of them: the chart as it was; what does not add up is counted again by the place");
const h = {}; B.flip(h, "x", s.keys2); const h1 = J(h); B.flip(h, "x", s.keys2); const h2 = J(h); ["x", "y", "z"].forEach((k) => B.flip(h, k, s.keys2)); check(h1 === '{"x":1}' && h2 === "{}" && J(h) === "{}", "a second press brings it back; the last one that shows brings them all back", [h1, h2, h]);
check(B.left(c, (k) => k.toUpperCase()) === "Hidden: X. The totals leave it out." && B.left(B.cut(s, { x: 1, y: 1 }), (k) => k) === "Hidden: x, y. The totals leave them out." && B.left(B.cut(q, { "=0": 1 }), B.name) === "Hidden: Sales." && B.left(s, String) === "", "one quiet line says what is away and that the totals leave it out");
const y0 = { m: m("Sales"), keys1: ["01", "03", "12"], keys2: ["2024", "2025"], v1: { "01": 40, "03": 80, 12: 140 }, cell: { "12|2024": 140, "01|2025": 40, "03|2025": 80 } }, y1 = B.years(y0, ["01", "02", "03", "12"], m("Sales"));
check(J(y1.keys1) === J(["01", "02", "03", "12"]) && Object.keys(y1.ms).join() === "2024,2025" && y1.cell["02|2025"] === undefined && y0.keys1.length === 3, "years beside each other (step CP1b): every month of a year has its place, one with no figure stays empty, never nought", y1);
const sh = read("shell.html"); check(sh.indexOf("widgets/beside.js", sh.indexOf('id="viewer-src"')) > 0 && /^beside\.js$/m.test(read("views/lib/widgets/parts.txt")), "the app and a downloaded file read the same one");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
