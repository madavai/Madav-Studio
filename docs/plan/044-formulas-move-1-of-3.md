# 44. Formulas: move 1 of 3

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 11, 39

## What we agreed

One small move for "Formulas" (`packages/ground-formulas`): 7 pieces cut out of other files. Reading a formula and working it out. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/tabletools.js`, lines 330-405 (about 76 lines): a formula typed, said.
   Put into `packages/ground-formulas/src/tabletools-formula-typed-said.ts`.
2. Take `old-studio/templates/fcard.js`, lines 168-248 (about 81 lines): which headings and values a part offers, what a click means.
   Put into `packages/ground-formulas/src/fcard-headings-values-part.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/fcard.js`, lines 286-322 (about 37 lines): the first rows tried, the name of a filled column.
   Put into `packages/ground-formulas/src/fcard-first-rows-tried.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/living.js`, lines 54-89 (about 36 lines): figures read, worked out.
   Put into `packages/ground-formulas/src/living-figures-read-worked.ts`.
5. Take `old-studio/templates/sheetface.js`, lines 317-341 (about 25 lines): a column's formula worked out for every row.
   Put into `packages/ground-formulas/src/sheetface-column-formula-worked.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
6. Take `old-studio/templates/sources.js`, lines 1596-1724 (about 129 lines): a workbook's formulas. Step 39 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-formulas/src/sources-workbook-formulas.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/unsaved.js`, lines 58-62, 69-96 (about 33 lines): a sheet's typed changes written as values and done again.
   Put into `packages/ground-formulas/src/unsaved-sheet-typed-changes.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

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

### Rows that stay (31 December 2026: none for the work on checks; each reason read by the reviewer)

- Row 1 (`editor/tabletools.js`), in part: `tbFmSet`, `tbFc`, `tbInOne` and the drawing of `tbFmBar` stay, because they need the editing screen's live state `E`, the page's elements and one step of Undo. With step 77, the rest of `editor/tabletools.js` takes them.
- Row 2 (`fcard.js`), in part: `fsSet` stays, because it shuts the card's list, takes the table's next press back and puts the focus. With step 76, the rest of `fcard.js` takes it.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-formulas.md`. This is move 1 of 3 for this part.

## Tried

None.

- 31 December 2026, the reviewer of pull request 124 (`session_01R7sWULymbZVKn81Rppjgg1`), who did not build it: **step 44 signed for the moved code** on `2cc5b49`; it counts for the merge from the reviewer's one line on the pushed head.
  Rows 2 to 7: old and new printed and compared by a program of its own; only the names handed in differ. Row 1 by eye. Every function a piece asks for is handed over, none more.
  Beside `main` in a browser, shadow roots too: home, dashboard, presentation, data source, a slide with formulas, the editing screen, both downloaded files: the same words in every element, no error. Walk blocks 6 of 6, pressed points 8 of 8.
  Every older check "check behind", 21 files. The page goes from 117 to 118 script files (a way without the new file exists and is kept for when a move would pass 120). One count differs: adding a table to a slide, about 126,260 calls on `main` and 126,640 here (ceiling 134,000).
- Three gaps, closed in the push that brings the decided lines: the part's tests saw too little (about 90 of 300 unseen breaks change an answer; row 1 the thinnest); the notes of ground-counting did not say that its script now brings a second part's rule; wrong statements in the pull request.
- To know for a later mover of `sources.js`: both parts' rules hang under one name in one made script, so the file goes only when both are unasked, and the bridge's list does not see inside it.
- Eleven checks still hold less after this move (decision 83), all for the 37 lines that left the editing screen; each made whole when it also reads `editor-tabletools-formula-typed-said.js`, tried by the reviewer; for the list, and for the step that makes the checks whole:
  `test_canvas.py` (lines 95, 155, 369, 431, 468), `test_cards.py` (28), `test_dlook.py` (47), `test_dsteps.py` (61), `test_frame.py` (its list `sources`), `test_icons.py` (86), `test_menu.py` (69, into `ed` and `whole`), `test_motion.py` (91),
  `test_optrows.py` (36), `test_tables.py` (29, 44), `test_ticks.py` (26).
  Two rows of the second move of Counting come off the list with this merge: `test_srctabs.py` (line 80) and `check-sources.mjs` (line 651).
- Not checked by the reviewer: all 176 check programs (about 60 were run), the full walk, `test_totalacts` to its end.
- Signed again on `b16af85`, 31 December 2026, and merged (pull request 124, `0f5ba2e`): the 21 older checks are byte for byte what the reviewer decided; the three gaps are closed (every break it named turns the part's tests red; 107 of its 2,833 breaks are unseen now, 300 before).
  Two small breaks still change an answer with no check seeing them: `fcard-headings-values-part.ts` line 61 and `sources-workbook-formulas.ts` line 73. The eleven checks above are written into `docs/reference/checks-that-hold-less.md`.

