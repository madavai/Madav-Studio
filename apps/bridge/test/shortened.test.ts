// Every made script is written in words the old page builder can shorten (old-studio/engine/build/shrink.py), and what goes into the page is the same script,
// only shorter. That builder leaves a script long where it meets a word it cannot read, and says nothing: so the page grew with every move, unseen (step 310).
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const older = await import(new URL('../../../tools/bridge-older.mjs', import.meta.url).href) as { plain: (text: string) => { text: string; why: string | null }; program: (text: string) => string };
const { words } = await import(new URL('../../../tools/bridge-names.mjs', import.meta.url).href) as { words: (text: string, file: string) => { k: string; v: string }[] };

// The made scripts that stay long, each with the reason tools/bridge-older.mjs gives. A script stands here only where its reason cannot be taken away without
// a risk; the coordinator is told of it, with what it weighs.
const LONG: Record<string, RegExp> = {
  'blocks-budget-burn-down.js': /"j" is made anew in each round of a loop, and a function made there keeps it$/,
};

const OLD = fileURLToPath(new URL('../../../old-studio/', import.meta.url));
const made = (fs.readdirSync(`${OLD}templates`, { recursive: true }) as string[]).filter((f) => f.endsWith('.js')).map((f) => f.split(path.sep).join('/')).sort()
  .map((file) => ({ file, text: fs.readFileSync(`${OLD}templates/${file}`, 'utf8') })).filter((f) => f.text.startsWith('// Made by tools/bridge.mjs'));

// What the old page builder makes of each: why it is not shortened, or null, and its text in the page.
const ASK = `import json, sys
from engine.build import lean, shrink
out = {}
for f in json.load(sys.stdin):
    text = lean.js(open("templates/" + f, encoding="utf-8").read())
    out[f] = {"why": shrink.why(text), "short": shrink.js(text)}
json.dump(out, sys.stdout)`;
const page = JSON.parse(execFileSync(process.env.PYTHON ?? 'python3', ['-c', ASK], { cwd: OLD, input: JSON.stringify(made.map((f) => f.file)), encoding: 'utf8', maxBuffer: 1 << 28, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } })) as Record<string, { why: string | null; short: string }>;

test('there are made scripts to look at, and what stands on the short list is one of them', () => {
  assert.ok(made.length > 0);
  for (const f of Object.keys(LONG)) assert.ok(made.some((m) => m.file === f), `${f} is no made script any more: it goes from the list`);
});

for (const { file, text } of made) {
  test(`${file} is ${LONG[file] ? 'left long, for the reason on the list' : 'shortened'}, and is the same script in the page`, () => {
    const { why, short } = page[file]!;
    if (LONG[file]) {
      assert.match(older.plain(text).why ?? 'none: it can be shortened now, and goes from the list', LONG[file]);
      assert.ok(why, `${file} is shortened, and goes from the list`);
      assert.deepEqual(words(short, file), words(text, file), 'only its notes and its spaces are gone');
      return;
    }
    const reason = older.plain(text).why ?? why;
    assert.equal(why, null, `${file} stays long in the page: ${reason}. It is written so that it can be shortened, or stands on the short list of this check with this reason.`);
    assert.ok(short.length < text.length);
    assert.equal(older.program(short), older.program(text), `${file}: shortened, it is another script`);
  });
}
