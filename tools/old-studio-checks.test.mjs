// The lock on the old Studio's checks, tried on small repositories made for it, with the project's real list.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { decisions, undecided } from './old-checks.mjs';
import { changedOldChecks, comments } from './old-studio-checks.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const LIST = 'tools/old-studio-checks.json';
const WALK = 'old-studio/tools/check-served.js';
const PROGRAM = 'old-studio/tools/check-cells.mjs';
const UNIT = 'old-studio/tests/test_cells.py';
const POINTS = 'old-studio/tests/points.json';
const BEFORE = {
  [LIST]: fs.readFileSync(path.join(here, 'old-studio-checks.json'), 'utf8'),
  [WALK]: 'press("Save");\n-- counter;\ncheck(tiles === 4);\n',
  [PROGRAM]: 'check(sum(2, 2) === 4);\n',
  [UNIT]: 'def test_a(self):\n    self.assertEqual(add(2, 2), 4)\n',
  [POINTS]: '{ "points": [\n{ "id": "F1" }\n] }\n',
  'old-studio/templates/editor/head.js': 'let a = 1;\n',
  'old-studio/tools/perf/leaks.js': 'print(1);\n',
};

function made(t, after, before = BEFORE) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'old-studio-checks-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => { const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.test', ...args], { cwd: root, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); };
  const put = (files) => {
    for (const [f, text] of Object.entries(files)) {
      if (text === null) { fs.rmSync(path.join(root, f)); continue; }
      fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
      fs.writeFileSync(path.join(root, f), text);
    }
    git('add', '-A'); git('commit', '-qm', 'x', '--allow-empty');
  };
  git('init', '-q', '-b', 'main'); put(before); git('switch', '-qc', 'step'); put(after);
  return root;
}
const held = (t, after, before) => changedOldChecks(made(t, after, before), 'main').map((h) => `${h.file}: ${h.what}`);

test('a line changed or removed in a check program is held', (t) => {
  assert.deepEqual(held(t, { [WALK]: BEFORE[WALK].replace('4', '5') }), [`${WALK}: 1 line changed or removed, first: check(tiles === 4);`]);
  assert.deepEqual(held(t, { [WALK]: BEFORE[WALK].replace('-- counter;\n', '') }), [`${WALK}: 1 line changed or removed, first: -- counter;`], 'a line that looks like the head of a comparison');
  assert.match(held(t, { [POINTS]: BEFORE[POINTS].replace('F1', 'F2') })[0], /^old-studio\/tests\/points\.json: 1 line changed/);
});

test('a check program that is removed, or moved from the place it is started at, is held', (t) => {
  assert.deepEqual(held(t, { [PROGRAM]: null }), [`${PROGRAM}: removed`]);
  assert.deepEqual(held(t, { [PROGRAM]: null, 'old-studio/away/check-cells.mjs': BEFORE[PROGRAM] }), [`${PROGRAM}: moved to old-studio/away/check-cells.mjs`]);
});

test('a line only added to an older check is held, and named as added', (t) => {
  assert.deepEqual(held(t, { [UNIT]: `${BEFORE[UNIT]}\ndef test_b(self): pass\n` }), [`${UNIT}: added: 2 lines, none taken out, first: (an empty line)`]);
  assert.deepEqual(held(t, { [WALK]: `wait(1);\n${BEFORE[WALK]}` }), [`${WALK}: added: 1 line, none taken out, first: wait(1);`]);
  assert.deepEqual(held(t, { [PROGRAM]: `process.exit(0);\n${BEFORE[PROGRAM]}` }), [`${PROGRAM}: switched off: process.exit(0);`]);
  assert.match(held(t, { [WALK]: `const runs = [first, ...todo];\n${BEFORE[WALK]}` })[0], /: added: 1 line/, 'a list with the name "todo" switches nothing off');
  assert.match(held(t, { [UNIT]: BEFORE[UNIT].replace('\n', '\n    self.skipTest("later")\n') })[0], /switched off/);
});

test('the programs that run the old checks here, and their list of known red ones, are held', (t) => {
  const [RED, KNOWN, RUN] = ['tools/old-red.mjs', 'tools/old-red-known.json', 'tools/old-walk.mjs'];
  const before = { ...BEFORE, [RED]: 'run("units");\nrun("points");\n', [KNOWN]: '[\n{ "point": "F1", "red": ["a"] }\n]\n', [RUN]: 'const LIMIT = 30;\n' };
  assert.deepEqual(held(t, { [KNOWN]: before[KNOWN].replace('[\n', '[\n{ "point": "F2", "red": ["b"] },\n') }, before), [`${KNOWN}: added: 1 line, none taken out, first: { "point": "F2", "red": ["b"] },`], 'a red check made a known one');
  assert.deepEqual(held(t, { [RED]: before[RED].replace('run("points");\n', '') }, before), [`${RED}: 1 line changed or removed, first: run("points");`]);
  assert.deepEqual(held(t, { [RUN]: 'const LIMIT = 90;\n' }, before), [`${RUN}: 1 line changed or removed, first: const LIMIT = 30;`]);
});

test('a change git shows no lines of is held too', (t) => {
  assert.deepEqual(held(t, { 'old-studio/tests/a.xlsx': 'b\0' }, { ...BEFORE, 'old-studio/tests/a.xlsx': 'a\0' }), ['old-studio/tests/a.xlsx: changed (it cannot be compared line by line)']);
});

test('a new check, the app itself and what the list leaves out are free', (t) => {
  assert.deepEqual(held(t, { 'old-studio/tools/check-new.mjs': 'check(1);\n', 'old-studio/tests/test_new.py': 'x\n', 'old-studio/templates/editor/head.js': 'let a = 2;\n', 'old-studio/tools/perf/leaks.js': 'print(2);\n' }), []);
});

test('the list is the one of main: the work cannot shorten it for itself', (t) => {
  const got = held(t, { [LIST]: '{ "hold": [], "leave": [] }\n', [PROGRAM]: null });
  assert.equal(got.length, 2);
  assert.match(got.join('\n'), /check-cells\.mjs: removed/);
  assert.match(got.join('\n'), /old-studio-checks\.json: /);
});

test('a comment that names the file and says why frees it, and nothing else', async (t) => {
  const all = changedOldChecks(made(t, { [WALK]: 'x\n', [PROGRAM]: null }), 'main');
  const asked = [];
  const get = async (url, { headers }) => { asked.push([url, headers.authorization]); return { ok: true, json: async () => (url.includes('/reviews') ? [{ body: `Check behind: ${WALK}: it waits until the tile is drawn.` }] : [{ body: `Check behind: ${PROGRAM}` }]) }; };
  const env = { GITHUB_API_URL: 'https://api.test', GITHUB_REPOSITORY: 'a/b' };
  assert.deepEqual(undecided(all, decisions(await comments(7, env, get))).map((h) => h.file), [PROGRAM], 'the second one gives no reason');
  assert.deepEqual(asked[0], ['https://api.test/repos/a/b/issues/7/comments?per_page=100&page=1', undefined]);
  await comments(7, { ...env, GITHUB_TOKEN: 'k' }, get);
  assert.equal(asked[2][1], 'Bearer k');
  await assert.rejects(comments(7, env, async () => ({ ok: false, status: 403 })), /could not be read \(403\)/);
});

test('on GitHub it ends with 1 while something is undecided, in a session it only says so, and the gate runs it', (t) => {
  const root = made(t, { [PROGRAM]: null });
  for (const f of ['old-studio-checks.mjs', 'old-checks.mjs']) fs.copyFileSync(path.join(here, f), path.join(root, 'tools', f));
  const g = (...args) => assert.equal(spawnSync('git', args, { cwd: root }).status, 0);
  g('update-ref', 'refs/remotes/origin/main', 'main');
  const event = path.join(root, 'event.json');
  fs.writeFileSync(event, '{ "pull_request": { "number": 7 } }');
  // The comments are answered here, not by GitHub.
  const api = path.join(root, 'api.mjs');
  const run = (body, more) => {
    fs.writeFileSync(api, `globalThis.fetch = async () => ({ ok: true, json: async () => ${JSON.stringify(body)} });`);
    const { GITHUB_ACTIONS, GITHUB_TOKEN, ...env } = process.env;
    return spawnSync(process.execPath, ['--import', api, 'tools/old-studio-checks.mjs'], { cwd: root, encoding: 'utf8', env: { ...env, ...more } });
  };
  const github = { GITHUB_ACTIONS: 'true', GITHUB_EVENT_PATH: event, GITHUB_BASE_REF: 'main', GITHUB_API_URL: 'https://api.test', GITHUB_REPOSITORY: 'a/b' };
  const red = run([], github);
  assert.equal(red.status, 1, red.stdout + red.stderr);
  assert.match(red.stderr, /check-cells\.mjs: removed/);
  const free = run([{ body: `Check behind: ${PROGRAM}: the part it tried is gone.` }], github);
  assert.equal(free.status, 0, free.stderr);
  assert.match(free.stdout, /Decided: old-studio\/tools\/check-cells\.mjs/);
  const session = run([], {});
  assert.equal(session.status, 0, session.stderr);
  assert.match(session.stdout, /check-cells\.mjs: removed/);
  assert.match(fs.readFileSync(path.join(here, 'gate.mjs'), 'utf8'), /CHECKS = \[[^\]]*'node tools\/old-studio-checks\.mjs'/);
});
