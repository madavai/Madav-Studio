# 196. The checks that press the app in TypeScript: part 7 of 26

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

237 small programs each try one part of the app, and one walks through the app in a browser.

The list for this step:

1. `old-studio/tools/check-fullscale.mjs` (30 lines): The scale of a page in full screen against a stand-in browser.
2. `old-studio/tools/check-glass.mjs` (46 lines): A lens you drag.
3. `old-studio/tools/check-goal.mjs` (63 lines): A figure and its goal.
4. `old-studio/tools/check-grid.mjs` (173 lines): One grid, its rules.
5. `old-studio/tools/check-grow.mjs` (43 lines): A diagram grown from a shape.
6. `old-studio/tools/check-halves.mjs` (88 lines): The formulas of a made-up workbook whose figure in the app is not the figure the file kept.
7. `old-studio/tools/check-handle.mjs` (36 lines): A handle on the chart, the chart as the slider, a pour between marks.
8. `old-studio/tools/check-handon.mjs` (45 lines): A dashboard handed on, its pure rules.
9. `old-studio/tools/check-headdraw.mjs` (77 lines): One tile head and one eye list for the app and a downloaded file.
10. `old-studio/tools/check-headfigs.mjs` (128 lines): A line of figures is never taken for the names of the columns in silence.

Each is written again in TypeScript and proves the same thing. The old one is taken away only when the new one passes, and fails in the same cases. These files are known by their name and first line: they were not read whole. Whoever builds this step reads each one first, and
names the part it checks.

## Why you want it

One language holds for the checks too.

## Good looks like

- Every check of the list runs in TypeScript.
- Each one fails when the thing it guards is broken: shown once for each.
- The old files of the list are gone from the old folder.
- No check was made weaker: a session that did not build compares the old and the new.

## Ifs and buts

- A converted check passes where the old one failed: the conversion is wrong.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put). 26 December 2026: "everything has to be TypeScript".

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 7 of 26 of "The checks that press the app in TypeScript".

## Tried

None.
