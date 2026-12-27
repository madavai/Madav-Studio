# DA4a3: a free sheet at volume: 250,000 rows, no ceiling (the worker's brief)

Written 22 December 2026 by the data build's third coordinator (`session_01AxkzwYqAvZUTbuVSdqqAjA`). Read D-20 in
`docs/handoff-data.md` first (and D-2, D-6, D-7, D-17, D-18), then `CLAUDE.md`, the rule files `.claude/rules/data.md`
("Volume and speed", "The sheet engine's rules", "One grid"), `data-page.md` ("A handmade sheet on screen", "Formulas by
clicking"), `canvas.md` (the table's rules the sheet grew from), `checks.md` (PF1 to PF12), `everywhere.md`,
`docs/briefs/DA.md` ("How a worker works with the coordinator"), `docs/briefs/DA4a1.md`, `DA4a2.md`, `DA4b.md`,
`DA3p1.md` and `docs/reference/data.md`, "Volume and speed, measured". Decisions: ask the coordinator for a block first
(9198 and 9199 are the last two of the data build's). Runs on Fable. **Two pull requests: the rules and the measures first,
then the screen and the limit's words.**

## The owner's words this step carries out

- 22 December 2026, about 06:30 UTC (D-20), on the Copy window's "A sheet holds up to 5,000 rows and 200 columns; this has
  93,781 rows.": "Why is this limited to 5,000 rows? We agreed the application should be able to hold up to 50,000 rows
  and 50 columns." Asked how large a free sheet should be: **"250,000 rows"**.
- 20 December 2026 (D-7), standing: "Do not set any minimal number of rows, columns, or data. Super speed, maximum
  performance"; 250,000 rows is the guarded speed on an ordinary laptop, never a ceiling.

So: **a handmade sheet (typed or pasted figures, a file's draft opened by Edit the data, a copy made as "A free sheet") has
no ceiling of its own; at 250,000 rows by 50 columns every act answers as the reference's tables say a click must, and
that is guarded by counts.** A formula in any cell stays; so do the fill handle, paste, insert, delete, move, the mass
edit, colours, widths and heights, the one Undo, the formula bar and the Formula card.

## What must change (read the code as it stands; this is what the coordinator found, not a design)

- `PORTAL.cells` (`templates/cells.js`): a sheet is `{ rows: [[cell]], cw, rh }` with a cell an object (`t`, `fm`, `f`);
  `LIMIT` 5,000 by 200; every act returns a new sheet. At 250,000 by 50 that is 12.5 million cell objects and a copy an
  act. The shape must grow so a plain cell costs a value, not an object, a row or a column untouched by an act is shared
  with the sheet before it (acts never change a sheet: keep that), and a look, a formula, a width or a height is kept only
  where there is one. The table engine of slides and dashboards (`templates/canvas/tables.js`: never changed by the data
  build) keeps reading its own shape: say how the two meet (the sheet's shape is read and written at the seam, `sheet()`,
  `said()`), and prove a slide's table tied to a handmade sheet draws as before.
- Formulas (`PORTAL.formula`, `templates/formula.js`: the one engine, shared with slides; DA4b2 adds `insert`): today a
  sheet is worked out whole. At volume only what an act can change is worked out again (who reads whom, kept with the
  sheet's value; a range that names a whole column must not walk it once a cell), a long recalculation gives the screen
  its turn and says so, and a formula that cannot be worked out says why as today. No second engine: grow the one, its
  results for every existing formula equal (the checks of DA4a1 and DA4b hold it).
- The grid's sheet (`sheetEdit` in `templates/grid.js`): only the rows and columns in view are elements already; DA4b2
  fits widths to contents with a count `sheetFit` (one pass a column): at 250,000 rows a column's fit reads a bounded
  sample or is worked out in slices, never 250,000 cells in a task; past the browser's tallest element the last rows are
  reached (DA3p2d's second part does this for read mode: use its way).
- Kept and read (`pgTidy`, `pgCells`, `pgSheet`, `pgRetype`, `pgRich` in `templates/shell/documents.js`; DA3p2d cuts
  `typed` and `sheet` in parts; DA4c1 writes a file's table as cells in slices and counts a save's edits): Save at 5,000
  by 200 holds the page 3.6 s today (DA4c1's measure: the reader, the alignment, the store, one task). At volume Save
  must not hold the page: in slices or in the reading worker, "Saving…" with what it has done, and only what changed
  written (the parts' rule). Say what "what every cell shows" (`typed`) costs and whether it must still be kept whole.
- The limit's words, wherever they stand (the sheet's cap line `#ds-fig-limit`, `PORTAL.cells.why`, the Copy window's
  greyed "A free sheet" and its reason, DA4c1's greyed "This table is larger than a sheet holds…", the Help, the three
  languages, the rules and the reference): with no ceiling, "A free sheet" is offered at any size and those sentences go
  from the codebase; where the device is short of memory the one sentence of the store's true reason says so (`keptWhy`).
  **Also mend, seen by the owner on the Copy window**: the greyed choice's reason stands twice after a tap on it (the line
  `#cp-why` and the window's message): once only.

## How to build it

1. **Measure first** (`tools/perf/`: a new `sheet.js` beside `volume.js`, files made by seed, never kept): open, a key in a
   cell, a formula put, fill down 250,000 rows, paste 50,000 by 50, insert and delete a row and a column, sort is not a
   sheet's act (say so), Undo and Redo, Save, the memory held; at 5,000 by 200 (today), 50,000 by 50, 250,000 by 12 and
   250,000 by 50, on the laptop profile. Send the table and your design in a few lines to the coordinator before the
   screen is touched, and carry on with the rules.
2. **The rules** (`templates/cells.js`, `templates/formula.js`), pure, checked by `tools/check-cells.mjs` at volume by
   counts (`visits()`, the budget's `sheet.*` steps at 250,000 by 50, each with a ceiling that says what it guards).
3. **The screen and the store**, then the limit's words.
4. **A record kept before reads as it is** (no migration); a slide's or a dashboard's table is not changed.

## What not to do, and who else is in these files

- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`,
  `templates/brand.js`. If the one formula engine must change in a way a slide's table can feel, stop and write to the
  coordinator first (section 17's coordinator is told before it merges).
- Merging today, in this order: DA4b2 (#683: `fxBar`, the sheet's widths, `PORTAL.formula.insert`, `PORTAL.cells.wide`),
  DA4h (#686), DA3p2d (#673, then its second part: the store's parts of `typed` and `sheet`, the grid's read mode),
  DA4c1 (#684: `pgCells`, `pgWords`, `pgRetype`, `pgEditable`, the sheet's limit asked there), DA3d3 (New dashboard).
  Start from `main`, merge `origin/main` at each merge the coordinator announces and before your checks. **Push after
  every commit.**

## Checks, and the report

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `node tools/check-cells.mjs`, `check-grid`,
`check-sources`, `check-canvas`, `check-tables`, `check-figures`, `check-help`, `node tools/make-guide.mjs --check`,
`node tools/perf/budget.js`, and with `node tools/check-block.js` the walk's blocks of N15c (a slide's table's formulas),
DA4a2, DA4b, DA4b2, DA4c1, DA4i and your own new block. Each block once. Report as `docs/briefs/DA.md` says: the measures
before and after, where each change is seen step by step from the home, what is still slow and named.
