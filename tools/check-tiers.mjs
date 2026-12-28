#!/usr/bin/env node
// The guard of the tiers. A part uses only what is below it, and a process never uses another process.
// It reads what each part uses, in its code and in its package.json. Run it with: node tools/check-tiers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The table "The parts, by tier" of docs/reference/the-project-it-moves-into.md, one line a tier: what it may use,
// a whole tier or one part by its name, and how that is said. What is not named here is refused.
export const TIERS = {
  ground: { may: ['ground'], says: 'The ground uses other parts of the ground only.' },
  layout: { may: ['ground'], says: 'A layout uses the ground only.' },
  object: { may: ['ground', 'object-typography', 'object-appearance'], says: 'A thing uses the ground, and Typography and Appearance.' },
  tool: { may: ['ground', 'layout', 'object'], says: 'A tool uses the ground, layouts and things.' },
  process: { may: ['ground', 'layout', 'object', 'tool'], says: 'A process uses the ground, layouts, things and tools, and never another process.' },
};
// What stands in apps/ is what runs. It may use every package, and no package may use it.
const RUNS = 'What runs uses packages, by their names.';

const SCOPE = '@madav-studio';
const HOLDERS = ['packages', 'apps'];
const CODE = /\.([cm]?[jt]sx?|css|scss|less|html|vue|svelte)$/;
const read = (f) => fs.readFileSync(f, 'utf8');

function folders(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules').map((e) => e.name).sort();
}
function walk(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.join(dir, e.name)).sort();
  return [...files, ...folders(dir).flatMap((name) => walk(path.join(dir, name)))];
}

// packages/tool-panel → tool. What runs has no tier word, and neither has a part that has not moved.
const tierOf = (part) => {
  const word = /^packages\/([a-z]+)-/.exec(part)?.[1];
  return word && Object.hasOwn(TIERS, word) ? word : null;
};
const partsOf = (root) => HOLDERS.flatMap((h) => folders(path.join(root, h)).map((name) => `${h}/${name}`));

// The parts whose name begins with no tier's word: they have not moved, and are not judged.
export const notJudged = (root) => partsOf(root).filter((p) => p.startsWith('packages/') && !tierOf(p));

// The lines of a file without the comments that begin a line. Only what is surely a comment is left out:
// a comment that brings something in (a type, a reference) is kept, and in doubt a line counts as code.
function codeLines(text) {
  let open = false;
  return text.split('\n').map((line) => {
    let rest = line.trim();
    let kept = '';
    if (open && !rest.startsWith('*')) open = false;
    while (open || rest.startsWith('/*')) {
      const end = rest.indexOf('*/', open ? 0 : 2);
      const comment = end < 0 ? rest : rest.slice(0, end);
      if (/\bimport\s*\(|@import\b/.test(comment)) kept += `${comment} `;
      open = end < 0;
      rest = open ? '' : rest.slice(end + 2).trim();
      if (open) break;
    }
    if (rest.startsWith('//') && !/^\/\/\/\s*<reference\b/.test(rest)) rest = '';
    return kept + rest;
  });
}

// What a text names: every quoted text (and a url() of a style), looked at from its first character.
const quoted = (line) => [...line.matchAll(/(?<=['"`]|\burl\(\s*)[^'"`]+/g)].map((m) => m[0]);

// Every string of a package.json, but for what is only read by people.
function strings(value) {
  if (typeof value === 'string') return [value];
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([k, v]) => [...(Array.isArray(value) ? [] : [k]), ...strings(v)]);
}

export function tierProblems(root) {
  const parts = partsOf(root);
  const problems = [];
  const packages = new Map();   // part → its package.json
  const byName = new Map();     // the name a part is used by → the part
  for (const part of parts) {
    const file = path.join(root, part, 'package.json');
    if (!fs.existsSync(file)) continue;   // the shape check says that it is missing
    try {
      const json = JSON.parse(read(file));
      packages.set(part, json);
      if (typeof json.name === 'string') byName.set(json.name, part);
    } catch { problems.push(`${part}: its package.json cannot be read, so nobody can tell what it uses.`); }
  }

  // What one text points at: { to, path } for a part, { unread } for a name put together as it runs, or null.
  function target(text, dir) {
    // Every part is linked into node_modules under its name, so what stands behind that folder is a name again.
    const linked = /(?:^|\/)node_modules\/(?!.*\/node_modules\/)(.+)$/.exec(path.posix.normalize(text));
    if (linked) {
      const t = target(linked[1], dir);
      return t?.to ? { ...t, path: true } : t;
    }
    if (text.startsWith('~')) return target(text.slice(1), dir);   // a style's way to write a name
    if (/^\.{1,2}(\/|$)/.test(text)) {
      const [holder, name] = path.posix.join(dir, text.replace(/[?#].*$/, '')).split('/');
      if (!HOLDERS.includes(holder) || !name) return null;
      if (name.startsWith('${')) return { unread: true };
      const to = `${holder}/${name}`;
      return tierOf(to) || fs.existsSync(path.join(root, to)) ? { to, path: true } : null;
    }
    for (const [name, to] of byName) if (text === name || text.startsWith(`${name}/`)) return { to };
    if (text !== SCOPE && !text.startsWith(`${SCOPE}/`)) return null;
    const name = text.slice(SCOPE.length + 1).split(/[/?#\s]/)[0];
    if (!name || name.startsWith('${')) return { unread: true };
    return { to: tierOf(`packages/${name}`) ? `packages/${name}` : `${SCOPE}/${name}` };   // not there yet: known by its name
  }

  for (const part of parts) {
    const tier = tierOf(part);
    const runs = part.startsWith('apps/');
    if (!tier && !runs) continue;
    const found = new Map();   // what is wrong → where
    const look = (text, dir, where) => {
      const t = target(text, dir);
      if (!t || t.to === part) return;
      const fine = !t.unread && (runs ? t.to.startsWith('packages/') && !t.path : TIERS[tier].may.some((m) => m === tierOf(t.to) || `packages/${m}` === t.to));
      if (fine) return;
      const what = t.unread ? 'uses a part whose name is put together as it runs' : `uses ${t.to}${runs && t.path ? ' by a path' : ''}`;
      found.set(what, [...(found.get(what) ?? []), where]);
    };

    const { name, description, keywords, ...json } = packages.get(part) ?? {};
    for (const s of strings(json)) {
      for (const m of s.matchAll(/@[\w.-]+\/[^\s'"@]*|(?<![^\s:='"])\.{1,2}\/[^\s'"]*/g)) look(m[0], part, 'package.json');
      if (byName.has(s) && !s.startsWith('@')) look(s, part, 'package.json');
    }
    for (const f of walk(path.join(root, part)).filter((p) => CODE.test(p))) {
      const file = path.relative(root, f).split(path.sep).join('/');
      codeLines(read(f)).forEach((line, i) => {
        for (const text of quoted(line)) look(text, path.posix.dirname(file), `${file.slice(part.length + 1)}, line ${i + 1}`);
      });
    }

    for (const [what, where] of found) {
      const more = where.length - 1;
      const rule = runs ? RUNS : TIERS[tier].says;
      const hint = what.includes('put together') ? 'Nobody can tell which: write its name out. ' : '';
      problems.push(`${part}: ${what} (${where[0]}${more ? `, and ${more} more place${more > 1 ? 's' : ''}` : ''}). ${hint}${rule}`);
    }
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const waiting = notJudged(root);
  if (waiting.length) console.log(`Not judged, because no tier's word begins the name: ${waiting.join(', ')}.`);
  const problems = tierProblems(root);
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log('The guard of the tiers passes.');
}
