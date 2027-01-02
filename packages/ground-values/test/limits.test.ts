// What no small question reaches: each limit itself and one past it, and each way out that only an odd thing takes. The old lines answer all of it the same way.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { boardCards } from '../src/index.ts';
import { chart, notes, pointName, SIGN, tableAsk, tables } from './handed.ts';

type Any = any;
const many = <T>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
const keys = (n: number, f: (i: number) => unknown = (i) => i): Record<string, Any> => Object.fromEntries(many(n, (i) => ['k' + i, f(i)]));
const own = (k: string, v: unknown): Record<string, Any> => Object.defineProperty({}, k, { value: v, enumerable: true, configurable: true, writable: true });
const UNSEEN = many(32, (i) => String.fromCharCode(i));      // every control sign
const B = boardCards(), N = notes(), C = chart(), T = tables();

test('a board: 2 to 5 columns of the first 20 handed in, 200 places a row, 200 rows, and no more', () => {
  const bad = many(18, () => 'no column'), three = (n: number) => ({ c: [...bad.slice(0, n), ['A', 1], ['B', 2], ['C', 3]] });
  assert.deepEqual(B.clean(three(17)), { c: [['A', 1], ['B', 2], ['C', 3]] });
  assert.deepEqual(B.clean(three(18)), { c: [['A', 1], ['B', 2]] }, 'the 21st is not looked at');
  const places = (n: number) => Object.keys(B.row({ p: keys(n, () => 1) }).p).length, rows = (n: number) => Object.keys(B.table(Object.fromEntries(many(n, (i) => ['page|c' + i, { p: { a: 1 } }])))).length;
  assert.deepEqual([199, 200, 201].map(places), [199, 200, 200]); assert.deepEqual([199, 200, 201].map(rows), [199, 200, 200]);
  assert.equal(places(0), 0); assert.equal(Object.keys(B.table({ ['p'.repeat(60) + '|' + 'c'.repeat(40)]: { p: { a: 1 } } })).length, 1);
});
test('a board: what it hands out is its own each time, and no control sign stands in a name', () => {
  const a = B.cols(null); a[0]![0] = 'Changed'; B.clean(true)!.c[0]![0] = 'Changed';
  assert.deepEqual(B.cols(null), [['Keep', 0], ['Grow', 10], ['Cut', -100]]); assert.deepEqual(B.COLS, [['Keep', 0], ['Grow', 10], ['Cut', -100]]);
  for (const s of [...UNSEEN, '\u007f', '<', '>']) assert.equal(B.parse(`A${s}B, C`, '1, 2').bd!.c[0]![0], 'A B', JSON.stringify(s));
  assert.equal(B.row({ at: ['2026-12-18'] }).at, '', 'a day in a list is no day');
});
test('the three sentences of a board that cannot be', () => {
  assert.equal(B.parse('Only', '0').why, 'A board has 2 to 5 columns, their names parted by commas.'); assert.equal(B.parse('A, B, C, D, E, F', '0').why, 'A board has 2 to 5 columns, their names parted by commas.');
  assert.equal(B.parse('A, B', 'x').why, "Each column's rule is a per cent, such as 0, 10 or -100."); assert.equal(B.parse('A, a', '0').why, 'Each column needs a name of its own.');
});

test('the notes of a chart: six of them, 80 letters on two lines, and the limits are one object the drawing reads too', () => {
  const n = (k: number) => N.clean(many(k, (i) => ({ p: 'p' + i, t: 'n' })))?.length ?? 0;
  assert.deepEqual([0, 1, 5, 6, 7].map(n), [0, 1, 5, 6, 6]); assert.deepEqual(N.LIM, { n: 6, t: 80, w: 168, gap: 8 });
  assert.deepEqual([79, 80, 81].map((k) => N.clean([{ p: 'a', t: 'x'.repeat(k) }])![0]!.t.length), [79, 80, 80]);
  N.LIM.t = 3; N.LIM.n = 1; assert.deepEqual(N.clean([{ p: 'a', t: 'words' }, { p: 'b', t: 'x' }]), [{ p: 'a', t: 'wor' }]); N.LIM.t = 80; N.LIM.n = 6;
  assert.equal(N.clean([{ p: 'a', t: 'one\rtwo\rthree' }])![0]!.t, 'one\ntwo');
  for (const s of [...UNSEEN.filter((c) => c !== '\n' && c !== '\r'), '<', '>']) assert.equal(N.clean([{ p: 'a', t: `A${s}B` }])![0]!.t, 'A B', JSON.stringify(s));
  assert.equal(N.clean([Object.assign(() => 1, { p: 'a', t: 'b' })]), null, 'a function is no note');
});
test('how a point is named is asked once for each note and once for each point the drawing holds, and for nothing else', () => {
  const asked: unknown[] = [], M = notes((v) => { asked.push(v); return pointName(v); });
  M.ways([{ p: 'a', t: 'x' }, { p: 'b', t: '' }, null, { p: 'a', t: 'y' }], ['b', 'a']);
  assert.deepEqual(asked, ['b', 'a', 'a', 'b', 'a']);
  M.clean(many(9, (i) => ({ p: i, t: 'n' }))); assert.equal(asked.length, 5 + 6, 'a note past the sixth is not looked at');
  assert.equal(notes(() => '').clean([{ p: 'a', t: 'x' }]), null, 'no canvas there: no point has a name, and no note is kept');
});

test('a chart\'s description: 60 keys, 60 entries, 600 letters, six deep', () => {
  assert.deepEqual([59, 60, 61].map((k) => Object.keys(C.plain(keys(k), 0)).length), [59, 60, 60]); assert.deepEqual([59, 60, 61].map((k) => C.plain(many(k, (i) => i), 0).length), [59, 60, 60]);
  assert.deepEqual([599, 600, 601].map((k) => C.plain('z'.repeat(k), 0).length), [599, 600, 600]);
  const deep = (k: number): Any => (k ? { a: deep(k - 1) } : 'end');
  assert.deepEqual(C.plain(deep(6), 0), deep(6), 'six groups, one in the other, and the words in the last'); assert.deepEqual(C.plain(deep(7), 0), { a: { a: { a: { a: { a: {} } } } } }, 'the seventh group is not kept');
});
test('a chart\'s description: nothing at all is kept as nothing, a function is not kept, and the order by hand begins one deeper', () => {
  assert.deepEqual(C.plain({ a: null, b: [null, () => 1, undefined, NaN], c: () => 1, d: true, e: Infinity }, 0), { a: null, b: [null], d: true }); assert.equal(C.plain(null, 9), null);
  const list = (k: number): Any => (k ? [list(k - 1)] : []); assert.deepEqual(C.chartPlain({ hand: { '*': list(4) } }).hand['*'], list(4)); assert.deepEqual(C.chartPlain({ hand: { '*': list(5) } }).hand['*'], list(4));
});
test('a chart\'s description: a key by its pattern, and never one that reaches into every object', () => {
  const letters = many(128, (i) => String.fromCharCode(i)), first = letters.filter((c) => c in C.plain(own(c, 1), 0)).join(''), then = letters.filter((c) => 'a' + c in C.plain(own('a' + c, 1), 0)).join('');
  assert.equal(first, '$ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz'); assert.equal(then, '$-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz');
  assert.deepEqual([39, 40, 41].map((k) => Object.keys(C.plain({ ['k'.repeat(k)]: 1 }, 0)).length), [1, 1, 0]);
  for (const k of ['__proto__', 'constructor', 'prototype']) { const o = C.plain(own(k, { bad: 1 }), 0); assert.deepEqual(Object.keys(o), [], k); assert.equal(Object.getPrototypeOf(o), Object.prototype, k); assert.equal(o.bad, undefined, k); }
});
test('a chart\'s colours by its members\' names, and its order by hand', () => {
  const c = SIGN + 'aa33ff', C6 = SIGN + 'AA33FF', ink = (o: object) => C.chartPlain({ colors: o }).colors;
  assert.deepEqual([59, 60, 61].map((k) => Object.keys(ink(keys(k, () => c))).length), [59, 60, 60]); assert.deepEqual([199, 200, 201].map((k) => Object.keys(ink({ ['n'.repeat(k)]: c })).length), [1, 1, 0]);
  assert.deepEqual(ink({ 'North bay': c, '\u6771\u4eac': c, '\u0420\u0443\u0441\u044c': c, '\ud83d\ude00': c }), { 'North bay': C6, '\u6771\u4eac': C6, '\u0420\u0443\u0441\u044c': C6, '\ud83d\ude00': C6 });
  for (const s of UNSEEN) assert.deepEqual(ink({ ['a' + s]: c }), {}, JSON.stringify(s));
  assert.deepEqual(ink({ a: [c], b: 5 }), {}, 'a colour in a list is no colour'); assert.equal(Object.getPrototypeOf(ink(own('__proto__', c))), Object.prototype); assert.deepEqual(Object.keys(ink(own('__proto__', c))), []);
  assert.deepEqual(C.chartPlain({ ...keys(60), hand: { '*': ['b', 'a'] } }).hand, { '*': ['b', 'a'] }, 'the 61st key is the order by hand: it is kept all the same');
  assert.deepEqual(C.chartPlain({ hand: { '*': many(61, String), by: ['x'] } }).hand, { by: ['x'], '*': many(60, String) });
});

test('a table: how much of each list is looked at, and how much is kept', () => {
  const seven = many(7, (i) => [{ t: 'r' + i }]), rows = (n: number) => T.table({ pc: 1, rows: many(n, () => [{ t: 'a' }]) }).rows.length, cols = (n: number) => T.table({ pc: 1, rows: [many(n, () => ({ t: 'a' }))] }).rows[0]!.length;
  assert.deepEqual([6, 7, 8].map(rows), [6, 7, 7]); assert.deepEqual([4, 5, 6].map(cols), [4, 5, 5]);
  const late = (n: number): Any => T.table({ pc: 1, rows: seven, hr: [...many(n, () => 0), 3] }).hr; assert.deepEqual([late(13), late(14)], [[0, 3], [0]], 'twice as many hidden rows as a table has are looked at');
  const five = [many(5, () => ({ t: 'a' }))], at = (k: string, x: object, n: number): Any => T.table({ pc: 1, head: 1, fr: 1, rows: five, [k]: [...many(n, () => null), x] })[k as 'cv'];
  for (const [k, x] of [['cv', { c: 1, k: 'dup' }], ['fl', { c: 1, k: 'gt', a: 1 }], ['dv', { c: 1, k: 'tick' }], ['kd', { c: 1, k: 'sum' }]] as const) { assert.deepEqual(at(k, x, 9), [x], k); assert.equal(at(k, x, 10), undefined, `${k}, past twice its columns`); }
});
test('a table\'s list, its filter by colour, its link', () => {
  const list = (v: unknown[]): Any => T.dvOf({ c: 0, k: 'list', v }, 1)?.v?.length; assert.deepEqual([29, 30, 31].map((k) => list(many(k, String))), [29, 30, 30]);
  assert.equal(list([...many(59, () => 'a'), 'b']), 2); assert.equal(list([...many(60, () => 'a'), 'b']), 1, 'the 61st is not looked at');
  const dye = (v: unknown[]): Any => T.flOf({ c: 0, k: 'dye', v }, 1)?.v; assert.deepEqual([59, 60, 61].map((k) => dye(many(k, (i) => 'g:c' + i)).length), [59, 60, 60]); assert.equal(dye(['xg:brand', ['g:brand']]), undefined);
  const ln = (o: object): Any => T.table({ pc: 1, rows: [[{ t: 'a' }]], ln: o }).ln, LET = 'abcdefghijklmnopqrstuvwxyz0123456789';
  for (const c of LET) assert.deepEqual(ln({ s: c.repeat(4), h: c }), { s: c.repeat(4), h: c }); for (const c of ['A', 'Z', '{', '`', '/', ':', '_', '-', ' ', 'é']) { assert.equal(ln({ s: 'abc' + c }), undefined, c); assert.deepEqual(ln({ s: 'abcd', h: c }), { s: 'abcd' }, c); }
  assert.deepEqual(ln({ s: 'abcd', c: [[['month'], 'x'], ['d1', 'w'.repeat(121)], ['m1234', ' a  b ']] }), { s: 'abcd', c: [['d1', 'w'.repeat(120)], ['m1234', 'a b']] });
  assert.deepEqual(many(14, (i) => '2026-' + String(i).padStart(2, '0')).filter((a) => T.flOf({ c: 0, k: 'mo', a }, 1)), many(12, (i) => '2026-' + String(i + 1).padStart(2, '0')));
});
test('a cell\'s form: every letter of a currency, both limits of its places, and more than one line in its words', () => {
  const cur = (c: unknown): Any => T.nfOf({ k: 'cur', cur: c })?.cur; for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') assert.equal(cur(c.repeat(3)), c.repeat(3)); for (const c of ['@', '[', 'a', 'z', '1']) assert.equal(cur('AB' + c), undefined, c); assert.equal(cur(['EUR']), undefined);
  assert.deepEqual(T.nfOf({ k: 'own', pre: 'a\nb\nc', suf: '\n\n' }), { k: 'own', pre: 'a b c', suf: '  ' }); assert.equal(T.cellOf({ t: '', fm: '=A\n+\nB' }).fm, '=A + B');
  for (const p of ['d', 'n', 'm', 'q', 't', 'dt', 'w', 'l', 's']) assert.deepEqual(T.nfOf({ k: 'date', p }), { k: 'date', p }); for (const p of ['99', '2', '4', '8', '10']) assert.deepEqual(T.nfOf({ k: 'frac', p }), { k: 'frac', p });
});
test('the lists of a table\'s cleaners, each word of them', () => {
  assert.deepEqual([T.NFS, T.CVS, T.NF_P, T.NF_NG, T.NF_FR, T.CV_OP, T.FLS].map((l) => l.join(' ')), ['num cur pct short date acc text sci frac dur own', 'scale bars hi icons top dup spark goal', 'd n m q t dt w l s', 'r b rb', '99 2 4 8 10', 'gt lt bt has', 'v gt lt bt top mo r dye']);
});
test('an odd thing where a word, a look or a margin is expected', () => {
  const t = (o: object): Any => T.table({ pc: 1, rows: [[{ t: 'a' }]], ...o }); assert.equal(t({ st: 'light' }).st, 'light'); assert.equal(t({ st: ['light'] }).st, undefined, 'a style in a list is no style');
  assert.deepEqual(t({ cpad: [-0.5, 0, 1, 2] }).cpad, [0, 0, 1, 1]); assert.deepEqual(t({ ln: { s: 'abcd', c: [['xd1', 'x'], ['bmonth', 'x'], ['month', 'Month']] } }).ln.c, [['month', 'Month']]);
  assert.equal(T.cellOf({ t: 'a', fm: 'A1=2' }).fm, undefined, 'a formula begins with its sign'); assert.deepEqual(T.cellOf({ t: 'a', f: { font: 'h', b: 'justify', al: 'justify', dir: 'h' } }).f, { font: 'h', b: 'justify' });
  assert.deepEqual(T.dvOf({ c: 0, k: 'list', v: ['a\nb\nc'] }, 1), { c: 0, k: 'list', v: ['a b c'] });
});
test('what is handed in is asked as the old lines asked it', () => {
  const most: number[] = [], W = tables({ words: (v, n) => { most.push(n); return typeof v === 'string' ? v.slice(0, n) : ''; } }); W.cellOf({ t: 'a', fm: '=A' }); assert.deepEqual(most, [100000, 20], 'a cell\'s words are read whole first, for its runs');
  const P = tables({ page: { goal: () => undefined, filters: () => undefined } }); assert.deepEqual(P.cvOf({ c: 0, k: 'goal', a: 1, g: 'as it is' }, 1), { c: 0, k: 'goal', a: 1, g: 'as it is' }); assert.equal(P.flOf({ c: 0, k: 'r', r: { hold: 'n' } }, 1), null);
  const q = { pc: 0, rows: [[{ t: 'a' }]] }; assert.equal(T.table(q).band, 1, 'a table of the older kind is read the new way first'); assert.equal(T.table({ ...q, pc: 1 }).band, undefined); assert.equal(T.table({ rows: 5, pc: 1 }).rows.length, 1);
  assert.equal(tableAsk().DAY0, Date.UTC(1899, 11, 30));
});
test('the month a day, a month or a quarter stands in, in three languages', () => {
  for (const d of ['3 March 2026', '3 mars 2026', '3 marzo 2026', '2026-03-03', 'March 2026', 'mars 2026', 'marzo 2026', '2026-03', '2026-03-31 23:59']) assert.equal(T.monthKey(d), '2026-03', d);
  for (const d of ['3 August 2026', '3 ao\u00fbt 2026', '3 agosto 2026']) assert.equal(T.monthKey(d), '2026-08', d); assert.equal(T.monthKey('31 December 1999'), '1999-12'); assert.equal(T.monthKey('1 October 2026'), '2026-10');
  for (const d of ['', 'North', '12:30', null, undefined, {}]) assert.equal(T.monthKey(d), '', String(d)); assert.equal(T.dayAlone('3 March 2026 9:05'), '3 March 2026'); assert.equal(T.dayAlone('2026-03-03T09:05:07'), '2026-03-03'); assert.equal(T.dayAlone('2026-03-03 :05'), '2026-03-03 :05');
});
