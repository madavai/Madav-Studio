// A store that is full, or refused by the browser: each piece says what it said before, goes on, and loses nothing that it held. And what is held is asked of the store no more than it was.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ideasLookedAt, talkKept } from '../src/index.ts';
import { ideaRules, Page, pieces } from './handed.ts';

type Fn = (...given: unknown[]) => any;
const made = (piece: string, small: Record<string, string> = {}): [Record<string, Fn>, Page] => { const p = new Page(); for (const [k, t] of Object.entries(small)) p.stores.small.set(k, t); return [pieces[piece]!(p) as Record<string, Fn>, p]; };

test('no piece asks for a store while it is made: a page whose store is refused still opens', () => {
  for (const make of Object.values(pieces)) { const p = new Page(); p.mode = 'refused'; make(p); p.mode = 'visit refused'; make(p); assert.deepEqual(p.log, []); }
});
test('the talk: a full or a refused store stops nobody, and what was kept stays', () => {
  const KEPT = '{"v":1,"docs":{"a":[{"who":"me","text":"x"}]}}', [set, p] = made('talk', { 'portal.assist': KEPT });
  p.mode = 'full'; assert.equal(set.keepTalk!('b', [{ who: 'me', text: 'y' }]), undefined); assert.equal(p.stores.small.get('portal.assist'), KEPT); assert.equal(p.log.length, 2, 'it was tried');
  p.mode = 'refused'; assert.equal(set.keepTalk!('a', []), undefined); assert.deepEqual(set.talkOf!('a'), []); assert.deepEqual(set.store!(), { v: 1, docs: {} }); p.mode = ''; assert.equal(set.talkOf!('a').length, 1);
});
test('the basket: a store that does not take it says no, and the page is told nothing', () => {
  const [set, p] = made('basket'); for (const mode of ['full', 'refused'] as const) { p.mode = mode; p.log = []; assert.equal(set.keep!({ list: [{ from: 'a' }] }), false); assert.ok(!p.log.includes('told')); }
  p.mode = 'refused'; assert.equal(set.count!(), 0); assert.equal(set.holds!({ from: 'a' }), false); assert.deepEqual(set.read!(), { list: [], keep: 0 });
  p.mode = 'deaf'; assert.equal(set.keep!({ list: [{ from: 'a' }] }), true, 'kept, also where nobody hears that it changed'); assert.ok(p.log.includes('told'));
});
test('the basket: read once and held; a list handed out is a copy; another tab\'s basket is seen at once', () => {
  let cleaned = 0; const p = new Page(), set = pieces.basket!(p) as Record<string, Fn>; p.stores.small.set('portal.basket', '{"list":[{"from":"a"},{"from":"b"}],"keep":0}');
  const parse = JSON.parse; try { JSON.parse = ((t: string) => { cleaned++; return parse(t); }) as typeof JSON.parse; set.read!().list.pop(); set.read!().list.pop(); assert.equal(set.count!(), 2); assert.equal(set.holds!({ from: 'b' }), true); assert.equal(cleaned, 1, 'the text was read once'); } finally { JSON.parse = parse; }
  p.stores.small.set('portal.basket', '{"list":[{"from":"c"}],"keep":1}'); assert.equal(set.holds!({ from: 'c' }), true); assert.equal(set.holds!({ from: 'b' }), false); assert.deepEqual(set.read!(), { list: [{ from: 'c', name: undefined }], keep: 1 });
});
test('the small choices: without a store every total shows, and a word is offered unless it was just said no', () => {
  const [set, p] = made('choices', { 'portal.sums': '{"sum":0}', 'portal.offers': '0' }); p.mode = 'refused'; assert.deepEqual(set.sums!(), {}); assert.equal(set.offers!(), true); assert.equal(set.offers!(true), true); assert.equal(set.offers!(false), false);
  p.mode = 'full'; assert.deepEqual(set.sums!('avg', false), { sum: 0, avg: 0 }); p.mode = ''; assert.deepEqual(set.sums!(), { sum: 0 }, 'not kept, so not there the next time');
});
test('icons of one\'s own: a full store says so, and a name or an icon taken away is tried all the same', () => {
  const KEPT = '{"v":1,"list":[{"n":"u-a","t":"A","s":[[0,"M1 1"]]}]}', [set, p] = made('icons', { 'portal.icons-own': KEPT });
  p.mode = 'full'; assert.equal(set.put!([]), false); assert.equal(set.named!('u-a', 'B'), true); assert.equal(set.dropped!('u-a'), true); assert.equal(p.stores.small.get('portal.icons-own'), KEPT); assert.equal(p.log.filter((x) => x === 'again').length, 2, 'the picker reads what is kept');
  p.mode = 'refused'; assert.deepEqual(set.list!(), []); assert.equal(set.put!([]), false); assert.equal(set.named!('u-a', 'B'), false); assert.equal(set.dropped!('u-a'), false);
});
test('the ideas: held for the visit where the store does not take them, and read from it once', () => {
  const [set, p] = made('ideas', { 'portal.ideas': '{"p":{"a":"new"}}' }); assert.equal(set.state!('p', 'a'), 'new'); p.mode = 'full'; set.mark!('p', 'a', 'off'); assert.equal(set.state!('p', 'a'), 'off'); assert.equal(p.stores.small.get('portal.ideas'), '{"p":{"a":"new"}}');
  assert.equal(p.log.filter((x) => x === 'small get portal.ideas').length, 1); p.mode = 'visit refused'; set.made!('p'); set.meet!('p', ['a']); assert.equal(set.state!('p', 'a'), 'off');
});
test('the ideas: the rule is asked again for a place only where its tiles are others, or data was made there', () => {
  let asked: unknown[] = []; const p = new Page(), set = ideasLookedAt({ small: p.small, visit: p.visit, rules: { ...ideaRules, meet: (kept, place, ids, why) => { asked.push([place, ids, why]); return ideaRules.meet(kept, place, ids, why); } } });
  set.meet('p', ['a', 7]); set.meet('p', ['a', 7]); assert.deepEqual(asked, [['p', ['a', '7'], '']], 'the second time nothing is asked, and a name is a text'); set.meet('p', ['a', '7', 'b']); set.meet('p', null); assert.equal(asked.length, 3); asked = [];
  set.made('p'); set.meet('p', []); set.meet('p', ['a']); set.meet('p', ['a']); assert.deepEqual(asked, [['p', [], ''], ['p', ['a'], 'made']], 'looked at anew, and "made" said once, only when a tile stands there');
  p.mode = 'visit refused'; set.made('p'); set.meet('p', ['a']); assert.deepEqual(asked.at(-1), ['p', ['a'], ''], 'where the visit keeps nothing, the place is looked at again all the same'); assert.equal(asked.length, 3); set.meet('p', ['a,b']); set.meet('p', ['a', 'b']); assert.equal(asked.length, 4, 'told apart as before: by the names with a comma between');
  for (let i = 0; i < 45; i++) { p.mode = ''; set.made(`q${i}`); } assert.equal(JSON.parse(p.stores.visit.get('portal.ideas.made')!).length, 41, 'forty are read, and the new one goes after them');
});
test('the talk: forty messages a document, thirty documents, the one spoken of longest ago goes', () => {
  const p = new Page(), set = talkKept({ small: p.small }), at = (n: number): string => `2026-12-${String(n).padStart(2, '0')}`, say = (n: number, i = 0) => ({ who: 'me', text: `${n}.${i}`, at: at(n) });
  set.keepTalk('d', Array.from({ length: 41 }, (_, i) => say(1, i))); assert.equal(set.talkOf('d').length, 40); assert.equal(set.talkOf('d')[0]!.text, '1.1'); set.keepTalk('d', []); assert.deepEqual(Object.fromEntries(p.stores.small), {});
  for (let n = 1; n <= 30; n++) set.keepTalk(`d${n}`, [say((n + 8) % 30 + 1)]); assert.equal(Object.keys(set.store().docs).length, 30); set.keepTalk('new', [say(31)]);
  assert.equal(Object.keys(set.store().docs).length, 30); assert.deepEqual(set.talkOf('d22'), [], 'day 1 was the oldest'); assert.equal(set.talkOf('new').length, 1); assert.equal(set.talkOf('d21').length, 1);
  const docs = { ...Object.fromEntries(Array.from({ length: 31 }, (_, i) => [`e${i}`, [say(5)]])), none: [{ who: 'me', text: 'no day' }] }; p.stores.small.set('portal.assist', JSON.stringify({ docs })); set.keepTalk('last', [say(9)]); assert.deepEqual(set.talkOf('none'), [], 'one without a day goes first'); assert.equal(Object.keys(set.store().docs).length, 30);
});
