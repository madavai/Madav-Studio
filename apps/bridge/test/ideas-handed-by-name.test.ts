// The rules of the ideas are handed to what is kept of them by name, once, while the page loads (`ideabox.js`): a slide asks them at every nudge, and a question would be a call more each time.
// That is right only while one script alone hangs them, and stands before the one that hands them on. And what the app alone keeps stands before the seven scripts that ask for it, in no downloaded file.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const read = (file: string): string => fs.readFileSync(new URL(`../../../${file}`, import.meta.url), 'utf8');
const { names } = JSON.parse(read('apps/bridge/src/names.json')) as { names: Record<string, { offers: string[]; moved: string[]; asks: string[] }> };
const LIST = JSON.parse(read('old-studio/engine/scripts.json')) as { page: { script: string; files: { file: string; never?: number; parts?: { file: string }[] }[] }[] };
const files = LIST.page.flatMap((s) => s.files).flatMap((f) => f.parts ?? [f]), at = (file: string): number => files.findIndex((f) => f.file === file);

test('the rules of the ideas are hung by ideas.js alone, before ideabox.js, and none is hung by itself afterwards', () => {
  assert.deepEqual([...names.ideas!.offers, ...names.ideas!.moved], ['ideas.js']); assert.ok(at('ideas.js') >= 0 && at('ideas.js') < at('ideabox.js'));
  for (const rule of ['cleanKept', 'meet', 'stateOf', 'mark', 'shown']) {
    assert.deepEqual([...names[`ideas.${rule}`]?.offers ?? [], ...names[`ideas.${rule}`]?.moved ?? []].filter((f) => f !== 'ideas.js'), [], rule);
    assert.ok(read('old-studio/templates/ideabox.js').includes(`${rule}: P.ideas.${rule}`), `${rule} is handed as it is`);
  }
});

test('what the app alone keeps is read before the seven that ask for it, and its tag hands it to no file', () => {
  const made = 'keeping-app-alone.js', row = LIST.page.find((s) => s.files.some((f) => f.file === made))!; assert.deepEqual(names.cutKeepingAppAlone!.asks, ['assist.js', 'collect.js', 'icons.js', 'ideabox.js', 'join.js', 'leftas.js', 'workspace.js']);
  for (const old of names.cutKeepingAppAlone!.asks) assert.ok(at(made) < at(old), old);
  assert.ok(row.files.find((f) => f.file === made)!.never, 'never in a downloaded dashboard'); assert.ok(read('old-studio/templates/shell.html').includes(`<script id="${row.script}">\n/*@include ${made}*/`), 'no data-part: never in a downloaded presentation');
});
