# 46. Formulas: move 3 of 3

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 45

## What we agreed

One small move for "Formulas" (`packages/ground-formulas`): 1 file moved. Reading a formula and working it out. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/wired.js`, the whole file (about 75 lines): Makes controllers follow each other by a formula, such as price times volume: moving one moves the result, moving the result moves the one that gives way.
   Put into `packages/ground-formulas/src/wired.ts`.

The line numbers are from the reading. The new names are proposals: a clearer name is written on this step.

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

### Rows that stay (31 December 2026: none for the work on checks; the reason read by the reviewer)

- Row 1 (`wired.js`), in part: one line stays, which hangs the part's rules on the shared name, because a downloaded file carries those who ask for it and not it. With step 122, the rest of `canvas/moving.js` takes it.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-formulas.md`. This is move 3 of 3 for this part.

## Tried

- 31 December 2026, the reviewer of pull request 146 (`session_01R7sWUK9m4o6pZH9xCxtHwA`), who did not build it: **step 46 signed**, on `a3cd0a3`; merged as `2914be0`. The step is Done.
  The way it went was changed on the coordinator's word before anything was carried: the program refused the row, so all the code is in `packages/ground-formulas/src/wired.ts`,
  a made script `wired-controllers-follow-formula.js` stands under one new `cut` name in the tag `shell-wired`, and `wired.js` keeps one line.
  Old and new code through one printer: every statement the same but the wrapper and the line that hangs it. About 2.4 million random questions with the real engine, half of them frozen: no difference.
  Beside `main` in a browser, no error: price, volume and revenue dragged in a presentation, a stepper pressed, a dial by keys, the controller's card (four operations, typed formulas good and bad, Undo),
  three wired tiles dragged on a dashboard, both downloads opened: the same values after every move. Fresh builds differ in `shell-wired`, `index.html` and `sw.js` alone.
  Neither downloaded file carries the script, before or after; both are the same byte for byte. `test_budgets` whole and alone 12 of 12, one nudge 29,773. Before the first screen 6,312.8 to 6,314.3 KB; 119 script files, none added.
  Older checks: two were behind, the work not wrong, both with the reviewer's own lines: `old-studio/tools/check-wired.mjs` (with the loading line alone none of 14 forbidden things was seen) and `old-studio/tests/test_grid.py`, which was green and held less.
  No check holds less that needs a row. One limit left: `test_cells` no longer sees a table's rule written a second time as a function inside an `if`.
  GitHub on `a3cd0a3`: green, 208 of 208 unit check files, none new red.
  Not done by the reviewer: the full walk; the 176 check programs as a round; dark and phone width, for no screen changed; `test_split` was not compared with planted lines.
  Two old faults, on `main` too and unchanged, written as steps 313 and 314.
