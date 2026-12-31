# 307. The move's temporary helpers are counted on the status page

- State: Done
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

- 31 December 2026, the mend (pull request 120), its reviewer (`session_01R7sWUM5PSCDSWARE6mTs2n`), who did not build it: **step 307 signed as built** on `4781366`.
  Counted with a program of its own: 52 "cut" names an old script still asks for, 52 on the list, 83 thin lines; apart, 21 old lines that call a cut name and 44 that only read from one. Three old scripts taken out of a copy: asked 52 to 46, the list stays 52, thin lines 83 to 60.
  Zero at the end, tried: the old folder gone, the lines read 0; the list gone, the names read 0; a file that is there and cannot be read says "not counted". A page with a number changed by hand is refused by the shape check; a move that leaves the page alone stays green.
  Four older tests of `tools/move-helpers.test.mjs` decided "check behind", with eleven lines, one of them the reviewer's, so that the file holds no less (decision 83).
- To know: once no old script asks, the tile reads 0 while names still stand on the list; the blueprint says "no name", so the move is finished only when the bridge's list is gone too.
  One hole is closed by the coordinator's hand, not by a check: a page of the report is merged only from a branch that holds all of `main`, on a fresh run ("What every coordinator of the move does").

