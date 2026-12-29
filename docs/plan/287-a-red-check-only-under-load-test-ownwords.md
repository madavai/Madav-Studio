# 287. A red check only under load: test_ownwords

- State: Wish
- When: Next
- Stage: 9. The last steps

## What we agreed

(not agreed yet: read back to the owner when its stage comes)

The unit check file `old-studio/tests/test_ownwords.py` runs out of its own 300 seconds when it runs beside the other unit files, and is green alone in about 110 seconds. It was so on `main` before step 9 too.

It is made to pass beside the others, or is listed as red only under load, like the others of its kind.

## Why you want it

A check that is red only when the machine is busy hides a real red one behind it.

## Good looks like

- A full run of the unit checks does not show it red, or it stands on `docs/reference/the-red-checks.md` and in `tools/old-red-known.json` with its reason.
- Nothing that was green turns red (decision 51).

## Ifs and buts

- Its limit is part of the check: it is not raised by who mends it without somebody else's word.

## Not included

None.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "Write every red check from step 3 as its own step ... so that none lives only in a list." Found by the worker and the reviewer of step 9.

### Agent understood

A check that is slow under load, not a fault of the app.

### Options and advice

Advised: with the other checks red only under load, in stage 9. Step 284 may show whether it is red on GitHub's machines too.

### Turned down, and why

None.

### Still open

Whether the owner wants it, and when.

## Reference

The report of the reviewer of step 9 (its "Tried"): alone 108 seconds on the branch, 117 on `main`. Follows step 3.

## Tried

None.
