# 93. The free page: move 2 of 2

- State: Wish
- When: Next
- Stage: 5. The layouts are cut and moved
- Waits for: 92

## What we agreed

One small move for "A free page" (`packages/layout-free-page`): 5 files moved. Things stand anywhere on a page of a fixed size. A slide. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/renderer.js`, the rest of the file (about 683 lines): Draws every thing of a slide: words, pictures, shapes, tables, linked charts; also small copies. Steps 69, 75 and 79 took stretches out of this file before: the lines are those of the file
as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 1051-1122 into `old-studio/templates/canvas/renderer.for-layout-grid.js`; lines 63-170 into `old-studio/templates/canvas/renderer.for-tool-steps.js`.
   Put into `packages/layout-free-page/src/renderer.ts`.
2. Take `old-studio/templates/layouts.js`, the rest of the file (about 431 lines): The eight layouts of a slide: where their places lie in a theme, how a slide moves into another one, what had no place, and the step to choose. First cut out, each into a file of its own in the
old folder, for a later step: lines 428-479 into `old-studio/templates/layouts.for-process-presentation.js`.
   Put into `packages/layout-free-page/src/layouts.ts`.
3. Take `old-studio/templates/canvas/slides.js`, the rest of the file (about 125 lines): Works out readable colours, how words and tables look, what a slide shows, and carries old themes over. Steps 65, 66 and 75 took stretches out of this file before: the lines are those of the
file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 460-602, 310-342 into `old-studio/templates/canvas/slides.for-tool-themes.js`.
   Put into `packages/layout-free-page/src/slides.ts`.
4. Take `old-studio/templates/canvas/headfit.js`, the whole file (about 55 lines): Works out how large a slide’s title and subtitle are written so they are never cut: a second line, or smaller letters.
   Put into `packages/layout-free-page/src/headfit.ts`.
5. Take `old-studio/templates/editor/layoutcard.js`, the rest of the file (about 29 lines): Lets a slide that stands take another layout, and says what a press on an empty place does. First cut out, each into a file of its own in the old folder, for a later step: lines 29-37
into `old-studio/templates/editor/layoutcard.for-tool-workbench.js`.
   Put into `packages/layout-free-page/src/layoutcard.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "A free page" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 5 of the plan: The layouts are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/layout-free-page.md`. This is move 2 of 2 for this part.

## Tried

None.
