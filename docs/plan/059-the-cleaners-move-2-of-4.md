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

### Rows that stay (2 January 2027, the first of three pull requests: none for the work on checks; the reason read by the reviewer)

- Row 2 (`editor/hero.js`), in part: 11 of its 19 lines set or read the live state of the editing screen; the way back, `heroVals`, is in no row and stays with them, so the two halves meet again. With step 119, which takes the rest of `hero.js`.
- What is left of `collect.js` goes with step 131; of `grid.js` with step 77. They are no rows.
- What is left of `filters.js`, `handle.js`, `judge.js`, `masters.js` and `newer.js`, no rows either: only the lines that put the halves together, ask the page and hang the name. No step takes them yet:
  `filters.js` with the later move of the filter tool, `handle.js` with the chart's forms, `judge.js`, `masters.js` and `newer.js` each with the step that builds its screen.
- None of row 3: it moved whole. What is left of `filelook.js` goes with step 111 (Hand on).
- Row 7, whole for now: the third pull request.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-values.md`. This is move 2 of 4 for this part.

## Tried

- 2 January 2027, the reviewer of pull request 196 (`session_01R7sWUKY2mfYS981VoTjKoN`), who did not build it: **step 59 signed for rows 1, 2 (in part), 4, 5, 6, 8, 9 and 10**, on `5214256`; merged as `291c948`. Rows 3 and 7 are not in it: the step is Done only with them.
  Old lines beside new, as the page has them: 841,374 made-up questions, hostile and broken, none differs; 11 faults laid in were all seen. Cleaned twice, a thing stays as it is. 850 breaks: the part's tests see 794, of the 56 others 55 change no answer.
  Two builds in turn at one address, both orders: filters on a data source's table and on a dashboard, marks dragged, plans kept by one and opened by the other, the band's ground, pastes into a sheet, the basket: the same words and records, no script error.
  Row 5 changes the print of the code once, `81a52c7bfa` to `1a8281d1cc`: the largest dashboard opened six times in turn, each build works out 365 answers once and then finds them; neither takes the other's; the same 2,653 words; nothing is said to the person.
  A downloaded dashboard 147 bytes more, a presentation 2,102; both opened and worked. Six blocks of the walk green. 6,364.60 KB before the first screen; 119 script files, 92 `cut` names; a nudge 29,773, Undo 28,388, a scroll 83,392; the mark of the rules is `main`'s.
  Older checks: 29 files, all "check behind", six lines the reviewer's own; none holds less with them. A word in a NOTE of a part's file is also missed by `test_sendto`, `test_doors` and, for the band's lines, `test_frame`.
  The old faults shown are steps 344 and 345. Not tried: the full walk; the pressed points; marks on a slide by two builds in turn; a backup restored; `judge`, `masters` and `newer` outside Node, for no page reads them.
- 2 January 2027, the reviewer of pull request 201 (`session_01R7sWUM2zpqciHYJ4sQJe8z`, `claude-fable-5-2`), who did not build it: **step 59 signed for row 3, the logo's cleaner**, on `fa8eb07`; merged as `de9852c`. Row 7 is not in it.
  One text: `old-studio/functions/` is `main`'s byte for byte, and the part's file with its 40 type notes off is the store's text letter for letter. The promise is as firm as before: every fault that turned a check red on `main` turns it red here;
  a gap in the first head (words that only look like a type note) is closed by the reviewer's own test, which holds the pattern to the language's own reading of a type.
  Old beside new beside the store, a hostile corpus of its own: 1,000,000 questions put to both built scripts and the store's text, none differs. In a real browser 31,268 cleaned drawings, each shown three ways: nothing ran, nothing was asked.
  One old class of drawing is asked of elsewhere when laid into a page or opened alone, never as a picture: step 346, the same on `main` and in the store; the emblem's rule does not have it.
  By hand in Settings, the two builds in turn, both orders, twelve times: the same logo, record and words. Both downloaded files opened: a dashboard 1,592 bytes more, a presentation 1,608; the `.pptx` of the two builds is one file.
  Both marks are `main`'s; 119 script files, 93 `cut` names; 6,367.87 KB. Older checks: nine places in six files, all "check behind"; none holds less. The old faults shown: steps 346 to 350. Not tried: the full walk; another browser; a real store.
