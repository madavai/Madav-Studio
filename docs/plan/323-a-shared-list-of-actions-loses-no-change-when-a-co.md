# 323. A shared list of actions loses no change when a colleague changes one action and adds another

- State: Wish
- When: Later

## What we agreed

When the shared store sends a changed action together with a new one, the list on the screen loses one line and shows the changed action twice: the places are counted before the new action is put in front.
It needs the shared store behind the sign-in, answering from its objects, and a colleague who changed one action and then added another between two looks of this page.
If the page is loaded again before anything is edited, all is right: nothing is lost and nothing stands twice, here or in the store.
If the person edits any action before that, the doubled one is stamped as changed now and saved back: a later change of the colleague to it is overwritten in the store for good. If the person edits the older of the two doubled lines, their own edit is lost.
This step counts the places after the new action is in, so that every action stands once and no change is written over. The cause is one line in `join` of `packages/ground-keeping/src/shared-store.ts` (before step 51: `shJoin` in `old-studio/templates/shell/shared.js`).
Found on 1 January 2027 by the worker of step 51's second pull request, by running `main`'s own lines against the store's rules. The move did not cause it and did not change it; a check of the part holds today's behaviour and names it a known fault.
Whether it is mended before the end of the move is the owner's word (decision 90): asked on 1 January. Not read back to the owner yet.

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

The worker who moved the shared store's rules read it in the code, then showed it against the store's own rules (`functions/api/store.js`, `objects/rules.js`).

### Options and advice

### Turned down, and why

(so that nobody proposes it again)

### Still open

(each question without an answer; "None." when all are answered)

## Reference

(files in docs/materials/, and other steps)

## Tried

(who tried it, who is not its builder; the date; what was done and seen)
