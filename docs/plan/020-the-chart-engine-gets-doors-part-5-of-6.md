# 20. The chart engine gets doors: part 5 of 6

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The chart engine is one script cut into 51 files. A dashboard's tabs, steps, saved views, keeping and Undo are run from inside it.

Each piece says what it uses, and what a dashboard is, is asked through one doorway.

The list for this step:

1. `old-studio/templates/views/lib/widgets/heads.js` (755 lines): What stands round a tile on a dashboard: one chart downloaded, a tile copied or sent elsewhere, live tiles, ideas, its three dots, its edges, saved views.
2. `old-studio/templates/views/lib/widgets/reading.js` (869 lines): The window About this data, the rows behind a figure, what the assistant may read and put, all the engine answers to others, and the drawing of the whole board of tiles.
3. `old-studio/templates/views/lib/widgets/noted.js` (88 lines): Gathers, period by period, the figures a chart is really drawn from, so that the line under its head speaks of those and never of a count of its own.
4. `old-studio/templates/views/lib/widgets/several.js` (216 lines): Several tiles of a dashboard chosen at once: moved, lined up, made one size, coloured or removed together, and any tile moved by the arrow keys.
5. `old-studio/templates/views/lib/widgets/markmenu.js` (102 lines): The menu of a right click or a long press on a tile and on one of its marks: show only this, see the rows, leave this out, then the tile's own lines.
6. `old-studio/templates/views/lib/widgets/standing.js` (89 lines): Gathers what a reader changed on a dashboard's tiles while reading, so that Save what shows keeps it, and lets go of it when a view is opened.
7. `old-studio/templates/views/lib/widgets/way.js` (32 lines): Says which saved view, tab and controllers a dashboard shows, takes them in again from a link, and makes the button that copies a link.
8. `old-studio/templates/views/lib/widgets/window.js` (406 lines): Draws a dashboard's tiles of words, pictures, controllers, tables and living blocks, dresses a tile, and writes them as values for a downloaded file.
9. `old-studio/templates/views/lib/widgets/handon.js` (77 lines): Hands a dashboard on: its tiles as things for slides, and the figures each tile shows as sheets of a spreadsheet file.
10. `old-studio/templates/views/lib/widgets/options.js` (834 lines): Every option of a chart as plain values and how each is set, the window that makes a new chart, small drawings of the forms, and a dashboard handed to its downloaded file.

A door is a short list at the top of a file: what it offers to other files, and what it uses from them. Nothing is moved, and nothing a person sees changes. After this, a file of this script can be taken out alone.

## Why you want it

Chart and Dashboard cannot be parted today. With doors, the chart moves as a thing and the dashboard as a process.

## Good looks like

- Every file of the list says at its top what it offers and what it uses.
- No file of the list reaches into another, except through what that one offers.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Ifs and buts

- A piece is also carried by a downloaded file: the file still gets it, and files downloaded earlier still open.
- A check that passed before fails: the step is not accepted.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. Charts and living blocks are not made one family here.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "Nothing green turns red": a step is accepted when every check that was green before it is still green.
The old Studio's known red ones stay red and are listed.
27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 5 of 6 of "The chart engine gets doors".

## Tried

None.
