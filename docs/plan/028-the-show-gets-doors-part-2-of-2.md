# 28. The show gets doors: part 2 of 2

- State: Done
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The show is one script cut into 14 files that hold presenting, printing and downloading together.

The list for this step:

1. `old-studio/templates/present/shapes.js` (527 lines): The look of a slide's title, number and content boxes, then much of the show itself: tiles one by one, playing by itself, captions, transitions, options and keys.
2. `old-studio/templates/present/words.js` (53 lines): The show's own sentences in French and Spanish.
3. `old-studio/templates/present/paper.js` (312 lines): Puts slides and dashboards on paper and into pictures: the pages to print or save as PDF, handouts with notes or lines, a picture of a slide or of one tile.
4. `old-studio/templates/present/export.js` (837 lines): Writes a presentation file: each slide as shapes and words that can be changed, its transitions, steps, notes, sections and the map.

A door is a short list at the top of a file: what it offers to other files, and what it uses from them. Nothing is moved, and nothing a person sees changes. After this, a file of this script can be taken out alone.

## Why you want it

Presenting and handing on are two tools in the blueprint. They can only be moved apart once they are parted.

## Good looks like

- Every file of the list says at its top what it offers and what it uses.
- No file of the list reaches into another, except through what that one offers.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Ifs and buts

- Something asks the show before its last piece has run: it gets its answer.
- A check that passed before fails: the step is not accepted.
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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 2 of 2 of "The show gets doors".

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 82, steps 27 and 28 together.

The doors were written by the program. With its door taken off, each of the 14 files of the show is `main`'s file, byte for byte; they are exactly the rows of the two lists (10 and 4).
`main` and the branch were built fresh side by side and compared file by file: the same. So no block of the walk and no pressed point was run (decision 71).
Every "offers" and "uses" line was held against the code by a second reader (the TypeScript parser over the joined script): 607 uses, no difference. "Set by": 60 lines for 41 names, none missing, none too many.
All 60 reasons were read against the lines that set the names; none is untrue. The main finding holds: the show starts in `show.js` and ends in `shapes.js`.
One gap, in words: the page "A door" left out who writes `stage`, `byStep`, the rows of the flow and `S`. The coordinator added them with these papers.
GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; three known ones were red beside others and right alone. Not tried: nothing was pressed by hand.
