# 42. Counting: move 5 of 5

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 41

## What we agreed

One small move for "Counting and data rules" (`packages/ground-counting`): 8 files moved. Totals, periods, pivots, checks and business rules. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/figures.js`, the rest of the file (about 103 lines): The rules of right figures: an empty cell is no nought, how an average, a count or a smallest is worked out, which figure a label shows, and running totals, shares and changes on
the year…. First cut out, each into a file of its own in the old folder, for a later step: lines 54-67 into `old-studio/templates/views/lib/widgets/figures.for-object-chart.js`.
   Put into `packages/ground-counting/src/figures.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/remark.js`, the rest of the file (about 85 lines): Finds what is remarkable in charts’ figures (the largest, over half, fastest riser, who fell), says each in a sentence and makes a step of each. First cut out, each into a file of its own in the old
folder, for a later step: lines 81-92 into `old-studio/templates/remark.for-tool-steps.js`.
   Put into `packages/ground-counting/src/remark.ts`.
3. Take `old-studio/templates/periods.js`, the rest of the file (about 65 lines): Days grouped by year, quarter, month, week and day: which period a day belongs to, the one before and after, and how a period is written. Step 30 took stretches out of this file before: the lines
are those of the file as it was read.
   Put into `packages/ground-counting/src/periods.ts`.
4. Take `old-studio/templates/handle.js`, the rest of the file (about 63 lines): The sums behind dragging a chart's own marks: a what-if on one bar, money poured from one bar into another with the total unchanged, and which month lies under the pointer. Step 33 took stretches
out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 25-36 into `old-studio/templates/handle.for-ground-values.js`.
   Put into `packages/ground-counting/src/handle.ts`.
5. Take `old-studio/templates/board.js`, the rest of the file (about 47 lines): The rules of a board to decide at: which card stands in which column, what each column's per cent makes of its figure, and the decision with its date. Step 32 took stretches out of this file before:
the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 28-69 into `old-studio/templates/board.for-ground-values.js`.
   Put into `packages/ground-counting/src/board.ts`.
6. Take `old-studio/templates/views/lib/widgets/order.js`, the whole file (about 43 lines): The one rule of the order in which a chart's members stand: by figure, by name, as in the data, by another figure or by hand.
   Put into `packages/ground-counting/src/order.ts`.
7. Take `old-studio/templates/stack.js`, the whole file (about 37 lines): Works out where each part of a stacked column, bar or area begins and ends, so that no white line shows between parts.
   Put into `packages/ground-counting/src/stack.ts`.
8. Take `old-studio/templates/fileplay.js`, the whole file (about 16 lines): Works out what a set of what-if sliders does to a figure: each per cent multiplied in, and which sliders were moved.
   Put into `packages/ground-counting/src/fileplay.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

### Rows that stay (31 December 2026: none for the work on checks; each reason read by the reviewer; rows 3, 6, 7 and 8 moved whole)

- Row 1 (`views/lib/widgets/figures.js`), in part: which figure a group's label shows (`labels`), for `object-chart`. With step 79, which takes it.
- Row 2 (`remark.js`), in part: the steps made of what is found (`steps`, `stage`), for `tool-steps`. With step 120, which takes it.
- Row 4 (`handle.js`), in part: a person's marks cleaned (`pct`, `by`, `marks`), for `ground-values`. With step 59, which takes it.
- Row 5 (`board.js`), in part: cards cleaned and moved (`clean`, `parse`, `names`, `rules`, `row`, `table`, `col`, `move`, `next`), for `ground-values`. With step 58, which takes it.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-counting.md`. This is move 5 of 5 for this part.

## Tried

- 31 December 2026, the reviewer of pull request 143 (`session_01R7sWUNfrtqgXasmvzwCv1v`), who did not build it: **step 42 signed**, on `b961797`, which holds step 46; merged as `f9a5d12`. The step is Done, and Counting has made its five moves.
  Old lines beside new: 327,000 made-up questions of the reviewer's own, half with everything frozen, exact adding on and off: the same answers. `derive` with a frozen sum, six ways of freezing, 18,000: the same.
  Nothing replaces `exact.add` or `plot.inData` after they are handed: a trap on both over the dashboards, slides and downloads, not one write.
  In a browser beside `main`: home and every dashboard with its tabs and a mark pressed (127,738 elements), the slides (221,139), dark, phone width, and phone width in French: none different, no error.
  Downloaded: the dashboards "Sales" and "How to" and the first presentation, 20 looks: the same. By hand in the downloaded "Sales", sliders at 0, +20%, +20/-10%, -50/-10%: 51.37M, 61.64M, 55.48M, 23.12M, on both files.
  The walk's blocks 11 of 11 green; the worker's 21 points all right. The join with step 46 made anew by the reviewer in a copy: the worker's is the same byte for byte but `where-every-file-goes.md`, joined by hand, with right counts.
  Two rows of earlier steps moved with it, on the coordinator's decision, each doing what the old lines did: a period in words (step 30, row 10) as `periods-words.ts`; `had` (step 40, row 7) inside `figures.ts`.
  Older checks: 29 lines in 20 files, all "check behind".
  One is the reviewer's own, `old-studio/tests/test_optrows.py` line 39, which had held less unnamed since the first pieces left the engine. The eleven checks of step 41 are whole again. No check holds less after this move that the reviewer knows of.
  One gap found and closed in the same push: the part's kept tests missed 71 breaks that change an answer; 101 kept questions more, and one of 387 is left (a member whose figure is `undefined`, which no caller builds).
  To know: `mean` and `over`, handed a frozen running state, passed over the write before and stop with an error now; nobody hands one (4.4 million adds traced, none).
  Script files 119, none added. Before the first screen 6,314.3 to 6,324.0 KB of 6,430. One nudge 29,773 on both. `cut` names 74 to 77, thin lines 68. Downloads: "Sales" 9,330.0 to 9,337.5 KB, the presentation 6,500.2 to 6,508.3 KB.
  GitHub on `b961797`: all fourteen green; of 208 unit check files none red and new.
  Not done by the reviewer: the full walk; a scroll through data (GitHub's `test_budgets` holds it); the walk's blocks, the points and the budgets ran on `8d1b037`, and the move's six built scripts are the same files since.
