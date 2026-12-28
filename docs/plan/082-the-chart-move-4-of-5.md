# 82. The chart: move 4 of 5

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 35, 81

## What we agreed

One small move for "Chart: what every chart shares" (`packages/object-chart`): 10 files moved. Its head, its options, its panel cards, its data. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/axes.js`, the rest of the file (about 110 lines): Works out the two scales of a chart that has two, the trend line, and the marks of a figure cut at a scale's end; and draws the Combined chart. First cut out, each into a file of
its own in the old folder, for a later step: lines 110-168 into `old-studio/templates/views/lib/widgets/axes.for-object-chart-forms.js`.
   Put into `packages/object-chart/src/axes.ts`.
2. Take `old-studio/templates/stickers.js`, the whole file (about 95 lines): Ready operations put on a chart by one drop and peeled off again: against last year, top 3, share of the total, running total.
   Put into `packages/object-chart/src/stickers.ts`.
3. Take `old-studio/templates/callouts.js`, the rest of the file (about 78 lines): Notes pinned to one point of a chart: where each note stands, its arrow, and hiding it while its point is filtered out. Step 58 took stretches out of this file before: the lines are those of the
file as it was read.
   Put into `packages/object-chart/src/callouts.ts`.
4. Take `old-studio/templates/notice.js`, the rest of the file (about 76 lines): Finds a spike, a drop, a record or a broken trend in a chart's figures by fixed rules, and says it in one line under the chart's head. Steps 33 and 39 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/object-chart/src/notice.ts`.
5. Take `old-studio/templates/working.js`, the rest of the file (about 72 lines): Hold a press, or the key W, and every figure on the page shows a step saying where it comes from: file, rows, sum, filters. Step 35 took stretches out of this file before: the lines are those of
the file as it was read.
   Put into `packages/object-chart/src/working.ts`.
6. Take `old-studio/templates/views/lib/widgets/noted.js`, the rest of the file (about 61 lines): Gathers, period by period, the figures a chart is really drawn from, so that the line under its head speaks of those and never of a count of its own. Step 40 took stretches out of
this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/noted.ts`.
7. Take `old-studio/templates/views/lib/widgets/times.js`, the rest of the file (about 53 lines): Lets a chart run by day, week, month, quarter or year, and shows years beside each other. Step 40 took stretches out of this file before: the lines are those of the file as it was
read.
   Put into `packages/object-chart/src/times.ts`.
8. Take `old-studio/templates/views/lib/widgets/apiece.js`, the whole file (about 52 lines): A figure that compares two periods is counted with each of those periods ranked by itself.
   Put into `packages/object-chart/src/apiece.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
9. Take `old-studio/templates/editor/notes.js`, the whole file (about 50 lines): The step Callouts: a note pinned to a point of a chart by a click, its words typed in the step.
   Put into `packages/object-chart/src/notes.ts`.
10. Take `old-studio/templates/thennow.js`, the rest of the file (about 46 lines): Draws one chart for two periods, one over the other, with a slider that wipes from then to now. Step 39 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/thennow.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart.md`. This is move 4 of 5 for this part.

## Tried

None.
