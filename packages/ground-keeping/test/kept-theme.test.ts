// The company's theme shared through the store: the name its stamp is kept under, the form that is sent, what is taken of it field by field, and how a file goes in parts. Two builds send to one store and take from it side by side.
// No colour stands in this part, so a test makes one from its numbers.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sharedTheme, type SharedThemeAsk } from '../src/index.ts';
import { Page } from './handed.ts';

type Loose = any;
const MB20 = 20 * 1024 * 1024, PNG = 'data:image/png;base64,AAAA', BRAND = `${String.fromCharCode(35)}1A2b3C`, KEY = 'portal.company-shared';
// Each rule of a higher part as plain as it can be: a value with `ok` is kept, and says which rule looked at it.
const kept = (by: string) => (v: unknown): unknown => (v && (v as Loose).ok ? { by, n: (v as Loose).n } : null);
function made(more: Partial<SharedThemeAsk> = {}) {
  const page = new Page(), log: string[] = [], src = (x: Loose): string => (x && typeof x.src === 'string' && x.src.startsWith('data:') ? x.src : '');
  const set = sharedTheme({ small: page.small, visit: page.visit, now: () => { log.push('now'); return 1767225600000; }, chance: () => { log.push('chance'); return 0.123456789; }, names: () => ['name', 'product', 'coe'], basics: kept('basics'), dash: kept('dash'), data: kept('data'), file: kept('file'), sects: kept('sects'), source: src, picture: (t) => t.startsWith('data:'),
    logos: (r) => (Array.isArray(r.logos) ? r.logos : r.logo ? [r.logo] : []).filter(src).map((x: Loose) => ({ name: x.name, src: x.src })), svg: (t) => t.replace(/<script>.*<\/script>/g, ''), canvas: (v) => (v ? { ...(v as object) } : null), carried: (plan, r) => (plan.rows ? { main: plan.rows, files: Object.keys(r) } : null), admin: () => { log.push('admin'); return { off: ['x'] }; }, site: () => { log.push('site'); return null; }, ...more });
  return { page, log, set };
}

test('the stamp: portal.company-shared, in the small store for good and in the visit\'s once it was tried', () => {
  const now = made(); assert.equal(now.set.KEY, KEY); assert.equal(now.set.stamp(), ''); assert.equal(now.set.tried('s1'), false); now.page.stores.small.set(KEY, 's1'); now.page.stores.visit.set(KEY, 's2'); assert.equal(now.set.stamp(), 's1'); assert.equal(now.set.tried('s2'), true); assert.equal(now.set.tried('s1'), false);
  for (const mode of ['refused', 'visit refused'] as const) { now.page.mode = mode; assert.equal(now.set.stamp(), mode === 'refused' ? '' : 's1'); assert.equal(now.set.tried('s2'), mode === 'refused'); }
});
test('the form that is sent, letter by letter: full, and with nothing set', () => {
  const now = made(), cover = { at: 'c1', name: 'c.pptx', parts: 1, size: 9 }, pic = { name: 'P', src: PNG, w: 4, h: 3, more: 1 };
  const o = { name: 'Acme', product: '', other: 'x', colours: { brand: BRAND }, canvas: { look: 1 }, basics: { b: 1 }, dash: { d: 1 }, data: { t: 1 }, file: { f: 1 }, sects: { s: 1 }, app: 1, terms: { a: 'b' }, ops: [1] }, r = { logo: { name: 'Two', src: `${PNG}B` }, logos: [{ name: 'One', src: PNG }, { name: 'Two', src: `${PNG}B` }], emblem: { name: 'E', svg: '<svg/>', more: 1 }, gpic: pic, spics: [null, pic] };
  const P = `{"name":"P","src":"${PNG}","w":4,"h":3}`;
  assert.equal(now.set.form(o, r, { cover, closing: null }), `{"names":{"name":"Acme"},"colours":{"brand":"${BRAND}"},"logos":[{"name":"One","src":"${PNG}"},{"name":"Two","src":"${PNG}B"}],"main":1,"emblem":{"name":"E","svg":"<svg/>"},"gpic":${P},"spics":[null,${P}],"cover":{"at":"c1","name":"c.pptx","parts":1,"size":9},"closing":null,"canvas":{"look":1},"basics":{"b":1},"dash":{"d":1},"data":{"t":1},"file":{"f":1},"sects":{"s":1},"app":1,"terms":{"a":"b"},"ops":[1],"admin":{"off":["x"]},"site":null}`);
  assert.equal(now.set.form({}, {}, { cover: null, closing: null }), '{"names":{},"colours":null,"logos":null,"main":0,"emblem":null,"gpic":null,"spics":null,"cover":null,"closing":null,"canvas":null,"basics":null,"dash":null,"data":null,"file":null,"sects":null,"app":null,"terms":null,"ops":null,"admin":{"off":["x"]},"site":null}'); assert.deepEqual(now.log, ['admin', 'site', 'admin', 'site'], 'what the browser keeps of both is asked as the form is made');
});
test('a file goes in parts of 20 MB under a stamp of its own, eight at most, each cut as it is sent', () => {
  const now = made(), raw = new Uint8Array(MB20 * 2 + 5); raw[0] = 1; raw[MB20] = 2; raw[MB20 * 2] = 3; const got = now.set.files({ cover: { name: 'c.pptx', raw }, closing: { name: 'e.pptx', raw: new Uint8Array(0) } });
  assert.deepEqual(got.metas, { cover: { at: 'mjuohs0004fzzzx', name: 'c.pptx', parts: 3, size: MB20 * 2 + 5 }, closing: { at: 'mjuohs0014fzzzx', name: 'e.pptx', parts: 1, size: 0 } }); assert.equal(got.bad, ''); assert.deepEqual(got.parts.map((p) => p.what), ['template&at=mjuohs0004fzzzx&part=0', 'template&at=mjuohs0004fzzzx&part=1', 'template&at=mjuohs0004fzzzx&part=2', 'template&at=mjuohs0014fzzzx&part=0']);
  assert.deepEqual(got.parts.map((p) => [p.body().length, p.body()[0]]), [[MB20, 1], [MB20, 2], [5, 3], [0, undefined]]); assert.deepEqual(now.log, ['now', 'chance', 'now', 'chance']);
});
test('a file that is at the store already is named and not sent; none is none', () => {
  const now = made(), tpl = { at: 'aa1', name: 'c', parts: 1, size: 3 }; assert.deepEqual(now.set.files({ cover: { name: 'c', tpl, raw: new Uint8Array(3) } }), { metas: { cover: tpl, closing: null }, parts: [], bad: '' }); assert.deepEqual(now.log, []);
});
// An old habit, carried as it was: what can be sent of the other file is handed on all the same, though the save is then refused.
test('a file too large, or one whose bytes this browser no longer has, is said; the other one\'s parts stand all the same', () => {
  const { set } = made(), big = { name: 'b', raw: { length: MB20 * 8 + 1 } }, eight = { name: 'b', raw: { length: MB20 * 8 } }; assert.equal(set.files({ cover: eight }).parts.length, 8); assert.equal(set.files({ cover: big, closing: big }).bad, "This cover slide's file is too large to share."); assert.equal(set.files({ closing: big }).bad, "This closing slide's file is too large to share.");
  const got = set.files({ cover: { name: 'old' }, closing: { name: 'e', raw: new Uint8Array(2) } }); assert.equal(got.bad, "Open this theme, choose its cover slide's file once more and save: it is then shared with everyone."); assert.equal(got.parts.length, 1); assert.deepEqual(Object.keys(got.metas), ['closing']); assert.equal(set.files({ closing: { name: 'old' } }).bad, "Open this theme, choose its closing slide's file once more and save: it is then shared with everyone.");
});

test('what is taken: the names cleaned, a colour only in its one form, each section by its own rule', () => {
  const { set } = made(), yes = { ok: 1, n: 7 }; assert.deepEqual(set.take({ names: { name: '  Acme \n Ltd ', product: 'P'.repeat(90), coe: '', other: 'x' }, colours: { brand: BRAND, deep: 'kept as it is' }, app: 1, basics: yes, dash: yes, data: yes, file: yes, sects: yes, terms: { a: 1 }, ops: [1], site: { address: 'x' }, admin: { off: [] } }).o,
    { name: 'Acme Ltd', product: 'P'.repeat(80), colours: { brand: BRAND, deep: 'kept as it is' }, basics: { by: 'basics', n: 7 }, app: 1, dash: { by: 'dash', n: 7 }, data: { by: 'data', n: 7 }, file: { by: 'file', n: 7 }, sects: { by: 'sects', n: 7 }, terms: { a: 1 }, ops: [1], site: { address: 'x' }, admin: { off: [] } });
  assert.deepEqual(set.take({}), { o: {}, r: {}, carried: false }); assert.deepEqual(set.take({ names: null, colours: null, plan: null, terms: null, site: null, admin: null, gpic: null, emblem: null }), { o: {}, r: {}, carried: false }); assert.deepEqual(set.take({ names: 'x', colours: { brand: BRAND.slice(0, 6) }, app: '1', basics: {}, terms: [], ops: {}, site: [], admin: [], logos: 'x', spics: {}, emblem: 'x', canvas: {}, plan: [] }), { o: {}, r: {}, carried: false });
  for (const brand of [BRAND.slice(1), `${BRAND}4`, ` ${BRAND}`, BRAND.replace('1', 'g'), 'red', 5, null]) assert.equal(set.take({ colours: { brand } }).o.colours, undefined, String(brand));
});
test('what is taken into the files\' record: the logo, the logos and which is the main one, the pictures, the emblem', () => {
  const { set } = made(), logo = (n: string): Loose => ({ name: n, src: PNG }), three = [logo('a'), logo('b'), logo('c')]; assert.deepEqual(set.take({ logo: { src: PNG, w: 9 } }).r, { logo: { name: 'Logo', src: PNG } }); assert.deepEqual(set.take({ logo: { src: 'http://x' } }).r, {});
  for (const [main, name] of [[0, 'a'], [1, 'b'], [9, 'c'], [-3, 'a'], ['2', 'c'], [1.9, 'b'], ['x', 'a']]) assert.equal(set.take({ logo: logo('z'), logos: three, main }).r.logo!.name, name, String(main)); assert.deepEqual(set.take({ logos: three }).r.logos, three);
  assert.deepEqual(set.take({ gpic: { src: PNG } }).r, { gpic: { name: 'Picture', src: PNG, w: 1600, h: 900 } }); assert.deepEqual(set.take({ gpic: { name: 'N'.repeat(130), src: PNG, w: '5', h: 4 } }).r, { gpic: { name: 'N'.repeat(120), src: PNG, w: 5, h: 4 } }); assert.deepEqual(set.take({ gpic: { src: 'x' } }).r, {});
  assert.deepEqual(set.take({ spics: [null, { src: PNG }, { src: 'x' }] }).r, { spics: [null, { name: 'Picture', src: PNG, w: 800, h: 600 }, null] }); assert.equal(set.take({ spics: [{ name: 'N'.repeat(130), src: PNG }] }).r.spics[0].name, 'N'.repeat(120)); assert.equal(set.take({ spics: Array(9).fill({ src: PNG }) }).r.spics.length, 8); assert.deepEqual(set.take({ spics: [null] }).r, {});
  assert.deepEqual(set.take({ emblem: { svg: '<svg><script>x</script></svg>' } }).r, { emblem: { name: 'Emblem', svg: '<svg></svg>' } }); assert.deepEqual(set.take({ emblem: { svg: 'no drawing' } }).r, {});
});
test('the canvases are taken where they say something; else a slide plan of before is carried into them, once the files\' record stands', () => {
  const { set } = made(); for (const k of ['look', 'cover', 'main', 'closing']) assert.deepEqual(set.take({ canvas: { [k]: 1 }, plan: { rows: 1 } }), { o: { canvas: { [k]: 1 } }, r: {}, carried: false });
  assert.deepEqual(set.take({ canvas: { more: 1 }, plan: { rows: 2 }, gpic: { src: PNG } }), { o: { canvas: { main: 2, files: ['gpic'] } }, r: { gpic: { name: 'Picture', src: PNG, w: 1600, h: 900 } }, carried: true }); assert.deepEqual(set.take({ plan: {} }), { o: {}, r: {}, carried: false });
});
test('the files the settings name: asked for in parts at the store\'s address, but not one this browser has already', () => {
  const { set } = made(), t = { at: 'c1', name: 'c.pptx', parts: 2, size: 9 }, mine = { name: 'c', data: 1, tpl: { at: 'c1' } }; assert.deepEqual(set.named({ cover: t, closing: t }, { cover: mine, closing: { name: 'x' } }), [{ which: 'cover', t, have: mine }, { which: 'closing', t, have: null }]); assert.deepEqual(set.named({ cover: t }, null), [{ which: 'cover', t, have: null }]);
  for (const no of [null, undefined, 'x', { at: 'c1' }, { ...t, parts: 0 }, { ...t, parts: 9 }]) assert.deepEqual(set.named({ closing: no }, null), []); for (const parts of [1, 8]) assert.equal(set.named({ cover: { ...t, parts } }, null).length, 1); assert.equal(set.partAt(t, 1), '/api/store?company=template&at=c1&part=1');
});
test('its parts make the file again, in their order', () => { const { set } = made(); assert.deepEqual([...set.whole([new Uint8Array([1, 2]), new Uint8Array(0), new Uint8Array([3])])], [1, 2, 3]); assert.equal(set.whole([]).length, 0); });
test('a theme sent by one build and taken by another is the same theme', () => {
  const { set } = made({ basics: (v) => v, canvas: (v) => v }), o = { name: 'Acme', colours: { brand: BRAND }, basics: { b: 1 }, canvas: { main: 1 }, app: 1, ops: [1] }, r = { logo: { name: 'L', src: PNG }, logos: [{ name: 'L', src: PNG }], emblem: { name: 'E', svg: '<svg>' }, spics: [{ name: 'P', src: PNG, w: 4, h: 3 }] }; const got = set.take(JSON.parse(set.form(o, r, { cover: null, closing: null }))); assert.deepEqual(got.o, { ...o, admin: { off: ['x'] } }); assert.deepEqual(got.r, r);
});
