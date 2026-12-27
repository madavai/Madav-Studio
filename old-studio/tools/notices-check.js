// The line under a chart says what a person works out from the chart's own rows (step FF3; observation 553, point F698). Made-up files whose months, quarters and years jump, drop,
// set a record, break off, stop short and have gaps are brought in; a dashboard of every form with a line stands on each, by day, week, month, quarter, year, a year beside another and
// by a name, with one and several measures, a rate, figures below nought, blanks, calculations and filters of its own; so do charts of another source and a slide with its show. Every
// line that shows is taken apart (its kind, its period, its figure, its per cent, its count) and held against the one worked out HERE, from the file's own rows, by a way that shares no
// code with the app: under no filter, under the page's, in the downloaded page, in French and Spanish. Run by tests/test_notices.py (a browser).
//   node tools/notices-check.js [<page>] [--only <a file's name>] [--say]
"use strict";
const { chromium } = require("playwright"), ARGS = process.argv.slice(2), take = (k) => { const i = ARGS.indexOf(k); return i < 0 ? "" : ARGS.splice(i, 2)[1]; }, ONLY = take("--only"), SI = ARGS.indexOf("--say"), SAY = SI >= 0 && !!ARGS.splice(SI, 1);
const MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "), DAY = 864e5, two = (n) => String(n).padStart(2, "0"), iso = (d) => d.toISOString().slice(0, 10);

// ---- the files. North has every month; South stops three before the end; West has no row in every third month; East comes with the last month alone; "None" is blank throughout
const REG = ["North", "South", "West", "East"], KIND = ["Pens", "Ink"];
function file(o) {      // `n` months, a row on each of `days` (else the month alone); or every date of `dates`. `until`: the last month with actual figures, the budget goes on. `plain`: every region every month. `free`: laid out by hand, tiles over each other
  const out = [[o.days || o.dates ? "Date" : "Month", "Region", "Kind", "Quarter", "Shipped", "Sales", "Budget", "Rate %", "Gain", "Some", "Shop"]], [y0, m0] = o.from; let at = 0;
  const when = o.dates ? o.dates().map((s) => [(+s.slice(0, 4) - y0) * 12 + +s.slice(5, 7) - m0, +s.slice(8), s]) : [].concat(...Array.from({ length: o.n }, (_, i) => (o.days ? (i === o.n - 1 ? o.days : [3, 11, 19, 28]) : [0]).map((d) => [i, d]))), n = when[when.length - 1][0] + 1;
  when.forEach(([i, d, s]) => { const y = y0 + Math.floor((m0 - 1 + i) / 12), m = (m0 - 1 + i) % 12 + 1, last = i === n - 1, k = o.shape(s || i, n), ahead = o.until !== undefined && i > o.until;
    REG.forEach((r, a) => { if (!o.plain && ((r === "South" && i > n - 4) || (r === "West" && i % 3 === 1 && !last) || (r === "East" && !last && !ahead))) return;
      KIND.forEach((q, b) => { at++; const base = 900 + a * 230 + b * 170 + (at * 37 % 23), v = Math.round(base * k * (r === "West" && last && !o.plain ? 2.6 : 1)), x = (t) => (ahead ? "" : t), ship = iso(new Date(Date.UTC(y, m - 1, o.ship || d || 1 + (at * 5) % 27)));
        out.push([y + "-" + two(m) + (d ? "-" + two(d) : ""), r, q, y + " Q" + Math.ceil(m / 3), ship, x(v), Math.round(base * 1.04), x(Math.round(20 + (at * 7) % 11 + (last ? o.rate || 0 : 0)) + "%"), x(Math.round(v - base * 1.3)), x(r === "North" && i === 2 ? "" : i % 4 === 2 && q === "Ink" ? "" : Math.round(v / 3)), "Shop " + two(1 + at * 7 % 16)]); }); }); });
  return out;
}
// the days from one to another but those left out: `off` a weekday (0 Sunday), or a day by its own word
const daily = (a, b, off) => { const l = []; for (let t = Date.parse(a); t <= Date.parse(b); t += DAY) { const s = iso(new Date(t)); if (!off(s, new Date(t).getUTCDay())) l.push(s); } return l; };
// eight days a month, its last one among them, and the very last day of the file
const MARKS = (a, b, off) => daily(a, b, (s) => !!(off && off(s)) || (s !== b && [1, 5, 9, 13, 17, 21, 25].indexOf(+s.slice(8)) < 0 && iso(new Date(Date.parse(s) + DAY)).slice(8) !== "01")), CLOSED = (s) => s.slice(5) > "12-22", grown = (by) => (s) => Math.pow(by, (+s.slice(0, 4) - 2025) * 12 + +s.slice(5, 7) - 1);
const flat = (i) => 1 + (i % 4) * 0.03;
const FILES = [
  { name: "jumps", from: [2025, 1], n: 24, shape: (i, n) => flat(i) * (i === n - 1 ? 2.1 : 1), rate: 30 },
  { name: "quarter jumps", from: [2025, 1], n: 24, shape: (i, n) => flat(i) * (i > n - 4 ? 1.9 : 1) },
  { name: "drops and stops short", from: [2024, 7], n: 28, shape: (i, n) => flat(i) * (i === n - 1 ? 0.35 : i > n - 5 ? 1.7 : 1) },
  { name: "a record", from: [2026, 1], n: 8, shape: (i, n) => (i === n - 1 ? 1.3 : 0.8 + (i % 3) * 0.2) },
  { name: "a rise breaks", from: [2026, 2], n: 5, shape: (i, n) => (i === n - 1 ? 1.5 : 1 + i * 0.2) },
  { name: "days, the month not over", days: [2, 6, 10], from: [2025, 3], n: 22, shape: (i, n) => flat(i) * (i === n - 2 ? 2.2 : 1) },
  { name: "years", from: [2021, 1], n: 72, shape: (i, n) => flat(i) * (i >= n - 12 ? 1.8 : 1) },
  // actual figures to July, the budget to December: the third quarter, the year and what is worked out from the two are not over
  { name: "a plan ahead of the actuals", from: [2024, 1], n: 36, until: 30, free: 1, shape: (i) => flat(i) }, { name: "a plan ahead, a quarter over", from: [2024, 1], n: 36, until: 29, shape: (i) => flat(i) * (i > 26 && i < 30 ? 1.8 : 1) },
  // by week, shut on Sundays, to a Wednesday: one short week at Christmas makes no custom of it; a week that ends on a Wednesday every month does
  { name: "weeks, one of them short", from: [2025, 2], dates: () => daily("2025-02-03", "2026-08-12", (s, w) => w === 0 || (s > "2025-12-24" && s < "2026-01-01")).filter((s, i) => i % 2 === 0 || s > "2026-08-01" || s.slice(5, 7) === "12"), shape: () => 1 },
  { name: "weeks, often short", from: [2025, 2], dates: () => daily("2025-02-03", "2026-08-12", (s, w) => w === 0 || (w > 3 && Math.floor(Date.parse(s) / DAY / 7) % 4 === 0)).filter((s, i) => i % 2 === 0 || s > "2026-08-01"), shape: (s) => (s > "2026-08-09" ? 6 : 1) },
  { name: "working days, a month over", from: [2025, 1], dates: () => daily("2025-01-02", "2026-05-29", (s, w) => w === 0 || w === 6).filter((s, i, l) => i % 3 === 0 || !l[i + 1] || l[i + 1].slice(0, 7) !== s.slice(0, 7)), shape: (s) => (s > "2026-05" ? 2.4 : 1) },
  // (the 1st of each month is read as the month itself; the 15th in Shipped is a day)
  { name: "one date a month", ship: 15, from: [2025, 1], dates: () => Array.from({ length: 17 }, (_, i) => iso(new Date(Date.UTC(2025, i, 1)))), shape: (s) => (s > "2026-05" ? 2.4 : 1) },
  // the last period not over: what is high already is said of it, what is low waits; the one before is no record beside a taller bar
  { name: "a growing shop, to the 29th", plain: 1, from: [2025, 1], dates: () => MARKS("2025-01-01", "2026-12-29"), shape: grown(1.04) }, { name: "a growing shop, twice as good to the 20th", plain: 1, from: [2025, 1], dates: () => MARKS("2025-01-01", "2026-12-20"), shape: (s) => grown(1.04)(s) * (s > "2026-12" ? 3 : 1) },
  { name: "a growing shop, to 12 November", plain: 1, from: [2025, 1], dates: () => MARKS("2025-01-01", "2026-11-12"), shape: grown(1.05) }, { name: "a shrinking shop, to the 29th", plain: 1, from: [2025, 1], dates: () => MARKS("2025-01-01", "2026-12-29"), shape: grown(0.96) },
  { name: "a best month, then a part of one", plain: 1, from: [2025, 1], dates: () => MARKS("2025-01-01", "2026-12-12"), shape: (s) => (s.slice(0, 7) === "2026-11" ? 1.3 : s > "2026-12" ? 1.36 : 0.9 + (+s.slice(5, 7) % 3) * 0.15) },
  { name: "closed from 23 December, two years", plain: 1, from: [2025, 1], dates: () => MARKS("2025-01-01", "2026-12-22", CLOSED), shape: (s) => (s > "2026-12" ? 3 : 1) }, { name: "closed from 23 December, five years", plain: 1, from: [2022, 1], dates: () => MARKS("2022-01-01", "2026-12-22", CLOSED), shape: (s) => (s > "2026-12" ? 3 : 1) },
  { name: "one small loss", from: [2026, 1], n: 5, shape: (i) => [1, 1.2, -0.05, 1.1, 9][i] }, { name: "gains and losses", from: [2026, 1], n: 7, shape: (i) => [1, -1.1, 1.3, -0.9, 1, -0.8, 9][i] },
  { name: "one month alone", from: [2026, 5], n: 1, shape: () => 1 }];
const COL = { month: 0, d0: 1, d1: 2, d2: 3, d3: 4, m0: 5, m1: 6, m2: 7, m3: 8, m4: 9, d4: 10 };
const LONE = ["figure", "spark", "score"], OVER = ["columns", "bars", "line", "area", "table"], NAMED = ["columns", "bars", "pie", "ring", "treemap", "funnel", "pareto", "table", "radar"];
const TILES = (() => { const l = [], P = (x) => l.push(Object.assign({ m: "m0", dims: [], split: "" }, x)); LONE.forEach((form) => P({ form }));
  OVER.forEach((form) => { P({ form, dims: ["month"] }); ["q", "y"].forEach((g) => P({ form, dims: ["month"], pg: { month: g } })); }); ["d", "w", "m", "q", "y"].forEach((g, i) => P({ form: OVER[i % 4], dims: ["d3"], pg: g === "m" ? undefined : { d3: g } }));
  ["columns", "line", "radar"].forEach((form) => P({ form, dims: ["month"], split: "month", sy: 1 })); P({ form: "columns", dims: ["month"], split: "month", sy: 1, pg: { month: "q" } }); P({ form: "columns", dims: ["month"], split: "d0", pg: { month: "q" } }); P({ form: "line", dims: ["month"], split: "d1" });
  NAMED.forEach((form, i) => P({ form, dims: ["d" + i % 3] })); P({ form: "heat", dims: ["d0"], split: "d1" }); P({ form: "table", dims: ["d0", "d1"] }); P({ form: "bars", dims: ["d0"], top: 1 });
  ["m1", "m2", "m3", "m4"].forEach((m) => { P({ form: "columns", m, dims: ["month"] }); P({ form: "columns", m, dims: ["month"], pg: { month: "q" } }); P({ form: "bars", m, dims: ["d0"] }); });
  P({ form: "columns", dims: ["month"], xm: ["m1"], pg: { month: "q" } }); P({ form: "mix", dims: ["d2"], more: [{ m: "m1", as: "line", axis: "l" }] }); P({ form: "line", dims: ["month"], per: "m1" }); P({ form: "columns", dims: ["month"], op: "sub", mb: "m1", pg: { month: "q" } });
  P({ form: "columns", dims: ["month"], calc: "run" }); P({ form: "columns", dims: ["month"], calc: "share", pg: { month: "q" } }); P({ form: "columns", dims: ["month"], calc: "prev" });
  P({ form: "bars", dims: ["d4"] }); P({ form: "bars", dims: ["d4"], sort: "name" });      // sixteen names, the first twelve in the chart's own order
  P({ form: "columns", dims: ["month"], ag: { m0: "avg" } }); P({ form: "bars", dims: ["d0"], ag: { m0: "max" } }); P({ form: "columns", dims: ["month"], ag: { m0: "count" }, pg: { month: "q" } }); P({ form: "bars", dims: ["d0", "d1"], drill: true }); P({ form: "bars", dims: ["d0"], xf: { d0: ["West"] } });
  P({ form: "columns", dims: ["month"], pg: { month: "q" }, f: { month: "all but the last" } }); P({ form: "bars", dims: ["d0"], f: { month: "all but the last" } });      // a quarter its filter leaves two months of
  P({ form: "columns", dims: ["month"], f: { d0: ["West"] } }); P({ form: "columns", dims: ["month"], pg: { month: "q" }, f: { d0: ["South"] } }); P({ form: "bars", dims: ["d1"], f: { d0: ["West", "North"] }, ap: 1 }); P({ form: "columns", dims: ["month"], f: { d0: ["East"] } }); return l; })();

// ---- the answer worked out here: which rows, a figure a period, the rule in its own words
const num = (t) => (t === "" ? null : parseFloat(t));
function figure(rows, x, m) {
  const got = (k) => { const l = rows.map((r) => num(String(r[COL[k]]))).filter((v) => v !== null); if (x.ag && x.ag[k] === "count") return l.length; if (x.ag && x.ag[k] === "max") return l.length ? Math.max(...l) : null; return l.length ? k === "m2" || (x.ag && x.ag[k] === "avg") ? l.reduce((a, b) => a + b, 0) / l.length : l.reduce((a, b) => a + b, 0) : null; }; if (!rows.length) return undefined;
  if (x.per) return got(m) / got(x.per); if (x.op === "sub") return got(m) - got(x.mb); return got(m);
}
const thursday = (s) => { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + 3 - (d.getUTCDay() + 6) % 7); return d; };
const PERIOD = { d: (s) => s, w: (s) => { const t = thursday(s), y = t.getUTCFullYear(); return y + "-W" + two(1 + Math.floor((t - Date.UTC(y, 0, 1)) / DAY / 7)); }, m: (s) => s.slice(0, 7), q: (s) => s.slice(0, 4) + "-Q" + Math.ceil(+s.slice(5, 7) / 3), y: (s) => s.slice(0, 4) };
// the last period that is over, told by the calendar: where the figures end in each period, and how far that is from its last day
const DATE = (s) => (s.length > 7 ? new Date(s + "T00:00:00Z") : new Date(Date.UTC(+s.slice(0, 4), +s.slice(5, 7), 0)));      // (a month alone: its last day)
const LASTDAY = { w: (d) => new Date(+d + (6 - (d.getUTCDay() + 6) % 7) * DAY), m: (d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)), q: (d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - d.getUTCMonth() % 3 + 3, 0)), y: (d) => new Date(Date.UTC(d.getUTCFullYear(), 12, 0)) };
function ended(stamps, g) {
  const by = {}; stamps.forEach((s) => { if (s.length < 8 && (g === "w" || g === "d")) return; const p = PERIOD[g](s), d = DATE(s); if (!by[p] || d > by[p]) by[p] = d; }); const l = Object.keys(by).sort(); if (!l.length) return null; const e = l.pop(); if (g === "d" || +by[e] === +LASTDAY[g](by[e])) return e;
  const months = (d) => { const z = LASTDAY[g](d); return g === "w" ? 0 : z.getUTCMonth() - d.getUTCMonth(); }, days = (d) => (g === "w" ? d.getUTCDay() || 7 : d.getUTCDate()), left = (d) => ((g === "w" ? LASTDAY.w(d) : LASTDAY.m(d)) - d) / DAY, z = by[e];
  const soon = l.map((p) => by[p]).filter((d) => +d !== +LASTDAY[g](d) && (months(d) > months(z) || (months(d) === months(z) && (days(d) <= days(z) || left(d) >= left(z))))); return soon.length >= 2 && soon.length / l.length >= 0.1 ? e : l.length ? l[l.length - 1] : "";
}
const RANK = ["jumped", "dropped", "record", "record low", "rise broke", "fall broke"];
function holds(v) {                                                  // v: a figure a period, null where there is none; all that holds of the last one, the strongest first
  const x = v[v.length - 1], was = v.slice(0, -1).filter((y) => y !== null), n = was.length, out = []; if (x === null || x === undefined || n < 3) return out;
  const mean = was.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(was.reduce((a, b) => a + (b - mean) ** 2, 0) / n), size = was.reduce((a, b) => a + (b < 0 ? -b : b), 0) / n;
  if (mean !== 0 && 2 * Math.abs(mean) >= size && Math.abs(x - mean) > 2.5 * sd && Math.abs(x - mean) >= 0.2 * Math.abs(mean)) out.push({ k: x > mean ? "jumped" : "dropped", p: Math.round(Math.abs(x - mean) / Math.abs(mean) * 100), far: Math.abs(x - mean) / Math.abs(mean), n, v: x });
  if (n >= 5 && was.every((y) => x > y)) out.push({ k: "record", n: n + 1, v: x }); if (n >= 5 && was.every((y) => x < y)) out.push({ k: "record low", n: n + 1, v: x });
  let up = 0, dn = 0, i = v.length - 2; while (i > 0 && v[i] !== null && v[i - 1] !== null && v[i] > v[i - 1] && !dn) { up++; i--; } i = v.length - 2; while (i > 0 && v[i] !== null && v[i - 1] !== null && v[i] < v[i - 1] && !up) { dn++; i--; }
  const b = v[v.length - 2]; if (up >= 3 && x < b) out.push({ k: "rise broke", n: up + 1, v: x }); if (dn >= 3 && x > b) out.push({ k: "fall broke", n: dn + 1, v: x }); return out;
}
// what is said of a chart's figures, `open` of whose last periods are not over: of a sum that only climbs what is high stands already; else the period before speaks, and it is no
// record while a bar further right stands beyond it
const UPWARD = ["jumped", "record", "fall broke"];
function rule(v, open, newest) {
  if (newest) { const now = holds(v).filter((a) => UPWARD.indexOf(a.k) >= 0)[0]; return now ? Object.assign(now, { i: v.length - 1 }) : null; } const l = v.length - open, right = v.slice(l).filter((y) => y !== null);
  const then = holds(v.slice(0, l)).filter((a) => !(a.k === "record" && right.some((y) => y > a.v)) && !(a.k === "record low" && right.some((y) => y < a.v)))[0]; return then ? Object.assign(then, { i: l - 1 }) : null;
}
function answer(all, x, page) { return answered(all, x, page, true) || answered(all, x, page, false); }      // of the last period first, over or not; of the one before it where no part of the chart says anything of that
function answered(all, x, page, newest) {
  const pass = (f) => (r) => Object.keys(f || {}).every((k) => f[k].indexOf(r[COL[k]].slice(0, k === "month" ? 7 : 99)) >= 0), pf = {}; if (!x.ap) Object.keys(page || {}).forEach((k) => { if (!(x.f && x.f[k])) pf[k] = page[k]; });
  const rows = all.filter((r) => Object.keys(x.xf || {}).every((k) => x.xf[k].indexOf(r[COL[k]]) < 0)).filter(pass(x.f)).filter(pass(pf)), axis = x.dims[0] === "month" || x.dims[0] === "d3" ? x.dims[0] : "", g = axis ? (x.pg && x.pg[axis]) || "m" : "m", at = COL[axis || "month"], days = all[0][at].length > 7;
  if (!rows.length || /^(run|ytd)/.test(x.calc || "")) return null;
  const key = (r) => PERIOD[g](r[at].slice(0, g === "w" || g === "d" ? 10 : 7)), ks = [...new Set(rows.map(key))].sort(), of = (l, k) => { const v = figure(l.filter((r) => key(r) === k), x, x.m); return v === undefined ? null : v; };
  let live = ks.filter((k) => of(rows, k) !== null);
  const has = (b) => (r) => String(r[COL[b]]) !== "", ends = [].concat(...[x.m, x.per, x.mb].filter(Boolean).map((b) => [ended(all.filter(has(b)).map((r) => r[at]), g), x.f && x.f.month ? ended(all.filter(has(b)).filter(pass({ month: x.f.month })).map((r) => r[at]), g) : null])).filter((p) => p !== null).sort(); let open = ends.length ? live.filter((k) => k > ends[0]).length : 0;
  const way = (x.ag || {})[x.m], climbs = !x.per && !x.op && !(axis && x.calc) && (way ? way === "count" : x.m !== "m2" && !all.some((r) => num(String(r[COL[x.m]])) < 0)); if (newest && !(open && climbs)) return null;
  let whole = live.map((k) => of(rows, k)); if (x.calc === "share") { const s = figure(rows, x, x.m); whole = whole.map((v) => v / s * 100); } if (x.calc === "prev") { whole = whole.map((v, i) => (i ? v - whole[i - 1] : null)).slice(1); live = live.slice(1); }
  const said = (a, who) => a && Object.assign(a, { who, g, at: live[a.i] }), w = said(rule(whole, open, newest), ""), names = LONE.indexOf(x.form) >= 0 ? [] : x.dims.filter((k) => k !== "month" && k !== "d3"); if (!names.length || (axis && w)) return w;
  const c = COL[names[0]], mem = [...new Set(rows.map((r) => r[c]))].map((n) => [n, figure(rows.filter((r) => r[c] === n), x, x.m)]).filter((q) => q[1] !== null).sort((a, b) => (x.sort === "name" ? (a[0] < b[0] ? -1 : 1) : b[1] - a[1])).filter((q, i, l) => i < 12 && (!x.top || l.length <= x.top + 1 || i < x.top));      // (one name alone is never folded into "Other")
  const best = mem.map(([n]) => said(rule(live.map((k) => of(rows.filter((r) => r[c] === n), k)), open, newest), n)).filter(Boolean).sort((a, b) => RANK.indexOf(a.k) - RANK.indexOf(b.k) || (b.far || 0) - (a.far || 0) || b.n - a.n)[0];
  return best || w;
}

// ---- a line read back: its kind, its period, its figure, its per cent, its count and what it counts
const UNIT = { en: { day: "d", week: "w", month: "m", quarter: "q", year: "y" }, fr: { jour: "d", semaine: "w", mois: "m", trimestre: "q", "année": "y" }, es: { "día": "d", semana: "w", mes: "m", trimestre: "q", "año": "y" } };
const SAYS = { en: [["jumped", / jumped to /], ["dropped", / dropped to /], ["record low", / is a record low, /], ["record", / is a record, /], ["rise broke", /: a rise of /], ["fall broke", /: a fall of /]],
  fr: [["jumped", / a bondi à /], ["dropped", / est tombé à /], ["record low", / record à la baisse, /], ["record", / est un record, /], ["rise broke", /: une hausse de /], ["fall broke", /: une baisse de /]],
  es: [["jumped", / saltó a /], ["dropped", / cayó a /], ["record low", / récord a la baja, /], ["record", / es un récord, /], ["rise broke", /: una subida de /], ["fall broke", /: una bajada de /]] };
const LOW = { en: MON.map((m) => m.toLowerCase()), fr: ["janv", "févr", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"], es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"] };
function when(t, lang) {                                             // the ways a period is written, back to its key; its year may be left out where the file holds one
  t = t.trim().toLowerCase(); let q; const yr = (y) => (!y ? "" : y.length === 2 ? "20" + y : y), mo = (w) => two(1 + LOW[lang].findIndex((m) => w.slice(0, 3) === m.slice(0, 3) && (lang !== "fr" || w.slice(0, 4).replace(/\.$/, "") === m.slice(0, 4) || m.length < 4 || w.length < 4)));
  if ((q = /^[qt](\d)(?: (\d+))?$/.exec(t))) return yr(q[2]) + "-Q" + q[1]; if ((q = /^[ws](\d+)(?: (\d+))?$/.exec(t)) || (q = /^(?:week|semaine|semana) (\d+)(?:, (\d+))?$/.exec(t))) return yr(q[2]) + "-W" + two(q[1]); if (/^\d{4}$/.test(t)) return t;
  if ((q = /^(\d+) ([^\d ]+?)\.?(?: (\d+))?$/.exec(t))) return yr(q[3]) + "-" + mo(q[2]) + "-" + two(q[1]); if ((q = /^([^\d ]+?)\.?(?: (\d+))?$/.exec(t))) return yr(q[2]) + "-" + mo(q[1]); if (/^\d{4}-\d\d(-\d\d)?$/.test(t)) return t; return "? " + t; }
function read(t, lang) {
  const k = (SAYS[lang].find((s) => s[1].test(t)) || [])[0]; if (!k) return { bad: t }; let who, at, v, q; t = t.replace(/\u00a0/g, " ").replace(/ :/g, ":");
  if (/broke/.test(k)) { q = /^(.*?): .*? (?:broke in|s’est rompue en|se rompió en) (.+?), (?:down to|up to|à|hasta) (.+)\.$/.exec(t); } else q = /^(.*?): (.+?) (?:jumped to|dropped to|is a record low,|is a record,|a bondi à|est tombé à|est un record à la baisse,|est un record,|saltó a|cayó a|es un récord a la baja,|es un récord,) (.+?), .*\.$/.exec(t);
  if (!q) return { bad: t }; who = q[1]; at = when(q[2], lang); v = q[3];
  const c = /(\d+) (days?|weeks?|months?|quarters?|years?|jours?|semaines?|mois|trimestres?|années?|días?|semanas?|mes(?:es)?|años?)\b/u.exec(t.slice(t.indexOf(":"))) || /(\d+) (jours?|semaines?|mois|trimestres?|années?|días?|semanas?|mes(?:es)?|años?)/.exec(t.slice(t.indexOf(":"))) || [], u = String(c[2] || "").toLowerCase(), p = /(\d+) ?%[^%]*$/.exec(t);
  const g = UNIT[lang][u] || UNIT[lang][u.replace(/s$/, "")] || UNIT[lang][u.replace(/es$/, "")]; return { k, who, at, v, n: +c[1], g, p: /jumped|dropped/.test(k) && p ? +p[1] : undefined };
}
const amount = (t) => { const q = /^([+-]?)[^\d-]*(-?)([\d.,  ]+) ?([KMB%]?)/.exec(t.replace(/−/g, "-")) || []; return (q[1] === "-" || q[2] ? -1 : 1) * parseFloat(String(q[3]).replace(/[,  ](?=\d{3})/g, "").replace(",", ".")) * ({ K: 1e3, M: 1e6 }[q[4]] || 1); };
const last = (t) => { const q = /([.,](\d{1,2}))? ?([KM]?)%?[^\d]*$/.exec(t) || []; return Math.pow(10, -(q[2] || "").length) * ({ K: 1e3, M: 1e6 }[q[3]] || 1); };      // what the last digit written stands for
function differs(a, t, lang, title) {                               // what a line `t` says other than the answer `a`; "" where they agree
  const r = read(t, lang); if (r.bad) return "cannot be read"; const l = []; if (r.k !== a.k) l.push("kind " + r.k + " for " + a.k); if (r.g !== a.g) l.push("counted in " + r.g + " for " + a.g); if (r.n !== a.n) l.push("n " + r.n + " for " + a.n); if (a.p !== undefined && r.p !== a.p) l.push(r.p + "% for " + a.p + "%");
  if (r.at !== a.at && !(r.at[0] === "-" && a.at.slice(4) === r.at)) l.push("says " + r.at + " for " + a.at); if (!(Math.abs(amount(r.v) - a.v) <= last(r.v) * 0.51)) l.push("figure " + r.v + " for " + a.v); if (r.who !== (a.who || title)) l.push("of " + r.who + " for " + (a.who || title)); return l.join(", ");
}
let all = 0, lines = 0; const off = [], seenKinds = {}, seenG = {};
// the tiles of a place against their answers: a line that shows is right; one that does not show has nothing to say, or it is said by another tile (a place says a thing once)
function held(where, tiles, want, lang) {
  // (the charts the file itself was opened with stand beside them: what they say is said)
  const says = tiles.filter((x) => !/^T\d+$/.test(x.t) && x.say).map((x) => { const r = read(x.say, lang); return JSON.stringify([r.who === x.t ? "" : r.who, r.k, String(r.at).slice(r.at[0] === "-" ? 0 : 4), r.n]); }); tiles = tiles.filter((x) => /^T\d+$/.test(x.t)); tiles.forEach((x, i) => { all++; const a = want[i]; if (SAY) console.log("   ", where, "|", x.t, "|", x.say || "-", "|", a ? JSON.stringify(a) : "-"); if (!x.say) return; lines++; if (!a) return off.push(where + ", " + x.t + ": says \"" + x.say + "\" where nothing stands out"); const d = differs(a, x.say, lang, x.t); if (d) return off.push(where + ", " + x.t + ": \"" + x.say + "\": " + d); seenKinds[a.k] = seenG[a.g] = 1; says.push(JSON.stringify([a.who, a.k, a.at.slice(4), a.n])); });
  tiles.forEach((x, i) => { const a = want[i]; if (a && !x.say && says.indexOf(JSON.stringify([a.who, a.k, a.at.slice(4), a.n])) < 0) off.push(where + ", " + x.t + ": says nothing for " + JSON.stringify(a)); });
  if (tiles.length !== want.length) off.push(where + ": " + tiles.length + " of " + want.length + " charts stand");
}
const ROOT = "(file ? document.getElementById('v').shadowRoot : PORTAL.shell.shown.host.shadowRoot)";
const look = (pg, file) => pg.evaluate(async ([R, file]) => { const r = () => (0, eval)(R.replace(/file/, String(file))), wait = (n) => new Promise((ok) => setTimeout(ok, n)), t0 = Date.now(); let was = "", now = "."; const say = () => [...r().querySelectorAll("[data-wg]")].map((n) => ({ t: ((n.querySelector("h3, h4") || n).textContent || "").trim().replace(/ \(\d+\)$/, ""), say: ((n.querySelector(".nt-say .nt-t") || {}).textContent || "").trim() })).filter((x) => x.t);
  while (Date.now() - t0 < 25000 && (r().querySelector("[data-wl]") || now !== was || r().querySelector(".wg-grid") && r().querySelector(".wg-grid")._nt)) { was = now; await wait(450); now = JSON.stringify(say()); } return say(); }, [ROOT, file]);
const tick = (pg, file, name, member) => pg.evaluate(async ([R, file, name, member]) => { const r = () => (0, eval)(R.replace(/file/, String(file))), wait = (n) => new Promise((ok) => setTimeout(ok, n)), txt = (n) => n.textContent.replace(/\s+/g, " ").trim(); [...r().querySelectorAll(".ddb")].find((x) => txt(x).indexOf(name) === 0).click(); await wait(150);
  [...r().querySelectorAll(".pop .opt, .pop [role=option]")].find((x) => txt(x).replace(/^✓\s*/, "").indexOf(member) === 0).click(); await wait(80); const d = [...r().querySelectorAll(".pop button")].find((x) => txt(x) === "Done"); if (d) d.click(); await wait(150); }, [ROOT, file, name, member]);
const clear = (pg, file) => pg.evaluate(async ([R, file]) => { [...(0, eval)(R.replace(/file/, String(file))).querySelectorAll(".chips .clear, .chips button")].find((x) => /^Clear all/.test(x.textContent.trim())).click(); await new Promise((ok) => setTimeout(ok, 150)); }, [ROOT, file]);

(async () => {
  const raw = require("./whole.js").whole(ARGS[0] || require("./testpage.js").file()), b = await chromium.launch(), errors = [];
  const one = async (F, no) => {
    const all0 = file(F).map((r) => r.map(String)), rows = all0.slice(1), c = await b.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" }), p = await c.newPage(); p.on("pageerror", (e) => errors.push(F.name + ": " + e.message));
    await c.addInitScript(() => { window.__html = []; try { localStorage.setItem("portal-normal", "1"); localStorage.setItem("portal.sample", "1"); } catch (e) {} window.claude = { use: (k) => Promise.resolve(k === "downloads" ? { save: (r) => { window.__html.push(r); return Promise.resolve({ status: "saved" }); } } : k === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
    const up = () => p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.pages && PORTAL.shell.pages.make && PORTAL.shell.shown, null, { timeout: 40000 }), html = async () => { await p.click("#portal-save"); await p.waitForSelector("#dl-go"); await p.waitForTimeout(300); await p.evaluate(() => [...document.querySelectorAll(".pz-kinds [data-k]")].find((x) => x.textContent.trim() === "HTML").click()); await p.waitForTimeout(150); await p.click("#dl-go");
      await p.waitForFunction(() => window.__html.length > 0, null, { timeout: 60000 }); const t = await p.evaluate(async () => { const f = window.__html.pop(); return typeof f.data === "string" ? f.data : await new Response(f.data).text(); }); await p.keyboard.press("Escape"); await p.waitForTimeout(200); return t; };
    await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await p.goto("https://portal.test/index.html#home"); await up(); await p.waitForTimeout(400);
    const made = await p.evaluate(async (t) => { const U = new TextEncoder(), a = await PORTAL.shell.pages.make("lines.csv", U.encode(t), "Lines"), z = await PORTAL.shell.pages.make("other.csv", U.encode(t), "Others"); return [a.key, z.key, PORTAL.shell.pages.data(a.key.slice(5)).labels]; }, all0.map((r) => r.join(",")).join("\n") + "\n");
    const L = made[2] || {}; Object.keys(COL).forEach((k) => { if (k !== "month" && L[k] !== all0[0][COL[k]]) off.push(F.name + ": the column " + k + " is " + L[k]); });
    const tiles = TILES.map((x, i) => Object.assign({ type: "kpi", size: "w6", id: "nt" + String(no * 100 + i).padStart(6, "0"), title: "T" + i }, F.free ? { at: [1 + i % 2 * 6, 1 + (i >> 1) * 5, 6, 5], over: i % 7 === 3 ? 1 : undefined } : {}, x, x.f && x.f.month ? { f: { month: [...new Set(rows.map((r) => r[0].slice(0, 7)))].sort().slice(0, -1) } } : {})).filter((x) => !x.f || !x.f.month || x.f.month.length), farT = tiles.slice(0, 45).filter((x, i) => i % 3 === 0 || x.pg).map((x) => ({ type: "far", id: "f" + x.id, from: made[0], size: "w6", name: x.title, kpi: x })).concat(tiles.slice(-4).map((x) => ({ type: "far", id: "f" + x.id, from: made[0], size: "w6", name: x.title, kpi: x })));
    const view = (k, items) => ({ [k]: { v: 2, cur: "E", star: "e1", views: [{ id: "e1", name: "E", seen: items.map((x) => x.id), items }] } });
    const slide = tiles.filter((x) => x.pg || x.f || /^(bars|figure)$/.test(x.form)).slice(0, 9).map((x, i) => ({ id: "ont0000" + i, k: "chart", from: made[0], kpi: x, x: 0.3 + (i % 3) * 3.2, y: 0.3 + Math.floor(i / 3) * 1.75, w: 3.1, h: 1.7 }));
    await p.evaluate(([w, objs]) => { localStorage.setItem("portal.widgets", JSON.stringify(w)); const when = new Date().toISOString(); localStorage.setItem("portal.slides", JSON.stringify([{ id: "ntsl01", title: "Lines", name: "Lines", when }])); localStorage.setItem("portal.decks", JSON.stringify([{ id: "ntdk", title: "Lines deck", slides: ["ntsl01"], when }])); localStorage.setItem("portal.canvas", JSON.stringify({ v: 1, slides: { ntsl01: { objs } } })); },
      [Object.assign(view(made[0], tiles), view(made[1], farT)), slide]);
    const go = async (h) => { await p.goto("https://portal.test/index.html#home"); await p.evaluate((h) => { location.hash = "#" + h; }, h); await p.reload(); await up(); await p.waitForTimeout(500); }, want = (l, page) => l.map((x) => answer(rows, x.kpi || x, page));
    await go(made[0]); held(F.name, await look(p, false), want(tiles), "en"); const text = await html(), more = rows.some((r) => r[1] === "South") ? "South" : "North";
    const q = await c.newPage(); q.on("pageerror", (e) => errors.push(F.name + ", the page downloaded: " + e.message)); await q.route("https://file.test/**", (r) => r.fulfill({ contentType: "text/html", body: text })); await q.goto("https://file.test/f.html"); await q.waitForFunction(() => { const v = document.getElementById("v"); return !!v && !!v.shadowRoot && v.shadowRoot.querySelectorAll("[data-wg]").length > 5; }, null, { timeout: 40000 });
    held(F.name + ", the page downloaded", await look(q, true), want(tiles), "en"); for (const [pg, f, w] of [[p, false, "the app"], [q, true, "the page downloaded"]]) { await tick(pg, f, "Region", "West"); held(F.name + ", West alone, " + w, await look(pg, f), want(tiles, { d0: ["West"] }), "en"); await tick(pg, f, "Region", more); held(F.name + ", West and " + more + ", " + w, await look(pg, f), want(tiles, { d0: ["West", more] }), "en"); await clear(pg, f); }
    // a colour put away on the legend: the line leaves it out as the tile's totals do (what its other tiles say stands)
    await go(made[0]); await look(p, false); const li = tiles.findIndex((x) => x.split === "d0" && x.dims[0] === "month"), lt = tiles[li].title, away = (pg, f) => pg.evaluate(async ([R, file, t]) => { const r = (0, eval)(R.replace(/file/, String(file))), n = [...r.querySelectorAll("[data-wg]")].find((x) => (x.querySelector("h3, h4") || x).textContent.trim() === t); const w = [...n.querySelectorAll(".legend .wg-lk")].find((x) => /^West/.test(x.textContent.trim())); if (!w) throw new Error("no West in the legend"); w.click(); await new Promise((ok) => setTimeout(ok, 200)); }, [ROOT, f, lt]);
    const less = answer(rows.filter((r) => r[1] !== "West"), tiles[li]); for (const [pg, f, w] of [[p, false, "the app"], [q, true, "the page downloaded"]]) { await away(pg, f); const L9 = await look(pg, f), W9 = want(tiles); W9[li] = less; held(F.name + ", West put away, " + w, L9, W9, "en"); } await q.close();
    // charts of this source on another dashboard, under that one's filters (F698)
    await go(made[1]); held(F.name + ", charts of another source", await look(p, false), want(farT), "en"); await tick(p, false, "Region", "West"); held(F.name + ", charts of another source, West alone", await look(p, false), want(farT, { d0: ["West"] }), "en");
    // a slide, read and presented
    const onSlide = (show) => p.evaluate(async (show) => { const say = () => { const out = {}, walk = (r) => r.querySelectorAll("*").forEach((n) => { const cv = n.matches(".slv-tile") && n.getClientRects().length && n.closest("[data-cv]"); if (cv && /^ont/.test(cv.getAttribute("data-cv")) && !!PORTAL.presenting() === show) out[cv.getAttribute("data-cv")] = ((n.querySelector(".nt-say .nt-t") || {}).textContent || "").trim(); if (n.shadowRoot) walk(n.shadowRoot); }); walk(document); return out; };
      let was = "", now = "."; const t0 = Date.now(); while (Date.now() - t0 < 12000 && (now !== was || Date.now() - t0 < 2200)) { was = now; await new Promise((ok) => setTimeout(ok, 500)); now = JSON.stringify(say()); } return say(); }, show), held1 = (w, o) => held(w, slide.map((x, i) => ({ t: x.kpi.title, say: String(o[x.id] || "").replace(/^This chart:/, x.kpi.title + ":") })), slide.map((x) => answer(rows, x.kpi)), "en");
    await go("slide-ntsl01"); held1(F.name + ", a slide", await onSlide(false)); await p.evaluate(() => document.getElementById("portal-present").click()); await p.waitForTimeout(1500); await p.evaluate(() => { const s = document.getElementById("pz-start"); if (s) s.click(); }); await p.waitForTimeout(800); held1(F.name + ", the show", await onSlide(true));
    if (no < 2) for (const lang of ["fr", "es"]) { await p.evaluate((l) => localStorage.setItem("portal.lang", l), lang); await go(made[0]); held(F.name + ", " + lang, await look(p, false), want(tiles), lang); const t2 = await html().catch(() => ""); if (!t2) continue; const q2 = await c.newPage(); await q2.route("https://file.test/**", (r) => r.fulfill({ contentType: "text/html", body: t2 })); await q2.goto("https://file.test/f.html"); await q2.waitForFunction(() => { const v = document.getElementById("v"); return !!v && !!v.shadowRoot && v.shadowRoot.querySelectorAll("[data-wg]").length > 5; }, null, { timeout: 40000 }); held(F.name + ", the page downloaded, " + lang, await look(q2, true), want(tiles), "en"); await q2.close(); }
    await c.close();
  };
  const L = FILES.filter((f) => !ONLY || (f.name === ONLY || (!FILES.some((g) => g.name === ONLY) && f.name.indexOf(ONLY) >= 0))); let at = 0; await Promise.all(L.slice(0, 5).map(async () => { while (at < L.length) { const i = at++; await one(L[i], FILES.indexOf(L[i])).catch((e) => off.push(L[i].name + ": the check stopped: " + e.message.split("\n")[0])); } }));
  await b.close(); if (!ONLY) { RANK.forEach((k) => { if (!seenKinds[k]) off.push("no line of the kind \"" + k + "\" was seen"); }); ["w", "m", "q", "y"].forEach((g) => { if (!seenG[g]) off.push("no line counted in " + g + " was seen"); }); }
  off.slice(0, 60).forEach((x) => console.log("  FAIL  " + x)); if (off.length > 60) console.log("  ... and " + (off.length - 60) + " more"); [...new Set(errors)].slice(0, 5).forEach((x) => console.log("  FAIL  an error of the page: " + x));
  console.log(all + " charts read, " + lines + " lines held against the rows: " + (off.length || errors.length ? off.length + " wrong" : "each says what the rows say")); process.exit(off.length || errors.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
