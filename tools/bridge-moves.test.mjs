// The bridge on small projects made for the check: a write to a protected figure stops with an error (step 302), and the list of two moves that met
// keeps what both had taken along. The reading, the list and what is refused: tools/bridge.test.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { bridgeProblems, buildBridge, carriedOf, carryProblems, freshList, keptList, LIST, listText, OLD, PAGE, pageText, together, writeBridge } from './bridge.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PROOF = path.join(root, 'apps/bridge/test/proof');
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));
const folder = (name) => { const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), name))); made.push(dir); return dir; };
const put = (dir, file, text) => { fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true }); fs.writeFileSync(path.join(dir, file), text); };
const proofFile = (name) => fs.readFileSync(path.join(PROOF, name), 'utf8');
const oldFiles = (dir, ...names) => names.forEach((name) => put(dir, `${OLD}/${name}`, proofFile(`old/${name}`)));

// A small project: old scripts under the old Studio's folder, and the bridge's own carrying code. Nothing has moved yet.
function project(...more) {
  const dir = folder('a-bridge-');
  oldFiles(dir, 'boot.js', 'sums.js', 'asks.js', ...more);
  put(dir, 'apps/bridge/src/index.ts', fs.readFileSync(path.join(root, 'apps/bridge/src/index.ts'), 'utf8'));
  put(dir, 'docs/reference/.keep', '');
  writeList(dir);
  return dir;
}
function writeList(dir) {
  const list = freshList(dir);
  put(dir, LIST, listText(list));
  put(dir, PAGE, pageText(list));
  return list;
}
// The step of a move: the old script goes, the moved part and its carried file come, and the list is written anew.
function move(dir, name) {
  fs.rmSync(path.join(dir, OLD, `${name}.js`));
  for (const what of ['moved', 'carried']) put(dir, `apps/bridge/src/${what}/${name}.ts`, proofFile(`${what}/${name}.ts`));
  return writeList(dir);
}
async function buildIn(dir) {
  const [list, carried] = [keptList(dir), carriedOf(dir)];
  const problems = carryProblems(list, carried);
  if (!problems.length) writeBridge(dir, await buildBridge(dir, list, carried));
  return problems;
}
// The page: the scripts run one after the other, as a browser runs them, and an old script is asked something.
function page(dir, scripts, ask) {
  const context = vm.createContext({});
  vm.runInContext('var window = this;', context);
  for (const name of scripts) vm.runInContext(fs.readFileSync(path.join(dir, OLD, name), 'utf8'), context, { filename: name });
  return vm.runInContext(ask, context);
}

// The ledger of the old Studio freezes the figures it hands out (proof/before/ledger.js is its text of 29 December 2026). A carried piece that writes to
// one stops with an error, as the strict old script did.
test('a carried piece that writes to a protected figure stops with the same error as the strict old script, and is never silent', async () => {
  const dir = project('marks.js');
  put(dir, `${OLD}/ledger.js`, proofFile('before/ledger.js'));
  put(dir, `${OLD}/asker.js`, 'PORTAL.asker = function (what, kept) { return PORTAL.marks[what](kept); };\n');
  writeList(dir);
  const THREE = ['boot.js', 'ledger.js', 'marks.js', 'asker.js'];
  const ASK = `(function () {
    var book = PORTAL.ledger.book({ share: true }), data = [[1]], ask = function () { return book.ask(data, "q", function () { return { rows: [{ n: "North", v: [5, 7] }] }; }); };
    var said; try { said = PORTAL.asker("clear", ask()); } catch (e) { said = e.name + ": " + e.message; }
    return said + " | kept: " + PORTAL.asker("first", ask()) + " | its own: " + PORTAL.asker("clear", { rows: [{ v: [5] }] });
  })()`;
  const STOPPED = /^TypeError: Cannot assign to read only property '0' of object '\[object Array\]' \| kept: 5 \| its own: 0$/;
  const before = page(dir, THREE, ASK);
  assert.match(before, STOPPED, 'the old script');
  move(dir, 'marks');
  assert.deepEqual(await buildIn(dir), []);
  assert.equal(page(dir, THREE, ASK), before, 'the made script stops the same way');
  const script = fs.readFileSync(path.join(dir, OLD, 'marks.js'), 'utf8');
  assert.match(script, /^\/\/ Made by [^\n]*\n\(function\(\) \{\n  "use strict";\n/, 'it says so first of all in its own function');
  put(dir, `${OLD}/marks.js`, script.replace('  "use strict";\n', ''));
  assert.match(page(dir, THREE, ASK), /^5 \| kept: 5/, 'without it the write is lost, and nothing says so');
  assert.match((await bridgeProblems(dir)).join('\n'), /marks\.js is not what apps\/bridge\/src\/carried\/ builds today/, 'and the check is red for it');
});

// Two moves side by side, each on a branch of its own: one takes sums.js along, the other notes.js. They meet, and the list is one side's.
async function met() {
  const start = project('log.js', 'notes.js');
  const branch = (how) => { const dir = folder('a-branch-'); fs.cpSync(start, dir, { recursive: true }); how(dir); return dir; };
  const [one, other] = [branch((dir) => move(dir, 'sums')), branch((dir) => move(dir, 'notes'))];
  const both = branch((dir) => { move(dir, 'sums'); move(dir, 'notes'); });      // the same two moves, one after the other
  const [mine, theirs] = [keptList(one), keptList(other)];
  assert.deepEqual([mine.names['log.moved'].moved, theirs.names['log.moved'].moved], [[], ['notes.js']]);
  // where they meet, what each took along is gone, and both carried files are there
  move(one, 'notes');
  put(one, LIST, listText(mine));
  return { dir: one, theirs, both };
}

test('two moves that met: the list as they leave it still knows what one side alone had taken along', async () => {
  const { dir, theirs, both } = await met();
  // a side whose list was written before the other script was cut free knows nothing of the names it was cut into
  const mine = keptList(dir);
  for (const name of ['notes', 'log.moved', 'log.last', 'views.count']) if (mine.names[name]) mine.names[name] = { offers: [], moved: [], asks: [] };
  put(dir, LIST, listText(mine));
  const lost = writeList(dir);
  assert.deepEqual(lost.names['log.moved'].moved, [], 'what the other side knew is lost');
  const problems = await bridgeProblems(dir);
  assert.match(problems.join('\n'), /carried\/notes\.ts: "log\.moved" is carried, and the list \(apps\/bridge\/src\/names\.json\) does not know that it has moved\. .* `node tools\/bridge\.mjs --write --with <the other side's names\.json>`/);
  assert.ok(problems.every((p) => !p.includes('sums.ts')), 'and nothing is said of what this side took along');
  assert.deepEqual(await buildIn(dir), problems, 'nothing is built from it either');
  // the other side's list is laid beside it
  for (const list of [together(lost, theirs), together(theirs, lost)]) {
    const mended = freshList(dir, list);
    assert.equal(listText(mended), listText(keptList(both)), 'the same list as with one move after the other, whichever side comes first');
  }
  put(dir, LIST, listText(freshList(dir, together(lost, theirs))));
  put(dir, PAGE, pageText(keptList(dir)));
  assert.deepEqual(await buildIn(dir), []);
  assert.deepEqual(await bridgeProblems(dir), []);
  assert.equal(page(dir, ['boot.js', 'log.js', 'notes.js'], 'PORTAL.log.add("a"); PORTAL.log.lines[0] + "|" + PORTAL.log.say("x") + "|" + PORTAL.log.size() + "|" + PORTAL.log.last()'), 'a (moved)|said x|3|the last line');
});
