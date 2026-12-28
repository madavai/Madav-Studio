# 83. The chart: move 5 of 5

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 82

## What we agreed

One small move for "Chart: what every chart shares" (`packages/object-chart`): 8 files moved. Its head, its options, its panel cards, its data. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/small.js`, the rest of the file (about 46 lines): Draws very small charts (bars, columns, one bar in parts) for a home tile, and lays a design theme on whatever holds charts. First cut out, each into a file of its own in the old
folder, for a later step: lines 44-63 into `old-studio/templates/views/lib/widgets/small.for-tool-themes.js`.
   Put into `packages/object-chart/src/small.ts`.
2. Take `old-studio/templates/views/lib/widgets/ways.js`, the whole file (about 46 lines): Lets a chart show a value as an average, a count, how many different ones, the smallest or the largest instead of a sum.
   Put into `packages/object-chart/src/ways.ts`.
3. Take `old-studio/templates/editor/thennow.js`, the whole file (about 36 lines): The step Then and now of a chart: its switch and the two periods compared.
   Put into `packages/object-chart/src/editor-thennow.ts`.
4. Take `old-studio/templates/editor/timeplay.js`, the whole file (about 32 lines): The step Play through time of a monthly chart: its switch and its speed.
   Put into `packages/object-chart/src/timeplay.ts`.
5. Take `old-studio/templates/views/lib/widgets/beside.js`, the rest of the file (about 31 lines): Shows two or three measures, or two years, beside each other in one chart, and lets a press on the legend put a colour away. Step 39 took stretches out of this file before: the
lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 28-36 into `old-studio/templates/views/lib/widgets/beside.for-object-chart-forms.js`.
   Put into `packages/object-chart/src/beside.ts`.
6. Take `old-studio/templates/views/lib/widgets/goal.js`, the rest of the file (about 31 lines): The one rule of a figure and its goal: how much of it is reached, green, amber or red, the words that say so, and the drawing with a bar, a ring or a line. Step 40 took stretches out
of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 86-122 into `old-studio/templates/views/lib/widgets/goal.for-object-chart-forms.js`.
   Put into `packages/object-chart/src/goal.ts`.
7. Take `old-studio/templates/views/lib/widgets/partcol.js`, the whole file (about 29 lines): Gives one part of a chart, or a rise, a fall or the whole, a colour of its own, laid on once the chart is drawn.
   Put into `packages/object-chart/src/partcol.ts`.
8. Take `old-studio/templates/editor/chartpart.js`, the whole file (about 28 lines): A press on a part of a chart (axis, column, legend) opens that part’s card in the panel and lights the part.
   Put into `packages/object-chart/src/chartpart.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart.md`. This is move 5 of 5 for this part.

## Tried

None.
