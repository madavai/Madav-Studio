// A check of a data source in plain words, and what it found. A check comes here cleaned (templates/datarules.js, `one`).
export interface Check { kind: string; col: string; list?: string[]; min?: number; max?: number; like?: string }
// How the place that shows it writes a column's name, a count and a figure.
export interface CheckWays { label?: (col: string) => string; count?: (n: number) => string; figure?: (col: string, v: number) => string }

function ways(o?: CheckWays | null): Required<CheckWays> {
  o = o || {};
  return { label: typeof o.label === 'function' ? o.label : String, count: typeof o.count === 'function' ? o.count : String, figure: typeof o.figure === 'function' ? o.figure : (_, v) => String(v) };
}
export function checkSaid(c: Check, o?: CheckWays | null): string {
  const w = ways(o), L = w.label(c.col);
  return c.kind === 'given' ? L + ' is never empty' : c.kind === 'unique' ? L + ' has no value twice'
    : c.kind === 'list' ? (c.list!.length === 1 ? L + ' is always ' + c.list![0] : L + ' is one of ' + w.count(c.list!.length) + ' values')
    : c.kind === 'between' ? (c.min === c.max ? L + ' is ' + w.figure(c.col, c.min!) : L + ' is between ' + w.figure(c.col, c.min!) + ' and ' + w.figure(c.col, c.max!))
    : c.kind === 'pattern' ? L + ' looks like ' + c.like : L + ' is a date';
}
// "14 rows", "1 row"; nothing where the check holds.
export function checkFound(x?: { n: number } | null, o?: CheckWays | null): string {
  const n = x && x.n > 0 ? x.n : 0;
  return n ? ways(o).count(n) + (n === 1 ? ' row' : ' rows') : '';
}
// The one line of a source's health; nothing where no check is kept.
export function checksHead(h?: { pass: number; found: number } | null, o?: CheckWays | null): string {
  if (!h || !(h.pass + h.found)) return '';
  return h.found ? ways(o).count(h.found) + (h.found === 1 ? ' check found something' : ' checks found something') : 'All checks pass';
}
