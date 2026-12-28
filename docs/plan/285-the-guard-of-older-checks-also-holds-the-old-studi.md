# 285. The guard of older checks also holds the old Studio's check programs

- State: Wish
- When: Next
- Stage: 2. The knots are opened

## What we agreed

(not agreed yet: read back to the owner when its stage comes)

The program that tells when an older check was changed (`tools/old-checks.mjs`) looks at test files and a few named programs. It does not look at the old Studio's own check programs in `old-studio/tools/`, the walk among them.

It is made to look at them too, so that a step which changes or removes one is named, and somebody who did not build it decides.

## Why you want it

Every step of the move is proven by those programs. A step could change one, by mistake or to get green, and no check would say so.

## Good looks like

- A changed or removed line in `old-studio/tools/check-served.js`, or a removed check program there, is named by the guard.
- A line that is only added to an older check is named too.
- The two checks mended on purpose (steps 245 and 265) are known to it as decided.

## Ifs and buts

- The program comes from the project template: it is mended there first and taken in by the skill `update-rules`, or the project gives it its own list of files to hold. The owner is asked which.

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

Whether the owner wants it, and when.

## Reference

The reports of the reviewers of steps 245 and 265 (their steps' "Tried"). `tools/old-checks.mjs`. Follows step 3.

## Tried

None.
