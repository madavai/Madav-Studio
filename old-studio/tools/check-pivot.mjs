// The pivot table's rules (step PT1): node tools/check-pivot.mjs
// templates/pivot.js (PORTAL.pivot) and templates/periods.js (PORTAL.periods) are pure: no page, no screen, no store, no clock. Read
// here as the parts they are. The second opinion is the mock the owner tried (docs/briefs/mocks/pivot-table.html): its 900 made-up
// orders are made again here by its own rule, and the figures it showed are the figures asked for; beside it every figure is counted
// a second way, line by line, with no rule of the pivot's.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
globalThis.window = globalThis; globalThis.PORTAL = {};
new Function(read("templates", "exact.js"))(); new Function(read("templates", "exact.for-ground-counting.js"))();
const SRC = read("templates", "periods.js") + read("templates", "pivot.js"), code = (SRC + read("..", "packages", "ground-counting", "src", "pivot.ts")).replace(/^\s*\/\/.*$/gm, "");
new Function(read("templates", "pivot-said-sentences.js") + SRC)();
const PV = PORTAL.pivot, PE = PORTAL.periods;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|performance|setTimeout|fetch)\b/.test(code), "the two parts name no page, no screen, no store and no clock");

// ---- 1. days by year, quarter, month, week and day
check(J(PE.offers(false)) === J(["y", "q", "m"]) && J(PE.offers(true)) === J(["y", "q", "m", "w", "d"]), "a source with months alone offers Year, Quarter, Month; one that holds days Week and Day too");
check(PE.key("2026-03", "y") === "2026" && PE.key("2026-03", "q") === "2026-Q1" && PE.key("2026-12", "q") === "2026-Q4" && PE.key("2026-03", "m") === "2026-03" && PE.key("2026-03", "w") === "2026-03" && PE.key("2026-03", "d") === "2026-03",
  "a month stands in its year, its quarter and itself; asked for its week or day it stays its month");
check(PE.key("2026-03-14", "y") === "2026" && PE.key("2026-03-14", "q") === "2026-Q1" && PE.key("2026-03-14", "m") === "2026-03" && PE.key("2026-03-14", "d") === "2026-03-14", "a day stands in its year, quarter, month and itself");
check(PE.key("2026-03-14", "w") === "2026-W11" && PE.key("2021-01-03", "w") === "2020-W53" && PE.key("2024-12-30", "w") === "2025-W01" && PE.key("2026-01-01", "w") === "2026-W01" && PE.key("2027-01-01", "w") === "2026-W53" && PE.key("2024-02-29", "w") === "2024-W09",
  "a week begins on Monday and a year's first week holds its first Thursday, across a year's end and a leap day");
check(PE.key("", "q") === "" && PE.key("n/a", "y") === "" && PE.name("") === "No date", "what is no date is in no period, said as No date");
check(PE.name("2026") === "2026" && PE.name("2026-Q1") === "Q1 2026" && PE.name("2026-03") === "Mar 2026" && PE.name("2026-03", true) === "March 2026" && PE.name("2026-W11") === "Week 11, 2026" && PE.name("2026-03-14") === "14 Mar 2026", "a period in words");
check(["2025-Q4", "2026-Q1", "2026-Q2"].slice().sort().join() === "2025-Q4,2026-Q1,2026-Q2" && ["2026-W02", "2026-W11", "2025-W53"].sort()[0] === "2025-W53", "a period's key sorts as text in the order of time");
check(PE.holds(["2026-01", "", "2026-02"]) === "m" && PE.holds(["2026-01-05", "2026-02-01"]) === "d" && PE.holds(["2026-01", "North"]) === "" && PE.holds([]) === "", "a column of months, of days, of neither");

// ---- 2. the mock's orders, made again by its own rule
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, one = (a) => a[Math.floor(rnd() * a.length)];
const PL = [["Europe", "France", 5], ["Europe", "Spain", 3], ["Europe", "Italy", 3], ["Americas", "Canada", 3], ["Americas", "Brazil", 2], ["Asia", "Japan", 4], ["Asia", "India", 3]].flatMap((p) => Array(p[2]).fill(p));
const PR = [["Lighting", "Desk lamp", 48], ["Lighting", "Floor lamp", 120], ["Lighting", "Bulb", 6], ["Parts", "Shade", 22], ["Parts", "Cable", 9]];
const D = Array.from({ length: 900 }, (_, i) => { const p = one(PL), q = one(PR), y = rnd() < 0.46 ? 2025 : 2026, m = Math.floor(rnd() * 12), u = 1 + Math.floor(rnd() * 40 * (y === 2026 ? 1.15 : 1)), r = Math.round(u * q[2] * (0.9 + rnd() * 0.2));
  return { id: "SO-" + (1001 + i), region: p[0], country: p[1], group: q[0], product: q[1], channel: one(["Online", "Online", "Shop", "Partner"]), customer: "Customer " + String(1 + Math.floor(rnd() * 60)).padStart(2, "0"), date: y + "-" + String(m + 1).padStart(2, "0"), units: u, revenue: r, cost: Math.round(r * (0.5 + rnd() * 0.25)) }; });
const KIND = { region: "word", country: "word", group: "word", product: "word", channel: "word", customer: "word", date: "day", units: "fig", revenue: "fig", cost: "fig" };
const K = { dim: (k) => KIND[k] === "word", day: (k) => (KIND[k] === "day" ? "m" : ""), fig: (k) => KIND[k] === "fig", meas: (k) => KIND[k] === "fig" || k === "rows" || k === "margin" };
// a list of records as the engine hands it: every grouping a column of member numbers, every figure a column
function group(list, key) { const at = new Int32Array(list.length), keys = [], seen = new Map(); list.forEach((r, i) => { const v = key(r); if (v == null) { at[i] = -1; return; } let g = seen.get(v); if (g === undefined) { g = keys.length; seen.set(v, g); keys.push(String(v)); } at[i] = g; }); return { at, keys }; }
const keyOf = (e) => (r) => (KIND[e.k] === "day" ? PE.key(r[e.k], e.g || "m") : KIND[e.k] === "fig" ? (r[e.k] == null ? null : String(Math.floor(r[e.k] / e.w) * e.w)) : r[e.k]);
function src(list, pv, o) {
  o = o || {}; let ln = Int32Array.from(list.map((_, i) => i));
  const tests = pv.f.concat(pv.r, pv.c).filter((e) => (e.out || []).length).map((e) => { const G = group(list, keyOf(e)); return { at: G.at, drop: Uint8Array.from(G.keys.map((k) => (e.out.indexOf(k) >= 0 ? 1 : 0))) }; });
  ln = PV.narrow(ln, tests);
  const fields = pv.r.concat(pv.c).map((e) => Object.assign(group(list, keyOf(e)), { kind: KIND[e.k] }));
  const vals = pv.v.map((x) => (x.k ? { g: group(list, (r) => r[x.k]) } : (o.asked || []).indexOf(x.m) >= 0 ? null : x.m === "rows" ? { v: null, own: "count" } : Object.assign(PV.column(list.map((r) => r[x.m])), { own: "sum" })));
  return Object.assign({ ln, fields, vals }, o.more || {});
}
// the second way: the lines of a cell, picked one by one, and its figure worked out with nothing of the pivot's
const agg = (l, x) => { const a = l.map((r) => r[x.m]).filter((v) => typeof v === "number"), sum = a.reduce((s, v) => s + v, 0);
  if (x.k) return x.ag === "diff" ? new Set(l.map((r) => r[x.k])).size : l.length;
  if (!l.length) return null; if (x.m === "rows") return l.length;
  switch (x.ag || "sum") { case "sum": return Math.round(sum * 1e4) / 1e4; case "count": return a.length; case "avg": return a.length ? sum / a.length : null; case "min": return a.length ? Math.min(...a) : null; case "max": return a.length ? Math.max(...a) : null; case "diff": return new Set(a).size;
    case "med": { const s = a.slice().sort((p, q) => p - q), h = s.length >> 1; return !s.length ? null : s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; }
    default: { if (a.length < 2) return null; const m = sum / a.length; return Math.sqrt(a.reduce((t, z) => t + (z - m) ** 2, 0) / (a.length - 1)); } } };
const near = (a, b) => (a == null || b == null ? a === b : Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)));
const inOut = (list, pv) => list.filter((r) => pv.f.concat(pv.r, pv.c).every((e) => !(e.out || []).includes(keyOf(e)(r))));
const cellLines = (list, pv, W, row, col) => { const w = W.what(row, col), by = pv.r.concat(pv.c); return inOut(list, pv).filter((r) => w.row.concat(w.col).every(([f, key]) => String(keyOf(by[f])(r)) === key)); };
// every figure of a pivot, row by row and column by column, against the second way -> how many differ
function differ(list, pv, W) {
  let n = 0, seenCells = 0; const cols = W.cols(), rows = W.rows({ open: Object.fromEntries(W.groups().map((g) => [g, true])) });
  rows.forEach((row) => cols.forEach((col) => pv.v.forEach((x, vi) => { const l = cellLines(list, pv, W, row, col), want = agg(l, x), got = W.raw(vi, row, col); seenCells++; if (!near(got, want) || W.what(row, col).n !== l.length) n++; })));
  return [n, seenCells];
}
const find = (W, rows, ...names) => rows.filter((r) => { const w = W.what(r, { j: 0, b: 0 }).row.map((x) => x[1]); return J(w) === J(names); })[0];
const colBy = (W, ...keys) => W.cols().filter((c) => J(W.what({ i: 0, a: 0 }, c).col.map((x) => x[1])) === J(keys))[0];

// the mock's first pivot: Revenue for each Region, then Country, across the quarters, only 2026
const place = PV.clean({ r: [{ k: "region" }, { k: "country" }], c: [{ k: "date", g: "q" }], v: [{ m: "revenue" }], f: [{ k: "date", g: "y", out: ["2025"] }] }, K);
let W = PV.work(place, src(D, place)), rows = W.rows(), cols = W.cols(), grand = cols[cols.length - 1], total = rows[rows.length - 1];
const line = (...names) => { const r = names.length ? find(W, rows, ...names) : total; return cols.map((c) => W.raw(0, r, c)); };
check(W.n === 488 && D.length === 900, "the mock's filter: 488 of 900 orders are of 2026", String(W.n));
check(J(line("Europe")) === J([61352, 61439, 53591, 43118, 219500]) && J(line("Europe", "France")) === J([45100, 21793, 19082, 19873, 105848]) && J(line("Europe", "Spain")) === J([5065, 26925, 13829, 14084, 59903]) && J(line("Europe", "Italy")) === J([11187, 12721, 20680, 9161, 53749]),
  "the same case by both: Europe and its three countries, quarter by quarter, are the mock's figures", J(line("Europe")));
check(J(line("Asia")) === J([38656, 45729, 32917, 25982, 143284]) && J(line("Americas")) === J([20047, 14027, 29045, 20511, 83630]) && J(line()) === J([120055, 121195, 115553, 89611, 446414]), "Asia, Americas and the totals of every quarter and of all are the mock's", J(line()));
check(J(rows.filter((r) => r.i === 1).map((r) => W.label(false, 1, r.a))) === J(["Europe", "Asia", "Americas"]) && J(cols.map((c) => (c.grand ? "Total" : W.label(true, c.j, c.b)))) === J(["2026-Q1", "2026-Q2", "2026-Q3", "2026-Q4", "Total"]),
  "words stand largest first, days as they run, the total last");
check(W.what(find(W, rows, "Europe"), cols[0]).n === 54 && J(W.what(find(W, rows, "Europe", "France"), cols[0])) === J({ n: cellLines(D, place, W, find(W, rows, "Europe", "France"), cols[0]).length, row: [[0, "Europe"], [1, "France"]], col: [[2, "2026-Q1"]] }),
  "what a figure is made of: Europe in the first quarter of 2026 is 54 orders, as the mock's foot says; a figure names its row's and its column's members");
let df = differ(D, place, W); check(df[0] === 0 && df[1] === 55, "every figure of it, every total included, equals the lines picked one by one", J(df));

// ---- 3. every way to work a figure out, at every level, never added up from the parts
const AGK = PV.AGS.map((x) => x[0]);
check(J(AGK) === J(["sum", "avg", "count", "diff", "min", "max", "med", "sd"]), "the eight ways: sum, average, count, different, smallest, largest, middle, spread");
const many = PV.clean({ r: [{ k: "region" }, { k: "country" }, { k: "product" }], c: [{ k: "date", g: "y" }, { k: "channel" }], v: AGK.map((ag) => ({ m: "units", ag })), f: [] }, K);
W = PV.work(many, src(D, many)); df = differ(D, many, W);
check(many.v.length === 8 && df[0] === 0 && df[1] > 3000, "three rows, two columns, eight values: every figure and every total of every level is the lines' own (" + df[1] + " figures)", J(df));
rows = W.rows(); grand = W.cols().slice(-1)[0]; total = rows[rows.length - 1];
const eu = find(W, rows, "Europe"), kidsOf = (r) => W.rows({ open: { [W.rowId(r)]: true } }).filter((k) => k.i === r.i + 1 && W.what(k, grand).row[r.i - 1][1] === W.what(r, grand).row[r.i - 1][1]);
const avgKids = kidsOf(eu).map((k) => W.raw(1, k, grand)), diffKids = kidsOf(eu).map((k) => W.raw(3, k, grand));
check(kidsOf(eu).length === 3 && !near(W.raw(1, eu, grand), avgKids.reduce((s, v) => s + v, 0)) && !near(W.raw(1, eu, grand), avgKids.reduce((s, v) => s + v, 0) / 3) && near(W.raw(1, eu, grand), agg(D.filter((r) => r.region === "Europe"), { m: "units", ag: "avg" })),
  "an average's total is the average of the lines under it, never its parts' averages added or averaged");
check(W.raw(3, eu, grand) < diffKids.reduce((s, v) => s + v, 0) && W.raw(3, eu, grand) === new Set(D.filter((r) => r.region === "Europe").map((r) => r.units)).size, "a count of different ones is counted afresh for a total: fewer than its parts' counts added");
// an empty cell is no value: left out of an average, a count, the smallest; a sum adds nothing for it
const G2 = [{ t: "a", x: 4 }, { t: "a", x: null }, { t: "a", x: 0 }, { t: "b", x: null }, { t: "b", x: 2.5 }, { t: "c", x: null }];
const KG = { dim: (k) => k === "t", day: () => "", fig: (k) => k === "x", meas: (k) => k === "x" }, g2 = PV.clean({ r: [{ k: "t" }], c: [], v: AGK.map((ag) => ({ m: "x", ag })), f: [] }, KG);
const srcG = (list, pv) => ({ ln: Int32Array.from(list.map((_, i) => i)), fields: pv.r.concat(pv.c).map((e) => Object.assign(group(list, (r) => r[e.k]), { kind: "word" })), vals: pv.v.map((x) => Object.assign(PV.column(list.map((r) => r[x.m])), { own: "sum" })) });
W = PV.work(g2, srcG(G2, g2)); rows = W.rows(); grand = W.cols()[0];
const rowOf = (name) => rows.filter((r) => r.i === 1 && W.label(false, 1, r.a) === name)[0], figs = (name) => g2.v.map((_, vi) => W.raw(vi, name ? rowOf(name) : rows[rows.length - 1], grand));
check(J(figs("a")) === J([4, 2, 2, 2, 0, 4, 2, Math.sqrt(8)]) && J(figs("b")) === J([2.5, 2.5, 1, 1, 2.5, 2.5, 2.5, null]) && J(figs("c")) === J([null, null, 0, null, null, null, null, null]) && J(figs()) === J([6.5, 6.5 / 3, 3, 3, 0, 4, 2.5, Math.sqrt(((4 - 6.5 / 3) ** 2 + (6.5 / 3) ** 2 + (2.5 - 6.5 / 3) ** 2) / 2)]),
  "an empty cell is no value: an average, a count, the smallest and the middle leave it out, a sum adds nothing for it and a sum of empty cells alone is no figure (never a nought), nor are their different ones (F267), a spread needs two figures", J([figs("a"), figs("b"), figs("c"), figs()]));
// exact decimals: added as whole ten-thousandths, the same in any order
const G3 = Array.from({ length: 3000 }, (_, i) => ({ t: "g" + (i % 7), x: [0.1, 0.2, 0.7, 1234567.5, 0.0001][i % 5] })), g3 = PV.clean({ r: [{ k: "t" }], c: [], v: [{ m: "x" }], f: [] }, KG);
const c3 = PV.column(G3.map((r) => r.x)), W3 = PV.work(g3, srcG(G3, g3)), W3b = PV.work(g3, srcG(G3.slice().reverse(), g3)), tot3 = (w) => w.raw(0, w.rows().slice(-1)[0], w.cols()[0]);
check(c3.unit && tot3(W3) === PORTAL.exact.sum(G3.map((r) => r.x)) && tot3(W3) === tot3(W3b) && tot3(W3) === 740741100.06 && G3.reduce((t, r) => t + r.x, 0) !== 740741100.06, "figures of at most four places are added as whole ten-thousandths: the engine's exact sum, the same in any order", String(tot3(W3)));
const c4 = PV.column([1 / 3, 2, null, "x"]); check(!c4.unit && J(Array.from(c4.has)) === J([1, 1, 0, 0]) && c4.v[0] === 1 / 3, "a figure of more places is kept as it is and added by the engine's own step; what is no number is no value");

// ---- 4. a figure shown another way
const shows = PV.clean({ r: [{ k: "region" }, { k: "country" }], c: [{ k: "date", g: "q" }], v: PV.SHOWS.map((s) => ({ m: "revenue", as: s[0] })), f: [{ k: "date", g: "y", out: ["2025"] }] }, K);
check(shows.v.length === 8 && PV.SHOWS.length === 12, "a pivot holds eight values at most; a figure is shown twelve ways");
const showAll = (list) => { const pv = PV.clean({ r: place.r, c: place.c, v: list.map((as) => ({ m: "revenue", as })), f: place.f }, K), w = PV.work(pv, src(D, pv)); return { pv, w, rows: w.rows(), cols: w.cols() }; };
let A = showAll(["", "row", "col", "tot", "par", "run", "rup", "dif"]), B = showAll(["pdf", "rank", "rnk", "idx"]);
const sh = (X, vi, r, c) => X.w.shown(vi, r, c, X.cols), fr = (X) => find(X.w, X.rows, "Europe", "France"), euA = (X) => find(X.w, X.rows, "Europe");
check(near(sh(A, 1, fr(A), A.cols[0]).v, 45100 / 105848 * 100) && near(sh(A, 2, fr(A), A.cols[0]).v, 45100 / 120055 * 100) && near(sh(A, 3, fr(A), A.cols[0]).v, 45100 / 446414 * 100) && near(sh(A, 4, fr(A), A.cols[0]).v, 45100 / 61352 * 100) && sh(A, 1, fr(A), A.cols[0]).as === "pct",
  "France in the first quarter as a share of its row, its column, all, and its group (Europe)");
check(near(sh(A, 4, euA(A), A.cols[0]).v, 61352 / 120055 * 100) && sh(A, 2, A.rows.slice(-1)[0], A.cols[1]).v === 100 && near(sh(A, 1, A.rows.slice(-1)[0], A.cols[1]).v, 121195 / 446414 * 100), "a group's share of its group is its share of all; the total's row is 100% of its column and its share of all along the row");
check(J(A.cols.slice(0, 4).map((c) => sh(A, 5, fr(A), c).v)) === J([45100, 66893, 85975, 105848]) && sh(A, 5, fr(A), A.cols[4]).v === null && near(sh(A, 6, fr(A), A.cols[1]).v, 66893 / 105848 * 100) && sh(A, 6, fr(A), A.cols[3]).v === 100, "running along the columns, and as a share of the row's end; a total's column has no running figure");
check(sh(A, 7, fr(A), A.cols[0]).v === null && sh(A, 7, fr(A), A.cols[1]).v === 21793 - 45100 && sh(A, 7, fr(A), A.cols[1]).signed && near(sh(B, 0, fr(B), B.cols[1]).v, (21793 - 45100) / 45100 * 100), "the change on the column before, as a figure and in per cent; the first column has none");
check(sh(B, 1, fr(B), B.cols[0]).v === 1 && sh(B, 1, find(B.w, B.rows, "Europe", "Spain"), B.cols[0]).v === 3 && sh(B, 2, find(B.w, B.rows, "Europe", "Spain"), B.cols[0]).v === 1 && sh(B, 1, euA(B), B.cols[4]).v === 1 && sh(B, 1, find(B.w, B.rows, "Americas"), B.cols[4]).v === 3 && sh(B, 1, B.rows.slice(-1)[0], B.cols[0]).v === null,
  "the rank among the rows of its group, from the top and from the foot; the total has no rank");
check(near(sh(B, 3, fr(B), B.cols[0]).v, 45100 * 446414 / (105848 * 120055)) && sh(B, 3, fr(B), B.cols[0]).as === "idx", "the weight: a figure against what its row's and its column's totals would give");

// ---- 5. the largest only, at least, and what is left as one row; filters; days; a figure in steps
const best = PV.clean({ r: [{ k: "region" }, { k: "product", top: 3 }], c: [], v: [{ m: "revenue" }], f: [] }, K);
W = PV.work(best, src(D, best)); rows = W.rows(); grand = W.cols()[0]; df = differ(D, PV.clean({ r: [{ k: "region" }], c: [], v: [{ m: "revenue" }], f: [] }, K), PV.work(PV.clean({ r: [{ k: "region" }], c: [], v: [{ m: "revenue" }], f: [] }, K), src(D, PV.clean({ r: [{ k: "region" }], c: [], v: [{ m: "revenue" }], f: [] }, K))));
const under = (name) => rows.filter((r) => r.i === 2 && W.what(r, grand).row[0][1] === name);
const want3 = (name) => { const by = {}; D.filter((r) => r.region === name).forEach((r) => (by[r.product] = (by[r.product] || 0) + r.revenue)); const s = Object.entries(by).sort((a, b) => b[1] - a[1]); return s.slice(0, 3).map((x) => x[0]).concat(["~"]).concat([s.slice(3).reduce((t, x) => t + x[1], 0)]); };
check(["Europe", "Asia", "Americas"].every((n) => J(under(n).map((r) => W.keyOf(false, 2, r.a)).concat([W.raw(0, under(n)[3], grand)])) === J(want3(n))) && under("Europe").reduce((s, r) => s + W.raw(0, r, grand), 0) === W.raw(0, find(W, rows, "Europe"), grand) && W.label(false, 2, under("Europe")[3].a) === "All others",
  "the three largest of each group, then what is left as one row, All others: the rows still add up to their group", J(under("Europe").map((r) => W.keyOf(false, 2, r.a))));
const rk = PV.clean({ r: [{ k: "product", top: 2 }], c: [], v: [{ m: "revenue" }, { m: "revenue", as: "rank" }, { m: "revenue", as: "rnk" }], f: [] }, K), Wr = PV.work(rk, src(D, rk)), rr = Wr.rows(), rc = Wr.cols()[0];
const r1 = PV.clean({ r: [{ k: "country", top: 1 }], c: [], v: [{ m: "revenue" }], f: [] }, K), W1 = PV.work(r1, src(D, r1)), q1 = W1.rows();
check(rr.length === 4 && Wr.keyOf(false, 1, rr[2].a) === "~" && q1.length === 3 && W1.keyOf(false, 1, q1[1].a) === "~" && W1.raw(0, q1[1], W1.cols()[0]) > W1.raw(0, q1[0], W1.cols()[0]) && J(rr.map((r) => Wr.shown(1, r, rc, [rc]).v)) === J([1, 2, null, null]) && J(rr.map((r) => Wr.shown(2, r, rc, [rc]).v)) === J([2, 1, null, null]) && Wr.lines(rr[2], rc).length === D.filter((r) => [Wr.keyOf(false, 1, rr[0].a), Wr.keyOf(false, 1, rr[1].a)].indexOf(r.product) < 0).length
  && J(Wr.rows({ sort: { c: "*", v: 0, dir: -1 } }).map((r) => r.a)) === J(rr.map((r) => r.a)) && J(Wr.rows({ sort: { name: 1, dir: -1 } }).slice(2).map((r) => r.a)) === J(rr.slice(2).map((r) => r.a)),
  "All others stands last whatever the order, also where it is the largest; it has no rank and none is ranked against it; the lines behind its figure are the lines it gathers");
const least = PV.clean({ r: [{ k: "country", min: 60000 }], c: [], v: [{ m: "revenue" }], f: [] }, K); W = PV.work(least, src(D, least)); rows = W.rows();
const byC = {}; D.forEach((r) => (byC[r.country] = (byC[r.country] || 0) + r.revenue));
check(J(rows.filter((r) => r.i === 1).map((r) => W.keyOf(false, 1, r.a))) === J(Object.entries(byC).filter((x) => x[1] >= 60000).sort((a, b) => b[1] - a[1]).map((x) => x[0]).concat(Object.values(byC).some((v) => v < 60000) ? ["~"] : [])) && W.raw(0, rows.slice(-1)[0], W.cols()[0]) === D.reduce((s, r) => s + r.revenue, 0),
  "those of at least so much, the rest together; the total is every line's still");
const four = PV.clean({ r: [{ k: "group", top: 1 }], c: [], v: [{ m: "revenue" }], f: [] }, K); W = PV.work(four, src(D, four));
check(W.rows().filter((r) => r.i === 1).length === 2 && W.rows().every((r) => r.i !== 1 || W.keyOf(false, 1, r.a) !== "~"), "one left over is shown as itself, never as All others of one");
const filt = PV.clean({ r: [{ k: "country", out: ["France", "Japan"] }], c: [{ k: "channel", out: ["Shop"] }], v: [{ m: "revenue" }, { m: "rows" }], f: [{ k: "group", out: ["Parts"] }, { k: "date", g: "q", out: ["2025-Q1", "2026-Q1"] }] }, K);
W = PV.work(filt, src(D, filt)); df = differ(D, filt, W);
check(df[0] === 0 && W.n === D.filter((r) => r.country !== "France" && r.country !== "Japan" && r.channel !== "Shop" && r.group !== "Parts" && !/-0[1-3]$/.test(r.date)).length && W.rows().length === 6 && W.cols().length === 3,
  "names left out, in the Filters box, on a row's and on a column's heading, on a quarter: the lines they let through, and the figures of those alone", J(df) + " " + W.n);
const days = PV.clean({ r: [{ k: "date", g: "y" }, { k: "date", g: "q" }, { k: "date", g: "m" }], c: [], v: [{ m: "revenue" }, { m: "rows" }], f: [] }, K); W = PV.work(days, src(D, days)); df = differ(D, days, W); rows = W.rows();
check(days.r.length === 3 && df[0] === 0 && J(rows.filter((r) => r.i === 1).map((r) => W.keyOf(false, 1, r.a))) === J(["2025", "2026"]) && J(rows.filter((r) => r.i === 2).slice(0, 4).map((r) => W.keyOf(false, 2, r.a))) === J(["2025-Q1", "2025-Q2", "2025-Q3", "2025-Q4"]) && rows.filter((r) => r.i === 3).length === 24,
  "one day field three times: by year, then quarter, then month, each in the order of time");
const steps = PV.clean({ r: [{ k: "units", w: 10 }], c: [], v: [{ m: "rows" }, { m: "revenue", ag: "avg" }], f: [] }, K); W = PV.work(steps, src(D, steps)); df = differ(D, steps, W);
check(steps.r[0].w === 10 && df[0] === 0 && J(W.rows().filter((r) => r.i === 1).map((r) => W.keyOf(false, 1, r.a))) === J(["0", "10", "20", "30", "40"]), "a figure used as a group: in steps of its own, in their order", J(W.rows().filter((r) => r.i === 1).map((r) => W.keyOf(false, 1, r.a))));
const bn = PV.bins(PV.column([0.5, 12, null, 25.25, -3]), 10); check(J(bn.keys) === J(["0", "10", "", "20", "-10"]) && J(Array.from(bn.at)) === J([0, 1, 2, 3, 4]) && PV.step(0, 44) === 10 && PV.step(0, 9000) === 2000 && PV.step(3, 3) === 0.5, "the steps of a figure: each named by where it begins, an empty cell a member of its own (the reviewer's F65: no line vanishes); a round step that gives eight groups at most");
const cnt = PV.clean({ r: [{ k: "region" }], c: [], v: [{ k: "customer" }, { k: "customer", ag: "diff" }], f: [] }, K); W = PV.work(cnt, src(D, cnt)); df = differ(D, cnt, W);
check(df[0] === 0 && W.raw(1, W.rows().slice(-1)[0], W.cols()[0]) === 60, "a grouping in Values is counted: its lines, or its different members (60 customers in all)");
const none = PV.clean({ r: [], c: [], v: [{ m: "revenue" }], f: [] }, K); W = PV.work(none, src(D, none));
check(W.rows().length === 1 && W.rows()[0].total && W.cols().length === 1 && W.raw(0, W.rows()[0], W.cols()[0]) === D.reduce((s, r) => s + r.revenue, 0), "a pivot needs no grouping across and none down: its one figure is the total");
const gone = [{ t: "a", u: null, x: 1 }, { t: "a", u: "p", x: 2 }, { t: null, u: "p", x: 4 }], gp = PV.clean({ r: [{ k: "t" }], c: [{ k: "u" }], v: [{ m: "x" }], f: [] }, { dim: (k) => k === "t" || k === "u", day: () => "", fig: (k) => k === "x", meas: (k) => k === "x" });
W = PV.work(gp, srcG(gone, gp)); check(W.n === 1 && W.raw(0, W.rows().slice(-1)[0], W.cols().slice(-1)[0]) === 2, "a line with no member under one of the fields is counted nowhere, the total included (the engine's rule)");

// ---- 6. the columns, the rows, the order, open and shut, a search, side by side
const two = PV.clean({ r: [{ k: "region" }, { k: "country" }, { k: "product" }], c: [{ k: "date", g: "y" }, { k: "channel" }], v: [{ m: "revenue" }, { m: "rows" }], f: [] }, K); W = PV.work(two, src(D, two)); cols = W.cols();
check(J(cols.map((c) => (c.grand ? "*" : c.sub ? "=" + W.keyOf(true, 1, c.b) : W.keyOf(true, 2, c.b)))) === J(["Online", "Partner", "Shop", "=2025", "Online", "Partner", "Shop", "=2026", "*"]),
  "two fields across: each member of the first, under it the second's and its total, then the total of all", J(cols.map((c) => (c.grand ? "*" : c.sub ? "=" : W.keyOf(true, 2, c.b)))));
check(cols.every((c) => J(W.col(W.colId(c))) === J(c.grand ? { j: 0, b: 0, grand: true } : { j: c.j, b: c.b })), "a column is found again by its id");
rows = W.rows(); const g1 = rows.filter((r) => r.i === 1), all = W.groups();
check(rows.length === 3 + 7 + 35 + 1 && all.length === 10 && g1.every((r) => r.open === true) && rows.filter((r) => r.i === 3).every((r) => r.open === null && r.d === 2), "it starts open: 3 regions, 7 countries, 35 products and the total; the last level cannot be opened");
const shut1 = W.rows({ open: { [W.rowId(g1[0])]: false } }), allShut = W.rows({ open: Object.fromEntries(all.map((g) => [g, false])) });
check(shut1.length === rows.length - 3 - 15 && allShut.length === 4 && allShut.slice(0, 3).every((r) => r.open === false), "a group shut hides what is under it; Shut all leaves the first level and the total");
const tw2 = PV.clean(Object.assign({}, two, { st: "shut" })), Ws = PV.work(tw2, src(D, tw2));
check(Ws.rows().length === 4 && Ws.rows({ open: { [Ws.rowId(Ws.rows()[0])]: true } }).length === 4 + 3, "a pivot that starts shut opens a group at a press");
const byQ = W.rows({ sort: { c: W.colId(cols[1]), v: 1, dir: 1 } }).filter((r) => r.i === 1).map((r) => W.raw(1, r, cols[1])), byN = W.rows({ sort: { name: 1, dir: 1 } }).filter((r) => r.i === 1).map((r) => W.label(false, 1, r.a)), byN2 = W.rows({ sort: { name: 1, dir: -1 } }).filter((r) => r.i === 1).map((r) => W.label(false, 1, r.a));
check(J(byQ) === J(byQ.slice().sort((a, b) => a - b)) && J(byN) === J(["Americas", "Asia", "Europe"]) && J(byN2) === J(["Europe", "Asia", "Americas"]), "a heading pressed orders the rows of every group by its figure, up or down, or by their names");
const hit = (needle) => (i, a) => W.label(false, i, a).toLowerCase().indexOf(needle) >= 0, found = W.rows({ hit: hit("spain") }), lamp = W.rows({ hit: hit("floor lamp"), open: Object.fromEntries(all.map((g) => [g, false])) });
check(J(found.filter((r) => !r.total).map((r) => W.label(false, r.i, r.a))) === J(["Europe", "Spain"].concat(found.filter((r) => r.i === 3).map((r) => W.label(false, 3, r.a)))) && found.filter((r) => r.i === 3).length === 5 && lamp.filter((r) => r.i === 3).length === 7 && lamp.filter((r) => r.i === 3).every((r) => W.label(false, 3, r.a) === "Floor lamp") && lamp.filter((r) => r.i === 2).length === 7,
  "a search keeps a row that says it with what stands over and under it, and opens the way to it");
const side = PV.clean(Object.assign({}, two, { lay: "side" })), Wd = PV.work(side, src(D, side)), sr = Wd.rows();
check(sr.length === 35 + 7 + 3 + 1 && sr[0].i === 3 && J(sr[0].lead.map((l) => l.i)) === J([1, 2]) && sr[1].lead.length === 0 && sr.filter((r) => r.sub).length === 10 && sr[5].sub && sr[5].i === 2 && Wd.rows({ open: { [Wd.rowId(sr[5])]: false } })[0].i === 2,
  "side by side: a row under an open group carries the groups it begins, a group's total stands under what it holds, a shut group is one row");
const hid = PV.clean(Object.assign({}, two, { tot: 0 })), Wh = PV.work(hid, src(D, hid));
check(!Wh.rows().some((r) => r.total) && !Wh.cols().some((c) => c.grand) && Wh.cols().filter((c) => c.sub).length === 2, "the totals hidden: no total row and no total column");
const nm = PV.clean({ r: [{ k: "product" }], c: [], v: [{ m: "revenue" }], f: [] }, K), Wn = PV.work(nm, Object.assign(src(D, nm), { byName: true }));
check(J(Wn.rows().filter((r) => r.i === 1).map((r) => Wn.label(false, 1, r.a))) === J(["Bulb", "Cable", "Desk lamp", "Floor lamp", "Shade"]), "a tile ordered by name orders its words by name");

// ---- 7. a measure that is not a line's own figure is asked of the engine, level by level
const marginOf = (l) => { const rv = l.reduce((s, r) => s + r.revenue, 0); return rv ? (rv - l.reduce((s, r) => s + r.cost, 0)) / rv * 100 : null; };
const asks = [];
const ask = (pv) => (vi, i, j, kr, kc, sig) => {      // the engine's part, played here: every level pair's cells by their members' names
  asks.push([vi, i, j, sig]); const rf = pv.r.slice(0, i), cf = pv.c.slice(0, j), by = new Map(), pathOf = (r, fs, kept) => { let p = ""; for (let d = 0; d < fs.length; d++) { let k = String(keyOf(fs[d])(r)); const s = kept[d] && kept[d].get(p); if (s && !s.has(k)) k = "~"; p += (d ? PV.SEP : "") + k; } return p; };
  inOut(D, pv).forEach((r) => { const k = pathOf(r, rf, kr) + (i && j ? PV.CUT : "") + pathOf(r, cf, kc); (by.get(k) || by.set(k, []).get(k)).push(r); });
  const v = {}; by.forEach((l, k) => (v[k] = marginOf(l))); return { v, total: marginOf(inOut(D, pv)) };
};
const mg = PV.clean({ r: [{ k: "region" }, { k: "product", top: 2 }], c: [{ k: "date", g: "y" }], v: [{ m: "margin" }, { m: "revenue" }], f: [{ k: "channel", out: ["Partner"] }] }, K);
W = PV.work(mg, src(D, mg, { asked: ["margin"], more: { ask: ask(mg) } })); rows = W.rows(); cols = W.cols();
const mLines = (row, col) => cellLines(D, mg, W, row, col), okM = rows.every((row) => cols.every((col) => { const w = W.what(row, col), rest = w.row.some((x) => x[1] === "~"); return rest || near(W.raw(0, row, col), marginOf(mLines(row, col))); }));
const restRow = rows.filter((r) => r.i === 2 && W.keyOf(false, 2, r.a) === "~" && W.what(r, cols[0]).row[0][1] === "Europe")[0], keptEu = rows.filter((r) => r.i === 2 && W.what(r, cols[0]).row[0][1] === "Europe" && W.keyOf(false, 2, r.a) !== "~").map((r) => W.keyOf(false, 2, r.a));
const restLines = inOut(D, mg).filter((r) => r.region === "Europe" && keptEu.indexOf(r.product) < 0);
check(okM && asks.length === 1 + 3 * 2 && near(W.raw(0, rows.slice(-1)[0], cols.slice(-1)[0]), marginOf(inOut(D, mg))) && keptEu.length === 2 && near(W.raw(0, restRow, cols.slice(-1)[0]), marginOf(restLines)) && near(W.raw(1, restRow, cols.slice(-1)[0]), restLines.reduce((s, r) => s + r.revenue, 0)),
  "a margin is asked once a level pair and once for the order of the largest; every total is its own answer, All others included, beside a figure of the lines' own", asks.length + " asks");
const home = PV.clean({ r: [{ k: "region" }], c: [], v: [{ m: "margin" }], f: [] }, K);
W = PV.work(home, src(D, home, { asked: ["margin"], more: { ask: (vi, i) => (i ? { v: { Europe: 1, Nowhere: 7 }, total: 9 } : { v: {}, total: 9 }) } }));
check(W.rows().some((r) => r.i === 1 && W.keyOf(false, 1, r.a) === "Nowhere" && W.raw(0, r, W.cols()[0]) === 7 && W.what(r, W.cols()[0]).n === null) && W.raw(0, W.rows().slice(-1)[0], W.cols()[0]) === 9, "an answer under a member no line of the pivot holds stands as a row of its own");

// ---- 8. what is kept, and a pivot kept before
check(PV.clean(null) === null && PV.clean("x") === null && J(PV.clean({})) === J({ r: [], c: [], v: [], f: [] }), "what is no pivot is none; an empty one has its four boxes");
const wild = PV.clean({ r: [{ k: "region", g: "q", w: 5, top: 3.5, min: "x", out: ["a", "a", 7] }, { k: "<b>" }, { k: "region" }, { k: "date", g: "zz" }, { k: "date", g: "w" }, { k: "units", w: -1 }, { k: "ghost" }, null, "x"], c: [{ k: "region" }, { k: "channel", top: 12 }, { k: "group" }, { k: "product" }],
  v: [{ m: "revenue", ag: "avg", as: "row" }, { m: "revenue", ag: "avg", as: "row" }, { m: "revenue", ag: "nope", as: "nope" }, { m: "ghost" }, { k: "country", ag: "sum" }, { k: "units" }, { m: "revenue", op: "pct", mb: "cost", uname: " Margin  of <i>sorts</i> ", unit: "%", ag: "avg" }, { m: "rows", ag: "avg" }],
  f: [{ k: "country", top: 3, min: 2, out: ["x"] }], lay: "wide", tot: 0, xv: "tot", st: "shut", evil: "<script>" }, K);
check(J(wild) === J({ r: [{ k: "region", out: ["a", "7"] }, { k: "date" }, { k: "units" }], c: [{ k: "channel", top: 12 }, { k: "group" }], v: [{ m: "revenue", ag: "avg", as: "row" }, { m: "revenue" }, { k: "country" }, { m: "revenue", op: "pct", mb: "cost", uname: "Margin of i sorts /i", unit: "%" }, { m: "rows" }], f: [{ k: "country", out: ["x"] }], tot: 0, xv: "tot", st: "shut" }),
  "what is kept is values, cleaned: known keys alone, a field once a box, down the side or across, two columns at most, a way to work out only for a line's own figure, no markup", J(wild));
check(J(PV.clean(wild, K)) === J(wild) && J(PV.clean(JSON.parse(J(wild)))) === J(wild), "cleaned twice is the same, with and without the data's word");
const long = PV.clean({ r: "abcdefghij".split("").map((k) => ({ k })), c: [], v: "abcdefghijkl".split("").map((m) => ({ m })), f: "abcdefghijkl".split("").map((k) => ({ k, out: Array.from({ length: 700 }, (_, i) => "n" + i) })) });
check(long.r.length === 6 && long.v.length === 8 && long.f.length === 8 && long.f[0].out.length === 500 && J(PV.LIM) === J({ r: 6, c: 2, v: 8, f: 8, out: 500, op: 200 }), "six rows, two columns, eight values, eight filters, five hundred names left out, two hundred groups kept open one by one at most");
const old = { form: "pivot", m: "revenue", dims: ["region", "country"], split: "channel", more: [{ m: "units", as: "line", axis: "r" }, { m: "cost" }], pas: "row", cf: "bars", top: 5, n: 12 }, was = PV.read(old);
check(J(was) === J({ r: [{ k: "region" }, { k: "country" }], c: [{ k: "channel", top: 12 }], v: [{ m: "revenue", as: "row" }, { m: "units" }, { m: "cost" }], f: [], cut: 5, xv: "tot", st: "shut" }), "a pivot kept before: its groupings down, its split across, its measure as it was shown, its further measures beside the total alone, its groups shut, its largest only as the largest combinations", J(was));
check(J(PV.read({ form: "pivot", m: "revenue", by: "region", by2: "channel" })) === J({ r: [{ k: "region" }], c: [{ k: "channel", top: 12 }], v: [{ m: "revenue" }], f: [], st: "shut" }) && J(PV.read({ m: "revenue", op: "pct", mb: "cost", uname: "Cost share", unit: "%", dims: ["region"] }).v) === J([{ m: "revenue", op: "pct", mb: "cost", uname: "Cost share", unit: "%" }]) && J(PV.read(null)) === J({ r: [], c: [], v: [], f: [], st: "shut" }),
  "an older description still (by, by2), a measure of one's own, and nothing at all are read too");
const sl = PV.slots(was, K); check(J(sl) === J({ m: "revenue", op: "", mb: "", per: "", uname: "", unit: "", dims: ["region", "country"], split: "channel", more: [{ m: "units" }, { m: "cost" }], pas: "row", top: 5 }), "the engine's own slots are written from it: read and written back, a pivot kept before names what it named", J(sl));
const sl2 = PV.slots(PV.clean({ r: [{ k: "date", g: "y" }, { k: "date", g: "q" }, { k: "units", w: 10 }], c: [{ k: "date", g: "m" }, { k: "channel" }], v: [{ k: "customer" }, { m: "cost", ag: "avg", as: "rank" }, { m: "cost" }, { m: "revenue" }], f: [] }, K), K);
check(J(sl2) === J({ m: "cost", op: "", mb: "", per: "", uname: "", unit: "", dims: ["date"], split: "channel", more: [{ m: "revenue" }], pas: "", top: 0, ag: { cost: "avg" } }), "a field twice is named once, a figure used as a group is no grouping, the first measure leads", J(sl2));
// the old pivot's look: its further measures beside the total alone is a value the drawer reads; its figures are the new working out's
const oldW = PV.work(was, src(D, was)); df = differ(D, was, oldW);
const rc5 = {}; D.forEach((r) => (rc5[r.region + "|" + r.country] = (rc5[r.region + "|" + r.country] || 0) + r.revenue)); const reg5 = new Set(Object.entries(rc5).sort((x, y) => y[1] - x[1]).slice(0, 5).map((x) => x[0].split("|")[0])).size;
check(df[0] === 0 && oldW.rows().length === reg5 + 1 && oldW.cols().length === 4, "a pivot kept before is worked out as any other, and opens with its groups shut: the groups that hold one of its largest combinations", J([df, oldW.rows().length, reg5, oldW.cols().length]));
// a pivot kept before with "the largest only" and several groupings showed the largest COMBINATIONS of all its rows, the groups that
// hold one with their whole figure, and nothing of the rest but in the totals: it opens so, until a row field is given its own largest
const oc = PV.read({ form: "pivot", m: "revenue", dims: ["country", "product"], top: 6 }), Wc = PV.work(oc, src(D, oc)), cg = Wc.cols()[0], cAll = Wc.rows({ open: Object.fromEntries(Wc.groups().map((g) => [g, true])) });
const combo = {}, land = {}; D.forEach((r) => { combo[r.country + "|" + r.product] = (combo[r.country + "|" + r.product] || 0) + r.revenue; land[r.country] = (land[r.country] || 0) + r.revenue; });
const big6 = Object.entries(combo).sort((x, y) => y[1] - x[1]).slice(0, 6), cLeaf = cAll.filter((r) => r.i === 2).map((r) => [Wc.what(r, cg).row.map((x) => x[1]).join("|"), Wc.raw(0, r, cg)]), cGrp = cAll.filter((r) => r.i === 1).map((r) => [Wc.what(r, cg).row[0][1], Wc.raw(0, r, cg)]);
const byName = (l) => J(l.slice().sort((x, y) => (x[0] < y[0] ? -1 : 1))), lands6 = [...new Set(big6.map((x) => x[0].split("|")[0]))];
check(oc.cut === 6 && !oc.r[0].top && byName(cLeaf) === byName(big6) && byName(cGrp) === byName(lands6.map((n) => [n, land[n]])) && lands6.length < Object.keys(land).length && !cAll.some((r) => r.i && Wc.keyOf(false, r.i, r.a) === "~") && Wc.raw(0, cAll[cAll.length - 1], cg) === D.reduce((t, r) => t + r.revenue, 0) && Wc.folded(false, 1) && Wc.was(false, 1) === Object.keys(combo).length && Wc.rows().length === lands6.length + 1,
  "a pivot kept before with the largest only and two groupings: the six largest combinations of " + Object.keys(combo).length + ", the " + lands6.length + " groups that hold one with their whole figure, the others not shown, every total the whole", byName(cLeaf) + " / " + byName(big6));
const tk = { m: "cost", dims: ["country", "product"] }, own2 = PV.clean({ r: [{ k: "country", top: 4 }, { k: "product", top: 2 }], c: [], v: [{ m: "revenue" }], f: [] }, K);
check(PV.slots(oc, K).top === 6 && PV.merge(oc, Object.assign({ top: 6 }, tk)).cut === 6 && PV.merge(oc, Object.assign({ top: 3 }, tk)).cut === 3 && PV.merge(oc, tk).cut === undefined && PV.clean(Object.assign({}, oc, { r: [oc.r[0], { k: "product", top: 3 }] }), K).cut === undefined
  && J(PV.merge(own2, Object.assign({ top: 4 }, tk)).r) === J(own2.r) && PV.merge(own2, Object.assign({ top: 4 }, tk)).cut === undefined && J(PV.read({ m: "revenue", dims: ["country"], top: 6 }).r) === J([{ k: "country", top: 6 }]) && PV.clean({ r: [{ k: "country" }], c: [], v: [], f: [], cut: 6 }, K).cut === undefined,
  "the largest combinations are kept while another slot changes, follow the slot where it is changed, and leave when a row field is given its own largest; every field's own largest is kept through a changed slot; one grouping alone keeps its own");

const mrg = PV.merge(PV.clean({ r: [{ k: "region", out: ["Asia"] }, { k: "date", g: "q" }], c: [{ k: "channel", top: 12, out: ["Shop"] }], v: [{ m: "revenue", ag: "avg", as: "tot" }, { m: "units", as: "rank" }], f: [{ k: "group", out: ["Parts"] }], lay: "side", tot: 0 }), { m: "revenue", dims: ["date", "country", "region"], split: "channel", more: [{ m: "units" }, { m: "cost" }], pas: "row" });
check(J(mrg) === J({ r: [{ k: "date", g: "q" }, { k: "country" }, { k: "region", out: ["Asia"] }], c: [{ k: "channel", top: 12, out: ["Shop"] }], v: [{ m: "revenue", ag: "avg", as: "row" }, { m: "units", as: "rank" }, { m: "cost" }], f: [{ k: "group", out: ["Parts"] }], lay: "side", tot: 0 }),
  "slots changed by their own keys: the pivot is read again from them, and a field's days, its names left out, a value's way and the Filters box are kept", J(mrg));
const lns = PV.work(place, src(D, place)), lr = find(lns, lns.rows(), "Europe", "France"), ll = lns.lines(lr, lns.cols()[0]);
check(ll.length === 32 && ll.every((j) => D[j].country === "France" && /^2026-0[1-3]$/.test(D[j].date)) && ll.reduce((t, j) => t + D[j].revenue, 0) === 45100 && lns.lines(lns.rows().slice(-1)[0], lns.cols().slice(-1)[0]).length === 488, "the lines behind a figure: France in the first quarter of 2026 is 32 orders, their revenue the mock's 45,100");
const g0 = PV.group([[1, "a"], [1, null], [2, "a"], null], 1); check(J(g0.keys) === J(["a"]) && J(Array.from(g0.at)) === J([0, -1, 0, -1]), "a list's column as groups, an empty cell in none");
const blank = [{ t: "", u: "x", x: 1 }, { t: "", u: "y", x: 2 }, { t: "b", u: "x", x: 4 }], bp = PV.clean({ r: [{ k: "t" }, { k: "u" }], c: [], v: [{ m: "x" }], f: [] }), Wb = PV.work(bp, srcG(blank, bp));
check(Wb.rows().length === 6 && J(Wb.rows().filter((r) => r.i === 2).map((r) => Wb.rowId(r))) === J(["2:b" + PV.SEP + "x", "2:" + PV.SEP + "y", "2:" + PV.SEP + "x"]), "a member with no name still holds what is under it apart");

// ---- 9. in words, and the ready pivots
const LAB = { region: "Region", country: "Country", date: "Order date", revenue: "Revenue", units: "Units", customer: "Customer" }, N = { field: (e) => PV.fieldName(e, LAB[e.k]), value: (x) => PV.valueName(x, LAB[x.m || x.k]), only: (e) => ((e.out || []).length ? "2026" : "") };
const said = PV.says(place, N);
check(said.map((p) => p[0]).join("") === "Shows Revenue for each Region, then Country, across Order date, quarter, only 2026." && J(said.filter((p) => p[1]).map((p) => p[0])) === J(["Revenue", "Region", "Country", "Order date, quarter", "2026"]), "the sentence: what it shows, for each row, across each column, only what is kept; the names apart", said.map((p) => p[0]).join(""));
check(PV.says(PV.clean({}), N).map((p) => p[0]).join("") === "Nothing to work out yet." && PV.says(none, N).map((p) => p[0]).join("") === "Shows Revenue.", "with nothing in Values it says so; one figure alone is one short sentence");
check(PV.valueName({ m: "revenue" }, "Revenue") === "Revenue" && PV.valueName({ m: "revenue", ag: "avg" }, "Revenue") === "Average revenue" && PV.valueName({ m: "revenue", ag: "med", as: "row" }, "Revenue") === "Middle revenue, share of row" && PV.valueName({ k: "customer", ag: "diff" }, "Customer") === "Different customer" && PV.valueName({ k: "customer" }, "Customer") === "Count of customer" && PV.valueName({ m: "x", uname: "Margin" }, "X") === "Margin" && PV.fieldName({ k: "units", w: 10 }, "Units") === "Units, in steps of 10" && PV.fieldName({ k: "month", g: "m" }, "Month") === "Month" && PV.fieldName({ k: "month", g: "y" }, "Month") === "Month, year",
  "a value's and a field's name say how it is worked out and shown");
const cols9 = [{ k: "region", label: "Region", kind: "word", n: 3 }, { k: "country", label: "Country", kind: "word", n: 7 }, { k: "product", label: "Product", kind: "word", n: 5 }, { k: "channel", label: "Channel", kind: "word", n: 3 }, { k: "id", label: "Order", kind: "word", n: 900 }, { k: "date", label: "Order date", kind: "day", years: 2 }, { k: "revenue", label: "Revenue", kind: "fig" }];
const rd = PV.ready(cols9);
check(J(rd.map((r) => r.id)) === J(["place", "time", "best", "two"]) && J(rd[0].pv) === J({ r: [{ k: "region" }, { k: "country" }], c: [{ k: "date", g: "q" }], v: [{ m: "revenue" }], f: [] }) && J(rd[1].pv.r) === J([{ k: "date", g: "y" }, { k: "date", g: "q" }]) && J(rd[2].pv) === J({ r: [{ k: "country" }], c: [], v: [{ m: "revenue" }, { m: "revenue", as: "tot" }, { m: "revenue", as: "rank" }], f: [] }) && J(rd[3].pv.c) === J([{ k: "date", g: "y" }]) && J(rd[3].pv.v) === J([{ m: "revenue" }, { m: "revenue", as: "pdf" }]),
  "the ready pivots from the columns' own kinds: by place (the broader place first), over time, the best (never a column of every line another value), year on year", J(rd.map((r) => r.pv)));
const noDay = PV.ready(cols9.filter((c) => c.kind !== "day")), counted = PV.ready(cols9.filter((c) => c.kind !== "fig").concat([{ k: "rows", label: "Rows", kind: "own" }]));
check(J(noDay.map((r) => r.id)) === J(["place", "best", "cross"]) && J(noDay[2].pv) === J({ r: [{ k: "country" }], c: [{ k: "channel" }], v: [{ m: "revenue" }], f: [] }) && counted.length === 4 && counted.every((r) => r.pv.v[0].m === "rows"),
  "where fewer than three fit, two of the groupings with the smaller across (never a place across its own places); a source with no figure is offered its count of rows", J([noDay.map((r) => r.pv), counted.map((r) => r.pv.v)]));
check(J(PV.ready(cols9.map((c) => (c.kind === "day" ? Object.assign({}, c, { years: 1 }) : c))).map((r) => r.id)) === J(["place", "time", "best"]) && PV.ready(cols9.filter((c) => c.kind !== "fig")).length === 0 && J(PV.ready([cols9[2], cols9[6]]).map((r) => r.id)) === J(["best"]),
  "only those that fit: no day, no pivot over time; one year, none year on year; no figure, none at all");
rd.forEach((r) => { const w = PV.work(r.pv, src(D, r.pv)); if (differ(D, r.pv, w)[0]) check(false, "a ready pivot's figures: " + r.id); });

// ---- 10. volume: 250,000 lines, three rows, two columns, three values, in one working out
const BIG = 250000, rb = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const big = { a: new Int32Array(BIG), b: new Int32Array(BIG), c: new Int32Array(BIG), y: new Int32Array(BIG), ch: new Int32Array(BIG), amt: new Array(BIG), qty: new Array(BIG) };
for (let i = 0; i < BIG; i++) { big.a[i] = Math.floor(rb() * 6); big.b[i] = Math.floor(rb() * 40); big.c[i] = Math.floor(rb() * 300); big.y[i] = Math.floor(rb() * 3); big.ch[i] = Math.floor(rb() * 4); big.amt[i] = Math.round(rb() * 100000) / 100; big.qty[i] = 1 + Math.floor(rb() * 50); }
const names = (n, p) => Array.from({ length: n }, (_, i) => p + i), gcol = (at, n, p) => ({ at, keys: names(n, p), kind: "word" });
const bpv = PV.clean({ r: [{ k: "a" }, { k: "b" }, { k: "c" }], c: [{ k: "y" }, { k: "ch" }], v: [{ m: "amt" }, { m: "qty", ag: "avg" }, { m: "amt", as: "row" }], f: [] });
const bsrc = () => ({ ln: Int32Array.from({ length: BIG }, (_, i) => i), fields: [gcol(big.a, 6, "a"), gcol(big.b, 40, "b"), gcol(big.c, 300, "c"), gcol(big.y, 3, "y"), gcol(big.ch, 4, "ch")], vals: [Object.assign(PV.column(big.amt), { own: "sum" }), Object.assign(PV.column(big.qty), { own: "sum" }), Object.assign(PV.column(big.amt), { own: "sum" })] });
const s0 = bsrc(), t0 = process.hrtime.bigint(), WB = PV.work(bpv, s0), t1 = process.hrtime.bigint(), brows = WB.rows(), bcols = WB.cols(), t2 = process.hrtime.bigint(), ms = (a, b) => Number(b - a) / 1e6;
let bsum = 0; for (let i = 0; i < BIG; i++) bsum += Math.round(big.amt[i] * 100);
check(WB.raw(0, brows[brows.length - 1], bcols[bcols.length - 1]) === bsum / 100 && brows.length > 60000 && bcols.length === 16, "250,000 lines, three rows, two columns, three values: " + brows.length + " rows, the total exact");
check(ms(t0, t1) < 2500 && ms(t1, t2) < 1500, "worked out once (" + Math.round(ms(t0, t1)) + " ms here; the half second is held on a laptop by tools/perf), then the rows in order without a line walked (" + Math.round(ms(t1, t2)) + " ms)");

// ---- a part moved (step PT1b): one rule for a drag, a press and the keys: where it may stand, what it becomes there, and each limit in words
const FD = (k) => ({ field: { k, kind: KIND[k] === "day" ? "day" : KIND[k] === "fig" ? "fig" : KIND[k] === "word" ? "word" : "own" } }), DAYS = ["y", "q", "m"];
let mv = PV.clean({ r: [{ k: "region" }], c: [], v: [{ m: "revenue" }], f: [] }, K), st;
st = PV.move(mv, FD("country"), "r", 0, K, DAYS); const a1 = J(st.pv.r) + st.ix; st = PV.move(st.pv, { box: "r", ix: 0 }, "c", null, K, DAYS); const a2 = J([st.pv.r, st.pv.c]) + st.ix;
st = PV.move(st.pv, FD("date"), "c", null, K, DAYS); const a3 = J(st.pv.c); const full = st.pv;
check(a1 === '[{"k":"country"},{"k":"region"}]0' && a2 === '[[{"k":"region"}],[{"k":"country"}]]0' && a3 === '[{"k":"country"},{"k":"date","g":"y"}]', "a field of the source is added where it is dropped, a part goes from box to box, a date comes by year", J([a1, a2, a3]));
check(PV.why(full, FD("units"), "c", K, DAYS) === "Columns holds two fields at most." && PV.why(full, FD("date"), "v", K, DAYS) === "A date groups the rows or the columns: it is not worked out as a value." && PV.why(full, { field: { k: "margin", kind: "own" } }, "r", K, DAYS) === "This measure is worked out from the rows: it cannot group them."
  && PV.why(full, FD("country"), "r", K, DAYS) === "It already stands in Rows or Columns." && PV.why(full, { box: "r", ix: 9 }, "c", K, DAYS) === "It is no longer there." && PV.why(full, { box: "c", ix: 0 }, "c", K, DAYS) === "" && PV.move(full, FD("units"), "c", null, K, DAYS).pv === undefined,
  "what cannot stand in a box is refused in words: a box that is full, a date as a value, a worked-out measure as a group, a field twice, a part that has gone; a refusal changes nothing");
st = PV.move(full, FD("revenue"), "v", null, K, DAYS); const v2 = J(st.pv.v); st = PV.move(st.pv, FD("country"), "v", 0, K, DAYS); const v3 = J(st.pv.v) + st.ix; st = PV.move(st.pv, { box: "v", ix: 2 }, "r", null, K, DAYS); const v4 = J([st.pv.r, st.pv.v]);
check(v2 === '[{"m":"revenue"},{"m":"revenue","as":"tot"}]' && v3 === '[{"k":"country"},{"m":"revenue"},{"m":"revenue","as":"tot"}]0' && v4 === '[[{"k":"region"},{"k":"revenue"}],[{"k":"country"},{"m":"revenue"}]]',
  "a figure a second time comes shown another way; a grouping in Values is counted; a figure moved to Rows groups them in steps", J([v2, v3, v4]));
st = PV.move(st.pv, FD("date"), "r", null, K, DAYS); const dq = J(st.pv.r.map((e) => e.g || "")); st = PV.move(st.pv, { box: "r", ix: 0 }, "r", 2, K, DAYS); const ord = st.pv.r.map((e) => e.k).join() + st.ix; const tkn = PV.out(st.pv, "r", 0);
const kf = PV.move(PV.clean({ r: [{ k: "region", top: 3, min: 5, out: ["Asia"] }], c: [], v: [{ m: "revenue" }], f: [] }, K), { box: "r", ix: 0 }, "f", null, K, DAYS).pv, lim = PV.clean({ r: ["region", "country", "group", "product", "channel", "customer"].map((k) => ({ k })), c: [], v: [{ m: "revenue" }], f: [] }, K);
check(dq === '["","","q"]' && ord === "revenue,date,region2" && tkn.r.map((e) => e.k).join() === "date,region" && J(kf.f) === '[{"k":"region","out":["Asia"]}]' && !kf.r.length && PV.why(lim, FD("units"), "r", K, DAYS) === "Rows holds six fields at most." && PV.why(lim, { box: "r", ix: 0 }, "r", K, DAYS) === "",
  "a date a second time takes the next group that is free; a part moved in its own box; one taken out; a part moved to Filters keeps the names it leaves out and loses its largest only; Rows holds six", J([dq, ord, tkn.r, kf, PV.why(lim, FD("units"), "r", K, DAYS)]));

// a figure in steps (point V9): whole figures in whole steps say so, so a step is named by its first and its last (0 to 9, 10 to 19)
{ const cw = PV.column([3, 7, 12, 19, null]), b1 = PV.bins(cw, 5), b2 = PV.bins(cw, 2.5), b3 = PV.bins(PV.column([3, 7.5, 12]), 5);
  check(b1.whole === true && J(b1.keys) === J(["0", "5", "10", "15", ""]) && J(Array.from(b1.at)) === J([0, 1, 2, 3, 4]) && b2.whole === false && b3.whole === false, "a figure's steps: every line in one of them, an empty cell in a member of its own; whole figures in whole steps are told from the others", J([b1.keys, b1.whole, b2.whole, b3.whole])); }
{ // F74: a day kept as its number (as a row holds it), every one of three centuries, and one with an hour
  let off = ""; for (let n = 61; n < 110000 && !off; n++) { const w = new Date((n - 25569) * 864e5).toISOString().slice(0, 10); if (PE.day(n) !== w) off = J([n, PE.day(n), w]); }
  check(!off && PE.day(46112.5) === "2026-03-31" && PE.key(PE.day(46023), "w") === "2026-W01" && PE.key(PE.day(46022), "w") === "2026-W01" && PE.key(PE.day(46019), "w") === "2025-W52", "F74: a day's number says its day, and its week by the calendar", off || J([PE.day(46112.5), PE.day(46023), PE.key(PE.day(46023), "w"), PE.key(PE.day(46022), "w"), PE.key(PE.day(46019), "w")]));
}
// ---- what a hand found on files with empty cells and figures below nought (the reviewer's F65, F66, F71, F73)
{ // a figure with empty cells grouped in steps: the empty ones are a member of their own (the engine names it Not given), never lines that vanish
  const be = PV.bins(PV.column([3, null, 12, null]), 5);
  check(J(be.keys) === J(["0", "", "10"]) && J(Array.from(be.at)) === J([0, 1, 2, 1]), "F65: a figure's empty cells stand as one member of their own among its steps: no line is left out, so the total is the whole", J([be.keys, Array.from(be.at)]));
  // a grouping counted: the lines that say something, the empty member (the engine hands which, `none`) left out; the different ones without it
  const L5 = [["a", "x"], ["a", ""], ["a", "y"], ["b", ""], ["b", "x"], ["b", "x"]].map(([t, u]) => ({ t, u })), KU = { dim: () => true, day: () => "", fig: () => false, meas: () => false };
  const p5 = PV.clean({ r: [{ k: "t" }], c: [], v: [{ k: "u" }, { k: "u", ag: "diff" }], f: [] }, KU), gu = group(L5, (r) => r.u), s5 = { ln: Int32Array.from(L5.map((_, i) => i)), fields: [Object.assign(group(L5, (r) => r.t), { kind: "word" })], vals: [{ g: gu, none: gu.keys.indexOf("") }, { g: gu, none: gu.keys.indexOf("") }] };
  const w5 = PV.work(p5, s5), r5 = w5.rows(), g5 = w5.cols()[0], f5 = r5.map((r) => [w5.raw(0, r, g5), w5.raw(1, r, g5)]);
  check(J(f5) === J([[2, 2], [2, 1], [4, 2]]), "F66: a grouping counted says the lines that name one, never the empty ones; its different ones do not count the empty member as one", J(f5));
  // shown another way: a change in percent from nought or below is no figure (a dash, with its reason); a running figure stays where a period holds no line
  const L6 = [["a", 1, -495], ["a", 2, 1637], ["b", 1, 10], ["b", 3, 5]].map(([t, y, x]) => ({ t, y, x })), K6 = { dim: (k) => k !== "x", day: () => "", fig: (k) => k === "x", meas: (k) => k === "x" };
  const p6 = PV.clean({ r: [{ k: "t" }], c: [{ k: "y" }], v: [{ m: "x", as: "pdf" }, { m: "x", as: "run" }, { m: "x" }], f: [] }, K6), s6 = { byName: true, ln: Int32Array.from(L6.map((_, i) => i)), fields: [Object.assign(group(L6, (r) => r.t), { kind: "word" }), Object.assign(group(L6, (r) => String(r.y)), { kind: "word" })], vals: [0, 1, 2].map(() => Object.assign(PV.column(L6.map((r) => r.x)), { own: "sum" })) };
  const w6 = PV.work(p6, s6), c6 = w6.cols(), r6 = w6.rows({ sort: { name: 1, dir: 1 } }), ra = r6[0], rb = r6[1], cy = (y) => c6.filter((c) => !c.grand && w6.label(true, c.j, c.b) === String(y))[0];
  const pd = w6.shown(0, ra, cy(2), c6), rn = [1, 2, 3].map((y) => w6.shown(1, rb, cy(y), c6).v);
  check(pd.v === null && pd.dash === true && J(rn) === J([10, 10, 15]), "F71: a change in percent from a figure below nought is a dash, never a percent; a running figure stays as it was through a period with no lines", J([pd, rn]));
  // an order by a figure: what has none stands last, whichever way it runs
  const up = w6.rows({ sort: { c: w6.colId(cy(3)), v: 2, dir: 1 } }).filter((r) => !r.total).map((r) => w6.label(false, r.i, r.a)), dn = w6.rows({ sort: { c: w6.colId(cy(3)), v: 2, dir: -1 } }).filter((r) => !r.total).map((r) => w6.label(false, r.i, r.a));
  check(J(up) === J(["b", "a"]) && J(dn) === J(["b", "a"]), "F73: ordered by a column, a row with no figure there stands last, the smallest first or the largest", J([up, dn]));
}

// ---- the look of a pivot (step PT1b, points V10, V12, V14): sub-totals hidden apart from the totals of all, "All others" left out of
// view, the groups kept open one by one. A look changes no figure and is no reason to work anything out again
{
  const base = { r: [{ k: "region" }, { k: "country", top: 1 }, { k: "product" }], c: [{ k: "date", g: "y" }, { k: "channel", top: 1 }], v: [{ m: "revenue" }], f: [] };
  const a = PV.clean(base, K), w = PV.work(a, src(D, a)), rows0 = w.rows(), euId = w.rowId(find(w, rows0, "Europe")), grand0 = w.cols().slice(-1)[0];
  const lk = PV.clean(Object.assign({}, base, { st: "shut", sub: 0, op: [euId, euId, "x", 7, "9:" + "y".repeat(500)], r: [{ k: "region" }, { k: "country", top: 1, rest: 0 }, { k: "product" }], c: [{ k: "date", g: "y" }, { k: "channel", top: 1, rest: 0 }] }), K);
  const thin = PV.clean({ r: [{ k: "region", rest: 0 }], c: [], v: a.v, f: [{ k: "country", top: 2, rest: 0 }], sub: 0, op: [euId] }, K);
  check(lk.sub === 0 && J(lk.op) === J([euId]) && lk.r[1].rest === 0 && lk.c[1].rest === 0 && thin.sub == null && thin.op == null && thin.r[0].rest == null && thin.f[0].rest == null,
    "what is kept of a look is cleaned: sub-totals hidden only where there are any, a group's id once and short, All others left out only beside the largest or at least", J([lk.sub, lk.op, lk.r, thin]));
  check(J(PV.core(a)) === J(PV.core(lk)) && J(PV.core(a)) !== J(PV.core(PV.clean(Object.assign({}, base, { f: [{ k: "region", out: ["Asia"] }] }), K))), "a pivot's working out is named by its fields, values and filters, never by its look", "");
  const euTot = w.raw(0, find(w, rows0, "Europe"), grand0), all0 = w.raw(0, rows0.slice(-1)[0], grand0);
  w.look(lk); const rows = w.rows(), cols = w.cols(), names = rows.map((r) => (r.total ? "Total" : w.label(false, r.i, r.a))), eu = find(w, rows, "Europe");
  const kids = rows.filter((r) => r.i === 2), kidSum = kids.reduce((s, r) => s + w.raw(0, r, cols.slice(-1)[0]), 0);
  check(rows.filter((r) => r.i === 1).every((r) => r.open === (r === eu)) && kids.length === 1 && !names.includes("All others") && eu.bare === true && kids.every((r) => r.open === false && !r.bare) && !rows.some((r) => r.i === 3),
    "kept open one by one: the pivot starts shut and the one group kept the other way stands open, with its largest and no row All others; with sub-totals hidden an open group says its name alone", J(names));
  check(near(w.raw(0, eu, cols.slice(-1)[0]), euTot) && near(w.raw(0, rows.slice(-1)[0], cols.slice(-1)[0]), all0) && kidSum < euTot - 1, "All others left out of view stay in every total: the group and the total of all say the whole", J([kidSum, euTot, all0]));
  check(!cols.some((c) => c.sub) && cols.every((c) => c.grand || w.label(true, c.j, c.b) !== "All others") && cols.slice(-1)[0].grand && w.look(a).cols().some((c) => c.sub) && w.look(a).cols().some((c) => !c.grand && w.label(true, c.j, c.b) === "All others") && !!w.look(lk), "across: no sub-total's column, no column All others, the total of all stays", J(cols));
  check(w.rows({ open: { [euId]: false } }).every((r) => r.i <= 1) && J(w.look(a).rows()) === J(rows0) && J(PV.work(lk, src(D, lk)).rows()) === J(rows), "a visit's own word wins over what is kept; the look given back gives the rows back; worked out afresh it says the same", "");
  const side = PV.clean(Object.assign({}, lk, { lay: "side" }), K), rs = w.look(side).rows(); w.look(a);
  check(!rs.some((r) => r.sub) && rs.filter((r) => r.lead && r.lead.length).length === 1, "side by side with sub-totals hidden: an open group has no row of its own, its name leads its first row", J(rs.slice(0, 5)));
  const was9 = PV.clean({ r: [{ k: "region" }], c: [{ k: "channel" }], v: [{ m: "revenue", ag: "avg", as: "par" }, { m: "units" }], f: [] }, K), sl9 = Object.assign({ form: "pivot" }, PV.slots(was9), { m: "cost" }), got9 = PV.merge(was9, sl9), off9 = PV.merge(PV.clean(Object.assign({}, was9, { v: [{ m: "revenue", as: "col" }] }), K), Object.assign({ form: "pivot" }, PV.slots(PV.clean(Object.assign({}, was9, { v: [{ m: "revenue", as: "col" }] }), K)), { pas: "" }));
  check(J(got9.v[0]) === J({ m: "cost", ag: "avg", as: "par" }) && J(got9.v[1]) === J({ m: "units" }) && off9.v[0].as === undefined, "F69: another measure chosen by the head's own key leaves the same pivot with the other figure, worked out and shown as it was; a showing taken off by its own key stays off", J([got9.v, off9.v]));
  { // F269: Units in place of Sales: only the value changed changes, a share of the same measure, a counted grouping and a further measure stay
    const w8 = PV.clean({ r: [{ k: "region" }], c: [], v: [{ m: "revenue" }, { m: "revenue", as: "tot" }, { k: "product", ag: "diff" }, { m: "cost" }], f: [] }, K), s8 = PV.slots(w8), to = (o) => J(PV.merge(w8, Object.assign({ form: "pivot" }, s8, o)).v);
    check(to({ m: "units" }) === J([{ m: "units" }, { m: "revenue", as: "tot" }, { k: "product", ag: "diff" }, { m: "cost" }]) && to({}) === J(w8.v) && to({ more: [{ m: "units" }] }) === J([{ m: "revenue" }, { m: "revenue", as: "tot" }, { k: "product", ag: "diff" }, { m: "units" }]) &&
      to({ more: [] }) === J(w8.v.slice(0, 3)) && to({ more: [{ m: "cost" }, { m: "units" }] }) === J(w8.v.concat([{ m: "units" }])) && to({ pas: "row" }) === J([{ m: "revenue", as: "row" }].concat(w8.v.slice(1))), "F269: another measure in place of the first, a further one changed, taken off or added: only that value changes", J([to({ m: "units" }), to({ more: [{ m: "units" }] }), to({ more: [] })]));
  }
  const sy = PV.says(PV.clean({ r: [{ k: "region" }, { k: "product", top: 3 }, { k: "country", min: 1000 }], c: [], v: [{ m: "revenue" }], f: [] }, K), { field: (e) => e.k, value: (x) => x.m, only: () => "", num: (n) => "1,000", own: () => ["Channel: Web"], cuts: (e) => e.k === "product" }).map((p) => p[0]).join("");
  check(sy === "Shows revenue for each region, then product, then country, keeping the 3 largest of product, keeping country of at least 1,000, where Channel: Web.", "F81: the sentence says all that narrows the figures: a field's largest only (where it can leave any out), those of at least so much, and the tile's own filter", sy);
  const sok = PV.clean(Object.assign({}, base, { so: { c: "*", v: 0, dir: 1, x: 9 } }), K), son = PV.clean(Object.assign({}, base, { so: { name: 1, dir: -1 } }), K), sox = [{ c: "*", v: 3, dir: 1 }, { c: "*", v: 0, dir: 2 }, "up", { c: 7, v: 0, dir: 1 }].map((so) => PV.clean(Object.assign({}, base, { so }), K).so);
  check(J(sok.so) === J({ c: "*", v: 0, dir: 1 }) && J(son.so) === J({ name: 1, dir: -1 }) && sox.every((x) => x === undefined) && J(PV.core(sok)) === J(PV.core(a)), "F73: the order a heading was pressed into is kept with the pivot, cleaned (a column's id, a value that stands, up or down), and is a look: it works nothing out again", J([sok.so, son.so, sox]));
  const mv = PV.move(lk, { box: "r", ix: 2 }, "f", null, K, ["y", "q", "m"]), ot = PV.out(lk, "c", 0), mg = PV.merge(lk, Object.assign({ form: "pivot" }, PV.slots(lk)));
  check(mv.pv && mv.pv.op == null && J(ot.op) === J([euId]) && mg.sub === 0 && J(mg.op) === J([euId]) && mg.r[1].rest === 0, "other rows: what was open one by one is no more; a change elsewhere keeps it; slots read again keep the look", J([mv.pv && mv.pv.op, ot.op, mg]));
}

// a pivot as a visit left it, as a saved view keeps it (step SV2): the order pressed and the groups turned, never the search
{
  const g = { r: [{ k: "a" }, { k: "b" }], c: [], v: [{ m: "m0" }], f: [], st: "shut", op: ["0:0"] }, so = { c: "*", v: 0, dir: 1 }, one = PV.stand(g, { own: true, sort: so, open: { "0:1": true, "0:0": false }, q: "x" }), none = PV.stand({ ...one }, { own: true, sort: null, open: {} });
  const many = {}; for (let i = 0; i < 300; i++) many["0:" + i] = i !== 7; const all = PV.stand(g, { open: many });
  check(J(one.so) === J(so) && J(one.op) === J(["0:1"]) && one.st === "shut" && !("q" in one) && J(g.op) === J(["0:0"]), "a visit's order and groups become the pivot's own, its search does not; what was handed is untouched", J(one));
  check(!("so" in none) && J(none.op) === J(["0:1"]) && !("st" in all) && J(all.op) === J(["0:7"]) && J(PV.stand(g, null)) === J(g), "an order let go goes; more groups turned than are kept: it starts the other way", J([none, all]));
}

// a chart's periods (step CP1b): the same days, a key of their own, a year beside a year
check(PE.dim("month", "q") === "month:q" && JSON.stringify(PE.part("d3:w+")) === '{"k":"d3","g":"w","w":"+"}' && PE.part("month") === null && PE.key("2024-12-30", "w") === "2025-W01" && PE.of("2025-W01", "+") === "2025" && PE.of("2025-03", "-") === "03" && PE.all("m").length === 12 && PE.all("w").length === 0, "a chart's period under a key of its own: 30 December 2024 is of week 1 of 2025, as in the pivot");
check(PE.next("2024-12-31") === "2025-01-01" && PE.next("2024-Q4") === "2025-Q1" && PE.next("2020-W53") === "2021-W01" && PE.next("2025-W52") === "2026-W01" && PE.next("2026-W52") === "2026-W53" && PE.back("2025-W14") === "2024-W14" && PE.short("2025-W14") === "W14" && PE.short("2025-Q2", true) === "Q2 25", "the period after another, across a year of 52 weeks and of 53; a year before; the short names of an axis");
console.log(bad ? "\n" + bad + " check(s) failed" : "\nthe pivot's rules hold");
process.exit(bad ? 1 : 0);
