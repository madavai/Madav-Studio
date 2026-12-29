// The old Studio's checks over several machines: the parts together are exactly the whole, and a sum that is short, doubled or red is never called green.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { inGroups, pressedPoints, readPart, readSplit, shareOf, shares, unitFiles } from './old-split.mjs';
import { addUp, asPage, everything } from './old-sum.mjs';
import { readKnown } from './old-walk.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const old = path.join(root, 'old-studio');
const known = readKnown(), all = everything(old, known), KINDS = Object.keys(all);
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));
const folder = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'old-split-test-')); made.push(d); return d; };

test('the old Studio\'s own checks, over any number of machines: the parts together are the whole, each check once', () => {
  for (const kind of KINDS) {
    const whole = all[kind]();
    for (const of of [1, 2, 3, 7, 8, 12, 20]) {
      const parts = Array.from({ length: of }, (_, i) => shareOf(kind, whole, { part: i + 1, of }));
      assert.deepEqual(parts.flat().sort(), [...whole].sort(), `${kind} over ${of}`);
    }
  }
});
test('the points are shared out in the same groups of twenty, however many machines there are', () => {
  const ids = pressedPoints(old), groups = inGroups(ids);
  assert.ok(groups.every((g) => g.length <= 20));
  assert.deepEqual(groups.flat(), ids);
  assert.deepEqual(shares(groups, 3).flat().flat().sort(), [...ids].sort());
});
test('the totals are what the old Studio has today: a check that was taken away brings its number down in the same pull request', () => {
  const { totals } = readSplit();
  for (const kind of KINDS) assert.ok(all[kind]().length >= totals[kind], `${kind}: there are ${all[kind]().length}, and tools/old-split.json wants ${totals[kind]}`);
});
test('a new unit file is in a part by itself, and one that is left out by name is in none', () => {
  const dir = folder();
  fs.mkdirSync(path.join(dir, 'tests'));
  for (const f of ['test_a', 'test_b', 'test_new', 'test_rules']) fs.writeFileSync(path.join(dir, 'tests', `${f}.py`), '');
  assert.deepEqual(unitFiles(dir, [{ unit: 'test_rules', left: true }]), ['test_a', 'test_b', 'test_new']);
});
test('the long ones are shared out first, so no machine gets two while another has none', () => {
  const s = { a: 100, b: 100, c: 1, d: 1, e: 1, f: 1 };
  assert.deepEqual(shares(Object.keys(s), 2, (x) => s[x]).map((p) => p.length), [3, 3]);
  assert.deepEqual(shares(['only'], 3), [['only'], [], []]);
});
test('a part that does not exist is refused', () => {
  assert.deepEqual(readPart('3/8'), { part: 3, of: 8 });
  for (const bad of ['0/8', '9/8', '3', 'a/b', '3/0', '']) assert.throws(() => readPart(bad), /3\/8/, bad);
});

// What the machines wrote, of four checks over two machines.
const W = { units: ['test_a', 'test_b', 'test_c', 'test_d'] };
const part = (n, names, list = [], of = 2) => ({ part: n, of, kinds: ['units'], ran: { units: names.map((name) => ({ name, seconds: 60 })) }, list });
const red = (say, name, lines = []) => ({ say, what: 'unit check', name, red: lines });
const sum = (parts, more = {}) => addUp({ parts, kinds: ['units'], whole: W, totals: { units: 4 }, known: [{ unit: 'test_c', load: true }, { unit: 'test_d', red: ['x'] }], ...more });
const A = part(1, ['test_a', 'test_b']), B = part(2, ['test_c', 'test_d']);

test('every check once and nothing red: the sum passes', () => {
  const s = sum([A, B], { ended: ['success', 'success'] });
  assert.equal(s.ok, true, s.problems.join('\n'));
  assert.deepEqual([s.rows[0].ran, s.rows[0].green], [4, 4]);
  assert.deepEqual(s.right, ['test_d'], 'a known red one that was right is said');
});
for (const [what, parts, words, more] of [
  ['a part did not come', [A], /part 2 of 2 did not come/],
  ['a check ran in no part', [A, part(2, ['test_c'])], /1 did not run: test_d/],
  ['a check ran in two parts', [A, part(2, ['test_a', 'test_c', 'test_d'])], /1 ran more than once: test_a/],
  ['a part came twice', [A, A, B], /2 ran more than once/],
  ['nothing came', [], /no machine brought a result/],
  ['the machines split it differently', [A, part(2, ['test_c', 'test_d'], [], 3)], /did not split the work alike/],
  ['there are fewer than the total', [A, B], /4 ran, and there are to be 5/, { totals: { units: 5 } }],
  ['a kind has no total', [A, B], /there are to be undefined/, { totals: {} }],
  ['a machine ended badly and nothing says why', [A, B], /ended with "failure"/, { ended: ['success', 'failure'] }],
  ['a machine was stopped', [A, B], /ended with "cancelled"/, { ended: ['cancelled'] }],
]) test(`the sum fails: ${what}`, () => {
  const s = sum(parts, more);
  assert.equal(s.ok, false);
  assert.match(s.problems.join('\n'), words);
  assert.match(asPage(s), /This run did not pass/);
});
test('a new red one, a new skipped one and a word that is not known fail the sum, and are named', () => {
  for (const say of ['red, new', 'skipped, new', 'something else']) {
    const s = sum([part(1, ['test_a', 'test_b'], [red(say, 'test_a', ['why it is'])]), B]);
    assert.equal(s.ok, false, say);
    assert.match(asPage(s), /`test_a`\n {2}- why it is/, say);
  }
});
test('known ones and those right alone pass, and are named; one that is not on the page of the red checks is said', () => {
  const s = sum([part(1, ['test_a', 'test_b'], [red('red beside others, right alone', 'test_a')]), part(2, ['test_c', 'test_d'], [red('red beside others, right alone', 'test_c'), red('red, known', 'test_d')])], { ended: ['success'] });
  assert.equal(s.ok, true, s.problems.join('\n'));
  const page = asPage(s);
  assert.match(page, /`test_a` \(not on the page of the red checks yet\)/);
  assert.match(page, /`test_c`\n/);
  assert.match(page, /### Red and known \(1\)\n\n- unit check `test_d`/);
  assert.deepEqual([s.rows[0].green, s.right.length], [1, 0]);
});

test('from the machines to the sum: two parts run, their results are added up, and one that is left out fails', () => {
  const dir = folder(), out = folder(), write = (n, t) => { fs.mkdirSync(path.dirname(path.join(dir, n)), { recursive: true }); fs.writeFileSync(path.join(dir, n), t); };
  write('tests/__init__.py', '');
  for (const n of ['__init__', '__main__']) write(`engine/${n}.py`, '');
  for (const n of ['a', 'b', 'c']) write(`tests/test_${n}.py`, 'import unittest\nclass T(unittest.TestCase):\n    def test_it(self):\n        pass\n');
  write('known.json', '[]');
  write('split.json', '{"totals":{"units":3}}');
  const node = (...a) => spawnSync(process.execPath, a, { encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: path.join(out, 'page.md'), GITHUB_ACTIONS: 'true' } });
  const machine = (n) => node(path.join(root, 'tools/old-red.mjs'), '--old', dir, '--known', path.join(dir, 'known.json'), '--kind', 'units', '--part', `${n}/2`, '--results', path.join(out, `result-${n}.json`));
  const add = () => node(path.join(root, 'tools/old-sum.mjs'), out, '--old', dir, '--known', path.join(dir, 'known.json'), '--split', path.join(dir, 'split.json'), '--kinds', 'units');
  assert.equal(machine(1).status, 0);
  const short = add();
  assert.equal(short.status, 1);
  assert.match(short.stdout, /::error title=The count::Unit check files: part 2 of 2 did not come/);
  assert.equal(machine(2).status, 0);
  const r = add();
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /\| Unit check files \| 3 \| 3 \| 3 \| 0 \|/);
  assert.match(fs.readFileSync(path.join(out, 'page.md'), 'utf8'), /Nothing new is red, and every check ran exactly once/);
});
