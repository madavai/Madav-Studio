// A person's slides in this browser's database: how a slide's text names its pictures, how a picture's key is worked out, the form of the journal and of a whole presentation stand here written out, as the old Studio kept them.
// A test that is red here means: somebody's slides, or their pictures, would not be found again. Two builds stand open side by side over one database.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { slidesKept, type SlidesKnown } from '../src/index.ts';
import { cleanSlides } from './handed-slides.ts';

const PNG = `data:image/png;base64,${'iVBORw0KGgo'.repeat(60)}`, SVG = `data:image/svg+xml;utf8,${'<é\u{1F600}>'.repeat(80)}`, KEY = 'p10fl1r8wbsr95xiy', KEY2 = 'p24nv5z1i645cuxbs';
const ONE = `{"objs":[{"id":"o1","k":"pic","src":"\\u0001pic:${KEY}"}],"pic":{"src":"\\u0001pic:${KEY2}"}}`, TWO = '{"objs":[{"id":"o2","k":"text","paras":[{"t":"Second"}]}]}';
const none = (): SlidesKnown => ({ stored: {}, pics: {}, sure: {} }), made = (clean = cleanSlides): ReturnType<typeof slidesKept> => slidesKept({ clean });

test('a picture\'s key is its content and its length, the same in every build', () => {
  const set = made(); assert.equal(set.picKey(PNG), KEY); assert.equal(set.picKey(SVG), KEY2); assert.equal(set.picKey(''), 'pztntfp15z3edox0'); assert.equal(set.picKey(PNG), KEY, 'asked again');
});
test('a key is worked out once a visit, and a picture that came with the database keeps the key it has there', () => {
  const set = made(), own = String.prototype.charCodeAt; let asked = 0; String.prototype.charCodeAt = function (i) { asked += 1; return own.call(this, i); };
  try { set.picKey(PNG); assert.equal(asked, PNG.length); set.picKey(PNG); assert.equal(asked, PNG.length, 'not looked through again'); } finally { String.prototype.charCodeAt = own; }
  const kept = made(); kept.from({ slides: {}, pics: { pold: SVG, pfive: 5 } }, null, none()); assert.equal(kept.picKey(SVG), 'pold');
});
test('a picture is a text of data of 256 letters or more; a shorter one stays in the slide', () => {
  const set = made(), at = (n: number): string => 'data:image/png;base64,'.padEnd(n, 'A'); assert.equal(set.isPic(at(256)), true); assert.equal(set.isPic(at(255)), false); for (const no of ['date:'.padEnd(300, 'a'), 'Data:'.padEnd(300, 'a'), 'd'.repeat(300), null, undefined, 5, { length: 300 }]) assert.equal(set.isPic(no), false);
});
test('in a slide\'s text a picture stands as the sign 1, "pic:" and its key; it is put back whole, and one that is missing reads empty', () => {
  const set = made(); assert.equal(set.PIC, '\u0001pic:'); assert.equal(JSON.stringify({ src: set.PIC + KEY }), `{"src":"\\u0001pic:${KEY}"}`);
  assert.deepEqual(set.back(ONE, { [KEY]: PNG, [KEY2]: SVG }), { objs: [{ id: 'o1', k: 'pic', src: PNG }], pic: { src: SVG } }); assert.deepEqual(set.back(ONE, { [KEY]: PNG }), { objs: [{ id: 'o1', k: 'pic', src: PNG }], pic: { src: '' } });
  assert.deepEqual(set.back('{"t":"pic:x","u":"a\\u0001pic:x"}', { x: 'no' }), { t: 'pic:x', u: 'a\u0001pic:x' }, 'words are left as they are'); assert.throws(() => set.back('{broken', {}), SyntaxError);
});
test('the presentation from the database: every slide with its pictures, and what the page takes the database to hold', () => {
  const known = none(), doc = made().from({ slides: { aa: ONE, bb: TWO, cc: '{broken', dd: 5 }, pics: { [KEY]: PNG, [KEY2]: SVG } }, null, known);
  assert.deepEqual(doc, { v: 1, slides: { aa: { objs: [{ id: 'o1', k: 'pic', src: PNG }], pic: { src: SVG } }, bb: { objs: [{ id: 'o2', k: 'text', paras: [{ t: 'Second' }] }] } } });
  assert.deepEqual(known, { stored: { aa: ONE, bb: TWO }, pics: { [KEY]: 1, [KEY2]: 1 }, sure: { aa: ONE, bb: TWO } }, 'one that cannot be read is not taken for kept, so it is never written over unseen');
});
test('the journal of a page closed before its save: { s: a slide\'s text or null, p: pictures }, laid over and never taken for what the database holds', () => {
  const known = none(), LATER = TWO.replace('Second', 'Later'), doc = made().from({ slides: { aa: ONE, bb: TWO }, pics: { [KEY]: PNG } }, `{"s":{"aa":null,"bb":${JSON.stringify(LATER)},"cc":${JSON.stringify(ONE)}},"p":{"${KEY2}":${JSON.stringify(SVG)}}}`, known);
  assert.deepEqual(Object.keys(doc.slides).sort(), ['bb', 'cc'], 'one deleted is gone, one new is there'); assert.equal(doc.slides.bb.objs[0].paras[0].t, 'Later'); assert.equal(doc.slides.cc.objs[0].src, PNG, 'a picture of the database'); assert.equal(doc.slides.cc.pic.src, SVG, 'and one of the journal');
  assert.deepEqual(known, { stored: { aa: ONE, bb: TWO }, pics: { [KEY]: 1 }, sure: { aa: ONE, bb: TWO } }, 'so the next save writes what the journal says');
  for (const no of [null, '', '{broken', 'null', '5', '{"s":5}', '{"p":{}}', '{"s":{"bb":5,"aa":"{broken"}}']) assert.deepEqual(Object.keys(made().from({ slides: { aa: ONE, bb: TWO }, pics: {} }, no, none()).slides), ['aa', 'bb'], String(no));
});
test('a whole presentation, as a backup brings it: a text or a record, read by the canvas\'s own cleaner and by nothing else; none is an empty one', () => {
  const heard: unknown[] = [], set = made((d) => { heard.push(d); return cleanSlides(d); }), EMPTY = { v: 1, slides: {} }; assert.deepEqual(set.parse(`{"v":1,"slides":{"bb":${TWO}}}`), { v: 1, slides: { bb: JSON.parse(TWO) } }); assert.deepEqual(set.parse({ v: 1, slides: {} }), EMPTY);
  for (const no of ['', '{broken', null, undefined, 5, '{"v":2}']) assert.deepEqual(set.parse(no), EMPTY); assert.deepEqual(heard.slice(2), [null, null, null, undefined, 5, { v: 2 }]); heard.length = 0; set.from({ slides: { bb: TWO }, pics: {} }, null, none()); assert.deepEqual(heard, [{ v: 1, slides: { bb: JSON.parse(TWO) } }], 'the database\'s too');
  assert.deepEqual(made(() => null).parse({ v: 1, slides: { aa: {} } }), EMPTY, 'nothing is shown that was not cleaned');
});
test('a cleaner that stops stops the reading, and what the database holds is known by then', () => {
  const known = none(); assert.throws(() => made(() => { throw new Error('stops'); }).from({ slides: { bb: TWO }, pics: {} }, null, known), /stops/); assert.deepEqual(known, { stored: { bb: TWO }, pics: {}, sure: { bb: TWO } });
});
test('the pictures no slide names any more', () => {
  const set = made(); assert.deepEqual(set.unused({ aa: ONE, bb: TWO }, { [KEY]: 1, [KEY2]: 1, pgone: 1, pold: 1 }), ['pgone', 'pold']); assert.deepEqual(set.unused({}, {}), []); assert.deepEqual(set.unused({ bb: '{"t":"pic:pgone"}' }, { pgone: 1 }), ['pgone']);
});
// An open database as the page hands it: two stores, read in one act.
const opened = (how: 'done' | 'fails' | 'undone' | 'stuck'): { db: IDBDatabase; log: string[] } => {
  const log: string[] = [], ROWS: Record<string, Record<string, unknown>> = { slides: { aa: ONE, bb: TWO }, pics: { [KEY]: PNG } };
  const db = { transaction(names: string[], mode: string) {
    log.push(`${mode} ${names}`); if (how === 'stuck') throw new Error('closed'); const later: (() => void)[] = [], tx: Record<string, unknown> = { objectStore: (n: string) => { const ask = (what: string, gives: unknown[]): object => { const q: { result?: unknown; onsuccess?: () => void } = {}; log.push(`${n} ${what}`); later.push(() => { if (how !== 'done') return; q.result = gives; q.onsuccess?.(); }); return q; };
      return { getAllKeys: () => ask('keys', Object.keys(ROWS[n]!)), getAll: () => ask('all', Object.values(ROWS[n]!)) }; } };
    setImmediate(() => { later.forEach((f) => f()); (tx[how === 'done' ? 'oncomplete' : how === 'fails' ? 'onerror' : 'onabort'] as () => void)(); }); return tx;
  } } as unknown as IDBDatabase; return { db, log };
};
test('all that the database holds is read in one act and nothing is written; what cannot be read is said to be nothing, never an empty presentation', async () => {
  const good = opened('done'); assert.deepEqual(await made().all(good.db), { slides: { aa: ONE, bb: TWO }, pics: { [KEY]: PNG } }); assert.deepEqual(good.log, ['readonly slides,pics', 'slides keys', 'slides all', 'pics keys', 'pics all']);
  for (const how of ['fails', 'undone', 'stuck'] as const) assert.equal(await made().all(opened(how).db), null, how);
});
