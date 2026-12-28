# 170. The unit checks in TypeScript: part 3 of 22

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

The 212 unit checks are written in another language. They prove every step of the move, so they stay as they are until the end.

The list for this step:

1. `old-studio/tests/test_callouts.py` (63 lines): Callouts on data points.
2. `old-studio/tests/test_canvas.py` (492 lines): The canvas.
3. `old-studio/tests/test_cards.py` (92 lines): One panel and one formatting model on a dashboard.
4. `old-studio/tests/test_cellrules.py` (21 lines): The reader's memory of a cell's rules.
5. `old-studio/tests/test_cells.py` (293 lines): The sheet engine's rules, first part.
6. `old-studio/tests/test_chartforms.py` (59 lines).
7. `old-studio/tests/test_charts_acts.py` (24 lines): Every choice a chart's panel offers changes that chart.
8. `old-studio/tests/test_charts_before.py` (25 lines).
9. `old-studio/tests/test_charts_file.py` (24 lines): The downloaded page says what the app says.
10. `old-studio/tests/test_chead.py` (57 lines): A chart's head and its three dots as values.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 3 of 22 of "The unit checks in TypeScript".

## Tried

None.
