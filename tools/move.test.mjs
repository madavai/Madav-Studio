// The routine of a move (tools/move.mjs): the cut, the carrying, what is refused and why, and that nothing else changes.
// All of it on small copies made here, with the old Studio's own programs and with real files of "Figures and dates". Nothing real is touched.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { bridgeProblems, buildBridge, carriedOf, carryProblems, CARRIED, freshList, LIST, listText, OLD, PAGE, pageText, writeBridge } from './bridge.mjs';
import { homeName, madeForACut, move, remembers, rowsOf, told } from './move.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const gone = [];
after(() => gone.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));
const real = (file) => fs.readFileSync(path.join(root, file), 'utf8');

// A joined script of three files, a closed one, one that asks them all, and a part to move into.
const HEAD = `(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, seen = 0, bag = {};
  // twice and half
  function twice(x) { return x * 2; }
  function half(x) { return x / 2; }
  var STEP = 5;
  function step(x) { return x + STEP; }
  P.sums = {};
  seen = twice(1);
`;
const MID = `  function report(x) { return [twice(x), half(x), step(x), seen].join(" "); }
  function area(w) { return w * w; }
  P.sums.area = area;
  P.sums.all = function (k) { return bag[k] || P[k]; };
`;
const FOOT = `  P.report = report;
})();
`;
const CLOSED = `(function () {
  var P = window.PORTAL, last = 3;
  function word(x) { return "<" + x + ">"; }
  function pair(x) { return word(x) + last; }
  P.closed = { word: word, pair: pair };
})();
`;
const ASKS = 'window.PORTAL.ask = function () { var P = window.PORTAL; return [P.report(8), P.sums.area(3), P.closed.pair("a")].join(" | "); };\n';
const ANSWER = '16 4 13 2 | 9 | <a>3';
const row = (file, part, cuts = 'none') => `| \`templates/${file}\` | What it does. | \`packages/${part}\` | ${cuts} | no |`;
const PLAN = (rows) => `# 900. A move for the test\n\n## What we agreed\n\nThe move list:\n\n${rows.join('\n')}\n\nA piece is first cut out.\n\n## Why you want it\n\nNone.\n`;
const take = (n, file, lines, to, what = 'a piece', more = '') => `${n}. Take \`old-studio/templates/${file}\`, ${lines} (about 9 lines): ${what}.\n   Put into \`packages/ground-small/src/${to}\`.${more}`;
const ROWS = [take(1, 'sums/head.js', 'lines 4-6', 'head-twice.ts', 'twice and half'), take(2, 'sums/mid.js', 'lines 2', 'mid-area.ts', 'the area'), take(3, 'closed.js', 'lines 3', 'closed-word.ts', 'a word')];

function project({ rows = ROWS, files = {}, extra = [], table = [] } = {}) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-small-move-')));
  gone.push(dir);
  const at = (f) => path.join(dir, f);
  const put = (f, t) => { fs.mkdirSync(path.dirname(at(f)), { recursive: true }); fs.writeFileSync(at(f), t); };
  fs.cpSync(path.join(root, 'old-studio/engine'), at('old-studio/engine'), { recursive: true, filter: (f) => !/__pycache__|state-/.test(f) });
  const all = { 'sums/head.js': HEAD, 'sums/mid.js': MID, 'sums/foot.js': FOOT, 'closed.js': CLOSED, 'asks.js': ASKS, ...files };
  for (const [f, t] of Object.entries(all)) put(`${OLD}/${f}`, t);
  const line = (f) => `    { "script": "${f.replace('.js', '')}", "files": [ { "file": "${f}" } ] }`;
  put('old-studio/engine/scripts.json', `{
  "page": [
    { "script": "sums", "handed": 10, "files": [
      { "file": "sums.js", "parts": [
        { "file": "sums/head.js" },
        { "file": "sums/mid.js" },
        { "file": "sums/foot.js" }
      ] }
    ] },
${['closed.js', ...extra, 'asks.js'].map(line).join(',\n')}
  ],
  "beside": []
}
`);
  put(`${OLD}/shell.html`, ['sums.js', 'closed.js', ...extra, 'asks.js'].map((f) => `<script id="${f.replace('.js', '')}">\n/*@include ${f}*/\n</script>\n`).join(''));
  for (const args of [['scripts', '--write'], ['doors', '--write', 'sums/head.js', 'sums/mid.js', 'sums/foot.js']]) {
    const r = spawnSync('python3', ['-B', '-m', `engine.${args[0]}`, ...args.slice(1)], { cwd: at('old-studio'), encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
  }
  put('apps/bridge/src/index.ts', real('apps/bridge/src/index.ts'));
  put('apps/bridge/package.json', real('apps/bridge/package.json'));
  put('packages/ground-small/package.json', '{ "name": "@madav-studio/ground-small", "version": "0.0.0", "type": "module", "exports": { ".": "./src/index.ts" } }\n');
  fs.mkdirSync(at('node_modules/@madav-studio'), { recursive: true });
  fs.symlinkSync('../../packages/ground-small', at('node_modules/@madav-studio/ground-small'));
  put('.gitignore', 'node_modules\n__pycache__\n');
  put('docs/plan/900-a-move-for-the-test.md', PLAN(rows));
  put('docs/reference/where-every-file-goes.md', `# Where\n\n| What | How many |\n|---|---|\n| Rows, one a file of the folder | 1,005: the files |\n| Files that go to a part of the tiers | 5 |\n| Files that have moved | 0 |\n
| File | What it does | Where it goes | Stretches that go elsewhere | Moved |\n|---|---|---|---|---|\n${[row('asks.js', 'tool-x'), row('closed.js', 'tool-x', '`ground-small`: a word (lines 3)'), ...table,
    row('sums/head.js', 'tool-x', '`ground-other`: more (lines 7); `ground-small`: twice and half (lines 4-6)'), row('sums/mid.js', 'tool-x', '`ground-small`: the area (lines 2)')].join('\n')}\n`);
  const list = freshList(dir);
  put(LIST, listText(list));
  put(PAGE, pageText(list));
  const git = (...args) => { const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: dir, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); };
  git('init', '-q');
  const keep = () => { git('add', '-A'); git('commit', '-qm', 'kept', '--allow-empty'); };
  keep();
  return { dir, put, keep, text: (f) => fs.readFileSync(at(f), 'utf8'), old: (f) => fs.readFileSync(at(`${OLD}/${f}`), 'utf8'), there: (f) => fs.existsSync(at(f)),
    go: (o = {}) => move(dir, 900, { page: false, ...o }) };
}
// Every file of a folder with its bytes, git's own and the outside ones left out.
function all(dir) {
  const out = {};
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (['.git', 'node_modules', '__pycache__'].includes(e.name)) continue; const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else out[path.relative(dir, f)] = fs.readFileSync(f).toString('base64'); } };
  walk(dir);
  return out;
}
const differ = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((f) => a[f] !== b[f]).sort();
// The page: its scripts in the list's order, a joined one from its parts, run as a browser runs them.
function page(c, ask = 'PORTAL.ask()') {
  const context = vm.createContext({});
  vm.runInContext('var window = this;', context);
  for (const s of JSON.parse(c.text('old-studio/engine/scripts.json')).page) {
    vm.runInContext(s.files.map((f) => (f.parts ? f.parts.map((p) => c.old(p.file)).join('') : c.old(f.file))).join('\n'), context, { filename: s.script });
  }
  return vm.runInContext(ask, context);
}
const PIECES = {
  'index.ts': "export { half, twice } from './head-twice.ts';\nexport { area } from './mid-area.ts';\nexport { word } from './closed-word.ts';\n",
  'head-twice.ts': 'export const twice = (x: number): number => x * 2;\nexport const half = (x: number): number => x / 2;\n',
  'mid-area.ts': 'export const area = (w: number): number => w * w;\n',
  'closed-word.ts': 'export const word = (x: string): string => `<${x}>`;\n',
};
const written = (c, pieces = PIECES) => { for (const [f, t] of Object.entries(pieces)) c.put(`packages/ground-small/src/${f}`, t); };
const refused = async (c, o, ...sentences) => {
  const before = all(c.dir);
  const out = await c.go(o);
  assert.ok(out.refused.length, `it is refused: ${told(out)}`);
  for (const s of sentences) assert.match(out.refused.join('\n'), s);
  assert.deepEqual(differ(before, all(c.dir)), [], 'and nothing changed');
  assert.match(told(out), /\nSomething is left for the worker: \d+ refused, \d+ to do\.$/);
  return out;
};
const one = (file, lines, text) => project({ rows: [take(1, file, `lines ${lines}`, 'piece.ts')], files: { [file]: text }, extra: ['closed.js', 'asks.js', 'sums/head.js', 'sums/mid.js'].includes(file) ? [] : [file] });

test('every row of every step that moves files is read from the plan', () => {
  let rows = 0;
  for (const f of fs.readdirSync(path.join(root, 'docs/plan'))) {
    const text = real(`docs/plan/${f}`);
    if (!/\nThe move list:\n/.test(text)) continue;
    const list = /\nThe move list:\n([\s\S]*?)\n## /.exec(text)[1];
    const got = rowsOf(text, +f.slice(0, 3));
    assert.deepEqual(got.map((r) => r.n), [...list.matchAll(/^(\d+)\. Take /gm)].map((m) => +m[1]), f);
    assert.equal(got.reduce((n, r) => n + r.first.length, 0), (list.replace(/\s+/g, ' ').match(/lines [\d,\- and]+ into `/g) ?? []).length, `${f}: every stretch that is cut out first`);
    rows += got.length;
  }
  assert.ok(rows > 600, `${rows} rows`);
  const [exact, stamp] = rowsOf(real('docs/plan/031-figures-and-dates-move-2-of-2.md'), 31);
  assert.deepEqual([exact.from, exact.lines, exact.to, exact.first], ['old-studio/templates/exact.js', null, 'packages/ground-figures/src/exact.ts', [{ lines: [[37, 54]], into: 'old-studio/templates/exact.for-ground-counting.js' }]]);
  assert.equal(stamp.n, 2);
});

test('the cut: a file of its own beside the old one, both doors true, the page the same, and no other file touched', async () => {
  const c = project();
  const before = all(c.dir);
  assert.equal(page(c), ANSWER);
  const out = await c.go({ rows: [1] });
  assert.deepEqual(out.refused, []);
  assert.match(c.old('sums/head-twice.js'), /^ {2}\/\* DOOR:[^\n]*\n {2}offers: half, twice\n {2}\*\/\n {2}\/\/ Cut out of sums\/head\.js \(step 900, tools\/move\.mjs\): twice and half\. What it does is not changed\.\n {2}\/\/ twice and half\n {2}function twice\(x\) \{ return x \* 2; \}\n {2}function half\(x\) \{ return x \/ 2; \}\n$/);
  assert.doesNotMatch(c.old('sums/head.js'), /function twice|function half/);
  assert.match(c.old('sums/head.js'), /uses head-twice\.js: twice/);
  assert.match(c.old('sums/mid.js'), /uses head-twice\.js: half, twice/);
  assert.deepEqual(JSON.parse(c.text('old-studio/engine/scripts.json')).page[0].files[0].parts.map((p) => p.file), ['sums/head.js', 'sums/head-twice.js', 'sums/mid.js', 'sums/foot.js']);
  assert.equal(page(c), ANSWER, 'the page answers as before');
  // mid.js: its door alone. Every other file byte for byte.
  const below = (t) => t.replace(/^\s*\/\* DOOR[\s\S]*?\*\/\n/, '');
  assert.equal(below(c.old('sums/mid.js')), MID);
  const changed = ['docs/reference/where-every-file-goes.md', 'old-studio/engine/scripts.json', `${OLD}/sums/head-twice.js`, `${OLD}/sums/head.js`, `${OLD}/sums/mid.js`, `${OLD}/sums/parts.txt`].sort();
  assert.deepEqual(differ(before, all(c.dir)), changed);
  assert.deepEqual(out.changed, changed, 'and it says which');
  assert.match(told(out), /Left for the worker:\n {2}- write packages\/ground-small\/src\/head-twice\.ts, and offer through packages\/ground-small\/src\/index\.ts: half, twice\./);
  assert.match(told(out), /\nSomething is left for the worker: 0 refused, 1 to do\.$/);
  const again = await c.go({ rows: [1] });
  assert.deepEqual([again.did, again.changed], [[], []], 'a second run changes nothing');
});

test('the whole routine: cut, carried, marked; the page answers as before; a second run changes nothing', async () => {
  const c = project();
  await c.go();
  assert.equal(page(c), ANSWER, 'after the cut');
  written(c);
  const before = all(c.dir);
  const out = await c.go();
  assert.deepEqual([out.refused, out.left.filter((s) => !/npm install/.test(s))], [[], []], told(out));
  assert.equal(page(c), ANSWER, 'after the move');
  assert.equal(page(c, 'PORTAL.cutSumsHeadTwice.twice.toString()'), 'function(x) { return x * 2 }', 'and what answers is the part');
  assert.equal(c.text(`${CARRIED}/sums-head-twice.ts`), "// What the old script sums/head-twice.js offered, and where each name comes from now.\nimport { half, twice } from '@madav-studio/ground-small';\n\nexport const names = { cutSumsHeadTwice: { half, twice } };\n");
  assert.match(c.text(`${CARRIED}/sums-mid-area.ts`), /names = \{ cutSumsMidArea: \{ area \} \};/);
  assert.match(c.text(`${CARRIED}/closed-word.ts`), /names = \{ cutClosedWord: \{ word \} \};/);
  assert.match(c.old('closed.js'), /\n {2}function word\(x\) \{ return window\.PORTAL\.cutClosedWord\.word\.apply\(this, arguments\); \}\n {2}function pair/);
  for (const f of ['sums-head-twice.js', 'sums-mid-area.js', 'closed-word.js']) assert.match(c.old(f), /^\/\/ Made by tools\/bridge\.mjs from/);
  assert.match(c.old('sums/mid.js'), /\n {2}P\.sums\.area = area;\n/, 'the line that hangs it stays where it was, at its old moment');
  // Each stands before the script that asks it, and a downloaded file that carries the script carries them too.
  const rows = JSON.parse(c.text('old-studio/engine/scripts.json')).page;
  assert.deepEqual(rows.map((s) => s.files.map((f) => f.file).join('+')), ['sums-head-twice.js', 'sums-mid-area.js', 'sums.js', 'closed-word.js+closed.js', 'asks.js']);
  assert.deepEqual(rows.slice(0, 3).map((s) => s.handed), [9, 8, 10]);
  const python = (m) => spawnSync('python3', ['-B', '-m', m, ...(m === 'engine.scripts' ? ['--check'] : [])], { cwd: path.join(c.dir, 'old-studio'), encoding: 'utf8' });
  for (const m of ['engine.scripts', 'engine.doors']) assert.equal(python(m).status, 0, python(m).stdout);
  assert.deepEqual(await bridgeProblems(c.dir), []);
  // The list of where every file goes: its own rows alone.
  const list = c.text('docs/reference/where-every-file-goes.md');
  assert.match(list, /`ground-other`: more \(lines 7\); `ground-small`: twice and half \(lines 4-6\) \(moved, step 900\) \| no \|/);
  assert.match(list, /\| `templates\/sums-head-twice\.js` \| Cut out of `sums\/head\.js`: twice and half\. \| `packages\/ground-small` \| none \| step 900, to `packages\/ground-small\/src\/head-twice\.ts` \|\n\| `templates\/sums-mid-area\.js`/);
  assert.match(list, /1,008: the files, and 3 that step 900 cut out \|/);
  assert.match(list, /Files that have moved \| 3 \|/);
  assert.ok(list.includes(`\n${row('asks.js', 'tool-x')}\n`), 'the row of a file nobody named is as it was');
  assert.deepEqual(differ(before, all(c.dir)), out.changed, 'it says every file it changed');
  assert.ok(!out.changed.some((f) => f.startsWith('packages/') || f.endsWith('asks.js') || f.endsWith('foot.js')));
  const kept = all(c.dir);
  const again = await c.go();
  assert.deepEqual([again.did, again.changed, again.refused], [[], [], []], told(again));
  assert.deepEqual(differ(kept, all(c.dir)), []);
});

test('a dry run says the same and changes nothing, neither before the piece is written nor after', async () => {
  const c = project();
  for (const at of ['before', 'after']) {
    if (at === 'after') written(c);
    const before = all(c.dir);
    const dry = await c.go({ dry: true });
    assert.deepEqual(differ(before, all(c.dir)), [], at);
    assert.ok(dry.did.length && dry.changed.length);
    assert.match(told(dry, true), /^It would do this:/);
  }
  const dry = await c.go({ dry: true });
  const out = await c.go();
  assert.deepEqual([dry.did, dry.changed], [out.did, out.changed]);
});

// Row 1 to 6 of "How a part is put on the bridge", by hand, for the real exact.js; and the same by the program.
test('a whole file: the same result, byte for byte, as the move by hand that the page describes for exact.js', async () => {
  const text = real('apps/bridge/test/proof/before/exact.js');
  const part = `// @ts-nocheck\n${text.replace(/^PORTAL\.exact = /m, 'export const exact = ')}`;
  assert.match(part, /\nexport const exact = \(function/);
  const setting = { rows: ['1. Take `old-studio/templates/exact.js`, the whole file (about 78 lines): Adds figures exactly.\n   Put into `packages/ground-small/src/exact.ts`.'], files: { 'exact.js': text, 'asks2.js': 'window.PORTAL.ask = function () { var x = window.PORTAL.exact; return [x.add(0.1, 0.2), x.plain(1234.5), x.pct(12.34)].join(" "); };\n' }, extra: ['exact.js', 'asks2.js'], table: [row('exact.js', 'ground-small')] };
  const [hand, tool] = [project(setting), project(setting)];
  const ask = 'PORTAL.ask2()';
  for (const c of [hand, tool]) { c.put(`${OLD}/asks2.js`, c.old('asks2.js').replace('.ask =', '.ask2 =')); const list = freshList(c.dir); c.put(LIST, listText(list)); c.put(PAGE, pageText(list)); written(c, { 'index.ts': "export { exact } from './exact.ts';\n", 'exact.ts': part }); c.keep(); }
  const answer = page(hand, ask);
  fs.rmSync(path.join(hand.dir, OLD, 'exact.js'));
  hand.put(`${CARRIED}/exact.ts`, "import { exact } from '@madav-studio/ground-small';\n\nexport const names = { exact };\n");
  const list = freshList(hand.dir);
  assert.deepEqual(carryProblems(list, carriedOf(hand.dir)), []);
  hand.put(LIST, listText(list));
  hand.put(PAGE, pageText(list));
  writeBridge(hand.dir, await buildBridge(hand.dir, list, carriedOf(hand.dir)));
  const out = await tool.go();
  assert.deepEqual(out.refused, []);
  assert.equal(page(tool, ask), answer);
  assert.equal(page(hand, ask), answer);
  assert.ok(out.left.some((s) => /marks the rules/.test(s)), 'and it says what only the worker decides');
  // The papers and the carried file's words are the program's; all that the page is made of is the same.
  assert.deepEqual(differ(all(hand.dir), all(tool.dir)), ['apps/bridge/package.json', `${CARRIED}/exact.ts`, 'docs/reference/where-every-file-goes.md']);
});

test('a real stretch of homeplan.js, a written figure read, answers as before once it is cut and once it is carried', async () => {
  const text = real('apps/bridge/test/proof/before/homeplan.js');
  const at = text.split('\n').findIndex((l) => l.startsWith('  function count(text)')) + 1;
  const c = project({ rows: [take(1, 'homeplan.js', `lines ${at}-${at + 4}`, 'written-figure.ts')], files: { 'homeplan.js': text }, extra: ['homeplan.js'], table: [row('homeplan.js', 'tool-x', `\`ground-small\`: a written figure read (lines ${at}-${at + 4})`)] });
  const ask = 'JSON.stringify(["1,234.50 kg", "none", "€5", null].map(PORTAL.homeplan.count))';
  const answer = page(c, ask);
  assert.match(answer, /"end":1234.5/);
  assert.deepEqual((await c.go()).refused, []);
  assert.match(c.old('written-figure.js'), /SHARED_NAME\.cutWrittenFigure = \{ count: count \};/);
  assert.equal(page(c, ask), answer);
  written(c, { 'index.ts': "export { count } from './written-figure.ts';\n", 'written-figure.ts': `// @ts-nocheck\nexport ${text.split('\n').slice(at - 1, at + 4).join('\n').trim()}\n` });
  assert.deepEqual((await c.go()).refused, []);
  assert.match(c.old('written-figure.js'), /^\/\/ Made by/);
  assert.equal(page(c, ask), answer);
});

test('refused: a stretch that is no whole piece', async () => {
  await refused(one('sums/head.js', '5-99', HEAD), {}, /sums\/head\.js: has no lines 5-99 \(10 lines without its door\)/);
  await refused(one('sums/mid.js', '1', MID.replace('{ return [', '{\n return [')), {}, /sums\/mid\.js, lines 1: the stretch begins or ends inside a function/);
  await refused(one('x.js', '3', '(function () {\n  var a = 1,\n    b = 2;\n  window.PORTAL.x = function () { return a + b; };\n})();\n'), {}, /x\.js, lines 3: the stretch /);
  await refused(one('x.js', '2', '(function () {\n  // only a word\n  window.PORTAL.x = 1;\n})();\n'), {}, /holds no line of code/);
  await refused(one('x.js', '2-3', '(function () {\n  /*app<*/\n  function a() { return 1; }\n  /*>app*/\n  window.PORTAL.x = a;\n})();\n'), {}, /holds a mark of what a downloaded file leaves out/);
});

test('refused: a name declared elsewhere too, and a name put together while the page runs', async () => {
  await refused(one('x.js', '2', '(function () {\n  function a() { return 1; }\n  function a() { return 2; }\n  window.PORTAL.x = a;\n})();\n'), {}, /x\.js, lines 2: a is also declared in x\.js, and a name has one home/);
  await refused(one('sums/mid.js', '4', MID), {}, /sums\/mid\.js, lines 4: a name is put together while the page runs \(`P\[k\]`\)/);
  await refused(one('x.js', '2', '(function () {\n  function a(k) { return window.PORTAL["s" + k]; }\n  window.PORTAL.x = a;\n})();\n'), {}, /put together while the page runs \(`PORTAL\["s"\+k\]`\)/);
});

test('refused: what does not stay the same in a file of its own', async () => {
  await refused(one('closed.js', '4', CLOSED), {}, /closed\.js, lines 4: it uses last, word of the function it stands in, which nothing outside can reach/);
  await refused(one('x.js', '2', '(function () {\n  var a = 1;\n  function up() { a += 1; return a; }\n  window.PORTAL.x = up;\n})();\n'), {}, /a is given another value from outside it/);
  await refused(one('x.js', '2-3', '(function () {\n  var a = 1;\n  function up() { a += 1; return a; }\n  window.PORTAL.x = function () { return up() + a; };\n})();\n'), {}, /a is no function \(a value, a list or an object\), and only a function is handed on by a line/);
  await refused(one('x.js', '2', '(function () {\n  function A() { this.b = 1; }\n  window.PORTAL.x = function () { return new A().b; };\n})();\n'), {}, /A is made with `new`/);
  await refused(one('sums/head.js', '10', HEAD), {}, /sums\/head\.js, lines 10: it gives seen, which is declared outside it, another value/);
  // What the script does as it loads would find a value that is not there yet: `step` runs before the end of its file.
  const early = HEAD.replace('seen = twice(1)', 'seen = step(1)');
  const c = one('sums/head.js', '7-8', early);
  const answer = page(c);
  await refused(c, {}, /something in the rest of its file is done while the script loads, and could find a value of the stretch missing/);
  assert.equal(page(c), answer);
});

test('a thin line is only for a function: a value is never wrapped, nor a function that is set again', async () => {
  const script = (inside, ask) => `(function () {\n  ${inside}\n  window.PORTAL.x = function () { return ${ask}; };\n})();\n`;
  await refused(one('x.js', '2', script('var LIST = [1, 2];', 'LIST[0]')), {}, /LIST is no function \(a value, a list or an object\)/);
  await refused(one('x.js', '2', script('var f = function () { return 1; };', 'f()')), {}, /f is no function/);
  await refused(one('x.js', '2', script('function f() { f = function () { return 2; }; return 1; }', 'f()')), {}, /f is a function that gets another value while the page runs/);
  // Of a joined script too, before anything is cut.
  await refused(one('sums/head.js', '6-7', HEAD), {}, /STEP is no function/);
});

test('the order of loading is proved from the one list, on the page and in a downloaded file, or the piece is refused', async () => {
  // A call at the top of the script, while it is being read: the made script is there before it.
  const c = project();
  written(c);
  assert.match(HEAD, /\n {2}seen = twice\(1\);\n/);
  await c.go();
  assert.equal(page(c), ANSWER);
  // The script it is cut out of is read at once, and one before it waits for the first screen: the new one would come after it.
  const wait = project({ rows: [take(1, 'closed.js', 'lines 3', 'word.ts')] });
  const split = wait.text('old-studio/engine/build/split.py');
  assert.match(split, /\nFIRST = "shell-app"\n[^\n]*\nSOON = \("shell-words",\)\n/);
  wait.put('old-studio/engine/build/split.py', split.replace('"shell-app"', '"sums"').replace('"shell-words"', '"closed"'));
  wait.keep();
  assert.deepEqual((await wait.go({ actions: ['cut'], dry: true })).refused, [], 'in the same script of the page it is read first all the same');
  wait.put('old-studio/engine/scripts.json', wait.text('old-studio/engine/scripts.json').replace('{ "script": "closed", ', '{ "script": "closed", "handed": 20, '));
  spawnSync('python3', ['-B', '-m', 'engine.scripts', '--write'], { cwd: path.join(wait.dir, 'old-studio') });
  wait.keep();
  await refused(wait, {}, /word\.js: it cannot be proved that on the page this file is read before closed\.js, which asks it/);
});

test('what a downloaded file carries, it carries with the piece: by the same way and before it; a stretch marked as left out is refused', async () => {
  const c = project();
  c.put('old-studio/engine/scripts.json', c.text('old-studio/engine/scripts.json').replace('{ "file": "closed.js" }', '{ "file": "closed.js", "viewer": 50 }'));
  c.put(`${OLD}/shell.html`, `${c.old('shell.html')}<script type="text/plain" id="viewer-src">\n/*@include asks2.js*/\n</script>\n`);
  c.put(`${OLD}/asks2.js`, 'window.PORTAL.mine = 1;\n');
  c.put('old-studio/engine/scripts.json', c.text('old-studio/engine/scripts.json').replace('"asks.js" } ] }', '"asks.js" } ] },\n    { "script": "viewer-src", "files": [ { "file": "asks2.js", "viewer": 90 } ] }'));
  const r = spawnSync('python3', ['-B', '-m', 'engine.scripts', '--write'], { cwd: path.join(c.dir, 'old-studio'), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout);
  const list = freshList(c.dir);
  c.put(LIST, listText(list));
  c.put(PAGE, pageText(list));
  c.keep();
  written(c);
  assert.deepEqual((await c.go()).refused, []);
  assert.match(c.old('shell.html'), /viewer-src">\n\/\*@include closed-word\.js\*\/\n\/\*@include closed\.js\*\/\n\/\*@include asks2\.js\*\//);
  assert.match(c.text('old-studio/engine/build/slice.py'), /SCRIPTS = \(\n {4}\("shell-cutsumsmidarea", "sums-mid-area\.js"\),\n {4}\("shell-cutsumsheadtwice", "sums-head-twice\.js"\),\n {4}\("sums", "sums\.js"\)/);
  const marked = CLOSED.replace('  function word', '  /*app<*/\n  function word').replace('  function pair', '  /*>app*/\n  function pair');
  await refused(one('closed.js', '4', marked), {}, /it stands between marks that leave it out of a downloaded file/);
});

test('the files that mark the rules are the same to the program as to the old page builder', () => {
  const named = (file, start) => [...real(file).split(start)[1].split(')')[0].matchAll(/['"]([\w./-]+\.js)['"]/g)].map((m) => m[1]);
  const mine = named('tools/move.mjs', 'const RULED = new Set(');
  assert.ok(mine.includes('exact.js'));
  assert.deepEqual(mine, named('old-studio/engine/build/portal.py', 'RULED = "/*@rules*/", ('));
});

test('a name made for a cut file is seen on the bridge\'s list, and only the program makes one', () => {
  const list = JSON.parse(real(LIST));
  for (const [name, entry] of Object.entries(list.names).filter(([n]) => madeForACut(n))) {
    const files = [...entry.offers, ...entry.moved];
    assert.equal(files.length, 1, `${name}: one cut file`);
    const carried = carriedOf(root).find((c) => c.names.includes(name));
    assert.ok(carried ? homeName(carried.stands) === name : homeName(files[0]) === name && /tools\/move\.mjs\)/.test(real(`${OLD}/${files[0]}`)), `${name} was not made by tools/move.mjs`);
  }
});

test('refused: a file it was not asked about, and a tree that is not clean', async () => {
  const c = project();
  c.put(`${OLD}/asks.js`, `${ASKS}// by hand\n`);
  await refused(c, {}, /^old-studio\/templates\/asks\.js: was changed, and not by this program/);
  c.put(`${OLD}/asks.js`, ASKS);
  c.put('docs/notes.md', 'mine\n');
  await refused(c, {}, /^docs\/notes\.md: was changed, and not by this program/);
  assert.deepEqual((await c.go({ also: ['docs/notes.md'], actions: ['cut'] })).refused, []);
  // What the program wrote is its own only as long as nobody touched it since.
  c.put(`${OLD}/sums/head.js`, `${c.old('sums/head.js')}// by hand\n`);
  await refused(c, { also: ['docs/notes.md'] }, /^old-studio\/templates\/sums\/head\.js: was changed, and not by this program/);
  await refused(project({ rows: ['1. Take `old-studio/engine/company.py`, lines 1-9 (about 9 lines): signs.\n   Put into `packages/ground-small/src/signs.ts`.'] }), {}, /old-studio\/engine\/company\.py: is no script of the old page/);
  await refused(project(), { rows: [7] }, /step 900: has no row 7/);
  await refused(project({ rows: [take(1, 'closed.js', 'lines 3', 'closed.ts')] }), {}, /closed\.js: its stretch would go into a file of the same name/);
  const taken = project({ files: { 'closed-word.js': 'window.PORTAL.mine = 1;\n' }, extra: ['closed-word.js'] });
  await refused(taken, { rows: [3] }, /closed-word\.js: is there already, and was not cut out of closed\.js by this program/);
  const rest = await taken.go({ actions: ['cut'], dry: true });
  assert.deepEqual([rest.refused.length, rest.did.filter((s) => s.startsWith('cut ')).length], [1, 2], 'and the other rows go on');
  written(taken);
  const alone = await refused(taken, { rows: [3] }, /is there already/);
  assert.equal(alone.refused.length, 1, 'and nobody tries to carry a file of another hand');
});

test('refused: lines that no longer hold, until the worker says where the stretch stands today', async () => {
  const stale = project({ rows: [take(1, 'sums/head.js', 'lines 1-2', 'head-twice.ts', 'twice and half', '\n   This file changed after it was read: find the stretch by what it does, not by the line numbers.')] });
  await refused(stale, {}, /the file changed after these lines were read\. .*--lines 1:/);
  assert.deepEqual((await stale.go({ lines: { 1: [[4, 6]] } })).refused, []);
  const twice = project({ rows: [take(1, 'sums/head.js', 'lines 4-5', 'head-twice.ts'), take(2, 'sums/head.js', 'lines 6', 'head-half.ts')] });
  assert.deepEqual((await twice.go({ rows: [1] })).refused, []);
  await refused(twice, {}, /another stretch was cut out of the file since, so the lines have moved/);
  const out = await twice.go({ lines: { 2: [[4, 4]] } });
  assert.deepEqual(out.refused, []);
  assert.match(twice.old('sums/head-half.js'), /\n {2}function half/);
  assert.equal(page(twice), ANSWER);
});

test('refused: the old script stays until the part offers its names, and a carried file names nothing the door does not hold', async () => {
  const c = project();
  await c.go({ rows: [1] });
  written(c, { 'index.ts': "export { twice } from './head-twice.ts';\n", 'head-twice.ts': PIECES['head-twice.ts'] });
  await refused(c, { rows: [1] }, /^packages\/ground-small\/src\/index\.ts: does not offer half, which is asked of sums\/head-twice\.js\. The old script stays/);
  written(c, { 'index.ts': "export { half, twice } from './head-twice.ts';\n" });
  c.put(`${CARRIED}/sums-head-twice.ts`, "import { half, twice } from '@madav-studio/ground-small';\nexport const names = { cutSumsHeadTwice: { half, twice }, third: half };\n");
  await refused(c, { rows: [1] }, /"third" is held neither by the door of sums\/head-twice\.js nor by the list/);
  c.put(`${CARRIED}/sums-head-twice.ts`, "// my own words\nimport { half, twice } from '@madav-studio/ground-small';\nexport const names = { cutSumsHeadTwice: { half, twice } };\n");
  assert.deepEqual((await c.go({ rows: [1] })).refused, []);
  assert.match(c.text(`${CARRIED}/sums-head-twice.ts`), /^\/\/ my own words/, 'a carried file the worker wrote stays as it is');
  assert.equal(page(c), ANSWER);
});

// The gaps the first review found, each as it was pressed: the answer of the page before, and the refusal (or the same answer) now.
const inside = (piece, rest, head = '') => `(function () {\n${head}${piece}\n${rest}\n})();\n`;
const at2 = (piece) => `2-${1 + piece.split('\n').length}`;      // the lines of a piece that is the first thing in its function

test('a thin line is never taken for the function inside the piece: compared, kept, asked for by instanceof, or read as text', async () => {
  const f = '  function f(a, b) { return a; }';
  const look = (piece, rest, sentence) => refused(one('x.js', at2(piece), inside(piece, rest)), {}, sentence);
  const both = /f is used as a value both in the stretch and outside it \(kept, compared or handed on\)/;
  await look(`${f}\n  function kept() { return f; }`, '  window.PORTAL.x = function () { return kept() === f; };', both);
  await look(`${f}\n  function on(e) { e.add("click", f); }`, '  window.PORTAL.x = function (e) { on(e); e.remove("click", f); };', both);
  await look(`${f}\n  function mark() { var g = f; g.seen = 1; }`, '  window.PORTAL.x = function () { var g = f; mark(); return g.seen; };', both);
  await look(`${f}\n  function make() { return new f(); }`, '  window.PORTAL.x = function () { return make() instanceof f; };', /f is asked for with `instanceof`/);
  await look(f, '  window.PORTAL.x = function () { return String(f); };', /f is read as text/);
  await look(f, '  window.PORTAL.x = function () { return f + ""; };', /f is read as text/);
  await look(f, '  window.PORTAL.x = function () { return f.length; };', /f is asked for a field of its own/);
  // How many it takes is the thin line's too, and one that is only handed on outside is the same function to all who get it.
  const c = one('x.js', '2', inside(f, '  var g = f; window.PORTAL.x = function () { return [g.length, g === f, [7].map(f)[0], f.call(null, 5), f.apply(null, [6])].join(); };'));
  assert.equal(page(c, 'PORTAL.x()'), '2,true,7,5,6');
  assert.deepEqual((await c.go()).refused, []);
  assert.match(c.old('x.js'), /function f\(a, b\) \{ return window\.PORTAL\.cutPiece\.f\.apply/);
  assert.equal(page(c, 'PORTAL.x()'), '2,true,7,5,6');
});

test('a function another script reads as text through the shared name is refused, cut or carried whole', async () => {
  const files = { 'x.js': inside('  function f() { return 1; }', '  window.PORTAL.words = f;'), 'asks.js': `${ASKS}window.PORTAL.sent = function () { return String(window.PORTAL.words); };\n` };
  await refused(project({ files, extra: ['x.js'], rows: [take(1, 'x.js', 'lines 2', 'piece.ts')] }), {}, /words is read as text through the shared name/);
  const c = project({ files, extra: ['x.js'], rows: ['1. Take `old-studio/templates/x.js`, the whole file (about 5 lines): one.\n   Put into `packages/ground-small/src/x.ts`.'], table: [row('x.js', 'ground-small')] });
  written(c, { 'index.ts': "export { words } from './x.ts';\n", 'x.ts': 'export const words = (): number => 1;\n' });
  await refused(c, {}, /^x\.js: words is read as text through the shared name/);
});

test('what a piece hangs or sets as it loads is refused, however it is written; without that line it goes the whole way', async () => {
  // An earlier file asks for the name in a function, and a later one calls that while loading: behind the script it would come too late.
  const files = { 'sums/head.js': HEAD.replace('  P.sums = {};', '  P.sums = {};\n  function askArea() { return P.sums.area(2); }'), 'sums/foot.js': '  P.early = askArea();\n  P.report = report;\n})();\n' };
  const hangs = project({ files, rows: [take(2, 'sums/mid.js', 'lines 2-3', 'mid-area.ts')] });
  assert.equal(page(hangs, 'PORTAL.early'), 4);
  await refused(hangs, {}, /it sets or hangs something while the script loads \(`P\.sums\.area=area`\).*Leave that line in the old file: the rest of the stretch may go/);
  const c = project({ files, rows: [take(2, 'sums/mid.js', 'lines 2', 'mid-area.ts')] });
  written(c);
  assert.deepEqual((await c.go()).refused, []);
  assert.match(c.old('sums-mid-area.js'), /^\/\/ Made by/);
  assert.equal(page(c, 'PORTAL.early'), 4);
  // The next line reads it while loading.
  for (const line of ['P.n += 1;', 'P["n"] = 2;', 'P.n++;', 'delete P.n;', 'P.sums.b = 1;', 'var q = P.n = 2;']) {
    await refused(one('sums/mid.js', '1', `  ${line}\n  P.m = P.n;\n${MID}`), {}, /it sets or hangs something while the script loads/);
  }
  await refused(one('sums/mid.js', '1', `  function put() { P.late = 1; }\n${MID}`), {}, /it hangs something on the shared name while the page runs \(`P\.late`\)/);
});

test('what a piece reads as it loads is refused: the same line would read something else at another moment', async () => {
  const reads = async (value, sentence) => {
    const c = one('x.js', '4-5', inside(`  var a = ${value};\n  function f() { return a; }`, '  window.PORTAL.x = f;', '  var b = 5;\n  window.PORTAL.k = 5;\n'));
    assert.equal(page(c, 'PORTAL.x()'), 5);
    await refused(c, {}, sentence);
  };
  await reads('b', /it reads b while the script loads/);
  await reads('window.PORTAL.k', /it reads window while the script loads/);
  // In a joined script nothing else speaks against it: a piece may use a name of its neighbours, only not while it loads.
  await refused(one('sums/mid.js', '1-2', `  var W = seen;\n  function wide(x) { return x + W; }\n${MID.replace('seen]', 'wide(1)]')}`), {}, /it reads seen while the script loads/);
  // What it makes from itself and from the language is the same at every moment.
  const own = one('x.js', '2-3', inside('  var A = { k: [1, 2] }, K = Object.keys(A);\n  function f() { return K[0]; }', '  window.PORTAL.x = f;'));
  assert.deepEqual((await own.go()).refused, []);
  assert.equal(page(own, 'PORTAL.x()'), 'k');
});

test('a value of a piece is not there before its script where something could have found it missing', async () => {
  // head.js runs `twice(1)` as it loads; the piece of mid.js has a value of its own.
  const c = project({ files: { 'sums/mid.js': `  var W = 1;\n  function area(w) { return w * w * W; }\n${MID.replace(/ {2}function area.*\n/, '')}` }, rows: [take(2, 'sums/mid.js', 'lines 1-2', 'mid-area.ts')] });
  const out = await c.go();
  assert.match(out.refused.join('\n'), /^sums\/mid-area\.js: its values would be there before the whole script/, 'it is said before the worker writes the piece');
  assert.match(out.notes.join('\n'), /mid-area\.js: it can be cut, and not be carried by the program as it stands/);
  assert.match(out.did.join('\n'), /^cut lines 1-2 of sums\/mid\.js/);
  assert.equal(page(c), ANSWER);
  written(c);
  await refused(c, {}, /its values would be there before the whole script/);
  // The same in a closed function: a line before the piece runs as the script loads, and finds the value missing.
  const x = one('x.js', '3-4', '(function () {\n  var q = f();\n  var A = 1;\n  function f() { return A; }\n  window.PORTAL.x = function () { return [q, f()].join(); };\n})();\n');
  assert.equal(page(x, 'PORTAL.x()'), ',1');
  await refused(x, {}, /something before it in its file is done while the script loads, and could find a value of the stretch that was not there yet/);
});

test('refused: a part of a joined script that hangs names of its own, and a kind of function the reader does not follow', async () => {
  const c = project({ rows: ['1. Take `old-studio/templates/sums/mid.js`, the whole file (about 4 lines): it all.\n   Put into `packages/ground-small/src/mid.ts`.'] });
  await refused(c, {}, /it hangs sums\.all, sums\.area on the shared name, and it cannot be proved that nobody asks for that before a script of its own would hang it/);
  await refused(one('x.js', '2', inside('  function* f() { return 1; }', '  window.PORTAL.x = function () { return f(); };')), {}, /`function\*`/);
});

test('a strict script stays strict in the piece, also for a nested function; what hides the shared name is refused; so is a name of the page', async () => {
  const c = one('x.js', '4', '(function () {\n  "some other text"; "use strict";\n  function round() {\n    function f() { return this === undefined; }\n    return f();\n  }\n  window.PORTAL.x = round;\n})();\n');
  assert.equal(page(c, 'PORTAL.x()'), true);
  assert.deepEqual((await c.go()).refused, []);
  assert.match(c.old('piece.js'), /\n {2}"use strict";\n/);
  assert.equal(page(c, 'PORTAL.x()'), true);
  await refused(one('x.js', '2', '(function (PORTAL) {\n  function f() { return 1; }\n  PORTAL.x = function () { return f(); };\n})(window.PORTAL.sums);\n'), {}, /the shared name cannot be reached from where it stands: PORTAL, a name of the function round it, hides it/);
  await refused(one('x.js', '2', '(function () {\n  function f(window) { return 1; }\n  window.PORTAL.x = function () { return f(); };\n})();\n'), {}, /a parameter of f, hides it/);
  await refused(one('x.js', '1-2', 'function a() { return b(); }\nfunction b() { return 1; }\nwindow.PORTAL.x = a;\n'), {}, /it stands in no function, so its names are the page's own, and any script may ask for them/);
});

test('a stretch that begins or ends inside a note or a text gets its sentence, and the other rows go on', async () => {
  const noted = CLOSED.replace('  function word', '  /* a note\n     of two lines */\n  function word');
  for (const lines of ['4-5', '3', '3-3']) await refused(one('closed.js', lines, noted), {}, /closed\.js, lines .*: the stretch begins or ends inside a note or a text/);
  const c = project({ files: { 'closed.js': noted }, rows: [ROWS[0], ROWS[1], take(3, 'closed.js', 'lines 4-5', 'closed-word.ts')] });
  const out = await c.go();
  assert.equal(out.refused.length, 1);
  assert.equal(out.did.filter((s) => s.startsWith('cut ')).length, 2);
});

test('a fault of the program itself is said with its piece, and the other rows go on', async () => {
  const c = project();
  written(c);
  c.put('packages/ground-small/package.json', 'no package at all\n');
  const out = await c.go({ rows: [1, 3] });
  assert.equal(out.refused.length, 2);
  for (const s of out.refused) assert.match(s, /^(sums\/head-twice|closed-word)\.js: the program stopped here by a fault of its own \(Unexpected token.*\)\. Tell the coordinator/);
  assert.equal(out.did.filter((s) => s.startsWith('cut ')).length, 2);
  assert.equal(page(c), ANSWER);
});

test('it says every file it changed, those of the built page too', async () => {
  const c = project();
  // A builder small enough for the copy: the page is its scripts, one after the other, under a name made from their text.
  c.put('old-studio/engine/__main__.py', 'import hashlib, pathlib\nroot = pathlib.Path(__file__).parent.parent\ntext = "".join(p.read_text() for p in sorted((root / "templates").rglob("*.js")))\nsite = root / "site"\nsite.mkdir(exist_ok=True)\nfor p in site.glob("*.js"):\n    p.unlink()\n(site / (hashlib.sha256(text.encode()).hexdigest()[:8] + ".js")).write_text(text)\n(site / "index.html").write_text(str(len(text)))\n');
  spawnSync('python3', ['-B', '-m', 'engine'], { cwd: path.join(c.dir, 'old-studio') });
  c.keep();
  for (const round of ['cut', 'carried']) {
    if (round === 'carried') written(c);
    const before = all(c.dir);
    const dry = await c.go({ page: true, dry: true });
    assert.match(told(dry, true), /the old page is built after it: which of its files change is known only then/);
    const out = await c.go({ page: true });
    assert.deepEqual(out.refused, []);
    assert.deepEqual(out.changed, differ(before, all(c.dir)), round);
    assert.equal(out.changed.filter((f) => f.startsWith('old-studio/site/')).length, 3, 'the page, its old script and its new one');
  }
  assert.deepEqual((await c.go({ page: true })).changed, []);
});

const brought = (helper) => ({ ...PIECES, 'helper.ts': helper, 'head-twice.ts': `import { help } from './helper.ts';\n${PIECES['head-twice.ts'].replace('x * 2', 'help(x) * 2')}`, 'mid-area.ts': "import { help } from './helper.ts';\nexport const area = (w: number): number => help(w) * w;\n" });

test('a file of the part in two made scripts: one that remembers is refused, a plain function goes on and is named', async () => {
  const c = project();
  await c.go();
  written(c, brought('let n = 0;\nexport function help(x: number): number { n += 1; return x; }\n'));
  const out = await c.go();
  assert.equal(out.refused.length, 1);
  assert.match(out.refused[0], /^packages\/ground-small\/src\/helper\.ts stands in 2 made scripts, of apps\/bridge\/src\/carried\/sums-head-twice\.ts, apps\/bridge\/src\/carried\/sums-mid-area\.ts, each with a copy of its own, and it remembers: `let n` at its top level can change\. What remembers has to stand once: carry the pieces that share it as one piece, or leave all but one/);
  assert.match(out.notes.join('\n'), /the made script of sums-head-twice\.js holds of the part: packages\/ground-small\/src\/head-twice\.ts, packages\/ground-small\/src\/helper\.ts/);
  assert.doesNotMatch(c.old('sums/mid-area.js'), /^\/\/ Made by/);
  assert.equal(page(c), ANSWER);
  // The same two pieces with a helper that remembers nothing.
  written(c, brought('export function help(x: number): number { return x; }\n'));
  const fine = await c.go();
  assert.deepEqual(fine.refused, []);
  assert.match(fine.notes.join('\n'), /helper\.ts stands in 2 made scripts, of .*\. It remembers nothing, so each may have its copy/);
  assert.match(c.old('sums-mid-area.js'), /^\/\/ Made by/);
  assert.equal(page(c), ANSWER);
});

test('what an earlier move carried is named, and never stops a row that has nothing to do with it', async () => {
  const c = project();
  written(c, brought('export function help(x: number): number { return x; }\n'));
  assert.deepEqual((await c.go({ rows: [1, 2] })).refused, []);
  // Since then the helper remembers, and the bridge was made anew by its own program.
  written(c, brought('let n = 0;\nexport function help(x: number): number { n += 1; return x; }\n'));
  writeBridge(c.dir, await buildBridge(c.dir, JSON.parse(c.text(LIST)), carriedOf(c.dir)));
  c.keep();
  const other = await c.go({ rows: [3] });
  assert.deepEqual(other.refused, [], 'cut and carried all the same');
  assert.match(c.old('closed-word.js'), /^\/\/ Made by/);
  assert.match(other.notes.join('\n'), /helper\.ts stands in 2 made scripts, .* An earlier move carried them, and it remembers/);
  assert.match((await c.go({ rows: [1], actions: ['bridge'] })).refused.join('\n'), /What remembers has to stand once/, 'a row it has to do with is stopped');
});

test('whether a file remembers is read from its text, and what cannot be told counts as remembering', async () => {
  const nothing = {
    'functions and types': 'import { a } from "./a.ts";\nexport type T = { n: number };\nexport interface I { a: T }\nexport function f<X>(x: X): X { let n = 0; n += 1; return x; }\nexport const g = (x: number): number => { const m = new Map(); m.set(x, 1); return m.size; };\nconst h = async function (): Promise<void> {};\nexport { h };\nexport * from "./b.ts";\nexport default function (): void { f(1); g.call(null, 2); }\n',
    'values that never change': 'export const DAY = 24 * 60 * 60, NAME = "a", ON = true, NONE = null, LESS = -DAY;\nexport const F = Object.freeze({ a: 1, b: Object.freeze([1, 2]) });\n',
    'functions that are only called': 'const g = (x: number): number => x;\nexport function f(l: number[]): number[] { const o = { g: 1 }; return l.map(g).filter((x) => g(x) > o.g).sort(g); }\nexport const h = (s: string): string => s.replace(/a/, k);\nfunction k(x: string): string { return x + x; }\n',
  };
  for (const [what, text] of Object.entries(nothing)) assert.equal(await remembers(text), null, what);
  const something = ['let n = 0;', 'export var n = 1;', 'const m = new Map();', 'export const L = [1];', 'const L = [1];\nexport { L };', 'const L = [1];\nexport const f = () => L;', 'const L = [1];\nexport const f = () => L.push(2);', 'const L = [1];\nexport const f = () => { L[0] = 2; };',
    'const L = [1];\nexport const f = () => { L[0]++; };', 'const O = { a: 1 };\nexport const f = () => { O.a = 2; };', 'const O = { a: [1] };\nexport const f = () => O.a;', 'export const F = Object.freeze({ a: [1] });', 'export function f(): void { f.n = 1; }', 'export function f(): void { f = null; }',
    'export const f = (() => { let n = 0; return () => (n += 1); })();', 'const R = /a/g;\nexport const f = (s: string) => R.test(s);', 'export class A {}', 'start();\nfunction start() {}', 'const L = [1];\nexport const f = () => `${L[0]++}`;', 'export const now = Date.now();', 'if (true) { globalThis.x = 1; }'];
  // A list or an object that is not frozen, however it is written into, and also one that is only looked at.
  for (const use of ['S.length += 1', 'S.length++', '++S.a', 'delete S.at', 'S.a ^= 1', 'S.a **= 2', 'S.a <<= 1', 'S.a >>>= 1', '[S.a] = [S.a + 1]', 'for (S.a of [1]);', '({ x: S.a } = { x: 2 })', 'return S.a']) something.push(`const S = { length: 0, a: 1 };\nexport function f() { ${use}; }`);
  // A function something is kept on.
  for (const use of ['Object.assign(f, { n: 0 })', 'Object.defineProperty(f, "n", { value: 1, writable: true })', 'Reflect.set(f, "n", 1)', 'const g = f; g.n = 1', 'keep(f)', '[1].map(function () { this.n = 1; }, f)', '[1].reduce((a) => { a.n = 1; return a; }, f)', '[f][0].n = 1', '({ f }).f.n = 1', '({ x: f }).x.n = 1', '`${Object.assign(f, {})}`', 'return f']) something.push(`function keep(g) { g.n = 1; }\nexport function f() { ${use}; }`);
  something.push('export const f = function g() { g.n = (g.n || 0) + 1; return g.n; };', 'export const f = () => { Object.assign(f, { n: 0 }); };', 'const f = () => 1;\nObject.assign(f, { n: 0 });\nexport { f };');
  for (const text of something) assert.notEqual(await remembers(text), null, text);
  assert.match(await remembers('export class A {}'), /at its top level is more than a function or a value that never changes/);
});

test('a piece of a joined script is carried only where the order is proved: a script that does not wait asks one that does', async () => {
  const c = project();
  await c.go({ rows: [1] });
  written(c);
  // The joined script is read at once though it stands after the first screen's; the made one before it would wait.
  c.put(`${OLD}/first.js`, 'window.PORTAL = window.PORTAL || {};\n');
  c.put('old-studio/engine/scripts.json', c.text('old-studio/engine/scripts.json').replace('    { "script": "sums"', '    { "script": "first", "files": [ { "file": "first.js" } ] },\n    { "script": "sums"'));
  c.put(`${OLD}/shell.html`, `<script id="first">\n/*@include first.js*/\n</script>\n${c.old('shell.html')}`);
  c.put('old-studio/engine/build/split.py', c.text('old-studio/engine/build/split.py').replace('"shell-app"', '"first"').replace('"shell-words"', '"sums"'));
  assert.equal(spawnSync('python3', ['-B', '-m', 'engine.scripts', '--write'], { cwd: path.join(c.dir, 'old-studio') }).status, 0);
  c.keep();
  await refused(c, { rows: [1] }, /^sums-head-twice\.js: it cannot be proved that on the page this file is read before sums\.js, which asks it\.$/);
});

test('one refused piece leaves the others whole, and one part of the routine runs alone', async () => {
  const c = project({ rows: [...ROWS, take(4, 'closed.js', 'lines 4', 'closed-pair.ts')] });
  const out = await c.go({ actions: ['cut'] });
  assert.equal(out.refused.length, 1);
  assert.deepEqual(out.did.filter((s) => s.startsWith('cut ')).length, 3);
  assert.ok(!c.there(`${OLD}/closed-pair.js`));
  assert.ok(!out.changed.includes('docs/reference/where-every-file-goes.md'), 'the marks were not asked for');
  const marks = await c.go({ actions: ['mark'], rows: [1] });
  assert.deepEqual(marks.changed, ['docs/reference/where-every-file-goes.md']);
  assert.equal(page(c), ANSWER);
});

test('where the old page cannot be built, everything is put back as it was', async () => {
  const c = project();
  await refused(c, { page: true }, /^Everything is put back as it was: the old page cannot be built/);      // the small copy has no page to build
});

test('a new part is asked for by name before npm knows it, and nothing is taken away', async () => {
  const c = project();
  written(c);
  fs.rmSync(path.join(c.dir, 'node_modules/@madav-studio/ground-small'));
  const out = await c.go({ rows: [1] });
  assert.ok(out.left.some((s) => /run `npm install`/.test(s)));
  assert.doesNotMatch(c.old('sums/head-twice.js'), /^\/\/ Made by/);
});

test('the command: what it is asked with, and a name for a cut file', () => {
  assert.equal(homeName('canvas-model-rounding.js'), 'cutCanvasModelRounding');
  for (const args of [[], ['30', '--what'], ['30', '--only', 'all'], ['30', '--lines', '2']]) {
    const r = spawnSync('node', [path.join(root, 'tools/move.mjs'), ...args], { encoding: 'utf8' });
    assert.equal(r.status, 2);
    assert.match(r.stderr, /node tools\/move\.mjs 30 --dry/);
  }
});
