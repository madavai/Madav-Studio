# 10. The editing screen gets doors: part 1 of 6

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 9

## What we agreed

The editing screen is one script cut into 54 files that share one bundle of hidden names. Opening, saving, Undo and the work of two tabs all run through it.

Each piece is made to say what it uses and what it offers. This is done in the old folder.

The list for this step:

1. `old-studio/templates/editor/head.js` (992 lines): Opens and shuts the editing screen, holds its words and drawings, and does its Undo, saving and joining of two tabs’ work.
2. `old-studio/templates/editor/screen.js` (808 lines): Builds the whole editing screen: top line, strip of slides, room, insert bar and panel, their layout at every width, and what is said at the foot.
3. `old-studio/templates/editor/dash.js` (133 lines): A whole dashboard opened in the editing screen: taken in, given back, drawn anew, and the copy, paste and order of its tiles.
4. `old-studio/templates/editor/hero.js` (230 lines): The home’s band edited on the slide’s screen: its size, background, fonts, logo, its own cards and its small pop-up on a tablet.
5. `old-studio/templates/editor/ground.js` (210 lines): The one card Background for a slide, a theme’s pages and the home’s band: one colour, a gradient or a picture, read, set and given back.
6. `old-studio/templates/editor/insert.js` (711 lines): The insert bar’s tools and galleries, placing a new thing; also merging shapes, editing their points and lines that stay joined.
7. `old-studio/templates/editor/drawing.js` (784 lines): Draws what is edited, again whole or only what changed; the one window that adds a chart; a chart’s card and values; frames, handles, rulers.
8. `old-studio/templates/editor/gestures.js` (736 lines): The hands on the slide: choose, move, size, turn, draw, crop, drop a file; and the list of everything on the page.
9. `old-studio/templates/editor/typing.js` (581 lines): Typing in place: words kept as values with their looks, Undo word by word, lists and levels, a box grown to its words; also pictures, crop and copying a look.
10. `old-studio/templates/editor/tables.js` (779 lines): A table on the page: choosing cells, grips and lines, typing in a cell, its keys, menu, copy, fill, sort and drags.

A door is a short list at the top of a file: what it offers to other files, and what it uses from them. Nothing is moved, and nothing a person sees changes. After this, a file of this script can be taken out alone.

## Why you want it

No file of it can move alone today. With doors, its pieces can be taken out one at a time.

## Good looks like

- Every file of the list says at its top what it offers and what it uses.
- No file of the list reaches into another, except through what that one offers.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Ifs and buts

- A piece cannot be given a door without changing what the screen does: it stays, and the reason is written on the step.
- A check that passed before fails: the step is not accepted.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. No piece is moved to its part yet.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 1 of 6 of "The editing screen gets doors".

## Tried

None.
