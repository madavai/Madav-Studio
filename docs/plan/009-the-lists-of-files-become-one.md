# 9. The lists of files become one

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree, start when stage 1 closes"
- Stage: 2. The knots are opened
- Waits for: 3

## What we agreed

Today several lists name every script and its order: the page's recipe, the lists of parts, and the list of what a downloaded file carries. They are kept in step by hand.

They are made from one list, so a file that is moved or renamed is followed everywhere.

The list for this step:

1. Take `old-studio/templates/editor/parts.txt`, the whole file (about 110 lines): The order in which the 54 parts of the editing screen are joined into one script.
   Becomes nothing: the one list of files takes its place.
2. Take `old-studio/templates/views/lib/widgets/parts.txt`, the whole file (about 99 lines): The order in which the 51 parts of the charts' engine are joined into one script.
   Becomes nothing: the one list of files takes its place.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
3. Take `old-studio/templates/canvas/parts.txt`, the whole file (about 44 lines): The order in which the parts of the slide script are joined into one.
   Becomes nothing: the one list of files takes its place.
4. Take `old-studio/templates/shell/parts.txt`, the whole file (about 42 lines): The order in which the parts of the shell are joined into one script.
   Becomes nothing: the one list of files takes its place.
5. Take `old-studio/templates/present/parts.txt`, the whole file (about 30 lines): The order in which the parts of the show and its files are joined into one script.
   Becomes nothing: the one list of files takes its place.

These lists are no longer kept by hand.

## Why you want it

Every file that moves touches these lists. Kept by hand, one would be forgotten and a move would break without a word.

## Good looks like

- None of these lists is kept by hand any more.
- A file moved in one place is moved in every list.
- The built page is the same as before.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- The built page differs from before by even one byte: the step is not done.
- A list has an entry the others lack: it is kept and its reason is written beside it.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. No script is changed.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 2 of the plan: The knots are opened.

## Tried

None.
