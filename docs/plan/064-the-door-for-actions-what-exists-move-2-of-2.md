# 64. The door for actions: what exists: move 2 of 2

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 63

## What we agreed

One small move for "One door for every action" (`packages/ground-door`): 1 file moved. Every change goes one way and is written down. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/endless.js`, the whole file (about 116 lines): Keeps every movement without an end running only while it is in view and the page shows.
   Put into `packages/ground-door/src/endless.ts`.

The line numbers are from the reading. The new names are proposals: a clearer name is written on this step.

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
- The reader was not sure of the place of `templates/endless.js`: it is read again whole before it moves.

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

- Row 1 (`templates/endless.js`), whole: it finds, measures and pauses what moves on the page, and changes the browser's own `attachShadow` as it loads, and a part of the ground names no page.
  Its few rules are short expressions inside those lines: cut out, they cost calls (one more in every frame of a loop) and the page is asked as before.
  With step 97, which takes `rowfit.js`, the other script that changes `attachShadow`, and `away.js`; where its home is (decision 47: the ground's door) is the owner's question, asked before step 69, the first that moves a script which asks for it.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-door.md`. This is move 2 of 2 for this part.

## Tried

- 2 January 2027, the reviewer of pull request 193 (`session_01R7sWULuztyWwWCWQAiJroi`), who did not build it: **step 64 signed: its one row stays whole**, on `da58875`; merged with notes alone.
  `main` and the branch built fresh twice: all 149 built files the same, byte for byte; the mark of the rules and the print of the code are `main`'s. Types, shape, tiers, the bridge's check, the one list and the doors hold; the part's tests 30 of 30.
  The reason holds and is not about checks: of 87 lines with code 38 name the page, and its 15 rules without a page are short expressions inside lines that ask the page.
  Three ways to move it were built and measured. The rules alone: the 120th script file of 120, and 9 calls in a frame of a loop where `main` has 8. The whole file handed the page: it works, but puts page code into the ground and the bridge.
  The rules joined to a script every file carries: refused by the bridge's check, since that script has to stand before `endless.js`. No older check changed; none holds less.
  Not tried: a block of the walk or a pressed point (the built Studio is the same); the full walk.
