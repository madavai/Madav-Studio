# 22. The shell gets doors: part 1 of 3

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The shell is one script cut into 21 files. In it a dashboard and a data source lie in one list and one record, and all keeping passes through the file of a person's slides.

The list for this step:

1. `old-studio/templates/shell/head.js` (735 lines): Opens the shell: which addresses exist and the names an owner gave pages and tiles.
2. `old-studio/templates/shell/bar.js` (486 lines): The top bar and, on a phone, its menu and tab bar: which buttons show, where they stand, and the pencil that opens editing.
3. `old-studio/templates/shell/rail.js` (77 lines): The button Add at the foot of a dashboard or slide that is being read: it opens the row of tools, and a tool picked opens editing with that tool in hand.
4. `old-studio/templates/shell/basket.js` (82 lines): The floating basket of charts collected while reading, and what can be made from it: a new dashboard, a new presentation, or added to what shows.
5. `old-studio/templates/shell/views.js` (718 lines): Shows a page for an address, with back and forward, full screen and light or dark; draws short lists as buttons; keeps worked-out answers between visits; and writes downloaded files.
6. `old-studio/templates/shell/settings.js` (570 lines): Settings: text size and weight, font, brand colour, language, backup, web address and the rest, and how they are laid on every page.
7. `old-studio/templates/shell/admin.js` (81 lines): The window Admin Control in Settings: a switch for each capability on dashboards, on slides and in the data place.
8. `old-studio/templates/shell/documents.js` (2,895 lines): Nearly all is the data sources: brought in, read, copied, saved, refreshed, joined.
   This file changed after it was read.
9. `old-studio/templates/shell/versions.js` (64 lines): Earlier versions of a data source: the list of them, one looked at, compared, brought back, its Undo, and finishing a bring-back that was cut off.
10. `old-studio/templates/shell/watched.js` (257 lines): A data source that follows a folder: looks in it, reads the newer file, tells the person, uses it or sets it aside, with Undo and a menu.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 1 of 3 of "The shell gets doors".

## Tried

None.
