# 52. Keeping: move 3 of 4

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 40, 51

## What we agreed

One small move for "Keeping and sharing" (`packages/ground-keeping`): 1 piece cut out of other files. Saving a person's work, on the device and at the store. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/views/sheet.js`, lines 15-37 (about 23 lines): the name a page's answers are kept under. Step 40 took stretches out of this file before: the lines are those of the file as it stands on 1 January 2027.
   Put into `packages/ground-keeping/src/sheet-name-page-answers.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "Keeping and sharing" has one home, can be understood alone, and can be changed without touching the rest.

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

### Rows that stay (2 January 2027: none for the work on checks; the reason read by the reviewer)

- Row 1 (`views/sheet.js`), in part: `after`, which waits for the kept answers with the clock and a timer before the page is drawn, the drawing's own turn. With step 139, which takes the rest of `sheet.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-keeping.md`. This is move 3 of 4 for this part.

## Tried

- 2 January 2027, the reviewer of pull request 173 (`session_01R7sWUKW9umnF1nooZ237VZ`), who did not build it: **step 52 signed**, row 1 in part, on `e59802d`, its older checks on `5afbb01`; merged as `6f2edc4`.
  The kept name compared with the old lines over 1,064,390 made-up pages, none differs; 28 kinds of change each give another name; 27 faults laid in, each seen.
  Answers kept by one build found by the other, both ways, for 7 kinds of dashboard; after a real change both builds give the same new name. The screens in light, dark and phone width and both downloaded files as before, no error.
  6,346.90 to 6,347.25 KB; 119 script files; 85 `cut` names; a nudge 29,773 and Undo 28,388 as before. Older checks: none red; eight places in seven files "check behind", worded by the reviewer, who read the made script because the worker's lines missed four faults. No check holds less.
  GitHub on `5afbb01`: every check green. Not tried: two windows at once, another browser, the full walk, most other old check programs (the worker ran 181).
