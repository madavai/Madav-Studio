// What a person has saved opens the same: the names things are kept under and the form of what is kept, letter by letter. They stand written out here and are never made from the code.
// A test that is red here means: somebody's work would not be found again. Another name or another form needs a way for what is kept already.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Page, pieces } from './handed.ts';

type Fn = (...given: unknown[]) => any;
const made = (piece: string, small: Record<string, string> = {}, visit: Record<string, string> = {}): { set: Record<string, Fn>; page: Page; small: () => Record<string, string>; visit: () => Record<string, string> } => {
  const page = new Page(); for (const [k, t] of Object.entries(small)) page.stores.small.set(k, t); for (const [k, t] of Object.entries(visit)) page.stores.visit.set(k, t);
  return { set: pieces[piece]!(page) as Record<string, Fn>, page, small: () => Object.fromEntries(page.stores.small), visit: () => Object.fromEntries(page.stores.visit) };
};

test('the talk with the assistant: portal.assist', () => {
  const KEPT = '{"v":1,"docs":{"home":[{"who":"me","text":"How many?","at":"2026-12-14T09:42:00.000Z"}]}}', now = made('talk');
  now.set.keepTalk!('home', [{ who: 'me', text: 'How many?', at: '2026-12-14T09:42:00.000Z' }]);
  assert.deepEqual(now.small(), { 'portal.assist': KEPT });
  assert.deepEqual(made('talk', { 'portal.assist': KEPT }).set.talkOf!('home'), [{ who: 'me', text: 'How many?', at: '2026-12-14T09:42:00.000Z' }]);
});
test('the basket of what was collected: portal.basket', () => {
  const KEPT = '{"list":[{"from":"page-abcd","name":"Sales"}],"keep":1}', now = made('basket');
  assert.equal(now.set.keep!({ list: [{ from: 'page-abcd', name: 'Sales' }], keep: 1 }), true);
  assert.deepEqual(now.small(), { 'portal.basket': KEPT }); assert.equal(now.set.KEY, 'portal.basket');
  assert.deepEqual(made('basket', { 'portal.basket': KEPT }).set.read!(), { list: [{ from: 'page-abcd', name: 'Sales' }], keep: 1 });
});
test('which totals show under a sheet: portal.sums', () => {
  const now = made('choices'); now.set.sums!('avg', false); assert.deepEqual(now.small(), { 'portal.sums': '{"avg":0}' });
  assert.deepEqual(made('choices', { 'portal.sums': '{"sum":0,"avg":0}' }).set.sums!(), { sum: 0, avg: 0 });
  const back = made('choices', { 'portal.sums': '{"sum":0,"avg":0}' }); back.set.sums!('sum', true); assert.deepEqual(back.small(), { 'portal.sums': '{"avg":0}' }, 'one that shows is not written down');
});
test('whether a word is offered: portal.offers', () => {
  const now = made('choices'); assert.equal(now.set.offers!(false), false); assert.deepEqual(now.small(), { 'portal.offers': '0' });
  assert.equal(made('choices', { 'portal.offers': '0' }).set.offers!(), false); assert.equal(made('choices').set.offers!(), true);
  assert.equal(now.set.offers!(true), true); assert.deepEqual(now.small(), {}, 'yes is kept as nothing at all');
});
test('icons of one\'s own: portal.icons-own', () => {
  const KEPT = '{"v":1,"list":[{"n":"u-ab12","t":"Arrow","s":[[0,"M100 100L2300 2300"],[1,"M0 0Z"]]},{"n":"u-pic","t":"Logo","src":"data:image/png;base64,AAAA"}]}', list = JSON.parse(KEPT).list, now = made('icons');
  assert.equal(now.set.put!(list), true); assert.deepEqual(now.small(), { 'portal.icons-own': KEPT }); assert.equal(now.set.KEY, 'portal.icons-own');
  assert.deepEqual(made('icons', { 'portal.icons-own': KEPT }).set.list!(), list);
  assert.equal(JSON.stringify(now.set.rule!(JSON.parse(KEPT))), KEPT, 'a backup that is put back keeps its form');
});
test('ideas looked at or put away: portal.ideas', () => {
  const now = made('ideas'); now.set.mark!('page-abcd', 't1', 'off'); assert.deepEqual(now.small(), { 'portal.ideas': '{"page-abcd":{"t1":"off"}}' });
  assert.equal(made('ideas', { 'portal.ideas': '{"page-abcd":{"t1":"seen"}}' }).set.state!('page-abcd', 't1'), 'seen');
});
test('the places data was just loaded into, for this visit alone: portal.ideas.made', () => {
  const now = made('ideas', {}, { 'portal.ideas.made': '["page-aaaa"]' }); now.set.made!('page-abcd');
  assert.deepEqual(now.visit(), { 'portal.ideas.made': '["page-aaaa","page-abcd"]' }); assert.deepEqual(now.small(), {}, 'nothing of it goes into the store that stays');
});
// The names of the files in a person's drive. Another sign or another name of a part, and every part would be sent again, and a copy made by another build would not be put together.
test('the parts of a saved copy in a drive: their names, the sign of a text, and the main file', () => {
  const { set } = made('copy'), work = { v: 1, name: 'Mine', datasets: { 'page:ab12cd|/studio/': { rows: [[1, 'é']] }, '--A  B--': null }, files: { 'theme-x': { a: 1 } } };
  assert.equal(set.hash!(''), '811c9dc5-0'); assert.equal(set.hash!('a'), 'e40c292c-1'); assert.equal(set.hash!('{"rows":[[1,"é"]]}'), '60e1a0f4-i'); assert.equal(set.hash!('x'.repeat(40)).split('-')[1], '14', 'its length, counted in thirty-sixes');
  const s = set.split!(work); assert.deepEqual(s.parts.map((p: { name: string }) => p.name), ['data-page-ab12cd-studio-bff8e162.json', 'data-a-b-f4bde4f9.json', 'file-theme-x-f92f7b92.json']);
  assert.deepEqual(s.main, { v: 1, name: 'Mine', datasets: { 'page:ab12cd|/studio/': { part: s.parts[0].name, hash: s.parts[0].hash }, '--A  B--': { part: s.parts[1].name, hash: s.parts[1].hash } }, files: { 'theme-x': { part: s.parts[2].name, hash: s.parts[2].hash } } });
  assert.deepEqual(s.parts.map((p: { body: string }) => p.body), ['{"rows":[[1,"é"]]}', 'null', '{"a":1}']);
  assert.deepEqual(set.join!(JSON.parse(JSON.stringify(s.main)), Object.fromEntries(s.parts.map((p: { name: string; body: string }) => [p.name, p.body]))), work, 'put together again it is the work as it was');
});
test('the old personal dashboard: kept under "mine", moved to "page-<id>" with what it held', () => {
  const { set } = made('board'); assert.deepEqual(set.moveMine!({ mine: { items: [{ id: 1 }], key: 'k' }, sales: { a: 1 } }, 'ab12'), { widgets: { sales: { a: 1 }, 'page-ab12': { items: [{ id: 1 }], key: '', at: '#page-ab12', page: 'My dashboard' } }, page: { id: 'ab12', title: 'My dashboard' }, moved: true });
});
