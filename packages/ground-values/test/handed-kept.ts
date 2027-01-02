// The seven cleaners of step 59, each made once and handed what it asks of others: the names of a column, whether a name says nothing, the days of a date, and the lists and limits that stand
// in packages/ground-counting. Written out here, so that a cleaner is asked by itself.
import * as part from '../src/index.ts';

type Any = any;
const DAY = 864e5, MONTH = /^(\d{4})-(\d{2})$/, WHOLE = /^(\d{4})-(\d{2})-(\d{2})$/;
// The first and the last day of a day or a month, by their numbers; nothing for what is neither.
function days(t: unknown): [number, number] | null {
  const m = typeof t === 'string' ? MONTH.exec(t) || WHOLE.exec(t) : null; if (!m || +m[2]! < 1 || +m[2]! > 12) return null;
  const y = +m[1]!, mo = +m[2]!, at = (day: number) => { const d = new Date(Date.UTC(2000, 0, 1)); d.setUTCFullYear(y, mo - 1, day); return Math.round(d.getTime() / DAY); }, last = (() => { const d = new Date(Date.UTC(2000, 0, 1)); d.setUTCFullYear(y, mo, 0); return d.getUTCDate(); })();
  if (m[3] === undefined) return [at(1), at(last)]; return +m[3] < 1 || +m[3] > last ? null : [at(+m[3]), at(+m[3])];
}
export const tidy = (v: Any): string => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
export const header = (v: Any): string => String(v == null ? '' : v).toLowerCase().replace(/\s+/g, ' ').trim();
export const nothing = (s: Any): boolean => /^(|not given|.+ not given|unknown|n\/a|\(none\)|tbd)$/i.test(String(s == null ? '' : s).trim());
export const KINDS = ['rows-in', 'rows-out', 'rows-changed', 'cols-in', 'cols-out', 'cols-renamed', 'values', 'far', 'twice', 'alike', 'total'];
const OPS: [string, string, Any][] = [['is', 'dsm', 1], ['not', 'dsm', 1], ['in', 'd', 'list'], ['out', 'd', 'list'], ['has', 'd', 1], ['starts', 'd', 1], ['ends', 'd', 1], ['over', 's', 1], ['under', 's', 1], ['least', 's', 1], ['most', 's', 1],
  ['between', 'sm', 2], ['before', 'm', 1], ['after', 'm', 1], ['empty', 'dsm', 0], ['given', 'dsm', 0], ['found', 'd', 'src'], ['lost', 'd', 'src']];
export const RULES: part.RulesAsk = { tidy, header, BY: Object.fromEntries(OPS.map((o) => [o[0], o])), DOS: ['mark', 'set', 'group'], KEY: /^[A-Za-z0-9_~-]{1,60}$/, MOST: { rules: 100, conds: 20, then: 3, list: 60, text: 120, label: 60, name: 80 }, span: (v) => days(String(v == null ? '' : v).trim()) };
export const copy = (v: Any): Any => (v == null ? v : JSON.parse(JSON.stringify(v)));
type Makers = Pick<typeof part, 'acceptedNames' | 'bandGround' | 'basketPieces' | 'filterCleaner' | 'keptComparison' | 'movedMarks' | 'rulesCleaner'>;
// Each piece made, by the name of its file. Handed other makers, it makes the same of those.
export const sets = (from: Makers = part) => ({
  'collect-piece-cleaned': from.basketPieces(),
  'hero-band-kept': { bandGround: (rec: Any) => from.bandGround(rec, copy) },
  'filters-filter-cleaned': from.filterCleaner({ ends: days }),
  'handle-marks-person-moved': from.movedMarks(),
  'judge-rules-cleaned': from.rulesCleaner(RULES),
  'masters-was-accepted-cleaned': from.acceptedNames({ nothing }),
  'newer-kept-comparison-cleaned': from.keptComparison({ KINDS }),
});
