# 134. Data source: move 1 of 3

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 103, 132

## What we agreed

One small move for "Data source" (`packages/process-data-source`): 6 pieces cut out of other files. A table of data: brought in, looked at, corrected. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/tabletools.for-process-data-source.js`: link to a data set. Step 77 cut it out of `tabletools.js` (lines 238-291 of that file as it was read).
   Put into `packages/process-data-source/src/tabletools-link-data-set.ts`.
2. Take `old-studio/templates/shell/archive.js`, lines 116-204 (about 89 lines): the same for sources, dashboards. Steps 54, 114 and 132 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-data-source/src/archive-same-sources-dashboards.ts`.
3. Take `old-studio/templates/shell/themes.for-process-data-source.js`: what a data source offers others. Step 119 cut it out of `themes.js` (lines 997-1013 of that file as it was read).
   Put into `packages/process-data-source/src/themes-data-source-offers.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/verslist.for-process-data-source.js`: a data source's sheet as it stood, drawn with its marks. Step 103 cut it out of `verslist.js` (lines 17-33, 36-41 of that file as it was read).
   Put into `packages/process-data-source/src/verslist-data-source-sheet.ts`.
5. Take `old-studio/templates/views/home.js`, lines 1100-1150 (about 51 lines): source tiles. Step 69 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-data-source/src/home-source-tiles.ts`.
6. Take `old-studio/templates/workspace.for-process-data-source.js`: which unused sources are set aside. Step 53 cut it out of `workspace.js` (lines 235-283 of that file as it was read).
   Put into `packages/process-data-source/src/workspace-unused-sources-set.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Data source" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/process-data-source.md`. This is move 1 of 3 for this part.

## Tried

None.
