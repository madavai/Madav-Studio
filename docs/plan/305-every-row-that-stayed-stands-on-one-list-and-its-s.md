# 305. Every row that stayed stands on one list, and its step reads Done in part

- State: Done
- When: Now
- Agreed: 30 December 2026, "work these in with your next merge"
- Stage: 3. The ground is drawn out

## What we agreed

One list of every row of a move that stayed behind: its step, its row, why it stayed, and the step it now belongs to. Your status page shows how many there are. A step whose list has rows that stayed is shown as "Done in part", not "Done", until its last row has moved.
A row never stays only to save work on checks: if that is the only reason, it moves.

## Why you want it

So that "Done" on your page means done, and you see at a glance how much of the move is still owed.

## Good looks like

- You open your status page and see one number: the rows that stayed.
- You press it and read the list: each row with its step, its reason and the step that will take it.
- A step with rows that stayed reads "Done in part". When its last row has moved it reads "Done".
- No row on the list has "work on checks" as its only reason.

## Ifs and buts

- A step that waits for a step that is "Done in part" may still be built, as today: the move does not stop for it.
- A row stays because it cannot leave without changing what the Studio does: it stays, with that reason and its next step.
- A row is found that stayed only for the checks (the two tables of sentences of step 32): it is moved, by a worker, reviewed like any move.
- The list is empty: the page says 0.

## Not included

Moving the rows themselves, but for one that stayed only for the checks. Any change to the Studio.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

30 December 2026: "Steps are marked Done while rows of their lists stayed behind."
"One list of every row that stayed: its step, its row, why, and the step it now belongs to. Its count on my status page. A step with rows that stayed is shown as 'Done in part', not 'Done'. A row never stays only to save work on checks. If that is the only reason, it moves."

### Agent understood

One page with the list, made from "Rows that stay" on the steps; a small change to the programs that keep the plan and make his page, for the count and for "Done in part"; and his rule about checks, which holds from now on for every move.

### Options and advice

The list as a page with the next merge; the programs' change as this step, built and reviewed, right after. Told to him on 30 December.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/materials/2026-12-30-five-observations.md`, his five observations in his words.

## Tried

- 31 December 2026, the reviewer of pull request 111 (`session_01R7sWULnE4u6ZYhqiXS36Ar`), who did not build it: **signed as built.**
  The list read with a parser of its own: 19 rows on the page and 19 on the steps, the same rows in the same order, reason and "goes with" as written. Step 30, row 4 had moved and its step was behind: the true number is 18 (put right with these papers).
  "Done in part" shows for steps 30, 32, 33, 34 and 38 wherever a state shows; the counts say "5 of them in part". The guards are untouched: each of the nine steps that wait for one done in part may be built. 302 of 302 tool tests, shape check, gate, all 14 GitHub checks green.
- Not whole yet, and the coordinator's: step 32, row 3 stands on the list for the checks alone and has to move; nine rows name no step by its number (step 30, rows 3, 5, 6, 7, 10; step 32, row 2; step 33, row 5; step 34, row 9).
