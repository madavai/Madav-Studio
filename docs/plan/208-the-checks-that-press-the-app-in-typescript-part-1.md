# 208. The checks that press the app in TypeScript: part 19 of 26

- State: Wish
- When: Later
- Stage: 9. The last steps
- Waits for: 167

## What we agreed

237 small programs each try one part of the app, and one walks through the app in a browser.

The list for this step:

1. `old-studio/tools/load/phones.mjs` (32 lines): Scenario 4's browsers.
2. `old-studio/tools/load/run.mjs` (196 lines): The load test's runner.
3. `old-studio/tools/load/standin.mjs` (88 lines): The load test's stand-in host.
4. `old-studio/tools/logo-corpus.mjs` (27 lines): What a logo may try, read by the logo's one rule in the page, in the store and on every wa.
5. `old-studio/tools/make-animdeck.py` (148 lines).
6. `old-studio/tools/make-deck.py` (160 lines): Three presentations the portal has never seen, to bring in.
7. `old-studio/tools/make-deskbook.py` (67 lines): A small price list as a workbook, for the points F334 and F335.
8. `old-studio/tools/make-example.py` (273 lines): The example every browser gets.
9. `old-studio/tools/make-fictional.py` (1,683 lines): The fictional company's eight spreadsheets, written by a script.
10. `old-studio/tools/make-formdeck.py` (35 lines).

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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 19 of 26 of "The checks that press the app in TypeScript".

## Tried

None.
