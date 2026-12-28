# 88. The living blocks: move 2 of 3

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 71, 87

## What we agreed

One small move for "Chart: the living blocks" (`packages/object-chart-blocks`): 1 file moved. Blocks that move with the data. A second chart family today. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/blocks.js`, the rest of the file (about 3,998 lines): The rules of all living blocks: the options each takes, its figures, and what is drawn at each moment of its play. Steps 38 and 71 took stretches out of this file before: the lines are those of
the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 3720-3754 into `old-studio/templates/blocks.for-tool-hand-on.js`.
   Put into `packages/object-chart-blocks/src/blocks.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Chart: the living blocks" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart-blocks.md`. This is move 2 of 3 for this part.

## Tried

None.
