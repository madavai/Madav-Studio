# 43. The sheet's own rules are drawn out

- State: Building
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 32

## What we agreed

One small move for "The sheet's own rules" (`packages/ground-sheet`): 1 file moved. How a sheet is kept and changed: its cells, rows and columns, and every change a person makes to them. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/cells.js`, the rest of the file (about 3,093 lines): The rules of every table: how a sheet of any size is held, every change to it, and what a cell says and wears. Steps 30 and 32 took stretches out of this file before: the lines are those of the
file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 155-410, 1878-2060 into `old-studio/templates/cells.for-ground-values.js`; lines 1840-1859, 2494-2495, 2729-2818 into `old-studio/templates/cells.for-object-table.js`.
   Put into `packages/ground-sheet/src/cells.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "The sheet's own rules" has one home, can be understood alone, and can be changed without touching the rest.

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
and where it is put). 27 December 2026, asked where the sheet's own rules live: "A ground part of its own".

### Agent understood

One small move: the rows of the list are taken from the copy and put at their new place as they are, not written again.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-sheet.md`.

## Tried

None.
