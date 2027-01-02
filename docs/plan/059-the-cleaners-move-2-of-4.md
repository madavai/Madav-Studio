# 59. The cleaners: move 2 of 4

- State: Building
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 58

## What we agreed

One small move for "Values and their cleaners" (`packages/ground-values`): 10 pieces cut out of other files. What is kept is values, cleaned by one rule. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/collect.js`, lines 16-53 (about 38 lines): what a piece is, cleaned. Step 50 took stretches out of this file before: the lines are those of the file as it stands on 2 January 2027.
   Put into `packages/ground-values/src/collect-piece-cleaned.ts`.
2. Take `old-studio/templates/editor/hero.js`, lines 23-41 (about 19 lines): band as kept.
   Put into `packages/ground-values/src/hero-band-kept.ts`.
3. Take `old-studio/templates/filelook.js`, lines 389-542 (about 154 lines): the logo's cleaner.
   Put into `packages/ground-values/src/filelook-logo-cleaner.ts`.
4. Take `old-studio/templates/filters.js`: what is left of it, a filter cleaned. Step 41 left it there and made no file of its own for it (lines 5-31 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/filters-filter-cleaned.ts`.
5. Take `old-studio/templates/grid.js`, lines 262-307 (about 46 lines): pasted text split into cells, a table of cells grown and cut. Step 38 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-values/src/grid-pasted-text-split.ts`.
6. Take `old-studio/templates/handle.js`: what is left of it, the marks a person moved, cleaned. Step 42 left it there and made no file of its own for it (lines 25-35 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/handle-marks-person-moved.ts`.
7. Take `old-studio/templates/ingest.js`: what is left of it for this part, a record: newer file, added rows, changed kind, another table of its sheet counted.
   Step 48 left it there and made no file of its own for it (lines 52-63, 528-607, 698-1169 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/ingest-record-newer-file.ts`.
8. Take `old-studio/templates/judge.js`: what is left of it, rules cleaned. Step 41 left it there and made no file of its own for it (lines 15-102 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/judge-rules-cleaned.ts`.
9. Take `old-studio/templates/masters.js`: what is left of it, what was accepted, cleaned and changed. Step 41 left it there and made no file of its own for it (lines 19-58 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/masters-was-accepted-cleaned.ts`.
10. Take `old-studio/templates/newer.js`: what is left of it, what is kept of a comparison, cleaned. Step 41 left it there and made no file of its own for it (lines 14-50 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/newer-kept-comparison-cleaned.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Values and their cleaners" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-values.md`. This is move 2 of 4 for this part.

## Tried

None.
