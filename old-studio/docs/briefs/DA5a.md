# DA5a: checks on a data source, the issues and its health (the worker's brief)

Written 22 December 2026 by the data build's fourth coordinator (`session_01AxkzwZz5yHTn9shkD6jDft`). The first part of DA5
(`docs/briefs/DA.md`, "DA5. Checks, the health and the mark"; `docs/plan-data.md` A4's row DA5; the mock
`docs/briefs/mocks/data-journey.html`, moments 4, 7 and 8). Read `AGENTS.md` (your role: worker), `CLAUDE.md`, the rule files
`.claude/rules/data.md` ("One profile of a table", "One grid", "The build's ways", "Volume and speed"), `data-page.md` ("A
column's card and Make a chart", "A data source's own page"), `everywhere.md`, `checks.md`, `docs/briefs/DA.md` ("How every
step is built", "How a worker works with the coordinator") and the sections of DA1a, DA3e and DA4c1 under "Steps built" in
`docs/handoff-data.md`. Decisions 9230 to 9239. Runs on Fable.

## The owner's words this step carries out

- Observation 59 (h): "bad data is marked, never blocks"; friendly, never "just a screen of cells".
- 20 December 2026: checks, profile and the cleaning steps are core to data alone: **no row of Admin Control, no switch**;
  "Facts and checks in Data Factory" (a dashboard's About this data stays word for word as it is).
- 22 December 2026 (D-21): "Keep it simple and easy for the user to use it."; nothing of a dashboard is offered on a data
  source's window. "Avoid the user typing": a check is picked, never written.
- D-7: no stop on rows; 250,000 rows by 12 columns answers at once, guarded by counts.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

1. **On a data source's page, the head says its health in one calm chip**: "All checks pass" or "2 checks found something"
   (`#ds-health`, beside the state's line; no ring, no per cent unless it reads plainly). A click opens the one side panel
   (`PORTAL.shell.dock("ds-card")`, `PORTAL.panel.build`) on a card **Checks**.
2. **The card Checks lists what the app proposes from the profile, each a line in plain words with a switch**, already
   worked out before it is kept: "Order ID is never empty", "Order ID has no value twice", "Channel is one of 4 values",
   "Revenue is between 0 and 12,400", "Order ID looks like SO-000000", "Order date is a date". Six kinds: given, unique,
   in a list, between, a pattern, a date. A proposal is offered only where the profile supports it (a key column: unique;
   a grouping of few values: in a list; a figure: between its smallest and largest; a pattern most values share). A check
   switched on is kept with the source; one that finds something says how many rows ("14 rows") with **Show them**.
3. **Show them filters the page's own grid to those rows** (the grid's own filter by a column's key; a chip says the check
   and its cross lets it go); nothing is changed, nothing blocks.
4. **A column's card (DA3e) gains the same lines for its column** (the section Checks under Profile), and the column's head
   in the grid wears its health in the slot the grid keeps for it (`.gd-b`: quiet where all pass, the house's amber where
   a check found something; its hover says what).
5. **A newer file runs the kept checks again** (they are values kept with the record); the chip and the counts follow.

Not in this part (DA5b, DA5c): the health on the home's tile, Needs attention's "In the data", About this data reading the
issues, the mark on a chart (`datamark`) and its row of Admin Control. Build none of them.

## What to build, rules first

- **`templates/datarules.js`, `PORTAL.datarules`** (pure: values in, values out; no page, element or clock):
  `KINDS` (the six, their words through the app's words), `clean(checks)`, `propose(profile, cols)` -> checks as values
  (`{ id, kind, col, ... }`), `check(table, checks)` -> the issues (`{ id, n, rows }`: the rows by index, read once a
  column), `health(issues)` -> `{ pass, found }`, `say(check)` and `found(issue)` the words. It asks the one profile
  (`PORTAL.profile.of`, asked once through the ledger's `once`) and never reads a table for facts itself; lines twice stay
  `PORTAL.ledger.twice`. `tools/check-datarules.mjs` run by `tests/test_datarules.py`, on Brenvo's files
  (`sample/brenvo/files/`) and the untidy files of `tests/messy.py`, written and passing before any screen code. Read in
  the shell after `profile.js`, between the app's marks (not in a downloaded file).
- **Kept as values**: the record's `checks` (the list switched on), carried by `PG_CARRY` (`templates/ingest.js`), so a
  newer file, Back up and the workspace carry it; a record kept before has none and reads as before (no migration).
  `PORTAL.sources.record` gives `checks` and, where the rows are in, `health`; `PORTAL.sources.column` gives the column's.
- **One act of the shell** (`templates/shell/documents.js`: `pgChecks(id, list)` through `PORTAL.shell.pages.checks`), kept
  by `pgSave`, followed by `pgFresh` (no reload); the page stays.
- **The screen** in `templates/views/data.js` (the card's rows for `PORTAL.panel.build`, the chip, Show them through the
  grid's own filter rule `PORTAL.grid.clean`/`order`: grow it by a filter of row indexes if it has none, pure, checked in
  `tools/check-grid.mjs`) and the head's slot `.gd-b` in `templates/grid.js`.
- **Volume**: the checks are worked out once when the page's rows are in and after a save, never at a scroll, a sort or a
  key; a budget step `data.checks` in `tools/perf/budgets.json` (at 250,000 rows by 12 columns: each checked column read
  once, `profile` asked once), counted by `PORTAL.ledger.did`.
- Help (`templates/help/manual.json`, `tests/help_steps.json`), the three languages, the rules in full in
  `docs/reference/data.md` and one line each in `.claude/rules/data.md` (it has room; `data-page.md` has almost none),
  `docs/plan-data.md` A4's row DA5 marked "DA5a built", its own walk block "DA5a: checks on a data source".

## What not to do, and who else is in these files

- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`,
  `templates/brand.js`. No row in `templates/register.json`. Nothing changed on a dashboard; `quality()` and `dictOf()` of
  `reading.js` stay as they are (DA5b).
- **Section 17's FC1** is moving the Formula card out of `templates/views/data.js`: never touch `fcSec`, `FC`, `fcLoad`,
  `fcWait`, `fcNext`, `fcPut`, `fcPrev`, `fcWords`, `fcGet`, `fcCtxSet` or the lines that call them.
- **DA3p2d's second part** (`claude/da-da3p2d`) changes the grid's read mode (`rowsOf`, the drawing of rows), a record's
  tile and a dashboard's opening; **DA4a3** (#704) the sheet (`sheetEdit`, `templates/cells.js`, `edit()` in `data.js`,
  `pgRetype`, `pgSheetSoon`); **DA3d3** (#701) `brOpen`, `pgAsk`, `pgDash`, `templates/shell/templates.js`. Keep to
  functions of your own; in `grid.js` only the head's slot and the one pure filter rule. Merge `origin/main` before your
  first commit, when the coordinator says one of them merged, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `node tools/check-datarules.mjs`,
`check-profile`, `check-grid`, `check-sources`, `check-help`, `node tools/make-guide.mjs --check`, `node
tools/perf/budget.js`, and with `node tools/check-block.js` your own block and the blocks DA3a, DA3e, DA3c1, DA3p2c and
DA4c1, each once. Open a draft pull request, mark it ready when the checks pass, and report to the coordinator
(`session_01AxkzwZz5yHTn9shkD6jDft`) as `docs/briefs/DA.md` says, with where each change is seen, step by step from the
home. A choice that is the owner's comes to the coordinator as a question, the recommended answer first.
