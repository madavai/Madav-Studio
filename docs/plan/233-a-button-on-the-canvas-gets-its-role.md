# 233. A button on the canvas gets its role

- State: Wish
- When: Later
- Stage: 11. After the move
- Waits for: 217

## What we agreed

A fault seen while reading the old Studio. It was seen by reading, not by trying. In `templates/canvas/renderer.js`: line 919: a line of code stands behind a comment, so a button role is never set.

It is mended once, in the new structure, after the move.

## Why you want it

It is a fault. It was left as it is during the move, so that the move changes nothing a person sees.

## Good looks like

- A screen reader says "button" for it.

## Ifs and buts

- It cannot be shown by trying: then a check that fails is written first, and the fault is mended after it.

## Not included

None.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026, asked what happens with the seven faults seen while reading: "After the move".

### Agent understood

A step for after the move. Nothing of it is part of the move.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 11 of the plan: After the move.

## Tried

None.
