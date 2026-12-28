# 84. The chart's forms: move 1 of 3

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 68, 83

## What we agreed

One small move for "Chart: its forms" (`packages/object-chart-forms`): 8 pieces cut out of other files. Columns, lines, pies, maps, the pivot table and the rest. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/matter.for-object-chart-forms.js`: chart drawn with matter. Step 68 cut it out of `matter.js` (lines 11-33 of that file as it was read).
   Put into `packages/object-chart-forms/src/matter-chart-drawn.ts`.
2. Take `old-studio/templates/pivot.for-object-chart-forms.js`: a part moved between the boxes. Step 41 cut it out of `pivot.js` (lines 563-616 of that file as it was read).
   Put into `packages/object-chart-forms/src/pivot-part-moved-between.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/viewer.js`, lines 459-1563 (about 1,105 lines): charts drawn. Step 39 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart-forms/src/viewer-charts-drawn.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/views/lib/widgets/axes.for-object-chart-forms.js`: the Combined chart. Step 82 cut it out of `axes.js` (lines 110-168 of that file as it was read).
   Put into `packages/object-chart-forms/src/axes-combined-chart.ts`.
5. Take `old-studio/templates/views/lib/widgets/beside.for-object-chart-forms.js`: bars beside each other. Step 83 cut it out of `beside.js` (lines 28-36 of that file as it was read).
   Put into `packages/object-chart-forms/src/beside-bars-other.ts`.
6. Take `old-studio/templates/views/lib/widgets/goal.for-object-chart-forms.js`: the figure with its goal, drawn. Step 83 cut it out of `goal.js` (lines 86-122 of that file as it was read).
   Put into `packages/object-chart-forms/src/goal-figure-drawn.ts`.
7. Take `old-studio/templates/views/lib/widgets/kpi.js`, lines 1-140 (about 140 lines): scorecard, forecast. Step 80 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart-forms/src/kpi-scorecard-forecast.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
8. Take `old-studio/templates/views/lib/widgets/options.for-object-chart-forms.js`: small drawings. Step 81 cut it out of `options.js` (lines 559-649 of that file as it was read).
   Put into `packages/object-chart-forms/src/options-small-drawings.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Chart: its forms" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart-forms.md`. This is move 1 of 3 for this part.

## Tried

None.
