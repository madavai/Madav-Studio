// Hold to see the working (plan step TD7): node tools/check-working.mjs
// templates/working.js (PORTAL.working) is pure but for `hold` (the screen part). Read here with the register's frames (templates/register.json,
// cleaned by PORTAL.register), it must say a figure's working in three languages from values alone: its figure and how it is counted, how many
// lines, its file and months, the filters in force (its own, or the page's, or none), and write a count of lines in each language's way.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const G = { PORTAL: {} }; G.window = G; G.self = G; G.globalThis = G;
new Function("window", "globalThis", read("templates/register-json-sentence-patterns-names.js"))(G, G); new Function("window", "globalThis", read("templates/register-descriptions.js"))(G, G); new Function("window", "globalThis", read("templates/register.js"))(G, G);
G.PORTAL.register.take(JSON.parse(read("templates/register.json")));
new Function("window", "globalThis", read("templates/working-said-sentences.js"))(G, G); new Function("window", "globalThis", read("templates/working.js"))(G, G);
const W = G.PORTAL.working, F = G.PORTAL.register.reg.frames, J = JSON.stringify;
const SRC = read("templates/working.js"), pure = SRC.slice(0, SRC.indexOf("// ---- the screen part")) + read("../packages/ground-words/src/working-said-sentences.ts");
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|fetch)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
const w = { v: "€55.2M", how: "sum", m: "Amount", n: 1284, file: "2026.xlsx", when: "2026-01 to 2026-10", f: ["Year: 2026", "CoE: DCB"] };
const en = W.say(w, { frames: F.en, lang: "en" });
check(en.head === "Amount" && J(en.lines) === J(["€55.2M = the sum of Amount over 1,284 rows.", "From 2026.xlsx, 2026-01 to 2026-10.", "Filters in force: Year: 2026 · CoE: DCB."]), "English: the figure and its sum, its rows, its file and months, the filters", J(en));
const fr = W.say(Object.assign({}, w, { how: "avg", n: 1 }), { frames: F.fr, lang: "fr" });
check(fr.lines[0] === "€55.2M = la moyenne de Amount sur une ligne." && /^Filtres en vigueur/.test(fr.lines[2]), "French: an average over one line, the filters", J(fr));
const es = W.say(Object.assign({}, w, { how: "count", f: [], file: "" }), { frames: F.es, lang: "es" });
check(J(es.lines) === J(["€55.2M = Amount, cada uno contado una vez, en 1.284 filas.", "Filtros vigentes: ninguno."]), "Spanish: a count, no file said where there is none, no filter", J(es));
const own = W.say(Object.assign({}, w, { own: true, f: ["Region: Europe"], how: "ratio" }), { frames: F.en, lang: "en" });
check(/worked out from the totals/.test(own.lines[0]) && own.lines[2] === "Its own filters, whatever the page says: Region: Europe.", "its own filters are said as its own; a share worked out from totals", J(own));
check(W.rows(1234567, "en") === "1,234,567" && W.rows(1234567, "es") === "1.234.567" && W.rows(1234, "fr") === "1\u202f234", "a count of lines in each language's way");
check(!/[<>]/.test(J(W.say({ v: "<b>1</b>", m: "x<i>", n: 2, how: "bogus" }, { frames: F.en }))) && /the sum of/.test(W.say({ v: "1", m: "x", n: 2, how: "bogus" }, { frames: F.en }).lines[0]), "no markup passes; an unknown way of counting is said as a sum");
["en", "fr", "es"].forEach((l) => check(["workSum", "workAvg", "workCount", "workRatio", "workIs", "workRows", "workRow", "workFrom", "workFrom0", "workF", "workF0", "workOwn"].every((k) => F[l][k] && F[l][k].length > 3), "the register's frames for the working stand in " + l + " (kept by its cleaner)"));
check(/W\.hold\(grid/.test(read("templates/views/lib/widgets/reading.js")) && /W\.hold\(layer/.test(read("templates/views/lib/slide.js")), "a dashboard's tiles and a slide's live charts and blocks ask the one hold");
check(/coreOk\("work"\)/.test(read("templates/views/lib/widgets/reading.js")) && /allowed\("work", "slides"\)/.test(read("templates/views/lib/slide.js")), "both ask the core engine's row `work`");
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
