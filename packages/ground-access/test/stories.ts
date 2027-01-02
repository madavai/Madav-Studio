// Made-up stories of who asks: the same number gives the same story, every time.
import { mark, type Story } from './the-page-half.ts';

export const LEAD = 'lead@example.com', READER = 'reader@example.com', SOMEONE = 'someone@example.com';
export function dice(seed: number): (n: number) => number { let a = seed | 0; return (n) => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) % n; }; }

const ODD: unknown[] = [null, 0, 1, true, '', 'x', [], {}, [[]], -1, 1e21, 'viewer', 'editor', 'VIEWER', ' viewer', 'viewers', 'groups', { length: 1 }, [null], 'constructor', '__proto__'];
export function made(seed: number): Story {
  const d = dice(seed), of = <T>(list: T[]): T => list[d(list.length)]!, odd = (): unknown => of(ODD), lists = [[], [mark(LEAD)], [mark(READER)], [mark(LEAD), mark(READER)], [mark(LEAD).toUpperCase()], [LEAD]];
  const block: Record<string, unknown> = { on: d(12) ? true : odd() };
  if (d(2)) block.by = d(6) ? 'groups' : odd();
  if (d(4)) block.others = d(6) ? of(['viewer', 'editor']) : odd();
  if (d(5)) block.editors = d(8) ? of(lists) : odd();
  if (d(5)) block.viewers = d(8) ? of(lists) : odd();
  const s: Story = { block: d(25) ? JSON.stringify(block) : of<string | null>([null, '', '{', 'null', '[]', '"on"', '1', 'true']) };
  if (!d(25)) s.snap = true; if (!d(25)) s.hosted = true; if (!d(25)) s.file = true; if (!d(25)) s.protocol = of(['http:', 'file:', 'blob:', 'HTTPS:']);
  if (!d(12)) s.lacks = of<Story['lacks']>(['fetch', 'crypto', 'subtle', 'TextEncoder', 'caches']);
  const who = of<unknown>([LEAD, READER, SOMEONE, `  ${LEAD.toUpperCase()} `, 'Reader@Example.com', '', ' ', undefined, odd()]), body: Record<string, unknown> = { ok: d(8) ? true : odd() };
  if (who !== undefined) { body.you = who; body.email = who; }
  if (d(6)) body.role = d(4) ? of(['editor', 'viewer']) : odd();
  const k = d(20);
  s.answer = k === 0 ? 'fault' : k === 1 ? 'never' : { status: d(6) ? 200 : of([204, 302, 401, 403, 404, 500, 503]), body: d(15) ? JSON.stringify(body) : of(['', '{', 'null', '[]', '""', '"text"', '0', '<html>']) };
  s.after = of([0, 5, 400, 1195, 1199, 1200, 1201, 1300, 5000]);
  if (!d(12)) s.digest = of<Story['digest']>(['fault', 'never']); s.digestAfter = of([0, 1, 1, 1, 900]);
  s.kept = of<string | null>([null, '', mark(LEAD), mark(READER), 'x']); if (!d(5)) s.small = of<Story['small']>(['no name', 'no read', 'full']);
  s.copies = d(12) ? ['portal-v1', 'portal-', 'Portal-v1', 'other', 'my-portal-v1', 'portal', ''].filter(() => d(3)) : 'fault';
  return s;
}

// Every odd value at each place, two places at a time: nothing at all, nothing, figures, lists, objects, another word, large letters, blanks, and the names every object has by birth.
type Loose = any;
export const SWEEP: unknown[] = [undefined, null, true, false, 0, 1, -1, 7.5, 1e21, '', ' ', '0', 'x', 'true', 'null', 'admin', 'owner', 'editor', 'viewer', 'editors', 'viewers', 'EDITOR', 'Editor', 'VIEWER', ' editor', 'editor ', 'viewer\n', 'groups', 'constructor', '__proto__', 'prototype', 'toString', 'hasOwnProperty',
  LEAD, READER, SOMEONE, `  ${LEAD.toUpperCase()} `, 'lead@example.com,reader@example.com', [], ['editor'], [LEAD], [null], {}, { role: 'editor' }, { constructor: 1 }, JSON.parse('{"__proto__":"editor"}'), { length: 1, 0: 'editor' }, { toString: 1 }];
export function swept(): { s: Story; groups: boolean; body: Loose; ro: Loose }[] {
  const out: { s: Story; groups: boolean; body: Loose; ro: Loose }[] = [], lists = { on: true, editors: [mark(LEAD)], viewers: [mark(READER)], others: 'viewer' };
  const add = (groups: boolean, ro: object, body: object): void => { out.push({ s: { block: JSON.stringify(ro), answer: { body: JSON.stringify(body) }, kept: mark(SOMEONE), copies: ['portal-v1', 'other'] }, groups, ro: JSON.parse(JSON.stringify(ro)), body: JSON.parse(JSON.stringify(body)) }); };
  for (const a of SWEEP) for (const b of SWEEP) {
    add(true, { on: true, by: 'groups' }, { ok: true, role: a, you: b }); add(true, { on: true, by: 'groups', others: b, editors: [mark(LEAD)] }, { ok: a, role: 'editor', you: LEAD });
    add(false, { ...lists, others: a }, { email: b }); add(false, { ...lists, by: a === 'groups' ? 'lists' : a, editors: b }, { email: LEAD });
  }
  for (const a of SWEEP) { add(false, { ...lists, viewers: a }, { email: READER }); }
  return out;
}
