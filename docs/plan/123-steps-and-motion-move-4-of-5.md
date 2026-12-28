# 123. Steps and motion: move 4 of 5

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 122

## What we agreed

One small move for "Steps and motion" (`packages/tool-steps`): 10 files moved. Things appear, move and react, step by step. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/looks.js`, the whole file (about 169 lines): The step of looks (the same things arranged more than once), its scrub and play, and the look a step shows.
   Put into `packages/tool-steps/src/editor-looks.ts`.
2. Take `old-studio/templates/editor/recipes.js`, the whole file (about 145 lines): The step “When … then …”: a thing’s recipes, each with its trigger, what happens, how much and how long.
   Put into `packages/tool-steps/src/editor-recipes.ts`.
3. Take `old-studio/templates/stepby.js`, the whole file (about 134 lines): Makes ordinary steps from a script (a sentence a step, things lit by their names) or from the arrows between things.
   Put into `packages/tool-steps/src/stepby.ts`.
4. Take `old-studio/templates/editor/stepsby.js`, the whole file (about 125 lines): Steps made from the script, from the arrows, from a chart’s months or from what is remarkable, with their rows on the strip’s card.
   Put into `packages/tool-steps/src/stepsby.ts`.
5. Take `old-studio/templates/forks.js`, the whole file (about 118 lines): A story that forks, and steps that count only while a figure meets a condition: which step is next, the paths, what is skipped.
   Put into `packages/tool-steps/src/forks.ts`.
6. Take `old-studio/templates/camera.js`, the rest of the file (about 109 lines): Works out where the view stands when a step moves closer to things on a slide or a dashboard, and how a show flies over all slides laid out as one map. First cut out, each into a file of its own in
the old folder, for a later step: lines 107-147 into `old-studio/templates/camera.for-tool-presenting.js`.
   Put into `packages/tool-steps/src/camera.ts`.
7. Take `old-studio/templates/editor/timeline.js`, the whole file (about 106 lines): The band under the page with the steps as rows and their things as bars: dragged to reorder, to wait and to last.
   Put into `packages/tool-steps/src/timeline.ts`.
8. Take `old-studio/templates/views/lib/widgets/dsteps.js`, the whole file (about 104 lines): Keeps a dashboard's steps: the strip, which tile shows in which step, and what each tile does while a step is chosen.
   Put into `packages/tool-steps/src/dsteps.ts`.
9. Take `old-studio/templates/editor/forks.js`, the rest of the file (about 97 lines): The cards for a step’s choices, its condition on a figure, the story’s map, and a controller worked out from others by a formula. Step 90 took stretches out of this file before: the lines are
those of the file as it was read.
   Put into `packages/tool-steps/src/editor-forks.ts`.
10. Take `old-studio/templates/canvas/appears.js`, the whole file (about 96 lines): Says when a thing comes on a slide: with the slide, on the next press or after the one before, and a text point by point.
   Put into `packages/tool-steps/src/appears.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Steps and motion" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-steps.md`. This is move 4 of 5 for this part.

## Tried

None.
