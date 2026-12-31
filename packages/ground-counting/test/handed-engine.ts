// What the rules of a chart engine were handed when their answers were recorded: a small page of 24 lines, and small rules that stand in for parts which have
// not moved. The recorded answers hold for these alone.
import type { Cube, Group, LinesAsk, NotedAsk, TimesAsk, linesRules, notedRules, timesRules } from '../src/index.ts';
import { periods } from './handed.ts';

type Line = any[];
type Loose = Record<string, any>;
export interface View { lens?: Loose; over?: Loose; steer?: string; lag?: number; free?: number; day?: number; exact?: number; columns?: number; none?: number; frozen?: number }

const C: Record<string, number> = { month: 0, shop: 1, kind: 2, person: 3, hours: 4, amount: 5, plan: 6, when: 7 };
const NAMES: Record<string, any[]> = {
  shop: ['North', 'South|East', '', 'West'], kind: ['Tea', null, 'Coffee'], person: ['Ann', 'Bo', 'Cy', '(none)'],
  when: ['2024-12-30', '2025-01-06', '2025-02-14', '2025-12-31', '2026-01-01', '2026-02-28', '2026-03-01'],
};
const MONTHS = ['2024-12', '2025-01', '2025-02', '2025-12', '2026-01', '2026-02', '2026-03'];
// Twenty-four lines: figures with decimals, below nought, blank and nought, one line with no shop and no day, and a figure that is below nought in the first line alone.
const FIGURES = [12.5, 0, -3.25, null, 7, 0.1, 0.2, 100, 0, null, 41, 1e-3, 8, 8, -8, 3, 0, 19.99, 5, 1200, null, 2, 6, 0.3];
export const lines = (): Line[] => FIGURES.map((v, i) => [MONTHS[(i * 5) % 7]!, i === 9 ? null : (i * 3 + (i >> 2)) % 4, i % 3, (i * 7) % 4, [2, 0, 5.5, 1][i % 4]!, [4, 10, 2.25, 0, 7][i % 5]!, v, i === 9 ? null : (i * 5) % 7, i ? 1 : -1]);

const add = (a: any, b: any): number => Math.round(((a || 0) + (b || 0)) * 1e4) / 1e4;
const sum = (col: number, more: Loose): Loose => ({ col, sum: true, add: (a: any, r: Line) => add(a, r[col]), val: (a: any) => (a === undefined ? undefined : a), of: (r: Line) => r[col], ...more });
const MEAS: Record<string, Loose> = {
  amount: sum(5, { label: 'Amount', colsum: 5 }), hours: sum(4, { label: 'Hours', colsum: 4, of: undefined }), plan: sum(6, { label: 'Plan' }), rows: { label: 'Rows', sum: true, one: true, add: (a: any) => (a || 0) + 1, val: (a: any) => a },
  people: { label: 'People', people: true, add: (a: any, r: Line) => ({ ...a, [r[3]]: 1 }), val: (a: any) => Object.keys(a || {}).length }, price: { label: 'Price', ratio: true, of: (r: Line) => [r[5], r[4]], add: (a: any, r: Line) => [add(a && a[0], r[5]), add(a && a[1], r[4])], val: (a: any) => (a && a[1] ? a[0] / a[1] : null) },
  far: sum(5, { label: 'Far', join: true }), mean: sum(6, { label: 'Mean', way: 'avg', base: 'plan' }), count: sum(6, { label: 'Count', way: 'count', base: 'plan' }), whole: sum(5, { label: 'Whole', col: undefined, colsum: undefined, of: undefined }),
  dip: sum(8, { label: 'Dip', colsum: 8 }), dipOf: sum(8, { label: 'Dip' }), dipCol: sum(8, { label: 'Dip', of: undefined }), ids: { label: 'Ids', ids: true }, kinds: { label: 'Kinds', count: 'kind' }, diff: { label: 'Different', way: 'diff', base: 'plan' }, avg: sum(5, { label: 'Average', avg: true }),
};
const DIM: Record<string, Loose> = { shop: { key: 'shop', label: 'Shop', many: 'shops' }, kind: { key: 'kind', label: 'Kind', many: 'kinds' }, person: { key: 'person', label: 'Person', many: 'people' }, when: { key: 'when', label: 'Day', many: 'days' }, month: { key: 'month', label: 'Month', many: 'months' },
  'month:q': { key: 'month:q', label: 'Quarter', tm: { k: 'month', g: 'q' } }, 'month:y': { key: 'month:y', label: 'Year', tm: { k: 'month', g: 'y' } }, 'when:w': { key: 'when:w', label: 'Week', tm: { k: 'when', g: 'w' } }, 'when:d': { key: 'when:d', label: 'Day', tm: { k: 'when', g: 'd' } }, 'when:m-': { key: 'when:m-', label: 'Month', tm: { k: 'when', g: 'm', w: '-' } } };

const freeze = (v: any): any => { if (v && typeof v === 'object' && !Object.isFrozen(v)) { Object.freeze(v); Object.values(v).forEach(freeze); } return v; };
const same = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const dayOf = (n: number): string => new Date(n * 86400000).toISOString().slice(0, 10), number = (day: string): number => Date.parse(`${day}T00:00:00Z`) / 86400000;

// The lines as columns, as the old rule reads them: a column's figures, its members, and the sums down it.
const columns = {
  on: true,
  figure: (every: Line[], c: number): number[] | null => (every.every((r) => typeof r[c] === 'number') ? every.map((r) => r[c]) : null),
  units: (every: Line[], c: number): number[] | null => (every.every((r) => typeof r[c] === 'number') ? every.map((r) => Math.round(r[c] * 1e4)) : null),
  group(every: Line[], c: number): Group { const keys: string[] = [], at = every.map((r) => { if (r[c] == null) return -1; const k = String(r[c]); if (!keys.includes(k)) keys.push(k); return keys.indexOf(k); }); return { at: Int32Array.from(at), keys, n: keys.length }; },
  lines(every: Line[], rows: Line[]): number[] | null { const l = rows.map((r) => every.indexOf(r)); return l.includes(-1) ? null : l; },
  sums(o: any): any {
    const R1 = o.n1 || 0, R2 = o.n2 || 0, n2 = R2 + 1, s1: number[] = [], s2: number[] = [], o1: number[] = [], o2: number[] = [], co: number[] = [], cell = new Map<number, number>(), n1seen: number[] = []; let all = 0, seen = false;
    for (const j of o.ln) {
      let a = o.a1 ? o.a1[j] : 0, b = o.a2 ? o.a2[j] : 0; if (a < 0 || b < 0) continue;
      const x = (o.v ? o.v[j] : 1) / (o.unit || 1); n1seen[a] = 1; if (o.rest1 && !o.rest1[a]) a = R1; if (o.rest2 && !o.rest2[b]) b = R2;
      all = add(all, x); seen = true; if (o.a1) { if (!o1.includes(a)) o1.push(a); s1[a] = add(s1[a], x); }
      if (o.a2) { if (!o2.includes(b)) o2.push(b); s2[b] = add(s2[b], x); const k = a * n2 + b; if (!co.includes(k)) co.push(k); cell.set(k, add(cell.get(k), x)); }
    }
    return { all, seen, s1, o1, s2, o2, cell, co, n2, n1seen, R1, R2 };
  },
};

// One page, as one engine is handed it; `log` keeps what was asked of the memory, `view` what stands over the page now.
function page(view: View = {}) {
  const rows = lines(), log: string[] = [], kept = new Map<string, unknown>(), days = (r: Line): number | null => (r[7] == null ? null : number(NAMES.when![r[7]]));
  if (view.none) rows.forEach((r, i) => { r[0] = MONTHS.indexOf(r[0]); if (i === 9) r[0] = null; });      // the months by their place, as a page of another kind has them
  if (view.frozen) freeze(rows);
  const once = <T>(l: readonly unknown[], key: string, work: () => T): T => { log.push(`${l.length} ${key}`); const k = `${l.length} ${key} ${JSON.stringify(l.slice(0, 3))}`; if (!kept.has(k)) kept.set(k, work()); return kept.get(k) as T; };
  const isT = (k: string): boolean => k === 'month' || !!(DIM[k] && DIM[k]!.tm), value = (v: any): number | null => (Array.isArray(v) ? (v[1] ? v[0] / v[1] : null) : typeof v === 'number' ? v : null);
  const loose = (but: string[]): Line[] => rows.filter((r) => but.includes('month') || r[0] !== '2024-12' && r[0] !== 0), D = { dims: NAMES, personIds: view.none ? { 0: 1 } : { 0: 1, 1: 1, 2: 1 }, rows } as Loose;
  const env: Loose = { cur: () => (view.none ? null : { rows: loose([]), every: rows, ...(view.free ? { free: (k: string) => rows.filter((r) => k === 'month' && r[1] !== 0) } : { [view.day ? 'without' : 'loose']: loose }) }), ...(view.day ? { day: (k: string) => (k === 'month' || k === 'when' ? days : null) } : {}) };
  const times: TimesAsk = { C, D: D as TimesAsk['D'], X: { M: MONTHS }, DIM: DIM as TimesAsk['DIM'], tmDays: (k) => (view.day && k !== 'kind' ? days : null), lag: () => !!view.lag, periods: () => ({ day: dayOf, key: (d, g) => (typeof d === 'string' ? periods.key(d.length === 7 ? `${d}-15` : d, g) : null), of: (k, w) => (w === '-' ? String(k).slice(5) : String(k)) }), once };
  const pvFig = (m: Loose): ((r: Line) => any) | null => (m.of ? m.of : typeof m.col === 'number' ? (r) => r[m.col] : null);
  return { rows, log, once, isT, value, D, env, times, pvFig, days };
}
const at = (rows: Line[], l: readonly Line[] | null | undefined): unknown => l && l.map((r) => { const i = rows.indexOf(r); return i < 0 ? r : i; });
const picked = (rows: Line[], which: unknown): Line[] => (Array.isArray(which) ? which.map((i) => rows[i]!) : rows);

// The period of each line, asked of a page.
export function timesAsked(make: typeof timesRules) {
  return {
    tmFn: (dim: string, view: View) => { const p = page(view), f = make(p.times).tmFn(dim); return p.rows.map(f).concat(f([null, 1, 1, 1, 1, 1, 1, null])); },
    tmGroup: (dim: string, view: View) => { const p = page(view), g = make(p.times).tmGroup(p.rows, dim); return [Array.from(g.at), g.keys, g.n, p.log]; },
  };
}

// Which period is over, asked of a page.
export function notedAsked(make: typeof notedRules) {
  const rules = (view: View) => {
    const p = page(view), over = (l: readonly string[], g: string) => { const s = [...l].sort(); return s.length ? `${g}<${s[s.length - 1]}` : null; };
    const ask: NotedAsk = { C, D: view.none ? {} : { dims: NAMES }, DIMS: [{ key: 'month' }, { key: 'when' }, { key: 'kind' }, { key: 'lost' }], MEAS, pvFig: p.pvFig, tmOwn: (k) => (k === 'month' ? 'm' : k === 'when' ? 'd' : ''), tmDays: p.times.tmDays,
      bookData: () => (view.none ? null : p.rows), ntSpan: (_d, k) => (k === 'when' ? p.rows.slice(0, 9) : null), value: p.value, once: p.once, ready: () => !view.free, over: view.lag ? () => null : over, day: dayOf };
    return { p, r: make(ask) };
  };
  return {
    ntDays: (k: string, v: View) => rules(v).r.ntDays(k), ntBases: (d: Loose, v: View) => rules(v).r.ntBases(d), ntGrow: (d: Loose, v: View) => { const { p, r } = rules(v); return [r.ntGrow(d), p.log]; },
    ntLast: (which: unknown, k: string, b: string, v: View) => { const { p, r } = rules(v); return [r.ntLast(picked(p.rows, which), k, b), p.log]; }, ntOver: (keys: string[], v: View) => { const { p, r } = rules(v); return [r.ntOver(keys), p.log]; },
    ntStamps: (which: unknown, k: string, m: string, v: View) => { const { p, r } = rules(v); return r.ntStamps(picked(p.rows, which), k, m ? p.pvFig(MEAS[m]!) : null); }, ntLeast: (l: (string | null)[]) => rules({}).r.ntLeast(l),
  };
}

// The lines a chart counts, their sums and their order, asked of a page.
export function linesAsked(make: typeof linesRules, timesMake: typeof timesRules) {
  const rules = (view: View = {}) => {
    const p = page(view), T = timesMake(p.times), put: Loose = { now: null };
    const lens = view.lens && { rows: (l: Line[], but: unknown) => { p.log.push(`lens ${JSON.stringify(but)}`); const g = put.now; return l.filter((r) => (g ? g.months.includes(r[0]) : true) && (view.lens!.shop === undefined || ([] as unknown[]).concat(but || []).includes('shop') || r[1] === view.lens!.shop)); }, get: () => view.lens!.held, put: (v: unknown) => { p.log.push(`put ${JSON.stringify(v)}`); put.now = v && (v as Loose).months ? v : null; } };
    const over = view.over && { bare: !!view.over.bare, rows: (l: Line[], but: unknown) => { p.log.push(`over ${JSON.stringify(but)}`); return l.filter((r) => r[2] === view.over!.kind); } };
    const eff = (d: Loose): Loose | null => (d.op ? (MEAS[d.m] && MEAS[d.mb] ? { label: 'Made', ratio: true, add: (a: any, r: Line) => [add(a && a[0], r[MEAS[d.m]!.col]), add(a && a[1], r[MEAS[d.mb]!.col])], val: (a: any) => (a ? a[0] - a[1] : null) } : null) : MEAS[d.m] || null);
    const ask: LinesAsk = {
      C: view.none ? { ...C, month: undefined as never } : C, D: p.D as LinesAsk['D'], DIM, MEAS, MI: Object.fromEntries(MONTHS.map((m, i) => [m, i])), env: p.env, ONCE: { shop: 1 }, NODIM: { figure: 1 }, SEP: '\u0001',
      X: { monYear: (k: string) => `<${k}>`, name: (d: string, k: string) => (d === 'month' ? k : String((NAMES[d] || [])[k as never] ?? 'Not given')) },
      eff, inner: (d: Loose, o: Loose) => ({ m: d.m, split: '', dims: [], sort: 'value', twice: d.twice, ...o }), has: (o: object, k: any) => Object.prototype.hasOwnProperty.call(o, k), num: (v: any) => v || 0, size: (o: object) => (o ? Object.keys(o).length : 0), XA: add,
      lens: () => lens || null, over: () => over || null, steer: () => (view.steer ? { k: view.steer } : null), bareCur: () => ({ rows: p.rows, every: p.rows }), steered: (d: Loose, l: Line[]) => (view.steer ? l.filter((r) => r[0] === view.steer) : null),
      derive: (d: Loose, q: Cube) => { if (d.calc) { const was = q.v1; q.v1 = {}; Object.keys(was).forEach((k) => { q.v1[k] = was[k] == null ? null : was[k] * 2; }); } }, bookData: () => (view.none ? null : p.rows), isT: p.isT, tmFn: T.tmFn, tmGroup: T.tmGroup, pvFig: p.pvFig, VDIMS: () => ({ level: (l: Line[], m: any) => (r: Line) => `${l.length}${m ? m.label : ''}${r[1]}` }),
      once: p.once, did: (w: string) => { p.log.push(w); }, sig: (o: unknown) => JSON.stringify(o), CUBES: { ask: (_l, sig, work) => { p.log.push(sig); const v = work(), o: Loose = {}; for (const k of Object.keys(v)) o[k] = freeze(v[k]); return o; } },
      columns: view.columns === 0 ? { ...columns, on: false } : columns, exactOn: () => (view.exact ? 1e4 : 0), value: p.value, had: (l: Line[], key: any, of: any) => { if (!of || !key) return null; const o: Loose = {}; l.forEach((r) => { if (p.value(of(r)) !== null) o[key(r)] = 1; }); return o; }, hollow: (op: string, v: any, a: any, b: any) => v === 0 && (a === null || (op !== 'sub' && b === null)),
      sort: (keys: string[], d: Loose, o: Loose) => { const l = keys.filter((k) => k !== '~').sort((a, b) => (d.sort === 'hand' ? (o.hand || []).indexOf(o.name(a)) - (o.hand || []).indexOf(o.name(b)) : d.sort === 'by' && o.by ? (o.by(b) || 0) - (o.by(a) || 0) : d.sort === 'name' && o.sorter ? o.sorter(o.name(a), o.name(b)) : (o.val(b) || 0) - (o.val(a) || 0)) || same(a, b)); if (d.up) l.reverse(); return keys.includes('~') ? l.concat('~') : l; },
      plain: (d: Loose) => !d.up && !d.hand && d.sort !== 'by', for2: (d: Loose) => ({ sort: d.sort2 || 'value', up: d.up2, hand: d.hand }), inData: (a: string, b: string) => +a - +b,
      sorter: (l: string[], by: unknown) => (a: string, b: string) => same(a, b) * (by ? 1 : -1) || l.length, by: (d: any) => (d ? 1 : 0), several: (l: string[], sep: string, by: unknown[]) => (a: string, b: string) => same(a.split(sep).reverse().join(), b.split(sep).reverse().join()) * (by[0] ? 1 : -1) || l.length,
      ordered: (keys: string[], name: any, by: any) => { const s = typeof by === 'function' ? by(keys.map(name)) : same; return keys.sort((a, b) => s(name(a), name(b))); },
      says: (v: any, o: Loose) => JSON.stringify([v, o.month('2026-01'), o.day(3), o.old, o.num(1234.5), o.by('plan'), o.by('none')]), daily: (v: any) => !!(v && v.day), dayNo: (t: any) => t + 1, dayWords: (n: any) => `day ${n}`, today: () => '2026-02-01', present: () => ({ day: 5 }),
      dayIn: (n: number | null, m: any, x: any) => (n == null ? (m ? number(`${m}-01`) : null) : x && x.skip ? null : n), newest: (l: Line[], day: any, k: string) => { const s = l.map(day).filter((v) => v != null).sort((a: any, b: any) => b - a); return s.length ? `${k}:${dayOf(s[0] as number)}` : ''; },
      filterOwn: (l: Line[], f: any, xf: any, io: any, each: any) => {
        const miss: string[] = [], said: string[] = [], IO = io.rules(l); let out = l; const run = each === undefined ? null : typeof each === 'object' && each ? Object.keys(each) : each;
        for (const k of Object.keys(f || {})) {
          if (!io.has(k)) { miss.push(k); continue; } const v = f[k];
          if (!Array.isArray(v)) { said.push(io.words(k, v)); const by = IO.by(k) as (r: Line) => number, most = Math.max(...out.map(by)); out = io.once(out, `rule ${k}`, () => out.filter((r) => (v.top ? by(r) === most : (IO.val(r, k, v) ?? -1) >= v.from))); continue; }
          const s = v.map((n: string) => io.find(k, n)).filter((x: unknown) => x !== null); said.push(`${io.label(k)}: ${v.map((n: string) => io.called(k, n)).join()} of ${s.length ? io.many(k) : 'none'}`); out = out.filter((r) => s.includes(r[io.col(k)]));
        }
        for (const k of Object.keys(xf || {})) out = out.filter((r) => !xf[k].map((n: string) => io.find(k, n)).includes(r[io.col(k)]));
        return { rows: out, run, dead: !out.length, said, miss, gone: xf ? 1 : 0 };
      },
    };
    return { p, r: make(ask), put };
  };
  const plainCube = (q: Cube | null): unknown => q && { ...q, m: q.m ? q.m.label : q.m };
  return {
    apart: (d: Loose) => rules().r.apart(d), ruleBy: (k: string) => rules().r.ruleBy(k), ruleSays: (v: unknown, view: View) => rules(view).r.ruleSays(v), ordName: (ds: string[], k: string) => rules().r.ordName(ds, k),
    ruleIo: (which: unknown, k: string, view: View) => { const { p, r } = rules(view), l = picked(p.rows, which), io = r.ruleIo(l); return [io.F, io.months(), io.now, io.names(k), io.rows === l, l.map((x) => [io.of(x, k), io.val(x, k, { lo: 1 }), io.by(k)(x)]), io.top, io.today]; },
    OWNIO: (k: string, name: string) => { const { r } = rules({ day: 1 }), io = r.OWNIO; return [io.has(k), io.col(k), io.has(k) && io.label(k), DIM[k] && io.many(k), DIM[k] && io.find(k, name), io.called(k, name), io.words(k, { day: 1 })]; },
    daysOnly: (which: unknown, x: any, view: View) => { const { p, r } = rules(view); return [at(p.rows, r.daysOnly(picked(p.rows, which), x)), p.log]; }, ruled: (fs: Loose, view: View) => { const { p, r } = rules(view); return at(p.rows, r.ruled(p.rows, fs)); },
    own: (d: Loose, past: string | undefined, list: string[] | undefined, each: unknown, view: View) => { const { p, r } = rules(view), o = r.own(d, past, list, each); return [{ ...o, rows: at(p.rows, o.rows) }, d, p.log]; },
    yearBack: (d: Loose, view: View) => { const { p, r } = rules(view), y = r.yearBack(d, r.own(d)); return [y && { was: at(p.rows, y.was), rows: at(p.rows, y.rows) }, d, p.log]; },
    yearPut: (d: Loose, which: unknown, was: unknown, view: View) => { const { p, r } = rules(view), q = r.cube(picked(p.rows, which), d, 0, 0); if (view.free) q.v1 = { ...q.v1 }; r.yearPut(d, q, picked(p.rows, was)); return plainCube(q); },
    blanks: (d: Loose, q: Cube) => { rules().r.blanks(d, q); return q; },
    keyFn: (dim: string, m: string, which: unknown, view: View) => { const { p, r } = rules(view), l = picked(p.rows, which), f = r.keyFn(l, dim, MEAS[m] || {}); return f && l.map(f); },
    cube: (d: Loose, which: unknown, keep1: number | undefined, keep2: number | undefined, view: View) => { const { p, r } = rules(view), l = which === 'none' ? (null as never) : picked(p.rows, which), q = r.cube(l, d, keep1, keep2), twice = r.cube(l, d, keep1, keep2); return [plainCube(q), q.keys1 === twice.keys1, p.log]; },
  };
}
