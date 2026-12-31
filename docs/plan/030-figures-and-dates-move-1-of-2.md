# 30. Figures and dates: move 1 of 2

- State: Done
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

### Rows that stay (29 December 2026: untouched, each until the step that moves what it needs)

- Row 3, a file's number format: its values would be there before the whole canvas; it asks the page's currency signs and four names of `cells.js` and `formula.js`.
  Row 4 moved on 30 December 2026, with the first cut of the sheet (pull request 103): what row 3 still needs stands in `docs/reference/notes/ground-sheet.md`.
- Rows 5 and 6, units of length and the clock's figures: they need the live state `E` of the editing screen. With the editing screen's step; row 6 is more a tool than the ground.
- Row 7, a figure or a day written by a form (how TEXT writes), moved on 31 December 2026 with the formula engine, pull request 139, and its home changed (decision 93): it stands inside `packages/ground-formulas/src/formula.ts`, not in `packages/ground-figures`; signed with step 45, row 1.
- Row 10, a period written in words, moved on 31 December 2026 with step 42, pull request 143, in another home on the coordinator's decision: it stands in `packages/ground-counting/src/periods-words.ts`, not in `packages/ground-figures`; signed with step 42.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-figures.md`. This is move 1 of 2 for this part.

## Tried

29 December 2026, by a reviewer who did not build it, in three looks. Pull request 93, steps 30 and 31 together.

Each piece was read beside the old lines, and over four million answers were compared in four time zones, with empty, negative, very large and very small values, odd types, and figures and dates of other languages: none differs. `exact` has the same 13 names.
Built fresh: 111 of `main`'s 117 built files are the same byte for byte; `index.html`, `sw.js` and four scripts differ, four made scripts are new. The made scripts are read in the right order on the page, in a downloaded presentation and in a downloaded dashboard.
Beside `main` in a browser: home, 12 dashboards and 19 slides, 94,031 texts, none different, no error; the home plan, two downloaded dashboards with their "Figures of" line, a downloaded presentation through 46 presses: the same words.
The editing screen: a figure, money, a date and a formula typed into a table, undo, redo, Done, opened again: the same in both builds, what is kept too.
The mark of the rules changed with `exact.js`: a source kept under `main` and opened here, with formulas, RAND, RANDBETWEEN, TODAY and NOW, gives the same figures and says nothing. `exact.for-ground-counting.js` joined the mark, so a mend of the adding is still seen.
Three gaps were found and mended in the same pull request. A made script asked the browser for `Object.hasOwn` and showed an empty home where that is missing: the bridge asks the older way now, held by a test
(tried with the function taken away, not in a real old browser). Eleven checks stayed green but held less; one red check was not named.
38 older checks were decided as behind, each with its "Check behind" line: 31 check programs that load one old script alone are handed the made script beside it and give `main`'s count of right answers;
`test_motion`, `test_shrink` and `test_canvas` in one place each; `tools/bridge.test.mjs`, `tools/move.test.mjs` and one count in `tools/doors.test.mjs`. With the exact adding broken on purpose, `check-profile` and `check-filecut` turn red as on `main`.
7 blocks of the walk and 6 pressed points (D90, B68, F163, F438, F469, F507): all right. GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; three known ones were red beside others and right alone.
Known limits: a made script is not shortened (the page grew by 5 KB, a downloaded file by 10 to 13): look at the size at the end of the stage. Three single values the part's tests do not hold, though the pieces answer them as before:
a share of exactly 10%, a figure of 1e-20, a time that is exactly nought given as a date. Not tried: the full walk, which comes at the end of the stage.
