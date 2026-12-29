// Live figures in sentences (plan step Y1): node tools/check-figs.mjs
// templates/figs.js (PORTAL.figs) is pure but for `now` (it asks a page's engine) and `paint`/`mark` (a drawn figure written anew). Read
// here alone with the phrase box's reader, it must clean a figure's values (anything else dropped), keep a figure once in a paragraph and
// spell the paragraph from its runs, give the menu's list with this dashboard first, find by words, and say a figure as its page writes it.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const W = {}; for (const f of ["phrase.js", "figs-dates-clock.js", "figs.js"]) new Function("window", "globalThis", read("templates", f))(W, W);
const F = W.PORTAL.figs, PH = W.PORTAL.phrase, J = JSON.stringify;
const SRC = read("templates", "figs.js"), pure = SRC.slice(0, SRC.indexOf("// the one impure rule"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
// 1. clean
const k = { m: "amount", dims: [], form: "figs", title: "Spend" };
check(J(F.clean({ from: "chargeback", kpi: k, i: "fab12c", x: 1 })) === J({ from: "chargeback", kpi: k, i: "fab12c" }), "a figure's values kept: its page, its description, its id; anything else dropped");
check(F.clean({ from: "bad key!", kpi: k }) === null && F.clean({ from: "chargeback" }) === null && F.clean({ from: "chargeback", kpi: [1] }) === null && F.clean("x") === null, "no page, no description or a page that is no key: no figure");
check(!("i" in F.clean({ from: "p", kpi: k, i: "<b>" })), "an id that is not one is left out");
check(F.clean({ from: "p", kpi: { t: "x".repeat(30000) } }) === null, "a description longer than a chart's is refused");
// 2. text: as its page writes it
check(F.text({ all: { v: 1, s: "€151.1M" } }) === "€151.1M" && F.text(null) === null && F.text({ all: { s: "" } }) === null && F.text({ all: { s: "a\u0001b" } }) === "a b", "a figure says what its page writes (`all.s`), nothing where the page gives nothing");
// 3. live
const fg = { from: "chargeback", kpi: k, i: "fab12c" };
const ps = [{ t: "Spend is €80M now", runs: [{ t: "Spend is " }, { t: "€80M", fg }, { t: " now" }] }, { t: "plain" }];
const L1 = F.live(ps, () => "€151.1M");
check(L1[0].t === "Spend is €151.1M now" && L1[0].runs[1].t === "€151.1M" && L1[1] === ps[1] && ps[0].t === "Spend is €80M now", "live: each figure as its page writes it now, the paragraph spelled from its runs; the others untouched; nothing changed in place");
check(F.live(ps, () => null)[0].t === "Spend is €80M now", "live: where the page is not at hand the kept words stand");
const split = [{ t: "€8x0M", runs: [{ t: "€8", fg }, { t: "x", b: 1 }, { t: "0M", fg }] }];
check(J(F.live(split, () => "€151.1M")[0].runs.map((r) => r.t)) === J(["€151.1M", "x"]), "live: a figure typed inside is kept once in its paragraph");
// 4. of
check(J(F.of(ps.concat([{ t: "a", runs: [{ t: "a", fg }] }])).map((x) => x.fg.i)) === J(["fab12c"]), "of: the figures of a text, each once");
// 5. entries: this dashboard first
const pages = [["chargeback", "Chargeback", false], ["page-ab12", "Sales", true]], tiles = (k) => k === "chargeback" ? [{ name: "Spend", spec: { from: k, kpi: k } }] : [{ name: "Revenue", spec: { from: k, kpi: {} } }, { name: "", spec: {} }];
const E1 = F.entries(pages, tiles, "page-ab12"), E2 = F.entries(pages, tiles, "");
check(E1.map((x) => x.name).join() === "Revenue,Spend" && E1[0].here && !E1[1].here && E2.map((x) => x.name).join() === "Spend,Revenue", "entries: every KPI of every page, this dashboard's first, then the pages in their order; a tile with no name left out");
// 6. find
check(J(F.find(E2, "revenues", PH.words).map((x) => x.name)) === J(["Revenue"]) && F.find(E2, "sal", PH.words).length === 1 && F.find(E2, "", PH.words).length === 2 && F.find(E2, "nothing", PH.words).length === 0, "find: by the phrase box's own fold and stem, a word's start, the page's name too");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
