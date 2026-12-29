# 285. The guard of older checks also holds the old Studio's check programs

- State: Done
- When: Now
- Agreed: 28 December 2026, "Agree to both"
- Stage: 2. The knots are opened

## What we agreed

The program that tells when an older check was changed (`tools/old-checks.mjs`) looks at test files and a few named programs. It does not look at the old Studio's own check programs in `old-studio/tools/`, the walk among them.

It is made to look at them too, so that a step which changes or removes one is named, and somebody who did not build it decides.

## Why you want it

Every step of the move is proven by those programs. A step could change one, by mistake or to get green, and no check would say so.

## Good looks like

- A changed or removed line in `old-studio/tools/check-served.js`, or a removed check program there, is named by the guard.
- A line that is only added to an older check is named too.
- The two checks mended on purpose (steps 245 and 265) are known to it as decided.

## Ifs and buts

- The program comes from the project template. The project gives it its own list of files to hold (28 December 2026: "This project's own list"); the template is not changed by this step.

## Not included

None.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "Write every red check from step 3 as its own step ... so that none lives only in a list." This fault of a tool was found by the reviewers of steps 245 and 265.

### Agent understood

A hole in the guard that protects the checks, found while two checks were mended.

### Options and advice

Advised: early in stage 2, because from stage 2 on the workers change files in `old-studio/` in every step.

### Turned down, and why

None.

### Still open

None.

## Reference

The reports of the reviewers of steps 245 and 265 (their steps' "Tried"). `tools/old-checks.mjs`. Follows step 3.

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 74.

The project's own guard is `tools/old-studio-checks.mjs` with its list `tools/old-studio-checks.json`; the gate runs it. The template's `tools/old-checks.mjs` is unchanged.
On a scratch copy the guard named each of these and ended red: a line changed in `check-served.js`; a check program removed, renamed, moved and edited, emptied or made a link to nothing; a line only added to an older test;
a line that switches a check off; a line added to `tools/old-red-known.json`; the whole `old-studio/tests/` folder moved; the guard's own list emptied in the same work. A new check program and a new test file were free.
A comment `Check behind: <file>: <the reason>` freed its file; one without a reason, or for another file, did not. The guard cannot tell who wrote the comment: that is held by the rule, as in the template's guard.
It holds all of `old-studio/tools/` but six files no check starts or reads, all of `old-studio/tests/`, and `tools/old-red.mjs`, `tools/old-red-known.json` and `tools/old-walk.mjs`.
The tools' tests 190 of 190, the types, the shape check and the gate (30 seconds, the guard 0.04) pass. Not tried: a real comment freeing a real pull request on GitHub's machine.
