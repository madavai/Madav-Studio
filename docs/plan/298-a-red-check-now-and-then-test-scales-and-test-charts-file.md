# 298. A red check now and then: test_scales and test_charts_file

- State: Wish
- When: Later
- Stage: 9. The last steps

## What we agreed

(not agreed yet: read back to the owner when its stage comes)

On GitHub's machines the unit check file `old-studio/tests/test_scales.py` was red beside others in 9 of 14 runs and right alone; `test_charts_file.py` once.

It is found out whether the check is behind or the app is wrong, and it is mended or listed with its reason. The move comes first (decision 70).

## Why you want it

A check that is red now and then hides a real red one behind it, and makes a run that should be green red.

## Good looks like

- It is known which it is: the check, or the app.
- A full run does not show it red, or it stands on `docs/reference/the-red-checks.md` and in `tools/old-red-known.json` with its reason.
- Nothing that was green turns red (decision 51).

## Ifs and buts

- It is a fault of the app: it is mended in a step of its own, never inside a step that moves something.

## Not included

None.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "Write every red check from step 3 as its own step ... so that none lives only in a list." Found by the worker and the reviewer of step 284.

### Agent understood

A check that is red now and then. None.

### Options and advice

Advised: in stage 9. The job runs such a file again alone, so it costs minutes and no red run.

### Turned down, and why

None.

### Still open

Whether the owner wants it, and when.

## Reference

The pull request of step 284 (62). Follows step 3.

## Tried

None.
