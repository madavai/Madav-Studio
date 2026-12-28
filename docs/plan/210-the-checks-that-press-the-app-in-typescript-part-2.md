# 210. The checks that press the app in TypeScript: part 21 of 26

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

237 small programs each try one part of the app, and one walks through the app in a browser.

The list for this step:

1. `old-studio/tools/make-tabsbook.py` (45 lines): A small workbook of four sheets, for the point D12.
2. `old-studio/tools/make-walkdash.js` (57 lines): The walk's own small dashboard and presentation, made as a person makes them.
3. `old-studio/tools/make-workbook.py` (62 lines): A small spreadsheet workbook with several sheets, for the browser check.
4. `old-studio/tools/notices-check.js` (186 lines): The line under a chart says what a person works out from the chart's own rows.
5. `old-studio/tools/panel-before.js` (216 lines): What a right panel held before it took the new form, and that it still holds and does all.
6. `old-studio/tools/panelpages.js` (104 lines).
7. `old-studio/tools/panelstates.js` (276 lines): The things whose right panel is held to what it was, and how each is opened and chosen as.
8. `old-studio/tools/percent-before.mjs` (91 lines).
9. `old-studio/tools/perf/a11y.js` (31 lines): Accessibility basics at run time.
10. `old-studio/tools/perf/bigsave.js` (70 lines): Save and Copy of a large data source, held by counts.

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 21 of 26 of "The checks that press the app in TypeScript".

## Tried

None.
