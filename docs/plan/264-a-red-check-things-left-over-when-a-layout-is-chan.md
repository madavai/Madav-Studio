# 264. A red check: Things left over when a layout is changed (F254)

- State: Wish
- When: Later
- Stage: 11. After the move

## What we agreed

(not agreed yet: the owner sees where it is placed first, decision 58)

Pressed point `F254`: Things left over when a layout is changed, is red in the old Studio. What it tries: A person gives a full slide another layout. What does not fit the new layout stays readable, at a fair size.

What it shows instead: Two things. A picture is cut to a narrow strip, 9 by 0.63 inches: **a fault of the app**, not finished. On another slide a shape is larger than the check wants, and can be read well: there the check is behind.

When it is red: Always, alone too.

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

28 December 2026: "Write every red check from step 3 as its own step for Later in stage 11, so that none lives only in a list." 28 December 2026: "Yes" (sorted into three places, the sorting shown to him first).

### Agent understood

One red check of the old Studio, found by step 3, to be mended as a step of its own.

### Options and advice

Proposed place: stage 11. After the move. Not finished in the old Studio, and half done there in a paused pull request (decision 13): after the move.

### Turned down, and why

None.

### Still open

Where it is placed: the owner sees the sorting before anything is mended (decision 58).

## Reference

`docs/reference/the-red-checks.md`, entry 20 as it stood on 28 December 2026. On the old Studio's own list: Yes: `docs/handoff.md`, section 7, and `full-1-b.md`, `full-1-c.md`, as unfinished. Decisions 38, 51, 57 and 58. Follows step 3.

## Tried

None.
