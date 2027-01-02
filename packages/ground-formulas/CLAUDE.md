# ground-formulas

What this part does: reads a formula and works it out. It holds the one formula engine (`src/formula.ts`) and the pieces round it:

- the rarer functions (`src/morefns.ts`) and those whose answer fills several cells (`src/fillfns.ts`), each a line of the engine's one table;
- a formula taken apart into choices and written back from them, said as a sentence (`src/fpicks.ts`), and how each formula works (`src/fhow.ts`);
- a formula typed and said, the headings a formula's sentence offers and its first rows tried, a living sentence's figures,
  a column made by a formula, a workbook's formulas come in, a sheet's typed changes done again;
- controllers that follow each other by a formula, such as price times volume (`src/wired.ts`).

What holds for it:

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, and names no page, store, network, clock or chance. What it needs of those is handed in, and asked each time.
- There is one engine, `formulaEngine(ask)`, made once by the old line (`old-studio/templates/formula.js`) as that loads, and handed what it asks of the outside: the links, what stands on the page, the clock.
  What others set later (who answers for other sources, what the canvas hands in) stands in one object both sides look at (`Shared`), so no rule pays a call for it: a call more is counted for every cell.
- A term of another source stands in `packages/ground-links`: made before the engine, which is handed eight names of it, and then handed the engine's readers (`inner`) once.
  A file's formula taken in, and the language it writes its months in, stand in `packages/ground-reading`, which is handed the same readers.
- The controllers (`wired`) bring no engine in: who asks hands it over with each question. A dragged controller asks at every move of the pointer, so no call is added: one for a moved input, 62 at most for a moved result.
  A downloaded file carries those who ask for `wired` and not `wired` itself, so there no controller follows another, as in the old Studio.
- The other pieces are handed what they ask of the engine, never the engine whole. What the engine and its rules say to each other is `src/engine.ts`, types alone.
- A new function is a line of `morefns.ts` or `fillfns.ts`, never code in a screen; only what the first screen asks is a line of the engine's own table (`FNS`). It asks the engine for a value, a range or a day (`Hand`), and has no reader of its own.
- The sentences stand in `ground-words` and are handed in (`said`). Brought in from there, they would give names in the part's other made scripts another spelling.
- `formulaEngine`, `workbookFormulas`, `typedChanges`, `laterFunctions` and `formulaPicks` remember something between two calls: a page makes one set of each and keeps it.
- No answer changes without the owner: `test/` holds what the old Studio answered, value by value.
- Its tests make the engine by the old line, in a box of its own (`test/engine-stands-in.ts`), and put the kept questions to it (`test/asked-engine.ts`). When the old file has gone, that first one is the one place to change.
- Its checks: `node --test "packages/ground-formulas/test/*.test.ts"`
