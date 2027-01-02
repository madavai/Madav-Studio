# ground-sheet

What this part does: the sheet's own rules. Values in, values out: no screen, no network, no files, no clock, no chance.

- The rules of every table: merged and hidden cells, colour by value, filters, groups, totals and what a cell says.
- The sheet itself: how a sheet of any size is held, and every change a person makes to it.
- The rules the app alone has: how a sheet is drawn, groups made by hand, columns made by a formula, totals, carrying and tidying, a sheet's own tables.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3). It uses `ground-figures` for every figure and day and `ground-values` for what is kept of a table, and no part of a higher tier: a table's styles and signs, a colour and every sentence are handed in.
- What it needs of the canvas, the formula engine and the page is handed in, and asked when a rule runs. A made set of a table's rules keeps nothing between two calls but that.
- `src/cells.ts` holds the sheet, as one closed function (`cellsSheet`). It is made once: what it keeps (results, which rows show, what an act changed) stands inside it, and a second one would know nothing of the first.
- An act gives a new sheet and shares with the old one what it does not touch. Nobody writes into a sheet that is there.
- `src/cells-app-alone.ts` holds the rules a downloaded file leaves out, as one closed function (`cellsAppAlone`), made once of the made sheet. It has a made script of its own: no line of it may reach a downloaded file.
- The two halves are one engine: the sheet is handed what it asks of the other by `theirs`, and goes without where it is not there; the other takes its names from the made sheet.
- `hit` and `AWAY` are given another value by the rules of the app alone: they are asked and set on the made sheet, never kept beside it.
- The cleaners of a table (`cellsCleaners`) stand in `ground-values`. `src/cells-table-rules.ts` brings them in, makes them once and hands them what they ask; how a sheet is held stays here.
- No table shows or keeps anything else without the owner: `test/old/` holds what the old Studio answered, value by value, with the stand-ins of `test/handed.ts`, `test/handed-sheet.ts` and `test/handed-alone.ts`.
- Its checks: `node --test "packages/ground-sheet/test/*.test.ts"`, and `node --test apps/bridge/test/the-sheet-in-two-halves.test.ts`, which holds the two halves together with the old scripts.
