# 260. A red check: TE2f, a word found and replaced in a large sheet

- State: Wish
- When: Next
- Stage: 3. The ground is drawn out

## What we agreed

(not agreed yet: the owner sees where it is placed first, decision 58)

Block of the walk, line 37680: `TE2f: `, is red in the old Studio. What it tries: A person looks for a word in a sheet of 250,000 rows and replaces one.
The right word is found and replaced, and the app reads only the small part of the sheet that holds it: 20,000 values at most.

What it shows instead: The right word is found and replaced. But the app reads 262,406 values.
Since the old step R-Read-3 it reads one whole column again after each change (`addNames` in `templates/cells.js`), to find headings that stand again further down. **The check is right, and the app reads too much**:
with `addNames` switched off it reads 12,405 values and the check is green. The reviewer of step 3 tried it and decided so. It is an old fault of the app.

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

Proposed place: stage 3. The ground is drawn out. A fault of the app in the rules of every table (`cells.js`), which belong to the ground: mended when the ground has moved.

### Turned down, and why

None.

### Still open

Where it is placed: the owner sees the sorting before anything is mended (decision 58).

## Reference

`docs/reference/the-red-checks.md`, entry 16 as it stood on 28 December 2026. On the old Studio's own list: No. The old Studio's full test was made before that step came in. Decisions 38, 51, 57 and 58. Follows step 3.

## Tried

None.
