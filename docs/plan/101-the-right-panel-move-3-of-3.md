# 101. The right panel: move 3 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 100

## What we agreed

One small move for "Right panel" (`packages/tool-panel`): 8 files moved. The panel of cards for whatever is chosen. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/panel.js`, the whole file (about 797 lines): The one builder of the right-hand panel and of any window’s rows: cards that fold, every kind of field, colours, tiles, and one width for all names.
   Put into `packages/tool-panel/src/panel.ts`.
2. Take `old-studio/templates/editor/panel.js`, the rest of the file (about 427 lines): Paints the right-hand panel and its head, reads and writes its values, and holds the table of nearly every row the panel can show. Steps 66 and 73 took stretches out of this file before: the
lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 147-320 into `old-studio/templates/editor/panel.for-tool-themes.js`.
   Put into `packages/tool-panel/src/editor-panel.ts`.
3. Take `old-studio/templates/editor/dashpanel.js`, the rest of the file (about 244 lines): The right-hand panel of a dashboard: which cards a chosen tile gets, and how each value is read from the tile and put back. Steps 73 and 94 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/tool-panel/src/dashpanel.ts`.
4. Take `old-studio/templates/quickbar.js`, the rest of the file (about 237 lines): The small floating bar with the buttons used most while a sheet is edited; a person chooses what it holds from everything the right panel offers. Step 34 took stretches out of this file before:
the lines are those of the file as it was read.
   Put into `packages/tool-panel/src/quickbar.ts`.
5. Take `old-studio/templates/editor/pane.js`, the rest of the file (about 191 lines): The one builder of the right-hand panel: which cards a chosen thing, tile or page gets, by one table, and the shared chart and look cards. Steps 66 and 79 took stretches out of this file
before: the lines are those of the file as it was read.
   Put into `packages/tool-panel/src/pane.ts`.
6. Take `old-studio/templates/fieldboxes.js`, the whole file (about 187 lines): Boxes that fields are dragged, pressed or moved by the keys into, and a grid of tiles that can be dragged or searched, as rows of the panel.
   Put into `packages/tool-panel/src/fieldboxes.ts`.
7. Take `old-studio/templates/views/lib/widgets/cards.js`, the rest of the file (about 137 lines): The one table of which cards the right panel shows for every kind of thing on every surface, plus Copy the look and the list of everything on a page with its eyes. Steps 67 and 96
took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-panel/src/cards.ts`.
8. Take `old-studio/templates/tguide.js`, the rest of the file (about 120 lines): Helps over a table's settings: opens the step that fits what was chosen, shows the settings used lately, and finds a setting by a word. Steps 34 and 75 took stretches out of this file before: the
lines are those of the file as it was read.
   Put into `packages/tool-panel/src/tguide.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-panel.md`. This is move 3 of 3 for this part.

## Tried

None.
