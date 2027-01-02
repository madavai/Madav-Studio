// The trail's own rules by themselves: what counts as a line, what a line is known by, and which lines stand. Old beside new, and the marks of some lines written out, for what is kept today must read the same tomorrow.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { trailLines } from '../src/index.ts';
import { dice, oldTrail } from './old-lines.ts';

type Raw = any;
const T = trailLines(200), J = JSON.stringify;
const line = (at: Raw, what: Raw, page?: Raw, more?: Raw): Raw => Object.assign({ at, what }, page === undefined ? {} : { page }, more);

test('the mark of a line, letter by letter', () => {
  const MARKS: [Raw, string][] = [
    [line('2027-01-02T09:00:00.000Z', 'Slide changed: Slide 2', 'slide-walksl01'), 't1cou5c71q'], [line('2027-01-02T09:00:00.000Z', 'Slide changed: Slide 2', ''), 'tlu81ma1c'], [line('2027-01-02T09:00:00.000Z', 'Slide changed: Slide 2'), 'tlu81ma1c'],
    [line('2027-01-02T09:00:00.000Z', 'Café, 漢字 🙂', 'home'), 'tpg9s7015'], [line('', '', 'home'), 'txl463u6'], [line('', ''), 't3hmrp2'], [line('a', 'b', 5), 't2tix775'], [line('a', 'b', '5'), 't2tix775'], [line('a', 'x'.repeat(160), 'home'), 't1tpozcb4n'],
  ];
  for (const [t, id] of MARKS) { const was = oldTrail.known({ ...t }); assert.equal(T.known(t).id, id, J(t)); assert.equal(was.id, id); }
});
test('the very line that is handed in is given back, with its mark written into it and nothing else changed', () => {
  const t = line('2027-01-02T09:00:00.000Z', 'A change', 'home', { who: 'a@example.com', id: 'old', more: 1 }), got = T.known(t);
  assert.equal(got, t); assert.deepEqual(Object.keys(t), ['at', 'what', 'page', 'who', 'id', 'more']); assert.equal(t.who, 'a@example.com'); assert.match(t.id, /^t[0-9a-z]+$/); assert.notEqual(t.id, 'old');
});
test('a line counts where what and when are text; the rest of it may be anything', () => {
  const odd = [null, undefined, 0, 5, '', 'text', true, [], {}, { what: 'x' }, { at: 'x' }, { at: 1, what: 'x' }, { at: 'x', what: null }, [{ at: 'x', what: 'y' }]], good = [line('', ''), line('x', 'y', null), line('x', 'z', {}, { who: 5 })];
  for (const f of ['kept', 'clean'] as const) assert.equal(T[f]([...odd, ...good.map((t) => ({ ...t })), ...odd]).length, 3, f);
});
test('as the app opens: the lines that count as they lie, one that stands twice twice, the first 200 of those that count', () => {
  const t = line('2027-01-01', 'early'), u = line('2027-01-02', 'late'), list = [t, null, u, { ...t }], got = T.kept(list);
  assert.deepEqual(got.map((x) => x.what), ['early', 'late', 'early']); assert.equal(got[0], t); assert.equal(got[0]!.id, got[2]!.id); assert.equal(list.length, 4, 'the list handed in is left alone');
  const many = Array.from({ length: 500 }, (_, i) => (i % 2 ? line(String(i), 'x') : { at: 5 })); assert.equal(T.kept(many).length, 200); assert.equal(T.kept(many)[199]!.at, '399'); assert.deepEqual(T.kept([]), []);
});
test('two tabs: each line once, the newest first, those of one moment as they came, 200 at most; what is no list is an empty one', () => {
  for (const v of [null, undefined, '', 'text', 5, {}, { length: 2 }, true]) { assert.deepEqual(T.clean(v), []); assert.deepEqual(oldTrail.clean(v), []); }
  const got = T.clean([line('1', 'a'), line('3', 'b'), line('2', 'c'), line('3', 'd'), line('3', 'b', ''), line('3', 'b', 'home')]); assert.deepEqual(got.map((t) => t.what + (t.page || '')), ['b', 'd', 'bhome', 'c', 'a']);
  const many = T.clean(Array.from({ length: 260 }, (_, i) => line(String(1000 + i), 'x'))); assert.equal(many.length, 200); assert.equal(many[0]!.at, '1259'); assert.equal(many[199]!.at, '1060');
});
test('cleared by hand: every line with its mark goes, the others stay as they are, in a new list', () => {
  const list = T.kept([line('1', 'a'), line('2', 'b'), line('1', 'a'), line('3', 'c')]), left = T.without(list, list[2]!); assert.deepEqual(left.map((t) => t.what), ['b', 'c']); assert.equal(left[0], list[1]); assert.equal(list.length, 4);
  assert.equal(T.without(list, { id: 'none' } as Raw).length, 4); assert.deepEqual(T.without([], list[0]!), []);
});
test('how many are kept is what it is handed', () => { const few = trailLines(2), list = [line('1', 'a'), line('2', 'b'), line('3', 'c')]; assert.equal(few.kept(list).length, 2); assert.deepEqual(few.clean(list).map((t) => t.at), ['3', '2']); });
test('old beside new, 3,000 lists', () => {
  const d = dice(9), ats: Raw[] = ['2027-01-02T09:00:00.000Z', '2027-01-02T09:00:59.999Z', '2026-12-31T23:59:00.000Z', '', 'x', 5, null, undefined], whats: Raw[] = ['Slide changed: Slide 2', 'a', 'b', '', 'é ✓', '漢字', '🙂', 'x'.repeat(300), 'a|b', 7, null], pages: Raw[] = ['home', '', undefined, null, 0, 5, 'a|b', {}, 'slide-1', true];
  for (let i = 0; i < 3000; i++) {
    const list: Raw[] = Array.from({ length: d.often(0.02) ? 190 + d.upto(40) : d.upto(9) }, () => (d.often(0.1) ? d.one<Raw>([null, 5, 'x', [], {}, true]) : line(d.often(0.6) ? ats[d.upto(3)] : d.one(ats), d.often(0.7) ? whats[d.upto(7)] : d.one(whats), d.one(pages), d.often(0.5) ? { who: '', id: 'was' } : {})));
    const a = structuredClone(list), b = structuredClone(list); assert.equal(J(T.clean(a)), J(oldTrail.clean(b)), `list ${i}`); assert.equal(J(a), J(b), `what is written into list ${i}`);
  }
});
