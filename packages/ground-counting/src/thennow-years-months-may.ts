// Then and now: which years and months of a chart may be compared, and the two that are chosen. Values in, values out.

type Values = Record<string, unknown>;
// The two periods as they are kept: a month "2025-03" or a year "2025" each; none said, the rule's own.
export interface ThenNow { a?: string; b?: string }
export interface Period { k: string; n: string }                     // its key and its name: "2025-03", "Mar 2025"
export interface Chosen extends Period { m: string[] }               // the months it holds

var K = /^\d{4}(-\d{2})?$/, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function isObj(v: unknown): v is Values { return !!v && typeof v === "object" && !Array.isArray(v); }
export function thenNowClean(tn: unknown): ThenNow | null {
  if (tn === 1 || tn === true) return {}; if (!isObj(tn)) return null; var o: ThenNow = {};
  if (typeof tn.a === "string" && K.test(tn.a)) o.a = tn.a; if (typeof tn.b === "string" && K.test(tn.b)) o.b = tn.b;
  if (o.a && o.a === o.b) delete o.b;
  return o;
}
function ms(months: unknown): string[] { return ((Array.isArray(months) ? months : []) as unknown[]).map(String).filter(function (m) { return /^\d{4}-\d{2}$/.test(m); }).sort().filter(function (m, i, a) { return a.indexOf(m) === i; }); }
export function thenNowName(k: string): string { return k.length === 4 ? k : (MON[+k.slice(5) - 1] || k.slice(5)) + " " + k.slice(0, 4); }
// What may be chosen: the years, where there are two or more, then the months.
export function thenNowPeriods(months: unknown): Period[] {
  var M = ms(months), Y: string[] = []; M.forEach(function (m) { var y = m.slice(0, 4); if (Y.indexOf(y) < 0) Y.push(y); });
  return (Y.length > 1 ? Y : []).concat(M).map(function (k) { return { k: k, n: thenNowName(k) }; });
}
function of(M: string[], k: string): string[] { return k.length === 4 ? M.filter(function (m) { return m.slice(0, 4) === k; }) : M.indexOf(k) >= 0 ? [k] : []; }
// The two periods and their months; null where there are fewer than two months.
export function thenNowPick(months: unknown, tn?: unknown): { a: Chosen; b: Chosen } | null {
  var M = ms(months); if (M.length < 2) return null; var t: ThenNow = thenNowClean(tn) || {};
  var Y: string[] = []; M.forEach(function (m) { var y = m.slice(0, 4); if (Y.indexOf(y) < 0) Y.push(y); });
  var a = t.a && of(M, t.a).length ? t.a : Y.length > 1 ? Y[0]! : M[0]!, b = t.b && of(M, t.b).length ? t.b : Y.length > 1 ? Y[Y.length - 1]! : M[M.length - 1]!;
  if (a === b) { b = a === M[M.length - 1] ? M[0]! : M[M.length - 1]!; }
  return { a: { k: a, n: thenNowName(a), m: of(M, a) }, b: { k: b, n: thenNowName(b), m: of(M, b) } };
}
