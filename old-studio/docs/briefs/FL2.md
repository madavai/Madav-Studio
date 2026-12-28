# FL2: sort and filter the sheet of a data source (D39, B25, D38, D35, D36, D40, D41)

Written 26 December 2026 by the coordinator (`session_01R7sWUMB9idSyXtmAGEvnGj`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; `docs/briefs/FL1.md`, whose rules you call, and the mock the owner approved, `docs/briefs/mocks/filters.html`; `.claude/rules/filters.md`, `data-sheet.md`, `data-look.md` and `data-page.md` with their references; the points themselves in `tests/points.json`: their `today` says how to see the fault, their `good` what must be seen.

## Done when, in this order; each may be a head that merges by itself
1. **Days (D39, B25)**: a column of days is filtered by the ready times that move on by themselves, and from one day to another, picked on a small calendar or typed; both ends count. On the sheet and on a dashboard; without days in the data it says months.
2. **Conditions (D38)**: under the ticks of a heading's filter the conditions of the one rule `PORTAL.filters`, laid by `PORTAL.filterways`, as on a dashboard. Never a second list of conditions beside `templates/filters.js`; what the rule lacks (ends with, between) is taught to it there and so stands on a dashboard too.
3. **Several levels (D35)** and **an order of one's own (D36)**: first by, then by, dragged; My own order kept with the column and followed by the sheet, a chart, a table and a filter's list, also after a newer file, with a new value at the end and said.
4. **Colour and one value (D40)**, then **kept and named (D41)**: the filter and the order are there after a reload, named views one press away, and no dashboard on the source changes by them.

An order or a filter to look at moves no row, changes no figure and no formula (DY1, F691; what counts places is F713, not yours). Write your page of cases first and send it: days with words among them, the end of a month, a week over the new year, 29 February, blanks, per cents, money, names that tie, 250,000 rows. Everything by finger at 390 too.

**What stood before**: what was kept on `main` opens as it was, and nothing a person can do today goes away. A fault that is gone on `main` already is shown to be gone and named, not built again.

## Your branch, files and numbers
Branch `claude/step-fl2`, from `main` with group 4 in it. Yours: `templates/filterways.js`, `grid.js`, `gridsheet.js`, `sheetface.js`, `views/data.js`. `templates/filters.js` is shared: VF2 (#1340) and SW2 (#1339) change what goes into a downloaded page there; add your kinds in functions of your own. RD1 (#1337) holds `ingest.js` and lines of `shell/documents.js`; OUT works beside you in the downloads of `sources.js` and at the foot of `views/data.js`; CP1b (#1333) holds the charts' order in the widgets (`order.js`): My own order is asked of it by one function, tell the coordinator which. A file another step holds is asked for through the coordinator, never touched on your own. Decisions 10171 to 10180.

## Report
Say the step back first, in at most ten lines, with an answer worked out beforehand for each point and what is unclear; then carry on with what waits for no answer. A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11; a press for each point in `tests/points.json` with its `ends` and the reason for each end left out (`left`), red on `main`; the walk's blocks and the unit tests of what you touched (never the whole suite or the full walk: `docs/briefs/JOIN.md`); the Help in three languages where a person does something new; how the owner can check it, in the app's own button names; under "Decided here" every choice of yours. **A head that could merge by itself as early as it is ready**, wrong figures first. `docs/points.md` stays as `main` has it. No ceiling is raised. Nothing from outside; no other program's look, words, icons or layout.
