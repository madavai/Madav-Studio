// The one command that gives the list of the old Studio's red checks: every kind is run, and a new red one fails it.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readKnown } from './old-walk.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const old = path.join(root, 'old-studio');
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

// A small old Studio, with no browser: a builder, the programs, unit files and points, each as told.
function project({ units = {}, points = {}, colours = 0, known = [] }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'old-red-test-'));
  made.push(dir);
  const write = (name, text) => { fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true }); fs.writeFileSync(path.join(dir, name), text); };
  write('engine/__init__.py', '');
  write('engine/__main__.py', '');
  write('tools/tokens.py', `raise SystemExit(${colours})`);
  for (const p of ['check-fictional.mjs', 'check-parts.mjs', 'check-start.js']) write(`tools/${p}`, '');
  write('tests/__init__.py', '');
  for (const [name, body] of Object.entries(units)) write(`tests/${name}.py`, `import os, unittest\nclass T(unittest.TestCase):\n    def test_it(self):\n        ${body}\n`);
  write('tests/points.json', JSON.stringify({ points: Object.keys(points).map((id) => ({ id, press: [] })).concat({ id: 'Z9' }) }));
  write('tools/points.js', `const P = ${JSON.stringify(points)};
for (const id of process.argv.slice(2).filter((a) => a in P)) { console.log((P[id] ? 'OTHER   ' : 'right   ') + id + '  what'); for (const l of P[id]) console.log('            see ' + l + ' {} -> other'); }
process.exit(0);`);
  write('known.json', JSON.stringify(known));
  return dir;
}
const run = (dir, kinds, ...more) => spawnSync(process.execPath, [path.join(root, 'tools/old-red.mjs'), '--old', dir, '--known', path.join(dir, 'known.json'), '--kind', kinds, ...more], { encoding: 'utf8' });

test('every kind but the walk: what is red is named, known or new, and a new one fails the run', () => {
  const once = 'f = "once"; was = os.path.exists(f); open(f, "w").close(); self.assertTrue(was)';
  const dir = project({
    units: { test_good: 'pass', test_bad: 'self.fail("lost")', test_busy: once }, points: { A1: '', B2: 'ab', C3: 'a' },
    known: [{ point: 'B2', red: ['a', 'b'], old: true, why: 'never built' }],
  });
  const r = run(dir, 'page,programs,units,points');
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /unit check files: 3 ran, 1 green/);
  assert.match(r.stdout, /pressed points: 3 ran, 1 green/);
  assert.match(r.stdout, /red, new\s+unit check\s+test_bad/);
  assert.match(r.stdout, /red beside others, right alone\s+unit check\s+test_busy/);
  assert.match(r.stdout, /red, known\s+pressed point\s+B2/);
  assert.match(r.stdout, /red, new\s+pressed point\s+C3/);
});
test('known red ones alone: the run passes, and names them', () => {
  const r = run(project({ points: { B2: 'a' }, known: [{ point: 'B2', red: ['a', 'b'], old: true, why: 'x' }] }), 'points');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /red, known\s+pressed point\s+B2/);
});
test('a known point that is red in a new place is new', () => {
  assert.equal(run(project({ points: { B2: 'ac' }, known: [{ point: 'B2', red: ['a'], old: true, why: 'x' }] }), 'points').status, 1);
});
test('one part alone: --only runs what has that name, says that it is not everything, and refuses a name nothing has', () => {
  const dir = project({ units: { test_good: 'pass', test_bad: 'self.fail("lost")' }, points: { A1: '', B2: 'a', B22: 'a' } });
  const r = run(dir, 'units,points', '--only', 'test_good,A1');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /unit check files: 1 ran, 1 green\n/);
  assert.match(r.stdout, /pressed points: 1 ran, 1 green\n/);
  assert.match(r.stdout, /This was not everything/);
  assert.match(run(dir, 'points', '--only', 'B2').stdout, /pressed points: 1 ran, 0 green/, 'a point is named by its whole number');
  assert.equal(run(dir, 'units,points', '--only', 'nothing_like_it').status, 2);
  assert.equal(run(dir, 'units,points', '--only', 'test_good,nothing_like_it').status, 2, 'one name of two that nothing has');
});
test('a check program that is red fails the run', () => {
  const r = run(project({ colours: 1 }), 'programs');
  assert.equal(r.status, 1);
  assert.match(r.stdout, /red, new\s+check program\s+python3 tools\/tokens\.py --check/);
});
test('a kind that does not exist is refused, never passed over', () => {
  assert.equal(run(project({}), 'unit').status, 2);
});
test('every known red check exists, and has an entry of its own on the page', () => {
  const page = fs.readFileSync(path.join(root, 'docs/reference/the-red-checks.md'), 'utf8');
  const entries = page.split('\n').filter((l) => l.startsWith('### '));
  const points = JSON.parse(fs.readFileSync(path.join(old, 'tests/points.json'), 'utf8')).points.map((p) => p.id);
  const known = readKnown();
  for (const k of known) {
    const name = k.block ?? k.unit ?? k.point;
    assert.equal(entries.filter((l) => l.includes(`\`${name}\``)).length, 1, `the page has no entry of its own for ${name}`);
    if (k.unit) assert.ok(fs.existsSync(path.join(old, 'tests', `${k.unit}.py`)), k.unit);
    if (k.point) assert.ok(points.includes(k.point), k.point);
  }
  assert.equal(entries.length, known.length, 'an entry on the page that the list of known red ones does not have');
});
