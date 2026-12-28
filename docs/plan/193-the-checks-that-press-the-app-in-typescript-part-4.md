# 193. The checks that press the app in TypeScript: part 4 of 26

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

237 small programs each try one part of the app, and one walks through the app in a browser.

The list for this step:

1. `old-studio/tools/check-dctl.mjs` (134 lines): Controllers on a dashboard and the what-if cockpit.
2. `old-studio/tools/check-deckfile.mjs` (1,100 lines): A presentation file as a presentation program wants it.
3. `old-studio/tools/check-deckfind.mjs` (26 lines): Find and replace through a presentation.
4. `old-studio/tools/check-decksecs.mjs` (111 lines): A presentation's own sections against a stand-in browser.
5. `old-studio/tools/check-direct.mjs` (217 lines): What is kept is there as soon as its page is, however late the rest comes.
6. `old-studio/tools/check-dive.mjs` (32 lines): A dashboard you dive into.
7. `old-studio/tools/check-dlook.mjs` (119 lines): A dashboard's look from the design theme it wears.
8. `old-studio/tools/check-dmove.mjs` (141 lines): A dashboard's tiles asked as things.
9. `old-studio/tools/check-docicon.mjs` (28 lines): A document's icon as values.
10. `old-studio/tools/check-drawing.mjs` (59 lines): A cover's or a closing slide's kept drawing.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 4 of 26 of "The checks that press the app in TypeScript".

## Tried

None.
