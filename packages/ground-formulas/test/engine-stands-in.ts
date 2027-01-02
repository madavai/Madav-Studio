// The one formula engine, for the tests of this part: its own (`src/formula.ts`), made by the lines of the old Studio that make it on the page
// (`old-studio/templates/formula.js`); the terms of another source come from `ground-links`, the readers of a workbook's formulas from `ground-reading`. They run in a box of their own and are handed how
// a figure and a day are read as the canvas hands it; the clock and the chance are held still.
import fs from 'node:fs';
import vm from 'node:vm';
import { figuresDates } from '@madav-studio/ground-figures';
import { sourceTerms } from '@madav-studio/ground-links';
import { fileFormula, workbookLanguage } from '@madav-studio/ground-reading';
import { FAR_WHY, FN_ABOUT, FN_EXAMPLE, FN_WHY, fnReasons, HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND, HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES } from '@madav-studio/ground-words';
import { fillingFunctions, formulaEngine, formulaPicks, howFormulasWork, laterFunctions } from '../src/index.ts';

type Any = any;
const RUNS_ON = [
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], ['Q1', 'Q2', 'Q3', 'Q4'],
];
const read = figuresDates({ NFS: ['num', 'pct', 'cur', 'short', 'date', 'acc', 'text', 'sci', 'frac', 'dur', 'own'], RUNS_ON, tres: (q) => q, page: { SIGNS: () => ({ EUR: '€', USD: '$' }), sign: () => undefined, shell: () => undefined, formula: (() => undefined) as Any, howmade: () => undefined } }) as Any;
const box = vm.createContext({ console, TextDecoder, PORTAL: {} });
vm.runInContext(`globalThis.window = globalThis; (function () { var s = 1, D = Date, at = D.UTC(2026, 11, 31, 9, 30, 15); globalThis.seed = function (n) { s = n; }; Math.random = function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  globalThis.Date = function (a, b, c, d, e, f, g) { var n = arguments.length; return n === 0 ? new D(at) : n === 1 ? new D(a) : new D(a, b, c || 1, d || 0, e || 0, f || 0, g || 0); }; Date.UTC = D.UTC; Date.now = function () { return at; }; Date.prototype = D.prototype; })();`, box);
(box as Any).PORTAL.cutCellsTableRules = { fileFormula, formulaEngine, sourceTerms, workbookLanguage };
vm.runInContext(fs.readFileSync(new URL('../../../old-studio/templates/formula.js', import.meta.url), 'utf8'), box);

export const F: Any = (box as Any).PORTAL.formula;
export const READERS = { LIMITS: { cell: 600, long: 32767, fm: 1000 }, MON: read.MON, DAY0: read.DAY0, RUNS_ON, tnum: read.tnum, tfig: read.tfig, tdate: read.tdate, tdOf: read.tdOf, dayNo: read.dayNo, roundUp: read.roundUp, apartBy3: read.apartBy3 };
F.reads(() => READERS);
// The page's shared name in that box, and its chance begun anew: for the questions to the engine's own rules.
export const page: Any = (box as Any).PORTAL, still = (): void => (box as Any).seed(7);
// The rules are handed over as the page does it: the later functions first, then those that fill several cells. A link the app opens is one with an address of the web.
F.more(laterFunctions({ web: (address) => (/^(?:https?:\/\/|mailto:)/.test(address) ? address : /^[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}(?:\/|$)/i.test(address) ? `https://${address}` : '') }));
F.more(fillingFunctions);

// What the engine hands to the rules, for a test that asks one rule by itself.
export let hand: Any; F.more((H: Any) => { hand = H; return {}; });

const SOURCES = [
  { id: 'abcd1234', name: 'Price list', cols: [{ key: 'm1', label: 'Price', kind: 'sum' }, { key: 'd1', label: 'Country', kind: 'dim' }, { key: 'a]1', label: 'A]b', kind: 'avg' }] },
  { id: 'ef567890', name: "O'Brien", cols: [{ key: 'd1', label: 'Product', kind: 'dim' }] }, { id: 'zz000000', name: 'Empty', cols: [] },
];
const HELD: Record<string, Any> = { 'abcd1234|m1': { vals: [1, 2.5, null, 'x', 2.5, 1e6] }, 'abcd1234|d1': { vals: ['France', 'Spain', 'France', null] }, 'ef567890|d1': { why: 'reading' } };
// The other data sources, as the place that knows them hands them in.
export const others = {
  list: () => SOURCES, column: (id: string, k: string) => HELD[`${id}|${k}`] ?? { why: 'gone' }, key: (_id: string, k: string) => (k === 'old' ? 'm1' : k),
  past: () => [{ id: 'gone0001', key: 'k1', name: 'Old list', head: 'Cost' }, { id: 'gone0002', key: '!', name: 'Rates' }], turn: () => 1, area: () => ({ why: 'gone' }), shape: () => 'k3x9', letters: () => null,
};
const linkable = (at: Any, L: Any[]) => ({ offers: L.filter((q) => q.cols.some((c: Any) => at.cols.some((d: Any) => d.label === c.label))).map((q) => ({ id: q.id })) });

// The picks and the explanations over that engine, as the old lines make them.
export const picks = (): Any => formulaPicks({ inner: F.inner, said: { FAR_WHY, FN_ABOUT, FN_EXAMPLE, FN_WHY, fnReasons } as Any, engine: { addr: F.addr, kept: F.kept, lost: F.lost, ref: F.ref, shift: F.shift, spoken: F.spoken }, sources: () => ({ linkable }) });
export const how = (): Any => howFormulasWork({ said: { HOW_ASKS, HOW_CARDS, HOW_GROUPS, HOW_KIND, HOW_KINDS, HOW_MEND, HOW_MORE, HOW_PARTS, HOW_TAKES } as Any, all: () => F.all });

// A formula asked in a table: it stands in the ninth column of the second row, over a grid. The answer is short: the rows from there on, each cut behind its last cell; a cell its words,
// with ' before them where its value is words, and with how many cells it fills, how its day is written, its link and why it waits only where there is one.
export function asked(formula: string, grid: string[][]): unknown {
  (box as Any).seed(7);
  const rows = Array.from({ length: 16 }, (_, i) => Array.from({ length: 14 }, (__, j) => { const t = grid[i]?.[j] ?? ''; return /^=./.test(t) ? { t: '', fm: t, fa: 1 } : { t }; })) as Any[][]; rows[1]![8] = { t: '', fm: formula, fa: 1 };
  const cut = (l: Any[]): Any[] => { while (l.length && (l.at(-1) === null || (Array.isArray(l.at(-1)) && !l.at(-1).length))) l.pop(); return l; };
  let R: Any[][]; try { R = F.tcalc({ rows, days: 1 }); } catch (e) { return `stops: ${(e as Error).message}`; }
  return JSON.parse(JSON.stringify(cut(R.slice(1).map((l) => cut(l.slice(8).map((x) => { if (!x) return null; const t = (typeof x.v === 'string' ? "'" : '') + x.t, more = [x.box, x.day, x.web, x.aw]; return more.some(Boolean) ? [t, ...cut(more.map((y) => y || null))] : t; }))))));
}
