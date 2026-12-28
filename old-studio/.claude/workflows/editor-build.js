export const meta = {
  name: 'editor-build',
  description: 'Build the new theme and slide editor from docs/plan-editor.md: by default ONE step per session (args: { from: "<step>" }; { from, count } for more; { check: "<step>" } to run only the checker of a step already built), each step checked and pushed',
  phases: [
    { title: 'Build', detail: 'one builder per step of docs/plan-editor.md section 10, in order' },
    { title: 'Check', detail: 'an independent checker per step: builds, unit tests, the step\'s blocks on the main company, the mock; it fixes what it finds and checks again (at most one round), then pushes' },
  ],
}

const STEPS = [
  { id: 'S1', effort: 'xhigh' }, { id: 'S2', effort: 'xhigh' }, { id: 'S3', effort: 'max' }, { id: 'S4', effort: 'max' },
  { id: 'S5', effort: 'xhigh' }, { id: 'S6', effort: 'xhigh' }, { id: 'S7', effort: 'xhigh' }, { id: 'S8', effort: 'max' },
  { id: 'D2', effort: 'max' }, { id: 'S9', effort: 'max' }, { id: 'D1', effort: 'xhigh' }, { id: 'S10a', effort: 'max' },
  { id: 'S10b', effort: 'xhigh' }, { id: 'S11', effort: 'xhigh' }, { id: 'S11b', effort: 'xhigh' }, { id: 'S11c', effort: 'xhigh' },
  { id: 'S12', effort: 'xhigh' }, { id: 'S13a', effort: 'max' }, { id: 'S12b', effort: 'max' }, { id: 'S12c', effort: 'max' }, { id: 'S12d', effort: 'max' }, { id: 'S6b', effort: 'max' }, { id: 'S6c', effort: 'max' }, { id: 'S13b', effort: 'max' }, { id: 'S13c', effort: 'max' },
  { id: 'S14', effort: 'xhigh' }, { id: 'S14b', effort: 'max' }, { id: 'S14c', effort: 'max' }, { id: 'S15', effort: 'xhigh' }, { id: 'S15b', effort: 'xhigh' }, { id: 'D3', effort: 'xhigh' }, { id: 'D4', effort: 'xhigh' },
]

const COMMON = `You work in the repository's main checkout (your working directory), on branch claude/charming-clarke-hi2dzl (no worktree: you are the only one working in it now; one step at a time). Start with \`git status\`: it should be clean; if a previous run left uncommitted work for this same step, keep and finish it.
Read first, in full: docs/plan-editor.md (the build plan; sections 1 to 9 govern every step, section 12 the decisions taken, section 10 the steps), docs/observations.md observation 6 items bb and cc (the owner's words and every choice; also items z and j to y) and observations 8 to 33 (the owner's choices of 10 December 2026 for the steps still to build: 11 charts, S14; 12 and 30 tables, S13a and S13b (30: column dividers, the words in cells dressed as any text, a spreadsheet's fill handle: S13b); 13 a slide in the editing screen, S11; 14 Organization slides, S11b; 15 the New slide window, S12; 16 every way a slide is made, S15; 17 one icon picker, S11c; 18 files, S10b; 19 D3, D4 and the central panel; 20 S16; 21 lighter checks; 22 building on without stopping; 24 slides in use after S12 (items a and f: S12b; c, d, e: S12c; b: S6b), 27 one experience for every presentation (S12b), 28 deleting slides and presentations as in a presentation program (S12b), and the standing rule that every slide build is measured against a presentation program; 25 steps on a slide and triggers on any object, S14b and S14c; 26 every capability built as a central component that takes a description and owes nothing to slides or themes, so a dashboard can use it later: say in your report what is central and what stayed tied to slides); where an observation and the plan differ, the observation wins, and the rule files of the areas the step touches (.claude/rules/<area>.md, the rules in short, and docs/reference/<area>.md, the same in full; CLAUDE.md is the short root and its table names each area). The maps of the code the plan was made from are docs/history/build-editor/map-*.md; the approved mock's screens are docs/history/build-editor/mock/*.png (look at them with the Read tool) and the insert bar's look is docs/history/build-editor/insert-bar-style.png (an icon in a soft rounded chip, its name under it, the tool in use lit in the brand colour; fitting icons, not those ones).
The owner's standing rules for this build: everything an HTML view, intuitive, interactive and absolutely smooth; distinctly Madav (the house theme's tokens, never a copy of Claude's look); the panel's text set with care (one type scale, aligned label column, nothing cramped or clipped); dashboards, My dashboard and the studio frame are NOT changed (the format ribbon stays there); presenting (the slide's control bar, the list of slides, build steps, story, grounds, presenter window) and the Organization section's tiles stay exactly as they are; never remove a capability the owner asked for; never build beyond the request; no company names, colours or shapes in code; every new text in French and Spanish (WORDS, PATS); tokens via tools/tokens.py; twins changed together (the page's cleaner and its strict copy in functions/api/store.js); only targeted checks (never the full walk).
Steps before the one you are given are built, checked and pushed (their status lines in section 10 say so); build on them as they are.
Hallucination guard: say only what you have verified by reading code or running it; if something is not done, say so plainly.
Testing rule (the owner, 10 December 2026: "I think testing with every slide for every step is unnecessary. If it works on one slide, it should work on any slide"; chosen: "Yes, and a lighter checker too"): test ONE example of each DISTINCT case the step touches (each kind of slide or object that goes through different code), never every instance of the same case; languages and window widths only when the step adds words or changes layout, then one representative check (not every combination); light and dark only for screens the step changes; every transition, every page of a deck or every combination only where the step changes exactly that. The exhaustive sweep is S16's full walk, once.
Lighter still (the owner, 10 December 2026, observation 32: "keep testing light because I will anyway test and give the feedback"; chosen "Quick check only"; this OVERRIDES any longer list of checks below or in the plan): the BUILDER runs the unit tests, \`python3 tools/tokens.py --check\`, the step's OWN new walkthrough block once (no older blocks unless the step changed their code path so they would break: then only those), and looks once at each screen it changed (light; dark only where colours changed; a phone only where layout changed). The CHECKER is a QUICK read, about twenty minutes: build clean, unit tests, tokens, the step's own block once, and a read of the diff for REAL faults only (something that breaks, crashes, loses what a user kept, a broken test script, a key or control that does the wrong thing, something the owner asked for that is missing); it fixes those alone; a small cosmetic point is listed as a minor problem for the owner, NOT fixed; it reruns only the block the fix touched. The full walk stays for S16.`

const STEP_REPORT = { type: 'object', properties: {
  step: { type: 'string' }, done: { type: 'boolean' }, summary: { type: 'string' },
  commits: { type: 'array', items: { type: 'string' } }, checksRun: { type: 'array', items: { type: 'string' } },
  decisions: { type: 'array', items: { type: 'string' } }, leftUndone: { type: 'array', items: { type: 'string' } },
}, required: ['step', 'done', 'summary', 'commits', 'checksRun', 'decisions', 'leftUndone'] }

const VERDICT = { type: 'object', properties: {
  pass: { type: 'boolean' }, pushed: { type: 'boolean' }, rounds: { type: 'integer' },
  fixed: { type: 'array', items: { type: 'object', properties: { what: { type: 'string' }, how: { type: 'string' }, commit: { type: 'string' } }, required: ['what', 'how', 'commit'] } },
  problems: { type: 'array', items: { type: 'object', properties: { what: { type: 'string' }, where: { type: 'string' }, severity: { type: 'string', enum: ['blocker', 'major', 'minor'] } }, required: ['what', 'where', 'severity'] } },
  checks: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, result: { type: 'string' } }, required: ['name', 'result'] } },
}, required: ['pass', 'pushed', 'rounds', 'fixed', 'problems', 'checks'] }

const build = (s, extra) => `${COMMON}

YOUR STEP: ${s.id} of docs/plan-editor.md section 10 (find "**${s.id}." there). Build exactly that step, as the plan describes it, with its checks. If section 10 has no "**${s.id}." yet (S11b, S11c, S13a, S13b, S12b, S12c, S12d, S6b, S6c, S13c, S14b, S14c were added by the owner on 10 December 2026), FIRST write the step's section there, in the plan's own form (what it builds, its checks, what the owner sees), from its observation (S11b: 14; S11c: 17; S13a and S13b: 12, splitting the plan's S13 between them as observation 12 says; S12b: 24a, 24f, 27 and 28; S12c: 24c and 24e; S12d: 24d; S6b: 24b's smart guides and same-size snapping; S6c: 24b's connectors; S13b and S13c: observation 31 divides observations 12 and 30 between them; S14b and S14c: 25) and the plan's sections 1 to 9, and add its row to the plan's order; then build it. Where the plan leaves a choice, take the recommended one and add a row to section 12 of docs/plan-editor.md. When done, mark the step in section 10 with a line "Status: built (<date>)" and what the owner can now see; write the step's rules into its area's files: the full text in docs/reference/<area>.md and the rule in one line in .claude/rules/<area>.md (only paths: as front matter, under 200 lines; never into CLAUDE.md, which stays at or under 150 lines; a new area is two new files and a row of CLAUDE.md's table; a line reworded or removed on purpose goes into tests/rules/retired.txt, tests/test_rules.py checks it), and update the docs the step changes, so they describe the code as it is. Build the site (\`python3 -m engine build\`; the main company only: the second test company is deleted from the codebase, observation 10), run \`python3 -m unittest discover -s tests\`, \`python3 tools/tokens.py --check\`, the step's NEW or changed walkthrough blocks once with tools/check-block.js on site/index.html only (write the new blocks the plan names; the checker runs the rest), and look at the screens you changed (Playwright, light and dark, deviceScaleFactor 1) against the mock. Commit in small commits with site/ rebuilt; every commit message ends with ONE line, the Claude-Session line this session's system reminder gives for commits, and nothing else (no Co-Authored-By line, no model name in a commit, a document or code: the owner's rule):
<the Claude-Session line>
Do NOT push (the checker pushes after it passes). Do not merge anything.${extra ? '\n\n' + extra : ''}`

const check = (s, rep) => `${COMMON}

You are the independent CHECKER of step ${s.id} of docs/plan-editor.md (find "**${s.id}." in section 10). The builder reported: ${JSON.stringify(rep)}.
Do not trust the report: verify. 1) \`git status\` clean and \`git log\` shows the step's commits. 2) Build site/ fresh (\`python3 -m engine build\`; the main company only: the second test company is deleted from the codebase, observation 10); \`git status\` must stay clean (site/ committed up to date). 3) Run \`python3 -m unittest discover -s tests\`, \`python3 tools/tokens.py --check\`, \`node tools/check-store.mjs\` if store.js changed, and every walkthrough block the step names (and the blocks of what it touched) with tools/check-block.js on site/index.html only. 4) Read the diff of the step (git diff of its commits) against the plan's step and the owner's items bb and cc: is everything the step promises built, nothing beyond it, no capability lost, dashboards/studio/presenting/section tiles untouched (run the blocks "The studio frame" and "Making things by hand" on site/index.html if views/lib/widgets/ or the studio in shell/ (bar.js) changed), French and Spanish present, no raw values in stylesheets, no company names in code. 5) Look at the changed screens (Playwright screenshots, light and dark) beside the mock's screens in docs/history/build-editor/mock/: premium, Madav, smooth, panel text well set.
6) If anything fails, FIX IT YOURSELF (the owner chose this on 9 December 2026: the checker fixes what it finds, at most ONE round since 10 December 2026: the owner chose a lighter checker, "Yes, and a lighter checker too"). A round: verify each problem first (if one is truly not a problem, say why); fix every one at its cause, never by weakening or skipping a check; record any choice you take as a row of section 12 of docs/plan-editor.md and keep the area's files (.claude/rules/<area>.md and docs/reference/<area>.md) and the docs true to the code; rebuild site/; commit in small commits with site/ rebuilt, every message ending with ONE line, the Claude-Session line this session's system reminder gives for commits, and nothing else (no Co-Authored-By line, no model name):
<the Claude-Session line>
Then check AGAIN with fresh eyes, as if someone else had made the fix: the unit tests, tokens, every block of the step and of what the fix touched on site/index.html, and the screens the fix changed (a fix that breaks something else is the commonest fault: look for it). At most ONE such round. 7) When everything passes (after zero or one round), \`git status\` clean, run \`git push -u origin claude/charming-clarke-hi2dzl\` (retry up to 4 times with backoff on a network error) and set pass=true, pushed=true. If it still fails after the one round, do NOT push: pass=false, pushed=false, and list each problem left precisely (what, where: file and function or block, severity), with what you tried; commit whatever partial fix is sound, so the checkout is clean. Report rounds (0 or 1) and every problem you fixed (what, how, its commit).`

// One step per session (the owner, 10 December 2026: "we should not continue one session for a very, very long time"; chosen:
// "one session per step"). args: { from: "S9" } builds and checks S9 alone; { from, count: n } n steps; { check: "D2" } runs only
// the checker of a step whose build is committed (its builder's report is read from the step's commits by the checker itself).
const A = args || {}
if (A.check) {
  const s = STEPS.find((x) => x.id === A.check)
  if (!s) return [{ step: A.check, status: 'no such step' }]
  phase('Check')
  const verdict = await agent(check(s, { note: 'The builder\'s report is not at hand (a new session): read the step\'s commits (git log) and its status line in section 10 instead; uncommitted or half-finished checker work of an earlier session may be described in docs/handoff.md, "Start here".' }), { label: 'check:' + s.id, phase: 'Check', effort: 'xhigh', schema: VERDICT })
  const ok = !!(verdict && verdict.pass && verdict.pushed)
  log(s.id + ': ' + (ok ? 'checked and pushed' : 'not passed'))
  return [{ step: s.id, status: ok ? 'checked, pushed' : 'NOT passed', verdict }]
}
const FROM = A.from || 'S1'
const TODO = STEPS.slice(Math.max(0, STEPS.findIndex((x) => x.id === FROM))).slice(0, A.count || 1)
log('Steps to build: ' + TODO.map((x) => x.id).join(', '))
const results = []
for (const s of TODO) {
  phase('Build')
  let rep = await agent(build(s), { label: 'build:' + s.id, phase: 'Build', effort: s.effort, schema: STEP_REPORT })
  if (!rep) { log(s.id + ': the builder returned nothing; stopping'); results.push({ step: s.id, status: 'builder failed' }); break }
  phase('Check')
  const verdict = await agent(check(s, rep), { label: 'check:' + s.id, phase: 'Check', effort: 'xhigh', schema: VERDICT })
  const round = verdict && verdict.rounds ? verdict.rounds : 0
  const ok = !!(verdict && verdict.pass && verdict.pushed)
  results.push({ step: s.id, status: ok ? 'built, checked, pushed' : 'NOT passed', rounds: round, report: rep, verdict })
  log(s.id + ': ' + (ok ? 'built, checked and pushed' : 'not passed after ' + round + ' fix rounds'))
  if (!ok) break
}
return results
