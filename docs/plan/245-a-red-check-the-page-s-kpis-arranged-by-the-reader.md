# 245. A red check: the page's KPIs arranged by the reader

- State: Approved
- When: Now
- Agreed: 28 December 2026, "Agree with the sorting"
- Approved: 28 December 2026, "Approve all ten"
- Stage: 1. Before the move

## What we agreed

Block of the walk, line 827: `the page's KPIs arranged by the reader`, is red in the old Studio. What it tries: A reader adds figures of their own to a dashboard, removes and moves them, saves the arrangement, and reloads the page.
The figures stand as they were left.

What it shows instead: The check stops with an error. It moves the last tile forward step by step and waits 0.12 seconds after each step. When the page draws more slowly than that, the tile is not there to be pressed.
A person does not press that fast: nothing is wrong in the app.

When it is red: By turns, alone too: red five times out of ten here, most often beside other runs. With 0.6 seconds between the steps it was right three times out of three, with 0.04 it was red three times out of three.

Its cause is mended where it lies, in the app or in the check, as a step of its own.

## Why you want it

A red check hides the next fault behind it. Mended, it proves again what it was written for.

## Good looks like

- The check is green, alone and beside other runs, here and on a second machine.
- Its line is out of `tools/old-red-known.json` and its entry off `docs/reference/the-red-checks.md`, in the same pull request.
- Nothing that was green turns red (decision 51).

## Ifs and buts

- The mend would change what a person sees or does: it is asked of the owner first, the recommended answer first.
- The check is right and the app is wrong: the app is mended, with a check that fails without the mend. The check is behind: the check is brought up to date, by a session that did not build what it tests.
- It turns out to have another cause than the page says: the page is corrected first.

## Not included

Any other red check. Nothing is mended inside a step that moves something (decision 58).

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "Agree with the sorting" (where each of steps 245 to 284 is placed).
28 December 2026: "Write every red check from step 3 as its own step for Later in stage 11, so that none lives only in a list." 28 December 2026: "Yes" (sorted into three places, the sorting shown to him first).

### Agent understood

One red check of the old Studio, found by step 3, to be mended as a step of its own.

### Options and advice

Proposed place: stage 1. Before the move. Red only by timing, also alone: a green run of it proves nothing, so it disturbs every later step.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/reference/the-red-checks.md`, entry 1 as it stood on 28 December 2026. On the old Studio's own list: No. The old Studio ran this block alone too, and it was right there. Decisions 38, 51, 57 and 58. Follows step 3.

## Tried

28 December 2026, by a reviewer who did not build it. Pull request 54.

The older check was changed on purpose, and the reviewer decided on it: the check was behind and the app is right. It pressed a tile while its empty place still stood there; now it waits until the tile is drawn.
The check is as strict as before: with the added words taken out, each of its 18 changed lines is the old line letter for letter. No press, expected value or check line changed.
In copies of the app, tiles that are not kept after the reload, a tile that does not move and a tile that is never drawn were each red.
On the reviewer's machine it was green 10 times of 10 alone and 11 of 11 beside other blocks. As it was before, it was red 1 time of 6 there.
It is out of the list of known red checks and off the page: 36 are left. The other 557 blocks of the walk are the same as before, by comparison.
Nothing of the app changed, and the old page builds with no change. 22 other blocks and the four old unit files that read the walk stayed green.
To know: a tile drawn late, but within 30 seconds, is green now; the block never had a line on speed. An older blind spot of the same block is step 286.
