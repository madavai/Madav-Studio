# 128. The workbench: move 1 of 4

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 105, 122

## What we agreed

One small move for "The workbench and the hands" (`packages/tool-workbench`): 10 pieces cut out of other files. The editing screen: choose, move, size, copy, insert. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/guides.for-tool-workbench.js`: lining up. Step 122 cut it out of `guides.js` (lines 748-874 of that file as it was read).
   Put into `packages/tool-workbench/src/guides-lining-up.ts`.
2. Take `old-studio/templates/canvas/guides.for-tool-workbench.js`: align. Step 122 cut it out of `guides.js` (lines 668-685 of that file as it was read).
   Put into `packages/tool-workbench/src/guides-align.ts`.
3. Take `old-studio/templates/editor/dash.js`, lines 136-181 (about 46 lines): tile actions.
   Put into `packages/tool-workbench/src/dash-tile-actions.ts`.
4. Take `old-studio/templates/editor/dash.js`, lines 46-72 (about 27 lines): what a hand holds.
   Put into `packages/tool-workbench/src/dash-hand-holds.ts`.
5. Take `old-studio/templates/editor/dashmany.for-tool-workbench.js`: frame and actions. Step 95 cut it out of `dashmany.js` (lines 88-128 of that file as it was read).
   Put into `packages/tool-workbench/src/dashmany-frame-actions.ts`.
6. Take `old-studio/templates/editor/layoutcard.for-tool-workbench.js`: press on an empty place. Step 93 cut it out of `layoutcard.js` (lines 29-37 of that file as it was read).
   Put into `packages/tool-workbench/src/layoutcard-press-empty-place.ts`.
7. Take `old-studio/templates/editor/leads.for-tool-workbench.js`: common keys. Step 70 cut it out of `leads.js` (lines 89-98 of that file as it was read).
   Put into `packages/tool-workbench/src/leads-common-keys.ts`.
8. Take `old-studio/templates/editor/pastein.for-tool-workbench.js`: own copy, keys. Step 105 cut it out of `pastein.js` (lines 13-36 of that file as it was read).
   Put into `packages/tool-workbench/src/pastein-copy-keys.ts`.
9. Take `old-studio/templates/editor/steps.for-tool-workbench.js`: copy, paste, order. Step 122 cut it out of `steps.js` (lines 595-695 of that file as it was read).
   Put into `packages/tool-workbench/src/steps-copy-paste-order.ts`.
10. Take `old-studio/templates/editor/steps.for-tool-workbench.js`: keys. Step 122 cut it out of `steps.js` (lines 735-832 of that file as it was read).
   Put into `packages/tool-workbench/src/steps-keys.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "The workbench and the hands" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-workbench.md`. This is move 1 of 4 for this part.

## Tried

None.
