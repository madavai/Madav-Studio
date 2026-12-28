# 139. Dashboard: move 3 of 4

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 138

## What we agreed

One small move for "Dashboard" (`packages/process-dashboard`): 10 files moved. Charts on a grid, with filters, tabs and saved views. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/kpihost.js`, the rest of the file (about 627 lines): Makes a whole dashboard page from a table of data: filters, chips, tiles proposed by rule, and what its downloaded page and workbook hold. Steps 34, 79, 108 and 112 took stretches out of
this file before: the lines are those of the file as it was read.
   Put into `packages/process-dashboard/src/kpihost.ts`.
2. Take `old-studio/templates/views/lib/widgets/kpi.js`, the rest of the file (about 494 lines): Draws one chart from its description, and runs the dashboard round it: tabs, steps, looks, connectors, saved views, keeping, Undo. Steps 80, 84, 94 and 121 took stretches out of this
file before: the lines are those of the file as it was read.
   Put into `packages/process-dashboard/src/kpi.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/views/lib/widgets/reading.js`, the rest of the file (about 423 lines): The window About this data, the rows behind a figure, what the assistant may read and put, all the engine answers to others, and the drawing of the whole board of tiles. Steps 80
and 96 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-dashboard/src/reading.ts`.
4. Take `old-studio/templates/views/lib/widgets/heads.js`, the rest of the file (about 371 lines): What stands round a tile on a dashboard: one chart downloaded, a tile copied or sent elsewhere, live tiles, ideas, its three dots, its edges, saved views. Steps 80, 109, 114 and
129 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-dashboard/src/heads.ts`.
5. Take `old-studio/templates/views/lib/widgets/window.js`, the rest of the file (about 253 lines): Draws a dashboard's tiles of words, pictures, controllers, tables and living blocks, dresses a tile, and writes them as values for a downloaded file. Steps 67, 104 and 109 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-dashboard/src/window.ts`.
6. Take `old-studio/templates/tilecopy.js`, the whole file (about 160 lines): What a copied tile keeps, turns or leaves out, here, on another dashboard or with a whole dashboard; and a copy that follows its original.
   Put into `packages/process-dashboard/src/tilecopy.ts`.
7. Take `old-studio/templates/views/sheet.js`, the rest of the file (about 127 lines): Draws the page of any dashboard made from a file: hands its data to the engine, adds joined sources, places the page's tools and makes its spreadsheet file. Steps 40, 52 and 109 took stretches
out of this file before: the lines are those of the file as it was read.
   Put into `packages/process-dashboard/src/sheet.ts`.
8. Take `old-studio/templates/views/lib/widgets/standing.js`, the whole file (about 89 lines): Gathers what a reader changed on a dashboard's tiles while reading, so that Save what shows keeps it, and lets go of it when a view is opened.
   Put into `packages/process-dashboard/src/standing.ts`.
9. Take `old-studio/templates/views/lib/widgets/tabs.js`, the whole file (about 86 lines): The rules of a dashboard's tabs: their names, order, adding, renaming and removing, and which one shows.
   Put into `packages/process-dashboard/src/tabs.ts`.
10. Take `old-studio/templates/views/lib/widgets/twotabs.js`, the whole file (about 74 lines): Joins the work of two browser tabs on the same dashboard, so that neither writes over the other, and says when a change gave way.
   Put into `packages/process-dashboard/src/twotabs.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/process-dashboard.md`. This is move 3 of 4 for this part.

## Tried

None.
