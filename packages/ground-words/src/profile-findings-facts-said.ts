// What is off in a table, and the one fact of a column in a line, in words. The facts are worked out elsewhere (templates/profile.js).
// How the place that shows it writes a count, a share, a figure of a column, a month, a row ([one, many]) and a column's name inside a sentence.
export interface ProfileWays {
  count?: (n: number) => string; share?: (percent: number) => string; figure?: (key: string, v: number) => string; month?: (m: string) => string; row?: readonly string[]; low?: (label: string) => string;
}
export interface Off { kind: string; t: string; key?: string; label?: string; n?: number; of?: number; sum?: number; mean?: number; months?: string[]; first?: string; last?: string; month?: string; go?: unknown }
export interface OffSaid { t: string; text: string; sub: string; go?: unknown }
export interface ColumnFacts { key: string; kind: string; n: number; empty: number; unique?: boolean; distinct: number; first: string; last: string; below: number; min: number | null; max: number | null }

function ways(o?: ProfileWays | null) {
  o = o || {};
  const str = (v: unknown): string => String(v), row = Array.isArray(o.row) && o.row.length > 1 ? o.row as string[] : ['row', 'rows'];
  return {
    count: typeof o.count === 'function' ? o.count : str, share: typeof o.share === 'function' ? o.share : (p: number) => Math.round(p) + '%',
    figure: typeof o.figure === 'function' ? o.figure : (_: string, v: number) => String(v), month: typeof o.month === 'function' ? o.month : str,
    low: typeof o.low === 'function' ? o.low : str, one: row[0]!, many: row[1]!,
  };
}
// null for a finding of a kind it does not know.
export function say(f?: Off | null, o?: ProfileWays | null): OffSaid | null {
  const w = ways(o), g = w.count, W = w.many, R1 = (n: number): string => (n === 1 ? w.one : W);
  if (!f) return null;
  const n = f.n!, label = f.label!;
  if (f.kind === 'empty') return { t: f.t, text: g(n) + ' of ' + g(f.of!) + ' ' + W + ' with no ' + w.low(label), sub: w.share(n / f.of! * 100) + ' of all ' + W, go: f.go };
  if (f.kind === 'below') return { t: f.t, text: g(n) + ' ' + R1(n) + ' with ' + w.low(label) + ' below zero', sub: 'Together ' + w.figure(f.key!, f.sum!) };
  if (f.kind === 'zero') return { t: f.t, text: g(n) + ' ' + R1(n) + ' with zero ' + w.low(label), sub: w.share(n / f.of! * 100) + ' of all ' + W };
  if (f.kind === 'nomonth') return { t: f.t, text: g(n) + ' ' + R1(n) + ' with no month', sub: 'Counted in no month' };
  if (f.kind === 'gap') {
    const ms = f.months!;
    return { t: f.t, text: 'No ' + W + ' in ' + ms.slice(0, 4).map((x) => w.month(x)).join(', ') + (ms.length > 4 ? ' and ' + (ms.length - 4) + ' more months' : ''), sub: 'Between ' + w.month(f.first!) + ' and ' + w.month(f.last!) };
  }
  if (f.kind === 'thin') return { t: f.t, text: 'The latest month, ' + w.month(f.month!) + ', has ' + g(n) + ' ' + W + ' against ' + g(Math.round(f.mean!)) + ' on average in the months before', sub: 'It may not be complete yet' };
  if (f.kind === 'twice') return { t: f.t, text: g(n) + ' ' + (n === 1 ? w.one + ' stands' : W + ' stand') + ' a second time, word for word', sub: 'Counted each time' };
  return null;
}
// The one fact of a column, by a fixed order: empty on every row; unique on every row; a grouping: how many empty (when any) and how many values; a figure:
// how many below zero (when any) and its range; a month: the first and the last.
export function line(c?: ColumnFacts | null, o?: ProfileWays | null): string {
  if (!c) return '';
  const w = ways(o), g = w.count, fig = (v: number): string => w.figure(c.key, v), out: string[] = [];
  if (c.n && c.empty === c.n) return 'empty on every row';
  if (c.unique) return 'unique on every row';
  if (c.kind === 'dim') { if (c.empty) out.push(g(c.empty) + ' empty'); out.push(g(c.distinct) + (c.distinct === 1 ? ' value' : ' values')); }
  else if (c.kind === 'month') { if (c.first) out.push(c.first === c.last ? w.month(c.first) : w.month(c.first) + ' to ' + w.month(c.last)); }
  else { if (c.below) out.push(g(c.below) + ' below 0'); if (c.min !== null) out.push(c.min === c.max ? fig(c.min) : fig(c.min) + ' to ' + fig(c.max!)); }
  return out.join(' \u00b7 ');
}
