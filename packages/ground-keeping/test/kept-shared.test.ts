// What everyone who signs in shares: the name of what was removed, the address asked, what a send says and how the store's answer is joined stand here written out. The store has the other half of the same rule (functions/api/store.js), and two builds send to one store side by side.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sharedStore, type SharedAct, type TrailLine, type Unsent } from '../src/index.ts';
import { Page } from './handed.ts';

const made = (small: Record<string, string> = {}, most = 200) => { const page = new Page(); for (const [k, t] of Object.entries(small)) page.stores.small.set(k, t);
  return { page, kept: () => Object.fromEntries(page.stores.small), set: sharedStore({ small: page.small, most, known: (t) => ({ ...t, id: `of ${t.what}` }), tidy: (l) => (Array.isArray(l) ? l : []).filter((a) => a && typeof a === 'object').map((a) => ({ ...a })) }) }; };
const GONE = 'portal.actions-gone', act = (id: string, text: string, ch?: string): SharedAct => ({ id, kind: 'action', text, who: 'Ann', due: '2027-01-09', done: false, ...(ch ? { ch } : {}) });
const none = (): Unsent => ({ a: {}, g: {}, t: [] }), T = (n: number): string => `2027-01-01T00:00:${String(n).padStart(2, '0')}.000Z`, line = (at: string, what: string, page?: string): TrailLine => ({ at, what, ...(page ? { page } : {}) });

test('what of an action counts as a change: its kind, its words, who, by when and whether it is done', () => {
  const { set } = made(); assert.deepEqual(set.marks([act('a1b2', 'Call')]), { a1b2: '["action","Call","Ann","2027-01-09",false]' }); assert.deepEqual(set.marks([{ ...act('a1b2', 'Call', T(1)) }]), { a1b2: '["action","Call","Ann","2027-01-09",false]' }, 'the time of a change is none itself');
});
test('a changed or new action gets the time of its change and waits to be sent; an unchanged one gets none', () => {
  const now = made(), acts = [act('a1b2', 'Call'), act('c3d4', 'Write'), act('e5f6', 'New')], was = now.set.marks([act('a1b2', 'Call'), act('c3d4', 'Wrote')]), wait = none(); now.set.stamp(acts, was, wait, T(5));
  assert.deepEqual(acts.map((a) => a.ch), [undefined, T(5), T(5)]); assert.deepEqual(wait, { a: { c3d4: 1, e5f6: 1 }, g: {}, t: [] }); assert.deepEqual(now.kept(), {}, 'nothing was removed, so nothing is kept of it');
});
test('a removed action is remembered under portal.actions-gone with its time, and waits as removed and no more as changed', () => {
  const now = made({ [GONE]: `{"old1":"${T(1)}"}` }), wait: Unsent = { a: { a1b2: 1 }, g: {}, t: [] }; now.set.stamp([], now.set.marks([act('a1b2', 'Call')]), wait, T(5));
  assert.deepEqual(now.kept(), { [GONE]: `{"a1b2":"${T(5)}","old1":"${T(1)}"}` }, 'the newest first'); assert.deepEqual(wait, { a: {}, g: { a1b2: 1 }, t: [] });
});
test('of what was removed the 600 newest are remembered', () => {
  const now = made(), g: Record<string, string> = {}; for (let i = 0; i < 640; i++) g[`id${i}`] = new Date(Date.UTC(2027, 0, 1) + ((i * 7919) % 640) * 1000).toISOString(); now.set.keepGone(g);
  const left = Object.values(JSON.parse(now.kept()[GONE]!)) as string[]; assert.equal(left.length, 600); assert.equal(left[0], new Date(Date.UTC(2027, 0, 1) + 639e3).toISOString()); assert.equal(left[599], new Date(Date.UTC(2027, 0, 1) + 40e3).toISOString(), 'the forty oldest are forgotten');
});
test('the store\'s own list of what was removed is taken whole; what is none is passed over', () => {
  const now = made(); now.set.takeGone({ a1b2: T(1) }); assert.deepEqual(now.kept(), { [GONE]: `{"a1b2":"${T(1)}"}` }); for (const no of [null, undefined, 'x', 5]) now.set.takeGone(no); assert.deepEqual(now.kept(), { [GONE]: `{"a1b2":"${T(1)}"}` });
});
test('a store that is full or refused stops nothing', () => {
  for (const mode of ['full', 'refused'] as const) { const now = made(); now.page.mode = mode; const wait = none(); now.set.stamp([], { a1b2: 'x' }, wait, T(5)); assert.deepEqual(wait.g, { a1b2: 1 }); now.set.takeGone({ a: 'b' }); now.set.keepGone({ a: 'b' }); assert.equal(now.page.stores.small.size, 0); assert.deepEqual(JSON.parse(String(now.set.send(false, false, '', none(), [], []).how.body)).gone, {}); }
  for (const t of ['{x', '[]', 'null', '5']) assert.deepEqual(JSON.parse(String(made({ [GONE]: t }).set.send(false, false, '', none(), [], []).how.body)).gone, {}, t);
});

test('a send: everything the first time and with the one key, only what changed once the store answers from its objects', () => {
  const now = made({ [GONE]: `{"g1":"${T(1)}","g2":"${T(2)}"}` }), acts = [act('a1b2', 'Call', T(3)), act('c3d4', 'Write')], trail = [line(T(3), 'Saved', 'home'), line(T(2), 'Made')], out: Unsent = { a: { a1b2: 1 }, g: { g2: 1, lost: 1 }, t: [trail[0]!] };
  const HOW = { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' } }, all = JSON.stringify({ actions: acts, gone: { g1: T(1), g2: T(2) }, trail });
  for (const [objects, at] of [[false, ''], [true, ''], [false, 's7']] as [boolean, string][]) assert.deepEqual(now.set.send(false, objects, at, out, acts, trail), { url: '/api/store', how: { ...HOW, body: all } });
  assert.deepEqual(now.set.send(false, true, 's7', out, acts, trail), { url: '/api/store', how: { ...HOW, body: JSON.stringify({ actions: [acts[0]], gone: { g2: T(2) }, trail: [trail[0]], since: 's7' }) } });
});
test('a read: nothing changed here, or a viewer, who sends nothing at all', () => {
  const { set } = made(), read = { credentials: 'same-origin' }, out: Unsent = { a: { a1b2: 1 }, g: {}, t: [] };
  assert.deepEqual(set.send(false, true, 's 7/é', none(), [], []), { url: '/api/store?since=s%207%2F%C3%A9', how: read }); assert.deepEqual(set.send(true, true, 's7', out, [], []), { url: '/api/store?since=s7', how: read }); assert.deepEqual(set.send(true, false, 's7', out, [], []), { url: '/api/store', how: read }); assert.deepEqual(set.send(true, true, '', out, [], []), { url: '/api/store', how: read });
  for (const o of [{ a: { x: 1 } }, { g: { x: 1 } }, { t: [line(T(1), 'x')] }]) assert.equal(set.send(false, true, 's7', { ...none(), ...o }, [], []).how.method, 'POST');
});
test('a send that failed waits again, its lines before those that came meanwhile', () => {
  const { set } = made(), wait: Unsent = { a: { new1: 1 }, g: {}, t: [line(T(9), 'Later')] }; set.takeBack({ a: { a1b2: 1 }, g: { g1: 1 }, t: [line(T(1), 'Before')] }, wait); assert.deepEqual(wait, { a: { new1: 1, a1b2: 1 }, g: { g1: 1 }, t: [line(T(1), 'Before'), line(T(9), 'Later')] });
});

test('joined: the later change of an action stays, one not sent yet stays where it is later, what was removed goes', () => {
  const now = made({ [GONE]: `{"g1":"${T(1)}"}` }), mine = [act('a1b2', 'mine', T(5)), act('c3d4', 'mine', T(5)), act('e5f6', 'mine', T(1)), act('g7h8', 'mine', T(5)), act('i9j0', 'mine', T(1))];
  const got = now.set.join({ actions: [act('a1b2', 'theirs', T(3)), act('c3d4', 'theirs', T(3)), act('e5f6', 'theirs', T(3))], gone: { g7h8: T(3), i9j0: T(3) }, trail: [line(T(8), 'Theirs')] }, mine, { a: { a1b2: 1, e5f6: 1, g7h8: 1, i9j0: 1 }, g: {}, t: [] }, [line(T(2), 'Mine')]);
  assert.deepEqual(got.acts.map((a) => [a.id, a.text]), [['a1b2', 'mine'], ['c3d4', 'theirs'], ['e5f6', 'theirs'], ['g7h8', 'mine']]); assert.deepEqual(got.gone, { g1: T(1), g7h8: T(3), i9j0: T(3) }); assert.deepEqual(got.trail, [line(T(8), 'Theirs'), line(T(2), 'Mine')]); assert.deepEqual(now.page.log.filter((l) => l.includes(' set ')), [], 'who asks keeps what was removed, once the list stands');
});
test('joined where a time is the same or missing: the store\'s form is taken, and what it removed goes', () => {
  const { set } = made(), wait: Unsent = { a: { a1b2: 1, c3d4: 1, e5f6: 1 }, g: {}, t: [] }, mine = (): SharedAct[] => [act('a1b2', 'mine', T(3)), act('c3d4', 'mine'), act('e5f6', 'mine', T(3))];
  assert.deepEqual(set.join({ actions: [act('a1b2', 'theirs', T(3)), act('c3d4', 'theirs', T(1)), act('e5f6', 'theirs')] }, mine(), wait, []).acts.map((a) => a.text), ['theirs', 'theirs', 'mine']);
  assert.deepEqual(set.join({ gone: { a1b2: T(3), c3d4: T(1), e5f6: null } }, mine(), wait, []), { acts: [act('e5f6', 'mine', T(3))], gone: { a1b2: T(3), c3d4: T(1), e5f6: '' }, trail: [] });
});
test('joined: an action not here stands first; an answer that says nothing changes nothing', () => {
  const { set } = made(); assert.deepEqual(set.join({ actions: [act('n1', 'new'), act('n2', 'newer')] }, [act('a1b2', 'mine')], none(), []).acts.map((a) => a.id), ['n2', 'n1', 'a1b2']); assert.deepEqual(set.join({ gone: 'x', trail: 'x' }, [act('a1b2', 'mine')], none(), [line(T(1), 'x')]), { acts: [act('a1b2', 'mine')], gone: {}, trail: [line(T(1), 'x')] });
});
// An old fault, carried as it was: the places are counted before a new action is put in front, so a changed one that comes after it in the same answer is written over the new one. Who mends it changes this test.
test('an old fault stands: a new action and a changed one in the same answer, and the new one is not seen', () => {
  const got = made().set.join({ actions: [act('new1', 'new'), act('a1b2', 'changed')] }, [act('a1b2', 'before')], none(), []); assert.deepEqual(got.acts.map((a) => [a.id, a.text]), [['a1b2', 'changed'], ['a1b2', 'before']]);
});

test('the trail: each line once, by when, what and where, the newest first, and no more than are kept', () => {
  const l = [line(T(1), 'Old', 'home'), line(T(3), 'New'), null, { at: 5, what: 'x' }, { what: 'x' }, 'x', line(T(1), 'Old', 'home'), line(T(1), 'Old', 'other'), line(T(2), 'Mid'), line(T(1), 'Older')], all = [{ at: T(3), what: 'New', id: 'of New' }, { at: T(2), what: 'Mid', id: 'of Mid' }, { at: T(1), what: 'Old', page: 'home', id: 'of Old' }, { at: T(1), what: 'Old', page: 'other', id: 'of Old' }, { at: T(1), what: 'Older', id: 'of Older' }];
  assert.deepEqual(made().set.tidyTrail(l), all, 'of the same time in the order they came'); assert.deepEqual(made({}, 3).set.tidyTrail(l), all.slice(0, 3)); assert.deepEqual(made().set.tidyTrail([]), []); assert.equal(made().set.tidyTrail([line(T(1), 'a|b', 'c'), line(T(1), 'a', 'b|c'), line(T(1), 'x'), line(T(1), 'x', '')]).length, 2, 'the three are told apart by a stroke alone, as ever'); assert.equal(made().set.tidyTrail([line(T(1), 'Saved', 'home'), line(T(2), 'Saved', 'home')]).length, 2, 'the same done twice is two lines');
});
test('the older ones: asked by the oldest here, its time with its id, and only those not here are added, at the end', () => {
  const { set } = made(), acts = [act('b', 'x', T(3)), act('a', 'x', T(3)), act('c', 'x', T(4)), act('d', 'x')]; assert.equal(set.olderAt(acts), '/api/store?before=2027-01-01T00%3A00%3A03.000Z%7Ca'); assert.equal(set.olderAt([act('d', 'x')]), '/api/store'); assert.equal(set.olderAt([]), '/api/store');
  set.older([act('a', 'again'), act('e', 'older')], acts); assert.deepEqual(acts.map((a) => [a.id, a.text]), [['b', 'x'], ['a', 'x'], ['c', 'x'], ['d', 'x'], ['e', 'older']]); set.older(null, acts); assert.equal(acts.length, 5);
});
test('a refused save in one of three sentences; an address with no store says nothing', () => {
  const { set } = made(), OUT = 'Your sign-in has run out: sign in again to share your changes.', ONLY = 'Only an editor changes what everyone sees: your change is kept in this browser only.', ELSE = 'The shared store did not keep your change: it is kept in this browser only.';
  assert.deepEqual([401, 403, 503, 413, 404, 500].map((n) => set.refusal(n, false)), [OUT, ONLY, ELSE, ELSE, '', '']); assert.deepEqual([401, 403, 503, 413, 404, 500].map((n) => set.refusal(n, true)), [OUT, ONLY, ELSE, ELSE, ELSE, ELSE]);
});
