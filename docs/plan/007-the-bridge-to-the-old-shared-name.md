# 7. The bridge to the old shared name

- State: Approved
- When: Now
- Agreed: 28 December 2026, "I agree with the blueprint. Start building."
- Approved: 28 December 2026, "Approve all ten"
- Stage: 1. Before the move
- Waits for: 2, 6

## What we agreed

Today every script hangs on one shared name. A part that has moved must still answer under that name, or everything that has not moved yet stops working.

The bridge does this. It is temporary and is taken away at the end.

## Why you want it

It lets the Studio keep working while it is half old and half new, so one part can move at a time.

## Good looks like

- A moved part is used by the old scripts exactly as before.
- The bridge lists what still goes through it, so it can be seen shrinking.

## Ifs and buts

- A moved part is asked for something it never offered: the build fails and says which.
- Something new is written against the bridge: it is refused; the bridge only carries what existed.

## Not included

The bridge is not a place for new code.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 1 of the plan: Before the move.

## Tried

28 December 2026, by a reviewer who did not build it. Pull request 34, looked at three times: the first two looks found gaps, which were mended.

In a copy, four real pieces were taken out of the old scripts and carried by the bridge: `exact.js` (27 scripts ask for it), `said.js` (44), the piece that hangs `shell.lang` (86), and a name hung over a working default.
The old page was built with the old builder and opened in Chromium. Every answer was the same as before the move, and the console had no error.
A made script alone, as a downloaded file takes it without its home, is silent, as the old script was.
The list was made anew in a fresh copy with no change: 512 names, 506 offered by a script, 486 asked for by name, 8 hung only where their home stands. A search of all 310 files found no name the list lacks; 30 rows were read by hand.
After the moves in the copy the list showed 4 moved and 4 carried, each with those who ask for it kept.
A name left out of its carried file fails the build, with the name and who asks. A new name, and a name an old script still offers, are each refused with a plain sentence.
The gaps that were mended: a name under another name was dropped once its script moved; a name hung only where its home stands made the bridge fail in a downloaded file; a name whose home keeps its place was refused in the page.
The project's checks all passed: the bridge's own 9 of 9, the tools' tests 139 of 139, `npm test` 11 of 11, the types, the gate. The old page builds with no change.
To know, written in `docs/reference/how-the-move-goes.md` for the steps that move them: four names are written by several scripts while the page runs; the mark of the rules changes when one of six rule files is carried; a script kept in parts is cut free first.
