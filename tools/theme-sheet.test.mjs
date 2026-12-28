// The House theme on a page: every value by its name, in both faces, and the page of the project wears it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildPages, writePages } from './build-page.mjs';
import { PLACE } from './theme.mjs';
import { themeSheet } from './theme-sheet.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const theme = JSON.parse(fs.readFileSync(path.join(root, PLACE, 'tokens.json'), 'utf8'));

// A small theme of its own.
const small = (tokens) => ({
  color: { tokens },
  type: { fonts: [{ family: 'A', file: 'fonts/a.woff2', weight: '400', style: 'normal' }], families: { title: '"A", serif' }, groups: [{ styles: [{ name: 'size-title', fontSize: '30px' }, { name: 'press', fontSize: '14px' }] }] },
});

test('a value of two faces, a value of one, a value that names another, a font and a text size', () => {
  const sheet = themeSheet(small([{ name: 'ink', value: { dark: 'white', light: '{plate}' } }, { name: 'plate', value: 'snow' }]));
  assert.equal(sheet, [
    '@font-face { font-family: "A"; src: url("fonts/a.woff2") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }',
    ':root {', '  color-scheme: dark;', '  --ink: white;', '  --plate: snow;', '  --font-title: "A", serif;', '  --size-title: 30px;', '}',
    ':root[data-theme="light"] {', '  color-scheme: light;', '  --ink: var(--plate);', '}', '',
  ].join('\n'));
});

test('a theme that does not hold together is refused', () => {
  assert.throws(() => themeSheet(small([{ name: 'ink', value: '{gone}' }])), /"ink" names "gone"/);
  assert.throws(() => themeSheet(small([{ name: 'ink', value: { dark: 'white' } }])), /"ink" no value for the light face/);
  assert.throws(() => themeSheet(small([{ name: 'ink', value: 'a' }, { name: 'ink', value: 'b' }])), /"ink" twice/);
});

test("the page names only values the theme holds, and carries the theme's fonts with their licences", async () => {
  const pages = await buildPages(root);
  const held = new Set([...pages.get('main/theme.css').toString().matchAll(/^ {2}(--[\w-]+):/gm)].map((m) => m[1]));
  const asked = [...pages.get('main/page.css').toString().matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
  assert.ok(asked.length);
  assert.deepEqual(asked.filter((n) => !held.has(n)), []);
  for (const f of fs.readdirSync(path.join(root, PLACE, 'fonts'))) {
    assert.ok(pages.get(`main/fonts/${f}`)?.equals(fs.readFileSync(path.join(root, PLACE, 'fonts', f))), `fonts/${f} is not beside the page as the theme has it`);
  }
});

// The browser and its Playwright are on the machine a session runs on, and are not installed by the project.
let playwright = null;
try { playwright = createRequire(import.meta.url)('playwright'); } catch { /* not on this machine */ }

test("the page wears the theme's colours, fonts and sizes, in dark, in light and on a phone", { skip: playwright ? false : 'NOT CHECKED HERE: this machine has no Playwright' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'the-look-'));
  const canvas = theme.color.tokens.find((t) => t.name === 'canvas').value;
  const size = (name) => theme.type.groups.flatMap((g) => g.styles).find((s) => s.name === name).fontSize;
  const browser = await playwright.chromium.launch();
  try {
    writePages(dir, await buildPages(root));
    for (const [face, phone] of [['dark', false], ['light', false], ['dark', true]]) {
      const page = await browser.newPage({ colorScheme: face, hasTouch: phone, isMobile: phone, viewport: { width: phone ? 390 : 900, height: 600 } });
      await page.goto(pathToFileURL(path.join(dir, 'dist/main/index.html')).href);
      const seen = await page.evaluate(async () => {
        await document.fonts.ready;
        const title = getComputedStyle(document.querySelector('h1'));
        return {
          canvas: getComputedStyle(document.body).backgroundColor, size: title.fontSize, family: title.fontFamily,
          loaded: [...document.fonts].some((f) => f.status === 'loaded'), wide: document.documentElement.scrollWidth > innerWidth,
        };
      });
      assert.deepEqual(seen, {
        canvas: canvas[face], size: size(phone ? 'size-title-small' : 'size-title'), family: theme.type.families.title, loaded: true, wide: false,
      });
      if (!phone) {   // the setting of the computer is followed while the page is open
        const other = face === 'dark' ? 'light' : 'dark';
        await page.emulateMedia({ colorScheme: other });
        await page.waitForFunction((want) => getComputedStyle(document.body).backgroundColor === want, canvas[other], { timeout: 5000 });
      }
    }
  } finally { await browser.close(); fs.rmSync(dir, { recursive: true, force: true }); }
});
