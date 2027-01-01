// Send to any dashboard; no special My dashboard (templates/sendto.js, plan step U18; the owner's observation 126): which dashboards a
// tile can be sent to, the one Send to list a slide's "Put it in a presentation" asks too, what lands, and the one-time move of an old My
// dashboard, as values. Run by tests/test_sendto.py.
//   node tools/check-sendto.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "sendto-old-moved.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "sendto.js"), "utf8"), ctx);
const S = ctx.window.PORTAL.sendto, J = (x) => JSON.stringify(x);

// 1. the one rule of a Send to list: in order, once, never where it stands, never one that holds it
const decks = [{ key: "d1", name: "Q3 review" }, { key: "d2", name: "Board", has: true }, { key: "d3", name: "  Plan   2027 " }, { key: "d1", name: "Again" }, { key: "", name: "No key" }, { key: "d4", name: "" }];
check(J(S.targets(decks, null)) === J([{ key: "d1", name: "Q3 review" }, { key: "d3", name: "Plan 2027" }]), "a slide's presentations: every one but one that already holds it, once each, names on one line", J(S.targets(decks, null)));
check(J(S.targets(decks, "d1").map((t) => t.key)) === J(["d3"]), "never the one it stands on");
check(J(S.targets(null, "x")) === "[]" && J(S.targets([null, 3, "a"], "")) === "[]", "nothing given, nothing listed");

// 2. the dashboards of the home, by the page that draws each
const docs = [{ key: "doc-organization", kind: "presentation", name: "Organization", href: "#organization" }, { key: "doc-chargeback", kind: "dashboard", name: "Chargeback", href: "#chargeback" },
  { key: "doc-operational-kpis", kind: "dashboard", name: "Ops KPIs (Americas)", href: "#operational-kpis" }, { key: "page-ab12cd34", kind: "dashboard", name: "Q4 board", href: "#page-ab12cd34" },
  { key: "page-ff00ee11", kind: "dashboard", name: "Sales file", href: "#page-ff00ee11" }, { key: "deck-x1y2", kind: "presentation", name: "My deck", href: "#deck-x1y2" }, { key: "doc-unknown", kind: "dashboard", name: "Elsewhere", href: "#nowhere" }];
const D = S.dashboards(docs);
check(J(D.map((t) => t.key)) === J(["page-ab12cd34", "page-ff00ee11"]), "every dashboard of the home, made with New or brought in: no presentation, and none of a built-in page, which left the code (step CL8; a kept entry `doc-<id>` draws nothing)", J(D));
check(D[0].name === "Q4 board" && D[1].name === "Sales file", "each under its own name");
check(J(S.targets(D, "page-ab12cd34").map((t) => t.key)) === J(["page-ff00ee11"]) && S.targets(D, "elsewhere").length === 2, "a tile's list: every dashboard but the one it stands on");

// 3. what lands: a live reference to its page and KPI, never its figures
const own = { id: "k1", type: "kpi", form: "columns", m: "amount", dims: ["month"], title: "Amount", tab: "T", at: [1, 1, 6, 4], size: "w4" };
const L1 = S.land(own, "chargeback", "n1");
check(J(L1) === J({ id: "n1", type: "far", from: "chargeback", size: "w4", kpi: { type: "kpi", form: "columns", m: "amount", dims: ["month"], title: "Amount" } }), "a reader's own KPI lands as its description, live from its page, without its place or tab there", J(L1));
check(J(S.land({ std: "cb-amount", size: "w6" }, "chargeback", "n2")) === J({ id: "n2", type: "far", from: "chargeback", size: "w6", std: "cb-amount" }), "a standard tile lands by its id");
const far = { id: "f1", type: "far", from: "people", kpi: { form: "bars", m: "hours", dims: ["coe"] }, size: "w12" };
check(J(S.land(far, "page-ab12cd34", "n3")) === J({ id: "n3", type: "far", from: "people", size: "w12", kpi: { form: "bars", m: "hours", dims: ["coe"] } }), "a tile sent from elsewhere lands as a reference to where it comes from");
check(S.land({ kind: "text", text: "Hi" }, "page-ab12cd34", "n4") === null && S.land({ type: "kpi" }, "chargeback", "n5") === null && S.land(own, "Bad Key!", "n6") === null && S.land(null) === null, "a part, a tile with no KPI or no page to draw it lands nowhere");
check(J(own.tab) === J("T") && own.at.length === 4, "the tile given is left as it was");

// 4. the one-time move of an old My dashboard
const kept = { mine: { v: 3, star: "v1", at: "#my-dashboard", key: "", page: "My dashboard", views: [{ id: "v1", name: "My view", items: [{ id: "a", type: "far", from: "people", std: "pp-head" }] }] }, chargeback: { v: 3, views: [] } };
const M1 = S.moveMine(kept, "ab12cd34");
check(M1.moved && J(M1.page) === J({ id: "ab12cd34", title: "My dashboard" }) && !("mine" in M1.widgets) && M1.widgets["page-ab12cd34"].views[0].items[0].std === "pp-head" && M1.widgets["page-ab12cd34"].at === "#page-ab12cd34", "one that held tiles becomes an ordinary dashboard holding the same tiles", J(M1));
check(J(M1.widgets.chargeback) === J(kept.chargeback) && "mine" in kept, "nothing else is touched, and the value given is left as it was");
const M2 = S.moveMine(M1.widgets, "zz99yy88");
check(!M2.moved && M2.page === null && J(M2.widgets) === J(M1.widgets), "run twice, nothing changes");
const M3 = S.moveMine({ mine: { v: 3, views: [{ id: "v1", name: "My view", items: [] }] }, people: {} }, "cd34ef56");
check(M3.moved && M3.page === null && J(M3.widgets) === J({ people: {} }), "an empty one simply goes");
check(S.moveMine({ mine: { inbox: [{ id: "x", type: "far", from: "people", std: "a" }] } }, "ef56ab12").page !== null, "one with tiles still waiting to land is kept too");
check(S.moveMine(null, "ab12cd34").moved === false && S.moveMine({}, "ab12cd34").moved === false, "nothing kept, nothing moved");

// 5. the home's kept values follow the move
const front = { order: "mine", keys: ["doc-chargeback", "doc-my-dashboard", "slide-s1"], size: { "doc-my-dashboard": "w2" }, hide: [] };
check(J(S.rekey(front, "doc-my-dashboard", "page-ab12cd34")) === J({ order: "mine", keys: ["doc-chargeback", "page-ab12cd34", "slide-s1"], size: { "page-ab12cd34": "w2" }, hide: [] }), "its place and size on the home follow it");
check(J(S.rekey(front, "doc-my-dashboard", null)) === J({ order: "mine", keys: ["doc-chargeback", "slide-s1"], size: {}, hide: [] }), "an empty one's place goes with it");
check(J(S.rekey([null, "a", 2], "b", null)) === J([null, "a", 2]), "nothing else in a value is changed");

console.log(bad ? bad + " failed" : "All checks passed");
process.exit(bad ? 1 : 0);
