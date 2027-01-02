// What the cleaners are handed here, in the smallest form: the old lines were asked with these very stand-ins when their answers were recorded. The limits are small, so that
// a question stays small. No colour stands written here: its sign is made from its number.
import { figuresDates, type FiguresAsk, type Loose, type Raw } from '@madav-studio/ground-figures';
import { cellsCleaners, chartCleaner, notesKept, type CleanersAsk } from '../src/index.ts';

export const SIGN = String.fromCharCode(35);
const fin = (v: unknown): v is number => typeof v === 'number' && isFinite(v), COLOUR = new RegExp(`^(${SIGN}[0-9a-f]{6}|brand|grey)$`);
const isObj = (v: unknown): boolean => !!v && typeof v === 'object' && !Array.isArray(v);
// The names of months and days, in English, French and Spanish.
const RUNS_ON = [
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], [],
  ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
];

// How a point of a chart is named: the canvas's one rule, as it stands there.
export const pointName = (v: unknown): string => (v == null ? '' : String(v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120));
export const notes = (name = pointName) => notesKept({ name });
export const chart = () => chartCleaner({ isObj, HEX: new RegExp(`^${SIGN}[0-9A-Fa-f]{6}$`) });

// What a table's cleaners are handed; `other` takes the place of one or more of them.
export function tableAsk(other: Partial<CleanersAsk> = {}): CleanersAsk {
  const ask = {
    LIMITS: { rows: 7, cols: 5, cell: 12, fm: 20 }, CELLS: ['h', 'v'], isObj,
    num: (v: unknown, lo: number, hi: number) => (fin(v) ? Math.round(Math.max(lo, Math.min(hi, v)) * 100) / 100 : undefined), whole: (v: unknown, lo: number, hi: number) => (fin(v) ? Math.round(Math.max(lo, Math.min(hi, v))) : undefined),
    words: (v: unknown, most: number) => (typeof v === 'string' ? v.slice(0, most) : ''), colour: (v: unknown) => (typeof v === 'string' && COLOUR.test(v) ? v : ''), fmt: (v: unknown) => (isObj(v) ? { ...(v as Loose) } : null),
    runs: (v: unknown, full: string, most: number) => (Array.isArray(v) && v.map((r: Raw) => r.t).join('') === full && full.length <= most ? v : null),
    TPARTS: ['head', 'band', 'total', 'fcol', 'lcol', 'bcol'], CELL_F: ['font', 'b', 'al', 'fill', 'fill2', 'dir', 'wrap', 'ind'], SIDES: ['t', 'r', 'b', 'l'], TSTYLES: [['grid', 'Grid'], ['light', 'Light']], TSTYLE: { grid: {}, light: {} },
    tmend: (o: Raw) => ({ ...o, band: 1, mended: 1 }), RUNS_ON, tres: (q: Raw) => q, averagedIn: () => false, averagesOf: () => [], addedOf: () => undefined,
    page: {
      goal: () => ({ clean: (o: Raw) => ({ gb: Array.isArray(o.gb) && o.form === 'figure' ? o.gb : undefined }) }),
      filters: () => ({ clean: (r: Raw) => (isObj(r) ? (r.only ? r.only : r.none ? null : r) : null), bare: (t: unknown) => String(t).trim() }),
      SIGNS: () => ({}), sign: () => () => '', shell: () => undefined, formula: () => ({ numSay: (v: unknown) => String(v) }), howmade: () => undefined, kpiHost: () => undefined, cells: () => ({}),
    },
  } as Loose;
  const days = figuresDates(ask as FiguresAsk); ask.DAY0 = days.DAY0; ask.tdate = days.tdate; ask.tbody = days.tbody;
  return Object.assign(ask, other) as unknown as CleanersAsk;
}
export const tables = (other?: Partial<CleanersAsk>) => cellsCleaners(tableAsk(other));
