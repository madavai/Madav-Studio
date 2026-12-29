// The full walk of the old Studio, block by block: every block runs, unchanged, and a red one is never called green.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { appBlocks, asTheOldProgramCuts, cut, readKnown, verdict } from './old-walk.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOOL = path.join(root, 'tools/old-walk.mjs');
const WALK = fs.readFileSync(path.join(root, 'old-studio/tools/check-served.js'), 'utf8');
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

// A small walk in the form of the old one, with no browser: its blocks are given.
const START = `const failures = [], heardOnce = () => [], fs = require("fs"), browser = { close: async () => {} };
function check(ok, what) { console.log((ok ? "  ok    " : "  FAIL  ") + what); if (!ok) failures.push(what); }
(async () => {
`;
const END = `  // ---- the walk's end
  check(errors.length === 0, "no script errors");
  console.log(failures.length ? failures.length + " check(s) failed" : "All checks passed");
  process.exit(failures.length ? 1 : 0);
})();
`;
const small = (blocks) => `${START}  const ctx = await browser.newContext;\n  const errors = [];\n  check(true, "the opening");\n`
  + blocks.map(([name, body]) => `  // ---- ${name}\n  { ${body} }\n`).join('') + END;

function project(blocks, known = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'old-walk-test-'));
  made.push(dir);
  fs.mkdirSync(path.join(dir, 'tools'));
  fs.copyFileSync(path.join(root, 'old-studio/tools/check-block.js'), path.join(dir, 'tools/check-block.js'));
  fs.writeFileSync(path.join(dir, 'tools/check-served.js'), small(blocks));
  fs.writeFileSync(path.join(dir, 'known.json'), JSON.stringify(known));
  return dir;
}
const walk = (dir, ...more) => spawnSync(process.execPath, [TOOL, '--old', dir, '--known', path.join(dir, 'known.json'), '--no-build', ...more], { encoding: 'utf8' });

test('the old walk is cut whole: the opening, the blocks and the end are the file again, letter for letter', () => {
  const c = cut(WALK);
  assert.equal(c.opening + c.blocks.map((b) => b.text).join('') + c.end, WALK);
  const heads = WALK.split('\n').filter((l) => l.startsWith('  // ---- ')).length;
  assert.equal(c.blocks.length + c.joined, heads - 1, 'every header line but the end\'s begins a block, or stands inside one');
});
test('each block is, letter for letter, what the old Studio\'s own program for one block runs', () => {
  for (const b of cut(WALK).blocks) assert.equal(asTheOldProgramCuts(WALK, b), b.text.trim(), `line ${b.line}`);
});
test('the app page runs the old Studio\'s own short list, every name of it', () => {
  const list = JSON.parse(fs.readFileSync(path.join(root, 'old-studio/tools/walk-app.json'), 'utf8')).blocks;
  const got = appBlocks(WALK, list);
  assert.equal(got.length, list.length);
  got.forEach((b, i) => assert.ok(b.name.startsWith(list[i]), list[i]));
  assert.throws(() => appBlocks(WALK, ['no block is called so']), /no block is called so/);
});
test('a header line inside a block does not cut the block in two', () => {
  const c = cut(small([['one', 'if (1) {\n  // ---- a remark within\n  check(true, "a"); }'], ['two', 'check(true, "b");']]));
  assert.deepEqual(c.blocks.map((b) => b.name), ['one', 'two']);
  assert.equal(c.joined, 1);
});

const KNOWN = [{ block: 'one', red: ['the figure stays'], old: true, why: 'x' }];
test('what is said of a block', () => {
  const says = (first, again, name = 'one: a thing') => verdict({ name }, { ok: !first, red: first ?? [] }, again && { ok: !again.length, red: again }, KNOWN);
  assert.equal(says(null).say, 'green');
  assert.equal(says(['the figure stays put'], []).say, 'red beside others, right alone');
  assert.equal(says(['the figure stays put'], ['the figure stays put']).say, 'red, known');
  assert.equal(says(['the figure stays put', 'another line'], ['the figure stays put', 'another line']).say, 'red, new', 'a new red line in a known block');
  assert.equal(says(['the figure stays put'], ['the figure stays put'], 'two').say, 'red, new', 'a block that is not on the list');
  assert.equal(verdict({ name: 'one' }, { ok: false, red: [] }, { ok: false, red: [] }, KNOWN).say, 'red, new', 'stopped by an error, with no red line');
});
test('a run: every block is counted, a red one runs again alone, and a new red one fails the run', () => {
  const once = 'const f = __dirname + "/../once"; const was = fs.existsSync(f); fs.writeFileSync(f, ""); check(was, "right the second time");';
  const dir = project([['good', 'check(true, "a");'], ['old fault', 'check(false, "the figure stays");'], ['busy', once], ['new fault', 'check(false, "lost");'], ['thrown', 'throw new Error("stopped");']],
    [{ block: 'old fault', red: ['the figure stays'], old: true, why: 'the check is behind' }]);
  const r = walk(dir);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /5 of 5 blocks and the opening with the end ran/);
  assert.match(r.stdout, /green: 2\b/);
  assert.match(r.stdout, /red beside others, right alone\s+busy/);
  assert.match(r.stdout, /red, known \(on the old Studio's own list\)\s+old fault/);
  assert.match(r.stdout, /red, new\s+new fault/);
  assert.match(r.stdout, /red, new\s+thrown.*\n\s+stopped by an error: Error: stopped/);
  assert.deepEqual(fs.readdirSync(path.join(dir, 'tools')).sort(), ['check-block.js', 'check-served.js'], 'nothing is left behind');
});
test('a further line that is red only beside others is shown in a known red block', () => {
  const once = 'const f = __dirname + "/../twice"; const was = fs.existsSync(f); fs.writeFileSync(f, ""); check(was, "a slow line  (" + Date.now() + ")"); check(false, "the figure stays  (" + Date.now() + ")");';
  const r = walk(project([['old fault', once]], KNOWN.map((k) => ({ ...k, block: 'old fault' }))));
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /red, known .*old fault/);
  assert.match(r.stdout, /red beside others alone: a slow line/);
  assert.doesNotMatch(r.stdout, /red beside others alone: the figure stays/);
});
test('without LibreOffice a block that opens a file in it is not green, though it says ok', () => {
  const dir = project([['good', 'check(true, "a");'], ['a file', 'const how = "--render"; check(true, "b");']]);
  const r = spawnSync(process.execPath, [TOOL, '--old', dir, '--known', path.join(dir, 'known.json'), '--no-build'], { encoding: 'utf8', env: { ...process.env, OLD_STUDIO_WITHOUT_OFFICE: '1' } });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /green: 2,.*skipped: 1/);
  assert.match(r.stdout, /skipped, new\s+a file/);
});
test('a run with known red ones alone passes, and still names them', () => {
  const r = walk(project([['good', 'check(true, "a");'], ['old fault', 'check(false, "the figure stays");']], KNOWN.map((k) => ({ ...k, block: 'old fault' }))));
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /red, known .*old fault/);
});
test('a block that an error stops is known by that error alone, never by its name', () => {
  const run = (words) => walk(project([['thrown', 'throw new Error("stopped at the third");']], [{ block: 'thrown', red: [`stopped by an error: ${words}`], old: false, why: 'x' }]));
  assert.match(run('Error: stopped at the third').stdout, /red, known \(not on the old Studio's own list\)\s+thrown/);
  assert.equal(run('Error: something else').status, 1);
});
test('one part alone: --only runs the blocks whose first line has those words, and says that it is not the full walk', () => {
  const r = walk(project([['good', 'check(true, "a");'], ['bad', 'check(false, "b");']]), '--only', 'good');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /1 of 2 blocks ran\. This is not the full walk/);
  assert.equal(walk(project([['good', '']]), '--only', 'nothing like it').status, 2);
  assert.match(walk(project([['good', '']]), '--only', 'The opening and the end').stdout, /0 of 1 blocks and the opening with the end ran\. This is not the full walk: 2 checks/);
});
test('the list of known red blocks: each is one block of the walk, with its reason, and its red lines where it is not right alone', () => {
  const names = cut(WALK).blocks.map((b) => b.name);
  for (const k of readKnown().filter((e) => e.block)) {
    assert.equal(names.filter((n) => n.startsWith(k.block)).length, 1, k.block);
    assert.ok(k.why && (k.load || k.red.length), k.block);
  }
});
test('a part of the walk: the parts together run every block and the opening with the end, each once', () => {
  const dir = project([['one', 'check(true, "a");'], ['two', 'check(true, "b");'], ['three', 'check(true, "c");']]);
  const names = [1, 2, 3].flatMap((n) => {
    const out = path.join(dir, `result-${n}.json`), r = walk(dir, '--part', `${n}/3`, '--results', out);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, new RegExp(`This is part ${n} of 3`));
    return JSON.parse(fs.readFileSync(out, 'utf8')).map((b) => b.name);
  });
  assert.deepEqual(names.sort(), ['The opening and the end of the walk', 'one', 'three', 'two']);
  assert.equal(walk(dir, '--part', '4/3').status, 1);
  assert.equal(walk(dir, '--part', '1/3', '--only', 'one').status, 2, 'a part of a part is not a thing');
});
