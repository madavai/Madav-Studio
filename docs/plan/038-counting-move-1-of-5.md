# 38. Counting: move 1 of 5

- State: Building
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 31

## What we agreed

One small move for "Counting and data rules" (`packages/ground-counting`): 10 pieces cut out of other files. Totals, periods, pivots, checks and business rules. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/blocks.js`, lines 3108-3202 (about 95 lines): budget, burn-down, break-even.
   Put into `packages/ground-counting/src/blocks-budget-burn-down.ts`.
2. Take `old-studio/templates/blocks.js`, lines 2190-2271 (about 82 lines): records, pace, stock.
   Put into `packages/ground-counting/src/blocks-records-pace-stock.ts`.
3. Take `old-studio/templates/blocks.js`, lines 1788-1840 (about 53 lines): forecast, outlier.
   Put into `packages/ground-counting/src/blocks-forecast-outlier.ts`.
4. Take `old-studio/templates/canvas/guides.js`, lines 1076-1144 (about 69 lines): series. Step 30 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/guides-series.ts`.
5. Take `old-studio/templates/canvas/guides.js`, lines 723-746 (about 24 lines): sort. Step 30 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/guides-sort.ts`.
6. Take `old-studio/templates/canvas/tabletools.js`, lines 16-37 (about 22 lines): table as figures.
   Put into `packages/ground-counting/src/tabletools-table-figures.ts`.
7. Take `old-studio/templates/dive.js`, lines 20-58 (about 39 lines): which grouping comes next and what each level shows.
   Put into `packages/ground-counting/src/dive-grouping-comes-next.ts`.
8. Take `old-studio/templates/exact.for-ground-counting.js`: exact adding. Step 31 cut it out of `exact.js` (lines 37-54 of that file as it was read).
   Put into `packages/ground-counting/src/exact-adding.ts`.
9. Take `old-studio/templates/grid.js`, lines 75-260 (about 186 lines): rows filtered, searched and ordered; what a filter offers.
   Put into `packages/ground-counting/src/grid-rows-filtered-searched.ts`.
10. Take `old-studio/templates/howmade.js`, lines 16-20, 31 (about 6 lines): which word a total needs, and which form fits.
   Put into `packages/ground-counting/src/howmade-word-total-needs.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Counting and data rules" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-counting.md`. This is move 1 of 5 for this part.

## Tried

None.
