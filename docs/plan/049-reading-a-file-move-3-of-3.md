# 49. Reading a file: move 3 of 3

- State: Ready
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 48

## What we agreed

One small move for "Reading a file" (`packages/ground-reading`): 6 files moved. A spreadsheet, an export, a presentation file: read into values. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/brand.js`, the rest of the file (about 1,347 lines): The company's names, words and colours, and the reader that turns a slide of a presentation file into a drawing and values. Step 32 took stretches out of this file before: the lines are those of
the file as it was read. First cut out, each into a file of its own in the old folder, for a later step: lines 1561-1695, 1727-1745 into `old-studio/templates/brand.for-ground-values.js`; lines 1185-1255 into `old-studio/templates/brand.for-tool-hand-on.js`.
   Put into `packages/ground-reading/src/brand.ts`.
2. Take `old-studio/templates/deckread.js`, the rest of the file (about 767 lines): Reads a presentation file slide by slide into plain values: places, words, pictures, tables, charts and notes. Step 32 took stretches out of this file before: the lines are those of the file as
it was read.
   Put into `packages/ground-reading/src/deckread.ts`.
3. Take `old-studio/templates/canvas/sheetbook.js`, the rest of the file (about 335 lines): Reads a spreadsheet file: its sheets, cells, formats, formulas, filters and colour rules, and turns a chosen range into a table as values. Step 30 took stretches out of this file before:
the lines are those of the file as it was read.
   Put into `packages/ground-reading/src/sheetbook.ts`.
4. Take `old-studio/templates/sketch.js`, the rest of the file (about 190 lines): Reads rough strokes by fixed rules as one of thirteen simple drawings, and says which figures a drawn chart is filled with. First cut out, each into a file of its own in the old folder, for a later
step: lines 188-197 into `old-studio/templates/sketch.for-object-chart.js`.
   Put into `packages/ground-reading/src/sketch.ts`.
5. Take `old-studio/templates/canvas/wordsin.js`, the whole file (about 125 lines): Reads words copied in another program into clean text values: bold, links, lists, line by line; never runs or shows the copy.
   Put into `packages/ground-reading/src/wordsin.ts`.
6. Take `old-studio/templates/pictures.js`, the whole file (about 98 lines): The one rule for a picture brought in: which files, how large, made smaller to what each place keeps, and the words when refused.
   Put into `packages/ground-reading/src/pictures.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Reading a file" has one home, can be understood alone, and can be changed without touching the rest.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-reading.md`. This is move 3 of 3 for this part.

## Tried

None.
