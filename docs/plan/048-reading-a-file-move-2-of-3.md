# 48. Reading a file: move 2 of 3

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 47

## What we agreed

One small move for "Reading a file" (`packages/ground-reading`): 1 file moved. A spreadsheet, an export, a presentation file: read into values. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/ingest.js`: what is left of it for this part, the readers that turn any file of figures into plain values, also in the background. No step took a stretch out of this file before.
   What stays in the old file, each until its own step, and no file of its own is made for it: the browser's saved files and unsaved typing, for Keeping (lines 3393-3543, 3615-3781 of the file as it is on 31 December 2026);
   the cleaners of values (lines 945-956, 1514-1593, 2623-3097); front page totals, a piece of Counting that step 39 left (lines 1190-1225). Left behind, not moved: five fixed readers that nothing in the app calls (inside lines 1039-1513, 1594-1683;
   `mapped`, `JOBS`, `job` and `cellNames` stand among them and are not of them: every reading runs through them, and they move with this step).
   Put into `packages/ground-reading/src/ingest.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

What is left of the file for this part is what remains once the stretches of other parts are set aside. Those stretches stay in the old file until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Reading a file" has one home, can be understood alone, and can be changed without touching the rest.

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

### Rows that stay (1 January 2027: none for the work on checks; each reason read by the two reviewers)

- Row 1 (`ingest.js`), in part: a record read again, the cleaners of values. With step 59, which takes it.
- Row 1 (`ingest.js`), in part: the browser's store and unsaved typing. With step 50, which takes it.
- Row 1 (`ingest.js`), in part: five fixed readers with front page totals, which nothing in the app calls, left behind (decision 22); and what hands over to the part, the worker's five lines and the object hung on the shared name, which go with the last of them.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-reading.md`. This is move 2 of 3 for this part.

## Tried

- 1 January 2027, the reviewer of pull request 150 (`session_01R7sWUMtYboHK9gCa5WEq6q`), who did not build it: **step 48 signed for its first pull request alone, the rules of reading**, on `ded362a`; merged as `d6441ba`.
  Reading in parts and the background are not covered: the step is Done only when its second pull request is merged.
  291 names moved from `ingest.js` (3,809 to 1,879 lines) into `ingest.ts`, `ingest-cells.ts`, `ingest-figures.ts` and `ingest-tables.ts`: none lost, none twice, by the reviewer's own compare; they differ only in how they ask the page.
  Old reader beside new, in a box: 153 files of the repository, 19 untidy ones and six thousand made ones (the reviewer's own correction of its first figures), about 97,000 answers and 33,000 refusals: none differs, also when what is handed in may not be written.
  In the browser: 43 files, each with the background reader and with it off, on both builds: the same values, the same refusals, no error. Kept sources, 39 records, kept by `main` and opened here and the other way:
  the mark changes (`934a05126d` to `629365a865`), all else is the same, nothing is said. All 46 addresses, a dashboard made of a file, a presentation, the editing screen: no element differs.
  Three downloaded files: the same size, none carries the reader. 12 pressed points and 5 blocks of the walk: right.
  `bestT`, a name of the page before, declared once in the made script: thousands of readings one after another, after refused ones, one begun inside another, several at once: as `main`.
  The made script stands in the tag `shell-ingest` and joins the mark of the rules as its tenth name; in `portal.py`, `move.mjs` and `doors.test.mjs` only the agreed line changed.
  Older checks: 53 files with 86 lines and the count in `doors.test.mjs`, all "check behind"; all 176 old programs right with them. The reviewer's own: `asPage` in `sourcekit.mjs` for five checks, `check-parts` 71 and 73, `what-a-browser-needs` 39.
  No check holds less. About 30 faults planted, each seen.
  Sent back and mended in the one push: four names counted among the fixed readers by mistake; ten moved functions that could be emptied unseen by the part's tests (three are left, which only save time and room); two notes that held a currency's sign.
  One nudge 29,773; before the first screen 6,325.3 to 6,329.6 KB of 6,430; 119 script files. GitHub on `ded362a`: green, 208 unit check files, none red.
  Not done by the reviewer: the full walk; any browser but Chromium; phone width and dark. The browser compare and the round of 176 ran on `75fe2ce` with the lines laid; the built page is the same byte for byte on the merged head.
- 1 January 2027, the reviewer of pull request 152 (`session_01R7sWUKxNjxc1124Gkr5GXf`), who did not build it: **step 48 signed for its second pull request, reading in parts and the background**, on `2c02ca5`; merged as `1c58899`.
  With pull request 150 the whole step holds: the step is Done.
  The cut, by the reviewer's own compare: 36 statements (44 names) moved into `ingest.ts`, none lost, none twice; `ingest.js` 1,879 to 1,592 lines; the object `PORTAL.ingest` has the same members in the same order.
  A box on the two built scripts, each outside call noted in order: 2,599 made stories (a worker that works, is silent, dies, is refused or cannot start; several at once; Cancel at any step), 632,068 calls: none differs, no reading hangs.
  A real browser, both builds: 548 readings each, 202 of them refusals: the same values and refusals (in 2 the step "read" was told on one build only: the clock, 1 in 30 on both).
  Five at once with one refused and one stopped; stopped halfway in a list of 60,000 rows; the worker breaking; the page left and closed while it reads, and opened again: the same, no error; two minutes later no worker, address or clock is left.
  Kept sources, 10 each way: the mark goes `629365a865` to `520826b413`, nothing is said, no value differs. 45 addresses and the editing screen, 324,079 elements: none differs.
  Downloaded dashboard: the same bytes; downloaded presentation: 9 bytes differ, all in the mark; neither carries the reader.
  One nudge 29,773 on both; 6,330.2 KB before the first screen; 119 script files. `test_budgets` was behind, nothing is called more often: its twelfth is a search of text that moved.
  Older checks: nine files "check behind". The worker had changed two older test files of the part before any decision, found by GitHub's guard and the reviewer, and decided as they stand.
  No check holds less after the push. Seven places did before it, two that nobody had named: `test_versions` 32 and `test_pictures` 55, which had held less since pull request 150, whose signature above says none did; the new lines close it for both.
  Each of the 36 statements fails a test when emptied. The walk's block "reading in parts" is red on `main` in the same words (step 312).
  An old fault, on `main` too: a reading cancelled while its worker is still starting leaves that worker until the next file (step 316).
  Not done by the reviewer: the full walk; any browser but Chromium; phone width and dark.
