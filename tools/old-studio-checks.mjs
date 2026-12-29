#!/usr/bin/env node
// The lock on the old Studio's checks: the project's own, beside the template's tools/old-checks.mjs, which knows a check by its name alone.
// It holds the files of tools/old-studio-checks.json, and names a line that is only added too: one more line can make a check see less.
// A decision frees a file as it does there, by a comment in the pull request:   Check behind: old-studio/tools/check-served.js: <the reason>
// The gate runs it. In a session it says what would be held; for a pull request on GitHub it holds it.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decisions, undecided } from './old-checks.mjs';

const LIST = 'tools/old-studio-checks.json';
// Only for the words: every change of a held file is named, and one that switches a check off is named as that.
const OFF = /(?<!\.)\.(skip|only|todo)\b|\bx(it|test|describe)\(|@(unittest\.)?(skip|expectedFailure)|mark\.(skip|xfail)|\bskipTest\(|\b(skip|todo|only):\s*(true|['"`])|process\.exit\(0\)|sys\.exit\(0\)/;

const git = (root, ...args) => {
  const r = spawnSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  return r.status === 0 ? r.stdout : null;
};
const short = (line) => line.slice(1).trim().slice(0, 100) || '(an empty line)';
const lines = (n) => `${n} ${n === 1 ? 'line' : 'lines'}`;

export const isHeld = (list, file) => !list.leave.some((l) => l.file === file) && list.hold.some((h) => (h.endsWith('/') ? file.startsWith(h) : file === h));

// Every held file this work changes: [{ file, what }]. The list is the one of main, so that the work cannot shorten it for itself.
export function changedOldChecks(root, base, head = 'HEAD', ownList = null) {
  const from = git(root, 'merge-base', base, head)?.trim();
  if (!from) throw new Error(`The work cannot be compared with ${base}. Fetch it with its history first.`);
  const list = JSON.parse(git(root, 'show', `${base}:${LIST}`) ?? ownList ?? git(root, 'show', `${head}:${LIST}`));
  const names = git(root, 'diff', '--name-status', '-z', '-M100%', from, head);
  if (names === null) throw new Error('The changed files could not be read from git.');
  const held = [];
  const parts = names.split('\0').filter(Boolean);
  for (let i = 0; i < parts.length;) {
    const kind = parts[i][0];
    const file = parts[i + 1];
    const to = kind === 'R' ? parts[i + 2] : null;
    i += to ? 3 : 2;
    if (kind === 'A' || !isHeld(list, file)) continue;
    if (kind === 'D') { held.push({ file, what: 'removed' }); continue; }
    // The checks are started by their place: one that stands elsewhere is no longer run.
    if (to) { held.push({ file, what: `moved to ${to}` }); continue; }
    const diff = (git(root, 'diff', '-U0', '--no-ext-diff', '--no-textconv', '--no-color', from, head, '--', file) ?? '').split('\n');
    const start = diff.findIndex((l) => l.startsWith('@@'));                // what stands above it is git's own heading
    const body = start < 0 ? [] : diff.slice(start);
    const taken = body.filter((l) => l[0] === '-');
    const added = body.filter((l) => l[0] === '+');
    const off = added.find((l) => OFF.test(l));
    if (off) held.push({ file, what: `switched off: ${short(off)}` });
    else if (taken.length) held.push({ file, what: `${lines(taken.length)} changed or removed, first: ${short(taken[0])}` });
    else if (added.length) held.push({ file, what: `added: ${lines(added.length)}, none taken out, first: ${short(added[0])}` });
    else held.push({ file, what: 'changed (it cannot be compared line by line)' });
  }
  return held;
}

// What was said in the pull request. The gate's step on GitHub is given no key: a public repository is read without one.
export async function comments(number, env = process.env, get = fetch) {
  const headers = { accept: 'application/vnd.github+json', ...(env.GITHUB_TOKEN ? { authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}) };
  const out = [];
  for (const what of [`issues/${number}/comments`, `pulls/${number}/reviews`]) {
    for (let page = 1; page <= 20; page += 1) {
      const r = await get(`${env.GITHUB_API_URL}/repos/${env.GITHUB_REPOSITORY}/${what}?per_page=100&page=${page}`, { headers, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error(`The comments of the pull request could not be read (${r.status}), so no decision is known.${env.GITHUB_TOKEN ? '' : ' They were asked for without a key, which GitHub allows a few times an hour: run the check again later.'}`);
      const got = await r.json();
      out.push(...got.map((c) => c.body));
      if (got.length < 100) break;
    }
  }
  return out;
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const ci = process.env.GITHUB_ACTIONS === 'true';
  const number = ci ? JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).pull_request?.number : null;
  if (ci && !number) { console.log('No pull request here: nothing to compare.'); return 0; }
  const held = changedOldChecks(root, ci ? `origin/${process.env.GITHUB_BASE_REF}` : 'origin/main', 'HEAD', fs.readFileSync(path.join(root, LIST), 'utf8'));
  if (!held.length) { console.log("None of the old Studio's checks was changed."); return 0; }
  const open = undecided(held, decisions(ci ? await comments(number) : []));
  for (const h of held.filter((x) => !open.includes(x))) console.log(`Decided: ${h.file} (${h.what})`);
  if (!open.length) { console.log("Every one of the old Studio's checks that changed was decided."); return 0; }
  const text = `The old Studio's checks were changed by the work they check:\n${open.map((h) => `- ${h.file}: ${h.what}`).join('\n')}

Who built the work does not decide this. Somebody who did not build it (the reviewer; with no reviewer, the owner) looks: is the check behind, or is the work wrong?
If the change is right, that one writes a comment in the pull request, one line a file, and the checks are run again:
Check behind: ${open[0].file}: <the reason, in plain words>`;
  if (!ci) { console.log(`${text}\n\n(A decision already in the pull request is not seen from here. GitHub reads it.)`); return 0; }
  console.error(text);
  return 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then((code) => { process.exitCode = code; }, (error) => { console.error(error.message); process.exitCode = 1; });
}
