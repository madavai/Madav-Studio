# TE: one table engine (the group brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's
requirements are `docs/handoff-data.md`, sections D-23 (four parts), D-24 (two parts) and "The owner's answers to D-22,
D-23 and D-24"; his page with the mock and the proposal: https://claude.ai/artifact/3DineLojeY2n4SfJQEni91. The owner:
"I do not want to see two engines: one table engine ... Whenever a user draws a table, be it in a dashboard, be it in a
presentation, be it in a data source, or be it in future capabilities, it has to be one engine." "The current table
already has table formatting and table coloring, so don't delete the existing." This file is the map every TE step's
brief is cut from; a step's own brief (`docs/briefs/TE<n>.md`) wins where it says more.

## The steps, and who builds them (the owner, 23 December 2026: the data build owns the whole table engine, slides and dashboards included)

| Step | What | Who | When |
|---|---|---|---|
| TE1a | The table's pure rules moved word for word into the one rules file; the canvas keeps its names | data worker | first; section 17 holds its EN5 until it is merged |
| TE1b | The one cell shape and the lossless seam between a table and a sheet | data worker | after TE1a |
| TE1c | The new acts and the rules at volume (250,000 by 50) | data worker | after TE1b |
| TE1d | Per cent the spreadsheet way (0.25 shows 25%), tables made before converted once | data worker | after TE1a, its own small step |
| TE2a | Choosing as a spreadsheet: several ranges, a drag across the heads, the strong frame, the totals' line, the keys | data worker | after section 17's EN2 and EN6 are merged (they change `grid.js`, `views/data.js` lines) |
| TE2b | The sheet draws the engine: number formats, borders, merges, colour by value, lists and ticks, freeze | data worker | after TE1c and TE2a |
| TE2c | The one head: the view's heading cell (icon, name, sort and filter button) as the sheet's row 1, with letters and numbers; sort, filter and search as an order over the sheet's rows | data worker | after TE2b |
| TE2d | D-24: the page's view is the sheet with editing off; a file's rows through an adapter; the card, the bands, the look on it | data worker | after TE2c |
| TE3 | The mock's panel through `PORTAL.panel`, one set of cards for sheet and table | data worker | after section 17's EN8 |
| TE4a | A slide's and a dashboard's table have the one panel, right click, find and filters (`docs/briefs/TE4a.md`) | data worker | after TE3 |
| TE4b | Their cells worked on the stage by the one sheet: letters and numbers while edited, choosing, typing, keys | data worker | after TE4a and TE2d (`docs/briefs/TE4b.md`) |
| TE4c | The canvas's drawing asks the engine's `draws`; the 60 by 12 limit ends with its budgets; the lines window of a dashboard and "Type in" of Bring your figures move to the one sheet | data worker | after TE4b |
| TE2f | Find and replace on the sheet (Ctrl+F, Ctrl+H), asking the moved `tfind` and `trepl` (D-28) | data worker | after TE2a |
| TE5 | D-31 (the owner, 23 December: "Tables on dashboards only as a view of a data source ... do this in your build list"): a dashboard's table shows a data source (columns, look, sort, filter chosen; nothing typed); a table is typed by hand in the Data Factory alone (a handmade sheet); the tables typed on dashboards before become small data sources, once, so nothing is lost; slides keep their typed tables | data worker | after TE4 (its brief asks the owner's open points first: what a table linked to a data set becomes; whether a dashboard's table may still hold a formula column) |

Then round 2 (the most used additions) and round 3 (the larger pieces), as the owner's page lists them.

## What stands in the code (read on `main`, 23 December; line numbers move, names do not)

- **`templates/cells.js` is read after the canvas and the grid** (`templates/shell.html`, asserted by
  `tests/test_cells.py`), in its own closure; the table's rules live in the canvas's closure and are read by every
  reader of the canvas alone (a downloaded file, `tools/check-canvas.mjs`, `check-store.mjs`, `check-tables.mjs`). So
  the one rules file is read as a canvas part right after `../formula.js` (`templates/canvas/parts.txt`).
- **The rules ask the canvas's helpers** (`templates/canvas/model.js`: `LIMITS`, `isObj`, `num`, `whole`, `words`,
  `colour`, `fmt`, `runs`, `CELLS`; `slides.js`: `lum`, `legible`, `hexOf`, `ink`, `mix`; `guides.js`: `RUNS_ON`,
  `seriesOf`, `orderOf`; `PORTAL.SIGNS`, `PORTAL.sign`): a move hands them in, as DA4a1's `PORTAL.formula.reads` does.
  `cells.js` has names of its own with other meanings (`whole`, `words`, `table`, `sheet`, `cellOf`, `more`, `paste`,
  `fill`, `look`, `colour`): the moved rules need their own inner scope.
- **All of `templates/canvas/tables.js` is pure** (no element). Its groups: styles and switches (`TSTYLES`, `TSTYLE`,
  `TPARTS`); the cell (`CELL_F`, `SIDES`, `edgeOf`, `cellOf`); number formats (`NFS`, `nfOf`, `tnum`, `tfmt`,
  `curSign`, `roundUp`, `apartBy3`); dates (`MON`, `DAY0`, `monthOf`, `dayNo`, `tdate`, `tdfmt`, `tdOf`); colour by
  value (`CVS`, `CV_OP`, `cvOf`); merges (`tcover`, `thid`); the cleaner `table(o)`; filters (`FLS`, `flOf`); tools
  (`dvOf`, `tbody`, `ttick`); what a cell says (`tsay`); `tcols` (a slide's inches: stays). In
  `templates/canvas/tabletools.js`, pure: `tshow`, `tview`, `tvals`, `tgroups`, `tkeep`, `tfind`, `trepl`, `tfigs`;
  host or file code that stays: `tcsv`, `tsheet`, `thash`, `tlink`, the workbook reader (`book`, `bookTable`,
  `nfCode`, `pasteTable`, `gridTable`), `tfMenu` (the only element code). `tlook` and `sparkCols` are in
  `templates/canvas/slides.js`: one function mixing the palette, the style's parts, colour by value and the borders.
- **How each side holds a table**: the table `{ rows: [[cell]], cw, rh, head, band, total, fcol, lcol, bcol, st, fit,
  cpad, cv[], fr, fl[], fzr, fzc, fd, hr[], hc[], gb, dv[], ln, f }`, a cell `t, runs, r, cs, rs, f, nf, fm, ff, bd`;
  the per-column keys by the column's place. The sheet (`cells.js`) in bands of 256 with `co`, `tr`, `fs`, `ls`; its
  cell a string or `{ t, fm?, f?, g?, sh? }`; `cellOf`, `sheet(o)`, `table(s)`, `more`, `rich` know only `t`, `fm`,
  `f`: **they drop `nf`, `bd`, merges, `runs`, `r`, `ff` and every table-level key**.
- **Two filter values**: the table's `fl` (`FLS`: `v`, `gt`, `lt`, `bt`, `top`) and the grid's view state
  (`{ in }`, `{ min, max }`, `{ from, to }`, `PORTAL.grid.clean`). **A sort is not a kept value** on a table (an act of
  the editing screen, `tbSort`) and a view state on the grid.
- **The 60 by 12 limit** is `LIMITS` in `templates/canvas/model.js`; it ends in TE4. About forty places assume it
  (the rules above, `canvas/files.js`, `canvas/apart.js`, the editing screen's table parts, `editor/head.js`
  `TB_ROWS`/`TB_COLS`, `views/lib/widgets/model.js`, `hand.js`, `window.js`, the words in `shell/languages.js`, the
  Help, `shell/documents.js` `pgSmall`, `tools/check-canvas.mjs`, `check-tables.mjs`, the walk). `LIMITS.cell` (120
  letters) is another limit the sheet shares: named, never lifted silently.
- **At 250,000 by 50 no table rule may run as it is**: each begins with `tres(q)` and most with `tcover(q)` (an array
  a cell). The sheet needs count-guarded, column-wise forms: a sparse list of merges with an "any merge" count; a
  cell's look when drawn with a memo of a column's facts for colour by value (min, max, top N, duplicates); shown rows
  as an order with a memo (as `PORTAL.grid.order`); subtotals and totals late, as `gridFoot`; never `tview`, `tvals`,
  `tkeep`, `table(s)` on a large sheet.
- **`templates/grid.js`**: the read drawing (`grid`, its head `.gd-k`, `.gd-n`, `.gd-h.gd-so`, `.gd-f`, `.gd-b`, the
  state `q, key, dir, filters, only`, `look`, `pin`, `across`, the foot) and `sheetEdit` (letters, numbers, corner,
  every cell an input, one range, `paintSel`, head drag, `ask`, `lit`, `fitted`) share `rowsOf`, `edgeDrag`,
  `dropMark` and the stylesheet, nothing else. A drag across heads already chooses several; a chosen head dragged
  moves it; there is no Ctrl or Cmd, no totals' line, no Ctrl with arrows.
- **`templates/views/data.js`** draws the read grid or, while `typing`, the sheet (`edit`, `editOn`, `#ds-fig-grid`,
  `#ds-fig-save`, `#ds-fig-cancel`); the search, the look's bar, the card and the checks are not drawn while editing.

## What holds for every TE step

- One engine: `PORTAL.cells` is the one home of a table's rules; never a second cell shape, cleaner, format, filter or
  look rule; a step that finds one says so.
- Nothing a table can do today is lost (the owner). The canvas's names keep answering until TE4.
- No ceiling on a sheet; guarded by counts (`tools/check-cells.mjs` part 13, the budgets `sheet.*` and `data.*`).
- Section 17's files (`templates/canvas/`, `templates/editor/`, `templates/present/`) are changed only as a step's
  brief names, line by line; its EN steps run beside: merge `main` often.
- Decisions: 9270 on, in the block 9200 to 9399 (`docs/adr/index.md`).
