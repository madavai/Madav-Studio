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
// A check that was skipped did not pass: it is named, and never counted as green.
// What is known stands in tools/old-red-known.json alone: a red one (`red`, or `load` where it is right alone), a skipped one (`skip`),
// and a unit file that is left out because it tests the old rule pages (`left`). In plain words: docs/reference/the-red-checks.md.
// Ends with 1 when something is red or skipped that is not known. It is not part of the gate.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KNOWN, NO_OFFICE, asksOffice, firstLines as linesOf, hasOffice, readKnown } from './old-walk.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const KINDS = ['page', 'programs', 'units', 'points', 'walk', 'app'];
const PROGRAMS = ['python3 tools/tokens.py --check', 'node tools/check-fictional.mjs', 'node tools/check-parts.mjs', 'node tools/check-start.js'];

// Unit checks that pass over their part on a bare machine and still say "ok": their own words do not show it, so it is said here.
const QUIET = [
  { unit: 'test_endless', name: 'test_the_rule', lacks: 'browser' },
  { unit: 'test_core_engine', name: 'test_a_rule_is_given_once', lacks: 'browser' },
  { unit: 'test_deckfile', name: 'the deck opened in another program', lacks: 'office' },
];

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
const count = (what, ran, red, skipped = 0) => { if (!ran) return; counts.push(`${what}: ${ran} ran, ${ran - red - skipped} green${skipped ? `, ${skipped} with skipped checks` : ''}`); console.log(`${new Date().toISOString().slice(11, 16)} UTC  ${counts.at(-1)}`); };

// The checks that a unit file skipped, by what it said of each. One it counts and does not name is said too.
function skips(said) {
  const out = [];
  let name = '?';
  for (const l of said.split('\n')) {
    name = l.match(/^(\w+) \(tests\.[\w.]+\)/)?.[1] ?? name;
    const why = l.match(/\.\.\. skipped (.*)$/);
    if (why) out.push({ name, why: why[1].replace(/^(['"])(.*)\1$/, '$2') });
  }
  const many = Number(said.match(/^(?:OK|FAILED) \(.*skipped=(\d+)/m)?.[1] ?? 0);
  if (many > out.length) out.push({ name: `${many - out.length} more`, why: 'the file does not say which' });
  return out;
}

const DO = {
  async page() {
    const b = await run(['python3', '-m', 'engine', 'build'], 'page');
    const changed = spawnSync('git', ['status', '--porcelain', '--', 'site'], { cwd: old, encoding: 'utf8' });
    const red = !b.ok ? 'the builder stopped with an error' : changed.status === 0 && changed.stdout.trim() ? 'the page that is built is not the one that is kept' : '';
    if (red) found('red, new', 'built page', 'python3 -m engine build', [red]);
    count('the built page', 1, red ? 1 : 0);
  },
  async programs() {
    let red = 0, skipped = 0;
    const some = PROGRAMS.filter(asked);
    for (const p of some) {
      const file = p.split(' ')[1];
      if (!(await run(p.split(' '), p)).ok) { red++; found('red, new', 'check program', p); }
      else if (!hasOffice() && asksOffice(fs.readFileSync(path.join(old, file), 'utf8'))) { skipped++; found('skipped, new', 'check program', p, [NO_OFFICE]); }
    }
    count('check programs no unit check starts', some.length, red, skipped);
  },
  async units() {
    const left = known.filter((k) => k.left).map((k) => k.unit);
    const files = fs.readdirSync(path.join(old, 'tests')).filter((f) => /^test_.*\.py$/.test(f)).map((f) => f.slice(0, -3)).filter((f) => !left.includes(f) && asked(f)).sort();
    const one = (f, name) => run(['python3', '-m', 'unittest', '-v', `tests.${f}`], name), red = [], last = new Map();
    await several(files, 4, async (f) => { const r = await one(f, f); last.set(f, r); if (!r.ok) red.push(f); });
    for (const f of red.sort()) {
      const r = await one(f, `${f}.alone`);
      last.set(f, r);
      found(r.ok ? 'red beside others, right alone' : known.some((k) => k.unit === f && k.red) ? 'red, known' : 'red, new', 'unit check', f);
    }
    // Asked as the old programs ask it.
    const has = { office: hasOffice(), browser: spawnSync(process.execPath, ['-e', 'require("playwright").chromium'], { cwd: path.join(old, 'tools') }).status === 0 };
    let skipped = 0;
    for (const f of files) {
      const s = skips(last.get(f).said), may = known.find((k) => k.unit === f && k.skip)?.skip ?? [];
      for (const q of QUIET.filter((x) => x.unit === f && !has[x.lacks])) s.push({ name: q.name, why: q.lacks === 'office' ? NO_OFFICE : 'no browser, or no Playwright' });
      if (!s.length) continue;
      if (!red.includes(f)) skipped++;
      found(s.every((x) => may.includes(x.name)) ? 'skipped, known' : 'skipped, new', 'unit check', f, s.map((x) => `${x.name}: ${x.why}`));
    }
    count('unit check files', files.length, red.length, skipped);
    if (left.length) console.log(`Left out, because they test the old rule pages and not the app: ${left.join(', ')}`);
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
  const all = JSON.parse(fs.readFileSync(file, 'utf8')), not = all.filter((b) => b.say !== 'green'), skipped = not.filter((b) => b.say.startsWith('skipped'));
  for (const b of not) found(b.say, one, `${b.line}  ${b.name.slice(0, 110)}`, [...b.red, ...b.beside.map((l) => `red beside others alone: ${l}`)]);
  count(many, all.length, not.length - skipped.length, skipped.length);
}

console.log(`Each check's own words: ${logs}`);
for (const k of KINDS.filter((x) => kinds.includes(x))) await DO[k]();
const unmet = (only ?? []).filter((w) => !met.has(w));
console.log(`\n${counts.join('\n')}\n\n${list.filter((r) => r.say.startsWith('red')).length} red, ${list.filter((r) => r.say.startsWith('skipped')).length} with skipped checks${only || kinds.length < KINDS.length ? '. This was not everything' : ''}:`);
for (const r of list) {
  console.log(`${r.say}  ${r.what}  ${r.name}`);
  for (const l of r.red) console.log(`    ${l.slice(0, 200)}`);
}
if (unmet.length) console.error(`\nNothing in these kinds has a name like that, so it was not checked: ${unmet.join(', ')}`);
process.exitCode = unmet.length ? 2 : list.some((r) => r.say.endsWith(', new')) ? 1 : 0;
