# 136. Data source: move 3 of 3

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 135

## What we agreed

One small move for "Data source" (`packages/process-data-source`): 6 files moved. A table of data: brought in, looked at, corrected. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/data.js`, the rest of the file (about 1,103 lines): A data source's own page: its rows as one sheet, read or edited, with its tools, a column's card, checks, formula bar, look, tabs and saving. Step 129 took stretches out of this file before:
the lines are those of the file as it was read.
   Put into `packages/process-data-source/src/data.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/sources.js`, the rest of the file (about 846 lines): Every rule of a data source that needs no screen: what it is, its columns, tabs, copies, looks, links, what draws on it, how it is cut into parts to be kept, and what goes into a file. Steps 39,
44, 51, 54, 75 and 108 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-data-source/src/sources.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/sheetface.js`, the rest of the file (about 324 lines): Lays a kept data source out as the one sheet its page shows, answers what the page asks of its rows (order, filters, totals), and says what of the sheet a save keeps. Steps 44 and 75 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-data-source/src/sheetface.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/shell/watched.js`, the whole file (about 257 lines): A data source that follows a folder: looks in it, reads the newer file, tells the person, uses it or sets it aside, with Undo and a menu.
   Put into `packages/process-data-source/src/watched.ts`.
5. Take `old-studio/templates/shell/versions.js`, the whole file (about 64 lines): Earlier versions of a data source: the list of them, one looked at, compared, brought back, its Undo, and finishing a bring-back that was cut off.
   Put into `packages/process-data-source/src/versions.ts`.
6. Take `old-studio/templates/sheetviews.js`, the whole file (about 43 lines): Keeps on this device how a person last filtered and ordered a data source, and the views they gave a name.
   Put into `packages/process-data-source/src/sheetviews.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/process-data-source.md`. This is move 3 of 3 for this part.

## Tried

None.
