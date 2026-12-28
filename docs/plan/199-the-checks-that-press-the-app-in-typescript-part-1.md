# 199. The checks that press the app in TypeScript: part 10 of 26

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

237 small programs each try one part of the app, and one walks through the app in a browser.

The list for this step:

1. `old-studio/tools/check-looks.mjs` (116 lines): The looks' rules.
2. `old-studio/tools/check-masters.mjs` (247 lines): Names written differently, matched to one list.
3. `old-studio/tools/check-matter.mjs` (34 lines): Depth, weight and material.
4. `old-studio/tools/check-membernames.mjs` (89 lines): A member's name is what the sheet shows, in every column but one that holds a workbook's f.
5. `old-studio/tools/check-menu.mjs` (85 lines): The one menu.
6. `old-studio/tools/check-merged.mjs` (139 lines): What is written in cells merged over several rows.
7. `old-studio/tools/check-morefns.mjs` (160 lines): The functions still missing.
8. `old-studio/tools/check-motion.mjs` (178 lines): The motion engine's rules.
9. `old-studio/tools/check-names.mjs` (50 lines): A rule of the app is given once.
10. `old-studio/tools/check-namesdoc.js` (60 lines): A data source kept from before, with a workbook's figures as names, says and keeps what it.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 10 of 26 of "The checks that press the app in TypeScript".

## Tried

None.
