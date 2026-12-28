// The build of the page: the same bytes on every computer, and a page that works in a browser.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildPages, marksOf, MARKS, samenessProblems, writePages } from './build-page.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

// A small project of its own, with one part and one page, so that these checks do not hang on what the Studio shows today.
const PART = 'packages/words/src/index.ts';
const PAGE = 'apps/shop/src/page.ts';
const HTML = 'apps/shop/src/page.html';
async function project() {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'a-page-')));
  made.push(dir);
  const files = {
    'package.json': '{ "private": true, "type": "module" }\n',
    'tsconfig.json': '{ "compilerOptions": { "target": "es2023", "strict": true } }\n',
    'packages/words/package.json': '{ "name": "@madav-studio/words", "type": "module", "exports": { ".": "./src/index.ts" } }\n',
    [PART]: "export const word = (n: number): string => `open ${n}`;\n",
    'apps/shop/package.json': '{ "name": "@madav-studio/shop", "type": "module" }\n',
    [PAGE]: "import { word } from '@madav-studio/words';\n\ndocument.title = word(1);\n",
    [HTML]: '<!doctype html>\n<script defer src="page.js"></script>\n',
    'apps/server/src/index.ts': "console.log('this one has no page');\n",
  };
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  }
  fs.mkdirSync(path.join(dir, 'node_modules/@madav-studio'), { recursive: true });
  fs.symlinkSync('../../packages/words', path.join(dir, 'node_modules/@madav-studio/words'));
  fs.mkdirSync(path.join(dir, path.dirname(MARKS)), { recursive: true });
  fs.writeFileSync(path.join(dir, MARKS), marksOf(await buildPages(dir)));
  return dir;
}
const change = (dir, file, how) => fs.writeFileSync(path.join(dir, file), how(fs.readFileSync(path.join(dir, file), 'utf8')));

test('the tool from outside is held at one exact version, and that one is what runs', () => {
  const wanted = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).devDependencies.esbuild;
  assert.match(wanted, /^\d+\.\d+\.\d+$/);
  assert.equal(createRequire(import.meta.url)('esbuild').version, wanted);
});

test('the page of this project is the same in two folders, and has the marks written down', async () => {
  assert.deepEqual(await samenessProblems(root), []);
});

test('a part is put into the page by its name, and an app without a page has none', async () => {
  const pages = await buildPages(await project());
  assert.deepEqual([...pages.keys()].sort(), ['shop/index.html', 'shop/page.js']);
  assert.match(pages.get('shop/page.js').toString(), /open \$\{n\}/);
});

test('the page holds no path of the computer', async () => {
  const dir = await project();
  for (const [file, bytes] of await buildPages(dir)) {
    for (const word of [dir, path.basename(dir), os.homedir()]) assert.ok(!bytes.toString().includes(word), `${file} names ${word}`);
  }
});

test('the ends of the lines on a computer do not change the page', async () => {
  const dir = await project();
  for (const file of [HTML, PAGE, PART, MARKS]) change(dir, file, (t) => t.replace(/\n/g, '\r\n'));
  assert.deepEqual(await samenessProblems(dir), []);
});

test('a page that differs from the marks written down is refused, and the file is named', async () => {
  const dir = await project();
  change(dir, PART, (t) => t.replace('open', 'shut'));
  const said = await samenessProblems(dir);
  assert.equal(said.length, 1);
  assert.match(said[0], /^shop\/page\.js: not what the marks/);
});

test('a page that nobody has written down, and one that is gone, are refused too', async () => {
  const dir = await project();
  change(dir, MARKS, (t) => t.replace(/^.*shop\/page\.js\n/m, `${'0'.repeat(64)}  gone/page.js\n`));
  const said = await samenessProblems(dir);
  assert.equal(said.length, 2);
  assert.match(said.join('\n'), /shop\/page\.js: .*written down: nothing/);
  assert.match(said.join('\n'), /gone\/page\.js: .*built: nothing/);
});

test('a build that depends on its folder is refused', async () => {
  const byFolder = async (dir) => new Map([['shop/page.js', Buffer.from(dir)]]);
  assert.match((await samenessProblems(await project(), byFolder)).join('\n'), /shop\/page\.js: two folders/);
});

test('what the build makes and the page does not load is refused', async () => {
  const dir = await project();
  fs.writeFileSync(path.join(dir, 'apps/shop/src/look.css'), 'h1 { margin: 0 }\n');
  change(dir, PAGE, (t) => `import './look.css';\n${t}`);
  await assert.rejects(buildPages(dir), /does not load page\.css/);
  change(dir, HTML, (t) => `${t}<link rel="stylesheet" href="page.css">\n`);
  assert.ok((await buildPages(dir)).has('shop/page.css'));
});

test('what is written is the page alone: nothing of an older one stays', async () => {
  const dir = await project();
  fs.mkdirSync(path.join(dir, 'dist/old'), { recursive: true });
  writePages(dir, await buildPages(dir));
  assert.deepEqual(fs.readdirSync(path.join(dir, 'dist')), ['shop']);
  assert.deepEqual(fs.readdirSync(path.join(dir, 'dist/shop')).sort(), ['index.html', 'page.js']);
});

// The browser and its Playwright are on the machine a session runs on, and are not installed by the project.
let playwright = null;
try { playwright = createRequire(import.meta.url)('playwright'); } catch { /* not on this machine */ }

test('the page works in a browser: it says what the example says, with no error', { skip: playwright ? false : 'NOT CHECKED HERE: this machine has no Playwright' }, async () => {
  const example = spawnSync(process.execPath, [path.join(root, 'apps/main/src/index.ts')], { encoding: 'utf8' }).stdout.trim();
  assert.ok(example);
  const dir = await project();
  writePages(dir, await buildPages(root));
  const browser = await playwright.chromium.launch();
  try {
    const page = await browser.newPage();
    const wrong = [];
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) wrong.push(m.text()); });
    page.on('pageerror', (e) => wrong.push(e.message));
    page.on('requestfailed', (r) => wrong.push(`not loaded: ${r.url()}`));
    await page.goto(pathToFileURL(path.join(dir, 'dist/main/index.html')).href);
    assert.equal((await page.innerText('body')).trim(), example);
    assert.deepEqual(wrong, []);
  } finally { await browser.close(); }
});
