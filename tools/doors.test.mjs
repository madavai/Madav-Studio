// The doors of the joined scripts (old-studio/engine/doors.py): every door says what its file really offers and uses, and a door that
// is not true is named, by the check and by the build of the old page. What would change a file is tried on a copy, never on the real ones.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const old = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'old-studio');
const gone = [];
after(() => gone.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const python = (dir, ...args) => {
  const r = spawnSync('python3', ['-B', ...args], { cwd: dir, encoding: 'utf8' });
  return { status: r.status, said: r.stdout + r.stderr };
};
const check = (dir) => python(dir, '-m', 'engine.doors');

const FIRST = `/* DOOR: what it offers and uses.
offers: LAST, open, word
uses second.js: draw
set by second.js: LAST. Why: the second file remembers what was drawn.
*/
(function () {
  var LAST = null, own = 1;
  function word(s) { return s + own; }
  function open() { draw("a"); return LAST;
`;
const SECOND = `    /* DOOR: what it offers and uses.
    offers: draw
    uses first.js: LAST (set), word
    uses third.js: paint
    */
    // here "hidden" is only a word in a note
    function draw(s) { var own = "hidden"; LAST = word(s) + own; paint({ word: 1 }.word); }
`;
const THIRD = `    function paint(x) { return x.draw; }
    function hidden() {}
  }
  window.go = open;
})();
`;

// A joined script of three files, small enough to see through; the third has no door yet.
function small(first = FIRST, second = SECOND, third = THIRD) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-door-')));
  gone.push(dir);
  fs.cpSync(path.join(old, 'engine'), path.join(dir, 'engine'), { recursive: true, filter: (f) => !f.includes('__pycache__') });
  const at = (f) => path.join(dir, 'templates', f);
  fs.mkdirSync(at('small'), { recursive: true });
  const put = (f, t) => fs.writeFileSync(at(f), t);
  put('small/first.js', first);
  put('small/second.js', second);
  put('small/third.js', third);
  put('shell.html', '<script id="shell-small">\n/*@include small.js*/\n</script>\n');
  const parts = ['first', 'second', 'third'].map((n) => ({ file: `small/${n}.js` }));
  fs.writeFileSync(path.join(dir, 'engine/scripts.json'), JSON.stringify({ page: [{ script: 'shell-small', files: [{ file: 'small.js', parts }] }], beside: [] }));
  const r = python(dir, '-m', 'engine.scripts', '--write');
  assert.equal(r.status, 0, r.said);
  return { dir, put, text: (f) => fs.readFileSync(at(f), 'utf8') };
}
const swap = (text, from, to) => {
  assert.ok(text.includes(from), `the text holds ${from}`);
  return text.replace(from, to);
};
function red(c, ...sentences) {
  const r = check(c.dir);
  assert.equal(r.status, 1, r.said);
  for (const s of sentences) assert.ok(r.said.includes(s), `"${s}" is said: ${r.said}`);
  return r.said;
}

test('every door of the old Studio is true, and the files with none yet are counted', () => {
  const r = check(old);
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /editor\.js: \d+ of 54 files have a door/);
  for (const f of ['head', 'screen', 'dash', 'hero', 'ground', 'insert', 'drawing', 'gestures', 'typing', 'tables']) {
    assert.match(fs.readFileSync(path.join(old, `templates/editor/${f}.js`), 'utf8'), /^\s*\/\* DOOR\b/, `${f}.js says at its top what it offers and uses`);
  }
});

test('true doors pass: a word in a note, a property, a key and a name of the same letters inside a function are no use', () => {
  const r = check(small().dir);
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /small\.js: 2 of 3 files have a door, no door yet: third\.js/);
});

test('a name of another file that the door does not list is named', () => {
  red(small(FIRST, swap(SECOND, 'paint({', 'hidden(); paint({')), 'small/second.js uses hidden of small/third.js, and its door does not list it (uses third.js)');
});

test('a name the other door does not offer is named, also where the file that uses it has no door', () => {
  red(small(swap(FIRST, ', word', '')), 'small/second.js uses word of small/first.js, and the door of small/first.js does not offer it');
  red(small(FIRST, SECOND, swap(THIRD, 'return x.draw', 'return x.draw + own')), 'small/third.js uses own of small/first.js, and the door of small/first.js does not offer it');
});

test('a line for a name that is no longer used or offered is named', () => {
  red(small(FIRST, swap(SECOND, 'paint({ word: 1 }.word); ', '')), 'the door of small/second.js lists paint of small/third.js, which it does not use from there');
  red(small(swap(FIRST, 'offers: ', 'offers: own, ')), 'the door of small/first.js offers own, which no other file uses from it');
  red(small(FIRST, swap(SECOND, 'third.js', 'fourth.js')), 'the door of small/second.js names fourth.js, which is no other file of small.js');
});

test('a name another file gives a value is said on both sides, with its reason', () => {
  red(small(FIRST, swap(SECOND, 'LAST (set)', 'LAST')), 'small/second.js gives LAST of small/first.js another value, and its door does not say so: LAST (set)');
  red(small(FIRST, swap(SECOND, 'word\n', 'word (set)\n')), 'small/second.js never gives word of small/first.js another value, and its door says so: word (set)');
  red(small(swap(FIRST, ' Why: the second file remembers what was drawn.', '')), 'the door of small/first.js says that LAST is set by small/second.js, and not why');
  red(small(swap(FIRST, /set by.*\n/.exec(FIRST)[0], '')), 'small/second.js gives LAST of small/first.js another value, and the door of small/first.js does not say so');
  red(small(FIRST, swap(swap(SECOND, 'LAST = word(s) + own;', 'word(s + LAST);'), ' (set)', '')), 'the door of small/first.js says that LAST is set by small/second.js, which it is not');
  for (const how of ['LAST += word(s);', 'word(s); LAST++;', 'word(s); --LAST;', 'for (LAST in word(s)) s += 1;']) {
    const r = check(small(FIRST, swap(SECOND, 'LAST = word(s) + own;', how)).dir);
    assert.equal(r.status, 0, `${how} gives LAST a value: ${r.said}`);
  }
});

test('one name declared by two files is named', () => {
  red(small(FIRST, SECOND, swap(THIRD, 'function hidden() {}', 'function draw() {}')), 'draw is declared by small/second.js and by small/third.js: one name, one file');
});

test('a door that cannot be read, or stands anywhere but at the top, is named', () => {
  red(small(swap(FIRST, 'offers: ', 'gives: ')), 'small/first.js: its door has a line that is none of');
  red(small(swap(FIRST, 'open, word', 'open word')), "small/first.js: its door has a name that cannot be read in the line offers: 'open word'");
  red(small(swap(FIRST, 'open, word', 'open, open, word')), 'small/first.js: its door names open twice under offers');
  red(small(FIRST, SECOND, `    var before = 1;\n${SECOND.split('*/')[0]}*/\n${THIRD}`), 'small/third.js has a door that does not stand at its very top');
  red(small(FIRST, SECOND, swap(THIRD, 'function hidden() {}', 'let hidden = 1;')), 'the reader of the doors cannot follow it');
});

test('--write writes a door as the script is, keeps its reasons, and changes nothing else of the file', () => {
  const c = small(swap(FIRST, 'open, word', 'nobody'), SECOND);
  let r = python(c.dir, '-m', 'engine.doors', '--write', 'small/first.js', 'small/second.js', 'small/third.js');
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /3 of 3 files have a door/);
  const code = (t) => t.slice(t.indexOf('*/\n') + 3);
  assert.equal(code(c.text('small/first.js')), code(FIRST));
  assert.equal(code(c.text('small/second.js')), code(SECOND));
  assert.equal(code(c.text('small/third.js')), THIRD);
  assert.match(c.text('small/first.js'), /\noffers: LAST, open, word\nuses second\.js: draw\nset by second\.js: LAST\. Why: the second file remembers what was drawn\.\n\*\/\n/);
  assert.match(c.text('small/second.js'), /\n {4}uses first\.js: LAST \(set\), word\n {4}uses third\.js: paint\n/);
  assert.match(c.text('small/third.js'), /\n {4}offers: paint\n {4}uses first\.js: open\n/);
  r = python(c.dir, '-m', 'engine.doors', '--write', 'small/fourth.js');
  assert.equal(r.status, 1);
  assert.match(r.said, /small\/fourth\.js is no file of a joined script/);
});

// The same small script, keeping its state on S: its list is made, and read again.
function kept(first, second, third) {
  const c = small(first, second, third);
  const list = path.join(c.dir, 'engine/scripts.json');
  const data = JSON.parse(fs.readFileSync(list, 'utf8'));
  data.page[0].files[0].state = 'S';
  fs.writeFileSync(list, JSON.stringify(data));
  const r = python(c.dir, '-m', 'engine.doors', '--write');
  return { ...c, ...r, list: () => fs.readFileSync(path.join(c.dir, 'engine/state-small.txt'), 'utf8') };
}
const PUTS = swap(FIRST, 'own = 1;', 'own = 1, S = { mode: own ? "a" : "b", "two": { deep: 1 } };').replace('offers: LAST, open, word', 'offers: LAST, open, S, word');
const READS = swap(swap(SECOND, 'LAST (set), word', 'LAST (set), S, word'), 'LAST = word(s) + own;', `LAST = word(s) + own; S.n = 1; S.n += 2; S["two"].deep = 3; delete S.mode; if (S && S.mode) S.list = [];
      /* a note
         of two lines */ (function () { var S = { inner: 1 }; return S.other; })();`);

test('what lies on the state of a script is made into a list: who puts a field there, and who reads it', () => {
  const c = kept(PUTS, READS, swap(THIRD, 'function hidden() {}', 'function hidden() { S.list = S.n; }'));
  assert.equal(c.status, 0, c.said);
  assert.match(c.list(), /^# Made by `python3 -m engine\.doors --write`, never changed by hand\.\n/);
  assert.deepEqual(c.list().split('\n').slice(2), ['# 4 fields, 4 of them touched by more than one file, 1 put by several.',
    'list | put by several: second.js, third.js | read by nobody', 'mode | put by first.js | read by second.js',
    'n | put by second.js | read by second.js, third.js', 'two | put by first.js | read by second.js', '']);
  c.put('small/third.js', THIRD);
  red(c, 'engine/state-small.txt is not what the script gives: python3 -m engine.doors --write');
});

test('a field that no file puts on the state is named; a place that cannot be read stands in the list, with its line', () => {
  let c = kept(PUTS, READS, swap(THIRD, 'function hidden() {}', 'function hidden() { return S.nowhere; }'));
  assert.equal(c.status, 1);
  assert.ok(c.said.includes('small/third.js reads S.nowhere, which no file of small.js puts there'), c.said);
  c = kept(PUTS, READS, swap(THIRD, 'function hidden() {}', '// a note\n\n    /* and\n one more */\n    function hidden(k) { S["a" + k] = 1;\n      open(S); return S.nowhere; }'));
  assert.equal(c.status, 0, c.said);
  const line = (what) => c.text('small/third.js').split('\n').findIndex((l) => l.includes(what)) + 1;
  assert.ok(c.list().includes('nowhere | put by not seen | read by third.js\n'), c.list());
  assert.ok(c.list().endsWith(`not seen: small/third.js, line ${line('S["a"')}: a field whose name is put together\nnot seen: small/third.js, line ${line('open(S)')}: S handed on or given whole\n`), c.list());
  c = kept(FIRST, SECOND, THIRD);
  assert.equal(c.status, 1);
  assert.ok(c.said.includes('small.js keeps its state on S, and no file of it declares that name'), c.said);
});

test('the build of the old page stops at a door that is not true', () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-door-')));
  gone.push(dir);
  for (const name of fs.readdirSync(old)) {
    if (name === 'node_modules' || name === 'site') continue;
    const from = path.join(old, name);
    if (name === 'templates' || name === 'engine') fs.cpSync(from, path.join(dir, name), { recursive: true, filter: (f) => !f.includes('__pycache__') });
    else fs.symlinkSync(from, path.join(dir, name));
  }
  const at = path.join(dir, 'templates/editor/dash.js');
  fs.writeFileSync(at, `${fs.readFileSync(at, 'utf8')}    function planted() { return tbNow(); }\n`);
  const r = python(dir, '-c', 'from engine.build import portal; portal.compose()');
  assert.equal(r.status, 1);
  assert.ok(r.said.includes('editor/dash.js uses tbNow of editor/tables.js, and its door does not list it (uses tables.js)'), r.said);
});
