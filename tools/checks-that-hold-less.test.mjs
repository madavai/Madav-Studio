// The old checks that hold less since a move: read from the file where a reviewer writes them, listed on one page, counted on the owner's page (step 306).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { HEAD, LESS, lessCount, lessIn, lessOf, lessPage, lessProblems, lessUnclear, LIST } from './checks-that-hold-less.mjs';
import { stepProblems, steps } from './plan.mjs';
import { gather, makeReport, reportProblems } from './report.mjs';
import { shown } from './report-shown.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const ONE = '| `old/test_a.py` | A clock in the moved rules. | Step 38 | Line 9 reads the moved file too. | Step 2 |';
const TWO = '| `old/test_b.py` | A second count of the total. | Steps 38 | Nothing yet. | no step yet |'.replace('Steps', 'Step');
const list = (...rows) => `# Checks that hold less\n\nHow to add one: | not a row |\n\n## The list\n\n| ${HEAD.join(' | ')} |\n|---|:---|---|---|---:|\n${rows.map((r) => `${r}\n`).join('')}\n## Seen whole\n\n| \`old/test_c.py\` | not on the list |\n|---|---|\n`;
const step = (n, title, state) => `# ${n}. ${title}\n\n- State: ${state}\n- When: Now\n- Agreed: 2 March 2026, "yes"\n- Stage: 1. The ground\n\n## What we agreed\n\nIt is there.\n\n## Why you want it\n\nIt is hard.\n\n## Good looks like\n\nI press it.\n\n## Ifs and buts\n\nNone.\n\n## Not included\n\nNone.\n\n---\n\n## How we got there\n\n### You asked\n\n"Move it."\n\n### Agent understood\n\nA move.\n\n### Options and advice\n\nNone.\n\n### Turned down, and why\n\nNone.\n\n### Still open\n\nNone.\n\n## Reference\n\nNone.\n\n## Tried\n\n${state === 'Done' ? 'Pressed.' : 'None.'}\n`;
const BLUEPRINT = ['# Blueprint\n', ...[['What it is'], ['Finished when', 'It is finished when', 'Not in this version'], ['How it works', 'The main parts', 'What is always true'], ['Decisions'], ['The plan'], ['Open questions']]
  .map(([name, ...parts], k) => `## ${k + 1}. ${name}\n\n> **What it is about.** Words.\n> **Write here.** Words.\n> **Not here.** Words.\n${parts.map((p) => `\n### ${p}\n`).join('')}`)].join('\n');

function project(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'less-'));
  made.push(root);
  const put = (f, text) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), text); };
  Object.entries({ 'CLAUDE.md': '# Shop\n', 'docs/blueprint.md': BLUEPRINT, 'docs/status.md': '# Status\n', 'docs/plan/002-b.md': step(2, 'The rest moves', 'Ready'), 'old/test_a.py': '', 'old/test_b.py': '', ...files }).forEach(([f, text]) => put(f, text));
  return { root, put, get: (f) => fs.readFileSync(path.join(root, f), 'utf8') };
}

test('a row is read whole, and only the table under "The list" counts', () => {
  assert.deepEqual(lessOf(list(ONE, TWO)), [
    { check: 'old/test_a.py', less: 'A clock in the moved rules.', move: 'Step 38', whole: 'Line 9 reads the moved file too.', step: 'Step 2', wrong: [] },
    { check: 'old/test_b.py', less: 'A second count of the total.', move: 'Step 38', whole: 'Nothing yet.', step: null, wrong: [] },
  ]);
  assert.deepEqual(lessOf(list(ONE).replaceAll('\n', '\r\n')).length, 1, 'other line ends');
  assert.deepEqual([lessOf(''), lessOf('# Checks\n\nNo list.\n'), lessOf(list())], [null, null, []], 'no file, no list, an empty list');
  for (const [cell, good] of [['Step 38', true], ['Steps 38', false], ['Step 38 and step 43', true], ['Step 38, 43', true], ['Step 88, the last move', true], ['the first move', false], ['', false]]) {
    assert.equal(lessOf(list(ONE.replace('Step 38', cell)))[0].wrong.length === 0, good, `"${cell}"`);
  }
});

test('a row that cannot be read is on the list all the same, and the shape check is red with it', () => {
  const p = project({ [LIST]: list(ONE, '| test_b | A clock. | Step 38 | A line. |', '| `old/test_b.py` |  | Step 38 | A line. | when it moves |') });
  assert.equal(lessCount(p.root), 3);
  makeReport(p.root);
  assert.deepEqual(reportProblems(p.root), lessProblems(p.root));
  assert.deepEqual(lessProblems(p.root).map((l) => l.replace(/^.*?, row /, '')), ['2 of the list (test_b): it has 4 cells, not 5', '2 of the list (test_b): its first cell is not the path of one check between two `', `2 of the list (test_b): its last cell is neither "Step <number>" nor "no step yet"`,
    '3 of the list (old/test_b.py): what it no longer holds, or what makes it whole, is not said', '3 of the list (old/test_b.py): its last cell is neither "Step <number>" nor "no step yet"']);
});

test('the coordinator is told which check no step makes whole, which step is Done, and which check is gone', () => {
  const p = project({ [LIST]: list(ONE, TWO, ONE.replace('test_a', 'test_z'), ONE.replace('Step 2 |', 'Step 7 |')), 'docs/plan/002-b.md': step(2, 'The rest moves', 'Done') });
  assert.deepEqual(lessUnclear(p.root, steps(p.root)), ['old/test_a.py: step 2 is Done. Is the check whole now?', 'old/test_b.py: no step makes it whole',
    'old/test_z.py: this check is not there any more. Does another one hold what it held? Then its row goes.', 'old/test_z.py: step 2 is Done. Is the check whole now?', 'old/test_a.py: "Step 7" names a step that is not in the plan']);
});

test('the page is made with the report, and the shape check holds it to the file', () => {
  const p = project({ [LIST]: list(ONE, TWO, ONE.replace('A clock', 'A page')) });
  makeReport(p.root);
  assert.deepEqual(stepProblems(p.root, []), []);
  assert.match(p.get(LESS), /^# Old checks that hold less\n\n- Kind: Guide\n\nOn this list: 2 old checks\. .*No step makes 1 of them whole yet\./);
  assert.match(p.get(LESS), /\| \*\*test_a\.py\*\* \| A clock in the moved rules\. \| Step 38 \| Line 9 reads the moved file too\. \| Step 2 \|\n\| \*\*test_b\.py\*\* .* \| \*\*No step yet\*\* \|/);
  assert.deepEqual(reportProblems(p.root), []);
  assert.deepEqual(gather(p.root).pages.map((x) => [x.id, x.parts[0][1].match(/<tr>/g).length]), [['checks-that-hold-less', 4]], 'it is among the pages to read');
  const was = p.get(LESS);
  p.put(LESS, was.replace('A page', 'A door'));
  assert.match(reportProblems(p.root)[0], /checks-that-hold-less\.md is behind what docs\/reference/, 'typed by hand');
  fs.rmSync(path.join(p.root, LESS));
  assert.match(reportProblems(p.root)[0], /is behind what/, 'taken away');
  p.put(LESS, was);
  p.put(LIST, list(ONE));
  assert.match(reportProblems(p.root)[0], /is behind what/, 'a check is whole again, and the page still names it');
  makeReport(p.root);
  assert.deepEqual([reportProblems(p.root), lessCount(p.root)], [[], 1]);
  // every check is whole again: the page says 0, and stays
  p.put(LIST, list());
  makeReport(p.root);
  assert.match(p.get(LESS), /\n0 old checks: none sees less/);
  assert.deepEqual([gather(p.root).less, reportProblems(p.root)], [0, []]);
  fs.rmSync(path.join(p.root, LIST));
  assert.match(reportProblems(p.root)[0], /is gone or has no "## The list"/);
  fs.rmSync(path.join(p.root, LESS));
  makeReport(p.root);
  assert.deepEqual([fs.existsSync(path.join(p.root, LESS)), reportProblems(p.root), gather(p.root).less], [false, [], null], 'a project without such a list gets no page and no number');
});

test('the owner reads the number on his status page, and it opens the list', () => {
  const stat = (n) => new RegExp(`data-go="read-checks-that-hold-less"><span class="at-stat"><span class="at-stat-name">Old checks that hold less</span><span class="at-stat-fig"><span class="at-num big">${n}</span>`);
  assert.match(shown(project({ [LIST]: list(ONE, TWO) }).root).status, stat(2));
  assert.match(shown(project({ [LIST]: list() }).root).status, stat(0));
  assert.doesNotMatch(shown(project({}).root).status, /Old checks that hold less/, 'nothing is said where no list is kept');
});

test('the list of this project: every row can be read, names a check that is there and a step of the plan', () => {
  const root = path.join(HERE, '..'), rows = lessIn(root);
  assert.ok(rows, `${LIST} has its list`);
  assert.deepEqual(lessProblems(root), []);
  assert.deepEqual(lessUnclear(root, steps(root)).filter((l) => /not there any more|not in the plan/.test(l)), []);
  assert.equal(fs.readFileSync(path.join(root, LESS), 'utf8'), lessPage(root));
});
