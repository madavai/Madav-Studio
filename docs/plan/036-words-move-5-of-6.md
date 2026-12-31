# 36. Words: move 5 of 6

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 24, 35

## What we agreed

One small move for "Words and the look" (`packages/ground-words`): 1 file moved. Every sentence in every language, and the company's look. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/shell/languages.js`, the whole file (about 3,607 lines): The one list of the app's sentences in English, French and Spanish, and the fixed frames round a name, a figure or a date.
   Put into `packages/ground-words/src/languages.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

The line numbers are from the reading. The new names are proposals: a clearer name is written on this step.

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

- Row 1 (`shell/languages.js`), in part: its lists have moved; the one call that hands them to the app's languages, now in `shell-words.js`, runs while the script loads and asks the old shared name, which the ground never does.
  With step 145, beside the rest of `shell/speak.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-words.md`. This is move 5 of 6 for this part.

## Tried

None.

- 31 December 2026, the reviewer of pull request 115 (`session_01R7sWUMspTSyYnwMvzTVLxV`), who did not build it: **step 36 signed** on `4b72aae`, for the moved work.
  Old and new asked for their lists with three companies, one with pattern signs in its name: 7,363 words, 1,341 frames, 19 places and the count of notes are the same, entry by entry, but for the two empty places.
  With the lines, each check that reads the words gets exactly `main`'s rows. Walk green: the languages on a dashboard, the compact tools in French, more French and Spanish, the names sweep. Points F356 and F566 right.
- Signed again on `99e6a49`, 31 December 2026, with step 57 taken in: "`test_names.py`, which knows the allowed sentences by their letters, was red and had not been named; it reads the parts themselves now."
