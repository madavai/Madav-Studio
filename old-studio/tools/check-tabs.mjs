// The tabs of a dashboard as values (plan step U1): node tools/check-tabs.mjs
// The rules of templates/views/lib/widgets/tabs.js (PORTAL.tabs) are pure: no page, no screen. Read here as the one part they are,
// with nothing of a browser beside them, they must say which tabs a dashboard has, give the arrangement after each operation as a
// new value, refuse what cannot be, say what a step of Undo keeps, and give the editing screen's strip its entries.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "tabs.js"), "utf8");
const P = {}; new Function("PORTAL", SRC)(P);                         // nothing but the object it fills: no window, no document
const T = P.tabs, J = JSON.stringify, names = (l) => l.map((x) => x.name + ":" + x.n).join(" ");
check(!/\b(document|window|localStorage|querySelector|addEventListener)\b/.test(SRC.replace(/^\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

// which tabs a dashboard has
const A = { items: [{ id: "a" }, { id: "b", tab: "Costs" }, { id: "c", tab: "Vendors" }, { id: "d", tab: "Costs" }, { id: "e" }] };
check(names(T.list(A.items)) === "Main:2 Costs:2 Vendors:1" && J(T.list(A.items)[1].ids) === '["b","d"]', "a view kept before the step reads as it always did: Main first, then the names its KPIs carry as they first come", names(T.list(A.items)));
check(T.list([{ id: "a" }, { id: "b" }]).length === 0 && T.list([]).length === 0, "no named tab, no tabs");
check(names(T.list([{ id: "b", tab: "Costs" }])) === "Costs:1", "Main is not there when nothing stands in it");
check(names(T.list(A.items, ["Vendors", "Empty", "Costs"])) === "Main:2 Vendors:1 Empty:0 Costs:2", "a kept order is followed, an empty tab included", names(T.list(A.items, ["Vendors", "Empty", "Costs"])));
check(names(T.list(A.items, ["Vendors"])) === "Main:2 Vendors:1 Costs:2", "a name the kept order does not hold comes after it");
check(J(T.clean([" Costs  per CoE ", "costs per coe", "Main", "", 7, null, "x".repeat(40)])) === J(["Costs per CoE", "x".repeat(24)]) && T.clean([]) === null && T.clean("no") === null && T.clean(Array.from({ length: 30 }, (_, i) => "t" + i)).length === T.MAX,
  "a kept order is made safe: one line, 24 letters, each name once, never Main, twelve at most; nothing left is no order");
check(T.show(["", "Costs"], "Costs") === "Costs" && T.show(["", "Costs"], "Gone") === "" && T.show(T.list(A.items), "Vendors") === "Vendors" && T.show([], "x") === "", "the tab that shows is the one wanted where it exists, else the first");

// the operations: arrangement in, arrangement out
const was = J(A);
const a1 = T.add(A, "  Plans ");
check(a1 !== A && J(a1.tabs) === J(["Costs", "Vendors", "Plans"]) && J(a1.items) === J(A.items) && J(A) === was, "add: the new tab last, empty, kept in the order; what came in is not changed", J(a1.tabs));
check(T.add(A, "") === A && T.add(A, "main") === A && T.add(A, "COSTS") === A && T.add(a1, "Plans") === a1, "add refuses an empty name, Main and a name in use (whatever its capitals): the same arrangement comes back");
let full = { items: [] }; for (let i = 0; i < T.MAX; i++) full = T.add(full, "t" + i);
check(full.tabs.length === T.MAX && T.add(full, "one more") === full, "a thirteenth tab is refused");
const a2 = T.rename(a1, "Costs", "Costs by CoE");
check(J(a2.tabs) === J(["Costs by CoE", "Vendors", "Plans"]) && a2.items.filter((x) => x.tab === "Costs by CoE").length === 2 && !a2.items.some((x) => x.tab === "Costs") && a1.items[1].tab === "Costs", "rename: the tab keeps its place and its KPIs follow");
check(T.rename(a1, "Costs", "Vendors") === a1 && T.rename(a1, "Costs", "Main") === a1 && T.rename(a1, "Nope", "x") === a1 && T.rename(a1, "Costs", "Costs") === a1 && J(T.rename(a1, "Costs", "COSTS").tabs) === J(["COSTS", "Vendors", "Plans"]),
  "rename refuses a name in use, Main, a tab that is not there and the same name; its own name in other capitals is taken");
const a3 = T.remove(a2, "Costs by CoE");
check(J(a3.tabs) === J(["Vendors", "Plans"]) && a3.items.length === 5 && names(T.list(a3.items, a3.tabs)) === "Main:4 Vendors:1 Plans:0", "remove: its KPIs go back to Main, nothing is lost", names(T.list(a3.items, a3.tabs)));
check(T.remove(a3, "Costs by CoE") === a3 && T.remove(a3, "") === a3, "remove refuses a tab that is not there, and Main");
const a4 = T.remove(T.remove(a3, "Vendors"), "Plans");
check(!("tabs" in a4) && T.list(a4.items, a4.tabs).length === 0, "the last named tab removed leaves a dashboard without tabs, and no order kept");
const a5 = T.order(a1, ["Plans", "Costs"]);
check(J(a5.tabs) === J(["Plans", "Costs", "Vendors"]) && names(T.list(a5.items, a5.tabs)) === "Main:2 Plans:0 Costs:2 Vendors:1", "order: the named tabs in the order given, one not named after them, Main first all the same", J(a5.tabs));
check(T.order(a1, ["Costs", "Vendors", "Plans"]) === a1 && T.order(a1, ["", "Nope", 3]) === a1 && T.order(a1, null) === a1, "an order that changes nothing, or names nothing that is there, gives the same arrangement back");
check(J(T.order(A, ["Vendors", "Costs"]).tabs) === J(["Vendors", "Costs"]), "a view with no kept order takes one at its first reorder");

// what a step of Undo keeps
const s1 = T.step(A, a1);
check(T.step(A, A) === null && T.step(a1, T.add(a1, "Plans")) === null && T.step(A, { items: A.items.slice() }) === null, "a change that changed nothing is no step");
check(!!s1 && J(s1.items) === J(A.items) && s1.tabs === null && J(T.step(a1, a2).tabs) === J(a1.tabs), "a step keeps the arrangement as it was before the change: its KPIs and its order of tabs");

// the dashboard's tabs as the editing screen reads them (plan step DT1: the side column of tabs deleted; no small drawing of the tiles)
const st = T.strip({ key: "chargeback", title: "Chargeback", can: true, items: a5.items, tabs: a5.tabs, now: "Costs" });
check(st.kind === "dash" && st.key === "chargeback" && st.title === "Chargeback" && st.can === true && st.items.map((x) => x.name + (x.on ? "*" : "")).join(" ") === "Main Plans Costs* Vendors" && st.items.every((x, i) => x.key === "tab-" + i && x.kind === "tab"),
  "the strip holds the dashboard's own tabs in their order, the one that shows lit, and nothing else", st.items.map((x) => x.name + (x.on ? "*" : "")).join(" "));
check(st.items.every((x) => !("sizes" in x)) && st.items[0].tab === "" && st.items[0].n === 2 && st.items[2].n === 2, "each entry says how many tiles it holds, and nothing of a small drawing", J(st.items[2]));
const st0 = T.strip({ key: "p", title: "P", items: [{ id: "a" }, { id: "b" }], now: "Gone" });
check(st0.items.length === 1 && st0.items[0].name === "Main" && st0.items[0].on && st0.items[0].n === 2 && st0.can === false && T.strip().items.length === 1, "a dashboard with no named tab is its Main alone; with nothing given it is an empty Main");

console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
