// What one tab tells another is a kept form, letter by letter: two builds stand open side by side for hours. Each is written out here, as the old file wrote it, and each number at its edge.
// And the known fault of `three` (step 326), held as it is.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { joinRules, type Held, type Tabs } from '../src/index.ts';

const J = joinRules(), PART = '\u0001', GONE = '\u0002', record = (v: unknown): object => (v && typeof v === 'object' ? v : {}), freeze = <T>(v: T): T => { if (v && typeof v === 'object') { Object.values(v).forEach(freeze); Object.freeze(v); } return v; };
// One tab of its own over a store that is a plain list of names: `w` is written by the store's way and held by nobody, `o` is held by the tab.
interface Own { T: Tabs; store: Record<string, string>; held: { now: any }; clock: { now: number }; put(text: string, name?: string): string | null | undefined; mark(name?: string): any[] }
function own(me: string, store: Record<string, string> = {}, more: Partial<Held> = {}): Own {
  const clock = { now: 5000 }, held = { now: record(JSON.parse(store.o ?? 'null')) }, T = J.tabs({ me, get: (k) => store[k] ?? null, set: (k, t) => { store[k] = t; }, mark: (k) => `${k}-by`, now: () => clock.now });
  T.way('w', more); T.open('o', store.o ?? null, { now: () => held.now, clean: record, take: (v) => { held.now = v; }, ...more });
  return { T, store, held, clock, put: (text, name = 'w') => { const x = T.over(name, text, () => store[name] ?? null); store[name] = x ?? text; return x; }, mark: (name = 'w') => JSON.parse(store[`${name}-by`]!) };
}
const said = (who: string, nth: number, change: unknown, sum: string, holds: object, more: unknown[] = [0, 0, 5000]): string => JSON.stringify([who, nth, change, sum, holds, ...more]);

test('the eleven names, in their order; each asking makes a set of its own, so a page makes one and keeps it', () => {
  assert.deepEqual(Object.keys(J), ['three', 'wire', 'whole', 'order', 'pictures', 'files', 'sameFile', 'sameFiles', 'same', 'change', 'tabs']); for (const f of Object.values(J)) assert.equal(typeof f, 'function'); assert.notEqual(joinRules().tabs, J.tabs);
  assert.deepEqual(Object.keys(own('a').T), ['open', 'way', 'value', 'keep', 'hear', 'over', 'gone', 'settle', 'room', 'refused', 'from', 'hand', 'holds', 'text']);
});
test('the mark of eight places: whose, the how manieth, the change, the sum of the whole, what is in it, the change before, young, when', () => {
  const a = own('aa'); assert.equal(a.put('{"p":{"x":1}}'), undefined, 'written as it is given'); assert.equal(a.store['w-by'], '["aa",1,[{},{"p":{"x":1}}],"dfxqnc1csk9gk.d",{"aa":1},0,0,5000]');
  a.clock.now = 6000; a.put('{"p":{"x":2},"q":"two"}'); assert.equal(a.store['w-by'], '["aa",2,[{"p":{"\\u0001":1,"x":1}},{"p":{"\\u0001":1,"x":2},"q":"two"}],"12a5kfy14faln9.n",{"aa":2},1,0,6000]');
  a.held.now = { k: 5 }; assert.equal(a.T.keep('o'), true); assert.equal(a.store.o, '{"k":5}'); assert.equal(a.store['o-by'], '["aa",1,[{},{"k":5}],"m24vtfa64yc.7",{"aa":1},0,0,6000]', 'of a value the tab holds the change is said in full');
  assert.equal(a.T.keep('o'), true); assert.equal(a.mark('o')[1], 1, 'nothing new: nothing said');
});
test('the sum: two numbers in base 36, a point, the length in base 36', () => {
  const of = (t: string): string => { const a = own('aa'); a.put(t); return a.mark()[3]; };
  for (const [t, was] of [['{"a":1}', '12qlvkh6hgh44.7'], ['{"a":2}', '12qiq2i1pa1r97.7'], ['{"a":"é\u20ac"}', 'zzql0j6sneuj.a'], [`{"a":"${'z'.repeat(1300)}"}`, 'uhrud631t5mx.10c']] as const) assert.equal(of(t), was, t.slice(0, 20));
});
test('a change is told with what did not change left out (sign 1), and a large thing that went by its sum (sign 2), from 1,000 letters on', () => {
  const no = (): boolean => false, before = { a: { x: 1, y: 2 }, big: { t: 'L'.repeat(1000) }, l: [{ id: 'i', n: 1 }, { id: 'j', n: 2 }] }, after = { a: { x: 1, y: 3 }, l: [{ id: 'i', n: 1 }, { id: 'j', n: 5 }, { id: 'k' }] };
  const w = J.wire(J.change(before, after), no); assert.equal(JSON.stringify(w), `[{"a":{"\\u0001":1,"y":2},"big":{"\\u0002":"1q5uwgb2tuqa5.s0"},"l":[{"id":"i","\\u0001":1},{"\\u0001":1,"n":2,"id":"j"}]},{"a":{"\\u0001":1,"y":3},"l":[{"id":"i","\\u0001":1},{"\\u0001":1,"n":5,"id":"j"},{"id":"k"}]}]`);
  assert.deepEqual(J.whole(w, [before]), [{ a: { x: 1, y: 2 }, big: before.big, l: before.l }, { a: { x: 1, y: 3 }, l: after.l }], 'the tab that hears it has the very pair again'); assert.equal(J.whole(w, [{ a: 5 }]), null, 'one that has not what is left out cannot');
  const large = (n: number): unknown => (J.wire([{ t: 'L'.repeat(n - 2) }, {}], no)[0] as { t: unknown }).t; assert.equal(large(999), 'L'.repeat(997)); assert.deepEqual(large(1000), { [GONE]: 'ygoysl1o13rb8.rs' }); assert.deepEqual(J.wire([[{ id: 'i', t: 'L'.repeat(1000) }], []], no)[0], [{ id: 'i', [GONE]: '16v6abimvun.s9' }], 'a large record that went keeps its id');
  assert.deepEqual(J.wire([{ f: { k: 1, v: 1 } }, { f: { k: 1, v: 2 } }], (at) => at === '/f'), [{ f: { k: 1, v: 1 } }, { f: { k: 1, v: 2 } }], 'what is one value is told whole'); assert.deepEqual(J.wire([{ a: 1 }, { a: 2 }, { a: 0 }], no)[2], { a: 0 }); assert.equal(Object.keys((w[0] as any).a)[0], PART);
});
test('what a tab of the older build wrote is understood, letter by letter: a change, one with no room for it, and a whole with no word beside it', () => {
  const store = { w: '{"p":{"x":1,"t":"a"},"q":{"x":1}}' }, a = own('bb', store); assert.deepEqual(a.T.value('w'), JSON.parse(store.w));
  const mark = '["aa",1,[{"p":{"\\u0001":1,"x":1},"q":{"x":1}},{"p":{"\\u0001":1,"x":7}}],"11kz6ptz7d9c2.l",{"aa":1},0,0,4000]', whole = '{"p":{"x":7,"t":"a"}}';
  assert.equal(a.T.hear('w-by', mark, null), true); assert.deepEqual(a.T.value('w'), { p: { x: 7, t: 'a' } }, 'the change is taken before the whole has come'); store.w = whole; assert.equal(a.T.hear('w', whole, '{"p":{"x":1,"t":"a"},"q":{"x":1}}'), false, 'the whole says nothing new'); assert.equal(Object.keys(store).join(), 'w', 'and nothing is written back');
  const again = '{"p":{"x":8,"t":"a"}}'; assert.equal(a.T.hear('w-by', said('aa', 2, 1, '8ridnsv1dx49.l', { aa: 2 }, [1, 0, 4100]), mark), null, 'one with no room for it'); store.w = again; a.T.hear('w', again, whole); assert.deepEqual(a.T.value('w'), { p: { x: 8, t: 'a' } }, 'then the whole is taken');
  const bare = '{"p":{"x":9,"t":"a"},"r":1}'; store.w = bare; assert.equal(a.T.hear('w', bare, again), true); assert.deepEqual(a.T.value('w'), { p: { x: 9, t: 'a' }, r: 1 }, 'from before the marks');
});
test('a whole that has not come yet is waited for 10,000 milliseconds: until then the tab says that it is young', () => {
  const at = (late: number): number => { const store: Record<string, string> = { w: '{"p":1}', 'w-by': said('aa', 3, 0, 'another.7', { aa: 3 }) }, a = own('bb', store); a.clock.now = 5000 + late; a.put('{"p":2}'); return a.mark()[6]; }; assert.equal(at(10000), 1); assert.equal(at(10001), 0);
});
test('twelve tabs are known, forty changes of one\'s own stay on top, eighty of all are laid on a whole that lacks them, forty marks are remembered', () => {
  const a = own('me', { w: '{}' }); a.put('{"z":1}'); for (let i = 1; i <= 13; i++) a.T.hear('w-by', said(`t${i}`, 1, [{}, { [`k${i}`]: 1 }], 'x', { [`t${i}`]: 1 }), null); a.put(JSON.stringify({ ...a.T.value('w'), z: 2 })); assert.deepEqual(Object.keys(a.mark()[4]), [...Array.from({ length: 11 }, (_, i) => `t${i + 3}`), 'me']);
  const top = (n: number): number => { const b = own('me', { w: '{"p":0,"n":0}' }); b.put('{"p":1,"n":0}'); for (let i = 1; i < n; i++) b.put(JSON.stringify({ p: 1, n: i })); b.T.hear('w-by', said('aa', 1, [{ p: 0 }, { p: 9 }], 'x', { aa: 1 }), null); return b.T.value('w').p; }; assert.equal(top(40), 1, 'made here, and later than theirs'); assert.equal(top(41), 9, 'the first of 41 is no longer on top');
  const c = own('me', { w: '{}' }), all: Record<string, number> = {}; for (let i = 1; i <= 81; i++) { all[`k${i}`] = i; c.put(JSON.stringify(all)); } const theirs = '{"aa":1}', sum = ((): string => { const s = own('aa', { w: '{}' }); s.put(theirs); return s.mark()[3]; })();
  c.T.hear('w-by', said('aa', 5, 1, sum, { aa: 5 }), null); c.store.w = theirs; c.T.hear('w', theirs, '{}'); const left = Object.keys(c.T.value('w')); assert.equal(left.length, 81); assert.ok(left.includes('aa') && left.includes('k2') && !left.includes('k1'));
  const kept = (n: number): unknown => { const d = own('me', { w: '{"mine":1}' }), text = '{"theirs":1}', s = own('aa', { w: '{}' }); s.put(text); d.T.value('w'); d.T.hear('w-by', said('aa', 1, 0, s.mark()[3], {}, [0, 1, 5000]), null); for (let i = 1; i < n; i++) d.T.hear('w-by', said('aa', 1, 0, `s${i}`, {}, [0, 1, 5000]), null); d.T.hear('w', text, '{"mine":1}'); return d.T.value('w'); };
  assert.deepEqual(kept(40), { mine: 1 }, 'a whole of a young tab: its mark is remembered, and it is not taken'); assert.deepEqual(kept(41), { theirs: 1 }, 'the mark forgotten: a whole nobody said a word of');
});
test('a full store: a note longer than 300 letters loses its change, a shorter one stays; one that says none is left', () => {
  const room = (letters: number): [boolean, unknown, unknown] => { for (let n = 150; n < 300; n++) { const a = own('me'); a.put(JSON.stringify({ t: 'n'.repeat(n) })); if (a.store['w-by']!.length !== letters) continue; const was = a.mark()[2]; return [a.T.room(), was, a.mark()[2]]; } throw new Error('no note is that long'); };
  const [no, was, same] = room(300), [yes, , cut] = room(301); assert.equal(no, false); assert.deepEqual(same, was); assert.equal(yes, true); assert.equal(cut, 1); assert.equal(own('me').T.room(), false);
});
test('from 100,000 letters on a long text is held once: a shorter value is not gone through', () => {
  const keep = (letters: number): string => { const a = own('me', {}, { clean: (v) => freeze(record(v)) }), text = (n: number): string => JSON.stringify({ a: { t: 'n'.repeat(n) } }); try { a.put(text(letters - text(0).length)); return 'kept'; } catch (e) { return (e as Error).name; } }; assert.equal(keep(99999), 'kept'); assert.equal(keep(100000), 'TypeError', 'it writes into what it holds');
});
test('files: eight places a list, and a picture that found none is named', () => {
  const pic = (n: number | string): object => ({ src: `data:${n}`, name: String(n) }), eight = (n: number): object[] => Array.from({ length: n }, (_, i) => pic(i)); assert.deepEqual(J.files({}, { logos: [pic('m')] }, { logos: eight(7) }), { rec: { logos: [...eight(7), pic('m')] }, moved: { logos: { 0: 7 } }, full: {}, both: 0 });
  assert.deepEqual(J.files({}, { logos: [pic('m')] }, { logos: eight(8) }), { rec: { logos: eight(8) }, moved: {}, full: { logos: [0] }, both: 0 }); assert.deepEqual(J.files({}, { logos: [pic('m')] }, { logos: eight(2) }, { most: 2 }).full, { logos: [0] });
});
test('A KNOWN FAULT, held as it is until step 326: an empty list on one side, a list whose things have no id on the other, and no such list at the start, stops with an error', () => {
  const empty = { paras: [] }, words = { paras: [{ t: 'x' }] };
  for (const [b, m, t] of [[{}, empty, words], [{}, { paras: [] }, { paras: [5] }], [{ paras: 5 }, empty, words], [undefined, [], [{ t: 'x' }]]] as const) assert.throws(() => J.three(b, m, t), { name: 'TypeError', message: /^Cannot read properties of undefined \(reading '.*'\)$|is not a function$/ }, JSON.stringify([b, m, t]));
  // the shapes round it answer, each as it always did
  for (const [b, m, t, was] of [[{}, words, empty, words], [{}, empty, { paras: [] }, empty], [empty, empty, words, words], [empty, words, empty, words], [words, empty, words, empty], [{}, empty, { paras: [{ id: 'i' }] }, { paras: [{ id: 'i' }] }], [{}, { paras: [{ id: 'i' }] }, empty, { paras: [{ id: 'i' }] }], [{}, { paras: [{ id: 'i' }] }, words, { paras: [{ id: 'i' }] }]] as const) assert.deepEqual(J.three(b, m, t), was, JSON.stringify([b, m, t]));
});
test('corners of the joining: an empty name is no name, a canvas whose name begins like another\'s, no record at all, a thing both left alone that is gone here', () => {
  const said = { both: 0 }; assert.deepEqual(J.three([], ['', 'a'], ['b'], said), ['', 'a']); assert.deepEqual(J.three([], [{ id: '' }], [{ id: 'b' }], said), [{ id: '' }]); assert.equal(said.both, 2, 'neither is joined');
  const canvas = (...ids: string[]): string => JSON.stringify({ a: { objs: ids }, ab: { objs: ['y'] } }), p = { 'a/x': '1', 'ab/y': '2' }; assert.deepEqual(J.pictures({ p, r: canvas('x') }, { p: { ...p, 'a/n': '3' }, r: canvas('x', 'n') }, { p: { ...p, 'ab/m': '4' }, r: canvas('x') }).pic.r, '{"a":{"objs":["x","n"]},"ab":{"objs":["y","m"]}}');
  assert.deepEqual(J.files({ one: { src: 'a' } }, { one: { src: 'a' } }, null), { rec: {}, moved: {}, full: {}, both: 0 }); assert.deepEqual(J.files(null, null, { one: { src: 'a' } }).rec, { one: { src: 'a' } });
  const before = [{ id: 'i', n: 1 }, { id: 'j', n: 1 }], w = J.wire([{ l: before }, { l: [{ id: 'i', n: 1 }, { id: 'j', n: 2 }] }], () => false); assert.deepEqual(J.whole(w, [{ l: [{ id: 'j', n: 1 }] }]), [{ l: [{ id: 'j', n: 1 }] }, { l: [{ id: 'j', n: 2 }] }], 'it is no part of the change');
});
test('a file is known by what it holds: its picture, its bytes, or all of it', () => {
  for (const [a, b, was] of [[{ src: 'x', name: 'n' }, { raw: [1], name: 'n' }, false], [{ name: 'n' }, { src: 'x', name: 'n' }, false], [{ src: '', name: 'n' }, { src: '', name: 'n', more: 1 }, true], [{ raw: { of: 1 }, name: 'n' }, { raw: { of: 2 }, name: 'n' }, false], [{ raw: { of: 1 }, name: 'n' }, { raw: { of: 1 }, name: 'n' }, true], [{ raw: [1, 2], name: 'n', k: 1 }, { raw: [1, 2], name: 'n' }, true], [{ raw: [1, 2], name: 'n' }, { raw: [1, 3], name: 'n' }, false], [{ raw: [], name: 'n' }, { raw: [], name: 'm' }, false], [null, undefined, true], [{}, 5, false], ['a', 'a', true], ['a', {}, false]] as const) assert.equal(J.sameFile(a, b), was, JSON.stringify([a, b]));
});
test('two long texts of the same length stay two, also where the second is held for the first time', () => {
  const a = own('me'), long = (c: string): string => c.repeat(50100), v = { one: { t: long('a') }, two: { t: long('b') }, three: { t: long('a') } }; a.put(JSON.stringify(v)); assert.deepEqual(a.T.value('w'), v); const w = { ...v, four: { t: long('c') }, five: { t: long('b') } }; a.put(JSON.stringify(w)); assert.deepEqual(a.T.value('w'), w);
});
test('a writing that was refused and then goes through: what the store holds is known again', () => {
  const store: Record<string, string> = {}; let full = false; const T = J.tabs({ me: 'me', get: (k) => store[k] ?? null, set: (k, t) => { if (full) throw new Error('full'); store[k] = t; }, mark: (k) => `${k}-by` }); let now: object = {}; T.open('o', null, { now: () => now, clean: record, take: (v) => { now = v; } });
  now = { a: 1 }; full = true; assert.equal(T.keep('o'), false); assert.equal(T.text('o'), null); assert.equal(T.keep('o'), false, 'asked again, refused again'); full = false; assert.equal(T.keep('o'), true); assert.equal(store.o, '{"a":1}'); assert.equal(T.text('o'), '{"a":1}');
  T.way('w'); full = true; T.over('w', '{"b":1}', () => null); T.refused('w'); assert.deepEqual(T.value('w'), {}, 'it was no writing'); T.refused('w'); full = false; assert.equal(T.over('w', '{"c":1}', () => null), undefined); store.w = '{"c":1}'; assert.equal(T.text('w'), '{"c":1}'); assert.deepEqual(JSON.parse(store['w-by']!)[2], [{}, { c: 1 }], 'and is not carried along by the next');
});
