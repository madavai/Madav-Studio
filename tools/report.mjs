#!/usr/bin/env node
// The one page the owner reads, docs/status-report.html: the blueprint, the status, and the pages he asked for. Made from what the
// project has written down: docs/blueprint.md, the decisions, the steps of the plan, the status files and docs/pages/. Never typed.
//   node tools/report.mjs    makes the page anew, and two of the pages to read: the rows that stayed (tools/rows-that-stayed.mjs), the old checks that hold less (tools/checks-that-hold-less.mjs)
// The look and the frame stand in tools/report/ and are the same in every project. The shape check calls reportProblems.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { LESS, lessCount, lessPage, lessProblems, LIST } from './checks-that-hold-less.mjs';
import { helpers } from './move-helpers.mjs';
import { DIR, names, part, stages, steps } from './plan.mjs';
import { allRows, inPart, ROWS, rowsPage } from './rows-that-stayed.mjs';

export const REPORT = 'docs/status-report.html';
const BLUEPRINT = 'docs/blueprint.md';
const PAGES = 'docs/pages';
const LOOK = path.join(path.dirname(fileURLToPath(import.meta.url)), 'report');
const NOTHING = /^(nothing|none|not set)( yet)?\.?$/i;

const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const maybe = (f) => (fs.existsSync(f) ? read(f) : '');
const said = (t) => (NOTHING.test((t ?? '').trim()) ? '' : (t ?? '').trim());
const safe = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// The lines under "## <title>", up to the next heading of that level. A line all in brackets is a hint, never an answer.
function section(text, title, mark = '##') {
  const ls = text.split('\n');
  const from = ls.indexOf(`${mark} ${title}`);
  if (from < 0) return '';
  const rest = ls.slice(from + 1);
  const end = rest.findIndex((l) => /^##+ /.test(l) && l.indexOf(' ') <= mark.length);
  return said((end < 0 ? rest : rest.slice(0, end)).filter((l) => !/^\s*\(.*\)\s*$/.test(l)).join('\n'));
}

// ---- Written words, as the theme's own objects. Everything is made safe first: a file can never bring code into the page.
const CODE = /`([^`]+)`/;
function inline(text) {
  return text.split(new RegExp(CODE, 'g')).map((t, i) => (i % 2 ? `<code>${safe(t)}</code>` : safe(t)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(?<![\w*])\*([^*\s][^*]*)\*(?![\w*])/g, '<em>$1</em>'))).join('');
}
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const choice = (t) => /^(.*?)\s*\(recommended\)$/i.exec(t);

export function blocks(text) {
  const out = [];
  const plain = [];
  const flush = () => { if (plain.length) out.push(`<div class="at-prose">${plain.splice(0).join('')}</div>`); };
  const ls = text.trim().split('\n');
  for (let i = 0; i < ls.length;) {
    const take = (test) => { const got = []; while (i < ls.length && test(ls[i], got.length)) got.push(ls[i++]); return got; };
    // A long line broken in two goes on in the same item, whether the second half is set in or not.
    const list = (mark) => take((l, n) => mark.test(l) || (n && /^\s+\S/.test(l)) || (n && l.trim() && !/^([-*] |>|\||\d+\. |#+ |```)/.test(l))).reduce((a, l) => { if (mark.test(l)) a.push(l.replace(mark, '')); else a[a.length - 1] += ` ${l.trim()}`; return a; }, []);
    if (!ls[i].trim()) i += 1;
    else if (/^```/.test(ls[i])) { i += 1; const code = take((l) => !/^```/.test(l)); i += 1; plain.push(`<pre><code>${safe(code.join('\n'))}</code></pre>`); }
    else if (/^> ?/.test(ls[i])) { flush(); out.push(`<div class="at-box at-card accent"><p>${inline(take((l) => /^>/.test(l)).map((l) => l.replace(/^> ?/, '')).join(' '))}</p></div>`); }
    else if (/^\|/.test(ls[i])) {
      flush();
      const [head, ...body] = take((l) => /^\|/.test(l)).filter((l) => !/^[|\s:-]+$/.test(l)).map(cells);
      out.push(`<div class="at-box at-tablewrap"><table class="at-table fill"><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${head.map((_, k) => `<td class="wrap">${inline(r[k] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (/^\d+\. /.test(ls[i])) {
      const items = list(/^\d+\. /);
      const steps = items.map((t) => /^\*\*(.+?)[.:]?\*\*[.:]?\s*(.+)$/.exec(t));
      if (items.length > 2 && items.length < 7 && steps.every(Boolean)) { flush(); out.push(`<div data-steps="${safe(JSON.stringify(steps.map(([, name, words]) => [inline(name), inline(words)])))}"></div>`); }
      else plain.push(`<ol>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ol>`);
    } else if (/^[-*] /.test(ls[i])) plain.push(`<ul>${list(/^[-*] /).map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`);
    else if (/^### /.test(ls[i])) {
      const name = ls[i].slice(4).trim();
      const next = ls.slice(i + 1).find((l) => l.trim()) ?? '';
      if (!/^- (For|Against): /.test(next)) { plain.push(`<h3>${inline(name)}</h3>`); i += 1; continue; }
      flush();
      const ways = [];
      while (i < ls.length && /^### /.test(ls[i])) {
        const way = ls[i].slice(4).trim(); i += 1;
        const lines = take((l) => !l.trim() || /^- (For|Against): /.test(l)).filter((l) => l.trim());
        ways.push(`<article class="at-box at-card"><div class="at-card-head"><h3>${inline(choice(way)?.[1] ?? way)}</h3>${choice(way) ? '<div class="at-card-tail"><span class="at-chip accent">Recommended</span></div>' : ''}</div>${lines.map((l) => `<p class="at-honest ${/^- For/.test(l) ? 'ok">+' : 'bad">−'} ${inline(l.replace(/^- \w+: /, ''))}</p>`).join('')}</article>`);
      }
      out.push(`<div class="doc-two">${ways.join('')}</div>`);
    } else plain.push(`<p>${inline(take((l, n) => l.trim() && (!n || !/^([-*>|]|\d+\.|#+|```)/.test(l))).join(' '))}</p>`);
  }
  flush();
  return out.join('');
}

// ---- What waits for the owner. A question is a "### " heading with its words, and a bullet for each choice; or one bullet alone.
function asked(text) {
  const out = [];
  const [loose, ...items] = `\n${text}`.split(/\n### /);
  for (const m of loose.trim().split(/\n(?=- )|\n\s*\n/)) if (m.trim()) out.push({ t: inline(m.trim().replace(/^- /, '').replace(/\s*\n\s*/g, ' ')), o: [] });
  for (const item of items) {
    const [title, ...rest] = item.split('\n');
    const o = [];
    const words = rest.join('\n').replace(/^- \*\*(.+?)\*\*(.*(?:\n {2,}\S.*)*)\n?/gm, (_, name, more) => {
      const all = more.replace(/\s*\n\s+/g, ' ');
      const way = (k, end) => inline((new RegExp(`${k}: (.*?)${end}`).exec(all)?.[1] ?? '').trim());
      o.push({ t: inline(name.replace(/[.:]$/, '')), rec: /\(recommended\)/i.test(all), pro: way('For', '(?=\\s*Against: |$)'), con: way('Against', '$'), say: `${title.trim().replace(/[?.:]$/, '')}: ${name.replace(/[.:]$/, '')}.` });
      return '';
    });
    out.push({ t: inline(title.trim()), s: blocks(words), o });
  }
  return out;
}

const inWords = (all) => all.map((c) => c.number).join(', ').replace(/, (\d+)$/, ' and $1');
function fromSteps(all) {
  const open = (c) => said(part(c.text, 'Still open'));
  const wishes = all.filter((c) => c.state === 'Wish' && c.when !== 'Later');
  const ready = wishes.filter((c) => !open(c) && /^- Agreed: \d/m.test(c.text));
  const done = all.filter((c) => c.state === 'Done'), some = done.filter(inPart);
  const half = !some.length ? '' : ` ${done.length === 1 ? 'It is' : some.length === 1 ? '1 of them is' : `${some.length} of them are`} done in part: rows of ${some.length === 1 ? 'it' : 'them'} stayed behind.`;
  const which = (some) => (some.length === 1 ? `step ${some[0].number}: ${inline(some[0].title)}` : some.length < 5 ? `steps ${inWords(some)}` : `${some.length} steps`);
  const named = (some, more) => `<ul class="doc-gap-s">${some.slice(0, 12).map((c) => `<li class="doc-small"><b>Step ${c.number}: ${inline(c.title)}</b>${inPart(c) ? ' (Done in part)' : ''}${more ? ` ${inline(more(c))}` : ''}</li>`).join('')}${some.length > 12 ? `<li class="doc-small">and ${some.length - 12} more</li>` : ''}</ul>`;
  const first = (t) => (t ?? '').split('\n').find((l) => l.trim())?.replace(/^[-*] /, '') ?? '';
  return [
    ...wishes.filter(open).map((c) => ({ t: `A question about step ${c.number}: ${inline(c.title)}`, s: blocks(open(c)), o: [] })),
    ...(ready.length ? [{ t: ready.length === 1 ? `Start ${which(ready)}` : `Start ${which(ready)}?`, s: `<p class="doc-small">Agreed with you. Nothing is built before you say so.</p>${named(ready)}`, o: [], say: `Start building step${ready.length > 1 ? 's' : ''} ${inWords(ready)}.` }] : []),
    ...(done.length ? [{ t: done.length === 1 ? `Approve ${which(done)}` : `Approve ${which(done)}?`, s: `<p class="doc-small">Tried by somebody who did not build them. Say which ones are not right.${half}</p>${named(done, (c) => first(part(c.text, 'Good looks like')))}`, o: [], say: `Approved: step${done.length > 1 ? 's' : ''} ${inWords(done)}.` }] : []),
  ];
}

// The blueprint: six chapters with the same names in every project. The lines that say what belongs in a chapter are its guide.
const CHAPTERS = [['What it is'], ['Finished when', 'It is finished when', 'Not in this version'], ['How it works', 'The main parts', 'What is always true'], ['Decisions'], ['The plan'], ['Open questions']];
const GUIDE = /^> \*\*(What it is about|Write here|Not here)\.\*\* (.+)$/;
const chapter = (text, k) => section(text, `${k + 1}. ${CHAPTERS[k][0]}`);
const own = (text) => said(text.split('\n').filter((l) => !GUIDE.test(l)).join('\n'));

function blueprintProblems(text) {
  if (!text) return [`${BLUEPRINT} is missing: what we build, in six chapters. Take the template's (the skill make-blueprint).`];
  const want = CHAPTERS.map(([name], k) => `## ${k + 1}. ${name}`);
  const out = [];
  const at = (k, what) => out.push(`${BLUEPRINT}, chapter ${k + 1}, ${CHAPTERS[k][0]}: ${what}`);
  if ((text.match(/^## .*$/gm) ?? []).join('\n') !== want.join('\n')) return [`${BLUEPRINT} has these six chapters and no other, in this order: ${want.map((w) => `"${w}"`).join(', ')}.`];
  const stray = (t) => said(t).split('\n').some((l) => l.trim() && !GUIDE.test(l) && !/^\s*\(.*\)\s*$/.test(l));
  if (text.split(/^## /m)[0].split('\n').some((l) => l.trim() && !/^(# |> )/.test(l))) out.push(`${BLUEPRINT}: words stand above chapter 1, where the owner never sees them. Put them into their chapter.`);
  CHAPTERS.forEach(([, ...parts], k) => {
    const words = chapter(text, k), [first, ...rest] = words.split(/^### /m), have = rest.map((r) => r.split('\n')[0]);
    if (words.split('\n').filter((l) => GUIDE.test(l)).length !== 3) at(k, 'its three lines "What it is about", "Write here" and "Not here" stay as the template has them.');
    for (const p of parts) if (!have.includes(p)) at(k, `"### ${p}" is missing.`);
    for (const h of have) if (!parts.includes(h)) at(k, `"### ${h}" is a part of its own making, and the page does not show it.`);
    if (parts.length && stray(first)) at(k, `words stand above "### ${parts[0]}", where the page does not show them.`);
    if (k > 2 && own(words).split('\n').some((l) => l.trim() && !l.startsWith('Kept '))) at(k, 'nothing is written here. Put it where the line "Kept …" says.');
  });
  return out;
}

export function gather(root) {
  const at = (...p) => path.join(root, ...p);
  const plan = stages(steps(root)), all = plan.flatMap((s) => s.steps);   // in the plan's order, everywhere
  const project = /^# (.+)$/m.exec(maybe(at('CLAUDE.md')))?.[1].trim() ?? '';
  const statuses = (fs.existsSync(at('docs')) ? fs.readdirSync(at('docs')) : []).filter((f) => /^status(-[a-z0-9]+)*\.md$/.test(f)).sort().map((f) => read(at('docs', f)));
  const html = (c, name) => { const t = said(part(c.text, name)); return t ? blocks(t) : ''; };
  const big = (page) => { const t = maybe(at(page)); return t && blocks(t.replace(/^# .*\n/, '').replace(/^## /gm, '### ')); };
  const blueprint = maybe(at(BLUEPRINT));
  const under = (k, title) => section(chapter(blueprint, k), title, '###');
  // A line each: a list, or plain lines where no list was made of them.
  const lines = (k, title) => { const ls = under(k, title).split('\n').filter((l) => l.trim()), list = ls.filter((l) => /^(?:[-*]|\d+\.) /.test(l)); return (list.length ? list : ls).map((l) => inline(l.replace(/^(?:[-*]|\d+\.) /, ''))); };
  return {
    name: !project || project.startsWith('(') ? 'Project' : project,
    line: statuses.map((s) => section(s, 'In one line').replace(/\s*\n\s*/g, ' ')).filter(Boolean).map(inline).join(' '),
    waits: [...statuses.flatMap((s) => asked(section(s, 'Waiting for the owner'))), ...fromSteps(all)],
    names: names(), rows: allRows(all)?.length ?? null, less: lessCount(root),
    guide: CHAPTERS.map((_, k) => chapter(blueprint, k).split('\n').map((l) => GUIDE.exec(l)).filter(Boolean).map((m) => [m[1], inline(m[2])])),
    what: blocks(own(chapter(blueprint, 0))), finish: lines(1, 'It is finished when'), without: lines(1, 'Not in this version'), parts: blocks(under(2, 'The main parts')), always: lines(2, 'What is always true'),
    stages: plan.map((s) => ({ n: s.n, name: safe(s.name), steps: s.steps.map((c) => c.number) })),
    steps: all.map((c) => ({
      n: c.number, t: safe(c.title), stage: safe(c.stage ?? ''), when: c.when, waits: c.waits,
      state: c.state === 'Wish' ? (said(part(c.text, 'Still open')) ? 'Question' : /^- Agreed: \d/m.test(c.text) ? 'Agreed' : 'Wish') : c.state, part: inPart(c),
      what: html(c, 'What we agreed') || html(c, 'Agent understood'), open: /^None\.?$/i.test(said(part(c.text, 'Still open'))) ? '' : html(c, 'Still open'), good: html(c, 'Good looks like'), tried: html(c, 'Tried'), no: html(c, 'Turned down, and why'),
    })),
    decisions: [...maybe(at('docs/decisions.md')).matchAll(/^(\d+)\. ([^:\n]*\d{4}): (.+)$/gm)].map((m) => {
      const page = /`?(docs\/adr\/[\w.-]+\.md)`?/.exec(m[3])?.[1];
      return { n: Number(m[1]), when: safe(m[2]), t: inline(m[3].replace(/\s*(?:See )?`?docs\/adr\/[\w.-]+\.md`?\.?/, '').trim()), more: page ? big(page) : '' };
    }).reverse(),
    pages: (fs.existsSync(at(PAGES)) ? fs.readdirSync(at(PAGES)) : []).filter((f) => f.endsWith('.md')).sort().map((f) => {
      const text = read(at(PAGES, f));
      const [top, ...parts] = text.split(/^## /m);
      const kind = /^- Kind: (.+)$/m.exec(top)?.[1].trim() ?? 'Guide';
      return { id: f.slice(0, -3), kind, t: safe(/^# (.+)$/m.exec(top)?.[1].trim() ?? f), sub: inline(top.replace(/^# .*$/m, '').replace(/^- Kind: .*$/m, '').trim().replace(/\s*\n\s*/g, ' ')), parts: parts.map((p) => [inline(p.split('\n')[0].trim()), blocks(p.split('\n').slice(1).join('\n'))]) };
    }),
  };
}

// The whole page in one file: it opens on any computer and phone, and loads nothing from outside.
// counts: the helpers of the move (tools/move-helpers.mjs), counted when the page was made.
export function reportText(root, asof, history, counts = null) {
  const file = (f) => fs.readFileSync(path.join(LOOK, f));
  const b64 = (f, kind) => `data:${kind};base64,${file(f).toString('base64')}`;
  const theme = read(path.join(LOOK, 'theme.css')).replace(/url\("(fonts\/[\w-]+\.woff2)"\)/g, (_, f) => `url("${b64(f, 'font/woff2')}")`);
  const data = JSON.stringify({ asof, history, helpers: counts, ...gather(root) }).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, ' ');
  const put = { '/*THEME*/': theme, '<!--ICONS-->': read(path.join(LOOK, 'icons.svg')), '/*WORDMARK*/': b64('wordmark.png', 'image/png'), '/*MARK*/': b64('m.png', 'image/png'), '/*DATA*/': data };
  return read(path.join(LOOK, 'page.html')).replace(/\/\*(?:THEME|WORDMARK|MARK|DATA)\*\/|<!--ICONS-->/g, (k) => put[k]);
}
// What the last report kept: when it was made, the score of each day, and the helpers of the move as they were counted then. Read also out of a file two branches both changed.
function kept(text) {
  const all = [...text.matchAll(/\{"asof":"([^"]*)","history":(\[[^\]]*\])(?:,"helpers":(\{[^{}]*\}|null))?/g)].map((m) => { try { return { asof: m[1], history: JSON.parse(m[2]), helpers: JSON.parse(m[3] ?? 'null') }; } catch { return null; } }).filter(Boolean);
  return all.sort((a, b) => b.history.length - a.history.length)[0] ?? { asof: '', history: [], helpers: null };
}

export function makeReport(root, now = new Date()) {
  const all = steps(root);
  for (const [page, text] of [[ROWS, rowsPage(all)], [LESS, lessPage(root)]]) if (text) { fs.mkdirSync(path.join(root, PAGES), { recursive: true }); fs.writeFileSync(path.join(root, page), text); }
  const day = now.toISOString().slice(0, 10);
  const today = { day, done: all.filter((c) => ['Done', 'Approved'].includes(c.state)).length, all: all.filter((c) => c.state !== 'Dropped' && (c.when !== 'Later' || ['Building', 'Done', 'Approved'].includes(c.state))).length };
  const old = kept(maybe(path.join(root, REPORT)));
  const history = [...old.history.filter((h) => h.day < day), today].slice(-60);
  const asof = `${now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}, ${now.toISOString().slice(11, 16)} UTC`;
  fs.writeFileSync(path.join(root, REPORT), reportText(root, asof, history, helpers(root, old.helpers !== null)));
}

// Is a page that this work brings to main another one than main's? Compared as the work stands, committed or not. On GitHub a page that cannot be compared counts as changed.
function changesPage(root, text) {
  const git = (...args) => { const r = spawnSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); return r.status === 0 ? r.stdout : null; };
  if (git('rev-parse', '--git-dir') === null) return false;
  const main = `origin/${process.env.GITHUB_BASE_REF || 'main'}`, from = git('merge-base', main, 'HEAD')?.trim();
  if (!from) return Boolean(process.env.GITHUB_BASE_REF);
  return ![from, main].some((commit) => git('show', `${commit}:${REPORT}`)?.replace(/\r\n/g, '\n') === text);
}

export function reportProblems(root) {
  if (!fs.existsSync(path.join(root, DIR))) return [];   // a project that keeps its plan another way makes its page another way
  const out = blueprintProblems(maybe(path.join(root, BLUEPRINT)));
  for (const f of fs.existsSync(path.join(root, PAGES)) ? fs.readdirSync(path.join(root, PAGES)) : []) {
    if (!/^[a-z0-9-]+\.md$/.test(f)) out.push(`${PAGES}/${f}: only pages to read stand here, as <name>.md in small letters`);
    else if (!/^# \S/.test(read(path.join(root, PAGES, f)))) out.push(`${PAGES}/${f}: its first line must be "# <title>"`);
  }
  // The list of rows is what the steps give today, as this page is. Where no step has rows, a page left behind says so too.
  const rows = rowsPage(steps(root)), list = maybe(path.join(root, ROWS));
  if (rows ? list !== rows : list) out.push(rows ? `${ROWS} is behind what the steps say: run node tools/report.mjs` : `${ROWS}: no step has the heading "### Rows that stay" any more. Remove this page.`);
  // The checks that hold less come from their own file in the same way, and a row of it that cannot be read is never passed over.
  const less = lessPage(root), shown = maybe(path.join(root, LESS));
  out.push(...lessProblems(root));
  if (less ? shown !== less : shown) out.push(less ? `${LESS} is behind what ${LIST} says: run node tools/report.mjs` : `${LESS}: ${LIST}, which it is made from, is gone or has no "## The list". Remove this page, or bring the list back.`);
  const file = path.join(root, REPORT);
  if (!fs.existsSync(file)) return steps(root).length ? [...out, `${REPORT} is missing: run node tools/report.mjs, and update the owner's link (the skill status-report)`] : out;
  const text = read(file);
  const old = kept(text);
  // The helpers' numbers are those of the moment it was made, as its date is: a worker's move changes them, and a worker never touches this page.
  // Work that does change this page brings a new moment with it: then they are what its own files give.
  if (!out.length && text !== reportText(root, old.asof, old.history, old.helpers)) out.push(`${REPORT} is behind what the project says: run node tools/report.mjs, and update the owner's link (the skill status-report)`);
  else if (!out.length && !isDeepStrictEqual(old.helpers, helpers(root, old.helpers !== null)) && changesPage(root, text)) out.push(`${REPORT}: its numbers of the helpers of the move are not what the files give today: run node tools/report.mjs, and update the owner's link (the skill status-report)`);
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  if (!fs.existsSync(path.join(root, DIR))) { console.error(`${DIR}/ is not here: this project keeps its list in a place of its own, and its page is made from that (the skill status-report).`); process.exit(1); }
  makeReport(root);
  console.log(`${REPORT} is made anew from ${steps(root).length} steps. Now update the owner's link: docs/status.md names it.`);
}
