# 24. The shell gets doors: part 3 of 3

- State: Done
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The shell is one script cut into 21 files. In it a dashboard and a data source lie in one list and one record, and all keeping passes through the file of a person's slides.

The list for this step:

1. `old-studio/templates/shell/languages.js` (3,607 lines): The one list of the app's sentences in English, French and Spanish, and the fixed frames round a name, a figure or a date.
   This file changed after it was read.

A door is a short list at the top of a file: what it offers to other files, and what it uses from them. Nothing is moved, and nothing a person sees changes. After this, a file of this script can be taken out alone.

## Why you want it

Two processes share one record, and all keeping passes through one process's file. Neither can move before they are parted.

## Good looks like

- Every file of the list says at its top what it offers and what it uses.
- No file of the list reaches into another, except through what that one offers.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Ifs and buts

- Work kept in the old one record: it is read as before; nothing a person kept is lost.
- Two tabs open during the change: neither takes the other's work.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 3 of 3 of "The shell gets doors".

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 83, steps 22 to 24 together.

`languages.js` gets no door, and the finding is true: it is a script of its own, one function that declares nothing outside itself,
takes only `PORTAL`, `RegExp` and `Boolean` from outside, and hands its lists over by one call, `PORTAL.shell.lang.give`. The page "A door" says so.
"A door" also says what the shell's doors do not show: who fills a list, and what is asked through `PORTAL.shell`.
The built Studio is `main`'s, byte for byte, so no block of the walk and no pressed point was run (decision 71).
GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; two known ones were red beside others and right alone. Not tried: the walk and the pressed points.
