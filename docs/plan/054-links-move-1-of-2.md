# 54. Links: move 1 of 2

- State: Building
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
- Rows 2, 3 and 4, whole for now: the second pull request of this step.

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
