# 329. The guard of older checks sees a changed check program too

- State: Wish
- When: Later

## What we agreed

`tools/old-checks.mjs` holds a pull request on GitHub until each older check it changed has a reviewer's decision. It looks for test folders and names like `*.test.*` alone.
It does not see a changed check program in `old-studio/tools/` (`check-*.mjs`, `check-*.js`): for such a pull request it says "No older check was changed". So GitHub does not hold it; only the reviewer does.
This step lets the guard see those programs too. Nothing slipped through when it was found: the reviewer had decided the change by hand (`check-offline.mjs`, pull request 174).
Found on 2 January 2027 by the worker and the reviewer of the step that draws out who may see and change. It is a fault of the move's own tools, not of the app. Not read back to the owner yet.

## Why you want it

## Good looks like

(what the owner does, and what he then sees)

## Ifs and buts

(what if it is empty, wrong, very large, on a phone; "None." when there is none)

## Not included

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

Not asked by the owner: a fault found on the way, written as a step for after the move (his rule for such faults).

(the date, then his words as he said them; the newest last, none taken out)

### Agent understood

The worker saw the guard say that no older check was changed where one was; the reviewer ran it and saw the same.

### Options and advice

### Turned down, and why

(so that nobody proposes it again)

### Still open

(each question without an answer; "None." when all are answered)

## Reference

(files in docs/materials/, and other steps)

## Tried

(who tried it, who is not its builder; the date; what was done and seen)
