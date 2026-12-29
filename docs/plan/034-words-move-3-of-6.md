# 34. Words: move 3 of 6

- State: Building
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 17, 33

## What we agreed

One small move for "Words and the look" (`packages/ground-words`): 10 pieces cut out of other files. Every sentence in every language, and the company's look. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/quickbar.js`, lines 237-245 (about 9 lines): its sentences in three languages.
   Put into `packages/ground-words/src/quickbar-sentences-three-languages.ts`.
2. Take `old-studio/templates/register.json`, lines 2-4 (about 3 lines): sentence patterns, names of data, phrase words.
   Put into `packages/ground-words/src/register-json-sentence-patterns-names.ts`.
3. Take `old-studio/templates/sortcard.js`, lines 81-93 (about 13 lines): its sentences in three languages.
   Put into `packages/ground-words/src/sortcard-sentences-three-languages.ts`.
4. Take `old-studio/templates/sourceout.js`, lines 162-194 (about 33 lines): its sentences in French and Spanish.
   Put into `packages/ground-words/src/sourceout-sentences-french-spanish.ts`.
5. Take `old-studio/templates/sourcepaper.js`, lines 123-134 (about 12 lines): its sentences in French and Spanish.
   Put into `packages/ground-words/src/sourcepaper-sentences-french-spanish.ts`.
6. Take `old-studio/templates/tcards.js`, lines 582-661 (about 80 lines): the French and Spanish words.
   Put into `packages/ground-words/src/tcards-french-spanish-words.ts`.
7. Take `old-studio/templates/tguide.js`, lines 126-141 (about 16 lines): its sentences and search words in three languages.
   Put into `packages/ground-words/src/tguide-sentences-search-words.ts`.
8. Take `old-studio/templates/versdiff.js`, lines 159-167 (about 9 lines): its sentences in three languages.
   Put into `packages/ground-words/src/versdiff-sentences-three-languages.ts`.
9. Take `old-studio/templates/views/lib/kpihost.js`, lines 1410-1433 (about 24 lines): own words.
   Put into `packages/ground-words/src/kpihost-words.ts`.
10. Take `old-studio/templates/views/lib/widgets/plot.js`, lines 47-68 (about 22 lines): whether less of a measure is better, read from its name in three languages.
   Put into `packages/ground-words/src/plot-whether-less-measure.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-words.md`. This is move 3 of 6 for this part.

## Tried

None.
