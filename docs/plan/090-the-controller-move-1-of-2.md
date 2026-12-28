# 90. The controller: move 1 of 2

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 85, 87

## What we agreed

One small move for "Controller" (`packages/object-controller`): 10 pieces cut out of other files. A slider, a dial, a play bar: something a person moves to change what is shown. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/moving.js`, lines 26-114 (about 89 lines): a controller drawn. Step 87 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-controller/src/moving-controller-drawn.ts`.
2. Take `old-studio/templates/editor/forks.js`, lines 97-142 (about 46 lines): worked out by a formula.
   Put into `packages/object-controller/src/forks-worked-out-formula.ts`.
3. Take `old-studio/templates/editor/motion.js`, lines 275-407 (about 133 lines): its card, slides, scenes.
   Put into `packages/object-controller/src/motion-card-slides-scenes.ts`.
4. Take `old-studio/templates/editor/motion.js`, lines 57-124 (about 68 lines): what it drives, its tabs.
   Put into `packages/object-controller/src/motion-drives-tabs.ts`.
5. Take `old-studio/templates/editor/stepgal.js`, lines 58-83 (about 26 lines): controllers’ samples.
   Put into `packages/object-controller/src/stepgal-controllers-samples.ts`.
6. Take `old-studio/templates/editor/stepgal.js`, lines 164-171 (about 8 lines): one placed.
   Put into `packages/object-controller/src/stepgal-placed.ts`.
7. Take `old-studio/templates/editor/steps.js`, lines 428-594 (about 167 lines): what a click does.
   Put into `packages/object-controller/src/steps-click-does.ts`.
8. Take `old-studio/templates/motion.js`, lines 89-164 (about 76 lines): controllers’ values.
   Put into `packages/object-controller/src/motion-controllers-values.ts`.
9. Take `old-studio/templates/views/lib/widgets/forms.for-object-controller.js`: dragging a mark, a chart that steers the others. Step 85 cut it out of `forms.js` (lines 43-175 of that file as it was read).
   Put into `packages/object-controller/src/forms-dragging-mark-chart.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
10. Take `old-studio/templates/views/lib/widgets/forms.for-object-controller.js`: the board to decide at, drawn and kept. Step 85 cut it out of `forms.js` (lines 176-252 of that file as it was read).
   Put into `packages/object-controller/src/forms-board-decide-drawn.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Controller" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-controller.md`. This is move 1 of 2 for this part.

## Tried

None.
