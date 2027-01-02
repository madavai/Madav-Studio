// The core engine's one table (plan step OL0; the owner's observations 249 to 253): node tools/check-core.mjs
// templates/core.js (PORTAL.core) is pure: no page, no screen. Read here alone with the register, it must clean a row (unknown fields
// dropped), find every description of the register in exactly one row (the guard, which also fails on a test copy with a capability
// added and no row, and on one named by two rows), give every rail in the one order with an empty place for a tool that is off, not
// built or not held there, keep the switches as the surfaces a row is off on (on everywhere by default), and answer the one question
// every place that offers a capability asks (`allowed`). It also holds that the code keeps no second list: the rail's rule of values
// holds no list of chips, the editing screen's rules ask the table and test no surface, the page carries the table before anything
// reads the company's settings, and Settings > Admin Control draws its rows from the table.
import { createRequire } from "node:module";
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });
const J = JSON.stringify;
const W = {}; for (const f of ["core-switchboard.js", "core.js", "register-json-sentence-patterns-names.js", "register-descriptions.js", "register.js"]) new Function("window", "globalThis", read("templates", f))(W, W);
const C = W.PORTAL.core, R = W.PORTAL.register, SRC = read("templates", "core.js") + read("..", "packages", "ground-switchboard", "src", "core.ts"), BARE = JSON.parse(read("templates", "register.json")), RAW = Object.assign({}, BARE, { core: Object.assign(JSON.parse(read("..", "packages", "ground-switchboard", "src", "register-table.json")).core, BARE.core) });
const REG = R.take(BARE), TAB = C.tab;

// 1. values only
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle|Date|Math\.random)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no screen, no store, no clock and no chance: values only");
check(TAB && TAB.rows.length === RAW.core.rows.length && TAB.groups.length === RAW.core.groups.length && TAB.rows.length >= 21, "the register's take gives the table to the core engine: every row and every group is kept by the cleaner", TAB && TAB.rows.length + " of " + RAW.core.rows.length);
{
  const lacks = []; TAB.rows.forEach((r) => { ["en", "fr", "es"].forEach((l) => { if (!r.words[l] || !r.words[l].name || !r.words[l].line) lacks.push(r.id + " " + l); }); if (!r.icon.length) lacks.push(r.id + " icon"); if (r.icon.length !== RAW.core.rows.filter((x) => x.id === r.id)[0].icon.length) lacks.push(r.id + " icon dropped"); });
  check(!lacks.length, "every row has a name and a line in English, French and Spanish, and an icon of plain paths", lacks.join("; "));
  const dirty = C.cleanAll({ groups: [{ id: "g", words: { en: "G <b>" } }, { id: "g" }, { id: "Bad id" }], rows: [
    { id: "one", group: "g", icon: ["M1 1h2", "<script>", 7], words: { en: { name: "One <i>", line: "L" }, fr: { name: "Un", line: "L" }, es: { name: "Uno", line: "L" } }, caps: ["block:one", "nope", "block:one", "k:*"], tool: "one", rail: 3, at: ["slide", "moon", "slide", "dash"], slides: "on", dashboards: "later:X-1", since: "2026-12-20", script: "alert(1)", html: "<p>" },
    { id: "two", group: "nowhere", words: { en: { name: "Two" }, fr: { name: "Deux" }, es: { name: "Dos" } } }, { id: "three", group: "g", words: { en: { name: "Three" } } }, { id: "one", group: "g" }, "x", null] });
  const o = dirty.rows[0] || {};
  check(dirty.groups.length === 1 && dirty.groups[0].words.fr === "G b" && dirty.rows.length === 1 && o.words.en.name === "One i" && J(o.icon) === J(["M1 1h2"]) && J(o.caps) === J(["block:one", "k:*"]) && J(o.at) === J(["slide", "dash"]) && o.rail === 3 && o.dashboards === "later:X-1" && o.since === "2026-12-20" && !("script" in o) && !("html" in o),
    "a row cleaned: markup out of its words, an icon of path data alone, its descriptions once, its kinds of page among the four, unknown fields dropped; a row of no group, a row with a language missing and a row named twice are refused", J(dirty));
  check(C.cleanAll({ groups: [{ id: "g", words: { en: "G" } }], rows: [{ id: "x", group: "g", words: { en: { name: "X" }, fr: { name: "X" }, es: { name: "X" } }, slides: "maybe", dashboards: "held:OL-4" }] }).rows.every((r) => r.slides === "none" && r.dashboards === "none"), "a state that is none of on, later or none reads as none (the state held is deleted, step OL-4): no switch is shown that the table does not say works");
}

// 2. the guard: every description of the register in exactly one row
{
  const g = C.guard(REG);
  check(!g.none.length, "every capability the register describes belongs to a row of the table, so it stands in Admin Control (observation 252)", g.none.join(", "));
  check(!g.twice.length, "no capability belongs to two rows", g.twice.join(", "));
  check(!g.stray.length, "every description a row names is a capability of the register", g.stray.join(", "));
  const more = { caps: REG.caps.concat([{ id: "hologram:beam" }]) }, g2 = C.guard(more);
  check(J(g2.none) === J(["hologram:beam"]), "the guard fails on a test copy with a capability added and no row", J(g2.none));
  const t2 = C.cleanAll(JSON.parse(J(RAW.core))); t2.rows[0].caps.push("block:shape"); t2.rows[2].caps.push("ghost:one");
  const g3 = C.guard(REG, t2);
  check(J(g3.twice) === J(["block:shape"]) && J(g3.stray) === J([t2.rows[2].id + " ghost:one"]), "and on a test copy where two rows name one capability, or a row names one that is not there", J(g3));
  check(C.of("form:text") === "text" && C.of("form:bars") === "chart" && C.of("out:spot") === "spot" && C.of("out:dim") === "steps" && C.of("then:look") === "look" && C.of("then:grow") === "when" && C.of("nothing:here") === "", "a description named outright goes before its whole kind: the Text form is Text's, the spotlight the Spotlight step's, Goes to look the Looks'");
  const states = []; TAB.rows.forEach((r) => C.SURFACES.forEach((s) => { const st = C.state(r.id, s); if (st.is === "later" && !st.step && r.id !== "logo") states.push(r.id + " " + s); }));
  check(!states.length, "a capability not built on a surface yet names the step that brings it", states.join(", "));
}

// 3. the rail: one order, an empty place for what is off
{
  const ks = (l) => l.map((s) => s.k + (s.on ? "" : "-")).join(" ");
  check(ks(C.rail("slide")) === "text shape table chart blk steps ctl pic icon logo hand", "a slide's rail: every tool, in the one order (the Hand last since observation 344)", ks(C.rail("slide")));
  check(ks(C.rail("dash")) === "text shape table chart blk steps ctl pic icon logo- hand", "a dashboard's rail: the same places in the same order, Picture there since plan step OL2, Shape and Icon since plan step OL-3, Controller since plan step CT1; Logo (slides only, observation 321) empty", ks(C.rail("dash")));
  check(ks(C.rail("theme")) === "text shape table chart blk- steps ctl- pic icon logo hand" && ks(C.rail("end")) === "text shape table- chart- blk- steps- ctl- pic icon logo hand" && ks(C.rail("nothing")) === ks(C.rail("slide")), "a theme's page holds no Blocks and no Controller, a cover or a closing no table, chart, blocks, steps or controller; an unknown kind reads as a slide", ks(C.rail("theme")) + " | " + ks(C.rail("end")));
  check(["dash", "theme", "end"].every((k) => J(C.rail(k).map((s) => s.k)) === J(C.rail("slide").map((s) => s.k))), "every rail has the same places in the same order: a switch only shows or hides (observation 251)");
  const off = C.set({}, "shape", "slides", false);
  check(ks(C.rail("slide", off)) === "text shape- table chart blk steps ctl pic icon logo hand" && ks(C.rail("theme", off)) === "text shape- table chart blk- steps ctl- pic icon logo hand" && ks(C.rail("dash", off)) === ks(C.rail("dash")), "Shapes switched off for slides: its place is empty on a slide's rail, a theme page's and a cover's, everything else where it was; the dashboard's rail is not touched", ks(C.rail("slide", off)));
  const offD = C.set({}, "chart", "dashboards", false);
  check(ks(C.rail("dash", offD)) === "text shape table chart- blk steps ctl pic icon logo- hand" && ks(C.rail("slide", offD)) === ks(C.rail("slide")), "Chart switched off for dashboards: its place is empty on the dashboard's rail alone", ks(C.rail("dash", offD)));
}

// 4. the switches and the one question
{
  check(TAB.rows.every((r) => C.SURFACES.every((s) => { const st = C.state(r.id, s).is; return C.allowed(r.id, s, {}) === (st === "on" && !(r.offAt || []).includes(s)); })), "on everywhere by default (observation 253): with no switch turned, a capability is allowed wherever it is built, but where its row starts off (`offAt`, step AF-E1: a chart's head on slides)");
  // step AF-E1 (the owner's observation 326): a row whose switch starts off on a surface is a working switch all the same; the kept
  // list names the surfaces whose switch was moved, so nothing is kept where it starts and the kept value keeps its one shape
  const h0 = C.row("chead"), on1 = C.set({}, "chead", "slides", true), both = C.set(on1, "chead", "dashboards", false);
  check(!!h0 && J(h0.offAt) === J(["slides"]) && !C.allowed("chead", "slides", {}) && C.allowed("chead", "dashboards", {}) && J(on1) === J({ chead: ["slides"] }) && C.allowed("chead", "slides", on1) && C.allowed("chead", "dashboards", on1)
    && !C.allowed("chead", "dashboards", both) && C.allowed("chead", "slides", both) && J(C.set(C.set(both, "chead", "slides", false), "chead", "dashboards", true)) === "{}" && J(C.clean(both)) === J(both)
    && C.cleanRow(Object.assign({}, RAW.core.rows[0], { offAt: ["x", "dashboards", "dashboards"] })).offAt.join() === "dashboards" && !("offAt" in C.cleanRow(Object.assign({}, RAW.core.rows[0], { offAt: "slides" }))),
    "AF-E1: a chart's head is a row whose switch starts off on slides: on there once switched on, off on dashboards once switched off, nothing kept back where it starts; `offAt` cleaned to the surfaces", J([on1, both]));
  // step OL-4 (the owner's observation 275: "Do not hardcode as 'always on'"): the three ways of bringing data in are working switches on
  // both surfaces, and no state can stand for "built and always on"
  // step DA3d2 (the owner's D-3, "A dash"): a dashboard only reads, so their Dashboard column is a dash; the working switches are Slides' and the Data Factory's
  check(["up", "fold", "drive"].every((id) => ["slides", "data"].every((s) => C.state(id, s).is === "on" && C.can(id, s) && C.allowed(id, s, {}) && !C.allowed(id, s, C.set({}, id, s, false)) && C.allowed(id, s === "slides" ? "data" : "slides", C.set({}, id, s, false)))
    && C.state(id, "dashboards").is === "none" && !C.can(id, "dashboards") && !C.built(id, "dashboards") && !C.allowed(id, "dashboards", {}) && J(C.clean({ [id]: ["dashboards"] })) === J({ [id]: ["dashboards"] }) && C.allowed(id, "data", { [id]: ["dashboards"] }) && C.allowed(id, "slides", { [id]: ["dashboards"] })),
    "OL-4, DA3d2: Upload a file, Connect a folder and Connect a drive are working switches on slides and on data: off on one surface, still allowed on the other; their Dashboard column is a dash (a dashboard only reads), and a switch kept there before reads the same and decides nothing");
  check(!/held/.test(SRC.replace(/held as PORTAL\.core\.tab|not held by that kind of page|the state `held` is deleted since step OL-4/g, "")) && TAB.rows.every((r) => C.SURFACES.every((s) => /^(on|later|none)$/.test(C.state(r.id, s).is))) && !/Always on|"held"/.test(read("templates", "shell", "admin.js")),
    "OL-4: the state held and its words Always on are gone from the core engine's rules and from Admin Control: a row is on, later or none");
  const dirty = { shape: ["slides", "moon", "slides"], motion: ["dashboards", "slides"], "Bad Key": ["slides"], text: "slides", table: [], chart: null, when: [7] };
  check(J(C.clean(dirty)) === J({ motion: ["slides", "dashboards"], shape: ["slides"] }) && J(C.clean(null)) === "{}" && J(C.clean([1])) === "{}", "the switches cleaned: a row's key, the surfaces it is off on among the three, in their order; anything else dropped", J(C.clean(dirty)));
  let sw = C.set({}, "shape", "slides", false); const a = J(sw); sw = C.set(sw, "shape", "dashboards", false); const b = J(sw); sw = C.set(sw, "shape", "slides", true); const c = J(sw); sw = C.set(sw, "shape", "dash", true);
  check(a === J({ shape: ["slides"] }) && b === J({ shape: ["slides", "dashboards"] }) && c === J({ shape: ["dashboards"] }) && J(sw) === "{}", "a switch turned off keeps the surface, turned on again keeps nothing: only what is off is kept", [a, b, c, J(sw)].join(" "));
  const off = { shape: ["slides"], motion: ["slides"], up: ["data"], ctl: ["dashboards"] };
  check(!C.allowed("shape", "slide", off) && !C.allowed("shape", "theme", off) && !C.allowed("shape", "slides", off) && C.allowed("text", "slide", off) && !C.allowed("motion", "slide", off) && C.built("motion", "slide") && C.built("shape", "slides"), "switched off on slides: not allowed on a slide, a theme's page or a cover, and still built there (what was made is kept)");
  check(!C.allowed("up", "data", off) && C.allowed("up", "slide", off) && C.can("up", "data") && !C.can("up", "dashboards") && !C.allowed("up", "dash", {}) && C.can("ideas", "dashboards") && C.can("filt", "dashboards") && C.can("sections", "slides") && !C.allowed("ideas", "dash", { ideas: ["dashboards"] }) && !C.allowed("logo", "dash", off) && !C.allowed("logo", "dash", {}) && !C.can("logo", "dashboards") && C.can("logo", "slides") && C.can("ctl", "dashboards") && C.allowed("ctl", "dash", {}) && !C.allowed("ctl", "dash", { ctl: ["dashboards"] }), "a capability not built on a surface is never on there, whatever the switches say; one built there is off exactly where its switch is off (Upload a file: off on data, on on slides; never on a dashboard, step DA3d2)");
  check(!C.allowed("blk", "theme", {}) && C.allowed("blk", "slide", {}) && C.allowed("blk", "dash", {}) && !C.allowed("nothing", "slide", {}), "asked of a kind of page, a tool is allowed where that page's rail holds it; an unknown capability is allowed nowhere");
  W.PORTAL.company = { admin: { table: ["dashboards"] } };
  check(!C.allowed("table", "dash") && C.allowed("table", "slide") && J(C.now()) === J({ table: ["dashboards"] }), "with no switches given, the company's as they stand are read (PORTAL.company.admin)");
  delete W.PORTAL.company;
  check(C.allowed("table", "dash") && J(C.now()) === "{}", "and with no company's switches at all, everything is on");
}

// 5. Admin Control's filters, and a capability added tomorrow
{
  const off = { shape: ["slides"] };
  check(!C.differs("shape", {}) && C.differs("shape", off) && C.differs("logo", {}) && !C.differs("ctl", {}) && C.differs("ctl", { ctl: ["dashboards"] }) && !C.differs("text", {}) && C.differs("text", { text: ["slides"] }) && !C.differs("dashname", {}) && C.differs("dashname", { dashname: ["slides"] }) && !C.differs("filt", {}) && C.differs("filt", { filt: ["slides"] }) && C.can("filt", "slides") && C.allowed("filt", "slide", {}) && !C.allowed("filt", "slide", { filt: ["slides"] }) && C.allowed("filt", "dash", { filt: ["slides"] }) && C.differs("up", {}) && !C.differs("up", { up: ["slides", "data"] }) && !C.differs("table", {}) && C.differs("table", { table: ["data"] }) && !C.differs("chart", {}) && !C.differs("chart", { chart: ["data"] }) /* since step DA3d2 Upload a file stands on slides and on data and never on a dashboard, so it is not on all, as Logo; Table stands on all three, so it is listed only once a surface is switched off; Chart has no place on data since step CC1, so what was kept there lists nothing */, "Not on all (Not on both before step DA0): a capability that stands on one surface and not on the other, as the switches are; Page filters stands on both since plan step OL-3c, a working Slides switch");
  check(C.isNew({ since: "2026-12-16" }, "2026-12-16") && C.isNew({ since: "2026-12-16" }, "2027-02-14") && !C.isNew({ since: "2026-12-16" }, "2027-02-15") && !C.isNew({ since: "2026-12-16" }, "2026-12-15") && !C.isNew({}, "2026-12-16") && !C.isNew({ since: "soon" }, "2026-12-16") && C.NEW_DAYS === 60, "New: a row reads as new for sixty days from the day it was added; a row of the first table never");
  check(J(C.find("forme", "fr").map((r) => r.id)) === J(["shape"]) && C.find("", "en").length === TAB.rows.length && J(C.find("STEP light", "en").map((r) => r.id)) === J(["spot"]) && !C.find("zzzz", "en").length, "the search: every word typed, in the row's name or line in the language shown");
  const t2 = JSON.parse(J(RAW.core)); t2.rows.push({ id: "map", group: "rail", icon: ["M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"], words: { en: { name: "Map", line: "A map of your countries" }, fr: { name: "Carte", line: "Une carte de vos pays" }, es: { name: "Mapa", line: "Un mapa de sus países" } }, caps: [], tool: "map", rail: 11, at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-20" });
  const T2 = C.cleanAll(t2), last = (k, sw) => { const l = C.rail(k, sw, T2); return l[l.length - 1]; };
  check(T2.rows.length === TAB.rows.length + 1 && last("slide", {}).k === "map" && last("slide", {}).on && last("dash", {}).on && !last("dash", { map: ["dashboards"] }).on && last("slide", { map: ["dashboards"] }).on && C.isNew(C.row("map", T2), "2026-12-21") && C.can("map", "slides", T2) && C.can("map", "dashboards", T2),
    "a capability added tomorrow is one entry (observation 252): its row is there, new, its place the same on both rails, and its two switches work", J(C.rail("dash", {}, T2)));
}

// 6. no second list in the code
{
  const ins = read("templates", "views", "lib", "widgets", "inserts.js"), ED = script("editor.js"), SHELL = read("templates", "shell.html"), ADM = read("templates", "shell", "admin.js");
  check(!/\bCHIPS\b/.test(ins) && !/\["text", "(shape|table)"/.test(ins) && /C\.rail\(kindOf\(kind\), sw\)/.test(ins), "the rail's rule of values holds no list of chips: it asks the table (PORTAL.core.rail)");
  const fn = (name) => { const m = ED.match(new RegExp("function " + name + "\\([^)]*\\) \\{[^\\n]*")); return m ? m[0] : ""; };
  const asks = [["moCan", "motion"], ["ctlCan", "ctl"], ["blkCan", "blk"], ["trigable", "when"], ["lkCan", "look"], ["spOn", "spot"], ["idCan", "words"]].filter((x) => fn(x[0]).indexOf('coreOn("' + x[1] + '")') < 0).map((x) => x[0]);
  check(!asks.length, "the editing screen's rules ask the table where a capability is allowed: Motion, Controller, Blocks, When … then, Looks, the spotlight step, In words", asks.join(", "));
  const tests = ["moCan", "moFits", "ctlCan", "trigable", "lkCan", "spOn", "idCan", "ownSlide"].filter((n) => /E\.dash/.test(fn(n)));
  check(!tests.length, "and none of them tests the surface itself any more (no `E.dash` in a capability's own rule)", tests.join(", "));
  check(/function acts\(k\) \{ if \(!chipOf\(k\)\) return false;/.test(ED) && /if \(E\.dash\) return k !== "blk" \|\| blkCan\(\);/.test(ED) && /!\(c\.id === "out:spot" && !coreOn\("spot"\)\)/.test(ED) && /!coreOn\("ideas"\)/.test(ED), "a chip acts only where the rail holds it; the Steps window's Spotlight card and the marker of ideas ask the table");
  check(/if \(q\.mo && !moFits\(q\)\) delete q\.mo/.test(ED) && !/if \(q\.mo && !moCan\(q\)\) delete q\.mo/.test(ED), "what is kept asks what a thing is, never the switch: a motion made is not dropped while Motion is switched off");
  check(/function coreHeld\(q\)/.test(ED) && /held = list\.filter\(coreHeld\);\s+if \(held\.length\) return \[heldSec\(coreOf\(held\[0\]\)\)/.test(ED) && /function canType\(q\) \{ return !!q && !coreHeld\(q\)/.test(ED) && /document\.addEventListener\("portal:core", onCore\)/.test(ED) && /document\.removeEventListener\("portal:core", onCore\)/.test(ED),
    "a thing whose capability is switched off shows the one card in the place of its own and is not typed in; the screen follows a switch at once (the event portal:core)");
  check(SHELL.indexOf('id="shell-core"') > 0 && SHELL.indexOf('id="shell-core"') < SHELL.indexOf('id="shell-brand"') && SHELL.indexOf('id="shell-core"') < SHELL.indexOf('id="shell-register"') && /if \(core && core\.take\) core\.take\(isObj\(raw\) \? raw\.core : null\)/.test(read("..", "packages", "ground-switchboard", "src", "register.ts")) && /core: function \(\) \{ return P\.core; \}/.test(read("templates", "register.js")), "the page carries the rules before the company's settings are read, and the register's take hands them the table");
  check(/C\.rows\(\)\.filter/.test(ADM) && /C\.groups\(\)\.forEach/.test(ADM) && !/adm-rail|paintRails|How it looks: the bottom rail/.test(ADM) && !TAB.rows.some((r) => new RegExp('"' + r.id + '"').test(ADM.replace(/^\s*\/\/.*$/gm, ""))), "Settings > Admin Control draws its rows and its groups from the table: it names no capability of its own, and its rail pictures are deleted (observation 320, step BG1a)");
  check(/PORTAL\.brand\.admin\.set\(C\.set\(sw\(\), r\.id, s\[0\], on\)\)/.test(ADM) && /new CustomEvent\("portal:core"/.test(ADM) && /G\.PORTAL\.core\.clean\(am \|\| b\.admin\)/.test(read("templates", "brand.js")) && /\["admin", "portal\.admin"\]/.test(read("templates", "keeping-app-alone.js")),
    "a switch turned is kept as the company's `admin` (cleaned by the one rule), told to what stands open, and is a part of the backup");
  const page = fs.existsSync(path.join(ROOT, "site", "index.html")) ? createRequire(import.meta.url)("./whole.js").whole(path.join(ROOT, "site", "index.html")) : "";      // the one file (plan step PF6)
  check(!page || (page.search(/\b[\w$]+ ?= ?\{\s*SURFACES: ?[\w$]+,\s*PAGES: ?[\w$]+,/) > 0 && page.search(/\.cutCoreSwitchboard\.switchboard\(\{/) > 0 && page.search(/\.core ?= ?([\w$]+); ?[\w$]+\.core\.tab ?= ?null/) > 0 && page.search(/"core": ?\{/) > 0 && page.search(/\bcore: ?\{\s*groups: ?\[/) > 0 && page.indexOf('id="set-admin"') < 0 && /PORTAL\.shell\.admin ?= ?\{ ?open:/.test(page)), "the built page carries the table, its rules and Admin Control");
}

// 6. the third surface, Data (step DA0 of the data build, docs/plan-data.md Part A; decision 9000; the owner: "Third column, but not all
// capabilities may be relevant for data"): a row that names no `data` state has none there (a dash), exactly the five rows the owner
// named say Later until step DA3, a kept switch that names "data" survives the three cleaners, and the rules answer on the third
// surface as on the two. Since step DA3c2 (the file's acts stand on the data source's page) Upload a file, Connect a folder and Connect
// a drive are working switches there; step DA3e made Chart and Collect while reading so too, for a column's card, and step CC1 took both back with Make a chart.
{
  console.log("\nthe third surface, Data");
  const NAMED = ["drive", "fcard", "fold", "quick", "table", "up"], BUILT = ["drive", "fcard", "fold", "quick", "table", "up"], WAYS = ["drive", "fold", "up"], LATER = NAMED.filter((id) => !BUILT.includes(id)), has = TAB.rows.filter((r) => C.state(r.id, "data").is !== "none").map((r) => r.id).sort();
  check(J(C.SURFACES) === J(["slides", "dashboards", "data"]) && C.PAGES.includes("data") && C.surface("data") === "data" && C.surface("dash") === "dashboards" && C.surface("dashboards") === "dashboards" && ["slide", "theme", "end", "slides", "anything"].every((w) => C.surface(w) === "slides"),
    "DA0: the surfaces are slides, dashboards, data in that order (a kept list of today keeps its order); the data source's page is the surface data, everything else as before");
  check(TAB.rows.every((r) => C.SURFACES.every((s) => typeof r[s] === "string" && /^(on|none|later:[A-Za-z0-9-]+)$/.test(r[s]))) && J(has) === J(NAMED) && LATER.every((id) => J(C.state(id, "data")) === J({ is: "later", step: "DA3" })) && BUILT.every((id) => C.state(id, "data").is === "on")
    && RAW.core.rows.filter((r) => "data" in r).map((r) => r.id).sort().join() === NAMED.join(),
    "DA0: every row has a state on each of the three surfaces once cleaned; exactly Upload a file, Connect a folder, Connect a drive, Build a formula, Quick bar (step PV5) and Table (step TE3: the cards that dress a sheet's cells) have a place on data, and only they carry the key; the three ways to bring data in are on there (step DA3c2), Build a formula since step FC1 (the owner, 22 December 2026: \"Yes, a switch there too\")", has.join(" "));
  check(TAB.rows.every((r) => BUILT.includes(r.id) || (!C.can(r.id, "data") && !C.allowed(r.id, "data", {}) && !C.built(r.id, "data"))) && C.rail("data").filter((x) => x.on).map((x) => x.id).join() === "table", "DA0: nothing else is built on data yet: no other switch is offered there, nothing else is allowed; of the rail's tools the data page asks Table alone (the sheet's cards, step TE3: no screen draws a rail there, `PORTAL.inserts.rail` never asks it)");
  // step DA3c2: each of the three is a working switch on data: on by default, off there once switched off with Dashboard and Slides untouched, on again
  check(WAYS.every((id) => { const off = C.set({}, id, "data", false); return C.can(id, "data") && C.built(id, "data") && C.allowed(id, "data", {}) && J(off) === J({ [id]: ["data"] }) && !C.allowed(id, "data", off) && !C.allowed(id, "dashboards", off) && C.allowed(id, "slides", off) && J(C.clean(off)) === J(off) && J(C.set(off, id, "data", true)) === "{}"
    && C.allowed(id, "data", C.set({}, id, "dashboards", false)) && C.allowed(id, "data", C.set({}, id, "slides", false)); }),
    "DA3c2: Upload a file, Connect a folder and Connect a drive are working switches on data: on by default, off there once switched off (the other two untouched, the kept value passing the cleaner), on again; a switch kept for a dashboard (a dash there since step DA3d2) or off on slides leaves data on");
  // step CC1: nothing in the Data Factory makes or collects a chart, so Chart and Collect while reading are a dash there, on on the other two; a switch kept there before decides nothing
  check(["chart", "collect"].every((id) => { const kept = { [id]: ["data"] }; return C.state(id, "data").is === "none" && !C.can(id, "data") && !C.allowed(id, "data", {}) && ["dashboards", "slides"].every((w) => C.can(id, w) && C.allowed(id, w, {}) && C.allowed(id, w, kept)) && J(C.clean(kept)) === J(kept) && !C.differs(id, kept); }),
    "CC1: Chart and Collect while reading have no place on data (a dash) and stay working switches on dashboards and slides; a switch kept there before is cleaned as it was and decides nothing");
  // step FC1: Build a formula (the card of a sheet, a slide's table and a dashboard's) is a working switch on each of the three, each alone
  check(["slides", "dashboards", "data"].every((w) => { const off = C.set({}, "fcard", w, false); return C.allowed("fcard", w, {}) && J(off) === J({ fcard: [w] }) && !C.allowed("fcard", w, off) && ["slides", "dashboards", "data"].filter((x) => x !== w).every((x) => C.allowed("fcard", x, off)) && J(C.set(off, "fcard", w, true)) === "{}"; }),
    "FC1: Build a formula is a working switch on slides, on dashboards and on data: on by default, off on one once switched off there, the other two untouched, on again");
  const kept = { chart: ["data"], shape: ["slides", "data"], up: ["data", "dashboards"], moon: ["data", "moon"] };
  check(J(C.clean(kept)) === J({ chart: ["data"], moon: ["data"], shape: ["slides", "data"], up: ["dashboards", "data"] }) && J(C.clean({ shape: ["slides"], motion: ["dashboards", "slides"] })) === J({ motion: ["slides", "dashboards"], shape: ["slides"] }),
    "DA0: a kept switch that names data is kept, in the surfaces' order; a kept value of today reads the same", J(C.clean(kept)));
  // a made-up table: a row on on the three, one that starts off on data, one with no place on data
  const t3 = JSON.parse(J(RAW.core)), W3 = (n) => ({ en: { name: n, line: "L" }, fr: { name: n, line: "L" }, es: { name: n, line: "L" } });
  t3.rows.push({ id: "dx-on", group: "data", words: W3("On"), slides: "on", dashboards: "on", data: "on" }, { id: "dx-off", group: "data", words: W3("Off"), slides: "on", dashboards: "on", data: "on", offAt: ["data"] }, { id: "dx-none", group: "data", words: W3("None"), slides: "on", dashboards: "on" });
  const T3 = C.cleanAll(t3), offD = C.set({}, "dx-on", "data", false, T3), onD = C.set({}, "dx-off", "data", true, T3);
  check(C.can("dx-on", "data", T3) && C.allowed("dx-on", "data", {}, T3) && J(offD) === J({ "dx-on": ["data"] }) && !C.allowed("dx-on", "data", offD, T3) && C.off("dx-on", "data", offD, T3) && C.allowed("dx-on", "slides", offD, T3) && C.allowed("dx-on", "dash", offD, T3) && J(C.set(offD, "dx-on", "data", true, T3)) === "{}"
    && J(C.set(C.set(offD, "dx-on", "slides", false, T3), "dx-on", "dashboards", false, T3)) === J({ "dx-on": ["slides", "dashboards", "data"] }),
    "DA0: a row on on data is a working switch there: allowed by default, off once switched off with the other two untouched, nothing kept once on again", J(offD));
  check(J(T3.rows.filter((r) => r.id === "dx-off")[0].offAt) === J(["data"]) && !C.allowed("dx-off", "data", {}, T3) && J(onD) === J({ "dx-off": ["data"] }) && C.allowed("dx-off", "data", onD, T3) && J(C.set(onD, "dx-off", "data", false, T3)) === "{}",
    "DA0: a row with offAt data starts off there and is on once switched on (the kept list names the switch moved)", J(onD));
  check(!C.differs("dx-on", {}, T3) && C.differs("dx-on", offD, T3) && C.differs("dx-off", {}, T3) && !C.differs("dx-off", onD, T3) && !C.differs("dx-none", {}, T3) && !C.differs("dx-none", { "dx-none": ["data"] }, T3) && C.differs("dx-none", { "dx-none": ["slides"] }, T3)
    && LATER.every((id) => C.differs(id, {})) && WAYS.every((id) => C.differs(id, {}) && !C.differs(id, { [id]: ["slides", "data"] })) && ["table"].every((id) => !C.differs(id, {}) && C.differs(id, { [id]: ["data"] })) && C.differs("table", { table: ["slides", "dashboards"] }) === true
    && TAB.rows.filter((r) => C.differs(r.id, {})).map((r) => r.id).sort().join() === TAB.rows.filter((r) => LATER.includes(r.id) || r.id === "quick" /* on data alone until step TE4b: it reads as not on all */ || C.allowed(r.id, "slides", {}) !== C.allowed(r.id, "dashboards", {})).map((r) => r.id).sort().join(),
    "DA0: Not on all counts Data only for a row that has a place there: a dash never lists a row, a row whose Data says Later is listed while it stands on the other two; a row with no place on data is exactly as before");
}

// 7. the guard, run (plan step OL7; the owner's observation 250: "Yes, add the guard"). tests/test_core_engine.py reads the code as
// text; what must be run to be known is run here: every row a working switch on both surfaces, a card's, a tile's and a way's row
// a row of the table, and one row of cards for a kind on both surfaces. What is let stand is the one allow-list
// tests/core_engine_allowed.json (observations 271, 321, 322), read here too.
{
  const AL = JSON.parse(read("tests", "core_engine_allowed.json")).entries, let_ = (row, s, st) => AL.some((e) => e.row === row && e.surface === s && e.state === st);
  // (f) is the rule of Dashboard and Slides (observation 275). Data is the third surface (step DA0, decision 9000): there a row may
  // have no place (a dash), so its states are held by the block "the third surface, Data" above, not here.
  const guard = (tab, raw) => { const out = []; C.rows(tab).forEach((r) => ["slides", "dashboards"].forEach((s) => {
    const st = C.state(r.id, s, tab), other = s === "slides" ? "dashboards" : "slides", given = raw.rows.filter((x) => x.id === r.id)[0][s];
    if (st.is !== "on" || given !== "on") { if (!let_(r.id, s, given)) out.push(r.id + " " + s + " " + given); return; }
    const starts = !(r.offAt || []).includes(s), off = C.set({}, r.id, s, false, tab), oth0 = C.allowed(r.id, other, {}, tab);      // `offAt` (step AF-E1): a switch that starts off is a working switch too
    if (!C.can(r.id, s, tab) || C.allowed(r.id, s, {}, tab) !== starts || C.allowed(r.id, s, off, tab) || (C.state(r.id, other, tab).is === "on" && C.allowed(r.id, other, off, tab) !== oth0) || !C.allowed(r.id, s, C.set(off, r.id, s, true, tab), tab)) out.push(r.id + " " + s + " does not switch");
  })); return out; };
  console.log("\nthe guard, run");
  const g = guard(TAB, RAW.core);
  check(!g.length, "(f) every row of Admin Control is a working switch on slides and on dashboards: on by default (off to start with where its row says so, `offAt`), off there once switched off, the other surface untouched, on again once switched on (observation 275); let stand: " + AL.filter((e) => e.row).map((e) => e.row + " on " + e.surface).join(", "), g.join("; "));
  const plant = (id, s, v) => { const t = JSON.parse(J(RAW.core)); t.rows.filter((r) => r.id === id)[0][s] = v; return guard(C.cleanAll(t), t); };
  check(J(plant("up", "dashboards", "held:OL-4")) === J(["up dashboards held:OL-4"]) && J(plant("look", "slides", "later:X1")) === J(["look slides later:X1"]) && J(plant("filt", "slides", "none")) === J(["filt slides none"]) && J(plant("logo", "dashboards", "later")) === J(["logo dashboards later"]) && !plant("logo", "dashboards", "none").length,
    "and it fails on a test copy with a row held, later or none; Logo's and Sections' `none` on dashboards alone are let stand (observation 321), nothing else of those rows");
  const CS = {}; new Function("PORTAL", read("templates", "views", "lib", "widgets", "cards.js"))(CS); const K = CS.cards;
  const askedRows = new Set(), ids = TAB.rows.map((r) => r.id); K.kinds().forEach((k) => ["slide", "theme", "dash"].forEach((m) => K.of(k, { mode: m, own: true, allowed: (r) => { askedRows.add(r); return true; } })));
  const strays = [...askedRows].filter((r) => ids.indexOf(r) < 0);
  const tiles = ["chart", "figure", "table", "std", "lchart", "place", "owntable", "text", "picture", "block", "shape", "icon", "ctl"].filter((k) => ids.indexOf(K.row(k)) < 0);      // a chart another source draws is a "chart" (step AF-D): no kind "far"
  check(askedRows.size >= 6 && !strays.length && !tiles.length, "(a) every card with a switch and every kind of tile names a row of the table", strays.concat(tiles).join(", "));
  const yes = () => true, canvasOnly = (k) => K.of(k, { mode: "slide", own: true, allowed: yes }).filter((c) => K.of(k, { mode: "dash", own: true, allowed: yes }).indexOf(c) < 0);
  const more = K.kinds().filter((k) => K.of(k, { mode: "dash", own: true, allowed: yes }).some((c) => K.of(k, { mode: "slide", own: true, allowed: yes }).indexOf(c) < 0));
  const less = K.kinds().filter((k) => canvasOnly(k).some((c) => c !== "arrange" && !(k === "strip" && c === "size")));
  check(!more.length && !less.length, "(c) one row of cards for a kind on both surfaces: with everything allowed, a dashboard shows a kind's cards as a slide does, but what the table marks as a canvas's (Arrange: a grid has no order; the strip's Size: its tile's is the grid's)", more.concat(less).join(", "));
  const B = {}; for (const f of ["pictures-brought-in.js", "pictures.js", "bringin.js"]) new Function("window", "globalThis", read("templates", f))(B, B);
  check(B.PORTAL.bringin.WAYS.every((w) => ids.indexOf(w) >= 0 && C.row(w).group === "data") && TAB.rows.filter((r) => r.group === "data").every((r) => B.PORTAL.bringin.WAYS.indexOf(r.id) >= 0), "(a) the ways of the one Bring in window are the table's rows of bringing data in, each way a row and each row a way");
  // step AF-H (audit finding F11): where the core engine is not carried, a chart's head answers as its row starts (the allow-list's
  // `chead-alone`, step AF-E1); run alone, it must agree with the table's `offAt` on both surfaces, never a second rule of its own
  const H = {}; new Function("PORTAL", read("templates", "views", "lib", "widgets", "chead.js"))(H);
  const hd = ["slide", "dash"].map((k) => H.chead.on(k)), tb = ["slide", "dash"].map((k) => C.allowed("chead", C.surface(k), {}, TAB));
  check(AL.some((e) => e.id === "chead-alone") && J(hd) === J(tb) && J(hd) === J([false, true]), "(b) a chart's head read with no core engine starts as its row of the table says (off on a slide, on on a dashboard: `offAt`), not by a rule of its own", J(hd) + " " + J(tb));
  const rails = TAB.rows.filter((r) => r.rail).filter((r) => ["slide", "dash"].some((k) => r.at.indexOf(k) < 0 && !let_(r.id, C.surface(k), RAW.core.rows.filter((x) => x.id === r.id)[0][C.surface(k)]))).map((r) => r.id);
  check(!rails.length, "(e) a tool of the rail is held by a slide's rail and a dashboard's: built once, for every surface (observation 274)", rails.join(", "));
}

// ---- a design theme's sections (step DT5 of docs/briefs/DT.md, observation 430; the owner's choice 1: "every later capability adds its own
// section by itself"): the rail of a theme's editing screen is read from the table. The theme's own six stand in the table's list
// `sects`; a row that declares one (`sect`) adds its own, in the table's order, with no switch of its own; what it keeps is cleaned by
// one rule and named for whoever copies a theme's values. The made-up row stands here only, never in the table
{
  const MADE = { id: "zmade", group: "look", icon: ["M4 6h16", "M4 12h10", "M4 18h13"], words: { en: { name: "Made-up notes", line: "A capability made up for the check" }, fr: { name: "Notes inventées", line: "Une fonction inventée pour le contrôle" }, es: { name: "Notas inventadas", line: "Una función inventada para la comprobación" } }, caps: [], slides: "on", dashboards: "on",
    sect: { at: 70, mid: "dash", junk: 1, rows: [{ k: "tone", ctl: "seg", words: { en: "Tone", fr: "Ton", es: "Tono" }, opts: [{ v: 0, words: { en: "Calm", fr: "Calme", es: "Sereno" } }, { v: 1, words: { en: "Loud <b>", fr: "Fort", es: "Fuerte" } }, { v: 1, words: { en: "Twice" } }, { v: 1.5, words: { en: "Half" } }] }, { k: "ink", ctl: "colour", words: { en: "Ink" } }, { k: "tone", ctl: "colour", words: { en: "Again" } }, { k: "odd", ctl: "slider", words: { en: "Odd" } }, { k: "one", ctl: "seg", words: { en: "One" }, opts: [{ v: 0, words: { en: "Only" } }] }] } };
  const own = C.sects({}, TAB), ids = (l) => l.map((s) => s.id).join();
  check(ids(own) === "basics,hero,dash,slides,data,file" && own.map((s) => s.mid).join() === "all,band,dash,stage,data,file" && J(C.sectKeys(TAB)) === J(["dash", "basics", "data", "file", "sects"]) && own.every((s) => s.icon.length && !s.rows.length && ["en", "fr", "es"].every((l) => s.words[l].name && s.words[l].line)),
    "the theme's own six sections stand in the table in the owner's order (Basics, Hero, Dashboards, Slides, Data, Downloaded file: step TH-C, observation 467), each with its icon, its words in three languages, what stands in its middle and the key it keeps", J(own.map((s) => [s.id, s.at, s.keep, s.mid])));
  check(!RAW.core.rows.some((r) => "sect" in r) && TAB.rows.length === RAW.core.rows.length && !TAB.rows.some((r) => own.some((s) => s.id === r.id)), "Admin Control is unchanged: no row was added for a section, no row of the table declares one yet, and no row takes a section's id");
  const LW = {}; for (const m of read("..", "packages", "ground-words", "src", "languages.ts").matchAll(/\["((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"\]/g)) if (!LW[m[1]]) LW[m[1]] = [m[2], m[3]];
  const off = own.reduce((a, s) => a.concat(["name", "line"].filter((k) => !LW[s.words.en[k]] || LW[s.words.en[k]][0] !== s.words.fr[k] || LW[s.words.en[k]][1] !== s.words.es[k]).map((k) => s.id + " " + k)), []);
  check(!off.length, "a section of the theme's own is named by the app's own words in French and Spanish (the screen writes it in English and the app translates it)", off.join(", "));
  // a capability registered with a theme section: the seventh, by itself
  const t = JSON.parse(J(RAW.core)); t.rows.push(MADE); const T4 = C.cleanAll(t), l4 = C.sects({}, T4), m = l4[6];
  check(ids(l4) === "basics,hero,dash,slides,data,file,zmade" && m.mid === "dash" && !("junk" in m) && J(m.icon) === J(MADE.icon) && m.words.fr.name === "Notes inventées" && m.words.es.line === MADE.words.es.line && m.keep === "" && C.rows(T4).length === TAB.rows.length + 1,
    "a row that declares its theme section adds a seventh to the rail by itself, with its row's icon and words where it names none; its row is one row of Admin Control like any other", J(m));
  check(J(m.rows) === J([{ k: "tone", ctl: "seg", words: { en: "Tone", fr: "Ton", es: "Tono" }, opts: [{ v: 0, words: { en: "Calm", fr: "Calme", es: "Sereno" } }, { v: 1, words: { en: "Loud b", fr: "Fort", es: "Fuerte" } }] }, { k: "ink", ctl: "colour", words: { en: "Ink", fr: "Ink", es: "Ink" } }]),
    "its panel is values: a choice with its options and a colour, each named in three languages; markup, a key twice, an option twice, a kind of row the screen does not have and a choice of one are dropped", J(m.rows));
  const at = (n) => { const x = JSON.parse(J(t)); x.rows[x.rows.length - 1].sect.at = n; return ids(C.sects({}, C.cleanAll(x))); };
  check(at(35) === "basics,hero,dash,zmade,slides,data,file" && at(60) === "basics,hero,dash,slides,data,file,zmade" && at(1) === "zmade,basics,hero,dash,slides,data,file", "its place in the rail is the table's (`at`); where two say the same place, the table's order", [at(35), at(60), at(1)].join(" | "));
  const bad4 = (fn) => { const x = JSON.parse(J(t)), r = x.rows[x.rows.length - 1]; fn(r, x); return ids(C.sects({}, C.cleanAll(x))); }, six = "basics,hero,dash,slides,data,file";
  check(bad4((r) => { r.sect.at = 0; }) === six && bad4((r) => { r.sect.rows = []; }) === six && bad4((r) => { r.id = "dash"; }) === six && bad4((r) => { r.sect = "x"; }) === six && bad4((r, x) => { x.sects.push(Object.assign({}, x.sects[0])); }) === six + ",zmade" && bad4((r, x) => { x.sects[0].words.fr = {}; }) === "hero,dash,slides,data,file,zmade",
    "a declaration with no place or no row of its own, one that takes the id of a section of the theme's own, a section twice and one without its three languages are dropped");
  // no switch of its own: listed while its capability is allowed on a surface; off everywhere, the section leaves the rail and what it keeps stays
  const offOne = C.set({}, "zmade", "slides", false, T4), offAll = C.set(offOne, "zmade", "dashboards", false, T4);
  check(ids(C.sects(offOne, T4)).endsWith(",zmade") && ids(C.sects(offAll, T4)) === six && C.sect("zmade", T4) === m && J(C.sectNow("zmade", { tone: 1 }, "#112233", T4)) === J({ tone: 1, ink: "#112233" }) && J(Object.keys(C.clean(offAll))) === J(["zmade"]),
    "a section has no switch of its own: it stands in the rail while its capability is allowed on a surface, leaves it when its row is switched off everywhere, and what it kept is still read");
  // what it keeps: one rule, one key beside `basics`
  const K = C.sectsKeep({ zmade: { tone: 1, ink: "#b4432e", more: "x", big: 100 }, later: { a: 3 }, "Bad id": { a: 1 }, none: {}, list: [1] });
  check(J(K) === J({ later: { a: 3 }, zmade: { ink: "#B4432E", tone: 1 } }) && C.sectsKeep({}) === null && C.sectsKeep(null) === null && C.sectsKeep({ a: {} }) === null,
    "what the table's sections keep is cleaned by one rule (a row's id, its keys, a whole number to 99 or a colour); a section this table does not know is kept as it is, never dropped", J(K));
  check(J(C.sectNow("zmade", null, "#b4432e", T4)) === J({ tone: 0, ink: "#B4432E" }) && J(C.sectNow("zmade", { tone: 7, ink: "red" }, "#B4432E", T4)) === J({ tone: 0, ink: "#B4432E" }) && J(C.sectNow("zmade", { tone: 1, ink: "#000000", gone: 5 }, "#B4432E", T4)) === J({ tone: 1, ink: "#000000" }) && C.sectNow("nope", {}, "#000000", T4) === null && C.sectNow("dash", {}, "#000000", T4) && J(C.sectNow("dash", {}, "#000000", T4)) === "{}",
    "following, a choice shows its first option and a colour the Brand colour; setting its own, its values where its rows take them", J(C.sectNow("zmade", { tone: 7, ink: "red" }, "#B4432E", T4)));
  // the code keeps no second list: the rail, the panel and a step of Undo read the table
  const SE = read("templates", "editor", "sections.js"), HD = read("templates", "editor", "head.js"), PN = read("templates", "editor", "panel.js"), CSS = read("templates", "shell.css");
  check(/function sectList\(\) \{ return P\.core\.sects\(\); \}/.test(SE) && !/"Tiles, charts and figures"|"Colour, fonts and logo"|\["basics",/.test(SE + HD + PN) && !/data-sect="(basics|dash|data)"|:is\(\[data-sect/.test(CSS) && /\.ed\[data-ov\]/.test(CSS),
    "the editing screen holds no list of sections: its rail is PORTAL.core.sects(), and no stylesheet names a section whose middle is the overview");
  const snap = (HD.match(/function snap\(\) \{[^\n]*/) || [""])[0], keys = (HD.match(/function valKeys\(\) \{[^\n]*/) || [""])[0], rest = (HD.match(/function restore\(s\) \{[\s\S]*?\n    \}/) || [""])[0];
  check(/valKeys\(\)/.test(snap) && /P\.core\.sectKeys\(\)/.test(keys) && /valKeys\(\)\.forEach/.test(rest) && !/dash|data|file|basics/.test(snap + keys) && !/E\.values\.(dash|data|file)\b/.test(rest),
    "a step of Undo names a section's values by the table (`sectKeys`), never by a list of its own: a section's value cannot be left out of `snap` and `restore`", snap.slice(0, 160));
  check(/sects: o\.sects \|\| null/.test(read("..", "packages", "ground-keeping", "src", "themes-company-theme-shared.ts")) && /ask\.sects\(c\.sects\)/.test(read("..", "packages", "ground-keeping", "src", "themes-company-theme-shared.ts")) && /sects: function \(v\) \{ return PORTAL\.core && PORTAL\.core\.sectsKeep\(v\); \}/.test(read("templates", "shell", "themes.js")) && /export function sects\(v\)/.test(read("functions", "api", "store.js")),
    "what the table's sections keep is sent with the default theme, taken back cleaned, and has its strict copy in the store");
}

console.log(bad ? "\n" + bad + " check(s) failed" : "\nall passed");
process.exit(bad ? 1 : 0);
