# 137. Dashboard: move 1 of 4

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 131, 135

## What we agreed

One small move for "Dashboard" (`packages/process-dashboard`): 10 pieces cut out of other files. Charts on a grid, with filters, tabs and saved views. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/head.for-process-dashboard.js`: stand-ins. Step 130 cut it out of `head.js` (lines 277-321 of that file as it was read).
   Put into `packages/process-dashboard/src/head-stand-ins.ts`.
2. Take `old-studio/templates/editor/sections.for-process-dashboard.js`: sample tiles. Step 119 cut it out of `sections.js` (lines 318-370 of that file as it was read).
   Put into `packages/process-dashboard/src/sections-sample-tiles.ts`.
3. Take `old-studio/templates/shell/documents.for-process-dashboard.js`: names, empty one. Step 135 cut it out of `documents.js` (lines 212-377 of that file as it was read).
   Put into `packages/process-dashboard/src/documents-names-empty.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/shell/documents.for-process-dashboard.js`: made, copied. Step 135 cut it out of `documents.js` (lines 1272-1311 of that file as it was read).
   Put into `packages/process-dashboard/src/documents-made-copied.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/shell/mine.for-process-dashboard.js`: a dashboard packed, sent, put in place. Step 53 cut it out of `mine.js` (lines 22-143 of that file as it was read).
   Put into `packages/process-dashboard/src/mine-dashboard-packed-sent.ts`.
6. Take `old-studio/templates/views/lib/widgets/hand.for-process-dashboard.js`: the doorway for the editing screen. Step 130 cut it out of `hand.js` (lines 873-1218 of that file as it was read).
   Put into `packages/process-dashboard/src/hand-doorway-editing-screen.ts`.
7. Take `old-studio/templates/views/lib/widgets/hand.for-process-dashboard.js`: a tile's values set. Step 130 cut it out of `hand.js` (lines 663-872 of that file as it was read).
   Put into `packages/process-dashboard/src/hand-tile-values-set.ts`.
8. Take `old-studio/templates/views/lib/widgets/hand.for-process-dashboard.js`: tiles made, copied, renamed. Step 130 cut it out of `hand.js` (lines 483-660 of that file as it was read).
   Put into `packages/process-dashboard/src/hand-tiles-made-copied.ts`.
9. Take `old-studio/templates/views/lib/widgets/handon.for-process-dashboard.js`: the answers given to the shell. Step 111 cut it out of `handon.js` (lines 60-76 of that file as it was read).
   Put into `packages/process-dashboard/src/handon-answers-given-shell.ts`.
10. Take `old-studio/templates/views/lib/widgets/inserts.for-process-dashboard.js`: the charts picked for a new dashboard. Step 131 cut it out of `inserts.js` (lines 81-104 of that file as it was read).
   Put into `packages/process-dashboard/src/inserts-charts-picked-new.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Dashboard" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/process-dashboard.md`. This is move 1 of 4 for this part.

## Tried

None.
