# DA2b: the one grid's edit mode; the typed grids draw through it (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session.** DA2a is merged:
`templates/grid.js` (`PORTAL.grid(host, desc)`, read mode; its pure part `column`, `clean`, `order`, `slice`, `offers`, `chip`),
`tools/check-grid.mjs`, `tests/test_grid.py`; the lines window draws through it. Read `templates/grid.js` first (its head says the
description), then `CLAUDE.md`, the rule files `.claude/rules/data.md`, `kpi.md`, `everywhere.md`, `ui.md`, `checks.md`,
`languages.md`, `docs/briefs/DA.md` (the step DA2 and the three sections above the steps), and the mock
`docs/briefs/mocks/data-journey.html`, moment 10. This file wins over the group brief. What the workers before you reported is in
`docs/handoff-data.md`, "Steps built". Decisions from 9016 on (`docs/adr/index.md`).

## What the owner sees after DA2b

**Nothing new, on purpose.** The three places where figures are typed look and work as today: **Edit the figures** (a dashboard of
typed figures, `openFigures`), **Bring your figures > Type in** (`br-grid`) and a slide chart's **Figures of your own**
(`ed-ch-grid`): the first row is the headings, Enter and the arrows move, Enter on the last row adds one, cells copied from a
spreadsheet paste into any cell, + Row, + Column, the × of a row and of a column, the same limits (60 rows by 12 columns) and the
same words under the grid. What changes is underneath: one grid draws them. No row of Admin Control.

## What to build

- **Rules first, in `templates/grid.js`** (the pure part grows; `tools/check-grid.mjs` grows with it): what a paste into a cell
  makes of a table (`the cells, the cell pasted into, the text, the limits` → the new cells, the cell to stand on, how many rows
  came, whether something was left out: today's rule in `PORTAL.gridWith`, `templates/views/lib/widgets/model.js` lines 90 to 138,
  word for word: lines split, tabs split, spaces made one, 120 characters a cell); a row and a column added and taken away (never
  under one of each; every row as wide as the widest); the limits handed in by the place, never fixed in the grid (step DA7 raises
  them by a number).
- **The drawing's `mode: "edit"`** as an addition to `PORTAL.grid`: the description takes the cells (lines of cells, the first the
  headings), the limits, the words under the grid, and `said.change(cells)` hears every change with a copy, as `tell` does today.
  A cell is an input; the keys, the paste, + Row, + Column and the × are today's. It goes **through the same drawing of rows as
  read mode** (only the rows in view are elements), so that a longer table needs no second drawing later; at 60 rows that must
  cost nothing a person sees (the cell being typed in never loses its place or its caret when rows are drawn again: prove it in
  the walk).
- **`PORTAL.gridWith(h, icon, cells, tell, id)` stays as a name and a few lines**: it calls `PORTAL.grid` in edit mode and returns
  the element. **`templates/editor/drawing.js` line 511 calls it and is never changed by the data build**; the walk and that file
  read these, which therefore stay: the element's `id`, each cell `input[data-r][data-c]` (row 0 the headings), the buttons
  `#<id>-row` and `#<id>-col`, the note with `role="status"`. `gridWith`'s own cell code (its `draw`, its paste, its keys) goes.
  `openFigures` (`views/lib/widgets/window.js`, `gridOf`) and Bring your figures (`shell/documents.js`, about line 579) keep
  calling it, or call `PORTAL.grid` themselves if that is less code: say which.
- **Styles**: the edit grid is styled twice today, once for the engine's own root (`templates/styles/portal.css`, `.wg-ged…`, lines
  about 1952 to 1971) and once for the shell's window (`templates/shell.css`, `.br-card .wg-ged…`, about 818 to 831), because the
  shell's window stands outside the engine's root. Make it **one block written once** if the build can put one block into both
  (look how the two stylesheets share anything today); if it cannot, keep the two in step and say so in a decision. No rule that
  nothing uses is left. Light, dark, 390 px; every value a step of the theme.
- **Rules**: `.claude/rules/data.md` (one line a rule) and `docs/reference/data.md`: every grid of typed cells is `PORTAL.grid` in
  edit mode; `PORTAL.gridWith` is only its old name. The guard: add the grid to `tests/test_core_engine.py`'s single points if
  that is where a second table of cells would be caught (read its `ONCE`), with a planted case; else a check of your own in
  `tests/test_grid.py` that no file of `templates/` but `grid.js` builds a table of cell inputs.
- **Help and words**: nothing a user does is new; `tests/help_steps.json` gets the step's line with its reason. No new word unless
  the grid says one it did not say before.

## Shared files you touch, and how

`templates/grid.js`, `templates/views/lib/widgets/model.js` (`gridWith` only), perhaps `window.js` (`gridOf`) and
`templates/shell/documents.js` (one call), `templates/styles/portal.css` and `templates/shell.css` (the edit grid's rules),
`tools/check-served.js` (one new block; an older check only where it read something that is gone, its meaning kept). **Not**
`templates/editor/`. Say each in your report.

## Checks

The unit tests (in the background, once; **run the whole of them again after your last change**: DA2a's worker did not, and the
coordinator had to); `python3 tools/tokens.py --check`; `node tools/check-grid.mjs` (the paste: one cell, a block, past the
limits, into the last row, with empty lines at its end; a row and a column added and removed at the limits), `check-profile.mjs`,
`check-core.mjs`. **Its own walkthrough block** "One grid, edit mode (plan step DA2b ...)": in each of the three places, cells
typed, a block pasted, Enter down the last row, + Row, + Column, a row and a column removed, what the place hears equal to what
shows, and the place's own Save or Make still works with it (the dashboard made, the figures changed, the chart on the slide).
**Blocks to rerun unchanged** (find them with `grep -n "ed-ch-grid\|wg-fig-grid\|br-grid" tools/check-served.js`): "Bring your
figures" (about line 2705), "A chart of the reader's own figures on an empty dashboard" (2939), "A new chart from any source (step
N14" (12694) and the block of the slide's Chart chip (about 13783). Give `tools/check-block.js` the two comment lines with their
leading `// ---- ` or `// `. Known on `main` and not yours: "The foot of a page downloaded as HTML", one check of "Your data
sources", and the five phone and file checks DA2a's worker listed (`docs/handoff-data.md`, DA2a). Screenshots of the three places
in light, dark and at 390 px, beside the same on `main`: they must look the same.

## Done when

The three places type, paste and save through `PORTAL.grid` in edit mode and look as before; no cell code is left in `gridWith`;
`templates/editor/` is untouched; the guards pass; a fresh build equals `site/`; the pull request is ready, with `main` merged in.
Report as "How a worker works with the coordinator" says, with what DA3 needs to know of the grid.
