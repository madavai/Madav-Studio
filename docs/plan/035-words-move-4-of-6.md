# 35. Words: move 4 of 6

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 34

## What we agreed

One small move for "Words and the look" (`packages/ground-words`): 1 piece cut out of other files. Every sentence in every language, and the company's look. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/working.js`, lines 17-35 (about 19 lines): the working said in sentences.
   Put into `packages/ground-words/src/working-said-sentences.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-words.md`. This is move 4 of 6 for this part.

## Tried

None.

- 31 December 2026, the reviewer of pull request 115 (`session_01R7sWUMspTSyYnwMvzTVLxV`), who did not build it: **step 35 signed** on `4b72aae`, for the moved work; the push that brings the decided lines is signed apart.
  Lines 17-35 read beside the new piece. 919,842 questions to both, odd values and wrong types in three languages: none different. W held on three dashboards and in a downloaded dashboard, in English, French and Spanish: the same cards.
  `check-working` 12 of 12 with its lines; a clock and a page planted in the moved rules are both seen. Walk block TD2, TD5, TD7 green. No row stays.
- Signed again on `99e6a49`, 31 December 2026, with step 57 taken in: unchanged.
