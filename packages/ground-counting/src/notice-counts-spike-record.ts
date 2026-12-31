// What a chart's figures say by themselves: a spike, a dip, a record, a rise or a fall broken; and which period of some days is over. Fixed rules, values in, values out:
// the same figures always give the same notice. What each kind means stands at the top of the old notice.js, which draws it.

type Values = Record<string, unknown>;
type Months = (number | null)[];
export interface Notice { kind: string; m: string; v: string; p: number; n: number; g?: unknown; who?: string }
interface Series { v: Months; s: unknown[]; names: unknown[]; months: string[] }
// How the rule of periods names the one a day stands in ("2026-12-10", "q" -> "2026-Q4"). Handed in.
export interface Periods { key(day: string, g: unknown): string }

export var NOTICE_KINDS = ["spike", "dip", "high", "low", "breakUp", "breakDown"];
var SD = 2.5, AWAY = 0.2, RUN = 3, REC = 5, BEFORE = 3, HALF = 0.5, USUAL = 2, SHARE = 10;
function isObj(v: unknown): v is Values { return !!v && typeof v === "object" && !Array.isArray(v); }
function num(v: unknown): number | null { return typeof v === "number" && isFinite(v) ? v : null; }
function txt(v: unknown, n?: number): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120); }

function series(F: unknown): Series | null {
  if (!isObj(F) || !isObj(F.tot) || !Array.isArray(F.tot.v) || !Array.isArray(F.months)) return null;
  var v = F.tot.v.map(num), s = Array.isArray(F.tot.s) ? F.tot.s : [], names = Array.isArray(F.names) ? F.names : F.months;
  return { v: v, s: s, names: names, months: F.months.map(String) };
}
export function noticeFind(F: unknown): Notice | null { return still(F) && findAt(F, true) || findAt(F, false); }
function still(F: unknown): boolean { return isObj(F) && F.late === 1 && !!F.up; }      // its last period is not over, and what it has reached is true already
function findAt(F: unknown, now?: boolean): Notice | null {
  var S = series(F), n = S ? S.v.length - 1 : -1, x = !S ? null : now ? finds(S, n, true) : finds(S, n - ((F as { late: number }).late > 0 ? (F as { late: number }).late : 0));
  if (x && /^[dwqy]$/.test((F as { g: string }).g)) x.g = (F as Values).g; return x;
}
// The period `L` against those before it. `waits`: it is not over and can only grow, so a rise is true already, and a drop, a low and a rise broken wait. A record is
// none where a later period of the chart stands beyond it: then the next rule speaks, or nothing.
function finds(S: Series, L: number, waits?: boolean): Notice | null {
  var v = S.v, then = v.slice(L + 1).filter(function (y) { return y != null; }) as number[]; if (L < BEFORE || v[L] == null) return null;
  var prev = v.slice(0, L).filter(function (x) { return x != null; }) as number[]; if (prev.length < BEFORE) return null;
  var at = { m: txt(S.names[L], 40), v: txt(S.s[L] != null ? S.s[L] : v[L], 40) }, x = v[L]!;
  var mu = prev.reduce(function (a, b) { return a + b; }, 0) / prev.length;
  var sd = Math.sqrt(prev.reduce(function (a, b) { return a + (b - mu) * (b - mu); }, 0) / prev.length);
  // A per cent of an average is said where that average stands for its figures: at least half of their size, signs left out. One small loss among gains leaves it
  // so; gains and losses that cancel out average near nothing, and would say "44655% above" it.
  var side = Math.abs(mu) >= HALF * prev.reduce(function (a, b) { return a + Math.abs(b); }, 0) / prev.length;
  if (mu !== 0 && side && !(waits && x < mu) && Math.abs(x - mu) > SD * sd && Math.abs(x - mu) / Math.abs(mu) >= AWAY)
    return { kind: x > mu ? "spike" : "dip", m: at.m, v: at.v, p: (x - mu) / Math.abs(mu), n: prev.length };
  if (prev.length >= REC) {
    if (x > Math.max.apply(null, prev) && !then.some(function (y) { return y > x; })) return { kind: "high", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
    if (!waits && x < Math.min.apply(null, prev) && !then.some(function (y) { return y < x; })) return { kind: "low", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
  }
  // a run of changes in one direction just before the last month, the last against it
  var dir = 0, run = 0;
  for (var i = L - 1; i > 0; i--) {
    if (v[i] == null || v[i - 1] == null || v[i] === v[i - 1]) break;
    var d = v[i]! > v[i - 1]! ? 1 : -1; if (dir && d !== dir) break; dir = d; run++;
  }
  if (run >= RUN && v[L - 1] != null && v[L] !== v[L - 1] && (v[L]! > v[L - 1]! ? 1 : -1) === -dir && !(waits && dir > 0))
    return { kind: dir > 0 ? "breakUp" : "breakDown", m: at.m, v: at.v, p: 0, n: run + 1 };
  return null;
}
// A chart's notice: its whole where the chart shows months (`time`), else the strongest of its members' (each member's months by the same rule; stronger: earlier in
// NOTICE_KINDS, then further from its average, then more months), else its whole. The last period first, of the whole chart; the one before it only where nothing is said of that.
export function noticePick(F: unknown, time?: unknown): Notice | null { return still(F) && pickAt(F, time, true) || pickAt(F, time, false); }
function pickAt(F: unknown, time: unknown, now: boolean): Notice | null {
  var w = findAt(F, now); if (w && time) return w;
  var best: Notice | null = null;
  if (isObj(F) && Array.isArray(F.rows)) F.rows.forEach(function (r: unknown) {
    if (!isObj(r) || !Array.isArray(r.v) || r.v.length !== ((F.months || []) as unknown[]).length) return;
    var x = findAt({ months: F.months, names: F.names, late: F.late, tot: { v: r.v, s: r.s } }, now); if (!x) return; x.who = txt(r.n, 60);
    if (!best || NOTICE_KINDS.indexOf(x.kind) < NOTICE_KINDS.indexOf(best.kind) || (x.kind === best.kind && (Math.abs(x.p) > Math.abs(best.p) || (Math.abs(x.p) === Math.abs(best.p) && x.n > best.n)))) best = x;
  });
  return best || w;
}
type Into = [number, number, number];
// How far into its period a day stands: [months left to its end, the day of its month (of its week), the days left there]; a month alone is a whole month.
function into(s: string, g: unknown): Into {
  var y = +s.slice(0, 4), m = +s.slice(5, 7), d = s.length > 7 ? +s.slice(8, 10) : 0, n = m === 2 ? (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28) : m === 4 || m === 6 || m === 9 || m === 11 ? 30 : 31;
  if (g === "w") { var a = m < 3 ? y - 1 : y, w = (a + Math.floor(a / 4) - Math.floor(a / 100) + Math.floor(a / 400) + [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4][m - 1]! + d + 6) % 7; return [0, w, 6 - w]; }      // Monday 0 to Sunday 6
  return [g === "q" ? 2 - (m - 1) % 3 : g === "y" ? 12 - m : 0, d || n, d ? n - d : 0];
}
function further(a: Into, b: Into): boolean { return a[0] < b[0] || (a[0] === b[0] && a[2] < b[2]); }
function whole(a: Into): boolean { return a[0] === 0 && a[2] === 0; }
function asEarly(a: Into, b: Into): boolean { return !whole(a) && (a[0] > b[0] || (a[0] === b[0] && (a[1] <= b[1] || a[2] >= b[2]))); }      // `a` ended as early as `b`, or earlier: by the day itself (the 1st of each month) or by the days left (the last working day)
// The last period (`g`) of these days or months that is over: "" where there is none, null of no day at all.
export function noticeOver(stamps: readonly unknown[] | null | undefined, g: unknown, periods: Periods): string | null {
  var P = periods, far: Record<string, Into> = {}, ks: string[], l: string, n: number; (stamps || []).forEach(function (given) {
    var s = String(given == null ? "" : given); if (!/^\d{4}-\d\d(-\d\d)?$/.test(s) || (s.length < 8 && (g === "w" || g === "d"))) return; var k = P.key(s, g), i = into(s, g); if (!far[k] || further(i, far[k]!)) far[k] = i; });
  ks = Object.keys(far).sort(); if (!ks.length) return null; l = ks.pop()!; if (g === "d" || whole(far[l]!)) return l;
  n = ks.filter(function (k) { return asEarly(far[k]!, far[l]!); }).length; return n >= USUAL && n * SHARE >= ks.length ? l : ks.length ? ks[ks.length - 1]! : "";
}
