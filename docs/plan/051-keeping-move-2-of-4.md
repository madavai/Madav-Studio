# 51. Keeping: move 2 of 4

- State: Building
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

### Rows that stay (1 January 2027, the first of three pull requests: none for the work on checks; each reason read by the reviewer)

- Row 3 (`shell/settings.js`), in part: `WS`, `SEC` and the line that wraps the three names as the script loads; ten other files of the shell use them. With step 144, which takes the rest of `settings.js`.
- Row 10 (`tcards.js`), in part: how many chips a card shows and the words on them, the cards' own. With step 76, which takes the rest of `tcards.js`.
- Rows 1, 2, 4 and 7, whole for now: the second pull request of this step. Rows 5 and 6, whole for now: the third.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-keeping.md`. This is move 2 of 4 for this part.

## Tried

- 1 January 2027, the reviewer of pull request 161 (`session_01R7sWUMCs9wAVpdgdhz1uKE`), who did not build it: **step 51 signed for its first pull request alone**: rows 8, 9 and 10 whole, row 3 in part, on `d0e74e5`, which holds step 49; merged as `36c1a99`.
  The step is Done only when the other two are merged.
  Old lines beside new, every asking written down: 1,441,200 questions (rows 3, 9, 10) and 48,000 stories with 1,640,978 notes (row 8; no database, one that is stuck, fails or is full): no difference.
  Kept by one build and opened by the other, both ways, in a real browser: a source of 120,050 rows letter for letter; a record of 100,001 rows in 16 parts, the same bytes whichever build cut them;
  the answers of four dashboards, each found, none worked out again; the 300th answer there and the 301st not; 200 readings; the looks used last, by pressing; a backup restored.
  Two windows, one of each build; six stores that fail: every word the same. What is asked while the scripts load: the same list in the same order on both builds, and the first screen's words at its first moment the same.
  Screens (home, dashboard, presentation, slide, editing, Settings, themes, a sheet with its cards, dark, phone width): the same, no error.
  A downloaded dashboard the same byte for byte; a presentation +2,143 bytes in two of 93 pieces, the made script less what left the shell.
  `test_budgets` 12 of 12 on both sides; one nudge 29,773 and Undo 28,388 on both; before the first screen 6,341.13 to 6,343.22 KB; 119 script files; 85 `cut` names.
  Older checks: 27 files "check behind", none "work wrong"; one was red (`test_cells.py` 78), 26 would have held less. The reviewer's own: `test_eyes.py` 28, `test_portal.py` 142, `test_split.py` 106, `test_menu.py` 72.
  Twelve checks now ask one helper, `old-studio/tests/moved.py`, which reads the made script and each part's file it names. No check holds less.
  The part's tests: all 85 functions emptied turn one red; one small thing was not held (the form of a name in the last readings) and has a test now.
  Two things on `main` too, harmless: a kept record tells the workspace twice and writes once; `scales-check.js` draws other charts at each run, so `test_scales` would pass a chart that never appears (for step 298).
  GitHub on `d0e74e5`: every check green, 208 unit files, none red and new. Not done by the reviewer: another browser; a real drive; the full walk; all 182 check programs after the join.
