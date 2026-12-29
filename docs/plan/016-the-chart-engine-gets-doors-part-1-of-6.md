# 16. The chart engine gets doors: part 1 of 6

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The chart engine is one script cut into 51 files. A dashboard's tabs, steps, saved views, keeping and Undo are run from inside it.

Each piece says what it uses, and what a dashboard is, is asked through one doorway.

The list for this step:

1. `old-studio/templates/views/lib/widgets/tabs.js` (86 lines): The rules of a dashboard's tabs: their names, order, adding, renaming and removing, and which one shows.
2. `old-studio/templates/views/lib/widgets/inserts.js` (107 lines): Says what the bar for adding things holds on a slide, a theme page and a dashboard, which chart a column makes by itself, and the list of charts picked while a dashboard is made.
3. `old-studio/templates/views/lib/widgets/cards.js` (191 lines): The one table of which cards the right panel shows for every kind of thing on every surface, plus Copy the look and the list of everything on a page with its eyes.
4. `old-studio/templates/views/lib/widgets/places.js` (207 lines): The rules of where tiles stand on a dashboard: a tile moved, the others making room or closing up, the first free place, and putting everything back as it stood.
5. `old-studio/templates/views/lib/widgets/chead.js` (136 lines): Decides what stands in a chart's head and in its three dots, on a dashboard, on a slide and in a downloaded file, and in which order.
6. `old-studio/templates/views/lib/widgets/dsteps.js` (104 lines): Keeps a dashboard's steps: the strip, which tile shows in which step, and what each tile does while a step is chosen.
7. `old-studio/templates/views/lib/widgets/tables.js` (134 lines): Rules of a table standing on a dashboard: a drawn place made into rows and columns, a table opened for typing and kept again, a chart linked to a table, and its room inside a tile.
8. `old-studio/templates/views/lib/widgets/dlook.js` (120 lines): Works out what a dashboard wears of a design theme: its colours, its two fonts, its tiles' corners and its tables' colours.
9. `old-studio/templates/views/lib/widgets/sviews.js` (113 lines): The rules of saved views: their names, how many are kept, what a filter in a view is, and what a slide's or a dashboard's view holds.
10. `old-studio/templates/views/lib/widgets/svpanel.js` (51 lines): The small panel Saved views under its button: the list, show, rename, star, remove, and Save what shows with its question.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 1 of 6 of "The chart engine gets doors".

## Tried

None.
