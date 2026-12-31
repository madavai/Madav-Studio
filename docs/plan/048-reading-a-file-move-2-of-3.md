# 48. Reading a file: move 2 of 3

- State: Building
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 47

## What we agreed

One small move for "Reading a file" (`packages/ground-reading`): 1 file moved. A spreadsheet, an export, a presentation file: read into values. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/ingest.js`: what is left of it for this part, the readers that turn any file of figures into plain values, also in the background. No step took a stretch out of this file before.
   What stays in the old file, each until its own step, and no file of its own is made for it: the browser's saved files and unsaved typing, for Keeping (lines 3393-3543, 3615-3781 of the file as it is on 31 December 2026);
   the cleaners of values (lines 945-956, 1514-1593, 2623-3097); front page totals, a piece of Counting that step 39 left (lines 1190-1225). Left behind, not moved: five fixed readers that nothing in the app calls (lines 1039-1513, 1594-1683).
   Put into `packages/ground-reading/src/ingest.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

What is left of the file for this part is what remains once the stretches of other parts are set aside. Those stretches stay in the old file until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Reading a file" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-reading.md`. This is move 2 of 3 for this part.

## Tried

None.
