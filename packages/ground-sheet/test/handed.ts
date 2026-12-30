// What the table's rules are handed, in the smallest form, and how each rule is asked: the old lines were asked the same way, with these very stand-ins, before they were taken away.
import type { Cell, Loose, Raw } from '@madav-studio/ground-figures';
import type { FromCanvas, TableAsk, cellsTableRules } from '../src/index.ts';

const isObj = (v: unknown): boolean => !!v && typeof v === 'object' && !Array.isArray(v);
const fin = (v: unknown): v is number => typeof v === 'number' && isFinite(v);
const SIGNS: Record<string, string> = { EUR: '€', USD: '$', GBP: '£' };
export const canvas: FromCanvas = {
  LIMITS: { rows: 12, cols: 6, cell: 40, fm: 60 }, CELLS: ['h', 'v'], isObj,
  num: (v, lo, hi) => (fin(v) ? Math.round(Math.max(lo, Math.min(hi, v)) * 100) / 100 : undefined), whole: (v, lo, hi) => (fin(v) ? Math.round(Math.max(lo, Math.min(hi, v))) : undefined),
  words: (v, most) => (typeof v === 'string' ? v.slice(0, most) : ''), colour: (v) => (typeof v === 'string' && /^(#[0-9a-f]{6}|brand|grey)$/.test(v) ? v : ''),
  fmt: (v) => (isObj(v) ? { ...(v as Loose) } : null), runs: (v, full, most) => (Array.isArray(v) && v.map((r) => r.t).join('') === full && full.length <= most ? v : null),
  RUNS_ON: [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], [],
    ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  ],
  // a formula worked out: here every one answers 7
  tres: (q) => (q.rows?.some?.((r: Raw) => r.some((c: Cell) => c.fm && !c.ff)) ? { ...q, rows: q.rows.map((r) => r.map((c) => (c.fm && !c.ff ? { ...c, t: '7', calc: 1 } : c))) } : q),
  orderOf: ({ keys }) => keys.map((k, i) => [k, i] as const).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1])).map((x) => x[1]),
};
const averagesOf = (q: Raw): number[] => (Array.isArray(q.av) ? q.av : []);
export const sheet: TableAsk = {
  averagedIn: (q, c) => averagesOf(q).includes(c), averagesOf, addedOf: (q) => (Array.isArray(q.ad) ? q.ad : undefined),
  HAIR: 0.5625, FIRM: 0.84375, RULE: 1.5, TSTYLES: [['grid', 'Grid', {}], ['light', 'Light', {}]], TSTYLE: { grid: {}, light: {} }, signOf: (s) => 'sign of ' + s,
  page: {
    SIGNS: () => SIGNS, sign: () => (of) => (of ? SIGNS[of.currency] ?? of.currency + ' ' : '$'), shell: () => undefined,
    formula: () => ({ numSay: (v) => String(parseFloat(v.toPrecision(15))), addr: (r, c) => String.fromCharCode(65 + c) + (r + 1), columns: (q: Raw) => (q.rows.some((r: Raw) => r.some((c: Cell) => c.fm && !c.ff)) ? { 0: 1 } : {}) }),
    howmade: () => ({ of: (avg: unknown, head: string, x: Raw) => (avg ? 'avg' : /%|rate/i.test(head) || x.per ? 'sum' : '') }),
    goal: () => ({ clean: (o: Raw) => ({ gb: Array.isArray(o.gb) ? o.gb : undefined }), rate: (v: number, g: number, low: boolean, gb: Raw) => { const s = low ? g / v : v / g, [a, b] = gb || [1, 0.8]; return g ? { tone: s >= a ? 'g' : s >= b ? 'a' : 'r', word: 'of ' + g } : null; } }),
    // the app's one filter: words held (`hold`), values (`in`), days since the newest (`last`), and the most rows
    filters: () => ({
      clean: (r: Raw) => (isObj(r) ? (r.only ? r.only : r) : null), bare: (t: unknown) => String(t).trim(), daysOf: (d: unknown) => (typeof d === 'number' ? [d, d] : d ? [46000, 46030] : null),
      sieve: (r: Raw, A: Raw) => (t: string) => (r.hold !== undefined ? A.name(t).toLowerCase().includes(r.hold) : r.min !== undefined ? (A.val(t) ?? -Infinity) >= r.min : r.after ? typeof A.day(t) === 'number' && A.top >= r.after && A.now === 'today' : true),
      rank: (r: Raw, rows: number[], A: Raw) => { const l = rows.filter((x) => A.val(A.at(x)) !== null).sort((a, b) => A.val(A.at(b)) - A.val(A.at(a))).slice(0, r.most || r.over || r.top); return { ok: (x: number) => l.includes(x) }; },
    }),
    kpiHost: () => ({ today: () => 'today' }), cells: () => ({ sheet: (q: Raw) => q, dyed: (q: Raw, _c: number, v: string[]) => q.rows.map((_: unknown, i: number) => i).filter((i: number) => i % v.length === 0) }),
  },
};

type Rules = ReturnType<typeof cellsTableRules>;
export const questions = (r: Rules): Record<string, (...given: Raw[]) => unknown> => ({
  lists: () => [r.TMIN, r.TPAD, r.TPARTS, r.CELL_F, r.SIDES, r.NFS, r.CVS, r.NF_P, r.NF_NG, r.NF_FR, r.CV_OP, r.FLS, r.MON, r.DAY0, r.HAIR, r.FIRM, r.RULE, r.TSTYLES, r.TSTYLE, r.signOf('up')],
  nfOf: r.nfOf, cvOf: r.cvOf, edgeOf: r.edgeOf, cellOf: r.cellOf, table: r.table, tmend: r.tmend, dvOf: r.dvOf, flOf: r.flOf, monthKey: r.monthKey, dayAlone: r.dayAlone,
  tkeys: (o: Raw, n: number, m: number, L?: Raw) => r.tkeys(o, {}, n, m, L),
  thid: r.thid, tcover: r.tcover, slant: r.slant, tsay: r.tsay, sparkCols: r.sparkCols, cvThr: r.cvThr, flTop: r.flTop, tgadd: r.tgadd, tgavg: r.tgavg, ttavg: r.ttavg, tgcell: r.tgcell,
  sparkAt: (c: number, m: number, f: unknown, figs: number[]) => r.sparkAt(c, m, f, (j) => figs.includes(j)),
  cvLit: (rule: Raw, c: Cell, pts: Raw) => r.cvLit(rule, { lo: 0, hi: 100, thr: 5, many: (k: string) => k.length }, c, pts),
  tcv: (q: Raw) => Object.entries(r.tcv(q)).map(([c, F]) => [c, F.k, Array.from(F.vals), F.lo, F.hi, F.big, Array.from(F.on), F.thr, F.many && ['north', '25', ''].map(F.many)]),
  tshow: r.tshow, tvals: r.tvals, tfind: r.tfind, tview: r.tview,
  tgroups: (q: Raw, S: Raw, shut: Raw) => { const g = r.tgroups(q, S, shut); return [[...g], g.shutRow]; },
  trepl: (q: Raw, w: Raw, by: Raw, at: Raw, o: Raw) => [r.trepl(q, w, by, at, o), q],
  tmatch: (w: Raw, o: Raw, t: Raw, by: string) => { const M = r.tmatch(w, o); return M && [M.hit(t), M.put(t, by), M.cell]; },
  treplOne: (c: Cell, w: Raw, o: Raw, by: Raw, most?: number) => { const M = r.tmatch(w, o); return M && [r.treplOne(c, M, by, most), c]; },
  flTest: (f: Raw, top: number, t: string) => r.flTest(f, top)(t),
  flAsks: (nf: Raw, t: unknown) => { const A = r.flAsks(nf); return [A.name(t), A.val(t), A.day(t)]; },
  // the cells are the very ones before and after: a row or a column goes, comes or changes its place
  tkeep: (q: Raw, moves: [string, number][]) => {
    const was = q.rows.map((x: Raw) => x.slice());
    for (const [what, at] of moves) {
      if (what === 'row') q.rows.splice(at, 1); else if (what === 'column') q.rows.forEach((x: Raw) => x.splice(at, 1)); else if (what === 'new') q.rows.splice(at, 0, (q.rows[0] || []).map(() => ({ t: '' }))); else q.rows.reverse();
    }
    return [r.tkeep(q, was), q];
  },
});
