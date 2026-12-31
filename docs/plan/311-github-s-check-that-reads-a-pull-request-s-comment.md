# 311. GitHub's check that reads a pull request's comments is given its key

- State: Wish
- When: Later

## What we agreed

On GitHub, one check reads the reviewer's comment on a pull request. The step that runs it is not given GitHub's key, so GitHub sometimes refuses the reading and the check turns red though the work is right; run again, it passes. This step gives it the key.
Found on 31 December 2026 on pull request 132 (`.github/workflows/checks.yml`, the step that runs `gate.mjs --ci`; `tools/old-studio-checks.mjs`). Not read back to the owner yet.

## Why you want it

## Good looks like

(what the owner does, and what he then sees)

## Ifs and buts

(what if it is empty, wrong, very large, on a phone; "None." when there is none)

## Not included

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

Not asked by the owner: a fault found on the way, written as a step for after the move (his rule for such faults).

(the date, then his words as he said them; the newest last, none taken out)

### Agent understood

The worker of the second move of Formulas found it on pull request 132: the check was red for a refused reading (403), and green when run again.

### Options and advice

### Turned down, and why

(so that nobody proposes it again)

### Still open

(each question without an answer; "None." when all are answered)

## Reference

(files in docs/materials/, and other steps)

## Tried

(who tried it, who is not its builder; the date; what was done and seen)
