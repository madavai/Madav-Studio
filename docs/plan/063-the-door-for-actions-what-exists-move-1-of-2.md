# 63. The door for actions: what exists: move 1 of 2

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 56

## What we agreed

One small move for "One door for every action" (`packages/ground-door`): 2 pieces cut out of other files. Every change goes one way and is written down. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/icons.js`, lines 62-124 (about 63 lines): unpacking. Step 50 took stretches out of this file before: the lines are those of the file as it stands on 2 January 2027.
   Put into `packages/ground-door/src/icons-unpacking.ts`.
2. Take `old-studio/templates/shell/shared.js`, lines 92-116 (about 25 lines): the trail of changes. Steps 51 and 56 took stretches out of this file before: the lines are those of the file as it stands on 2 January 2027.
   Put into `packages/ground-door/src/shared-trail-changes.ts`.

A piece is first cut out inside the old folder and the checks are run. Then it is moved, made TypeScript, and the checks are run again. The file it came from reaches it through the bridge. The line numbers are from the reading. The new names are proposals: a clearer name is
written on this step.

## Why you want it

So that everything about "One door for every action" has one home, can be understood alone, and can be changed without touching the rest.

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

- Row 2 (`shell/shared.js`), in part: `trails`, `TR_KEY`, `TR_MAX`, the small store, the way of two tabs, `trailDrop` and what waits to be sent: the whole shell reads them, or they run as the script loads.
  And `wrote`, whole, with its three rules inside it (160 letters, one line a minute, the new line's form): it is the page's own act from first line to last,
  and taken out now the same lines would be cut twice and each nudge would count one call more. With step 145, which takes the rest of `shell/shared.js`.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-door.md`. This is move 1 of 2 for this part.

## Tried

- 2 January 2027, the reviewer of pull request 189 (`session_01R7sWUNnJqaRX2okLpzoR4R`), who did not build it: **step 63 signed**, row 1 whole, row 2 in part, on `78a328a`; merged as `a8d5aef`.
  Built fresh beside `main`: four built files differ (the page, `sw.js`, `shell-app`, `shell-icons`), every other one the same byte for byte; the mark of the rules and the print of the code are `main`'s; 119 script files; a nudge 29,773 and its Undo 28,388 on both.
  Row 1, from the two built scripts: 20,000 packed texts, whole and broken, none differs; all 2,181 icons drawn alike, with the browser's reader and without. A downloaded presentation with the icons read and not yet read,
  each opened with and without `DecompressionStream`: the same icons; 1,745 bytes more. The downloaded dashboard is the same byte for byte.
  Row 2: 18,000 stories and 180,000 marks, also outside ASCII, none differs; in the browser 19 cases, four pairs of tabs of two builds and the artifact's file: the same `portal.trail` letter by letter and the same rows in Settings.
  46 faults laid in, each seen by the part's tests. Ten lines in nine older checks, all "check behind"; none holds less with them. `test_budgets` 12 of 12; 146 old check programs on both builds, 5,906 right answers each.
  Not tried: a real sign-in, store or host; another browser; a real phone; the trail's Excel file; the full walk.
