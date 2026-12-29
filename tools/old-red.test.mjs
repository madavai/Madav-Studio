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
test('a skipped check is named and never green: a known skip passes, a new one fails the run', () => {
  const units = { test_good: 'pass', test_bare: 'self.skipTest("no browser here")', test_mark: '"""What it is."""\n        self.skipTest("no emblem")' };
  const known = [{ unit: 'test_mark', skip: ['test_it'], old: true, why: 'no emblem is plugged in' }];
  const r = run(project({ units, known }), 'units');
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /unit check files: 3 ran, 1 green, 2 with skipped checks/);
  assert.match(r.stdout, /skipped, new\s+unit check\s+test_bare\n\s+test_it: no browser here/);
  assert.match(r.stdout, /skipped, known\s+unit check\s+test_mark/);
  assert.equal(run(project({ units: { test_mark: units.test_mark }, known }), 'units').status, 0, 'a known skip alone');
  const both = run(project({ units: { test_half: 'pass\n    def test_two(self):\n        self.skipTest("x")\n    def test_three(self):\n        self.fail("lost")' } }), 'units');
  assert.match(both.stdout, /red, new\s+unit check\s+test_half/);
  assert.match(both.stdout, /skipped, new\s+unit check\s+test_half\n\s+test_two: x/, 'a red file with a skip says both');
});
// What passes over a part and still says "passed": nothing in its own words shows it, so the command says it.
const without = (dir, kinds, env) => spawnSync(process.execPath, [path.join(root, 'tools/old-red.mjs'), '--old', dir, '--known', path.join(dir, 'known.json'), '--kind', kinds], { encoding: 'utf8', env: { ...process.env, ...env } });
for (const f of ['test_endless', 'test_core_engine']) test(`${f} is not green on a machine with no browser, though its own words say ok`, () => {
  const r = without(project({ units: { [f]: 'pass' } }), 'units', { NODE_PATH: '' });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, new RegExp(`1 ran, 0 green, 1 with skipped checks[^]*skipped, new\\s+unit check\\s+${f}\\n\\s+\\w+: no browser`));
});
test('no other unit file of the old Studio takes "skipped" for right', () => {
  const quiet = fs.readdirSync(path.join(old, 'tests')).filter((f) => f.endsWith('.py') && /assert\w+\(.*skipped: no browser/.test(fs.readFileSync(path.join(old, 'tests', f), 'utf8'))).map((f) => f.slice(0, -3));
  const named = [...fs.readFileSync(path.join(root, 'tools/old-red.mjs'), 'utf8').matchAll(/unit: '(\w+)', name: '\w+', lacks: 'browser'/g)].map((m) => m[1]);
  assert.deepEqual(named.sort(), quiet.sort());
});
test('without LibreOffice what opens a downloaded file in it is not green: test_deckfile and the empty start', () => {
  const dir = project({ units: { test_deckfile: 'pass', test_good: 'pass' } });
  fs.writeFileSync(path.join(dir, 'tools/check-start.js'), '// "--render"');
  const r = without(dir, 'programs,units', { OLD_STUDIO_WITHOUT_OFFICE: '1' });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /unit check files: 2 ran, 1 green, 1 with skipped checks/);
  assert.match(r.stdout, /4 ran, 3 green, 1 with skipped checks/);
  assert.match(r.stdout, /skipped, new\s+unit check\s+test_deckfile\n.*LibreOffice/);
  assert.match(r.stdout, /skipped, new\s+check program\s+node tools\/check-start\.js\n.*LibreOffice/);
  const list = fs.readFileSync(path.join(old, 'tools/check-deckfile.mjs'), 'utf8').match(/for \(const p of (\["[^\]]*soffice"\])\)/)[1];
  assert.ok(fs.readFileSync(path.join(root, 'tools/old-walk.mjs'), 'utf8').includes(list.replaceAll('"', "'")), 'the command looks in the places the old check looks in');
});
test('a unit file that stays behind is left out by its name, and said so', () => {
  const dir = project({ units: { test_good: 'pass', test_rules: 'self.fail("the old rule page")' }, known: [{ unit: 'test_rules', left: true, why: 'the old rule pages' }] });
  const r = run(dir, 'units');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /unit check files: 1 ran, 1 green/);
  assert.match(r.stdout, /Left out[^\n]*test_rules/);
  assert.equal(run(dir, 'units', '--only', 'test_rules').status, 2, 'asked for by name it is refused, never called green');
});
test('the gate runs the three quick ones that need no browser, inside old-studio/', () => {
  const gate = fs.readFileSync(path.join(root, 'tools/gate.mjs'), 'utf8');
  for (const c of ['python3 tools/tokens.py --check', 'node tools/check-fictional.mjs', 'python3 -m engine build']) assert.match(gate, new RegExp(`CHECKS = \\[[^;]*cd old-studio && [^;]*${c.replace(/[.]/g, '\\.')}`), c);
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
test('every known one exists, and stands on its page: a red one with an entry of its own', () => {
  const read = (n) => fs.readFileSync(path.join(root, 'docs/reference', n), 'utf8');
  const page = read('the-red-checks.md'), checks = read('the-old-checks.md');
  const entries = page.split('\n').filter((l) => l.startsWith('### '));
  const points = JSON.parse(fs.readFileSync(path.join(old, 'tests/points.json'), 'utf8')).points.map((p) => p.id);
  const known = readKnown(), red = known.filter((k) => !k.skip && !k.left);
  for (const k of known) {
    const name = k.block ?? k.unit ?? k.point;
    assert.ok(k.why, name);
    if (k.unit) assert.ok(fs.existsSync(path.join(old, 'tests', `${k.unit}.py`)), k.unit);
    if (k.point) assert.ok(points.includes(k.point), k.point);
    if (k.left) assert.match(checks, new RegExp(`\\| \`${name}\``), `${name} stays behind: the page says why`);
    for (const s of k.skip ?? []) assert.ok(page.includes(`\`${s}\``), `the page does not name the skipped ${s}`);
  }
  for (const k of red) assert.equal(entries.filter((l) => l.includes(`\`${k.block ?? k.unit ?? k.point}\``)).length, 1, `the page has no entry of its own for ${k.block ?? k.unit ?? k.point}`);
  assert.equal(entries.length, red.length, 'an entry on the page that the list of known red ones does not have');
});
test('a red unit file names the check in it that fell, and what it said', () => {
  const once = 'f = "once2"; was = os.path.exists(f); open(f, "w").close(); self.assertTrue(was, "too early")';
  const r = run(project({ units: { test_bad: 'self.fail("lost")', test_busy: once } }), 'units');
  assert.match(r.stdout, /red, new\s+unit check\s+test_bad\n\s+test_it: AssertionError: lost/);
  assert.match(r.stdout, /right alone\s+unit check\s+test_busy\n\s+test_it: AssertionError: .*too early/);
});
test('the checks\' page is built before the unit files start, so that none falls because it came first', () => {
  const dir = project({ units: { test_page: 'self.assertTrue(os.path.exists(".test/index.html"))' } });
  fs.writeFileSync(path.join(dir, 'engine/__main__.py'), 'import os, sys\nif "--test" in sys.argv:\n    os.makedirs(".test", exist_ok=True)\n    open(".test/index.html", "w").close()\n');
  const r = run(dir, 'units');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /1 ran, 1 green/);
  fs.writeFileSync(path.join(dir, 'engine/__main__.py'), 'raise SystemExit("no page")');
  assert.match(run(dir, 'units').stdout, /red, new\s+unit check\s+the checks' page\n.*could not be built/);
});
test('of many lines that a red unit file says, the one with the reason is shown', () => {
  const units = { test_told: 'self.assertEqual(1, 0, "  ok    fine\\n  FAIL  the bar is too long\\n1 failed\\n}")', test_thrown: 'raise ValueError("no such file\\n}")' };
  const r = run(project({ units }), 'units');
  assert.match(r.stdout, /test_told\n\s+test_it: FAIL  the bar is too long\n/);
  assert.match(r.stdout, /test_thrown\n\s+test_it: ValueError: no such file\n/);
});
test('a check that hangs is stopped, red and named', () => {
  const dir = project({ units: { test_good: 'pass', test_hangs: 'import time; time.sleep(60)' } });
  const r = spawnSync(process.execPath, [path.join(root, 'tools/old-red.mjs'), '--old', dir, '--known', path.join(dir, 'known.json'), '--kind', 'units'], { encoding: 'utf8', env: { ...process.env, OLD_STUDIO_LIMIT: '0.03' } });
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /red, new\s+unit check\s+test_hangs\n\s+Error: stopped after 0\.03 minutes/);
});
