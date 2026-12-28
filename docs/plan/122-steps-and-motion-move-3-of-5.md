# 122. Steps and motion: move 3 of 5

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 121

## What we agreed

One small move for "Steps and motion" (`packages/tool-steps`): 8 files moved. Things appear, move and react, step by step. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/guides.js`, the rest of the file (about 709 lines): Shows a slide or dashboard step by step; also lines things up and keeps joined lines joined. Steps 30, 38 and 71 took stretches out of this file before: the lines are those of the file as it
was read. First cut out, each into a file of its own in the old folder, for a later step: lines 748-874, 668-685 into `old-studio/templates/canvas/guides.for-tool-workbench.js`.
   Put into `packages/tool-steps/src/guides.ts`.
2. Take `old-studio/templates/canvas/moving.js`, the rest of the file (about 596 lines): Moves things on a slide or dashboard while shown: by time, pointer, scroll or a slider; also draws sliders and living blocks. Steps 87 and 90 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/tool-steps/src/moving.ts`.
3. Take `old-studio/templates/editor/steps.js`, the rest of the file (about 430 lines): The step strip and its card, how things come in and go, what a click does; and the screen’s copy, paste, order, menus and all its keys. Step 90 took stretches out of this file before: the
lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 595-695, 735-832, 696-733 into `old-studio/templates/editor/steps.for-tool-workbench.js`.
   Put into `packages/tool-steps/src/steps.ts`.
4. Take `old-studio/templates/looks.js`, the whole file (about 289 lines): The rules of looks: the same things arranged more than once, what each look changes, the way between two, and which look a step, click or controller goes to.
   Put into `packages/tool-steps/src/looks.ts`.
5. Take `old-studio/templates/motion.js`, the rest of the file (about 287 lines): The rules of motion: what drives a thing, what follows and how, every controller’s values, and how all stands finished in a file. Steps 90 and 107 took stretches out of this file before: the lines
are those of the file as it was read.
   Put into `packages/tool-steps/src/motion.ts`.
6. Take `old-studio/templates/recipes.js`, the rest of the file (about 254 lines): The rules of “When … then …”: which triggers and effects exist, a thing’s recipes cleaned, what each shows now, and their twin in a file. Step 108 took stretches out of this file before: the lines
are those of the file as it was read.
   Put into `packages/tool-steps/src/recipes.ts`.
7. Take `old-studio/templates/editor/motion.js`, the rest of the file (about 209 lines): The Motion card (what a thing follows) and the step of a controller: its kind, values, what it drives, where it stands. Step 90 took stretches out of this file before: the lines are those of
the file as it was read.
   Put into `packages/tool-steps/src/editor-motion.ts`.
8. Take `old-studio/templates/editor/stepgal.js`, the rest of the file (about 181 lines): The windows Steps and Controllers: cards that play, their options, and what each does when used. Step 90 took stretches out of this file before: the lines are those of the file as it was
read.
   Put into `packages/tool-steps/src/stepgal.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-steps.md`. This is move 3 of 5 for this part.

## Tried

None.
