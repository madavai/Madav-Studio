// How a dashboard was left is kept as the old lines kept it: every asking of both stores in its order, what is given back, and the form that lies there (`portal.left`), also with a store that is full
// or refused. `old/typed-left-database.json` was written by the old file (`old-studio/templates/leftas.js` before step 53).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { leftAsKept } from '../src/index.ts';
import { askOf, clean, story, told } from './handed-left.ts';
import { Page } from './handed.ts';

const OLD = JSON.parse(fs.readFileSync(new URL('old/typed-left-database.json', import.meta.url), 'utf8')).left as Record<string, string[]>, NAME = 'portal.left';
const made = () => { const p = new Page(), said: string[] = []; return { p, said, L: leftAsKept({ tab: p.visit, own: p.small, link: () => ({ clean, behind: () => { said.push('behind'); } }), hand: () => 7 }), small: () => JSON.parse(p.stores.small.get(NAME) ?? 'null'), visit: () => JSON.parse(p.stores.visit.get(NAME) ?? 'null') }; };
const VIEW = { f: { months: [], F: { city: ['Oslo'] } }, l: { city: 'City' }, t: 'Costs', w: 'ab12', n: 'Mine', c: { month: 3 } };

test('each kept story is told as the old lines told it', () => { const n = Object.keys(OLD); assert.equal(n.length, 5); for (const k of n) assert.deepEqual(told(story(Number(k)), (tab) => leftAsKept(askOf(tab))), OLD[k], `story ${k}`); });
test('the kept form, letter by letter: this tab keeps the whole view, the browser what a person changed alone', () => {
  const { L, p } = made(); L.keep('page-a', { v: VIEW, p: 'print', d: 'f' }, true);
  assert.equal(p.stores.visit.get(NAME), '{"page-a":{"f":{"months":[],"F":{"city":["Oslo"]}},"l":{"city":"City"},"t":"Costs","w":"ab12","n":"Mine","c":{"month":3},"p":"print","d":"f"}}');
  assert.equal(p.stores.small.get(NAME), '{"page-a":{"f":{"months":[],"F":{"city":["Oslo"]}},"l":{"city":"City"},"p":"print","d":"f"}}');
  for (const [d, names] of [['t', 't'], ['w', 'w,n'], ['c', 'c'], ['ftwc', 'f,l,t,w,n,c']] as const) { const m = made(); m.L.keep('k', { v: VIEW, p: 'q', d }, true); assert.equal(Object.keys(m.small().k).join(), `${names},p,d`); }
});
test('what another tab left stands until a person presses here, and then what changed goes along without another press', () => {
  const { L, small, said } = made(); L.keep('a', { v: VIEW, p: '1', d: 't' }, false); assert.equal(small(), null, 'nobody pressed'); L.keep('a', { v: VIEW, p: '1', d: 't' }, true); L.keep('a', { v: VIEW, p: '2', d: 't' }, false); assert.equal(small().a.p, '2'); assert.equal(said.length, 3, 'each time the link is behind it'); assert.equal(L.hand(), 7);
});
test('200 dashboards at most, the oldest goes first, and the last one left stands last', () => {
  const { L, small } = made(); for (let i = 0; i < 200; i += 1) L.keep(`k${i}`, { v: { t: '' }, p: '', d: 't' }, true); assert.equal(Object.keys(small()).length, 200); L.keep('k0', { v: { t: '' }, p: '', d: 't' }, true); assert.equal(Object.keys(small()).length, 200); L.keep('new', { v: { t: '' }, p: '', d: 't' }, true);
  const k = Object.keys(small()); assert.equal(k.length, 200); assert.deepEqual([k[0], k[198], k[199]], ['k2', 'k0', 'new']);
});
test('400,000 letters at most, but one dashboard is kept however long it is', () => {
  const of = (n: number) => ({ v: { t: 'x'.repeat(n) }, p: '', d: 't' }), length = (m: ReturnType<typeof made>): number => m.p.stores.small.get(NAME)!.length;
  const one = made(); one.L.keep('a', of(500000), true); assert.deepEqual(Object.keys(one.small()), ['a']);
  const at = made(); at.L.keep('a', of(1000), true); at.L.keep('b', of(1000), true); const rest = length(at) - 2000; for (const [n, left] of [[400000, ['a', 'b']], [400001, ['b']]] as const) { const m = made(); m.L.keep('a', of(1000), true); m.L.keep('b', of(n - rest - 1000), true); assert.deepEqual(Object.keys(m.small()), left, `${n}`); }
});
test('a print of 80 letters at most, and letters that say nothing known are nobody\'s', () => {
  const { L, p } = made(), lay = (v: unknown): void => { p.stores.visit.set(NAME, JSON.stringify({ a: v })); }; lay({ t: 'x', d: 't', p: 'y'.repeat(81) }); assert.deepEqual(L.read('a'), { v: { t: 'x', p: 'y'.repeat(80) }, d: 't' }); for (const d of ['', 'z', 'ftwcf', 5, null]) { lay({ t: 'x', d }); assert.equal(L.read('a'), null, String(d)); }
});
test('a store with nothing in it, one that is full and one that is refused: the page opens as it does by itself, and nothing stops', () => {
  for (const mode of ['', 'full', 'refused', 'visit full', 'visit refused'] as const) { const { L, p } = made(); p.mode = mode; assert.equal(L.read('a'), null); L.keep('a', { v: VIEW, p: '', d: 'f' }, true); L.stands('a', null); L.drop('a', true); assert.equal(L.read('a'), null, mode); }
});
test('it opened so in this tab: read again it does the same, whatever another tab left since; the star and a dashboard removed for good', () => {
  const { L, small, visit } = made(); L.stands('a', { v: VIEW, p: 'q', d: 'ft' }); assert.deepEqual(visit(), { a: { ...VIEW, p: 'q', d: 'ft' } }); assert.equal(small(), null); assert.deepEqual(L.read('a'), { v: { ...VIEW, p: 'q' }, d: 'ft' });
  L.keep('b', { v: VIEW, p: '', d: 't' }, true); L.keep('a', { v: VIEW, p: '', d: 't' }, true); L.drop('a'); assert.deepEqual([Object.keys(small()), Object.keys(visit())], [['b'], ['b', 'a']], 'the star: this tab still shows it'); L.drop('a', true); assert.deepEqual([Object.keys(small()), Object.keys(visit())], [['b'], ['b']], 'removed: gone from both, and no other with it');
});
test('a list lies where the dashboards belong: it is passed over, and what is left now is kept', () => {
  for (const lies of ['[]', '[1]', '5', '"x"', 'null', '{']) { const { L, p, small } = made(); p.stores.small.set(NAME, lies); L.keep('a', { v: VIEW, p: '', d: 't' }, true); assert.deepEqual(small(), { a: { t: 'Costs', p: '', d: 't' } }, lies); }
});
