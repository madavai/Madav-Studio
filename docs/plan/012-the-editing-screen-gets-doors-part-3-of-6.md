# 12. The editing screen gets doors: part 3 of 6

- State: Done
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The editing screen is one script cut into 54 files that share one bundle of hidden names. Opening, saving, Undo and the work of two tabs all run through it.

Each piece is made to say what it uses and what it offers. This is done in the old folder.

The list for this step:

1. `old-studio/templates/editor/stepparts.js` (76 lines): A step that points at one part of a chart, a table row or a block’s member, by a click, a list or “the largest”.
2. `old-studio/templates/editor/chartpart.js` (28 lines): A press on a part of a chart (axis, column, legend) opens that part’s card in the panel and lights the part.
3. `old-studio/templates/editor/spotstep.js` (60 lines): A step’s spotlight: its place, size and shape, dragged as a ring on a slide, always round the tiles on a dashboard.
4. `old-studio/templates/editor/camstep.js` (55 lines): A step’s camera: the step that chooses what the step shows, and the frame dragged on the slide.
5. `old-studio/templates/editor/motion.js` (410 lines): The Motion card (what a thing follows) and the step of a controller: its kind, values, what it drives, where it stands.
6. `old-studio/templates/editor/recipes.js` (145 lines): The step “When … then …”: a thing’s recipes, each with its trigger, what happens, how much and how long.
7. `old-studio/templates/editor/looks.js` (169 lines): The step of looks (the same things arranged more than once), its scrub and play, and the look a step shows.
8. `old-studio/templates/editor/blocks.js` (545 lines): Living blocks in the editing screen: their gallery, placing one, its card of options and its design cards.
9. `old-studio/templates/editor/phrase.js` (189 lines): The sentence box over the blocks gallery: suggests known words, shows its reading in chips and places the block or chart it read.
10. `old-studio/templates/editor/shapes.js` (427 lines): The Shapes window with its search, a shape’s dials and looks, a shape filled by a figure, a diagram grown from a shape, and several changed at once.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 3 of 6 of "The editing screen gets doors".

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 81, steps 11 to 15 together.

The doors were written by the program. With its door cut off, each of the 44 files is `main`'s file, byte for byte, and the 44 are exactly the rows of the five steps' lists (10, 10, 10, 10, 4).
`main` and the branch were built fresh in two folders and compared file by file, 117 files: no difference. So no block of the walk and no pressed point was run (decision 71).
A second reader of the code, TypeScript's own name resolution, was held against all 54 doors of the editing screen: 2,689 uses, no difference. Writing the doors anew over all 54 files changed nothing.
No "set by" line is new. The two names of `head.js` that these files set have true reasons (RCP, GN). One field put on another file's object is named under "A door": `SL.held`.
All 54 files of the editing screen have a door. The tools' tests 234 of 234, the gate, both guards, the bridge's 512 names: pass.
GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; two known ones were red beside others and right alone.
Known for whoever takes files out later: the same kind of field as `SL.held` stands in three files of step 10 (`dash.js`, `hero.js`, `screen.js`), and the made list of `E` names only the first level of a field.
Not tried: the Studio opened by hand. From the worker's start to the merge: 23 minutes.
