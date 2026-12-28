# TE1d: per cent the spreadsheet way (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). A small step of the one table
engine with one delicate part: what is already made must read the same. Read `docs/briefs/TE.md`, `CLAUDE.md`, `AGENTS.md` (worker),
`.claude/rules/data.md`, `.claude/rules/canvas.md` (N15b, N15c). Decisions 9324 to 9329. Branch `claude/da-te1d`.

## The owner's words

"For open questions, go with your recommendation." The recommendation he took: a per cent the spreadsheet way (0.25 shows as 25%),
with the tables made before converted once, so none of them reads differently.

## What stands (read on `main`, 23 December)

`tfmt` in `templates/cells.js` writes a figure formatted as per cent as itself with a sign (25 shows 25%, 0.25 shows 0.25%); `tnum`
reads "25%" as 25 with `pct`; the formula engine already takes `25%` as 0.25 and writes a result in a per cent cell times 100
(`templates/formula.js` lines about 346 and 434); the workbook's writer and reader divide and multiply by 100
(`templates/canvas/tabletools.js` about 102, 278, 624). So a typed cell and a formula's cell disagree today.

## What to build

1. **One meaning everywhere**: a per cent format shows a figure times 100 with its sign; "25%" typed is the figure 0.25 and shows
   25%; a plain figure typed into a cell already formatted as per cent reads as [a spreadsheet program] does it: 25 typed becomes
   25% (0.25). Sort, colour by value, filters, sums, charts from a table and formulas all take the one figure. The words of a cell
   stay as typed where nothing asks them to change.
2. **What was made before is converted once**: a table, a sheet and a chart's table kept before this step, whose per cent cells hold
   25 for 25%, show 25% after it. The mark that says "read the new way" is a value of the table, written by the one cleaner, so a
   second reading changes nothing, and it holds for every place a table is kept: a slide, a dashboard's card, the shared store
   (`functions/api/store.js`), a source's kept sheet, a downloaded file, a backup restored, the samples and the Templates, a slide
   pasted from another browser. A rule of colour by value and a filter on such a column (thresholds) are converted with it. A
   formula cell is not: it already reads the new way (prove it).
3. **The files**: a presentation, a workbook and a text file written after say the same figure as before for every such table; a
   workbook read in keeps its meaning.

If a case cannot be converted without guessing, leave its words as they are, keep it showing what it showed, and say so.

## Checks

A corpus of tables kept before (each cell kind, formulas beside them, a colour rule, a filter, a total) whose every shown word is
the same before and after, read once and read twice, in `tools/check-canvas.mjs` or `check-cells.mjs`; the same through the store
(`tools/check-store.mjs`) and the workbook (`tools/check-tables.mjs`). The unit tests, tokens, `check-cells`, `check-canvas`,
`check-store`, `check-tables`, `check-figures`, `check-deckfile`, `check-sources`; the walk's blocks S13a, N15b, N15d, DA4a2, DA4g2,
FC1; the example portal's file unchanged on screen (its tables with a per cent format looked at before and after). `beforeAppKB`
stays under 6,600.

## Done when

The pull request from `claude/da-te1d` is open, ready, mergeable, the rule written (one line in `.claude/rules/canvas.md` or
`data.md`, the text in its reference), and reported to the coordinator: where the mark is held, every place converted, what was
left, before and after pictures of one table. No product name of another company in any file. Do not merge.
