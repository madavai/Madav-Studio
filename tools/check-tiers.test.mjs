// The guard of the tiers: a part uses only what is below it, and it is judged from the day its folder is there.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { notJudged, tierProblems } from './check-tiers.mjs';

const made = [];
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

// A small project that holds these files. Every part named in them gets its package.json.
function project(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tiers-'));
  made.push(root);
  const write = (f, text) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), text); };
  for (const f of Object.keys(files)) {
    const part = /^(?:packages|apps)\/([^/]+)\//.exec(f);
    if (part) write(`${part[0]}package.json`, JSON.stringify({ name: `@madav-studio/${part[1]}` }));
  }
  for (const [f, text] of Object.entries(files)) write(f, text);
  return root;
}
const says = (files) => tierProblems(project(files));
// What is said when the first part uses the second, both of them there.
const uses = (from, to) => says({ [`${from}/src/index.ts`]: `import { a } from '@madav-studio/${to.split('/')[1]}';`, [`${to}/src/index.ts`]: '' });

const PART = {
  ground: 'packages/ground-values', layout: 'packages/layout-grid', object: 'packages/object-text', typography: 'packages/object-typography',
  appearance: 'packages/object-appearance', tool: 'packages/tool-panel', process: 'packages/process-dashboard', none: 'packages/core', runs: 'apps/studio',
};
const OTHER = { ground: 'packages/ground-words', layout: 'packages/layout-flow', object: 'packages/object-chart', tool: 'packages/tool-undo', process: 'packages/process-documents', runs: 'apps/viewer' };
// The table "The parts, by tier", written out: what each tier may use. Everything else is refused.
const TABLE = {
  ground: ['ground'],
  layout: ['ground'],
  object: ['ground', 'typography', 'appearance'],
  tool: ['ground', 'layout', 'object', 'typography', 'appearance'],
  process: ['ground', 'layout', 'object', 'typography', 'appearance', 'tool'],
  runs: ['ground', 'layout', 'object', 'typography', 'appearance', 'tool', 'process', 'none'],
};
for (const [tier, may] of Object.entries(TABLE)) {
  test(`${PART[tier]} uses what the table allows it, and nothing else`, () => {
    for (const [to, part] of Object.entries(PART)) {
      const got = uses(PART[tier], to === tier ? OTHER[to] : part);
      assert.equal(got.length, may.includes(to) ? 0 : 1, `${tier} uses ${to}: ${got}`);
    }
  });
}

test('a refusal is one sentence: the part, what it uses, where, and what it may use', () => {
  assert.deepEqual(uses('packages/ground-values', 'packages/tool-panel'),
    ['packages/ground-values: uses packages/tool-panel (src/index.ts, line 1). The ground uses other parts of the ground only.']);
  assert.match(uses('packages/ground-values', 'packages/object-text')[0], /^packages\/ground-values: uses packages\/object-text /);
  assert.match(uses('packages/ground-values', 'packages/process-dashboard')[0], /^packages\/ground-values: uses packages\/process-dashboard /);
  assert.match(uses('packages/process-dashboard', 'packages/process-documents')[0], /uses packages\/process-documents .+never another process\.$/);
  assert.match(uses('packages/tool-panel', 'apps/studio')[0], /^packages\/tool-panel: uses apps\/studio /);
});
test('the same use in many places is said once', () => {
  const line = "import { a } from '@madav-studio/tool-panel';\n";
  const got = says({ 'packages/ground-values/src/a.ts': line + line, 'packages/ground-values/test/a.test.ts': line });
  assert.equal(got.length, 1);
  assert.match(got[0], /\(src\/a\.ts, line 1, and 2 more places\)/);
});

test('a use is seen however it is written', () => {
  for (const line of [
    "import { a } from '@madav-studio/tool-panel';", 'import { a } from "@madav-studio/tool-panel";', "import type { A } from '@madav-studio/tool-panel';",
    "import '@madav-studio/tool-panel';", "export * from '@madav-studio/tool-panel';", "import {\n  a,\n} from\n  '@madav-studio/tool-panel';",
    "import { a } from '@madav-studio/tool-panel/src/a.ts';", "const a = await import('@madav-studio/tool-panel');", 'const a = await import(`@madav-studio/tool-panel`);',
    "const a = require('@madav-studio/tool-panel');", "type A = import('@madav-studio/tool-panel').A;", "const a = import.meta.resolve('@madav-studio/tool-panel');",
    "/* why */ import { a } from '@madav-studio/tool-panel';", "/*\n * why\n */ import { a } from '@madav-studio/tool-panel';", "import(\n  /* why */ '@madav-studio/tool-panel');",
    "/** @type {import('@madav-studio/tool-panel').A} */", "/**\n * @import { A } from '@madav-studio/tool-panel'\n */", '/// <reference types="@madav-studio/tool-panel" />',
    "const quote = /['\"]/; import { a } from '@madav-studio/tool-panel';", "const open = '/*';\nimport { a } from '@madav-studio/tool-panel';", "const a = 2\n* (await import('@madav-studio/tool-panel')).a;",
    "import { a } from '../../tool-panel/src/index.ts';", "import { a } from '../../../packages/tool-panel/src/index.ts';", "const a = new URL('../../tool-panel/src/index.ts', import.meta.url);",
    "import { a } from '../../../node_modules/@madav-studio/tool-panel/src/index.ts';", "import { a } from '../node_modules/@madav-studio/tool-panel/src/index.ts';",
    "import { a } from '../../../node_modules/./@madav-studio/tool-panel/src/index.ts';",
  ]) {
    const got = says({ 'packages/ground-values/src/index.ts': line, 'packages/tool-panel/src/index.ts': '' });
    assert.equal(got.length, 1, line);
    assert.match(got[0], /^packages\/ground-values: uses packages\/tool-panel /, line);
  }
  for (const [f, text] of [
    ['src/a.css', "@import '../../../node_modules/@madav-studio/tool-panel/src/a.css';"], ['src/a.css', '@import url(../../../node_modules/@madav-studio/tool-panel/src/a.css);'],
    ['src/a.css', "@import '~@madav-studio/tool-panel/src/a.css';"], ['src/a.scss', '@import url(~@madav-studio/tool-panel/src/a.css);'],
    ['package.json', JSON.stringify({ name: '@madav-studio/ground-values', imports: { '#panel': '../../node_modules/@madav-studio/tool-panel/src/index.ts' } })],
  ]) {
    const got = says({ [`packages/ground-values/${f}`]: text, 'packages/tool-panel/src/index.ts': '' });
    assert.equal(got.length, 1, text);
    assert.match(got[0], /^packages\/ground-values: uses packages\/tool-panel /, text);
  }
  const across = says({ 'packages/process-a/src/index.ts': "import { b } from '../../../node_modules/@madav-studio/process-b/src/index.ts';", 'packages/process-b/src/index.ts': '' });
  assert.match(across[0] ?? '', /^packages\/process-a: uses packages\/process-b .+never another process\.$/);
});
test('its checks, its folders and its styles are read too', () => {
  const line = "import { a } from '@madav-studio/tool-panel';";
  for (const f of ['test/a.test.ts', 'src/deep/er/a.tsx', 'src/a.mts', 'src/a.js']) assert.equal(says({ [`packages/ground-values/${f}`]: line }).length, 1, f);
  assert.equal(says({ 'packages/object-text/src/a.css': "@import url(../../tool-panel/src/a.css);", 'packages/tool-panel/src/a.css': '' }).length, 1);
  assert.deepEqual(says({ 'packages/ground-values/node_modules/x/a.ts': line, 'packages/ground-values/CLAUDE.md': "`@madav-studio/tool-panel`" }), []);
});
test('package.json is read: what it depends on, by name or by path', () => {
  const name = '@madav-studio/ground-values';
  for (const more of [
    { dependencies: { '@madav-studio/tool-panel': '*' } }, { devDependencies: { '@madav-studio/tool-panel': '*' } }, { peerDependencies: { '@madav-studio/tool-panel': '*' } },
    { optionalDependencies: { '@madav-studio/tool-panel': '*' } }, { dependencies: { panel: 'npm:@madav-studio/tool-panel@1' } }, { dependencies: { panel: 'file:../tool-panel' } },
    { imports: { '#panel': '@madav-studio/tool-panel' } }, { scripts: { a: 'node ../tool-panel/src/index.ts' } },
  ]) {
    const got = says({ 'packages/ground-values/package.json': JSON.stringify({ name, ...more }), 'packages/tool-panel/src/index.ts': '' });
    assert.deepEqual(got, ['packages/ground-values: uses packages/tool-panel (package.json). The ground uses other parts of the ground only.'], JSON.stringify(more));
  }
  assert.deepEqual(says({ 'packages/ground-values/package.json': JSON.stringify({ name, description: 'asked by @madav-studio/tool-panel', exports: { '.': './src/index.ts' } }) }), []);
  assert.match(says({ 'packages/ground-values/package.json': '{ "name": ' })[0], /^packages\/ground-values: its package\.json cannot be read/);
});

test('what is no use is let through', () => {
  for (const line of [
    "import { a } from './own.ts';", "import { a } from '@madav-studio/ground-values';", "import fs from 'node:fs';", "import { a } from '@other/tool-panel';",
    "// handed in by '@madav-studio/tool-panel'", "/*\n * handed in by `@madav-studio/tool-panel`\n */", "/** handed in by '@madav-studio/tool-panel' */",
    "const bad = '../../etc/passwd';", "const said = 'the tool-panel';",
  ]) assert.deepEqual(says({ 'packages/ground-values/src/index.ts': line, 'packages/tool-panel/src/index.ts': '' }), [], line);
});
test("a part's tier is its folder's, whatever its package.json calls it", () => {
  const got = says({ 'packages/ground-values/src/index.ts': "import { a } from '@madav-studio/ground-panel';", 'packages/tool-panel/package.json': '{ "name": "@madav-studio/ground-panel" }' });
  assert.match(got[0], /uses packages\/tool-panel /);
  const bare = says({ 'packages/ground-values/src/index.ts': "import { a } from 'panel';", 'packages/tool-panel/package.json': '{ "name": "panel" }' });
  assert.match(bare[0], /uses packages\/tool-panel /);
});
test('a part that is not there yet is known by its name', () => {
  assert.match(says({ 'packages/ground-values/src/index.ts': "import { a } from '@madav-studio/tool-later';" })[0], /uses packages\/tool-later /);
  assert.match(says({ 'packages/process-dashboard/src/index.ts': "import { a } from '@madav-studio/later';" })[0], /uses @madav-studio\/later /);
});
test('a loose file beside the parts is no way round', () => {
  assert.match(says({ 'packages/ground-values/src/index.ts': "import { a } from '../../shared.ts';", 'packages/shared.ts': '' })[0], /uses packages\/shared\.ts /);
});
test('a name put together as it runs is refused, because nobody can tell what is used', () => {
  for (const line of ['await import(`@madav-studio/${name}`);', "await import('@madav-studio/' + name);", 'await import(`../../${name}/src/index.ts`);']) {
    const got = says({ 'packages/ground-values/src/index.ts': line });
    assert.equal(got.length, 1, line);
    assert.match(got[0], /put together/, line);
  }
});
test('what runs uses a package by its name, never by a path', () => {
  const got = says({ 'apps/studio/src/index.ts': "import { a } from '../../../packages/ground-values/src/index.ts';", 'packages/ground-values/src/index.ts': '' });
  assert.match(got[0], /^apps\/studio: uses packages\/ground-values by a path .+by their names/);
});

test('a part with no tier word is not judged, and is named', () => {
  const line = "import { a } from '@madav-studio/tool-panel'; import { b } from '@madav-studio/studio';";
  const root = project({ 'packages/core/src/index.ts': line, 'packages/grounds/src/index.ts': line, 'packages/ground-values/src/index.ts': '', 'apps/studio/src/index.ts': '' });
  assert.deepEqual(tierProblems(root), []);
  assert.deepEqual(notJudged(root), ['packages/core', 'packages/grounds']);
});
test('it is switched on when the part lands', () => {
  const line = "import { a } from '@madav-studio/tool-panel';";
  assert.deepEqual(says({ 'packages/values/src/index.ts': line }), []);
  assert.equal(says({ 'packages/ground-values/src/index.ts': line }).length, 1);
});
test("the old Studio's folder is never read", () => {
  const line = "import { a } from '@madav-studio/tool-panel';";
  assert.deepEqual(says({ 'old-studio/packages/ground-values/src/index.ts': line, 'old-studio/ground-values/src/index.ts': line }), []);
  assert.deepEqual(notJudged(project({ 'old-studio/core/src/index.ts': line })), []);
});

test('run by itself, it fails with the sentences, or passes and names what is not judged', () => {
  const run = (files) => {
    const root = project(files);
    fs.mkdirSync(path.join(root, 'tools'));
    fs.copyFileSync(fileURLToPath(new URL('./check-tiers.mjs', import.meta.url)), path.join(root, 'tools/check-tiers.mjs'));
    return spawnSync(process.execPath, ['tools/check-tiers.mjs'], { cwd: root, encoding: 'utf8' });
  };
  const bad = run({ 'packages/ground-values/src/index.ts': "import { a } from '@madav-studio/tool-panel';", 'packages/core/src/index.ts': '' });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /^packages\/ground-values: uses packages\/tool-panel /);
  assert.match(bad.stdout, /Not judged.+packages\/core/);
  const good = run({ 'packages/ground-values/src/index.ts': '', 'packages/core/src/index.ts': '' });
  assert.equal(good.status, 0, good.stderr);
  assert.match(good.stdout, /The guard of the tiers passes\./);
  assert.match(good.stdout, /Not judged.+packages\/core/);
});
test('the gate runs it', () => {
  assert.match(fs.readFileSync(new URL('./gate.mjs', import.meta.url), 'utf8'), /CHECKS = \[[^\]]*'node tools\/check-tiers\.mjs'/);
});
