# 112. The filter: move 1 of 2

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 108

## What we agreed

One small move for "Filter" (`packages/tool-filter`): 8 pieces cut out of other files. Narrowing what is shown. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/tabletools.for-tool-filter.js`: filter menu. Step 77 cut it out of `tabletools.js` (lines 319-411 of that file as it was read).
   Put into `packages/tool-filter/src/tabletools-filter-menu.ts`.
2. Take `old-studio/templates/gridsheet.for-tool-filter.js`: levels of sorting, a column's filter list and chips. Step 76 cut it out of `gridsheet.js` (lines 338-483 of that file as it was read).
   Put into `packages/tool-filter/src/gridsheet-levels-sorting-column.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/shell/bar.js`, lines 307-352 (about 46 lines): a page's saved filters, kept in the browser.
   Put into `packages/tool-filter/src/bar-page-saved-filters.ts`.
4. Take `old-studio/templates/viewer.js`, lines 204-431 (about 228 lines): filters, chips. Steps 39, 84 and 108 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-filter/src/viewer-filters-chips.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/views/lib/kpihost.js`, lines 672-1107 (about 436 lines): filter row. Steps 34, 79 and 108 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-filter/src/kpihost-filter-row.ts`.
6. Take `old-studio/templates/views/lib/kpihost.js`, lines 1319-1409 (about 91 lines): filter state. Steps 34, 79 and 108 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-filter/src/kpihost-filter-state.ts`.
7. Take `old-studio/templates/views/lib/slide.js`, lines 302-339 (about 38 lines): saved views. Step 92 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-filter/src/slide-saved-views.ts`.
8. Take `old-studio/templates/views/lib/widgets/tables.for-tool-filter.js`: a table's filters handed to the page's filters. Step 77 cut it out of `tables.js` (lines 75-83 of that file as it was read).
   Put into `packages/tool-filter/src/tables-table-filters-handed.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Filter" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-filter.md`. This is move 1 of 2 for this part.

## Tried

None.
