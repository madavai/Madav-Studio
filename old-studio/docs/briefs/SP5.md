# SP5: How to is a measured case (observation 476, step 5 of 5)

You are a worker of section 17 of Madav Studio, step SP5, started by section 17's coordinator, part 11 (session_01AxkzwXMnNBXCFzsqpGqsbz). Read AGENTS.md ("Everyone" and "Worker": those are your rules) and CLAUDE.md, then docs/handoff.md (the status; you never edit it), then observation 476 in docs/observations.md WHOLE, docs/briefs/OB476-analysis.md WHOLE (the nine causes; part 4, the five steps; part 6), and the records of the steps before you, docs/briefs/SP1-build.md, SP2-build.md and SP3-build.md, above all their parts "What it means for the next steps". The rule files of the paths you touch load by themselves; read the part of `docs/reference/<area>.md` you change before changing it.

## The step: the FIFTH of the five (the analysis, part 4, row 5; cause 8), and only it
**The rule: "How to is a measured case: its opening, a tab click, an opening again and its stillness have ceilings in `tools/perf/budgets.json`", so "it cannot come back unseen".**
1. The budgets hold COUNTS, never times (`tools/perf/budgets.json`, its opening text). The counts to hold, on the example's largest dashboard (How to, 93,781 rows), as the records of SP1 to SP4 name them: the passes of an opening after a fresh load and in a browser opened again, of a tab not seen and a tab seen before; the tiles drawn in the click's own task; the boards drawn an opening (1) and of dashboards that do not show (0); the alerts and stories read; the frames and layouts at rest. Set each new ceiling at what is measured now with the house's usual room, said in the record: these are NEW lines, so setting them is the step itself; no existing ceiling is raised.
2. It must run in the unit suite without making it much longer (the suite is 15 minutes): measure what it adds and keep it under about a minute; `tools/perf/large.js` stays the tool for the times.
3. Run `large.js 900` and `1500` once at the end and write the final table of the whole series (before SP1, after SP4) into the record, against the owner's ceiling "No freeze over 0.2 s", saying plainly where it is reached and where not.
4. **`tests.test_budgets` has failed for days on one line: `dash.addBlock`, `cube0` and `sums` 18 over 16** (a block added to a dashboard asks two passes more than its ceiling). Find what asks the two (which merge brought them: `git log` of `tools/perf/budgets.json` and a build of an older main), and mend it at its cause, so the suite is green; never by raising the ceiling. If the two are needed, write me why.
5. **Not built, decided by the coordinator on the owner's word of 23 December ("I will go with your recommendations")**: the built-in pages keep their board when a figure of theirs is asked elsewhere (SP2's question: it only moves the work and would raise three ceilings; those pages leave in the cleanup); 300 answers are kept a record (SP3's question).

6. **From SP4's worker**: How to at rest can be held at 0 frames, 0 timers and 0 layouts from about five seconds after a tab is drawn (the notices' three pulses have an end). Until #853 is on main, begin your branch on `claude/s17-CL5a` (it holds SP3, SP4, FX12 and the moved walk blocks).

## What leaves the app soon (the owner, 23 December 2026, observations 477 and 478, "With the cleanup at the end")
Needs attention with everything about out of range (the alerts, the red and amber marks, a KPI's ranges, and by the coordinator's decision what lives on them: a tile's breathing, beating and trembling, `hl-*`, and the weather of the business, `wx-*`), Review, Tell it as a story, Follow one thing. Spend nothing on them alone: where your one rule covers them by itself, good; no work of their own.

## Bounds
- One engine (`.claude/rules/everywhere.md`, `kpi.md`): one rule for slides, dashboards, the home and a downloaded file; no rule that tests a surface or a page's name.
- The table's files and the data build's files are not yours (`docs/handoff.md`, "Running"); name to me what you find there. EN steps work beside you and change only the lines of their kind (small cards, lists to tick, a chart's options, one drag): merge `origin/main` often.
- A ceiling of `tools/perf/budgets.json` is the owner's: never raise one (a new count of yours is a new line, see your step). `beforeAppKB` is 6,430 KB (`.claude/rules/build.md`).
- Rule files `kpi.md`, `canvas.md`, `editor.md` stand at 199 lines: add no line there; run `tests.test_rules` after every merge of main.
- Decisions 5705 to 5707 are yours: `docs/adr/5705-<name>.md` and its row in `docs/adr/index.md`. The record: `docs/briefs/SP5-build.md`.

## Checks (the skill `check-step`; never the full walk)
- `python3 -m engine build` leaves `git status` clean after you commit `site/`; `python3 tools/tokens.py --check`; the `tools/check-*.mjs` of every file you touched; `node tools/perf/budget.js` and `node tools/perf/still.js` (say every count that moved); the four exact checks `quick` if you touch how a figure is worked out (you should not).
- Your own walk block `// ---- SP5: ... (observation 476 ...)` in `tools/check-served.js` (named in `tools/walk-app.json` too if it can run on the app's page), on `.test/index.html` and `site/index.html`; it must fail on main's built page.
- SP1's, SP2's and SP3's blocks on both pages, and the neighbours of what you touch, each alone, on `.test/index.html` (list them with their counts). Known to fail on main and not yours: the walk's Y3, RN1c on a phone, the Hand chip; `tests.test_budgets` (`dash.addBlock` 18 over 16), `tests.test_split` (flaky).
- The whole unit suite once before you report (about 16 minutes; never two at once).
- Screens looked at, light, dark and at 390.

## How you work
- Your branch: `claude/s17-SP5`. Merge `origin/main` before your first commit and again before you report (after a merge of main that changes `site/`: `rm -rf site && git checkout origin/main -- site`, rebuild, `git add -A site`; `node --check tools/check-served.js`; count the walk's block headers against both sides).
- Open a DRAFT pull request into main with `gh api` (only `gh api` works for GitHub here), mark it ready when the checks pass (`gh api -X POST repos/dtckit/dtckit/pulls/<n>/ccr/ready_for_review`). Never merge, never publish, never speak to the owner, never edit `docs/handoff.md`, the handoff files or `docs/observations.md`.
- A choice that is the owner's goes to me as a question, the recommended answer first; carry on with what does not depend on it.
- Report to me when done or blocked: one message with `send_message` to session_id "@parent": what was built and where to try it, the tables, the checks with their counts, what changed in shared files, the decisions taken, the calls for the owner, the limits.