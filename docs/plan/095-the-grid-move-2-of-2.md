# 95. The grid: move 2 of 2

- State: Wish
- When: Next
- Stage: 5. The layouts are cut and moved
- Waits for: 94

## What we agreed

One small move for "A grid" (`packages/layout-grid`): 4 files moved. Things stand in rows and columns that fit the screen. A dashboard. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/lib/widgets/places.js`, the whole file (about 207 lines): The rules of where tiles stand on a dashboard: a tile moved, the others making room or closing up, the first free place, and putting everything back as it stood.
   Put into `packages/layout-grid/src/places.ts`.
2. Take `old-studio/templates/views/lib/widgets/dmove.js`, the rest of the file (about 158 lines): Hands a dashboard's tiles to the engines of motion, recipes and looks as if they were things on a slide, and lays the connectors that join two tiles. First cut out, each into a
file of its own in the old folder, for a later step: lines 61-139, 219-250 into `old-studio/templates/views/lib/widgets/dmove.for-tool-steps.js`.
   Put into `packages/layout-grid/src/dmove.ts`.
3. Take `old-studio/templates/views/lib/widgets/several.js`, the rest of the file (about 112 lines): Several tiles of a dashboard chosen at once: moved, lined up, made one size, coloured or removed together, and any tile moved by the arrow keys. Step 67 took stretches out of
this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 162-215, 7-37 into `old-studio/templates/views/lib/widgets/several.for-tool-workbench.js`.
   Put into `packages/layout-grid/src/several.ts`.
4. Take `old-studio/templates/editor/dashmany.js`, the rest of the file (about 1 lines): Several tiles of a dashboard chosen at once: the frame drawn round them, what they share shown in the panel, and one change given to all. First cut out, each into a file of its own in the
old folder, for a later step: lines 7-86 into `old-studio/templates/editor/dashmany.for-tool-panel.js`; lines 88-128 into `old-studio/templates/editor/dashmany.for-tool-workbench.js`.
   Put into `packages/layout-grid/src/dashmany.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "A grid" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 5 of the plan: The layouts are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/layout-grid.md`. This is move 2 of 2 for this part.

## Tried

None.
