// How a reading goes: a file read a piece at a time, on the page or beside it, one reading after the other, told as it goes, and stopped. The reader beside the page is the same script made a
// second time (`the-page.ts`, `Beside`); what the old Studio's own lines answered, said, counted and sent there stands in `old/ingest-parts.json`. Each kept question was chosen because one place
// of these lines, broken by itself, changes its answer.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileReader } from '../src/index.ts';
import { asked, page, print, said, type Question } from './the-page.ts';

type Any = any;
const KEPT = JSON.parse(fs.readFileSync(new URL('./old/ingest-parts.json', import.meta.url), 'utf8')) as { q: Question; a: string }[];
const TOWNS = 'Town,Cost\nOslo,5\nRome,7\nBonn,9\n', blob = (t: string) => new Blob([t]), started = (P: Any) => P.log.filter((w: string) => w === 'started').length, tick = () => new Promise((ok) => { setTimeout(ok, 0); });

test('every kept question has its old answer, with its steps, its counts and what went beside the page', async () => {
  assert.ok(KEPT.length > 100, `${KEPT.length} questions`);
  for (const way of ['works', 'mute', 'breaks', 'throws']) assert.ok(KEPT.some(({ q }) => q.beside === way), way);
  for (const { q, a } of KEPT) assert.equal(print(await asked(page(fileReader, undefined, q.beside), q)), a, JSON.stringify(q).slice(0, 400));
});

test('in pieces of any size, on the page or beside it, a file is read as it is read whole', async () => {
  const files = { 'a.csv': `${TOWNS}"Os""lo",5\r\n"two\nlines",6\n`, 'b.txt': 'Town\tCost\nOslo\t5\n', 'c.json': '[{"Town":"Oslo","Cost":5},{"Town":"Rome","Cost":7}]', 'd.html': '<table><tr><th>Town</th><th>Cost</th></tr><tr><td>Oslo</td><td>5</td></tr></table>' };
  for (const [n, t] of Object.entries(files)) {
    const whole = said(await page(fileReader).ingest.sheets(n, new TextEncoder().encode(t)));
    for (const beside of ['', 'works']) for (const piece of [1, 2, 3, 5, 8, 13, 0]) { const P = page(fileReader, undefined, beside); P.ingest.piece = piece; assert.equal(said(await P.ingest.sheets(n, blob(t))), whole, `${n}, ${piece}, ${beside}`); assert.equal(P.ingest.where(), beside ? 'worker' : 'page'); }
  }
});

test('several at once keep their order, each its own answer; one refused and one stopped halfway leave the others as they are', async () => {
  for (const beside of ['', 'works']) {
    const P = page(fileReader, undefined, beside), IN = P.ingest, over: string[] = []; IN.piece = 4; let steps = 0;
    const ask = (k: string, t: string, hears: Any) => { IN.progress = hears; const r = IN.any(`${k}.csv`, blob(t)).then((v: Any) => `${k} ${v.data.rows.length}`, (e: Any) => `${k} ${e.message}`); IN.progress = null; return r.then((w: string) => over.push(w)); };
    const halfway = (s: Any) => { if (s.phase === 'read' && ++steps === (beside ? 1 : 3)) IN.cancel(halfway); };
    await Promise.all([ask('a', TOWNS, null), ask('b', '', null), ask('c', TOWNS.repeat(3), halfway), ask('d', `${TOWNS}Kiel,2\n`, null)]);
    assert.deepEqual(over, ['a 3', 'b This file is empty.', 'c Reading was stopped. Nothing was changed.', 'd 4'], beside);
  }
});

test('one that waits is stopped without the one that is read; who listens to nothing stops nothing', async () => {
  const P = page(fileReader, undefined, 'works'), IN = P.ingest, mine = () => 0, theirs = () => 0, out: string[] = [], keep = (f: Promise<Any>) => f.then(() => out.push('read'), (e) => out.push(e.message));
  IN.progress = mine; const a = keep(IN.any('a.csv', blob(TOWNS))); IN.progress = theirs; const b = keep(IN.any('b.csv', blob(TOWNS))); IN.cancel(() => 0); IN.cancel(theirs); await b; assert.deepEqual(out, ['Reading was stopped. Nothing was changed.']);
  await a; assert.equal(out[1], 'read'); assert.equal(started(P), 1); assert.equal(P.log.includes('ended'), false, 'the reader beside the page is the same one');
});

test('stopped while the reader beside the page is starting, a file is not sent to it', async () => {
  const P = page(fileReader, undefined, 'works'), out = P.ingest.any('a.csv', blob(TOWNS)).then(() => 'read', (e: Any) => `${e.message} ${e.cancelled} ${e.unreadable}`); P.ingest.cancel();
  assert.equal(await out, 'Reading was stopped. Nothing was changed. true true'); for (let i = 0; i < 5; i++) await tick(); assert.equal(P.log.some((w: string) => w.startsWith('sent')), false);
  assert.equal((await P.ingest.any('a.csv', blob(TOWNS))).data.rows.length, 3); assert.equal(started(P), 1);
});

test('the reader beside the page rests two minutes after its last file, and a new one starts; one at work is not ended', async () => {
  const P = page(fileReader, undefined, 'works'), IN = P.ingest; await IN.any('a.csv', blob(TOWNS)); await IN.any('b.csv', blob(TOWNS));
  const again = IN.any('c.csv', blob(TOWNS)); for (let i = 0; i < 5; i++) await null; assert.equal(P.log.at(-1).startsWith('sent any c.csv'), true); P.wind(120000); assert.equal((await again).data.rows.length, 3); assert.equal(started(P), 1, 'one for three files'); assert.equal(P.log.includes('ended'), false);
  assert.deepEqual(P.wind(120000).includes(120000), true); assert.deepEqual(P.log.slice(-2), ['ended', 'dropped blob:1']); await IN.any('d.csv', blob(TOWNS)); assert.equal(started(P), 2);
});

test('a file read in parts is kept two minutes for the next question about it, and read anew after that', async () => {
  const P = page(fileReader), file = blob(TOWNS), read = async () => { const s: string[] = []; P.ingest.progress = (x: Any) => s.push(x.phase); await P.ingest.any('a.csv', file); return s.includes('read'); };
  assert.equal(await read(), true); assert.equal(await read(), false); assert.deepEqual(P.wind(), [120000], 'one clock, set anew by the second question'); assert.equal(await read(), true);
  await P.ingest.any('b.csv', blob(TOWNS)); assert.equal(await read(), true, 'one file is kept, the last one'); assert.equal(await read(), false);
});

test('where the page asks for none, no reader stands beside it', async () => {
  const P = page(fileReader, undefined, 'works'); P.ingest.worker = false; assert.equal((await P.ingest.any('a.csv', blob(TOWNS))).data.rows.length, 3); assert.equal(P.ingest.where(), 'page'); assert.deepEqual(P.log, []);
});

test('a reader beside the page that stops before it is ready is let go at once, and the page reads by itself from then on', async () => {
  const P = page(fileReader, undefined, 'refused'); for (const n of [3, 4]) { assert.equal((await P.ingest.any('a.csv', blob(n === 3 ? TOWNS : `${TOWNS}Kiel,2\n`))).data.rows.length, n); assert.equal(P.ingest.where(), 'page'); }
  assert.deepEqual(P.log, ['made text/javascript', 'ended', 'dropped blob:1'], 'none is started for the second file'); assert.deepEqual(P.wind(5000), [], 'nobody waits the five seconds');
});

test('a text of more than two million signs read on the page is counted, one beside it is not', async () => {
  const large = `Town,Cost\n${'"Oslo, by the sea and far from it",5\n'.repeat(60000)}`, count = async (beside: string, src: Any) => { const P = page(fileReader, undefined, beside); await P.ingest.tables('a.csv', src); await P.ingest.any('a.csv', src, { count: true }); return P.ledger.done.readHere || 0; };
  assert.ok(large.length > 2097152); assert.deepEqual([await count('', blob(large)), await count('', new TextEncoder().encode(large)), await count('works', blob(large)), await count('', blob(TOWNS))], [1, 1, 0, 0]);
});

test('beside the page a step is told eight times a second at most, and the last one always', async () => {
  const none = () => undefined, R = fileReader({ words: none, currency: none, year: () => 2026, headAt: none, sources: none, names: none, pgBare: none, pgFile: () => '', pgOthers: none, pgKept: none, figForm: none,
    progress: none, piece: none, alone: () => true, did: none, ruled: none, after: none, unafter: none, worker: { can: () => false, text: () => '', start: none, drop: none } });
  let clock = 1000; const sent: Any[] = []; R.job('rows', (_n, f) => { clock += 1; return { rows: f[1][0].length }; }); const hear = R.serve((m) => { sent.push(m); }, () => (clock += 50));
  hear({ data: { id: 'rows', name: 'a.csv', blob: blob(TOWNS), map: null, piece: 2, key: 1 } }); while (!sent.some((m) => m.done || m.error)) await tick();
  assert.deepEqual(sent.map((m) => (m.step ? `${m.step.phase} ${m.step.done ?? ''}` : said(m).slice(0, 90))), ['read 2', 'read 8', 'read 14', 'read 20', 'read 26', 'read 31', 'build ', '{"done":{"rows":4},"match":null,"ruled":[{"worked":0,"asked":0},{"worked":0,"asked":0}]}']);
  sent.length = 0; hear({ data: { id: 'rows', name: 'b.csv', blob: blob(''), map: null, piece: 2, key: 2 } }); while (!sent.length) await tick(); assert.equal(said(sent), '[{"error":{"message":"This file is empty.","name":"Error","unreadable":true,"cancelled":false,"match":null}}]');
});

test('a workbook read on the page is stopped too; what fails beside the page keeps the name of its error', async () => {
  const book = KEPT.find(({ q }) => q.n === 'b.xlsx' && q.b)!.q.b!, IN = page(fileReader).ingest, mine = (s: Any) => { if (s.phase === 'read') IN.cancel(mine); };
  IN.progress = mine; await assert.rejects(IN.any('b.xlsx', new Blob([Buffer.from(book, 'base64')])), (e: Any) => e.cancelled === true && e.unreadable === true);
  const bad: Any = blob(TOWNS); bad.slice = () => ({ arrayBuffer: () => Promise.reject(new RangeError('Invalid string length')) });
  await assert.rejects(page(fileReader, undefined, 'works').ingest.any('a.csv', bad), (e: Any) => e.name === 'RangeError' && e.message === 'Invalid string length');
});
