# 2. The old Studio is brought over unchanged

- State: Approved
- When: Now
- Agreed: 28 December 2026, "I agree with the blueprint. Start building."
- Approved: 28 December 2026, "Approve all ten"
- Stage: 1. Before the move
- Waits for: 1

## What we agreed

The Studio that exists is copied into Madav-Studio, into one folder of its own. Nothing in it is changed.

The owner's own files are left out. The Studio that exists stays as it is, for reference.

## Why you want it

The move works on a copy, so the Studio that exists stays untouched as the reference, and the starting point is known exactly.

## Good looks like

- The copy equals the Studio that exists, file by file.
- It builds the same page, byte for byte.
- The folder stands on the main branch and is named in the project's layout. The owner has said yes to both (decision 41).

## Ifs and buts

- The Studio that exists has changed since the copy was first made: the copy is taken again from its newest state before anything else.
- A file of the copy differs from the Studio that exists: the step is not done.
- The owner's own files: they are left out and never opened.

## Not included

No file is moved out of the folder yet.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put). 27 December 2026: "I agree to copy this into Madav-Studio and do this change so that we still have DTCKit for reference."

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

A new Studio written from nothing (26 December 2026): the Studio that exists holds settled behaviour and the checks that prove each step.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 1 of the plan: Before the move.

## Tried

28 December 2026, by a reviewer who did not build it. Pull request 15.

The old Studio was taken afresh at `0bb31357`, without its `private/` folder, and its list of files compared with `old-studio/`: 2,183 against 2,183, and not one differs.
The old page builder was run inside `old-studio/` (`python3 -m engine build`): it wrote 116 of the 117 files of the page anew, and nothing had changed afterwards.
The folder is named in the layout of `CLAUDE.md` (decision 41), and stands on the main branch since the merge.
The old Studio was asked again at 06:55 UTC: it was still at `0bb31357`, so the copy is of its newest state.
Only one commit touches `old-studio/`, and nothing was changed after it was laid in. No commit holds `private/`, and nothing of it was opened.
Besides the copy, only `README.md`, `docs/reference/the-copy.md` and `docs/reference/README.md` changed.
The project's checks all passed: the shape check, the types, `npm test` 2 of 2, the tools' tests 69 of 69, the gate.
Not tried here: the old Studio's own checks and its walk. They are step 3.
