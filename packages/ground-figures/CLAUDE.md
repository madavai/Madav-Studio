# ground-figures

What this part does: how a figure and a date are written, and a written figure read. Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier. It keeps nothing between two calls but the list of the signs of money, made once for one table of signs (`src/cells-figures-dates.ts`).
- No figure or date is written differently without the owner: `test/` holds what the old Studio wrote, value by value.
- Its checks: `node --test "packages/ground-figures/test/*.test.ts"`
