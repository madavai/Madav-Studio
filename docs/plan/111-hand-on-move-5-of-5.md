# 111. Hand on: move 5 of 5

- State: Wish
- When: Next
- Stage: 6. The tools are cut and moved
- Waits for: 110

## What we agreed

One small move for "Hand on" (`packages/tool-hand-on`): 9 files moved. Download, print, a presentation file, a file for others. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/present/paper.js`, the whole file (about 312 lines): Puts slides and dashboards on paper and into pictures: the pages to print or save as PDF, handouts with notes or lines, a picture of a slide or of one tile.
   Put into `packages/tool-hand-on/src/paper.ts`.
2. Take `old-studio/templates/filecut.js`, the whole file (about 245 lines): Decides what a downloaded file may hold: only the pages chosen and only the columns, rows and names those pages need, never anything else kept in the browser.
   Put into `packages/tool-hand-on/src/filecut.ts`.
3. Take `old-studio/templates/livecode.js`, the whole file (about 199 lines): Makes the small square code that a phone's camera reads, leading from a printed page or file to its live version, and says which address it leads to and in which corner it fits.
   Put into `packages/tool-hand-on/src/livecode.ts`.
4. Take `old-studio/templates/sourceout.js`, the rest of the file (about 162 lines): What of a data source goes into a downloaded file, and the sentences that say what leaves and what stays: everything, what shows, or the cells chosen, as a workbook, plain text or paper. Step 34
took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/sourceout.ts`.
5. Take `old-studio/templates/filelook.js`, the rest of the file (about 132 lines): How a downloaded page looks: the band on top, the foot, the bar's icons, the steps. Step 59 took stretches out of this file before: the lines are those of the file as it was read. First cut out,
each into a file of its own in the old folder, for a later step: lines 76-334 into `old-studio/templates/filelook.for-tool-themes.js`.
   Put into `packages/tool-hand-on/src/filelook.ts`.
6. Take `old-studio/templates/sourcepaper.js`, the rest of the file (about 123 lines): Puts a table on paper: breaks words into lines, fits the columns, cuts the rows into pages, shows a preview and prints. Step 34 took stretches out of this file before: the lines are those of
the file as it was read.
   Put into `packages/tool-hand-on/src/sourcepaper.ts`.
7. Take `old-studio/templates/sendto.js`, the rest of the file (about 70 lines): Where a tile or slide can be sent, what lands there, and a one-time move of an old personal dashboard. Step 50 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/tool-hand-on/src/sendto.ts`.
8. Take `old-studio/templates/anywhere.js`, the rest of the file (about 64 lines): Lets one live chart be placed on any other web page: writes it into an address, gives the code to paste, and shows that chart alone when such an address is opened. Step 54 took stretches out of
this file before: the lines are those of the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 82-105 into `old-studio/templates/anywhere.for-apps-host.js`.
   Put into `packages/tool-hand-on/src/anywhere.ts`.
9. Take `old-studio/templates/views/lib/widgets/handon.js`, the rest of the file (about 60 lines): Hands a dashboard on: its tiles as things for slides, and the figures each tile shows as sheets of a spreadsheet file. First cut out, each into a file of its own in the old folder,
for a later step: lines 60-76 into `old-studio/templates/views/lib/widgets/handon.for-process-dashboard.js`.
   Put into `packages/tool-hand-on/src/handon.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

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
- The reader was not sure of the place of `templates/filelook.js`: it is read again whole before it moves.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 6 of the plan: The tools are cut and moved. What the reading found for this part, file by file: `docs/materials/reading/tool-hand-on.md`. This is move 5 of 5 for this part.

## Tried

None.
