// What the five readers are handed in these tests: small stand-ins for the canvas's rules of a form's points and of a table, the figures and the days as the app reads them, and a small
// reader of markup. The one formula engine is the real one, made by the lines of the old Studio that make it on the page (`old-studio/templates/formula.js`), in a box of its own.
import fs from 'node:fs';
import vm from 'node:vm';
import { figuresDates } from '@madav-studio/ground-figures';
import { formulaEngine } from '@madav-studio/ground-formulas';
import { sourceTerms } from '@madav-studio/ground-links';
import * as own from '../src/index.ts';

type Any = any;
export type Pieces = Record<'deckTexts' | 'drawingRead' | 'fileFormula' | 'pastedCells' | 'workbookLanguage', Any>;

const RUNS_ON = [
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
];
const NFS = ['num', 'pct', 'cur', 'short', 'date', 'acc', 'text', 'sci', 'frac', 'dur', 'own'];
const figures: Any = figuresDates({ NFS, RUNS_ON, tres: (q: Any) => q, page: { SIGNS: () => ({ EUR: '€', USD: '$' }), sign: () => undefined, shell: () => undefined, formula: () => undefined } } as Any);
const LIMITS = { cell: 600, long: 32767, fm: 1000, rows: 60, cols: 12 };

// ---- a form's points: enough of the canvas's rules to tell one outline from another
const pt0 = (x: number, y: number): own.Point => ({ x, y, ix: x, iy: y, ox: x, oy: y, k: 0 });
const forms: own.DrawingAsk = {
  pt0, bez: (a, b, c, d, t) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d,
  segOf: (run, i) => { const a = run.pts[i]!, b = run.pts[(i + 1) % run.pts.length]!; return [a.x, a.y, a.ox, a.oy, b.ix, b.iy, b.x, b.y]; }, segs: (run) => run.pts.length - (run.open ? 1 : 0),
  kindOf: (p) => (p.ix === p.x && p.iy === p.y && p.ox === p.x && p.oy === p.y ? 0 : 1),
  arcs: (_x, _y, rx, ry, turn, big, sweep, x, y, add) => add([rx, ry], [turn, (big ? 1 : 0) + (sweep ? 2 : 0)], x, y),
  points: (d) => { const l = d.runs.flatMap((r) => r.pts.flatMap((p) => [p.x, p.y])), box = [Math.min(...l), Math.max(...l)]; return l.length < 4 ? null : { fp: d.runs.map((r) => [r.open ? 0 : 1, r.line ?? 0, ...r.pts.map((p) => [p.x, p.y, p.ix, p.iy, p.ox, p.oy, p.k].map(round))]), ...(d.runs.length > 1 ? { fq: d.runs.length } : {}), w: Math.max(d.least, box[1]! - box[0]!), h: Math.max(d.least, l[1]!) }; },
};
const round = (v: number): number => Math.round(v * 1e6) / 1e6;

// ---- a sheet's rules, as short as the pasted cells ask them
const CODES: Record<string, Any> = { '0%': { k: 'pct', d: 0 }, '0.00%': { k: 'pct', d: 2 }, '#,##0.00': { k: 'num', d: 2 }, '#,##0': { k: 'num', d: 0 }, '@': { k: 'text' }, 'd mmm yyyy': { k: 'date', p: 'd' }, 'dd/mm/yyyy': { k: 'date', p: 'n' }, '"$"#,##0': { k: 'cur', c: 'USD' }, zzz: { lost: 1 } };
// The names of colours, as the old file keeps them.
const COLOURS = { black: '#000000', white: '#FFFFFF', red: '#FF0000', green: '#008000', blue: '#0000FF', yellow: '#FFFF00', gray: '#808080', grey: '#808080', silver: '#C0C0C0', orange: '#FFA500', purple: '#800080', navy: '#000080', teal: '#008080', maroon: '#800000', lime: '#00FF00', aqua: '#00FFFF', fuchsia: '#FF00FF', olive: '#808000' };
const signs = (s: string): string => s.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(amp|lt|gt|quot|nbsp));/gi, (_all, d, x, n) => (d ? String.fromCodePoint(+d) : x ? String.fromCodePoint(parseInt(x, 16)) : ({ amp: '&', lt: '<', gt: '>', quot: '"', nbsp: '\u00a0' } as Any)[n.toLowerCase()]));
const sheets = {
  most: () => 60000, COLOURS, LIMITS, FONT: /^[^"\\;:<>{}()\/\u0000-\u001f]{1,60}$/, xun: signs, nfCode: (code: string) => CODES[code] ?? null, figWords: (v: number, nf: Any) => (nf ? `${nf.k ?? 'lost'}:${v}` : String(v)), gridTable: (g: Any) => g,
  tnum: figures.tnum, tdate: figures.tdate, numSay: (v: number) => String(+v.toPrecision(15)), hundred: (v: number) => v * 100, r2: (x: number) => Math.round(x * 100) / 100,
};

// ---- a page out of markup: elements, words, and nothing run
export function page(text: string): Any {
  const make = (tagName: string, at: Any = {}): Any => ({
    nodeType: 1, tagName, childNodes: [] as Any[], get children() { return this.childNodes.filter((n: Any) => n.nodeType === 1); }, get textContent() { return this.childNodes.map((n: Any) => n.textContent).join(''); }, getAttribute: (n: string) => at[n] ?? null,
    querySelectorAll(which: string) { return this.children.flatMap((n: Any) => [...(which.toUpperCase().split(',').includes(n.tagName) ? [n] : []), ...n.querySelectorAll(which)]); }, querySelector(which: string) { return this.querySelectorAll(which)[0] ?? null; },
  });
  const body = make('BODY'), up = [body]; let title = '';
  for (const m of text.matchAll(/<(\/?)([a-z][a-z0-9]*)((?:[^<>"]|"[^"]*")*)>|([^<]+|<)/gi)) {
    const top = up.at(-1)!, tag = (m[2] ?? '').toUpperCase(), i = up.findLastIndex((n) => n.tagName === tag);
    if (m[4] !== undefined) top.childNodes.push({ nodeType: 3, textContent: m[4] });
    else if (/^(BODY|HTML)$/.test(tag)) continue;
    else if (m[1]) { if (i > 0) { if (tag === 'TITLE') { title = up[i]!.textContent; up[i - 1]!.childNodes.pop(); } up.length = i; } }
    else { const n = make(tag, Object.fromEntries([...m[3]!.matchAll(/([\w-]+)="([^"]*)"/g)].map((x) => [x[1], x[2]]))); top.childNodes.push(n); if (!/^(IMG|HR|BR)$/.test(tag)) up.push(n); }
  }
  return { title, body: /<nobody>/.test(text) ? null : body, querySelector: (which: string) => body.querySelector(which) };
}

// ---- the workbook round a sheet, and how the rows and the columns of the sheet stand here, told by a few values
const SALES = { sheet: 'Self', r0: 1, r1: 6, c0: 0, cols: ['Country', 'Amount', 'Units', "It's", '#x'], head: 1, foot: 1 };
const TABLES: Record<string, Any> = { SALES, OTHER: { ...SALES, sheet: 'Rates', foot: 0, cols: ['Qty', 'x'], c0: 3 }, FILT: { ...SALES, filtered: 1 }, ONE: { sheet: null, r0: 0, r1: 0, c0: 1, cols: ['x'], head: 1, foot: 0 } };
const NAMED: Record<string, string> = { RATE: 'Rates!$B$2', TAX_1: '0.2', AREA: '$A$1:$B$3', DEEP: 'Rate*2', LOOP: 'Loop+1', TEXT: '"t"', EQ: '=A1+1', SHEETED: "'My sheet'!A1", START: 'A1', BLANK: ' ' };
const TABS: Record<string, own.Tab> = { Rates: { id: 'rate0001' }, 'My sheet': { id: 'mysh0001' }, Self: { own: true }, "It's": { id: 'itss0001' }, Jan: { id: 'jan00001' }, Feb: { id: 'feb00001' }, Mar: { own: true }, Round: { circle: true }, Marked: { id: 'mark0001', mark: 'k3x9' }, Other: { id: 's1' } };
const RUN = ['Jan', 'Feb', 'Mar'], CELLS = [['A1', '40', 'mmmm', 'x'], ['Rates!B2', '46023', '0.00', ''], ['', 'mmm', 'A1:B2', "'My sheet'!A1"]];
export const workbook = {
  name: (w: string) => NAMED[w] ?? null, table: (n: string, at?: own.At) => (n ? TABLES[n] ?? null : at && at[0] >= 1 && at[0] <= 6 ? SALES : null), sheet: (n: string) => TABS[n] ?? null,
  run: (a: string, b: string) => (RUN.includes(a) && RUN.includes(b) ? RUN.slice(RUN.indexOf(a), RUN.indexOf(b) + 1) : null),
};
// b: { row: rows left out at the top, col: where each column stands here, skip: rows left out, days: the columns of months, round: with the workbook, text: its cells' words; the rest as it is }
function book({ row, col, skip = [], days, round: wide, text, asks, ...more }: Any): Any {
  return { row: (r: number) => (skip.includes(r) ? -1 : r - row - skip.filter((x: number) => x < r).length), col: (c: number) => col[c] ?? -1, ...(days ? { days: (c: number) => days.includes(c) } : {}), ...(text ? { text: (r: number, c: number) => CELLS[r]?.[c] ?? '' } : {}), ...(asks ? { asks: [] } : {}), ...more, ...(wide ? workbook : {}) };
}

// ---- the questions, each by its name, to the readers of this part or to others in their place (the old lines, a broken one)
const OLD = fs.readFileSync(new URL('../../../old-studio/templates/formula.js', import.meta.url), 'utf8');
const plain = (v: Any): Any => { if (Array.isArray(v)) return v.map(plain); if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).filter((x) => x[1] !== undefined).map(([k, x]) => [k, plain(x)])); return Object.is(v, -0) ? 0 : v; };
export function formulas(pieces: Partial<Pieces>, text = OLD): Any {
  const box: Any = vm.createContext({ console, PORTAL: { cutCellsTableRules: { formulaEngine, sourceTerms, ...pieces } } }); vm.runInContext(text, box);
  const F = box.PORTAL.formula; F.reads(() => ({ LIMITS, MON: figures.MON, DAY0: figures.DAY0, RUNS_ON, tnum: figures.tnum, tfig: figures.tfig, tdate: figures.tdate, tdOf: figures.tdOf, dayNo: figures.dayNo, roundUp: figures.roundUp, apartBy3: figures.apartBy3 })); return F;
}
export function questions(pieces: Pieces = own, F: Any = formulas(pieces)): Record<string, (...given: never[]) => unknown> {
  const svg = pieces.drawingRead(forms), P = pieces.pastedCells(sheets), D = pieces.deckTexts({ markup: page, first: (n: Any, which: string) => n.querySelector(which), every: (n: Any, which: string) => n.querySelectorAll(which) }), bytes = (t: string) => new TextEncoder().encode(t);
  const deck = async (f: () => Promise<unknown>): Promise<unknown> => { try { return plain(await f()); } catch (e) { return { no: (e as Error).message, words: (e as Any).words ?? null }; } };
  const all: Record<string, (...given: Any[]) => unknown> = {
    svg: (text, as) => plain(svg(text === null ? null : { text, as })), paste: (html) => plain(P.pasteTable(html)), decl: (text, into) => P.cssDecl(text, into && { ...into }), hat: (tag, k) => P.hat(tag, k),
    md: (text) => deck(() => D.markdown(text, 'Name')), html: (text) => deck(() => D.html(text, 'Name')), kind: (name, head) => [D.kindOf(name, bytes(head)), D.isDeck(name, bytes(head)), D.isDeck(name)], cut: (t, n) => [D.clip(t, n), D.words(t)],
    come: (text, b) => { const o = book(b), x = F.come(text, o); return plain([x, o.names ?? null, o.asks ?? null]); }, here: (f, g, at) => F.here(f, g, at),
    kept: (text) => plain(F.kept(text)), bare: (text) => F.bare(text), placed: (text) => F.placed(text), names: (text) => F.dayNames(text),
    tongues: (list) => plain(F.tongues(list.map(({ round: wide, ...s }: Any) => ({ ...s, ...(wide ? { round: workbook } : {}) })))),
  };
  return all;
}
