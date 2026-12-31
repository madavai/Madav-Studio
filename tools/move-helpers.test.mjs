// The temporary helpers of the move: counted by one rule each, and shown on the owner's page; what cannot be counted is said, never shown as 0 (step 307).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { MADE } from './bridge-names.mjs';
import { helpers, inScript } from './move-helpers.mjs';
import { makeReport, REPORT, reportProblems } from './report.mjs';
import { shown } from './report-shown.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const LIST = 'apps/bridge/src/names.json', OLD = 'old-studio/templates';
const names = (...all) => `{ "names": {\n${all.map((n) => `"${n}": {"offers":[],"moved":["cutSums.js"],"asks":["a.js"]}`).join(',\n')}\n} }`;
const THIN = 'function sum(a, b) { return PORTAL.cutSums.sum.apply(this, arguments); }';
const BLUEPRINT = ['# Blueprint\n', ...[['What it is'], ['Finished when', 'It is finished when', 'Not in this version'], ['How it works', 'The main parts', 'What is always true'], ['Decisions'], ['The plan'], ['Open questions']]
  .map(([name, ...parts], k) => `## ${k + 1}. ${name}\n\n> **What it is about.** Words.\n> **Write here.** Words.\n> **Not here.** Words.\n${parts.map((p) => `\n### ${p}\n`).join('')}`)].join('\n');
function project(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'helpers-'));
  made.push(root);
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), t); };
  Object.entries({ 'CLAUDE.md': '# Shop\n', 'docs/blueprint.md': BLUEPRINT, 'docs/status.md': '# Status\n', 'docs/plan/001-a.md': '# 1. A\n\n- State: Done\n- When: Now\n\n## What we agreed\n\nIt is there.\n', ...files }).forEach(([f, t]) => put(f, t));
  return { root, put };
}

test('a thin line is a function whose whole body hands on, and nothing else is', () => {
  const thin = (text) => inScript(text, new Set(['cutSums'])).thin;
  for (const t of [THIN, THIN.replace('PORTAL', 'G.PORTAL'), THIN.replace('PORTAL', 'P'), THIN.replace('PORTAL', 'window.PORTAL'), THIN.replace(' }', '\n}').replace('{ return', '{\n  return'), THIN.replace('a, b', ''), THIN.replace('; }', ' }')]) assert.equal(thin(t), 1, t);
  assert.equal(thin(`${THIN} ${THIN.replace('sum(', 'more(')}`), 2, 'two on one line are two');
  for (const t of [THIN.replace('return', 'a = 1; return'), THIN.replace('; }', ' + 1; }'), THIN.replace('.apply(this, arguments)', '(a, b)'), THIN.replace('this', 'null'), THIN.replace('cutSums', 'sums'), THIN.replace('cutSums', 'cutter'), `// ${THIN}`, `/* ${THIN} */`, `var t = '${THIN}';`]) assert.equal(thin(t), 0, t);
});

test('the other lines that ask a cut name are counted apart: the calls, and what is only read', () => {
  const of = (text) => { const { thin, calls, reads } = inScript(text, new Set(['cutSums'])); return [thin, calls, reads]; };
  assert.deepEqual(of('function sum(a) { return P.cutSums.sum(a, 2); }'), [0, 1, 0]);
  assert.deepEqual(of('return G.PORTAL.cutSums.rules({\n  a: 1 });'), [0, 1, 0]);
  assert.deepEqual(of('var x = P.cutSums.sum.apply(this, arguments) + 1;'), [0, 1, 0]);
  assert.deepEqual(of('var W = P.cutSums.WORDS, S = P.cutSums;'), [0, 0, 2]);
  assert.deepEqual(of('spec.cutFar = 1; said.cutR.go(); var cutSums = 1;'), [0, 0, 0], 'a name of the Studio itself that begins so is none of the bridge');
  assert.deepEqual(of(THIN), [1, 0, 0], 'a thin line is counted once');
});

test('the numbers of a small copy', () => {
  const p = project({ [LIST]: names('cutSums', 'cutWords', 'cutter', 'sums'), [`${OLD}/a.js`]: `${THIN}\nvar W = PORTAL.cutWords.LIST;`, [`${OLD}/lib/b.js`]: `${THIN}\nPORTAL.cutSums.sum(1);`,
    [`${OLD}/c.js`]: `${MADE} apps/bridge/src/carried/c.ts\n${THIN}`,
    // a file that is a part of a joined script and a script by itself is one file
    [`${OLD}/join/parts.txt`]: 'one.js\n', [`${OLD}/join/one.js`]: THIN });
  assert.deepEqual(helpers(p.root), { asked: 2, cut: 2, thin: 3, calls: 1, reads: 1 }, 'a script the bridge made is no old one');
  p.put(`${OLD}/a.js`, '');
  assert.deepEqual(helpers(p.root), { asked: 2, cut: 2, thin: 2, calls: 1, reads: 0 }, 'it goes down when a file that held some has moved');
});

test('what cannot be worked out is not counted, and never 0', () => {
  const old = { [`${OLD}/a.js`]: THIN }, list = { [LIST]: names('cutSums') };
  assert.deepEqual(helpers(project({ ...old, 'apps/bridge/x': '' }).root), { asked: 0, cut: 0, thin: 1, calls: 0, reads: 0 }, 'no list');
  assert.deepEqual(helpers(project({ ...old, [LIST]: '<<<<<<< ours' }).root), { asked: null, cut: null, thin: 1, calls: null, reads: null }, 'a list that cannot be read');
  assert.deepEqual(helpers(project(list).root), { asked: 1, cut: 1, thin: 0, calls: 0, reads: 0 }, 'no old scripts');
  assert.deepEqual(helpers(project({ ...list, [`${OLD}/x.txt`]: '' }).root), { asked: 1, cut: 1, thin: 0, calls: 0, reads: 0 }, 'a folder without a script');
  assert.deepEqual(helpers(project({ ...list, [`${OLD}/join/parts.txt`]: 'gone.js\n' }).root), { asked: 1, cut: 1, thin: null, calls: null, reads: null }, 'old scripts that cannot be read');
  assert.deepEqual(helpers(project({ [LIST]: names('sums'), [`${OLD}/a.js`]: 'var a = 1;' }).root), { asked: 0, cut: 0, thin: 0, calls: 0, reads: 0 }, 'a real 0 is 0');
  assert.equal(helpers(project({}).root), null, 'a project without a move');
});

test('the numbers stand near the top of the owner’s page, and one that is missing is said in words', () => {
  const tile = (html, name) => new RegExp(`<div class="at-box at-tile doc-fig"><span class="at-stat"><span class="at-stat-name">${name}</span>[\\s\\S]*?</div>`).exec(html)?.[0] ?? '';
  const files = { [LIST]: names('cutSums', 'cutWords'), [`${OLD}/a.js`]: `${THIN}\nPORTAL.cutSums.sum(1);` };
  const { status } = shown(project(files).root);
  assert.match(tile(status, 'Names that begin with “cut”'), /<span class="at-num big">2</);
  assert.match(tile(status, 'Thin lines'), /<span class="at-num big">1<.*call a “cut” name: 1; that only read from one: 0\./);
  assert.ok(status.indexOf('Thin lines') < status.indexOf('Waiting for you'));
  const less = shown(project({ ...files, [LIST]: 'broken' }).root).status;
  assert.match(tile(less, 'Names that begin with “cut”'), />not counted</);
  assert.doesNotMatch(tile(less, 'Names that begin with “cut”'), /at-num/);
  assert.match(tile(less, 'Thin lines'), /call a “cut” name: not counted/);
  assert.doesNotMatch(shown(project({}).root).status, /Thin lines/);
});

test('the page keeps the numbers of the moment it was made: a move does not make it behind, and the next making counts anew', () => {
  const p = project({ [LIST]: names('cutSums'), [`${OLD}/a.js`]: THIN });
  const on = () => JSON.parse(/id="data">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(p.root, REPORT), 'utf8'))[1]).helpers;
  makeReport(p.root);
  assert.deepEqual([on(), reportProblems(p.root)], [{ asked: 1, cut: 1, thin: 1, calls: 0, reads: 0 }, []]);
  p.put(LIST, names('cutSums', 'cutWords'));
  p.put(`${OLD}/b.js`, THIN);
  assert.deepEqual(reportProblems(p.root), [], 'a worker, who never touches the page, is not held up by it');
  makeReport(p.root);
  assert.deepEqual([on(), reportProblems(p.root)], [{ asked: 2, cut: 2, thin: 2, calls: 0, reads: 0 }, []]);
});

test('this project: the names are those a search of the list finds, and no thin line is missed', { skip: !fs.existsSync(path.join(ROOT, LIST)) }, () => {
  const h = helpers(ROOT), list = fs.readFileSync(path.join(ROOT, LIST), 'utf8');
  assert.equal(h.cut, list.split('\n').filter((l) => /"cut[A-Z]/.test(l)).length);
  // A plain search for the program's own form (tools/move.mjs writes it on one line) finds no more than the count holds.
  const old = fs.readdirSync(path.join(ROOT, OLD), { recursive: true }).filter((f) => /\.js$/.test(f)).map((f) => fs.readFileSync(path.join(ROOT, OLD, f), 'utf8')).filter((x) => !x.startsWith(MADE));
  const found = old.reduce((sum, x) => sum + (x.match(/^\s*function \w+\([^)]*\) \{ return (?:\w+\.)*cut[A-Z]\w*\.\w+\.apply\(this, arguments\); \}/gm)?.length ?? 0), 0);
  assert.ok(h.thin >= found, `${found} found by a search, ${h.thin} counted`);
});
