// The set is made before the counting rules, which are handed `keyNow` and `renamed` as they load, and before the old script has set the rest. So nothing that comes later may be asked while it is made,
// what is handed on is there at once, and a rule set later is heard once it is there.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourceLinks, type LinksAsk } from '../src/index.ts';
import { handed } from './handed.ts';

const QUESTIONS = ['derive', 'rowsOf', 'labelled', 'rowsAt', 'headAt', 'unread', 'formula', 'farTitle', 'powered', 'names', 'under'] as const;
const d = () => ({ title: 'S', cols: ['d0', 'm0'], labels: { d0: 'Region', m0: 'Cost' }, sums: ['m0'], dims: { d0: ['North'] }, rows: [[0, 5]], calc: [{ id: 'c1', kind: 'calc', a: 'm0', b: 'm0', op: '+', name: 'Twice' }], typed: [['Region', 'Cost'], ['North', '5']] });

test('making the set asks nothing', () => {
  for (const q of QUESTIONS) { const ask = { ...handed(), [q]: () => { throw new Error(`${q} was asked while the set was made`); } } as LinksAsk; assert.doesNotThrow(() => sourceLinks(ask), q); }
  const heard: string[] = []; sourceLinks(handed(heard)); assert.deepEqual(heard, []);
});
test('no question is read while the set is made: each is looked for again when it is asked, so one set later is heard', () => {
  const real = handed(), late = {} as Record<string, unknown>, read: string[] = [], ask = {} as LinksAsk;
  for (const k of Object.keys(real) as (keyof LinksAsk)[]) Object.defineProperty(ask, k, { get: () => { if ((QUESTIONS as readonly string[]).includes(k)) { read.push(k); return late[k]; } return real[k]; } });
  const L = sourceLinks(ask); assert.deepEqual(read, [], 'read while the set was made');
  assert.throws(() => L.offered('ab12', 'S', d()), 'asked before it is set, it stops; it is never an empty answer'); Object.assign(late, real);
  assert.equal(L.offered('ab12', 'S', d()).cols.length, 3);
});
test('what the old script hands on as it loads is there at once, and is the very function of the set', () => {
  const L = sourceLinks(handed()), { keyNow, renamed, shapeOf } = L;
  assert.deepEqual([typeof keyNow, typeof renamed, typeof shapeOf], ['function', 'function', 'function']);
  assert.equal(keyNow({ cols: ['d1'], keys: { d0: 'd1' } }, 'd0'), 'd1'); assert.equal(renamed(null), null); assert.equal(shapeOf({ source: { shape: 'abcde12345' } }), 'abcde12345');
  for (const [k, f] of Object.entries(L)) assert.equal(typeof f, 'function', k);
});
test('a rule is asked once a table, never once a row', () => {
  const rows = Array.from({ length: 500 }, (_, i) => [i % 3, i]), T = { ...d(), rows, dims: { d0: ['North', 'South', 'West'] }, typed: [['Region', 'Cost'], ...rows.map((r) => [`Row ${r[1]}`, String(r[1])])] };
  const count = (f: (L: ReturnType<typeof sourceLinks>) => unknown): string => { const heard: string[] = [], L = sourceLinks(handed(heard)); f(L); return heard.join(); };
  assert.equal(count((L) => L.columnOf(T, 'm0')), 'labelled,powered'); assert.equal(count((L) => L.columnOf({ ...T, typed: undefined }, 'd0')), 'names,under');
  assert.equal(count((L) => L.columnOf(T, 'fc1')), 'derive,names'); assert.equal(count((L) => L.stoodBy(T, T)), 'rowsAt,headAt,rowsAt,headAt'); assert.equal(count((L) => L.apartRows(T, T)), 'rowsAt,headAt,rowsAt,headAt');
  assert.equal(count((L) => L.offered('ab12', 'S', T)), 'rowsOf,derive'); assert.equal(count((L) => L.readsOf([{ c: 0, to: 'cd34', key: 'd0' }], ['Region'], T, 'ab12', {})), 'labelled');
  assert.equal(count((L) => L.elsewhere([{ rows: rows.map(() => [{ fm: "='#ab12'[d0]" }]) }])), 'formula'); assert.equal(count((L) => L.needed({ dashboards: [], places: [] })), '');
});
