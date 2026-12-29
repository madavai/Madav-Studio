// A slide's saved views, as values (plan step U9): node tools/check-sviews.mjs
// The rules of templates/views/lib/widgets/sviews.js (PORTAL.sviews) are pure: no page, no screen, no store. Read here alone, they must
// keep a slide's view in the shape of a dashboard's (its filters { months, F } by name, its name and count by the dashboard's own rule),
// give back only what still stands on the slide. Run by tests/test_sviews.py. (What needs attention on a slide, which this part also
// counted, left the code with step CL7, observation 477.)
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "sviews.js"), "utf8");
const P = {}; new Function("PORTAL", "window", fs.readFileSync(path.join(ROOT, "templates", "filters-filter-said-words.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "filters.js"), "utf8"))(P, { PORTAL: P }); new Function("PORTAL", SRC)(P);      // a filter that is a rule is cleaned by the one rule (step FL1)
const S = P.sviews, J = JSON.stringify;
check(!/\b(document|window|localStorage|querySelector|addEventListener|getComputedStyle)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

// a name, a count, a filter: the dashboard's rules, kept once
check(S.N === 12, "a page keeps up to 12 views, a dashboard and a slide alike");
check(S.named([], "  Q3   review ") === "Q3 review" && S.named([], "") === "My view" && S.named([], "Standard") === "Standard 2" && S.named(["Mine"], "mine") === "mine 2" && S.named(["Mine"], "Mine", 0) === "Mine", "a name: one line, \"My view\" when empty, never \"Standard\", never one already used (but its own)");
check(S.named([], "x".repeat(60)).length === 40 && S.named([], "a<b>").indexOf("<") < 0, "a name is at most 40 characters and holds no markup");
check(J(S.fOf({ F: { coe: { hold: " x " }, m0: { min: 1, zz: 2 }, type: { hold: "" } } })) === J({ months: [], F: { coe: { hold: "x" }, m0: { min: 1 } } }), "a filter that is a rule is kept as the one rule cleans it, one that filters nothing left out (step FL1)");
check(J(S.fOf({ months: ["2026-01"], F: { coe: ["A", 2], type: [] } })) === J({ months: ["2026-01"], F: { coe: ["A", "2"] } }) && S.fOf({ F: {} }) === null && S.fOf(null) === null, "a filter: { months, F } by name, an empty grouping left out, nothing filtered is null");

// what a slide's view holds, saved and given back
const now = { f: { chargeback: { months: [], F: { coe: ["Digital"] } }, projects: null, "bad key!": { months: ["2026-02"] } }, d: { c1: { form: "bars", m: "amount", dims: ["coe"] }, c2: "<script>", c3: [1] } };
const t = S.take(now);
check(J(Object.keys(t.f)) === J(["chargeback"]) && J(Object.keys(t.d)) === J(["c1"]), "take: each page's filters and each chart's head changed, only what is set, keys and descriptions as values", J(t));
let r = S.save([], "Digital only", now);
check(r.at === 0 && r.list.length === 1 && r.list[0].name === "Digital only" && /^[a-z0-9]{4,12}$/.test(r.list[0].id) && J(r.list[0].f) === J(t.f) && J(r.list[0].d) === J(t.d) && /Digital only/.test(r.said), "save: a view of a name, with an id, holding what shows", J(r));
const r2 = S.save(r.list, "digital ONLY", { f: {}, d: {} });
check(r2.at === 0 && r2.list.length === 1 && J(r2.list[0].f) === "{}" && r2.list[0].id === r.list[0].id, "saving under a name that is there saves over that view (its id kept)");
check(S.save(r.list, "   ", now).at === -1, "no name, nothing saved");
const full = []; for (let i = 0; i < 12; i++) full.push({ id: "v000" + String(i).padStart(2, "0"), name: "V" + i });
const r3 = S.save(full, "One more", now);
check(r3.at === -1 && r3.list.length === 12 && /12 views/.test(r3.said), "a thirteenth view is refused, in words", r3.said);
const cl = S.clean([{ id: "aaaa", name: "A" }, { id: "aaaa", name: "a" }, null, "x", { name: "" }]);
check(cl.length === 3 && cl[0].id === "aaaa" && cl[1].id !== "aaaa" && cl[1].name === "a 2" && cl[2].name === "My view", "clean: no two views of one id or name, what is not a view left out", J(cl));
const ap = S.apply(r.list[0], { pages: ["chargeback", "people"], charts: ["c1", "c9"] });
check(J(ap.f) === J(t.f) && J(ap.d) === J(t.d) && ap.gone === 0, "apply: the view gives back each page's filters and each chart's head", J(ap));
const ap2 = S.apply(r.list[0], { pages: ["people"], charts: [] });
check(J(ap2.f) === "{}" && J(ap2.d) === "{}" && ap2.gone === 2, "apply: what no longer stands on the slide is left out and counted", J(ap2));
check(S.remove(r.list, 0).length === 0 && S.remove(r.list, 5).length === 1, "remove: the view at its place, nothing else");
check(S.says(r.list[0]) === "1 filter · 1 chart changed" && S.says({}) === "As the slide keeps it", "a view's line says what it holds", S.says(r.list[0]));

// what a dashboard's view keeps of its tiles as they show (step SV2, F494)
const it = { id: "t1", type: "kpi", form: "figure", size: "w4", tab: "Two", memo: "Mine", f: {} }, held = { id: "t9", type: "kpi", form: "bars", size: "w12", hide: 1, f: { d1: ["Desk"] }, ap: 1 };
check(J(S.tile(it, held)) === J({ id: "t1", type: "kpi", form: "bars", size: "w4", f: { d1: ["Desk"] }, ap: 1, tab: "Two", memo: "Mine" }) && S.tile(it, null) === it && held.id === "t9", "tile: what its head was changed to for the moment, its own filter and Stands apart too, where the tile stands now", J(S.tile(it, held)));
const vs = { t1: { s: "Nord", d: ["Nord", ""], o: ["m0", -1], h: ["Sud", 4, "~"], t: { otile000: [{ c: 0, k: "v", v: ["Oslo"], zz: 1 }], "otile000~g": ["0"], "a b": [] }, c: 1, zz: 2 }, t2: {}, "bad id!": { s: "x" }, t3: { s: 5, d: [], o: ["m0", 0], c: 7, t: "x" }, t4: { s: "" } }, st = S.stand(vs);
check(J(st) === J({ t1: { s: "Nord", d: ["Nord", ""], o: ["m0", -1], h: ["Sud", "~"], t: { otile000: [{ c: 0, k: "v", v: ["Oslo"] }], "otile000~g": ["0"] }, c: 1 }, t4: { s: "" } }) && J(S.stand(st)) === J(st) && S.stand({ t2: {} }) === null && S.stand(null) === null && S.stand([1]) === null, "stand: where a tile stood, by name, cleaned as values, an empty name too; nothing said is null", J(st));

check(!S.attn, "CL7: nothing here counts what needs attention on a slide any more");
console.log(bad ? bad + " check(s) failed" : "All checks passed"); process.exit(bad ? 1 : 0);
