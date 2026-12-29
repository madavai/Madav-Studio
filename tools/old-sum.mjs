#!/usr/bin/env node
// Adds up what several machines ran of the old Studio's checks, and writes the one list.
//
//   node tools/old-sum.mjs <folder> --kinds units      the folder holds what each `node tools/old-red.mjs --part … --results <file>` wrote
//     --ended "success,failure"   how the machines ended, as GitHub says it: one that did not end well, with nothing red to show for it, fails the sum
//
// It is right only when every check of the kinds asked for ran exactly once. So it fails when a part did not come, when a check ran in no part or in two,
// when there are fewer than the totals in tools/old-split.json, and when something is red or skipped that is not in tools/old-red-known.json.
// On GitHub the list stands on the run's page, and each new red one is named beside the pull request's files too.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGE, PROGRAMS, SPLIT, pressedPoints, readSplit, unitFiles } from './old-split.mjs';
import { KNOWN, readKnown, wholeWalk } from './old-walk.mjs';

const KINDS = {
  page: { many: 'The built page', one: 'built page' },
  programs: { many: 'Check programs no unit check starts', one: 'check program' },
  units: { many: 'Unit check files', one: 'unit check' },
  points: { many: 'Pressed points', one: 'pressed point' },
  walk: { many: 'Blocks of the walk, with its opening and end', one: 'block of the walk' },
  app: { many: 'Blocks on the app page', one: 'block on the app page' },
};
const LISTS = [
  ['red, new', 'Red and new'], ['skipped, new', 'Skipped and new: a skipped check did not pass'],
  ['red beside others, right alone', 'Red beside others, right alone'], ['red, known', 'Red and known'], ['skipped, known', 'Skipped and known'],
];

// The name of each check there is, read from the old Studio itself.
export const everything = (old, known) => ({
  page: () => [PAGE], programs: () => PROGRAMS, units: () => unitFiles(old, known), points: () => pressedPoints(old), walk: () => wholeWalk(old, false), app: () => wholeWalk(old, true),
});

const some = (names) => `${names.slice(0, 8).join('; ')}${names.length > 8 ? `; and ${names.length - 8} more` : ''}`;
const minutes = (s) => `${Math.round(s / 6) / 10}`;

// Whether a known one is the one that was found: a block is known by the start of its name.
const isKnown = (k, kind, name) => (k.block && ['walk', 'app'].includes(kind) ? name.replace(/^\d+ {2}/, '').startsWith(k.block) : name === (kind === 'units' ? k.unit : kind === 'points' ? k.point : null));

// `parts` is what the machines wrote, `whole` the name of each check there is, by kind.
export function addUp({ parts, kinds, whole, totals, known, ended = [] }) {
  const problems = [], rows = [], found = [];
  for (const kind of kinds) {
    const own = parts.filter((p) => p.kinds.includes(kind)), { many, one } = KINDS[kind];
    const of = Math.max(0, ...own.map((p) => p.of));
    if (!own.length) problems.push(`${many}: no machine brought a result`);
    if (own.some((p) => p.of !== of)) problems.push(`${many}: the machines did not split the work alike: ${[...new Set(own.map((p) => p.of))].join(' and ')} parts`);
    const lost = Array.from({ length: of }, (_, i) => i + 1).filter((n) => !own.some((p) => p.part === n));
    if (lost.length) problems.push(`${many}: part ${lost.join(', ')} of ${of} did not come`);
    const ran = own.flatMap((p) => p.ran[kind] ?? []), times = new Map();
    for (const r of ran) times.set(r.name, (times.get(r.name) ?? 0) + 1);
    const never = whole[kind].filter((n) => !times.has(n)), twice = [...times].filter(([, n]) => n > 1).map(([n]) => n), strange = [...times.keys()].filter((n) => !whole[kind].includes(n));
    if (never.length) problems.push(`${many}: ${never.length} did not run: ${some(never)}`);
    if (twice.length) problems.push(`${many}: ${twice.length} ran more than once: ${some(twice)}`);
    if (strange.length) problems.push(`${many}: ${strange.length} ran that the old Studio does not have: ${some(strange)}`);
    if (!(times.size >= totals[kind])) problems.push(`${many}: ${times.size} ran, and there are to be ${totals[kind]} (tools/old-split.json)`);
    const list = own.flatMap((p) => p.list).filter((r) => r.what === one).map((r) => ({ ...r, kind }));
    found.push(...list);
    const not = new Set(list.map((r) => r.name)), count = (say) => list.filter((r) => r.say === say).length;
    rows.push({ kind, many, total: totals[kind], ran: times.size, green: times.size - not.size, fresh: count('red, new'), known: count('red, known'), beside: count('red beside others, right alone'),
      skipped: list.filter((r) => r.say.startsWith('skipped')).length, machines: own.length, seconds: ran.reduce((n, r) => n + (r.seconds ?? 0), 0), slowest: ran.reduce((a, b) => ((b.seconds ?? 0) > (a.seconds ?? 0) ? b : a), { name: '', seconds: 0 }) });
  }
  const bad = found.filter((r) => !LISTS.slice(2).some(([say]) => say === r.say));   // what is not one of the words known here is bad too
  const ill = ended.filter((e) => e !== 'success');
  if (ill.length && !bad.length && !problems.length) problems.push(`A machine ended with "${[...new Set(ill)].join('" and "')}", and its results do not say why: read its own words`);
  const said = (r, load) => known.some((k) => !k.left && !k.skip && Boolean(k.load) === load && isKnown(k, r.kind, r.name));
  for (const r of found) if (r.say === 'red beside others, right alone' && !said(r, true)) r.note = said(r, false) ? 'known as red, right alone this time' : 'not on the page of the red checks yet';
  const right = known.filter((k) => k.red && kinds.some((kind) => whole[kind].some((n) => isKnown(k, kind, n)) && !found.some((r) => r.kind === kind && r.say.startsWith('red') && isKnown(k, kind, r.name))))
    .map((k) => k.block ?? k.unit ?? k.point);
  return { ok: !bad.length && !problems.length, problems, bad, found, rows, right };
}

export function asPage(sum) {
  const out = [`## ${sum.ok ? 'Nothing new is red, and every check ran exactly once' : 'This run did not pass'}`, ''];
  for (const p of sum.problems) out.push(`- **${p}**`);
  if (sum.problems.length) out.push('');
  out.push('| Kind | There are to be | Ran | Green | Red, new | Red, known | Red beside others, right alone | With skipped checks | Machines | Minutes of work | The longest one |', `|${'---|'.repeat(11)}`);
  for (const r of sum.rows) out.push(`| ${r.many} | ${r.total} | ${r.ran} | ${r.green} | ${r.fresh} | ${r.known} | ${r.beside} | ${r.skipped} | ${r.machines} | ${minutes(r.seconds)} | ${minutes(r.slowest.seconds)}: ${r.slowest.name.slice(0, 60).replace(/\|/g, '/')} |`);
  const listed = [...LISTS, ...[...new Set(sum.bad.map((r) => r.say))].filter((s) => !LISTS.some(([say]) => say === s)).map((s) => [s, s])];
  for (const [say, title] of listed) {
    const some = sum.found.filter((r) => r.say === say);
    if (!some.length) continue;
    out.push('', `### ${title} (${some.length})`, '');
    for (const r of some) out.push(`- ${r.what} \`${r.name.replace(/`/g, "'")}\`${r.note ? ` (${r.note})` : ''}`, ...r.red.map((l) => `  - ${l.slice(0, 300).replace(/[<>]/g, (c) => (c === '<' ? '&lt;' : '&gt;'))}`));
  }
  if (sum.right.length) out.push('', `### Known as red, and right this time (${sum.right.length})`, '', ...sum.right.map((n) => `- \`${n}\``));
  return `${out.join('\n')}\n`;
}

function main(args) {
  const take = (n) => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
  const old = path.resolve(take('--old') ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'old-studio'));
  const known = readKnown(take('--known') ?? KNOWN), { totals } = readSplit(take('--split') ?? SPLIT);
  const kinds = (take('--kinds') ?? Object.keys(KINDS).join(',')).split(','), ended = (take('--ended') ?? '').split(',').filter(Boolean);
  const [folder, ...rest] = args;
  if (!folder || rest.length || kinds.some((k) => !KINDS[k])) { console.error(`usage: node tools/old-sum.mjs <folder> [--kinds ${Object.keys(KINDS).join(',')}] [--ended "<how each machine ended>"]`); return 2; }
  const files = fs.existsSync(folder) ? fs.readdirSync(folder, { recursive: true }).filter((f) => /(^|\/)result[^/]*\.json$/.test(f)).sort() : [];
  const parts = files.map((f) => JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8'))), all = everything(old, known);
  const sum = addUp({ parts, kinds, whole: Object.fromEntries(kinds.map((k) => [k, all[k]()])), totals, known, ended });
  const page = asPage(sum);
  console.log(page);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, page);
  if (process.env.GITHUB_ACTIONS) {
    const line = (s) => s.replace(/%/g, '%25').replace(/\r?\n/g, '%0A');
    for (const p of sum.problems) console.log(`::error title=The count::${line(p)}`);
    for (const r of sum.bad) console.log(`::error title=${r.say.replace(/[,:]/g, '')}::${line(`${r.what} ${r.name}: ${r.red.join(' / ')}`.slice(0, 1000))}`);
  }
  return sum.ok ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
