// The steps made by a rule (plan steps TD2 and TD5): node tools/check-stepby.mjs
// templates/stepby.js (PORTAL.stepby) is pure. Read here with the phrase box's reader (templates/phrase.js, its own stem) and the canvas (the
// one step rule), it must cut a script into sentences, light the things a sentence names (the longest name first, whole words only, a
// chart's member pointed at, two things of one name both lit and said), walk the arrows (a fork one branch after another, a loop once, a
// second start), and write ordinary steps that the canvas's one rule then answers.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const parts = (dir) => read(path.join(dir, "parts.txt")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((n) => read(path.join(dir, n))).join("\n");
const G = { PORTAL: {} }; G.window = G; G.self = G; G.globalThis = G;
new Function("PORTAL", "window", "self", read("templates/canvas-model-rounding.js") + read("templates/cells-table-rules.js") + read("templates/cells-app-alone.js") + parts("templates/canvas"))(G.PORTAL, G, G);
new Function("window", "globalThis", read("templates/phrase.js"))(G, G);
new Function("window", "globalThis", read("templates/stepby.js"))(G, G);
const S = G.PORTAL.stepby, C = G.PORTAL.canvas, J = JSON.stringify;
const SRC = read("templates/stepby.js");
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|fetch)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "pure: no page, no screen, no store, no clock, no chance");
check(/P\.phrase/.test(SRC) && /PH\.words/.test(SRC), "the words are read by PORTAL.phrase's own stem");
// 1. lines
check(J(S.lines("Revenue grew. Costs fell!\n\nWhat next?  Hiring\r\n")) === J(["Revenue grew.", "Costs fell!", "What next?", "Hiring"]), "lines: a sentence a line, cut after . ! ?, empty ones dropped");
check(S.lines(Array(20).fill("a.").join(" ")).length === 9 && J(S.lines("")) === "[]" && J(S.lines(null)) === "[]", "lines: nine at most; nothing gives none");
// 2. script
const things = [{ id: "a", names: ["Amount by CoE"], parts: ["DCB", "Services"] }, { id: "b", names: ["Amount"] }, { id: "c", names: ["Total"] }, { id: "d", names: ["Cost"] }];
const r = S.script({ text: "The amount by CoE is where we start.\nDCB leads with a third.\nThe total is €55.2M and the amount grew.\nCostumes are not costs, says the cost line.\nNothing here.", things });
check(r.steps.length === 5 && r.steps[0].name.length <= 40, "script: a step a sentence, named by its sentence (40 characters at most)", J(r.steps));
check(J(r.lit[0]) === J(["a"]), "script: the longest name wins ('Amount by CoE' before 'Amount')", J(r.lit[0]));
check(J(r.lit[1]) === J(["a"]) && J(r.pk[1]) === J({ a: ["DCB"] }), "script: a chart's member lights the chart and points at it", J([r.lit[1], r.pk[1]]));
check(J(r.lit[2]) === J(["c", "b"]), "script: two names in one sentence light both, in the order they stand", J(r.lit[2]));
check(J(r.lit[3]) === J(["d"]), "script: a name inside another word lights nothing ('cost' in 'Costumes'); the stem meets 'costs'", J(r.lit[3]));
check(J(r.none) === J([4]) && r.lit[4].length === 0, "script: a sentence that names nothing is a step that lights nothing, said");
const t2 = S.script({ text: "Revenue rose.", things: [{ id: "x", names: ["Revenue"] }, { id: "y", names: ["revenues"] }] });
check(J(t2.lit[0]) === J(["x", "y"]) && J(t2.twins) === J(["Revenue"]), "script: two things of one name both light, and the name is said (decision 3616)", J(t2));
const fr = S.script({ text: "Les coûts baissent.", things: [{ id: "z", names: ["Coût"] }] });
check(J(fr.lit[0]) === J(["z"]), "script: accents folded, plurals stemmed, in French too", J(fr));
const wh = S.script({ text: "DCB and the amount by CoE.", things });
check(J(wh.lit[0]) === J(["a"]) && !wh.pk[0].a, "script: a thing named whole points at no member (its whole lights)", J(wh));
// 3. arrows
const pos = [{ id: "p", x: 0, y: 0 }, { id: "q", x: 3, y: 0 }, { id: "r", x: 3, y: 2 }, { id: "s", x: 6, y: 0 }, { id: "u", x: 0, y: 4 }, { id: "v", x: 2, y: 4 }];
const a1 = S.arrows({ things: pos, lines: [{ id: "l1", a: "p", b: "q" }, { id: "l2", a: "q", b: "r" }, { id: "l3", a: "q", b: "s" }, { id: "l4", a: "s", b: "q" }, { id: "l5", a: "u", b: "v" }] });
check(J(a1.lit) === J([["p"], ["q", "l1"], ["s", "l3"], ["r", "l2"], ["u"], ["v", "l5"]]), "arrows: from the start, a fork's arrows in reading order of where they lead, one branch whole, then the next start", J(a1.lit));
check(a1.fork && a1.loop && a1.starts === 2, "arrows: a fork and a loop are said; a loop's thing is not stepped again", J(a1));
const a2 = S.arrows({ things: pos, lines: [{ id: "m1", a: "q", b: "r" }, { id: "m2", a: "r", b: "q" }] });
check(J(a2.lit) === J([["q"], ["r", "m1"]]), "arrows: only a loop: it starts at the first thing in reading order an arrow leaves", J(a2.lit));
const a3 = S.arrows({ things: pos, lines: [{ id: "c1", a: "p", b: "q", k: false }, { id: "c2", a: "p", b: "zz" }] });
check(J(a3.lit) === J([["p"], ["q"]]), "arrows: a connector that is no thing lights its tile alone; a line to nothing is no arrow", J(a3.lit));
check(S.arrows({}).lit.length === 0, "arrows: no lines, no steps");
// 4. put, then the one step rule answers
const strip = { k: "steps", steps: [{ id: "s1", c: "accent", nt: "kept" }, { id: "s2" }] }, objs = [{ id: "a" }, { id: "b", shows: ["s2"], se: { in: "fade" } }, { id: "c" }, { id: "d" }];
let n = 0; const ch = S.put(strip, objs, r.steps, r.lit, r.pk, (had) => "sn" + (++n));
check(ch && strip.steps.length === 5 && strip.steps[0].id === "s1" && strip.steps[0].c === "accent" && strip.steps[0].nt === "kept" && strip.steps[2].id === "sn1", "put: a step keeps its id, colour and note by its place; new ones take new ids", J(strip.steps));
check(J(objs[0].shows) === J(["s1", "s2"]) && J(objs[0].pk) === J({ s2: ["DCB"] }) && J(objs[1].shows) === J(["sn1"]) && objs[1].se && J(objs[3].shows) === J(["sn2"]), "put: each thing shows in the steps that name it, points at its member", J(objs));
const st = C.step({ order: strip.steps.map((x) => x.id), things: objs.map((o) => ({ id: o.id, shows: o.shows })), at: "s1" });
check(st.ways.a === "lit" && st.ways.b === "dim" && st.n === 5, "the canvas's one step rule answers the steps made", J(st));
check(!S.put(strip, objs, r.steps, r.lit, r.pk, () => "x"), "put: the same answer again changes nothing");
S.put(strip, objs, [{ name: "One" }], [["c"]], [], () => "y");
check(strip.steps.length === 1 && !objs[0].shows && !objs[1].se && J(objs[2].shows) === J(["s1"]), "put: a thing in no step loses its steps, its entrance and its part");
// 5. the strip keeps `by` by the canvas's own cleaning (decision 3611)
const q = C.obj({ k: "steps", x: 0, y: 0, w: 6, h: 0.4, steps: [{ id: "s1" }], by: "say" }, "slide"), q2 = C.obj({ k: "steps", x: 0, y: 0, w: 6, h: 0.4, steps: [{ id: "s1" }], by: "x" }, "slide");
check(q && q.by === "say" && q2 && q2.by === undefined, "the strip keeps by: 'say' or 'arrows' and nothing else", J([q, q2]));
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
