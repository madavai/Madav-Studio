// A figure asked once: the ledger (plan step PF1): node tools/check-ledger.mjs
// The rules of templates/views/lib/widgets/ledger.js (PORTAL.ledger) are pure: no page, no screen, no store, no clock. Read here as the
// one part they are: the same question is the same text however it was written; a kept answer is handed out as an exact copy (every
// number by Object.is, -0 and NaN kept); new data is never answered from old; switched off, the work is done every time. And the
// engine asks it for a living block's figures and a card's `about`, the editing screen's two memories go by no clock.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const SRC = read("templates", "views", "lib", "widgets", "ledger.js"), code = (SRC + read("..", "packages", "ground-counting", "src", "ledger.ts")).replace(/^\s*\/\/.*$/gm, "");
const P = {}; new Function("PORTAL", "window", read("templates", "views", "lib", "widgets-ledger-figure-asked-once.js"))(P, { PORTAL: P }); new Function("PORTAL", SRC)(P);
const L = P.ledger;
check(!/\b(document|window|localStorage|querySelector|addEventListener|Date|performance|setTimeout)\b/.test(code), "the part names no page, no screen, no store and no clock");

// 1. the question's text
check(L.sig({ b: 1, a: [2, { d: "x", c: null }] }) === L.sig({ a: [2, { c: null, d: "x" }], b: 1 }), "the same question in another order of keys is the same text");
check(L.sig({ a: 1 }) !== L.sig({ a: "1" }) && L.sig([1, 2]) !== L.sig([2, 1]) && L.sig({ a: [] }) !== L.sig({ a: {} }), "a figure and its words, an order of a list, a list and an object: different questions");
check(L.sig(0) !== L.sig(-0) && L.sig(NaN) !== L.sig(null) && L.sig(Infinity) !== L.sig(null), "-0, NaN and Infinity are said apart from 0 and null");
check(L.sig({ a: 1, u: undefined }) === L.sig({ a: 1 }), "a field left undefined is no field (as the description's text keeps it)");

// 2. one book: asked once, a copy handed out, exact
const B = L.book(), data = [[1, 2]], data2 = [[1, 2]]; let n = 0;
const ans = () => { n++; return { v: [0.1 + 0.2, -0, NaN, 1e-300], rows: [{ n: "A", v: [1, 2] }], f: null }; };
const a1 = B.ask(data, "q", ans), a2 = B.ask(data, "q", ans), a3 = B.ask(data, "q", ans);
const deq = (x, y) => { if (Array.isArray(x)) return Array.isArray(y) && x.length === y.length && x.every((v, i) => deq(v, y[i])); if (x && typeof x === "object") return !!y && typeof y === "object" && deq(Object.keys(x).sort(), Object.keys(y).sort()) && Object.keys(x).every((k) => deq(x[k], y[k])); return Object.is(x, y); };
check(n === 1 && B.counts.asked === 3 && B.counts.made === 1, "the same question of the same data is worked out once", n + " " + JSON.stringify(B.counts));
check(deq(a1, a2) && deq(a2, a3) && Object.is(a2.v[1], -0) && Number.isNaN(a2.v[2]) && a2.v[0] === 0.30000000000000004, "the kept answer is the same numbers by Object.is, -0 and NaN kept");
a2.rows[0].v[0] = 99; a2.v.push(7); a1.f = "changed";
check(B.ask(data, "q", ans).rows[0].v[0] === 1 && B.ask(data, "q", ans).v.length === 4 && B.ask(data, "q", ans).f === null && n === 1, "a caller that changes what it got never changes what is kept");
B.ask(data2, "q", ans); check(n === 2, "new data (another list of lines) is a new question: never answered from the old");
B.ask(data, "q2", ans); check(n === 3, "another question of the same data is worked out");
L.on = false; B.ask(data, "q", ans); B.ask(data, "q", ans); L.on = true;
check(n === 5, "switched off, the work is done every time (the check of figures with and without the ledger)");
B.ask(null, "q", ans); B.ask("text", "q", ans); check(n === 7, "no data at hand: the work is done every time, as before");
const S = L.book({ most: 3 }); let m = 0; ["a", "b", "c", "d"].forEach((q) => S.ask(data, q, () => ++m)); S.ask(data, "a", () => ++m);
check(m === 5 && S.size(data) === 3, "at most n answers a data: the oldest let go first and made again the same way");
const fnv = { f: function () {} }, cf = L.copy(fnv); check(cf.f === fnv.f && cf !== fnv, "a function in an answer is handed as it is");

// 3. asked where it counts
const rd = read("templates", "views", "lib", "widgets", "reading.js"), parts = read("templates", "views", "lib", "widgets", "parts.txt");
check(/\nledger\.js\n[\s\S]*\nmodel\.js/.test(parts), "the part stands in the engine, before its head");
check(/var BOOK = PORTAL\.ledger\.book\(\)/.test(rd) && /figs: function \(it, L\) \{[\s\S]{0,1600}BOOK\.ask\(/.test(rd) && /about: function \(it, lite\) \{[\s\S]{0,500}BOOK\.ask\(/.test(rd), "a page's engine keeps one book; `figs` and `about` ask it");
check(/askOf\(d0\)/.test(rd) && /clean\(copy\(it\.kpi\)\)/.test(rd) && /lensSig\(/.test(rd), "the question is the description as `clean` leaves it (its id aside) and the view's filters");
check(/L === false && d0 && MEAS\[d0\.m\]/.test(rd) && /BOOK\.ask\(dat, PORTAL\.ledger\.sig\(qp\)/.test(rd), "a block on a dashboard's own tile is asked by the lines it counts (plan step PF4)");
const ed = read("templates", "editor", "drawing.js") + read("templates", "editor", "blocks.js");
check(!/Date\.now\(\) - M\.t/.test(ed) && !/1500\) return M\.v/.test(ed), "the editing screen's two memories go by no clock (chAbout, bkAbout)");
check(/M\.dat === dat/.test(read("templates", "editor", "drawing.js")) && /M\.dat === dat/.test(read("templates", "editor", "blocks.js")), "they are kept for the chart or block as it stands, its engine and its data");

// 4. plan step PF4: lists made once and named, answers shared and frozen, the lines as columns
const N = { x: 0 }, rows = [[1], [2], [3]];
const f1 = L.once(rows, "k", () => { N.x++; return rows.filter((r) => r[0] > 1); }), f2 = L.once(rows, "k", () => { N.x++; return []; });
check(f1 === f2 && N.x === 1 && f1.length === 2, "a list made once per lines and key: the same list by identity");
L.lists = false; const f3 = L.once(rows, "k", () => rows.slice()); L.lists = true;
check(f3 !== f1, "lists off (the check's): made every time");
L.name(rows, "data:x"); const f4 = L.once(rows, "k2", () => rows.slice(1));
check(L.name(f4) === "data:x|k2" && L.name([]) === "", "a list made of a named list is named by that name and its key");
const SB = L.book({ share: true }); let made = 0;
const w = () => { made++; return { v1: { 3: 1.5, 1: -0, "~": NaN }, keys1: ["3", "1", "~"], total: 0.1 + 0.2 }; };
const s1 = SB.ask(rows, "q", w), s2 = SB.ask(rows, "q", w);
check(made === 1 && s1 !== s2 && s1.v1 === s2.v1 && Object.isFrozen(s2.v1) && Object.isFrozen(s2.keys1), "shared answers: one worked out, each handed out as a new object, its lists frozen and shared");
s2.total = null; check(SB.ask(rows, "q", w).total === 0.30000000000000004 && Object.is(s1.v1[1], -0), "an answer's own field set again by a caller leaves the kept answer as it was");
const kp = new Map(), K = { get: (n, q) => kp.get(n + "#" + q), put: (n, q, v) => kp.set(n + "#" + q, v) };
const KB = L.book({ share: true, kept: () => K }); KB.ask(f4, "q", w);
const KB2 = L.book({ share: true, kept: () => K }); let made2 = 0; const back = KB2.ask(f4, "q", () => { made2++; return {}; });
check(made2 === 0 && KB2.counts.kept === 1 && Object.is(back.v1[1], -0) && Number.isNaN(back.v1["~"]), "a named list's answer is kept and read back by another book (between visits), exact");
const COLS = read("templates", "views", "lib", "widgets", "columns.js"), CP = {}; new Function("PORTAL", "window", read("templates", "views", "lib", "widgets-columns-lines-added.js"))(CP, { PORTAL: CP }); new Function("PORTAL", COLS)(CP); const K2 = CP.columns;
check(!/\b(document|window|localStorage|indexedDB|Date|performance|setTimeout)\b/.test((COLS + read("..", "packages", "ground-counting", "src", "columns.ts")).replace(/^\s*\/\/.*$/gm, "")), "the columns part names no page, no screen, no store and no clock");
// awkward figures: the column's sums against the engine's own line-by-line step, in the same order, by Object.is
const ev = [], V = [0.1, 0.2, -0, NaN, 1e16, 1, -1e16, 0.3, -0.1, 5e-324, Infinity, -Infinity, 7, -0, 0.7];
for (let i = 0; i < 300; i++) ev.push([i % 7, (i * 3) % 5, V[i % V.length] * (i % 4 === 0 ? 1 : 1.1), i % 11 === 0 ? null : i % 3]);
const fig = K2.figure(ev, 2), g0 = K2.group(ev, 0), g1 = K2.group(ev, 1), g3 = K2.group(ev, 3), sub = ev.filter((r, i) => i % 2 === 0 || i % 7 === 3), ln = K2.lines(ev, sub);
const SS = K2.sums({ ln, v: fig, a1: g0.at, n1: g0.n, a2: g3.at, n2: g3.n });
let all, r1 = {}, r2 = {}, cell = {}; const add = (a, r) => (a || 0) + r[2];
sub.forEach((r) => { if (r[3] == null) return; all = add(all, r); r1[r[0]] = add(r1[r[0]], r); r2[r[3]] = add(r2[r[3]], r); cell[r[0] + "|" + r[3]] = add(cell[r[0] + "|" + r[3]], r); });
const c1 = {}; SS.o1.forEach((x) => { c1[g0.keys[x]] = SS.s1[x]; }); const c2 = {}; SS.o2.forEach((x) => { c2[g3.keys[x]] = SS.s2[x]; }); const cc = {}; SS.co.forEach((k) => { const a = Math.floor(k / SS.n2), b = k - a * SS.n2; cc[g0.keys[a] + "|" + g3.keys[b]] = SS.cell.get(k); });
check(Object.is(SS.all, all) && deq(c1, r1) && deq(c2, r2) && deq(cc, cell) && Object.keys(c1).join() === Object.keys(r1).join() && Object.keys(cc).join() === Object.keys(cell).join(), "the sums down a column are the line-by-line sums by Object.is, -0, NaN and the infinities included, in the same order");
check(K2.lines(ev, [[9]]) === null && K2.figure([[1], ["2"]], 0) === null && K2.group([[{}]], 0) === null, "a line not of the list, a text where a figure stands, a value that is no plain value: counted line by line");
const lnRows = read("templates", "views", "lib", "widgets", "lines.js") + read("..", "packages", "ground-counting", "src", "lines-let-through-sums.ts");
check(/var CUBES = PORTAL\.ledger\.book\(\{ most: 600, share: true/.test(lnRows) && /function cube\(rows: Line\[\], def: Loose, keep1\?: number, keep2\?: number\): Cube \{[\s\S]{0,300}m\.join[\s\S]{0,300}CUBES\.ask/.test(lnRows), "the engine's sums are asked through their book, a joined measure never kept");

// 5. plan step PF12: the lines that stand twice counted as before (every line written as JSON's text, the texts met before counted), on
// awkward lines and on every data file of the repository
console.log("5. the lines that stand twice");
const oldTwice = (rows) => { const seen = {}; let n = 0; try { rows.forEach((r) => { const k = JSON.stringify(r); if (seen[k]) n++; else seen[k] = 1; }); } catch (e) { n = 0; } return n; };
const odd = [[1, "a"], [1, "a"], [-0, "a"], [0, "a"], [NaN, null], [Infinity, null], [null, null], [undefined, null], ["1", "a"], [1, "a", true], [1, "a", true], [{ x: 1 }], [{ x: 1 }], [[1, 2]], [[1, 2]], [1e21], [1e21], ["\u00e9"], ["\u00e9"], { a: 1 }, { a: 1 }, "x", "x", 3, 3, null, null, [0.1 + 0.2], [0.30000000000000004], [false], [true]];
check(L.twice(odd) === oldTwice(odd) && L.twice(odd) > 0, "awkward lines: the same count as the texts compared (" + L.twice(odd) + ")");
const loop = [1]; loop.push(loop); check(L.twice([loop, loop]) === oldTwice([loop, loop]) && L.twice([[1n]]) === 0 && L.twice(null) === 0, "a line that cannot be written: 0, as before");
let files = 0, same = true; for (const f of fs.readdirSync(path.join(ROOT, "data")).filter((x) => /\.json$/.test(x))) { let d; try { d = JSON.parse(read("data", f)); } catch (e) { continue; } const lists = []; const walk = (v, depth) => { if (depth > 3 || !v || typeof v !== "object") return; if (Array.isArray(v) && v.length > 1) lists.push(v); Object.values(v).forEach((x) => walk(x, depth + 1)); }; walk(d, 0); lists.forEach((rows) => { files++; const dup = rows.concat(rows.slice(0, 7)); if (L.twice(rows) !== oldTwice(rows) || L.twice(dup) !== oldTwice(dup)) same = false; }); }
check(same && files > 10, "every list of the data files, and each with seven lines again: the same count (" + files + " lists)");

// 6. step SP1 (observation 476): a print says whether what was read before still stands: the same for the same lines whatever list
// holds them, other for any value changed, a line added, moved or split otherwise; a named list's is its name's; a text's its letters'
console.log("6. a print of lines and of a text");
const mkRows = () => Array.from({ length: 400 }, (_, i) => [i % 7, "m" + (i % 12), i * 1.25, i % 3 ? null : "x", i % 2 === 0]);
const pa = L.print(mkRows()), pb = L.print(mkRows());
check(typeof pa === "string" && /^[\w-]{8,40}$/.test(pa) && pa === pb, "the same lines in two lists give the same print, a short text (" + pa + ")");
const one = (f) => { const r = mkRows(); f(r); return L.print(r); };
const others = [one((r) => { r[250][2] += 0.0001; }), one((r) => { r[0][1] = "m1"; }), one((r) => { r[399][3] = "y"; }), one((r) => { r.push([1]); }), one((r) => { r.pop(); }), one((r) => { const x = r[3]; r[3] = r[4]; r[4] = x; }), one((r) => { r[5][4] = !r[5][4]; }), one((r) => { r[9][3] = undefined === null ? 0 : ""; }), one((r) => { r[2] = r[2].concat(r.splice(3, 1)[0]); })];
check(others.every((x) => x !== pa) && new Set(others).size === others.length, "a figure changed by a ten-thousandth, a word, an empty cell filled, a line added, taken, moved or joined to the next: each another print");
check(L.print([[0]]) === L.print([[-0]]) && L.print([[1, 2]]) !== L.print([[1], [2]]) && L.print([["12"]]) !== L.print([["1", "2"]]) && L.print([[1]]) !== L.print([["1"]]) && L.print([[null]]) !== L.print([[""]]), "0 and -0 alike; where a line ends, where a text ends, a figure and its words, nothing and an empty text: apart");
const named = mkRows(); L.name(named, "cb-data:abc:1"); const named2 = mkRows(); L.name(named2, "cb-data:abc:2");
check(L.print(named) !== pa && L.print(named) === L.print(named) && L.print(named) !== L.print(named2), "a named list's print is its name's (no pass over its lines)");
check(L.print("abc") === L.print("abc") && L.print("abc") !== L.print("abd") && L.print("") !== L.print(" ") && L.print(null) === "" && L.print({}) === "", "a text's print by its letters; what is neither a text nor a list has none");
const big = mkRows(), b0 = L.print(big); big[0][0] = 99; check(L.print(big) === b0, "made once a list: the engine never changes a list of lines in place (a new file is a new list)");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
