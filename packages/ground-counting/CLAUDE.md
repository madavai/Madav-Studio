# ground-counting

What this part does: totals, periods, pivots, checks and business rules. Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door. A name there says whose it is (`thenNowPick`, `noticeOver`): a bare one (`name`, `periods`) renames words in other made scripts of the part.
- It is the ground (tier 3): it uses no part of a higher tier.
- It keeps nothing between two calls, but for three makers that remember on purpose: `ledgerBook`, `columnsRules` and `namesRules`. Each is asked once a page: two of them would not know of each other.
- Its sentences are `ground-words`'. They are handed in (`words`), and only their types are brought in: bringing in a word itself gives words of every made script of this part another name.
- What a rule needs of something that has not moved is handed in, never fetched, and asked each time, for some of it comes later. What it is handed it never writes into.
- A chart engine makes its rules once (`linesRules`, `timesRules`, `notedRules`) from its page's columns, lists and measures. What another file gives a new value while the page runs is a question there, never a value.
- The sums a chart is given (`cube`) may be frozen: a rule that writes into them (`yearPut`, `derive`) looks first, or it stops with an error.
- `figuresRules` and `orderRules` are asked for every line and every member. They are handed the exact adding and the order "as in the data" as they are, never as a question: that would be a call more each time. `apps/bridge/test/handed-once.test.ts` holds that nothing replaces the two.
- A running state (`mean`, `over`, `way(…).add`) is written into: whoever adds begins with a state of its own and never freezes it.
- How a period is written stands by itself, in `periods-words.ts`: the plan had it for `ground-figures`, and it asks nothing of this part.
- `filters`, `masters`, `newer`, `judge`, `pivot`, `board` and `handle` have their cleaners elsewhere. `test/handed-cleaners.ts` keeps them for the tests until they have a part of their own.
- No total and no rule answers differently without the owner: `test/` holds what the old Studio answered, value by value. The files `test/handed*.ts` stand in for what is handed in: change one, and the kept answers no longer hold.
- Its checks: `node --test "packages/ground-counting/test/*.test.ts"`
