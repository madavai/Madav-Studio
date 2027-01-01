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

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-links.md`. This is move 1 of 2 for this part.

## Tried

None.
