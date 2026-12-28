# 284. The old Studio's unit checks run on GitHub's machine

- State: Building
- When: Now
- Agreed: 28 December 2026, "Agree with the sorting"
- Stage: 2. The knots are opened

## What we agreed

The old Studio's checks run on GitHub's machines, which are free for this repository since it is public (decision 64).

1. For every pull request: the old Studio's 208 unit check files that test the app, split over several machines side by side, as a job of their own beside the gate.
2. Started by hand, and at the end of every stage: the full walk, every kind of check (the unit files, the 558 blocks of the walk, the pressed points, the check programs, the empty start), split over many machines side by side, with one list of results at the end.

Today all of it runs only where a session runs it: the unit files take 50 minutes and the full walk six and a half hours.

## Why you want it

Every step of the move is proven by these checks. Run by a machine each time, none is forgotten and none is taken on trust.

## Good looks like

- A pull request shows the job's result, with every red check by name.
- A skipped check is counted as not passed.
- It knows the red ones of `tools/old-red-known.json` and fails only for a new one.
- The unit checks of a pull request end within about fifteen minutes, the full walk within about half an hour.
- Every check runs exactly once in a run: the counts are added up and compared with the totals (214 unit files less those left out by name, 558 blocks, 523 points), and a count that is short fails the run.
- A pull request of a stranger runs nothing until the owner has allowed it.
- This project's own checks that open a page in a browser run on GitHub too, and are no longer skipped there.

## Ifs and buts

- GitHub's machine lacks something the checks need (Python 3.13, Node 22, Playwright 1.63.0 with its Chromium, LibreOffice): the job installs it, each at one exact version.
- A check falls only because the machine is busy: it is run again alone, as `tools/old-red.mjs` does, and listed as such.

## Not included

The gate stays as it is. No check of the old Studio is changed.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "I've already made it public, so run everything on Git test wherever you can speed things."
28 December 2026: "Agree with the sorting" (where each of steps 245 to 284 is placed).
28 December 2026: the step 3 the owner agreed says "The quick ones become part of Madav-Studio's own gate"; the unit checks did not fit there.

### Agent understood

What step 3 could not put into the gate, proposed by its reviewer and its coordinator as a step of its own.

### Options and advice

Placed in stage 2, as its first step to start (decision 60). On 28 December 2026 the coordinator warned that it would cost GitHub minutes on a private repository; the owner made the repository public, and widened the step to the full walk (decision 64).

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/reference/how-the-move-goes.md`, what a job of their own needs. Follows step 3.

## Tried

None.
