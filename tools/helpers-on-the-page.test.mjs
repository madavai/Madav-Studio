// The helpers of the move on the owner's page: the number goes down as old scripts move, it reads 0 at the end, and no stale number reaches main (step 307, decision 84).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { MADE } from './bridge-names.mjs';
import { helpers } from './move-helpers.mjs';
import { makeReport, REPORT, reportProblems } from './report.mjs';
import { shown } from './report-shown.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const LIST = 'apps/bridge/src/names.json', OLD = 'old-studio/templates', STEP = 'docs/plan/001-a.md';
// The bridge's list: each name, and the old scripts that still ask for it.
const names = (all) => JSON.stringify({ names: Object.fromEntries(Object.entries(all).map(([n, asks]) => [n, { offers: [], moved: ['x.js'], asks }])) });
const THIN = 'function sum(a, b) { return PORTAL.cutSums.sum.apply(this, arguments); }';
const stepAs = (state) => `# 1. A\n\n- State: ${state}\n- When: Now\n\n## What we agreed\n\nIt is there.\n`;
const BLUEPRINT = ['# Blueprint\n', ...[['What it is'], ['Finished when', 'It is finished when', 'Not in this version'], ['How it works', 'The main parts', 'What is always true'], ['Decisions'], ['The plan'], ['Open questions']]
  .map(([name, ...parts], k) => `## ${k + 1}. ${name}\n\n> **What it is about.** Words.\n> **Write here.** Words.\n> **Not here.** Words.\n${parts.map((p) => `\n### ${p}\n`).join('')}`)].join('\n');
function project(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'helpers-page-'));
  made.push(root);
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), t); };
  const drop = (f) => fs.rmSync(path.join(root, f), { recursive: true });
  Object.entries({ 'CLAUDE.md': '# Shop\n', 'docs/blueprint.md': BLUEPRINT, 'docs/status.md': '# Status\n', [STEP]: stepAs('Building'), ...files }).forEach(([f, t]) => put(f, t));
  const git = (...args) => {
    const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args], { cwd: root, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
  };
  const commit = () => { git('add', '-A'); git('commit', '-qm', 'x'); };
  const onPage = () => JSON.parse(/id="data">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(root, REPORT), 'utf8'))[1]).helpers;
  return { root, put, drop, git, commit, onPage };
}
const started = () => project({ [LIST]: names({ cutSums: ['a.js'], cutWords: ['b.js'], sums: ['a.js'] }), [`${OLD}/a.js`]: `${THIN}\nPORTAL.cutSums.sum(1);`, [`${OLD}/b.js`]: 'var W = PORTAL.cutWords.LIST;' });
// The same, as main holds it, with a branch begun from it.
function onMain() {
  const p = started();
  makeReport(p.root);
  p.git('init', '-q', '-b', 'main');
  p.commit();
  p.git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  p.git('checkout', '-qb', 'work');
  return p;
}
const tile = (html, name) => new RegExp(`<div class="at-box at-tile doc-fig"><span class="at-stat"><span class="at-stat-name">${name}</span>[\\s\\S]*?</div>`).exec(html)?.[0] ?? '';
const CUT = 'Names that begin with “cut”', LINES = 'Thin lines';
const STALE = /helpers of the move.*run node tools\/report\.mjs/;

test('a "cut" name counts while an old script asks for it, and all on the list are counted beside', () => {
  const p = started();
  assert.deepEqual([helpers(p.root).asked, helpers(p.root).cut], [2, 2]);
  p.put(LIST, names({ cutSums: [], cutWords: ['b.js'], sums: [] }));      // a.js has moved: nobody old asks for its cut name
  assert.deepEqual([helpers(p.root).asked, helpers(p.root).cut], [1, 2]);
  const { status } = shown(p.root);
  assert.match(tile(status, CUT), /<span class="at-num big">1<\/span><span class="at-stat-unit">of 2 on the list</);
});

test('zero at the end, 1: the old folder is gone, so no thin line is left', () => {
  const p = started();
  p.drop('old-studio');
  assert.deepEqual([helpers(p.root).thin, helpers(p.root).calls, helpers(p.root).reads], [0, 0, 0]);
  assert.match(tile(shown(p.root).status, LINES), /<span class="at-num big">0</);
  p.put(`${OLD}/a.js`, `${MADE} packages/x/src/a.ts\n${THIN}`);
  assert.equal(helpers(p.root).thin, 0, 'and so it is when every script in it has moved');
});

test('zero at the end, 2: the bridge and its list are gone, and both numbers stay on the page as 0', () => {
  const p = started();
  p.drop('apps/bridge');
  assert.deepEqual([helpers(p.root).asked, helpers(p.root).cut], [0, 0], 'the list alone is gone');
  makeReport(p.root);
  p.drop('old-studio');
  const { status } = shown(p.root);
  assert.deepEqual(p.onPage(), { asked: 0, cut: 0, thin: 0, calls: 0, reads: 0 });
  for (const name of [CUT, LINES]) assert.match(tile(status, name), /<span class="at-num big">0</, name);
  assert.deepEqual(reportProblems(p.root), []);
  assert.equal(helpers(project({}).root), null, 'a project that never had a move shows neither');
});

test('zero at the end, 3: what is there and cannot be read is not counted, and never 0', () => {
  const p = started();
  for (const bad of ['<<<<<<< ours', '{}', '{"names":{"cutSums":{"offers":[]}}}']) {
    p.put(LIST, bad);
    assert.deepEqual([helpers(p.root).asked, helpers(p.root).cut, helpers(p.root).calls], [null, null, null], bad);
    assert.match(tile(shown(p.root).status, CUT), />not counted</);
    assert.doesNotMatch(tile(shown(p.root).status, CUT), /at-num|at-stat-unit">of/);
  }
  const q = started();
  q.put(`${OLD}/join/parts.txt`, 'gone.js\n');
  assert.deepEqual([helpers(q.root).asked, helpers(q.root).thin], [2, null]);
  assert.match(tile(shown(q.root).status, LINES), />not counted</);
});

test('a papers branch with an old number on its page is refused, until the page is made anew', () => {
  const p = onMain();
  p.put(STEP, stepAs('Done'));
  makeReport(p.root);                                                     // the page is made ...
  p.put(LIST, names({ cutSums: [], cutWords: ['b.js'], sums: [] }));      // ... and then a move comes in from main
  assert.match(reportProblems(p.root).join('\n'), STALE, 'not committed yet');
  p.commit();
  assert.match(reportProblems(p.root).join('\n'), STALE, 'committed');
  makeReport(p.root);
  assert.deepEqual([p.onPage().asked, reportProblems(p.root)], [1, []]);
  p.commit();
  assert.deepEqual(reportProblems(p.root), []);
});

test('a move that changes the numbers and not the page is let through, also when main went on beside it', () => {
  const p = onMain();
  p.put(LIST, names({ cutSums: [], cutWords: ['b.js'], cutMore: ['b.js'], sums: [] }));
  p.put(`${OLD}/a.js`, '');
  assert.deepEqual(reportProblems(p.root), []);
  p.commit();
  assert.deepEqual(reportProblems(p.root), []);
  // Papers reach main meanwhile. The mover takes them in, and the page it now has is main's own.
  p.git('checkout', '-q', 'main');
  p.put(STEP, stepAs('Done'));
  makeReport(p.root);
  p.commit();
  p.git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  p.git('checkout', '-q', 'work');
  p.git('merge', '-q', '--no-commit', '--no-ff', 'main');
  assert.deepEqual(reportProblems(p.root), [], 'while it is taken in');
  p.commit();
  assert.deepEqual(reportProblems(p.root), [], 'and after it');
});

test('on GitHub a page that cannot be compared with main is held to the numbers, not let through unseen', () => {
  const p = onMain(), was = process.env.GITHUB_BASE_REF;
  p.put(LIST, names({ cutSums: [], cutWords: ['b.js'], sums: [] }));
  p.git('update-ref', '-d', 'refs/remotes/origin/main');
  try {
    delete process.env.GITHUB_BASE_REF;
    assert.deepEqual(reportProblems(p.root), []);
    process.env.GITHUB_BASE_REF = 'main';
    assert.match(reportProblems(p.root).join('\n'), STALE);
  } finally { if (was === undefined) delete process.env.GITHUB_BASE_REF; else process.env.GITHUB_BASE_REF = was; }
});

test('this project: the number goes down when an old script that asked is taken out', { skip: !fs.existsSync(path.join(ROOT, LIST)) }, () => {
  const h = helpers(ROOT), list = JSON.parse(fs.readFileSync(path.join(ROOT, LIST), 'utf8')).names;
  const cut = Object.keys(list).filter((n) => /^cut[A-Z]/.test(n));
  assert.ok(h.asked <= h.cut);
  assert.equal(h.asked, cut.filter((n) => list[n].asks.length > 0).length);
});
