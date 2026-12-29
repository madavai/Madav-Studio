# 23. The shell gets doors: part 2 of 3

- State: Done
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The shell is one script cut into 21 files. In it a dashboard and a data source lie in one list and one record, and all keeping passes through the file of a person's slides.

The list for this step:

1. `old-studio/templates/shell/drive.js` (355 lines): Signs in to a person's cloud drive, lets them choose a file there, and, as a second subject, saves all their work into that drive by itself and brings it back on another device.
2. `old-studio/templates/shell/themes.js` (1,013 lines): Design themes: the list, made, copied, chosen, deleted; what slides, the front page's band and the app wear of it; its files; sharing it.
   This file changed after it was read.
3. `old-studio/templates/shell/slides.js` (1,044 lines): The person's own slides: their list, kept in the browser's database and joined between open tabs; the theme each wears; small drawings.
4. `old-studio/templates/shell/decks.js` (1,019 lines): Presentations: their list, slides, sections, look, own cover and closing with their files, and everything done with slides (delete, copy, move, order, hide), each with Undo.
5. `old-studio/templates/shell/archive.js` (388 lines): Archive and Recently deleted for every document.
6. `old-studio/templates/shell/speak.js` (216 lines): How the app speaks French and Spanish: it watches every page and puts the listed words in place, leaves names a person gave alone, and brings English back.
7. `old-studio/templates/shell/templates.js` (1,160 lines): The New screen where a dashboard, presentation or data source is started; presentation files brought in; templates and layouts of slides.
8. `old-studio/templates/shell/mine.js` (194 lines): Carries a person's own work to the shared store and takes it back on another device: plans, boards, typed figures, and dashboards with their figures.
9. `old-studio/templates/shell/example.js` (87 lines): Gives every browser the made-up example company once, brings unchanged pieces up to date with a new version, and never gives back a piece the person deleted.
10. `old-studio/templates/shell/shared.js` (475 lines): What the shell does last: hide and order tiles, home actions, who reads, the trail of changes, the shared store, the assistant's hands, the start of the app.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 2 of 3 of "The shell gets doors".

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 83, steps 22 to 24 together.

The doors were written by the program. With its door taken off, each of the 20 files of the shell is `main`'s file, byte for byte; every row of both lists has its door.
The Studio was built anew from the branch and from `main` and all its files compared: the same, byte for byte. So no block of the walk and no pressed point was run (decision 71).
The program says 20 of 20 files of the shell have a door, all true. Written anew on a copy, not one changed.
All 21 "set by" reasons were read against the code. One was half true (`farT`: who raises the count when something comes back) and was mended.
An older check, `test_sendto`, was red because three doors name `shell/mine.js`, and it looks for the name of a deleted view, `views/mine.js`. Decided by the reviewer: the check is behind. It now reads scripts without their door.
With the view put back, or its name put into code, into an ordinary note or into a page, it was red each time.
GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; two known ones were red beside others and right alone. Not tried: the walk and the pressed points.
