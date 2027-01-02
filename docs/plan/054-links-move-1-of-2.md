# 54. Links: move 1 of 2

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 51

## What we agreed

One small move for "Links between documents" (`packages/ground-links`): 5 pieces cut out of other files. One document pointing at another. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/anywhere.js`, lines 28-79 (about 52 lines): a description cleaned, written into an address and read back.
   Put into `packages/ground-links/src/anywhere-description-cleaned-written.ts`.
2. Take `old-studio/templates/formula.js`: what is left of it, a term that names another source or tab. Step 45 left it there and made no file of its own for it (lines 103-232 of that file as it was read).
   Put into `packages/ground-links/src/formula-term-names-another.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/shell/archive.js`, lines 313-344 (about 32 lines): saved view.
   Put into `packages/ground-links/src/archive-saved-view.ts`.
4. Take `old-studio/templates/shell/documents.js`, lines 1475-1623 (about 149 lines): formulas across sources. Step 51 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-links/src/documents-formulas-across-sources.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/sources.js`, lines 287-383, 509-590, 815-1031 (about 396 lines): who reads what, joins, sheets read by address. Steps 39, 44 and 51 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-links/src/sources-who-reads-joins.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Links between documents" has one home, can be understood alone, and can be changed without touching the rest.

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

### Rows that stay (2 January 2027, the first of two pull requests: none for the work on checks; read by the reviewer)

- None of rows 1 and 5: both moved whole. Two lines stay in the old files and go with them; they are no rows: in `anywhere.js` the line that takes the eleven names back, with step 111; in `sources.js` the lines that make the set and take its 38 names back, with step 136.
- Row 2 (`formula.js`), whole. 47 lines stay in the old file and are no row: they make the engine, the links and the two readers of a file once, as the canvas loads, and hang `PORTAL.formula` name by name.
  With step 77, which takes `canvas/tables.js`, the old script that asks it as it loads.
- Row 3 (`shell/archive.js`), in part: the two stores read as the script loads and written, the address set, the fresh start, the listener, the name on `PORTAL.shell`, and the two values they fill. With step 145, the rest of the file.
- Row 4 (`shell/documents.js`), in part: what the shell holds and does (the count `farT`, which `archive.js` raises too, what was looked up, reading, drawing, saving, the queue, the line that hands the place to the engine),
  and what is no link (what another tab saved read first, the average of a table's column, the later functions' line). With step 135, the rest of the file.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-links.md`. This is move 1 of 2 for this part.

## Tried

- 2 January 2027, the reviewer of pull request 175 (`session_01R7sWUKReHiBJWmykteNAwX`), who did not build it: **step 54 signed for its first pull request alone**: rows 1 and 5, both whole, on `436a232`, its older checks and the join on `5783899`; merged as `c59d08e`.
  The step is Done only when the second is merged.
  Old beside new, 313,709 questions: no difference but one the app never asks (`calledNext` given a text in place of a record stops now).
  `PORTAL.sources` has the same 163 members; an empty hand-over laid in five ways was seen each time by `check-sources` or `check-srctabs`; 14 faults in the moved rules were each seen.
  Written by one build and read by the other, both ways: the same. Screens in light, dark, phone width: the same. A downloaded dashboard is the same byte for byte, a presentation 1,521 bytes larger.
  `test_budgets` 12 of 12 on both builds, a nudge 29,773 on both; 6,347.78 to 6,351.08 KB; the mark of the rules is the same; one `cut` name more (86), no script file, no thin line.
  Older checks: 12 files "check behind", two of them red; none holds less, and `check-anywhere` reads the rules for the first time (it was blind before). Carried as it is: an address whose code is longer than 12,000 letters opens nothing (step 330).
  Not done: the full walk, a real phone, another browser.
- 2 January 2027, the reviewer of pull request 191 (`session_01R7sWULunVfEsZBoujzZuNF`), who did not build it: **step 54 signed for rows 2, 3 and 4**, row 2 whole, rows 3 and 4 in part, on `a653da3`; merged as `d080885`. With it the step is Done.
  Row 2: types off, 38 of 38 statements are `main`'s word for word; the links hold no second engine. Row 4: 1,342,824 questions old beside new, none differs, nor the order of the calls. Row 3: 43,265 stories, none differs.
  Written by one build and read by the other, all four orders: sources read by cell, area, column and heading; two of one name; a slide's and a dashboard's table; a row put in; two newer files; a source removed and brought back; saved views.
  442 things compared: the same but for marks made from the time of day and one case. The mark of the rules changes once, `1715656891` to `1989094b2e` (two of its ten files); the print of the code is `main`'s.
  The one case: a source that reads a REMOVED source by address keeps its last figure on its dashboard; opened under a new mark it shows `#REF!`, as its sheet says already, and the figure comes back with the source. Every change of the mark does so, on `main` too.
  Eleven screens the same to the pixel; both downloaded files opened (presentation 1,627 bytes more, dashboard 437). A nudge 29,773 and Undo 28,388 on both; 6,358.52 to 6,360.14 KB; 119 script files, 90 `cut` names.
  Older checks: 22 places in nine files, all "check behind", two of them the reviewer's own (`test_cells.py` 116, `check-bringin.mjs` 58); none holds less. The part's tests see 19 of 20 faults laid in.
  The one they miss: nothing, old or new, sees it if a tab's name that stands in two workbooks took the first one; a test of one line, best with step 55. Not tried: the full walk; a real phone; another browser; all 180 check programs.
