// A document's icon as values (plan step U14; the owner's observation 119): node tools/check-docicon.mjs
// The rules of templates/docicon.js (PORTAL.docicon) are pure: no page, no screen, no store. Read here alone, they must give each kind of
// document its default icon, a chosen icon where one was chosen (kept as a value with the document's key), "As it was" the default back,
// and clean what is kept by the icon picker's one rule.
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "docicon.js"), "utf8");
const P = {}; new Function("window", SRC)({ PORTAL: P });
const D = P.docicon, J = JSON.stringify;
check(!/\b(document|localStorage|sessionStorage|querySelector|addEventListener|getComputedStyle)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");
check(D.KIND.dashboard.length === 4 && D.KIND.presentation.length === 4, "a default icon for each kind of document: a dashboard, a presentation");
check(J(D.of({}, "deck-1", "presentation")) === J({ def: D.KIND.presentation }) && J(D.of({}, "x", "dashboard")) === J({ def: D.KIND.dashboard }) && J(D.of(null, "x", "nonsense")) === J({ def: D.KIND.dashboard }),
  "nothing chosen: its kind's default (an unknown kind the dashboard's)");
const own = ["M1 1h2"]; check(J(D.of({}, "chargeback", own)) === J({ def: own }), "a page of the build with its own icon: that icon proposed");
const rocket = { ic: "rocket", iw: 2 }, m1 = D.set({}, "chargeback", rocket);
check(J(D.of(m1, "chargeback", own)) === J({ own: rocket }) && J(D.of(m1, "projects", own)) === J({ def: own }), "an icon chosen stands for that document alone, wherever it is asked");
const m0 = { a: { ic: "star" } }, m2 = D.set(m0, "a", null);
check(J(m0) === J({ a: { ic: "star" } }) && J(m2) === J({}) && J(D.of(m2, "a", "dashboard")) === J({ def: D.KIND.dashboard }), "“As it was” gives the default back; the map given is left as it was");
check(J(D.set({}, "bad key!", rocket)) === J({}) && J(D.set({}, "__proto__", rocket)) === J({}) && J(D.set({}, "k", { nope: 1 })) === J({}), "a key that is no document's, or a record that is no icon, changes nothing");
const kept = { "deck-9": { ic: "Star", iw: 9, junk: "<script>" }, "x y": { ic: "a" }, "__proto__": { ic: "a" }, ok: "text" };
const rec = (v) => v && typeof v === "object" && typeof v.ic === "string" ? { ic: v.ic.toLowerCase(), iw: Math.min(3, +v.iw || 1.8) } : null;
check(J(D.clean(kept, rec)) === J({ "deck-9": { ic: "star", iw: 3 } }) && J(D.clean([], rec)) === J({}) && J(D.clean("x")) === J({}), "what is kept is cleaned by the picker's one rule: only values, only documents' keys", J(D.clean(kept, rec)));
const many = {}; for (let i = 0; i < 260; i++) many["k" + i] = { ic: "a" };
check(Object.keys(D.clean(many)).length === 200 && Object.keys(D.set(D.clean(many), "new", rocket)).length === 200, "at most 200 icons kept");
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
