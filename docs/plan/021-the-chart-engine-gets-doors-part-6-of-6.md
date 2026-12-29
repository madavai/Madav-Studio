# 21. The chart engine gets doors: part 6 of 6

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The chart engine is one script cut into 51 files. A dashboard's tabs, steps, saved views, keeping and Undo are run from inside it.

Each piece says what it uses, and what a dashboard is, is asked through one doorway.

The list for this step:

1. `old-studio/templates/views/lib/widgets/dctl.js` (256 lines): The rules of controllers on a dashboard: what a slider, dial or range drives, where it stands, what it filters, and one controller on several slides.
2. `old-studio/templates/views/lib/widgets/dmove.js` (269 lines): Hands a dashboard's tiles to the engines of motion, recipes and looks as if they were things on a slide, and lays the connectors that join two tiles.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 6 of 6 of "The chart engine gets doors".

## Tried

None.
