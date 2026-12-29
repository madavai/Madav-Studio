# ground-sheet

What this part does: the sheet's own rules. Today the rules of every table: its cleaners, merged and hidden cells, colour by value, filters, groups, totals and what a cell says. Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3). It uses `ground-figures` for every figure and day, and no part of a higher tier: a table's styles and signs are handed in.
- What it needs of the canvas, the sheet and the page is handed in, and asked when a rule runs. A made set of rules keeps nothing between two calls but that.
- `src/cells-cleaners.ts` stands by itself, to be lifted into `ground-values` whole: nothing else goes into it, and others use only what `cellsCleaners` gives.
- The sheet itself (how it is held, and every change to it) still stands in the old folder. It joins the same made script.
- No table shows or keeps anything else without the owner: `test/old/` holds what the old Studio answered, value by value, with the stand-ins of `test/handed.ts`.
- Its checks: `node --test "packages/ground-sheet/test/*.test.ts"`
