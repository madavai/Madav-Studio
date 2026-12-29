// The year so far at every period of an axis, what ranks worked out anew at each, in one pass (step R-Filter-3, point F684): node tools/check-sofar.mjs [<rounds>]
// `run` of PORTAL.filters.own (templates/filters.js), pure: every figure against one worked out here from the rows alone, period by period, by none of the app's code, on made rows with
// ties, days without rows, members seen once, figures below nought, empty cells, two years and three; and how often a row is asked for its period: once, however many periods there are.
//   --beside <folder>   another checkout, whose filters are asked for the rows of each period by themselves: the same figures to the last binary digit
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const A = process.argv.slice(2), at = A.indexOf("--beside"), BESIDE = at < 0 ? "" : A.splice(at, 2)[1], ROUNDS = +A[0] || 400, HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const load = (dir) => { const G = {}, read = (f) => fs.readFileSync(path.join(dir, "templates", f), "utf8"); new Function("PORTAL", "window", read("exact.js") + (fs.existsSync(path.join(dir, "templates", "exact.for-ground-counting.js")) ? read("exact.for-ground-counting.js") : ""))(G, { PORTAL: G }); new Function("PORTAL", "window", (fs.existsSync(path.join(dir, "templates", "filters-filter-said-words.js")) ? read("filters-filter-said-words.js") : "") + read("filters.js"))(G, { PORTAL: G }); return G; };
const G = load(HERE), OLD = BESIDE ? load(BESIDE) : null; let bad = 0, n = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said === undefined ? "" : "  (" + J(said).slice(0, 400) + ")")); if (!ok) bad++; };
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = (k) => Math.floor(rnd() * k);
// a row: [day, land, shop, way, sales, units]
const day = (i) => new Date(Date.UTC(2024, 11, 1 + i)).toISOString().slice(0, 10), LAND = Array.from({ length: 40 }, (_, i) => "L" + i), SHOP = Array.from({ length: 6 }, (_, i) => "S" + i), WAY = ["Web", "Hall"], C = { land: 1, shop: 2, way: 3 }, V = { sales: 4, units: 5 };
function sheet(size, days, lands, fine) {
  const gone = new Set(Array.from({ length: Math.floor(days / 6) }, () => pick(days))), ties = rnd() < 0.5, R = [];
  while (R.length < size) { const d = pick(days); if (gone.has(d)) continue; R.push([day(d), rnd() < 0.02 ? lands - 1 : pick(Math.max(1, lands - 1)), pick(6), pick(2), rnd() < 0.08 ? null : fine ? rnd() * 90 - 20 : ties ? 10 * (pick(9) - 2) : Math.round((rnd() * 90 - 20) * 100) / 100, pick(9)]); }
  return R;
}
let asked = 0;
const io = (rows0) => ({ has: (k) => k in C || k in V, col: (k) => C[k], label: (k) => k, many: (k) => k, find: (k, nm) => { const l = { land: LAND, shop: SHOP, way: WAY }[k].indexOf(nm); return l < 0 ? null : l; }, called: (k, nm) => nm, words: () => "", once: (r, k, work) => work(),
  rules: (rows) => ({ F: {}, months: () => [], names: (k) => ({ land: LAND, shop: SHOP, way: WAY })[k], rows, of: (r, k) => { asked++; return r[C[k]]; }, val: (r, k) => { asked++; return r[V[k]]; }, by: (k) => (r) => k ? r[V[k]] || 0 : 1 }) });
const RULES = [{ land: { top: 2 } }, { land: { top: 1, by: "units" } }, { land: { top: 3, by: "sales" } }, { sales: { over: 1 } }, { sales: { most: 5 } }, { units: { most: 40 } }, { land: { top: 2, by: "sales" }, shop: { top: 2, by: "units" } }, { land: { top: 3, by: "sales" }, sales: { over: 1 } },
  { sales: { most: 30 }, units: { over: 1 } }, { land: { top: 2, by: "sales" }, way: ["Web"] }, { land: { top: 2, by: "sales", begin: "l1" }, units: { min: 2 } }, { land: { top: 100 } }, { land: { top: 2, by: "sales", in: ["L0", "L2", "L5"] } }, { land: { top: 1, by: "units", in: ["L1"], not: 1, lack: "3" } }];
const exact = (l) => l.reduce((t, x) => t + Math.round(x * 1e4), 0) / 1e4;
// the rows one period's year so far counts, worked out here: the plain parts first, each ranking among what those leave, by itself
function kept(l, f, plus) {
  Object.keys(f).forEach((k) => { const v = f[k]; if (Array.isArray(v)) l = l.filter((r) => v.includes(WAY[r[3]])); if (v.min !== undefined) l = l.filter((r) => r[V[k]] !== null && r[V[k]] >= v.min); if (v.in && !Array.isArray(v)) l = l.filter((r) => v.in.includes(LAND[r[C[k]]]) !== !!v.not); if (v.lack) l = l.filter((r) => !LAND[r[C[k]]].toLowerCase().includes(v.lack)); if (v.begin) l = l.filter((r) => LAND[r[1]].toLowerCase().startsWith(v.begin)); });
  const ok = Object.keys(f).map((k) => {
    const v = f[k]; if (v.top) { const t = new Map(); l.forEach((r) => { const m = r[C[k]]; if (!t.has(m)) t.set(m, []); t.get(m).push(v.by ? r[V[v.by]] || 0 : 1); }); const s = new Map([...t].map(([m, x]) => [m, plus(x)])), o = [...s.values()].sort((a, b) => b - a), end = o[Math.min(v.top, o.length) - 1]; return (r) => s.get(r[C[k]]) >= end; }
    const x = l.map((r) => r[V[k]]).filter((y) => y !== null).sort((a, b) => b - a); if (v.over) { const m = plus(l.map((r) => r[V[k]]).filter((y) => y !== null)) / x.length; return (r) => r[V[k]] !== null && r[V[k]] > m; } if (v.most) { const end = x[Math.min(v.most, x.length) - 1]; return (r) => r[V[k]] !== null && r[V[k]] >= end; } return () => true;
  }); return l.filter((r) => ok.every((fn) => fn(r)));
}
const PER = { day: (r) => r[0], month: (r) => r[0].slice(0, 7), quarter: (r) => r[0].slice(0, 4) + "-Q" + Math.ceil(+r[0].slice(5, 7) / 3) };
const ask = (R, f, xf, per, keys, on, hollow, plus) => { let looks = 0; const O = G.filters.own(R, f, xf, io(), { of: (r) => { looks++; return per(r); }, run: 1 }); if (typeof O.run !== "function") return { looks: Infinity, out: {} }; asked = 0; const out = O.run(keys, { one: (r) => r[4] || 0, has: hollow ? (r) => r[4] !== null : null, on, all: (l) => hollow && l.every((r) => r[4] === null) ? null : plus(l.map((r) => r[4] || 0)) }); return { looks, out, asked }; };
const wrong = [], other = [], often = []; const plain = (l) => l.reduce((t, x) => G.exact.add(t, x), 0);
for (let i = 0; i < ROUNDS; i++) {
  const fine = i % 10 === 9, days = [70, 500, 800][i % 3], R = sheet([60, 200, 500][pick(3)], days, [3, 7, 40][pick(3)], fine), f = RULES[i % RULES.length], g = days === 70 ? "day" : ["day", "day", "month", "quarter"][pick(4)], per = PER[g], plus = fine ? plain : exact, xf = i % 7 === 3 ? { shop: ["S1"] } : null, on = i % 5 === 2 ? (r) => r[3] === 0 : null, hollow = i % 4 !== 1;
  let keys = [...new Set(R.map(per))].sort(); if (i % 11 === 5) keys = keys.filter(() => rnd() < 0.6);      // an axis that leaves some of its periods out
  const all = (l) => { l = l.filter((r) => (!xf || r[2] !== 1) && (!on || on(r))); return !l.length || (hollow && l.every((r) => r[4] === null)) ? null : plus(l.map((r) => r[4] || 0)); }, got = ask(R, f, xf, per, keys, on, hollow, plus);
  if (got.looks > R.length || got.asked > 8 * R.length && !fine) often.push([i, R.length, got.looks, got.asked]);
  keys.forEach((k) => {
    const list = keys.filter((x) => x.slice(0, 4) === k.slice(0, 4) && x <= k), l = R.filter((r) => list.includes(per(r))), want = all(kept(l, f, plus)); n++; if (got.out[k] !== want) wrong.push([i, J(f), g, k, got.out[k], want]);
    if (OLD) { let z = OLD.filters.own(l, f, xf, io()).rows; if (on) z = z.filter(on); z = !z.length || (hollow && z.every((r) => r[4] === null)) ? null : plus(z.map((r) => r[4] || 0)); if (!Object.is(got.out[k], z)) other.push([i, J(f), g, k, got.out[k], z]); }
  });
}
check(!wrong.length, n + " figures on " + ROUNDS + " made sheets are what their rows say", wrong.slice(0, 4)); if (OLD) check(!other.length, "and what the other checkout says, to the last binary digit", other.slice(0, 4));
check(!often.length, "a row is asked for its period once, however many periods the axis has", often.slice(0, 4));
{ // the rows before any ranking (`plain`): what else a rule that ranks says of its column holds, whatever kind it is
  const R = sheet(400, 90, 7), left = (f) => G.filters.own(R, f, null, io(), { key: "all", plain: 1 }).rows, same = (f, fn) => { const a = left(f), b = R.filter(fn); return a.length === b.length && a.length > 0 && a.every((r, i) => r === b[i]); }, nm = (r) => LAND[r[1]];
  check(same({ land: { top: 2 } }, () => true) && same({ sales: { over: 1 }, units: { most: 5 } }, () => true) && same({ land: { top: 2, by: "sales", in: ["L0", "L2"] } }, (r) => ["L0", "L2"].includes(nm(r))) && same({ land: { top: 2, in: ["L0"], not: 1 } }, (r) => nm(r) !== "L0") && same({ land: { top: 2, begin: "l1" } }, (r) => nm(r) === "L1") && same({ land: { top: 2, end: "2" } }, (r) => nm(r) === "L2")
    && same({ land: { top: 2, hold: "3" } }, (r) => nm(r) === "L3") && same({ land: { top: 2, lack: "3" }, units: { min: 2 }, way: ["Web"] }, (r) => nm(r) !== "L3" && r[5] >= 2 && r[3] === 0), "without its ranking a rule still names, leaves out and searches"); }
{ // finer figures above the number that is asked anew at each period: the same to nine places
  const R = sheet(12000, 90, 7, true), f = { land: { top: 2, by: "sales" }, units: { over: 1 } }, keys = [...new Set(R.map(PER.day))].sort(), got = ask(R, f, null, PER.day, keys, null, true, plain);
  check(got.looks <= R.length && keys.every((k) => { const w = plain(kept(R.filter((r) => r[0].slice(0, 4) === k.slice(0, 4) && r[0] <= k), f, plain).map((r) => r[4] || 0)); return Math.abs(w - got.out[k]) < 1e-9 * Math.max(1, Math.abs(w)); }), "figures of more than four decimals on 12,000 rows run along too", got.looks); }
check(J(ask([], RULES[0], null, PER.day, [], null, true, exact).out) === "{}", "no rows and no periods: nothing"); process.exit(bad ? 1 : 0);
