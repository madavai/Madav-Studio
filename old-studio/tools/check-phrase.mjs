// The phrase box's reader (plan step L6): node tools/check-phrase.mjs
// templates/phrase.js (PORTAL.phrase) is pure: no page, no screen, no model. Read here alone with the register (and its suggestion rules),
// it must read many phrases in English, French and Spanish into the readings expected (a block or a chart form, a measure, the
// groupings, the period, a target, the page), the mock's five tries as the mock says them, say plainly what it does not understand and
// place nothing then, give the same reading for the same words every time, suggest only known words while a word is typed, and read a
// capability added to a test copy of the register (with its description) without a line of its code changed. Run by tests/test_phrase.py.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const J = JSON.stringify;
const W = {}; for (const f of ["homeplan.js", "motion.js", "recipes.js", "looks.js", "blocks.js", "register-json-sentence-patterns-names.js", "register-descriptions.js", "register.js", "phrase.js"]) new Function("window", "globalThis", read("templates", f))(W, W);
const R = W.PORTAL.register, PH = W.PORTAL.phrase, CUT = W.PORTAL.cutRegisterJsonSentencePatternsNames, BARE = JSON.parse(read("templates", "register.json")), RAW = Object.assign({ frames: CUT.REGISTER_FRAMES, data: CUT.REGISTER_DATA, phrase: CUT.REGISTER_PHRASE }, BARE), reg = R.take(BARE);
const SRC = read("templates", "phrase.js");
check(!/\b(document|window\.|localStorage|querySelector|addEventListener|getComputedStyle|Date|Math\.random|fetch|XMLHttpRequest)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the reader names no page, no screen, no store, no clock, no chance and no network: values only");
check(!/\b(model|llm|openai|anthropic|embedding)\b/i.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "no model anywhere in the reader");

// ---- the data's own names, as the editing screen hands them in (the sample's pages, in short; French and Spanish as the app says them)
const n = (en, fr, es) => ({ en, fr: fr || en, es: es || en });
const MONTHS = (from, count) => { const out = [], [y0, m0] = from.split("-").map(Number); for (let i = 0; i < count; i++) { const y = y0 + Math.floor((m0 - 1 + i) / 12), m = ((m0 - 1 + i) % 12) + 1, d = new Date(Date.UTC(y, m - 1, 15));
  out.push({ k: y + "-" + String(m).padStart(2, "0"), n: ["en", "fr", "es"].flatMap((l) => [new Intl.DateTimeFormat(l, { month: "long", timeZone: "UTC" }).format(d), new Intl.DateTimeFormat(l, { month: "short", timeZone: "UTC" }).format(d)]) }); } return out; };
const COUNTRIES = ["France", "Germany", "India", "Spain", "United States"].map((x) => ({ k: x, n: x }));
const DATA = { pages: [
  { id: "chargeback", measures: [{ k: "amount", n: n("Amount", "Montant", "Importe") }, { k: "hours", n: n("Hours", "Heures", "Horas") }, { k: "people", n: n("Resources", "Ressources", "Recursos") }, { k: "rate", n: n("Cost per hour", "Coût par heure", "Coste por hora") }, { k: "ccs", n: n("Cost centres") }],
    dims: [{ k: "month", n: n("Month", "Mois", "Mes") }, { k: "coe", n: n("CoE"), mem: [{ k: "Finance", n: "Finance" }, { k: "Supply", n: "Supply" }] }, { k: "cc", n: n("Cost centre") }, { k: "country", n: n("Country", "Pays", "País"), mem: COUNTRIES }, { k: "vendor", n: n("Vendor", "Fournisseur", "Proveedor") }, { k: "type", n: n("Employee type") }],
    months: MONTHS("2026-01", 10) },
  { id: "ops-team", measures: [{ k: "people", n: n("People") }, { k: "cost", n: n("Chargeback cost", "Coût refacturé", "Coste refacturado") }, { k: "hours", n: n("Hours charged", "Heures imputées", "Horas imputadas") }],
    dims: [{ k: "country", n: n("Country", "Pays", "País"), mem: COUNTRIES }, { k: "coe", n: n("CoE") }, { k: "leader", n: n("Leader") }], months: [] },
  { id: "ops-run", measures: [{ k: "tickets", n: n("Tickets") }, { k: "cost", n: n("Chargeback cost", "Coût refacturé", "Coste refacturado") }, { k: "hours", n: n("Hours charged", "Heures imputées", "Horas imputadas") }],
    dims: [{ k: "month", n: n("Month", "Mois", "Mes") }, { k: "year", n: n("Year", "Année", "Año") }, { k: "type", n: n("Type", "Type", "Tipo"), mem: [{ k: "Incident", n: "Incident" }, { k: "Request", n: "Request" }] }, { k: "coe", n: n("CoE") }, { k: "cluster", n: n("Cluster") }],
    months: MONTHS("2024-01", 35) },
] };
const O = (lang, more) => Object.assign({ reg, lang, data: DATA }, more || {});
const said = (r) => ({ b: r.block && r.block.id, how: r.block && r.block.how, from: r.from, m: r.m, by: r.by, mo: r.month, per: r.per && { kind: r.per.kind, n: r.per.keys.length, first: r.per.keys[0], last: r.per.keys[r.per.keys.length - 1] }, f: r.f, tg: r.tg, top: r.top, not: r.not });
// a reading checked against what is expected (only the fields named)
function expect(text, lang, want, name) {
  const r = PH.read(text, O(lang)), s = said(r), ok = Object.keys(want).every((k) => J(s[k]) === J(want[k]));
  check(ok, name || lang + ": \"" + text + "\" reads " + J(want), J(s)); return r;
}

// ---- 1. the mock's five tries (docs/history/mocks/living-slides-mock.html, section 6; deleted in step CL1, in git history at d5fbc6c1), read as the mock says them
expect("racing bars of cost by CoE by month", "en", { b: "living:race", how: "named", from: "ops-run", m: "cost", by: ["coe"], mo: true, not: [] }, "the mock's phrase: racing bars, of the chargeback cost, by CoE, over the months (its page the one that holds all three)");
expect("flow of tickets by type", "en", { b: "living:flow", from: "ops-run", m: "tickets", by: ["type"], mo: false, not: [] }, "the mock's try: a flow of tickets by type");
expect("map of people by country over months", "en", { b: "living:map", from: "chargeback", m: "people", by: ["country"], mo: true, not: [] }, "the mock's try: a map that breathes, of people by country over the months");
expect("count hours", "en", { b: "living:count", from: "chargeback", m: "hours", by: [], not: [] }, "the mock's try: a counting figure of the hours");
const fw = expect("make it sparkle like fireworks", "en", { b: null, m: null, not: ["sparkle", "fireworks"] }, "the mock's try it cannot do: \"make it sparkle like fireworks\" is refused plainly, its unknown words named, nothing placed");
check(fw.ok === false && !fw.block, "a phrase that names no block and no measure places nothing", J(said(fw)));

// ---- 2. many phrases, English
expect("columns of cost by month", "en", { b: "form:columns", m: "cost", by: [], mo: true, not: [] });
expect("bars of hours by vendor", "en", { b: "living:race", from: "chargeback", m: "hours", by: ["vendor"], not: [] }, "\"bars\" names Racing bars first (the gallery's living blocks before the chart forms), Bars offered beside it");
check(PH.read("bars of hours by vendor", O("en")).block.alts.indexOf("form:bars") >= 0, "the forms that also fit are its alternatives (Bars beside Racing bars)", J(PH.read("bars of hours by vendor", O("en")).block));
expect("line chart of tickets by month", "en", { b: "form:line", from: "ops-run", m: "tickets", mo: true, not: [] });
expect("pie of hours by country", "en", { b: "form:pie", m: "hours", by: ["country"], not: [] });
expect("a gauge of hours to 5000", "en", { b: "living:count", m: "hours", tg: 5000, not: [] }, "a gauge names the counting figure and gauge, with its target");
expect("thermometer of amount target 250000", "en", { b: "living:thermo", m: "amount", tg: 250000, not: [] });
expect("progress rings of hours by country goal 1200", "en", { b: "living:rings", m: "hours", by: ["country"], tg: 1200, not: [] });
expect("racing bars of hours by country top 5", "en", { b: "living:race", by: ["country"], top: 5, not: [] });
expect("flow of hours by country by vendor", "en", { b: "living:flow", by: ["country", "vendor"], not: [] }, "two groupings: a flow's from and to");
expect("a timeline that plays of tickets", "en", { b: "living:line", from: "ops-run", m: "tickets", not: [] });
expect("before and after of hours by country", "en", { b: "living:wipe", m: "hours", by: ["country"], not: [] });
expect("tickets by type in 2025", "en", { b: "form:columns", how: "suggested", from: "ops-run", m: "tickets", by: ["type"], per: { kind: "year", n: 12, first: "2025-01", last: "2025-12" }, not: [] }, "no block named: the register's suggestion rules pick one from what the reading holds, said as suggested; the period a year");
expect("count tickets in the last 6 months", "en", { b: "living:count", m: "tickets", per: { kind: "last", n: 6, first: "2026-06", last: "2026-11" }, not: [] }, "the last six months of the page's own");
expect("columns of hours by month in march", "en", { b: "form:columns", m: "hours", mo: true, per: { kind: "months", n: 1, first: "2026-03", last: "2026-03" }, not: [] }, "a month named");
expect("map of hours for Germany", "en", { b: "living:map", m: "hours", f: { country: ["Germany"] }, not: [] }, "a member named: a filter on its grouping");
expect("funnel of hours by vendor", "en", { b: "living:funnel", not: [] });
expect("tree of hours by country by vendor", "en", { b: "living:tree", by: ["country", "vendor"] });
expect("scatter of hours by country", "en", { b: "form:scatter", m: "hours" });
expect("treemap of amount by vendor", "en", { b: "form:treemap", m: "amount", by: ["vendor"] });
expect("icons of people", "en", { b: "living:icons", m: "people" });
expect("wheel of stages", "en", { b: "living:wheel" });
expect("racing bars", "en", { b: "living:race", m: null, from: null, not: [] }, "a block alone: its figures come from where the gallery would seed them");
expect("racing bars of unicorns", "en", { b: "living:race", not: ["unicorns"] }, "what is not understood is named even when a block is read");

// ---- 3. French and Spanish
expect("barres en course du coût par CoE par mois", "fr", { b: "living:race", from: "ops-run", m: "cost", by: ["coe"], mo: true, not: [] });
expect("flux de tickets par type", "fr", { b: "living:flow", m: "tickets", by: ["type"], not: [] });
expect("une carte qui respire des heures par pays", "fr", { b: "living:map", m: "hours", by: ["country"], not: [] });
expect("colonnes des heures par mois", "fr", { b: "form:columns", m: "hours", mo: true, not: [] });
expect("un thermomètre du montant objectif 250000", "fr", { b: "living:thermo", m: "amount", tg: 250000, not: [] });
expect("tickets des 3 derniers mois", "fr", { m: "tickets", per: { kind: "last", n: 3, first: "2026-09", last: "2026-11" }, not: [] });
expect("barras en carrera del coste refacturado por CoE por mes", "es", { b: "living:race", from: "ops-run", m: "cost", by: ["coe"], mo: true, not: [] });
expect("flujo de tickets por tipo", "es", { b: "living:flow", m: "tickets", by: ["type"], not: [] });
expect("un mapa que respira de horas por país", "es", { b: "living:map", m: "hours", by: ["country"], not: [] });
expect("columnas de horas por mes en 2026", "es", { b: "form:columns", m: "hours", mo: true, per: { kind: "year", n: 10, first: "2026-01", last: "2026-10" }, not: [] });
expect("haz que brille como fuegos artificiales", "es", { b: null, not: ["brille", "fuegos", "artificiales"] }, "es: a phrase it cannot do is refused, its words named");

// ---- 4. the same words always give the same reading
const once = J(PH.read("racing bars of cost by CoE by month", O("en"))), all = [1, 2, 3, 4, 5].map(() => J(PH.read("racing bars of cost by CoE by month", O("en"))));
check(all.every((x) => x === once), "the same phrase gives the same reading every time");

// ---- 5. suggestions while typing: only known words (the register's names and synonyms, the data's names), the blocks first
const H = (t, l) => PH.hints(t, O(l || "en")).map((h) => h.t);
check(H("rac")[0] === "racing bars", "\"rac\" suggests racing bars", J(H("rac")));
check(H("racing bars of co").some((x) => /^Cost per hour|^Chargeback cost|^CoE|^Cost centre/.test(x)) && H("racing bars of co").every((x) => !/racing/i.test(x)), "after a block, a measure's or grouping's name is suggested (no second block first)", J(H("racing bars of co")));
check(H("flow of tickets by ty").indexOf("Type") >= 0, "\"by ty\" suggests the grouping Type", J(H("flow of tickets by ty")));
check(H("map of hours for Ger").indexOf("Germany") >= 0, "a member is suggested", J(H("map of hours for Ger")));
check(H("barres en co", "fr")[0] === "barres en course", "fr: \"barres en co\" suggests barres en course", J(H("barres en co", "fr")));
check(H("carrera de ba", "es").indexOf("carrera de barras") >= 0, "es: a synonym is suggested", J(H("carrera de ba", "es")));
check(!H("firewor").length && !H("racing bars ").length, "an unknown start suggests nothing; after a space nothing is pushed");
const hh = PH.hints("racing bars of co", O("en"))[0]; check(hh && hh.at === 15, "a suggestion says where the word it continues starts", J(hh));
const V = PH.vocab(O("en")), capIds = [...new Set(V.filter((e) => e.as === "cap").map((e) => e.ref))];
check(capIds.length === reg.caps.filter((c) => c.kind === "living" || c.kind === "form").length && V.filter((e) => e.as === "gram").length > 40, "the vocabulary is every living block and chart form of the register, with the register's small words", capIds.length);
check(PH.vocab(O("en", { only: ["living:race"] })).filter((e) => e.as === "cap").every((e) => e.ref === "living:race") && PH.read("map of hours", O("en", { only: ["living:race", "living:flow"] })).block === null, "a place reads only the capabilities it can make (`only`)");

// ---- 6. a capability added later with its description is read without touching the reader's code (a test copy of the register)
const RAW2 = JSON.parse(J(RAW)); RAW2.caps.push({ id: "living:whirl", kind: "living", words: { en: { name: "A whirl that turns", syn: ["swirl", "vortex"] }, fr: { name: "Une spirale qui tourne", syn: ["tourbillon"] }, es: { name: "Una espiral que gira", syn: ["remolino"] } }, needs: { data: ["measure", "grouping"] }, preview: { on: "slide", beats: [{ t: 0, a: "show" }] }, step: "L6" });
const reg2 = R.cleanAll(RAW2), r2 = PH.read("swirl of hours by country", { reg: reg2, lang: "en", data: DATA }), r3 = PH.read("tourbillon des heures par pays", { reg: reg2, lang: "fr", data: DATA });
check(r2.block && r2.block.id === "living:whirl" && r2.m === "hours" && J(r2.by) === J(["country"]) && r3.block && r3.block.id === "living:whirl" && PH.hints("a whi", { reg: reg2, lang: "en", data: DATA })[0].t === "a whirl that turns",
  "a block added to a test copy of the register with its description is read and suggested in three languages, no code changed", J([said(r2), said(r3)]));
check(((x) => x.not.indexOf("swirl") >= 0 && (!x.block || x.block.how === "suggested"))(PH.read("swirl of hours", O("en"))), "without its description it is not known (the register is the one vocabulary)");
const RAW3 = JSON.parse(J(RAW)); RAW3.phrase.en.by.push("grouped by"); const r4 = PH.read("columns of hours grouped by vendor", { reg: R.cleanAll(RAW3), lang: "en", data: DATA });
check(J(r4.by) === J(["vendor"]) && !r4.not.length, "a small word added to the register's phrase words is read too", J(said(r4)));

// ---- 7. a shape found by describing it (plan step SH2; PORTAL.phrase.shape): the shapes' names in three languages handed in, the
// register's small words (`num`, `shape`, `alias`); a word the shape chosen does not hold is not understood, never guessed
const SH = [["rect", "Rectangle", "Rectangle", "Rectángulo"], ["roundRect", "Rounded rectangle", "Rectangle arrondi", "Rectángulo redondeado"], ["ellipse", "Oval", "Ovale", "Óvalo"], ["pentagon", "Pentagon", "Pentagone", "Pentágono"], ["hexagon", "Hexagon", "Hexagone", "Hexágono"],
  ["rightArrow", "Right arrow", "Flèche droite", "Flecha derecha"], ["leftArrow", "Left arrow", "Flèche gauche", "Flecha izquierda"], ["curvedRightArrow", "Curved right arrow", "Flèche courbée vers la droite", "Flecha curvada a la derecha"],
  ["star4", "Star with 4 points", "Étoile à 4 branches", "Estrella de 4 puntas"], ["star5", "Star with 5 points", "Étoile à 5 branches", "Estrella de 5 puntas"], ["cube", "Cube", "Cube", "Cubo"]].map((x) => ({ key: x[0], n: { en: x[1], fr: x[2], es: x[3] } }));
const S = (t) => PH.shape(t, { reg, shapes: SH });
const sh = [["a rounded arrow pointing right", "rightArrow", ["rounded"]], ["star with five points", "star5", []], ["star with 5 points, rounded", "star5", ["rounded"]], ["curved right arrow", "curvedRightArrow", []], ["a circle", "ellipse", []], ["square", "rect", []], ["six sided", "hexagon", []], ["rounded rectangle", "roundRect", []],
  ["étoile à cinq branches", "star5", []], ["flèche droite arrondie", "rightArrow", ["arrondie"]], ["un cercle", "ellipse", []], ["estrella de cinco puntas", "star5", []], ["flecha derecha", "rightArrow", []], ["un cuadrado", "rect", []], ["hexa", "hexagon", []]];
sh.forEach(([t, key, not]) => { const r = S(t); check(r.key === key && J(r.not) === J(not) && r.ok, "a shape: “" + t + "” reads " + key + (not.length ? ", not understood " + J(not) : ", every word understood"), J(r)); });
const sp = S("make it sparkle"), ar = S("arrow");
check(!sp.ok && sp.key === null && J(sp.not) === J(["sparkle"]) && !sp.keys.length, "a phrase no shape answers chooses nothing and names its unknown word", J(sp));
check(ar.key === "rightArrow" && J(ar.keys) === J(["rightArrow", "leftArrow", "curvedRightArrow"]) && J(ar.alts) === J(["leftArrow", "curvedRightArrow"]), "the cards kept are every shape as good as the one chosen, best first, the others its alternatives", J(ar));
check(J(S("star with five points")) === J(S("star with five points")) && S("").key === null && S("  ").keys.length === 0, "the same words always give the same shape; nothing typed, nothing chosen");
const RAW4 = JSON.parse(J(RAW)); RAW4.phrase.en.alias.push("box: cube"); RAW4.phrase.en.alias = RAW4.phrase.en.alias.filter((x) => !/^box:.*rectangle/.test(x));
check(PH.shape("a box", { reg: R.cleanAll(RAW4), shapes: SH }).key === "cube", "an alias added to the register's words is read with no code changed", J(PH.shape("a box", { reg: R.cleanAll(RAW4), shapes: SH })));
check(["en", "fr", "es"].every((l) => ["num", "shape", "alias"].every((k) => (reg.phrase[l][k] || []).length)), "the shape reader's small words stand in the register in three languages");

console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
