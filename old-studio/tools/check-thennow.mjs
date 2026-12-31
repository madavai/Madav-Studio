// Then and now (plan step Y5): node tools/check-thennow.mjs
// templates/thennow.js (PORTAL.thenNow) is pure but for `lay` (it draws the chart twice). Read here alone, it must clean what is kept,
// offer the page's years and months, and pick the two periods by its own rule where none is chosen.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "thennow.js"), "utf8"), W = {};
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "thennow-years-months-may.js"), "utf8") + SRC)(W, W);
const T = W.PORTAL.thenNow, J = JSON.stringify, pure = fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "thennow-years-months-may.ts"), "utf8") + SRC.slice(0, SRC.indexOf("// ---- the drawing"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
check(J(T.clean({ a: "2025", b: "2026-03", c: 1 })) === J({ a: "2025", b: "2026-03" }) && J(T.clean({ a: "x", b: "2025" })) === J({ b: "2025" }) && J(T.clean(1)) === "{}" && T.clean("x") === null && J(T.clean({ a: "2025", b: "2025" })) === J({ a: "2025" }), "clean: a month or a year each; anything else dropped; the same period twice once");
const M2 = ["2025-01", "2025-02", "2026-01", "2026-03"], M1 = ["2026-03", "2026-01", "2026-02"];
check(J(T.periods(M2).map((p) => p.k)) === J(["2025", "2026", "2025-01", "2025-02", "2026-01", "2026-03"]) && T.periods(M2)[2].n === "Jan 2025" && J(T.periods(M1).map((p) => p.k)) === J(["2026-01", "2026-02", "2026-03"]), "periods: the years (where there are two or more), then the months, in order");
const p2 = T.pick(M2, {}), p1 = T.pick(M1, null);
check(p2.a.k === "2025" && p2.b.k === "2026" && J(p2.b.m) === J(["2026-01", "2026-03"]) && p1.a.k === "2026-01" && p1.b.k === "2026-03", "pick: none chosen, the first year against the latest, else the first month against the latest");
check(T.pick(M2, { a: "2025-02", b: "2026" }).a.k === "2025-02" && T.pick(M2, { a: "2019" }).a.k === "2025" && T.pick(["2026-01"], {}) === null, "pick: what is chosen where the page holds it; a period it does not hold: the rule's own; one month: none");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
