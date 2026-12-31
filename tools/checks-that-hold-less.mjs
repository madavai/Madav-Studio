#!/usr/bin/env node
// The old checks that still pass and hold less since a move, read from the one file where they are written down, and the page that lists them (step 306).
//   node tools/checks-that-hold-less.mjs    says how many there are, how many no step makes whole, and what it could not read. Changes nothing.
// Who sees that a check holds less adds a row to the table under "## The list" of docs/reference/checks-that-hold-less.md:
//   | `old-studio/tests/test_x.py` | what it no longer sees | Step 38 | what makes it whole | Step 88 |
// Where no step will make it whole, the last cell says "no step yet". A check that is whole again is taken off the table.
// The page (docs/pages/checks-that-hold-less.md) is written by tools/report.mjs, and the shape check holds that it is what the file gives today.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { steps } from './plan.mjs';

export const LIST = 'docs/reference/checks-that-hold-less.md';
export const LESS = 'docs/pages/checks-that-hold-less.md';
export const HEAD = ['The check', 'What it no longer holds', 'The move that caused it', 'What makes it whole', 'The step that does it'];
export const NOBODY = 'no step yet';
const STEP = /^Step \d+(?:(?:, | and |, and )(?:step )?\d+)*(?=$|[.,:;( ])/;

// The rows of the table under "## The list": null where the file is not there. A line is never left out: what is wrong with it stands in `wrong`.
// Each: { check, less, move, whole, step, wrong }. `check` is the path between the two marks, `step` is null where no step makes it whole.
export function lessOf(text) {
  if (!text) return null;
  const lines = text.replace(/\r\n/g, '\n').split('\n'), from = lines.indexOf('## The list');
  if (from < 0) return null;
  const end = lines.findIndex((l, i) => i > from && /^#+ /.test(l));
  const table = lines.slice(from + 1, end < 0 ? undefined : end).filter((l) => /^\s*\|/.test(l));
  return table.map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())).filter((c) => !c.every((x) => /^:?-+:?$/.test(x)) && c.join() !== HEAD.join()).map((c) => {
    const [first = '', less = '', move = '', whole = '', step = ''] = c, check = /^`([^`\s]+)`$/.exec(first)?.[1] ?? '', none = step.toLowerCase().startsWith(NOBODY);
    const wrong = [
      ...(c.length !== HEAD.length ? [`it has ${c.length} cells, not ${HEAD.length}`] : []),
      ...(!check ? ['its first cell is not the path of one check between two `'] : []),
      ...(!less || !whole ? ['what it no longer holds, or what makes it whole, is not said'] : []),
      ...(!STEP.test(move) ? ['the move that caused it is not named as "Step <number>"'] : []),
      ...(!none && !STEP.test(step) ? [`its last cell is neither "Step <number>" nor "${NOBODY}"`] : []),
    ];
    return { check: check || first, less, move, whole, step: none ? null : step, wrong };
  });
}

export const lessIn = (root) => lessOf(fs.existsSync(path.join(root, LIST)) ? fs.readFileSync(path.join(root, LIST), 'utf8') : '');
const checks = (rows) => new Set(rows.map((r) => r.check)).size;
// The number of the owner's page: checks, not rows, for one check can hold less in two ways. null where the project keeps no such list.
export const lessCount = (root) => { const rows = lessIn(root); return rows && checks(rows); };

// What keeps the list from being read as it is meant: the shape check is red with these.
export function lessProblems(root) {
  return (lessIn(root) ?? []).flatMap((r, i) => r.wrong.map((w) => `${LIST}, row ${i + 1} of the list (${r.check.slice(0, 60) || 'no check named'}): ${w}`));
}

// What a person has to look at: said to the coordinator, who writes the steps. all: the steps of the plan.
export function lessUnclear(root, all) {
  const known = new Map(all.map((c) => [c.number, c]));
  return (lessIn(root) ?? []).filter((r) => !r.wrong.length).flatMap((r) => [
    ...(!fs.existsSync(path.join(root, r.check)) ? [`${r.check}: this check is not there any more. Does another one hold what it held? Then its row goes.`] : []),
    ...(r.step === null ? [`${r.check}: no step makes it whole`] : [...STEP.exec(r.step)[0].matchAll(/\d+/g)].map((m) => known.get(Number(m[0]))).flatMap((c, i) => (!c ? [`${r.check}: "${r.step}" names a step that is not in the plan`] : ['Done', 'Approved', 'Dropped'].includes(c.state) ? [`${r.check}: step ${c.number} is ${c.state}. Is the check whole now?`] : []))),
  ]);
}

const many = (v, w) => `${v} ${w}${v === 1 ? '' : 's'}`;
// The page to read, or null where the project keeps no such list.
export function lessPage(root) {
  const rows = lessIn(root);
  if (!rows) return null;
  const none = checks(rows.filter((r) => r.step === null)), n = checks(rows);
  return `# Old checks that hold less

- Kind: Guide

${n ? `On this list: ${many(n, 'old check')}. Each still passes, and sees less than it did before a piece of the Studio moved.${none ? ` No step makes ${none === n ? (n === 1 ? 'it' : 'any of them') : `${none} of them`} whole yet.` : ''}` : '0 old checks: none sees less than it did before a piece of the Studio moved.'} The Studio itself is not touched by this: it is what nobody would notice if it broke. The list is made from \`${LIST}\`, never typed here.

## The list

${rows.length ? `| ${HEAD.join(' | ')} |
|---|---|---|---|---|
${rows.map((r) => `| **${r.check.split('/').pop().replace(/\.\w+$/, '')}** | ${r.less} | ${r.move} | ${r.whole} | ${r.step ?? '**No step yet**'} |`).join('\n')}` : 'No check stands on it.'}
`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), rows = lessIn(root) ?? [];
  console.log([`Old checks that hold less: ${checks(rows)}, in ${many(rows.length, 'row')} of ${LIST}. No step yet: ${checks(rows.filter((r) => r.step === null))}.`, ...lessProblems(root), ...lessUnclear(root, steps(root))].join('\n'));
}
