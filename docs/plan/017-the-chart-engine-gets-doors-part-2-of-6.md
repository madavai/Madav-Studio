# 17. The chart engine gets doors: part 2 of 6

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The chart engine is one script cut into 51 files. A dashboard's tabs, steps, saved views, keeping and Undo are run from inside it.

Each piece says what it uses, and what a dashboard is, is asked through one doorway.

The list for this step:

1. `old-studio/templates/views/lib/widgets/figures.js` (117 lines): The rules of right figures: an empty cell is no nought, how an average, a count or a smallest is worked out, which figure a label shows, and running totals, shares and changes on the year….
   This file changed after it was read.
2. `old-studio/templates/views/lib/widgets/goal.js` (125 lines): The one rule of a figure and its goal: how much of it is reached, green, amber or red, the words that say so, and the drawing with a bar, a ring or a line.
3. `old-studio/templates/views/lib/widgets/tablook.js` (64 lines): The look of a chart that is a table: its total row and its colours by value, by the same rule a sheet of cells uses.
4. `old-studio/templates/views/lib/widgets/ledger.js` (150 lines): Remembers a figure already worked out for the same data and the same question, so that it is counted once, and gives lists of lines a name and a print.
5. `old-studio/templates/views/lib/widgets/columns.js` (113 lines): Adds up a great many lines quickly by reading each column once as plain numbers, giving exactly the same sums as counting line by line.
6. `old-studio/templates/views/lib/widgets/headdraw.js` (202 lines): Draws the head of every chart: its form button, Measure, By, filter, the three dots and their menu, the same in the app and in a downloaded page.
7. `old-studio/templates/views/lib/widgets/plot.js` (225 lines): What every drawn chart asks: colours of a rise and a fall, room for the figures, scales with noughts, which form cannot show figures below zero, names along an axis.
8. `old-studio/templates/views/lib/widgets/order.js` (43 lines): The one rule of the order in which a chart's members stand: by figure, by name, as in the data, by another figure or by hand.
9. `old-studio/templates/views/lib/widgets/partcol.js` (29 lines): Gives one part of a chart, or a rise, a fall or the whole, a colour of its own, laid on once the chart is drawn.
10. `old-studio/templates/views/lib/widgets/beside.js` (49 lines): Shows two or three measures, or two years, beside each other in one chart, and lets a press on the legend put a colour away.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 2 of 6 of "The chart engine gets doors".

## Tried

None.
