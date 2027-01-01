// The doors of the joined scripts (old-studio/engine/doors.py): every door says what its file really offers and uses, and a door that
// is not true is named, by the check and by the build of the old page. What would change a file is tried on a copy, never on the real ones.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readNames, scripts } from './bridge-names.mjs';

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
  const parts = [[first, 'first'], [second, 'second'], [third, 'third']].map(([t, n]) => ({ file: `small/${n}.js`, ...(/^\s*\/\* DOOR/.test(t) && { door: true }) }));
  fs.writeFileSync(path.join(dir, 'engine/scripts.json'), JSON.stringify({ page: [{ script: 'shell-small', files: [{ file: 'small.js', parts }] }], beside: [] }));
  const r = python(dir, '-m', 'engine.scripts', '--write');
  assert.equal(r.status, 0, r.said);
  return { dir, put, text: (f) => fs.readFileSync(at(f), 'utf8'), rows: () => JSON.parse(fs.readFileSync(path.join(dir, 'engine/scripts.json'), 'utf8')).page[0].files[0].parts };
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
  assert.match(r.said, /views\/lib\/widgets\.js: 52 of 52 files have a door\n/);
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

test('a function on the line after one with no semicolon is declared as any other', () => {
  for (const line of ['x = LAST', 'x = 1', 'x = "a"', 'x = /a/', 'x = [1]', 'x++', 'return', 'x = LAST // a note', 'x = LAST /*app<*/']) {
    const third = swap(THIRD, 'function paint(x) { return x.draw; }\n    function hidden() {}', `var x\n    function hidden() { ${line}\n    function inner() {} inner(); }\n    ${line === 'return' ? 'x = 1' : line}\n    function paint(y) { return y.draw; }`);
    const r = check(small(FIRST, SECOND, third).dir);
    assert.equal(r.status, 0, `${line}: ${r.said}`);
  }
  red(small(FIRST, swap(SECOND, 'third.js: paint', 'third.js: other'), swap(THIRD, 'function paint', 'var x = 1\n    function paint')), 'small/second.js uses paint of small/third.js, and its door does not list it');
  const c = small(FIRST, SECOND, swap(THIRD, 'function hidden() {}', 'var value = typeof\n    function inside() {};\n    function hidden() { return inside; }'));
  red(c, "small/third.js uses inside, which no file of small.js declares");
});

test('a name that no file declares is named, and the browser\'s own are not', () => {
  red(small(FIRST, SECOND, swap(THIRD, 'function hidden() {}', 'function hidden() { return forgotten(1); }')), "small/third.js uses forgotten, which no file of small.js declares and which is not the browser's own");
  red(small(FIRST, swap(SECOND, 'own = "hidden";', 'own = "hidden"; lost = 1;')), 'small/second.js uses lost, which no file of small.js declares');
  red(small(FIRST, SECOND, swap(THIRD, 'function paint(x)', 'function painted(x)')), 'small/second.js uses paint, which no file of small.js declares', 'the door of small/second.js lists paint of small/third.js, which it does not use from there');
  const r = check(small(FIRST, SECOND, swap(THIRD, 'function hidden() {}', 'function hidden() { return window.any || document.body || Math.PI || typeof PORTAL; }')).dir);
  assert.equal(r.status, 0, r.said);
});

test('a name nobody declares that is a known old fault is passed over, and its line is named once it is no longer true', () => {
  const knows = (c, file, name) => {
    const list = path.join(c.dir, 'engine/scripts.json');
    fs.writeFileSync(list, JSON.stringify({ ...JSON.parse(fs.readFileSync(list, 'utf8')), nobodyDeclares: [{ in: file, name, why: 'step 293' }] }));
    return c;
  };
  const third = swap(THIRD, 'function hidden() {}', 'function hidden() { return forgotten(1); }');
  const r = check(knows(small(FIRST, SECOND, third), 'small/third.js', 'forgotten').dir);
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /known: small\/third\.js uses forgotten, which nobody declares \(step 293\)/);
  red(knows(small(FIRST, SECOND, swap(third, 'forgotten(1)', 'forgotten(lost)')), 'small/third.js', 'forgotten'), 'small/third.js uses lost, which no file of small.js declares');
  red(knows(small(FIRST, SECOND, third), 'small/second.js', 'forgotten'), 'small/third.js uses forgotten, which no file of small.js declares');      // known in one file is not known in another
  red(knows(small(), 'small/third.js', 'forgotten'), 'nobodyDeclares names forgotten of small/third.js, and that is so no longer: the line goes out');
  const none = FIRST.slice(FIRST.indexOf('*/\n') + 3), bare = SECOND.slice(SECOND.indexOf('*/\n') + 3);
  red(knows(small(none, bare, THIRD), 'small/third.js', 'forgotten'), 'that is so no longer');      // also in a script with no door yet
  red(knows(small(), 'gone.js', 'forgotten'), 'nobodyDeclares names gone.js, which is no file of a joined script');
  assert.doesNotMatch(check(old).said, /known: |nobodyDeclares/, 'the one known fault has left the old folder, and its line with it (step 293)');
});

test('a door that is taken away or mistyped is named, and is never taken for "no door yet"', () => {
  for (const [what, second] of [['taken away', SECOND.slice(SECOND.indexOf('*/\n') + 3)], ['mistyped', swap(SECOND, '/* DOOR:', '/* DOR:')], ['mistyped', swap(SECOND, '/* DOOR:', '/*DOOR:')],
    ['a line of notes', SECOND.replace('    /* DOOR', '    // DOOR').replace(/\n( +)(offers|uses|\*\/)/g, '\n$1// $2')]]) {
    const c = small();
    c.put('small/second.js', second);
    const said = red(c, 'small/second.js has a door by the one list (engine/scripts.json, `door`), and none can be read at its top');
    assert.ok(said, what);
  }
  const c = small();
  c.put('small/first.js', FIRST.slice(FIRST.indexOf('*/\n') + 3));
  c.put('small/second.js', SECOND.slice(SECOND.indexOf('*/\n') + 3));
  red(c, 'small/first.js has a door by the one list', 'small/second.js has a door by the one list');      // also where no door is left in the script
  const d = small();
  d.put('small/third.js', `    /* DOOR: by hand.\n    offers: paint\n    uses first.js: open\n    */\n${THIRD}`);
  red(d, 'small/third.js has a door, and its row in the one list (engine/scripts.json) does not say so');
});

test('a door is no rule: the mark of the rules in the page is the same with a door and without, and follows the rules below it', () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-door-')));
  gone.push(dir);
  const r = python(old, '-c', `
import pathlib, shutil
from engine import doors
from engine.build import portal
real, copy, today = portal.TEMPLATES, pathlib.Path(${JSON.stringify(dir)}), portal.rules()
assert today in (portal.SITE / "index.html").read_text(encoding="utf-8"), "the mark of today's page"
names = [n for n in portal.RULED if (real / n).exists()]
for n in names:
    shutil.copy(real / n, copy / n)
portal.TEMPLATES = copy
assert portal.rules() == today
for n in names:
    was = doors.cut((copy / n).read_text(encoding="utf-8"))[1]
    door = "  " + doors.HEAD + "\\n  offers: nothing\\n  */\\n"
    (copy / n).write_text(door + was, encoding="utf-8")
    assert portal.rules() == today, n + ": a door is no rule"
    (copy / n).write_bytes((door + was).replace("\\n", "\\r\\n").encode("utf-8"))
    assert portal.rules() == today, n + ": other line ends"
    (copy / n).write_text(door + was + "\\n// a mend", encoding="utf-8")
    assert portal.rules() != today, n + ": a mend below the door"
    (copy / n).write_text(was, encoding="utf-8")
print(len(names), "files")`);
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /^10 files/);
});

test('--write writes a door as the script is, keeps its reasons, and changes nothing else of the file', () => {
  const c = small(swap(FIRST, 'open, word', 'nobody'), SECOND);
  let r = python(c.dir, '-m', 'engine.doors', '--write', 'small/first.js', 'small/second.js', 'small/third.js');
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /3 of 3 files have a door/);
  assert.deepEqual(c.rows().map((p) => p.door), [true, true, true]);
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

// The same small script, its files speaking to each other through PORTAL as well: its doors are written, and read again.
const HANGS = swap(FIRST, 'var LAST = null, own = 1;', `var LAST = null, own = 1;
  PORTAL.one = { size: 1 };
  window.PORTAL.one.deep = function () {};
  PORTAL.alone = 1;
  PORTAL.elsewhere.more = 1;`);
const ASKS = swap(SECOND, 'paint({', 'var P = PORTAL, W = P.one; if (PORTAL.two && P.two.x) W.deep(P.elsewhere.other, PORTAL.nowhere.at); paint({');
const TWO = swap(THIRD, 'function hidden() {}', 'PORTAL.two = PORTAL.two || {}; function hidden(PORTAL, y) { return PORTAL.one + y.PORTAL.one; }');
function speaks(first = HANGS, second = ASKS, third = TWO, through = 'PORTAL') {
  const c = small(first, second, third);
  const list = path.join(c.dir, 'engine/scripts.json');
  const data = JSON.parse(fs.readFileSync(list, 'utf8'));
  data.page[0].files[0].through = through;
  fs.writeFileSync(list, JSON.stringify(data));
  return { ...c, written: python(c.dir, '-m', 'engine.doors', '--write', 'small/first.js', 'small/second.js', 'small/third.js') };
}
const lines = (c, f) => c.text(`small/${f}.js`).split('*/')[0].split('\n').map((l) => l.trim()).filter((l) => l.includes(' on PORTAL'));

test('a door says what its file hangs on PORTAL for the others and what it asks of it there, also by a second name', () => {
  const c = speaks();
  assert.equal(c.written.status, 0, c.written.said);
  assert.deepEqual(lines(c, 'first'), ['offers on PORTAL: one, one.deep']);      // `alone` nobody asks, `elsewhere` another script hangs
  assert.deepEqual(lines(c, 'second'), ['offers on PORTAL: nothing', 'uses on PORTAL first.js: one, one.deep', 'uses on PORTAL third.js: two']);
  assert.deepEqual(lines(c, 'third'), ['offers on PORTAL: two']);      // a parameter and a property of that name are not the shared name
  assert.equal(check(c.dir).status, 0);
  // a second name one file makes and another uses; and all that hangs under a name that is handed on whole, or asked for by a name put together
  const deep = ['uses on PORTAL first.js: one, one.deep'];
  for (const how of ['var W = PORTAL.one; paint(own ? 1 : W);', 'paint(PORTAL.one);', 'PORTAL.one[own]();', 'paint(own && PORTAL.one || null);', 'return PORTAL.one;', 'own = { it: PORTAL.one };', 'for (var k in PORTAL.one) paint(k);', 'var q = (PORTAL.one || {}).deep;']) {
    const d = speaks(HANGS, swap(SECOND, 'paint({ word: 1 }.word);', `paint(1); ${how}`));
    assert.equal(d.written.status, 0, d.written.said);
    assert.deepEqual(lines(d, 'second').slice(1), deep, how);
  }
  for (const how of ['if (PORTAL.one) paint(2);', 'own = PORTAL.one.size;', 'paint(PORTAL.one === own);', 'own = typeof PORTAL.one;', 'own = !PORTAL.one;', 'own = "deep" in PORTAL.one;', 'PORTAL.one();', 'paint(PORTAL.one && 1);', 'paint(PORTAL.one ? 1 : 2);', 'if (own || PORTAL.one)\n        paint(2);', 'paint(!(own || PORTAL.one));', 'paint((own || PORTAL.one) === own);', 'var q = own[0] && PORTAL.one; q();']) {
    assert.deepEqual(lines(speaks(HANGS, swap(SECOND, 'paint({ word: 1 }.word);', `paint(1); ${how}`)), 'second').slice(1), ['uses on PORTAL first.js: one'], how);
  }
  assert.deepEqual(lines(speaks(HANGS, swap(SECOND, 'paint({ word: 1 }.word);', 'paint(1); PORTAL["one"]["deep"]();')), 'second').slice(1), ['uses on PORTAL first.js: one.deep']);      // what is asked belongs to the longest name
  const e = speaks(swap(HANGS, 'own = 1;', 'own = 1, LOOK = PORTAL.two;'), ASKS, swap(TWO, 'return x.draw;', 'return LOOK.draw;'));
  assert.deepEqual(lines(e, 'first'), ['offers on PORTAL: one, one.deep', 'uses on PORTAL third.js: two'], e.written.said);
  const f = speaks(HANGS, ASKS, swap(TWO, 'PORTAL.two = PORTAL.two || {};', 'PORTAL.two = 1; PORTAL.one.under = 2;'));
  assert.deepEqual(lines(f, 'third'), ['offers on PORTAL: two', 'uses on PORTAL first.js: one']);      // who hangs a name under another's needs that one
});

test('every way the old scripts take a second name of PORTAL is followed: what is hung and asked by it is in the doors', () => {
  for (const how of ['var P = PORTAL;', 'var P = (window.PORTAL = window.PORTAL || {});', 'var P = window.PORTAL = window.PORTAL || {}, own2 = 1;', 'var P = window.PORTAL = {};', 'var P = window.PORTAL || (window.PORTAL = {});',
    'var P = typeof PORTAL === "object" ? PORTAL : {};', 'var P = !own && PORTAL;', 'var P = own === 1 && word({ a: [1] }) ? null : PORTAL;', 'var P; P = { a: 1 } && PORTAL;', 'var P = PORTAL || {};', 'var P = own ? PORTAL : null;',
    'var P = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : this.PORTAL || (this.PORTAL = {}));']) {
    const c = speaks(HANGS, swap(SECOND, 'paint({ word: 1 }.word);', `paint(1); ${how} P.brandNew = 1; P.one.deep();`), swap(TWO, 'return x.draw;', 'return x.draw + PORTAL.brandNew;'));
    assert.equal(c.written.status, 0, `${how}: ${c.written.said}`);
    assert.deepEqual(lines(c, 'second'), ['offers on PORTAL: brandNew', 'uses on PORTAL first.js: one.deep'], how);
    assert.deepEqual(lines(c, 'third').slice(1), ['uses on PORTAL second.js: brandNew'], how);
  }
  const own = speaks(HANGS, swap(SECOND, 'var own = "hidden";', 'var own = "hidden"; var PORTAL = window.PORTAL = window.PORTAL || {}; PORTAL.brandNew = 1; PORTAL.one.deep();'), swap(TWO, 'return x.draw;', 'return x.draw + PORTAL.brandNew;'));
  assert.deepEqual(lines(own, 'second'), ['offers on PORTAL: brandNew', 'uses on PORTAL first.js: one.deep'], own.written.said);
  const home = speaks(HANGS, swap(SECOND, 'paint({ word: 1 }.word);', 'paint(1); var W = PORTAL.mine = PORTAL.mine || {}; W.deep = 1;'), swap(TWO, 'return x.draw;', 'return x.draw + PORTAL.mine.deep;'));
  assert.deepEqual(lines(home, 'third').slice(1), ['uses on PORTAL second.js: mine.deep'], home.written.said);
});

test('a door that is not true of PORTAL is named, on both sides', () => {
  const change = (f, from, to) => { const c = speaks(); c.put(`small/${f}.js`, swap(c.text(`small/${f}.js`), from, to)); return c; };
  red(change('second', 'uses on PORTAL third.js: two\n', '\n'), 'small/second.js asks for PORTAL.two of small/third.js, and its door does not list it (uses on PORTAL third.js)');
  red(change('first', 'offers on PORTAL: one, one.deep', 'offers on PORTAL: one'), 'small/second.js asks for PORTAL.one.deep of small/first.js, and the door of small/first.js does not offer it (offers on PORTAL)');
  red(change('first', 'offers on PORTAL: one', 'offers on PORTAL: alone, one'), 'the door of small/first.js offers PORTAL.alone, which this file does not hang there for another file');
  red(change('second', 'third.js: two', 'third.js: three, two'), 'the door of small/second.js lists PORTAL.three of small/third.js, which it does not ask for from there');
  red(change('second', 'on PORTAL third.js', 'on PORTAL fourth.js'), 'the door of small/second.js names fourth.js, which is no other file of small.js');
  red(change('first', 'PORTAL: one, one.deep', 'PORTAL: one one.deep'), "its door has a name that cannot be read in the line offers on PORTAL: 'one one.deep'");
  red(change('first', 'PORTAL: one, one.deep', 'PORTAL: one, one, one.deep'), 'its door names one twice under offers on PORTAL');
  red(change('first', 'offers on PORTAL:', 'offers on PORTAL third.js:'), 'its door has a line that names a file and may not');
  red(change('third', 'PORTAL.two = PORTAL.two || {};', 'PORTAL.two = 1; PORTAL.one = 2;'), 'one is hung on PORTAL by small/first.js and by small/third.js: one name, one file');
});

test('a place where PORTAL cannot be followed is named with its line, and lines on PORTAL stand only where the one list says that a script speaks through it', () => {
  for (const how of ['paint(PORTAL);', 'own = PORTAL[own];', 'return PORTAL;', 'var P = PORTAL; paint(P);', 'PORTAL = { one: 1 };', 'for (own in PORTAL) paint(own);', 'Object.keys(PORTAL);', '(window.PORTAL = window.PORTAL || {}).x = 1;', 'paint(window.PORTAL = window.PORTAL || {});', 'return window.PORTAL = window.PORTAL || {};',
    '(function (Q) { Q.x = 1; })(PORTAL);', 'own = { it: PORTAL };', 'own = [PORTAL];', 'own.it = PORTAL;', 'return own && PORTAL;', 'paint(own || PORTAL);',
    'own = word()(PORTAL) === 1;', 'return own && (window.PORTAL = window.PORTAL || {});']) {
    const c = speaks(HANGS, swap(SECOND, 'paint({ word: 1 }.word);', `paint(1);\n      ${how}`));
    const line = c.text('small/second.js').split('\n').findIndex((l) => l.includes(how)) + 1;
    assert.equal(c.written.status, 1, how);
    assert.ok(c.written.said.includes(`small/second.js, line ${line}: PORTAL is handed on whole, and what is asked of it there cannot be read`), `${how}: ${c.written.said}`);
  }
  for (const how of ['own = typeof PORTAL !== "undefined" && PORTAL.one;', 'if (PORTAL && PORTAL.one) paint(1);', 'window.PORTAL = window.PORTAL || {};', 'if (!window.PORTAL) window.PORTAL = {};', 'if (own) { window.PORTAL = window.PORTAL || {}; }', 'own = PORTAL === undefined;', 'if (own || PORTAL) paint(1);']) {
    const c = speaks(HANGS, swap(SECOND, 'paint({ word: 1 }.word);', `paint(1); ${how}`));
    assert.equal(c.written.status, 0, `${how}: ${c.written.said}`);
  }
  assert.ok(speaks(HANGS, ASKS, TWO, 'OTHER').written.status === 1);
  red(speaks(HANGS, ASKS, TWO, 'OTHER'), 'small.js speaks through OTHER, and a door knows PORTAL alone');
  red(small(swap(FIRST, 'uses second.js: draw', 'offers on PORTAL: one\nuses second.js: draw')), 'the door of small/first.js speaks of PORTAL, and the one list does not say that small.js speaks through it');
  const plain = small(HANGS, ASKS, TWO);      // a script the list says nothing of: its doors come out without a word of PORTAL
  assert.equal(python(plain.dir, '-m', 'engine.doors', '--write', 'small/first.js', 'small/second.js', 'small/third.js').status, 0);
  assert.deepEqual(['first', 'second', 'third'].flatMap((f) => lines(plain, f)), []);
});

test('the state of a script is read by every way the one list names to it, and a way no file goes is named', () => {
  const state = (ways, more = {}) => {
    const c = small(swap(FIRST, 'own = 1;', 'own = 1, S = PORTAL.now();'), swap(SECOND, 'paint({', 'if (S.mode) S.n = 1; paint({'),
      swap(THIRD, 'function hidden() {}', `PORTAL.now = function () { return PORTAL.kept || (PORTAL.kept = { mode: 1, eng: {} }); };
    function hidden(k) { var P = PORTAL, was = P.now().waking; P.now().waking = k; if (P.kept && P.kept.list) was = 2; return P.now().eng[k] || was; }
    function again() { var S = PORTAL.now(), T = PORTAL.kept; S.late = 1; return T.early; }
    function other() { var S = { mine: 1 }; return S.mine; }`));
    const list = path.join(c.dir, 'engine/scripts.json');
    const data = JSON.parse(fs.readFileSync(list, 'utf8'));
    Object.assign(data.page[0].files[0], { state: 'S', through: 'PORTAL', stateBy: ways }, more);
    fs.writeFileSync(list, JSON.stringify(data));
    const r = python(c.dir, '-m', 'engine.doors', '--write');
    const at = path.join(c.dir, 'engine/state-small.txt');
    return { ...r, list: fs.existsSync(at) ? fs.readFileSync(at, 'utf8').split('\n').slice(3, -1) : [], line: (w) => c.text('small/third.js').split('\n').findIndex((l) => l.includes(w)) + 1 };
  };
  const r = state(['PORTAL.now()', 'PORTAL.kept']);
  assert.deepEqual(r.list, ['early | put by not seen | read by third.js', 'eng | put by third.js | read by third.js', 'late | put by third.js | read by nobody', 'list | put by not seen | read by third.js',
    'mode | put by third.js | read by second.js', 'n | put by second.js | read by nobody', 'waking | put by third.js | read by third.js', `not seen: small/third.js, line ${r.line('PORTAL.kept || (')}: S handed on or given whole`], r.said);
  assert.ok(state(['PORTAL.now()', 'PORTAL.kept', 'PORTAL.gone()']).said.includes('stateBy names PORTAL.gone(), and no file of small.js goes that way'));
  assert.ok(state(['PORTAL.now()'], { through: undefined }).said.includes('small.js has other ways to its state (`stateBy`), and not both `state` and `through`'));
  assert.ok(state([]).list.some((l) => l.startsWith('not seen: small/first.js')));      // without its ways the giving is said to be unseen, never passed over
});

test('the doors of the chart engine say of PORTAL what the reader of the bridge reads there', () => {
  const script = scripts(path.join(old, 'templates')).find((s) => s.name === 'views/lib/widgets.js');
  const base = (f) => path.basename(f);
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-door-')));
  gone.push(dir);
  for (const p of script.pieces) fs.writeFileSync(path.join(dir, base(p.file)), p.text);
  fs.writeFileSync(path.join(dir, 'parts.txt'), script.pieces.map((p) => base(p.file)).join('\n'));
  const { names, unread } = readNames(dir);      // this script alone, by the other reader: words and signs, not functions
  assert.deepEqual(unread, []);
  const read = new Set([...names].flatMap(([name, x]) => (x.offers.length ? x.asks.map((a) => `${a} asks ${x.offers.join()} for ${name}`) : [])));
  const said = new Map(script.pieces.map((p) => {
    const rows = [];
    for (const l of p.text.split('*/')[0].split('\n').slice(1).map((x) => x.trim()).filter(Boolean)) {
      if (/^(offers|uses|set by)( on PORTAL)?( [\w./-]+)?: /.test(l)) rows.push(l); else rows[rows.length - 1] += ` ${l}`;
    }
    return [base(p.file), rows];
  }));
  const listed = (f) => said.get(f).flatMap((r) => { const m = /^uses on PORTAL (\S+): (.*)$/.exec(r); return m ? m[2].split(', ').map((n) => `${f} asks ${m[1]} for ${n}`) : []; });
  const doors = new Set([...said.keys()].flatMap(listed));
  assert.ok(read.size > 150, `${read.size} names asked`);
  assert.deepEqual([...read].filter((x) => !doors.has(x)), []);
  // more than that reader sees: a second name one file makes and another file uses (`LOOKS = PORTAL.cards` of window.js)
  for (const x of [...doors].filter((y) => !read.has(y))) {
    const [, f, name] = /^(\S+) asks \S+ for (\S+)$/.exec(x);
    const second = [...said].flatMap(([g, rows]) => (g === f ? [] : [...script.pieces.find((p) => base(p.file) === g).text.matchAll(new RegExp(`([\\w$]+) = PORTAL\\.${name.replaceAll('.', '\\.')}\\b`, 'g'))].map((m) => [g, m[1]]))).filter(([g, n]) => said.get(f).some((r) => r.startsWith(`uses ${g}: `) && r.split(': ')[1].split(', ').includes(n)));
    assert.ok(second.length, `${x}: through a second name of another file`);
  }
});

// The scripts and the page builder of the old Studio copied, and what else the builder reads, linked: it is only read.
function oldCopy() {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-door-')));
  gone.push(dir);
  for (const name of fs.readdirSync(old)) {
    if (name === 'node_modules' || name === 'site') continue;
    const from = path.join(old, name);
    if (name === 'templates' || name === 'engine') fs.cpSync(from, path.join(dir, name), { recursive: true, filter: (f) => !f.includes('__pycache__') });
    else fs.symlinkSync(from, path.join(dir, name));
  }
  return dir;
}

test('--write gives every file of the canvas its door, the one with a known old fault too, and the check is then true', () => {
  const dir = oldCopy();
  const at = (f) => path.join(dir, f);
  const parts = JSON.parse(fs.readFileSync(at('engine/scripts.json'), 'utf8')).page.flatMap((s) => s.files).find((f) => f.file === 'canvas.js').parts.map((p) => p.file);
  assert.ok(parts.includes('cells.js') && parts.includes('formula.js'));
  let r = python(dir, '-m', 'engine.doors', '--write', 'cells.js');
  assert.match(fs.readFileSync(at('templates/cells.js'), 'utf8'), /^\s*\/\* DOOR\b/, r.said);
  assert.match(fs.readFileSync(at('engine/scripts.json'), 'utf8'), /"file": "cells\.js", "door": true/, r.said);
  assert.ok(!r.said.includes('scripts.json'), r.said);
  python(dir, '-m', 'engine.doors', '--write', ...parts);
  for (const f of parts) {      // a reason is given by hand
    const text = fs.readFileSync(at(`templates/${f}`), 'utf8');
    fs.writeFileSync(at(`templates/${f}`), text.replace(/^(\s*set by \S+: \S+\. Why:)$/gm, '$1 a reason.'));
  }
  r = check(dir);
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /canvas\.js: 20 of 20 files have a door/);
});

test('a --write that cannot finish writes nothing', () => {
  const c = small(FIRST, SECOND);
  const list = path.join(c.dir, 'engine/scripts.json');
  fs.writeFileSync(list, JSON.stringify({ ...JSON.parse(fs.readFileSync(list, 'utf8')), more: [{ file: 'small/third.js' }] }));
  c.put('small/first.js', swap(FIRST, 'open, word', 'open'));
  const was = ['small/first.js', 'small/third.js'].map(c.text).concat(fs.readFileSync(list, 'utf8'));
  const r = python(c.dir, '-m', 'engine.doors', '--write', 'small/first.js', 'small/third.js');
  assert.equal(r.status, 1);
  assert.match(r.said, /small\/third\.js stands in 2 rows.*Nothing is written/);
  assert.deepEqual(['small/first.js', 'small/third.js'].map(c.text).concat(fs.readFileSync(list, 'utf8')), was);
});

test('the build of the old page stops at a door that is not true', () => {
  const dir = oldCopy();
  const at = path.join(dir, 'templates/editor/dash.js');
  fs.writeFileSync(at, `${fs.readFileSync(at, 'utf8')}    function planted() { return tbNow(); }\n`);
  const r = python(dir, '-c', 'from engine.build import portal; portal.compose()');
  assert.equal(r.status, 1);
  assert.ok(r.said.includes('editor/dash.js uses tbNow of editor/tables.js, and its door does not list it (uses tables.js)'), r.said);
});
