#!/usr/bin/env node
// The one command that gives the list of the old Studio's red checks, of every kind.
//
//   node tools/old-red.mjs                      everything, about six and a half hours
//   node tools/old-red.mjs --kind units,points  some kinds alone: page, programs, units, points, walk, app
//   node tools/old-red.mjs --only test_cells,D2,"EN5: "   one part alone: unit files and programs by a word of their name, points by their number,
//                                               blocks of the walk by words of their first line
//     --logs <folder>   where each check's own words go
//
// Each check is the old Studio's own, run inside old-studio/ and unchanged. One that is red beside others runs once more, alone.
// What is known stands in tools/old-red-known.json, and in plain words, an entry each, on docs/reference/the-red-checks.md.
// Ends with 1 when something is red that is not known. It is not part of the gate.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KNOWN, firstLines as linesOf, readKnown } from './old-walk.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const KINDS = ['page', 'programs', 'units', 'points', 'walk', 'app'];
const PROGRAMS = ['python3 tools/tokens.py --check', 'node tools/check-fictional.mjs', 'node tools/check-parts.mjs', 'node tools/check-start.js'];

const args = process.argv.slice(2);
const take = (n) => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1]; };
const old = path.resolve(take('--old') ?? path.join(here, '..', 'old-studio'));
const knownAt = take('--known') ?? KNOWN, known = readKnown(knownAt);
const kindsAsked = take('--kind'), only = take('--only')?.split(',').filter((w) => w.trim());
const kinds = (kindsAsked ?? KINDS.join(',')).split(',').filter((k) => !(only && k === 'page'));
const met = new Set(), meets = (words) => { for (const w of words) met.add(w); return words.length > 0; };
const asked = (name) => !only || meets(only.filter((w) => name.includes(w)));
const logs = path.resolve(take('--logs') ?? fs.mkdtempSync(path.join(os.tmpdir(), 'old-red-logs-')));
if (args.length || kinds.some((k) => !KINDS.includes(k))) { console.error(`usage: node tools/old-red.mjs [--kind ${KINDS.join(',')}] [--only "<names>"] [--logs <folder>]`); process.exit(2); }
fs.mkdirSync(logs, { recursive: true });

// Runs one command in old-studio/ with a temporary folder of its own, and gives back what it said.
function run(cmd, name) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'old-red-')), log = path.join(logs, `${name.replace(/[^\w.-]+/g, '-')}.log`);
  return new Promise((resolve) => {
    const out = fs.openSync(log, 'w');
    const child = spawn(cmd[0], cmd.slice(1), { cwd: old, env: { ...process.env, TMPDIR: tmp }, stdio: ['ignore', out, out] });
    const done = (code) => { fs.closeSync(out); fs.rmSync(tmp, { recursive: true, force: true }); resolve({ ok: code === 0, said: fs.readFileSync(log, 'utf8') }); };
    child.on('error', () => done(1));
    child.on('close', done);
  });
}
async function several(jobs, atOnce, one) {
  let next = 0;
  await Promise.all(Array.from({ length: atOnce }, async () => { while (next < jobs.length) await one(jobs[next++]); }));
}

const firstLines = (app) => linesOf(old, app);
const list = [], counts = [];
const found = (say, what, name, red = []) => list.push({ say, what, name, red });
const count = (what, ran, red) => { if (!ran) return; counts.push(`${what}: ${ran} ran, ${ran - red} green`); console.log(`${new Date().toISOString().slice(11, 16)} UTC  ${counts.at(-1)}`); };

const DO = {
  async page() {
    const b = await run(['python3', '-m', 'engine', 'build'], 'page');
    const changed = spawnSync('git', ['status', '--porcelain', '--', 'site'], { cwd: old, encoding: 'utf8' });
    const red = !b.ok ? 'the builder stopped with an error' : changed.status === 0 && changed.stdout.trim() ? 'the page that is built is not the one that is kept' : '';
    if (red) found('red, new', 'built page', 'python3 -m engine build', [red]);
    count('the built page', 1, red ? 1 : 0);
  },
  async programs() {
    let red = 0;
    const some = PROGRAMS.filter(asked);
    for (const p of some) if (!(await run(p.split(' '), p)).ok) { red++; found('red, new', 'check program', p); }
    count('check programs no unit check starts', some.length, red);
  },
  async units() {
    const files = fs.readdirSync(path.join(old, 'tests')).filter((f) => /^test_.*\.py$/.test(f)).map((f) => f.slice(0, -3)).filter(asked).sort();
    const one = (f, name) => run(['python3', '-m', 'unittest', '-v', `tests.${f}`], name), red = [];
    await several(files, 4, async (f) => { if (!(await one(f, f)).ok) red.push(f); });
    for (const f of red.sort()) {
      const alone = (await one(f, `${f}.alone`)).ok;
      found(alone ? 'red beside others, right alone' : known.some((k) => k.unit === f && !k.load) ? 'red, known' : 'red, new', 'unit check', f);
    }
    count('unit check files', files.length, red.length);
  },
  async points() {
    const all = JSON.parse(fs.readFileSync(path.join(old, 'tests/points.json'), 'utf8')).points.filter((p) => p.press && (!only || meets(only.filter((w) => w === p.id)))).map((p) => p.id);
    const groups = [], right = new Set(), red = [];
    for (let i = 0; i < all.length; i += 20) groups.push(all.slice(i, i + 20));
    const press = async (ids, name) => (await run(['node', 'tools/points.js', ...ids, '--pics', path.join(logs, 'pictures')], name)).said;
    const isRight = (said, id) => said.split('\n').some((l) => /^right\s/.test(l) && l.split(/\s+/)[1] === id);
    await several(groups, 2, async (g) => { const said = await press(g, `points-${g[0]}`); for (const id of g) if (isRight(said, id)) right.add(id); });
    for (const id of all.filter((x) => !right.has(x))) {
      red.push(id);
      const said = await press([id], `points-${id}.alone`);
      if (isRight(said, id)) { found('red beside others, right alone', 'pressed point', id); continue; }
      const at = [...new Set([...said.matchAll(/^\s+see (\w)\b/gm)].map((m) => m[1]))].sort();
      const k = known.find((e) => e.point === id && !e.load);
      found(k && at.length && at.every((l) => k.red.includes(l)) ? 'red, known' : 'red, new', 'pressed point', id, [`its presses ${at.join(', ') || 'did not end'}`]);
    }
    count('pressed points', all.length, red.length);
  },
  walk: () => blocks('blocks of the walk', 'block of the walk', []),
  app: () => blocks('blocks on the app page', 'block on the app page', ['--app']),
};
// The walk has a program of its own, which knows its own known ones.
async function blocks(many, one, more) {
  if (only) {   // the words that a block's first line has, one after another
    const names = firstLines(more.length > 0);
    for (const w of only.filter((x) => names.some((n) => n.includes(x)) && meets([x]))) await walked(many, one, [...more, '--only', w]);
  } else await walked(many, one, more);
}
async function walked(many, one, more) {
  const mark = more.join('').replace(/[^\w-]+/g, '-'), file = path.join(logs, `walk${mark}.json`);
  const r = spawnSync(process.execPath, [path.join(here, 'old-walk.mjs'), '--old', old, '--known', knownAt, '--logs', path.join(logs, `walk${mark}`), '--results', file, ...more], { stdio: ['ignore', 'inherit', 'inherit'] });
  if (!fs.existsSync(file)) { found('red, new', one, 'the walk did not run', [`it ended with ${r.status}`]); return; }
  const all = JSON.parse(fs.readFileSync(file, 'utf8')), red = all.filter((b) => b.say !== 'green');
  for (const b of red) found(b.say, one, `${b.line}  ${b.name.slice(0, 110)}`, b.red);
  count(many, all.length, red.length);
}

console.log(`Each check's own words: ${logs}`);
for (const k of KINDS.filter((x) => kinds.includes(x))) await DO[k]();
const unmet = (only ?? []).filter((w) => !met.has(w));
console.log(`\n${counts.join('\n')}\n\n${list.length} red${only || kinds.length < KINDS.length ? '. This was not everything' : ''}:`);
for (const r of list) {
  console.log(`${r.say}  ${r.what}  ${r.name}`);
  for (const l of r.red) console.log(`    ${l.slice(0, 200)}`);
}
if (unmet.length) console.error(`\nNothing in these kinds has a name like that, so it was not checked: ${unmet.join(', ')}`);
process.exitCode = unmet.length ? 2 : list.some((r) => r.say === 'red, new') ? 1 : 0;
