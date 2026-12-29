# 302. The bridge's scripts are strict, and held in a downloaded file

- State: Building
- When: Now
- Agreed: 29 December 2026, "First"
- Stage: 3. The ground is drawn out
- Waits for: 33

## What we agreed

The bridge lets a moved piece answer under its old name. Two weak spots were found in it by the reviewers of the first moves. Neither has caused a fault.

1. A script the bridge makes is not strict, though the old scripts are. So a write to something that may not be written passes without a word where the old code stopped with an error. Every made script becomes strict.
2. Nothing quick notices when a made script is no longer handed to a downloaded file while the script that asks for it still is. A check holds it.

It is built alone, before the next moves, right after "Words" (steps 32 and 33) is merged: it changes every script the bridge has made so far.

## Why you want it

A wrong write in a moved piece must fail loudly, as it did in the old code, and a downloaded file must never miss a piece it needs.

## Good looks like

- Every script the bridge makes is strict, and a test fails when one is not.
- A moved piece that writes to a protected figure stops with an error, as the old code did.
- The build is red when a made script is missing from a downloaded file that carries the script asking for it.
- The Studio behaves as before: every answer of the moved pieces is the same, but for the cases where the old code stopped with an error and the made script went on; those stop again.
- The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").

## Ifs and buts

- A moved piece turns out to need the loose way: it is named, it stays as it is, and the reason is written on this step.
- A check that passed before fails: the step is not accepted. The check is never changed by whoever builds.

## Not included

Shortening a made script. Any move of a piece.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

29 December 2026: "First", to the safety step for the bridge before the next moves (decision 81).

### Agent understood

A mend of the move's own tool, small, built alone, reviewed like a move.

### Options and advice

Advised: first and alone, because every move adds made scripts. The risk named to the owner: it changes all 13 scripts the bridge has made so far.

### Turned down, and why

The moves first: the change would touch more scripts the later it came, and a wrong write in a moved piece would go unseen until then.

### Still open

None.

## Reference

The pull requests of steps 38 (96) and 32 and 33 (95): their reviewers' reports. `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `apps/bridge/test/what-a-browser-needs.test.ts`.

## Tried

None.
