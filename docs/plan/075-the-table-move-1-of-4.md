# 75. The table: move 1 of 4

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 54, 69

## What we agreed

One small move for "Table" (`packages/object-table`): 7 pieces cut out of other files. A table of cells: typed, sorted, filtered, with formulas. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/renderer.js`, lines 430-594 (about 165 lines): table. Step 69 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-table/src/renderer-table.ts`.
2. Take `old-studio/templates/canvas/renderer.js`, lines 175-212 (about 38 lines): colour by value. Step 69 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-table/src/renderer-colour-value.ts`.
3. Take `old-studio/templates/canvas/slides.js`, lines 226-308 (about 83 lines): table’s look. Steps 65 and 66 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-table/src/slides-table-look.ts`.
4. Take `old-studio/templates/cells.for-object-table.js`: styles, drawing. Step 43 cut it out of `cells.js` (lines 1840-1859, 2494-2495, 2729-2818 of that file as it was read).
   Put into `packages/object-table/src/cells-styles-drawing.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/sheetface.js`, lines 342-355 (about 14 lines): where what was typed begins, empty edges cut off, usual names. Step 44 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-table/src/sheetface-where-was-typed.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
6. Take `old-studio/templates/sources.js`, lines 1529-1586 (about 58 lines): a table's look. Steps 39, 44, 51 and 54 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-table/src/sources-table-look.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/tguide.js`, lines 20-25 (about 6 lines): which card fits which kind of choice, and why it opened. Step 34 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-table/src/tguide-card-fits-kind.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Table" has one home, can be understood alone, and can be changed without touching the rest.

## Good looks like

- Every row of the list stands at its new place.
- Each new file is TypeScript, with its types.
- The old folder no longer holds what moved.
- None of the new files uses anything of a higher tier.
- The part is used only through its front door.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- A stretch cannot be cut out without changing what the app does: it stays where it is, and the reason is written on this step.
- Something it needs has not moved yet: that stays in the old folder and is reached through the bridge.
- A check that passed before fails after the move: the step is not accepted. The check is never changed by whoever builds.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. Making one what is written twice (stage 8). Any new ability. Any change to what a person sees.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One small move: the rows of the list are taken from the copy and put at their new place as they are, not written again.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-table.md`. This is move 1 of 4 for this part.

## Tried

None.
