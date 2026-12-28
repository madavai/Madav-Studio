# DA4e1: working a file's table: columns hidden, sized, moved and held; rows compact, normal, tall (the worker's brief)

Written 22 December 2026 by the data build's fourth coordinator (`session_01AxkzwZz5yHTn9shkD6jDft`). The first part of DA4e
(`docs/plan-data.md` A7: the table's row DA4e and the paragraph "Added by the owner on 20 December 2026"; the owner's thirteen
requirements in `docs/handoff-data.md`, D-6). Read `AGENTS.md` (your role: worker), `CLAUDE.md`, the rule files
`.claude/rules/data.md` ("One grid", "Volume and speed", "The build's ways"), `data-page.md` ("A column's card and Make a
chart", "A handmade sheet on screen": how the sheet's heads act), `everywhere.md`, `checks.md`, `docs/briefs/DA.md` ("How every
step is built", "How a worker works with the coordinator") and the sections of DA3e, DA3p2c and DA3p2d's second part under
"Steps built" in `docs/handoff-data.md`. Decisions 9240 to 9249. Runs on Fable.

## The owner's words this step carries out

- D-6 (20 December 2026): on every table "hide and unhide, widths with auto-fit, row height (Compact, Normal, Tall on a
  file's table), columns moved". **"A layout is a look, never data."**
- A7: "Keep the user experience great, with simplicity, and avoid the user typing. Do your best for the user to select,
  click, and use the functionality." The right panel is the one panel of slides and dashboards, never a second.
- D-21 (22 December 2026): "Keep it simple and easy for the user to use it."
- D-7: no stop on rows; 250,000 rows by 50 columns answers at once, guarded by counts.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

On a data source's page, the table of a file's source (the one grid in read mode):

1. **A column's edge is dragged to size it; a double click on the edge fits it to its contents** (the head's fitting rule
   the sheet already has: `PORTAL.cells.wide`, the first 1,000 rows and the heading; never past 4 inches by itself).
2. **A column's head is dragged to move the column** (the drop place shown by the house's one line); on a phone the
   column's card has "Move left" and "Move right".
3. **A column's card (DA3e) gains one section, Look**: Hide this column, Fit its width, Hold the columns up to here in
   place (they stay while the rest scrolls sideways; again to let go). A right click and a long press on a head give the
   same three in the house's one menu (`.mn`), as the sheet's heads do.
4. **One quiet line above the table where something is hidden**: "2 columns hidden" with **Show all** (and a click on
   the count lists them by name, each with its switch).
5. **Rows are Compact, Normal or Tall**: one small rail of three at the right of the search (the house's rail `.seg`,
   icons, the words on hover); Normal is today's height.
6. **It is kept with the source as a look and never touches the data**: a dashboard drawn from the source reads every
   column as before; a newer file keeps the look by the column's key, and a column that is gone drops out of it; Undo and
   Redo (the one history, `PORTAL.history`) step through the look's changes on the page. Download "With its values" is
   "the rows the page shows": built as recommended, a hidden column is left out of it and the columns stand in the
   page's order; "As a template" is the file's own columns as before. Say it in your report so the owner can decide.

Not in this part: rows moved by hand ("Your order"), filter by colour, colour by value, totals of chosen cells, lists and
ticks, Saved views (DA4e2 and DA4e3). The handmade sheet (edit mode) is not changed: it has its own widths and heights.

## What to build, rules first

- **One pure rule, `PORTAL.sources.look`** (in `templates/sources.js`, or a file of its own `templates/datalook.js` if it
  passes 60 lines): `clean(look, cols)` -> `{ order: [key], hide: [key], cw: { key: inches }, hold: n, rows: "compact" |
  "tall" }` (only what differs from the default is kept; unknown keys dropped), `apply(cols, look)` -> the columns as the
  grid draws them (their order, without the hidden, each with its width, how many are held), and the acts as values in,
  values out (`hide`, `show`, `showAll`, `move(key, to)`, `size(key, inches)`, `fit`, `hold(n)`, `rows(kind)`). Checked in
  `tools/check-sources.mjs` (a new part) before any screen code.
- **Kept as values**: the record's `look`, carried by `PG_CARRY` (`templates/ingest.js`); a record kept before has none
  and draws as today. One act of the shell (`pgLook(id, look)` in `templates/shell/documents.js`, through
  `PORTAL.shell.pages.look`) kept by `pgSave` (a save that changes no row writes the head alone: `headPut`), with no
  `pgFresh` of the dashboards (a look changes nothing they read) and no redraw of the rows beyond what moved.
- **The one grid** (`templates/grid.js`, read mode): the description gains what `apply` gives (`cols` in order, `cw`,
  `hold`, the row's height); the heads gain the edge to drag, the drag to move and the menu, each said to the place
  (`said.look(act)`), never kept by the grid itself. Read how DA3p2d's second part draws only the cells in view across
  past 30 columns (`across`, `cellsIn`) and how the sheet sizes and moves a head (`sheetEdit`): one way of dragging a
  head for both, never a second.
- **Volume**: a size, a move, a hide and a row height at 250,000 rows by 50 columns redraw only the rows in view; a fit
  reads the first 1,000 rows of one column; budget steps `data.look*` in `tools/perf/budgets.json` (no `gridOrder`, no
  `profile`, `gridCol` only for a fit).
- Help (`templates/help/manual.json`, `tests/help_steps.json`), the three languages, the rules in full in
  `docs/reference/data.md` and one line each in `.claude/rules/data.md`, `docs/plan-data.md` A7's row DA4e marked "DA4e1
  built", its own walk block "DA4e1: a file's table worked as a look".

## What not to do, and who else is in these files

- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`,
  `templates/brand.js`, `templates/fcard.js`. No row in `templates/register.json`, no row of Admin Control. Nothing on a
  dashboard changes.
- **DA5a** (#726, merging soon) is in `templates/grid.js` (the state `only`, `band(c)` for the head's slot `.gd-b`, the
  api's `only` and `heads`), `templates/views/data.js` (`chk*`) and `templates/sources.js` (`record`, `column`);
  **DA4g2** (starting beside you) is in `templates/views/lib/kpihost.js` (`PORTAL.sheet`) and `PORTAL.sources.sheet`.
  Keep to functions of your own. Merge `origin/main` before your first commit, when the coordinator says one of them
  merged, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `check-sources`, `check-grid`, `check-cells`,
`check-help`, `node tools/make-guide.mjs --check`, `node tools/perf/budget.js`, and with `node tools/check-block.js` your
own block and the blocks DA2a, DA3a, DA3e, DA3p2c, DA4a2, DA4g1 and DA3p2d's ("The small mends of volume"), each once. Open
a draft pull request, mark it ready when the checks pass, and report to the coordinator
(`session_01AxkzwZz5yHTn9shkD6jDft`) as `docs/briefs/DA.md` says, with where each change is seen, step by step from the
home. A choice that is the owner's comes to the coordinator as a question, the recommended answer first.
