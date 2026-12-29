# 31. Figures and dates: move 2 of 2

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 30

## What we agreed

One small move for "How a figure and a date are written" (`packages/ground-figures`): 2 files moved. Decimals, money, per cent, dates. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/exact.js`, the rest of the file (about 60 lines): Adds figures exactly, without the small errors of computer arithmetic, and writes a figure, a share or an amount the way it is shown everywhere. First cut out, each into a file of its own in the old
folder, for a later step: lines 37-54 into `old-studio/templates/exact.for-ground-counting.js`.
   Put into `packages/ground-figures/src/exact.ts`.
2. Take `old-studio/templates/stamp.js`, the rest of the file (about 16 lines): Says when the figures were last brought in, such as Figures of 23 December, 22:40, and draws that line. First cut out, each into a file of its own in the old folder, for a later step: lines 14-18
into `old-studio/templates/stamp.for-object-chart.js`.
   Put into `packages/ground-figures/src/stamp.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-figures.md`. This is move 2 of 2 for this part.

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
