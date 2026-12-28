# 145. The shell: move 3 of 3

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 144

## What we agreed

One small move for "The shell" (`apps/studio`): 8 files moved. The frame round everything: the bar, the home, the addresses, Settings. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/homeplan.js`, the rest of the file (about 157 lines): The home's rules: the order of tiles and folders, what each small tile shows, the turning figures. Step 30 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `apps/studio/src/homeplan.ts`.
2. Take `old-studio/templates/shell/archive.js`, the rest of the file (about 128 lines): Archive and Recently deleted for every document. Steps 54, 114, 132, 134 and 141 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `apps/studio/src/archive.ts`.
3. Take `old-studio/templates/barplan.js`, the rest of the file (about 113 lines): Decides which icons the top bar shows, in which order, on a computer, a tablet and a phone. Steps 96 and 107 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `apps/studio/src/barplan.ts`.
4. Take `old-studio/templates/shell/example.js`, the whole file (about 87 lines): Gives every browser the made-up example company once, brings unchanged pieces up to date with a new version, and never gives back a piece the person deleted.
   Put into `apps/studio/src/example.ts`.
5. Take `old-studio/templates/shell/basket.js`, the whole file (about 82 lines): The floating basket of charts collected while reading, and what can be made from it: a new dashboard, a new presentation, or added to what shows.
   Put into `apps/studio/src/basket.ts`.
6. Take `old-studio/templates/shell/admin.js`, the whole file (about 81 lines): The window Admin Control in Settings: a switch for each capability on dashboards, on slides and in the data place.
   Put into `apps/studio/src/admin.ts`.
7. Take `old-studio/templates/shell/shared.js`, the rest of the file (about 61 lines): What the shell does last: hide and order tiles, home actions, who reads, the trail of changes, the shared store, the assistant's hands, the start of the app. Steps 51, 56, 63 and 114 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `apps/studio/src/shared.ts`.
8. Take `old-studio/templates/docicon.js`, the whole file (about 34 lines): Which icon stands for a document, the default of its kind or the one a person chose, and the cleaning of the kept choices.
   Put into `apps/studio/src/docicon.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "The shell" has one home, can be understood alone, and can be changed without touching the rest.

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
- The reader was not sure of the place of `templates/shell/shared.js`, `templates/shell/archive.js`: each is read again whole before it moves.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/apps-studio.md`. This is move 3 of 3 for this part.

## Tried

None.
