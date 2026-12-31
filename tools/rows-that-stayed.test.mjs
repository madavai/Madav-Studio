// The rows of a move that stayed: read as the steps write them, listed on one page, and their step reads "Done in part" (step 305).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { notYet, stepProblems, steps, turn } from './plan.mjs';
import { gather, makeReport, reportProblems } from './report.mjs';
import { shown } from './report-shown.mjs';
import { ALONE, allRows, inPart, ROWS, rowsOf, rowsPage, unclear } from './rows-that-stayed.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const ROW = '- Row 3, a number: it asks the page. With step 9.';
const step = (n, title, state, { rows, waits, agreed = 'It is there.' } = {}) => `# ${n}. ${title}

- State: ${state}
- When: Now
- Agreed: 2 March 2026, "yes"
- Stage: 1. The ground
${waits ? `- Waits for: ${waits}\n` : ''}
## What we agreed

${agreed}
${rows === undefined ? '' : `\n### Rows that stay (2 March 2026)\n\n${rows}\n`}
## Why you want it

It is hard.

## Good looks like

I press it.

## Ifs and buts

None.

## Not included

None.

---

## How we got there

### You asked

"Move it."

### Agent understood

A move.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

None.

## Tried

The reviewer pressed it.
`;
const BLUEPRINT = ['# Blueprint\n', ...[['What it is'], ['Finished when', 'It is finished when', 'Not in this version'], ['How it works', 'The main parts', 'What is always true'], ['Decisions'], ['The plan'], ['Open questions']]
  .map(([name, ...parts], k) => `## ${k + 1}. ${name}\n\n> **What it is about.** Words.\n> **Write here.** Words.\n> **Not here.** Words.\n${parts.map((p) => `\n### ${p}\n`).join('')}`)].join('\n');
function project(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rows-'));
  made.push(root);
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), t); };
  Object.entries({ 'CLAUDE.md': '# Shop\n', 'docs/blueprint.md': BLUEPRINT, 'docs/status.md': '# Status\n', ...files }).forEach(([f, t]) => put(f, t));
  return { root, put, get: (f) => fs.readFileSync(path.join(root, f), 'utf8') };
}
const short = (rows) => rows.map((r) => [r.row, r.name, r.why, r.goes]);
const under = (rows, head = '### Rows that stay') => rowsOf(`# 1. A\n\n${head}\n\n${rows}\n\n### Turned down, and why\n\n- Row 8: not one of them.\n`);

test('a row is read as the steps write it: its number, its name, why, and what it goes with', () => {
  assert.deepEqual(short(under('- Row 4, dates in `cells.js`: `DAY0` is a value: others use it.\n  With the step that moves `cells.js`.', '### Rows that stay (29 December 2026: untouched, each until its step)')),
    [[4, 'dates in `cells.js`', '`DAY0` is a value: others use it.', 'With the step that moves `cells.js`.']]);
  assert.deepEqual(short(under('- Row 1, in part: it draws. With step 88.\n- Row 9 (rows filtered), whole: it asks `PORTAL.filters`. Right after step 41; the rest only with step 136.\n- Row 10: it asks a word. After steps 48 and 37.')),
    [[1, 'in part', 'it draws.', 'With step 88.'], [9, '(rows filtered), whole', 'it asks `PORTAL.filters`.', 'Right after step 41; the rest only with step 136.'], [10, '', 'it asks a word.', 'After steps 48 and 37.']]);
  assert.deepEqual(under('- Rows 4, 5 and 6 (series), whole: they ask. With step 43.\n- Rows 7 to 8: they ask.').map((r) => [r.row, r.name]),
    [[4, 'one of rows 4, 5 and 6 (series), whole'], [5, 'one of rows 4, 5 and 6 (series), whole'], [6, 'one of rows 4, 5 and 6 (series), whole'], [7, 'one of rows 7 to 8'], [8, 'one of rows 7 to 8']], 'some rows with one reason are each a row');
  assert.equal(under('- Row 3: it stays until `cells.js` itself moves: it is big.')[0].goes, 'Until `cells.js` itself moves.');
});

test('a heading that is not there, one with nothing under it, and one that cannot be read are three things', () => {
  assert.equal(rowsOf('# 1. A\n\n## What we agreed\n\n- Row 3: it is one of the rows that stay.\n'), null);
  for (const t of ['', 'None.', '- None.', '(a hint of the step)', 'Nothing stayed.']) assert.deepEqual(under(t), [], `"${t}"`);
  const odd = under('- The rest of the file\n- Row 5: \n- Row 6: it asks the page.');
  assert.deepEqual(short(odd), [[null, 'The rest of the file', '', ''], [5, '', '', ''], [6, '', 'it asks the page.', '']], 'what cannot be read is on the list all the same');
  assert.deepEqual(unclear(odd.map((r) => ({ step: 1, ...r }))).map((l) => l.replace(/^Step 1, /, '')), ['"The rest of the file": its number cannot be read', '"The rest of the file": why it stayed cannot be read', '"The rest of the file": what it goes with cannot be read',
    'row 5: why it stayed cannot be read', 'row 5: what it goes with cannot be read', 'row 6: what it goes with cannot be read']);
  assert.equal(under('All of them stayed.').length, 1, 'words without a bullet are not passed over');
});

test('a row that stayed for the older checks alone is marked, and one with another reason is not', () => {
  const rows = under('- Row 1: it could go, and stays: 27 more older checks would have needed a line.\n- Row 2: it asks the page, and 3 older checks read it. With step 9.\n- Row 3: it asks the page. With step 9.');
  assert.deepEqual(rows.map((r) => r.checks), [true, false, false]);
  assert.deepEqual(unclear(rows.map((r) => ({ step: 1, ...r }))), [`Step 1, row 1: ${ALONE}`, 'Step 1, row 2: older checks are named in its reason. Are they the only one?']);
  const p = project({ 'docs/plan/001-a.md': step(1, 'A', 'Done', { rows: '- Row 1: it could go: 27 older checks would have needed a line.' }) });
  assert.match(rowsPage(steps(p.root)), /\| \*\*moves: stayed for the checks alone\*\* \|/);
});

test('done in part: Done or Approved with a row that stayed, and nothing else', () => {
  const of = (state, rows) => inPart({ state, text: step(1, 'A', state, { rows }) });
  assert.deepEqual([of('Done', ROW), of('Approved', ROW), of('Building', ROW), of('Dropped', ROW)], [true, true, false, false]);
  assert.deepEqual([of('Done'), of('Done', ''), of('Done', 'None.')], [false, false, false], 'no heading, and a heading with nothing under it');
});

test('the guards allow what they allowed: a step that waits for one that is done in part is built', () => {
  const p = project({ 'docs/plan/001-a.md': step(1, 'A', 'Done', { rows: ROW }), 'docs/plan/002-b.md': step(2, 'B', 'Ready', { waits: '1' }), 'docs/plan/003-c.md': step(3, 'C', 'Ready', { waits: '2' }) });
  const all = steps(p.root);
  assert.equal(inPart(all[0]), true);
  assert.equal(all[0].state, 'Done', 'no new state in the plan');
  assert.deepEqual(turn(all).map((c) => c.number), [2]);
  assert.equal(notYet(all, all[1], [2]), '');
  assert.match(notYet(all, all[2], [3]), /waits for step 2/, 'and one that is not done still holds the next one');
  assert.deepEqual(stepProblems(p.root, []), []);
  p.put('docs/plan/002-b.md', step(2, 'B', 'Building', { waits: '1' }));
  assert.deepEqual(stepProblems(p.root, []), []);
});

test('the page of rows is made with the report, and the shape check holds it to the steps', () => {
  const p = project({ 'docs/plan/001-a.md': step(1, 'A', 'Done', { rows: ROW }) });
  makeReport(p.root);
  assert.match(p.get(ROWS), /^# Rows that stayed\n\n- Kind: Guide\n\n1 row of 1 step stayed/);
  assert.match(p.get(ROWS), /\| \*\*1\.\*\* A \| \*\*Row 3\*\*, a number \| It asks the page\. \| With step 9\. \|/);
  assert.deepEqual(reportProblems(p.root), []);
  assert.deepEqual(gather(p.root).pages.map((x) => [x.id, x.parts[0][1].match(/<tr>/g).length]), [['rows-that-stayed', 2]], 'it is among the pages to read');
  const was = p.get(ROWS);
  p.put(ROWS, was.replace('With step 9', 'With step 8'));
  assert.match(reportProblems(p.root)[0], /rows-that-stayed\.md is behind what the steps say/, 'typed by hand');
  fs.rmSync(path.join(p.root, ROWS));
  assert.match(reportProblems(p.root)[0], /rows-that-stayed\.md is behind/, 'taken away');
  p.put(ROWS, was);
  p.put('docs/plan/001-a.md', step(1, 'A', 'Done', { rows: `${ROW}\n- Row 5 (a || b): it asks. With step 9.` }));
  assert.match(reportProblems(p.root)[0], /rows-that-stayed\.md is behind/, 'a row more on a step');
  makeReport(p.root);
  assert.deepEqual(reportProblems(p.root), []);
  assert.match(gather(p.root).pages[0].parts[0][1], /<td class="wrap"><b>Row 5<\/b> \(a ∣∣ b\)<\/td>/, 'a sign of the table inside a row does not break it');
  // the last row has moved: the page says 0, and stays
  p.put('docs/plan/001-a.md', step(1, 'A', 'Done', { rows: 'None.' }));
  makeReport(p.root);
  assert.match(p.get(ROWS), /\n0 rows: nothing stayed/);
  assert.deepEqual([gather(p.root).rows, gather(p.root).steps[0].part, reportProblems(p.root)], [0, false, []]);
  p.put('docs/plan/001-a.md', step(1, 'A', 'Done'));
  assert.match(reportProblems(p.root)[0], /no step has the heading/);
  fs.rmSync(path.join(p.root, ROWS));
  makeReport(p.root);
  assert.deepEqual([fs.existsSync(path.join(p.root, ROWS)), reportProblems(p.root), gather(p.root).rows], [false, [], null], 'a project without such rows gets no page and no number');
});

test('the page reads "Done in part" in every place where it says that the step is done, and says how many are', () => {
  const p = project({ 'docs/plan/001-a.md': step(1, 'Figures', 'Done', { rows: ROW }), 'docs/plan/002-b.md': step(2, 'Words', 'Done'), 'docs/plan/003-c.md': step(3, 'Rules', 'Approved', { rows: `${ROW}\n- Row 4: it asks. With step 9.` }).replace('- Stage', '- Approved: 3 March 2026, "good"\n- Stage') });
  const s = shown(p.root), chip = '<span class="at-chip warn">Done in part</span>';
  const row = (html, n) => new RegExp(`data-row="${n}"[\\s\\S]*?</summary>`).exec(html)[0];
  for (const html of [s.status, s.blueprint]) assert.deepEqual([1, 2, 3].map((n) => row(html, n).includes(chip)), [true, false, true]);
  assert.match(row(s.status, 1), /Waits for your approval/, 'what is asked of the owner is still said');
  assert.match(s.status, /Tried by somebody who did not build it\. 2 of them in part/);
  assert.match(s.blueprint, /<span class="at-quiet">3 steps, 2 of them in part<\/span><span class="at-chip warn">Done in part<\/span>/, 'a stage with rows that stayed is not Done either');
  assert.match(s.done, /3 steps, each tried by somebody who did not build it\. 2 of them in part\./);
  assert.deepEqual(s.list.split('data-point=').slice(1).map((r) => [r[1], r.includes(chip)]), [['3', true], ['2', false], ['1', true]]);
  assert.match(s.status, /1 of them is done in part: rows of it stayed behind\./);
  assert.match(s.status, /<b>Step 1: Figures<\/b> \(Done in part\)/);
  assert.match(s.help, new RegExp(`${chip}</td>`));
  assert.match(s.status, /data-go="read-rows-that-stayed"><span class="at-stat"><span class="at-stat-name">Rows that stayed<\/span><span class="at-stat-fig"><span class="at-num big">3<\/span>/);
  const none = shown(project({ 'docs/plan/002-b.md': step(2, 'Words', 'Done') }).root);
  for (const html of Object.values(none).filter((h) => h !== none.help)) assert.doesNotMatch(html, /\bin part\b|Rows that stayed/, 'nothing is said where nothing stayed');
});

test('the steps of this project: every row under such a heading is on the page', () => {
  const root = path.join(HERE, '..');
  const all = steps(root), rows = allRows(all) ?? [];
  const written = all.reduce((sum, c) => sum + (/^### Rows that stay.*\n([\s\S]*?)(?=^#)/m.exec(c.text)?.[1].match(/^- /gm)?.length ?? 0), 0);
  assert.ok(rows.length >= written, `${written} bullets, ${rows.length} rows`);
});
