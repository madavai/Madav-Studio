// What an older build wrote must be read by this one, and the other way round: each form that is kept, or stands in somebody's web page, letter by letter. A line here changes only with a way for what is kept already, and the owner's yes.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SIZES, address, atWeb, baseOf, clean, code, here, pack, read, snippet, sourceLinks, unpack } from '../src/index.ts';
import { handed } from './handed.ts';

const L = sourceLinks(handed()), one = String.fromCharCode(1);
const tile = { from: 'page-ab12', kpi: { m: 'm0', t: 'Coûts 地域 😀' }, name: 'Coûts "A" & <b> 😀' };
const CODE = 'eyJmcm9tIjoicGFnZS1hYjEyIiwia3BpIjp7Im0iOiJtMCIsInQiOiJDb8O7dHMg5Zyw5Z-fIPCfmIAifSwibmFtZSI6IkNvw7t0cyBcIkFcIiAmIGIg8J-YgCJ9';

test("a tile's address and its code", () => {
  assert.equal(address('https://studio.example.com/app/?x=1#home', tile), `https://studio.example.com/app/?tile=${CODE}`); assert.equal(code(tile), CODE);
  assert.equal(here(`?a=1&tile=${CODE}`), CODE); assert.deepEqual(read(CODE), { from: 'page-ab12', kpi: { m: 'm0', t: 'Coûts 地域 😀' }, name: 'Coûts "A" & b 😀' });
  assert.equal(code({ from: 'page-ab12', std: 'cost' }), 'eyJmcm9tIjoicGFnZS1hYjEyIiwic3RkIjoiY29zdCJ9');
  assert.equal(JSON.stringify(clean({ name: 'N', kpi: { b: 1, a: 2 }, from: 'x1', more: 1 })), '{"from":"x1","kpi":{"b":1,"a":2},"name":"N"}');
});
test('nothing but plain values goes into an address', () => {
  assert.deepEqual(clean({ from: 'x1', kpi: { a: 1, f: () => 1, s: Symbol('s'), n: 1e400, l: [() => 1, 2], 'b c': 3, '<b>': 4 } }), { from: 'x1', kpi: { a: 1, l: [2] } }); assert.equal(clean(() => 1), null);
});
test('the letters of a code are these 64, in this order', () => {
  const all = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  assert.equal(pack(Array.from({ length: 12 }, (_, i) => i * 7)), 'WzAsNywxNCwyMSwyOCwzNSw0Miw0OSw1Niw2Myw3MCw3N10'); for (const c of all) assert.notEqual(unpack(`In${c}hIg`), undefined);
  for (const c of '+/= %') assert.equal(unpack(`W${c}E`), null); assert.deepEqual([...all].map((_, i) => Buffer.from([i << 2]).toString('base64url')[0]).join(''), all);
});
test('every letter goes there and back, of one, two, three and four bytes', () => {
  for (const s of ['', 'a', '\u007f\u0080\u07ff\u0800\uffff', '\u{10000}\u{10ffff}', 'Ω я ש ش ह 中 한 😀']) { assert.equal(pack(s), Buffer.from(JSON.stringify(s)).toString('base64url')); assert.equal(unpack(pack(s)), s); }
  for (const s of ['\ud83d', '\udc00', 'x\ud83dx']) assert.equal(unpack(pack(s)), s);      // half a letter, as a cut text can end
});
test('a link to a view is written and read by the same letters', () => {
  assert.equal(pack({ v: 1, f: { d0: ['地域'] } }), 'eyJ2IjoxLCJmIjp7ImQwIjpbIuWcsOWfnyJdfX0'); assert.deepEqual(unpack('eyJ2IjoxLCJmIjp7ImQwIjpbIuWcsOWfnyJdfX0'), { v: 1, f: { d0: ['地域'] } }); assert.equal(unpack('eyJ2'), null);
});
test('a description holds 6,000 letters at most, a code twice as many', () => {
  const of = (n: number) => ({ from: 'x1', kpi: Object.fromEntries(Array.from({ length: 15 }, (_, i) => [`k${i}`, 'z'.repeat(i < 14 ? 400 : n)])) }), len = (n: number) => JSON.stringify(of(n).kpi).length, short = 6000 - len(0);
  assert.equal(len(short), 6000); assert.ok(clean(of(short))); assert.equal(clean(of(short + 1)), null); assert.ok(read(code(of(short)))); assert.equal(read('A'.repeat(12001)), null);
});
test('the three sizes, in pixels, and every letter of the pasted code', () => {
  assert.deepEqual(SIZES, [['s', 'Small', 360, 240], ['m', 'Medium', 560, 360], ['l', 'Large', 800, 480]]);
  assert.equal(snippet('https://studio.example.com/app/', tile, 'l'), `<iframe src="https://studio.example.com/app/?tile=${CODE}" title="Coûts &quot;A&quot; &amp; b 😀" width="800" height="480" style="border:0;max-width:100%" loading="lazy"></iframe>`);
  assert.equal(snippet('https://studio.example.com/', { from: 'page-ab12', std: 'cost' }), '<iframe src="https://studio.example.com/?tile=eyJmcm9tIjoicGFnZS1hYjEyIiwic3RkIjoiY29zdCJ9" title="A live chart" width="560" height="360" style="border:0;max-width:100%" loading="lazy"></iframe>');
  assert.match(snippet('https://x.example/', tile, 's'), / width="360" height="240" /); assert.equal(snippet('https://x.example/', {}, 's'), '');
});
test('only at its web address is the app offered, or under its own address from Settings', () => {
  assert.ok(atWeb({ protocol: 'https:' })); for (const o of [{ protocol: 'http:' }, { protocol: 'https:', file: true }, { protocol: 'https:', inClaude: true }, null]) assert.equal(atWeb(o), false);
  assert.equal(baseOf({ own: ' https://s.example:8443/app ', protocol: 'file:' }), 'https://s.example:8443/app'); assert.equal(baseOf({ own: 'https://s.example/?q', protocol: 'https:', origin: 'https://o.example', path: '/p' }), 'https://o.example/p');
});

test('what is not written by this part is read as nothing, or as it always was', () => {
  assert.equal(unpack('MTIz'), 123); assert.equal(unpack('MTIz='), null); assert.equal(unpack(pack('\u{50000}\u{9abcd}')), '\u{50000}\u{9abcd}');
  const bytes = (...b: number[]): string => Buffer.from([34, ...b, 34]).toString('base64url'); assert.equal(unpack(bytes(0xc0, 0xa1)), '!'); assert.equal(unpack(bytes(0xbf)), '\u00bf'); assert.equal(unpack(bytes(0xc1, 0x81)), 'A');
});
test('a code of 12,000 letters is read and one of more is not, though a description in letters of three bytes can be written so long', () => {
  const of = (wide: number, thin: number) => ({ from: 'x1', kpi: Object.fromEntries([...Array.from({ length: 15 }, (_, i) => [`k${i}`, '地'.repeat(Math.min(200, Math.max(0, wide - i * 200)))]), ['z', 'z'.repeat(thin)]]) });
  const long = of(2900, 150), bytes = (o: unknown) => Buffer.byteLength(JSON.stringify(clean(o))), at = of(2900, 150 + 9000 - bytes(long)); assert.equal(bytes(at), 9000); assert.equal(code(at).length, 12000); assert.ok(read(code(at)));
  const more = of(3000, 300); assert.ok(code(more).length > 12000 && JSON.stringify(more.kpi).length < 6000); assert.equal(read(code(more)), null);
});
test('every sign a web page reads otherwise is escaped, each time it stands there', () => {
  assert.equal(snippet('https://x.example/<a><b>&"&"', { from: 'x1', std: 's', name: 'a & b & "c" "d"' }, 's'), '<iframe src="https://x.example/&lt;a&gt;&lt;b&gt;&amp;&quot;&amp;&quot;?tile=eyJmcm9tIjoieDEiLCJzdGQiOiJzIiwibmFtZSI6ImEgJiBiICYgXCJjXCIgXCJkXCIifQ" title="a &amp; b &amp; &quot;c&quot; &quot;d&quot;" width="360" height="240" style="border:0;max-width:100%" loading="lazy"></iframe>');
});

// ---- what is kept with a source
const rec = (more: Record<string, unknown> = {}) => ({ title: 'Price list', cols: ['month', 'd0', 'm0'], labels: { month: 'Month', d0: 'Region', m0: 'Price' }, sums: ['m0'], dims: { d0: ['North'] }, rows: [], ...more });

test('`reads`: what a formula reads, its keys in this order, a sheet read by its cells under "!"', () => {
  const recs = { cd34: rec(), ef56: rec({ title: 'Rates' }) }, d = rec();
  assert.equal(JSON.stringify(L.readsOf([{ c: 2, to: 'cd34', key: 'm0' }, { c: 1, to: 'ef56', key: '!' }, { c: 2, to: 'cd34', key: 'm0' }], ['Month', 'Region', 'Price'], d, 'ab12', recs)),
    '[{"at":"m0","to":"cd34","key":"m0","name":"Price list","head":"Price"},{"at":"d0","to":"ef56","key":"!","name":"Rates","head":"!"}]');
  assert.equal(JSON.stringify(L.known([{ at: 'm0', to: 'ef56', key: '!' }], recs, () => ({ tab: 'Rates', book: 'bk01bk01bk01bk' }))), '[{"at":"m0","to":"ef56","key":"!","name":"Rates","head":"!","tab":"Rates","book":"bk01bk01bk01"}]');
  assert.deepEqual(L.needs('ab12', { ab12: rec({ reads: [{ at: 'm0', to: 'cd34', key: 'm0' }], links: [{ id: 'l1', to: 'ef56', a: 'd0', b: 'd0' }] }), ...recs }), ['ab12', 'ef56', 'cd34']);
});
test('a loop is kept out of `reads`', () => {
  const recs = { ab12: rec(), cd34: rec({ reads: [{ at: 'm0', to: 'ef56', key: 'm0' }] }), ef56: rec({ reads: [{ at: 'm0', to: 'ab12', key: 'm0' }] }) };
  assert.ok(L.loops('ab12', 'cd34', recs)); assert.deepEqual(L.readsOf([{ c: 2, to: 'cd34', key: 'm0' }], ['a', 'b', 'c'], rec(), 'ab12', recs), []);
});
test('`keys`: where a column went is followed, twenty times at most, and a ring of them ends', () => {
  const long = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`k${i}`, `k${i + 1}`]));
  assert.equal(L.keyNow({ cols: ['k20'], keys: long }, 'k0'), 'k20'); assert.equal(L.keyNow({ cols: ['k21'], keys: long }, 'k0'), ''); assert.equal(L.keyNow({ cols: ['z'], keys: { a: 'b', b: 'a' } }, 'a'), '');
});
test('`called`: the names before, the newest first, twenty at most; none where no name changed', () => {
  const was = rec({ called: Array.from({ length: 20 }, (_, i) => ({ d0: `Name ${i}` })) }), now = L.calledNext(was, rec({ labels: { month: 'Month', d0: 'Area', m0: 'Price' } }));
  assert.equal(now.called.length, 20); assert.equal(JSON.stringify(now.called.slice(0, 2)), '[{"d0":"Region"},{"d0":"Name 0"}]'); assert.ok(!('called' in L.calledNext(rec(), rec())));
});
test('`names`: a rename is kept beside the heading of the file, which stays', () => {
  const d = rec({ names: { d0: { from: 'Region', to: 'Area' }, 'bad key': { from: 'x', to: 'y' } } }), r = L.renamed(d);
  assert.deepEqual(L.names(d), { d0: { from: 'Region', to: 'Area' } }); assert.equal(JSON.stringify(r.labels), '{"month":"Month","d0":"Area","m0":"Price"}'); assert.deepEqual(r.filed, { d0: 'Region' });
  assert.deepEqual(Object.keys(r), [...Object.keys(d), 'filed']); assert.equal(d.labels.d0, 'Region'); assert.equal(L.renamed(rec({ names: { d0: { from: 'Other', to: 'Area' } } })).labels.d0, 'Region');
});
test('`links` and `calc`: what a dashboard had of its own becomes its source\'s, with the keys in their order and every tile brought along', () => {
  const base = { title: 'S', cols: ['d0'], calc: [{ id: 'c1', kind: 'calc', a: 'm0', b: 'm1', op: '-', name: 'Margin' }], links: [{ id: 'l1', to: 'cd34', a: 'd0', b: 'd0' }] };
  const own = { of: 'ab12', title: 'Board', calc: [{ id: 'c1', kind: 'calc', a: 'm0', b: 'm1', op: '/', name: 'Margin' }], calcN: 1, links: [{ id: 'l1', to: 'ef56', a: 'd1', b: 'd0' }], filters: ['fc1', 'd0'], charts: [{ m: 'jl1_m0', g: ['fc1'] }] };
  assert.equal(JSON.stringify(L.adopt(base, own)), '{"base":{"title":"S","cols":["d0"],"calc":[{"id":"c1","kind":"calc","a":"m0","b":"m1","op":"-","name":"Margin"},{"id":"c2","kind":"calc","a":"m0","b":"m1","op":"/","name":"Margin (Board)"}],'
    + '"links":[{"id":"l1","to":"cd34","a":"d0","b":"d0"},{"id":"l1b","to":"ef56","a":"d1","b":"d0"}],"calcN":2},"own":{"of":"ab12","title":"Board","filters":["fc2","d0"],"charts":[{"m":"jl1b_m0","g":["fc2"]}]},"keys":{"fc1":"fc2","jl1_":"jl1b_"},"moved":true}');
  assert.equal(JSON.stringify(L.rekey({ b: 1, d0: 'd0', a: ['jl1_x', 'jl2_x'] }, { d0: 'd9', jl1_: 'jl9_' })), '{"b":1,"d9":"d9","a":["jl9_x","jl2_x"]}');
});
test("`source.shape`: five letters for the columns, five for the rows, of ten by chance", () => {
  const r = 'q1w2e3r4t5'; assert.equal(L.shapeNext('abcde12345', 0, r), 'abcde12345'); assert.equal(L.shapeNext('abcde12345', 1, r), 'abcdeq1w2e'); assert.equal(L.shapeNext('abcde12345', 2, r), '3r4t5q1w2e'); assert.equal(L.shapeNext('abcde12345', 3, r), '3r4t5q1w2e');
  assert.equal(L.shapeNext('', 1, r), '00000q1w2e'); assert.equal(L.shapeNext('', 2, 'AB'), '0000000000'); assert.equal(L.shapeOf({ source: { shape: 'abcdefghijklmnop' } }), 'abcdefghijkl'); assert.equal(L.shapeOf({}), '');
});
test('`source.past`: the last eight shapes an address may be written for, with the rows it may not read', () => {
  const p = Array.from({ length: 9 }, (_, i) => ({ w: `w${i}`, out: [i] })), n = L.pastNext(p, 'now', [20, 3]);
  assert.equal(n.length, 8); assert.equal(JSON.stringify(n.slice(-2)), '[{"w":"w8","out":[3,8,20]},{"w":"now","out":[3,20]}]');
  assert.ok(L.pastFits(n, 'now', [4, 19, 0, 1])); for (const B of [[3, 4, 0, 1], [1, 3, 0, 1], [19, 20, 0, 1]]) assert.equal(L.pastFits(n, 'now', B), false); assert.equal(L.pastFits(n, 'other', [1, 1, 0, 0]), false);
});
test('two headings are one by their letters and digits alone, accents kept', () => {
  for (const [a, b] of [['Cost (USD)', 'cost_usd'], ['Re\u00adgion', ' region '], ['E\u0301tat', 'état'], ['Budget-2025.', 'BUDGET 2025'], ['地域', '「地域」']] as const) assert.equal(L.header(a), L.header(b)); assert.notEqual(L.header('Etat'), L.header('État'));
  assert.equal(L.tidy(`  a\u200b  <b>${one} c ${'x'.repeat(70)}`), `a b c ${'x'.repeat(54)}`);
});
test('the sentences said to a person', () => {
  assert.equal(L.followsSaid(['Jan'], ['North'], 1), 'When you save, the tab Jan follows. So does the dashboard North. So does 1 chart on a slide or another page.');
  assert.equal(L.followsSaid(['A', 'B', 'C', 'D'], ['N', 'S'], 2, true), 'When you save, the data sources A, B and 2 more follow. So do the dashboards N and S. So do 2 charts on slides or other pages.');
  assert.equal(L.stoodSaid({ went: 1, by: ['Year', 'Name'], twice: '“Total”' }), 'In the newer file not every row stands where it stood. Its rows are named by “Year, Name”, because “\'Total\'” stands more than once. Give each row a name of its own, and a newer file is followed. Write the formula again.');
  assert.equal(L.stoodSaid({ went: 1, by: null, twice: 'Total' }), 'In the newer file not every row stands where it stood. Nothing names its rows, because “Total” stands more than once. Give each row a name of its own, and a newer file is followed. Write the formula again.'); assert.equal(L.stoodSaid({ went: 3 }), '');
  assert.deepEqual(L.naming([{ key: 'd0', label: 'Region' }, { key: 'm0', label: 'Cost' }], 'm0', ' re-gion '), { t: 're-gion', why: 'This data source already has a column Region.' }); assert.equal(L.naming([], 'd0', '=A1').why, 'Give the column a name.');
  assert.equal(L.needed({ dashboards: [{ name: 'North', charts: ['Cost'] }], places: [] }), 'The chart “Cost” on North would lose this column.'); assert.equal(L.needed({ dashboards: [{ name: 'North', charts: [], views: ['Mine'] }], places: [] }), 'The saved view “Mine” of North would lose this column.');
});
