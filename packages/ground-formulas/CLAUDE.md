# ground-formulas

What this part does: reads a formula and works it out. So far it holds the pieces round the engine:
a formula typed and said, the headings a formula's sentence offers and its first rows tried, a living sentence's figures,
a column made by a formula, a workbook's formulas come in, a sheet's typed changes done again.

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, and names no page, store, network, clock or chance. What it needs of those is handed in, and asked each time.
- The formula engine itself has not moved yet: each piece is handed what it asks of it (`formula()`), never the engine whole.
- `workbookFormulas` and `typedChanges` remember something between two calls: a page makes one set of each and keeps it.
- No answer changes without the owner: `test/` holds what the old Studio answered, value by value.
- Its checks: `node --test "packages/ground-formulas/test/*.test.ts"`
