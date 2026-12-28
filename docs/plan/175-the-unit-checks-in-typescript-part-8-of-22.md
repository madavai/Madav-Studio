# 175. The unit checks in TypeScript: part 8 of 22

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

The 212 unit checks are written in another language. They prove every step of the move, so they stay as they are until the end.

The list for this step:

1. `old-studio/tests/test_formclasses.py` (67 lines): No two forms of the engine draw with the same class.
2. `old-studio/tests/test_frame.py` (108 lines): The studio frame is deleted from the codebase.
3. `old-studio/tests/test_frd.py` (90 lines): The camera, scenes and things that travel.
4. `old-studio/tests/test_fullscale.py` (30 lines): The scale of a page in full screen.
5. `old-studio/tests/test_gallery.py` (227 lines): The gallery of templates.
6. `old-studio/tests/test_glass.py` (59 lines): A lens you drag.
7. `old-studio/tests/test_goal.py` (24 lines): A figure and its goal.
8. `old-studio/tests/test_grid.py` (55 lines): One grid, its rules.
9. `old-studio/tests/test_grow.py` (40 lines): A diagram grown from a shape.
10. `old-studio/tests/test_handle.py` (45 lines): A handle on the chart, the chart that steers, a pour between marks.

Each is written again in TypeScript and proves the same thing. The old one is taken away only when the new one passes, and fails in the same cases. These files are known by their name and first line: they were not read whole. Whoever builds this step reads each one first, and
names the part it checks.

## Why you want it

One language holds for the checks too. They are converted last so that the proof stays untouched during the move.

## Good looks like

- Every check of the list runs in TypeScript.
- Each one fails when the thing it guards is broken: shown once for each.
- The old files of the list are gone from the old folder.
- No check was made weaker: a session that did not build compares the old and the new.

## Ifs and buts

- A check cannot be said in TypeScript as it stands: it is kept in the old language and named; it is never dropped.
- A converted check passes where the old one failed: the conversion is wrong.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put). 26 December 2026: "everything has to be TypeScript". 27 December 2026, asked when they become TypeScript: "At the last step".

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 8 of 22 of "The unit checks in TypeScript".

## Tried

None.
