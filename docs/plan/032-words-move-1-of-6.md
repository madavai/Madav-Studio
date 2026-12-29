# 32. Words: move 1 of 6

- State: Building
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 30

## What we agreed

One small move for "Words and the look" (`packages/ground-words`): 10 pieces cut out of other files. Every sentence in every language, and the company's look. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/board.js`, lines 87-95 (about 9 lines): the foot's words in three languages.
   Put into `packages/ground-words/src/board-foot-words-three.ts`.
2. Take `old-studio/templates/brand.js`, lines 31-74, 1410-1560, 1696-1726 (about 226 lines): names, words, colours, look.
   Put into `packages/ground-words/src/brand-names-words-colours.ts`.
3. Take `old-studio/templates/cells.js`, lines 142-154, 2993-2995 (about 16 lines): sentences. Step 30 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-words/src/cells-sentences.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/datarules.js`, lines 147-163 (about 17 lines): a check and its result said in sentences.
   Put into `packages/ground-words/src/datarules-check-result-said.ts`.
5. Take `old-studio/templates/deckread.js`, lines 70-94 (about 25 lines): the sentences for what is left out.
   Put into `packages/ground-words/src/deckread-sentences-left-out.ts`.
6. Take `old-studio/templates/dyes.js`, lines 6-13 (about 8 lines): a colour's name from its shade.
   Put into `packages/ground-words/src/dyes-colour-name-shade.ts`.
7. Take `old-studio/templates/dyes.js`, lines 22-23 (about 2 lines): its sentences in three languages.
   Put into `packages/ground-words/src/dyes-sentences-three-languages.ts`.
8. Take `old-studio/templates/fhow.js`, lines 29-322 (about 294 lines): the sentences, parts, remedies and groups in three languages.
   Put into `packages/ground-words/src/fhow-sentences-parts-remedies.ts`.
9. Take `old-studio/templates/figs.js`, lines 66-78 (about 13 lines): dates and clock.
   Put into `packages/ground-words/src/figs-dates-clock.ts`.
10. Take `old-studio/templates/filters.js`, lines 183-209 (about 27 lines): the filter said in words.
   Put into `packages/ground-words/src/filters-filter-said-words.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Words and the look" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-words.md`. This is move 1 of 6 for this part.

## Tried

None.
