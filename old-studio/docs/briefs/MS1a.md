# MS1a: one data source with several tabs, from a file of several sheets (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-ms1a`. Decisions 9616 to 9631. First of two parts: **MS1a** the tabs, how such a source is kept, brought in, shown, drawn from and kept up by a newer file; **MS1b** (another step, its brief after this one) the file's formulas kept live, also between tabs. Read `docs/handoff-data.md` ("CAPTURED FOR THE BACKLOG: A BROUGHT FILE WITH FORMULAS AND WITH SEVERAL SHEETS", whole), `docs/briefs/DA.md` ("How a worker works with the coordinator"), `docs/briefs/TE2d.md`, `docs/briefs/FS2.md`, the rules `data.md`, `data-page.md`, `data-make.md`, `data-sheet.md`, `data-formula.md`, `ingest.md`, `everywhere.md`.

## The owner's words (23 December 2026)

"In bring your own files, it can be a single-sheet file, a multi-sheet file, or a file with formulas. Let's make sure we cater to that very well." "I don't want to overcomplicate. I want to keep things simple, or within the data source, we have different tabs, which are nothing but multiple data sources inside a data source." Chosen: **"One data source with tabs"** (one tile in the list; inside, a tab a sheet, each a full table with its own columns, checks and look; a newer file refreshes all its tabs; a chart says which tab it draws from). And: "We need to handle all of these situations, error handling, and use cases very, very well, with consistency and zero errors."

## Before any code: the design, sent to the coordinator

Two things, in one message, then carry on with what does not depend on the answer:

1. **How it is kept.** Recommended: a tab is what a data source's record is today, kept as one, with its place under one owner (the source: name, file, the order of its tabs); so kinds, checks, looks, parts, the store's rule, formulas by headings between sources (FS2), charts and `usedBy` work on a tab without a second way of anything. Say what in the code speaks against it, if something does, and what a data source with one tab looks like (exactly today's: no migration, no tab shown).
2. **The table of cases**, as values a check reads (`tests/sheets_cases.json`), each with what the app does and what the reader is told in kind words (D-4): one sheet; two; fifty; more than the browser has room for; an empty sheet; one of charts alone; one without a table; a hidden sheet; a hidden row or column; a title over the table; merged headings; a total row; two sheets whose names differ by capitals alone; a very long name; a name with signs; a sheet of 250,000 rows beside small ones; a newer file with a tab more, a tab fewer, a tab renamed, the tabs in another order, a tab's columns changed; a file of one sheet replaced by one of three, and back; a file that cannot be read halfway through; the same download brought in again. MS1b adds the formulas' cases to the same table.

## What the owner sees

- **Bringing in a file of several sheets** (New data source, Upload, a drop, a folder, a drive: the one way): the window that today says "Each sheet that holds a table can become a data source of its own" (`pgSheets` of `templates/shell/documents.js`) makes **one data source with a tab a sheet**: each sheet that holds a table with a tick, ticked; one without says why; the name once. Making a source of each sheet instead stays possible in the same window (never a capability removed), as the second choice.
- **On its page: the tabs stand at the foot of the sheet**, as in the best spreadsheet program: the tab in hand lit, a press changes the sheet in place (nothing else moves; the column's card shuts), arrows when they do not fit, their list; by the keys as there. In Edit: rename in place (`PORTAL.inplace`), move by dragging, add an empty tab, copy, take out (said with Undo; one that something reads says what). One tab: no row of tabs, but a small plus where Edit is on.
- **One tile in the list and on the home**, with the count of its tabs; About says each tab with its rows; health is the worst of its tabs and says which.
- **A chart, a dashboard's table, a slide's chart, a filter, a formula's "By headings" and the search** offer the tabs under the source's name ("Sales 2026 · Orders") and say which tab a chart draws from. A source of one tab reads as today.
- **A newer file refreshes every tab by its sheet's name**; a renamed sheet whose columns are the same is offered as the same tab, never guessed in silence; a sheet that is new is offered; one that is gone keeps its last rows and says so.
- **Download** gives one workbook with all its tabs, or this tab alone.
- Deleting the source deletes its tabs; "in use" is the source's when any tab is.

## How

- No second drawing of a sheet, no second reader (`PORTAL.ingest` `sheets` reads them already), no second list. The tabs' row is one small file of its own, called by the page; it knows nothing of a source's rules.
- At volume a tab not in hand costs nothing: its rows are read when it is opened (as a source's are, DA3p2b). Counts in `sheet.*` and `data.*` of the budgets.
- In work beside you: PV1 (#910), TE4a (#903), PV5 (#938), NE1 (#940: New data source's window and `documents.js` about 540 to 760, `PORTAL.shell.pages.startEmpty`), section 17's CL8 (`shell/documents.js`, `sources.js`) and CL9 (`ingest.js`): take `main` in often; tell the coordinator before a line of a function CL8's or CL9's brief names.
- The home's tile and `views/home.js`: section 17 has a step coming there (observations 483, 484): keep to the tile's count and words.
- One Edit (OE1), the column's card (CC1) and the one panel (OE2) are other steps.

## Checks

`tools/check-tabs.mjs` (new, in `tests/`): the table of cases, each read, kept, drawn, refreshed and downloaded again. The walk's block "MS1a: …": a workbook of four sheets brought in, the tabs by mouse and keys, rename, move, add, copy, take out with Undo, a chart from the second tab, a formula from tab to tab by its headings, a newer file with a tab more and one fewer, the download brought in again, a source kept on today's `main` opened unchanged; light, dark, 390 px. `check-sources`, `check-store`, `check-parts`, `check-cells`, `check-sheetface`, `check-core`, `check-register`, `check-help`, tokens, build, all unit tests; the blocks of the steps you touch. By hand with a real mouse.

## Done when

Rules and Help written. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator with pictures (light, dark, 390 px). Do not merge.
