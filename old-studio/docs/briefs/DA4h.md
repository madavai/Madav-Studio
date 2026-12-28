# DA4h: a dashboard chart's own typed figures are a small sheet in the Data Factory (the worker's brief)

Written 22 December 2026 by the data build's third coordinator (`session_01AxkzwYqAvZUTbuVSdqqAjA`). `docs/plan-data.md` A8
(the table's row DA4h) and the last entry of `tests/dashreads_allowed.json` (`chart-figures`: read its `why`). Read
`CLAUDE.md`, the rule files `.claude/rules/data.md`, `data-page.md` ("A dashboard only reads", "Edit the figures on a data
source's page", "A handmade sheet on screen"), `kpi.md`, `everywhere.md`, `checks.md`, `docs/briefs/DA.md` ("How a worker
works with the coordinator") and the sections of DA3g, DA3c3 and DA4a2 under "Steps built" in `docs/handoff-data.md`.
Decisions 9184 to 9189. Runs on Opus 5.5 at high effort.

## The owner's words this step carries out

- 20 December 2026 (A8): "Dashboards cannot edit data or modify data. Data modification is always in Data Factory ...
  absolutely zero options to modify data"; of a chart's own Edit the figures on a dashboard: **"Its figures become a small
  sheet"** in the Data Factory once the handmade sheet exists (it does: DA4a2); slides keep the window as it is.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

1. **On a dashboard, a chart made from typed or pasted figures** (the pencil > Chart > Type or paste the figures) has in
   its three dots, in the place of "Edit the figures", the entry **"Edit the figures in Data Factory"** (the words through
   the app's words, French and Spanish). A click leads to the data source's page of those figures (`#data-<id>`) with the
   sheet open for editing (DA4a2's sheet, the formula bar, Save and Cancel); after Save the page says what it says today,
   and a line leads back: "Back to <the dashboard's name>".
2. **Those figures are a data source like any other**: listed under Data sources on the home (Your figures), with its
   page; today they are kept as a data set already (read how `openFigures` in
   `templates/views/lib/widgets/window.js` and the shell's `pages.make`/`pgCells`/`pgRetype` keep them, and say in your
   report what was already true and what you changed).
3. **On a slide nothing changes**: a slide chart's Edit the figures opens its window as today (`templates/editor/` is not
   touched; the engine's `figures` stays for it).
4. **Nothing a dashboard offers changes a figure any more**: the window `openFigures` is not reached from a dashboard's
   code (a tile's three dots in `heads.js`, the hand tool in `hand.js`, `reading.js`' `figures`, where they are asked for
   a dashboard); the guard's entry `chart-figures` is deleted from `tests/dashreads_allowed.json` and from the names the
   guard holds (`tests/test_dashreads.py`), and the guard passes with no entry left.

## What to build

- The one question "which surface" is the core engine's, never a test of the surface in a capability's own rule: read
  `.claude/rules/everywhere.md` ("One question, asked everywhere") and how DA3g and DA3c4b took the other data acts off a
  dashboard (`PORTAL.chead.dots`' `can`, the place says what it can do); follow that way exactly.
- The lead to the page with the sheet open: one function of the shell (`PORTAL.shell.pages.sources`/`srcLead` leads to the
  page today; grow it by a way to ask for the edit, e.g. the page's own `typing`, read `templates/views/data.js` `draw`
  and `edit`; no new address).
- The way back: one line on the page after it was reached this way, for the visit only (nothing kept).
- Help (`templates/help/manual.json`), the three languages, the rules in `docs/reference/data-page.md` and one line each in
  `.claude/rules/data-page.md` (near 200 lines: split by subject if needed), `docs/plan-data.md` A8's row marked built.
- The walk: the blocks that press a dashboard chart's Edit the figures are brought along (find them:
  `grep -n "figures" tools/check-served.js`), a slide's stay.

## What not to do, and who else is in these files

- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`,
  `templates/brand.js`. No row of Admin Control. Nothing removed from slides.
- **DA4c1** (`claude/da-da4c1`) changes `edit()`, the page's head and tools in `templates/views/data.js` (the button
  `#ds-figures` becomes "Edit the data") and `pgCells`, `pgRetype`, `pgNewer`; **DA4b2** `fxBar`; **DA4i** adds `#ds-copy`
  and `pgCopy`; **DA3p2d** `templates/views/lib/**` for a dashboard's opening and the read mode of the grid. Keep your
  change in `templates/views/data.js` to the few lines of the lead and the way back. Merge `origin/main` before your first
  commit, when the coordinator says one of them merged, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests (`tests/test_dashreads.py` first), `python3 tools/tokens.py --check`,
`node tools/check-core.mjs`, `check-sources`, `check-help`, `node tools/make-guide.mjs --check`, and with
`node tools/check-block.js` the walk's blocks you changed, DA3g's, DA3c3's, DA4a2's and your own new block "DA4h: a
dashboard chart's figures are edited in the Data Factory". Each block once. Report as `docs/briefs/DA.md` says, with where
each change is seen, step by step from the home.
