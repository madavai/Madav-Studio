# 107. Hand on: move 1 of 5

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 88, 90, 99

## What we agreed

One small move for "Hand on" (`packages/tool-hand-on`): 10 pieces cut out of other files. Download, print, a presentation file, a file for others. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/barplan.js`, lines 134-142 (about 9 lines): what Present and Download offer for a kind of page. Step 96 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/barplan-present-download-offer.ts`.
2. Take `old-studio/templates/blocks.for-tool-hand-on.js`: file's plain shapes. Step 88 cut it out of `blocks.js` (lines 3720-3754 of that file as it was read).
   Put into `packages/tool-hand-on/src/blocks-file-plain-shapes.ts`.
3. Take `old-studio/templates/brand.js`: what is left of it for this part, a cover laid into a written file. Step 49 left it there and made no file of its own for it (lines 53-119 of that file as it is on 1 January 2027, after step 49).
   Put into `packages/tool-hand-on/src/brand-cover-laid-written.ts`.
4. Take `old-studio/templates/canvas/tabletools.for-tool-hand-on.js`: files written. Step 77 cut it out of `tabletools.js` (lines 55-143 of that file as it was read).
   Put into `packages/tool-hand-on/src/tabletools-files-written.ts`.
5. Take `old-studio/templates/editor/sections.js`, lines 150-187 (about 38 lines): a file’s foot and band.
   Put into `packages/tool-hand-on/src/sections-file-foot-band.ts`.
6. Take `old-studio/templates/editor/tabletools.for-tool-hand-on.js`: as a file. Step 77 cut it out of `tabletools.js` (lines 229-237 of that file as it was read).
   Put into `packages/tool-hand-on/src/tabletools-file.ts`.
7. Take `old-studio/templates/fpicks.js`: what is left of it, a formula written into a file (`fmOut`, `fmDayed`, `fileMeta` and what they ask). Step 45 left it there and made no file of its own for it.
   Put into `packages/tool-hand-on/src/fpicks-formula-written-file.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
8. Take `old-studio/templates/motion.js`, lines 320-382 (about 63 lines): finished, for a file. Step 90 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/motion-finished-file.ts`.
9. Take `old-studio/templates/names.for-tool-hand-on.js`: a tile's names cut to what a file shows. Step 41 cut it out of `names.js` (lines 108-145 of that file as it was read).
   Put into `packages/tool-hand-on/src/names-tile-cut-file.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
10. Take `old-studio/templates/present/deck.js`, lines 280-341 (about 62 lines): kinds of file, a page's own Download window.
   Put into `packages/tool-hand-on/src/deck-kinds-file-page.ts`.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-hand-on.md`. This is move 1 of 5 for this part.

## Tried

None.
