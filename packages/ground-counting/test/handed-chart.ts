// What the chart's smaller rules were handed when their answers were recorded: a figure's way of being written, eight countries, a source that is linked to
// another. The recorded answers hold for these alone.
import type * as part from '../src/index.ts';

type Loose = Record<string, any>;
type Part = typeof part;

export function dctlAsked(d: Pick<Part, 'dctlPass' | 'dctlWithin' | 'dctlKeep' | 'dctlLevers'>) {
  return {
    dctlPass: (F: Record<string, Loose>, line: Loose, skip?: unknown, known?: string[]) => d.dctlPass(F, (r, k) => r[k], line, skip, known && ((k) => known.includes(k))),
    dctlWithin: (rows: Loose[], R: any) => { const got = d.dctlWithin(rows, R, (r, m) => r[m]); return [got, got === rows]; },
    dctlKeep: (rows: any, C: any, F: any, skip: unknown, memory: number) => { const log: unknown[] = [], got = d.dctlKeep(rows, C, F, skip, memory ? (l, key, work) => { log.push([l === rows, key]); return work(); } : undefined); return [got, got === rows, log]; },
    dctlLevers: (what: unknown, own: unknown, m: string, measures: unknown) => d.dctlLevers(what, own, m, measures, (label) => `<${label}>`),
  };
}

// name, two letters, three letters, part of the world, in English, French and Spanish, its shape, its box, other names
const BORDERS: part.Borders = {
  continents: ['Europe', 'Asia'],
  countries: [
    ['GB', 'GBR', 0, 'United Kingdom', 'Royaume-Uni', 'Reino Unido', 'M0', [10, 20, 30, 45]], ['KR', 'KOR', 1, 'South Korea', 'Corée du Sud', 'Corea del Sur', 'M1', [1, 2, 3, 4], ['Korea, Republic of']],
    ['KP', 'PRK', 1, 'North Korea', 'Corée du Nord', 'Corea del Norte', 'M2', [5, 6, 7, 8], ['Korea North']], ['US', 'USA', 3, 'United States', 'États-Unis', 'Estados Unidos', 'M3', [0, 0, 5, 5]],
    ['', 'XKX', 0, 'Kosovo', 'Kosovo', 'Kosovo', 'M4', [9, 9, 9, 9], ['Georgia']], ['GE', 'GEO', 1, 'Georgia', 'Géorgie', 'Georgia', 'M5', [2, 2, 2, 2]], ['LC', 'LCA', 4, 'Saint Lucia', 'Sainte-Lucie', 'Santa Lucía', 'M6', [3, 3, 3, 3], ['Bahamas']],
    ['BS', 'BHS', 4, 'The Bahamas', 'Bahamas', 'Bahamas', 'M7', [4, 4, 4, 4]], ['TT', 'TTO', 4, 'Trinidad and Tobago', 'Trinité-et-Tobago', 'Trinidad y Tobago', 'M8', [6, 6, 6, 6]], ['CI', 'CIV', 2, "Côte d'Ivoire", 'Côte d’Ivoire', 'Costa de Marfil', 'M9', [7, 7, 7, 7]],
  ],
};
export function fillAsked(f: Pick<Part, 'fillReady' | 'fillOf' | 'fillClean' | 'fillAsked' | 'fillPlaced' | 'fillSteps' | 'fillAt'>) {
  const set = f.fillReady(BORDERS), codes = 'CN VA HK BA TT PS IE ZA SA NZ GR GB KR CZ NL TR AE US CD CG MM SZ MK CV CI VN IR SY RU TW'.split(' ');
  const world = f.fillReady({ countries: codes.map((c) => [c, `${c}3`, 0, c, c, c, '', [0, 0, 0, 0]]) });
  return {
    everyday: (names: string[]) => names.map((n) => codes[world.find(n)] || ''),
    fillReady: () => [set.list, set.parts], find: (names: unknown[]) => names.map(set.find), fillOf: f.fillOf, fillClean: f.fillClean, fillAsked: f.fillAsked, fillSteps: f.fillSteps, fillAt: f.fillAt,
    fillPlaced: (rows: [string, string, number | null][], over?: unknown) => f.fillPlaced(rows, set.find, (a, b) => (Array.isArray(a) ? a.length * 100 : a + b), over),
  };
}

const WAYS: Record<string, (v: number) => string> = {
  whole: (v) => Math.round(v).toLocaleString('en-US'), money: (v) => `${v < 0 ? '-' : ''}$${Math.round(Math.abs(v)).toLocaleString('en-US')}`, fine: (v) => v.toLocaleString('en-US', { maximumFractionDigits: 6 }),
  short: (v) => (Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(1)}K` : String(Math.round(v))), words: () => 'much', kilo: (v) => `${Math.round(v)} kg`,
};
export function goalAsked(make: Part['goalRules']) {
  const g = make({ less: (name) => name === 'Cost' });
  return {
    goalRules: () => Object.keys(g).sort(), clean: g.clean, on: g.on, has: g.has, kind: g.kind, low: g.low, met: g.met, reach: g.reach, rate: g.rate, from: g.from, borders: g.borders, some: g.some, months: g.months, prior: g.prior, out: g.out, change: g.change, blank: g.blank,
    against: g.against, share: (v: number, goal: number) => g.share(v, goal, (p) => `${p.toFixed(1)}%`), edge: (v: number, low: unknown, way: string) => g.edge(v, low, WAYS[way]!), write: (v: number, way: string) => g.write(v, WAYS[way]!), lacks: (asked: unknown, list: string[], v: Loose) => g.lacks(asked, list, v, (m) => `<${m}>`),
  };
}

export function tableAsked(t: Pick<Part, 'tableCounts' | 'tableWhole' | 'tableChange' | 'tableSeen' | 'tableMoved' | 'tableCount'>) {
  return {
    tableCounts: t.tableCounts, tableWhole: t.tableWhole, tableChange: t.tableChange, tableSeen: t.tableSeen,
    tableMoved: (a: number, d: number | null, least: number) => t.tableMoved(a, d, least, (v) => `[${v}]`, (p) => `${p.toFixed(1)}%`),
    tableCount: (rows: { k: string; v?: unknown; w?: unknown }[], shown?: number) => t.tableCount<{ k: string; v?: unknown; w?: unknown }>({ val: (r) => r.v, fig: shown ? (r) => r.w : undefined }, rows),
  };
}

// A source of this page, linked by `links`, and the other one `o`: what each figure of it says of the page's own lines.
export function sheetAsked(s: Pick<Part, 'sheetJoined'>) {
  return {
    sheetJoined: (d: Loose, o: Loose | null) => {
      const measures: Record<string, part.JoinedMeasure> = {}, log: unknown[] = [];
      s.sheetJoined(d, measures, {
        other: (to) => { log.push(to); return o; }, meet: (names, name, theirs, ours) => { log.push([name, theirs, ours]); return (names as unknown[]).flatMap((n, i) => (parseFloat(String(n)) * 100 === parseFloat(String(name)) || String(n).trim().toLowerCase() === String(name).toLowerCase() ? [i] : [])); },
        hundred: (_o, k) => (k === 'rate' ? 100 : 1), percent: (_o, k) => (k === 'rate' ? 1 : 0), mean: (a, v) => { const x = a || [0, 0]; if (v !== null) { x[0] += Array.isArray(v) ? v[0] : v; x[1] += Array.isArray(v) ? v[1] : 1; } return x; }, value: (v) => (typeof v === 'number' ? v : null), word: (label) => label.toLowerCase(),
      });
      const ids = ['north', 'south', '25%', '0.25', '', 'nobody', 'new york'];
      return [Object.entries(measures).map(([k, m]) => [k, { ...m, ids: (d.rows as unknown[]).map(m.ids), worth: ids.map(m.worth), seen: ids.map(m.seen), whole: m.whole() }]), log];
    },
  };
}
