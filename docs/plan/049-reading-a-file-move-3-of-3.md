# 49. Reading a file: move 3 of 3

- State: Building
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 48

## What we agreed

One small move for "Reading a file" (`packages/ground-reading`): 6 files moved, four of them in part. A spreadsheet, an export, a presentation file: read into values. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/brand.js`: what is left of it for this part, the reader that turns a slide of a presentation file into a drawing and values (about lines 41-1150 and 1222-1375 of the file as it is on 1 January 2027, 1,708 lines).
   What stays in the old file, each until its own step, and no file of its own is made for it: the company's names, words and colours that need the page, which the first move of Words left (lines 31-40, 1376-1471, 1607-1637);
   the stretch of Hand on (lines 1151-1221); the emblem's rule and the cleaners of values (lines 1472-1606, 1638-1656); the object it hangs on the shared name (lines 1657-1707).
   Put into `packages/ground-reading/src/brand.ts`.
2. Take `old-studio/templates/deckread.js`, the whole file (about 769 lines): Reads a presentation file slide by slide into plain values: places, words, pictures, tables, charts and notes. It stands on the reader of row 1: the two move together.
   Put into `packages/ground-reading/src/deckread.ts`.
3. Take `old-studio/templates/canvas/sheetbook.js`: what is left of it for this part, the reader of a spreadsheet file: its sheets, cells, formats, formulas, filters and colour rules, and a chosen range turned into a table as values (400 lines today).
   No step took a stretch out of this file before. What stays in the old file: a file's number format (lines 58-108), which the first move of figures left; the reader cannot run without it, so it is handed in.
   Put into `packages/ground-reading/src/sheetbook.ts`.
4. Take `old-studio/templates/sketch.js`: what is left of it for this part, rough strokes read by fixed rules as one of thirteen simple drawings (199 lines today).
   What stays in the old file until its own step, and no file of its own is made for it: which figures a drawn chart is filled with (lines 188-197), for the chart.
   Put into `packages/ground-reading/src/sketch.ts`.
5. Take `old-studio/templates/canvas/wordsin.js`, the whole file (about 125 lines): Reads words copied in another program into clean text values: bold, links, lists, line by line; never runs or shows the copy.
   Put into `packages/ground-reading/src/wordsin.ts`.
6. Take `old-studio/templates/pictures.js`: what is left of it for this part, the one rule for a picture brought in: which files, how large, and the words when refused (97 lines today).
   What stays in the old file: making a picture smaller to what each place keeps, which needs the page (a reader of files, an image, a drawing surface); a part of the ground names no page.
   Put into `packages/ground-reading/src/pictures.ts`.

What is left of a file for this part is what remains once the stretches of other parts are set aside. Those stretches stay in the old file until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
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
