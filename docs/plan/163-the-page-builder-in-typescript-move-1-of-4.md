# 163. The page builder in TypeScript: move 1 of 4

- State: Wish
- When: Next
- Stage: 9. The last steps
- Waits for: 37, 42, 56

## What we agreed

The part that puts the page together is written in another language today. It is written again in TypeScript, last.

The second readers of files, which exist only in that language, go with it.

The list for this step:

1. Take `old-studio/engine/__init__.py`, the whole file (about 2 lines): One line that names the folder of the page builder.
   Becomes nothing: TypeScript does not need it.
2. Take `old-studio/engine/__main__.py`, the whole file (about 106 lines): The list of commands a person or a job types (read a file, build, publish copy, report, sign-in list) and the hand-over of each to the script that does it. Lines 32-37 belong to Reading a file (says what
each data file holds and where it came from).
   Written again in TypeScript as `tools/build/main.ts`.
3. Take `old-studio/engine/access.py`, the whole file (about 376 lines): Reads the list of who may sign in (or the company's directory groups), compares it with the sign-in service in front of the web address and, when told to, sets it there and writes the roles… Lines 216-267
belong to What runs at the web address (the talk with the sign-in service). Lines 270-375 belong to Running by itself (the command, dry run or apply).
   Written again in TypeScript as `packages/ground-access/src/access.ts`.
4. Take `old-studio/engine/company.py`, the whole file (about 661 lines): Reads the company's settings (names, colours, words, drives, sign-in, foot, switches), cleans each and hands them to the page. Lines 184-208 belong to How a figure and a date are written (currency signs).
Lines 308-409 belong to Values and their cleaners (blocks, drives). Lines 412-458 belong to Who may see and change (groups). Lines 461-522 belong to Values and their cleaners (foot, switches). Lines 525-538 belong to Keeping and sharing (how long kept). Lines 541-660 belong to
builder (hand-over).
   Written again in TypeScript as `packages/ground-words/src/company.ts`.
5. Take `old-studio/engine/exact.py`, the whole file (about 49 lines): Adds figures exactly, so a total is the same in any order, and rounds to whole units as the page does. Lines 44-48 belong to How a figure and a date are written (whole units).
   Written again in TypeScript as `packages/ground-counting/src/exact.ts`.
6. Take `old-studio/engine/geo.py`, the whole file (about 30 lines): Turns a place on the globe into a point on the flat map.
   Written again in TypeScript as `tools/build/geo.ts`.
7. Take `old-studio/engine/host.py`, the whole file (about 350 lines): Makes a folder with everything one company's own web address needs, and the steps to set it up in plain words. Lines 42-159 belong to What runs at the web address (names at the host, what looks like a
secret). Lines 166-270 belong to What runs at the web address (settings files and the steps).
   Written again in TypeScript as `tools/build/host.ts`.
8. Take `old-studio/engine/inbox.py`, the whole file (about 155 lines): Takes the newest file of each data folder, has it read in place of the old data and builds the app again, with nobody deciding anything.
   Written again in TypeScript as `packages/ground-jobs/src/inbox.ts`.
9. Take `old-studio/engine/pages.py`, the whole file (about 47 lines): Small helpers: write a file the same way on every computer, read or replace a block of data in the page, cut out the part that is published.
   Written again in TypeScript as `tools/build/pages.ts`.
10. Take `old-studio/engine/parts.py`, the whole file (about 62 lines): Joins a large script back together from its parts, in the order of a list.
   Written again in TypeScript as `tools/build/parts.ts`.

Each file is written again in TypeScript and does the same work. Where the page already does the same in TypeScript by then, the two are made one. The new names are proposals: a clearer name is written on this step.

## Why you want it

It is the last part in another language. With it done, the whole project is one language.

## Good looks like

- Every file of the list is written in TypeScript and does the same work.
- The page that is built is the same as before.
- The old files of the list are gone from the old folder.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- The new builder writes a page that differs from the old one: the step is not done.
- A second reader in the old language is still used by a check: the check is kept and pointed at the one reader.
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

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 9 of the plan: The last steps. This is part 1 of 4 of "The page builder in TypeScript".

## Tried

None.
