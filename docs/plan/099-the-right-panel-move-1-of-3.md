# 99. The right panel: move 1 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 95, 96

## What we agreed

One small move for "Right panel" (`packages/tool-panel`): 10 pieces cut out of other files. The panel of cards for whatever is chosen. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/dashmany.for-tool-panel.js`: the shared cards. Step 95 cut it out of `dashmany.js` (lines 7-86 of that file as it was read).
   Put into `packages/tool-panel/src/dashmany-shared-cards.ts`.
2. Take `old-studio/templates/editor/ends.js`, lines 163-205 (about 43 lines): list of shapes.
   Put into `packages/tool-panel/src/ends-list-shapes.ts`.
3. Take `old-studio/templates/editor/figin.for-tool-panel.js`: the step. Step 70 cut it out of `figin.js` (lines 82-107 of that file as it was read).
   Put into `packages/tool-panel/src/figin-card.ts`.
4. Take `old-studio/templates/editor/files.js`, lines 409-608 (about 200 lines): values read, put. Step 66 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-panel/src/files-values-read-put.ts`.
5. Take `old-studio/templates/editor/files.js`, lines 331-370 (about 40 lines): short cards. Step 66 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-panel/src/files-short-cards.ts`.
6. Take `old-studio/templates/editor/files.js`, lines 247-253 (about 7 lines): page number. Step 66 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-panel/src/files-page-number.ts`.
7. Take `old-studio/templates/editor/gestures.js`, lines 7-172 (about 166 lines): list of everything, shown in the pane.
   Put into `packages/tool-panel/src/gestures-list-everything-shown.ts`.
8. Take `old-studio/templates/editor/hero.js`, lines 104-134 (about 31 lines): cards. Steps 59 and 96 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-panel/src/hero-cards.ts`.
9. Take `old-studio/templates/editor/ideas.js`, lines 142-166 (about 25 lines): card In words.
   Put into `packages/tool-panel/src/ideas-card-words.ts`.
10. Take `old-studio/templates/editor/tabletools.for-tool-panel.js`: tidy card. Step 77 cut it out of `tabletools.js` (lines 112-114 of that file as it was read).
   Put into `packages/tool-panel/src/tabletools-tidy-card.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Right panel" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-panel.md`. This is move 1 of 3 for this part.

## Tried

None.
