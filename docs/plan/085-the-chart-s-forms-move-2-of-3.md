# 85. The chart's forms: move 2 of 3

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 84

## What we agreed

One small move for "Chart: its forms" (`packages/object-chart-forms`): 10 files moved. Columns, lines, pies, maps, the pivot table and the rest. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/forms.js`, the rest of the file (about 459 lines): Draws most forms of chart: a big figure, gauge, bars, pie, tree map, heat map, map, scatter, table, radar, funnel and more. First cut out, each into a file of its own in the old
folder, for a later step: lines 43-175, 176-252 into `old-studio/templates/views/lib/widgets/forms.for-object-controller.js`.
   Put into `packages/object-chart-forms/src/forms.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/matter.js`, the rest of the file (about 287 lines): A thing’s height, light and material, and charts drawn as falling pieces, as liquid or as a walk through the months. Steps 66 and 67 took stretches out of this file before: the lines are those of
the file as it was read.
   Put into `packages/object-chart-forms/src/matter.ts`.
3. Take `old-studio/templates/pivotdraw.js`, the whole file (about 286 lines): Draws the pivot table: headings, rows that open and shut, sub-totals, filters on headings, sorting, search, and what a figure is made of.
   Put into `packages/object-chart-forms/src/pivotdraw.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/figart.js`, the whole file (about 219 lines): Draws a chart's figures as art (rings, ribbons, rays, dots) or as a small living town where each house is a member.
   Put into `packages/object-chart-forms/src/figart.ts`.
5. Take `old-studio/templates/views/lib/widgets/coldraw.js`, the rest of the file (about 204 lines): Draws columns, a line and an area, split or not, with a second line, a target, a trend and a what-if, for the app and a downloaded page alike. Step 79 took stretches out of this
file before: the lines are those of the file as it was read.
   Put into `packages/object-chart-forms/src/coldraw.ts`.
6. Take `old-studio/templates/pivotcards.js`, the whole file (about 168 lines): The right panel's cards of a pivot table: fields, the four boxes, the part in hand, ready pivots to start from, and the layout.
   Put into `packages/object-chart-forms/src/pivotcards.ts`.
7. Take `old-studio/templates/views/lib/widgets/pivots.js`, the rest of the file (about 165 lines): Hands the pivot table its lines and figures from the page, asks for its drawing, and says what its panel cards need to know of the data. First cut out, each into a file of its own
in the old folder, for a later step: lines 81-113 into `old-studio/templates/views/lib/widgets/pivots.for-tool-hand-on.js`.
   Put into `packages/object-chart-forms/src/pivots.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
8. Take `old-studio/templates/views/lib/widgets/more.js`, the rest of the file (about 144 lines): Four more forms: a row of figures, every line as a table, a list of members with columns, and started and stopped month by month. Step 80 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/object-chart-forms/src/more.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
9. Take `old-studio/templates/views/lib/widgets/cforms.js`, the whole file (about 118 lines): Connects four later forms of chart (stock, pie of pie, filled map, bubble map) to the engine: what each keeps, its options, whether the data fits, and what is handed to its drawing.
   Put into `packages/object-chart-forms/src/cforms.ts`.
10. Take `old-studio/templates/views/lib/widgets/fillmap.js`, the rest of the file (about 118 lines): Finds countries by their names in three languages, fills them by their figure in five steps, and sets down the bubbles of the bubble map so that none covers another. Step 40
took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart-forms/src/fillmap.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart-forms.md`. This is move 2 of 3 for this part.

## Tried

None.
