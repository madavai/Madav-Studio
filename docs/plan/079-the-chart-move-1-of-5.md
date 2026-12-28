# 79. The chart: move 1 of 5

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 72, 75

## What we agreed

One small move for "Chart: what every chart shares" (`packages/object-chart`): 10 pieces cut out of other files. Its head, its options, its panel cards, its data. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/renderer.js`, lines 618-690 (about 73 lines): linked chart. Steps 69 and 75 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/renderer-linked-chart.ts`.
2. Take `old-studio/templates/editor/drawing.js`, lines 197-562 (about 366 lines): add a chart, its values. Step 30 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/drawing-add-chart-values.ts`.
3. Take `old-studio/templates/editor/pane.js`, lines 192-266 (about 75 lines): the Chart card. Step 66 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/pane-chart-card.ts`.
4. Take `old-studio/templates/editor/phrase.js`, lines 16-54 (about 39 lines): reading to a chart.
   Put into `packages/object-chart/src/phrase-reading-chart.ts`.
5. Take `old-studio/templates/editor/shapes.for-object-chart.js`: fills to a figure. Step 72 cut it out of `shapes.js` (lines 117-165 of that file as it was read).
   Put into `packages/object-chart/src/shapes-fills-figure.ts`.
6. Take `old-studio/templates/sketch.for-object-chart.js`: figures for a chart. Step 49 cut it out of `sketch.js` (lines 188-197 of that file as it was read).
   Put into `packages/object-chart/src/sketch-figures-chart.ts`.
7. Take `old-studio/templates/stamp.for-object-chart.js`: the line itself. Step 31 cut it out of `stamp.js` (lines 14-18 of that file as it was read).
   Put into `packages/object-chart/src/stamp-line-itself.ts`.
8. Take `old-studio/templates/views/lib/kpihost.js`, lines 122-302 (about 181 lines): engine joined to rows. Step 34 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart/src/kpihost-engine-joined-rows.ts`.
9. Take `old-studio/templates/views/lib/widgets/coldraw.js`, lines 204-235 (about 32 lines): the smooth curve, a figure's small course, breaks at gaps: pure, used by many drawings.
   Put into `packages/object-chart/src/coldraw-smooth-curve-figure.ts`.
10. Take `old-studio/templates/views/lib/widgets/figures.for-object-chart.js`: which figure a group's label shows. Step 42 cut it out of `figures.js` (lines 54-67 of that file as it was read).
   Put into `packages/object-chart/src/figures-figure-group-label.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart.md`. This is move 1 of 5 for this part.

## Tried

None.
