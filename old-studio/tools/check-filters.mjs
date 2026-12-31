// What a filter is (step FL1): node tools/check-filters.mjs
// templates/filters.js (PORTAL.filters), pure: every rule against an answer worked out here another way, line by line, on made-up orders.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const T = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "templates"), read = (f) => fs.readFileSync(path.join(T, f), "utf8");
let bad = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said === undefined ? "" : "  (" + J(said) + ")")); if (!ok) bad++; };
const G = {}; new Function("PORTAL", "window", read("exact.js") + read("exact.for-ground-counting.js"))(G, { PORTAL: G }); new Function("PORTAL", "window", read("filters-filter-said-words.js") + read("filters.js"))(G, { PORTAL: G }); const F = G.filters, is = (a, b, name) => check(J(a) === J(b), name, a);
check(!/document|localStorage|Date|window|innerHTML|kpiHost/.test((read("filters.js") + read("../../packages/ground-counting/src/filters.ts")).replace(/^\s*\/\/.*$/gm, "")), "it reads no page, no store and no clock");

// ---- one cleaner
is(F.clean(["b", "a", "b", null, {}]), ["b", "a"], "a plain list stays a list, each name once"); is(F.clean([]), null, "an empty list is no filter");
is(F.clean({ in: ["a"] }), ["a"], "a rule that only names is the plain list it was before"); is(F.clean({ in: ["a", ""], not: 1, zz: 4 }), { in: ["a", ""], not: 1 }, "all but these, the empty value among them; what is not known goes");
is(F.clean({ not: 1 }), null, "all but nothing is no filter"); is(F.clean({ hold: "  berg <b>\n", begin: "", top: 3.2, by: "m0" }), { hold: "berg b", top: 3, by: "m0" }, "words are one line, never markup");
is(F.clean({ last: 3, of: "month", back: 0, hold: "x" }), { last: 3, of: "month" }, "a time holds nothing else"); is([F.clean({ last: 3, of: "decade" }), F.clean({ last: 0, of: "month" }), F.clean({ last: "3", of: "month" })], [null, null, null], "a time that is not one is no filter");
is(F.clean({ min: 5, max: 1 }), { min: 1, max: 5 }, "two ends the wrong way round are turned"); is([F.clean({ min: NaN }), F.clean({ min: "7" }), F.clean({ most: -2 }), F.clean("x"), F.clean(null)], [null, null, null, null, null], "what is no figure is no filter");
is(F.clean({ min: 0 }), { min: 0 }, "at least nought is a filter"); const many = [{ in: ["a"], not: 1 }, { last: 1, of: "year", back: 1, in: ["2025-03"] }, { most: 10 }, { over: 1 }, { begin: "a", lack: "b", top: 5 }];
check(many.every((v) => J(F.clean(JSON.parse(J(F.clean(v))))) === J(F.clean(v))), "cleaned, kept and cleaned again, a rule is the same");

// ---- a time counted from the data
const MS = []; for (let y = 2025; y <= 2026; y++) for (let m = 1; m <= 12; m++) if (y < 2026 || m <= 11) MS.push(y + "-" + String(m).padStart(2, "0"));
const by = (l) => Object.fromEntries(F.times(l).map((t) => [t[0], F.months(t[2], l).join()]));
is(by(MS), { m0: "2026-11", m1: "2026-10", m3: "2026-09,2026-10,2026-11", q0: "2026-10,2026-11", y0: MS.slice(12).join(), y1: MS.slice(0, 12).join() }, "the ready choices, from the newest month of the data");
{ const L = MS.concat("2026-12", "2027-01"), g = by(L); is([g.m0, g.m1, g.m3, g.q0, g.y0], ["2027-01", "2026-12", "2026-11,2026-12,2027-01", "2027-01", "2027-01"], "a newer file with January in it moves each on by itself"); is(g.y1, L.slice(12, 24).join(), "and Last year is the whole year before"); }
is(by(["2026-01", "2026-03"]).m3, "2026-01,2026-03", "a month the data has no row of is no month of it"); is([by([]).m0, by(["2026-03"]).y1, F.span({ last: 1, of: "month" }, [])], ["", "", null], "no months, or none so far back: nothing");
is(F.span({ last: 3, of: "month" }, ["2026-01"]), ["2025-11", "2026-01"], "its span is the calendar's, over a new year"); is([F.span({ last: 1, of: "year" }, MS), F.span({ last: 1, of: "year", back: 1 }, MS)], [["2026-01", "2026-11"], ["2025-01", "2025-12"]], "a time so far ends with the newest month, one that is over with its own"); is(F.times(["2026-03"]).map((t) => t[3]), [1, 0, 1, 1, 1, 0], "each choice says how many months it has");
is(F.months({ last: 1, of: "year", in: ["2026-02", "2025-02"] }, MS), ["2026-02"], "a month chosen of a time holds only inside it");

{ const L = MS.concat("2026-12", "2027-01", "2027-12"), at = (id) => F.months(F.times(L)[id][2], L, "2026-11"); is([at(0), at(1), at(2), at(4)], [["2026-11"], ["2026-10"], ["2026-09", "2026-10", "2026-11"], MS.slice(12)], "data that reaches past the present month (a plan) is counted from the present one"); is(F.months(F.times(MS)[0][2], MS, "2027-05"), ["2026-11"], "data that ends earlier keeps its own newest month"); }

// ---- the rows, against a list worked out line by line
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, TOWN = ["Heidelberg", "Bergen", "Rome", "", "Nuremberg", "Paris"], KIND = ["Lamp", "Desk lamp", "Shade"];
const R = Array.from({ length: 800 }, () => [Math.floor(rnd() * 6), Math.floor(rnd() * 3), MS[Math.floor(rnd() * 23)], rnd() < 0.05 ? null : Math.round(rnd() * 200000) / 100, Math.floor(rnd() * 9)]);
const C = { town: 0, kind: 1, month: 2, sales: 3, units: 4 }, NAMES = { town: TOWN, kind: KIND }, val = (r, m) => r[C[m]], io = (o) => Object.assign({ F: {}, months: () => MS, names: (k) => NAMES[k], rows: R, of: (r, k) => r[C[k]], val, by: (k) => (r) => r[C[k || "sales"]] || 0 }, o);
const through = (W, plain) => { const s = F.settle(W, io({ F: plain || {} })); return R.filter((r) => Object.keys(s.F).every((k) => s.F[k][r[C[k]]]) && F.inside(s.X, (m) => val(r, m))); };
const eq = (W, fn, name, plain) => { const a = through(W, plain), b = R.filter(fn); check(a.length === b.length && a.every((r, i) => r === b[i]), name, [a.length, b.length]); return a; };
const town = (r) => TOWN[r[0]];
eq({ town: { hold: "BERG" } }, (r) => /berg/i.test(town(r)), "contains, large and small letters alike"); eq({ town: { begin: "berg" } }, (r) => /^berg/i.test(town(r)), "begins with"); eq({ town: { lack: "berg" } }, (r) => !/berg/i.test(town(r)), "does not contain: an empty one is in");
eq({ town: { in: ["Rome", ""], not: 1 } }, (r) => town(r) !== "Rome" && town(r) !== "", "all but these, the empty one among them"); eq({ town: { begin: "b", hold: "g", in: ["Rome"], not: 1 } }, (r) => town(r) === "Bergen", "the parts of a rule hold together");
eq({ town: { hold: "zz" } }, () => false, "a rule no name fits lets no row through"); eq({ month: { last: 3, of: "month" } }, (r) => r[2] >= "2026-09", "a time narrows by its months");
eq({ sales: { min: 1000 } }, (r) => r[3] !== null && r[3] >= 1000, "at least: the end counts, an empty cell is no figure"); eq({ sales: { min: R[3][3], max: R[3][3] } }, (r) => r[3] === R[3][3], "from and to, both counted"); eq({ units: { max: 0 } }, (r) => r[4] === 0, "at most nought keeps the noughts");
eq({ town: { hold: "berg" }, sales: { min: 500 } }, (r) => /berg/i.test(town(r)) && r[3] >= 500 && r[1] === 1, "rules and a plain list together", { kind: { 1: 1 } });
{ const l = R.filter((r) => r[1] === 0), s = l.map((r) => r[3]).filter((x) => x !== null).sort((a, b) => b - a); eq({ sales: { most: 10 } }, (r) => r[1] === 0 && r[3] !== null && r[3] >= s[9], "the ten largest among the rows the other filters leave", { kind: { 0: 1 } });
  const c = l.reduce((a, r) => a + (r[3] === null ? 0 : Math.round(r[3] * 100)), 0) / 100 / s.length; eq({ sales: { over: 1 } }, (r) => r[1] === 0 && r[3] !== null && r[3] > c, "above their average, an empty cell left out of it", { kind: { 0: 1 } });
  const t = {}; l.forEach((r) => { t[r[0]] = (t[r[0]] || 0) + Math.round((r[3] || 0) * 100); }); const two = Object.keys(t).sort((a, b) => t[b] - t[a]).slice(0, 2); eq({ town: { top: 2 } }, (r) => r[1] === 0 && two.includes(String(r[0])), "the two members with the most among them", { kind: { 0: 1 } });
  const u = {}; R.forEach((r) => { u[r[0]] = (u[r[0]] || 0) + r[4]; }); const one = Object.keys(u).sort((a, b) => u[b] - u[a])[0]; eq({ town: { top: 1, by: "units" } }, (r) => String(r[0]) === one, "by another figure when it says so"); }
check(J(through({ town: { top: 2 }, sales: { most: 50 } })) === J(through({ sales: { most: 50 }, town: { top: 2 } })), "the order of the filters never matters");
{ const s = F.settle({ sales: { most: 10 } }, io({ rows: [] })); check(!F.inside(s.X, () => 5), "the largest of nothing is nothing"); }
{ const plain = { town: { 1: 1 } }; check(F.settle({}, io({ F: plain })).F.town === plain.town, "a plain list goes through as it is: an old filter reads as before"); }

check(F.fits({ in: [""], not: 1 }, "Rome") && !F.fits({ in: [""], not: 1 }, "Not given") && !F.fits({ in: ["Not given"], not: 1 }, "") && F.fits({ hold: "given" }, "Not given") && F.fits({ hold: "given" }, "") && !F.fits({ in: ["Not given"] }, "Rome"), "an empty cell, named Not given or not, is one value, found by the words it is shown with");

// ---- letters with their accents or without; ties at the last place; what a downloaded page is handed
check(F.fits({ hold: "zur" }, "Z\u00fcrich") && F.fits({ begin: "SAO" }, "S\u00e3o Paulo") && F.fits({ hold: "\u00fc" }, "Zurich") && !F.fits({ lack: "koln" }, "K\u00f6ln"), "accents do not count, whichever side holds them");
{ const rows = [[0, 5], [1, 5], [2, 9], [3, 5], [4, 1]], of = { F: {}, months: () => [], names: () => ["a", "b", "c", "d", "e"], rows, of: (r) => r[0], val: (r) => r[1], by: () => (r) => r[1] }, a = F.settle({ n: { top: 2 } }, of), b = F.settle({ v: { most: 2 } }, of);
  is([Object.keys(a.F.n).join(""), a.T.n, a.F0.n === undefined, b.X.v.lo, b.T.v, "v" in b.X0], ["0123", 4, true, 5, 4, false], "all that tie at the last place stay, for names as for figures; how many is said, and what stood before the ranking is handed on");
  is([F.says({ top: 2 }, { kept: 4 }), F.says({ most: 2 }, { kept: 4 }), F.says({ top: 2 }, { kept: 2 })], ["the 2 largest, 4 with ties", "the 2 largest, 4 with ties", "the 2 largest"], "and said, where it is more than asked"); }

// ---- days (step FL2, D39 and B25; the cases and their answers: docs/briefs/FL2-cases.md, part 1). Each amount is a power of two, so a sum says which rows were counted
{ const DAYS = [["2024-01-31", 1], ["2024-02-28", 2], ["2024-02-29", 4], ["2024-03-01", 8], ["2024-11-30", 16], ["2024-12-01", 32], ["2024-12-29", 64], ["2024-12-30", 128], ["2024-12-31", 256, 0.98], ["2025-01-01", 512], ["2025-01-02", 1024], ["n/a", 2048], ["", 4096], ["TBC", 8192]];
  const no = (t) => Math.round(Date.parse(t + "T00:00Z") / 864e5) + 25569, L = DAYS.map(([d, a, h]) => [/^\d/.test(d) ? no(d) + (h || 0) : d, a]), day = (v) => (typeof v === "number" ? v : null);
  const sum = (v, top = "2025-01-02", now = "2026-12-26", l = L) => { const f = F.sieve(F.clean(v), { day, top, now }); return l.filter((r) => f(r[0])).reduce((a, r) => a + r[1], 0); };
  let off = 0; for (let n = 1; n < 90000; n += 7) if (F.dayNo(new Date((n - 25569) * 864e5).toISOString().slice(0, 10)) !== n) off++; is([off, F.dayNo("2024-02-30"), F.dayNo("2023-02-29"), F.dayNo("2100-02-29"), F.dayNo("2000-02-29") === no("2000-02-29")], [0, null, null, null, true], "a day's number is the calendar's, and a day it has not is none");
  is(Object.fromEntries(F.ready("2025-01-02", "2026-12-26").map((t) => [t[1], sum(t[2])])), { "Newest day": 1024, "The day before": 512, "This week": 1920, "Last week": 64, "Last 7 days": 1984, "This month": 1536, "Last month": 480, "Last 3 months": 2032, "This quarter": 1536, "Last quarter": 496, "This year so far": 1536, "Last year": 511 }, "the ready times of a column of days, a week over the new year among them; never Today for a day that is not");
  is(F.ready("2026-12-26", "2026-12-26").slice(0, 2).map((t) => t[1]), ["Today", "Yesterday"], "and Today where it is today");
  is([["2024-02-29", "2024-02-29"], ["2024-02-28", "2024-03-01"], ["2024-12-31", "2025-01-01"], ["2024-12-30", ""], ["", "2024-02-29"], ["2025-01-01", "2024-12-31"], ["2024-12", "2024-12"]].map(([from, to]) => sum({ from, to })), [4, 14, 768, 1920, 7, 768, 480], "from one day to another: both ends count, with their hours, either end open, turned round, a month by itself");
  is([F.clean({ from: "2024-02-30" }), F.clean({ from: "2024-02-30", to: "2024-03-01" })], [null, { to: "2024-03-01" }], "a day the calendar has not is no end");
  is(sum({ last: 1, of: "month", back: 1 }, "2025-02-03", "2026-12-26", L.concat([[no("2025-02-03"), 16384]])), 1536, "a newer file moves last month on by itself"); is([sum({ last: 1, of: "week" }, "2027-03-01", "2025-01-02"), sum({ last: 1, of: "year" }, "2027-03-01", "2025-01-02")], [1920, 1536], "data that goes past today is counted from today");
  const m = F.sieve({ from: "2025-01-01", to: "2025-01-31" }, { day: (v) => v }), q = F.sieve({ last: 1, of: "quarter" }, { day: (v) => v, top: "2025-02-01", now: "" }); is([m("2025-01"), m("2025-Q1"), q("2025-Q1"), m("2024-12")], [true, false, true, false], "a month or a quarter by itself stands in a time that holds all of it");
  is([{ from: "2025-01-01", to: "2025-01-02" }, { from: "2025-01-02", to: "2025-01-02" }, { from: "2025-01-02" }, { to: "2025-01-02" }].map((v) => F.says(v, { day: (t) => "<" + t + ">" })), ["<2025-01-01> to <2025-01-02>", "<2025-01-02>", "from <2025-01-02>", "up to <2025-01-02>"], "said"); is([F.says({ last: 1, of: "day" }, { old: true }), F.says({ last: 1, of: "day" }, {}), F.says({ last: 2, of: "week" }, {})], ["Newest day", "Today", "Last 2 weeks"], "and what moves on"); }
// ---- conditions of a sheet's cells (step FL2, D38; part 2 of the cases)
{ const N = [["Berlin", 1], ["berlin-mitte", 2], ["Bern", 4], ["K\u00f6ln", 8], ["Koln", 16], ["", 32], ["Hamburg", 64]], sum = (v) => { const f = F.sieve(F.clean(v), { name: (x) => x }); return N.filter((r) => f(r[0])).reduce((a, r) => a + r[1], 0); };
  is([{ begin: "ber" }, { hold: "burg" }, { end: "LN" }, { end: "n" }, { lack: "ber" }, [""]].map(sum), [7, 64, 24, 29, 120, 32], "begins with, contains, ends with, does not contain, is empty; an empty cell shows nothing, so it ends with nothing");
  const V = [100, -50, 0, null, null, 200, 200, 300], A = { val: (x) => x, name: String }, n = (v) => { const f = F.sieve(F.clean(v), A); return V.filter(f).length; }, k = (v, l = V) => { const r = F.rank(v, l.map((x, i) => i), { ...A, at: (i) => l[i] }); return [l.filter((x, i) => r.ok(i)).length, r.kept]; };
  is([n({ min: 100 }), n({ max: 0 }), n({ min: 0, max: 200 }), n({ min: 200, max: 0 })], [4, 2, 4, 4], "at least, at most, between, the ends turned; no figure passes none"); is([k({ over: 1 })[0], k({ most: 2 }), k({ over: 1 }, [100, -50, 0])[0]], [3, [3, 3], 1], "above average and the largest, among the rows it is given");
  const t = F.rank({ top: 2 }, N.map((r, i) => i), { name: (x) => x, at: (i) => N[i][0], by: (i) => N[i][1] }); is(N.filter((r, i) => t.ok(i)).map((r) => r[0]), ["", "Hamburg"], "the names with the most, by the figure beside them"); }

// ---- in words
const say = (v) => F.says(F.clean(v), { month: (m) => "<" + m + ">", num: (n) => n.toLocaleString("en-US"), by: (k) => ({ m0: "Sales" })[k] });
is([say({ last: 3, of: "month" }), say({ last: 1, of: "year" }), say({ last: 2, of: "quarter" }), say({ last: 1, of: "year", in: ["2026-02"] })], ["Last 3 months", "This year so far", "Last 2 quarters", "This year so far, <2026-02>"], "a time in words");
is([say({ min: 1000 }), say({ max: 5 }), say({ min: 1000, max: 2000 }), say({ most: 10 }), say({ over: 1 })], ["at least 1,000", "at most 5", "1,000 to 2,000", "the 10 largest", "above average"], "a figure in words");
is([say({ in: ["a", ""], not: 1 }), say({ in: ["a", "b", "c"], not: 1 }), say({ hold: "berg" }), say({ begin: "B", lack: "x" }), say({ top: 3, by: "m0" })], ["all but a, Not given", "all but 3 chosen", "contains \u201cberg\u201d", "begins with \u201cB\u201d, does not contain \u201cx\u201d", "the 3 largest by Sales"], "words in words");
check(F.same(["a", "b"], { in: ["b", "a"] }) && !F.same(["a"], { in: ["a"], not: 1 }) && F.same(null, []) && F.same({ last: 1, of: "year" }, { of: "year", last: 1, back: 0 }), "two filters are the same by what they say");
is([F.called("Not given", ["Rome", "Not given"]), F.called("", []), F.called("Not given", ["Not given", F.TYPED]), F.called(F.TYPED, ["Not given", F.TYPED]), F.called("Rome", [])], ["Not given", "Not given", "Not given (empty)", "Not given", "Rome"], "the words Not given a person typed are a name of their own; the empty one then says that it is empty (step FL1b)");
check(F.bare(F.TYPED) !== "" && F.fits({ in: [""], not: 1 }, F.TYPED) && !F.fits({ in: [""], not: 1 }, "Not given") && F.fits({ hold: "given" }, F.TYPED), "Empty only leaves the typed words out, and Contains finds them");
is([F.away(F.AWAY + "Oslo"), F.away("3"), F.away(3), F.away("~")], ["Oslo", null, null, null], "a name only another source has is no member of this one");
// ---- a tile's own filters, one rule for the app and a downloaded page (step VF1)
{ const D = { d0: ["Pens", "Pencils", "Ink", ""], d1: ["North", "South"] }, col = { d0: 0, d1: 1, month: 2, m0: 3 }, rows = [[0, 0, "2026-01", 5], [0, 1, "2026-02", 9], [1, 0, "2026-02", 7], [2, 0, "2026-03", 8], [2, 1, "2026-03", null], [3, 1, "2026-03", 4]], asked = [];
  const io = { has: (k) => k in col, col: (k) => col[k], label: (k) => ({ d0: "Kind", d1: "Side", month: "Month", m0: "Sales" })[k], many: () => "kinds", called: (k, n) => (k === "month" ? "<" + n + ">" : n), words: (k, v) => F.says(v, {}), find: (k, n) => { if (k === "month") return /^2026-0[1-3]$/.test(n) ? n : null; const i = D[k].indexOf(n); return i < 0 ? null : i; },
    once: (r, key, work) => { asked.push(key); return work(); }, rules: (r) => ({ F: {}, rows: r, months: () => ["2026-01", "2026-02", "2026-03"], names: (k) => D[k] || [], of: (x, k) => x[col[k]], val: (x, k) => x[col[k]], by: () => (x) => x[3] || 0 }) }, own = (f, xf) => { const o = F.own(rows, f, xf, io); return [o.rows.map((r) => rows.indexOf(r)), o.said, o.dead, o.miss]; };
  { const g = (xf) => { const o = F.own(rows, {}, xf, io); return [o.rows.length === rows.length, o.gone]; };      // a name it leaves out that the data does not have (step R-Filter-1, F638)
    is([g({ d0: ["Gone", "0.25"] }), g({ d0: ["Pens"] }), g({ d0: ["Pens", "Gone"] }), g({ d9: ["Gone"] })], [[true, 2], [false, 0], [false, 1], [true, 0]], "the names left out that are not in the data are counted, and no other one is left out for them");
    is([F.goneSaid(1), F.goneSaid(3)], ["1 value it leaves out is not in this data", "3 values it leaves out are not in this data"], "how many, in words"); }
  is(own({ d0: ["Pens", "Ink", "Gone"] }), [[0, 1, 3, 4], ["Kind: Pens, Ink"], [], 1], "a plain list, a name that is gone counted");
  is(own({ d0: { begin: "Pen" }, d1: ["South"] }), [[1], ["Kind: begins with \u201cPen\u201d", "Side: South"], [], 0], "a rule by words and a list together");
  is([own({ d0: { in: ["Pens"], not: 1 } })[0], own({ d0: { hold: "given" } })[0], own({ month: { last: 2, of: "month" } })[0], own({ m0: { min: 7 } })[0]], [[2, 3, 4, 5], [5], [1, 2, 3, 4, 5], [1, 2, 3]], "all but one, an empty cell by its words, a time, a figure: a blank passes no figure");
  is([own({ d0: { top: 1 } })[0], own({ d0: { top: 1 }, d1: ["North"] })[0], own({ m0: { most: 2 } })[0]], [[0, 1], [3], [1, 3]], "the largest are counted among what the plain lists leave");
  is([own({}, { d0: ["Ink"] }), own({ d0: { begin: "Pen" } }, { d0: ["Pens"] })[0], own({ d0: ["Gone"] }), own({ d1: { hold: "west" } })[0]], [[[0, 1, 2, 5], [], [], 0], [2], [[0, 1, 2, 3, 4, 5], [], ["Kind"], 1], []], "members left out; a list that names nothing in the data is said; a rule nothing fits leaves nothing");
  check(asked.includes("own|0:0,2") && asked.some((k) => /^rule\|/.test(k)) && asked.includes("xf|0:2"), "each list of rows is asked for by its own key, so the same rows and filter are the same list"); }
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
