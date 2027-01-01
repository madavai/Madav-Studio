// What the reader of a spreadsheet file, of copied words, of rough strokes and the rule of a picture are handed in these tests, and the questions they are asked.
// The canvas's rules are stand-ins, small and always the same, so a kept answer says what the reader does and nothing of the rules it asks. The limits are small ones too,
// so that a small workbook reaches them.
import type { copiedWords, pictureRules, strokesRead, workbookRead } from '../src/index.ts';
import { pastedCells } from '../src/index.ts';

type Any = any;
export interface Readers { workbookRead: typeof workbookRead; copiedWords: typeof copiedWords; strokesRead: typeof strokesRead; pictureRules: typeof pictureRules }

const colNo = (s: string) => { let n = 0; for (const ch of s.toUpperCase()) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
const colAZ = (c: number): string => (c >= 26 ? colAZ(Math.floor(c / 26) - 1) : '') + String.fromCharCode(65 + (c % 26));
const REF = /(\$?)([A-Z]{1,3})(\$?)(\d+)/, ONE = new RegExp(REF.source, 'g'), TWO = new RegExp(`${REF.source}(?::${REF.source})?`, 'g');
const at = (m: readonly (string | undefined)[], k: number) => ({ r: Number(m[k + 3]) - 1, c: colNo(m[k + 1]!), ac: m[k] ? 1 : 0, ar: m[k + 2] ? 1 : 0 });
const refSay = (x: Any): string => `${x.ac ? '$' : ''}${colAZ(x.c)}${x.ar ? '$' : ''}${x.r + 1}`;
const two = (n: number) => String(n).padStart(2, '0');
const clock = (v: number) => { const s = Math.round((v % 1) * 86400); return `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`; };
// a figure as the sheet's rule writes it: with a comma, so that it is told from one that was only made a text
const numSay = (v: number) => String(v).replace('.', ',');
const tnum = (t: string) => { const m = /^\s*(-?\d+(?:[.,]\d+)?)\s*(%?)\s*$/.exec(String(t)); if (!m) return null; const v = Number(m[1]!.replace(',', '.')); return { v: m[2] ? v / 100 : v }; };
const FORMATS: Record<number, Any> = { 1: { k: 'num', d: 0 }, 9: { k: 'pct', d: 0 }, 14: { k: 'date', p: 'd' }, 20: { k: 'date', p: 't' }, 46: { k: 'dur', p: 's' }, 49: { k: 'text' }, 70: { k: 'num', d: 2, lost: 1 } };

// What the canvas hands the reader of a spreadsheet file.
export const canvas = () => ({
  BLACK: '#000000', LIMITS: { rows: 6, cols: 5, fm: 24 }, HEX: /^#[0-9A-Fa-f]{6}$/, SIDES: ['t', 'r', 'b', 'l'],
  nfBook: (B: Any, id: number) => (B.nf[id] != null ? { k: 'own', code: B.nf[id] } : FORMATS[id] ? { ...FORMATS[id] } : null),
  formula: {
    bare: (f: string) => f.replace(/_xlfn\./g, ''), placed: (f: string) => !/NOSUCH|\+$/.test(f), single: (f: string) => `${f} `.trimEnd().replace('@', ''), before: (f: string) => /OLD/.test(f),
    tcalc: (t: Any) => t.rows.map((row: Any[]) => row.map((c) => { const m = /FILL\((\d),(\d)\)/.exec(c.fm || ''); return m ? { box: [Number(m[1]), Number(m[2])] } : {}; })),
  },
  fmLex: (f: string) => (/"$/.test(f) ? null : [...f.matchAll(/[A-Za-z]+!|[A-Za-z$]*\d+|[A-Z]+\(|!|./g)].map((m) => (/^[A-Za-z]+!$/.test(m[0]) ? { k: 'sheet', v: m[0] } : /\d/.test(m[0]) ? { k: 'ref', v: m[0] } : { k: 'op', v: m[0] }))),
  fmSay: (f: string, one: (t: Any) => string | null, pair: (a: Any, z: Any) => string | null) => f.replace(TWO, (...m) => (m[5] !== undefined && m[6] !== undefined ? pair(at(m, 1), at(m, 5)) : one(at(m, 1))) ?? '#REF!'),
  fmShift: (f: string, dr: number, dc: number) => f.replace(ONE, (...m) => { const x = at(m, 1); return refSay({ ...x, r: x.ar ? x.r : x.r + dr, c: x.ac ? x.c : x.c + dc }); }),
  refSay, colNo, colAZ,
  numSay, tnum, tfig: (c: Any) => tnum(c.t || ''), tfmt: (f: Any, nf: Any) => (nf.k === 'dur' ? clock(f) : `${typeof f === 'number' ? f : f.v}<${nf.k}>`),
  tdOf: (t: string) => { const m = /^day (\d+)/.exec(String(t)); return m ? { v: Number(m[1]) } : null; }, tdfmt: (v: number, p: string) => (p === 's' ? clock(v) : `day ${v} ${p}`),
  table: (o: Any) => JSON.parse(JSON.stringify(o)), tput: (t: Any) => { t.put = 1; },
  line: (v: unknown, cap: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, cap) : ''), words: (v: unknown, cap: number) => (typeof v === 'string' ? v.slice(0, cap) : ''), r2: (x: number) => Math.round(x * 100) / 100,
});
const pasted = pastedCells({ most: () => 3e6, COLOURS: { black: '#000000' }, LIMITS: { rows: 6, cols: 5 }, FONT: /./, xun: (s) => s, nfCode: () => null, figWords: String, gridTable: (g) => g, tnum: () => null, tdate: () => null, numSay: String, hundred: (v) => v * 100, r2: (x) => x });
// What it hands the reader of copied words.
export const words = () => ({ LIMITS: { chars: 60, paras: 8 }, r2: (x: number) => Math.round(x * 100) / 100, webOf: (v: string) => (/^(https?:|mailto:|tel:)/i.test(v) ? v : ''), cssDecl: pasted.cssDecl, hat: pasted.hat });
const LOGO: Record<string, Any> = { drawing: { svg: '<svg>\u00e9</svg>' }, address: { src: 'data:image/png;base64,AA' }, elsewhere: { src: 'https://a.example/x.png' }, none: { why: 'This page holds no drawing.' }, refused: { why: 'This drawing is refused.' } };

export function questions(made: Readers): Record<string, (...given: Any[]) => unknown> {
  const W = made.workbookRead(canvas()), C = made.copiedWords(words()), K = made.strokesRead();
  const open = (files: Record<string, string>) => W.book((n) => { if (files[n] === 'stops') throw new Error('it cannot be read'); return files[n]; }, Object.keys(files));
  return {
    book: (files) => { const { read, has, ...b } = open(files); return [b, typeof read('xl/nothing.xml'), has('xl/workbook.xml')]; },
    sheet: (files, i) => { const B = open(files), S = W.bookSheet(B, i); return [S, W.bookSheet(B, i) === S, W.bookUsed(B, i)]; },
    table: (files, i, range) => W.bookTable(open(files), i, range),
    peek: (files, i, box) => W.bookPeek(open(files), i, box),
    grid: (g) => W.gridTable(JSON.parse(JSON.stringify(g))),
    range: (s) => W.boxOf(s), say: (b) => W.boxSay(b), figure: (v, nf) => W.figWords(v, nf), signs: (s) => W.xun(s),
    words: (h, o) => C(h, o), plain: (t, o) => C.plain(t, o), cells: (h) => C.cells(h), parts: (h) => C.parts(h),
    stroke: (s) => K.what(s), groups: (l) => K.groups(l), drawings: (l) => K.read(l), lists: () => [K.KINDS, K.CHARTS, K.NAMES, K.BLOCK],
    kind: (f) => made.pictureRules({ logo: () => null }).kind(f), why: (f) => made.pictureRules({ logo: () => null }).why(f),
    rules: () => { const { MB, ACCEPT, TAKES, KEEPS, BAD, LARGE, OWN } = made.pictureRules({ logo: () => null }); return [MB, ACCEPT, TAKES, KEEPS, BAD, LARGE, String(OWN)]; },
    text: (f, logo) => made.pictureRules({ logo: () => (logo === 'away' ? null : () => LOGO[logo]!) }).text(f && { ...f, text: () => Promise.resolve('what stands in it') }),
    no: (w) => made.pictureRules({ logo: () => null }).no(w),
  };
}
