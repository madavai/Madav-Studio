# TE4a: a table on a slide and on a dashboard has the one panel (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). TE4 of `docs/briefs/TE.md` is cut in three: **TE4a the panel
and the right click** (this one), TE4b the cells worked on the stage by the one sheet (letters, numbers, choosing, typing), TE4c the drawing and
the size (the canvas asks `draws`, the 60 by 12 limit ends, the last small typed tables move). Read `docs/briefs/TE.md`, `docs/briefs/TE3.md` and its table of a slide's
table capabilities (`docs/reference/data-sheet.md`, decisions 9440 on), D-23 in `docs/handoff-data.md`; then `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`,
`.claude/rules/canvas.md` (S13a to S13c, N15a to N15f, FC1), `.claude/rules/editor.md`, `.claude/rules/everywhere.md`, `.claude/rules/ui.md`. Decisions 9490 to 9505. Branch
`claude/da-te4a`. Starts at TE3's merge. The files of `templates/editor/` are section 17's: its coordinator knows of this step; merge `main` often.

## The owner's words

"One table engine ... Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data source, or be it in future capabilities, it has to be one engine."
"If I'm using this concept in dashboards or in slides, all of these capabilities should be seamlessly one engine." "Don't delete the existing."

## What the owner sees

- A table chosen on a slide or a dashboard shows **the same cards as a data source's sheet**: what is chosen in the head with its count; Look, Number with live samples, Colour by value, Table style, Rows and columns, Cells,
  Tidy, Formula: same tiles, same words, same order, same greying with its reason. The right click on a cell, a row's or a column's bar offers the same lines.
- **What only a table on a page has stays**, in one card after them, Table: rows and columns as figures, its text's case, line height and margins where the cards lack them, Shrink to fit, its corner, Make it a chart, Make a linked
  chart, Its filters filter this slide (dashboard), Download, Link to a data source, then the thing's own Shadow, Size, Place and order as every thing has them.
- With no cell chosen, a choice of the panel goes to the whole table, as today.
- Find and replace is the one bar (`PORTAL.findbar`) over the table's place, with Ctrl+F and Ctrl+H while a cell is in hand.
- Filters: the heading's button and list are the one list (`filterList` of `templates/grid.js`), with months and one open end; with a filter on, what is done touches the rows that show, as in a sheet (TE2c).

## How

- **The slide's and the dashboard's table are the second and third host of `PORTAL.tcards`, `PORTAL.tidy` and `PORTAL.findbar`** (as FC1 made them hosts of `PORTAL.fcard`): one host object for both (`tbHost`), which gives the table as a sheet
  through the one seam (`PORTAL.cells.sheet(q)`, kept while the table stays the same, as `E.fcSheet` is), the choice as the grid's form (`sel`, `box`, `last`, `cur`), and takes an act: `act(sheet, a)`, then
  `table(s)` laid in the table's place through `tbDo`, one step of the editing screen's Undo. **Nothing of a table may be lost on that way**: the corpus of TE1b with every key a thing carries beside its table (`ln`, `fd`, `sh`, place, motion).
- **Deleted when the cards stand**: the cards `tfm` to `tlay` of `tbSecs`, `tbGet` and `tbSet` for what they asked, and every `tb…` act the engine does (insert, delete, move, merge, sort, group, hide, look, borders, number forms, colour by value,
  lists, ticks, find, replace, totals, brush): the list in the report with where each went. The choosing, the typing and the drags on the stage stay until TE4b.
- The one card table of kinds (`templates/views/lib/widgets/cards.js`) names the new cards for `table`; a guard of `tests/test_core_engine.py` holds that no second card of a table's look stands.
- The core engine's row Table asks its surface (slides, dashboards, data); Formula, Filters and Page filters their own rows, as today.
- **An open question of the engine to settle here**: a figure typed in a slide's table stands at the left (its style's), in a sheet at the right under a figure's heading. Taken: a table made from now on puts figures at the right; a table made before
  keeps what it shows (a mark on the table, as `pc` of TE1d).

**Not here**: letters and numbers on the stage (TE4b), the size limit, `tlook` asking `draws` (TE4c), a dashboard's table as a view of a data source (TE5), number forms and cell styles (TE3b, beside you: `templates/tcards.js`, `templates/cells.js`).

## Checks

First record what every card of today does on the corpus (act, table before, table after) and hold the new cards to it. A walk's block "TE4a: …" on a slide and on a dashboard: every tile, two cells, a column, no cell, Undo in one step, the right
click, find and replace, filters, a table made before opened again, a presentation downloaded and opened; light, dark, 390 px, French. `check-cells`, `check-canvas`, `check-tables`, `check-cards`, `check-core`, `check-register`, `check-history`,
`check-deckfile`, `check-help` (the entries of a slide's table brought to the new cards), all unit tests, tokens, build; the blocks S13a to S13c, N15a to N15f, FC1, FS1, TE3, TL1, TE2f, U3b, U3c. The start's ceiling is 6,430 KB: the
deleted cards should give room: say both figures.

## Done when

The pull request from `claude/da-te4a` is open, ready, mergeable, rules and Help written, reported to the coordinator with pictures (the same cells chosen in a sheet, on a slide, on a dashboard) and the list of what was deleted. No product name of
another company in any file. Do not merge.
