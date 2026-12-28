# 284. The old Studio's unit checks run on GitHub's machine

- State: Wish
- When: Next
- Stage: 2. The knots are opened

## What we agreed

(not agreed yet: the owner sees where it is placed first, decision 58)

The old Studio's 208 unit check files that test the app run by themselves on GitHub's machine for every pull request, as a job of their own beside the gate.

Today they run only where a session runs them: they take 50 minutes and need a browser, so the gate cannot hold them.

## Why you want it

Every step of the move is proven by these checks. Run by a machine each time, none is forgotten and none is taken on trust.

## Good looks like

- A pull request shows the job's result, with every red check by name.
- A skipped check is counted as not passed.
- It knows the red ones of `tools/old-red-known.json` and fails only for a new one.
- It ends in a usable time: the files are split over several machines if one needs more than an hour.

## Ifs and buts

- GitHub's machine lacks something the checks need (Python 3.13, Node 22, Playwright 1.63.0 with its Chromium, LibreOffice): the job installs it, each at one exact version.
- A check falls only because the machine is busy: it is run again alone, as `tools/old-red.mjs` does, and listed as such.

## Not included

The walk in a browser and the pressed points: they stay with the full walk at the end of a stage.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: the step 3 the owner agreed says "The quick ones become part of Madav-Studio's own gate"; the unit checks did not fit there.

### Agent understood

What step 3 could not put into the gate, proposed by its reviewer and its coordinator as a step of its own.

### Options and advice

Proposed place: stage 2. The knots are opened, beside its first steps: the sooner it runs, the more steps it proves.

### Turned down, and why

None.

### Still open

Where it is placed: the owner sees the sorting before anything is mended (decision 58).

## Reference

`docs/reference/how-the-move-goes.md`, what a job of their own needs. Follows step 3.

## Tried

None.
