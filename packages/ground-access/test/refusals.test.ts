// Who is a viewer, and when: each refusal written out by itself. A rule made looser by one case turns its test red. No answer here changes without the owner.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { whoReads as W } from '../src/index.ts';

const LEAD = 'a'.repeat(64), READER = 'b'.repeat(64), NOBODY = 'c'.repeat(64), LISTS = { on: true, editors: [LEAD], viewers: [READER], others: 'viewer' };

test('1. by groups, a viewer until the store has answered, whatever else the block says', () => {
  for (const ro of [{ by: 'groups' }, { by: 'groups', others: 'editor' }, { by: 'groups', on: true, others: 'editor', editors: [LEAD] }]) { assert.equal(W.byGroups(ro), true); assert.equal(W.until(ro), 'viewer'); }
});
test('2. by the lists, a viewer until the sign-in is known where everybody else is one', () => {
  assert.equal(W.until({ others: 'viewer' }), 'viewer'); assert.equal(W.until(LISTS), 'viewer');
});
test('   ... and an editor in every other case, as it always was', () => {
  for (const others of ['editor', undefined, null, '', 'Viewer', ' viewer', 'viewers', 0, true, ['viewer']]) assert.equal(W.until({ others }), 'editor');
  for (const by of [undefined, null, '', 'lists', 'Groups', 'group', ['groups'], true]) { assert.equal(W.byGroups({ by }), false); assert.equal(W.until({ by }), 'editor'); }
});
test('3. a role of another word is not taken from the store', () => {
  for (const role of ['admin', 'owner', 'Editor', 'EDITOR', ' editor', 'editors', 'editor ', '', null, undefined, 1, true, ['editor'], { editor: 1 }]) assert.deepEqual(W.storeSaid({ ok: true, you: 'a@example.com', role }), { you: 'a@example.com', role: '' });
  for (const role of ['editor', 'viewer'] as const) assert.deepEqual(W.storeSaid({ ok: true, you: 'a@example.com', role }), { you: 'a@example.com', role });
});
test('4. a role is not taken from an answer that is not ok', () => {
  for (const ok of [false, undefined, null, 0, '']) assert.equal(W.storeSaid({ ok, you: 'a@example.com', role: 'editor' }).role, '');
  for (const none of [null, undefined, false, 0, '', [], {}, 'editor', 7]) assert.deepEqual(W.storeSaid(none), { you: '', role: '' });
});
test('5. an address is not taken from an answer that is not ok', () => {
  for (const ok of [false, undefined, null, 0, '']) assert.equal(W.storeSaid({ ok, you: 'a@example.com', role: 'viewer' }).you, '');
});
test('6. what the store gives for an address and is no text is no address, and the role stands by itself', () => {
  for (const you of [undefined, null, 0, 7, true, ['a@example.com'], { toString: () => 'a@example.com' }]) assert.deepEqual(W.storeSaid({ ok: true, you, role: 'viewer' }), { you: '', role: 'viewer' });
});
test('7. what the sign-in gives for an address and is no text is no address', () => {
  for (const email of [undefined, null, 0, 7, true, ['a@example.com'], { toString: () => 'a@example.com' }]) assert.equal(W.signInSaid({ email }), '');
  for (const none of [null, undefined, false, 0, '', [], {}, 'a@example.com']) assert.equal(W.signInSaid(none), '');
});
test('8. an address on the list of viewers is a viewer, also where everybody else is an editor', () => {
  assert.equal(W.byLists(LISTS, READER, 'viewer'), 'viewer'); assert.equal(W.byLists(LISTS, READER, 'editor'), 'viewer'); assert.equal(W.byLists({ viewers: [READER] }, READER, 'editor'), 'viewer');
});
test('9. on neither list the role stays what it was: nobody becomes an editor by signing in', () => {
  for (const ro of [LISTS, {}, { editors: [], viewers: [] }, { editors: [LEAD.toUpperCase()] }, { editors: [` ${LEAD}`] }, { editors: [LEAD + LEAD] }, { editors: null, viewers: 0 }]) { assert.equal(W.byLists(ro, NOBODY, 'viewer'), 'viewer'); assert.equal(W.byLists(ro, NOBODY, 'editor'), 'editor'); }
  assert.equal(W.byLists({ editors: [LEAD.toUpperCase()] }, LEAD, 'viewer'), 'viewer'); assert.equal(W.byLists({ editors: [LEAD.slice(1)] }, LEAD, 'viewer'), 'viewer');
});
test('   ... an editor only by the list of editors, which goes first where an address is on both', () => {
  assert.equal(W.byLists(LISTS, LEAD, 'viewer'), 'editor'); assert.equal(W.byLists({ editors: [READER, LEAD], viewers: [LEAD] }, LEAD, 'viewer'), 'editor');
});
test('   ... and a list that is no list stops, so the page keeps the role it had', () => {
  for (const ro of [{ editors: {} }, { editors: 7 }, { viewers: true }]) assert.throws(() => W.byLists(ro, LEAD, 'viewer'), TypeError);
});
test('10. another person than the last one here: what was kept offline is cleared', () => {
  assert.equal(W.another(LEAD, READER), true); assert.equal(W.another('x', LEAD), true);
});
test('11. the same person, or nobody before: nothing is cleared', () => {
  assert.equal(W.another(LEAD, LEAD), false); assert.equal(W.another('', LEAD), false);
});
test('12. of the offline copies only those of the app are cleared', () => {
  for (const name of ['portal-', 'portal-v1', 'portal-abc-def']) assert.equal(W.offline(name), true);
  for (const name of ['', 'portal', 'portal.v1', 'Portal-v1', ' portal-v1', 'my-portal-v1', 'other']) assert.equal(W.offline(name), false);
});
