# 40. Counting: move 3 of 5

- State: Building
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 18, 20, 21, 39

## What we agreed

One small move for "Counting and data rules" (`packages/ground-counting`): 9 pieces cut out of other files. Totals, periods, pivots, checks and business rules. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/dctl.js`, lines 168-193 (about 26 lines): does a line pass the filters; the what-if's factor.
   Put into `packages/ground-counting/src/dctl-does-line-pass.ts`.
2. Take `old-studio/templates/views/lib/widgets/dctl.js`, lines 248-252 (about 5 lines): a press on a mark.
   Put into `packages/ground-counting/src/dctl-press-mark.ts`.
3. Take `old-studio/templates/views/lib/widgets/fillmap.js`, lines 18-50 (about 33 lines): a name matched to a country, the five steps.
   Put into `packages/ground-counting/src/fillmap-name-matched-country.ts`.
4. Take `old-studio/templates/views/lib/widgets/goal.js`, lines 29-85 (about 57 lines): goal, borders, change, the same months a year before.
   Put into `packages/ground-counting/src/goal-borders-change-same.ts`.
5. Take `old-studio/templates/views/lib/widgets/lines.js`, lines 217-439 (about 223 lines): lines let through, sums, order.
   Put into `packages/ground-counting/src/lines-let-through-sums.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
6. Take `old-studio/templates/views/lib/widgets/noted.js`, lines 10-36 (about 27 lines): which period is over, whether a figure can only grow.
   Put into `packages/ground-counting/src/noted-period-over-whether.ts`.
7. Take `old-studio/templates/views/lib/widgets/tablook.js`, lines 52-61 (about 10 lines): totals, averages and changes of a column.
   Put into `packages/ground-counting/src/tablook-totals-averages-changes.ts`.
8. Take `old-studio/templates/views/lib/widgets/times.js`, lines 35-49 (about 15 lines): the period of each line.
   Put into `packages/ground-counting/src/times-period-line.ts`.
9. Take `old-studio/templates/views/sheet.js`, lines 10-28 (about 19 lines): figures of a joined source.
   Put into `packages/ground-counting/src/sheet-figures-joined-source.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Counting and data rules" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-counting.md`. This is move 3 of 5 for this part.

## Tried

None.
