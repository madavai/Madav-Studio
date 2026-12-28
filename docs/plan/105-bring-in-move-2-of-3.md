# 105. Bring in: move 2 of 3

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 99, 104

## What we agreed

One small move for "Bring in" (`packages/tool-bring-in`): 10 files moved. Upload, a folder, a drive, paste. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/files.js`, the rest of the file (about 537 lines): Turns old-form tiles, and slides of an uploaded presentation file, into things of a slide; lays things out again. Step 92 took stretches out of this file before: the lines are those of the
file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 2-350 into `old-studio/templates/canvas/files.for-process-presentation.js`.
   Put into `packages/tool-bring-in/src/canvas-files.ts`.
2. Take `old-studio/templates/bringin.js`, the whole file (about 399 lines): The one way a file comes into the app: upload, the newest file of a folder, a drive, or a file dropped on a place.
   Put into `packages/tool-bring-in/src/bringin.ts`.
3. Take `old-studio/templates/editor/files.js`, the rest of the file (about 253 lines): Brings files in (slides, spreadsheet, web design, pasted figures); also the Effects and Arrange cards and the one reader and writer of panel values. Steps 66 and 99 took stretches out of this
file before: the lines are those of the file as it was read.
   Put into `packages/tool-bring-in/src/editor-files.ts`.
4. Take `old-studio/templates/opendeck.js`, the whole file (about 194 lines): Opens a presentation file as it is: lays its slides out, makes its pictures, brings its charts to life, and says slide by slide what did not come along.
   Put into `packages/tool-bring-in/src/opendeck.ts`.
5. Take `old-studio/templates/shell/drive.js`, the rest of the file (about 141 lines): Signs in to a person's cloud drive, lets them choose a file there, and, as a second subject, saves all their work into that drive by itself and brings it back on another device. Step 51 took
stretches out of this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 280-354 into `old-studio/templates/shell/drive.for-apps-studio.js`.
   Put into `packages/tool-bring-in/src/shell-drive.ts`.
6. Take `old-studio/templates/editor/pastein.js`, the rest of the file (about 136 lines): Takes what is pasted: cells become a table, figures a living block, words a text with their looks, a picture a picture; what fits nowhere is said. Step 69 took stretches out of this file
before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 13-36 into `old-studio/templates/editor/pastein.for-tool-workbench.js`.
   Put into `packages/tool-bring-in/src/pastein.ts`.
7. Take `old-studio/templates/pasteany.js`, the whole file (about 136 lines): Says what a paste is: words, a picture, a table or figures; sets the cells out, names missing headings and proposes a chart or living block.
   Put into `packages/tool-bring-in/src/pasteany.ts`.
8. Take `old-studio/templates/watch.js`, the whole file (about 135 lines): The rules for a data source that follows a folder or a file in a drive: which file is newest, what is told, what is used by itself, what is refused.
   Put into `packages/tool-bring-in/src/watch.ts`.
9. Take `old-studio/templates/deckappears.js`, the whole file (about 123 lines): Turns the entrances and exits a presentation file gives its things into the app's own steps, and counts what cannot be played as the file had it.
   Put into `packages/tool-bring-in/src/deckappears.ts`.
10. Take `old-studio/templates/deckin.js`, the rest of the file (about 117 lines): Reads a presentation file, a plain text with headings or a web page into simple slides, and can lay crowded slides out again by fixed rules or pick out their tables of figures. Step 47 took
stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-bring-in/src/deckin.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Bring in" has one home, can be understood alone, and can be changed without touching the rest.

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
- The reader was not sure of the place of `templates/shell/drive.js`: it is read again whole before it moves.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-bring-in.md`. This is move 2 of 3 for this part.

## Tried

None.
