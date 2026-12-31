// The bridge to the old shared name: the reading of the names, the list, what is refused, and the proof with a part made for the check alone.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { readNames, readScript } from './bridge-names.mjs';
import { askersOf, bridgeProblems, buildBridge, carriedOf, carryProblems, CARRIED, countOf, droppedOf, freshList, keptList, LIST, listText, OLD, PAGE, pageText, writeBridge } from './bridge.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PROOF = path.join(root, 'apps/bridge/test/proof');
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const put = (dir, file, text) => { fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true }); fs.writeFileSync(path.join(dir, file), text); };
const proofFile = (name) => fs.readFileSync(path.join(PROOF, name), 'utf8');

// A small project of its own: three old scripts under the old Studio's folder, and the bridge's own carrying code. Nothing has moved yet.
function project() {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-bridge-')));
  made.push(dir);
  for (const name of ['boot.js', 'sums.js', 'asks.js']) put(dir, `${OLD}/${name}`, proofFile(`old/${name}`));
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
// The step of a move: the old script goes, the moved part and its carried file come. The list is written anew, and the bridge is built.
function move(dir, carried = proofFile('carried/sums.ts')) {
  fs.rmSync(path.join(dir, OLD, 'sums.js'), { force: true });
  put(dir, 'apps/bridge/src/moved/sums.ts', proofFile('moved/sums.ts'));
  put(dir, `${CARRIED}/sums.ts`, carried);
  return writeList(dir);
}
async function buildIn(dir) {
  const list = keptList(dir);
  const carried = carriedOf(dir);
  const problems = carryProblems(list, carried);
  if (!problems.length) writeBridge(dir, await buildBridge(dir, list, carried));
  return problems;
}
// The page: the scripts run one after the other, as a browser runs them, and an old script is asked something.
function page(dir, scripts, ask = 'PORTAL.report(8)') {
  const context = vm.createContext({});
  vm.runInContext('var window = this;', context);
  for (const name of scripts) vm.runInContext(fs.readFileSync(path.join(dir, OLD, name), 'utf8'), context, { filename: name });
  return vm.runInContext(ask, context);
}
const BEFORE = 'twice 16, half 4, total 17';

test('the reader: a name hung on the shared name, by its own name, by a second name, or in the first script', () => {
  const read = (text) => readScript([{ file: 'a.js', text }]);
  const offered = (text) => read(text).offers.map((o) => o.name);
  assert.deepEqual(offered('PORTAL.exact = { add: add };'), ['exact']);
  assert.deepEqual(offered('window.PORTAL = { views: {}, "from": {}, view: function (n) { var x = { no: 1 }; } };'), ['views', 'from', 'view']);
  assert.deepEqual(offered('(function () { var P = window.PORTAL = window.PORTAL || {}; P.menu = 1; })();'), ['menu']);
  assert.deepEqual(offered('var G = this, P = (G.PORTAL = G.PORTAL || {}), W = P.widgets; W.plot = 1; P.shell.lang = 2;'), ['widgets.plot', 'shell.lang']);
  assert.deepEqual(offered('var P = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : (globalThis.PORTAL = globalThis.PORTAL || {})); P.stack = 1;'), ['stack']);
  assert.deepEqual(offered('// PORTAL.note = 1\nvar s = "PORTAL.text = 1", r = /PORTAL.re = 1/;'), [], 'a note, a text and a pattern are no script');
});

test('the reader: a second name holds only inside the function that makes it', () => {
  const { offers, asks } = readScript([{ file: 'a.js', text: 'function a() { var P = PORTAL; P.one = 1; } function b(P) { P.two = 2; P.three(); } function c() { var P = other(); P.four = 4; }' }]);
  assert.deepEqual(offers.map((o) => o.name), ['one']);
  assert.deepEqual(asks, []);
});

test('the reader: who asks, and who hands a name on whole', () => {
  const { asks, unread } = readScript([{ file: 'a.js', text: 'var P = PORTAL, S = P.shell; S.lang.now(); if (P.exact) draw(P.widgets, 1); P.kpiHost[which](); Object.keys(P).forEach(f);' }]);
  assert.deepEqual(asks.map((a) => `${a.name}${a.all ? ' (all of it)' : ''}`), ['shell', 'shell.lang.now', 'exact', 'widgets (all of it)', 'kpiHost (all of it)']);
  assert.equal(unread.length, 1);
  assert.match(unread[0].why, /the whole shared name is handed on/);
});

test('the reader: a script kept in parts is one script, and each name is counted for the part it stands in', () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-bridge-')));
  made.push(dir);
  put(dir, 'shell/parts.txt', '# the parts, in their order\nhead.js\nfoot.js\n');
  put(dir, 'shell/head.js', '(function () { var P = PORTAL; P.shell = {};');
  put(dir, 'shell/foot.js', 'P.shell.lang = P.exact.add(1, 2); })();');
  put(dir, 'exact.js', 'PORTAL.exact = {};');
  put(dir, 'page.html', '<script type="application/json">{"PORTAL.no": 1}</script><script id="boot">window.PORTAL = { views: {} };</script>');
  assert.deepEqual(Object.fromEntries(readNames(dir).names), {
    exact: { offers: ['exact.js'], asks: ['shell/foot.js'] },
    shell: { offers: ['shell/head.js'], asks: ['shell/foot.js'] },
    'shell.lang': { offers: ['shell/foot.js'], asks: [] },
    views: { offers: ['page.html'], asks: [] },
  });
});

test('the list of what existed: every name, who offers it, who asks for it, and the count', () => {
  const dir = project();
  const list = keptList(dir);
  assert.deepEqual(list.names, {
    half: { offers: ['sums.js'], moved: [], asks: ['asks.js'] },
    report: { offers: ['asks.js'], moved: [], asks: [] },
    spare: { offers: ['sums.js'], moved: [], asks: [] },
    sums: { offers: ['sums.js'], moved: [], asks: ['asks.js'] },
    total: { offers: ['asks.js'], moved: [], asks: [] },
    view: { offers: ['boot.js'], moved: [], asks: [] },
    views: { offers: ['boot.js'], moved: [], asks: [] },
  });
  assert.deepEqual(list.count, { names: 7, asked: 2, byName: 2 });
  assert.match(fs.readFileSync(path.join(dir, PAGE), 'utf8'), /\*\*7 names\*\* hang on the shared name.\n- \*\*2 are still asked for\*\*/);
});

test('the check fails when the list is behind the old scripts, and passes when it is made anew', async () => {
  const dir = project();
  assert.deepEqual(await bridgeProblems(dir), []);
  fs.appendFileSync(path.join(dir, OLD, 'asks.js'), 'PORTAL.fresh = PORTAL.spare();\n');
  const problems = await bridgeProblems(dir);
  assert.match(problems.join('\n'), /names\.json is behind the old scripts/);
  writeList(dir);
  assert.deepEqual(await bridgeProblems(dir), []);
});

test('the proof: an old script gets the moved function through the bridge, and the same answer as before', async () => {
  const dir = project();
  assert.equal(page(dir, ['boot.js', 'sums.js', 'asks.js']), BEFORE, 'before the move');
  const list = move(dir);
  assert.deepEqual(list.names.sums, { offers: [], moved: ['sums.js'], asks: ['asks.js'] });
  assert.throws(() => page(dir, ['boot.js', 'asks.js']), /Cannot read properties of undefined/, 'without the bridge the old script finds nothing');
  assert.deepEqual(await buildIn(dir), []);
  const script = fs.readFileSync(path.join(dir, OLD, 'sums.js'), 'utf8');
  assert.match(script, /^\/\/ Made by tools\/bridge\.mjs from apps\/bridge\/src\/carried\/sums\.ts/);
  assert.equal(page(dir, ['boot.js', 'sums.js', 'asks.js']), BEFORE, 'after the move, the made script stands where the old one stood');
  assert.equal(page(dir, ['boot.js', 'sums.js', 'asks.js'], 'PORTAL.sums.add.toString()'), 'function(a, b) { return a + b }', 'and what the old script calls is the moved function');
  assert.doesNotMatch(fs.readFileSync(path.join(dir, 'apps/bridge/src/moved/sums.ts'), 'utf8'), /PORTAL|window/, 'the moved part does not know the shared name');
  assert.deepEqual(await bridgeProblems(dir), [], 'and the check holds the made script up to date');
  assert.deepEqual(readNames(path.join(dir, OLD), ['sums']).names.get('sums'), { offers: [], asks: ['asks.js'] }, 'a made script is no old script: it offers nothing in the reading');
});

test('the made script also works where there is no window, and under the name a downloaded file gives the shared name', async () => {
  const dir = project();
  move(dir);
  await buildIn(dir);
  const script = fs.readFileSync(path.join(dir, OLD, 'sums.js'), 'utf8');
  const node = vm.createContext({});
  vm.runInContext(script, node);
  assert.equal(vm.runInContext('PORTAL.half(8)', node), 4);
  const file = vm.createContext({});
  vm.runInContext(`var window = this; ${script.replace(/\bPORTAL\b/g, 'VW')}`, file);
  assert.equal(vm.runInContext('VW.half(8) + (typeof PORTAL)', file), '4undefined');
});

test('a name that is not on the list is refused: the build fails and names it', async () => {
  const dir = project();
  move(dir, proofFile('carried/sums.ts').replace('{ sums, half, spare }', '{ sums, half, spare, brandNew: half }'));
  const problems = await buildIn(dir);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /carried\/sums\.ts: "brandNew" is not on the list of what existed .* The bridge only carries what existed/);
  assert.ok(!fs.existsSync(path.join(dir, OLD, 'sums.js')), 'and nothing was made');
});

test('a name an old script still asks for and the moved part does not offer: the build fails, names it and says who asks', async () => {
  const dir = project();
  move(dir, proofFile('carried/sums.ts').replace('{ sums, half, spare }', '{ sums, spare }'));
  const problems = await buildIn(dir);
  assert.deepEqual(problems, [`"half" is still asked for by asks.js, and no moved part offers it. It was offered by sums.js: its carried file in ${CARRIED}/ has to name it.`]);
  assert.match((await bridgeProblems(dir)).join('\n'), /"half" is still asked for by asks\.js/, 'the check says the same');
});

test('a name the moved part names and does not bring: the build fails', async () => {
  const dir = project();
  move(dir);
  put(dir, 'apps/bridge/src/moved/sums.ts', proofFile('moved/sums.ts').replace('export const half', 'const half'));
  await assert.rejects(buildIn(dir), /No matching export in "apps\/bridge\/src\/moved\/sums\.ts" for import "half"/);
});

test('a name nobody asks for is dropped: it is on the list, and the bridge no longer carries it', async () => {
  const dir = project();
  const list = move(dir);
  assert.deepEqual(list.names.spare, { offers: [], moved: ['sums.js'], asks: [] });
  assert.deepEqual(countOf(list), { names: 7, asked: 2, byName: 2, old: 4, moved: 3, carried: 2, never: 0 });
  await buildIn(dir);
  assert.equal(page(dir, ['boot.js', 'sums.js', 'asks.js'], 'typeof PORTAL.spare + " " + typeof PORTAL.half'), 'undefined function');
  assert.match(fs.readFileSync(path.join(dir, PAGE), 'utf8'), /\| `spare` \| moved, was `sums\.js` \| \*\*nobody any more: the bridge no longer carries it\*\* \|/);
  // the last old script that asks moves away too: the list shrinks, and nothing is hung any more
  fs.writeFileSync(path.join(dir, OLD, 'asks.js'), '// moved\n');
  assert.deepEqual(countOf(writeList(dir)), { names: 7, asked: 0, byName: 0, old: 2, moved: 5, carried: 0, never: 0 });
  await buildIn(dir);
  assert.equal(page(dir, ['boot.js', 'sums.js'], 'Object.keys(PORTAL).join()'), 'views,view');
});

// A second project: a script that hangs a name under another script's name, as the old Studio's said.js does under history.
function homes() {
  const dir = project();
  for (const name of ['log.js', 'notes.js']) put(dir, `${OLD}/${name}`, proofFile(`old/${name}`));
  writeList(dir);
  return dir;
}
function moveNotes(dir) {
  fs.rmSync(path.join(dir, OLD, 'notes.js'));
  put(dir, 'apps/bridge/src/moved/notes.ts', proofFile('moved/notes.ts'));
  put(dir, `${CARRIED}/notes.ts`, proofFile('carried/notes.ts'));
  return writeList(dir);
}
const HOMES = ['boot.js', 'log.js', 'notes.js'];
const ASK = 'PORTAL.log.add("a"); PORTAL.log.lines[0] + "|" + PORTAL.log.say("x") + "|" + PORTAL.log.size() + "|" + PORTAL.log.last()';

test('a name under another name keeps who asks for it when its script moves, and is still hung', async () => {
  const dir = homes();
  const before = keptList(dir);
  assert.deepEqual(before.names['log.moved'], { offers: ['notes.js'], moved: [], asks: ['log.js'], where: true });
  assert.deepEqual(before.names['views.count'], { offers: ['notes.js'], moved: [], asks: ['log.js'] });
  assert.equal(page(dir, HOMES, ASK), 'a (moved)|said x|3|the last line', 'before the move');
  const list = moveNotes(dir);
  assert.deepEqual(list.names['log.moved'], { offers: [], moved: ['notes.js'], asks: ['log.js'], where: true }, 'the old script that asks for it is still named, and how it was hung is kept');
  assert.deepEqual(list.names['views.count'], { offers: [], moved: ['notes.js'], asks: ['log.js'] });
  assert.deepEqual(list.names.log.asks, [], 'and what asks for log.moved is not counted for log instead');
  assert.deepEqual(droppedOf(list, carriedOf(dir)[0]), []);
  assert.deepEqual(await buildIn(dir), []);
  assert.equal(page(dir, HOMES, ASK), 'a (moved)|said x|3|the last line', 'after the move: the home kept a place by null and a default, and both are written over as before');
  assert.deepEqual(await bridgeProblems(dir), []);
});

test('a name under another name that is still asked for and not offered fails the build, and says who asks', async () => {
  const dir = homes();
  fs.rmSync(path.join(dir, OLD, 'notes.js'));
  put(dir, 'apps/bridge/src/moved/notes.ts', proofFile('moved/notes.ts'));
  put(dir, `${CARRIED}/notes.ts`, proofFile('carried/notes.ts').replace(", 'log.moved': moved", ''));
  writeList(dir);
  assert.match((await buildIn(dir)).join('\n'), /"log\.moved" is still asked for by log\.js, and no moved part offers it\. It was offered by notes\.js/);
});

test('what hangs under a name is never dropped while that name is still asked for', () => {
  const list = { walks: [], unread: [], names: {
    home: { offers: ['home.js'], moved: [], asks: ['asks.js'] },
    'home.under': { offers: [], moved: ['gone.js'], asks: [] },
    'home.under.deep': { offers: [], moved: ['gone.js'], asks: [] },
    lone: { offers: ['lone.js'], moved: [], asks: [] },
    'lone.under': { offers: [], moved: ['gone.js'], asks: [] },
  } };
  assert.deepEqual(askersOf(list, 'home.under'), ['asks.js']);
  assert.deepEqual(askersOf(list, 'home.under.deep'), ['asks.js']);
  assert.deepEqual(droppedOf(list, { names: ['home.under', 'home.under.deep', 'lone.under'] }), ['lone.under']);
  assert.match(pageText(list), /\| `home\.under` \| moved, was `gone\.js` \| through its home: 1 \|/);
  assert.deepEqual(carryProblems(list, []).length, 2, 'and the build asks for both of them');
});

test('without the made script the home keeps what it held: nothing moved, and the default', () => {
  const dir = homes();
  assert.equal(page(dir, ['boot.js', 'log.js'], 'PORTAL.log.add("a"); PORTAL.log.lines[0] + "|" + PORTAL.log.last()'), 'a|the default');
});

test('a piece of a script kept in parts that is deleted and still named in parts.txt: a plain sentence, not a raw error', () => {
  const dir = project();
  put(dir, `${OLD}/shell/parts.txt`, 'head.js\nspeak.js\n');
  put(dir, `${OLD}/shell/head.js`, 'PORTAL.shell = {};');
  assert.throws(() => freshList(dir), /old-studio\/templates\/shell\/parts\.txt names speak\.js, which is not there\. A piece of a script kept in parts is cut free of parts\.txt before it is carried/);
});

test('a name hung only where its home stands: the made script is silent in a downloaded file, which takes it without the home', async () => {
  const dir = homes();
  moveNotes(dir);
  await buildIn(dir);
  const script = fs.readFileSync(path.join(dir, OLD, 'notes.js'), 'utf8');
  // a downloaded file: its own name for the shared name, this script, and never the script that is the home of `log`
  const file = vm.createContext({});
  vm.runInContext(`var window = this; window.VW = { views: {} }; ${script.replace(/\bPORTAL\b/g, 'VW')}`, file);
  assert.equal(vm.runInContext('VW.notes.say("x") + "|" + VW.views.count() + "|" + typeof VW.log', file), 'said x|3|undefined');
  // a name that was hung without that condition still fails loudly where its home is missing
  const bare = vm.createContext({});
  assert.throws(() => vm.runInContext(`var window = this; window.PORTAL = {}; ${script}`, bare), /"views\.count" cannot be hung, because "views" is not there yet/);
});

test('the reader: a name hung only where its home stands, in the old scripts\' ways', () => {
  const where = (text) => readScript([{ file: 'a.js', text }]).offers.map((o) => `${o.name}${o.where ? ' (where)' : ''}`);
  assert.deepEqual(where('if (PORTAL.history) PORTAL.history.moved = function () { var x; PORTAL.history.inner = 1; }; PORTAL.history.after = 1;'), ['history.moved (where)', 'history.inner (where)', 'history.after']);
  assert.deepEqual(where('var DR = PORTAL.drive || null; if (PORTAL.bringin && DR) { go(); PORTAL.bringin.seam.drive = {}; } PORTAL.bringin.late = 1;'), ['bringin.seam.drive (where)', 'bringin.late']);
  assert.deepEqual(where('if (!PORTAL.a) PORTAL.a.x = 1; if (PORTAL.b || other) PORTAL.b.x = 1; if (PORTAL.c) PORTAL.d.x = 1; if (PORTAL.e.x) PORTAL.e.x = 2;'), ['a.x', 'b.x', 'd.x', 'e.x']);
  const d = readScript([{ file: 'a.js', text: 'var d = PORTAL.ledger && PORTAL.ledger.done; if (d && a) { d.cellAsk = 1; }' }]);
  assert.deepEqual(d.offers.map((o) => [o.name, o.where]), [['ledger.done.cellAsk', true]]);
});

test('the reader: a second name made with "|| null" is followed', () => {
  const { asks } = readScript([{ file: 'a.js', text: 'var DR = PORTAL.drive || null, KD = DR && DR.keep; KD.newer(1);' }]);
  assert.ok(asks.some((a) => a.name === 'drive.keep.newer'));
});

test('the old Studio: a real name under another name keeps who asks for it when its script goes', () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'the-old-scripts-')));
  made.push(dir);
  fs.cpSync(path.join(root, OLD), path.join(dir, OLD), { recursive: true });
  fs.rmSync(path.join(dir, OLD, 'said.js'));
  fs.writeFileSync(path.join(dir, OLD, 'shell/speak.js'), '');      // a part of a script kept in parts: cut out, its place in the list of parts stays
  const list = freshList(dir, keptList(root));
  assert.deepEqual(list.names['history.moved'], { offers: [], moved: ['said.js'], asks: ['history.js'], where: true });
  assert.deepEqual(list.names['shell.lang'].moved, ['shell/speak.js']);
  assert.ok(list.names['shell.lang'].asks.length > 80, 'shell.lang is asked for by more than eighty old scripts, also after its script has gone');
  const problems = carryProblems(list, []).join('\n');
  assert.match(problems, /"history\.moved" is still asked for by history\.js, and no moved part offers it/);
  assert.match(problems, /"shell\.lang" is still asked for by /);
  const kept = keptList(root).names;
  assert.deepEqual(kept['drive.keep'].asks, ['shell/drive.js']);
  for (const name of ['bringin.seam.drive', 'bringin.seam.folder', 'icons.keptRules', 'shell.keptRules']) assert.ok(askersOf(keptList(root), name).length, `${name} stays hung through its home`);
});

test('a name an old script still offers is not carried a second time', async () => {
  const dir = project();
  put(dir, 'apps/bridge/src/moved/sums.ts', proofFile('moved/sums.ts'));
  put(dir, `${CARRIED}/other.ts`, proofFile('carried/sums.ts'));
  assert.match((await buildIn(dir)).join('\n'), /"sums" is still offered by an old script \(sums\.js\)\. Take it off the old file first/);
});

test('a carried file that is taken away takes its made script with it', async () => {
  const dir = project();
  move(dir);
  await buildIn(dir);
  fs.rmSync(path.join(dir, CARRIED), { recursive: true });
  fs.writeFileSync(path.join(dir, OLD, 'asks.js'), '// moved\n');
  writeList(dir);
  assert.match((await bridgeProblems(dir)).join('\n'), /sums\.js was made by the bridge, and nothing carries it any more/);
  await buildIn(dir);
  assert.ok(!fs.existsSync(path.join(dir, OLD, 'sums.js')));
});

test('the list of the old Studio is what its scripts say today, and nothing is carried that may not be', async () => {
  assert.deepEqual(await bridgeProblems(root), []);
  const list = keptList(root);
  assert.ok(list.count.names > 400, 'the old Studio hangs some hundreds of names on its shared name');
  for (const name of ['shell', 'motion', 'views']) assert.ok(list.names[name]?.offers.length, `${name} is offered by an old script`);
  assert.deepEqual(list.names.exact.moved, ['exact.js']);
});

// The real page of the old Studio, built by its own builder from a copy, with one real, tiny name carried by the bridge.
let playwright = null;
try { playwright = createRequire(import.meta.url)('playwright'); } catch { /* not on this machine */ }
const python = spawnSync('python3', ['--version']).status === 0;
const why = !playwright ? 'NOT CHECKED HERE: this machine has no Playwright' : !python ? 'NOT CHECKED HERE: this machine has no python3' : false;

test('the old page in a browser: a real name is carried by the bridge, with the same answer and no error', { skip: why, timeout: 300000 }, async () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'the-old-page-')));
  made.push(dir);
  const old = path.join(dir, 'old-studio');
  for (const what of ['engine', 'templates', 'data', 'assets', 'themes', 'sample/made-up', 'portal.config.json', 'madav.product.json']) {
    if (fs.existsSync(path.join(root, 'old-studio', what))) fs.cpSync(path.join(root, 'old-studio', what), path.join(old, what), { recursive: true });
  }
  for (const what of ['apps/bridge/src', PAGE]) fs.cpSync(path.join(root, what), path.join(dir, what), { recursive: true });
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(dir, 'node_modules'));
  fs.copyFileSync(path.join(PROOF, 'before/fileplay.js'), path.join(old, 'templates/fileplay.js'));      // the old script's own text, kept beside this check: the real one has moved
  const builds = (out) => {
    const r = spawnSync('python3', ['-W', 'ignore', '-m', 'engine', 'build', '--test', '--out', path.join(dir, out)], { cwd: old, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return pathToFileURL(path.join(dir, out, 'index.html')).href;
  };
  const browser = await playwright.chromium.launch();
  const ASK = 'JSON.stringify([PORTAL.fileplay.what([["a", "Price"], ["b", "Cost"], ["c", "Rent"]], [20, -80, 0]), Object.keys(PORTAL).length])';
  const opened = async (url) => {
    const tab = await browser.newPage();
    const errors = [];
    tab.on('pageerror', (e) => errors.push(String(e)));
    tab.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await tab.goto(url, { waitUntil: 'load' });
    await tab.waitForFunction('typeof PORTAL === "object" && !!PORTAL.shell && !!PORTAL.blocks');
    const out = { answer: await tab.evaluate(ASK), how: await tab.evaluate('String(PORTAL.fileplay.what)'), errors };
    await tab.close();
    return out;
  };
  try {
    const before = await opened(builds('before'));
    // the step of a move, in the copy: the old script goes, its carried file comes, the list is written anew, the bridge is built
    fs.rmSync(path.join(old, 'templates/fileplay.js'));
    fs.cpSync(path.join(PROOF, 'real/moved'), path.join(dir, 'apps/bridge/src/moved'), { recursive: true });
    fs.cpSync(path.join(PROOF, 'real/carried'), path.join(dir, CARRIED), { recursive: true });
    const list = writeList(dir);
    assert.deepEqual(list.names.fileplay.moved, ['fileplay.js']);
    assert.ok(list.names.fileplay.asks.includes('blocks.js'));
    assert.deepEqual(await buildIn(dir), []);
    assert.match(fs.readFileSync(path.join(old, 'templates/fileplay.js'), 'utf8'), /^\/\/ Made by tools\/bridge\.mjs/);
    const after = await opened(builds('after'));
    assert.equal(after.answer, before.answer, 'the same answer as before');
    assert.match(before.answer, /^\[\{"f":0\.6,"said":\[\["Price",20\],\["Cost",-50\]\]\},\d+\]$/);
    assert.notEqual(after.how, before.how, 'and it is the moved function that answers');
    assert.deepEqual(after.errors, before.errors, 'no error that was not there before');
    assert.deepEqual(after.errors, [], 'and none at all');
  } finally { await browser.close(); }
});
