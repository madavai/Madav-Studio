# ground-sheet

What this part does: the sheet's own rules. Values in, values out: no screen, no network, no files, no clock, no chance.

- The rules of every table: its cleaners, merged and hidden cells, colour by value, filters, groups, totals and what a cell says.
- The sheet itself: how a sheet of any size is held, and every change a person makes to it.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3). It uses `ground-figures` for every figure and day, and no part of a higher tier: a table's styles and signs are handed in.
- What it needs of the canvas, the formula engine and the page is handed in, and asked when a rule runs. A made set of a table's rules keeps nothing between two calls but that.
- `src/cells.ts` holds the sheet, as one closed function (`cellsSheet`). It is made once: what it keeps (results, which rows show, what an act changed) stands inside it, and a second one would know nothing of the first.
- An act gives a new sheet and shares with the old one what it does not touch. Nobody writes into a sheet that is there.
- The rules of the sheet that a downloaded file leaves out (how it is drawn, groups made by hand, tidying ...) still stand in the old folder, in `cells.js`. They take the names they need back, and hand theirs in by `theirs`; where they are not there the rules here go without them.
- `hit` and `AWAY` are given another value from outside: they are asked and set on the made sheet, never kept beside it.
- `src/cells-cleaners.ts` stands by itself, to be lifted into `ground-values` whole: nothing else goes into it, and others use only what `cellsCleaners` gives.
- No table shows or keeps anything else without the owner: `test/old/` holds what the old Studio answered, value by value, with the stand-ins of `test/handed.ts` and `test/handed-sheet.ts`.
- Its checks: `node --test "packages/ground-sheet/test/*.test.ts"`, and `node --test apps/bridge/test/the-sheet-in-two-halves.test.ts` while the sheet stands in two halves.
