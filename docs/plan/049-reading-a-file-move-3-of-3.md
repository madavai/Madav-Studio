# 49. Reading a file: move 3 of 3

- State: Building
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 48

## What we agreed

One small move for "Reading a file" (`packages/ground-reading`): 6 files moved, four of them in part. A spreadsheet, an export, a presentation file: read into values. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/brand.js`: what is left of it for this part, the reader that turns a slide of a presentation file into a drawing and values (about lines 41-1150 and 1222-1375 of the file as it is on 1 January 2027, 1,708 lines).
   What stays in the old file, each until its own step, and no file of its own is made for it: the company's names, words and colours that need the page, which the first move of Words left (lines 31-40, 1376-1471, 1607-1637);
   the stretch of Hand on (lines 1151-1221); the emblem's rule and the cleaners of values (lines 1472-1606, 1638-1656); the object it hangs on the shared name (lines 1657-1707).
   Put into `packages/ground-reading/src/brand.ts`.
2. Take `old-studio/templates/deckread.js`, the whole file (about 769 lines): Reads a presentation file slide by slide into plain values: places, words, pictures, tables, charts and notes. It stands on the reader of row 1: the two move together.
   Put into `packages/ground-reading/src/deckread.ts`.
3. Take `old-studio/templates/canvas/sheetbook.js`: what is left of it for this part, the reader of a spreadsheet file: its sheets, cells, formats, formulas, filters and colour rules, and a chosen range turned into a table as values (400 lines today).
   No step took a stretch out of this file before. What stays in the old file: a file's number format (lines 58-108), which the first move of figures left; the reader cannot run without it, so it is handed in.
   Put into `packages/ground-reading/src/sheetbook.ts`.
4. Take `old-studio/templates/sketch.js`: what is left of it for this part, rough strokes read by fixed rules as one of thirteen simple drawings (199 lines today).
   What stays in the old file until its own step, and no file of its own is made for it: which figures a drawn chart is filled with (lines 188-197), for the chart.
   Put into `packages/ground-reading/src/sketch.ts`.
5. Take `old-studio/templates/canvas/wordsin.js`, the whole file (about 125 lines): Reads words copied in another program into clean text values: bold, links, lists, line by line; never runs or shows the copy.
   Put into `packages/ground-reading/src/wordsin.ts`.
6. Take `old-studio/templates/pictures.js`: what is left of it for this part, the one rule for a picture brought in: which files, how large, and the words when refused (97 lines today).
   What stays in the old file: making a picture smaller to what each place keeps, which needs the page (a reader of files, an image, a drawing surface); a part of the ground names no page.
   Put into `packages/ground-reading/src/pictures.ts`.

What is left of a file for this part is what remains once the stretches of other parts are set aside. Those stretches stay in the old file until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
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

### Rows that stay (1 January 2027, the first of two pull requests: none for the work on checks; each reason read by the reviewer)

- Row 3 (`canvas/sheetbook.js`), in part: a file's number format, which is figures'. With step 30, row 3, when it moves.
- Row 3 (`canvas/sheetbook.js`), in part: nine lines that hand on to the moved reader (`xun`, `figWords`, `gridTable`, `boxOf`, `boxSay`, `book`, `bookUsed`, `bookPeek`, `bookTable`),
  because `canvas/tabletools.js` stands before it and takes them while it loads. With step 77, which takes `canvas/tabletools.js`.
- Row 4 (`sketch.js`), in part: which figures a drawn chart is filled with (`fill`), for the chart. With step 79, which takes it.
- Row 6 (`pictures.js`), in part: reading and drawing a picture, which needs the page (a reader of files, an image, a drawing surface). No step has a row for it yet.
- Rows 1 and 2 (`brand.js`, `deckread.js`), whole for now: the second pull request of this step.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-reading.md`. This is move 3 of 3 for this part.

## Tried

- 1 January 2027, the reviewer of pull request 155 (`session_01R7sWULXJe7Dpu4bLsdkoSD`), who did not build it: **step 49 signed for its first pull request alone, rows 3 to 6**, on `76c6334`, which holds the first pull request of step 50; merged as `f98b810`.
  Rows 1 and 2 are not built: the step is Done only when its second pull request is merged.
  Old and new printed by one printer: they differ only in what is handed in (black in two places, the logo's cleaner, the names), in `[#]x` for `#x`, and in the frozen table `BOOK`.
  In a browser beside `main`, before the join and again after it: nine workbooks opened on the editing screen (up to four sheets, a range typed and placed as a table
  with its formats, formulas, filter, colour rules and merged cells, Undo), a damaged file and one that is no workbook: 21,640 values, none different.
  Words pasted: bold, links, lists, words beside a table, while typing; a copy holding scripts ran nothing and showed nothing of it. All thirteen drawings and a tangle drawn with the mouse: 207 values.
  Thirteen picture files, each by choosing and all but the largest by dropping: taken, made smaller, or refused in the same words: 228 values. Made-up questions to both built pages: 442,971 before the join and 295,080 after, none different.
  The order of every script in `scripts.json`, in the page and in the joined canvas is `main`'s. The nine functions `tabletools.js` takes while it loads are there at load and answer the same at every later call.
  Downloaded files, opened by themselves: the same scripts by name. A dashboard +1,216 bytes; a presentation +2,940 (the made script +29,395, the canvas -28,171, the sketch's wrapping +1,716); `main`'s presentation carries `sketch.js` too. Neither carries the rule of a picture.
  Before the first screen 6,336.0 to 6,339.0 KB; one nudge 29,773 on both, before and after the join; 119 script files; `test_budgets` whole 12 of 12 on both sides.
  Kept sources, three each way: the mark goes `520826b413` to `8073108238`, the records the same otherwise, nothing said.
  Older checks: eight files, eleven places, all "check behind"; the reviewer's own: `tests/test_pictures.py` line 31, where the worker's line would have let a second table pass unseen. No check holds less; five places would have and are whole in this pull request.
  The part's tests 50 of 50; 189 inner functions emptied, each red. One thing that matters is held by no test, before the move neither: a workbook that writes its values in single quotes (`xat`). A kept question goes with the second pull request.
  The helpers (decision 84): `cut` names 82 to 84. The owner's page will say 68 thin lines and 77 is the truth: the nine lines that hand on are not counted by `tools/move-helpers.mjs` (step 320).
  GitHub on `76c6334`: green, 208 unit check files, none red and new.
  Not done by the reviewer: the full walk; the walk's blocks again after the join; French, the dark face and phone width by hand.
