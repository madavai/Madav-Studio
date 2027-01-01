# 317. A pressed point that reads a stamp allows the year

- State: Wish
- When: Later

## What we agreed

The pressed point `F466` ("About this data: Also figures from stands first") expects a stamp without a year. The app writes the year when a stamp is not of the current year, and always did:
the example's stamp is of 2 November 2026, so since 1 January 2027 the app shows "2 November 2026, 08:00" and the check is red.
The app is right; the check is behind. This step lets the check allow the year (`old-studio/tests/points.json`), and looks at `B68`, which holds the same pattern. Until then `F466` is red in every full walk of 2027.
Found on 1 January 2027 by the full walk on `main` at `1c58899` (run 53090164186). No move caused it. Not read back to the owner yet.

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

The full walk the owner asked for after step 48 (decision 96) showed it as its one line that was red and not known; the same point was green in the walk of 29 December 2026.

### Options and advice

### Turned down, and why

(so that nobody proposes it again)

### Still open

(each question without an answer; "None." when all are answered)

## Reference

(files in docs/materials/, and other steps)

## Tried

(who tried it, who is not its builder; the date; what was done and seen)
