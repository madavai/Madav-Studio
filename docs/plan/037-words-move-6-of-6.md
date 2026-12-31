# 37. Words: move 6 of 6

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 23, 28, 36

## What we agreed

One small move for "Words and the look" (`packages/ground-words`): 3 files moved. Every sentence in every language, and the company's look. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/fwords.js`, the whole file (about 235 lines): The French and Spanish of the formula card: what each function does, why an answer does not lie in its cells, and the sentences with a cell's address in them.
   Put into `packages/ground-words/src/fwords.ts`.
2. Take `old-studio/templates/shell/speak.js`, the rest of the file (about 200 lines): How the app speaks French and Spanish: it watches every page and puts the listed words in place, leaves names a person gave alone, and brings English back. First cut out, each into a file of
its own in the old folder, for a later step: lines 200-215 into `old-studio/templates/shell/speak.for-process-presentation.js`.
   Put into `packages/ground-words/src/speak.ts`.
3. Take `old-studio/templates/present/words.js`, the whole file (about 53 lines): The show's own sentences in French and Spanish.
   Put into `packages/ground-words/src/words.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

### Rows that stay (31 December 2026: none for the work on checks; each reason read by the reviewer)

- Row 1 (`fwords.js`), in part: its lists have moved; the two lines that hand them to the app's languages run while the script loads and ask the old shared name, which the ground never does. With step 76, which takes the rest of `fcard.js`.
- Row 2 (`shell/speak.js`), in part: how a text is said has moved; the watcher, whose words stand where, the language kept and `PORTAL.shell.lang` read and write the page and the browser's store, and the ground has no screen.
  With step 145, the last move of the shell, to `apps/studio`.
- Row 3 (`present/words.js`), in part: its lists have moved; the line that hands them to the app's languages runs while the script loads and asks the old shared name, which the ground never does. With step 126, which takes the rest of `present/deck.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-words.md`. This is move 6 of 6 for this part.

## Tried

None.

- 31 December 2026, the reviewer of pull request 115 (`session_01R7sWUMspTSyYnwMvzTVLxV`), who did not build it: **step 37 signed** on `4b72aae`, for the moved work.
  With the types taken off, each function of the speaker is the same statement as the old one, but for names and what is handed in; notes and captions 8 of 8. The two whole scripts, old and new, asked about 28,000 things: none different.
  The lists of the formula card (314 words, 34 frames) and of the show (60 and 10): the same. Walk green: SW2, FN1, FN2, FL1b, FX20, FX26, notes for the speaker. Points F429, F431, F529, F580, F587, F624, F637, F707 right.
- All three steps, in a browser beside `main`, into the shadow roots, in three languages: 240 places, 359,460 texts, no page error; one opening of the Spanish downloaded presentation differed (the old race of step 301) and was the same when opened again.
- Checks that hold less and are left so by the reviewer's decision (decision 83; for the list of step 306): eleven that look for deleted names in the text of the shell or the show no longer see such a name in the moved lines, which are values alone:
  `test_canvas.py`, `test_filefoot.py`, `test_homeplan.py`, `test_layouts.py`, `test_menu.py`, `test_dlook.py`, `test_handon.py`, `test_headdraw.py`, `test_deckfile.py`, `test_slice.py`, `tools/check-judge.mjs`. Whole again when the shell and the show move.
- Not checked: the full walk, dark, phone width, a real old browser.
- Signed again on `99e6a49`, 31 December 2026, with step 57 taken in: "Of 447 breaks made in the speaker, 105 were not seen by its tests and 23 of those can change an answer; a test was added that sees all 23."
  The walk's block SF2, red on `main` since the first moves of Words, is mended with this pull request (the check was behind). One nudge of a slide counts 29,773 since this merge, 227 under its ceiling.
