# 50. Keeping: move 1 of 4

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 48

## What we agreed

One small move for "Keeping and sharing" (`packages/ground-keeping`): 10 pieces cut out of other files. Saving a person's work, on the device and at the store. What each of them does is not changed.

The move list:

1. Take `old-studio/functions/api/store.js`, lines 48-70 (about 23 lines): joining lists.
   Put into `packages/ground-keeping/src/store-joining-lists.ts`.
2. Take `old-studio/templates/assist.js`, lines 203-213 (about 11 lines): the talk kept.
   Put into `packages/ground-keeping/src/assist-talk-kept.ts`.
3. Take `old-studio/templates/collect.js`, lines 55-70 (about 16 lines): read and kept.
   Put into `packages/ground-keeping/src/collect-read-kept.ts`.
4. Take `old-studio/templates/drive.js`, lines 108-194 (about 87 lines): the saved copy: parts, timing, newer copy, status words.
   Put into `packages/ground-keeping/src/drive-saved-copy-parts.ts`.
5. Take `old-studio/templates/editor/head.js`, lines 906-948 (about 43 lines): keeping.
   Put into `packages/ground-keeping/src/head-keeping.ts`.
6. Take `old-studio/templates/gridsheet.js`, lines 653-654, 1333 (about 3 lines): small choices kept on this device. Step 33 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-keeping/src/gridsheet-small-choices-kept.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/icons.js`, lines 228-289 (about 62 lines): one’s own icons.
   Put into `packages/ground-keeping/src/icons.ts`.
8. Take `old-studio/templates/ideabox.js`, lines 32-46 (about 15 lines): what is kept on this device.
   Put into `packages/ground-keeping/src/ideabox-kept-this-device.ts`.
9. Take `old-studio/templates/ingest.js`: what is left of it for this part, the browser's store and unsaved typing. Step 48 left it there and made no file of its own for it (about lines 1176-1326 and 1398-1564 of that file as it is on 1 January 2027, after step 48).
   Put into `packages/ground-keeping/src/ingest-browser-store-unsaved.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
10. Take `old-studio/templates/sendto.js`, lines 62-76 (about 15 lines): the old one moved.
   Put into `packages/ground-keeping/src/sendto-old-moved.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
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

### Rows that stay (1 January 2027: none for the work on checks; each reason read by the two reviewers; row 9 moved whole with the second pull request)

- Row 1 (`functions/api/store.js`), whole: joining lists runs on a server, and the bridge carries a part into the page alone. With step 148, which takes the rest of `store.js`.
- Row 5 (`editor/head.js`), whole: every line reads or sets the live state `E` or calls the screen. With step 130, which takes the rest of `editor/head.js`.
- Row 7 (`icons.js`), in part: a kept icon drawn, the ones built into the app, the picker's list filled, an icon taken from a file. With step 74, which takes the rest of `icons.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-keeping.md`. This is move 1 of 4 for this part.

## Tried

- 1 January 2027, the reviewer of pull request 154 (`session_01R7sWULppLgyVJ7zuW2ci5f`), who did not build it: **step 50 signed for its first pull request alone, the small rows**, on `16c5275`; merged as `aff02f2`.
  Rows 2, 3, 4, 6, 8 and 10 whole, row 7 in part, rows 1 and 5 staying. Row 9 is not in it: the step is Done only when its second pull request is merged.
  Old lines beside new, every asking of a store written down, a store full, refused or unreadable among them, two time zones: 1,873,620 questions, no difference.
  Kept by one build and opened by the other, both ways, in one real browser profile: 42 of 43 the same each way, no error (the one that differs: which totals show is not in a backup, on `main` too).
  Every kept name in the browser's store: the same list, the six texts letter for letter. Two windows, one of each build; a full store, a refused store, a private window: the same answers and sentences, no error.
  One nudge 29,773 on both; before the first screen 6,330.2 to 6,336.0 KB; 119 script files; the mark of the rules unchanged; `cut` names 79 to 82.
  Older checks: 17 files "check behind", none "work wrong"; five of them the reviewer's own, which nobody had named (`check-grid.mjs` 168, `test_away.py` 62, `test_menu.py` 69, `test_inplace.py` 33, `test_rails.py` 98). No check holds less.
  Two old faults, on `main` too and unchanged: unsaved typing offered back late (step 318); what is typed or kept in the last half second before a first visit's own reload is gone (step 319).
- 1 January 2027, the reviewer of pull request 158 (`session_01R7sWUJQ4G2cF2m2uEkYw3K`), who did not build it: **step 50 signed for its second pull request, row 9**, on `7bfd4a3`; merged as `f09b975`. With 154 the whole step holds: the step is Done.
  "Kept by one build and opened by the other, both ways: 20 kinds, versions, a backup. Unsaved typing in four pairings, 27 answers each; the older store moved once; a full store, a refused one, no database, an artifact;
  a file read beside the page; both downloaded files: no difference. 11 walk blocks and 4 points right, one known red block the same on main. 41 old check programs right on both sides.
  One nudge 29,773 on both; 6,339.8 KB; 119 script files. GitHub: 208 unit files, none newly red. No check holds less."
  The old fault of late typing (`beside` where `nextTo` is meant) is the same in all four pairings (step 318). `test_budgets` whole 12 of 12 on each side, not run strictly alone; only a text had moved.
  Older checks: 17 files "check behind", none "work wrong"; 21 faults laid in, all red with the lines. `the-page.ts` of the reader's part makes the reader by hand, and is handed an empty store now.
  An old fault, on `main` too: an older store that finds no room when it is moved is not looked at again (step 321).
  Not done by the reviewer: a real drive; another browser; dark and phone width; the full walk.
