# 44. Formulas: move 1 of 3

- State: Building
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 11, 39

## What we agreed

One small move for "Formulas" (`packages/ground-formulas`): 7 pieces cut out of other files. Reading a formula and working it out. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/tabletools.js`, lines 330-405 (about 76 lines): a formula typed, said.
   Put into `packages/ground-formulas/src/tabletools-formula-typed-said.ts`.
2. Take `old-studio/templates/fcard.js`, lines 168-248 (about 81 lines): which headings and values a part offers, what a click means.
   Put into `packages/ground-formulas/src/fcard-headings-values-part.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/fcard.js`, lines 286-322 (about 37 lines): the first rows tried, the name of a filled column.
   Put into `packages/ground-formulas/src/fcard-first-rows-tried.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/living.js`, lines 54-89 (about 36 lines): figures read, worked out.
   Put into `packages/ground-formulas/src/living-figures-read-worked.ts`.
5. Take `old-studio/templates/sheetface.js`, lines 317-341 (about 25 lines): a column's formula worked out for every row.
   Put into `packages/ground-formulas/src/sheetface-column-formula-worked.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
6. Take `old-studio/templates/sources.js`, lines 1596-1724 (about 129 lines): a workbook's formulas. Step 39 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-formulas/src/sources-workbook-formulas.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/unsaved.js`, lines 58-62, 69-96 (about 33 lines): a sheet's typed changes written as values and done again.
   Put into `packages/ground-formulas/src/unsaved-sheet-typed-changes.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Formulas" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-formulas.md`. This is move 1 of 3 for this part.

## Tried

None.
