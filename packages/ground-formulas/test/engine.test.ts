// The one formula engine answers as the old Studio's own lines did: `old/engine.json`, a question a line with the old answer (what a question is: `asked-engine.ts`). They were chosen by breaking the
// engine one place at a time and keeping a question that sees it. What is asked of the outside, the clock and the rules that come later, is held by hand below.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { formulaEngine, laterFunctions, type EngineAsk } from '../src/index.ts';
import { answer, PAGE, SHOWS, type Question } from './asked-engine.ts';
import { F, page, READERS, still } from './engine-stands-in.ts';

type Any = any;
const { lists, asked } = JSON.parse(fs.readFileSync(new URL('./old/engine.json', import.meta.url), 'utf8')) as { lists: Record<string, string[]>; asked: [Question, unknown][] };
F.reads(() => ({ ...READERS, ...SHOWS })); Object.assign(page, PAGE);

test('every kept question is answered as the old lines answered it', () => {
  assert.ok(asked.length > 1000, `${asked.length} questions`);
  for (const [q, was] of asked) assert.deepEqual(answer(F, still, q), was, JSON.stringify(q));
});

test('the engine knows the same functions and says the same mistakes', () => {
  assert.deepEqual({ all: [...F.all], names: [...F.names], after: [...F.after], errors: [...F.errors] }, lists);
});

// An engine by itself, with no page round it: what it asks of the outside is what is handed in here, and nothing else.
function alone(more: Partial<EngineAsk> = {}): Any {
  const as = (t: Any): Any => t, E: Any = formulaEngine({ at: { host: null, read: null }, units: () => undefined, late: () => undefined, rules: () => undefined, now: () => [2026, 11, 31, 9, 30, 15], time: () => 0, farOf: () => ({}), farSay: () => '', areaOf: () => null, FAR_AT: /(?!)/, NAME1: '[A-Za-z]+', sheetSay: as, farHome: as, farSpoken: as, ...more });
  E.reads(() => READERS); return E;
}
const says = (E: Any, ...forms: string[]): Any[] => E.tcalc({ rows: [forms.map((fm) => ({ t: '', fm, fa: 1 }))], days: 1 })[0].map((x: Any) => x.t);

test('the day and the hour of now are the six figures that are handed in, asked anew each time', () => {
  let now: [number, number, number, number, number, number] = [2026, 1, 28, 23, 59, 59], times = 0; const E = alone({ now: () => { times++; return now; } }), ask = (): Any[] => says(E, '=TODAY()', '=NOW()', '=TEXT(NOW(),"yyyy-mm-dd hh:mm:ss")', '=WEEKDAY(TODAY())', '=1+1');
  assert.equal(times, 0, 'no clock is read as the engine is made'); assert.deepEqual(ask(), ['28 Feb 2026', '28 Feb 2026 23:59', '2026-02-28 23:59:59', '7', '2']); assert.equal(times, 4, 'once for each formula that asks it');
  now = [2028, 1, 29, 0, 0, 0]; assert.deepEqual(ask(), ['29 Feb 2028', '29 Feb 2028', '2028-02-29 00:00:00', '3', '2']);
});

test('a long walk down a column stops when its time is up, and goes on from that row', () => {
  let t = 0, looks = 0; const E = alone({ time: () => { looks++; return t; } }), n = 5000, K = E.live({ n, m: 2, days: 1, at: (r: number, c: number) => (c ? (r ? '' : { t: '', fm: `=LARGE(A1:A${n},2)`, fa: 1 }) : String((r * 7) % n)) });
  let was: Any, turns = 0; const read = (): void => { was = K.at(0, 1); };
  t = 0; const slow = alone({ time: () => { looks++; return (t += 10); } }), S = slow.live({ n, m: 2, days: 1, at: (r: number, c: number) => (c ? (r ? '' : { t: '', fm: `=LARGE(A1:A${n},2)`, fa: 1 }) : String((r * 7) % n)) });
  while (!slow.paced(5, () => { was = S.at(0, 1); })) { turns++; assert.ok(turns < 50); } assert.equal(turns, 4, 'every 1,024 rows it looks at the time'); assert.equal(was.t, '4998');
  looks = 0; t = 0; read(); assert.equal(was.t, '4998'); assert.equal(looks, 0, 'nobody paces it: no clock is asked'); assert.equal(E.paced(5, read), true);
  assert.throws(() => E.paced(5, () => { throw new Error('a fault of its own'); }), /a fault of its own/);
});

test('a formula of a later function waits for the rules, is worked out once they are there, and is refused in words where they never come', async () => {
  const link = { web: () => '' }, waits = '=SUMSQ(3,4)'; let E: Any, told = 0; const cell = (): Any => E.tcalc({ rows: [[{ t: 'old', fm: waits, fa: 1 }]] })[0][0];
  E = alone({ late: () => ({ of: () => Promise.resolve(), again: () => { E.more(laterFunctions(link)); return Promise.resolve(); } }) });
  E.came(() => told++); assert.equal(E.born(), false); assert.equal(cell().aw, 'rules'); assert.equal(E.waited(), true); await E.ready(true); assert.equal(E.born(), true); assert.equal(told, 1); assert.equal(cell().t, '25');
  E.came(() => told++); await E.ready(); assert.equal(told, 1, 'whoever comes later is not told again');

  const said: string[] = []; let asks = 0; E = alone({ late: () => ({ of: () => Promise.resolve(), again: () => { asks++; return Promise.resolve(); } }) }); E.lost((w: string) => said.push(w));
  await E.ready(); assert.deepEqual(said, [], 'no cell asked one yet'); await assert.rejects(E.ready(true), /Some formulas could not be read/); cell(); await Promise.resolve(); assert.match(said.join(), /Open the app again/); await assert.rejects(E.ready(), /nothing is worked out with them/); assert.equal(said.length, 1); assert.equal(asks, 3);
  await alone().ready(true);      // with nobody to ask for them there is nothing to wait for
});

// Three things stand on the page: how words with a unit are read, who brings the later functions, a table's own rules.
test('what stands on the page is asked by its name where a rule needs it: with a fault where nobody hands it over, in silence where the page has not got it, as the old lines did', async () => {
  let hand: Any; const own = { own: 1, g: [['2 days'], ['3 days'], ['x']] }, total = { rows: [[{ t: 'Units' }], [{ t: '2' }], [{ t: '3' }], [{ t: '', fm: '=SUM(A2:A3)', fa: 1 }]], total: 1, head: 1 }, plain = { rows: [[{ t: '', fm: '=1+1', fa: 1 }]] };
  const none = (what: string): Any => { const E = alone({ [what]: undefined } as Any); E.more((H: Any) => { hand = H; return {}; }); return E; };
  none('units'); assert.throws(() => hand.fFig(own, '2 days'), /units is not a function/); assert.throws(() => none('rules').tcalc(plain), /rules is not a function/); assert.throws(() => alone({ late: undefined } as Any).ready(true), /late is not a function/);

  const E = alone(); E.more((H: Any) => { hand = H; return {}; }); assert.equal(hand.fFig(own, '2 days'), undefined, 'words are no figure without the page\'s rule of units'); assert.equal(E.tcalc(plain)[0][0].t, '2', 'the body is every row'); assert.equal(await alone().ready(), undefined);
  assert.throws(() => E.tres(total), /footOf/, 'a total\'s own word was never asked in silence');

  const asked: string[] = [], P = alone({ units: () => { asked.push('units'); return PAGE.ingest.units; }, rules: () => { asked.push('rules'); return PAGE.cells.rules as Any; } }); P.more((H: Any) => { hand = H; return {}; });
  assert.deepEqual(asked, [], 'nothing is asked as the engine is made'); assert.equal(hand.fFig(own, 7), 7); assert.deepEqual(asked, [], 'a figure asks for no unit'); assert.equal(hand.fFig(own, '2 days'), 2); assert.deepEqual(asked, ['units']);
  assert.equal(P.tcalc({ ...total, own: 1 })[3][0].t, '5'); assert.deepEqual(asked, ['units', 'rules']);
});
