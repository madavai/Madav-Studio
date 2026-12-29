// A filter said in words ("the 5 largest", "from 5 March to 7 April", "all but Germany"), its ready times with their names, and the months a figure
// covers. What a filter lets through is worked out elsewhere (templates/filters.js).
export interface Time { last: number; of: string; back?: number }      // so many days, weeks, months, quarters or years; `back`: so many before the newest
export type Ready = readonly [key: string, name: string, rule: Time];
export interface FilterRule {
  in?: string[]; not?: number; begin?: string; end?: string; hold?: string; lack?: string; top?: number; by?: string;
  last?: number; of?: string; back?: number; from?: string; to?: string; min?: number; max?: number; most?: number; over?: number;
}
// How the place that shows it writes a name, a figure, a month and a day; `kept`: how many stand with the largest, ties counted.
export interface FilterWays {
  name?: ((name: string) => string) | undefined; num?: (v: number) => string; month?: (m: string) => string; day?: (d: string) => string; by?: (k: string) => string; kept?: number; old?: boolean;
}

const MON = /^\d{4}-(0[1-9]|1[0-2])$/;
const figure = (v: FilterRule): boolean => v.min !== undefined || v.max !== undefined || !!v.most || !!v.over;      // a rule on a figure's ends

export const filterGone = (n: number): string => n + (n === 1 ? ' value it leaves out is' : ' values it leaves out are') + ' not in this data';
export const FILTER_TIMES: readonly Ready[] = [["m0", "This month", { last: 1, of: "month" }], ["m1", "Last month", { last: 1, of: "month", back: 1 }], ["m3", "Last 3 months", { last: 3, of: "month" }], ["q0", "This quarter", { last: 1, of: "quarter" }], ["y0", "This year so far", { last: 1, of: "year" }], ["y1", "Last year", { last: 1, of: "year", back: 1 }]];
// The ready choices of a column of days: the first two say "today" only where the newest day is today, else the words of FILTER_OLD.
const DAYS: readonly Ready[] = [["d0", "Today", { last: 1, of: "day" }], ["d1", "Yesterday", { last: 1, of: "day", back: 1 }], ["w0", "This week", { last: 1, of: "week" }], ["w1", "Last week", { last: 1, of: "week", back: 1 }], ["d7", "Last 7 days", { last: 7, of: "day" }]];
const withDays = (): readonly Ready[] => DAYS.concat(FILTER_TIMES.slice(0, 4), [["q1", "Last quarter", { last: 1, of: "quarter", back: 1 }]], FILTER_TIMES.slice(4));
export const FILTER_READY: readonly Ready[] = /* @__PURE__ */ withDays();      // (the mark: a made script that does not use it leaves it out)
export const FILTER_OLD: Readonly<Record<string, string>> = { d0: "Newest day", d1: "The day before" };

// The months chosen among the data's (`on` { month: 1 }; none of them: every month), `say` a month's own words.
export function period(all: string[], on: Readonly<Record<string, unknown>> | null | undefined, say: (month: string) => string): string {
  let ms = all.filter((m) => on && on[m]);
  if (!ms.length) ms = all;
  if (!ms.length) return '';
  const a = all.indexOf(ms[0]!), b = all.indexOf(ms[ms.length - 1]!);
  if (ms.length === b - a + 1) return say(ms[0]!) + (b > a ? ' to ' + say(ms[ms.length - 1]!) : '');
  return ms.length <= 4 ? ms.map(say as (m: string) => string).join(', ') : ms.length + ' months';
}

function named(l: string[], o: { name?: FilterWays['name'] }): string {
  const n = l.map((x) => (x === '' ? 'Not given' : o.name ? o.name(x) : x));
  return n.length > 2 ? n.length + ' chosen' : n.join(', ');
}
function timeOf(v: FilterRule, old?: boolean): string {
  const t = FILTER_READY.filter((x) => x[2].last === v.last && x[2].of === v.of && (x[2].back || 0) === (v.back || 0))[0];
  return t ? old && FILTER_OLD[t[0]] || t[1] : 'Last ' + v.last + ' ' + v.of + 's';
}
const ties = (n: number, o: FilterWays): string => (o.kept! > n ? ', ' + o.kept + ' with ties' : '');

export function filterSays(v: FilterRule | string[], o: FilterWays): string {
  const num = o.num || String, out: string[] = [];
  if (Array.isArray(v)) return named(v, o);
  if (v.last) return timeOf(v, o.old) + (v.in ? ', ' + named(v.in, { name: o.month }) : '');
  if (v.from || v.to) {
    const say = (t: string): string => (MON.test(t) ? (o.month || String)(t) : (o.day || String)(t));
    let a = v.from && say(v.from);
    const z = v.to && say(v.to);
    a = !z ? 'from ' + a : !a ? 'up to ' + z : a === z ? a : a + ' to ' + z;
    return a + (v.in ? ', ' + named(v.in, { name: o.month }) : '');
  }
  if (v.over) return 'above average';
  if (v.most) return 'the ' + v.most + ' largest' + ties(v.most, o);
  if (figure(v)) return v.max === undefined ? 'at least ' + num(v.min!) : v.min === undefined ? 'at most ' + num(v.max) : num(v.min) + ' to ' + num(v.max);
  if (v.top) out.push('the ' + v.top + ' largest' + (v.by && o.by && o.by(v.by) ? ' by ' + o.by(v.by) : '') + ties(v.top, o));
  if (v.begin) out.push('begins with \u201c' + v.begin + '\u201d');
  if (v.end) out.push('ends with \u201c' + v.end + '\u201d');
  if (v.hold) out.push('contains \u201c' + v.hold + '\u201d');
  if (v.lack) out.push('does not contain \u201c' + v.lack + '\u201d');
  if (v.in) out.push((v.not ? 'all but ' : '') + named(v.in, o));
  return out.join(', ');
}
