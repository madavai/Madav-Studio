// The colour of one part of a chart (step CP1b, point C41): node tools/check-partcol.mjs
// templates/views/lib/widgets/partcol.js (PORTAL.partCol) read alone: what is kept of a part's colour and of a chart's tones, whose mark is dyed, and that the app and a
// downloaded page read the same file. The drawing itself is pressed in a browser (tests/points.json, C41).
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8");
let bad = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said === undefined ? "" : "  (" + J(said) + ")")); if (!ok) bad++; };
const P = {}; new Function("PORTAL", read("views/lib/widgets/partcol.js"))(P); const C = P.partCol;
check(J(C.clean({ pc: { North: "#c2410c", South: "red", East: "url(x)", "": "#112233" }, tones: { up: "#112233", dn: "#12", no: "#112233" } })) === J({ pc: { North: "#c2410c" }, tones: { up: "#112233" } }), "a colour is six signs, a tone one of four; anything else is not kept");
check(J(C.clean({ pc: { South: "red" }, tones: {} })) === "{}" && J(C.clean({ pc: "x", tones: 3 })) === "{}" && J(C.clean({})) === "{}", "nothing is kept that says nothing");
const many = {}; for (let i = 0; i < 90; i++) many["m" + i] = "#112233"; check(Object.keys(C.clean({ pc: many }).pc).length === 60, "sixty parts at most");
// a stand-in for a chart as drawn: three columns, in two orders; one falls below zero
const mark = (says, neg) => { const st = {}, bar = { style: { setProperty: (k, v) => { st[k] = v; }, set backgroundColor(v) { st.bg = v; } }, namespaceURI: "html", matches: () => false, neg };
  return { nodeType: 1, _says: [says], bar, st, matches: (s) => s === ".col", querySelectorAll: (s) => (/^\.sg/.test(s) ? [bar] : []) }; };
const root = (l) => ({ querySelectorAll: (s) => (/^\.sg\.neg/.test(s) ? l.filter((m) => m.bar.neg).map((m) => m.bar) : /^\.col/.test(s) ? l : []) });
const dyed = (d, order) => { const M = { North: mark("North"), South: mark("South", true), East: mark(["Ea", "st"]) }, l = order.map((n) => M[n]); C.paint(root(l), d); return order.map((n) => M[n].st.bg || "-").join(); };
check(dyed({ pc: { East: "#c2410c" } }, ["North", "South", "East"]) === "-,-,#c2410c" && dyed({ pc: { East: "#c2410c" } }, ["East", "North", "South"]) === "#c2410c,-,-", "that part alone, and it stays that member's in another order");
check(dyed({ pc: { East: "#c2410c" } }, ["North", "South"]) === "-,-", "a member a newer file no longer has colours nothing");
check(dyed({ tones: { neg: "#334455" } }, ["North", "South", "East"]) === "-,#334455,-" && dyed({ tones: { neg: "#334455" }, pc: { South: "#c2410c" } }, ["North", "South", "East"]) === "-,#c2410c,-", "below zero has its own; a part's own colour goes before it");
check(dyed({ tones: { neg: "#334455" }, pc: { East: "#c2410c" }, split: "d1" }, ["North", "South", "East"]) === "-,-,-", "a chart split by colour keeps its legend's colours");
const odd = mark("constructor"); C.paint(root([odd]), { pc: { East: "#c2410c" } }); check(!odd.st.bg && !odd.st["--c"], "a member named like something every object has is no part with a colour");
check(C.of({ pc: { "=Sales": "#c2410c" } }, "Sales") === "#c2410c" && C.of({ pc: { Sales: "#c2410c" } }, "Sales") === "" && C.of({}, "Sales") === "", "a measure of a combined chart by its name, never a member of the same name");
const box = { nodeType: 1 }, up = { nodeType: 1, _says: ["North"], parentNode: box }, leaf = { nodeType: 1, parentNode: up }; check(C.who(leaf, box) === "North" && C.who(box, box) === "", "whose mark it is: the nearest that says so");
const sh = read("shell.html"); check(sh.indexOf("widgets/partcol.js", sh.indexOf('id="viewer-src"')) > 0 && /^partcol\.js$/m.test(read("views/lib/widgets/parts.txt")), "the app and a downloaded file read the same one");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
