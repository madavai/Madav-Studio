// The form of a link to a view is a promise to whoever kept or sent one: a link of today opens the same view tomorrow. Every line here is written out, letter by letter, and was asked of the old lines first. None is changed without a way for the links that are out there, and the owner's yes.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { viewLinks } from '../src/index.ts';
import { filter, links } from './handed-views.ts';

const V = links(), one = (v: unknown) => JSON.stringify(V.clean(v)), F = (f: Record<string, unknown>) => ({ f: { months: [], F: f } });
const whole = { c: { tile2: -10, 'tile-1': 'Rome' }, n: 'Mine', w: 'view1234', t: 'Second', l: { m0: 'Worth', d0: 'Town' }, f: { F: { d0: ['Zürich', '地域', '\u{1F600}', '<b> & "x" #1?'], m0: { min: -5 } }, months: ['2026-01', '2026-02'] } };
const CODE = 'eyJmIjp7Im1vbnRocyI6W10sIkYiOnsiZDAiOlsiWsO8cmljaCIsIuWcsOWfnyIsIvCfmIAiLCI8Yj4gJiBcInhcIiAjMT8iXSwibTAiOnsibWluIjotNX0sIm1vbnRoIjpbIjIwMjYtMDEiLCIyMDI2LTAyIl19fSwibCI6eyJkMCI6IlRvd24iLCJtMCI6IldvcnRoIn0sInQiOiJTZWNvbmQiLCJ3IjoidmlldzEyMzQiLCJuIjoiTWluZSIsImMiOnsidGlsZTIiOi0xMCwidGlsZS0xIjoiUm9tZSJ9fQ';

test('the whole address of a view, letter by letter', () => {
  assert.equal(V.address('https://studio.example.com/app/', 'page-ab12cd34', whole), `https://studio.example.com/app/#page-ab12cd34?view=${CODE}`); assert.equal(V.code(whole), CODE);
  assert.deepEqual(V.of(`#page-ab12cd34?view=${CODE}`), { key: 'page-ab12cd34', code: CODE }); assert.deepEqual(V.read(CODE), V.clean(whole));
  assert.equal(V.code({ f: { months: [], F: {} } }), 'eyJmIjp7Im1vbnRocyI6W10sIkYiOnt9fX0'); assert.equal(V.code({ t: '', w: '' }), 'eyJ0IjoiIiwidyI6IiJ9'); assert.equal(V.code({ c: { x: 1 } }), 'eyJjIjp7IngiOjF9fQ');
  assert.equal(V.code({ l: { d0: 'Town' }, f: { F: { d0: ['a'] } } }), 'eyJmIjp7Im1vbnRocyI6W10sIkYiOnsiZDAiOlsiYSJdfX0sImwiOnsiZDAiOiJUb3duIn19');
});
test('the names in a link and their order: f (months, F), l, t, w, n, c, however they are handed in', () => {
  assert.equal(one(whole), '{"f":{"months":[],"F":{"d0":["Zürich","地域","😀","<b> & \\"x\\" #1?"],"m0":{"min":-5},"month":["2026-01","2026-02"]}},"l":{"d0":"Town","m0":"Worth"},"t":"Second","w":"view1234","n":"Mine","c":{"tile2":-10,"tile-1":"Rome"}}');
  assert.equal(one({ ...F({ z: ['1'], a: ['2'], m: ['3'] }), x: 1, more: 'x' }), '{"f":{"months":[],"F":{"z":["1"],"a":["2"],"m":["3"]}}}');      // the filters stand in the order they came
});
test('a filter by months: the older way becomes the column month, last, and only where there is none', () => {
  assert.equal(one({ f: { months: ['2026-01'], F: { d0: ['a'] } } }), '{"f":{"months":[],"F":{"d0":["a"],"month":["2026-01"]}}}');
  assert.equal(one({ f: { months: ['2026-01'], F: { month: ['2026-02'], d0: ['a'] } } }), '{"f":{"months":[],"F":{"month":["2026-02"],"d0":["a"]}}}');
  assert.equal(one({ f: { months: 'x', F: 'x' } }), '{"f":{"months":[],"F":{}}}'); assert.equal(one({ f: { months: [] } }), '{"f":{"months":[],"F":{}}}'); assert.equal(one({ f: [] }), 'null');
});
test('which columns count, and no more than 40 of them', () => {
  const long = 'k'.repeat(90); assert.equal(one(F({ [long]: ['a'], [`${long}k`]: ['a'], 'a|b-c_1': ['a'], Zed: ['a'], '1a': ['a'], _a: ['a'], 'a b': ['a'], 'a.b': ['a'], 'é': ['a'], '': ['a'], gone: [], odd: 5 })), `{"f":{"months":[],"F":{"${long}":["a"],"a|b-c_1":["a"],"Zed":["a"]}}}`);
  const many = Object.fromEntries(Array.from({ length: 41 }, (_, i) => [`c${i}`, ['a']])), got = V.clean(F(many))!; assert.equal(Object.keys(got.f!.F).length, 40); assert.equal('c40' in got.f!.F, false);
  assert.equal(Object.keys(V.clean({ f: { F: many, months: ['2026-01'] } })!.f!.F).pop(), 'month'); assert.equal(one(F({ constructor: ['x'] })), '{"f":{"months":[],"F":{"constructor":["x"]}}}');
});
test("a column's name goes along only where its filter stands, 200 letters of it", () => {
  assert.equal(V.clean({ ...F({ d0: ['a'] }), l: { d0: 'n'.repeat(201), d1: 'Gone' } })!.l!.d0, 'n'.repeat(200)); assert.deepEqual(V.clean({ ...F({ d0: ['a'] }), l: { d0: 'n'.repeat(201), d1: 'Gone' } })!.l, { d0: 'n'.repeat(200) });
  assert.equal(one({ ...F({ d0: ['a'] }), l: { d0: '' } }), '{"f":{"months":[],"F":{"d0":["a"]}}}'); assert.equal(one({ l: { d0: 'Town' } }), 'null'); assert.deepEqual(V.clean({ ...F({ d0: ['a'] }), l: { d0: 7 } })!.l, { d0: '7' });
  assert.equal(V.clean({ ...F({ constructor: ['a'] }), l: {} })!.l, undefined); assert.equal(V.clean({ ...F({ d0: ['a'] }), l: ['x'] })!.l, undefined); assert.equal(V.clean({ ...F({ d0: ['a'] }), l: { d0: { a: 1 } } })!.l, undefined);
});
test('the tab: 24 letters, and "" is the first one', () => {
  assert.equal(one({ t: 'x'.repeat(25) }), `{"t":"${'x'.repeat(24)}"}`); assert.equal(one({ t: '' }), '{"t":""}'); assert.equal(one({ t: 5 }), 'null');
});
test('the saved view: 4 to 12 of a-z and 0-9, "" is Standard; its name only with it, 40 letters', () => {
  for (const w of ['', 'abcd', '1234', 'a1b2c3d4e5f6']) assert.equal(one({ w }), `{"w":"${w}"}`); for (const w of ['abc', 'a1b2c3d4e5f6g', 'ABCD', 'ab-cd', null, 0, 1]) assert.equal(one({ w }), 'null'); assert.equal(one({ w: 12345 }), '{"w":12345}');
  assert.equal(one({ w: 'abcd', n: 'n'.repeat(41) }), `{"w":"abcd","n":"${'n'.repeat(40)}"}`); assert.equal(one({ w: '', n: 'Mine' }), '{"w":""}'); assert.equal(one({ n: 'Mine' }), 'null'); assert.equal(one({ w: 'abcd', n: '' }), '{"w":"abcd"}');
});
test('where a controller stands: its name of 61 letters, a number that is one or a text of 80, 40 of them', () => {
  const long = 'k'.repeat(61); assert.equal(one({ c: { [long]: 1, [`${long}k`]: 1, 'a|b': 1, 'a-b_1': 0, Zed: 2, '1a': 1, x: Infinity, y: NaN, z: '', t: 't'.repeat(81), o: {}, b: true } }), `{"c":{"${long}":1,"a-b_1":0,"Zed":2,"t":"${'t'.repeat(80)}"}}`);
  const got = V.clean({ c: Object.fromEntries(Array.from({ length: 41 }, (_, i) => [`c${i}`, i])) })!.c!; assert.equal(Object.keys(got).length, 40); assert.equal('c40' in got, false); assert.equal(one({ c: { x: '' } }), 'null'); assert.equal(one({ c: [1] }), 'null');
});
test('a control character becomes a space; every other letter stays', () => {
  assert.equal(V.clean({ t: 'a\u0000b\u001fc\u0020d\u007f' })!.t, 'a b c d\u007f'); assert.equal(V.clean({ ...F({ d0: ['a'] }), l: { d0: 'x\ny' } })!.l!.d0, 'x y'); assert.equal(V.clean({ c: { a: '\t1' } })!.c!.a, ' 1');
});
test('nothing set is no value, and no link', () => {
  for (const v of [null, undefined, [], {}, 5, 'x', { x: 1 }]) { assert.equal(V.clean(v), null); assert.equal(V.code(v), ''); assert.equal(V.address('https://studio.example.com/', 'page-abcd', v), ''); }
});
// A view whose text is exactly so many letters long.
const view = (n: number) => { const v = (rest: number) => F({ d0: ['w'.repeat(rest)] }); return v(n - JSON.stringify(v(0)).length); };
test('6,000 letters are written and one more is not, and every link that is written is read, letters of three bytes too', () => {
  assert.equal(V.MOST, 6000); assert.equal(JSON.stringify(view(6000)).length, 6000); assert.equal(V.code(view(6000)).length, 8000); assert.deepEqual(V.read(V.code(view(6000))), view(6000));
  assert.equal(V.code(view(6001)), ''); assert.equal(V.address('https://studio.example.com/', 'page-abcd', view(6001)), '');
  const wide = F({ d0: ['地'.repeat(5960)] }), code = V.code(wide); assert.equal(code.length, 23887); assert.deepEqual(V.read(code), wide);      // longer than a tile's address may be (12,000): that limit is not this link's
});
// The same rules over a home of the code that answers as it is told.
const told = (read: () => unknown) => viewLinks({ filter, anywhere: () => ({ pack: () => '', unpack: read, baseOf: () => '' }) });
test('a code of 24,000 letters is still handed to its home, one of 24,001 is not', () => {
  let asked = 0; const T = told(() => { asked++; return { t: 'a' }; }); assert.deepEqual(T.read('A'.repeat(24000)), { t: 'a' }); assert.equal(asked, 1); for (const s of ['A'.repeat(24001), '', 5, null, {}, ['A']]) assert.equal(T.read(s), null); assert.equal(asked, 1);
});
test('which address holds a view', () => {
  assert.deepEqual(V.of('#page-abcd?view='), { key: 'page-abcd', code: '' }); assert.deepEqual(V.of('#page-a1b2c3d4e5f6?view=x#y?z'), { key: 'page-a1b2c3d4e5f6', code: 'x#y?z' });
  for (const h of ['', null, undefined, '#home?view=ab', '#page-abc?view=ab', '#page-a1b2c3d4e5f6g?view=ab', '#page-ABCD?view=ab', 'page-abcd?view=ab', '#page-abcd', '#page-abcd?view=a&b=1', '#page-abcd?tile=ab', '#page-abcd?view', ' #page-abcd?view=ab']) assert.equal(V.of(h), null, String(h));
});
test('a link has a base and a page of this form, or there is none', () => {
  const v = { t: 'a' }; assert.equal(V.address('b', 'page-abcd', v), 'b#page-abcd?view=eyJ0IjoiYSJ9'); assert.equal(V.address('b', 'page-a1b2c3d4e5f6', v), 'b#page-a1b2c3d4e5f6?view=eyJ0IjoiYSJ9'); for (const k of ['home', 'page-abc', 'page-a1b2c3d4e5f6g', 'page-ABCD', '#page-abcd', '', 'page-abcd?']) assert.equal(V.address('https://studio.example.com/', k, v), '', k); assert.equal(V.address('', 'page-abcd', v), '');
});
test('the address a link is built on', () => {
  const https = { href: 'https://studio.example.com/app/?x=1#page-abcd?view=a', protocol: 'https:' }, own = 'https://own.example.com/app';
  assert.equal(V.base(https), 'https://studio.example.com/app/'); assert.equal(V.base({ href: 'http://studio.example.com/#home', protocol: 'http:' }), 'http://studio.example.com/'); assert.equal(V.base({ href: 'file:///c/a%20b.html#x?y', protocol: 'file:' }), 'file:///c/a%20b.html');
  assert.equal(V.base({ ...https, file: true, own }), '');                                            // a downloaded file
  assert.equal(V.base({ ...https, inClaude: true, own }), own); for (const protocol of ['blob:', 'x-https:', 'https:x', 'httpss:', '', undefined]) assert.equal(V.base({ href: 'x', protocol, own }), own);      // inside another app: the company's own
  assert.equal(V.base({ ...https, inClaude: true, own: '' }), ''); assert.equal(V.base({ protocol: 'https:' }), ''); assert.equal(V.base(null), ''); assert.equal(V.base(), '');
});
test('a page that has not got the home of the code writes no link and reads none', () => {
  const N = links({ anywhere: false }); assert.equal(N.code(whole), ''); assert.equal(N.address('https://studio.example.com/', 'page-abcd', whole), ''); assert.equal(N.read(CODE), null); assert.equal(N.base({ protocol: 'blob:', own: 'https://own.example.com/' }), '');
  assert.equal(N.base({ href: 'https://studio.example.com/#x', protocol: 'https:' }), 'https://studio.example.com/'); assert.deepEqual(N.clean(whole), V.clean(whole));
  N.on.anywhere = true; assert.equal(N.code(whole), CODE); assert.ok(N.read(CODE));                   // it is looked for at each asking: one that comes later is found
});
test('whatever stands in a code is cleaned again as it is read', () => {
  const by = (v: unknown) => told(() => v).read('x');
  assert.deepEqual(by({ x: 1, t: 'a\u0001', f: { F: { '1a': ['x'], d0: ['y'] } } }), { f: { months: [], F: { d0: ['y'] } }, t: 'a ' }); assert.equal(by(null), null); assert.equal(by('text'), null); assert.equal(V.read('e'), null); for (const s of [null, 5, undefined, '', {}]) assert.equal(V.read(s), null);
});
