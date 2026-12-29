# 284. The old Studio's unit checks run on GitHub's machine

- State: Done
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

29 December 2026, by a reviewer who did not build it. Pull request 62.

Two jobs on GitHub. "old studio" runs the old Studio's unit checks by itself for every pull request; "full walk" is started by hand and runs everything, split over many machines, with one job that adds up.
The split was read from the machines' own logs of one full walk, not from its sum: 208 unit files, 559 runs of the walk and 240 of the app page, each exactly once. The 523 points: by the sum's count.
The programs were broken on purpose in a copy, ten ways (a part lost, a missing, doubled or short count let through, a new skip or a new red called fine, no stop for a hang): the tests fell each time.
Planted through the real programs, every one red: a red check, a skip of a check, of a class and of a whole file, an empty file, a file that cannot be read, a hang, a missing part, a broken result, a machine that ended badly.
On GitHub a planted red and a planted skip were red and named, and a machine without a result made the run red. One run that is green although a machine failed was whole after that machine ran again: no false green.
The workflows may only read, ask for no secret and never use `pull_request_target`. The changes of `tools/old-red.mjs`, `tools/old-walk.mjs` and the guard's list were decided in the pull request, as the guard asks.
Measured, three runs each: the unit checks of a pull request 14.1, 14.8 and 13.2 minutes (55 to 65 in a session); the full walk 20.4, 20.6 and 20.5 minutes (about six and a half hours in one session). `docs/pages/checks-on-github.md`.
Not tried: a pull request from outside, the button itself, a hang on GitHub's own machines. Red now and then, each a step for later: steps 287 and 294 to 299.
