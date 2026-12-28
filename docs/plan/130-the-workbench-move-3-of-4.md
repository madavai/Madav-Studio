# 130. The workbench: move 3 of 4

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 129

## What we agreed

One small move for "The workbench and the hands" (`packages/tool-workbench`): 9 files moved. The editing screen: choose, move, size, copy, insert. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/editor/gestures.js`, the rest of the file (about 570 lines): The hands on the slide: choose, move, size, turn, draw, crop, drop a file; and the list of everything on the page. Step 99 took stretches out of this file before: the lines are those of
the file as it was read.
   Put into `packages/tool-workbench/src/gestures.ts`.
2. Take `old-studio/templates/editor/head.js`, the rest of the file (about 513 lines): Opens and shuts the editing screen, holds its words and drawings, and does its Undo, saving and joining of two tabs’ work. Steps 50, 92, 102 and 117 took stretches out of this file before: the
lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 277-321 into `old-studio/templates/editor/head.for-process-dashboard.js`; lines 635-775 into `old-studio/templates/editor/head.for-tool-together.js`.
   Put into `packages/tool-workbench/src/head.ts`.
3. Take `old-studio/templates/views/lib/widgets/hand.js`, the rest of the file (about 487 lines): The hands on a dashboard being edited: choosing, drawing, moving and sizing a tile, adding one, and the long list of all the editing screen may ask or change. First cut out, each
into a file of its own in the old folder, for a later step: lines 873-1218, 663-872, 483-660 into `old-studio/templates/views/lib/widgets/hand.for-process-dashboard.js`.
   Put into `packages/tool-workbench/src/hand.ts`.
4. Take `old-studio/templates/editor/screen.js`, the rest of the file (about 417 lines): Builds the whole editing screen: top line, strip of slides, room, insert bar and panel, their layout at every width, and what is said at the foot. Steps 96 and 117 took stretches out of this
file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 265-605 into `old-studio/templates/editor/screen.for-process-presentation.js`.
   Put into `packages/tool-workbench/src/screen.ts`.
5. Take `old-studio/templates/editor/drawing.js`, the rest of the file (about 366 lines): Draws what is edited, again whole or only what changed; the one window that adds a chart; a chart’s card and values; frames, handles, rulers. Steps 30, 79 and 117 took stretches out of this
file before: the lines are those of the file as it was read.
   Put into `packages/tool-workbench/src/drawing.ts`.
6. Take `old-studio/templates/editor/insert.js`, the rest of the file (about 260 lines): The insert bar’s tools and galleries, placing a new thing; also merging shapes, editing their points and lines that stay joined. Steps 71 and 92 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/tool-workbench/src/insert.ts`.
7. Take `old-studio/templates/editor/dashtable.js`, the whole file (about 140 lines): Takes a tile’s own thing (table, text, picture, shape, line) in hand on a dashboard: lays the slide’s stage over the tile and keeps each change.
   Put into `packages/tool-workbench/src/dashtable.ts`.
8. Take `old-studio/templates/editor/sketch.js`, the whole file (about 115 lines): Rough strokes drawn on the page, said as what they read as, then made real as a shape, a table, a text or a filled chart.
   Put into `packages/tool-workbench/src/sketch.ts`.
9. Take `old-studio/templates/shell/rail.js`, the whole file (about 77 lines): The button Add at the foot of a dashboard or slide that is being read: it opens the row of tools, and a tool picked opens editing with that tool in hand.
   Put into `packages/tool-workbench/src/rail.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-workbench.md`. This is move 3 of 4 for this part.

## Tried

None.
