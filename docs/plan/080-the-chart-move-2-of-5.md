# 80. The chart: move 2 of 5

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 19, 77, 79

## What we agreed

One small move for "Chart: what every chart shares" (`packages/object-chart`): 8 pieces cut out of other files. Its head, its options, its panel cards, its data. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/goals.js`, lines 1-21 (about 21 lines): which months and lines a goal is counted from.
   Put into `packages/object-chart/src/goals-months-lines-goal.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/views/lib/widgets/heads.js`, lines 231-316 (about 86 lines): forms it can take.
   Put into `packages/object-chart/src/heads-forms-can-take.ts`.
3. Take `old-studio/templates/views/lib/widgets/inserts.js`, lines 65-80 (about 16 lines): the chart a column makes.
   Put into `packages/object-chart/src/inserts-chart-column-makes.ts`.
4. Take `old-studio/templates/views/lib/widgets/kpi.js`, lines 141-348 (about 208 lines): one chart drawn.
   Put into `packages/object-chart/src/kpi-chart-drawn.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/views/lib/widgets/markmenu.js`, lines 13-36 (about 24 lines): what a mark stands for and offers.
   Put into `packages/object-chart/src/markmenu-mark-stands-offers.ts`.
6. Take `old-studio/templates/views/lib/widgets/more.js`, lines 5-55 (about 51 lines): small sums shared by these forms, and a table's sheet for a download (lines 20-36).
   Put into `packages/object-chart/src/more-small-sums-shared.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/views/lib/widgets/reading.js`, lines 300-524 (about 225 lines): what the engine answers.
   Put into `packages/object-chart/src/reading-engine-answers.ts`.
8. Take `old-studio/templates/views/lib/widgets/tables.for-object-chart.js`: a chart linked to a table. Step 77 cut it out of `tables.js` (lines 84-125 of that file as it was read).
   Put into `packages/object-chart/src/tables-chart-linked-table.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Chart: what every chart shares" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart.md`. This is move 2 of 5 for this part.

## Tried

None.
