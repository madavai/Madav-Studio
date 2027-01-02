// A living sentence (plan step TD1): node tools/check-living.mjs
// templates/living.js (PORTAL.living) is pure but for `wire` (it makes the drawn words alive). Read here with the home's rule of writing a
// figure (templates/homeplan.js) and the canvas's (its formulas, `tcalc`), it must clean what is kept, find a text's figures, and work the
// sentence out: a moved figure written as it was written, a figure worked out by its formula, a pressed word stepped, a word worked out.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const parts = (dir) => read(path.join(dir, "parts.txt")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((n) => read(path.join(dir, n))).join("\n");
const G = { PORTAL: {} }; G.window = G; G.self = G; G.globalThis = G;
new Function("PORTAL", "window", "self", read("templates/canvas-model-rounding.js") + read("templates/cells-table-rules.js") + read("templates/cells-app-alone.js") + parts("templates/canvas"))(G.PORTAL, G, G);
for (const f of ["homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js"]) new Function("window", read("templates/" + f))(G);
for (const f of ["living-figures-read-worked.js", "living.js"]) new Function("window", "globalThis", read("templates/" + f))(G, G);
const L = G.PORTAL.living, C = G.PORTAL.canvas, J = JSON.stringify;
const SRC = read("templates/living.js"), pure = SRC.slice(0, SRC.indexOf("// ---- the drawing made alive")) + read("../packages/ground-formulas/src/living-figures-read-worked.ts");
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
// 1. clean
check(J(L.clean({ n: { 0: { mv: 1, lo: 0, hi: 200 }, 1: { fm: "=A1*1.2" }, 2: { fm: "A1" }, x: { mv: 1 } }, w: [{ t: "rises", ch: ["rises", "falls"] }, { t: "x", ch: ["x"] }], z: 1 })) === J({ n: { 0: { mv: 1, lo: 0, hi: 200 }, 1: { fm: "=A1*1.2" } }, w: [{ t: "rises", ch: ["rises", "falls"] }] }), "clean: a figure moved or worked out, a word with two choices or more; anything else dropped");
check(L.clean({ n: { 0: { fm: "=<script>" } } }) === null && L.clean("x") === null && L.clean({}) === null, "clean: a formula with markup, or nothing kept: null");
check(J(L.clean({ w: [{ t: "up", ch: ["down", "flat"] }] }).w[0].ch) === J(["up", "down", "flat"]), "clean: a word's own words are among its choices");
// 2. tokens
check(J(L.tokens("Spend of €151.1M grows 16% to 1,204 people").map((t) => t.t)) === J(["€151.1M", "16%", "1,204"]), "tokens: a text's figures in their order, as written");
// 3. work
const lv = { n: { 0: { mv: 1 }, 1: { fm: "=A1*1.1" } }, w: [{ t: "rises", ch: ["rises", "falls"] }, { t: "x", fm: "=IF(A2=1,\"more\",\"less\")" }] };
const r1 = L.work(lv, [{ t: "€80.0M", v: 80 }, { t: "€88.0M", v: 88 }], [{ i: 0 }, {}], C.tcalc);
check(r1.n[1].t === "€88.0M" && r1.w[0].t === "rises" && r1.w[1].t === "more", "work: a figure worked out by its formula, written as it was; a pressed word; a word worked out", J(r1));
const r2 = L.work(lv, [{ t: "€80.0M", v: 100 }, { t: "€88.0M", v: 88 }], [{ i: 1 }, {}], C.tcalc);
check(r2.n[0].t === "€100.0M" && r2.n[1].t === "€110.0M" && r2.w[0].t === "falls" && r2.w[1].t === "less", "work: moved, the figure written anew and what follows worked out again", J(r2));
const r3 = L.work({ n: { 1: { fm: "=A1/0" } } }, [{ t: "5", v: 5 }, { t: "7", v: 7 }], [], C.tcalc);
check(r3.n[1].t === "#DIV/0!", "work: a formula that cannot be worked out says so, as a table's cell does", J(r3));
check(J(L.range({ n: { 0: { mv: 1 } } }, 0, 80)) === J([0, 160, 1]) && L.range({ n: { 0: { mv: 1, lo: 10, hi: 20 } } }, 0, 15)[0] === 10, "range: none said, 0 to twice the figure; its own where kept");
check(L.read("-5%").v === -5 && L.name(2, 1) === "C1" && L.name(0, 2) === "A2", "read a negative figure; the names A1, B1… and A2…");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
