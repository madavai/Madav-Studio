# 181. The unit checks in TypeScript: part 14 of 22

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

The 212 unit checks are written in another language. They prove every step of the move, so they stay as they are until the end.

The list for this step:

1. `old-studio/tests/test_panel_pages.py` (52 lines): What the right panels with nothing chosen held before they took the new form.
2. `old-studio/tests/test_panel_pictures.py` (47 lines): What the right panels of a picture, an icon, a logo, a live object, a title, a page number.
3. `old-studio/tests/test_panel_rows.py` (26 lines).
4. `old-studio/tests/test_panel_steps.py` (28 lines).
5. `old-studio/tests/test_partcol.py` (21 lines): The colour of one part of a chart.
6. `old-studio/tests/test_parts.py` (63 lines): The large scripts in parts.
7. `old-studio/tests/test_parts_names.py` (80 lines): No two parts of the editing screen declare the same function, and no app-only part opens i.
8. `old-studio/tests/test_pasteany.py` (71 lines): Paste anything.
9. `old-studio/tests/test_phrase.py` (59 lines): The phrase box.
10. `old-studio/tests/test_pictures.py` (61 lines).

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 14 of 22 of "The unit checks in TypeScript".

## Tried

None.
