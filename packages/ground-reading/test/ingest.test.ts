// Any file of figures is read as the old Studio read it. The questions are asked through `PORTAL.ingest`, as the app asks them (`the-page.ts`); what its own lines answered
// stands in `old/ingest.json`: a short answer whole, a long one by its length and a print. Each kept question was chosen because one place of the reader, broken by itself, changes its answer.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileReader } from '../src/index.ts';
import { asked, page, said, type Question } from './the-page.ts';

type Any = any;
const KEPT = JSON.parse(fs.readFileSync(new URL('./old/ingest.json', import.meta.url), 'utf8')) as { q: Question; a: string }[];
export const print = (a: string): string => (a.length <= 160 ? a : `${a.length} signs, ${createHash('sha256').update(a).digest('hex').slice(0, 20)}`);
const bytes = (t: string) => new TextEncoder().encode(t), LIST = 'Month,Town,Amount\n2026-01,Oslo,5\n2026-02,Rome,7\n', TWO = 'Town,Cost\nOslo,5\nRome,7\nBonn,9\n\n\nClient,Hours\nAcme,1\nBrenvo,2\nVandrel,3\n';

test('every kept question has its old answer', async () => {
  const P = page(fileReader);
  assert.ok(KEPT.length > 400, `${KEPT.length} questions`);
  for (const { q, a } of KEPT) assert.equal(print(await asked(P, q)), a, JSON.stringify(q).slice(0, 400));
});

test('the same file is read the same again, after others and after one that was refused', async () => {
  const P = page(fileReader), first = await asked(P, { n: 'a.csv', t: TWO, how: 'life' }), list = await asked(P, { n: 'b.csv', t: LIST, how: 'sheets' });
  assert.match(await asked(P, { n: 'c.csv', t: 'x\n', how: 'any' }), /^stopped: This file holds no table/);
  assert.equal(await asked(P, { n: 'a.csv', t: TWO, how: 'life' }), first); assert.equal(await asked(P, { n: 'b.csv', t: LIST, how: 'sheets' }), list);
  assert.match(await asked(P, { n: 'c.csv', t: '', how: 'any' }), /^stopped: This file is empty/); assert.equal(await asked(P, { n: 'b.csv', t: LIST, how: 'sheets' }), list);
});

test('a reading inside a reading leaves the outer one as it was: the sheet last read is one for both', async () => {
  // the names the sheet has as one are asked by the same reader while it reads (a source whose table was read as one before)
  const P = page(fileReader), IN = P.ingest, g = (await IN.sheets('a.csv', bytes(TWO)))[0], names = g.notes.names;
  const told = await IN.any('a.csv', bytes(TWO), { bides: [{ heads: ['town', 'cost'], table: { names: ['Town', 'Cost', 'Client', 'Hours'] } }] }), again = await IN.any('a.csv', bytes(TWO));
  assert.equal(said(await IN.any('a.csv', bytes(TWO))), said(again)); assert.ok(told.data.rows.length > 0); assert.equal(said((await IN.sheets('a.csv', bytes(TWO)))[0].notes.names), said(names));
  assert.equal((globalThis as Any).bestT, undefined, 'and it is no name of the page');
});

test('the reader writes into nothing it is handed: choices and a record that may not be written are read the same', async () => {
  const P = page(fileReader), deep = (o: Any): Any => { if (o && typeof o === 'object' && !ArrayBuffer.isView(o)) { Object.values(o).forEach(deep); Object.freeze(o); } return o; };
  const g = (await P.ingest.sheets('a.csv', bytes(TWO)))[0], map = { kinds: { Cost: 'dim' }, waits: { Hours: 'avg' }, bides: P.ingest.page.bides(g.data) }, free = said(await P.ingest.any('a.csv', bytes(TWO), JSON.parse(JSON.stringify(map))));
  assert.equal(said(await P.ingest.any('a.csv', bytes(TWO), deep(JSON.parse(JSON.stringify(map))))), free);
  const d = deep(JSON.parse(JSON.stringify(g.data))); assert.equal(said(P.ingest.page.bides(d)), said(P.ingest.page.bides(g.data))); assert.equal(said(P.ingest.page.tabled(d)), said(P.ingest.page.tabled(g.data)));
});

test('a large list says how far it is read, step by step, as before', async () => {
  const P = page(fileReader), steps: string[] = [], rows = Array.from({ length: 20000 }, (_, i) => `2026-0${1 + (i % 9)},T${i % 7},${i},5%`);
  P.ingest.progress = (s: Any) => steps.push(`${s.phase} ${s.done} of ${s.total}`); await P.ingest.any('a.csv', bytes(`Month,Town,Amount,Rate %\n${rows.join('\n')}\n`));
  assert.deepEqual(steps, [0, 175, 350, 525, 700, 750, 800, 881, 963].map((n) => `build ${n} of 1000`));
});

const none = () => undefined, ALONE = { words: none, currency: none, year: () => 2026, headAt: none, sources: none, names: none, tell: none, pgBare: none, pgFile: () => '', pgOthers: none, pgKept: none, figForm: none };
test('a currency is told by the letters beside its sign', () => {
  const R = fileReader(ALONE);
  const said = { US: 'USD', C: 'CAD', CA: 'CAD', A: 'AUD', AU: 'AUD', NZ: 'NZD', HK: 'HKD', S: 'SGD', R: 'BRL', MX: 'MXN', NT: 'TWD', CN: 'CNY', JP: 'JPY', UK: 'GBP', GB: 'GBP' };
  for (const [letters, code] of Object.entries(said)) { assert.equal(R.coinIn(`${letters}$ 5`), code, letters); assert.equal(R.coinIn(`5 $${letters}`), letters.length > 1 ? code : 'USD', letters); }
  assert.equal(R.coinIn('Rs. 5'), 'INR'); assert.equal(R.coinIn('5 k$'), 'USD'); assert.equal(R.coinIn('5 kg'), '');
});

// No question above hangs on these four: the old file asks them of the reader, or another rule mostly decides the same.
test('the currency of a source, a page read as one, the look of names kept before looks were, and whether a column may hold days', () => {
  for (const currency of [none, () => page(null, '').currency]) {
    const R = fileReader({ ...ALONE, currency });
    assert.deepEqual([{ source: { currency: 'USD' } }, { source: {} }, undefined].map((d) => R.codeOf(d)), ['USD', 'EUR', 'EUR']);
    assert.deepEqual([{ bides: [{ stood: {} }] }, { bides: [{ stood: {}, sheet: 'A' }] }, {}, undefined].map((m) => R.readOnce(m)), [true, false, false, false]);
    assert.deepEqual(R.faceWays({ dims: { d0: ['007', '7'], d1: ['Oslo'], d2: ['5 %'] } }), { d0: 0, d1: 0, d2: 0 });
    assert.deepEqual([['2026-01-05', 'x', 'tbd'], ['a', 'b', 'c']].map((l) => R.mayDate('When', l)), [true, false]);
  }
});

// Five small rules stood inside the stretches of others in the old file (values and their cleaners; the fixed readers). They moved with the reader, and the old file reads them back.
test('five small rules the reader took along stand once', () => {
  const src = new URL('../src/', import.meta.url), part = fs.readdirSync(src).filter((f) => f.startsWith('ingest')).map((f) => fs.readFileSync(new URL(f, src), 'utf8')).join('\n');
  const rest = fs.readFileSync(new URL('../../../old-studio/templates/ingest.js', import.meta.url), 'utf8');
  for (const [name, made] of [['has', 'function has('], ['pgLow', 'function pgLow('], ['blank', 'function blank('], ['stem', 'function stem('], ['I_MON3', 'var I_MON3 = [']] as const) {
    assert.equal(part.split(made).length, 2, `${made} stands once in the part`); assert.equal(rest.split(made).length, 1, `${made} stands no more in the old file`);
    assert.equal(rest.split(`${name} = READS.${name}`).length, 2, `the old file reads ${name} back`);
  }
});
