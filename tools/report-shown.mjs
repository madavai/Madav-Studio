// For the tests of the owner's page alone: the page is made, and its own code is run without a browser. Answers what it writes for each place of it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { makeReport, REPORT } from './report.mjs';

export function shown(root) {
  makeReport(root);
  const page = fs.readFileSync(path.join(root, REPORT), 'utf8');
  const code = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((t) => t.includes('const PAGES'));
  const end = code.indexOf('/* ---- the frame ---- */');      // from here on it asks for a real page
  assert.ok(end > 0, 'the frame of the page begins with its own line');
  const box = { value: '', innerHTML: '' };
  return vm.runInNewContext(`${code.slice(0, end)}; ({ status: PAGES.status.html(), blueprint: PAGES.blueprint.html(), help: PAGES.help.html(), done: PAGES.done.html(), list: (list(), $('#list').innerHTML) })`, {
    document: { getElementById: () => ({ textContent: /id="data">([\s\S]*?)<\/script>/.exec(page)[1] }), querySelector: () => box, querySelectorAll: () => [], addEventListener() {} },
    localStorage: { getItem: () => null, setItem() {} },
  });
}
