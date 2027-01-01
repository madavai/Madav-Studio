// One profile of a table (plan step DA1a): node tools/check-profile.mjs
// The rules of templates/profile.js (PORTAL.profile) are pure: no page, no screen, no store, no clock. Read here as the one part they
// are: every fact of a column on small tables made here; what is off, in the order and with the thresholds About this data always
// had, and its words; the one fact of a column in a line; the shape the register's suggestions take. Then on the sample company's
// eight files and the untidy files of tests/messy.py, read by the page's own reader (templates/ingest.js) as tools/check-parts.mjs
// reads them: the same table always gives the same profile and the counts add up. And where it is asked: About this data asks it
// and reads no table itself, and the page carries it before the engine.
import fs from "fs";
import os from "os";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
globalThis.window = globalThis; globalThis.PORTAL = {};
const SRC = read("templates", "profile.js"), code = (SRC + read("..", "packages", "ground-counting", "src", "profile.ts")).replace(/^\s*\/\/.*$/gm, "");
new Function(read("templates", "exact.js"))(); new Function(read("templates", "exact.for-ground-counting.js"))();
new Function(read("templates", "ingest-file-plain-values.js") + "\n" + read("templates", "ingest.js"))();
new Function(read("templates", "profile-findings-facts-said.js") + SRC)();
new Function(read("templates", "sources-columns-changes-headings.js") + read("templates", "sources.js"))();
const P = PORTAL.profile, IN = PORTAL.ingest;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|performance|setTimeout|fetch)\b/.test(code), "the part names no page, no screen, no store and no clock");

// 1. a column's facts, on a small table
const T = { cols: ["d0", "d1", "month", "m0", "m1"], dims: { d0: ["North", "Not given", "South", "East", "West", "n/a", "Never used"], d1: ["SO-100001", "SO-100002", "SO-100003", "SO-100004", "SO-100005", "SO-100006", "SO-100007", "SO-100008"] },
  sums: ["m0", "m1"], avg: ["m1"], labels: { d0: "Region", d1: "Order ID", month: "Order date", m0: "Sales", m1: "Days" }, month: "month",
  rows: [[0, 0, "2026-01", 10, 4], [0, 1, "2026-01", -5, null], [1, 2, "2026-02", 0, 2], [5, 3, "2026-02", 7, 2], [2, 4, "2026-05", -2, 0], [4, 5, "", 4, 9], [4, 6, "2026-06", 1, 1], [4, 7, "2026-06", 22480, 3]] };
const before = J(T), pr = P.of(T), c = pr.by;
check(J(T) === before && pr.n === 8 && pr.cols.length === 5 && pr.cols.map((x) => x.key).join() === T.cols.join() && pr.cols.map((x) => x.kind).join() === "dim,dim,month,sum,avg", "a profile reads the table and changes nothing of it; a column a set of facts, in the table's order, each with its kind");
check(c.d0.empty === 2 && c.d0.given === 6 && c.d0.distinct === 3 && !c.d0.unique && J(c.d0.top.map((t) => [t.name, t.n, t.ix])) === J([["West", 3, 4], ["North", 2, 0], ["South", 1, 2]]) && c.d0.top[0].share === 3 / 8 && J(c.d0.blank.map((b) => [b.name, b.ix])) === J([["Not given", 1], ["n/a", 5]]),
  "a grouping: a name that says nothing is empty, the values that say something are counted, the commonest first (the same count: the file's order) with their share, a name no row uses is not counted", J(c.d0));
check(c.d1.unique && c.d1.distinct === 8 && c.d1.pattern === "AA-000000" && c.d0.pattern === "" && c.d1.top.length === 5, "every row another value is unique; the shape most values share is said, a letter as A, a digit as 0, and none where under 80 % share one; five commonest at most", c.d1.pattern + " | " + c.d0.pattern);
check(c.m0.empty === 0 && c.m0.min === -5 && c.m0.max === 22480 && c.m0.below === 2 && c.m0.belowSum === -7 && c.m0.zero === 1 && c.m0.sum === 22495 && c.m0.mean === 22495 / 8 && c.m0.unique && c.m0.distinct === 8, "a figure: the smallest, the largest, the average, how many below zero and their sum, how many of zero", J(c.m0));
check(c.m1.kind === "avg" && c.m1.empty === 1 && c.m1.given === 7 && c.m1.mean === 3 && c.m1.zero === 1 && c.m1.distinct === 6, "an empty cell of a figure is no value: left out of the average and of zero");
check(c.month.empty === 1 && c.month.first === "2026-01" && c.month.last === "2026-06" && c.month.distinct === 4 && J(c.month.months) === J([["2026-01", 2], ["2026-02", 2], ["2026-05", 1], ["2026-06", 2]]), "a month: the first, the last, every month with its rows, the rows with none", J(c.month));
check(["", " ", "Not given", "Country not given", "UNKNOWN", "n/a", "(none)", "TBD", null, undefined].every((x) => P.empty(x)) && ["0", "North", "none at all", "given"].every((x) => !P.empty(x)), "the names that say nothing: empty, not given, ... not given, unknown, n/a, (none), tbd, whatever their capitals");
check(pr.cols.every((x) => x.empty + x.given === x.n) && J(P.of(T)) === J(pr), "empty and given add up to the rows, and the same table gives the same profile");
// step DA3p2d: one column's facts alone, the same facts as the whole profile gives for it
check(T.cols.every((k) => J(P.one(T, k)) === J(c[k])) && P.one(T, "no such column") === null && J(T) === before, "DA3p2d: one(table, key) gives a column's facts as the whole profile does, walks no other column, and null for a key the table has not");
check(P.of(null).n === 0 && P.of({}).cols.length === 0 && P.of({ rows: [], cols: ["a"], dims: { a: [] } }).cols[0].n === 0 && P.quality({ rows: [], cols: [] }).length === 0, "no table, an empty one and one with no rows are answered, with nothing to flag");

// 2. a page of the engine hands in the same shape: a column's place said, a month as an index, a figure as a list of one number a row
const E = { cols: ["month", "g", "amt"], at: { month: 1, g: 0 }, months: ["2026-01", "2026-02"], dims: { g: ["A", "Unknown"] }, sums: ["amt"], labels: { month: "Month", g: "Team", amt: "Amount" }, month: "month",
  vals: { amt: [5, 0, -1] }, rows: [[0, 0, "x"], [1, 1, "y"], [0, undefined, "z"]] };
const ep = P.of(E).by;
check(ep.g.empty === 1 && ep.g.top[0].name === "A" && ep.g.top[0].n === 2 && ep.month.empty === 1 && ep.month.first === "2026-01" && ep.month.last === "2026-02" && ep.amt.below === 1 && ep.amt.zero === 1 && ep.amt.max === 5,
  "the engine's lines: a column where the table says it stands, a month by its index, a measure that is no column as its list");

// 3. what is off: the order, the thresholds and the words About this data always had
const big = []; for (let i = 0; i < 30; i++) big.push([4, i % 8, "2026-0" + (1 + i % 2), i, i % 3 ? 1 : 0]);
const Q = Object.assign({}, T, { sums: ["m0", "m1"], avg: [], rows: T.rows.concat(big) }), O = { count: (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ","), share: (p) => (Math.abs(p) < 10 ? p.toFixed(1) : Math.round(p)) + "%", figure: (k, v) => v + " " + k, month: (m) => "<" + m + ">", row: ["record", "records"], low: (t) => t.toLowerCase() };
const fs0 = P.quality(Q, { twice: 1 }), said = fs0.map((f) => P.say(f, O));
check(J(fs0.map((f) => f.kind)) === J(["gap", "empty", "below", "zero", "nomonth", "thin", "twice", "zero"]) && J(fs0.map((f) => f.t)) === J(["r", "a", "a", "a", "a", "a", "a", "i"]),
  "the findings in their order: red, then amber, then a note; within one colour a grouping not given, a figure below zero and of zero, the months, the lines twice", J(fs0.map((f) => f.kind + ":" + f.t)));
const by = (k, key) => said[fs0.findIndex((f) => f.kind === k && (!key || f.key === key))];
check(J(by("empty")) === J({ t: "a", text: "2 of 38 records with no region", sub: "5.3% of all records", go: [["d0", 1]] }), "a grouping not given: how many of all, its share, and the member to show", J(by("empty")));
check(J(by("below")) === J({ t: "a", text: "2 records with sales below zero", sub: "Together -7 m0" }) && J(by("zero", "m0")) === J({ t: "i", text: "2 records with zero sales", sub: "5.3% of all records" }) && J(by("zero", "m1")) === J({ t: "a", text: "11 records with zero days", sub: "29% of all records" }),
  "a figure below zero with their sum as the page writes it; a figure of zero: a note, amber over 20 %", J([by("below"), by("zero", "m0"), by("zero", "m1")]));
check(J(by("nomonth")) === J({ t: "a", text: "1 record with no month", sub: "Counted in no month" }) && J(by("gap")) === J({ t: "r", text: "No records in <2026-03>, <2026-04>", sub: "Between <2026-01> and <2026-06>" })
  && J(by("thin")) === J({ t: "a", text: "The latest month, <2026-06>, has 2 records against 12 on average in the months before", sub: "It may not be complete yet" }) && J(by("twice")) === J({ t: "a", text: "1 record stands a second time, word for word", sub: "Counted each time" }),
  "rows with no month, the months with nothing between the first and the last, a thin latest month, the lines that stand twice", J([by("nomonth"), by("gap"), by("thin"), by("twice")]));
{ const rows = []; ["2025-01", "2025-08", "2025-09"].forEach((m) => { for (let i = 0; i < 3; i++) rows.push([m, 0]); });
  const g = P.quality({ cols: ["month", "d"], dims: { d: ["Not given"] }, sums: [], labels: { d: "Team" }, month: "month", rows }).map((f) => P.say(f, O));
  check(g[1].text === "No records in <2025-02>, <2025-03>, <2025-04>, <2025-05> and 2 more months" && g[0].t === "r" && g[0].text === "9 of 9 records with no team" && J(P.say(P.quality(Q, { twice: 3 }).find((f) => f.kind === "twice"), O).text) === J("3 records stand a second time, word for word"),
    "four missing months are named, then how many more; a grouping given on no row is red; several lines twice", J(g.map((x) => x.text))); }
check(!P.quality(Q).some((f) => f.kind === "twice") && !P.quality(T).some((f) => f.key === "m1"), "the lines twice are never counted here (their count is handed in), and an averaged figure is not judged");
check(J(P.quality(Q, { profile: P.of(Q), twice: 1 })) === J(fs0), "a profile already worked out is not worked out again, and says the same");
{ const lean = P.of(Q, { lean: true }), full = P.of(Q);
  check(lean.lean === true && !full.lean && lean.by.d1.given === 0 && lean.by.m0.distinct === 0 && lean.by.d0.empty === full.by.d0.empty && lean.by.m0.below === full.by.m0.below && J(lean.by.month) === J(full.by.month),
    "what is off alone is a lean pass: a grouping whose names all say something is not walked, a figure's different values are not counted, and it says so"); }

// 4. the one fact of a column in a line, and the shape the suggestions take
const L = (col, t) => P.line(P.of(t || T).by[col], { count: O.count, figure: (k, v) => O.count(v), month: (m) => m });
check(L("d0") === "2 empty \u00b7 3 values" && L("d1") === "unique on every row" && L("m1") === "0 to 9" && L("month") === "2026-01 to 2026-06" && L("m0", Q) === "2 below 0 \u00b7 -5 to 22,480",
  "a grouping: how many empty and how many values; unique on every row; a figure: how many below zero and its range; a month: the first to the last", [L("d0"), L("d1"), L("m1"), L("month"), L("m0", Q)].join(" | "));
{ const t = { cols: ["a", "b", "c", "month"], dims: { a: ["", "tbd"], b: ["Only"] }, sums: ["c"], labels: {}, month: "month", rows: [[0, 0, 3, "2026-01"], [1, 0, 3, "2026-01"]] }, p = P.of(t);
  check(P.line(p.by.a) === "empty on every row" && P.line(p.by.b) === "1 value" && P.line(p.by.c) === "3" && P.line(p.by.month) === "2026-01" && P.line(null) === "", "empty on every row is said first; one value, one figure and one month are said as one");
  check(J(P.shape(p)) === J({ measures: 1, month: 1, grouping: 1 }) && J(P.shape(pr, { countries: true })) === J({ measures: 2, month: 1, grouping: 2, countries: 1 }) && J(P.shape(null)) === J({ measures: 0, month: 0, grouping: 0 }),
    "the shape the register's suggestions take: how many measures and groupings, a month, countries where the place says so; a column empty on every row is not counted", J(P.shape(p))); }
{ new Function(read("templates", "register-descriptions.js"))(); new Function(read("templates", "register.js"))(); const R = PORTAL.register;
  if (R && R.holds) check(J(Object.keys(R.holds(P.shape(pr))).sort()) === J(["grouping", "measure", "month", "two"]), "the register reads that shape as it is", J(R.holds(P.shape(pr))));
  else check(false, "the register's rules are read"); }

// 4b. what a column's card says beyond these (step DC2, decisions 9330 to 9334)
{
  const t = { cols: ["id", "g", "x", "y", "month"], dims: { id: [], g: ["North", "north", "NORTH ", "South", "Grade A+", "Grade A-", "grade a+", "1.5", "15", "Not given", "C-3 PO", "c3po", "1.5 kg", "15 kg"] }, sums: ["x", "y"], avg: ["y"], labels: {}, month: "month", words: { x: [21], y: [] }, rows: [] };
  for (let i = 0; i < 22; i++) { t.dims.id.push("K" + i); t.rows.push([i === 21 ? 3 : i, i % 14, i === 20 ? 500 : i === 21 ? null : i, i % 2 ? 7 : 7, i < 20 ? ["2025-11", "2026-02"][i % 2] : i === 20 ? "2026-03" : ""]); }
  const was = J(t), all = P.of(t).by, m = (k) => P.more(t, k), g = m("g"), x = m("x"), y = m("y"), mo = m("month");
  check(m("id").id && m("id").twice.n === 1 && m("id").twice.rows === 2 && J(P.rows(t, "id", "twice")) === "[3,21]" && !g.id && !P.id(all.month) && !P.id({ distinct: 1, given: 1, unique: true }), "DC2: a column that names its rows (19 in 20 of them another value) says how many values stand more than once, and which rows", J(m("id").twice));
  check(J(g.alike.map((l) => l.map((v) => v.name))) === J([["North", "north", "NORTH "], ["Grade A+", "grade a+"], ["C-3 PO", "c3po"]]) && g.alike[0][0].n === 2, "DC2: values that are probably one: the same letters and digits, capitals, spaces and punctuation aside; A+ and A-, 1.5 kg and 15 kg, and values of digits alone never", J(g.alike.map((l) => l.map((v) => v.name))));
  check(g.shortest === "15" && g.longest === "Grade A+", "DC2: the shortest and the longest value", J([g.shortest, g.longest]));
  check(x.mid === 10 && x.total === 690 && x.words === 1 && J(x.far) === J({ n: 1, low: -25, high: 45 }) && J(P.rows(t, "x", "far", x)) === "[20]" && J(P.rows(t, "x", "words")) === "[21]" && J(P.rows(t, "x", "empty")) === "[21]", "DC2: a figure: the middle value, the total, how many are further from the middle half than three times its width, the cells that held words", J(x));
  check(x.steps.length === 12 && x.steps[0].from === 0 && x.steps[11].to === 19 && x.steps.reduce((a, s) => a + s.n, 0) === 20 && x.steps.every((s) => s.n > 0), "DC2: how the values spread: twelve steps of one width, every value but the far-off in one", J(x.steps.map((s) => s.n)));
  check(y.far === null && y.total === null && y.mid === 7 && !y.steps.length && y.words === 0 && P.more(Object.assign({}, t, { words: undefined }), "x").words === null, "DC2: where the middle half has no width nothing is far off; an averaged figure has no total; a source that kept no words says nothing of them", J(y));
  check(J(mo.gaps) === J(["2025-12", "2026-01"]) && J(mo.run) === J([["2025-11", 10], ["2025-12", 0], ["2026-01", 0], ["2026-02", 10], ["2026-03", 1]]) && J(P.rows(t, "month", "empty")) === "[21]", "DC2: a month: every month from the first to the last, those with nothing named", J(mo));
  check(J(P.rows(t, "g", "empty")) === "[9]" && !P.rows(t, "g", "far").length && !P.rows(t, "gone", "empty").length && P.more(t, "gone") === null && J(P.more(t, "x", all.x)) === J(x) && J(t) === was, "DC2: a grouping's empty rows; nothing for a key the table has not; the facts handed in give the same answer; nothing is changed");
  const few = { cols: ["x"], sums: ["x"], rows: [[1], [2], [3], [900]] }, em = { cols: ["x"], sums: ["x"], rows: [[null]] };
  check(P.more(few, "x").far === null && P.more(few, "x").mid === 2.5 && P.more(em, "x").mid === null && !P.more(em, "x").steps.length && J(P.rows(E, "amt", "empty")) === "[]" && J(P.rows(E, "g", "empty")) === "[1]" && J(P.rows(E, "month", "empty")) === "[2]" && P.more(E, "amt").mid === 0 && P.more(E, "month").run.length === 2, "DC2: under eight values nothing is far off; a figure with none has no middle; a table that holds a column elsewhere is read there");
}
// the reader keeps which rows of a figure held words (step DC2), and Align, Add and Column kinds carry them; what the newest file brought
{
  const rd = async (name, text) => (await IN.any(name, new TextEncoder().encode(text))).data, line = (i, v, m) => (m || "2026-0" + (1 + i % 3)) + ",T" + (i % 4) + "," + v;
  const A = []; for (let i = 0; i < 24; i++) A.push(line(i, i === 5 ? "to come" : i === 7 ? "" : i * 10)); const a = await rd("a.csv", "Month,Team,Cost\n" + A.join("\n") + "\n");
  check(J(a.words) === J({ m0: [5] }) && a.rows[5][a.cols.indexOf("m0")] === null, "DC2: the reader keeps the row where a figure's cell held words; an empty cell is not one", J(a.words));
  const B = []; for (let i = 0; i < 12; i++) B.push(line(i, i === 2 ? "tbd" : i, "2026-03") + ",note " + "abc"[i % 3]); const b = await rd("b.csv", "Month,Team,Spend,Note\n" + B.join("\n") + "\n"), al = IN.page.align(a, b).data, ad = IN.page.add(a, al), sp = al.sums[0];
  check(sp !== "m0" && J(al.words) === J({ [sp]: [2] }) && J(al.source.fresh.map((k) => al.labels[k]).sort()) === J(["Note", "Spend"]) && !("missing" in al.source), "DC2: a newer file: its rows of words under the page's keys, and which columns came new with it", J([al.words, al.source]));
  const kept = a.rows.filter((r) => r[a.cols.indexOf("month")] !== "2026-03").length;
  check(ad.rows.length === kept + 12 && J(ad.words.m0) === "[]" && J(ad.words[sp]) === J([kept + 2]) && J(ad.source.missing.map((k) => ad.labels[k])) === J(["Cost"]) && ad.rows[kept + 2][ad.cols.indexOf(sp)] === null, "DC2: a file added: the rows of words where they stand now, and the column the newest file has not", J([ad.words, ad.source]));
  const team = al.cols.find((k) => al.labels[k] === "Note"), k2 = IN.page.rekind(Object.assign({}, al, { source: Object.assign({}, al.source, { edits: { cells: 2, by: { [team]: 2 } } }) }), { [team]: "sum" }), nk = k2.cols.find((k) => k2.labels[k] === "Note");
  check(nk !== team && k2.words[nk].length === 12 && J(k2.words[sp]) === "[2]" && k2.source.fresh.includes(nk) && !k2.source.fresh.includes(team) && k2.source.edits.by[nk] === 2 && al.source.fresh.includes(team), "DC2: a kind changed: what is kept by a column's key follows it, and words asked to be figures are said to be words", J([k2.words, k2.source]));
  const old = Object.assign({}, a); delete old.words; const ad2 = IN.page.add(old, IN.page.align(old, await rd("c.csv", "Month,Team,Cost\n" + A.slice(0, 12).join("\n") + "\n")).data);
  check(!ad2.words || !("m0" in ad2.words), "DC2: rows added to a source that kept no words before: nothing is said rather than half of it");
}

// a column with two units (step SV1, IN2): its cells hold something, and nothing of them is a sum
{ const T = { cols: ["d0", "m0"], dims: { d0: ["a", "b", "c"] }, sums: ["m0"], labels: { d0: "Item", m0: "Weight" }, month: "", rows: [[0, null], [1, null], [2, null]], mixed: { m0: { u: ["kg", "g"], w: ["1 kg", "500 g", null] } } }, c = P.of(T).by.m0; check(c.empty === 1 && c.given === 2 && c.sum === null && c.mean === null && JSON.stringify(P.rows(T, "m0", "empty")) === "[2]", "a column with two units: two of its three cells are filled, one is empty, and there is no sum", JSON.stringify([c, P.rows(T, "m0", "empty")])); }

// 5. the sample company's eight files and the untidy files, read by the page's own reader
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portal-profile-"));
execFileSync("python3", [path.join(ROOT, "tests", "messy.py"), dir], { stdio: "ignore" });
const BR = path.join(ROOT, "sample", "brenvo", "files");
const files = fs.readdirSync(BR).sort().map((n) => path.join(BR, n)).concat(fs.readdirSync(dir).filter((n) => !/\.expected\.json$/.test(n)).sort().map((n) => path.join(dir, n)));
let readN = 0, off = [], brn = 0, took = "";
for (const f of files) {
  let got = null; try { got = await IN.any(path.basename(f), new Uint8Array(fs.readFileSync(f))); } catch (e) { got = null; }
  if (!got || !got.data || !got.data.rows) { if (f.startsWith(BR)) off.push(path.basename(f) + " not read"); continue; }
  readN++; if (f.startsWith(BR)) brn++;
  const d = got.data, t0 = performance.now(), p1 = P.of(d), ms = performance.now() - t0, name = path.basename(f);
  if (name === "sales-orders.xlsx") took = d.rows.length.toLocaleString("en") + " rows by " + d.cols.length + " columns in " + Math.round(ms) + " ms";
  if (J(P.of(d)) !== J(p1)) off.push(name + " not the same twice");
  if (p1.n !== d.rows.length || p1.cols.length !== d.cols.length) off.push(name + " rows or columns");
  p1.cols.forEach((x) => {
    if (x.empty + x.given !== x.n) off.push(name + " " + x.key + " empty + given");
    if (x.kind === "dim" && x.top.reduce((s, t) => s + t.n, 0) + x.blank.reduce((s, b) => s + b.n, 0) > x.n) off.push(name + " " + x.key + " commonest");
    if (x.kind === "dim" && x.distinct + x.blank.length > d.dims[x.key].length) off.push(name + " " + x.key + " values");
    if (x.kind === "month" && x.months.reduce((s, m) => s + m[1], 0) !== x.given) off.push(name + " months");
    if ((x.kind === "sum" || x.kind === "avg") && x.given && !(x.min <= x.mean + 1e-9 && x.mean <= x.max + 1e-9 && x.below + x.zero <= x.given)) off.push(name + " " + x.key + " range");
  });
  const q = P.quality(d, { profile: p1 }); if (q.some((x) => !P.say(x) || !P.say(x).text) || J(q) !== J(P.quality(d))) off.push(name + " quality");
  if (p1.cols.some((x) => typeof P.line(x) !== "string")) off.push(name + " line");
}
fs.rmSync(dir, { recursive: true, force: true });
check(!off.length && brn === 8 && readN > 8, "the sample company's eight files and the untidy files (" + readN + " read as a table): the same table gives the same profile, empty and given add up to the rows, the commonest, the months and the range hold, every finding has its words", off.slice(0, 8).join(", "));
console.log("  note  the largest sample file's profile: " + took);

// 6. where it is asked: About this data asks it, reads no table itself, and the page carries it before the engine
const RD = read("templates", "views", "lib", "widgets", "reading.js"), SH = read("templates", "shell.html");
const body = (name) => { const i = RD.indexOf("  function " + name + "("), j = RD.indexOf("\n  }\n", i); return i < 0 ? "" : RD.slice(i, j); };
check(/PORTAL\.profile\.quality\(/.test(body("quality")) && /PORTAL\.profile\.say\(/.test(body("quality")) && !/rows\.forEach|for \(var i = 0; i < n/.test(body("quality")) && !/rows\.forEach/.test(body("dictOf")) && /profOf\(\)/.test(body("dictOf")),
  "About this data's Quality and Dictionary ask the one profile and walk no row themselves");
check(!/EMPTYNAME\s*=/.test(RD) && /PORTAL\.ledger\.once\(rows, "profile"/.test(RD) && !/profOf\(\)/.test(body("quality")) && /PORTAL\.ledger\.twice\(rows\)/.test(RD), "the names that say nothing are the profile's alone; the profile is asked once per list of lines and never by what a page counts as it draws, the lines twice stay the ledger's count");
check(SH.indexOf("/*@include profile.js*/") > 0 && SH.indexOf("/*@include profile.js*/") < SH.indexOf("/*@include views/lib/widgets.js*/") && SH.indexOf('id="view-lib-kpi"') < SH.indexOf("/*@include profile.js*/") && SH.split("/*@include profile.js*/").length === 2,
  "the page carries the profile once, in the engine's own script before the engine (so a downloaded file's engine has it too)");

console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
