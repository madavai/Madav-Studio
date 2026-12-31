# 45. Formulas: move 2 of 3

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 44

## What we agreed

One small move for "Formulas" (`packages/ground-formulas`): 5 files moved. Reading a formula and working it out. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/formula.js`, the rest of the file (about 1,759 lines): The one formula engine: it reads a formula's letters, works it out when its cell is asked, follows cells that move, reads other sources, and turns a workbook's formula into the app's own. Step
30 took stretches out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 103-232 into `old-studio/templates/formula.for-ground-links.js`; lines 1889-2050, 2167-2179, 2051-2159
into `old-studio/templates/formula.for-ground-reading.js`.
   Put into `packages/ground-formulas/src/formula.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/morefns.js`, the whole file (about 500 lines): The rules of some 150 rarer functions: addresses in words, statistics, days, loans, units, patterns in words, and sums over a list with conditions.
   Put into `packages/ground-formulas/src/morefns.ts`.
3. Take `old-studio/templates/fpicks.js`, the rest of the file (about 324 lines): A formula taken apart into choices and written back from them, said as a sentence; what each function does with an example; why a formula fails; and a formula as a spreadsheet file carries…. Step
33 took stretches out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 495-598 into `old-studio/templates/fpicks.for-tool-hand-on.js`.
   Put into `packages/ground-formulas/src/fpicks.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/fillfns.js`, the whole file (about 271 lines): The rules of the functions whose answer fills several cells: filter, sort, one of each, stack, group, pivot, straight lines through figures, and functions a person makes.
   Put into `packages/ground-formulas/src/fillfns.ts`.
5. Take `old-studio/templates/fhow.js`, the rest of the file (about 81 lines): How each formula works in plain words and three languages: its steps, its parts, what to do about a mistake, and the search by a reader's own words. Step 32 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/ground-formulas/src/fhow.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

### Rows that stay (31 December 2026, the first of two pull requests: none for the work on checks; each reason read by the reviewer)

- Row 3 (`fpicks.js`), in part: a formula written into a spreadsheet file (`fmOut`, `fmDayed`, `fileMeta` and what they ask) stays, because it belongs to Hand on, as the plan's own row says; with it the lines that hang the picks. With step 107, which takes it.
- Row 5 (`fhow.js`), in part: two lines stay, which make it once and hand its sentences to the app's dictionary. With step 76, which takes `fcard.js`.
- Rows 2 and 4: the one call of each (`morefns-handed.js`, `fillfns-handed.js`) stays, because it must run when the later script has been read, and a part reaches no shared name. With step 167, which takes the bridge away.
- Row 1 (`formula.js`), in part: a term that names another source or tab stays, because it belongs to Links. With step 54, which takes it.
- Row 1 (`formula.js`), in part: a file's formula taken in, why one keeps the file's figure, and the language a workbook writes its months in stay, because they belong to Reading a file. With step 47, which takes them.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-formulas.md`. This is move 2 of 3 for this part.

## Tried

- 31 December 2026, the reviewer of pull request 132 (`session_01R7sWUKwe6EC5pnaB7HpcEq`), who did not build it: **step 45 signed for rows 2 to 5 alone**, on `50f415d`; merged as `6002c69`. The engine, row 1, is not covered: the step is Done only when its second pull request is merged.
  "First of two pull requests: the four files round the engine (rows 2 to 5); the engine, row 1, is not covered.
  The reviewer typed 40 formulas and pressed the formula panel's 29 buttons in the old and the new build side by side, opened all 46 pages, a downloaded dashboard and a downloaded presentation, and opened a source kept by each build in the other: every word and figure was the same, with no error."
  Every statement of the four files the same but for what is handed in. 14 older checks, all "check behind", none holding less after their lines. One gap found and closed in the same push: the 29 prefixes of CONVERT each have a kept question now (4 were seen before).
  `values-alone.test.ts`: a calendar is allowed and a clock refused, only as `Date.UTC(...)`, the one form the code uses. Before the first screen 6,404.8 KB on both sides; after it +38.0 KB; 118 script files.
  Not done by the reviewer: the counts of `test_budgets` by hand (GitHub's is green), the worker's 14 pressed points, 5 of its 14 blocks of the walk.
- 31 December 2026, the reviewer of pull request 139 (`session_01R7sWUK43mFzLF17KTK3NP7`), who did not build it: **step 45 signed for row 1**, on `487f108`; merged as `88e369b`. The step is Done.
  "Every statement of the engine is `main`'s own but for what is handed in, by a program of the reviewer's. Old beside new: 227,000 formulas over all functions, 26,600 stories of acts on living sheets, the calendar and the clock about each change of the clock in eight time zones: no answer differs.
  In the browser beside `main`: 21 pressed points right on both; a source with 20 formulas (RAND, TODAY and NOW among them) kept by each build and opened by the other, a slide's table shown and presented, the Formula card, a dashboard,
  a downloaded dashboard and a downloaded presentation: the same words and pictures, nothing said, though the mark of the rules changed."
  Older checks: 23 files, all "check behind". Of 22 faults the reviewer laid, nine stayed green with the worker's lines and all are red with the reviewer's. No check holds less. `values-alone` allows `new Date(DAY0 + days * 864e5)` closed at once and nothing wider.
  Before the first screen 6,311.2 to 6,312.8 KB; 119 script files; each downloaded file +1.6 KB; one nudge 29,773 on both. How TEXT writes (row 7 of the first move of figures) moved inside the engine (decision 93). `units()`, `late()` and `rules()` are handed in by name.
  Not done by the reviewer: the full walk or any block of it; 18 of its 21 points ran before step 310 was in. Known: WEEKDAY's own 1e-9 is seen by no check tried; 2,739 of 11,107 single breaks are seen by no kept question of the part.
