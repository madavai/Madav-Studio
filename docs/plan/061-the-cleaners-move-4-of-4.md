# 61. The cleaners: move 4 of 4

- State: Ready
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 60

## What we agreed

One small move for "Values and their cleaners" (`packages/ground-values`): 2 files moved. What is kept is values, cleaned by one rule. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/objects.js`, the rest of the file (about 447 lines): Cleans each thing kept on a slide or a theme’s page; holds the gallery of shapes and the rules that draw them. First cut out, each into a file of its own in the old folder, for a later
step: lines 387-489 into `old-studio/templates/canvas/objects.for-object-media.js`; lines 549-1011 into `old-studio/templates/canvas/objects.for-object-shape.js`; lines 1013-1036 into `old-studio/templates/canvas/objects.for-object-typography.js`.
   Put into `packages/ground-values/src/objects.ts`.
2. Take `old-studio/templates/canvas/model.js`, the rest of the file (about 299 lines): Names everything a slide may hold and cleans whatever is read back: things, colours, looks, words. Step 30 took the rounding out of this file: the lines are those of the file as it stands on
2 January 2027. First cut out, each into a file of its own in the old folder, for a later step: lines 201-329, 426-470 into `old-studio/templates/canvas/model.for-object-appearance.js`; lines 472-564 into `old-studio/templates/canvas/model.for-object-text.js`.
   Put into `packages/ground-values/src/model.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Values and their cleaners" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-values.md`. This is move 4 of 4 for this part.

## Tried

None.
