# SP4: animations without end only for what is in view (observation 476, step 4 of 5)

You are a worker of section 17 of Madav Studio, step SP4, started by section 17's coordinator, part 11 (session_01AxkzwXMnNBXCFzsqpGqsbz). Read AGENTS.md ("Everyone" and "Worker": those are your rules) and CLAUDE.md, then docs/handoff.md (the status; you never edit it), then observation 476 in docs/observations.md WHOLE, docs/briefs/OB476-analysis.md WHOLE (the nine causes; part 4, the five steps; part 6), and the records of the steps before you, docs/briefs/SP1-build.md, SP2-build.md and SP3-build.md, above all their parts "What it means for the next steps". The rule files of the paths you touch load by themselves; read the part of `docs/reference/<area>.md` you change before changing it.

## The step: the FOURTH of the five (the analysis, part 4, row 4; cause 7), and only it
**The rule: "Animations without end run only for what is in view, and move without laying the page out."** Today a dashboard at rest is busy 1.3 to 1.6 s of every 5 s, with 300 layouts and 300 style passes (one a frame); with its 18 running animations paused: 0.33 s and 1 layout.
1. **One watcher for every animation that has no end** (CSS `infinite`, and any loop of frames or timers: living blocks, matter, sketches, what plays by itself): it runs while its thing is in view and the page shows, stands still otherwise, and goes on where it stood. One rule, one place, for a dashboard, a slide, the home and a downloaded file; the motion's own rules (reduced motion; the presenter's hold, K and R; a slide's Play) stay as they are and win.
2. **What moves, moves without a layout**: `transform`, `scale`, `rotate`, `opacity` alone; find which of today's animations lays the page out each frame and why (a layout a frame came with them), and mend it so the look is the same. "Each animation's look is checked again by eye": pictures before and after.
3. Measure first and after with `node tools/perf/large.js 900` (its line "Leaves How to alone") and `tools/perf/still.js`; say what is still busy at rest and why.

## What leaves the app soon (the owner, 23 December 2026, observations 477 and 478, "With the cleanup at the end")
Needs attention with everything about out of range (the alerts, the red and amber marks, a KPI's ranges, and by the coordinator's decision what lives on them: a tile's breathing, beating and trembling, `hl-*`, and the weather of the business, `wx-*`), Review, Tell it as a story, Follow one thing. Spend nothing on them alone: where your one rule covers them by itself, good; no work of their own.

## Bounds
- One engine (`.claude/rules/everywhere.md`, `kpi.md`): one rule for slides, dashboards, the home and a downloaded file; no rule that tests a surface or a page's name.
- The table's files and the data build's files are not yours (`docs/handoff.md`, "Running"); name to me what you find there. EN steps work beside you and change only the lines of their kind (small cards, lists to tick, a chart's options, one drag): merge `origin/main` often.
- A ceiling of `tools/perf/budgets.json` is the owner's: never raise one (a new count of yours is a new line, see your step). `beforeAppKB` is 6,600 KB.
- Rule files `kpi.md`, `canvas.md`, `editor.md` stand at 199 lines: add no line there; run `tests.test_rules` after every merge of main.
- Decisions 5700 to 5704 are yours: `docs/adr/5700-<name>.md` and its row in `docs/adr/index.md`. The record: `docs/briefs/SP4-build.md`.

## Checks (the skill `check-step`; never the full walk)
- `python3 -m engine build` leaves `git status` clean after you commit `site/`; `python3 tools/tokens.py --check`; the `tools/check-*.mjs` of every file you touched; `node tools/perf/budget.js` and `node tools/perf/still.js` (say every count that moved); the four exact checks `quick` if you touch how a figure is worked out (you should not).
- Your own walk block `// ---- SP4: ... (observation 476 ...)` in `tools/check-served.js` (named in `tools/walk-app.json` too if it can run on the app's page), on `.test/index.html` and `site/index.html`; it must fail on main's built page.
- SP1's, SP2's and SP3's blocks on both pages, and the neighbours of what you touch, each alone, on `.test/index.html` (list them with their counts). Known to fail on main and not yours: the walk's Y3, RN1c on a phone, the Hand chip; `tests.test_budgets` (`dash.addBlock` 18 over 16), `tests.test_split` (flaky).
- The whole unit suite once before you report (about 16 minutes; never two at once).
- Screens looked at, light, dark and at 390.

## How you work
- Your branch: `claude/s17-SP4`. Merge `origin/main` before your first commit and again before you report (after a merge of main that changes `site/`: `rm -rf site && git checkout origin/main -- site`, rebuild, `git add -A site`; `node --check tools/check-served.js`; count the walk's block headers against both sides).
- Open a DRAFT pull request into main with `gh api` (only `gh api` works for GitHub here), mark it ready when the checks pass (`gh api -X POST repos/dtckit/dtckit/pulls/<n>/ccr/ready_for_review`). Never merge, never publish, never speak to the owner, never edit `docs/handoff.md`, the handoff files or `docs/observations.md`.
- A choice that is the owner's goes to me as a question, the recommended answer first; carry on with what does not depend on it.
- Report to me when done or blocked: one message with `send_message` to session_id "@parent": what was built and where to try it, the tables, the checks with their counts, what changed in shared files, the decisions taken, the calls for the owner, the limits.