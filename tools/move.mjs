#!/usr/bin/env node
// The routine of a move: everything round the real work of taking a piece out of the old Studio into its part.
//   node tools/move.mjs 30                        the rows of step 30, as far as they can go today
//   node tools/move.mjs 30 --row 2,8              only these rows of its list
//   node tools/move.mjs 30 --lines 2:81-98        where the stretch of row 2 stands today, its door not counted
//   node tools/move.mjs 30 --only cut             one part of it alone: cut, carry, bridge, build or mark
//   node tools/move.mjs 30 --dry                  says what it would do, and changes nothing
//   node tools/move.mjs 30 --also docs/x.md       a changed file that belongs to this move, though the program did not write it
// It is run twice: first it cuts, then the worker writes the piece as TypeScript, then it takes the old script away and carries the names.
// All is worked out on a copy of the files; only when nothing is refused are they written. It never writes a piece's own function.
// How a move is made with it: docs/reference/how-the-move-goes.md, "A move with the program".
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';
import { MADE, words } from './bridge-names.mjs';
import { bridgeProblems, buildBridge, byName, carriedOf, carryProblems, CARRIED, freshList, keptList, LIST, listText, OLD, PAGE, pageText, writeBridge } from './bridge.mjs';

const ROWS = 'docs/reference/where-every-file-goes.md';
const SCRIPTS = 'old-studio/engine/scripts.json';
const SHELL = `${OLD}/shell.html`;
const READER = path.join(path.dirname(fileURLToPath(import.meta.url)), 'move-read.py');
const DOOR = /^\s*\/\* DOOR\b[^\n]*\n[\s\S]*?\*\/[^\S\n]*\n?/;
const CUT = /^[^\S\n]*\/\/ Cut out of ([\w./-]+) \(step (\d+), tools\/move\.mjs\)/m;
const RULED = new Set(['exact.js', 'exact.for-ground-counting.js', 'ingest-file-plain-values.js', 'ingest.js', 'formula.js', 'morefns.js', 'fillfns.js', 'cells.js', 'cells-table-rules.js', 'cells-app-alone.js']);      // old-studio/engine/build/portal.py
export const ACTIONS = ['cut', 'carry', 'bridge', 'build', 'mark'];

// What cannot be done cleanly. The sentence is what the worker writes on the piece's step.
export class Refused extends Error {}
const no = (file, why) => { throw new Refused(`${file}: ${why}`); };

const read = (file) => fs.readFileSync(file, 'utf8');
const put = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
const mark = (file) => (fs.existsSync(file) ? createHash('sha256').update(fs.readFileSync(file)).digest('hex') : 'gone');
const some = (list) => list.join(', ');
const spanText = (lines) => lines.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join(', ');
const spans = (text) => [...text.matchAll(/(\d+)(?:-(\d+))?/g)].map((m) => [+m[1], +(m[2] ?? m[1])]);
const body = (text) => { const m = DOOR.exec(text); return [m ? m[0] : '', m ? text.slice(m[0].length) : text]; };

// ---- what a step names -------------------------------------------------------------------------------------------------

// The rows of a step's list: { n, from, lines (null: the file, or what is left of it), to, what, changed, first: [{ lines, into }] }.
export function rowsOf(text, step) {
  const list = /\nThe move list:\n([\s\S]*?)\n## /.exec(text)?.[1];
  if (!list) no(`step ${step}`, 'has no move list');
  const rows = [];
  for (const item of list.split(/\n(?=\d+\. Take )/)) {
    const flat = item.replace(/\s+/g, ' ').trim();
    const m = /^(\d+)\. Take `([^`]+)`(?:, (lines [\d,\- and]+|the whole file|the rest of the file))?(?: \(about [^)]*\))?: (.*?) ?Put into `([^`]+)`/.exec(flat);
    if (!m) continue;
    const [what, cuts = ''] = m[4].split(/ ?First cut out, /);
    rows.push({
      n: +m[1], from: m[2], lines: m[3]?.startsWith('lines') ? spans(m[3]) : null, to: m[5],
      what: what.replace(/\.? ?(An earlier|Earlier|Other|A step|Step \d+).*$/, '').replace(/\.$/, ''),
      changed: /This file changed after it was read|stretches out of this file before/.test(flat),
      first: [...cuts.matchAll(/lines ([\d,\- and]+) into `([^`]+)`/g)].map((c) => ({ lines: spans(c[1]), into: c[2] })),
    });
  }
  return rows;
}

const inOld = (file) => (file.startsWith(`${OLD}/`) && file.endsWith('.js') ? file.slice(OLD.length + 1) : no(file, 'is no script of the old page. The program moves scripts of old-studio/templates/ alone'));
const partOf = (to) => /^(packages\/[^/]+)\/src\/.+\.ts$/.exec(to)?.[1] ?? no(to, 'is no TypeScript file in the src/ of a part');
// The file a stretch is cut into: beside the file it came from, named as its new file will be.
const cutName = (from, to) => path.posix.join(path.posix.dirname(from), `${path.posix.basename(to, '.ts')}.js`);
// The folder of a joined script holds its parts alone (old-studio/tests/test_parts.py). So a stretch stands in it as long as it is a part, and
// beside it, with the folder's name before its own, once it is a script by itself: "canvas/guides-units.js" is "canvas-guides-units.js" then.
function outside(data, file) {
  const dir = path.posix.dirname(file);
  const joined = data.page.some((s) => s.files.some((f) => f.parts && f.file === `${dir}.js`));
  return joined ? path.posix.join(path.posix.dirname(dir), `${path.posix.basename(dir)}-${path.posix.basename(file)}`) : file;
}
// The one name a cut file's functions are reached by on the shared name. It begins with "cut", so that on the bridge's list every name made for a
// cut file is seen and counted, and goes with the bridge: "canvas-model-rounding.js" is cutCanvasModelRounding. No other name begins so.
export const homeName = (file) => `cut${path.posix.basename(file, '.js').replace(/(?:^|[^A-Za-z0-9]+)(\w)/g, (_, c) => c.toUpperCase())}`;
export const madeForACut = (name) => /^cut[A-Z0-9]/.test(name);

// ---- the one list of scripts, changed in its own hand ------------------------------------------------------------------

// Where the object with this field stands in the list's text: [its first letter, the one after its last].
function objectAt(text, key, value) {
  const at = text.indexOf(`{ "${key}": ${JSON.stringify(value)}`);
  if (at < 0) no(SCRIPTS, `names no ${key} ${value}`);
  let depth = 0;
  for (let i = at; i < text.length; i += 1) {
    if (text[i] === '"') { for (i += 1; text[i] !== '"'; i += 1) if (text[i] === '\\') i += 1; }
    else if (text[i] === '{' || text[i] === '[') depth += 1;
    else if (text[i] === '}' || text[i] === ']') { depth -= 1; if (!depth) return [at, i + 1]; }
  }
  return no(SCRIPTS, `cannot be read at ${value}`);
}
function beside(text, key, value, row, side) {
  const [a, b] = objectAt(text, key, value);
  const lead = /\n([^\S\n]*)$/.exec(text.slice(0, a));
  const gap = lead ? `,\n${lead[1]}` : ', ';
  return side === 'before' ? text.slice(0, a) + row + gap + text.slice(a) : text.slice(0, b) + gap + row + text.slice(b);
}
function without(text, value) {
  const [a, b] = objectAt(text, 'file', value);
  const next = /^,\s*/.exec(text.slice(b));
  if (next) return text.slice(0, a) + text.slice(b + next[0].length);
  return text.slice(0, a).replace(/,\s*$/, '') + text.slice(b);
}
const listOfScripts = (at) => JSON.parse(read(at(SCRIPTS)));
// Where a file stands in the list: { script, file (the file of the page it is, or is a part of), parts (null for a file of its own) }.
function placeOf(data, name) {
  for (const script of data.page) {
    for (const file of script.files) {
      if (file.file === name) return { script, file, parts: null };
      if (file.parts?.some((p) => p.file === name)) return { script, file, parts: file.parts.map((p) => p.file) };
    }
  }
  return data.beside.some((f) => f.file === name) ? { script: null } : null;
}
// A free place in the row of places of one kind, before another: the nearest one. What stands between does not matter, a made script asks nobody.
function placeBefore(data, kind, place, name) {
  const taken = new Set([...data.page, ...data.page.flatMap((s) => s.files.flatMap((f) => [f, ...(f.parts ?? [])])), ...data.beside].map((r) => r[kind]));
  for (let p = place - 1; p > 0; p -= 1) if (!taken.has(p)) return p;
  return no(SCRIPTS, `has no room under ${kind} before ${place} for ${name}`);
}
// A file that becomes a script by itself, right before the script another file stands in. What a downloaded file carries of the one, it carries of the other.
function ownScript(at, name, near) {
  const data = listOfScripts(at);
  const { script, file } = placeOf(data, near) ?? no(near, 'stands in no row of the one list of scripts');
  if (!script) no(near, 'is on no page yet (it stands under "beside" in the one list), so a piece of it has no place on the page');
  let text = read(at(SCRIPTS));
  const row = { file: name };
  if (file.viewer !== undefined) row.viewer = placeBefore(data, 'viewer', file.viewer, name);
  if (file.never !== undefined && !name.startsWith(`${file.file.replace(/\.js$/, '')}/`)) row.never = placeBefore(data, 'never', file.never, name);
  const say = (o) => JSON.stringify(o).replace(/^\{/, '{ ').replace(/\}$/, ' }').replace(/":/g, '": ').replace(/,"/g, ', "');
  if (script.handed === undefined) {
    text = beside(text, 'file', file.file, say(row), 'before');
  } else {
    const id = `shell-${homeName(name).toLowerCase()}`;
    if (data.page.some((s) => s.script === id)) no(SCRIPTS, `has a script ${id} already: choose another name for ${name}`);
    const handed = placeBefore(data, 'handed', script.handed, name);
    text = beside(text, 'script', script.script, `{ "script": "${id}", "handed": ${handed}, "files": [ ${say(row)} ] }`, 'before');
    const page = read(at(SHELL));
    const tag = new RegExp(`<script id="${script.script}"([^>]*)>[\\s\\S]*?</script>\\n`).exec(page) ?? no(SHELL, `has no script ${script.script} on lines of its own`);
    const mine = `<script id="${id}"${tag[1]}>\n/*@include ${name}*/\n</script>\n`;
    put(at(SHELL), page.slice(0, tag.index) + mine + page.slice(tag.index));
  }
  JSON.parse(text);
  put(at(SCRIPTS), text);
}

// Proves from the one list that a script made for a cut file is read before every thin line that asks it, on the page and in a downloaded file.
// The thin lines stand inside the script the piece was cut out of, so none can be called before that script begins: it is enough that the new one
// is read before it. On the page the scripts run in the list's order, but those after the first screen's (FIRST) wait, all but a few (SOON: engine/build/split.py).
function proveOrder(at, name, near) {
  const data = listOfScripts(at);
  const r = python(at, ['-c', 'import json; from engine.build import split; print(json.dumps([split.FIRST, list(split.SOON)]))']);
  if (!r.ok) no('old-studio/engine/build/split.py', 'does not say which scripts wait for the first screen.');
  const [first, soon] = JSON.parse(r.out);
  const waits = data.page.findIndex((s) => s.script === first);
  const stand = (f) => {
    const { script, file } = placeOf(data, f);
    const i = data.page.indexOf(script);
    return { script, file, when: (waits >= 0 && i > waits && !soon.includes(script.script) ? 1e6 : 0) + i * 1000 + script.files.indexOf(file) };
  };
  const [mine, its] = [stand(name), stand(near)];
  const bad = (where) => no(name, `it cannot be proved that ${where} this file is read before ${its.file.file}, which asks it.`);
  if (mine.when >= its.when) bad('on the page');
  if (its.file.viewer !== undefined && !(mine.file.viewer < its.file.viewer)) bad('in a downloaded file');
  if (mine.script !== its.script && (its.script.asked !== undefined || (its.script.handed !== undefined && !(mine.script.handed < its.script.handed)))) bad('in a downloaded file');
}

// ---- the old Studio's own programs -------------------------------------------------------------------------------------

function python(at, args, input) {
  const r = spawnSync('python3', ['-B', ...args], { cwd: at('old-studio'), encoding: 'utf8', input, env: { ...process.env, PYTHONPATH: at('old-studio') }, maxBuffer: 256 * 1024 * 1024 });
  return { ok: r.status === 0, said: `${r.stdout ?? ''}${r.stderr ?? ''}`.trim(), out: r.stdout };
}
const mustSay = (r, file) => (r.ok ? r : no(file, `the old Studio's own check is red after it:\n    ${r.said.split('\n').map((l) => l.trim()).filter((l) => l && !/files have a door|^known:|^written:|^as it was:/.test(l)).join('\n    ')}`));

// What stands in a piece and what it shares with its script. `segments`: the file it stands in, in its order, as [whether it is the piece, text].
function look(at, name, segments) {
  const parts = placeOf(listOfScripts(at), name)?.parts ?? [name];
  const names = [];
  const files = parts.flatMap((f) => (f === name ? segments : [[null, read(at(`${OLD}/${f}`))]]).map(([mine, text]) => {
    names.push(f);
    return [mine === null ? 'other' : mine ? 'piece' : 'rest', text];
  }));
  const r = python(at, [READER], JSON.stringify({ files }));
  if (!r.ok) no(name, `cannot be read (${r.said.split('\n').at(-1)})`);
  const got = JSON.parse(r.out);
  for (const x of [...got.offers, ...got.uses, ...got.twice]) x.files = [...new Set(x.files.map((i) => names[i]))];
  return got;
}
// Every reason why the piece cannot be taken as it stands, whether it is cut or carried.
function reasons(got, list) {
  const out = got.problems.map((p) => `the stretch ${p}`);
  if (out.length) return out;
  for (const t of got.twice) out.push(`${t.name} is also declared in ${some(t.files)}, and a name has one home`);
  for (const d of got.dynamic) {
    if (d.given || !d.under || Object.keys(list.names).some((n) => n.startsWith(`${d.under}.`))) out.push(`a name is put together while the page runs (\`${d.text}\`), so what it asks for cannot be read`);
  }
  for (const n of new Set(got.gives)) out.push(`it gives ${n}, which is declared outside it, another value`);
  for (const g of new Set(got.given.filter((x) => x.outside).map((x) => x.name))) out.push(`${g} is given another value from outside it`);
  for (const o of got.odd) out.push(`${o.name} is ${o.how}, and a line that hands it on would not answer the same`);
  for (const o of got.offers) if (!o.function || got.given.some((g) => g.name === o.name)) out.push(`${o.name} is ${o.function ? 'a function that gets another value while the page runs' : 'no function (a value, a list or an object)'}, and only a function is handed on by a line`);
  if (got.sets.length) out.push(`it sets or hangs something while the script loads (${some(got.sets.map((s) => `\`${s}\``))}), and in a file of its own that would be done at another moment. Leave that line in the old file: the rest of the stretch may go`);
  for (const s of new Set(got.later)) out.push(`it hangs something on the shared name while the page runs (\`${s}\`), which a moved part never does`);
  if (got.asks.length) out.push(`it reads ${some([...new Set(got.asks)])} while the script loads, and in a file of its own that would be read at another moment`);
  if (!got.calm && !got.sets.length && !got.asks.length) out.push('something in it is done while the script loads, so in a file of its own it would be done at another moment');
  if (got.shadow.length) out.push(`the shared name cannot be reached from where it stands: ${some([...new Set(got.shadow)])}, hides it`);
  if (!got.deep) out.push('it stands in no function, so its names are the page\'s own, and any script may ask for them');
  if (got.markedHere) out.push('it stands between marks that leave it out of a downloaded file (/*app<*/ and /*>app*/), and as a script by itself it would be carried there');
  return out;
}

// The names of these that some script reads as text through the shared name: `String(PORTAL.words)`, which is run again somewhere else (a worker). A thin
// line's text, or a made script's, says something other than the old function's.
function readAsText(at, names) {
  const said = new Set();
  const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const f = path.join(dir, e.name); if (e.isDirectory()) walk(f); else if (/\.(js|html)$/.test(e.name)) for (const m of read(f).matchAll(/\bString\(\s*(?:\w+\.)?PORTAL((?:\.\w+)+)\s*\)|\bPORTAL((?:\.\w+)+)\.toString\(\)/g)) said.add((m[1] ?? m[2]).slice(1)); } };
  walk(at(OLD));
  return names.filter((n) => said.has(n));
}
const textual = (names) => `${some(names)} is read as text through the shared name and run again elsewhere, and what answers after the move reads otherwise`;

// How a script reaches the shared name: by the name alone, or only through the window (an old check hands some scripts a window of its own).
function sharedIn(text) {
  const code = text.replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/[^\n]*/g, ' ');
  return !/(^|[^.\w$])PORTAL\b/.test(code) && /\bwindow\.PORTAL\b/.test(code) ? 'window.PORTAL' : 'PORTAL';
}

// The thin lines that stand where a cut piece stood: each of its functions, reached through the shared name. Each is there from the start of the script, as the function was.
const reachLines = (offers, home, name, step, indent, shared) => [
  `// ${name} stands in a file of its own (step ${step}); what is asked of it here goes through the bridge`,
  ...offers.map((o) => `function ${o.name}(${o.params.join(', ')}) { return ${shared}.${home}.${o.name}.apply(this, arguments); }`),
].map((l) => `${indent}${l}\n`).join('');

// ---- the cut -----------------------------------------------------------------------------------------------------------

function cut(at, step, { from, lines, into, what }, say, late) {
  const old = read(at(`${OLD}/${from}`));
  if (old.startsWith(MADE)) no(from, 'was made by the bridge: it has moved, and nothing is cut out of it');
  if (/\r/.test(old)) no(from, 'has line ends of another kind');
  const [door, text] = body(old);
  const all = text.split(/(?<=\n)/);
  const sorted = [...lines].sort((a, b) => a[0] - b[0]);
  if (sorted.some(([a, b], i) => a < 1 || b < a || b > all.length || (i && a <= sorted[i - 1][1]))) no(from, `has no lines ${spanText(lines)} (${all.length} lines without its door)`);
  const segments = [];
  let here = 0;
  for (const [a, b] of sorted) { segments.push([false, all.slice(here, a - 1).join('')], [true, all.slice(a - 1, b).join('')]); here = b; }
  segments.push([false, all.slice(here).join('')]);
  segments[0][1] = door + segments[0][1];

  const got = look(at, from, segments);
  const data = listOfScripts(at);
  const place = placeOf(data, from) ?? no(from, 'stands in no row of the one list of scripts');
  const shared = place.parts && !got.problems.length && (got.openAfter || got.openBefore);
  const bad = reasons(got, keptList(at('')));
  const home = homeName(into);
  const valued = got.offers.filter((o) => o.value).flatMap((o) => o.files);
  const text1 = readAsText(at, Object.entries(keptList(at('')).names).filter(([, e]) => e.offers.some((f) => valued.includes(f))).map(([k]) => k));
  if (text1.length) bad.push(textual(text1));
  let side = null;
  if (!bad.length && shared) {
    if (got.openAfter && got.behind && !got.markedAfter) side = 'after';
    else if (got.openBefore && got.ahead && !got.markedBefore) side = 'before';
    else bad.push('something in the rest of its file is done while the script loads, and could find a value of the stretch missing');
    if (!bad.length && !got.early) say.note(`${into}: it can be cut, and not be carried by the program as it stands. Its values would be there before the whole script, and something before it in the script runs while that loads`);
  } else if (!bad.length) {
    if (got.uses.length) bad.push(`it uses ${some(got.uses.map((u) => u.name))} of the function it stands in, which nothing outside can reach`);
    if (!got.ahead) bad.push('something before it in its file is done while the script loads, and could find a value of the stretch that was not there yet');
    if (!got.offers.length) bad.push('nothing outside it asks for a name of it');
    if (keptList(at('')).names[home]) bad.push(`the shared name already has a ${home}: choose another name for its new file`);
  }
  if (bad.length) no(`${from}, lines ${spanText(lines)}`, `${bad.join('; ')}.`);

  const piece = segments.filter(([mine]) => mine).map(([, t]) => (t.endsWith('\n') ? t : `${t}\n`)).join('');
  const indent = /^[^\S\n]*/.exec(piece.replace(/^\s*\n/, ''))[0];
  const head = `${indent}// Cut out of ${from} (step ${step}, tools/move.mjs)${what ? `: ${what}` : ''}. What it does is not changed.\n`;
  const offers = some(got.offers.map((o) => o.name)) || 'nothing by a name of its own';
  if (shared) {
    put(at(`${OLD}/${from}`), segments.filter(([mine]) => !mine).map(([, t]) => t).join(''));
    put(at(`${OLD}/${into}`), head + piece);
    put(at(SCRIPTS), beside(read(at(SCRIPTS)), 'file', from, `{ "file": ${JSON.stringify(into)}${what ? `, "note": ${JSON.stringify(`${what} (cut out of ${from}, step ${step})`)}` : ''} }`, side));
    // The door of both files, and of every other file of the script that has one and asks for what moved: its line names the new file now.
    for (const f of [from, into, ...got.offers.flatMap((o) => o.files), ...got.uses.flatMap((u) => u.files)]) late.doors.add(f);
    late.made.add(into);
  } else {
    const parts = segments.map(([mine, t], i) => (!mine ? t : i === 1 ? reachLines(got.offers, home, into, step, indent, sharedIn(text)) : '')).join('');
    put(at(`${OLD}/${from}`), parts);
    put(at(`${OLD}/${into}`), `${head.trimStart()}(function () {\n${got.strict ? '  "use strict";\n' : ''}  var SHARED_NAME = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : (globalThis.PORTAL = globalThis.PORTAL || {}));\n${piece}  SHARED_NAME.${home} = { ${some(got.offers.map((o) => `${o.name}: ${o.name}`))} };\n})();\n`);
    ownScript(at, into, from);
    proveOrder(at, into, from);
    if (place.parts) late.doors.add(from);
  }
  late.asked.add(from).add(into);
  say.did(`cut lines ${spanText(lines)} of ${from} into ${into}; it offers ${offers}`);
  if (RULED.has(from)) say.left(`${from} is one of the eight files whose text marks the rules (RULED in engine/build/portal.py): a kept source is worked out anew. This step decides on it`);
}

// What the old Studio's own programs do for all the pieces of a run at once: the lists made from the one list, and the doors.
// `late`: { doors: the files whose door names something that moved, made: those that get their first door, asked: the files a piece was taken from or went to }.
function settle(at, late, say) {
  if (!late.asked.size) return;
  const name = some([...late.asked]);
  mustSay(python(at, ['-m', 'engine.scripts', '--write']), name);
  const parts = new Set(listOfScripts(at).page.flatMap((s) => s.files.flatMap((f) => (f.parts ?? []).map((p) => p.file))));
  const doored = [...late.doors].filter((f) => parts.has(f) && (late.made.has(f) || DOOR.test(read(at(`${OLD}/${f}`)))));
  const was = new Map(doored.map((f) => [f, read(at(`${OLD}/${f}`))]));
  mustSay(python(at, ['-m', 'engine.doors', ...(doored.length ? ['--write', ...doored] : [])]), name);
  const other = doored.filter((f) => !late.asked.has(f) && read(at(`${OLD}/${f}`)) !== was.get(f));
  for (const f of other) if (body(was.get(f))[1] !== body(read(at(`${OLD}/${f}`)))[1]) no(f, 'more than its door would change.');
  if (other.length) say.did(`wrote the doors of ${some(other)} anew: they name the file a function stands in now. Below its door each is as it was`);
}

// ---- the carrying ------------------------------------------------------------------------------------------------------

// What a part's front door does not offer of these names, by the builder that will make the script.
async function missing(at, part, names) {
  const r = await build({
    absWorkingDir: at(''), stdin: { contents: `import * as front from './${part}/src/index.ts';\nimport { ${names.map((n, i) => `${n} as a${i}`).join(', ')} } from './${part}/src/index.ts';\nconsole.log(${names.map((_, i) => `a${i}`).join(', ')});`, resolveDir: at(''), loader: 'ts' },
    bundle: true, format: 'esm', write: false, logLevel: 'silent',
  }).catch((e) => e);
  const said = [...(r.errors ?? []), ...(r.warnings ?? [])].map((x) => x.text);
  const lost = names.filter((n) => said.some((t) => t.includes(`"${n}"`)));
  return { lost, other: said.filter((t) => !lost.some((n) => t.includes(`"${n}"`))) };
}

async function carry(at, step, { file, to, n }, say, late) {
  const old = read(at(`${OLD}/${file}`));
  if (old.startsWith(MADE)) { say.was(`${file} has moved already`); return true; }
  const [, text] = body(old);
  const data = listOfScripts(at);
  const place = placeOf(data, file) ?? no(file, 'stands in no row of the one list of scripts');
  const free = place.parts ? outside(data, file) : file;      // where it stands as a script by itself
  if (free !== file && fs.existsSync(at(`${OLD}/${free}`))) no(free, `is there already, and ${file} would take that place.`);
  const carried = `${CARRIED}/${free.replace(/\.js$/, '.ts')}`;
  const list = keptList(at(''));
  const hung = Object.keys(list.names).filter((k) => list.names[k].offers.includes(file));
  for (const k of hung) if (list.names[k].offers.length > 1) no(file, `"${k}" is also hung by ${some(list.names[k].offers.filter((f) => f !== file))}, and the bridge hangs a name once.`);
  const source = CUT.exec(text)?.[1] ?? null;
  const text1 = readAsText(at, hung);
  if (text1.length) no(file, `${textual(text1)}.`);
  const home = homeName(free);
  let got = null;
  if (place.parts) {
    got = look(at, file, [[true, text]]);
    const bad = reasons(got, list);
    if (got.offers.length && !source) bad.push(`other files of ${place.file.file} use ${some(got.offers.map((o) => o.name))} of it, and it was not cut out by the program, so no file is named that keeps the lines they reach it by`);
    if (got.offers.length && list.names[home]) bad.push(`the shared name already has a ${home}`);
    if (hung.length) bad.push(`it hangs ${some(hung)} on the shared name, and it cannot be proved that nobody asks for that before a script of its own would hang it. The line that hangs it stays in the old script`);
    if (!got.early) bad.push('its values would be there before the whole script, and something before it in the script runs while that loads');
    if (bad.length) no(file, `${bad.join('; ')}.`);
  }
  // The names: what its door offers under one new name, and what it hangs on the shared name under the names they have.
  const inner = got?.offers.map((o) => o.name) ?? [];
  const own = !place.parts && source ? new RegExp(`^  SHARED_NAME\\.${home} = \\{ (.*) \\};$`, 'm').exec(text)?.[1].split(', ').map((x) => x.split(':')[0]) : null;
  const named = hung.filter((k) => !(own && k === home));
  const last = (k) => k.split('.').at(-1);
  const wants = [...new Set([...inner, ...(own ?? []), ...named.map(last)])];
  if (named.map(last).some((k, i, a) => a.indexOf(k) !== i || inner.includes(k)) && !fs.existsSync(at(carried))) no(file, `two of its names end alike (${some(named)}): its carried file is written by hand, ${carried}.`);
  if (!wants.length) no(file, 'neither its door nor the shared name says that anything is asked of it. Whether it can go is decided by hand.');
  const part = partOf(to);
  if (!fs.existsSync(at(to)) || !fs.existsSync(at(`${part}/src/index.ts`))) {
    say.left(`write ${to}, and offer through ${part}/src/index.ts: ${some(wants)}. ${got?.uses.length ? `It uses ${some(got.uses.map((u) => `${u.name} (${some(u.files)})`))}, which the part has to have by itself. ` : ''}Then run this again: node tools/move.mjs ${step} --row ${n}`);
    return false;
  }
  // The names under the shared name: a written carried file is the worker's own and stays as it is. It may name nothing that neither the door nor the list holds.
  const pkg = JSON.parse(read(at(`${part}/package.json`))).name;
  if (!late.linked(pkg)) { say.left(`run \`npm install\`: the project does not know the new part ${pkg} yet. Then run this again: node tools/move.mjs ${step} --row ${n}`); return false; }
  const keys = [...named, ...(inner.length || own ? [home] : [])];
  if (fs.existsSync(at(carried))) {
    const c = carriedOf(at('')).find((x) => x.file === carried);
    if (c.problem) throw new Refused(c.problem);
    for (const k of c.names) if (!keys.includes(k)) no(carried, `"${k}" is held neither by the door of ${file} nor by the list of what hangs on the shared name.`);
    for (const k of keys) if (!c.names.includes(k)) no(carried, `it does not name "${k}", which ${file} offers.`);
    say.was(`${carried} is there already, and names what ${file} offers`);
  } else {
    const { lost, other } = await missing(at, part, wants);
    if (lost.length) no(`${part}/src/index.ts`, `does not offer ${some(lost)}, which is asked of ${file}. The old script stays until it does.`);
    if (other.length) no(part, `cannot be built: ${other[0]}`);
    const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
    const lines = [...named.map((k) => (k === last(k) ? k : `${key(k)}: ${last(k)}`)), ...(inner.length || own ? [`${home}: { ${some(own ?? inner)} }`] : [])];
    const short = `export const names = { ${some(lines)} };`;
    put(at(carried), `// What the old script ${file} offered, and where each name comes from now.\nimport { ${some(wants)} } from '${pkg}';\n\n${short.length <= 120 ? short : `export const names = {\n${lines.map((l) => `  ${l},\n`).join('')}};`}\n`);
  }
  const bridge = 'apps/bridge/package.json';
  const json = JSON.parse(read(at(bridge)));
  if (!json.dependencies?.[pkg]) {
    json.dependencies = Object.fromEntries(Object.entries({ ...json.dependencies, [pkg]: JSON.parse(read(at(`${part}/package.json`))).version }).sort());
    const flat = JSON.stringify(json, null, 2).replace(/\{\n\s+(".": "[^"]*")\n\s+\}/, '{ $1 }');
    put(at(bridge), `${flat}\n`);
    say.left(`run \`npm install\`, so that package-lock.json knows that the bridge brings in ${pkg}`);
  }

  // A part of a joined script is cut free of it: a script of its own, and one line a name in the file it came from.
  let before = list;
  if (place.parts) {
    if (inner.length) {
      const [door, rest] = body(read(at(`${OLD}/${source}`)));
      const indent = /^[^\S\n]*/.exec(text)[0];
      const lines = reachLines(got.offers, home, free, step, indent, sharedIn(rest));
      const parts = place.parts;
      put(at(`${OLD}/${source}`), parts.indexOf(source) < parts.indexOf(file) ? door + (rest.endsWith('\n') ? rest : `${rest}\n`) + lines : door + lines + rest);
      before = { ...list, names: { ...list.names, [home]: { offers: [file], moved: [], asks: [] } } };      // the old script that offered it to its neighbours: this one
    }
    put(at(SCRIPTS), without(read(at(SCRIPTS)), file));
    ownScript(at, free, place.parts.find((f) => f !== file));
    proveOrder(at, free, place.parts.find((f) => f !== file));
  }
  fs.rmSync(at(`${OLD}/${file}`));
  const held = await writeTheBridge(at, before, [carried], say);
  say.note(`the made script of ${free} holds of the part: ${some(held.get(carried) ?? [])}`);
  if (place.parts) {
    for (const f of [source, ...got.offers.flatMap((o) => o.files), ...got.uses.flatMap((u) => u.files)]) if (f) late.doors.add(f);
    late.asked.add(free).add(source ?? free);
  }
  if (inner.length || own) say.note(`"${home}" stands on the bridge's list as a name made for a cut file. It goes with the bridge`);
  say.did(`took the old ${file} away${free === file ? '' : ` (what answers now stands beside the folder, as ${free})`}: ${pkg} answers now for ${some(keys)}${inner.length || own ? ` (${some(own ?? inner)})` : ''}, through ${carried}`);
  if (RULED.has(file)) say.left(`${file} is one of the eight files whose text marks the rules (RULED in engine/build/portal.py): a kept source is worked out anew. This step decides on it`);
  return true;
}

// `mine`: the carried files this is about. What an earlier move carried is named, and stops nothing that has nothing to do with it.
async function writeTheBridge(at, before, mine = [], say = null) {
  const root = at('');
  const list = freshList(root, before ?? keptList(root));
  const carried = carriedOf(root);
  const problems = carryProblems(list, carried);
  if (problems.length) throw new Refused(problems.join('\n'));
  const made = await buildBridge(root, list, carried).catch((e) => { throw new Refused(e.errors?.map((x) => x.text).join('\n') ?? e.message); });
  const { held, shared } = await heldBy(at, carried);
  await twiceHeld(at, shared, mine, say);
  put(at(LIST), listText(list));
  put(at(PAGE), pageText(list));
  writeBridge(root, made);
  return held;
}
// The files of the parts each made script holds, as the builder lists them: `held`, carried file → [file], and `shared`, a file that two or more hold → those.
async function heldBy(at, carried) {
  const [held, who] = [new Map(), new Map()];
  if (!carried.length) return { held, shared: who };
  const { metafile } = await build({ absWorkingDir: at(''), entryPoints: carried.map((c) => c.file), outdir: 'held', outbase: '.', bundle: true, format: 'esm', platform: 'browser', target: 'es2023', write: false, metafile: true, logLevel: 'silent' });
  for (const o of Object.values(metafile.outputs)) {
    const mine = Object.entries(o.inputs).filter(([f, x]) => f !== o.entryPoint && x.bytesInOutput > 0).map(([f]) => f).sort();
    held.set(o.entryPoint, mine);
    for (const f of mine) who.set(f, [...(who.get(f) ?? []), o.entryPoint].sort());
  }
  return { held, shared: new Map([...who].filter(([, all]) => all.length > 1)) };
}
// Each made script has a copy of its own of what it holds. Two copies of a file that remembers nothing are as good as one; of one that remembers, they part.
async function twiceHeld(at, shared, mine, say) {
  for (const [f, all] of shared) {
    const why = /\.tsx?$/.test(f) ? await remembers(read(at(f))) : 'it is no TypeScript file, and what it remembers cannot be told';
    const stands = `${f} stands in ${all.length} made scripts, of ${some(all)}`;
    if (why && all.some((c) => mine.includes(c))) throw new Refused(`${stands}, each with a copy of its own, and ${why}. What remembers has to stand once: carry the pieces that share it as one piece, or leave all but one of them in the old folder, where they ask that one through the shared name.`);
    say?.note(why ? `${stands}. An earlier move carried them, and ${why}: tell the coordinator` : `${stands}. It remembers nothing, so each may have its copy`);
  }
}

const PRIMITIVE = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);
const SUMS = new Set(['+', '-', '*', '/', '%', '**', '(', ')', '!', '~', '<<', '>>', '>>>', '&', '|', '^']);
// What takes a function only to call it. Whatever else a function of the file is handed to could put something on it.
const CALLERS = new Set(['map', 'flatMap', 'forEach', 'filter', 'some', 'every', 'find', 'findIndex', 'findLast', 'reduce', 'reduceRight', 'sort', 'toSorted', 'replace', 'replaceAll']);
// Whether a file of a part remembers something from one call to the next: null, or why it does, or why that cannot be told. Read from its text: at its top
// level it may have functions, types (the builder takes them out first) and values that never change: a figure, a text, a frozen list or object. Everything else is taken for something that remembers.
export async function remembers(text) {
  const w = words((await transform(text, { loader: 'ts', target: 'esnext', logLevel: 'silent' })).code, '');
  const is = (i, ...signs) => w[i]?.k === 'sign' && signs.includes(w[i].v);
  const named = (i, name) => w[i]?.k === 'id' && w[i].v === name;
  const past = (i) => { let d = 0; for (; i < w.length; i += 1) { if (is(i, '(', '[', '{')) d += 1; else if (is(i, ')', ']', '}')) { d -= 1; if (!d) return i + 1; } } return i; };      // the place after what is opened here
  const end = (i) => { while (i < w.length && !is(i, ';')) i = is(i, '(', '[', '{') ? past(i) : i + 1; return i; };
  const functions = new Set();
  const said = new Set();        // the places where a function is declared or given out by name
  const single = new Set();      // a figure, a text, a yes or no
  // A value that never changes, from a to b: 'function', 'single' or 'frozen'; null for anything else.
  const plain = (a, b) => b > a && w.slice(a, b).every((t) => (t.k === 'id' ? PRIMITIVE.has(t.v) || single.has(t.v) : t.k === 'sign' ? SUMS.has(t.v) : t.k === 'text' || (t.k === 'other' && !t.v.startsWith('/'))));
  const flat = (a, b, inner) => {      // `[1, "a"]`, `{ a: 1, "b": 2 }`: each entry single, or what `inner` takes
    if (!is(a, '[', '{') || past(a) !== b) return false;
    const keyed = is(a, '{');
    for (let i = a + 1; i < b - 1;) {
      let to = i;
      while (to < b - 1 && !is(to, ',')) to = is(to, '(', '[', '{') ? past(to) : to + 1;
      const from = keyed ? i + 2 : i;
      if (keyed && !(['id', 'text', 'other'].includes(w[i].k) && is(i + 1, ':'))) return false;
      if (!plain(from, to) && !inner?.(from, to)) return false;
      i = to + 1;
    }
    return true;
  };
  const frozen = (a, b) => named(a, 'Object') && is(a + 1, '.') && named(a + 2, 'freeze') && is(a + 3, '(') && past(a + 3) === b && flat(a + 4, b - 1, frozen);
  const kind = (a, b) => {
    const at = named(a, 'async') ? a + 1 : a;
    if (named(at, 'function')) {
      let i = at;
      while (!is(i, '(')) i += 1;
      if (past(past(i)) !== b) return null;
      if (w[i - 1].k === 'id' && !named(i - 1, 'function')) { functions.add(w[i - 1].v); said.add(i - 1); }      // the name it has inside itself
      return 'function';
    }
    if (is(at, '(') ? is(past(at), '=>') : w[at]?.k === 'id' && is(at + 1, '=>')) return 'function';
    if (plain(a, b)) return 'single';
    return frozen(a, b) ? 'frozen' : null;
  };
  for (let i = 0; i < w.length;) {
    if (is(i, ';')) { i += 1; continue; }
    const out = named(i, 'export');
    if (named(i, 'import') && !is(i + 1, '(', '.')) { i = end(i); continue; }
    if (out && is(i + 1, '{', '*')) {
      const to = end(i);
      for (let k = i; k < to; k += 1) said.add(k);
      i = to;
      continue;
    }
    if (out) i += 1;
    if (named(i, 'default')) i += 1;
    const at = named(i, 'async') ? i + 1 : i;
    if (named(at, 'function')) {
      let k = at + 1;
      if (is(k, '*')) k += 1;
      if (w[k]?.k === 'id') { functions.add(w[k].v); said.add(k); k += 1; }
      i = past(past(k));
      continue;
    }
    const to = end(i);
    if (named(i, 'let') || named(i, 'var')) return `it remembers: \`${w[i].v} ${w[i + 1]?.v}\` at its top level can change`;
    if (!named(i, 'const')) return `whether it remembers cannot be told: \`${w.slice(i, Math.min(to, i + 6)).map((t) => t.v).join(' ')}\` at its top level is more than a function or a value that never changes`;
    for (let k = i + 1; k < to;) {
      let stop = k;
      while (stop < to && !is(stop, ',')) stop = is(stop, '(', '[', '{') ? past(stop) : stop + 1;
      const name = w[k].v;
      const what = w[k].k === 'id' && is(k + 1, '=') ? kind(k + 2, stop) : null;
      if (!what) return `whether it remembers cannot be told: \`${name}\` at its top level is no function, and no value that never changes (a list or an object is one only when it is frozen: Object.freeze)`;
      if (what === 'function') { functions.add(name); said.add(k); } else if (what === 'single') single.add(name);
      k = stop + 1;
    }
    i = to;
  }
  // A function can carry something as a field of its own. So each is only called, or handed to what only calls it; any other use cannot be told.
  const opens = [];
  for (let i = 0; i < w.length; i += 1) {
    const t = w[i];
    if (is(i, '(', '[', '{')) opens.push(i); else if (is(i, ')', ']', '}')) opens.pop();
    if (t.k === 'template' && (/[^=!<>]=[^=>]|\+\+|--/.test(t.v) || [...functions].some((f) => new RegExp(`(^|[^\\w$.])${f.replaceAll('$', '\\$')}(?![\\w$]|\\s*\\()`).test(t.v)))) return 'whether it remembers cannot be told: something is set, or a function handed on, inside a text with ${...}';
    if (t.k !== 'id' || !functions.has(t.v) || said.has(i) || is(i - 1, '.', '?.') || is(i + 1, '(')) continue;
    if (is(i - 1, '{', ',') && is(i + 1, ':')) continue;      // a key of that name
    if (is(i + 1, '.', '?.') && ['call', 'apply', 'bind'].includes(w[i + 2]?.v) && is(i + 3, '(')) continue;
    const to = opens.at(-1);
    // The first thing `map` and its like are given is what they call; for `replace` it is the second. What stands after it they hand on (`this`, a start).
    const nth = w.slice(to + 1, i).filter((x, k) => x.k === 'sign' && x.v === ',').length;
    if (is(to, '(') && is(i - 1, '(', ',') && is(i + 1, ')', ',') && CALLERS.has(w[to - 1]?.v) && is(to - 2, '.', '?.') && nth === (/^replace/.test(w[to - 1].v) ? 1 : 0)) continue;
    return `whether it remembers cannot be told: \`${t.v}\`, a function of it, is used other than by calling it, and something could be kept on it`;
  }
  return opens.length ? 'whether it remembers cannot be told: its text cannot be followed to its end' : null;
}

// ---- the list of where every file goes -----------------------------------------------------------------------------------

function marks(at, step, moves, say) {
  let text = read(at(ROWS));
  const count = (what, by) => { text = text.replace(new RegExp(`(\\| ${what}[^|]*\\| )([\\d,]+)`), (_, a, n) => a + (+n.replace(',', '') + by).toLocaleString('en-US')); };
  const rowOf = (file) => {
    const start = text.indexOf(`\n| \`templates/${file}\` |`, text.indexOf('\n| File | What it does')) + 1;
    if (!start) no(ROWS, `has no row for templates/${file}`);
    const end = text.indexOf('\n', start);
    return { start, end, cells: text.slice(start, end).split(' | ') };
  };
  const set = ({ start, end, cells }) => { text = text.slice(0, start) + cells.join(' | ') + text.slice(end); };
  for (const m of moves) {
    // The row a cut file has itself: every file of old-studio/ has one.
    if (m.cut && !text.includes(`\n| \`templates/${m.file}\` |`)) {
      const former = m.was !== m.file && text.includes(`\n| \`templates/${m.was}\` |`) ? rowOf(m.was) : null;      // it had its row while it was a part
      if (former) text = text.slice(0, former.start) + text.slice(former.end + 1);
      const row = `| \`templates/${m.file}\` | Cut out of \`${m.from}\`${m.what ? `: ${m.what}` : ''}. | \`${m.part}\` | none | no |`;
      const table = text.indexOf('\n| File | What it does');
      const paths = [...text.slice(table).matchAll(/\n\| `([^`]+)` \|/g)];
      const next = paths.find((p) => p[1] > `templates/${m.file}`);
      const here = next ? table + next.index : text.length;
      text = `${text.slice(0, here)}\n${row}${text.slice(here)}`;
      say.did(former ? `gave the row of ${m.was} its new name, ${m.file}, in ${ROWS}` : `gave ${m.file} its row in ${ROWS}`);
      if (!former) count('Rows, one a file', 1);
      if (!former) count('Files that go to a part', 1);
      if (!former) text = text.replace(/(\| Rows, one a file[^\n]*?)(?:, and (\d+) that step (\d+) cut out)?( \|\n)/, (all, a, n, s, z) => (n && +s === step ? `${a}, and ${+n + 1} that step ${step} cut out${z}` : `${a}${n ? `, and ${n} that step ${s} cut out` : ''}, and 1 that step ${step} cut out${z}`));
    }
    if (!m.to || !read(at(`${OLD}/${m.file}`)).startsWith(MADE)) continue;
    const row = rowOf(m.file);
    const done = row.cells.length - 1;
    if (/^no\b/.test(row.cells[done])) {
      row.cells[done] = row.cells[done].replace(/^no\b/, `step ${step}, to \`${m.to}\``);
      set(row);
      count('Files that have moved', 1);
      say.did(`marked the row of ${m.file}: step ${step}`);
    }
    if (m.cut) {
      const from = rowOf(m.from);
      const at3 = from.cells.length - 2;
      const list = from.cells[at3].split('; ');
      const mine = list.map((s, i) => [s, i]).filter(([s]) => s.startsWith(`\`${m.part.replace('packages/', '')}\``));
      const same = mine.filter(([s]) => m.lines && s.includes(`(lines ${spanText(m.lines)})`));
      const pick = same.length === 1 ? same[0] : mine.length === 1 ? mine[0] : null;
      if (!pick) say.left(`mark the stretch of ${m.from} in ${ROWS}: the program does not see which of its stretches is "${m.what}"`);
      else if (!/\(moved, step \d+\)/.test(pick[0])) {
        list[pick[1]] = `${pick[0]} (moved, step ${step})`;
        from.cells[at3] = list.join('; ');
        set(from);
        say.did(`marked the stretch in the row of ${m.from}`);
      }
    }
  }
  put(at(ROWS), text);
}

// ---- one run -------------------------------------------------------------------------------------------------------------

const git = (root, ...args) => { const r = spawnSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }); return r.status === 0 ? r.stdout : null; };
const changedIn = (root) => (git(root, '-c', 'core.quotepath=off', 'status', '--porcelain', '-uall', '--no-renames') ?? no(root, 'is no git checkout')).split('\n').filter(Boolean).map((l) => l.slice(3).replace(/^"|"$/g, ''));
const recordOf = (root) => path.resolve(root, git(root, 'rev-parse', '--git-path', 'madav-move.json').trim());

const COPIED = ['old-studio/engine', OLD, 'apps/bridge', 'packages'];
const PAGES = [PAGE, ROWS, 'package.json'];
function files(root) {
  const out = new Map();
  const walk = (rel) => {
    for (const e of fs.readdirSync(path.join(root, rel), { withFileTypes: true })) {
      if (e.name === '__pycache__' || e.name === 'node_modules') continue;
      if (e.isDirectory()) walk(`${rel}/${e.name}`); else out.set(`${rel}/${e.name}`, fs.readFileSync(path.join(root, rel, e.name)));
    }
  };
  for (const d of COPIED) if (fs.existsSync(path.join(root, d))) walk(d);
  for (const f of PAGES) if (fs.existsSync(path.join(root, f))) out.set(f, fs.readFileSync(path.join(root, f)));
  return out;
}

// One run for a step. Nothing is written into the project before all of it was done on a copy; a run that is refused changes nothing.
// Gives { did, was, notes, left, refused, changed }: what was done, what was so already, what to know, what is the worker's, why not, the files.
export async function move(root, step, { rows: only = null, lines = {}, actions = ACTIONS, dry = false, also = [], page = true } = {}) {
  const out = { did: [], was: [], notes: [], left: [], refused: [], changed: [] };
  const say = { did: (s) => out.did.push(s), was: (s) => out.was.push(s), note: (s) => { if (!out.notes.includes(s)) out.notes.push(s); }, left: (s) => { if (!out.left.includes(s)) out.left.push(s); } };
  const copy = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-move-')));
  const at = (f) => path.join(copy, f);
  try {
    const plan = path.join(root, 'docs/plan');
    const name = fs.readdirSync(plan).find((f) => f.startsWith(`${String(step).padStart(3, '0')}-`)) ?? no(`step ${step}`, 'is not in the plan');
    let rows = rowsOf(read(path.join(plan, name)), step);
    for (const n of [...(only ?? []), ...Object.keys(lines).map(Number)]) if (!rows.some((r) => r.n === n)) no(`step ${step}`, `has no row ${n} the program can read`);
    if (only) rows = rows.filter((r) => only.includes(r.n));

    // The tree is clean but for this move: what the program wrote and nobody touched since, and what is the worker's.
    const record = recordOf(root);
    const known = fs.existsSync(record) ? JSON.parse(read(record)) : {};
    const worker = (f) => f === 'package-lock.json' || f === `docs/plan/${name}` || also.includes(f) || rows.some((r) => r.to.startsWith('packages/') && f.startsWith(`${r.to.split('/').slice(0, 2).join('/')}/`))
      || (f.startsWith(`${CARRIED}/`) && !known[f]);
    const foreign = changedIn(root).filter((f) => !worker(f) && known[f] !== mark(path.join(root, f)));
    if (foreign.length) no(foreign[0], `was changed, and not by this program${foreign.length > 1 ? ` (and ${foreign.length - 1} more)` : ''}. Commit it or put it back first; if it belongs to this move, say so with --also.`);

    const was = files(root);
    for (const [f, bytes] of was) put(at(f), bytes);
    fs.mkdirSync(at('node_modules/@madav-studio'), { recursive: true });
    for (const d of ['packages', 'apps']) for (const e of fs.existsSync(at(d)) ? fs.readdirSync(at(d)) : []) fs.symlinkSync(path.join('../..', d, e), at(`node_modules/@madav-studio/${e}`));

    const data = listOfScripts(at);
    const today = (f) => (fs.existsSync(at(`${OLD}/${f}`)) ? f : outside(data, f));      // where a file of the list stands today
    const standing = (f) => fs.existsSync(at(`${OLD}/${today(f)}`));
    // A file that stands where a stretch would go: cut out by this program, or made since by the bridge. Any other is left alone by every part of the routine.
    const ours = (f, from) => { const there = read(at(`${OLD}/${today(f)}`)); return there.startsWith(MADE) || CUT.exec(there)?.[1] === from; };
    // What the rows ask: the stretches to cut, and the files to carry.
    const cuts = [];
    const moves = [];
    const whole = new Map();
    // A fault of the program itself is said as well, with the piece it stopped at, and the other rows go on.
    const bad = (e, what) => out.refused.push(e instanceof Refused ? e.message : `${what}: the program stopped here by a fault of its own (${String(e.message).replace(/\s+/g, ' ')}). Tell the coordinator; the piece is moved by hand.`);
    for (const r of rows) {
      try {
        const from = inOld(r.from);
        const part = partOf(r.to);
        for (const c of r.first) {
          const into = inOld(c.into);
          cuts.push({ n: r.n, from, lines: c.lines, into, what: '', stale: r.changed });
          moves.push({ file: into, from, cut: true, part: `packages/${/\.for-([\w-]+)\.js$/.exec(into)?.[1] ?? ''}`, lines: c.lines });
        }
        if (r.lines) {
          const into = cutName(from, r.to);
          if (into === from) no(r.from, `its stretch would go into a file of the same name (${r.to}). Write another name for the new file on the step.`);
          cuts.push({ n: r.n, from, lines: lines[r.n] ?? r.lines, into, what: r.what, stale: r.changed && !lines[r.n] });
          moves.push({ n: r.n, file: into, from, cut: true, to: r.to, part, lines: r.lines, what: r.what });
        } else {
          if (whole.has(from)) no(r.from, `is taken whole by row ${whole.get(from)} and by row ${r.n}: which lines go where is said by hand.`);
          whole.set(from, r.n);
          moves.push({ n: r.n, file: from, from, to: r.to, part, waits: r.first.map((c) => inOld(c.into)) });
        }
      } catch (e) { bad(e, `row ${r.n}`); }
    }
    const fresh = () => ({ doors: new Set(), made: new Set(), asked: new Set(), linked: (pkg) => fs.existsSync(path.join(root, 'node_modules', pkg, 'package.json')) });
    const step1 = async (what, f) => {      // one piece, on the copy: refused, it leaves the copy as it was, and nothing said of it
      const kept = files(copy);
      const words = ['did', 'was', 'notes', 'left'].map((k) => [k, out[k].length]);
      try { return await f(); } catch (e) {
        for (const [k, n] of words) out[k].length = n;
        bad(e, what);
        const now = files(copy);
        for (const g of now.keys()) if (!kept.has(g)) fs.rmSync(at(g));
        for (const [g, bytes] of kept) if (!now.get(g)?.equals(bytes)) put(at(g), bytes);
        return false;
      }
    };
    let late = fresh();
    if (actions.includes('cut')) {
      // From the foot of each file upwards, so that the lines above keep their numbers. A file part of which is cut already has other numbers.
      const shifted = new Set(cuts.filter((c) => standing(c.into) && ours(c.into, c.from)).map((c) => c.from));
      for (const c of cuts.sort((a, b) => b.lines[0][0] - a.lines[0][0])) {
        await step1(`${c.from}, lines ${spanText(c.lines)}`, async () => {
          if (standing(c.into)) {
            if (!ours(c.into, c.from)) no(c.into, `is there already, and was not cut out of ${c.from} by this program.`);
            say.was(`${c.into} is cut out already`);
            return;
          }
          if (c.stale) no(`${c.from}, lines ${spanText(c.lines)}`, `the file changed after these lines were read. Find the stretch by what it does, and say where it stands: --lines ${c.n}:<from>-<to>`);
          if (shifted.has(c.from) && !lines[c.n]) no(`${c.from}, lines ${spanText(c.lines)}`, `another stretch was cut out of the file since, so the lines have moved. Say where it stands today: --lines ${c.n}:<from>-<to>`);
          cut(at, step, c, say, late);
        });
      }
      settle(at, late, say);
      if (late.asked.size) await writeTheBridge(at);
    }
    late = fresh();
    if (actions.includes('carry')) {
      for (const m of moves.filter((x) => x.to && !(x.cut && standing(x.file) && !ours(x.file, x.from)))) {
        await step1(m.file, async () => {
          if (!fs.existsSync(at(`${OLD}/${today(m.file)}`))) { if (!out.refused.length || !actions.includes('cut')) say.left(`cut ${m.file} out first (row ${m.n})`); return; }
          const first = (m.waits ?? []).filter((w) => !fs.existsSync(at(`${OLD}/${today(w)}`)));
          if (first.length) no(m.file, `${some(first)} is cut out of it first (row ${m.n}).`);
          await carry(at, step, { ...m, file: today(m.file) }, say, late);
        });
      }
      settle(at, late, say);
      if (late.asked.size) await writeTheBridge(at);
    }
    if (actions.includes('bridge')) await step1(CARRIED, () => writeTheBridge(at, null, moves.filter((m) => m.to && standing(m.file)).map((m) => `${CARRIED}/${today(m.file).replace(/\.js$/, '.ts')}`), say));
    if (actions.includes('mark')) await step1(ROWS, async () => marks(at, step, moves.filter((m) => standing(m.file) && !(m.cut && !ours(m.file, m.from))).map((m) => ({ ...m, was: m.file, file: today(m.file) })), say));

    // What is different now, and only that, goes into the project.
    const now = files(copy);
    out.changed = [...new Set([...was.keys(), ...now.keys()])].filter((f) => !(was.has(f) && now.has(f) && was.get(f).equals(now.get(f)))).sort();
    if (dry) {
      if (page && actions.includes('build') && out.changed.length) say.note('the old page is built after it: which of its files change is known only then, and said');
      return out;
    }
    const back = () => { for (const f of out.changed) if (was.has(f)) put(path.join(root, f), was.get(f)); else fs.rmSync(path.join(root, f), { force: true }); };
    for (const f of out.changed) if (now.has(f)) put(path.join(root, f), now.get(f)); else fs.rmSync(path.join(root, f));
    const pageBuilt = () => python((f) => path.join(root, f), ['-m', 'engine', 'build']);
    let built = [];      // what the build of the page changed
    const failed = async () => {
      const problems = actions.includes('bridge') ? await bridgeProblems(root).catch((e) => [e.errors?.map((x) => x.text).join('\n') ?? e.message]) : [];
      if (problems.length) return `the bridge does not hold: ${problems[0]}`;
      if (page && actions.includes('build') && (out.changed.length || actions.length === 1)) {
        const stood = new Map(changedIn(root).map((f) => [f, mark(path.join(root, f))]));
        const r = pageBuilt();
        const stands = new Map(changedIn(root).map((f) => [f, mark(path.join(root, f))]));
        built = [...new Set([...stood.keys(), ...stands.keys()])].filter((f) => stood.get(f) !== stands.get(f));
        if (!r.ok) return `the old page cannot be built: ${r.said.split('\n').slice(-6).join('\n    ')}`;
        say.did('built the old page');
      }
      return null;
    };
    const why = await failed();
    if (why) {
      back();
      if (/^the old page/.test(why)) pageBuilt();      // what a build that broke off had written already
      Object.assign(out, { did: [], changed: [] });
      out.refused.push(`Everything is put back as it was: ${why}`);
      return out;
    }
    out.changed = [...new Set([...out.changed, ...built])].sort();
    const mine = changedIn(root).filter((f) => !worker(f) || out.changed.includes(f));
    put(record, JSON.stringify(Object.fromEntries(mine.map((f) => [f, mark(path.join(root, f))])), null, 1));
    return out;
  } catch (e) {
    if (!(e instanceof Refused)) throw e;
    out.refused.push(e.message);
    return Object.assign(out, { did: [], notes: [], left: [], changed: [] });      // nothing of the copy was written
  } finally { fs.rmSync(copy, { recursive: true, force: true }); }
}

// What a run says, in plain words. Its last line says whether anything is left.
export function told(out, dry) {
  const list = (title, items) => (items.length ? [title, ...items.map((s) => `  - ${s}`)] : []);
  const open = out.left.length + out.refused.length;
  return [
    ...list(dry ? 'It would do this:' : 'Done:', out.did),
    ...list('So already:', out.was),
    ...list(dry ? 'Files it would change:' : 'Files changed:', out.changed),
    ...list('To know:', out.notes),
    ...list('Refused, and left as it was. It is moved by hand; write the sentence on its step:', out.refused),
    ...list('Left for the worker:', out.left),
    open ? `Something is left for the worker: ${out.refused.length} refused, ${out.left.length} to do.` : `Nothing is left for the worker of what the program does.${dry ? ' Nothing was changed.' : ''}`,
  ].join('\n');
}

function asked(argv) {
  const o = { also: [], lines: {} };
  const args = [...argv];
  const step = /^\d+$/.test(args[0] ?? '') ? +args.shift() : null;
  while (args.length) {
    const a = args.shift();
    const next = () => args.shift() ?? null;
    if (a === '--dry') o.dry = true;
    else if (a === '--row') o.rows = (next() ?? '').split(',').map(Number);
    else if (a === '--also') o.also.push(...(next() ?? '').split(','));
    else if (a === '--only') o.actions = (next() ?? '').split(',');
    else if (a === '--lines') { const m = /^(\d+):([\d,-]+)$/.exec(next() ?? ''); if (!m) return null; o.lines[+m[1]] = spans(m[2]); }
    else return null;
  }
  return step && !o.rows?.some(Number.isNaN) && !o.actions?.some((x) => !ACTIONS.includes(x)) ? { step, o } : null;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const want = asked(process.argv.slice(2));
  if (!want) {
    console.error(read(fileURLToPath(import.meta.url)).split('\n').slice(1, 11).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
    process.exit(2);
  }
  const out = await move(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), want.step, want.o);
  console.log(told(out, want.o.dry));
  process.exit(out.refused.length || out.left.length ? 1 : 0);
}
