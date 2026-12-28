# 143. The shell: move 1 of 3

- State: Wish
- When: Next
- Stage: 7. The processes and what runs
- Waits for: 55, 137, 142

## What we agreed

One small move for "The shell" (`apps/studio`): 7 pieces cut out of other files. The frame round everything: the bar, the home, the addresses, Settings. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/chapters.for-apps-studio.js`: going there, laying the view, the Back button. Step 55 cut it out of `chapters.js` (lines 41-82 of that file as it was read).
   Put into `apps/studio/src/chapters-going-there-laying.ts`.
2. Take `old-studio/templates/shell/decks.for-apps-studio.js`: names; opening the editor. Step 142 cut it out of `decks.js` (lines 967-1018 of that file as it was read).
   Put into `apps/studio/src/decks-names-opening-editor.ts`.
3. Take `old-studio/templates/shell/documents.for-apps-studio.js`: documents, folders. Step 135 cut it out of `documents.js` (lines 1-90 of that file as it was read).
   Put into `apps/studio/src/documents-folders.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
4. Take `old-studio/templates/shell/drive.for-apps-studio.js`: its status, notes and row in Settings. Step 105 cut it out of `drive.js` (lines 280-354 of that file as it was read).
   Put into `apps/studio/src/drive-status-notes-row.ts`.
5. Take `old-studio/templates/shell/head.for-apps-studio.js`: addresses and names. Step 97 cut it out of `head.js` (lines 1-70 of that file as it was read).
   Put into `apps/studio/src/head-addresses-names.ts`.
6. Take `old-studio/templates/viewlink.for-apps-studio.js`: the address caught before the shell reads it, and what is said. Step 55 cut it out of `viewlink.js` (lines 39-53 of that file as it was read).
   Put into `apps/studio/src/viewlink-address-caught-before.ts`.
7. Take `old-studio/templates/workspace.for-apps-studio.js`: the home's folders and where a document stands. Step 53 cut it out of `workspace.js` (lines 88-197 of that file as it was read).
   Put into `apps/studio/src/workspace-home-folders-where.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 7 of the plan: The processes and what runs. What the reading found for this part, file by file: `docs/materials/reading/apps-studio.md`. This is move 1 of 3 for this part.

## Tried

None.
