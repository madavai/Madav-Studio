# 26. The canvas gets doors: part 2 of 2

- State: Done
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 10

## What we agreed

The canvas of a slide is one script cut into 18 files. The formula rules and the sheet's rules stand inside it and take their limits from it, so the ground leans on a layout.

The list for this step:

1. `old-studio/templates/canvas/files.js` (980 lines): Turns old-form tiles, and slides of an uploaded presentation file, into things of a slide; lays things out again.
2. `old-studio/templates/canvas/headfit.js` (55 lines): Works out how large a slide’s title and subtitle are written so they are never cut: a second line, or smaller letters.
3. `old-studio/templates/canvas/renderer.js` (1,184 lines): Draws every thing of a slide: words, pictures, shapes, tables, linked charts; also small copies.
4. `old-studio/templates/canvas/moving.js` (825 lines): Moves things on a slide or dashboard while shown: by time, pointer, scroll or a slider; also draws sliders and living blocks.
5. `old-studio/templates/canvas/appears.js` (96 lines): Says when a thing comes on a slide: with the slide, on the next press or after the one before, and a text point by point.
6. `old-studio/templates/canvas/guides.js` (1,168 lines): Shows a slide or dashboard step by step; also lines things up and keeps joined lines joined.
7. `old-studio/templates/canvas/grow.js` (71 lines): Says where the next shape stands when a diagram is grown from a shape: which sides are free and the nearest free place its connector can reach.
8. `old-studio/templates/canvas/window.js` (61 lines): Any shape as a window: which part of a picture or chart is seen, and how it is moved and enlarged behind it.
9. `old-studio/templates/canvas/forms.js` (731 lines): The rules of a shape’s outline: its yellow handles, moving its words, merging shapes, editing points, smoothing a drawn line, and reading a drawing file into a shape or an icon.
10. `old-studio/templates/canvas/ownforms.js` (790 lines): The app’s own shapes made by rule with dials (blobs, badges, frames, diagrams, patterns), callout tails that stay joined, shapes that fit their words, and the hand-drawn look.

A door is a short list at the top of a file: what it offers to other files, and what it uses from them. Nothing is moved, and nothing a person sees changes. After this, a file of this script can be taken out alone.

## Why you want it

The ground cannot lean on a layout. The formulas and the sheet's rules must stand by themselves before they can go down.

## Good looks like

- Every file of the list says at its top what it offers and what it uses.
- No file of the list reaches into another, except through what that one offers.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Ifs and buts

- A kept formula result is marked by the text of its rules: parting the rules must not make every kept source work itself out anew.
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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened. This is part 2 of 2 of "The canvas gets doors".

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 84, steps 25 and 26 together.

The doors were written by the program. With its door taken off, each of the 20 files of the canvas is `main`'s file, byte for byte, `formula.js` and `cells.js` among them; they are the 10 and 10 rows of the two lists.
The Studio was built anew from the branch and from `main` and compared file by file, 117 files: the same, and the mark of the rules is the same in both. So no block of the walk and no pressed point was run (decision 71).
All 20 doors were read against the script by a reader of the reviewer's own: none differs. With one name taken out of a door, the check says so.
An older check changed by one line, decided by the reviewer: the test "a door is no rule" takes a file's own door off before its trial door. It still turns red when a door changes the mark.
`cells.js` uses `apartBy3`, which nobody declares: its line stands as it was and the check says "known" (step 293).
One gap, in words: the page "A door" left out three files that use what others hang on `PORTAL`. The coordinator added them with these papers.
GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; three known ones were red beside others and right alone. Not tried: the walk and the pressed points.
