// What the rules of a table's figures and dates are handed, in the smallest form, and how each rule is asked: the old lines were asked the same way, with these very stand-ins, before they were taken away.
import type { Cell, FiguresAsk, Form, Raw, figuresDates } from '../src/index.ts';

const SIGNS: Record<string, string> = { EUR: '€', USD: '$', GBP: '£', CNY: 'CN¥', BRL: 'R$', CAD: 'CA$' };
export const NAMES = [
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
];
export const now = { lang: 'en' as string | null, signs: true };      // the language of the page (null: a page with none), and whether it has the rule of a sign
export const handed: FiguresAsk = {
  NFS: ['num', 'cur', 'pct', 'short', 'date', 'acc', 'text', 'sci', 'frac', 'dur', 'own'], RUNS_ON: NAMES, tres: (q) => q,
  page: {
    SIGNS: () => SIGNS, sign: () => (now.signs ? (of) => (of ? SIGNS[of.currency] ?? of.currency + ' ' : '$') : undefined),
    shell: () => (now.lang === null ? undefined : { lang: { now: () => now.lang } }),
    formula: () => ({ numSay: (v) => String(parseFloat(v.toPrecision(15))), addr: (row, column) => String.fromCharCode(65 + column) + (row + 1) }),
    howmade: () => ({ of: (avg: unknown, head: unknown, x: unknown) => [avg, head, x] }),
  },
};
const inside = <T>(change: Partial<typeof now>, f: () => T): T => { const was = { ...now }; Object.assign(now, change); try { return f(); } finally { Object.assign(now, was); } };

export const questions = (r: ReturnType<typeof figuresDates>): Record<string, (...given: Raw[]) => unknown> => ({
  figWords: r.figWords, hundred: r.hundred, isPer: r.isPer, tdec: r.tdec, tper: r.tper, signed: r.signed, isPerCol: r.isPerCol, tnum: r.tnum, tfig: r.tfig, tkey: r.tkey, roundUp: r.roundUp,
  apartBy3: r.apartBy3, curSign: r.curSign, tfmt: r.tfmt, nfShown: r.nfShown, monthOf: r.monthOf, dayNo: r.dayNo, tdate: r.tdate, tdays: r.tdays, tunticked: r.tunticked, tdfmt: r.tdfmt, tdOf: r.tdOf,
  tbody: r.tbody, ttick: r.ttick, tword: r.tword, footOf: r.footOf, footAs: r.footAs, thow: r.thow, moneySigns: r.moneySigns,
  tperIn: (c: Cell, nf?: Form) => { r.tperIn(c, nf); return c; },
  respell: (c: Cell, to: string) => { r.respell(c, to); return c; },
  curSignNoRule: (nf: Form, o: Raw) => inside({ signs: false }, () => r.curSign(nf, o)),
  figTyped: r.figTyped, figTypedFrench: (t: unknown) => inside({ lang: 'fr' }, () => r.figTyped(t)), figTypedNoPage: (t: unknown) => inside({ lang: null }, () => r.figTyped(t)),
  figField: r.figField, figFieldFrench: (v: unknown, d: number) => inside({ lang: 'fr' }, () => r.figField(v, d)),
  total: (cells: Cell[]) => { const S = r.tsum0(); cells.forEach((c) => r.tadd(S, c)); return [S, r.tsumOf(S)]; },
  facts: (cells: Cell[]) => { const F = r.tfact0(); cells.forEach((c) => r.tfact(F, c)); return F; },
});
