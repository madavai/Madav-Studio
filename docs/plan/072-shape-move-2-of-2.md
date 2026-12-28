# 72. Shape: move 2 of 2

- State: Wish
- When: Next
- Stage: 4. The things are cut and moved
- Waits for: 12, 69, 71

## What we agreed

One small move for "Shape" (`packages/object-shape`): 8 files moved. Shapes, lines, connectors and icons. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/ownforms.js`, the rest of the file (about 751 lines): The app’s own shapes made by rule with dials (blobs, badges, frames, diagrams, patterns), callout tails that stay joined, shapes that fit their words, and the hand-drawn look. Step 66 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-shape/src/ownforms.ts`.
2. Take `old-studio/templates/canvas/forms.js`, the rest of the file (about 558 lines): The rules of a shape’s outline: its yellow handles, moving its words, merging shapes, editing points, smoothing a drawn line, and reading a drawing file into a shape or an icon. Step 47 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/object-shape/src/forms.ts`.
3. Take `old-studio/templates/editor/shapes.js`, the rest of the file (about 326 lines): The Shapes window with its search, a shape’s dials and looks, a shape filled by a figure, a diagram grown from a shape, and several changed at once. First cut out, each into a file of its
own in the old folder, for a later step: lines 354-405 into `old-studio/templates/editor/shapes.for-layout-free-page.js`; lines 117-165 into `old-studio/templates/editor/shapes.for-object-chart.js`.
   Put into `packages/object-shape/src/shapes.ts`.
4. Take `old-studio/templates/canvas/presetdefs.js`, the whole file (about 182 lines): A table of the open standard’s own preset shapes, as formulas for their outlines, handles and joining points.
   Put into `packages/object-shape/src/presetdefs.ts`.
5. Take `old-studio/templates/shapeart.js`, the rest of the file (about 101 lines): Draws one shape with its fill, line, effects, level and words, the same on a slide, in the editor, small and in a show. Steps 67 and 69 took stretches out of this file before: the lines are those
of the file as it was read.
   Put into `packages/object-shape/src/shapeart.ts`.
6. Take `old-studio/templates/editor/window.js`, the whole file (about 98 lines): Any shape as a window: a picture, a chart or a block shows through it, moved and zoomed behind it.
   Put into `packages/object-shape/src/editor-window.ts`.
7. Take `old-studio/templates/canvas/grow.js`, the whole file (about 71 lines): Says where the next shape stands when a diagram is grown from a shape: which sides are free and the nearest free place its connector can reach.
   Put into `packages/object-shape/src/grow.ts`.
8. Take `old-studio/templates/canvas/window.js`, the whole file (about 61 lines): Any shape as a window: which part of a picture or chart is seen, and how it is moved and enlarged behind it.
   Put into `packages/object-shape/src/canvas-window.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 4 of the plan: The things are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/object-shape.md`. This is move 2 of 2 for this part.

## Tried

None.
