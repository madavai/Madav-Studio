# 34. Words: move 3 of 6

- State: Done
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

### Rows that stay (30 December 2026)

- Row 9 (`views/lib/kpihost.js`), in part: `own`, `ownTitle`, `words` and `ownData` stay: they ask the page's elements and `BLOCKS`. With the rest of `kpihost.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-words.md`. This is move 3 of 6 for this part.

## Tried

30 December 2026, by a reviewer who did not build it. Pull request 104, step 34.

Each of the ten rows was read beside the old lines. The seven lists of words, with their sentences that hold a figure or a name, and the three parts of the register were compared letter for letter and in their order: the same, but for two empty places in one list, which the dictionary passes over.
The two functions were asked about 1.2 million names and 151,000 made-up pages of data, with empty, odd and broken values: no answer another one. `plot.js` and `kpihost.js` were not strict before; nothing in the two moved functions is changed by strict.
`take` of the register now fills in a missing part's own words, where the old one kept them empty; nothing in the app can reach that, one line calls `take`. A part given twice: the one handed in wins, as before.
Built fresh: 111 of `main`'s 115 scripts are the same byte for byte, four differ, one is new. The mark of the rules is `main`'s. A dashboard file grew by 1.9 KB, a presentation by 3.8 KB.
Beside `main` in a browser, into the shadow roots, with colours and fonts: the home, twelve dashboards, a presentation, a data source, its sorting card, views, download window, versions compared, its editing screen with the quick bar, the cards and the guide.
About 44,000 texts in English and 75,900 each in French and Spanish: none different, no error. Four downloaded dashboards and a presentation were opened by themselves and pressed through 88 states: no error.
26 older checks were decided as behind, each with its "Check behind" line. Four of them got other lines than the builder's, which would have held less: a fault in how the register is put together would have passed unseen.
All 176 check programs were run once on `main` and on this branch: with the new lines each has `main`'s count of right answers, and a trap in the place of every name that left never fired. Of 18 faults put into the moved pieces, the part's own tests saw all 18.
Six blocks of the walk were green (VS1e, QB2, PV2, FL2, the phrase box, the core engine's one table with Admin Control) and eleven pressed points (D35, D36, D78, F148, F241, F422, F470, F486, F493, F580, F641).
A hand-cut piece is refused by the program at its first carrying and carried at the second run, with nothing left half done; its sentence misleads (it speaks of two moves that met).
GitHub ran the old Studio's unit checks on `cb03141`: 208 of 208 files, none new red; four known ones were red beside others and right alone.
Not tried: the full walk on this move, a real old browser, and the preview on paper in English.
