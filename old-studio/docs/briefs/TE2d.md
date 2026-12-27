# TE2d: a data source's view and its edit are one sheet (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The owner's D-24, the step the
drawing steps were made for. Read `docs/briefs/TE.md`, `docs/briefs/TE2b.md`, `docs/briefs/TE2c.md` with their decisions, D-24 (both parts), D-20,
D-22, D-27 and "The owner's answers to D-22, D-23 and D-24" in `docs/handoff-data.md`; then `CLAUDE.md`, `AGENTS.md` (worker),
`.claude/rules/data-sheet.md`, `data-page.md`, `data-column.md`, `data.md`, `ui.md`. Decisions 9422 to 9439. Branch `claude/da-te2d`.
Starts at TE2c's merge.

## The owner's words

"For me, data source view and edit cells view should be the same. Currently, whatever changes I make in edit view are not visible in data
source view. At any given time, it has to be the same view. Just in edit cells, the user can edit the cells ... Make data source view the
same as edit cell view. Do not create two engines; it should be one. Just in edit mode, the user can edit the cells. Simple."

## What the owner sees

- **A data source's page shows the sheet itself, always**: letters, row numbers, the corner, the heading row with its icons and buttons, every
  look (colours, formats, borders, merged cells, widths, heights), a formula's result. Edit changes nothing of what stands on screen
  but this: cells can be typed in, the formula bar and the acts that change appear. No jump: the same row and column stay where they were, going
  in and coming out (Save and Cancel).
- **In the view cells are chosen as in Edit** (ranges, several ranges, whole columns and rows, the keys), the line under the sheet adds them up, they are
  copied; nothing can be changed, and typing says in a quiet line that Edit opens the cells.
- **A column's card** (Kind, Profile, Checks, Where it is used, Make a chart, Look) opens in the right panel for the column chosen, in the view
  and in Edit alike.
- **All the view has today stays, on the one sheet**: the search over the rows, a sort and a filter a column as an order of the reader's own (nothing
  kept, nothing moved; the row numbers stay the rows' own), the checks' bands, Show them, hidden columns with their list, held columns, widths by a
  drag, Compact and Tall, the line of totals, Rename, Download as shown, the page opened from a dashboard with its cells.
- **A file's data source of any size, and one of the portal's own, stand in the same sheet**: 250,000 rows by 50 columns open, scroll and sort as fast
  as today or faster.

## Decided for the owner (he is away: "go ahead with your recommendation")

- The view opens with the first cell in hand but no strong frame until the reader chooses; on a phone a tap chooses, a drag scrolls.
- A filter kept with the sheet (TE2c) shows in the view with its chip; the reader may lift it for the visit without changing what is kept.
- The look of a file's table (DA4e1: hidden, order, widths, held, rows) and a sheet's own widths are read as one look in the drawing; what is
  kept stays as each keeps it, so no migration and a newer file keeps the look by key.

## How

- **`sheetEdit` grows a mode with editing off; the read drawing of a data source's page is deleted from `templates/grid.js` once nothing calls it.** Say
  first what else calls it (the lines window of a dashboard, Bring your figures): they move to the one drawing too where it is a small step, else
  they stay named with the step that moves them. Never a third drawing.
- **A file's rows through an adapter**: a sheet whose bands are filled from the kept record's lists when a band's column is first asked (`at`, the
  groupings by index), so nothing is copied as the page opens; the profile, the checks, the order and the foot keep reading the record's lists as they do
  (`gridOrder`, `gridCol`, `partGet` counts stay as budgeted). What a cell of a file shows is what the view writes today, word for word.
- Order and looks by the engine (`order`, `plan`, `draws`); the page's search, filters and sort as the state they are.
- The checks' bands and Show them stay the grid's slots and state.
- **Merge `main` often**; FS1, TE3 and section 17's cleanup steps touch `templates/views/data.js` and `templates/shell/documents.js` beside you.

**Not here**: the new panel (TE3), slides' and dashboards' tables (TE4), several sheets in one data source (round 3), edits on a source in use (DA4d).

## Checks

Before the first change, record what the view shows today (each kind of source, sorted, filtered, searched, hidden, held, with checks: words, order,
totals) and hold the new view against it. The walk: a block "TE2d: …" (going in and out of Edit with nothing moving: a picture of each, compared by
code; each capability above; light, dark, 390 px, French; a file of 250,000 rows by counts); every block that reads the view's elements brought to
the one sheet, never loosened; "One grid, read mode" and "A data source's own page" are moved onto the walk's own small dashboard in this step
(`docs/briefs/CL4-build.md` says how; agreed with section 17, 12:10 UTC, 23 December). All unit tests, tokens, build, `check-cells`, `check-grid`, `check-sources`, `check-help`, the budgets `data.*` and
`sheet.*` (none raised without its reason; new ones for the view), `node tools/perf/volume.js` before and after: the table in the report. The start's
ceiling is 6,430 KB: the deleted drawing should make it smaller; say both figures.

## Done when

The pull request from `claude/da-te2d` is open, ready, mergeable, rules and Help written (`docs/reference/`, the retired lines in
`tests/rules/retired.txt`), reported to the coordinator with the pair of pictures view and Edit, and what was deleted. No product name of another
company in any file. Do not merge.
