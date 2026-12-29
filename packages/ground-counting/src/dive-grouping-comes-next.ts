// A chart dived into: which grouping it opens at, what is tried one level deeper, and the description of a level. Values in, values out.

type Values = Record<string, unknown>;
// A page's groupings and months: { dims: [[key, label]], months }.
export type Page = { dims?: unknown; months?: unknown } | null | undefined;
export interface View { months: string[]; F: Values }
export interface Step { k: string; n: unknown; s?: string }

// The forms a level keeps, by a grouping and by the months; how many members it shows; how deep it goes.
const KEEP = { columns: 1, bars: 1, pie: 1, ring: 1, treemap: 1, funnel: 1, pareto: 1, table: 1 }, TIME = { line: 1, area: 1, columns: 1 };
const TOP = 20, DEEP = 8;
// What a level does not take along from the chart: what belongs to the one tile it stood on.
const STILL = ['tn', 'hd', 'sl', 'what', 'wa', 'wb', 'shows', 'se', 'pk', 'co', 'mo', 'rc', 'on', 'fx', 'memo', 'sk', 'bd', 'lit', 'tab', 'at', 'over', 'zn', 'hide', 'win'];

const isObj = (v: unknown): v is Values => !!v && typeof v === 'object' && !Array.isArray(v);
const copy = (v: unknown): Values => JSON.parse(JSON.stringify(v)) as Values;
const has = (l: Readonly<Record<string, number>>, k: unknown): number | undefined => l[k as string];
export function txt(v: unknown, n?: number): string { return String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 120); }

function keys(A: Page): string[] { return (isObj(A) && Array.isArray(A.dims) ? A.dims as unknown[] : []).map((x) => (Array.isArray(x) ? String(x[0]) : '')).filter((k) => k && k !== 'month'); }
function own(d: unknown): string[] { return (isObj(d) && Array.isArray(d.dims) ? d.dims as unknown[] : []).map(String).filter((k) => k !== 'month'); }
function hasMonths(A: Page): boolean { return isObj(A) && Array.isArray(A.months) && A.months.length > 1; }

// The grouping a chart opens at: its own, where the page has it, else the page's first, else its months; "" every line.
export function start(d: unknown, A: Page): string {
  const o = own(d), ks = keys(A);
  if (o.length) return ks.length && ks.indexOf(o[0]!) < 0 ? ks[0]! : o[0]!;
  if (ks.length) return ks[0]!;
  return hasMonths(A) ? 'month' : '';
}

// What a level deeper is tried by, in order: the groupings not used yet, the chart's own first, then "month", then "" (every line).
export function order(d: unknown, A: Page, given?: unknown): string[] {
  const used = Array.isArray(given) ? given as unknown[] : [], ks = keys(A), o = own(d).filter((k) => ks.indexOf(k) >= 0);
  const out = o.concat(ks).filter((k, i, a) => used.indexOf(k) < 0 && a.indexOf(k) === i);
  if (hasMonths(A) && used.indexOf('month') < 0) out.push('month');
  if (used.indexOf('') < 0) out.push('');
  return out;
}

// A description with filters of its own is narrowed there; any other in its view.
function apart(d: unknown): boolean { return isObj(d) && !!d.ap && isObj(d.f) && Object.keys(d.f).length > 0; }

// The description of a level: one grouping, "month", or "" every line, narrowed by the steps taken.
export function level(d: unknown, by: unknown, path: unknown, view?: unknown): { d: Values; view: View } {
  const o = copy(d), v: View = { months: [], F: {} }, was = d as Values;
  STILL.forEach((k) => { delete o[k]; });
  if (isObj(view)) {
    const F = view.F;
    if (Array.isArray(view.months)) v.months = view.months.map(String);
    if (isObj(F)) Object.keys(F).forEach((k) => { const f = F[k]; if (Array.isArray(f)) v.F[k] = f.map(String); else if (isObj(f)) v.F[k] = copy(f); });
  }
  const g = typeof by === 'string' ? by : '';
  o.dims = g ? [g] : []; o.split = ''; o.multi = ''; o.drill = false; o.slice = ''; o.trend = ''; o.more = []; o.title = ''; o.size = 'w12'; o.mode = ''; o.rank = false; o.calc = '';
  o.form = g === 'month' ? (has(TIME, was.form) ? was.form : 'line') : g ? (has(KEEP, was.form) ? was.form : 'bars') : 'lines';
  o.top = g && g !== 'month' ? TOP : 0; o.sort = g === 'month' ? 'name' : 'value'; o.hpx = g ? 420 : 0;
  const inF = apart(d), f = isObj(was.f) ? copy(was.f) : {};
  o.f = f;
  (Array.isArray(path) ? path as unknown[] : []).slice(0, DEEP).forEach((p) => {
    if (!isObj(p) || typeof p.k !== 'string' || !p.k || p.n == null) return;
    const n = String(p.n);
    if (inF || f[p.k]) f[p.k] = [n]; else if (p.k === 'month') { v.months = [n]; delete v.F.month; } else v.F[p.k] = [n];
  });
  return { d: o, view: v };
}

// The names from the top down.
export function trail(name: unknown, path: unknown): string[] {
  return [txt(name, 80) || 'The chart'].concat((Array.isArray(path) ? path as (Step | null | undefined)[] : []).map((p) => txt(p && (p.s || p.n), 80)));
}
export function said(g: unknown, more?: unknown): string { return g === '' ? 'The finest level: every line behind the figure.' : more ? 'Click a mark to dive into it.' : 'Nothing deeper under this: it is the finest the data has.'; }
