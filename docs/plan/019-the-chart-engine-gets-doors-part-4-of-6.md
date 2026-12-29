# 19. The chart engine gets doors: part 4 of 6

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The chart engine is one script cut into 51 files. A dashboard's tabs, steps, saved views, keeping and Undo are run from inside it.

Each piece says what it uses, and what a dashboard is, is asked through one doorway.

The list for this step:

1. `old-studio/templates/views/lib/widgets/ways.js` (46 lines): Lets a chart show a value as an average, a count, how many different ones, the smallest or the largest instead of a sum.
2. `old-studio/templates/views/lib/widgets/apiece.js` (52 lines): A figure that compares two periods is counted with each of those periods ranked by itself.
   This file changed after it was read.
3. `old-studio/templates/views/lib/widgets/forms.js` (669 lines): Draws most forms of chart: a big figure, gauge, bars, pie, tree map, heat map, map, scatter, table, radar, funnel and more.
   This file changed after it was read.
4. `old-studio/templates/views/lib/widgets/pivots.js` (198 lines): Hands the pivot table its lines and figures from the page, asks for its drawing, and says what its panel cards need to know of the data.
   This file changed after it was read.
5. `old-studio/templates/views/lib/widgets/more.js` (195 lines): Four more forms: a row of figures, every line as a table, a list of members with columns, and started and stopped month by month.
   This file changed after it was read.
6. `old-studio/templates/views/lib/widgets/cforms.js` (118 lines): Connects four later forms of chart (stock, pie of pie, filled map, bubble map) to the engine: what each keeps, its options, whether the data fits, and what is handed to its drawing.
7. `old-studio/templates/views/lib/widgets/kpi.js` (1,656 lines): Draws one chart from its description, and runs the dashboard round it: tabs, steps, looks, connectors, saved views, keeping, Undo.
   This file changed after it was read.
8. `old-studio/templates/views/lib/widgets/twotabs.js` (74 lines): Joins the work of two browser tabs on the same dashboard, so that neither writes over the other, and says when a change gave way.
9. `old-studio/templates/views/lib/widgets/goals.js` (73 lines): Asks the page's lines for a figure's goal and what it is compared with, hands them to the drawing, and makes the five cards of options of a figure.
   This file changed after it was read.
10. `old-studio/templates/views/lib/widgets/hand.js` (1,221 lines): The hands on a dashboard being edited: choosing, drawing, moving and sizing a tile, adding one, and the long list of all the editing screen may ask or change.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 4 of 6 of "The chart engine gets doors".

## Tried

None.
