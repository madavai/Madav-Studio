# 102. Undo and versions: move 1 of 2

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 53, 73, 92

## What we agreed

One small move for "Undo and versions" (`packages/tool-undo`): 6 pieces cut out of other files. One Undo, and earlier versions. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/head.js`, lines 776-861 (about 86 lines): undo. Steps 50 and 92 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-undo/src/head-undo.ts`.
2. Take `old-studio/templates/editor/head.js`, lines 616-634 (about 19 lines): pictures. Steps 50 and 92 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-undo/src/head-pictures.ts`.
3. Take `old-studio/templates/editor/saynotes.js`, lines 11-23 (about 13 lines): a visit as a step, other tab.
   Put into `packages/tool-undo/src/saynotes-visit-step-other.ts`.
4. Take `old-studio/templates/editor/typing.for-tool-undo.js`: undo while typing. Step 70 cut it out of `typing.js` (lines 146-191 of that file as it was read).
   Put into `packages/tool-undo/src/typing-undo-while.ts`.
5. Take `old-studio/templates/shell/decks.js`, lines 617-762 (about 146 lines): undo with slides.
   Put into `packages/tool-undo/src/decks-undo-slides.ts`.
6. Take `old-studio/templates/versions.for-tool-undo.js`: what a save did, said in words. Step 53 cut it out of `versions.js` (lines 136-154 of that file as it was read).
   Put into `packages/tool-undo/src/versions-save-did-said.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Undo and versions" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-undo.md`. This is move 1 of 2 for this part.

## Tried

None.
