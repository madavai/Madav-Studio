// A lens you drag (group FR-O: plan rows F22 and FX2): node tools/check-glass.mjs
// templates/glass.js (PORTAL.glass) is pure but for its drawing. Read here alone, it must make a chart's description again the other way
// by a fixed rule (a year before), say why where it cannot, and change nothing it is given.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const W = {}; new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "glass.js"), "utf8"))(W, W);
const SRC = fs.readFileSync(path.join(ROOT, "templates", "glass.js"), "utf8"), GL = W.PORTAL.glass, J = JSON.stringify, pure = SRC.slice(0, SRC.indexOf("// ---- the drawing"));
const have = ["2025-01", "2025-02", "2025-03", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03"];
const d = { form: "columns", m: "amount", dims: ["month"], f: {}, tn: { a: 1 }, memo: "x", title: "Sales" };
const fig = { form: "figure", m: "amount", dims: [], f: {} };
const A = (o) => Object.assign({ months: have, view: { months: [], F: { region: ["North"] } } }, o || {});
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no screen, no store, no clock and no chance: values only");
check(GL.NAME === "A year before" && !!GL.NONE && !!GL.TIP && !["KINDS", "other", "menu", "clean"].some((k) => k in GL) && typeof GL.press === "function", "one way since step BU1 (as a table and in another form left with step FX21, against the budget with the Budget): a name, words for where it cannot be shown, one press and no menu");
check(J(GL.shift(["2026-01", "2026-03", "2026-04", "bad"], have)) === J(["2025-01", "2025-03"]) && J(GL.shift(["2025-01"], have)) === "[]", "a year back: each month a year earlier, only those the page has");
check(J(GL.stands(fig, { months: [] }, have)) === J(["2026-01", "2026-02", "2026-03"]) && J(GL.stands(d, { months: [] }, have)) === J(have) && J(GL.stands(d, { months: ["2025-12"] }, have)) === J(["2025-12"]) && J(GL.stands({ f: { month: ["2026-02"] } }, { months: ["2025-12"] }, have)) === J(["2026-02"]) && J(GL.stands({ ap: 1, f: { region: ["North"] } }, { months: ["2025-12"] }, have)) === J(["2026-01", "2026-02", "2026-03"]) && J(GL.stands({ f: { region: ["North"] } }, { months: ["2025-12"] }, have)) === J(["2025-12"]),
  "the months a chart stands under: its own, else its view's, else the latest year the page has, an axis of months every month of it (F135); a chart that stands apart does not follow the view, one with filters of its own that does not, does (step FL1b)");
const y1 = GL.way(d, A());
check(y1.d && J(y1.view.months) === J(["2025-01", "2025-02", "2025-03"]) && J(y1.view.F) === J({ region: ["North"] }) && !y1.d.tn && !y1.d.memo && J(y1.d.f) === "{}", "a year before: the view's months a year back, its other filters kept; what plays or is pinned to the first drawing is left out of the second", J(y1));
const y2 = GL.way(Object.assign({}, d, { ap: 1, f: { region: ["South"] } }), A());
check(y2.d && J(y2.d.f) === J({ region: ["South"], month: ["2025-01", "2025-02", "2025-03"] }) && J(y2.view.months) === "[]", "a chart that stands apart is narrowed in its own filters", J(y2));
const yo = GL.way(Object.assign({}, d, { f: { month: ["2026-01"] } }), A());
check(yo.d && J(yo.d.f) === J({ month: ["2025-01"] }) && J(yo.d._yb) === J(["2026-01"]), "a chart with a month of its own is a year before in that month, whether it stands apart or not", J(yo));
check(GL.way(d, A({ months: ["2026-01", "2026-02"] })).why === GL.NONE, "no year before on the page: said, nothing drawn");
// F135: a chart by month says its own months, so that the engine draws each figure under the same month a year after it; no other chart does
check(/Both years/.test(GL.way({ form: "columns", m: "amount", dims: ["month"], split: "month", sy: 1, f: {} }, A()).why), "years beside each other hold both already: said, nothing drawn");
const y3 = GL.way(d, A({ view: { months: ["2025-02", "2026-02", "2026-03"], F: {} } }));
check(J(y1.d._yb) === J(have) && J(y3.d._yb) === J(["2025-02", "2026-02", "2026-03"]) && J(y3.view.months) === J(["2025-02", "2025-03"]) && !("_yb" in GL.way(fig, A()).d) && !("_yb" in GL.way({ form: "bars", m: "amount", dims: ["region"], f: {} }, A()).d), "F135: a chart by month keeps its own months as its places, those with no year before among them; a figure or a chart by region has none", J([y1.d._yb, y3]));
check(["line", "columns", "area", "bars", "table", "waterfall", "mix", "combo", "stock"].every((f) => GL.byMonth({ form: f, dims: ["month"] })) && GL.byMonth({ form: "spark", dims: [] }) && GL.byMonth({ form: "heat", dims: ["region"], split: "month" }) && !GL.byMonth({ form: "pie", dims: ["month"] }) && !GL.byMonth({ form: "line", dims: ["region"] }) && !GL.byMonth(null), "F135: which charts stand on an axis of months");
// F135, decision 6021: one scale for both years
check(J(GL.join({ k: "cols", lo: 0, hi: 800, b: 0, log: false }, { k: "cols", lo: -400, hi: 1600, b: 9, log: false })) === J({ k: "cols", lo: -400, hi: 1600, b: 9, log: false }) && J(GL.join({ k: "mix", l: 5, r: 9 }, { k: "mix", l: 7, r: 2 })) === J({ k: "mix", l: 7, r: 9 }) && GL.join({ k: "cols", lo: 0, hi: 1 }, { k: "bars", lo: 0, hi: 1 }) === null && GL.join(null, { k: "bars" }) === null, "F135: one scale for both years holds the lowest and the highest of the two; two kinds of drawing share none");
const was = J(d); GL.way(d, A());
check(J(d) === was && J(GL.way(d, A())) === J(GL.way(d, A())), "what it is given is not changed; the same chart always gives the same second drawing");
check(GL.way(null, A()).why === "" && !("d" in GL.way(null, A())), "no chart gives nothing");
// in hand or not: one press takes it, the next puts it away; taken, one line says what to do with it, once
const lend = (...ms) => ({ things: () => ms.map((m, i) => ({ from: String(i) })), eng: (f) => (ms[+f] ? { months: () => ms[+f] } : null) }), one = have.slice(5), late = null;
check(GL.able(have) && !GL.able(one) && !GL.able([]) && !GL.able(null) && !GL.able(["2025-01", "2026-02"]) && GL.reach(lend(one, have)) && !GL.reach(lend(one, one)) && GL.reach(lend(one, late)) && GL.reach(lend()), "a page can show a year before where it holds a month and the same month a year earlier; a page of several sources where one of them can, or is not read yet");
const said = []; W.PORTAL.said = { say: (t, o) => said.push([t, o]), hush: () => said.push(["", 0]) };
const p1 = GL.press(), n1 = GL.now(), p2 = GL.press(), n2 = GL.now();
check(p1 === true && n1 === true && p2 === false && n2 === false && said.length === 2 && /a year before/.test(said[0][0]) && said[0][1].undo === false && said[1][0] === "", "a press takes the lens and says what to do with it; the next puts it away and takes the words back", J([p1, n1, p2, n2, said]));
const p3 = GL.press(lend(one));
check(p3 === false && GL.now() === false && said[2][0] === GL.WHY && GL.WHY === "A lens needs figures of a year before.", "on a page that cannot, a press says why and takes nothing", J([p3, said[2]]));
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
