// The one list of the old Studio's scripts (old-studio/engine/scripts.json) and what is made from it (old-studio/engine/scripts.py):
// the list and the files agree, every made list is what the one list gives, and a file that moves is followed in all of them.
// What would change a file is tried on a copy, never on the real ones.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { scripts } from './bridge-names.mjs';

const old = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'old-studio');
const gone = [];
after(() => gone.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const MADE = ['templates/canvas/parts.txt', 'templates/editor/parts.txt', 'templates/present/parts.txt', 'templates/shell/parts.txt',
  'templates/views/lib/widgets/parts.txt', 'templates/shell.html', 'engine/build/slice.py'];

function python(dir, ...args) {
  const r = spawnSync('python3', ['-B', ...args], { cwd: dir, encoding: 'utf8' });
  return { status: r.status, said: r.stdout + r.stderr };
}
const run = (dir, what) => python(dir, '-m', 'engine.scripts', what);
const folder = () => {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-list-')));
  gone.push(dir);
  return dir;
};

// The scripts and the page builder copied, and what else the builder reads, linked: it is only read.
function copy() {
  const dir = folder();
  for (const name of fs.readdirSync(old)) {
    if (name === 'node_modules' || name === 'site') continue;
    const from = path.join(old, name);
    if (name === 'templates' || name === 'engine') fs.cpSync(from, path.join(dir, name), { recursive: true, filter: (f) => !f.includes('__pycache__') });
    else fs.symlinkSync(from, path.join(dir, name));
  }
  const at = (f) => path.join(dir, f);
  return {
    dir,
    text: (f) => fs.readFileSync(at(f), 'utf8'),
    put: (f, t) => fs.writeFileSync(at(f), t),
    change(f, from, to) {
      const t = fs.readFileSync(at(f), 'utf8');
      assert.ok(t.includes(from), `${f} holds ${from}`);
      fs.writeFileSync(at(f), t.replaceAll(from, to));
    },
    move: (from, to) => fs.renameSync(at(from), at(to)),
    all: () => MADE.map((f) => fs.readFileSync(at(f), 'utf8')),
  };
}

test('the one list, the files on the disk and every list made from it agree', () => {
  const r = run(old, '--check');
  assert.equal(r.status, 0, r.said);
  assert.match(r.said, /every list made from it is what it gives/);
});

test('each of the seven files made from the list is named when somebody changed it by hand', () => {
  const c = copy();
  c.change('templates/canvas/parts.txt', '\nmodel.js\n', '\nmodels.js\n');
  for (const [f, a, b] of [['editor', 'dash.js\n', ''], ['present', 'deck.js\n', 'mode.js\n'], ['shell', '# the bar', '# a bar'], ['views/lib/widgets', 'goal.js\n', 'goal.js\ngoal.js\n']]) c.change(`templates/${f}/parts.txt`, a, b);
  c.change('templates/shell.html', '/*@include spotlight.js*/\n/*@include spotbox.js*/', '/*@include spotbox.js*/\n/*@include spotlight.js*/');
  c.change('engine/build/slice.py', '    "notice.js", ', '    "notices.js", ');
  const r = run(c.dir, '--check');
  assert.equal(r.status, 1);
  for (const f of MADE) assert.ok(r.said.includes(`${f} is not what the one list gives`), `${f} is named: ${r.said}`);
  assert.equal(run(c.dir, '--write').status, 0);
  assert.deepEqual(c.all(), MADE.map((f) => fs.readFileSync(path.join(old, f), 'utf8')), 'written anew they are what they were');
});

test('a script in no list is named, a line with no file is named, and nothing is written from such a list', () => {
  const c = copy();
  c.put('templates/shell/forgotten.js', 'PORTAL.forgotten = 1;\n');
  fs.rmSync(path.join(c.dir, 'templates/canvas/grow.js'));
  c.change('templates/present/parts.txt', 'deck.js\n', '');
  c.put('templates/styles/parts.txt', 'one.js\n');
  const r = run(c.dir, '--write');
  assert.equal(r.status, 1);
  assert.match(r.said, /Nothing is written/);
  assert.match(r.said, /templates\/shell\/forgotten\.js stands in no row of the list/);
  assert.match(r.said, /templates\/styles\/parts\.txt is left over/);
  assert.match(r.said, /the list names templates\/canvas\/grow\.js, which is not there/);
  assert.doesNotMatch(c.text('templates/present/parts.txt'), /^deck\.js$/m);
});

test('a file that gets another name in the one list gets it in every list made from it, at the same place', () => {
  const c = copy(), before = c.all();
  // a part that a downloaded file carries too; a script some files ask for; one that is refused; one written into a file and on the page
  const moves = [['views/lib/widgets/chead.js', 'views/lib/widgets/tilehead.js'], ['thennow.js', 'beforeafter.js'], ['deckread.js', 'present/readdeck.js'], ['timebar.js', 'views/lib/bar.js']];
  for (const [a, b] of moves) {
    c.move(`templates/${a}`, `templates/${b}`);
    c.change('engine/scripts.json', `"file": "${a}"`, `"file": "${b}"`);
  }
  assert.match(run(c.dir, '--check').said, /shell\.html is not what the one list gives[\s\S]*slice\.py is not what the one list gives/);
  const r = run(c.dir, '--write');
  assert.equal(r.status, 0, r.said);
  // every list is the one before with the new name in the place of the old one, and nothing else
  const renamed = before.map((t, i) => moves.reduce((s, [a, b]) => {
    if (MADE[i].endsWith('widgets/parts.txt')) return s.replace(/^chead\.js$/m, 'tilehead.js');
    if (MADE[i].endsWith('shell.html')) return s.replaceAll(`/*@include ${a}*/`, `/*@include ${b}*/`);
    return MADE[i].endsWith('slice.py') ? s.replaceAll(`"${a}"`, `"${b}"`) : s;
  }, t).replace(/ +# /g, ' # '));
  assert.deepEqual(c.all().map((t) => t.replace(/ +# /g, ' # ')), renamed);
  assert.equal((c.text('templates/shell.html').match(/tilehead\.js/g) ?? []).length, 1);
  assert.equal((c.text('templates/shell.html').match(/views\/lib\/bar\.js/g) ?? []).length, 2);
});

test('a part cut free of its joined script: its row moves to a script of its own, and its line leaves the made list', () => {
  const c = copy();
  const list = JSON.parse(c.text('engine/scripts.json'));
  const shell = list.page.find((s) => s.script === 'shell-app').files.find((f) => f.file === 'shell.js');
  const at = shell.parts.findIndex((p) => p.file === 'shell/speak.js');
  list.page.splice(list.page.findIndex((s) => s.script === 'shell-app'), 0, { script: 'shell-speak', files: shell.parts.splice(at, 1) });
  c.put('engine/scripts.json', JSON.stringify(list));
  assert.match(run(c.dir, '--check').said, /shell\.html has no script shell-speak/);
  c.change('templates/shell.html', '<script id="shell-app" data-part>', '<script id="shell-speak" data-part>\n/*@include shell/speak.js*/\n</script>\n<script id="shell-app" data-part>');
  const r = run(c.dir, '--write');
  assert.equal(r.status, 0, r.said);
  assert.doesNotMatch(c.text('templates/shell/parts.txt'), /^speak\.js$/m);
  const read = scripts(path.join(c.dir, 'templates'));
  assert.ok(read.some((s) => s.name === 'shell/speak.js'), 'the bridge reads it as a script of its own');
  assert.ok(!read.find((s) => s.name === 'shell.js').pieces.some((p) => p.file === 'shell/speak.js'));
});

test('what the list says of a downloaded file cannot contradict itself, and no file stands in it twice', () => {
  const c = copy();
  const list = JSON.parse(c.text('engine/scripts.json'));
  const row = (f) => list.page.flatMap((s) => s.files).flatMap((r) => [r, ...(r.parts ?? [])]).find((r) => r.file === f);
  row('panel.js').viewer = 15;
  row('win.js').viewer = row('away.js').viewer;
  list.page.at(-1).files.push({ file: 'menu.js' });
  c.put('engine/scripts.json', JSON.stringify(list));
  const { said } = run(c.dir, '--check');
  assert.match(said, /panel\.js goes into a downloaded file, and the list says never/);
  assert.match(said, /away\.js and win\.js have the same place under viewer/);
  assert.match(said, /menu\.js stands in the list twice/);
});

test('a list that is not whole is said in a sentence, and nothing is written', () => {
  const c = copy(), before = c.all();
  for (const [t, why] of [['{ "page": [', /scripts\.json cannot be read/], ['{ "beside": [] }', /scripts\.json cannot be read: KeyError\('page'\)/]]) {
    c.put('engine/scripts.json', t);
    for (const what of ['--check', '--write']) {
      const r = run(c.dir, what);
      assert.equal(r.status, 1);
      assert.match(r.said, why);
      assert.doesNotMatch(r.said, /Traceback/);
    }
  }
  assert.deepEqual(c.all(), before);
});

test('the page is not built from lists that do not agree', () => {
  const c = copy(), build = () => python(c.dir, '-c', 'from engine.build import portal; print(len(portal.compose()))');
  assert.equal(build().status, 0, build().said);
  c.put('templates/forgotten.js', '');
  const r = build();
  assert.notEqual(r.status, 0);
  assert.match(r.said, /The one list of scripts[\s\S]*templates\/forgotten\.js stands in no row of the list/);
});

test('the reader of the shared name takes the parts from the one list, not from the lists made from it', () => {
  const dir = folder();
  const put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); };
  put('engine/scripts.json', JSON.stringify({ page: [{ script: 'a', files: [{ file: 'shell.js', parts: [{ file: 'cells.js' }, { file: 'shell/b.js' }, { file: 'shell/a.js' }] }] }], beside: [] }));
  put('templates/shell/parts.txt', 'a.js\nb.js\n');
  for (const f of ['cells.js', 'shell/a.js', 'shell/b.js']) put(`templates/${f}`, '');
  const all = path.join(dir, 'templates');
  assert.deepEqual(scripts(all).find((s) => s.name === 'shell.js').pieces.map((p) => p.file), ['cells.js', 'shell/b.js', 'shell/a.js']);
  fs.rmSync(path.join(all, 'shell/b.js'));
  assert.throws(() => scripts(all), /engine\/scripts\.json names shell\/b\.js, which is not there/);
});

test('what the builder still names by hand is in the list: the files whose text marks the rules', () => {
  const ruled = /\bRULED = [^(]*\(([^)]*)\)/.exec(fs.readFileSync(path.join(old, 'engine/build/portal.py'), 'utf8'));
  assert.ok(ruled, 'portal.py names them');
  const files = [...ruled[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const list = JSON.parse(fs.readFileSync(path.join(old, 'engine/scripts.json'), 'utf8'));
  const rows = list.page.flatMap((s) => s.files).flatMap((r) => [r, ...(r.parts ?? [])]).map((r) => r.file);
  assert.ok(files.length > 0);
  for (const f of files) assert.ok(rows.includes(f), `${f} is a row of the one list`);
});
