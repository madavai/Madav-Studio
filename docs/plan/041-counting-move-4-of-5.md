# 41. Counting: move 4 of 5

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 40

## What we agreed

One small move for "Counting and data rules" (`packages/ground-counting`): 10 files moved. Totals, periods, pivots, checks and business rules. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/pivot.js`, the rest of the file (about 439 lines): The rules of a pivot table: what is kept of it, every total worked out from its rows, its order and shares, the sentence that says it, ready pivots, and where a field may be dropped. Step 33 took
stretches out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 57-123, 420-447 into `old-studio/templates/pivot.for-ground-values.js`; lines 563-616 into
`old-studio/templates/pivot.for-object-chart-forms.js`; lines 545-562 into `old-studio/templates/pivot.for-tool-find.js`.
   Put into `packages/ground-counting/src/pivot.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/judge.js`, the rest of the file (about 366 lines): Business rules on a data source (when this, then mark, set or group): cleaned, tried, run over the rows, and written and read as a sentence in three languages. Step 33 took stretches out of this
file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 135-213 into `old-studio/templates/judge.for-ground-values.js`.
   Put into `packages/ground-counting/src/judge.ts`.
3. Take `old-studio/templates/masters.js`, the rest of the file (about 317 lines): Matches names written differently to one list of right names, says how sure it is and why, and remembers what a person accepted. Step 33 took stretches out of this file before: the lines are those
of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 96-128 into `old-studio/templates/masters.for-ground-values.js`.
   Put into `packages/ground-counting/src/masters.ts`.
4. Take `old-studio/templates/profile.js`, the rest of the file (about 255 lines): The facts of every column of a table (how many are empty, the smallest, the most common, what is far off, look-alikes) and what is wrong with the data, said in words. Step 33 took stretches out of
this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/profile.ts`.
5. Take `old-studio/templates/newer.js`, the rest of the file (about 231 lines): Compares a data source before and after a newer file: rows and columns new or gone, values never seen, figures far off, duplicates, totals that moved, each with what one can do. Step 33 took
stretches out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 272-304 into `old-studio/templates/newer.for-ground-values.js`.
   Put into `packages/ground-counting/src/newer.ts`.
6. Take `old-studio/templates/filters.js`, the rest of the file (about 222 lines): The one rule of what a filter is: a list of names, a condition, the largest, a time that moves on. Step 32 took stretches out of this file before: the lines are those of the file as it was read.
First cut out, each into a file of its own in the old folder, for a later step: lines 44-71 into `old-studio/templates/filters.for-ground-values.js`.
   Put into `packages/ground-counting/src/filters.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/datarules.js`, the rest of the file (about 164 lines): Checks on a data source: proposes what each column should hold (never empty, one of a list, between two figures), finds the rows that do not, and says it in words. Step 32 took stretches out of
this file before: the lines are those of the file as it was read.
   Put into `packages/ground-counting/src/datarules.ts`.
8. Take `old-studio/templates/views/lib/widgets/ledger.js`, the whole file (about 150 lines): Remembers a figure already worked out for the same data and the same question, so that it is counted once, and gives lists of lines a name and a print.
   Put into `packages/ground-counting/src/ledger.ts`.
9. Take `old-studio/templates/views/lib/widgets/columns.js`, the whole file (about 113 lines): Adds up a great many lines quickly by reading each column once as plain numbers, giving exactly the same sums as counting line by line.
   Put into `packages/ground-counting/src/columns.ts`.
10. Take `old-studio/templates/names.js`, the rest of the file (about 112 lines): The name of a value in a column: a workbook's 25% stays 25% as a name, one amount has one name, and names stand in their right order. First cut out, each into a file of its own in the old folder,
for a later step: lines 108-145 into `old-studio/templates/names.for-tool-hand-on.js`.
   Put into `packages/ground-counting/src/names.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this step.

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

### Rows that stay (31 December 2026: none for the work on checks; each reason read by the reviewer; six rows in part, 4, 7, 8 and 9 moved whole)
- Row 1 (`pivot.js`), in part, three stretches: what is kept of a pivot, cleaned and read (`clean`, `read`, `of`, `slots`, `merge`), for `ground-values`, with step 60; a part moved between the boxes (`why`, `move`, `stand`, `out`) and the names of a value and of a field,
  for `object-chart-forms`, with step 84; the ready pivots for a source (`ready`), for `tool-find`, with step 114.
- Rows 2, 3, 5 and 6, each in part, for `ground-values`, with step 59: the rules cleaned (`judge.js`: `clean`, `loose`, `cond`, `tree`, `rule`, `val`, `named`, `texts`, `flat`, `levels`); what was accepted, cleaned and changed (`masters.js`: `clean`, `take`, `accept`, `leave`, `add`,
  `entries`, `listed`); what is kept of a comparison (`newer.js`: `clean`, `keep`); a filter cleaned (`filters.js`: `clean`, `rule`, `figure`).
- Row 10 (`names.js`), in part: a tile's names cut to what a file shows (`handed`, `mined`, `parts`, `telling`, `marked`), for `tool-hand-on`. With step 107. The files the plan names for these stretches (`pivot.for-ground-values.js` and the like) were not made: what is left is the old file.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-counting.md`. This is move 4 of 5 for this part.

## Tried

- 31 December 2026, the reviewer of pull request 134 (`session_01R7sWUKzPn8uE1H4AzPTSR4`), who did not build it: **step 41 signed** on `5ffd43a`; merged as `aae5cd8`.
  "I compared all ten files with the old ones word for word without their types: only what is handed in differs. I built both sides fresh: four script files differ, with `index.html` and `sw.js`. In a browser beside `main` I filtered two dashboards by site, department and country,
  pressed a month, sorted, filtered and narrowed a pivot, did the same in both downloaded files, went through a downloaded presentation, and on the editing screen took a pivot in hand, gave it the four ready forms, pressed its fields and took it back: 78,570 elements, none different,
  no error. After step 45 was joined I pressed the dashboards and the files again, the same; the editing screen I did not. I laid 28 faults into the moved code: all red with the decided lines, green without."
  Older checks: 49 lines in 37 files, all "check behind"; 7 are the reviewer's own, because the worker's alone let eight faults through that `main` sees. **Eleven checks hold less**: on the list, for step 42; their 15 lines are ready, tried, in a comment on pull request 134.
  Before the first screen 6,425.1 KB (`main` before it 6,404.8); 118 script files. Not checked by the reviewer: the counts of `test_budgets`, the walk's blocks and the pressed points (the worker's word, from before the joins); `judge`, `masters` and `newer` in a browser (no page asks them).
