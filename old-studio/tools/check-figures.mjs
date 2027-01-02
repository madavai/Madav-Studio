// Wrong figures on a dashboard (plan step NF1): node tools/check-figures.mjs
// The rules of templates/views/lib/widgets/figures.js (PORTAL.figures) are pure: no page, no screen. Read here as the one part they
// are, they must say which figure a group's label shows (a split line's and side-by-side columns' labels each series' own figure,
// never the total of all series) and average with an empty cell left out (never counted as 0); and the engine, the reader of a file
// and a column of one's own must ask them or keep a blank as no value.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const SRC = read("templates", "views", "lib", "widgets", "figures.js");
const P = {}; new Function("window", read("templates", "views", "lib", "widgets-figures-rules-right.js"))({ PORTAL: P }); new Function("PORTAL", SRC)(P);
const F = P.figures, J = JSON.stringify;
// the average of a list by the engine's own two steps (the short form `average(list)` left with the Ops blocks' figures in short, step CL8)
F.average = (l) => F.meanOf(l.reduce((a, v) => F.mean(a, v), null));
check(!/\b(document|window|localStorage|querySelector|addEventListener)\b/.test((SRC + read("..", "packages", "ground-counting", "src", "figures.ts")).replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

// the averaging rule: 7 rows, 3 blank -> 72.5, never 41.4
const score = [90, null, 80, "", 60, undefined, 60];
check(F.average(score) === 72.5, "an average leaves the empty cells out: 72.5, never 41.4", String(F.average(score)));
check(J(score.reduce((a, v) => F.mean(a, v), null)) === J([290, 4]), "the count of values excludes blanks: 4 of 7 rows");
check(F.average([null, "", undefined]) === null && F.meanOf(null) === null, "no value at all gives no average, never 0");
check(F.average([0, 10]) === 5, "a zero typed in a cell is a value and is counted");
check(F.value("12.5") === 12.5 && F.value("n/a") === null && F.value(NaN) === null && F.value(" ") === null && F.value(-3) === -3, "what is a value: a figure, or a text that is one");
check(F.average([85, null, 85 / 1]) === 85 && F.average([60, null, null]) === 60, "each group averages its own values: Team A 85, Team B 60");

// the label rule: Oct 26, Dealer 7.40M, Online 4.10M, Showroom 1.08M, Fleet 0.99M (total 13.57M)
const oct = [7.40e6, 4.10e6, 1.08e6, 0.99e6];
const side = F.labels(oct, "own", { max: 4 });
check(J(side.map((x) => [x.i, x.v])) === J([[0, 7.40e6], [1, 4.10e6], [2, 1.08e6], [3, 0.99e6]]) && !side.some((x) => x.v === 13.57e6), "side-by-side columns: each column labelled with its own figure, the total nowhere", J(side));
check(J(F.labels(oct, "own", { max: 1 })) === J([{ i: 0, v: 7.40e6 }]), "where only one label fits, it is the highest series' own figure: Dealer 7.40M");
const disc = [25.59, 14.96, 2.01, 1.12];
const ln = F.labels(disc, "own", { gap: 2 });
check(ln[0].i === 0 && ln[0].v === 25.59 && !ln.some((x) => x.v === 15.74), "split lines: the Dealer line reads 25.59, never 15.74", J(ln));
check(J(ln.map((x) => x.i)) === J([0, 1, 2]), "a line's labels too near one another keep the higher only (2.01 and 1.12)", J(ln));
check(J(F.labels([5, null, 3], "own")) === J([{ i: 0, v: 5 }, { i: 2, v: 3 }]), "a series with no figure in a group has no label there");
check(J(F.labels(oct, "stack")) === J([{ i: -1, total: true }]) && J(F.labels([9], "one")) === J([{ i: -1, total: true }]), "stacked or not split: the group's own figure is its total, at the top of its stack");

// asked where it counts
const forms = read("templates", "views", "lib", "widgets", "coldraw.js"), kh = read("templates", "views", "lib", "kpihost.js"), ing = read("templates", "ingest-file-plain-values.js") + "\n" + read("templates", "ingest.js"), sh = read("templates", "views", "sheet.js") + read("..", "packages", "ground-counting", "src", "sheet-joined-source.ts") + read("templates", "views", "lib", "sheet-joined-source.js");
check(/PORTAL\.figures\.labels\(/.test(forms) && /split && !stacked \? "own"/.test(forms), "the engine's columns, lines and areas ask the label rule");
check(/PORTAL\.figures\.mean\(a, now\(\)\.of\(r\[REC\]\)\)/.test(kh) && /val: PORTAL\.figures\.meanOf/.test(kh) && !/a\[1\]\+\+/.test(kh + read("..", "packages", "ground-words", "src", "kpihost-words.ts") + read("templates", "views", "lib", "kpihost-words.js")), "an averaged measure asks the averaging rule");
check(/row\.push\(x === null \? null : entire\(x\)\)/.test(ing) && /typeof o\[k\] === "number" \? o\[k\] : null/.test(ing), "a file's reader keeps a blank as null, also for a newer file");
// step DA3c1 moved `derive` from views/sheet.js to the one rule PORTAL.sources.derive (templates/sources.js): read there, and the view asks it
check(/out\.avg = d\.avg\.slice\(\)/.test(read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts")) && /out\.filters = d\.filters\.slice\(\)/.test(read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts")) && /PORTAL\.sources\.derive\(base\)/.test(sh) && !/function derive\(/.test(sh), "a column of one's own keeps the averaged measures and the filters switched off");
const parts = read("templates", "views", "lib", "widgets", "parts.txt").split("\n").filter((l) => l && l[0] !== "#");
check(parts.indexOf("figures.js") >= 0 && parts.indexOf("figures.js") < parts.indexOf("model.js"), "the part is joined before the engine's head");

// A member with no figure at all (step HF9, point F435): told once, where the engine counts (`cube0`) and where a downloaded page adds up (`sums`): null, never a 0; a gap in a line and an area
{
  const rows = [["Jan", "N", 40], ["Jan", "S", 30], ["Feb", "N", null], ["Feb", "S", ""], ["Mar", "N", 0], ["Mar", "S", "n/a"], ["Apr", "N", "-"], ["May", "S", -5]], key = (r) => r[0], of = (r) => r[2];
  check(J(F.had(rows, key, of)) === J({ Jan: 1, Mar: 1, May: 1 }) && F.had(rows, key, null) === null, "the members that hold a figure: an empty cell and a word are no figure, a nought is one", J(F.had(rows, key, of)));
  // step R-Drawn-2, point F407: a 0 worked out of an empty cell is no country's figure on a map; a true 0 is one, and so is what is left where one part alone is empty
  check(F.hollow("sub", 0, null, null) && F.hollow("pct", 0, null, 5) && F.hollow("mul", 0, null, 5) && F.hollow("mul", 0, 5, null) && !F.hollow("mul", 0, 0, 5) && !F.hollow("sub", 0, 0, 0) && !F.hollow("sub", -5, null, 5) && !F.hollow("sub", 0, 5, 5) && !F.hollow("pct", null, 5, null), "a 0 worked out of an empty cell is no figure; a true 0 is one");
  const W = (f) => read("templates", "views", "lib", "widgets", f), view = read("templates", "viewer.js"), draw = W("coldraw.js"), eng = W("lines.js") + read("..", "packages", "ground-counting", "src", "lines-let-through-sums.ts");
  check(/x\[0\]\[k\] === 0 && !x\[1\]\[k\]\) x\[0\]\[k\] = null/.test(eng) && /if \(sum0 === 0 && !h0\) sum0 = null/.test(eng) && !/figures\.blank/.test(eng + view + W("tablook.js") + W("cforms.js")), "the cube says it of a member, a part and a whole, and no form tells it by itself");
  const at = view.indexOf("  function sums(rows, key, mk) {"), sums = new Function("S", "C", "PORTAL", view.slice(at, view.indexOf("\n  }\n", at) + 4) + "; return sums;")({ meas: { g: { sum: "g" } } }, { g: 2 }, { exact: { add: (a, b) => (a || 0) + (b || 0) } });
  check(J(sums([["Jan", 0, 4], ["Feb", 0, null], ["Mar", 0, 0], ["Mar", 0, null], ["Apr", 0, null], ["Apr", 0, null]], key, "g")) === J({ Jan: 4, Feb: null, Mar: 0, Apr: null }), "a downloaded page the same: lines and no figure in them add up to none, a nought is a figure", J(sums([["Feb", 0, null], ["Mar", 0, 0]], key, "g")));
  check(/q\.gapc/.test(draw) && /line\.gap/.test(draw) && /function runsOf\(b\)/.test(draw) && /blanks\(def, q\)/.test(W("kpi.js")) && /blanks\(def, sq\)/.test(W("kpi.js")) && /PORTAL\.figures\.value\(m\.of\(rec\)\) === null\) line\.push\(null\)/.test(kh),
    "the one drawing of a line and an area breaks at an empty member, each split line at its own, the second line and each small chart at its own; the file keeps every empty cell empty");
  const D = {}; new Function("PORTAL", draw)(D);
  check(J(D.flow.runs(["a", "b", "c", "d", "e"], { c: 1 })) === J([[0, 1], [3, 4]]) && J(D.flow.runs(["a", "b", "c"], { a: 1, c: 1 })) === J([[1]]) && J(D.flow.runs(["a"], { a: 1 })) === "[]", "a line runs through the places that hold a figure and stops at each that holds none");
  const sp = D.spark([["0.00 10.00", "25.00 50.00"], ["75.00 20.00"], []]);
  check(sp.length === 3 && sp[0][1] === "wg-sp0" && /^M0\.00 10\.00L25\.00 50\.00L25 100L0 100Z$/.test(sp[0][0]) && sp[1][0] === "M0.00 10.00L25.00 50.00" && sp[2][1] === "wg-sp1" && sp[2][0] === "M73.50 20.00L76.50 20.00",
    "a figure's course is drawn a stretch at a time: an area and a line each, a month alone between two gaps a short stroke", sp);
}

// One rule for a small figure (step HF9, point F438): a sum, an average, a cell of a workbook and a share alike
{
  const X = {}; new Function("PORTAL", "window", read("templates", "exact.js"))(X, { PORTAL: X }); const E = X.exact, L = [0.999, 0.6, 1 / 3, 0.004, -0.004, 0.00002, 0], avg = L.map((v) => F.said(v, E.plain)), W = (f) => read("templates", "views", "lib", "widgets", f);
  check(J(avg) === J(L.map(E.plain)) && avg.join(" ") === "0.999 0.6 0.3333 0.004 -0.004 0.00002 0" && [1.6, 12.4, 99.96, 1234.5].map((v) => F.said(v, E.plain)).join(" ") === "1.6 12.4 100 1,235", "an average below one is written as a sum is, never rounded to 1 or 0", avg.join(" "));
  check(J([0.999, 0.004, -0.004, 0, 1.234, null, undefined].map(E.cell)) === J([0.999, 0.004, -0.004, 0, 1.23, "", ""]) && !/\* 100\) \/ 100/.test(W("goals.js") + W("more.js") + W("reading.js")) && /return PORTAL\.exact\.cell\(v\)/.test(W("kpi.js")), "a workbook's cell holds what the tile says, and an empty one where there is no figure", J([0.999, 0.004, 1.234, null].map(E.cell)));
  check([-12.24, 12.24, 0, 0.04, -0.04, 9.96].map(E.pct).join(" ") === "-12% 12% 0% 0.04% -0.04% 10.0%", "a share keeps its sign (point F507), a tiny one its first digit", [-12.24, 0.04, -0.04].map(E.pct).join(" "));
}

// the ways a value is worked out (step CP1b, point C3): the figures of one list by hand, an empty cell and a word no value
{ const L = [100, 60, "", "n/a", 20, -20, 60, null], by = (g, l) => { const W = F.way(g); let a; l.forEach((v) => { a = W.add(a, v); }); return W.val(a); };
  check(["avg", "count", "diff", "min", "max"].map((g) => by(g, L)).join() === "44,5,4,-20,100" && ["avg", "count", "diff", "min", "max"].map((g) => String(by(g, ["", null]))).join() === "null,0,0,null,null", "average 44, five of them, four different, smallest -20, largest 100; of empty cells alone no figure, and none counted", J(["avg", "count", "diff", "min", "max"].map((g) => by(g, L))));
  check(F.mid(46.666666) === "46.7" && F.mid(46.666666, 1) === "46.67" && F.mid(57.5, 1) === "57.5" && F.mid(60) === null && F.mid(146.5) === null && F.way("sum") === null, "an average of small figures keeps its decimals, a whole one and a large one is written as its measure is"); }

console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
