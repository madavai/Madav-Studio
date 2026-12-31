# ground-counting

What this part does: totals, periods, pivots, checks and business rules. Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door. A name there says whose it is (`thenNowPick`, `noticeOver`): a bare one (`name`) renames words of the bridge in every made script of the part.
- It is the ground (tier 3): it uses no part of a higher tier. It keeps nothing between two calls.
- What a rule needs of something that has not moved is handed in, never fetched, and asked each time, for some of it comes later. What it is handed it never writes into.
- A chart engine makes its rules once (`linesRules`, `timesRules`, `notedRules`) from its page's columns, lists and measures. What another file gives a new value while the page runs is a question there, never a value.
- The sums a chart is given (`cube`) may be frozen: a rule that writes into them looks first, or it stops with an error.
- No total and no rule answers differently without the owner: `test/` holds what the old Studio answered, value by value. The files `test/handed*.ts` stand in for what is handed in: change one, and the kept answers no longer hold.
- Its checks: `node --test "packages/ground-counting/test/*.test.ts"`
