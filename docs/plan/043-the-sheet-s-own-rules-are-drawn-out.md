# 43. The sheet's own rules are drawn out

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 32

## What we agreed

One small move for "The sheet's own rules" (`packages/ground-sheet`): 1 file moved. How a sheet is kept and changed: its cells, rows and columns, and every change a person makes to them. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/cells.js`, the rest of the file (about 3,093 lines): The rules of every table: how a sheet of any size is held, every change to it, and what a cell says and wears. Steps 30 and 32 took stretches out of this file before: the lines are those of the
file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 155-410, 1878-2060 into `old-studio/templates/cells.for-ground-values.js`; lines 1840-1859, 2494-2495, 2729-2818 into `old-studio/templates/cells.for-object-table.js`.
   Put into `packages/ground-sheet/src/cells.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "The sheet's own rules" has one home, can be understood alone, and can be changed without touching the rest.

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
and where it is put). 27 December 2026, asked where the sheet's own rules live: "A ground part of its own".

### Agent understood

One small move: the rows of the list are taken from the copy and put at their new place as they are, not written again.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-sheet.md`.

## Tried

30 December 2026, by a reviewer who did not build it, in two looks. Pull request 103: the first cut of this step, the table's rules, with row 4 of step 30. The second cut, the sheet itself, is not built yet.

All 115 old names were compared as a program reads them, each the very same statements; the object the rules answer with has the same 94 names in the same order.
4.7 million answers of the reviewer's own choosing, in three languages, five time zones and three currencies, with empty, odd, very large and very small values, merges, filters, groups and 26 kinds of change to a sheet: none different.
Built fresh: 126 of `main`'s 129 built files are the same byte for byte; `index.html`, `sw.js` and `shell-canvas` differ, `shell-cutcellstablerules` is new.
The page grows by 20 KB: about 11 KB of spaces and line ends and 5 KB of names, which are no longer shortened, 2 KB of the bridge, and the hand-in.
The rules' script stands before the canvas on the page and in what a downloaded file takes; only the canvas asks for the rules while it loads. Both kinds of download were opened, with tables in them: the same, no error.
Beside `main` in a browser, into the shadow roots, in English, French and Spanish: 2,680 places, 6.5 million elements, 356,000 cells. A slide's table typed into, every format, colours by value, sorted, rows and columns in and out, hidden,
undone and redone, kept and opened again; a table on a dashboard; a data source's sheet with its filter windows and formulas; pivots; the Formula card; presenting. What differed was chance figures, the clock, notices that pass and previews that play.
A source with 30 formulas (RAND, TODAY and NOW among them) kept by `main` and opened by this build, and the other way round: every visible element the same, nothing said. The mark of the rules changes.
44 older checks were decided as behind, each with its "Check behind" line, with five corrections to the lines proposed: one would have stopped `test_cells`, three would have let a check hold less. 16 forbidden things planted in the moved lines are seen by the same four text checks as on `main`.
180 old check programs run on both sides: the same answers. 25 blocks of the walk green and 19 pressed points right.
"Words", move 3 was taken in before the merge: the names' list and the script rows are both sides' changes together and nothing else.
GitHub ran the old Studio's unit checks on `f37334d`: 208 of 208 files, none new red; five known ones were red beside others and right alone.
Known limits: of 36 breaks the reviewer planted, the part's tests saw 31; two of the five could show, both at an edge (a table from before per cents had one meaning with a short total; a table of one row with a total).
The bridge's list names `cells.js` for 121 names it does not ask; it stands in the part's notes. `packages/ground-figures/CLAUDE.md` says "It keeps nothing between two calls", and the new file keeps the list of money signs: the second cut puts that sentence right.
Not tried: the full walk, a real old browser.

- 31 December 2026, the second cut (the sheet itself, the half a downloaded file carries; pull request 116), its reviewer (`session_01R7sWUMJawGzydnAjSxhioz`), who did not build it: **signed** on `b87775b`.
  Old and new compared with a program of its own: 403 names and 5 loose statements moved; 402 names and all 5 statements are the very same, in the same order; the one that differs is `THROWS`, because chance is now handed in.
  `main`'s canvas and the new one side by side, 7.6 million questions, in English and French, as the page and as a downloaded file have it: no answer differs. In a file, "x is not defined" became "app.x is not a function".
  Screens into the shadow roots: home, 12 dashboards, 12 data sources, the presentation: 17,369 texts and the cells' colours the same, no error; a sheet pressed through 28 steps the same. A downloaded presentation and dashboard the same.
  Of the left-out half, 10 of 1,210 lines changed (nine writes and three reads of `hit` and `AWAY`); a downloaded file holds no text of it more than on `main`. One `hit`, one `seen`, one of each shared cache.
  Page +45,470 bytes, a downloaded presentation +43,320, a dashboard +43,380. 117 script files, no new "cut" name, no new thin line. The mark of the rules goes from `bdc4594ad6` to `729b6ff3dc`; a kept source opens the same both ways.
  One nudge of a slide counts 29,765, as `main`. A scroll through data counts 83,392 against 81,952 (one call more for each of 1,440 cells read), under its ceiling. Speed: no real difference.
  Every older check "check behind", ten files; the checks that would have held less are whole with the reviewer's lines (decision 83), `check-cells` among them, which held less since the first cut.
- Not tried by the reviewer: the pressed points, ten of the walk's blocks, all 176 check programs by hand, the full walk, a real old browser. About 2 in 100 places of the part can be broken unseen by its tests; the heaviest (a single row pasted over a merged cell) gets a story.
- Stays, none for the checks alone: the left-out half (a downloaded file may not carry it; the third cut); the sentences; the table's styles and signs; `stayed`, 9 lines, with the third cut. The step is Done when the third cut is merged too.
- The second cut was merged on 31 December 2026 (pull request 116, `ad593fb`), passed again by its reviewer on `1f0db82` with step 57 and the last moves of Words taken in: the made lists hold all sides (572 names, 58 carried), `check-cells` gives 554 right answers, one nudge counts 29,773 as `main`.
  Known limits, no gaps: a single row pasted over a filtered sheet (the line before `cells.ts` 832) is seen by no test; the pressed points were not run again after the joins.
- Put right on 31 December 2026 by the reading of the checks (step 306): "whole" above holds for the lines of the second cut. For the table's rules of the first cut, `test_twice`, `test_merged`, `test_keptorder` and `test_cells` line 125 held less; they stand on the list until their lines are in.
- 31 December 2026, the third cut (the half a downloaded file leaves out; pull request 125, merged as `a828558`), its reviewer (`session_01R7sWULHQyBWy5LdeWb8hbx`), who did not build it: **step 43 signed**, last on `93049d6` after four joins with moves merged before it.
  183 of 199 old statements the very same, in the same order; the other 16 differ only in how the page and the sentences are handed in. 3.15 million answers beside `main`'s, as the page and as a downloaded file: none different. 26 pages, 40,047 texts, 14,500 cells, 21 pictures the same.
  A presentation and two dashboards downloaded and pressed through 107 looks, no error; no text of the half more often than on `main`. The two halves are made once, before the canvas.
  Older checks: 50 files, all "check behind"; 57 of 57 faults laid in turn red. No check holds less; five rows left the list.
  The old fault with `apartBy3` (step 293) says the same words at the same moment on both builds. Before the first screen 6,457 KB, over the old limit of 6,430: the limit is 6,600 by decision 91 until step 310 is merged. 119 script files of 120. One nudge of a slide 29,773, as `main`.
  Left: about 300 words of code in 16 functions seen by no story; a story was added for each of the two heaviest refusals. Not tried: the full walk, a real old browser, Safari's wording of the old fault.
