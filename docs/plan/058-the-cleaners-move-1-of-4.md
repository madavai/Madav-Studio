# 58. The cleaners: move 1 of 4

- State: Building
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 42, 43, 49, 56

## What we agreed

One small move for "Values and their cleaners" (`packages/ground-values`): 10 pieces cut out of other files. What is kept is values, cleaned by one rule. What each of them does is not changed.

The move list:

1. Take `old-studio/functions/api/assist.js`, lines 72-97 (about 26 lines): the check of a conversation. Step 56 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-values/src/assist-check-conversation.ts`.
2. Take `old-studio/functions/api/store.js`, lines 78-506 (about 429 lines): drawings, logos, settings. Steps 50 and 56 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-values/src/store-drawings-logos-settings.ts`.
3. Take `old-studio/functions/api/store.js`, lines 507-917 (about 411 lines): a theme's slides. Steps 50 and 56 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-values/src/store-theme-slides.ts`.
4. Take `old-studio/functions/api/store.js`, lines 1023-1046 (about 24 lines): templates. Steps 50 and 56 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-values/src/store-templates.ts`.
5. Take `old-studio/templates/assist.js`, lines 27-201 (about 175 lines): the cleaner of a description. Step 50 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-values/src/assist-cleaner-description.ts`.
6. Take `old-studio/templates/board.js`: what is left of it, cleaning and moving of cards. Step 42 left it there and made no file of its own for it (lines 28-70 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/board-cleaning-moving-cards.ts`.
7. Take `old-studio/templates/brand.js`: what is left of it for this part, the emblem's rule and the cleaner of drawings. Step 49 left it there and made no file of its own for it (lines 217-351, 383-401 of that file as it stands on 2 January 2027).
   Put into `packages/ground-values/src/brand-cleaner-drawings.ts`.
8. Take `old-studio/templates/callouts.js`, lines 22-42 (about 21 lines): what is kept of a note, and which notes have their point now.
   Put into `packages/ground-values/src/callouts-kept-note-notes.ts`.
9. Take `old-studio/templates/canvas/tabletools.js`, lines 332-351 (about 20 lines): chart cleaner. Steps 38 and 47 took stretches out of this file before: the lines are those of the file as it stands on 2 January 2027.
   Put into `packages/ground-values/src/tabletools-chart-cleaner.ts`.
10. Take `packages/ground-sheet/src/cells-cleaners.ts`, the whole file (about 196 lines): the cleaners of a table. Step 43 wrote it there as TypeScript and made no file of its own for it in the old folder; holding stays with the sheet.
   Put into `packages/ground-values/src/cells-cleaners.ts`.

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

### Rows that stay (2 January 2027, the first of two pull requests: none for the work on checks; the reason read by the reviewer)

- Rows 1 to 4 (`functions/api/assist.js`, `functions/api/store.js`), whole: they run on a server, which takes the file as it lies. With step 148.
- Row 8 (`callouts.js`), in part: how a point is named (it asks the page), where a note stands and its drawing. With step 82.
- Row 10: holding stays with the sheet for good; the two ask each other. No step takes it. Row 6 leaves nothing; what is left of `board.js` goes with step 85.
- Rows 5 and 7, whole for now: the second pull request.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-values.md`. This is move 1 of 4 for this part.

## Tried

- 2 January 2027, the reviewer of pull request 180 (`session_01R7sWUKqcSNnBBhL1VLebh3`), who did not build it: **step 58 signed for its first part alone**, rows 10, 6 and 9 whole, row 8 in part, on `3450884`,
  its older checks and the papers on `4a4d12d`; merged as `d618603`. The step is Done only when its second pull request (rows 5 and 7) is merged.
  Old beside new, 1,248,677 questions: no difference. 23 faults laid in, each seen by the part's tests. Kept by one build and opened by the other, both orders: the same; the mark changes once, `848ead6167` to `1715656891`.
  Screens in light, dark and phone width the same but for a few edge pixels, as `main` beside itself. `test_budgets` 12 of 12; 6,351.04 to 6,353.08 KB; 119 script files; 87 `cut` names.
  Older checks: 39 files "check behind"; none holds less. Not done: a real phone, another browser, the full walk.
