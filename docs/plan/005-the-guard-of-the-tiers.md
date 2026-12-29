# 5. The guard of the tiers

- State: Approved
- When: Now
- Agreed: 28 December 2026, "I agree with the blueprint. Start building."
- Approved: 28 December 2026, "Approve all ten"
- Stage: 1. Before the move
- Waits for: 1

## What we agreed

The project's own check knows a part's front door, but not the tiers. A guard is added that reads what each part uses.

## Why you want it

The three tiers hold only if a check refuses what breaks them. A rule that depends on being remembered is broken sooner or later.

## Good looks like

- A part of the ground that uses a tool, a thing or a process fails the check.
- A process that uses another process fails the check.
- The guard is switched on for a part when that part lands.

## Ifs and buts

- A part that has not moved yet: the guard does not judge it.
- A part needs something above it for a good reason: the rule is not bent; what it needs is handed in from above.

## Not included

None.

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

28 December 2026, by a reviewer who did not build it. Pull request 16, looked at twice: the first look found one gap, which was mended.

A ground part was made to use a tool, a thing and a process, one at a time. The guard and the gate failed each time, with a plain sentence: "The ground uses other parts of the ground only."
A process was made to use another process, by its name and by a path through `node_modules`. Both failed: "... and never another process."
A part without a tier's word in its name, using a tool, was named as not judged and passed. Renamed to begin with `ground-`, it was refused at once.
`packages/core` is named as not judged in every run. Eleven names that only look like a tier are not judged either, and are named.
A process handed a tool's value to a function of a ground part: the whole gate passed.
The gap of the first look: a part reached by a path through `node_modules`, by a style's `@import` or `url()`, with "~", or by an "imports" entry of `package.json` was not seen. Each is refused now.
All 47 parts were tried against each other by name, 2,162 pairs: no difference from the table. Nine damaged versions of the guard were each caught by its own checks.
The project's checks all passed: the shape check, the tools' tests 91 of 91, the types, `npm test` 2 of 2, the gate. No older check was changed.
Not seen by the guard, and named in the pull request: a path put together from pieces, and set-ups in `tsconfig.json`.
