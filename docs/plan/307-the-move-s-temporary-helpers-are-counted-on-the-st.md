# 307. The move's temporary helpers are counted on the status page

- State: Building
- When: Now
- Agreed: 30 December 2026, "work these in with your next merge"
- Stage: 3. The ground is drawn out
- Waits for: 305

## What we agreed

Your status page shows two numbers: the names that begin with "cut", and the thin lines that hand a question on. Both are helpers of the move and are meant to go. The move is called finished only when both are zero.

## Why you want it

So that the scaffolding of the move is counted while it stands, and nobody calls the move finished while any of it is left.

## Good looks like

- You open your status page and see the two numbers, as they are on `main` today.
- They go up with a cut and down when a file that held thin lines has moved.
- "It is finished when" in the blueprint says that both are zero.

## Ifs and buts

- A thin line is counted by a program, by one rule that is written down, never by hand.
- A number cannot be worked out: the page says so, and never shows 0 in its place.

## Not included

Taking the helpers away: that happens as the files move, and with the step that takes the bridge away.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

30 December 2026: "The temporary helpers of the move." "The number of 'cut' names and of thin lines on my status page. Both must be zero before the move is called finished."

### Agent understood

A count by a program, shown on his page, and one new line in the blueprint's "It is finished when".

### Options and advice

37 "cut" names on 30 December; the thin lines were not counted by any program then. Told to him.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/materials/2026-12-30-five-observations.md`, his five observations in his words.

## Tried

- 31 December 2026, the reviewer of pull request 111 (`session_01R7sWULnE4u6ZYhqiXS36Ar`), who did not build it: **signed as built, with one line of the step not met.**
  Counted with a program of its own, by the written rule: 37 names that begin with "cut", 58 thin lines; apart, 9 old lines that call a cut name another way and 29 that only read from one. With a broken list the page says "not counted", never 0.
- **What is not as the step says**: the 37 does not go down as files move, because a name stays on the bridge's list for good; and at the end neither number can read 0 as built. What would go down: the "cut" names an old script still asks for.
  The owner's page can also show a stale number without anybody seeing it: the shape check does not hold the helpers' numbers. The step stays Building until a second worker has mended both (branch `claude/step-307-the-move-s-temporary-helpers-2`).
