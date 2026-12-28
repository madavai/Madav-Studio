# 148. What runs at the web address: move 2 of 2

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 147

## What we agreed

One small move for "What runs at the web address" (`apps/host`): 3 files moved. The shared store and the assistant. What each of them does is not changed.

The move list:

1. Take `old-studio/functions/api/store.js`, the rest of the file (about 256 lines): Runs at the web address: keeps what people share and each person's own work, and cleans all that is sent. Steps 50, 56 and 58 took stretches out of this file before: the lines are those of the
file as it was read.
   Put into `apps/host/src/store.ts`.
2. Take `old-studio/functions/api/assist.js`, the rest of the file (about 101 lines): Runs at the web address: takes the conversation of the assistant's panel, checks it, sends it on and gives the answer back; counts how often each person asks. Steps 56 and 58 took stretches out
of this file before: the lines are those of the file as it was read.
   Put into `apps/host/src/assist.ts`.
3. Take `old-studio/functions/package.json`, the whole file (about 2 lines): One line that says how the scripts at the web address are read.
   Put into `apps/host/src/package.json.json`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "What runs at the web address" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/apps-host.md`. This is move 2 of 2 for this part.

## Tried

None.
