# 47. Reading a file: move 1 of 3

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 45

## What we agreed

One small move for "Reading a file" (`packages/ground-reading`): 5 pieces cut out of other files. A spreadsheet, an export, a presentation file: read into values. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/canvas/forms.js`, lines 555-727 (about 173 lines): a drawing file read into outlines as values.
   Put into `packages/ground-reading/src/forms-drawing-file-read.ts`.
2. Take `old-studio/templates/canvas/tabletools.js`, lines 225-309 (about 85 lines): pasted cells. Step 38 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-reading/src/tabletools-pasted-cells.ts`.
3. Take `old-studio/templates/deckin.js`, lines 16-133 (about 118 lines): text and web page read into plain slides, and which kind a file is.
   Put into `packages/ground-reading/src/deckin-text-web-page.ts`.
4. Take `old-studio/templates/formula.js`: what is left of it for this part, a file's formula taken in and why one keeps the file's figure. Step 45 left it there and made no file of its own for it (lines 1889-2050, 2167-2179 of that file as it was read).
   Put into `packages/ground-reading/src/formula-file-taken.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.
5. Take `old-studio/templates/formula.js`: what is left of it for this part, the language a workbook writes months in. Step 45 left it there (lines 2051-2159 of that file as it was read).
   Put into `packages/ground-reading/src/formula-language-workbook-writes.ts`.
   This file changed after it was read: find the stretch by what it does, not by the line numbers.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Reading a file" has one home, can be understood alone, and can be changed without touching the rest.

## Good looks like

- Every row of the list stands at its new place.
- Each new file is TypeScript, with its types.
- The old folder no longer holds what moved.
- None of the new files uses anything of a higher tier.
- The part is used only through its front door.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- A stretch cannot be cut out without changing what the app does: it stays where it is, and the reason is written on this step.
- Something it needs has not moved yet: that stays in the old folder and is reached through the bridge.
- A check that passed before fails after the move: the step is not accepted. The check is never changed by whoever builds.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. Making one what is written twice (stage 8). Any new ability. Any change to what a person sees.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One small move: the rows of the list are taken from the copy and put at their new place as they are, not written again.

### Options and advice

None.

### Rows that stay (31 December 2026: none for the work on checks; the reason read by the reviewer; rows 1, 3, 4 and 5 moved whole)

- Row 2 (`canvas/tabletools.js`), in part: the table of 18 names of colours, handed in, because no part may hold a colour. With step 77, which takes the rest of that file.
  Step 77's home, `packages/object-table/src/`, is under the same guard: step 77 decides where the table stands.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-reading.md`. This is move 1 of 3 for this part.

## Tried

- 31 December 2026, the reviewer of pull request 145 (`session_01R7sWUN7YgzUsYDZoWintZF`), who did not build it: **step 47 signed for rows 1 to 5**, on `8b4350a`, which holds steps 46 and 42; merged as `f0bfa3e`. The step is Done.
  "Every statement of the five pieces is `main`'s own but for what is handed in, by a program of the reviewer's.
  In a browser beside `main`, into the shadow roots: a workbook with formulas opened, typed into, kept and read again; one with several tabs; French, Spanish and Italian ones; a presentation file, a text and a web page read in, and five files refused; drawings read;
  cells of a spreadsheet pasted on a slide's and on a dashboard's open editing screen; a dashboard, a downloaded dashboard and a downloaded presentation: no element differs, no error.
  A workbook with TODAY, NOW and RAND kept by each build opened in the other the same, nothing said, though the mark of the rules changed (`7fee3ef427` to `934a05126d`)."
  14 pressed points and 7 groups of walk blocks, all right. The join with steps 46 and 42 made anew by the reviewer: all code, `names.json` and the built page byte for byte the worker's; `npm test` 546 of 546, tools 333 of 333.
  The coordinator's four conditions hold: no downloaded file carries a reader it did not (both files taken apart); the drawing reader's script stands before the canvas, held by `the-app-alone.test.ts`;
  the links' helpers stay in `formula.js` for step 54; `values-alone.test.ts` holds that the part names no page.
  Older checks: 8 files, all "check behind". The reviewer's own lines: `test_cells.py` at 215, 252, 264, 271 and 279, `the-app-alone.test.ts` line 39, the note on line 2 of `engine-stands-in.ts`;
  of about two dozen faults laid in, some stayed green with the worker's lines and are red with these. No check holds less.
  The part's tests: each of the 72 inner functions emptied turns them red. In the language's reader 38 of 207 broken conditions are unseen; how much of a long column is read was held by nothing, on `main` neither, and has a test now.
  Still not held: a whole column of another sheet looked up, the tolerance of 1e-9, the order of equal candidates; the code is `main`'s own there.
  Script files 119, none added. Before the first screen 6,325.3 KB of 6,430 after the join. One nudge 29,773 on both. Downloads +1,070 and +1,082 bytes.
  GitHub on `8b4350a`: all green, 208 of 208 unit check files, none new red. The worker's 176 old check programs on that code: 176 right.
  Not done by the reviewer: the full walk; the points and five of the seven walk groups not again after the join; dark and phone width, for no style changed.
