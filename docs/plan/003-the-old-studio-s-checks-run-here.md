# 3. The old Studio's checks run here

- State: Approved
- When: Now
- Agreed: 28 December 2026, "I agree with the blueprint. Start building."
- Approved: 28 December 2026, "Approve all ten"
- Stage: 1. Before the move
- Waits for: 2

## What we agreed

Every check of the Studio that exists is run on the copy, inside Madav-Studio: the unit checks, the small check programs and the walk through the app in a browser.

From then on they are the proof of every step, and nobody who builds may weaken one alone. The quick ones become part of Madav-Studio's own gate. The full walk runs at the end of each stage (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Why you want it

These checks are the proof of every later step. Without them nobody can say whether a move changed what the Studio does.

## Good looks like

- Every check passes on the copy, or the ones that do not are listed with the reason.
- A check that tests the old project's rule pages, not the app, is named and decided by a session that does not build.
- `docs/reference/how-the-move-goes.md` names the commands: the quick checks, how one part is checked alone, and the full walk, with how long each takes.

## Ifs and buts

- A check fails on the copy though it passes in the Studio that exists: the cause is found in the surroundings, never by changing the check.
- A check tests the old project's rule pages and not the app: it is named, and a session that does not build decides whether it stays behind.
- The walk in a browser needs a tool that is not there: it is added by the project's own set-up, at one exact version.

## Not included

No check is rewritten.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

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

28 December 2026, by a reviewer who did not build it. Pull request 39, looked at three times: the first two looks found small gaps, which were mended.

The reviewer ran all 214 unit check files, 58 of the 558 blocks of the walk, the walk's opening with its end, 43 of the 523 pressed points and the four programs no unit check starts.
Every check that was red has its entry on `docs/reference/the-red-checks.md`, 38 in all: 21 red always or by turns, 17 only beside other runs and right alone. None comes from the copy.
A check that was skipped is named and never called green, also where it says itself that it passed.
The checks of the old rule pages were decided by the reviewer: six files stay behind and are left out by name; eight run whole, because they test the app too.
The commands on `docs/reference/how-the-move-goes.md` were followed on one part, and all work. One block of the walk takes about two and a quarter minutes with the page built first.
No check was found that fails here and passes in the old Studio because of the surroundings. No check was changed, and nothing in `old-studio/`.
The browser the walk needs was already on the machine, so the set-up adds nothing. Seen in a fresh copy.
Three quick checks of the old Studio run in the gate, and a changed style file made it fail. The unit checks are not in it: they take 50 minutes and need a browser (step 284).
Two programs were built beyond the brief, each with its test: `tools/old-walk.mjs` runs the old walk's 558 blocks, letter for letter, in 3 hours 10 minutes against 9 hours the old way; `tools/old-red.mjs` gives the list of red checks again.
Not tried by the reviewer: the other 500 blocks and 480 points, and `tools/old-red.mjs` from beginning to end. The session that closes stage 1 runs it whole.
