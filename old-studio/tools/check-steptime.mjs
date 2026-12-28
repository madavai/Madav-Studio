// A chart's months as steps, a step that waits for a guess, a recorded pace (group SC-H: plan rows ST5, ST9, ST8): node tools/check-steptime.mjs
// templates/steptime.js (PORTAL.stepTime) is pure. Read here with the steps' own writer (templates/stepby.js), it must deal a chart's months
// into steps that each add a period, write them as ordinary steps with their views, say which step waits for a guess and how close a guess
// came, and turn a rehearsal's presses into the seconds kept and the file's timings.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "steptime.js"), "utf8"), W = {};
new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "stepby.js"), "utf8"))(W, W);
new Function("window", "globalThis", SRC)(W, W);
const T = W.PORTAL.stepTime, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|Math\.random)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance");
const M3 = ["2026-03", "2026-01", "x", "2026-02"], m3 = T.months(M3);
check(J(m3.map((p) => p.name)) === J(["Jan 2026", "Feb 2026", "Mar 2026"]) && J(m3[1].upto) === J(["2026-01", "2026-02"]) && J(m3[2].upto) === J(["2026-01", "2026-02", "2026-03"]), "months: one step a month in order, each up to its month (each click adds a period)");
const M24 = Array.from({ length: 24 }, (_, i) => (2025 + Math.floor(i / 12)) + "-" + String(i % 12 + 1).padStart(2, "0")), m24 = T.months(M24);
check(m24.length === 9 && m24[8].upto.length === 24 && m24[0].upto.length >= 2 && m24.every((p, i) => !i || p.upto.length > m24[i - 1].upto.length) && m24[8].name === "Dec 2026", "more months than nine steps: dealt evenly, each step a longer period, the last step every month");
check(J(T.months([])) === "[]" && T.months(["2026-01"]).length === 1, "no month: no step");
const strip = { k: "steps", steps: [{ id: "sa", c: "accent2", s: 4 }] }, things = [{ id: "c1", k: "chart" }, { id: "t1", k: "text", shows: ["sa"] }];
let n = 0; const did = T.byMonths(strip, things, "c1", "spend", M3, () => "s" + "bcdefg"[n++]);
check(did && strip.steps.length === 3 && strip.steps[0].id === "sa" && strip.steps[0].c === "accent2" && strip.steps[0].s === 4 && strip.steps[1].name === "Feb 2026" && J(strip.steps[2].vw) === J({ f: { spend: { months: ["2026-01", "2026-02", "2026-03"], F: {} } } }), "byMonths: ordinary steps named by month, a step keeps its colour and seconds by its place, each its view up to its month");
check(J(things[0].shows) === J(strip.steps.map((s) => s.id)) && things[1].shows === undefined && !T.byMonths(strip, things, "c1", "spend", M3, () => "sz"), "byMonths: the chart shows in every step, the rest on every step; made again the same, nothing changes");
check(J(T.wtClean({ c: "k1", a: "4", x: 1 })) === J({ c: "k1", a: 4 }) && J(T.wtClean({ c: "k1" })) === J({ c: "k1" }) && T.wtClean({ c: "k1" }, ["k2"]) === undefined && T.wtClean({ c: "<b>" }) === undefined && T.wtClean("k1") === undefined && J(T.wtClean({ c: "k1", a: "" })) === J({ c: "k1" }), "wtClean: a controller of the place and an answer that is a number; anything else dropped");
const sts = [{ id: "s1" }, { id: "s2", wt: { c: "k1", a: 3 } }, { id: "s3" }];
check(T.waits(sts, "s1", "s2", {}) === "k1" && T.waits(sts, null, "s2", {}) === "k1" && T.waits(sts, "s1", "s2", { k1: 1 }) === "" && T.waits(sts, "s3", "s2", {}) === "" && T.waits(sts, "s2", "s3", {}) === "" && T.waits(sts, "s1", "s9", {}) === "", "waits: only a move forward onto a step that waits, until its controller has been moved");
check(J(T.close(3, 4)) === J({ g: 3, a: 4, off: 1, exact: false }) && T.close("4", 4).exact && T.close("x", 4) === null && T.close(3, null) === null, "close: how far the guess is from the answer");
const tk = T.took([1000, 3000, 7500, 7600, 200000]);
check(J(tk) === J({ r0: 2, s: [4.5, 1, 60] }) && T.took([1, 2]) === null, "took: the seconds before the first step and each step's own, to a tenth, between 1 and 60");
const rs = { rp: 1, r0: 2, s: 3, steps: [{ id: "s1", s: 4.5 }, { id: "s2" }, { id: "s3", s: 1 }] };
check(J(T.delays(rs)) === J([2000, 4500, 3000]) && T.adv(rs) === 10500 && J(T.delays({ steps: rs.steps })) === "[]" && T.adv({ steps: rs.steps }) === 0, "delays and adv: the file's rehearsed timings (a step's wait is the step before's seconds; the slide moves on after the whole); none without a recorded pace");
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
