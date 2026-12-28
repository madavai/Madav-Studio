# 185. The unit checks in TypeScript: part 18 of 22

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

The 212 unit checks are written in another language. They prove every step of the move, so they stay as they are until the end.

The list for this step:

1. `old-studio/tests/test_shrink.py` (107 lines): The page's code shrunk, never scrambled.
2. `old-studio/tests/test_site.py` (96 lines): The app's own web address, set in Settings > Web address, and the foot's words and links.
3. `old-studio/tests/test_sketch.py` (50 lines): Sketch to slide.
4. `old-studio/tests/test_slice.py` (111 lines): The playing slice of a downloaded dashboard file.
5. `old-studio/tests/test_sourceout.py` (48 lines): What of a data source leaves the app.
6. `old-studio/tests/test_sources.py` (80 lines): The sources, a place to act on data; a folder linked to any dashboard.
7. `old-studio/tests/test_split.py` (159 lines): The page at the web address with its scripts as files of their own.
8. `old-studio/tests/test_spotlight.py` (45 lines): Spotlight while presenting.
9. `old-studio/tests/test_srctabs.py` (168 lines): One data source with several tabs, from a file of several sheets.
10. `old-studio/tests/test_stack.py` (23 lines): The parts of a stacked chart.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 18 of 22 of "The unit checks in TypeScript".

## Tried

None.
