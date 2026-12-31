# 293. The note after a sort is missing when two figures were typed over a running total

- State: Wish
- When: Later
- Stage: 11. After the move

## What we agreed

(placed after the move by the owner on 29 December 2026: "Move it last, write the exception"; read back to him when its stage comes)

In a sheet, a person types two figures over a running total and then sorts. The function that writes the note under the sheet after a sort stops with an error, because it calls a helper that only another function, further down, holds. With one typed figure it is right.

The helper is put where both can reach it, so the note is written. Nothing else of the sheet changes.

## Why you want it

The note tells a person what the sort did to the figures typed by hand. Without it the sort looks as if nothing had to be said.

## Good looks like

- Two figures typed over a running total, then a sort: the note under the sheet is written, as with one figure.
- A check holds it, and fails without the mend. Nothing that was green turns red (decision 51).
- The check of the doors no longer finds a name that no file declares.

## Ifs and buts

- It is a mend of the app: a step of its own, never inside a step that moves something.
- Until it is mended, the check of the doors lists this one name as known, with this step named beside it; the mend takes that line out.
- It was seen by running the sheet's rules, not by pressing it in a browser: the mend starts by seeing it in the app.

## Not included

Anything else of the sheet or the sort.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

29 December 2026: "293 now, 292 after the move", then, the same hour: "Move it last, write the exception". Found by the worker of step 10, when the check of the doors learned to name a name that no file declares.

### Agent understood

An old fault of the Studio, the only name of its kind in the five joined scripts.

### Options and advice

First advised for stage 2, because the doors of the canvas could not be checked while it stands. The owner's rule (decision 70): the move comes first, and a rare fault goes last. So the check gets one written exception instead.

### Turned down, and why

None.

### Still open

None until its stage comes.

## Reference

`old-studio/templates/cells.js`, line 1276 on 29 December 2026: `stayed` calls `apartBy3`. `old-studio/templates/gridsheet.js`, line 362, calls `stayed` after the sort. The report of the worker of step 10.

Since 31 December 2026 (pull request 125) the lines stand in `packages/ground-sheet/src/cells-app-alone.ts`, lines 45 and 50: line 45 throws the same error on purpose, so that the move changed nothing; the mend takes both.

## Tried

None.
