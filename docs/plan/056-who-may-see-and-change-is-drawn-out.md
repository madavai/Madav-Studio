# 56. Who may see and change is drawn out

- State: Ready
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 51

## What we agreed

One small move for "Who may see and change" (`packages/ground-access`): 5 pieces cut out of other files. Roles and access. What each of them does is not changed.

The move list:

1. Take `old-studio/functions/api/assist.js`, lines 99-156 (about 58 lines): who is asking.
   Put into `packages/ground-access/src/assist-who-asking.ts`.
2. Take `old-studio/functions/api/assist.js`, lines 33-41 (about 9 lines): who is an editor.
   Put into `packages/ground-access/src/assist-who-editor.ts`.
3. Take `old-studio/functions/api/store.js`, lines 918-976 (about 59 lines): roles. Step 50 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-access/src/store-roles.ts`.
4. Take `old-studio/functions/api/store.js`, lines 1064-1121 (about 58 lines): who asks. Step 50 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-access/src/store-who-asks.ts`.
5. Take `old-studio/templates/shell/shared.js`, lines 46-89 (about 44 lines): who reads. Step 51 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-access/src/shared-who-reads.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Who may see and change" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-access.md`.

## Tried

None.
