# 192. The checks that press the app in TypeScript: part 3 of 26

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

237 small programs each try one part of the app, and one walks through the app in a browser.

The list for this step:

1. `old-studio/tools/check-cells.mjs` (1,798 lines): A handmade sheet's own rules.
2. `old-studio/tools/check-chartforms.mjs` (81 lines).
3. `old-studio/tools/check-chead.mjs` (126 lines): A chart's head and its three dots as values.
4. `old-studio/tools/check-chipf.mjs` (30 lines): A mini-dashboard on a slide.
5. `old-studio/tools/check-chooser.mjs` (81 lines): The chooser as a gallery window with previews and a side panel of options, opened by a sec.
6. `old-studio/tools/check-core.mjs` (262 lines): The core engine's one table.
7. `old-studio/tools/check-cvstore.js` (114 lines): A slide saved on its own in the browser's database, its pictures by key.
8. `old-studio/tools/check-datarules.mjs` (111 lines): Checks on a data source, the rules.
9. `old-studio/tools/check-daycases.mjs` (92 lines): A day is a day in every formula, what is none never is, and an order of columns to look at.
10. `old-studio/tools/check-days.mjs` (42 lines): Days written with a month's name, and cells that hold two numbers, are no figure.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 3 of 26 of "The checks that press the app in TypeScript".

## Tried

None.
