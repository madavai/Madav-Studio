# TE2b: the sheet draws everything a table can wear (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Part of the one table engine: read
`docs/briefs/TE.md` whole, `docs/briefs/TE1c.md`, `docs/briefs/TE2a.md` and the text of their decisions (9312 to 9323, 9342 to 9353)
in `docs/reference/data.md`; then `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/data-page.md` ("A handmade sheet on
screen"), `.claude/rules/data.md`, `.claude/rules/canvas.md` (the table: S13a to S13c, N15a to N15f), `.claude/rules/ui.md`,
`.claude/rules/themes.md`, `.claude/rules/checks.md`. Decisions 9358 to 9369. Branch `claude/da-te2b`. Starts after TE1c and TE2a.

## The owner's words

"One table engine ... Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data source ... it has to
be one engine." "The current table already has table formatting and table coloring, so don't delete the existing." "The way it operates,
and the look and feel in the data source should be the same when the sheet is added in slides or the dashboard."

## What the owner sees after TE2b (a data source, Edit)

A sheet that holds a look shows it, exactly as the same table shows it on a slide: number formats, dates, money; bold, colour, fill,
alignment, wrapped words; borders; merged cells as one cell; colour by value (scale, bars, rules, icons, top, twice, small lines); a
list or a tick in a cell, chosen there; the table's style and switches (header, total, bands, first and last column); hidden rows and
columns, groups with their subtotals, frozen rows and columns that stay in view. The controls to set them come with TE3; until then a
look arrives by a paste from a slide's table, by a sheet kept with one, and by what the panel sets today.

## How it is built

- **One answer to what a cell shows**: `PORTAL.cells` (`tells`, `tone`, `edges`, `groups`, `subtotal`, `order`), asked for the cells in
  view alone when they are drawn; never a second rule in `templates/grid.js`. A colour goes from its name to the theme's own by the
  rule a slide's table asks; in the Data Factory the app's look stands for the slide's ground (light and dark), and a word stays
  legible on its fill by the rule there is.
- **The cell in hand shows what is typed** (a figure, a formula), every other what it looks like.
- **A cell of words wraps where its look says so**: `wrap` is a new value of a cell (`CELL_F`, the store's strict copy in
  `functions/api/store.js`, named as open by TE1c): a sheet's cell stays on one line unless it says wrap; a slide's table wraps as today,
  so no slide changes. A row with no height of its own that holds wrapped words grows to them, measured only for rows in view.
- **Merged cells** are drawn once over what they cover; choosing, typing, the keys and the fill square treat one as one cell (TE2a's
  frames follow it); a merge that begins out of view still shows.
- **Frozen rows and columns** by the grid's own way of holding a column (`pin`), grown to rows; never a second table laid over.
- **Colour by value on 250,000 rows**: a column's facts once, forgotten only when that column changes (TE1c); a scroll asks the rows
  that come into view and nothing more.
- **A merged cell is drawn and kept only in a table made by hand** (the owner's answers of 23 December): a file's rows cannot be merged.

## What not to do

No new control or panel (TE3), no heading row change and no view drawing (TE2c, TE2d), no change of how a slide or a dashboard draws its
table (TE4). `templates/canvas/` is read, not changed, except `CELL_F`'s one value where the rules file does not hold it.

## Checks

The same table drawn by a slide and by the sheet says the same words, colours, borders and merges cell by cell (a check over the
corpus TE1b made, in the walk or in Node over both answers). Counts: a scroll, a key and a colour rule at 250,000 by 50 (`sheet.*` in
`tools/perf/budgets.json`). A walk's block "TE2b: …" with each kind, light, dark, 390 px. The unit tests (all, again after your last
change; two walk blocks at once at most), tokens, `check-cells`, `check-canvas`, `check-store`, `check-tables`, `check-grid`; the blocks
TE2a, DA4a2, DA4a3, DA4b, DA4c1, S13a, N15b, N15d. The app's start (`beforeAppKB`, 6,600) stood near 6,566 after TE1c: first save what
this step makes unneeded; if it still passes the ceiling, say by how much and why, and ask.

## Done when

The pull request from `claude/da-te2b` into `main` is open, ready, mergeable, the rules written, and reported to the coordinator with a
picture of one table on a slide and the same in the sheet, light and dark; counts, shared files, limits. No product name of another
company in any file. Do not merge.
