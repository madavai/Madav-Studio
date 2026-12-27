# DA4b2: a click in the sheet inserts the cell's name while a formula is typed in the bar (the worker's brief)

Written 22 December 2026 by the data build's third coordinator (`session_01AxkzwYqAvZUTbuVSdqqAjA`). A small follow-up of
DA4b (the owner, 22 December, D-16 in `docs/handoff-data.md`: "Yes, a small follow-up step"). Read `CLAUDE.md`, the rule
files `.claude/rules/data.md`, `data-page.md` ("A handmade sheet on screen", "Formulas by clicking"), `ui.md`,
`everywhere.md`, `checks.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator"), `docs/briefs/DA4b.md` and
the sections of DA4a2 and DA4b under "Steps built". Decisions 9180 to 9183. Runs on Opus 5.5 at high effort.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

Home > Data sources > a typed source (the example's "Targets for 2027") > Edit the figures:
1. **While the formula bar (`#ds-fx`) holds a formula being typed** (its text begins with `=` and the bar has the caret), a
   click on a cell of the sheet writes that cell's name (`B2`) into the bar at the caret, and a drag writes the range
   (`B2:B4`); the cell in hand stays the one the formula is for; the bar keeps the caret after what was written, so typing
   goes on (`=B2+` click `C2`). A click that follows a name just written by a click replaces it (as a spreadsheet does);
   after an operator, a bracket or a comma it adds. The cells named are lit as DA4b lights them.
2. **Enter puts the formula** (one act of `PORTAL.cells`, one step of the one Undo); **Escape gives the cell's words back**;
   a click on a cell while the bar holds plain words (no `=`) leaves the bar as today (the words are put, the click moves).
3. **The sheet's column widths fit their headings** when a sheet is first shown (seen cut on screen: "Revenue (m",
   "Bicycles bui"; D-17): a column with no width of its own (`cw` 0) is as wide as its heading needs up to a sensible
   most, by the grid's own fitting (the double click on a head's edge already fits: use that rule, keep nothing unless the
   reader sizes a column).

## What to build

- The pure part first, in `templates/formula.js` between the app's marks: where a name goes and what it replaces
  (`PORTAL.formula.insert(text, caret, name, last)` -> `{ text, caret, span }`), checked in `tools/check-cells.mjs`.
- The grid's `ask(fn)` (DA4b: a click or a drag answers `fn` and the cell in hand stays) is the way a click is taken:
  `fxBar` in `templates/views/data.js` asks while its text begins with `=` and it has the focus, and stops asking when it
  commits. Care with when the bar commits today (`change`: on Enter or as it is left): a press in the sheet while asking
  must not commit; a press anywhere else does, as today. Touch too (a tap on a cell).
- The widths: the sheet's part of `templates/grid.js` (`sheetEdit`).
- Help (`templates/help/manual.json`), the three languages for any new sentence, the rules in
  `docs/reference/data-page.md` and one line each in `.claude/rules/data-page.md` (near 200 lines: split by subject if needed).

## What not to do, and who else is in these files

- Nothing on a slide's or a dashboard's table; never `templates/canvas/`, `templates/editor/`, `templates/present/`,
  `templates/deckfile.js`, `templates/brand.js`. No row of Admin Control.
- **DA4c1** (`claude/da-da4c1`) changes `edit()`, the page's head and tools in `templates/views/data.js` and `pgCells`,
  `pgRetype`, `pgNewer` in the shell; **DA3p2d** the read mode of `templates/grid.js`; **DA4i** adds `#ds-copy`. Stay in
  `fxBar`, `fxPaint`, `fxMirror` and the sheet's part of the grid. Merge `origin/main` before your first commit, when the
  coordinator says one of them merged, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `node tools/check-cells.mjs`, `check-grid`,
`check-help`, `node tools/make-guide.mjs --check`, `node tools/perf/budget.js` (the `sheet.*` steps), and with
`node tools/check-block.js` the walk's blocks of DA4a2 and DA4b and your own new block "DA4b2: a click names a cell in the
formula bar". Each block once. Report as `docs/briefs/DA.md` says, with where each change is seen, step by step from the home.
