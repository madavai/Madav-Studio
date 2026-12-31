#!/usr/bin/env node
// The bridge to the old shared name, its build side. The carrying itself is apps/bridge.
//   node tools/bridge.mjs            makes each carried file into the script that stands where the old one stood
//   node tools/bridge.mjs --write    the same, and writes anew the list of what existed and its page
//   node tools/bridge.mjs --write --with <file>    the same where two moves met: <file> is the other side's list, and what either knows as moved is kept
//   node tools/bridge.mjs --check    the list is not behind the copy, nothing is carried that may not be, the made scripts are up to date,
//                                    and each is in every downloaded file that carries a script asking for it (tools/bridge-held.mjs)
// The list is read from the old scripts by a program (tools/bridge-names.mjs), never typed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { heldIn } from './bridge-held.mjs';
import { MADE, readNames, SHARED, words } from './bridge-names.mjs';
import { OLDER, plain } from './bridge-older.mjs';

export const OLD = 'old-studio/templates';                             // where the old scripts are, and where a made script stands
export const LIST = 'apps/bridge/src/names.json';                      // the list of what existed
export const PAGE = 'docs/reference/what-goes-through-the-bridge.md';  // the same list, for a person
export const CARRIED = 'apps/bridge/src/carried';                      // one file an old script that has moved: what its names are now

const depth = (name) => name.split('.').length;
const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

// The list: what was read today, laid over the list as it stood. A name stays on it for good:
// `offers` the old scripts that hang it now, `moved` those that once did, `asks` the old scripts that ask for it now,
// `where` when its old script hung it only where its home stood (`if (PORTAL.history) PORTAL.history.moved = ...`).
export function listOf(folder, before = { names: {} }) {
  const { names, unread } = readNames(folder, Object.keys(before.names));
  const walks = [...new Set(unread.filter((u) => u.walks).map((u) => u.file))].sort();
  const out = {};
  for (const name of [...new Set([...names.keys(), ...Object.keys(before.names)])].sort()) {
    const now = names.get(name) ?? { offers: [], asks: [] };
    const was = before.names[name] ?? { offers: [], moved: [] };
    out[name] = { offers: now.offers, moved: [...new Set([...was.offers, ...was.moved])].filter((f) => !now.offers.includes(f)).sort(), asks: now.asks };
    if (now.offers.length ? now.where : was.where) out[name].where = true;      // a name that has moved keeps how it was hung
  }
  return { walks, unread: unread.filter((u) => !u.walks).map((u) => `${u.file}: ${u.why}`), names: out };
}

// Two lists of two moves that met: each knows what its own move took along, and nothing of the other's. What either says is kept, as what stood before.
export function together(one, other) {
  const names = {};
  for (const name of new Set([...Object.keys(one.names), ...Object.keys(other.names)])) {
    const said = [one, other].map((l) => l.names[name]).filter(Boolean);
    const all = (what) => [...new Set(said.flatMap((e) => e[what]))];
    names[name] = { offers: all('offers'), moved: all('moved'), ...(said.some((e) => e.where) ? { where: true } : {}) };
  }
  return { names };
}

// Where a name stands: an old script still offers it, it has moved, or no script ever offered it (the page builder writes it, or a check).
export const stateOf = (entry) => (entry.offers.length ? 'old' : entry.moved.length ? 'moved' : 'never');
// The old scripts that ask for a name by that name. A script that walks over the whole shared name asks for every name at its first level.
export const byName = (list, name) => {
  const entry = list.names[name];
  const walks = depth(name) === 1 ? list.walks.filter((f) => !entry.offers.includes(f)) : [];
  return [...new Set([...entry.asks, ...walks])].sort();
};
// The names a name hangs under, that are on the list: for "shell.lang.now", "shell.lang" and "shell".
const homesOf = (list, name) => name.split('.').map((_, i, steps) => steps.slice(0, i).join('.')).filter((n) => n && list.names[n]);
// The old scripts a name is still hung for: who asks for it by name, and who asks for a name it hangs under. The reader does not see
// every way through a home (a second name of a second name, a walk over what hangs there), so what hangs under a name stays as long as its home is asked for.
export const askersOf = (list, name) => [...new Set([name, ...homesOf(list, name)].flatMap((n) => byName(list, n)))].sort();

export function countOf(list) {
  const names = Object.keys(list.names);
  const asked = names.filter((n) => askersOf(list, n).length);
  return {
    names: names.length,
    asked: asked.length,
    byName: names.filter((n) => byName(list, n).length).length,
    old: names.filter((n) => stateOf(list.names[n]) === 'old').length,
    moved: names.filter((n) => stateOf(list.names[n]) === 'moved').length,
    carried: asked.filter((n) => stateOf(list.names[n]) === 'moved').length,
    never: names.filter((n) => stateOf(list.names[n]) === 'never').length,
  };
}

// The list as it is kept: one line a name, so that a change of one name is one line.
export function listText(list) {
  const c = countOf(list);
  const rows = Object.entries(list.names).map(([name, e]) => `    ${JSON.stringify(name)}: ${JSON.stringify(e)}`);
  return `{
  "what": "The names the old Studio's scripts hang on the shared name ${SHARED}. Made by node tools/bridge.mjs --write, never by hand.",
  "count": ${JSON.stringify({ names: c.names, asked: c.asked, byName: c.byName })},
  "walks": ${JSON.stringify(list.walks)},
  "unread": ${JSON.stringify(list.unread)},
  "names": {
${rows.join(',\n')}
  }
}
`;
}

const few = (files) => (files.length > 3 ? `${files.slice(0, 3).map((f) => `\`${f}\``).join(', ')} and ${files.length - 3} more` : files.map((f) => `\`${f}\``).join(', '));

// The same list as a page for a person: the count at the top, then one row a name.
export function pageText(list) {
  const c = countOf(list);
  const row = (name) => {
    const e = list.names[name];
    const asks = byName(list, name);
    const through = askersOf(list, name);
    const where = { old: few(e.offers), moved: `moved, was ${few(e.moved)}`, never: 'no script: the page builder or a check writes it' }[stateOf(e)];
    const who = asks.length ? `${asks.length}: ${few(asks)}`
      : through.length ? `through its home: ${through.length}`
        : stateOf(e) === 'moved' ? '**nobody any more: the bridge no longer carries it**' : 'no other script';
    return `| \`${name}\`${e.where ? ' (only where its home stands)' : ''} | ${where} | ${who} |`;
  };
  return `# What goes through the bridge

Every name the old Studio's scripts hang on their one shared name (\`${SHARED}\`), with the script that offers it and the scripts that ask for it.
Made by \`node tools/bridge.mjs --write\` from \`${OLD}/\`, never by hand. The whole of it, every file named: \`${LIST}\`.

## The count

- **${c.names} names** hang on the shared name.
- **${c.asked} are still asked for** by an old script: ${c.byName} by their own name, ${c.asked - c.byName} because the name they hang under is. This is what shrinks as the parts move.
- ${c.old} are still offered by an old script, ${c.moved} have moved. Of those that moved, **${c.carried} go through the bridge today**.
- ${c.never} are offered by no script: the old page builder or a check writes them.

## How to read it

- A name is a path under the shared name: \`exact\` is \`${SHARED}.exact\`, and \`shell.lang\` is \`${SHARED}.shell.lang\`, hung by another script than \`shell\` itself.
- What is asked counts for the longest name that is offered: \`${SHARED}.exact.add(1, 2)\` asks for \`exact\`.
- A script that hands a name on whole (to a function, or \`${SHARED}.kpiHost[which]\`) asks for everything that hangs under it too.
- A name under another stays as long as the name it hangs under is asked for: the reader does not see every way through it. "Through its home" says so.
- "Only where its home stands": the old script hangs it only if the name it hangs under is there (\`if (${SHARED}.history) ${SHARED}.history.moved = …\`). The bridge hangs it the same way.
- A script does not ask itself. Only \`${OLD}/\` is read: the old checks and the old page builder are not.
${list.walks.length ? `- ${few(list.walks)} ${list.walks.length > 1 ? 'walk' : 'walks'} over the whole shared name, so ${list.walks.length > 1 ? 'they ask' : 'it asks'} for every name at the first level. It is counted in.\n` : ''}${list.unread.length ? `- Not followed by the reader:\n${list.unread.map((u) => `  - ${u}`).join('\n')}\n` : ''}
## The names

| Name | Offered by | Asked by |
|---|---|---|
${Object.keys(list.names).map(row).join('\n')}
`;
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (e.isDirectory()) walk(path.join(dir, e.name), out); else out.push(path.join(dir, e.name));
  }
  return out;
}

// The carried files: [{ file, stands, names, problem }]. `stands` is the old script it stands for, `names` the keys of
// `export const names = { ... }`, read from the text, so nothing of a moved part is run to know what it offers.
export function carriedOf(root) {
  const dir = path.join(root, CARRIED);
  return walk(dir).filter((f) => f.endsWith('.ts')).map((abs) => {
    const rel = path.relative(dir, abs).split(path.sep).join('/');
    const out = { file: `${CARRIED}/${rel}`, stands: rel.replace(/\.ts$/, '.js'), names: [], problem: null };
    const w = words(read(abs), rel);
    const at = w.findIndex((t, i) => t.v === 'export' && w[i + 1]?.v === 'const' && w[i + 2]?.v === 'names' && w[i + 3]?.v === '=' && w[i + 4]?.v === '{');
    if (at < 0) { out.problem = `${out.file}: it must say \`export const names = { ... }\`, each key a name the old script offered.`; return out; }
    let d = 0;
    for (let i = at + 4; i < w.length; i += 1) {
      const [t, before, next] = [w[i], w[i - 1], w[i + 1]];
      const sign = (x, v) => x?.k === 'sign' && x.v === v;
      if (sign(t, '{') || sign(t, '(') || sign(t, '[')) d += 1;
      else if (sign(t, '}') || sign(t, ')') || sign(t, ']')) { d -= 1; if (d === 0) break; }
      else if (d === 1 && (sign(before, '{') || sign(before, ','))) {
        if ((t.k === 'id' || t.k === 'text') && (sign(next, ':') || (t.k === 'id' && (sign(next, ',') || sign(next, '}'))))) out.names.push(t.v);
        else { out.problem = `${out.file}: every name is written out in \`names\`, as \`name: what\` or \`"shell.lang": what\`. Not followed: ${t.v}`; return out; }
      }
    }
    return out;
  });
}

// Why the bridge may not be built as it stands. One sentence each, with the name and who asks.
export function carryProblems(list, carried) {
  const problems = carried.filter((c) => c.problem).map((c) => c.problem);
  const by = new Map();
  for (const c of carried) {
    for (const name of c.names) {
      const entry = list.names[name];
      if (by.has(name)) problems.push(`${c.file}: "${name}" is already carried by ${by.get(name)}. A name has one home.`);
      by.set(name, c.file);
      if (!entry) problems.push(`${c.file}: "${name}" is not on the list of what existed (${LIST}). The bridge only carries what existed: nothing new is written against it.`);
      else if (stateOf(entry) === 'old') problems.push(`${c.file}: "${name}" is still offered by an old script (${entry.offers.join(', ')}). Take it off the old file first.`);
      else if (stateOf(entry) === 'never') problems.push(`${c.file}: "${name}" is carried, and the list (${LIST}) does not know that it has moved. The list lost it, as one side's does where two moves met: lay the other side's beside it, \`node tools/bridge.mjs --write --with <the other side's names.json>\`.`);
    }
  }
  for (const [name, entry] of Object.entries(list.names)) {
    const asks = askersOf(list, name);
    if (stateOf(entry) === 'moved' && asks.length && !by.has(name)) {
      const own = byName(list, name);
      const who = own.length ? `is still asked for by ${own.join(', ')}` : `hangs under a name that is still asked for (by ${few(asks).replaceAll('`', '')})`;
      problems.push(`"${name}" ${who}, and no moved part offers it. It was offered by ${entry.moved.join(', ')}: its carried file in ${CARRIED}/ has to name it.`);
    }
  }
  return problems;
}

// The carried names of one file that no old script asks for any more: on the list, and no longer hung.
export const droppedOf = (list, c) => c.names.filter((n) => list.names[n] && !askersOf(list, n).length);

// A made script is strict, as the old scripts are: what may not be written stops it with an error, and is never passed over without a word. It says so inside
// its own function, so nothing beside it becomes strict: one script of the page holds several files. (The builder's own switch says it outside.)
const OPENS = '(function() {\n';
function strictly(text, file) {
  if (!text.startsWith(OPENS)) throw new Error(`${file}: the builder no longer begins a script with a function of its own (${JSON.stringify(text.slice(0, 40))}), so it cannot be made strict there.`);
  return `${OPENS}  "use strict";\n${text.slice(OPENS.length)}`;
}

// Every made script: its place under the old scripts → its text. Nothing is written. It is written in the older words, for the old page builder to shorten
// (tools/bridge-older.mjs); `tell` is told of one that stays long, and why.
export async function buildBridge(root, list, carried, tell = () => {}) {
  const made = new Map();
  for (const c of carried) {
    const dropped = droppedOf(list, c);
    const say = { from: c.file, carried: c.names.filter((n) => !dropped.includes(n)), dropped, where: c.names.filter((n) => list.names[n]?.where) };
    // The shared name is found the way the old scripts find it, and named as plainly: a downloaded file renames it in the scripts' text.
    const entry = `import { carry } from './index.ts';
import { names } from './carried/${c.stands.replace(/\.js$/, '.ts')}';
carry(typeof window !== "undefined" ? (window.${SHARED} = window.${SHARED} || {}) : (globalThis.${SHARED} = globalThis.${SHARED} || {}), names, ${JSON.stringify(say)});
`;
    const { outputFiles, warnings } = await build({
      absWorkingDir: root,
      stdin: { contents: entry, resolveDir: path.join(root, 'apps/bridge/src'), sourcefile: 'the-bridge.ts', loader: 'ts' },
      bundle: true,
      format: 'iife',
      platform: 'browser',
      target: 'es2023',
      supported: OLDER,
      write: false,
      logLevel: 'silent',
    });
    // What the build only warns of is refused here: a name brought in that the moved part does not offer would be hung as nothing.
    if (warnings.length) throw new Error(warnings.map((x) => `${c.file}: ${x.text}`).join('\n'));
    const { text, why } = plain(`${MADE} ${c.file}: not written by hand. It hangs what the moved part offers on the old shared name.\n${strictly(outputFiles[0].text, c.file)}`);
    if (why) tell(`${OLD}/${c.stands} stays long in the page: ${why}. It belongs on the short list in apps/bridge/test/shortened.test.ts, with its reason.`);
    made.set(c.stands, text);
  }
  return made;
}

// The made scripts that stand among the old ones today.
const standing = (root) => walk(path.join(root, OLD)).filter((f) => f.endsWith('.js') && read(f).startsWith(MADE))
  .map((f) => path.relative(path.join(root, OLD), f).split(path.sep).join('/'));

export function writeBridge(root, made) {
  for (const gone of standing(root)) if (!made.has(gone)) fs.rmSync(path.join(root, OLD, gone));
  for (const [name, text] of made) {
    const file = path.join(root, OLD, name);
    if (fs.existsSync(file) && !read(file).startsWith(MADE)) throw new Error(`${OLD}/${name} is still an old script. It moves away before its carried file is built.`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }
}

// The list as it is kept. The made scripts are no old scripts: they are left out of the reading.
export function keptList(root) {
  const file = path.join(root, LIST);
  return fs.existsSync(file) ? JSON.parse(read(file)) : { walks: [], unread: [], names: {} };
}
export const freshList = (root, before = keptList(root)) => listOf(path.join(root, OLD), before);

// Everything --check holds: the list and its page are what the copy gives today, the carrying is allowed, each made script goes into every downloaded
// file that asks for it, and the made scripts are up to date.
export async function bridgeProblems(root) {
  const problems = [];
  const anew = `Made anew by: node tools/bridge.mjs --write`;
  const list = freshList(root);
  const has = (file) => (fs.existsSync(path.join(root, file)) ? read(path.join(root, file)) : null);
  if (has(LIST) !== listText(list)) problems.push(`${LIST} is behind the old scripts in ${OLD}/: a name, who offers it or who asks for it has changed. ${anew}`);
  if (has(PAGE) !== pageText(list)) problems.push(`${PAGE} is behind the list. ${anew}`);
  const carried = carriedOf(root);
  problems.push(...carryProblems(list, carried), ...heldIn(root, list, carried));
  if (problems.length) return problems;
  const made = await buildBridge(root, list, carried);
  for (const [name, text] of made) if (has(`${OLD}/${name}`) !== text) problems.push(`${OLD}/${name} is not what ${CARRIED}/ builds today. ${anew}`);
  for (const gone of standing(root)) if (!made.has(gone)) problems.push(`${OLD}/${gone} was made by the bridge, and nothing carries it any more. ${anew}`);
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  try {
    if (process.argv.includes('--check')) {
      const problems = await bridgeProblems(root);
      if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
      const c = countOf(keptList(root));
      console.log(`The bridge: ${c.names} names on the list, ${c.asked} still asked for, ${c.carried} carried. The list is what the old scripts say today.`);
    } else {
      const write = process.argv.includes('--write');
      const beside = process.argv.indexOf('--with');
      if (beside >= 0 && !(write && process.argv[beside + 1])) throw new Error('--with goes with --write, and names the other side\'s list.');
      const before = beside < 0 ? keptList(root) : together(keptList(root), JSON.parse(read(process.argv[beside + 1])));
      const list = write ? freshList(root, before) : before;
      const carried = carriedOf(root);
      const problems = carryProblems(list, carried);
      if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
      if (write) {
        fs.writeFileSync(path.join(root, LIST), listText(list));
        fs.writeFileSync(path.join(root, PAGE), pageText(list));
      }
      const made = await buildBridge(root, list, carried, console.log);
      writeBridge(root, made);
      for (const c of carried) for (const n of droppedOf(list, c)) console.log(`"${n}" is asked for by no old script any more: the bridge no longer carries it. It can go from ${c.file}.`);
      const c = countOf(list);
      console.log(`The bridge: ${c.names} names on the list, ${c.asked} still asked for, ${c.carried} carried by ${made.size} made script${made.size === 1 ? '' : 's'}.${write ? ` Written: ${LIST}, ${PAGE}.` : ''}`);
    }
  } catch (e) { console.error(e.errors?.map((x) => x.text).join('\n') ?? e.message); process.exit(1); }
}
