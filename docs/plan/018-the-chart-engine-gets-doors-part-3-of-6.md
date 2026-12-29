# 18. The chart engine gets doors: part 3 of 6

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The chart engine is one script cut into 51 files. A dashboard's tabs, steps, saved views, keeping and Undo are run from inside it.

Each piece says what it uses, and what a dashboard is, is asked through one doorway.

The list for this step:

1. `old-studio/templates/views/lib/widgets/axes.js` (169 lines): Works out the two scales of a chart that has two, the trend line, and the marks of a figure cut at a scale's end; and draws the Combined chart.
2. `old-studio/templates/views/lib/widgets/coldraw.js` (236 lines): Draws columns, a line and an area, split or not, with a second line, a target, a trend and a what-if, for the app and a downloaded page alike.
3. `old-studio/templates/views/lib/widgets/optrows.js` (126 lines): Turns the options of a chart into rows of the right panel, once for every place that shows them.
4. `old-studio/templates/views/lib/widgets/small.js` (66 lines): Draws very small charts (bars, columns, one bar in parts) for a home tile, and lays a design theme on whatever holds charts.
5. `old-studio/templates/views/lib/widgets/stock.js` (99 lines): The stock chart: finds the highest, lowest, opening and closing columns by their names, works out a mark a day and draws them.
6. `old-studio/templates/views/lib/widgets/pie2.js` (86 lines): A pie whose small slices stand in a second pie or a bar beside it: which slices go there, and the drawing.
7. `old-studio/templates/views/lib/widgets/fillmap.js` (151 lines): Finds countries by their names in three languages, fills them by their figure in five steps, and sets down the bubbles of the bubble map so that none covers another.
8. `old-studio/templates/views/lib/widgets/model.js` (874 lines): Two things in one: shared parts for any chart far from its page (countries, chart as a file's panel, picking a source, stickers), then the start of the chart engine with its forms, measures….
9. `old-studio/templates/views/lib/widgets/lines.js` (576 lines): Cleans a chart's description, says why one cannot be drawn, finds the lines it counts under every filter and adds them up; also titles, colours and a press on a mark.
   This file changed after it was read.
10. `old-studio/templates/views/lib/widgets/times.js` (68 lines): Lets a chart run by day, week, month, quarter or year, and shows years beside each other.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 3 of 6 of "The chart engine gets doors".

## Tried

None.
