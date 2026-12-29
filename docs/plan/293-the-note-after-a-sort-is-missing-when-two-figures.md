# 293. The note after a sort is missing when two figures were typed over a running total

- State: Ready
- When: Now
- Agreed: 29 December 2026, "293 now, 292 after the move"
- Stage: 2. The knots are opened

## What we agreed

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
- It comes before step 25, the first doors of the canvas: once a file of that script has a door, the check of the doors is red for this name.
- It was seen by running the sheet's rules, not by pressing it in a browser: the mend starts by seeing it in the app.

## Not included

Anything else of the sheet or the sort.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

29 December 2026: "293 now, 292 after the move". Found by the worker of step 10, when the check of the doors learned to name a name that no file declares.

### Agent understood

An old fault of the Studio, the only name of its kind in the five joined scripts.

### Options and advice

Advised: in stage 2, before step 25, because the doors of the canvas cannot be checked while it stands. It is small: one helper moved.

### Turned down, and why

None.

### Still open

None.

## Reference

`old-studio/templates/cells.js`, line 1276 on 29 December 2026: `stayed` calls `apartBy3`. `old-studio/templates/gridsheet.js`, line 362, calls `stayed` after the sort. The report of the worker of step 10.

## Tried

None.
