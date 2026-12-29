#!/usr/bin/env node
// The full walk of the old Studio through its app in a browser, block by block, several at once.
//
//   node tools/old-walk.mjs                   every block of the walk, its opening and its end, three at once
//   node tools/old-walk.mjs --app             the app page: the old Studio's own short list, old-studio/tools/walk-app.json
//   node tools/old-walk.mjs --only "<words>"  the blocks alone whose first line has those words: one part, never the full walk
//                                             ("The opening and the end" runs that one)
//   node tools/old-walk.mjs --part 3/8        the third part of eight, for eight machines side by side: the parts together are exactly the whole (tools/old-split.mjs)
//     --at-once 4   so many side by side      --logs <folder>   where each block's own words go      --results <file>   the result of each, for a program
//
// The old command, `node tools/check-served.js` in old-studio/, runs all blocks in one process, and a block that throws ends it.
// Here each block runs in a process of its own, by the old Studio's own program for one block (old-studio/tools/check-block.js).
// Nothing in old-studio/ is changed. A block that is red beside others runs once more, alone, and is never called green for it.
// Red blocks that are known stand in tools/old-red-known.json, with their reasons: `old` says that the old Studio lists them itself.
// Ends with 1 when a block is red that is not known, when a known one has a red line that is new, or when one was passed over. It is not part of the gate.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { readPart, shareOf } from './old-split.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const KNOWN = path.join(here, 'old-red-known.json');
const HEAD = '  // ---- ';
export const OPENING = 'The opening and the end of the walk';
const nameOf = (line) => line.slice(HEAD.length).trim();
export const readKnown = (file = KNOWN) => JSON.parse(fs.readFileSync(file, 'utf8'));

// Without LibreOffice in one of these places the old checks pass over opening a downloaded file in it, and still say that they passed.
const OFFICE = ['/usr/bin/soffice', '/usr/local/bin/soffice', '/usr/bin/libreoffice', '/Applications/LibreOffice.app/Contents/MacOS/soffice'];
export const NO_OFFICE = 'LibreOffice is not on this machine, so the downloaded file was not opened in it';
export const hasOffice = () => !process.env.OLD_STUDIO_WITHOUT_OFFICE && OFFICE.some((p) => fs.existsSync(p));   // the word is for the tests alone
export const asksOffice = (text) => text.includes('"--render"');

const parses = (text) => { try { new vm.Script(`(async () => {\n${text}\n});`); return true; } catch { return false; } };

// The walk cut at its own header lines: what stands before the first, a block each, and its end. A header line inside a block
// (what stands before it is no whole program) belongs to that block; `joined` counts them.
export function cut(walk) {
  const lines = walk.split('\n');
  const heads = lines.flatMap((l, i) => (l.startsWith(HEAD) ? [i] : []));
  if (heads.length < 2) throw new Error('the walk has no blocks');
  const text = (a, b) => lines.slice(a, b).map((l) => `${l}\n`).join('');
  const blocks = [];
  let from = heads[0], joined = 0;
  for (const to of heads.slice(1)) {
    const own = text(from, to);
    if (!parses(own)) { joined++; continue; }
    blocks.push({ line: from + 1, name: nameOf(lines[from]), text: own, first: lines[from].trim(), next: lines[to].trim() });
    from = to;
  }
  return { opening: text(0, heads[0]), blocks, joined, end: lines.slice(from).join('\n') };
}

// What old-studio/tools/check-block.js takes for a block, by its rule: from its first line up to the next block's.
export function asTheOldProgramCuts(walk, block) {
  const x = walk.indexOf(block.first), y = walk.indexOf(block.next, x + 1);
  return x < 0 || y < 0 ? '' : walk.slice(x, y).trim();
}

// The blocks of the app page, found as the old walk finds them: by the start of their first line, up to the next header line.
export function appBlocks(walk, list) {
  return list.map((name) => {
    const x = walk.indexOf(`\n${HEAD}${name}`), y = walk.indexOf(`\n${HEAD}`, x + 1);
    if (x < 0 || y < 0) throw new Error(`the walk has no block "${name}"`);
    const line = (at) => walk.slice(at + 1, walk.indexOf('\n', at + 1));
    return { line: walk.slice(0, x + 1).split('\n').length, name: nameOf(line(x)), text: walk.slice(x + 1, y + 1), first: line(x).trim(), next: line(y).trim() };
  });
}

// The first lines of the blocks, for a program that asks which there are.
const blocksOf = (old, app) => {
  const walk = fs.readFileSync(path.join(old, 'tools/check-served.js'), 'utf8');
  return app ? appBlocks(walk, JSON.parse(fs.readFileSync(path.join(old, 'tools/walk-app.json'), 'utf8')).blocks) : cut(walk).blocks;
};
export const firstLines = (old, app) => blocksOf(old, app).map((b) => b.name);
// Everything a whole run has, as its results name it: the blocks with their lines, and the opening with the end where it is not the app page.
export const nameOfRun = (b) => `${b.line}  ${b.name}`;
export const wholeWalk = (old, app) => [...(app ? [] : [{ line: 1, name: OPENING }]), ...blocksOf(old, app)].map(nameOfRun);

// What a red line says, without the figures it adds, which differ from run to run.
const wordsOf = (line) => line.split('  (')[0];

// One block's result: `first` is its run beside others, `again` its run alone (only where the first was red).
export function verdict(block, first, again, known) {
  if (first.ok) return { say: 'green' };
  if (again?.ok) return { say: 'red beside others, right alone', red: first.red };
  const red = (again ?? first).red;
  const k = known.find((e) => block.name.startsWith(e.block));
  const all = k && red.length > 0 && red.every((r) => k.red.some((l) => r.startsWith(l)));
  const still = new Set(red.map(wordsOf)), beside = again ? first.red.filter((r) => !still.has(wordsOf(r))) : [];
  return { say: all ? 'red, known' : 'red, new', red, ...(all && { known: k }), ...(beside.length && { beside }) };
}

// A check that hangs is stopped with everything it started, and says so: it is red, and named. The longest one ever took 26 minutes.
const LIMIT = Number(process.env.OLD_STUDIO_LIMIT ?? 35) * 60000;   // the word is for the tests alone
export function start(cmd, args, options, done) {
  const child = spawn(cmd, args, { ...options, detached: true });
  let ended = false, stopped = '';
  const end = (code) => { if (ended) return; ended = true; clearTimeout(timer); done(code, stopped); };
  const timer = setTimeout(() => { stopped = `Error: stopped after ${LIMIT / 60000} minutes, it did not end by itself`; try { process.kill(-child.pid, 'SIGKILL'); } catch { /* it has just ended */ } }, LIMIT);
  child.on('error', () => end(1));
  child.on('close', end);
}

// Runs one program of the old Studio with a temporary folder of its own, and keeps what it wrote.
function run(old, args, log) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'old-walk-'));
  const from = Date.now();
  return new Promise((resolve) => {
    const out = fs.openSync(log, 'w');
    start(process.execPath, args, { cwd: old, env: { ...process.env, TMPDIR: tmp }, stdio: ['ignore', out, out] }, (code, stopped) => {
      if (stopped) fs.writeSync(out, `\n${stopped}\n`);
      fs.closeSync(out);
      fs.rmSync(tmp, { recursive: true, force: true });
      const said = fs.readFileSync(log, 'utf8').split('\n');
      const red = said.filter((l) => l.startsWith('  FAIL  ')).map((l) => l.slice(8));
      const last = said.findLast((l) => l.startsWith('FAILED: ')) ?? '';
      red.push(...(last.match(/an error of the page: [^|]*/g) ?? []));
      // An error stopped it before its last words: that error is what is red.
      const threw = !last && code !== 0 && said.find((l) => /^(\S+: )?\w*Error: /.test(l));
      if (threw) red.push(`stopped by an error: ${threw}`);
      resolve({ ok: code === 0, red, checks: said.filter((l) => /^ {2}(ok {4}|FAIL {2})/.test(l)).length, seconds: (Date.now() - from) / 1000 });
    });
  });
}

async function main(args) {
  const flag = (n) => { const i = args.indexOf(n); return i >= 0 && !!args.splice(i, 1); };
  const take = (n) => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
  const old = path.resolve(take('--old') ?? path.join(here, '..', 'old-studio'));
  const known = readKnown(take('--known') ?? KNOWN).filter((k) => k.block && !k.load);
  const atOnce = Number(take('--at-once') ?? 3), only = take('--only'), logsAt = take('--logs'), resultsAt = take('--results'), partText = take('--part');
  const app = flag('--app'), noBuild = flag('--no-build');
  if (args.length || !(atOnce >= 1) || (only && partText)) { console.error('usage: node tools/old-walk.mjs [--app] [--only "<words>" | --part 3/8] [--at-once 3] [--logs <folder>]'); return 2; }
  const part = readPart(partText);

  if (!noBuild) {
    const has = spawnSync(process.execPath, ['-e', 'require("playwright")'], { cwd: old, encoding: 'utf8' });
    if (has.status !== 0) { console.error('The walk needs Playwright and its browser, and this machine has none. docs/reference/the-old-checks.md says which.'); return 2; }
    // Built once before the blocks start, so that no two of them build it side by side.
    const b = spawnSync('python3', ['-m', 'engine', 'build', ...(app ? [] : ['--test'])], { cwd: old, encoding: 'utf8' });
    if (b.status !== 0) { console.error(`The page could not be built:\n${b.stderr || b.error}`); return 2; }
  }
  const walk = fs.readFileSync(path.join(old, 'tools/check-served.js'), 'utf8');
  const whole = cut(walk);
  const all = app ? appBlocks(walk, JSON.parse(fs.readFileSync(path.join(old, 'tools/walk-app.json'), 'utf8')).blocks) : whole.blocks;
  const wrong = all.filter((b) => asTheOldProgramCuts(walk, b) !== b.text.trim());
  if (wrong.length) { console.error(`These blocks cannot be run as they stand in the walk: ${wrong.map((b) => b.line).join(', ')}`); return 2; }
  const todo = only ? all.filter((b) => b.name.includes(only)) : all;
  const opens = !app && (!only || OPENING.includes(only));
  if (!todo.length && !opens) { console.error(`No block's first line has the words "${only}".`); return 2; }

  const logs = path.resolve(logsAt ?? fs.mkdtempSync(path.join(os.tmpdir(), 'old-walk-logs-')));
  fs.mkdirSync(logs, { recursive: true });
  // The opening with the end is one run among the others, so it is in one part alone.
  const runs = opens ? [{ line: 1, name: OPENING }, ...todo] : todo;
  const mine = shareOf(app ? 'app' : 'walk', runs, part, (b) => b.name);
  const page = app ? [path.join(old, 'site/index.html')] : [];
  // The opening and the end, as one run: the walk itself with no block in it. Written beside the walk, where git passes it over.
  const openingFile = path.join(old, 'tools', `_block_opening_${process.pid}.js`);
  const jobs = mine.map((b) => ({ block: b, args: b.name === OPENING ? [openingFile] : ['tools/check-block.js', b.first, b.next, ...page], log: path.join(logs, `${b.line}.log`) }));
  const opened = jobs.some((j) => j.block.name === OPENING), ran = jobs.length - (opened ? 1 : 0);
  if (opened) fs.writeFileSync(openingFile, whole.opening + whole.end);
  console.log(`${jobs.length} runs, ${atOnce} at once. Each one's own words: ${logs}`);

  const start = Date.now();
  try {
    let next = 0, ended = 0;
    await Promise.all(Array.from({ length: atOnce }, async () => {
      while (next < jobs.length) {
        const j = jobs[next++];
        j.first = await run(old, j.args, j.log);
        console.log(`${++ended}/${jobs.length}  ${j.first.ok ? 'green' : 'red  '}  ${j.first.seconds.toFixed(0)} s  ${j.block.line}  ${j.block.name.slice(0, 100)}`);
      }
    }));
    for (const j of jobs.filter((x) => !x.first.ok)) {
      console.log(`alone again: ${j.block.line}  ${j.block.name.slice(0, 100)}`);
      j.again = await run(old, j.args, j.log.replace(/\.log$/, '.alone.log'));
    }
  } finally { fs.rmSync(openingFile, { force: true }); }

  const office = hasOffice();
  const results = jobs.map((j) => ({ ...j, ...verdict(j.block, j.first, j.again, known) }))
    .map((r) => (r.say === 'green' && !office && asksOffice(r.block.text ?? '') ? { ...r, say: 'skipped, new', red: [NO_OFFICE] } : r));
  if (resultsAt) fs.writeFileSync(resultsAt, JSON.stringify(results.map((r) => ({ line: r.block.line, name: r.block.name, say: r.say, red: r.red ?? [], beside: r.beside ?? [], seconds: Math.round(r.first.seconds) })), null, 1));
  const of = (say) => results.filter((r) => r.say === say);
  console.log(`\n${ran} of ${all.length} blocks${opened ? ' and the opening with the end' : ''} ran${only ? '. This is not the full walk' : part.of > 1 ? `. This is part ${part.part} of ${part.of}` : ''}: `
    + `${results.reduce((n, r) => n + r.first.checks, 0)} checks, ${Math.round((Date.now() - start) / 60000)} minutes.`);
  console.log(`green: ${of('green').length}, red beside others and right alone: ${of('red beside others, right alone').length}, red and known: ${of('red, known').length}, red and new: ${of('red, new').length}, skipped: ${of('skipped, new').length}`);
  for (const r of results.filter((x) => x.say !== 'green')) {
    const whose = r.known ? (r.known.old ? ' (on the old Studio\'s own list)' : ' (not on the old Studio\'s own list)') : '';
    console.log(`\n${r.say}${whose}  ${r.block.name.slice(0, 140)}  (line ${r.block.line})`);
    if (r.known) console.log(`    why: ${r.known.why}`);
    for (const l of r.red.length ? r.red : ['it ended without saying why: read its words in the folder above']) console.log(`    ${l.slice(0, 300)}`);
    for (const l of r.beside ?? []) console.log(`    red beside others alone: ${l.slice(0, 300)}`);
  }
  return of('red, new').length + of('skipped, new').length ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
