// The words of the door, letter by letter: a page that holds the app was written against them, and no mend of ours can reach it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hostMessages } from '../src/index.ts';
import { one, show } from './the-page-half.ts';

type Raw = any;
const M = hostMessages({ hosts: ['https://host.example', 'null', 5], one });

test('listed: letter for letter, and by no likeness', () => {
  for (const o of ['https://host.example', 'null', 5]) assert.equal(M.listed(o), true, String(o)); for (const o of ['https://HOST.example', 'https://host.example/', 'https://host.example ', 'http://host.example', 'https://host.example:443', 'host.example', '', '*', null, undefined, '5', NaN, ['https://host.example']]) assert.equal(M.listed(o), false, String(o)); assert.equal(hostMessages({ hosts: [], one }).listed(undefined), false);
});
test('the list is the very one that is handed in, and is looked at each time', () => { const hosts = ['https://a.example']; const m = hostMessages({ hosts, one }); assert.equal(m.listed('https://b.example'), false); hosts.push('https://b.example'); assert.equal(m.listed('https://b.example'), true); });
test('spoken: an object whose type is portal.assist, a list too; always yes or no', () => {
  for (const d of [{ type: 'portal.assist' }, { type: 'portal.assist', op: 5 }, Object.assign([], { type: 'portal.assist' })]) assert.equal(M.spoken(d), true); for (const d of [null, undefined, 0, '', 'portal.assist', 5, true, 1n, [], {}, { type: 'portal.assist ' }, { type: 'Portal.Assist' }, { type: ['portal.assist'] }, { type: 'portal' }, Object.assign(() => 1, { type: 'portal.assist' })]) assert.equal(M.spoken(d), false, show(d));
});
test('the id: 40 letters on one line, or none', () => { for (const [v, is] of [['a1', 'a1'], ['x'.repeat(40), 'x'.repeat(40)], ['x'.repeat(41), 'x'.repeat(40)], [' a\n b ', 'a b'], [5, '5'], [0, '0'], ['', ''], [null, ''], [{}, ''], [['a'], ''], [7n, ''], ['__proto__', '__proto__']] as [Raw, string][]) assert.equal(M.idOf({ id: v }), is, show(v)); assert.equal(M.idOf({}), ''); });
test('the name: 40 letters, or "Madav.ai"; whether it answers: yes or no', () => {
  for (const [v, is] of [['Studio', 'Studio'], ['n'.repeat(41), 'n'.repeat(40)], ['', 'Madav.ai'], ['  ', 'Madav.ai'], [undefined, 'Madav.ai'], [{}, 'Madav.ai'], [5, '5'], [0, '0']] as [Raw, string][]) assert.deepEqual(M.named({ name: v }), { name: is, answers: false }); for (const v of [true, 1, 'no', {}, []]) assert.equal(M.named({ answers: v }).answers, true); for (const v of [false, 0, '', null, undefined, NaN]) assert.equal(M.named({ answers: v }).answers, false);
});
test('the data set asked for: 12 letters; its rows: whole, 1 to 200, 50 where none is said', () => {
  for (const [v, is] of [[undefined, 50], [null, 50], [0, 50], [0.4, 50], [-0.4, 50], [NaN, 50], ['many', 50], ['', 50], [{}, 50], [[], 50], [false, 50], [0.5, 1], [1, 1], [-1, 1], [-1e9, 1], [true, 1], [2.4, 2], [2.5, 3], ['7', 7], [[3], 3], ['0x10', 16], [199, 199], [199.5, 200], [200, 200], [201, 200], [Infinity, 200], [-Infinity, 1], [1e300, 200]] as [Raw, number][]) assert.equal(M.wanted({ rows: v }).rows, is, show(v));
  for (const [v, is] of [['abcdefghijkl', 'abcdefghijkl'], ['abcdefghijklm', 'abcdefghijkl'], [' ab ', 'ab'], [undefined, ''], [{ a: 1 }, ''], [5, '5']] as [Raw, string][]) assert.equal(M.wanted({ source: v }).id, is); for (const rows of [10n, { valueOf: 1, toString: 2 }]) assert.throws(() => M.wanted({ rows }), TypeError);
});
test('what each answer says, its names in their order', () => {
  const o = { any: 1 }, same = (a: Raw, text: string): void => assert.equal(show(a), text);
  same(M.nothing({ op: 'read', id: 'x' }), '{op:"read",ok:false,why:"Nothing can be drawn or read in this copy of the portal."}'); same(M.nothing({}), '{op:undefined,ok:false,why:"Nothing can be drawn or read in this copy of the portal."}'); assert.equal(M.nothing({ op: o }).op, o);
  same(M.hello(), '{op:"hello",ok:true,v:1,ops:["read","sources","source","draw","open"]}'); same(M.read(o), '{op:"read",ok:true,result:{any:1}}'); assert.equal(M.read(o).result, o); same(M.read(undefined), '{op:"read",ok:true,result:undefined}'); same(M.sources(o), '{op:"sources",ok:true,result:{any:1}}'); assert.equal(M.sources(o).result, o); same(M.sources(null), '{op:"sources",ok:true,result:null}');
  same(M.source(o), '{op:"source",ok:true,result:{any:1}}'); assert.equal(M.source(o).result, o); for (const r of [undefined, null, 0, '', false]) same(M.source(r), '{op:"source",ok:false,result:null}'); same(M.draw({ made: true }), '{op:"draw",ok:true,result:{made:true}}'); same(M.draw({ made: false, why: 'x' }), '{op:"draw",ok:false,result:{made:false,why:"x"}}'); same(M.draw({ made: 1 }), '{op:"draw",ok:true,result:{made:1}}'); same(M.draw({}), '{op:"draw",ok:false,result:{}}');
  same(M.open(), '{op:"open",ok:true}'); same(M.ready(), '{type:"portal.assist",op:"ready",v:1}');
});
test('each answer is a new one: what one page is sent is never another\'s', () => { assert.notEqual(M.hello(), M.hello()); assert.notEqual(M.hello().ops, M.hello().ops); assert.notEqual(M.ready(), M.ready()); assert.notEqual(M.open(), M.open()); });
test('what is sent wears the type, and the id where there is one; it is written into what is handed in', () => { const a: Raw = { op: 'open', ok: true }; assert.equal(M.mark(a, 'x'), undefined); assert.equal(show(a), '{op:"open",ok:true,type:"portal.assist",id:"x"}'); const b: Raw = { op: 'ask', id: 'a1', type: 'other' }; M.mark(b, ''); assert.equal(show(b), '{op:"ask",id:"a1",type:"portal.assist"}'); const c: Raw = { op: 'open' }; M.mark(c, ''); assert.ok(!('id' in c)); });
test('the names it offers, and no other', () => { assert.deepEqual(Object.keys(M), ['listed', 'spoken', 'idOf', 'named', 'wanted', 'nothing', 'hello', 'read', 'sources', 'source', 'draw', 'open', 'ready', 'mark']); });
