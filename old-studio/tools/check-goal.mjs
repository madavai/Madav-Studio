// A figure and its goal (step GF1): node tools/check-goal.mjs
// The rule of templates/views/lib/widgets/goal.js (PORTAL.goal) is pure: values in, values out. Read here as the one part it is, it must say how
// near a figure is, its colour, its sign's word and how far off, higher or lower being better, and which months a year before are compared;
// and the engine, the downloaded file, a gauge, a bullet and a scorecard must ask it, never decide it again.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), W = (n) => read("templates", "views", "lib", "widgets", n), J = JSON.stringify;
const P = {}; new Function("window", W("../widgets-goal-borders-change-same.js"))({ PORTAL: P }); new Function("PORTAL", W("goal.js"))(P); const G = P.goal;
const r = (v, g, low, b) => { const x = G.rate(v, g, low, b); return x && [x.tone, x.word, x.shown, x.off, x.over]; };

// the mock's own figures
check(J(r(812000, 830000)) === J(["a", "Nearly", 98, 18000, false]), "812,000 of 830,000: nearly, 98%, 18,000 under", J(r(812000, 830000)));
check(J(r(1204, 1180)) === J(["g", "On goal", 102, 24, true]), "1,204 of 1,180: on goal, 102%, 24 over");
check(G.rate(7.8, 5, true).tone === "r" && G.rate(7.8, 5, true).shown === 64 && G.rate(7.8, 5, false).tone === "g", "lower is better turns green and red round: 7.8% against 5% is behind, else on goal");
check(G.rate(5.4, 5, true).tone === "a" && G.rate(5, 5, true).tone === "g" && G.rate(4.1, 5, true).tone === "g", "lower is better: 4.1 and 5 on goal, 5.4 nearly");
// the borders
check(G.rate(90, 100).tone === "a" && G.rate(89.999, 100).tone === "r" && G.rate(100, 100).tone === "g" && G.rate(99.999, 100).tone === "a", "the borders themselves belong to the better colour: 100 green, 90 amber");
check(G.rate(0.3, 0.1 + 0.2).tone === "g", "a figure equal to its goal but for the last digit of a binary number is on goal");
check(G.rate(99.7, 100).shown === 99 && G.rate(104.6, 100).shown === 105, "below its goal it never says 100%");
check(G.rate(85, 100, false, [95, 80]).tone === "a" && G.rate(96, 100, false, [95, 80]).tone === "g" && J(G.borders([80, 95])) === "[100,90]" && J(G.borders(["x"])) === "[100,90]", "borders of one's own; amber above green is no border");
check(J(G.from(830000, false)) === "[830000,747000]" && G.from(5, true).map((x) => +x.toFixed(2)).join() === "5,5.56", "what the borders come to: from 830,000 and 747,000; up to 5 and 5.56");
const n0 = (v) => String(Math.round(v)), pc = (v) => (v ? +v.toFixed(1) : 0) + "%";
check(G.edge(G.from(15, true)[1], true, n0) === "16.6" && G.rate(16.6, 15, true).tone === "a" && G.edge(G.from(15, false)[1], false, n0) === "13.5" && G.edge(4.44, false, (v) => "$" + n0(v)) === "$4.44" && G.edge(5.5555, true, pc) === "5.5%" && G.edge(747000, false, n0) === "747000", "a border said has the colour the words give it: amber up to 16.6 for a goal of 15, never 17");
const size = (v) => Math.round(v) + "%"; check(G.share(-15653, 10000, size) === "\u2212157%" && G.share(8000, 10000, size) === "80%", "the share of a goal keeps its sign: \u2212157%, never 157% (F110)");
const usd = (v) => "$" + Math.round(v), w9 = [0.75, 1.5, 12, 185000, -0.5, 0].map((v) => G.write(v, n0)); check(J(w9) === J(["0.75", "1.5", "12", "185000", "-0.5", "0"]) && G.write(0.75, usd) === "$0.75" && G.write(2.5, (v) => v.toFixed(1) + "%") === "2.5%", "a goal is said with its decimals: 0.75, never 1 (F163)", J(w9));
const n1 = (v) => Math.round(v).toLocaleString("en-US"), k1 = (v) => (v >= 1000 ? (v / 1000).toFixed(1) + "k" : n1(v)); check(J([2400.5, 150000.5, 1e6].map((v) => G.write(v, n1))) === J(["2,400.5", "150,000.5", "1,000,000"]) && G.write(2400.5, k1) === "2.4k" && G.edge(2400.5, false, n1) === "2,400.5" && G.edge(2160.456, false, n1) === "2,160.46" && G.edge(2160.456, true, n1) === "2,160.45" && G.edge(0.75, false, n1) === "0.75", "a large goal and its borders keep their decimals: 2,400.5, never 2,401 (F232)");
// where a per cent means nothing
check(J(r(0, 0, true)) === J(["g", "On goal", null, 0, false]) && J(r(3, 0, true)) === J(["r", "Behind", null, 3, true]), "a goal of 0 (no complaints): colour and distance, no per cent");
check(G.rate(-5, 10).tone === "r" && G.rate(-5, 10).pct === null && G.rate(-5, -10).tone === "g" && G.rate(-20, -10).tone === "r" && G.rate(0, 10).tone === "r", "figures below zero: colour, no per cent");
check(G.rate(null, 10) === null && G.rate(5, null) === null && G.rate(NaN, 10) === null, "no figure or no goal: nothing is said");
// the months a year before
check(J(G.prior(["2025-02", "2025-01"], "2024-01")) === J({ list: ["2024-01", "2024-02"] }), "January and February against the same two a year before");
check(G.prior(["2024-01", "2025-01"], "2023-01").why === "long" && !G.prior(["2024-02", "2025-01"], "2023-01").why, "more than twelve months from end to end: no year before; twelve over the new year are one");
check(G.prior(["2024-01"], "2024-01").why === "none" && G.prior([], "2024-01").why === "none", "the data does not reach back: said, never a part of a year");
// a downloaded page: the months the data has and the file does not hold (F233)
check(G.out(G.prior(["2025-11"], "0").list, ["2024-11", "2025-12"]) && G.out(["2024-11", "2024-12"], ["2024-12"]) && !G.out(["2024-11"], ["2025-12"]) && !G.out(["2024-11"], undefined) && !G.out(undefined, ["2024-11"]), "one month of last year outside the file: nothing is counted from the rest");
// the change
check(J(G.change(200, 214)) === J({ pct: 7.000000000000001, dir: 1, tone: "g" }) && G.change(200, 214, true).tone === "r" && G.change(200, 186, true).tone === "g", "a rise is good, or bad where lower is better");
check(G.change(0, 5) === null && G.change(200, 200).tone === "" && G.said(G.change(1000, 1068)) === "6.8%" && G.said(G.change(100, 142.4)) === "42%", "from nothing there is no per cent; level has no colour; 6.8%, 42%");
// what is kept
check(J(G.clean({ form: "figure", gk: "col", gm: "m1", gs: "ring", cw: "year", sm: 1, gb: [100, 80] })) === J({ gk: "col", gm: "m1", gb: [100, 80], gs: "ring", cw: "year", sm: 1 }), "a figure keeps its goal, look and size");
check(J(G.clean({ form: "spark", gk: "<b>", gm: "x", gs: "script", cw: 5, gb: [100, 90] })) === "{}" && J(G.clean({ form: "pie", gk: "year", sm: 1 })) === "{}", "what is not known, or as it starts, is not kept; another form keeps none of it");
check(G.clean({ form: "figure", gk: "type" }).gk === "type" && !G.has({ form: "figure", gk: "type" }) && !G.clean({ form: "figure", gk: "type", target: 5 }).gk, "Type it with nothing typed is no goal yet, and no figure is made up");
check(!G.on({ form: "figure" }) && !G.on({ form: "spark", chg: 1 }) && G.on({ form: "figure", target: 5 }) && !G.on({ form: "gauge", target: 5 }), "a figure without any of it, and a gauge, are drawn as before");
P.plot = { less: (n) => /late/i.test(n) };
check(G.low({ form: "figure" }, "Late deliveries") && !G.low({ form: "figure" }, "Sales") && !G.low({ form: "figure", target: 5, limit: false }, "Late deliveries"), "whether lower is better is asked where every chart asks it, until the reader chose");
// the months a goal of last year is of (step R-Filter-1, F670)
check(J(G.months(["2026-10", "2026-11"], ["2026-11"], ["2025-10", "2025-11", "2026-11"])) === J(["2026-10", "2026-11"]), "the months asked for, also one this year has no row in");
check(J(G.months(["2026-09", "2026-11"], ["2026-11"], ["2025-11", "2026-11"])) === J(["2026-11"]) && J(G.months(null, ["2026-11"], ["2025-10", "2026-11"])) === J(["2026-11"]) && J(G.months(["~"], ["2026-11"], [])) === J(["2026-11"]), "a month neither year holds counts for nothing; with none asked for those that show");
check(G.some(["2026-10"], ["2025-10", "2026-10"]) && !G.some(["2026-10", "2025-10"], ["2025-10", "2026-10"]) && !G.some(null, ["2026-10"]), "every month asked for is none chosen");
{ const N = (a, l, v) => G.lacks(a, l, v, (m) => m), q = ["2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
  check(N(["2026-10", "2026-11"], ["2026-10", "2026-11"], { "2025-11": 0 }) === "No figure in 2025-10" && !N(null, ["2026-10", "2026-11"], { "2025-11": 3 }) && !N(q, ["2026-10"], {}) && !N(q, ["2026-10"], { "2025-10": 1 }), "what last year has no figure in is named, a typed 0 is a figure; nothing where none was asked for, or not one of them has any");
  check(N(q, q, { "2025-12": 1 }) === "No figure in 4 of the months a year before", "more than three are counted"); }
// asked where it counts
check(!/(pct|share)\([^()]*(def\.target|p\.target|L\.goal|end \/ T)[^()]*\* 100\)/.test(W("forms.js") + W("kpi.js") + read("templates", "viewer.js")), "a gauge, a figure, a scorecard and a forecast ask it for the share, in the app and in a file (F110)");
check(/PORTAL\.goal\.met\(/.test(W("forms.js")) && /PORTAL\.goal\.met\(/.test(read("templates", "viewer.js")), "a target of a gauge, a bullet, a chart asks the one rule, in the app and in a file");
check(/PORTAL\.goal\.rate\(v, L\.goal, L\.low\)/.test(W("kpi.js")) && /PORTAL\.goal\.rate\(v, L\.goal, L\.low\)/.test(read("templates", "viewer.js")) && !/reach >= 0\.9/.test(W("kpi.js") + read("templates", "viewer.js")), "a scorecard asks it, in the app and in a file");
check(/G\.draw\(\{/.test(W("goals.js")) && /G\.draw\(\{/.test(read("templates", "viewer.js")) && !/wg-gow/.test(W("goals.js") + read("templates", "viewer.js")), "one drawing for the app and a file");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
