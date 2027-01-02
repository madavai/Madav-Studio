// One grid, its rules (plan steps DA2a and DA2b): node tools/check-grid.mjs
// The pure part of templates/grid.js (PORTAL.grid.order, slice, clean, offers, chip, column) is values in, values out: no page, no
// screen, no store, no clock. Read here as the one part it is: which rows show and in what order for a search, a sort and each kind
// of filter, on a small table made here and on the sample company's largest file (sample/brenvo/files/sales-orders.xlsx) read by the
// page's own reader (templates/ingest.js); which rows are drawn for a scroll at the top, in the middle, at the end and past it; a
// filter as values and its cleaner; what a column's filter offers, from the one profile (never a second count); the times. And where
// it is read: the page carries it once, beside the profile, and the lines window draws through it with no table of its own.
// Step DA2b: a table of typed cells (table, paste, more, less: the limits the place's), and where edit mode is read: PORTAL.gridWith
// is only the old name, the look is one block in both stylesheets, both modes go through one drawing of rows.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify, now = () => Number(process.hrtime.bigint()) / 1e6;
globalThis.window = globalThis; globalThis.PORTAL = {};
const SHEET = read("templates", "gridsheet.js"), SRC = read("templates", "grid-pasted-text-split.js") + read("templates", "grid.js"), pure = SRC.split("// ---- the drawing")[0].replace(/^\s*\/\/.*$/gm, "");
new Function(read("templates", "exact.js"))(); new Function(read("templates", "exact.for-ground-counting.js"))(); new Function(read("templates", "names-value-named-ordered.js") + read("templates", "names.js"))();
new Function(read("templates", "ingest-file-plain-values.js") + "\n" + read("templates", "ingest.js"))();
new Function(read("templates", "profile-findings-facts-said.js") + read("templates", "profile.js"))();
new Function(read("templates", "sources-columns-changes-headings.js") + read("templates", "sources.js"))();
new Function(SRC)();
const G = PORTAL.grid, P = PORTAL.profile, IN = PORTAL.ingest;
check(SRC.split("// ---- the drawing").length === 2 && !/\b(document|localStorage|querySelector|addEventListener|Date|performance|setTimeout|requestAnimationFrame|fetch)\b/.test(pure), "the pure part names no page, no screen, no store and no clock");
check(typeof G === "function" && ["column", "clean", "order", "slice", "offers", "chip", "table", "paste", "more", "less"].every((k) => typeof G[k] === "function"), "PORTAL.grid draws, and carries its rules: column, clean, order, slice, offers, chip; table, paste, more, less");

// a table in the profile's shape as the description a grid takes: a grouping's cell is its index, written as its name
const descOf = (T, how) => { let asked = 0; const d = { n: T.rows.length, asked: () => asked,
  cols: T.cols.map((k) => { const kind = k === T.month ? "month" : T.sums.indexOf(k) >= 0 ? "num" : "text"; return { key: k, label: T.labels[k] || k, kind, write: kind === "text" ? (v) => String(T.dims[k][v] == null ? "" : T.dims[k][v]) : kind === "month" && how && how.month ? how.month : undefined }; }),
  at: (i, c) => { asked++; return T.rows[i][c]; } }; return d; };

// 1. a small table: a search, a sort, each kind of filter
const T = { cols: ["d0", "month", "m0"], dims: { d0: ["north", "East", "Not given", "South", "west"] }, sums: ["m0"], labels: { d0: "Region", month: "Month", m0: "Sales" }, month: "month",
  rows: [[0, "2026-03", 10], [1, "2026-01", -5], [2, "2026-02", null], [3, "", 7], [4, "2026-02", 10], [1, "2026-03", 2], [0, "2026-01", 300]] };
const before = J(T), D = descOf(T, { month: (m) => "M" + m.slice(5) }), O = (s) => J(G.order(D, s));
check(O({}) === J([0, 1, 2, 3, 4, 5, 6]) && O(null) === J([0, 1, 2, 3, 4, 5, 6]) && J(T) === before, "nothing asked: every row, as it came; the table is not changed");
check(O({ key: 2, dir: 1 }) === J([2, 1, 5, 3, 0, 4, 6]) && O({ key: 2, dir: -1 }) === J([6, 0, 4, 3, 5, 1, 2]), "a figure sorts as a number (300 after 10, an empty cell lowest), the equal ones in the order they came in both directions", O({ key: 2, dir: 1 }) + O({ key: 2, dir: -1 }));
check(O({ key: 1, dir: 1 }) === J([3, 1, 6, 2, 4, 0, 5]) && O({ key: 1, dir: -1 }) === J([0, 5, 2, 4, 1, 6, 3]), "a month sorts by its key, a row with none first", O({ key: 1, dir: 1 }));
check(O({ key: 0, dir: 1 }) === J([1, 5, 0, 6, 2, 3, 4]) && O({ key: 0, dir: -1 }) === J([4, 3, 2, 0, 6, 1, 5]), "text sorts as it is written, by localeCompare's order (East, north, Not given, South, west), not by its index", O({ key: 0, dir: 1 }));
check(O({ q: " EAST " }) === J([1, 5]) && O({ q: "m03" }) === J([0, 5]) && O({ q: "300" }) === J([6]) && O({ q: "zzz" }) === "[]", "a search reads every column as it is written, whatever the case, with spaces around it dropped");
{ const d = descOf(T); d.cols[1].find = (v) => "month of " + v; check(J(G.order(d, { q: "month of 2026-01" })) === J([1, 6]), "a column may say the text a search reads"); }
check(O({ filters: { 0: { in: [1, 3] } } }) === J([1, 3, 5]) && O({ filters: { 0: { in: ["4"] } } }) === J([4]), "a filter of values: the rows whose value is one of them");
check(O({ filters: { 2: { min: 7 } } }) === J([0, 3, 4, 6]) && O({ filters: { 2: { max: 7 } } }) === J([1, 3, 5]) && O({ filters: { 2: { min: 2, max: 10 } } }) === J([0, 3, 4, 5]) && O({ filters: { 2: { min: 10, max: 2 } } }) === J([0, 3, 4, 5]),
  "a filter of a figure: at least, at most, both (the ends the wrong way round are turned); an empty cell never passes");
check(O({ filters: { 1: { from: "2026-02" } } }) === J([0, 2, 4, 5]) && O({ filters: { 1: { to: "2026-01" } } }) === J([1, 6]) && O({ filters: { 1: { from: "2026-02", to: "2026-02" } } }) === J([2, 4]), "a filter of a month: from, to, both; a row with no month never passes");
check(O({ q: "m0", key: 2, dir: -1, filters: { 0: { in: [0, 1, 4] }, 2: { min: 0 } } }) === J([6, 0, 4, 5]), "a search, a sort and two filters together: every filter and the search, then the order");
check(O({ filters: { 0: { in: [] }, 2: {}, 1: { from: "March" }, 9: { in: [1] } } }) === J([0, 1, 2, 3, 4, 5, 6]) && O({ key: 7 }) === J([0, 1, 2, 3, 4, 5, 6]), "a filter that says nothing, one of a column that is not there and a sort by one filter nothing");
check(J(G.clean("text", { in: [1, "1", "a", null, NaN, {}, "a"] })) === J({ in: ["1", "a"] }) && G.clean("text", { in: [] }) === null && G.clean("text", null) === null && J(G.clean("num", { min: "5", max: "x" })) === J({ min: 5 }) && G.clean("num", { min: "", max: null }) === null && J(G.clean("num", { min: 0 })) === J({ min: 0 }) &&
  J(G.clean("month", { from: "2026-02", to: "2026-2" })) === J({ from: "2026-02" }) && J(G.clean("month", { from: "2026-02", in: ["2026-03", "15 Feb 2026"] })) === J({ in: ["2026-03", "15 Feb 2026"] }) && G.clean("month", { in: [true] }) === null, "a filter cleaned: values once each as text, a figure's ends as numbers, a month's as its key; one that says nothing is none");
// step IN2: a date with its day
{ const vs = [46068.6, 46068, "2026-04", 46056, "soon", "", 46101], D = { n: vs.length, cols: [{ kind: "month", label: "Date", write: (v) => String(v) }], at: (i) => vs[i] }, o = (f, st) => G.order(D, Object.assign({ filters: f ? { 0: f } : {} }, st)).join();
  check(J(G.dated(vs)) === J([["2026-02", 3, [["3 Feb 2026", 1], ["15 Feb 2026", 2]]], ["2026-03", 1, [["20 Mar 2026", 1]]], ["2026-04", 1], ["soon", 1], ["", 1]]) && o({ in: ["2026-02"] }) === "0,1,3" && o({ in: ["15 Feb 2026", "soon"] }) === "0,1,4" && o({ from: "2026-03" }) === "2,6" && o({ to: "2026-02" }) === "0,1,3" && o(null, { key: 0 }) === "5,4,3,1,0,6,2" && o(null, { key: 0, dir: -1 }) === "2,6,0,1,3,4,5",
    "a column of dates with their days: the filter offers the months and under each its days, a month lets its days through and a day its hours, and the order is the days'", J([G.dated(vs), o({ in: ["2026-02"] }), o(null, { key: 0 }), o(null, { key: 0, dir: -1 })])); }
// step FL2 (D35, D36): several levels, an order of one's own; the rows and the answers worked out by hand: docs/briefs/FL2-cases.md, part 3
{ const N = [["Low", "North", 5], ["High", "South", 7], ["", "North", 9], ["Medium", "North", null], ["High", "North", 7], ["Low", "North", 8], ["High", "North", 2]], d = { n: N.length, cols: [{ kind: "text", label: "Priority" }, { kind: "text", label: "Region" }, { kind: "num", label: "Amount" }], at: (i, c) => N[i][c] };
  const o = (...by) => G.order(d, { by }).map((r) => r + 1).join(" "), P0 = { c: 0 }, own = ["Low", "Medium", "High"], got = [o(P0), o(P0, { c: 2, down: true }), o(P0, { c: 1 }, { c: 2 }), o({ c: 2 }, P0, { c: 1 }), o({ c: 0, hand: own }), o({ c: 0, hand: own, down: true }), o({ c: 2 }), o({ c: 2, down: true })];
  check(J(got) === J(["2 5 7 1 6 4 3", "2 5 7 6 1 4 3", "7 5 2 1 6 4 3", "7 1 5 2 6 3 4", "1 6 4 2 5 7 3", "2 5 7 4 1 6 3", "7 1 2 5 6 3 4", "3 6 2 5 1 7 4"]), "FL2: first by, then by, then by, another level first; an order of one's own and turned round; an empty cell last in every level, up and down", J(got));
  const e = { n: 5, cols: [{ kind: "text", label: "P" }], at: (i) => ["Urgent", "High", "", "Low", "Asap"][i] }; check(J(G.order(e, { by: [{ c: 0, hand: own }] })) === J([3, 1, 4, 0, 2]), "FL2: a value one's own order does not name stands after those it names, by its name, before the empty one", J(G.order(e, { by: [{ c: 0, hand: own }] }))); }
// step DA3p2d (decision 9149): a memo kept between two asks: a sort alone passes over no row, a search whose text holds the last one
// looks only among the rows found, and every answer is the one worked out whole
{
  let finds = 0; const mk = () => ({ n: 2000, cols: [{ key: "a", label: "A", kind: "text" }, { key: "b", label: "B", kind: "num", find: (v) => { finds++; return String(v); } }], at: (i, c) => (c === 0 ? "name " + (i % 7) : i) });
  const d = mk(), m = {}, plain = mk(), asks = [{}, { key: 1, dir: -1 }, { q: "1" }, { q: "12" }, { q: "12", key: 0 }, { q: "2" }, { q: "2", filters: { 1: { min: 100 } } }, { q: "25", filters: { 1: { min: 100 } } }, { filters: { 0: { in: ["name 3"] } } }, {}];
  const same = asks.every((st) => J(G.order(d, st, m)) === J(G.order(plain, st)));
  check(same, "DA3p2d: with a memo every ask gives what it gives worked out whole (a sort, a search grown, a search changed, a filter put on and taken off)");
  const d2 = mk(), m2 = {}; finds = 0; G.order(d2, { q: "1" }, m2); const f1 = finds, n1 = m2.rows.length; finds = 0; G.order(d2, { q: "12" }, m2); const f2 = finds; finds = 0; G.order(d2, { q: "12", key: 1, dir: -1 }, m2); const f3 = finds, kept = m2.rows; G.order(d2, { q: "12", key: 0 }, m2);
  check(n1 < 2000 && f1 > n1 && f2 === n1 && f3 === 0 && m2.rows === kept && J(kept) === J(kept.slice().sort((x, y) => x - y)), "DA3p2d: a key typed after another reads only the rows already found; a sort alone reads no value and keeps the rows found, in the file's order", J([f1, n1, f2, f3]));
  // a search with a letter passes over a column of figures once it has read what the column is written with
  { const d3 = mk(); finds = 0; const r1 = G.order(d3, { q: "name 3" }); const fa = finds; finds = 0; const r2 = G.order(d3, { q: "me 3" }), fb = finds; finds = 0; const r3 = G.order(d3, { q: "33" }), fc = finds;
    check(fa === 2000 && fb === 0 && fc > 0 && J(r1) === J(r2) && r1.length === 286 && r3.length === 38, "DA3p2d: a column's characters are read once; after that a search with a letter does not read a column of figures, a search of digits does", J([fa, fb, fc, r1.length, r3.length])); }
  const other = mk(); finds = 0; G.order(other, { q: "12" }, m2);
  check(finds >= 2000 && m2.desc === other, "DA3p2d: a memo of another description is not used", String(finds));
}
// the rows a place names by their place (step DA5a: a check's "Show them")
check(J(G.only([5, 1, 1, 9, -1, 2.5, "3", 0], 7)) === J([0, 1, 5]) && J(G.only([], 7)) === "[]" && G.only(null, 7) === null && G.only({ 0: 1 }, 7) === null, "the rows a place names, cleaned: whole numbers inside the table, each once, in their order; an empty list is a list, anything else none");
check(O({ only: { rows: [5, 1, 3] } }) === J([1, 3, 5]) && O({ only: { rows: [] } }) === "[]" && O({ only: { rows: "x" } }) === J([0, 1, 2, 3, 4, 5, 6]) && O({ only: null }) === J([0, 1, 2, 3, 4, 5, 6])
  && O({ only: { rows: [0, 1, 4, 5, 6] }, q: "m0", key: 2, dir: -1, filters: { 2: { min: 0 } } }) === J([6, 0, 4, 5]) && O({ only: { rows: [6, 1] }, filters: { 2: { min: 0 } } }) === J([6]), "only the rows a place names show, under every filter, the search and the sort; no list filters nothing");
{ const d = descOf(T); G.order(d, { only: { rows: [2, 3] }, filters: { 2: { min: 0 } } }); check(d.asked() === 7, "a column a filter needs is still asked once, whatever rows are named", String(d.asked())); }
{ const d = descOf(T), m = {}, r = [1, 3, 5], a = J(G.order(d, { only: { rows: r } }, m)), b = J(G.order(d, { only: { rows: r }, key: 2, dir: -1 }, m)), c = J(G.order(d, {}, m)), e = J(G.order(d, { only: { rows: [0] } }, m));
  check(a === J([1, 3, 5]) && b === J([3, 5, 1]) && c === J([0, 1, 2, 3, 4, 5, 6]) && e === J([0]), "DA5a with DA3p2d's memo: the rows found are kept for the same list of named rows alone; another list, or none, is worked out whole", J([a, b, c, e])); }
{ const d = descOf(T); G.order(d, { key: 2 }); const a = d.asked(); G.order(d, { key: 2, dir: -1 }); G.order(d, { filters: { 2: { min: 1 } } });
  check(a === 7 && d.asked() === 7 && G.column(d, 2) === G.column(d, 2) && J(G.column(d, 2)) === J([10, -5, null, 7, 10, 2, 300]), "a column's values are asked once a description, and only the columns a sort, a filter or a search needs", a + " then " + d.asked()); }

// 2. what a column's filter offers: the one profile's values, never a second count; a filter's words
const pr = P.of(T).by;
check(J(G.offers(pr.d0)) === J([[0, 2], [1, 2], [3, 1], [4, 1], [2, 1]]) && J(G.offers(pr.month)) === J([["2026-01", 2], ["2026-02", 2], ["2026-03", 2]]) && J(G.offers(null)) === "[]" && J(G.offers(pr.m0)) === "[]",
  "a grouping's values by how often, the names that say nothing after them; a month's months in their order; a figure offers its two ends, no list", J(G.offers(pr.d0)));
check(pr.d0.all.length === pr.d0.distinct && pr.d0.top.every((t, i) => t === pr.d0.all[i]), "the profile holds every value of a grouping, its five commonest the first of them");
check(G.chip(D.cols[0], G.clean("text", { in: [1, 3] }), {}) === "Region: East, South" && G.chip(D.cols[0], G.clean("text", { in: [0, 1, 3] }), {}) === "Region: 3 values" && G.chip(D.cols[2], { min: 5 }) === "Sales: at least 5" && G.chip(D.cols[2], { max: 9 }) === "Sales: at most 9" && G.chip(D.cols[2], { min: 5, max: 9 }) === "Sales: 5 to 9" &&
  G.chip(D.cols[1], { from: "2026-01" }) === "Month: from M01" && G.chip(D.cols[1], { to: "2026-02" }) === "Month: up to M02" && G.chip(D.cols[1], { from: "2026-01", to: "2026-02" }) === "Month: M01 to M02", "a filter in use says its column and what it lets through, as the column writes a value");

// 3. the rows drawn for a scroll
const S = (n, top, h, o) => J(G.slice(n, 30, top, h, o));
check(S(1000, 0, 300) === J({ first: 0, last: 18, above: 0, below: 29460 }), "at the top: the rows in view and a few after them, the rest space below", S(1000, 0, 300));
check(S(1000, 15000, 300) === J({ first: 492, last: 518, above: 14760, below: 14460 }) && S(1000, 15010, 300, 0) === J({ first: 500, last: 511, above: 15000, below: 14670 }), "in the middle: a few before and after, space above and below; a row partly in view is drawn", S(1000, 15000, 300));
check(S(1000, 29700, 300) === J({ first: 982, last: 1000, above: 29460, below: 0 }) && S(1000, 99999, 300) === S(1000, 29700, 300) && S(1000, -50, 300) === S(1000, 0, 300), "at the end the last row is drawn and no space is below; a scroll past the end or before the top is held to them");
check(S(5, 0, 300) === J({ first: 0, last: 5, above: 0, below: 0 }) && S(0, 0, 300) === J({ first: 0, last: 0, above: 0, below: 0 }) && [0, 1, 7, 2999, 29999, 30000].every((t) => { const s = G.slice(1000, 30, t, 300); return s.above + (s.last - s.first) * 30 + s.below === 30000 && s.last - s.first <= 27; }),
  "fewer rows than fit, and none; the space and the rows always add up to the whole, and never more than what is in view and a few around it are drawn");

// 4. the sample company's largest file, read by the page's own reader
const f = path.join(ROOT, "sample", "brenvo", "files", "sales-orders.xlsx"), got = await IN.any(path.basename(f), new Uint8Array(fs.readFileSync(f))), B = got && got.data;
if (!B || !B.rows) check(false, "the sample company's sales file is read as a table");
else {
  const d = descOf(B), n = B.rows.length, kinds = d.cols.map((c) => c.kind), ci = kinds.indexOf("text"), ni = kinds.indexOf("num"), mi = kinds.indexOf("month");
  let t = now(); const p = P.of(B); const tp = now() - t;
  t = now(); const all = G.order(d, {}); const t0 = now() - t, a0 = d.asked();
  t = now(); const byNum = G.order(d, { key: ni, dir: -1 }); const t1 = now() - t;
  t = now(); const byText = G.order(d, { key: ci, dir: 1 }); const t2 = now() - t;
  t = now(); const found = G.order(d, { q: "a" }); const t3 = now() - t;
  t = now(); const found2 = G.order(d, { q: "zz no such text" }); const t4 = now() - t;
  const fc = p.by[d.cols[ci].key], top = fc.all[0], fm = p.by[d.cols[mi].key], fn = p.by[d.cols[ni].key];
  t = now(); const fIn = G.order(d, { filters: { [ci]: { in: [top.ix] } } }), fMonth = G.order(d, { filters: { [mi]: { from: fm.first, to: fm.first } } }), fNum = G.order(d, { filters: { [ni]: { min: fn.max } } }); const t5 = now() - t;
  check(n > 90000 && all.length === n && a0 === 0, "Sales (" + n.toLocaleString("en") + " rows by " + d.cols.length + " columns): every row shows and no value is asked until a sort, a filter or a search needs it", a0 + " asked");
  const vs = G.column(d, ni); let okN = byNum.length === n; for (let i = 1; i < n && okN; i++) { const a = vs[byNum[i - 1]], b = vs[byNum[i]]; okN = (a == null ? -Infinity : a) >= (b == null ? -Infinity : b); }
  const nm = (i) => d.cols[ci].write(B.rows[i][ci]); let okT = byText.length === n; for (let i = 1; i < n && okT; i++) okT = nm(byText[i - 1]).localeCompare(nm(byText[i])) <= 0 && (nm(byText[i - 1]) !== nm(byText[i]) || byText[i - 1] < byText[i]);
  check(okN && okT, "Sales sorted by a figure, the largest first, and by a grouping as it is written, the equal ones as they came");
  check(fIn.length === top.n && fMonth.length === fm.months[0][1] && fNum.length >= 1 && fNum.every((i) => vs[i] === fn.max) && found.length > 0 && found.length <= n && found2.length === 0,
    "Sales filtered: a value's rows are as many as the profile counts for it, a month's as many as its month, a figure's at least its largest; a search for what no row holds gives none", [fIn.length, top.n, fMonth.length, fNum.length].join());
  check(t0 < 500 && t1 < 3000 && t2 < 3000 && t3 < 5000 && t5 < 3000, "the times stay a person's wait", [t0, t1, t2, t3, t5].map(Math.round).join());
  console.log("  note  Sales, " + n.toLocaleString("en") + " rows by " + d.cols.length + " columns, in ms: every row " + Math.round(t0) + ", a sort by a figure " + Math.round(t1) + ", by text " + Math.round(t2) + ", a search of every column " + Math.round(t3) + " (none found: " + Math.round(t4) + "), three filters " + Math.round(t5) + ", the profile a filter's list asks " + Math.round(tp));
}

// 5. where it is read: the page carries it once, beside the profile; the lines window draws through it and keeps no table of its own
const SH = read("templates", "shell.html"), RD = read("templates", "views", "lib", "widgets", "reading.js"), ol = RD.slice(RD.indexOf("function openLines("), RD.indexOf("function members("));
check(SH.split("/*@include grid.js*/").length === 2 && SH.indexOf("/*@include profile.js*/") < SH.indexOf("/*@include grid.js*/") && SH.indexOf("/*@include grid.js*/") < SH.indexOf("/*@include views/lib/widgets.js*/"),
  "the page carries the grid once, in the engine's own script after the profile and before the engine (so a downloaded file's engine has it too)");
check(/PORTAL\.grid\(/.test(ol) && !/h\("(table|thead|tbody|tfoot|tr|td|th)"/.test(ol) && !/\.sort\(|pager|localeCompare/.test(ol), "the lines window draws through PORTAL.grid: no table, no sort and no pages of its own");
check(/PORTAL\.kpiHost\.pop\(/.test(SRC.replace(/P\.kpiHost/g, "PORTAL.kpiHost")) && /kpiHost\.chips\(/.test(SRC) && !/"opt |"opts"|"popf"/.test(SRC), "a column's filter is the engine's one list of a filter and its one line of chips: the grid builds no list of its own");

// 6. a table of typed cells (edit mode, step DA2b): the limits are the place's, handed in; a paste, a row and a column added and taken away
{
  const L = { rows: 60, cols: 12 }, S = { rows: 4, cols: 3 }, T3 = [["", "", ""], ["", "", ""], ["", "", ""]], base = [["Region", "Sales"], ["North", "120"]], kept = J(base);
  check(J(G.table(null, L)) === J(T3) && J(G.table([], L)) === J(T3) && J(G.table([["a"], ["b", "c", "d"]], L)) === '[["a","",""],["b","c","d"]]' && J(G.table([["a", "b", "c", "d"], ["e"], ["f"], ["g"], ["h"]], S)) === '[["a","b","c"],["e","",""],["f","",""],["g","",""]]',
    "a table of typed cells: three by three when none came, every row as wide as the widest, cut to the place's limits");
  check(G.paste(base, 0, 0, "one cell", L) === null && G.paste(base, 0, 0, "one cell\r\n", L) === null && G.paste(base, 0, 0, "", L) === null && G.paste(base, 0, 0, null, L) === null,
    "a paste of one cell's text (with or without a line's end after it) is left to the field: pasted as usual");
  const p1 = G.paste(base, 1, 0, "South\t95\nWest\t140", L);
  check(J(p1) === '{"cells":[["Region","Sales"],["South","95"],["West","140"]],"at":[2,0],"rows":2,"cut":false}' && J(base) === kept, "a block pasted into a cell: lines split, tabs split, rows added as it needs them, the cell to stand on its last line's; the cells handed in are not changed", J(p1));
  const p2 = G.paste(base, 0, 1, "a\tb\tc\r\n  two   words \t" + "x".repeat(130) + "\r\n\r\n\r\n", L);
  check(J(p2.cells[0]) === '["Region","a","b","c"]' && p2.cells[1][1] === "two words" && p2.cells[1][2].length === 130 && p2.cells[1][3] === "" && p2.rows === 2 && J(p2.at) === "[1,1]" && !p2.cut && p2.cells.length === 2,
    "a paste into a cell further right widens every row; spaces are made one, a cell holds its words whole (step IN2), the empty lines at its end are dropped", J(p2).slice(0, 200));
  const p3 = G.paste(base, 1, 1, "x\n\ny", L);
  check(J(p3.cells) === '[["Region","Sales"],["North","x"],["",""],["","y"]]' && p3.rows === 3, "an empty line inside a block is a row of its own", J(p3.cells));
  const wide = []; for (let r = 0; r < 70; r++) { const l = []; for (let c = 0; c < 14; c++) l.push("r" + r + "c" + c); wide.push(l.join("\t")); }
  const p4 = G.paste(base, 0, 0, wide.join("\n"), L), p5 = G.paste(base, 59, 11, "a\tb\nc", G.table(null, L) && L), full = G.paste(base, 0, 0, wide.slice(0, 60).map((l) => l.split("\t").slice(0, 12).join("\t")).join("\n"), L);
  check(p4.cut && p4.cells.length === 60 && p4.cells.every((r) => r.length === 12) && p4.cells[59][11] === "r59c11" && J(p4.at) === "[59,0]" && p4.rows === 70, "a block past the limits: what fits is kept, the rest left out and said so (cut), the cell to stand on the last row");
  check(p5.cut && p5.cells.length === 60 && p5.cells[59][11] === "a" && p5.cells[59].length === 12 && J(p5.at) === "[59,11]" && p5.cells[2].join("") === "", "a block pasted into the last cell of the last row keeps its first cell only; the rows up to it are empty and as wide");
  check(!full.cut && full.cells.length === 60 && full.cells[0].length === 12, "a block that fills the limits exactly leaves nothing out");
  const tiny = G.paste(base, 0, 0, "a\tb\tc\td\n1\n2\n3\n4", S);
  check(tiny.cut && tiny.cells.length === 4 && tiny.cells[0].length === 3 && J(tiny.at) === "[3,0]", "the limits are the place's: a smaller table cuts sooner (a larger one, step DA7, later)", J(tiny));
  const r1 = G.more(base, "row", L), c1 = G.more(base, "col", L);
  check(J(r1) === '[["Region","Sales"],["North","120"],["",""]]' && J(c1) === '[["Region","Sales",""],["North","120",""]]' && J(base) === kept, "a row and a column are added at the end, as wide and as long as the table");
  check(G.more(p4.cells, "row", L) === null && G.more(p4.cells, "col", L) === null && G.more(G.table(null, S), "col", S) === null && G.more(G.table(null, S), "row", S).length === 4 && G.more(G.more(G.table(null, S), "row", S), "row", S) === null, "at the place's limit no row and no column is added");
  check(J(G.less(r1, "row", 1)) === '[["Region","Sales"],["",""]]' && J(G.less(c1, "col", 0)) === '[["Sales",""],["120",""]]' && J(G.less(base, "row", 0)) === '[["North","120"]]' && G.less([["a", "b"]], "row", 0) === null && G.less([["a"], ["b"]], "col", 0) === null && J(base) === kept,
    "a row or a column is taken away (the headings too: the next row is then the headings), never the last one of either");
}

// 7. where edit mode is read (step DA2b): gridWith is only the grid's old name; the look is written once and put into both stylesheets
{
  const MD = read("templates", "views", "lib", "widgets", "model.js"), gw = MD.slice(MD.indexOf("PORTAL.gridWith = "), MD.indexOf("// The one window to type figures")), css = read("templates", "styles", "gridedit.css");
  check(/PORTAL\.grid\(/.test(gw) && /mode: "edit"/.test(gw) && /max: \{ rows: 60, cols: 12 \}/.test(gw) && !/addEventListener|querySelector|h\("|clipboardData/.test(gw) && gw.split("\n").length < 8, "PORTAL.gridWith is the grid in edit mode by its old name: the limits and the words are its own, no cell code");
  const TYPED = read("..", "packages", "ground-values", "src", "grid-pasted-text-split.ts"); check(!/\b(60|12)\b/.test(TYPED) && /lim\.rows/.test(TYPED) && /lim\.cols/.test(TYPED), "the limits are handed in by the place, never fixed in the grid");
  check(SH.split("/*@include styles/gridedit.css*/").length === 3 && SH.indexOf("/*@include shell.css*/\n/*@include styles/gridedit.css*/") > 0 && SH.indexOf("/*@include styles/portal.css*/\n/*@include styles/gridedit.css*/") > 0, "the edit grid's look is one block, put into the shell's stylesheet and into the engine's");
  const others = [read("templates", "shell.css"), read("templates", "styles", "portal.css")].join("\n");
  check(!/wg-ged|wg-grid-ed/.test(others + SRC + MD) && !/(^|[}\n,])\.gd-(ed|esc|et|ek|ekc|eh|efoot|note|x|add)[ {.:]/.test(others) && /\.gd-et tr\.gd-eh td\{/.test(css), "no rule of the old grid is left, and neither stylesheet writes the edit grid's block a second time (a place says only where it differs, under its own window's name)");
  const readPart = SRC.slice(SRC.indexOf("  function headCell("), SRC.indexOf("  // ---- edit mode: a table typed")), worn = (t, re) => new Set([...t.matchAll(re)].map((m) => m[1])), both = (sheet, look) => [...worn(look, /\.(gd-[a-z0-9]+)/g)].filter((c) => worn(sheet, /(gd-[a-z0-9]+)/g).has(c) && ["gd-gap", "gd-rz"].concat(HEADS).indexOf(c) < 0), HEADS = ["gd-hd", "gd-k", "gd-so", "gd-f"]; // the one heading cell both modes draw (step TE2c): the edit grid writes on it only inside its own box
  check(readPart.length > 9000 && both(readPart, css).join() === "" && both(readPart, css + ".gd-sc{width:20px}").join() === "gd-sc" && !/(^|[},\n])\.gd-(hd|k|so|f)[ .:,{>]/.test(css), "no class of the edit grid's look is one the read grid wears, but the space beside the columns, a head's edge and the one heading cell, written on only inside the sheet (step TE2a: a round handle named as the read head's own box broke it)", both(readPart, css).join());
  check(/rowsOf\(sc, body, \{[^]*?kept: typed/.test(SRC) && (SRC + SHEET + read("..", "packages", "ground-keeping", "src", "gridsheet-small-choices-kept.ts") + read("templates", "gridsheet-french-spanish.js")).split("rowsOf(sc, body").length === 5 && /kept: typedRow, tops:/.test(SHEET) && (SRC + SHEET + read("..", "packages", "ground-words", "src", "gridsheet-french-spanish.ts") + read("templates", "gridsheet-french-spanish.js")).split("function rowsOf(").length === 2, "read mode, edit mode and a handmade sheet (step DA4a2) go through the same drawing of rows; edit mode keeps the row being typed in");
}

console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
