#!/usr/bin/env node
// The page builder. It turns what runs in apps/, with the parts it uses by their names, into a page for a browser.
// An app has a page when it holds src/page.html: that file and src/page.ts become dist/<app>/index.html and page.js.
// Its own style sheet is src/page.css, where it has one. A page that loads "theme.css" gets the House theme beside it (theme-sheet.mjs).
//   npm run build                            makes the page in dist/, which is not committed
//   node tools/build-page.mjs --check        two folders give the same page, and it has the marks written down
//   node tools/build-page.mjs --write-marks  writes the marks down anew, after the page was changed on purpose
// It does not check types: that is npm run types.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { PLACE } from './theme.mjs';
import { themeFiles } from './theme-sheet.mjs';

// One line a built file, its SHA-256 and its name: `sha256sum -c ../tools/page-marks.txt` in dist/ reads it too.
export const MARKS = 'tools/page-marks.txt';
const OUT = 'dist';

// Every file of every page: its name in dist/ → its bytes. Nothing is written.
export async function buildPages(folder) {
  const root = fs.realpathSync(folder);
  const pages = new Map();
  for (const app of fs.readdirSync(path.join(root, 'apps')).sort()) {
    const src = path.join(root, 'apps', app, 'src');
    if (!fs.existsSync(path.join(src, 'page.html'))) continue;
    const html = fs.readFileSync(path.join(src, 'page.html'), 'utf8').replace(/\r\n/g, '\n');
    const { outputFiles } = await build({
      absWorkingDir: root,             // the names of files inside the page are counted from here, never from the computer
      entryPoints: ['page.ts', 'page.css'].map((f) => path.join(src, f)).filter((f) => fs.existsSync(f)),
      outdir: path.join(root, OUT, app),
      bundle: true,
      format: 'iife',                  // one plain script, so that the page also opens from a folder, without a server
      platform: 'browser',
      target: 'es2023',                // the same as in tsconfig.json
      write: false,
      logLevel: 'silent',              // what is wrong is thrown, and said once
    });
    for (const file of outputFiles) {
      const name = path.relative(path.join(root, OUT, app), file.path).split(path.sep).join('/');
      if (!html.includes(`"${name}"`)) throw new Error(`apps/${app}/src/page.html does not load ${name}, which the build makes.`);
      pages.set(`${app}/${name}`, Buffer.from(file.contents));
    }
    if (html.includes('"theme.css"')) for (const [name, bytes] of themeFiles(root)) pages.set(`${app}/${name}`, bytes);
    pages.set(`${app}/index.html`, Buffer.from(html));
  }
  return pages;
}

export function writePages(root, pages) {
  fs.rmSync(path.join(root, OUT), { recursive: true, force: true });
  for (const [name, bytes] of pages) {
    const file = path.join(root, OUT, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
  }
}

export const marksOf = (pages) => [...pages.keys()].sort()
  .map((name) => `${createHash('sha256').update(pages.get(name)).digest('hex')}  ${name}\n`).join('');

// What the page is built from, once more in a folder of its own. The caller removes it.
function copyOf(root) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'the-same-page-')));
  // The parts are linked under node_modules by their names. The links are taken as they are, so they lead to the copy's parts.
  for (const what of ['package.json', 'tsconfig.json', 'apps', 'packages', 'node_modules/@madav-studio', MARKS, PLACE]) {
    if (what === PLACE && !fs.existsSync(path.join(root, what))) continue;   // a project without a screen has no theme
    fs.cpSync(path.join(root, what), path.join(dir, what), { recursive: true, verbatimSymlinks: true });
  }
  return dir;
}

export async function samenessProblems(root, how = buildPages) {
  const problems = [];
  const here = await how(root);
  const dir = copyOf(root);
  try {
    const there = await how(dir);
    for (const name of new Set([...here.keys(), ...there.keys()])) {
      if (!here.get(name)?.equals(there.get(name) ?? Buffer.alloc(0))) problems.push(`${name}: two folders give two different files. The page has to be the same on every computer.`);
    }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }

  const read = (text) => new Map(text.split(/\r?\n/).filter(Boolean).map((l) => l.split('  ').reverse()));
  const [is, wanted] = [read(marksOf(here)), read(fs.readFileSync(path.join(root, MARKS), 'utf8'))];
  for (const name of new Set([...is.keys(), ...wanted.keys()])) {
    if (is.get(name) !== wanted.get(name)) {
      problems.push(`${name}: not what the marks in ${MARKS} say (written down: ${wanted.get(name) ?? 'nothing'}, built: ${is.get(name) ?? 'nothing'}). Changed on purpose? node tools/build-page.mjs --write-marks`);
    }
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  if (process.argv.includes('--check')) {
    const problems = await samenessProblems(root);
    if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
    console.log('The page is the same in two folders, and has the marks written down.');
  } else {
    const pages = await buildPages(root);
    if (process.argv.includes('--write-marks')) {
      fs.writeFileSync(path.join(root, MARKS), marksOf(pages));
      console.log(`${pages.size} marks written to ${MARKS}.`);
    } else {
      writePages(root, pages);
      for (const [name, bytes] of pages) console.log(`${OUT}/${name}  ${bytes.length} bytes`);
    }
  }
}
