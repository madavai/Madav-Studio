# ground-formulas

What this part does: reads a formula and works it out. So far it holds the pieces round the engine:

- the rarer functions (`src/morefns.ts`) and those whose answer fills several cells (`src/fillfns.ts`), each a line of the engine's one table;
- a formula taken apart into choices and written back from them, said as a sentence (`src/fpicks.ts`), and how each formula works (`src/fhow.ts`);
- a formula typed and said, the headings a formula's sentence offers and its first rows tried, a living sentence's figures,
  a column made by a formula, a workbook's formulas come in, a sheet's typed changes done again.

What holds for it:

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, and names no page, store, network, clock or chance. What it needs of those is handed in, and asked each time.
- The formula engine itself has not moved yet: each piece is handed what it asks of it, never the engine whole. What the engine and its rules say to each other is `src/engine.ts`, types alone.
- A new function is a line of `morefns.ts` or `fillfns.ts`, never code in a screen. It asks the engine for a value, a range or a day (`Hand`), and has no reader of its own.
- The sentences stand in `ground-words` and are handed in (`said`). Brought in from there, they would give names in the part's other made scripts another spelling.
- `workbookFormulas`, `typedChanges`, `laterFunctions` and `formulaPicks` remember something between two calls: a page makes one set of each and keeps it.
- No answer changes without the owner: `test/` holds what the old Studio answered, value by value.
- Its tests ask the old engine (`old-studio/templates/formula.js`) until the engine stands here: `test/engine-stands-in.ts` is the one place to change then.
- Its checks: `node --test "packages/ground-formulas/test/*.test.ts"`
