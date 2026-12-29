# 30. Figures and dates: move 1 of 2

- State: Building
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 4, 5, 7, 9, 10, 13, 25, 26, 300

## What we agreed

One small move for "How a figure and a date are written" (`packages/ground-figures`): 10 pieces cut out of other files. Decimals, money, per cent, dates. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/guides.js`, lines 1146-1167 (about 22 lines): units.
   Put into `packages/ground-figures/src/guides-units.ts`.
2. Take `old-studio/templates/canvas/model.js`, lines 81-98 (about 18 lines): rounding.
   Put into `packages/ground-figures/src/model-rounding.ts`.
3. Take `old-studio/templates/canvas/sheetbook.js`, lines 51-111 (about 61 lines): a file’s number format as the app’s own.
   Put into `packages/ground-figures/src/sheetbook-file-number-format.ts`.
4. Take `old-studio/templates/cells.js`, lines 2087-2451 (about 365 lines): figures, dates.
   Put into `packages/ground-figures/src/cells-figures-dates.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/editor/drawing.js`, lines 615-635 (about 21 lines): units of length.
   Put into `packages/ground-figures/src/drawing-units-length.ts`.
6. Take `old-studio/templates/editor/figin.js`, lines 22-37 (about 16 lines): the clock’s figures.
   Put into `packages/ground-figures/src/figin-clock-figures.ts`.
7. Take `old-studio/templates/formula.js`, lines 571-656 (about 86 lines): a figure or a day written by a form.
   Put into `packages/ground-figures/src/formula-figure-day-written.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
8. Take `old-studio/templates/homeplan.js`, lines 147-156 (about 10 lines): a number written the same way.
   Put into `packages/ground-figures/src/homeplan-number-written-same.ts`.
9. Take `old-studio/templates/homeplan.js`, lines 91-96 (about 6 lines): a written figure read.
   Put into `packages/ground-figures/src/homeplan-written-figure-read.ts`.
10. Take `old-studio/templates/periods.js`, lines 27, 49-64, 80-84 (about 22 lines): a period written in words, long and short.
   Put into `packages/ground-figures/src/periods-period-written-words.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "How a figure and a date are written" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-figures.md`. This is move 1 of 2 for this part.

## Tried

None.
