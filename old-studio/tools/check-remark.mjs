// The story finds itself (plan row AL4): node tools/check-remark.mjs
// templates/remark.js (PORTAL.remark) is pure. Read here with the canvas (the one step rule), the steps made by a rule (PORTAL.stepby.put) and
// the register's frames, it must find the remarkable by its four fixed rules (a share above half, else the largest; the fastest riser; who
// fell), say each in the register's sentence in three languages, make ordinary steps (a fact a step, its sentence the step's name and note,
// the thing lit, its member pointed at), and make them again only when what is found changes.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const parts = (dir) => read(path.join(dir, "parts.txt")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((n) => read(path.join(dir, n))).join("\n");
const G = { PORTAL: {} }; G.window = G; G.self = G; G.globalThis = G;
new Function("PORTAL", "window", "self", read("templates/canvas-model-rounding.js") + read("templates/cells-table-rules.js") + read("templates/cells-app-alone.js") + parts("templates/canvas"))(G.PORTAL, G, G);
new Function("window", "globalThis", read("templates/stepby.js"))(G, G);
new Function("window", "globalThis", read("templates/remark-largest-riser-fell.js") + read("templates/remark.js"))(G, G); new Function("window", "globalThis", read("templates/register-json-sentence-patterns-names.js"))(G, G);
const R = G.PORTAL.remark, C = G.PORTAL.canvas, J = JSON.stringify, REG = { frames: G.PORTAL.cutRegisterJsonSentencePatternsNames.REGISTER_FRAMES };
const SRC = read("templates/remark.js") + read("../packages/ground-counting/src/remark.ts");
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|fetch)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "pure: no page, no screen, no store, no clock, no chance");
check(J(R.KINDS) === J(["half", "big", "rise", "fall"]), "four kinds, in their order");
// 1. the register's frames are the sentences, in three languages, the rule's own the English ones
check(["en", "fr", "es"].every((l) => ["remHalf", "remBig", "remRise", "remFall"].every((k) => typeof REG.frames[l][k] === "string" && /\{n\}/.test(REG.frames[l][k]))) && Object.keys(R.F0).every((k) => R.F0[k] === REG.frames.en[k]), "the four sentences are the register's frames (RG1) in English, French and Spanish; the rule's own are the English ones");
// 2. the facts
const F = (rows, months) => ({ m: "Spend", months: months || ["2026-08", "2026-09"], names: (months || ["2026-08", "2026-09"]).map((m) => (m === "2026-08" ? "Aug 2026" : "Sep 2026")), rows, all: null });
const row = (n, a, b) => ({ n, v: [a, b], s: [String(a), String(b)], w: a + b, ws: String(a + b) });
const chart = { id: "oaaaaaa1", name: "Spend by team", F: F([row("North", 40, 60), row("South", 50, 40), row("East", 30, 31)]) };
const fs1 = R.facts([chart], {});
check(J(fs1.map((f) => [f.kind, f.part])) === J([["big", "North"], ["rise", "North"], ["fall", "South"]]), "the largest, the fastest riser and who fell, in that order", J(fs1));
check(fs1[0].said === "North is the largest of Spend by team: 100, 40% of the whole." && fs1[1].said === "North rose fastest in Spend by team: up 50% in Sep 2026, from 40 to 60." && fs1[2].said === "South fell the most in Spend by team: down 20% in Sep 2026, from 50 to 40.", "each said in the register's sentence, its figures as the page writes them, whole per cent", fs1.map((f) => f.said).join(" | "));
const half = { id: "oaaaaaa2", name: "", F: F([row("North", 70, 80), row("South", 10, 10), row("East", 5, 5)]) };
const fs2 = R.facts([half], { frames: REG.frames.fr, lang: "fr" });
check(fs2[0].kind === "half" && fs2.filter((f) => f.kind === "big").length === 0 && /^North fait à lui seul plus de la moitié de Spend : 83\u00a0%\.$/.test(fs2[0].said), "a share above half is said instead of the largest (the same member, said more strongly), in French with its own spacing; no name: the measure", fs2[0] && fs2[0].said);
check(R.facts([{ id: "oaaaaaa3", name: "One", F: F([row("North", 1, 2)]) }]).length === 0 && R.facts([{ id: "oaaaaaa4", name: "x", F: null }]).length === 0, "one member, or no figures: nothing is said");
const flat = { id: "oaaaaaa5", name: "Flat", F: F([{ n: "A", v: [4], s: ["4"] }, { n: "B", v: [3], s: ["3"] }, { n: "C", v: [3], s: ["3"] }], []) };
check(J(R.facts([flat]).map((f) => f.kind)) === J(["big"]), "no months: only the largest (a riser and a fall need two months)");
// 3. the steps and the fingerprint
const st = R.steps([chart, half], {});
check(st.steps.length === 5 && st.steps.every((s) => s.name.length <= 40 && s.nt && s.nt.length <= 400) && J(st.lit[0]) === J(["oaaaaaa1"]) && J(st.pk[1]) === J({ oaaaaaa1: ["North"] }) && J(st.lit[3]) === J(["oaaaaaa2"]), "a fact a step: its sentence the step's name (cut to 40) and its note, the thing lit, its member pointed at");
check(R.steps([chart], {}).sig === R.steps([chart], {}).sig && R.steps([chart], {}).sig !== R.steps([{ ...chart, F: F([row("North", 40, 61), row("South", 50, 40), row("East", 30, 31)]) }], {}).sig && /^r[a-z0-9]{1,14}$/.test(st.sig), "the same figures the same fingerprint; a figure changed, another");
const many = Array.from({ length: 6 }, (_, i) => ({ ...chart, id: "oaaaab" + i + "0" }));
check(R.steps(many, {}).steps.length === 9, "nine steps at most");
// 4. stage: ordinary steps written on the strip, made again only when what is found differs
const strip = { id: "osteps01", k: "steps", by: "rem", steps: [{ id: "s1", c: "#112233" }] }, things = [strip, { id: "oaaaaaa1", k: "chart" }, { id: "oaaaaaa2", k: "chart" }, { id: "otext001", k: "text", shows: ["s1"] }];
let n = 0; const newId = () => "s" + (++n + 1);
check(R.stage(strip, things, [chart, half], { newId }) === true && strip.steps.length === 5 && strip.steps[0].id === "s1" && strip.steps[0].c === "#112233" && strip.steps[0].nt === fs1[0].said && strip.rs === st.sig.replace(/.*/, R.steps([chart, half]).sig), "staged: the strip's steps as many as the facts, the first keeping its id and colour, each with its sentence as its note; the fingerprint kept", J(strip.steps[0]));
check(J(things[1].shows) === J(["s1", "s2", "s3"]) && J(things[1].pk) === J({ s1: ["North"], s2: ["North"], s3: ["South"] }) && !things[3].shows, "the chart shows in its steps pointing at its members; a thing named by no fact leaves the steps");
check(R.stage(strip, things, [chart, half], { newId }) === false, "the same figures again: nothing is made again");
check(R.stage(strip, things, [], { newId }) === false && strip.steps.length === 5, "nothing found: the steps stand as they are");
check(R.stage({ by: "say", steps: [] }, things, [chart], {}) === false, "a strip that is not the remarkable's is never touched");
// 5. the canvas keeps the way and the fingerprint, the steps' notes
const clean = C.clean({ v: 1, slides: { s0001: { objs: [{ id: "osteps01", k: "steps", x: 0, y: 0, w: 6, h: 0.4, by: "rem", rs: strip.rs, steps: strip.steps }] } } }, "slide").slides.s0001.objs[0];
check(clean && clean.by === "rem" && clean.rs === strip.rs && clean.steps[1].nt === strip.steps[1].nt, "the canvas's cleaner keeps `by: \"rem\"`, its fingerprint and each step's note", J(clean));
const c2 = C.clean({ v: 1, slides: { s0001: { objs: [{ id: "osteps01", k: "steps", x: 0, y: 0, w: 6, h: 0.4, by: "say", rs: "r1", steps: strip.steps }] } } }, "slide").slides.s0001.objs[0];
check(c2 && c2.by === "say" && c2.rs === undefined, "a fingerprint stands only on the remarkable's strip");
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
