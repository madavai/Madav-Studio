// Ideas offered without annoying (step RG2): node tools/check-ideas.mjs
// templates/ideas.js (PORTAL.ideas) is pure: no page, no screen, no store. Read here alone with the register, the motion engine, the
// recipes and the phrase box's reader, it must: keep what was shown, looked at and dismissed per place and tile (a place met for the
// first time quietly, a tile added new, data loaded new again but what was dismissed); give a tile's ideas ranked by the register's
// suggestion rules, each with its reason, only those the page's own rule accepts; give a slide's thing's ideas from the library, each
// tried by the engine that owns its values; change nothing it is handed (the preview and Apply ask one rule, Undo is the values as they
// stood); search the ideas by meaning in three languages with the reader's own stem; say a tile in one sentence and change it back from
// a chosen word; and offer a capability added to a test copy of the register with no line of it changed. Run by tests/test_ideas.py.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
const W = {}; for (const f of ["homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js", "motion.js", "recipes.js", "looks.js", "blocks.js", "register-json-sentence-patterns-names.js", "register-descriptions.js", "register.js", "phrase.js", "ideas.js"]) new Function("window", "globalThis", read("templates", f))(W, W);
const P = W.PORTAL, I = P.ideas, R = P.register, CUT = W.PORTAL.cutRegisterJsonSentencePatternsNames, BARE = JSON.parse(read("templates", "register.json")), RAW = Object.assign({ frames: CUT.REGISTER_FRAMES, data: CUT.REGISTER_DATA, phrase: CUT.REGISTER_PHRASE }, BARE), reg = R.take(BARE);
const SRC = read("templates", "ideas.js"), CODE = SRC.replace(/^\s*\/\/.*$/gm, "");
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle|Date|setTimeout|fetch)\b|Math\.random/.test(CODE), "the rules name no page, no screen, no store, no clock and no chance: values only");
check(!/"(bars|columns|map|gauge|grow|glow|slider|race)"/.test(CODE), "they list no chart form, no recipe and no controller of their own: every idea is the register's");

// ---- what is kept, per place and tile
{
  const k0 = I.meet({}, "page-a", ["t1", "t2"]), k1 = I.meet(k0, "page-a", ["t1", "t2", "t3"]), k2 = I.mark(k1, "page-a", "t3", "off"), k3 = I.meet(k2, "page-a", ["t1", "t3"], "made"), k4 = I.meet(k3, "page-a", ["t1", "t3"]);
  check(J(k0) === J({ "page-a": { t1: "seen", t2: "seen" } }) && !I.shown(k0, "page-a", ["t1", "t2"]).length, "a place met for the first time is known quietly: no marker on what already stood there", J(k0));
  check(J(I.shown(k1, "page-a", ["t1", "t2", "t3"])) === J(["t3"]), "a tile added to a known place carries the marker", J(k1));
  check(I.stateOf(k2, "page-a", "t3") === "off" && !I.shown(k2, "page-a", ["t1", "t2", "t3"]).length && J(I.shown(I.mark(k1, "page-a", "t3", "seen"), "page-a", ["t3"])) === "[]", "looked at or dismissed, the marker is gone");
  check(J(k3) === J({ "page-a": { t2: "seen", t1: "new", t3: "off" } }) && J(k4) === J(k3), "data loaded or a dashboard made: every tile there is offered again but those dismissed, which stay dismissed; a tile that is not there now (another view, another tab) stays known", J(k3));
  check(J(I.shown(I.mark(k2, "page-a", "t3", "new"), "page-a", ["t3"])) === J(["t3"]), "the tile's own menu offers its ideas again");
  const two = I.meet(I.meet({}, "s", ["o1"]), "s", ["o1", "o2", "o3"]);
  check(J(I.shown(two, "s", ["o1", "o2", "o3"], { one: true })) === J(["o3"]), "on a slide the newest thing alone carries the marker");
  check(J(I.cleanKept({ ok: { a: "new", b: "bad", "no good": "new" }, "bad place!": { a: "new" }, n: 4 })) === J({ ok: { a: "new" } }), "what is kept is cleaned: known places, ids and states only");
  check(J(I.meet(k1, "page-a", ["t1"])) !== J(k1) && J(k1["page-a"]) === J({ t1: "seen", t2: "seen", t3: "new" }), "nothing handed in is changed");
}

// ---- a tile's ideas: the register's suggestion rules on what its data holds
const about = { measures: [["rev", "Revenue"], ["units", "Units"], ["price", "List price"]], dims: [["ctry", "Country"], ["prod", "Product line"]], months: 3, ctry: "ctry", forms: [["bars", "Bars"], ["columns", "Columns"], ["pie", "Pie"]] };
const d = { id: "k1", type: "kpi", form: "bars", m: "rev", dims: ["prod"], title: "By product" }, d0 = J(d);
{
  const all = I.forTile(d, about, {}), t = I.top(all), ids = all.map((x) => x.id);
  check(J(t.top.map((x) => x.id)) === J(["form:map", "form:combo", "form:scatter"]) && t.rest.length === all.length - 3, "the top 3, the rest behind More ideas", J(ids.slice(0, 5)));
  check(t.top[0].why === "Your data has countries and a measure: Map." && t.top[0].name === "Map" && t.top[0].says === "Your data has countries." && t.top[1].says === "Your data has a second measure and months." && all.every((x) => x.why && x.says && x.name && x.kind === "data"), "each idea says what it is and its reason, from the register's rule; beside its name the reason in short", J([t.top[0].why, t.top[1].says]));
  check(!ids.includes("form:bars") && !ids.includes("form:slicer") && !ids.includes("form:timeline") && !ids.includes("form:text") && !ids.some((x) => /^(living|controller|phrase|idea):/.test(x)), "never the form the tile has, never a filter, never what a dashboard cannot make");
  check(J(all.map((x) => x.w)) === J(all.map((x) => x.w).slice().sort((a, b) => b - a)) && J(I.forTile(d, about, {})) === J(all), "ranked, and the same values always give the same ideas");
  // living blocks on a dashboard tile (plan step LD1; the owner's observation 161): offered where the place says so (`kinds`), each the
  // tile's own measure by its own grouping as the blocks' rule asks it, tried by the place's own rule
  const liv = I.forTile(d, about, { kinds: ["form", "dash", "living"] }), lids = liv.map((x) => x.id).filter((x) => /^living:/.test(x)), race = I.tileTo(d, "living:race", about, {}), fig = I.tileTo(d, "living:count", about, {});
  check(lids.includes("living:race") && lids.includes("living:map") && lids.length >= 6 && liv.filter((x) => /^living:/.test(x.id)).every((x) => x.name && x.says && x.kind === "data"), "a place that takes living blocks is offered them among a tile's ideas, each with its name and reason, from the register alone", J(lids));
  check(race && race.form === "text" && race.kind === "block" && J(race.bk) === J({ bk: "race", kpi: { form: "bars", m: "rev", dims: ["prod"] } }) && fig && J(fig.bk.kpi) === J({ form: "figure", m: "rev", dims: [] }) && J(d) === d0, "a living block as an idea: a tile holding the block, its figures the tile's own measure by its own grouping (the figure alone for a counting figure)", J([race, fig]));
  check(I.tileTo(d, "living:race", about, { ok: () => null }) === null && I.tileTo(d, "living:race", about, { ok: (w) => Object.assign({}, w, { bk: { bk: "flow" } }) }) === null, "the place's own rule decides: a block it refuses, or answers with another, is not offered");
  const to = I.tileTo(d, "form:map", about, {});
  check(J(to) === J({ id: "k1", type: "kpi", form: "map", m: "rev", dims: ["ctry"] }) && J(d) === d0, "what an idea changes is values: the map takes the column of countries; a title that named the old grouping goes; the tile handed in is untouched", J(to));
  check(J(I.tileTo(d, "form:pie", about, {})) === J({ id: "k1", type: "kpi", form: "pie", m: "rev", dims: ["prod"], title: "By product" }), "an idea that keeps the tile's own grouping keeps its title");
  check(J(I.tileTo(d, "form:combo", about, {}).dims) === J(["month"]) && I.tileTo(d, "form:combo", about, {}).m2 === "units", "a form that needs months and a second measure takes them from the data");
  const no = I.forTile(d, about, { ok: (w) => (w.form === "map" ? null : w) }).map((x) => x.id);
  check(!no.includes("form:map") && no.includes("form:combo"), "only what the page's own rule accepts is offered");
  const w = I.tileTo(d, "dash:whatif", about, {}), left = I.forTile(d, about, { ok: (x) => { const c = Object.assign({}, x); delete c.what; return c; } });
  check(w && w.what === true, "an idea that is no form sets on the tile what its description says (What if)", J(w));
  check(!left.some((x) => x.id === "dash:whatif"), "an idea the page's rule drops is not offered");
  check(!I.forTile(d, { measures: [["rev", "Revenue"]], dims: [], months: 0, ctry: "" }, {}).some((x) => x.id === "form:map" || x.id === "form:line" || x.id === "form:pie"), "data without countries, months or groupings offers none of their charts");
  check(I.forTile({ form: "gauge", m: "rev", dims: [], target: 100 }, about, {}).some((x) => x.id === "form:bullet"), "a tile with a target is offered what needs one");
  check(I.forTile(d, about, { lang: "fr" })[0].why === "Vos données ont des pays et une mesure : Carte." && I.forTile(d, about, { lang: "es" })[0].why === "Sus datos tienen países y una medida: Mapa.", "in French and Spanish");
}

// ---- a slide's thing: the library's combinations, each tried by its engine
const shapeQ = { k: "shape", id: "oaaaaaaa", x: 1, y: 1, w: 2, h: 1, f: { fill: "brand" } }, textQ = { k: "text", id: "obbbbbbb", x: 1, y: 1, w: 2, h: 1, paras: [{ t: "120 clients" }] }, ctlQ = { k: "ctl", id: "occccccc", ck: "slider", lo: 0, hi: 100, at: 0, x: 0, y: 0, w: 3, h: 0.6 };
{
  const lib = R.library(reg), o = { objs: [shapeQ, textQ], lib }, s = I.forThing(shapeQ, o), t = I.forThing(textQ, o), s0 = J(shapeQ);
  check(J(I.top(s).top.map((x) => x.id)) === J(["when:over+then:grow", "when:click+then:glow", "when:in+then:fade"]) && s[0].why === "A ready effect for this shape." && s[0].name === "When the pointer is over it: grows", "a shape: the recipes' own presets first, in their order, each a line and its reason", J(s.slice(0, 3)));
  check(t[0].id === "when:in+then:count" && t[0].why === "This text has a figure in words." && t[1].id === "driver:time-in+follower:count", "a text that says a figure: it counts up first, because it has a figure", J(t.slice(0, 2)));
  check(!s.some((x) => /count|month|member|follower:play/.test(x.id)) && !s.some((x) => /^when:value/.test(x.id)) && !s.some((x) => /^when:after/.test(x.id)), "never what the thing cannot do: no counting without a figure, no value without a controller, no chain without a first recipe");
  check(I.forThing(shapeQ, { objs: [shapeQ, ctlQ], lib }).some((x) => x.id === "when:value+then:colour"), "with a controller on the slide, what follows its value is offered");
  const a = I.thingTo(textQ, "when:in+then:count", o), b = I.thingTo(shapeQ, "controller:slider+follower:size", Object.assign({ ctlId: "o1234567" }, o)), c = I.thingTo(shapeQ, "controller:slider+follower:size", { objs: [shapeQ, ctlQ] });
  check(a && J(a.q.rc) === J([{ id: "r1", w: "in", t: "count", v: 120, s: 0.8 }]) && !a.add && J(P.recipes.clean(a.q.rc, "text", { id: textQ.id, figure: true })) === J(a.q.rc), "a recipe applied is the recipes' own values, clean as their cleaner writes them", J(a));
  check(b && J(b.add) === J({ k: "ctl", ck: "slider", id: "o1234567" }) && J(b.q.mo.by) === J({ d: "ctl", id: "o1234567" }) && c && !c.add && c.q.mo.by.id === "occccccc" && J(P.motion.clean(b.q.mo, "shape")) === J(b.q.mo), "a motion driven by a controller uses the slide's own, or says which one to place with it", J([b, c]));
  check(J(shapeQ) === s0 && !I.thingTo(a.q, "when:in+then:count", o) && !I.forThing(a.q, o).some((x) => x.id === "when:in+then:count"), "the thing handed in is untouched; what it already does is not offered again");
  check(I.thingTo(shapeQ, "when:in+then:count", o) === null && I.thingTo(shapeQ, "when:nothing+then:grow", o) === null && I.thingTo(null, "when:over+then:grow", o) === null, "what an engine refuses is no idea");
  const sen = R.sentence(a.q, { objs: [a.q] });
  check(sen.text === "When the slide comes in, this text counts up." && R.choose(a.q, "then:r1", "then:glow", { objs: [a.q] }).rc[0].t === "glow", "the thing then says so in its sentence, and a word chosen changes its values (the register's own sentence)", sen.text);
  const chartQ = { k: "chart", id: "odddddddd".slice(0, 8), x: 1, y: 1, w: 4, h: 3, from: "page-a", kpi: { form: "bars", m: "rev", dims: ["prod"] } }, ch = I.forThing(chartQ, { objs: [chartQ], lib, about });
  check(ch.some((x) => x.id === "form:map") && ch.some((x) => x.kind !== "data") && I.thingTo(chartQ, "form:map", { about }).q.kpi.form === "map" && !ch.some((x) => /^dash:/.test(x.id)), "a live chart on a slide: its chart forms by the same rule as a tile's, beside its motions and recipes");
}

// ---- the ideas searched by meaning (the phrase box's own stem), three languages
{
  const lib = R.library(reg), en = I.forThing(shapeQ, { objs: [shapeQ, textQ], lib }), fr = I.forThing(shapeQ, { objs: [shapeQ, textQ], lib, lang: "fr" }), es = I.forThing(shapeQ, { objs: [shapeQ, textQ], lib, lang: "es" });
  const F = (t, l, o) => I.find(t, l, o);
  check(F("glowing when clicked", en, {}).list[0].id === "when:click+then:glow" && F("turns", en, {}).list.every((x) => /turn/.test(x.id)), "by its words, endings cut as the phrase box cuts them", F("glowing when clicked", en, {}).list[0].id);
  check(F("highlight", en, {}).list.length > 0 && F("highlight", en, {}).list.every((x) => /glow/.test(x.id)) && F("rotate", en, {}).list.some((x) => /turn/.test(x.id)), "by a synonym the register gives");
  check(/controller:slider/.test(F("curseur", fr, { lang: "fr" }).list[0].id) && F("deslizador", es, { lang: "es" }).list.some((x) => /controller:slider/.test(x.id)) && F("slider", fr, { lang: "fr" }).list.length > 0, "in French and Spanish, and a word of another language still finds");
  check(J(F("sparkle", en, {})) === J({ list: [], not: ["sparkle"] }) && F("", en, {}).list.length === en.length && F("the a", en, {}).list.length === en.length, "what meets nothing is said, never guessed; no words: every idea", J(F("sparkle", en, {})));
  const tl = I.forTile(d, about, {});
  check(F("world map", tl, {}).list[0].id === "form:map" && F("donut", tl, {}).list[0].id === "form:ring" && F("carte", I.forTile(d, about, { lang: "fr" }), { lang: "fr" }).list[0].id === "form:map", "a tile's ideas are searched the same way");
}

// ---- a tile in one sentence, each word from a short list, and back
{
  const s = I.tileSentence(d, about, {}), parts = s.lines[0].filter((x) => x.part).map((x) => [x.part, x.id, x.t]);
  check(s.text === "Bars: Revenue by Product line." && J(parts) === J([["form", "form:bars", "Bars"], ["m", "rev", "Revenue"], ["by", "prod", "Product line"]]), "a tile says its form, its measure and its grouping", s.text);
  check(I.tileSentence(d, about, { lang: "fr" }).text === "Barres : Revenue par Product line." && I.tileSentence(d, about, { lang: "es" }).text === "Barras: Revenue por Product line." && I.tileSentence({ form: "figure", m: "rev", dims: [] }, about, {}).text === "Big figure: Revenue.", "in three languages; a figure has no grouping to say");
  check(J(I.tileChoices(d, "form", about, {}).map((x) => x.id)) === J(["form:bars", "form:columns", "form:pie"]) && I.tileChoices(d, "form", about, {})[0].on && J(I.tileChoices(d, "m", about, {}).map((x) => x.t)) === J(["Revenue", "Units", "List price"]) && J(I.tileChoices(d, "by", about, {}).map((x) => x.id)) === J(["ctry", "prod"]), "each word's short list: the forms that can show it, the data's measures and groupings");
  const a = I.tileChoose(d, "by", "ctry", about, {}), b = I.tileChoose(d, "m", "units", about, {}), c = I.tileChoose(d, "form", "form:pie", about, {});
  check(J(a.dims) === J(["ctry"]) && b.m === "units" && c.form === "pie" && I.tileSentence(a, about, {}).text === "Bars: Revenue by Country." && J(d) === d0, "a word chosen changes the values, and the sentence says the values again");
  check(I.tileChoose(d, "by", "nothing", about, {}) === null && I.tileChoose(d, "m", "rev", about, {}) === null && I.tileChoose(d, "form", "form:pie", about, { ok: () => null }) === null, "a word that is not of the list, the word it has, or what the page's rule refuses changes nothing");
}

// ---- a capability added to a test copy of the register appears among the ideas, with no line of these rules changed
{
  const W3 = (name, syn) => ({ en: { name, syn }, fr: { name: name + " (fr)", syn }, es: { name: name + " (es)", syn } });
  const raw2 = JSON.parse(J(RAW)); raw2.caps.push({ id: "form:radial", kind: "form", words: W3("Radial bars", ["circular bars"]), needs: { data: ["measure", "countries"] }, offer: 3, preview: { on: "dashboard", beats: [{ t: 0, a: "show" }] }, step: "X1" },
    { id: "dash:plan", kind: "dash", words: W3("Set against the plan", ["plan"]), needs: { data: ["measure", "two"] }, set: { vs: "plan" }, offer: 3, preview: { on: "dashboard", beats: [{ t: 0, a: "show" }] }, step: "X1" });
  const reg2 = R.cleanAll(raw2), l2 = I.forTile(d, about, { reg: reg2 }), l1 = I.forTile(d, about, { reg });
  check(l2.some((x) => x.id === "form:radial" && x.why === "Your data has countries and a measure: Radial bars.") && l2.some((x) => x.id === "dash:plan") && !l1.some((x) => x.id === "form:radial" || x.id === "dash:plan"), "a chart form and a dashboard capability described in a test copy are offered, with their reasons", J(l2.slice(0, 4).map((x) => x.id)));
  check(J(I.tileTo(d, "form:radial", about, { reg: reg2 })) === J({ id: "k1", type: "kpi", form: "radial", m: "rev", dims: ["ctry"] }) && I.tileTo(d, "dash:plan", about, { reg: reg2 }).vs === "plan" && I.find("circular", l2, { reg: reg2 }).list[0].id === "form:radial", "applied by what its description says, and found by its synonym");
  reg2.caps.find((c) => c.id === "when:over").words.en.say = "it is hovered"; const lib2 = R.library(reg2);
  check(I.forThing(shapeQ, { reg: reg2, objs: [shapeQ], lib: lib2 })[0].name === "When it is hovered: grows", "a description reworded is the idea's words at once");
}
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
