# DA4a2: a handmade sheet on screen (the worker's brief)

Written 21 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). The sheet engine's second
part (`docs/plan-data.md` A7, the row DA4a; the owner's thirteen requirements, `docs/handoff-data.md` D-6, those marked DA4a). It
stands on **DA4a1** (merged: `templates/formula.js`, `PORTAL.formula`, the formula rules moved out of the slides' table engine;
`templates/cells.js`, `PORTAL.cells`, a sheet's acts, pure, with `tools/check-cells.mjs`): read its pull request, its rules lines in
`.claude/rules/data.md` and `canvas.md`, and its section in `docs/handoff-data.md` "Steps built" first. Runs on Fable. Read first
`CLAUDE.md`, the rule files `.claude/rules/data.md`, `data-page.md`, `ui.md`, `canvas.md` (the table, its formulas), `editor.md`
only for the panel's format, `everywhere.md`, `checks.md`; `docs/plan-data.md` A7 whole; the owner's artifact "One sheet engine"
as `docs/handoff-data.md` D-2 says it. Decisions 9138 to 9145 (`docs/adr/index.md`: extend the data build's line).

## The owner's words this step carries out

- A7: "giving the best of [a spreadsheet program's] capabilities in this data management"; "Let's use a single engine"; "when a
  user clicks on it (like slides and dashboard), show the right bar in the same format, where the user can see more details on
  what more the user can do ... Keep the user experience great, with simplicity, and avoid the user typing. Do your best for the
  user to select, click, and use the functionality." "Right sidebar should follow the same format and theme as the house theme ...
  Do not create a custom sidebar."
- D-6, for this step: select columns, rows and cells with the mouse (click, drag, shift-click), then right-click and act (3);
  row numbers at the left edge, the corner selects all (9); colour columns, rows or cells as a look (2); insert a column or a
  row (11); delete a handmade column or row by right-click or on hover (4); select all and mass edit (10); paste that grows the
  sheet, cells copied out paste into any spreadsheet program (12); move columns and rows by dragging the head (7); row height per
  row on a handmade sheet, auto-fit (answered "Per row on handmade sheets").

## What the owner sees after DA4a2

- **A data source of typed or pasted figures is a real sheet on its page**: Edit the figures grows into it (the 60 by 12 window
  of DA3c3 is gone: the limit is the sheet engine's, 5,000 rows by 200 columns, said in words); any cell takes words, a figure
  or a formula (`=` and the formula rules of `PORTAL.formula`, worked out live as on a slide's table); the fill handle at a
  selection's corner drags a series or a formula; Save and Cancel as today (nothing is kept until Save).
- **Selection with the mouse and keys**: a cell, a drag, shift-click, a column's or a row's head, the corner for all; arrows,
  Shift with arrows, Tab and Enter move as a spreadsheet program does.
- **Row numbers at the left edge** and column letters with their headings; the corner.
- **Right-click on a selection opens the house's one menu** (`.mn`, `.mn-r`, the shell's one menu format): Insert a column to
  the left, a row above; Delete; Colour…; Clear; Copy; Paste; Mass edit…; and **the same acts in the one right panel**
  (`PORTAL.panel`, the same panel, place and format as on slides and dashboards; on a phone the sheet from below), whose first
  cards are **Format** (a colour tile through `PORTAL.colour`, bold, alignment) and **Rows and columns** (insert, delete, move,
  height and width with auto-fit). On hover a column's and a row's head shows a small arrow that opens the same menu (a long
  press on a phone).
- **Drag a column's or a row's head** to move it; drag an edge to resize, double-click to fit.
- **Undo** is the one `PORTAL.history.make()`; every act through `PORTAL.cells`.
- A file's table (a source from a file) is not changed by this step: its page stays read only (DA4c, DA4d, DA4e grow it).

## What to build

1. **No new rule file**: every act is `PORTAL.cells` (grow it where an act lacks, with its check, never a second engine); the
   formulas `PORTAL.formula`.
2. **The screen** in the one grid's edit mode (`PORTAL.grid`, `templates/grid.js`): selection, row numbers, the fill handle, the
   head's hover arrow, drag to move and resize, paste that grows; through descriptions (`onSelect`, `onMenu`, …), never a second
   grid. The page (`templates/views/data.js`, `#ds-figures`) and the shell's save (`pgCells`, `pgRetype` in
   `templates/shell/documents.js`, grown past 60 by 12; a typed source keeps its cells as it does).
3. **The menu and the panel**: the one menu format (`templates/shell/views.js`, house rule 8); the panel's cards by
   `PORTAL.panel.build` (`PORTAL.shell.dock`, as DA3e's column card does).
4. **Help and words**: the Help entries (`templates/help/manual.json`; `tests/help_steps.json`), French and Spanish.
5. **Volume**: at 5,000 by 200 the grid draws only what shows (its rule); an act is one `PORTAL.cells` call (its budget on
   counts); measure a fill, a paste and an insert at the limit (`tools/perf/`), counts in `budgets.json`.

## What not to do

- No change to a file's table (DA4c on), to a dashboard (it only reads), to slides' tables (their own screen stays).
- No second grid, menu, panel, undo, colour or formula engine.
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and how

- `templates/grid.js`, `templates/shell/documents.js`, `templates/views/data.js`, `templates/shell/views.js`,
  `templates/shell/languages.js`, `templates/help/manual.json` are also others' (DA3p2c may run beside you in `documents.js`
  `pgAgain`: stay out of it). Merge `origin/main` before your first commit and before your last checks. **Push after every
  commit.**

## Checks

- The unit tests (all; again after your last change), `python3 tools/tokens.py --check`, `node tools/check-cells.mjs`,
  `check-grid.mjs`, `check-history.mjs`, `check-help.mjs`, `check-sources.mjs`, `node tools/make-guide.mjs --check`,
  `node tools/perf/budget.js`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "A handmade sheet (plan step DA4a2", before the walk's end: a typed source's sheet takes
  words, figures and a formula that works out; a drag selects, shift-click grows it, the corner selects all; right-click opens
  the menu and the panel shows the same acts; insert, delete, move, colour, mass edit and fill each change what they say and
  Undo puts it back; a paste of tab-separated text grows the sheet; Save keeps it after a reload; the limit is said in words;
  light, dark and 390 px; no page error.
- With `node tools/check-block.js`: your block, DA3c3's (Edit the figures), DA2b's (the grid's edit mode), DA3e's (the column
  card), N15c's (a table's formulas) once each. Never the full walk.

## Done when

The pull request from `claude/da-da4a2` into `main` is open (not a draft), mergeable, with the rules written (one line each in
`.claude/rules/data-page.md`, in full in `docs/reference/data-page.md`), the decisions numbered, the step noted in
`docs/plan-data.md` Part A, and you have reported to the coordinator: what the owner can try and where, the checks with their
counts, the shared files changed, the decisions, the limits, and what failed on `main` and was left. A choice that is the
owner's goes to the coordinator as a question (recommended answer first, with pros and cons) while you carry on. Do not merge.
