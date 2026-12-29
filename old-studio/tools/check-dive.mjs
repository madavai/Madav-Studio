// A dashboard you dive into (group FR-O: plan row F24): node tools/check-dive.mjs
// templates/dive.js (PORTAL.dive) is pure but for its drawing. Read here alone, it must say where a chart opens, what a level deeper is
// tried by, and make each level's description narrowed by the steps taken, by fixed rules.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const RULES = fs.readFileSync(path.join(ROOT, "templates", "dive-grouping-comes-next.js"), "utf8"), W = {}; new Function("window", "globalThis", RULES)(W, W); new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "dive.js"), "utf8"))(W, W);
const SRC = RULES + fs.readFileSync(path.join(ROOT, "templates", "dive.js"), "utf8"), DV = W.PORTAL.dive, J = JSON.stringify, pure = SRC.slice(0, SRC.indexOf("// ---- the drawing"));
const A = { dims: [["month", "Month"], ["region", "Region"], ["country", "Country"], ["product", "Product"]], months: ["2026-01", "2026-02", "2026-03"] };
const d = { form: "ring", m: "amount", dims: ["country"], split: "product", f: {}, top: 5, title: "Sales by country", tn: { a: 1 }, drill: true, tab: "Main" };
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no screen, no store, no clock and no chance: values only");
check(DV.start(d, A) === "country" && DV.start({ dims: [] }, A) === "region" && DV.start({ dims: ["month"] }, A) === "region" && DV.start({ dims: [] }, { dims: [["month", "Month"]], months: A.months }) === "month" && DV.start({ dims: [] }, { dims: [], months: [] }) === "" && DV.start({ dims: ["gone"] }, A) === "region",
  "where a chart opens: at its own first grouping, else the page's first, else its months, else every line; a grouping the page no longer has is not used");
check(J(DV.order(d, A, ["country"])) === J(["region", "product", "month", ""]) && J(DV.order(d, A, ["country", "region", "product", "month"])) === J([""]) && J(DV.order(d, A, ["country", "region", "product", "month", ""])) === "[]" && J(DV.order({ dims: [] }, { dims: A.dims, months: ["2026-01"] }, [])) === J(["region", "country", "product", ""]),
  "a level deeper is tried by the page's groupings not used yet (the chart's own first), then its months (more than one), then every line; nothing twice", J(DV.order(d, A, ["country"])));
const l0 = DV.level(d, "country", [], { months: ["2026-02"], F: { region: ["North"] } });
check(l0.d.form === "ring" && J(l0.d.dims) === J(["country"]) && l0.d.split === "" && l0.d.top === DV.TOP && !l0.d.tn && !l0.d.drill && !l0.d.tab && l0.d.title === "" && J(l0.view) === J({ months: ["2026-02"], F: { region: ["North"] } }), "a level: one grouping, the chart's form where it shows one grouping, no split, the largest twenty; what plays and where the tile stands left out; the view it stood under kept", J(l0));
const l1 = DV.level(d, "product", [{ k: "country", n: "France" }], { months: [], F: { region: ["North"] } });
check(l1.d.form === "ring" && J(l1.d.dims) === J(["product"]) && J(l1.view.F) === J({ region: ["North"], country: ["France"] }) && J(l1.d.f) === "{}", "a step taken narrows the view to its member; the next grouping is drawn", J(l1));
const l2 = DV.level(Object.assign({}, d, { ap: 1, f: { channel: ["Web"] } }), "month", [{ k: "country", n: "France" }, { k: "product", n: "Bike" }], { months: ["2026-01"], F: {} });
check(l2.d.form === "line" && J(l2.d.dims) === J(["month"]) && l2.d.top === 0 && l2.d.sort === "name" && J(l2.d.f) === J({ channel: ["Web"], country: ["France"], product: ["Bike"] }) && J(l2.view.F) === "{}", "a chart that stands apart is narrowed in its own filters; its months are a line in order", J(l2));
const l2b = DV.level(Object.assign({}, d, { f: { channel: ["Web"] } }), "month", [{ k: "country", n: "France" }, { k: "channel", n: "Shop" }], { months: ["2026-01"], F: { region: ["North"] } });
check(J(l2b.d.f) === J({ channel: ["Shop"] }) && J(l2b.view) === J({ months: ["2026-01"], F: { region: ["North"], country: ["France"] } }), "a chart with a filter of its own that does not stand apart keeps the view it stands in; a step taken on its own column narrows its own filter (step FL1b)", J(l2b));
const l3 = DV.level(d, "", [{ k: "country", n: "France" }, { k: "month", n: "2026-02" }], { months: [], F: {} });
check(l3.d.form === "lines" && J(l3.d.dims) === "[]" && J(l3.view) === J({ months: ["2026-02"], F: { country: ["France"] } }) && DV.level({ form: "gauge", dims: [], f: {} }, "region", [], null).d.form === "bars" && DV.level({ form: "area", dims: [], f: {} }, "month", [], null).d.form === "area", "the finest level is every line, under the month and the members chosen; a form that cannot show a grouping becomes bars, one over time stays");
check(J(DV.trail("Sales", [{ k: "country", n: "France" }, { k: "month", n: "2026-02", s: "February 2026" }])) === J(["Sales", "France", "February 2026"]) && DV.trail("", [])[0] === "The chart" && /finest/.test(DV.said("", true)) && /Click a mark/.test(DV.said("region", true)), "the trail names each step from the top; the line under it says what a click does");
const was = J(d); DV.level(d, "region", [{ k: "country", n: "France" }], { months: [], F: {} });
check(J(d) === was && J(DV.level(d, "region", [], null)) === J(DV.level(d, "region", [], null)) && DV.level(d, "region", new Array(20).fill({ k: "x", n: "y" }), null).d.dims.length === 1, "what it is given is not changed; the same steps always give the same level");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
