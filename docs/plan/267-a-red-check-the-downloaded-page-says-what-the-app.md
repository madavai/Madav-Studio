# 267. A red check: the downloaded page says what the app says (test_charts_file)

- State: Wish
- When: Next
- Stage: 9. The last steps

## What we agreed

(not agreed yet: the owner sees where it is placed first, decision 58)

Unit check file `test_charts_file`: the downloaded page says what the app says, is red in the old Studio. What it tries: Every form of a chart is drawn in the app and in the downloaded page, from the same rows, also after a filter is pressed.
Both show the same figures and names.

What it shows instead: The page did not load again within 30 seconds, and the check stopped after 56 (`page.reload: Timeout 30000ms exceeded`).

When it is red: Beside other runs, in the review of this step, on a busier machine. Right when it ran again alone. It was right in the builder's own run.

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

Proposed place: stage 9. The last steps. Red only beside other runs and right alone; the command that lists the red checks runs it again alone, so it disturbs no step. Mended when the checks themselves are written anew.

### Turned down, and why

None.

### Still open

Where it is placed: the owner sees the sorting before anything is mended (decision 58).

## Reference

`docs/reference/the-red-checks.md`, entry 23 as it stood on 28 December 2026. On the old Studio's own list: No. Decisions 38, 51, 57 and 58. Follows step 3.

## Tried

None.
