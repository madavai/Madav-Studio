# ground-counting

What this part does: totals, periods, pivots, checks and business rules. Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier. It keeps nothing between two calls.
- No total and no rule answers differently without the owner: `test/` holds what the old Studio answered, value by value.
- Its checks: `node --test "packages/ground-counting/test/*.test.ts"`
