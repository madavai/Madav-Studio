# 306. Every old check that holds less stands on one list

- State: Done
- When: Now
- Agreed: 30 December 2026, "work these in with your next merge"
- Stage: 3. The ground is drawn out

## What we agreed

One list of every old check that holds less after a move than before it: the check, what it no longer holds, the move that caused it, and the step that makes it whole again. Your status page shows how many there are.
A reviewer who sees that a check would hold less says so in plain words on the step.

## Why you want it

So that a check that still passes and tests less is never lost from sight, and each is made whole again before the move ends.

## Good looks like

- You open your status page and see one number: the old checks that hold less.
- You press it and read the list: each check, what it no longer holds, and the step that makes it whole.
- On every move from now on, the reviewer's words on the step name each check that holds less, or say that there is none.

## Ifs and buts

- All old check files changed so far (98 on 30 December) are read once for this, by a session that built none of them.
- A check holds less and no step makes it whole: a step is written for it, and you are told.
- A check only points at the new place of the code and holds as much: it is not on the list.
- The list is empty: the page says 0.

## Not included

Making the checks whole again: that is each one's own step. Any change to the Studio.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

30 December 2026: "Old checks are changed in every move." "One list of every old check that holds less after a move, with the step that makes it whole again. Its count on my status page. A reviewer who sees that a check would hold less says so in plain words on the step."

### Agent understood

A reading of every changed old check by a reviewer, the list as a page, its count on his page, and a line in every reviewer's brief from the next review on.

### Options and advice

One is known today (`check-cells`, named in the notes of the sheet). The full count is not known until the reading is done. Told to him on 30 December.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/materials/2026-12-30-five-observations.md`, his five observations in his words.

## Tried

- 31 December 2026, the reviewer of pull request 122 (`session_01R7sWULtg2FMVddZwMCt9pL`), who did not build it: **step 306 signed** on `0e306db`. By the program: 53 checks, 66 rows, 40 checks with no step that makes them whole.
  First look: all 57 rows of the first list, 51 of them with a fault laid in on both sides (red before the first move, green today). Five missing checks were found, four more came on by one measure for all, and two rows went; all of it is in.
  The 59 lines for the one small step stand on `main` exactly as written, in 40 checks; with all of them in and no fault the 40 checks are green, and against them 56 faults of the reviewer's own, at least one a check: each red.
- Not tried, written at the foot of the list: the walk's blocks and the pressed points (the walk opens no old script's text, so it cannot go blind this way), six checks that run for minutes, 16 that need a browser, five only read, no fault in `test_shrink`.
- How a row is added from now on: the reviewer of a move hands each row over ready to write, tried through the bridge with the page built; the coordinator writes it into the list with the signature and makes the report.

