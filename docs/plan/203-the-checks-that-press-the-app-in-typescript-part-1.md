# 203. The checks that press the app in TypeScript: part 14 of 26

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

237 small programs each try one part of the app, and one walks through the app in a browser.

The list for this step:

1. `old-studio/tools/check-says.mjs` (95 lines): What a chart says, in the language chosen.
2. `old-studio/tools/check-scrolly.mjs` (50 lines): Told by scrolling, a scrolling story.
3. `old-studio/tools/check-sendto.mjs` (57 lines): Send to any dashboard; no special My dashboard.
4. `old-studio/tools/check-served.js` (45,388 lines): Walk through a built or published copy of the portal in a real browser and fail if anythin.
5. `old-studio/tools/check-sheetface.mjs` (253 lines): A data source as the one sheet its page shows.
6. `old-studio/tools/check-sheetorder.mjs` (64 lines): A sheet put in order by several columns, by an order of one's own and by a colour, and how.
7. `old-studio/tools/check-sketch.mjs` (68 lines): Sketch to slide.
8. `old-studio/tools/check-slidekeys.mjs` (18 lines): The keys of the editing screen of a slide, one table.
9. `old-studio/tools/check-sourceout.mjs` (82 lines): What of a data source leaves the app.
10. `old-studio/tools/check-sources.mjs` (832 lines): The sources, a place to act on data; a folder linked to any dashboard.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 14 of 26 of "The checks that press the app in TypeScript".

## Tried

None.
