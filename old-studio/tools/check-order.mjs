// The order a chart's members stand in (step CP1b, point C7): node tools/check-order.mjs
// templates/views/lib/widgets/order.js (PORTAL.order) read alone, with the one rule "as in the data" of PORTAL.plot: by another figure, by hand, turned round, what is
// kept of it, a member of a newer file last, the rest last in every order; the app and a downloaded page read the same file.
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8");
let bad = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said === undefined ? "" : "  (" + J(said) + ")")); if (!ok) bad++; };
const SRC = read("views/lib/widgets/order.js"), P = { plot: { inData: (a, b) => a - b } }; new Function("window", read("views/lib/widgets-order-members-stand.js"))({ PORTAL: P }); new Function("PORTAL", SRC)(P); const O = P.order;
check(!/\b(document|window|localStorage|querySelector)\b/.test((SRC + read("../../packages/ground-counting/src/order.ts")).replace(/\/\/.*$/gm, "")), "values in, an order out: no page, no store");
// three regions by the sales and the units worked out by hand: North 180 and 21, East 80 and 13, South 20 and 31; a fourth with no figure; the rest
const N = { 0: "North", 1: "South", 2: "East", 3: "West" }, V = { 0: 180, 1: 20, 2: 80, 3: null, "~": 9 }, U = { 0: 21, 1: 31, 2: 13, 3: 1 }, o = { val: (k) => V[k], by: (k) => U[k], name: (k) => N[k] };
const s = (d, x) => O.sort(["0", "1", "2", "3", "~"], d, Object.assign({}, o, x)).map((k) => (N[k] || k)[0]).join("");
check(s({ sort: "value" }) === "NESW~" && s({ sort: "value", up: 1 }) === "SENW~", "largest first, and smallest first: a member with no figure after them both times, the rest last", [s({ sort: "value" }), s({ sort: "value", up: 1 })]);
check(s({ sort: "by" }) === "SNEW~" && s({ sort: "by", up: 1 }) === "WENS~", "by another figure, and turned round", [s({ sort: "by" }), s({ sort: "by", up: 1 })]);
check(s({ sort: "name" }) === "ENSW~" && s({ sort: "name", up: 1 }) === "WSNE~" && s({ sort: "data", up: 1 }) === "WESN~", "by name and Z to A; the last row first", s({ sort: "name", up: 1 }));
check(s({ sort: "hand" }, { hand: ["East", "Gone", "North"] }) === "ENSW~" && s({ sort: "hand", up: 1 }, { hand: ["East", "Gone", "North"] }) === "NESW~", "by hand: a name no longer there is passed over, those the list does not name stand last, in the order of the data, also turned round", s({ sort: "hand", up: 1 }, { hand: ["East", "Gone", "North"] }));
const C = (d) => O.clean(d, (k) => k === "m1");
check(J(C({ sort: "by", sb: "m1", up: 1, so: 1 })) === J({ sort: "by", sb: "m1", up: 1, so: 1 }) && J(C({ sort: "by", sb: "gone" })) === "{}" && J(C({ sort: "hand", hand: {} })) === "{}" && J(C({ sort: "hand", hand: { d0: ["a", "a", "b"] }, so: 1 })) === J({ sort: "hand", hand: { d0: ["a", "b"] }, so: 1 }), "kept as values: a figure the data no longer has, or an empty list, and the order is the largest first; a name once", C({ sort: "hand", hand: { d0: ["a", "a", "b"] }, so: 1 }));
check(J(C({ sort: "value", so: 1 })) === "{}" && J(C({ sort: "name" })) === "{}" && J(C({ top: 5, tl: 1 })) === J({ tl: 1 }) && J(C({ tl: 1 })) === "{}", "nothing is kept that says nothing");
check(O.plain({ sort: "name" }) && !O.plain({ sort: "name", so: 1 }) && O.for2({ sort: "name" }).sort === "value" && O.for2({ sort: "name", so: 1 }).sort === "name" && O.for2({ sort: "data" }).sort === "data", "a chart ordered by name before this step keeps its colours the largest first; one ordered since holds the order for them too");
check(J(O.moved(["a", "b", "c"], 0, 1)) === J(["b", "a", "c"]) && J(O.moved(["a", "b", "c"], 2, 0)) === J(["c", "a", "b"]) && O.which({ sort: "value" }) === "largest" && O.which({ up: 1 }) === "smallest" && O.which({ sort: "hand" }) === "first", "one moved to its new place; the word for those that find room");
// step R-Drawn-2, point F409: over time, and as in the data, those that find room are the first ones, whatever their figures
check(O.which({ sort: "value" }, true) === "first" && O.which({}, true) === "first" && O.which({ up: 1 }, true) === "first" && O.which({ sort: "data" }, true) === "first" && O.which({}) === "largest", "over time and as in the data a funnel shows the first ones, never the largest");
const sh = read("shell.html"); check(sh.indexOf("widgets/order.js", sh.indexOf('id="viewer-src"')) > 0 && /^order\.js$/m.test(read("views/lib/widgets/parts.txt")), "the app and a downloaded file read the same one");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
