// A made script written in the older words (tools/bridge-older.mjs): what is rewritten answers as before, and what may not be is refused, never guessed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { transform } from 'esbuild';
import { OLDER, plain, program } from './bridge-older.mjs';

const answer = (text) => JSON.stringify(vm.runInNewContext(text));
const whole = (body) => `(function() {\n  "use strict";\n${body}\n})()`;
// The rewriting nobody may do: `var` for each of them, whatever it means.
const blindly = (text) => text.replace(/\b(?:const|let)\b/g, 'var');
const refused = (body, why) => {
  const text = whole(body), got = plain(text);
  assert.match(got.why ?? 'nothing was refused', why);
  assert.equal(got.text, text, 'the script stays as it came, all of it');
};

test('const and let are written as var, and the script answers as before', () => {
  const text = whole(`  const add = function(a, b) { const both = a + b; return both; };
  let all = [], last;
  for (let i = 0; i < 3; i += 1) { const twice = i * 2; all.push(add(twice, i)); }
  for (let i = 5; i > 3; i -= 1) all.push(i);
  if (all.length) { const n = all.length; all.push(n); } else { const n = 0; all.push(n); }
  for (const k in { x: 1, y: 2 }) all.push(k);
  try { throw new Error("no"); } catch (e) { const said = e.message; last = said; }
  { const kept = 7; all.push([1, 2].map(function(x) { return x + kept; })); }
  return { all: all, last: last, more: { get two() { const n = 2; return n; } }.two };`);
  const got = plain(text);
  assert.equal(got.why, null);
  assert.doesNotMatch(got.text, /\b(?:const|let)\b/);
  assert.equal(answer(got.text), answer(text));
  assert.equal(answer(text), '{"all":[0,3,6,5,4,5,"x","y",[8,9]],"last":"no","more":2}');
  assert.equal(got.text.split('\n').length, text.split('\n').length, 'and every line stays where it stood');
});

test('a name with nothing in it, made anew in each round or in another block, holds nothing again', () => {
  const text = whole('  const out = [];\n  for (const n in { a: 1, b: 2, c: 3 }) { let seen; out.push(seen === undefined); seen = n; }\n  { let x = 1; out.push(x); }\n  { let x; out.push(x === undefined); }\n  return out;');
  const got = plain(text);
  assert.equal(got.why, null);
  assert.equal(answer(got.text), '[true,true,true,1,true]');
  assert.equal(answer(blindly(text)), '[true,false,false,1,false]', 'the blind rewriting is wrong here');
});

test('an arrow is written as a function on the line it stood on, and answers as before', () => {
  const text = whole('  const twice = (x) => x * 2, none = () => {\n    return 0;\n  };\n  const made = [1, 2].map((x) => ({ x: x, both: [x].map((y) => y + x) }));\n  const pick = made.length ? (a, b) => a + b : (a) => a;\n  return [twice(3), none(), made, pick(1, 2), [3, 1, 2].sort((a, b) => a - b), ((q) => q)(7), twice.name, twice.length];');
  const got = plain(text);
  assert.equal(got.why, null);
  assert.equal(answer(got.text), answer(text));
  assert.equal(answer(text), '[6,0,[{"x":1,"both":[2]},{"x":2,"both":[4]}],3,[1,2,3],7,"twice",1]');
  assert.match(got.text, /var twice = function\(x\) \{ return x \* 2 \}, none = function\(\) \{\n {4}return 0;\n {2}\};/);
  assert.equal(got.text.split('\n').length, text.split('\n').length);
  // What an older check looks for on one line, with no end of a statement between: it still stands on one (old-studio/tests/test_grid.py and others).
  const pasted = plain(whole('  const rows = clipboardData.getData("text").split("\\n").map((l) => l.split("\\t"));\n  h("input", { oninput: (e) => put(e), "data-r": 1, "data-c": 2 });')).text;
  assert.match(pasted, /clipboardData[^\n]{0,400}\.split\("\\t"\)/);
  assert.match(pasted, /"input"[^;\n]{0,200}"data-r"[^;\n]{0,80}"data-c"/);
});

test('an arrow that asks for what the function round it has, and a line that begins with one, are refused', () => {
  const body = '  const o = { n: 1, of: function() { return [1].map((x) => x + this.n); } };\n  return o.of();';
  assert.equal(answer(whole(body)), '[2]');
  refused(body, /^line 3: an arrow asks for "this"$/);
  refused('  const f = function() { return [1].map((x) => x + arguments.length); };\n  return f(1, 2);', /an arrow asks for "arguments"/);
  refused('  (a) => a;', /a line that begins with an arrow/);
  refused('  (a) => a, 1;', /a line that begins with an arrow/);
  const inside = plain(whole('  const o = { n: 1, of: function() { return [1].map((x) => function() { return this === o ? x : 0; })[0](); } };\n  return o.of();'));
  assert.equal(inside.why, null, 'a function inside an arrow has its own');
  assert.equal(answer(inside.text), '0');
});

test('the referee: the builder writes the arrows of every file of the parts itself, and it is the same program', async () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const files = fs.readdirSync(path.join(root, 'packages'), { recursive: true }).filter((f) => /^[\w-]+[\\/]src[\\/].*\.ts$/.test(f));
  let same = 0, arrows = 0;
  for (const f of files) {
    const source = (await transform(fs.readFileSync(path.join(root, 'packages', f), 'utf8'), { loader: 'ts', target: 'es2023' })).code
      .replace(/^export (?=(?:const|let|var|function)\b)/gm, '').replace(/^(?:import|export)\b(?: \w+,?)?(?: \{[^}]*\}| \* as \w+)?(?: from)? ?(?:"[^"]*")?[^;]*;/gm, '');
    const write = async (supported) => plain((await transform(whole(source), { target: 'es2023', supported })).code);
    const [ours, theirs] = [await write(OLDER), await write({ ...OLDER, arrow: false })];
    if (ours.why || theirs.why) continue;      // left long: held by apps/bridge/test/shortened.test.ts
    assert.equal(program(ours.text), program(theirs.text), f);
    same += 1; arrows += (source.match(/=>/g) ?? []).length;
  }
  assert.ok(same > 40 && arrows > 100, `only ${same} files with ${arrows} arrows were compared`);
});

test('names taken out of a plain name: one by one, in their order, and only where that name keeps its value', () => {
  const text = whole('  const asked = [], source = { get b() { asked.push("b"); return 2; }, get a() { asked.push("a"); return 1; }, c: 3 };\n  function of(from) {\n    const {\n      b,\n      a: first,\n      c\n    } = from;\n    return [b, first, c, asked];\n  }\n  return of(source);');
  const got = plain(text);
  assert.equal(got.why, null);
  assert.match(got.text, /var b = from\.b,\n {6}first = from\.a,\n {6}c = from\.c;/);
  assert.equal(answer(got.text), answer(text));
  assert.equal(answer(text), '[2,1,3,["b","a"]]');
  refused('  let from = { a: 1 };\n  const { a } = from;\n  from = null;\n  return a;', /"a" is taken out of "from", which may be given another value/);
  refused('  const { a } = elsewhere;\n  return a;', /"a" is taken out of "elsewhere", which may be given another value/);
  refused('  const { a } = make();\n  return a;', /taken out of a value that is no plain name/);
  refused('  const from = {};\n  const { a = 1 } = from;\n  return a;', /another way than by its own name/);
  refused('  const from = {};\n  const { a, ...rest } = from;\n  return rest;', /another way than by its own name/);
  refused('  const from = [1];\n  const [a] = from;\n  return a;', /taken out of a value that is no plain name/);
});

test('a name made in a loop and kept by a function is refused: a var would give every function the last one', () => {
  const body = '  const kept = [];\n  for (let i = 0; i < 3; i += 1) kept.push(function() { return i; });\n  return kept.map(function(f) { return f(); });';
  assert.equal(answer(whole(body)), '[0,1,2]');
  assert.equal(answer(blindly(whole(body))), '[3,3,3]', 'the wrong rewriting, planted: it answers something else');
  refused(body, /^line 4: "i" is made anew in each round of a loop, and a function made there keeps it$/);
  refused('  const kept = [];\n  while (kept.length < 3) { const n = kept.length; kept.push({ get now() { return n; } }); }\n  return kept;', /"n" is made anew in each round of a loop/);
});

test('a name made in two blocks side by side: the later one gets a name of its own, wherever it is read, and under none the script has', () => {
  const body = '  let one, two;\n  { const n = 1; one = function() { return n; }; }\n  { const n = 2, n2 = { n: n }; two = function() { return [n, n2.n]; }; }\n  for (let n = 5; n < 6; n += 1) one = [one(), n];\n  return [one, two()];';
  const got = plain(whole(body));
  assert.equal(got.why, null);
  assert.equal(answer(got.text), '[[1,5],[2,2]]');
  assert.equal(answer(got.text), answer(whole(body)));
  assert.equal(answer(blindly(whole(body))), '[[5,5],[6,2]]', 'the blind rewriting is wrong here');
  const given = [...got.text.matchAll(/\bvar ([^;{]+)/g)].flatMap((m) => m[1].split(/, /)).map((x) => /^\w+/.exec(x)[0]);
  assert.deepEqual(given, ['one', 'two', 'n', 'n3', 'n2', 'n4'], 'no name is given twice in the function: old-studio/tests/test_onename.py holds every script to it');
  const taken = plain(whole('  const a = { x: 1 }, b = { x: 2 }, all = [];\n  { const from = a; const { x } = from; all.push(x); }\n  { const from = b; const { x } = from; all.push(function() { return x + from.x; }()); }\n  return all;'));
  assert.equal(taken.why, null);
  assert.equal(answer(taken.text), '[1,4]');
});

test('a name that would meet another of its name in the function it lands in is refused: a const, a var, a function, what it is handed, what is caught', () => {
  const cases = [
    ['  const n = 1;\n  { const n = 2; }\n  return n;', '1', '2'],
    ['  var n = 1;\n  { const n = 2; }\n  return n;', '1', '2'],
    ['  function n() { return 1; }\n  { const n = 2; }\n  return typeof n;', '"function"', '"number"'],
    ['  return (function(n) { { const n = 2; } return n; })(1);', '1', '2'],
    ['  return (function n() { { const n = 2; } return typeof n; })();', '"function"', '"number"'],
  ];
  for (const [body, right, wrong] of cases) {
    assert.equal(answer(whole(body)), right);
    assert.equal(answer(blindly(whole(body))), wrong);
    refused(body, /"n" is made twice in one function/);
  }
  refused('  try { throw 1; } catch (n) { { const n = 2; } return n; }', /"n" is made twice in one function/);
  refused('  { const n = 2; }\n  { function n() {} n(); }', /"n" is made twice in one function/);
  refused('  { const n = 2; }\n  try { throw 1; } catch (n) { return n; }', /"n" is made twice in one function/);
});

test('a name that is another one outside its block is refused', () => {
  const body = '  const n = 1;\n  return (function() { { const n = 2; } return n; })();';
  assert.equal(answer(whole(body)), '1');
  assert.equal(answer(blindly(whole(body))), '2');
  refused(body, /"n" is another name elsewhere in the same function/);
  refused('  { const n = 2; }\n  return typeof n;', /"n" is another name elsewhere in the same function/);
});

test('a name read before it is made is refused: it stopped with an error, and would be nothing', () => {
  const body = '  const out = [n];\n  const n = 2;\n  return out;';
  assert.throws(() => answer(whole(body)), /before initialization/);
  assert.equal(answer(blindly(whole(body))), '[null]');
  refused(body, /"n" is read before it is made/);
  refused('  const n = n + 1;\n  return n;', /"n" is read before it is made/);
  refused('  const from = {};\n  { const { from } = from; }', /is made twice|is read before/);
});

test('a const that is given another value is refused: that stopped with an error, and a var would take the value', () => {
  for (const [body, right, wrong] of [
    ['  const n = 1;\n  try { n = 2; } catch (e) { return "stopped"; }\n  return n;', '"stopped"', '2'],
    ['  const n = 1;\n  try { n++; } catch (e) { return "stopped"; }\n  return n;', '"stopped"', '2'],
    ['  const n = 1;\n  try { for (n in { x: 1 }); } catch (e) { return "stopped"; }\n  return n;', '"stopped"', '"x"'],
    ['  var n = 0;\n  try { for (const i = 0; i < 3; i += 1) n += 1; } catch (e) { return "stopped"; }\n  return n;', '"stopped"', '3'],
    ['  const n = 1, set = function() { n = 2; };\n  try { set(); } catch (e) { return "stopped"; }\n  return n;', '"stopped"', '2'],
  ]) {
    assert.equal(answer(whole(body)), right);
    assert.equal(answer(blindly(whole(body))), wrong);
    refused(body, /"[ni]" is a const that is given another value/);
  }
  refused('  const from = { a: 1 };\n  const { a } = from;\n  a = 2;', /"a" is a const that is given another value/);
  assert.equal(plain(whole('  let n = 1;\n  n = 2;\n  return n;')).why, null, 'a let may be');
});

test('a statement with no ";" that would run on into the next line once it is rewritten is refused', () => {
  // An arrow with a block cannot be called or counted with where it stands, so the browser ends the statement there. After a function it would go on.
  for (const next of ['(2);', '[2].length;', '+2;', '-2;', '/2/g.test("2");']) {
    const body = `  var g = 1, f = 0;\n  f = () => { return 1; }\n  ${next}\n  return typeof f;`;
    assert.equal(answer(whole(body)), '"function"');
    let went;
    try { went = answer(whole(body).replace('() =>', 'function()')); } catch (e) { went = e.name; }
    assert.notEqual(went, '"function"', `the blind rewriting is wrong here: ${next}`);
    refused(body, /^line 4: a statement ends with an arrow and no ";"$/);
  }
  refused('  const f = () => { return 1; }\n  (2);', /ends with an arrow and no ";"/);
  refused('  let x = 1;\n  const f = () => x++\n  (2);', /ends with an arrow and no ";"/);
  refused('  const f = (a) => () => { return a; }\n  (2);', /ends with an arrow and no ";"/);
  refused('  return () => { return 1; }', /ends with an arrow and no ";"/);
  // The same where a name made anew in each round is written as holding nothing.
  const round = '  const out = [];\n  for (const k in { a: 1 }) { let seen\n  [1].length; out.push(seen === undefined); }\n  return out;';
  assert.equal(answer(whole(round)), '[true]');
  assert.throws(() => answer(whole(round).replace('let seen', 'var seen = void 0')), { name: 'TypeError' });
  refused(round, /^line 4: "seen" is made with nothing in it, in a loop, and no ";" after it$/);
  assert.equal(plain(whole('  const f = () => { return 1; };\n  (2);\n  return f();')).why, null, 'with the ";" there is nothing to refuse');
});

test('a name made at the top of a script is refused: a var there is a name of the page', () => {
  for (const text of ['const n = 1;\nthis.n === undefined;', 'let n = 1;\nthis.n === undefined;', '{ const n = 1; }\nthis.n === undefined;']) {
    assert.equal(answer(text), 'true');
    assert.equal(answer(blindly(text)), 'false');
    const got = plain(text);
    assert.match(got.why ?? 'nothing was refused', /^line 1: "n" is made at the top of the script, where a var is a name of the page$/);
    assert.equal(got.text, text);
  }
});

test('a name made in the middle of a switch, and a labelled block, are refused', () => {
  refused('  switch (1) { case 0: const n = 1; break; default: return typeof n; }', /"n" is made in the middle of a switch/);
  refused('  out: { const n = 1; break out; }', /has no rule here/);
  refused('  const n = 1;\n  out: for (;;) { for (;;) break out; }\n  return n;', /has no rule here/);
});

test('whatever there is no rule for is refused: nothing is passed over', () => {
  for (const body of ['  const f = async (a) => a;', '  const f = (a = 1) => a;', '  const f = (...a) => a;', '  const f = ({ a }) => a;', '  const t = `a${1}`;', '  const t = `a`;', '  const a = 1, o = { a };', '  const o = { f() {} };', '  const k = "a", o = { [k]: 1 };', '  const k = "a", o = { get [k]() { return 1; } };', '  const k = "a", o = { set [k](v) {} };', '  const f = function*() {};', '  const f = async function() {};',
    '  const f = async function() { for await (const x of []) x; };', '  for (const x of [1]) x;', '  const a = [...[1]];', '  class A {}', '  const A = class {};', '  const f = function(a = 1) {};', '  const f = function(...a) {};', '  const f = function({ a }) {};',
    '  let a, b;\n  [a, b] = [1, 2];', '  let a;\n  ({ a } = { a: 1 });', '  const a = null;\n  return a?.b;', '  const a = null ?? 1;', '  const a = 2 ** 3;', '  let a = null;\n  a ||= 1;', '  const a = 1n;', '  let o = {};\n  for (o.k in { a: 1 });', '  debugger;', '  try { } catch ({ message }) { }']) {
    vm.runInNewContext(`(function() { ${whole(body.replace(/^ {2}debugger/, '  if (0) debugger'))} })`);      // each is a script a browser reads
    refused(body, /no rule here|no plain name|more than a plain name|waits/);
  }
});

test('two texts are one program whatever their inner names are, and a wrong shortening is seen', () => {
  const long = whole('  var first = 1, second = 2;\n  function add(one, other) { return one + other + second; }\n  first++;\n  return { add: add, sum: add(first, second), page: window };');
  const short = '(function(){"use strict";var a=1,b=2;function c(a,d){return a+d+b}a++;return{add:c,sum:c(a,b),page:window}})()';
  assert.equal(program(short), program(long));
  for (const [why, from, to] of [['one name for two', 'c(a,d){return a+d+b}', 'c(a,b){return a+b+b}'], ['two names crossed', 'c(a,b),', 'c(b,a),'], ['a property renamed', 'add:c', 'a:c'], ['a name of the page renamed', 'window', 'w'], ['a sign changed', 'a+d+b', 'a-d+b'], ['counted down, not up', 'a++', 'a--'], ['a figure changed', 'a=1', 'a=3'], ['a line left out', '"use strict";', '']]) {
    assert.ok(short.includes(from));
    assert.notEqual(program(short.replace(from, to)), program(long), why);
  }
});
