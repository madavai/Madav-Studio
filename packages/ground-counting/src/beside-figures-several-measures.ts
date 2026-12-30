// Two or three measures of a chart, or its years, beside each other: which charts can show them, and the figures as the drawings take them.

export interface Measure { label: string }
type Totals = Record<string, unknown>;                               // a member's key -> its figure
export interface Counted { keys1: string[]; keys2?: string[]; m?: Measure; v1?: Totals; cell?: Totals; ms?: Record<string, Measure>; [more: string]: unknown }

export var BESIDE_FORMS: Record<string, number> = { columns: 1, bars: 1, line: 1, area: 1, radar: 1 }, BESIDE_MORE = 2;
export function besideOn(d: { form?: string; xm?: unknown; split?: unknown } | null | undefined): boolean { return !!(d && BESIDE_FORMS[d.form!] && Array.isArray(d.xm) && d.xm.length && !d.split); }
export function besideKeep(list: unknown, m: unknown, has: (key: string) => unknown): string[] { return ((Array.isArray(list) ? list : []) as unknown[]).map(String).filter(function (k, i, a) { return k !== m && has(k) && a.indexOf(k) === i; }).slice(0, BESIDE_MORE); }
// The first measure's figures and the others' as one; `named` is handed the names they are drawn with, before they are filled in.
export function besideCube(q: Counted, L: readonly { m: Measure; v1: Totals }[], named: (names: Record<string, string>) => void): Counted {
  var o = {} as Counted, all = [{ m: q.m!, v1: q.v1! }].concat(L); Object.keys(q).forEach(function (k) { o[k] = q[k]; }); o.keys2 = []; o.cell = {}; o.ms = {}; var NAMES: Record<string, string> = {}; named(NAMES);
  all.forEach(function (x, i) { var k = "=" + i; o.keys2!.push(k); o.ms![k] = x.m; NAMES[k] = x.m.label; q.keys1.forEach(function (a) { if (x.v1[a] !== undefined) o.cell![a + "|" + k] = x.v1[a]; }); }); return o;
}
// The same with the whole axis `all`, each year a colour beside the others.
export function besideYears(q: Counted, all: string[], m: Measure): Counted { var o = {} as Counted; Object.keys(q).forEach(function (k) { o[k] = q[k]; }); if (all.length) o.keys1 = all.concat(q.keys1.filter(function (k) { return all.indexOf(k) < 0; })); o.ms = {}; q.keys2!.forEach(function (b) { o.ms![b] = m; }); return o; }
// Which members stand apart where only the largest are kept: a member's key -> its key, or "~"; null where all are.
export function besideRest(q: Counted): ((key: string) => string) | null { if (q.keys1.indexOf("~") < 0) return null; var t: Record<string, number> = {}; q.keys1.forEach(function (k) { t[k] = 1; }); return function (k) { return t[k] ? k : "~"; }; }
