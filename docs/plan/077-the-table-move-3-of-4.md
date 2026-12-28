# 77. The table: move 3 of 4

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 76

## What we agreed

One small move for "Table" (`packages/object-table`): 10 files moved. A table of cells: typed, sorted, filtered, with formulas. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/grid.js`, the rest of the file (about 409 lines): One table of cells that draws only the rows in view, with its rules for order, search, filters and pasting; also the small table a person types into. Steps 38 and 59 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/object-table/src/grid.ts`.
2. Take `old-studio/templates/editor/tabletools.js`, the rest of the file (about 336 lines): Joins a page’s table to the one table engine: every act through one door, filters, ticks, lists, the find bar, the formula card, downloads, a live link, and the panel’s cards. Step 44
took stretches out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 238-291 into `old-studio/templates/editor/tabletools.for-process-data-source.js`; lines 229-237 into
`old-studio/templates/editor/tabletools.for-tool-hand-on.js`; lines 112-114 into `old-studio/templates/editor/tabletools.for-tool-panel.js`.
   Put into `packages/object-table/src/editor-tabletools.ts`.
3. Take `old-studio/templates/tidy.js`, the whole file (about 152 lines): The step Tidy: removes duplicates, trims spaces, changes capitals, splits a column, fills empty cells and makes look-alikes one, saying first how many cells would change.
   Put into `packages/object-table/src/tidy.ts`.
4. Take `old-studio/templates/canvas/tabletools.js`, the rest of the file (about 128 lines): A table’s tools: a chart from it, its files as lines or a spreadsheet, filling it from a data source, cells pasted in, and its filter menu. Steps 38, 47 and 58 took stretches out of this
file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 319-411 into `old-studio/templates/canvas/tabletools.for-tool-filter.js`; lines 55-143 into
`old-studio/templates/canvas/tabletools.for-tool-hand-on.js`.
   Put into `packages/object-table/src/canvas-tabletools.ts`.
5. Take `old-studio/templates/views/lib/widgets/tables.js`, the rest of the file (about 78 lines): Rules of a table standing on a dashboard: a drawn place made into rows and columns, a table opened for typing and kept again, a chart linked to a table, and its room inside a tile.
First cut out, each into a file of its own in the old folder, for a later step: lines 126-130 into `old-studio/templates/views/lib/widgets/tables.for-layout-grid.js`; lines 84-125 into `old-studio/templates/views/lib/widgets/tables.for-object-chart.js`; lines 75-83 into
`old-studio/templates/views/lib/widgets/tables.for-tool-filter.js`.
   Put into `packages/object-table/src/widgets-tables.ts`.
6. Take `old-studio/templates/sortcard.js`, the rest of the file (about 74 lines): The small card that sorts a sheet by one column, then another, and lets a person put a column's values in an order of their own. Steps 34 and 39 took stretches out of this file before: the lines
are those of the file as it was read.
   Put into `packages/object-table/src/sortcard.ts`.
7. Take `old-studio/templates/views/lib/widgets/tablook.js`, the rest of the file (about 54 lines): The look of a chart that is a table: its total row and its colours by value, by the same rule a sheet of cells uses. Step 40 took stretches out of this file before: the lines are
those of the file as it was read.
   Put into `packages/object-table/src/tablook.ts`.
8. Take `old-studio/templates/canvas/tables.js`, the whole file (about 52 lines): Passes the table’s and the formulas’ rules on under the names a slide uses, works out column widths, and lays accounting and slanted words in a cell.
   Put into `packages/object-table/src/canvas-tables.ts`.
9. Take `old-studio/templates/editor/figtable.js`, the whole file (about 31 lines): The step Colour by value for a chart that is a table: it lends the shared table card the chart’s cells and writes the rules back.
   Put into `packages/object-table/src/figtable.ts`.
10. Take `old-studio/templates/howmade.js`, the rest of the file (about 28 lines): Says beside a total whether it was added up or averaged, in the longest form that has room, and draws that small word in a table's cell. Step 38 took stretches out of this file before: the lines
are those of the file as it was read.
   Put into `packages/object-table/src/howmade.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Table" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-table.md`. This is move 3 of 4 for this part.

## Tried

None.
