# 51. Keeping: move 2 of 4

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 22, 23, 50

## What we agreed

One small move for "Keeping and sharing" (`packages/ground-keeping`): 10 pieces cut out of other files. Saving a person's work, on the device and at the store. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/shell/documents.js`, lines 2855-2904 (about 50 lines): backup.
   Put into `packages/ground-keeping/src/documents-backup.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
2. Take `old-studio/templates/shell/drive.js`, lines 1-102 and 141-279 (about 241 lines): signing in to a person's cloud drive, and the work saved in the drive and continued from it (decision 47).
   Put into `packages/ground-keeping/src/drive-work-saved-continued.ts`.
3. Take `old-studio/templates/shell/settings.js`, lines 566-568 (about 3 lines): a kept record counts as a change.
   Put into `packages/ground-keeping/src/settings-kept-record-counts.ts`.
4. Take `old-studio/templates/shell/shared.js`, lines 116-205 (about 90 lines): the shared store.
   Put into `packages/ground-keeping/src/shared-store.ts`.
5. Take `old-studio/templates/shell/slides.js`, lines 232-585 (about 354 lines): the database, read and written.
   Put into `packages/ground-keeping/src/slides-database-read-written.ts`.
6. Take `old-studio/templates/shell/slides.js`, lines 42-105 (about 64 lines): two tabs joined.
   Put into `packages/ground-keeping/src/slides-two-tabs-joined.ts`.
7. Take `old-studio/templates/shell/themes.js`, lines 517-614 (about 98 lines): the company's theme shared through the store.
   Put into `packages/ground-keeping/src/themes-company-theme-shared.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
8. Take `old-studio/templates/shell/views.js`, lines 3-107 (about 105 lines): answers kept between visits.
   Put into `packages/ground-keeping/src/views-answers-kept-between.ts`.
9. Take `old-studio/templates/sources.js`, lines 813-899 (about 87 lines): parts. Steps 39 and 44 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-keeping/src/sources-parts.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
10. Take `old-studio/templates/tcards.js`, lines 92-101 (about 10 lines): The looks used last, kept on this device. Step 34 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-keeping/src/tcards-looks-used-last.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. 
The line numbers were put right on 1 January 2027, as the files stand after step 50 (for the pieces of the shell, counted without the file's door). The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Keeping and sharing" has one home, can be understood alone, and can be changed without touching the rest.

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

### Rows that stay (1 January 2027, all three pull requests: none for the work on checks; each reason read by the reviewer)

- Row 3 (`shell/settings.js`), in part: `WS`, `SEC` and the line that wraps the three names as the script loads; ten other files of the shell use them. With step 144, which takes the rest of `settings.js`.
- Row 10 (`tcards.js`), in part: how many chips a card shows and the words on them, the cards' own. With step 76, which takes the rest of `tcards.js`.
- Row 1 (`shell/documents.js`), in part: `bkSave` and `bkPick`: the cards, the button, the file chosen, the two writings and the fresh start, the screen and the order of a restore. With step 135, which takes the rest of `documents.js`.
- Row 2 (`shell/drive.js`), in part: signing in, every call and the order of a save; they share the sign-in and the running state with the lines between and below. With step 143, the first move of the shell.
- Row 4 (`shell/shared.js`), in part: the live lists of actions and lines, what waits to be sent, the timers, the calls, and the two lines that run as the script loads. With step 145, which takes the rest of `shared.js`.
- Row 7 (`shell/themes.js`), in part: the calls, the order of the writings, the fresh start and the mark that a theme is being taken. With step 119, which takes the rest of `themes.js`.
- Row 5 (`shell/slides.js`), in part: the seam on the browser's `Storage.prototype`, the start (`cvBoot`), `cvSave`, `cvSync`, `cvPut`, `cvDone`, `cvDbRead`, the cover, the listeners, and every name of a store, mark and journal: run at load or read by the whole shell. With step 142.
- Row 6 (`shell/slides.js`), in part: `TABS` and the lines that say each kept name to it, run as the script loads; `tabOpen`, `tabWhere`, `tabStands` and `tabMoved`, which ask the screen and the lists. With step 142, which takes the rest of `slides.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-keeping.md`. This is move 2 of 4 for this part.

## Tried

Each signature in the reviewer's full words: `docs/history/the-move-step-051-signatures.md`. Done on 1 January 2027, 22:13 UTC, with its third pull request.

- 1 January 2027, the reviewer of pull request 161 (`session_01R7sWUMCs9wAVpdgdhz1uKE`), who did not build it: **step 51 signed for its first pull request alone**: rows 8, 9 and 10 whole, row 3 in part, on `d0e74e5`; merged as `36c1a99`.
  Old beside new, 1,441,200 questions and 48,000 stories: no difference. Kept by one build, opened by the other, in a browser: the same. Older checks: 27 files "check behind"; none holds less. 6,341.13 to 6,343.22 KB. GitHub green.
- 1 January 2027, the reviewer of pull request 166 (`session_01R7sWUKg7wbsn5oNpRi7ppV`), who did not build it: **step 51 signed for its second pull request alone**: rows 1, 2, 4 and 7, each in part, on `1c8e7f8`, its older checks on `5ebda11`; merged as `9c1316a`.
  Old beside new, 176,000 stories: no difference; 18 faults laid in were each seen. Kept by one build and opened by the other, both ways: the same. Older checks: 22 files "check behind"; none holds less. 6,343.22 to 6,346.35 KB. Carried as they are: steps 323, 324, 325.
- 1 January 2027, the reviewer of pull request 169 (`session_01R7sWULqaUxWoncqvpbE9zP`), who did not build it: **step 51 signed for its third pull request alone**: rows 5 and 6, each in part, on `0b53533`, its older checks on `6fffa8b`; merged as `abc79f5`.
  Old beside new, 782,448 questions and 18,000 runs of two tabs: no difference. Slides with pictures kept by one build and opened by the other, both ways: a page gone in a nudge, two windows, a full store, a refused one, no database: the same. Screens in light, dark, phone width: the same.
  `test_budgets` 12 of 12 on both builds, a nudge 29,773 on both; 6,346.35 to 6,346.90 KB; two thin lines more (`cvFrom`, `tabHold`). Older checks: 3 files "check behind", none red; none holds less. Not done: a real phone, another browser, the full walk.
