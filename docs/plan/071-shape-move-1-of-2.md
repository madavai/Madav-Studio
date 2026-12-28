# 71. Shape: move 1 of 2

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 65

## What we agreed

One small move for "Shape" (`packages/object-shape`): 6 pieces cut out of other files. Shapes, lines, connectors and icons. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/blocks.js`, lines 3756-3795 (about 40 lines): shape following a figure. Step 38 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-shape/src/blocks-shape-following-figure.ts`.
2. Take `old-studio/templates/canvas/guides.js`, lines 876-1074 (about 199 lines): joined lines. Steps 30 and 38 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-shape/src/guides-joined-lines.ts`.
3. Take `old-studio/templates/canvas/objects.for-object-shape.js`: gallery, outlines. Step 61 cut it out of `objects.js` (lines 549-1011 of that file as it was read).
   Put into `packages/object-shape/src/objects-gallery-outlines.ts`.
4. Take `old-studio/templates/editor/insert.js`, lines 183-483 (about 301 lines): galleries, merge, points.
   Put into `packages/object-shape/src/insert-galleries-merge-points.ts`.
5. Take `old-studio/templates/editor/insert.js`, lines 509-643 (about 135 lines): joined lines, handles.
   Put into `packages/object-shape/src/insert-joined-lines-handles.ts`.
6. Take `old-studio/templates/phrase.js`, lines 216-306 (about 91 lines): a shape from words.
   Put into `packages/object-shape/src/phrase-shape-words.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Shape" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-shape.md`. This is move 1 of 2 for this part.

## Tried

None.
