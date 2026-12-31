// Exact decimals (plan step PF9): node tools/check-exact.mjs [--json <file>]
// The rule of templates/exact.js (PORTAL.exact) is pure: no page, no screen, no store, no clock. Read here as the one part it is: a sum
// of decimals of at most four places is the exact decimal (against whole-number sums made with BigInt), the same number in every order;
// a figure that is no such decimal is added as before and counted; whole units as the page writes them; and the lines as columns
// (templates/views/lib/widgets/columns.js) added as whole ten-thousandths give the same number as the rule line by line. With --json the
// sums of a fixed list are written to a file, for the build's twin (engine/exact.py, tests/test_exact.py) to give the same.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const SRC = read("templates", "exact.js") + read("templates", "exact.for-ground-counting.js"), code = (read("..", "packages", "ground-figures", "src", "exact.ts") + read("templates", "exact.for-ground-counting.js")).replace(/^\s*\/\/.*$/gm, "");
const P = {}; new Function("PORTAL", "window", SRC)(P, { PORTAL: P });
new Function("PORTAL", "window", read("templates", "views", "lib", "widgets-columns-lines-added.js"))(P, { PORTAL: P }); new Function("PORTAL", read("templates", "views", "lib", "widgets", "columns.js"))(P);
const E = P.exact, K = P.columns;
check(!/\b(document|window|localStorage|querySelector|addEventListener|Date|performance|setTimeout)\b/.test(code), "the part names no page, no screen, no store and no clock");

// a fixed sequence of figures (no clock, no Math.random: the same list every run)
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const make = (n, dp, big) => Array.from({ length: n }, () => { const u = Math.round((rnd() - 0.3) * big * 10 ** dp); return u / 10 ** dp; });
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const truth = (a) => { let t = 0n; a.forEach((x) => { t += BigInt(Math.round(x * 10000)); }); return Number(t) / 10000; };
const plain = (a) => a.reduce((s, x) => s + x, 0);

// 1. the exact decimal, in every order
const LISTS = { cents: make(40000, 2, 3000), tenths: make(40000, 1, 80), fourths: make(5000, 4, 50), mixed: make(3000, 2, 5e6).concat(make(3000, 1, 9)) };
let movedBefore = 0;
Object.keys(LISTS).forEach((k) => {
  const a = LISTS[k], t = truth(a), orders = [a, a.slice().reverse(), shuffle(a), shuffle(a), a.slice().sort((x, y) => x - y)];
  const sums = orders.map((o) => E.sum(o)), plains = orders.map(plain);
  check(sums.every((s) => Object.is(s, t)), k + ": the sum is the exact decimal in five orders", sums.join(" ") + " against " + t);
  if (plains.some((s) => !Object.is(s, t))) movedBefore++;
});
check(movedBefore > 0, "binary adding, as before, moves a sum with the order on these lists (what the rule ends)", String(movedBefore));
check(Object.is(E.sum([0.1, 0.2]), 0.3) && Object.is(E.add(undefined, 0.1), 0.1) && Object.is(E.add(null, -0), 0), "0.1 and 0.2 make 0.3; a first figure is itself; nothing and -0 make 0");
check(Object.is(E.sum([2.675, 0.005]), 2.68) && Object.is(E.sum(Array(10).fill(0.1)), 1), "a figure that ends in exactly a half stays a half (2.675 + 0.005 is 2.68; ten tenths are 1)");

// 2. a figure that is no decimal of four places: added as before, and said
const p0 = E.counts.plain;
check(Object.is(E.add(1, 1 / 3), 1 + 1 / 3) && Object.is(E.add(0.30000000000000004, 1), 0.30000000000000004 + 1) && E.counts.plain === p0 + 2, "a share or a sum already off is added as before, and counted");
check(Object.is(E.add(1e15, 1e15), 1e15 + 1e15) && E.counts.plain === p0 + 3, "past what a 64-bit number holds exactly as ten-thousandths: added as before, and counted");
E.on = false; const off = E.sum([0.1, 0.2]); E.on = true;
check(Object.is(off, 0.1 + 0.2), "switched off (the check's alone), every addition is as before");

// 3. whole units as the page writes them: Math.round of the size, the sign put back
check([[2.5, 3], [-2.5, -3], [0.49999999999999994, 0], [-0.4, 0], [1234567.5, 1234568], [1.4999999999999998, 1]].every(([v, w]) => Object.is(E.whole(v), w)), "whole units: a half away from zero, never -0");

// 4. the lines as columns: whole ten-thousandths down a column, the same number as the rule line by line
const rows = LISTS.cents.slice(0, 20000).map((x, i) => [i % 7, i % 3, x]), ln = K.lines(rows, rows), u = K.units(rows, 2), g1 = K.group(rows, 0), g2 = K.group(rows, 1);
const S = K.sums({ ln, v: u, unit: E.S, a1: g1.at, n1: g1.n, a2: g2.at, n2: g2.n });
let same = Object.is(S.all, E.sum(rows.map((r) => r[2])));
for (let a = 0; a < g1.n; a++) same = same && Object.is(S.s1[a], E.sum(rows.filter((r, i) => g1.at[i] === a).map((r) => r[2])));
for (let a = 0; a < g1.n; a++) for (let b = 0; b < g2.n; b++) same = same && Object.is(S.cell.get(a * S.n2 + b), E.sum(rows.filter((r, i) => g1.at[i] === a && g2.at[i] === b).map((r) => r[2])));
check(same, "down the columns as whole ten-thousandths: the whole, each member and each cell the same number as line by line");
check(K.units([[0.1], [1 / 3]], 0) === null && K.units([[0.1], ["x"]], 0) === null, "a column with a figure of more places, or a text, is no column of units: counted line by line");

// a figure written as a tile was told to (step FX13): the engine's and a downloaded file's one rule
check(["Hours", "Sales (EUR)", "CoE", "List Price", "Étage", "", null].map(E.word).join("|") === "hours|Sales (EUR)|CoE|List Price|Étage||", "a name after its figure: a plain word in small letters, a name with capitals of its own as it is (step FX14)", ["Hours", "Sales (EUR)", "CoE", "List Price", "Étage"].map(E.word).join("|"));
const W = (v, o) => E.shape(v, Object.assign({ cur: "€", tail: "" }, o));
check(W(13284642, { nf: "mil" }) === "13.28M" && W(13284642, { nf: "mil", money: true }) === "€13.28M" && W(13284642, { nf: "k", dec: "0" }) === "13,285K" && W(-1234.5, { nf: "num", dec: 1, money: true }) === "-1,234.5" && W(-1234, { nf: "acc" }) === "(€1,234)" && W(0, { nf: "acc" }) === "\u2013" && W(null, { nf: "mil" }) === "\u2013" && W(1234.56, { dec: "2", tail: " h" }) === "1,234.56 h",
  "a figure's own way of being written: thousands, millions, a plain number, currency, accounting, its decimals, nothing as a dash");

// 4b. a figure nobody told how to write (step HF9, point F438): below one it keeps its decimals, never 1 and never 0
{
  const Pl = E.plain, got = [0.6, 0.85, 0.25, -0.4, -0.05, 0.75, 0.0042, 0.00003, 0.99996, 0, 1, 1.6, 12.4, 1234.5, -1234567.4, 0.04].map(Pl).join(" ");
  check(got === "0.6 0.85 0.25 -0.4 -0.05 0.75 0.0042 0.00003 1 0 1 1.6 12.4 1,235 -1,234,567 0.04", "a figure below one keeps its decimals, to the fourth place and to its first digit where it is smaller; one of one or more goes by 4c, the thousands apart", got);
  check(W(0.6, {}) === "0.6" && W(0.6, { money: true }) === "€0.6" && W(-0.4, { nf: "acc" }) === "(€0.4)" && W(0.6, { nf: "num", dec: 0 }) === "1" && W(0.6, { nf: "num", dec: 2 }) === "0.60" && W(1234.4, {}) === "1,234",
    "a tile told a form but no decimals writes a figure below one by the same rule; decimals a person chose stay theirs");
  const host = read("templates", "views", "lib", "kpihost.js") + read("..", "packages", "ground-words", "src", "kpihost-words.ts") + read("templates", "views", "lib", "kpihost-words.js"), file = read("templates", "viewer.js");
  check(/function grouped\(v\) \{ return PORTAL\.exact\.plain\(v\); \}/.test(host) && /function digits\(v\) \{ return PORTAL\.exact\.plain\(v\); \}/.test(file) && !/String\(Math\.round\(Math\.abs\(v\)\)\)/.test(host + file) && !/\+ c \+ Math\.round\(a\)|S\.cur \+ Math\.round\(a\)/.test(host + file),
    "the app's page and a downloaded page ask the one rule: neither rounds a figure to whole units by itself");
}

// 4c. from one on a figure keeps the decimals that four figures hold, and no noughts (step R-Drawn-1, point F469; decision 10218): answers worked out by hand
{
  const Pl = E.plain, ask = (l) => l.map(([v, w]) => [v, Pl(v), w]).filter(([, g, w]) => g !== w);
  const T = [[0.04, "0.04"], [1.6, "1.6"], [12.35, "12.35"], [99.95, "99.95"], [100.4, "100.4"], [1234.56, "1,235"], [1970651.37, "1,970,651"], [-1.6, "-1.6"], [2, "2"], [1.1, "1.1"], [452.37, "452.4"], [-452.37, "-452.4"], [1970651, "1,970,651"]];
  check(!ask(T).length, "1.6 is 1.6, 12.35 is 12.35, 100.4 is 100.4; from a thousand on in whole units, as it was", JSON.stringify(ask(T)));
  const H = [[1.005, "1.01"], [12.345, "12.35"], [100.05, "100.1"], [99.995, "100"], [99.996, "100"], [999.94, "999.9"], [999.95, "1,000"], [999.96, "1,000"], [1.004, "1"], [10 / 3, "3.33"], [0.1 + 0.2 + 1, "1.3"], [1.9999999999, "2"], [99.9999999999, "100"], [999.9999999999, "1,000"], [2.0000000001, "2"]];
  check(!ask(H).length, "a half goes away from zero, a border is passed whole, a figure that is no decimal of four places to the same places", JSON.stringify(ask(H)));
  const L = Array.from({ length: 40000 }, (x, i) => i * 0.0373).filter((v) => v >= 1), wide = L.map(Pl).filter((t) => t.replace(/[^0-9]/g, "").length > 4), off = L.filter((v) => Math.abs(+Pl(v).replace(",", "") - v) > (v < 100 ? 0.00501 : v < 1000 ? 0.0501 : 0.501));
  check(!wide.length && !off.length, "from one up to 1,492: never more than four figures, and never further off than they allow", JSON.stringify([wide.slice(0, 3), off.slice(0, 3)]));
  check(W(1.6, {}) === "1.6" && W(1.6, { money: true }) === "€1.6" && W(-12.35, { nf: "acc" }) === "(€12.35)" && W(1.6, { nf: "num", dec: 0 }) === "2" && W(1.6, { nf: "num", dec: 2 }) === "1.60" && W(100.4, { tail: " h" }) === "100.4 h" && W(1600, { nf: "k" }) === "1.6K",
    "a tile told a form but no decimals asks it too; the decimals a person chose stay theirs");
}

// 5. the fixed list for the build's twin
const at = process.argv.indexOf("--json");
if (at > 0) {
  const out = {}; Object.keys(LISTS).forEach((k) => { out[k] = { list: LISTS[k], sum: E.sum(LISTS[k]), whole: E.whole(E.sum(LISTS[k])) }; });
  out.halves = [2.5, -2.5, 0.5, 1.5, 12345.5, 114136.50000000003, 225.49999999999955].map((v) => [v, E.whole(v)]);
  fs.writeFileSync(process.argv[at + 1], JSON.stringify(out));
}
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
