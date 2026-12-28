# 108. Hand on: move 2 of 5

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 107

## What we agreed

One small move for "Hand on" (`packages/tool-hand-on`): 10 pieces cut out of other files. Download, print, a presentation file, a file for others. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/present/deck.js`, lines 361-420 (about 60 lines): a presentation's Download, inside the window Present uses. Step 107 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/deck-presentation-download-inside.ts`.
2. Take `old-studio/templates/present/shapes.js`, lines 83-117 (about 35 lines): the same in the file. Step 92 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/shapes-same-file.ts`.
3. Take `old-studio/templates/recipes.js`, lines 231-255 (about 25 lines): a file’s own triggers.
   Put into `packages/tool-hand-on/src/recipes-file-triggers.ts`.
4. Take `old-studio/templates/shell/settings.js`, lines 516-559 (about 44 lines): what Download offers. Steps 51 and 65 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/settings-download-offers.ts`.
5. Take `old-studio/templates/shell/views.js`, lines 428-716 (about 289 lines): files: pages, band, foot, code. Steps 51 and 96 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/views-files-pages-band.ts`.
6. Take `old-studio/templates/sources.js`, lines 916-1048 (about 133 lines): cells for a file. Steps 39, 44, 51, 54 and 75 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/sources-cells-file.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
7. Take `old-studio/templates/viewer.js`, lines 2365-2443 (about 79 lines): a copy. Steps 39 and 84 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/viewer-copy.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
8. Take `old-studio/templates/views/lib/kpihost.js`, lines 304-656 (about 353 lines): page's file. Steps 34 and 79 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/kpihost-page-file.ts`.
9. Take `old-studio/templates/views/lib/kpihost.js`, lines 14-120 (about 107 lines): workbook writer. Steps 34 and 79 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/kpihost-workbook-writer.ts`.
10. Take `old-studio/templates/views/lib/widgets/headdraw.for-tool-hand-on.js`: a picture put on the clipboard. Step 81 cut it out of `headdraw.js` (lines 114-121 of that file as it was read).
   Put into `packages/tool-hand-on/src/headdraw-picture-put-clipboard.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Hand on" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-hand-on.md`. This is move 2 of 5 for this part.

## Tried

None.
