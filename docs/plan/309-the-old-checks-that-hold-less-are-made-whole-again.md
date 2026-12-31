# 309. The old checks that hold less are made whole again

- State: Building
- When: Now
- Agreed: 31 December 2026, "Now, one small step"
- Stage: 3. The ground is drawn out
- Waits for: 306

## What we agreed

The reading of the changed checks found 40 old checks (31 by its first count; 40 after its review) that test less since the moves and that no step makes whole again. Each gets the line that points it at the moved code, so that it tests what it tested before.
Only checks change; nothing of the Studio does. A reviewer who did not write the lines decides every one.

## Why you want it

So that every coming move is held by whole checks, and a fault in code that has already moved is caught.

## Good looks like

- You open your status page: "Old checks that hold less" has gone down by the checks this step made whole, and the list says which are left and which step takes each.
- For each check made whole, a fault laid into the moved code turns it red, and it is green without the fault.
- Every check gives the same count of right answers as before on the code as it is.

## Ifs and buts

- A check cannot be made whole by pointing it at the moved code (it needs the shell or the show to move first): it stays on the list, with the step that takes it.
- A check made whole turns red on the code as it is: that is a fault found, not a check to loosen. It is told to you, and nothing is merged until you have said what happens.
- A move that is being built changes the same check: the lines are joined so that both stand.

## Not included

Any change to the Studio. Writing the checks again in TypeScript, which is a later stage.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

31 December 2026, asked when the 31 checks shall be made whole: "Now, one small step".

### Agent understood

One step, right after the list of step 306 is merged: one worker lays in the lines the list names, each tried with a fault; one reviewer decides each line.

### Options and advice

Advised: now. For: every coming move is held by whole checks. Against: about a day of one worker and one reviewer. The other way was later, check by check, with the step that writes each check again.

### Turned down, and why

Later, check by check: the next twenty moves would run with 31 checks that would miss a fault in the moved code.

### Still open

None.

## Reference

Follows step 306. `docs/reference/checks-that-hold-less.md`, the list. `docs/materials/2026-12-30-five-observations.md`, point 2.

## Tried
