# DA5b: a data source's health on its tile and in Needs attention (the worker's brief)

Written 22 December 2026 by the data build's fourth coordinator (`session_01AxkzwZz5yHTn9shkD6jDft`). The second part of DA5
(`docs/briefs/DA.md`, "DA5. Checks, the health and the mark"; DA5a is merged: #726). Read `AGENTS.md` (your role: worker),
`CLAUDE.md`, the rule files `.claude/rules/data.md` ("Checks on a data source", "Volume and speed": a source's rows are
read only when it is opened), `data-page.md` ("The Data Factory on the home", "On a phone Back keeps the home's kind; the
bell on a data source's page"), `kpi.md` (Needs attention), `everywhere.md`, `checks.md`, `docs/briefs/DA.md` ("How a worker
works with the coordinator") and the sections of DA5a, DA3p2b and DA3f under "Steps built" in `docs/handoff-data.md`.
Decisions 9256 to 9261. Runs on Opus 5.5 at high effort.

## The owner's words this step carries out

- "Bad data is marked, never blocks." "Facts and checks in Data Factory": **About this data on a dashboard stays word for
  word as it is** (`quality()`, `dictOf()` of `reading.js` are not changed; the plan's older line that it reads the issues
  is not followed).
- D-13: the home's tile reads the small summary kept with the head; no row is read for a tile.
- 22 December 2026: "Keep it simple and easy for the user to use it."

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

1. **Home > Data sources: a source's tile says its health in its line**, only where checks are kept: "All checks pass" or
   "2 checks found something" (the house's amber for the second; the words of `PORTAL.datarules.head`, never a second
   wording). A source with no kept check says nothing more than today.
2. **Needs attention (the bell) lists, under one heading "In the data", each source whose kept checks found something**:
   "<name>: 2 checks found something", its click opens the source's page with the card Checks open. The count on the bell
   takes them in. It is told where the bell stands today (a dashboard, the home, a data source's page).
3. **After a newer file** (Upload, a folder, a drive) the tile and the bell follow without a reload.

Not in this part (DA5c): the mark on a chart, its row of Admin Control, anything while presenting.

## What to build

- **The health is kept with the head as two counts** (`pass`, `found`), written where the issues are worked out and the
  record is kept (`pgChecks`, a save, a newer file: read how DA3p2b keeps `PORTAL.sources.brief` with the head and how
  `tile` reads it), so the app's start and the home read no row for it (`data.start` and `data.list` keep their
  ceilings). `PORTAL.sources.tile` and `tiles` hand it on; the home's `docTile` draws the tile's line as it is.
- **Needs attention**: read how `attention()` and `paintBell` gather what waits (`templates/views/lib/widgets/reading.js`,
  the shell's bell) and how a watch's notice joins it; add the sources' health as one more kind of entry through the way
  they offer, never a second list or bell; the lead is `PORTAL.shell.pages.sources(id, …)` grown by one value to open
  the card Checks (as DA4h's `{ edit, back }` asks for the sheet).
- Help (the entry `data-checks` grows by a step), the three languages, one line in `.claude/rules/data.md` (the section
  "Checks on a data source") and the full text in `docs/reference/data.md`, `docs/plan-data.md` A4's row DA5 marked "DA5b
  built", the walk: DA5a's block grows by the tile and the bell (or a block of its own, "DA5b: a source's health on its
  tile and in Needs attention").

## What not to do, and who else is in these files

- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`,
  `templates/brand.js`, `templates/fcard.js`. No row in `templates/register.json`. Nothing on a dashboard's page changes
  but the bell's list.
- **DA4e1** (#739, merging soon) is in `templates/grid.js`, `templates/sources.js` (a new `look`; `sheet`), `templates/
  ingest.js` (`PG_CARRY`), `templates/views/data.js` (the column's card); **DA4g2** (#738, merging soon) in
  `templates/sources.js` (`sheetOut`), `templates/views/lib/kpihost.js`, `templates/formula.js`. `reading.js` and the bell
  are the KPI engine's and the shell's shared code: the smallest addition, and the blocks "Needs attention" pass
  unchanged. Merge `origin/main` before your first commit, when the coordinator says one of them merged, and before your
  last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `check-datarules`, `check-sources`, `check-help`,
`node tools/make-guide.mjs --check`, `node tools/perf/budget.js` (`data.start`, `data.list` unchanged), and with `node
tools/check-block.js` your block, DA5a's, DA3b1's ("The Data Factory on the home"), DA3f's, DA3p2b's and the block "Needs
attention", each once. Open a draft pull request, mark it ready when the checks pass, and report to the coordinator
(`session_01AxkzwZz5yHTn9shkD6jDft`) as `docs/briefs/DA.md` says. A choice that is the owner's comes to the coordinator as
a question, the recommended answer first.
