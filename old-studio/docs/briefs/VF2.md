# VF2: the downloaded page shows what the app shows (F496, F516, F687, F419, F527, F686, F659, F660, F450, F416, F414, F643, F642, F627, F628, F651)

Written 26 December 2026 by the coordinator (`session_01R7sWULyzk9zQSTWaUZT93o`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; `.claude/rules/viewer.md` and its reference; the text of #1309 (VF1) with its reviews; `tools/filters-file.js`; the points themselves in `tests/points.json`: their `today` says how to see the fault, their `good` what must be seen.

## Done when, in this order; each may be a head that merges by itself
1. **What is wrong or missing**: F496 (a press filters nothing on a dashboard of several sources), F419 (a linked table shows other rows), F527 (a bar of 0 is left out), F516 (level, order and colours put away are not shown), F686 (no change on the month before), F450 ("undefined 15").
2. **The order and the names**: F659, F660, F414, F416, F651.
3. **What stands still or cannot be reached**: F643, F642, F627, F628.
4. **F687**: liquid, notes, then and now, at rest and with the notes.

One rule for the app and the page, never a second counting in the page: what the app works out is asked of the same code (`PORTAL.filters.own` is the model). Each is compared with the app side by side by `tools/filters-file.js`, with a dashboard and a presentation, no network, English, French and Spanish.

**What stood before**: what was kept on `main` opens as it was, and nothing a person can do today goes away. A fault that is gone on `main` already is shown to be gone and named, not built again.

## Your branch, files and numbers
Branch `claude/step-vf2`, from `main`. Yours: `templates/viewer.js`, `engine/build/slice.py`, `engine/build/lean.py`, `templates/filecut.js`, `filelook.js`, `fileplay.js`. PC1b (#1335) and CP1b (#1333) change about ten lines of `viewer.js` each: look at them on their branches. CP1b holds the charts' drawing in the widgets, HF13 `persist` and `init` of `widgets/kpi.js`; FN2 a line of `slice.py`. A file another step holds is asked for through the coordinator, never touched on your own. Decisions 10155 to 10162.

## Report
Say the step back first, in at most ten lines, with an answer worked out beforehand for each point and what is unclear; then carry on with what waits for no answer. A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11; a press for each point in `tests/points.json`, red on `main`; the walk's blocks and the unit tests of what you touched (never the whole suite or the full walk: `docs/briefs/JOIN.md`); the Help in three languages where a person does something new; how the owner can check it, in the app's own button names; under "Decided here" every choice of yours. **A head that could merge by itself as early as it is ready**, wrong figures first. `docs/points.md` stays as `main` has it. No ceiling is raised. Nothing from outside; no other program's look, words, icons or layout.
