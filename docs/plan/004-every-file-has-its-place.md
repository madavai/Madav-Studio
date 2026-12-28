# 4. Every file has its place

- State: Approved
- When: Now
- Agreed: 28 December 2026, "I agree with the blueprint. Start building."
- Approved: 28 December 2026, "Approve all ten"
- Stage: 1. Before the move
- Waits for: 2

## What we agreed

One list says for every file what it does, which part it belongs to, which stretches of it belong to other parts, and whether it has moved and with which step.

The list is `docs/reference/where-every-file-goes.md`, one row a file, in the order of the paths. It is made in this step, from `docs/materials/reading/`. Afterwards every step that moves something marks its own rows there, and no others.

It was prepared by reading all 366 files whole. On the day the Studio is brought over it is brought up to date with what changed since.

## Why you want it

A file is moved by a list, never by a guess. The list is also what shows the move's progress.

## Good looks like

- `docs/reference/where-every-file-goes.md` is there, every file of the copy has its row, and `docs/reference/README.md` names the page.
- A file changed since the reading is read again.
- The eight files whose place was not certain are decided.

## Ifs and buts

- A file was changed since the reading: it is read again whole.
- A file is new since the reading: it is read and given its place.
- The place of a file is not certain: it is asked, the recommended answer first, and not moved until answered.

## Not included

The list moves nothing.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put). 27 December 2026: "I want you to go into every folder, every file, every functionality, and every code that has been developed".

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 1 of the plan: Before the move.

## Tried

28 December 2026, by a reviewer who did not build it. Pull request 27, looked at three times: the first two looks found gaps in rows outside the app, which were mended.

The 2,183 paths of the copy were compared with the 2,183 rows of the page, line by line: the same paths in the same order, none missing, twice or extra. `docs/reference/README.md` names the page.
Every stretch of the reading was shifted through the changes since the reading by a script, and compared with the rows of all 38 changed files of the app. 14 were opened: each stretch begins and ends at the file's own headings.
The 43 changed files outside the app were read by their first words; the 11 checks and tools among them were opened, and their rows are true.
All 44 new files have a row; six were opened, and their rows and places are right.
The eight uncertain files, the new `madav/` and the old project's papers say what decision 47 says. The last seven say decision 50. No row says "asked".
All 328 files of the reading carry the part of the page that read them, and every part named is in the table "The parts, by tier". Over forty rows outside the app were read by eye.
The readers of the test files: by a script over all 137 rows, every reader named holds the file's path, or its name with its folder as a path; more than twenty were opened, among them the seven that were wrong twice.
The list moves nothing: only four pages in `docs/reference/` changed. The project's checks all passed.
Not tried: the rows not opened one by one, the Help's words, and whether two possible older faults in `ingest.js` hold.
