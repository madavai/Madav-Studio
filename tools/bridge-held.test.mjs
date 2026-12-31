// A made script in a downloaded file (tools/bridge-held.mjs): it goes wherever a script goes that asks for it, and stands before what was cut out of that script.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { heldIn, heldProblems } from './bridge-held.mjs';
import { bridgeProblems, carriedOf, keptList, LIST, listText, PAGE, pageText, writeBridge, buildBridge, freshList } from './bridge.mjs';
import { readNames, withoutMarked } from './bridge-names.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPTS = 'old-studio/engine/scripts.json';
const SHELL = 'old-studio/templates/shell.html';
const copies = [];
after(() => copies.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

// A list of scripts and its page, made up: cut.js was cut out of asks.js, and old.js is a script of the old Studio that asks.js asks when it is called.
const script = (id, places, ...files) => ({ script: id, ...places, files: files.map((f) => (typeof f === 'string' ? { file: f } : f)) });
const tags = (...ids) => ids.map((id) => `<script id="${id.replace('!', '')}"${id.endsWith('!') ? '' : ' data-part'}></script>`).join('\n');
const held = (page, html, name = 'cutAsks', made = 'cut.js') => heldProblems({ data: { page }, page: html, made: [{ stands: made, names: [name] }], asks: () => ['asks.js'] });

test('handed to every file: the made script is red when it is not handed, and when it stands after the script that asks it', () => {
  const rows = (mine, its) => [script('a', mine, 'cut.js'), script('b', its, 'asks.js')];
  assert.deepEqual(held(rows({ handed: 10 }, { handed: 20 }), tags('a', 'b')), []);
  assert.deepEqual(held(rows({}, { handed: 20 }), tags('a', 'b')), [`cut.js is not in every downloaded file that carries asks.js, which asks it for "cutAsks": ${SCRIPTS}, "handed".`]);
  assert.deepEqual(held(rows({ handed: 30 }, { handed: 20 }), tags('a', 'b')), [`cut.js stands after asks.js in a downloaded file, and asks.js asks it for "cutAsks": ${SCRIPTS}, "handed". It has to stand before.`]);
  assert.equal(held(rows({ handed: 30 }, { handed: 20 }), tags('a', 'b'), 'old').length, 1, 'so for any name');
  assert.equal(held([script('b', { handed: 20 }, 'asks.js')], tags('b')).length, 2, 'a made script that is on no page goes into no file, of either kind');
});

test('the viewer\'s own files come after the scripts that are handed', () => {
  const rows = (mine, its) => [script('a', {}, { file: 'cut.js', ...mine }), script('b', {}, { file: 'asks.js', ...its })];
  assert.deepEqual(held(rows({ viewer: 10 }, { viewer: 20 }), tags('a', 'b')), []);
  assert.match(held(rows({}, { viewer: 20 }), tags('a', 'b'))[0], /^cut\.js is not in every .* asks\.js, .*"viewer"\.$/);
  assert.match(held(rows({ viewer: 30 }, { viewer: 20 }), tags('a', 'b'))[0], /^cut\.js stands after asks\.js/);
  assert.deepEqual(held([script('a', { handed: 90 }, 'cut.js'), script('b', {}, { file: 'asks.js', viewer: 1 })], tags('a', 'b')), []);
  const later = [script('a', {}, { file: 'cut.js', viewer: 1 }), script('b', { handed: 90 }, 'asks.js')];
  assert.match(held(later, tags('a', 'b'))[0], /^cut\.js stands after asks\.js/, 'a cut piece is asked for as the script loads');
  assert.deepEqual(held(later, tags('a', 'b'), 'old'), [], 'a name of the old Studio is asked for once it is called, as exact.js always was');
});

test('asked for by some files only: the made script comes with the same script, or by what asks for both', () => {
  assert.deepEqual(held([script('a', { asked: 10, by: 'x' }, 'cut.js', 'asks.js')], tags('a')), []);
  assert.deepEqual(held([script('a', { asked: 10 }, 'cut.js', 'asks.js')], tags('a')), [], 'the same script, also where the list does not say what asks for it');
  assert.match(held([script('a', { asked: 10, by: 'x' }, 'asks.js', 'cut.js')], tags('a'))[0], /^cut\.js stands after asks\.js/);
  assert.deepEqual(held([script('a', { asked: 10, by: 'x' }, 'cut.js'), script('b', { asked: 20, by: 'x' }, 'asks.js')], tags('a', 'b')), []);
  assert.match(held([script('a', { asked: 10, by: 'x' }, 'cut.js'), script('b', { asked: 20, by: 'y' }, 'asks.js')], tags('a', 'b'))[0], /^cut\.js is not in every/);
  assert.match(held([script('a', { asked: 10, by: 'x' }, 'cut.js'), script('b', { handed: 20 }, 'asks.js')], tags('a', 'b'))[0], /^cut\.js is not in every/, 'a script every file has asks one that only some have');
  assert.deepEqual(held([script('a', { handed: 10 }, 'cut.js'), script('b', { asked: 20, by: 'y' }, 'asks.js')], tags('a', 'b')), []);
});

test('a file of the page\'s own scripts: the tag of the made script says data-part too, and stands before', () => {
  const rows = [script('a', {}, 'cut.js'), script('b', {}, 'asks.js')];
  assert.deepEqual(held(rows, tags('a', 'b')), []);
  assert.deepEqual(held(rows, tags('a!', 'b')), [`cut.js is not in every downloaded file that carries asks.js, which asks it for "cutAsks": ${SHELL}, \`data-part\` on its tag.`]);
  assert.match(held([...rows].reverse(), tags('b', 'a'))[0], /^cut\.js stands after asks\.js/);
  assert.deepEqual(held(rows, tags('a!', 'b!')), [], 'a script no file carries asks nothing of one');
  assert.deepEqual(held(rows, tags('a', 'b!')), []);
});

test('a part of a joined script asks as its script does', () => {
  const joined = script('b', { handed: 20 }, { file: 'all.js', parts: [{ file: 'all/one.js' }, { file: 'asks.js' }] });
  assert.deepEqual(held([script('a', { handed: 10 }, 'cut.js'), joined], tags('a', 'b')), []);
  assert.equal(held([script('a', {}, 'cut.js'), joined], tags('a', 'b')).length, 1);
});

test('what stands between the marks is not in a file, also from one part into the next', () => {
  const cut = (...texts) => withoutMarked(texts.map((text, i) => ({ file: `${i}.js`, text }))).map((p) => p.text);
  assert.deepEqual(cut('a /*app<*/ b /*>app*/ c /*app<*/ d', 'e', 'f /*>app*/ g'), ['a  c ', '', ' g']);
  assert.deepEqual(cut('a', 'b'), ['a', 'b']);
});

// The real list, with one thing changed at a time. Which scripts are made is read, so a move changes nothing here.
const data = JSON.parse(fs.readFileSync(path.join(root, SCRIPTS), 'utf8'));
const html = fs.readFileSync(path.join(root, SHELL), 'utf8');
const list = keptList(root);
const made = carriedOf(root);
const carried = readNames(path.join(root, 'old-studio/templates'), Object.keys(list.names), true).names;
const today = (page, shell = html, of = made) => heldProblems({ data: { ...data, page }, page: shell, made: of, asks: (name) => (/^cut[A-Z]/.test(name) ? carried.get(name)?.asks : null) ?? [] });

test('today\'s list holds', () => {
  assert.deepEqual(heldIn(root, list, made), []);
  assert.deepEqual(today(data.page), []);
});

test('the real list with `handed` taken off the row of one made script, or with the script put after the one that asks it: red, and both are named', () => {
  let looked = 0;
  for (const c of made) {
    const asker = carried.get(c.names[0])?.asks[0];
    const row = data.page.find((s) => s.handed !== undefined && s.files[0].file === c.stands);
    if (!row || !/^cut[A-Z]/.test(c.names[0]) || !asker) continue;
    const its = data.page.find((s) => s.files.some((f) => f.file === asker || f.parts?.some((p) => p.file === asker)));
    const off = today(data.page.map((s) => (s === row ? { script: s.script, files: s.files } : s)));
    assert.deepEqual(off.map((x) => x.split(', which asks')[0]), carried.get(c.names[0]).asks.map((x) => `${c.stands} is not in every downloaded file that carries ${x}`));
    const late = today(data.page.map((s) => (s === row ? { ...s, handed: its.handed + 0.5 } : s)));
    assert.deepEqual(late.map((x) => x.split(' in a downloaded file')[0]), carried.get(c.names[0]).asks.map((x) => `${c.stands} stands after ${x}`));
    looked += 1;
  }
  assert.ok(looked > 0, 'there is a made script that is handed to every file');
});

test('the real page with `data-part` taken off one made script: red where a script of the file asks it, and not where the asking lines stand between the marks', () => {
  let [red, right] = [0, 0];
  for (const c of made.filter((m) => /^cut[A-Z]/.test(m.names[0]))) {
    const its = data.page.find((s) => s.files.some((f) => f.file === c.stands));
    if (!its) continue;
    const off = today(data.page, html.replace(`<script id="${its.script}" data-part>`, `<script id="${its.script}">`), [c]);
    const asker = list.names[c.names[0]].asks[0];
    const tagged = data.page.some((s) => new RegExp(`<script id="${s.script}" data-part>`).test(html) && s.script !== its.script && s.files.some((f) => f.file === asker || f.parts?.some((p) => p.file === asker)));
    if (!tagged) assert.deepEqual(off, [], c.stands);
    else if (carried.get(c.names[0])?.asks.length) { assert.deepEqual(off.map((x) => x.split(', which asks')[0]), carried.get(c.names[0]).asks.map((x) => `${c.stands} is not in every downloaded file that carries ${x}`)); red += 1; }
    else { assert.deepEqual(off, [], `${c.stands} is asked for between the marks alone`); right += 1; }
  }
  assert.ok(red > 0 && right > 0, `${red} red, ${right} rightly left out`);
});

test('the check of the bridge says it: a small project, its list and its page', async () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-file-')));
  copies.push(dir);
  const put = (file, text) => { fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true }); fs.writeFileSync(path.join(dir, file), text); };
  const old = 'old-studio/templates';
  put('apps/bridge/src/index.ts', fs.readFileSync(path.join(root, 'apps/bridge/src/index.ts'), 'utf8'));
  put('apps/bridge/src/moved.ts', 'export const say = (): string => "said";\n');
  put('apps/bridge/src/carried/home-say.ts', 'import { say } from \'../moved.ts\';\nexport const names = { "home.say": say };\n');
  put(`${old}/home.js`, 'window.PORTAL = { home: {} };\n');
  put(`${old}/asks.js`, 'PORTAL.told = function () { return PORTAL.home.say(); };\n');
  put(`${old}/whole.js`, 'PORTAL.whole = function () { return PORTAL.home; };\n');      // hands the home on, and never says the name
  put(`${old}/marked.js`, 'PORTAL.marked = 1;\n/*app<*/ PORTAL.more = PORTAL.home.say(); /*>app*/\n');
  put('docs/reference/.keep', '');
  const page = (handed, ...parts) => {
    put(SCRIPTS, JSON.stringify({ page: [script('h', { handed: 10 }, 'home.js'), script('m', handed ? { handed: 20 } : {}, 'home-say.js'), ...parts.map((p, i) => script(p, { handed: 30 + i }, `${p}.js`))], beside: [] }));
    put(SHELL, tags('h', handed ? 'm' : 'm!', ...parts));
  };
  const write = async () => {
    const before = keptList(dir);
    const now = freshList(dir, before.names['home.say'] ? before : { names: { 'home.say': { offers: [], moved: ['home-say.js'] } } });
    put(LIST, listText(now));
    put(PAGE, pageText(now));
    writeBridge(dir, await buildBridge(dir, now, carriedOf(dir)));
  };
  page(true, 'asks', 'whole', 'marked');
  await write();
  assert.deepEqual(await bridgeProblems(dir), []);
  page(false, 'asks', 'whole', 'marked');
  await write();
  const problems = await bridgeProblems(dir);
  assert.equal(problems.length, 2, problems.join('\n'));
  assert.ok(problems.every((p) => p.startsWith('home-say.js is not in every downloaded file that carries asks.js, which asks it for "home.say"')), problems.join('\n'));
});
