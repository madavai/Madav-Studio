# 57. The switchboard moves

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 34

## What we agreed

One small move for "The switchboard" (`packages/ground-switchboard`): 3 files moved. The one table of capabilities and where each is switched on. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/core.js`, the rest of the file (about 185 lines): Holds the one table of what the app can do and answers, for every place, whether a capability stands there and is switched on. First cut out, each into a file of its own in the old folder, for a
later step: lines 179-238 into `old-studio/templates/core.for-tool-themes.js`.
   Put into `packages/ground-switchboard/src/core.ts`.
2. Take `old-studio/templates/register.js`, the rest of the file (about 125 lines): Cleans what every capability says of itself, and makes from it the galleries' cards, the library of combinations, a behaviour said as a sentence and suggestions for a file's data. First cut out,
each into a file of its own in the old folder, for a later step: lines 134-314 into `old-studio/templates/register.for-tool-find.js`; lines 91-103 into `old-studio/templates/register.for-tool-steps.js`.
   Put into `packages/ground-switchboard/src/register.ts`.
3. Take `old-studio/templates/register.json`, the rest of the file (about 95 lines): The one list of everything the app can do: each ability in three languages, what it needs and acts on, and the switch that turns it on or off per surface. Step 34 took stretches out of this file
before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 484-491 into `old-studio/templates/register.for-tool-themes.json`.
   Put into `packages/ground-switchboard/src/register.json.json`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "The switchboard" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-switchboard.md`.

## Tried

None.

- 31 December 2026, the reviewer of pull request 110 (`session_01R7sWUKtZnwS7k7PCGtqgzn`), who did not build it: **step 57 signed** on `4e10f66`, after one gap was mended (one nudge of a slide had counted 30,157 calls against a ceiling of 30,000; it counts `main`'s 29,765 again).
  "Built fresh beside `main`. The old and the new scripts asked 32,915 questions (every capability on every surface, switches on and off, the rail, sections, library, search, odd registers): none differs.
  In a browser beside `main`: home, Settings, a slide's and two dashboards' editing screens, dark and phone: the same words, no error; Admin Control with three switches turned off was compared before the mend.
  One presentation and two dashboards downloaded: the same bytes. 8 blocks of the walk (108 checks) and 8 pressed points right. `test_budgets` whole: 12 of 12. GitHub: all 208 unit files, none red and new."
- All three rows moved; no row stays. Row 3, the table itself, moved by decision 82. 49 older checks decided "check behind"; six had held less and are whole again (decision 83). The page grows by 9,770 bytes; downloaded files are the same bytes. Two new names that begin with "cut", no thin line.
- Not checked by the reviewer: the 176 check programs by hand (the worker's count stands); the full walk.
