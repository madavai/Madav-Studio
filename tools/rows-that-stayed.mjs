#!/usr/bin/env node
// The rows of a move that stayed in the old folder, read from the steps that write them down, and the page that lists them (step 305).
//   node tools/rows-that-stayed.mjs    says how many there are, and what it could not read on which step. Changes nothing.
// A step writes them under a heading that begins "### Rows that stay", one bullet for a row, or for some rows with one reason:
//   - Row 4, figures and dates in `cells.js`: <why it stayed>. With step 43.
// What stands before the first ": " names the row. What begins "With", "After" or "Right after" at the end says which step it goes with; without
// that, what stands behind "until". A row that has moved is taken off its step: this program reads what is written, and judges nothing.
// The page (docs/pages/rows-that-stayed.md) is written by tools/report.mjs, and the shape check holds that it is what the steps give today.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIR, steps } from './plan.mjs';

export const ROWS = 'docs/pages/rows-that-stayed.md';
export const ALONE = 'moves: stayed for the checks alone';      // decision 82: the owner's rule for such a row
const HEAD = /^### Rows that stay/;
const NONE = /^(none|nothing)\b[^:]*$/i;
const GOES = /(?:^|[.:;] )((?:Right after|After|With) .+)$/;
const OLDER = /\bolder checks?\b/i, FREE = /\bit could (?:go|move)\b|\bfor the checks alone\b/i;      // nothing but the checks is in its way, and the step says so

// "Rows 4, 5 and 6 (series, sort)": [4, 5, 6]. "Rows 5 to 7": [5, 6, 7].
const NUMBERS = /^Rows? (\d+(?:(?:, | and |, and | to |-)\d+)*)(?!\w)[,:]? ?/;
function numbers(said) {
  return said.split(/, and |, | and /).flatMap((bit) => {
    const [a, b = a] = bit.split(/ to |-/).map(Number);
    return Array.from({ length: Math.max(1, b - a + 1) }, (_, i) => a + i);
  });
}

function bullets(text) {
  const out = [], loose = [];
  let on = false;
  for (const l of text.split('\n')) {
    if (/^#+ |^---\s*$/.test(l)) { on = HEAD.test(l); continue; }
    if (!on || !l.trim() || /^\s*\(.*\)\s*$/.test(l)) continue;      // a line all in brackets is the step's own hint
    if (/^[-*] /.test(l)) out.push(l.slice(2).trim());
    else if (out.length) out[out.length - 1] += ` ${l.trim()}`;
    else loose.push(l.trim());
  }
  return (out.length ? out : loose.length ? [loose.join(' ')] : []).filter((l) => !NONE.test(l));
}

// The rows of one step's text: null where it has no such heading, [] where nothing stands under it.
// Each: { row, name, why, goes, checks }. What could not be read is null for the row's number and '' for the rest, never left out.
export function rowsOf(text) {
  if (!text.split('\n').some((l) => HEAD.test(l))) return null;
  return bullets(text).flatMap((said) => {
    const cut = said.search(/: /), head = cut < 0 ? said : said.slice(0, cut), rest = cut < 0 ? '' : said.slice(cut + 2).trim();
    const nums = NUMBERS.exec(head), name = nums ? head.slice(nums[0].length).trim() : head;
    const last = GOES.exec(rest)?.[1] ?? '', why = last ? rest.slice(0, rest.length - last.length).trim() : rest;
    const until = last ? '' : /\buntil (?:[^:.;]|[.:](?=\S))+/.exec(rest)?.[0] ?? '';
    const goes = last || (until && `${until[0].toUpperCase()}${until.slice(1)}.`);
    const checks = OLDER.test(why) && FREE.test(why);
    const list = nums ? numbers(nums[1]) : [null];
    return list.map((row) => ({ row, name: list.length > 1 ? `one of rows ${nums[1]}${name && !name.startsWith('(') ? ': ' : ' '}${name}`.trim() : name, why, goes, checks }));
  });
}

// "Done in part": the one place that says it. A step is Done or Approved in the plan, and a row of it stayed. No state of the plan, and no guard reads it.
export const inPart = (c) => ['Done', 'Approved'].includes(c.state) && Boolean(rowsOf(c.text)?.length);

// Every row of the plan, by the number of its step; null where no step has the heading.
export function allRows(all) {
  const has = all.map((c) => ({ c, rows: rowsOf(c.text) })).filter((x) => x.rows).sort((a, b) => a.c.number - b.c.number);
  return has.length ? has.flatMap(({ c, rows }) => rows.map((r) => ({ step: c.number, title: c.title, ...r }))) : null;
}

// What the program could not read, or what a person has to look at: said to the coordinator, who writes the steps.
export function unclear(rows) {
  return rows.flatMap((r) => {
    const at = `Step ${r.step}, ${r.row === null ? `"${r.name.slice(0, 60)}"` : `row ${r.row}`}`;
    return [
      ...(r.row === null ? [`${at}: its number cannot be read`] : []),
      ...(!r.why ? [`${at}: why it stayed cannot be read`] : []),
      ...(r.checks ? [`${at}: ${ALONE}`] : OLDER.test(r.why) ? [`${at}: older checks are named in its reason. Are they the only one?`] : []),
      ...(r.checks ? [] : !r.goes ? [`${at}: what it goes with cannot be read`] : !/\bsteps? \d/i.test(r.goes) ? [`${at}: goes with no step by its number ("${r.goes}")`] : []),
    ];
  });
}

const many = (v, w) => `${v} ${w}${v === 1 ? '' : 's'}`;
// A cell of the table: a | would end it, and a cell that begins with a small letter gets a capital.
const cell = (t) => t.replace(/\|/g, '∣').replace(/^[a-z]/, (c) => c.toUpperCase()) || 'Not written on the step yet.';
const which = (r) => (r.row === null ? cell(r.name) : `**Row ${r.row}**${!r.name ? '' : r.name.startsWith('(') ? ' ' : ', '}${r.name.replace(/\|/g, '∣')}`);
// The page to read, or null where no step has the heading.
export function rowsPage(all) {
  const rows = allRows(all);
  if (!rows) return null;
  const on = new Set(rows.map((r) => r.step)).size;
  return `# Rows that stayed

- Kind: Guide

${rows.length ? `${many(rows.length, 'row')} of ${many(on, 'step')} stayed in the old folder.` : '0 rows: nothing stayed in the old folder.'} The list is made from the steps, never typed. A row leaves it when it has moved.

## The list

${rows.length ? `| Step | Row | Why it stayed | Goes with |
|---|---|---|---|
${rows.map((r) => `| **${r.step}.** ${cell(r.title)} | ${which(r)} | ${cell(r.why)} | ${r.checks ? `**${ALONE}**` : cell(r.goes)} |`).join('\n')}` : 'No row stands on it.'}
`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const all = steps(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')), rows = allRows(all) ?? [], part = all.filter(inPart);
  console.log([`Rows that stayed: ${rows.length}, on ${new Set(rows.map((r) => r.step)).size} steps of ${DIR}/.`, `Done in part: ${part.length}${part.length ? ` (step ${part.map((c) => c.number).join(', step ')})` : ''}.`, ...unclear(rows)].join('\n'));
}
