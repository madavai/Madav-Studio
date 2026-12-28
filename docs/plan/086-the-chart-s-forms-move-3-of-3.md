# 86. The chart's forms: move 3 of 3

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 85

## What we agreed

One small move for "Chart: its forms" (`packages/object-chart-forms`): 4 files moved. Columns, lines, pies, maps, the pivot table and the rest. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/stock.js`, the whole file (about 99 lines): The stock chart: finds the highest, lowest, opening and closing columns by their names, works out a mark a day and draws them.
   Put into `packages/object-chart-forms/src/stock.ts`.
2. Take `old-studio/templates/views/lib/widgets/pie2.js`, the whole file (about 86 lines): A pie whose small slices stand in a second pie or a bar beside it: which slices go there, and the drawing.
   Put into `packages/object-chart-forms/src/pie2.ts`.
3. Take `old-studio/templates/views/lib/widgets/goals.js`, the rest of the file (about 52 lines): Asks the page's lines for a figure's goal and what it is compared with, hands them to the drawing, and makes the five cards of options of a figure. Step 80 took stretches out of
this file before: the lines are those of the file as it was read.
   Put into `packages/object-chart-forms/src/goals.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/editor/figart.js`, the whole file (about 38 lines): The panel rows for a chart drawn as art or as a small living town, and the chart laid behind the whole slide.
   Put into `packages/object-chart-forms/src/editor-figart.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Chart: its forms" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-chart-forms.md`. This is move 3 of 3 for this part.

## Tried

None.
