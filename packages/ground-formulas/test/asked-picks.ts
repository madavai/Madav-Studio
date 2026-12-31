// How the kept questions put to the picks and to the explanations are asked: [the name of the rule, what it is given]. What JSON cannot hold stands as a word of its own:
// { "~parts": a formula, at, v } what `parts` reads from it, one part changed; { "~nf": n } how the cells a formula reads are written; { "~name": 1 } a column's heading; { "~tables": 1 } the two
// tables of a sheet; { "~o": n } the sheet a formula would be written into, row by row.
import { F, how, others, picks } from './engine-stands-in.ts';

type Any = any;
const TABLES = [
  { r: 0, a: 1, b: 6, c0: 0, c1: 5, heads: ['Country', 'Product', 'Units', 'Day', 'Rate', 'Ok'], figs: [false, false, true, false, true, false] },
  { r: 9, a: 10, b: 14, c0: 1, c1: 3, heads: ['Name', "It's", 'A]b'], figs: [false, true, true] },
];
const SHEETS = [
  [['Country', 'Product', 'Units', 'Day', 'Rate', 'Ok'], ['France', 'Pens', '40', '2 Mar 2026', '25%', 'TRUE'], ['Spain', 'Paper', '15', '3 Mar 2026', '12.5%', 'FALSE'], ['France', 'Ink', '25', '1 Jan 2026', '5%', 'TRUE'], ['Italy', 'pens', '0', '29 Feb 2024', '', 'yes'], ['Spain', 'Pens', '60', '31 Dec 2025', '100%', ''], ['France', 'Paper', '8', '2026-03', '0%', '#N/A']],
  [['-100', '30', '40', '50', '20', '10'], ['1 Jan 2026', '1 Apr 2026', '1 Jul 2026', '1 Jan 2027', '29 Feb 2028', '31 Dec 9999'], ['0.05', '0.1', '-0.5', '1', '12', '360'], ['1000', '-1000', '0', '5', '7', '3'], ['été', 'ÑANDÚ', 'Straße', '東京', 'tab\tin', 'line\nin'], ['', '', '', '', '', ''], ['TRUE', 'true', 'FALSE', 'x', '1', '0']],
];
F.away(others);
const P: Any = { ...F, ...picks() }, HOW = how();
// The sheet a formula would be written into, as the picks ask it: a cell's words, and what the formula answers there with other words in some cells.
function into(kind: number): Any {
  const sheet = SHEETS[kind === 2 ? 1 : 0]!, words = (r: number, c: number): string => (r === 1 && c === 7 && kind === 1 ? '#DIV/0!' : sheet[r]?.[c] || '');
  const ask = (text: string, r: number, cells?: [number, number, unknown][]): Any => {
    const rows: Any[][] = sheet.map((l) => l.map((t) => ({ t }))); for (const [a, b, w] of cells ?? []) if (rows[a]) rows[a][b] = { t: String(w) };
    while (rows.length <= r) rows.push(rows[0]!.map(() => ({ t: '' }))); for (const l of rows) l.push({ t: '' }); rows[r]![6] = { t: '', fm: text, fa: 1 }; return F.tcalc({ rows })[r][6] ?? { v: null };
  };
  return { words, figure: (w: string) => (/^-?\d+(\.\d+)?$/.test(w) ? +w : null), own: 'zz', ask, ...(kind === 1 ? { next: (r: number) => (r === 2 ? 3 : r) } : {}) };
}
function given(v: Any): Any {
  if (!v || typeof v !== 'object') return v; if ('~tables' in v) return TABLES; if ('~name' in v) return (t: Any, c: number) => (t?.heads ? t.heads[c - t.c0] || '' : ''); if ('~o' in v) return into(v['~o']);
  if ('~nf' in v) return (_r: number, c: number) => [null, { k: 'pct' }, { k: 'cur', d: 2 }, c === 2 ? { k: 'cur' } : null][v['~nf']];
  if ('~parts' in v) { const p = P.parts(v['~parts']); if (p?.vals && v.v !== undefined && v.at < p.vals.length) p.vals[v.at] = v.v; return p; } return v;
}
// A sentence of the explanations asks what stands for each of its marks: in turn known, not known, left out, a word, or a piece of the reader's own.
const pieces = (kind: number): Any => ({ say: (w: string) => w, of: (t: string) => (kind === 0 ? [{ v: 'x' }] : kind === 1 ? (t === '0' ? null : t) : kind === 2 ? undefined : kind === 3 ? t.toUpperCase() : t.length > 2 ? null : [{ v: t, no: 1 }]) });

// One question's answer, as JSON says it; where the rule stops, with what words.
export function answer([name, told]: [string, Any[]]): unknown {
  const said = (w: string): string => (told[1] ? w.toUpperCase() : w); let v: Any;
  try {
    if (name === 'how.read') v = HOW.read(told[0], pieces(told[1]));
    else if (name === 'how.find') v = HOW.find(told[0], (x: Any) => (x.k ? [x.name, said(x.name), x.say, x.find, HOW.asks(x.k)].join(' ') : `${x.n} ${P.about(x.n)} ${said(P.about(x.n))} ${HOW.asks(x.n)}`), [...P.cards, ...F.all.map((n: string) => ({ n }))]);
    else v = (name.startsWith('how.') ? HOW[name.slice(4)] : P[name])(...told.map(given));
  } catch (e) { return `stops: ${(e as Error).message}`; }
  return v === undefined ? '~undefined' : JSON.parse(JSON.stringify(v, (_k, x) => (typeof x === 'number' && !Number.isFinite(x) ? `~${x}` : x === undefined ? '~undefined' : typeof x === 'function' ? '~fn' : x)));
}
export const cards = (): unknown => JSON.parse(JSON.stringify(P.cards));
