// The page's own lines round this part: who is asked, when, what is waited for and what is written down. They stay in old-studio/templates/shell/shared.js until step 145; what a change of them or of
// this part would let through is held here, beside the lines as they stood before the part was cut out.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NOW, OLD, mark, tell, type Story } from './the-page-half.ts';
import { LEAD, READER, SOMEONE, made, swept } from './stories.ts';

const LISTS = { on: true, editors: [mark(LEAD)], viewers: [mark(READER)], others: 'viewer' }, GROUPS = { on: true, by: 'groups' };
const SWEPT = 9264;      // how many of them there are
const block = (o: object): string => JSON.stringify(o), says = (o: unknown, status?: number): Story['answer'] => ({ status: status || 200, body: typeof o === 'string' ? o : JSON.stringify(o) });
const lists = (email: unknown, more: object = {}, rest: Partial<Story> = {}): Story => ({ block: block({ ...LISTS, ...more }), answer: says({ email }), ...rest });
const groups = (answer: object, rest: Partial<Story> = {}): Story => ({ block: block(GROUPS), answer: says({ ok: true, by: 'groups', ...answer }), ...rest });
const end = (role: string, name: string, attribute = role === 'viewer', on = true): string => `stands: {"role":"${role}","name":"${name}","known":${!!name},"on":${on}} viewer ${role === 'viewer'} attribute ${attribute}`;

// each case: its name, its story, and how the page stands at its end
const CASES: [string, Story, string][] = [
  ['roles off: everybody an editor', { block: block({ on: false, editors: [], viewers: [], others: 'editor' }) }, end('editor', '', false, false)],
  ['no block, or one that cannot be read', { block: null }, end('editor', '', false, false)],
  ['lists: an editor', lists(LEAD), end('editor', LEAD)],
  ['lists: a viewer', lists(READER), end('viewer', READER)],
  ['lists: a viewer where everybody else is an editor', lists(READER, { others: 'editor' }), end('viewer', READER)],
  ['lists: on neither, others a viewer', lists(SOMEONE), end('viewer', SOMEONE)],
  ['lists: on neither, others an editor', lists(SOMEONE, { others: 'editor' }), end('editor', SOMEONE)],
  ['lists: on neither, others not said', lists(SOMEONE, { others: undefined }), end('editor', SOMEONE)],
  ['lists: capitals and blanks', lists('  LEAD@Example.com '), end('editor', LEAD)],
  ['lists: the sign-in answers nothing', lists('', {}, { answer: says('', 404) }), end('viewer', '')],
  ['lists: no address', lists(undefined), end('viewer', '')],
  ['lists: not JSON', lists('', {}, { answer: says('<html>') }), end('viewer', '')],
  ['lists: a fault of the network', lists('', {}, { answer: 'fault' }), end('viewer', '')],
  ['lists: never an answer', lists('', {}, { answer: 'never' }), end('viewer', '')],
  ['lists: an editor after the wait: the role comes, what is shown does not follow (as it always was)', lists(LEAD, {}, { after: 1300 }), end('editor', LEAD, true)],
  ['lists: a viewer after the wait, the same', lists(READER, { others: 'editor' }, { after: 1300 }), end('viewer', READER, false)],
  ['groups: an editor', groups({ you: LEAD, role: 'editor' }), end('editor', LEAD)],
  ['groups: a viewer', groups({ you: READER, role: 'viewer' }), end('viewer', READER)],
  ['groups: a role of another word', groups({ you: LEAD, role: 'admin' }), end('viewer', LEAD)],
  ['groups: not ok', groups({ ok: false, you: LEAD, role: 'editor' }), end('viewer', '')],
  ['groups: refused, 401', groups({}, { answer: says({ ok: true, you: LEAD, role: 'editor' }, 401) }), end('viewer', '')],
  ['groups: no store, 404', groups({}, { answer: says('', 404) }), end('viewer', '')],
  ['groups: a role and nobody named', groups({ role: 'editor' }), end('editor', '')],
  ['groups: an editor after the wait, shown when it comes', groups({ you: LEAD, role: 'editor' }, { after: 1300 }), end('editor', LEAD)],
  ['groups: never an answer', groups({}, { answer: 'never' }), end('viewer', '')],
  ['groups: a fault of the network', groups({}, { answer: 'fault' }), end('viewer', '')],
];
for (const [name, story, stands] of CASES) test(`${name}`, async () => { const now = await tell(NOW, story); assert.equal(now.end, stands); assert.deepEqual(now, await tell(OLD, story)); });

test('until an answer comes the page stands as the block says: by groups a viewer, by the lists what everybody else is', async () => {
  for (const [b, role] of [[GROUPS, 'viewer'], [LISTS, 'viewer'], [{ ...LISTS, others: 'editor' }, 'editor']] as const) { const s = await tell(NOW, { block: block(b), answer: 'never' }); assert.equal(s.log.find((l) => l.includes('stands:')), `0.0 ${end(role, '')}`); }
});
test('the addresses asked, and how: each once, one of the two', async () => {
  const asked = async (s: Story): Promise<string[]> => (await tell(NOW, s)).log.filter((l) => l.includes(' fetch '));
  assert.deepEqual(await asked(lists(LEAD)), ['0.0 fetch /cdn-cgi/access/get-identity {"credentials":"same-origin"}']); assert.deepEqual(await asked(groups({ you: LEAD })), ['0.0 fetch /api/store?who=1 {"credentials":"same-origin"}']);
});
test('the block, the attribute, the wait and the small store keep their names', async () => {
  const { log } = await tell(NOW, lists(LEAD, {}, { kept: mark(READER), copies: ['portal-v1', 'other', 'portal-v2'] })), has = (what: string): void => assert.ok(log.some((l) => l.endsWith(what)), what);
  for (const what of [' block ro-data', ' wait 1200', ' attribute data-viewer true', ' attribute data-viewer false', ' small store: portal.signed read', ` small store: portal.signed = ${mark(LEAD)}`, ' copies: portal-v1 cleared', ' copies: portal-v2 cleared']) has(what);
  assert.equal(log.filter((l) => l.endsWith(' cleared')).length, 2); assert.ok(!log.some((l) => l.includes('small store') && l.includes('@')), 'never the address, only its mark');
});
test('nobody is asked in a snapshot, in the one file, in a downloaded file, at an address that is not https, nor by a browser that lacks something; nothing is asked beyond the one that says no', async () => {
  const all = ['SNAP', 'HOSTED', 'FILE', 'location.protocol', 'window.fetch', 'window.crypto', 'crypto.subtle', 'window.TextEncoder'];
  const stop: [Partial<Story>, number][] = [[{ snap: true }, 1], [{ hosted: true }, 2], [{ file: true }, 3], [{ protocol: 'http:' }, 4], [{ protocol: 'file:' }, 4], [{ lacks: 'fetch' }, 5], [{ lacks: 'crypto' }, 6], [{ lacks: 'subtle' }, 7], [{ lacks: 'TextEncoder' }, 8]];
  for (const [no, n] of stop) { const { log, end: e } = await tell(NOW, lists(READER, {}, no)); assert.deepEqual(log.map((l) => l.replace(/^\S+ /, '')).filter((l) => all.includes(l)), all.slice(0, n)); assert.ok(!log.some((l) => l.includes(' fetch '))); assert.equal(e, end('editor', '', false)); }
});
test('a small store that refuses stops nothing', async () => {
  for (const small of ['no name', 'no read', 'full'] as const) assert.equal((await tell(NOW, lists(LEAD, {}, { small, kept: mark(READER), copies: ['portal-v1'] }))).end, end('editor', LEAD));
});
test('the page\'s lines tell the same story as before, each asking at its turn: 3,000 made-up stories', async () => {
  for (let i = 0; i < 3000; i++) { const s = made(i); assert.deepEqual(await tell(NOW, s), await tell(OLD, s), `story ${i}: ${JSON.stringify(s)}`); }
});
// every odd value at every place an answer or the block has: two at a time, by the groups and by the lists
test('odd answers, two at a time: the same role as before, and never a freer one than the answer gives', async () => {
  const all = swept(); assert.equal(all.length, SWEPT);
  for (const { s, groups: byGroup, body, ro } of all) {
    const now = await tell(NOW, s), role = /"role":"(\w+)"/.exec(now.end)![1]; assert.deepEqual(now, await tell(OLD, s), JSON.stringify(s));
    if (byGroup) assert.equal(role, body.ok && body.role === 'editor' ? 'editor' : 'viewer', JSON.stringify(s));      // an editor by the store's own word alone
    else if (role === 'editor') assert.ok(ro.others !== 'viewer' || (Array.isArray(ro.editors) && typeof body.email === 'string' && ro.editors.includes(mark(body.email.trim().toLowerCase()))), JSON.stringify(s));      // where everybody else is a viewer, an editor by the list of editors alone
  }
});
