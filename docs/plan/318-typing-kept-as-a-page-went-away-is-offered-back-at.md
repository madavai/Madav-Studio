# 318. Typing kept as a page went away is offered back at once

- State: Wish
- When: Later

## What we agreed

When a person's typing is kept because the page goes away while the browser's store is busy, and another window still holds unsaved typing on the same source, the kept typing is not offered back ("You have changes that are not saved") until that other window has gone too.
Then it is offered, with both typings: in what was tried nothing is lost, it comes late. This step offers it at once.
The cause: `old-studio/templates/ingest.js`, about line 1451, calls `beside` where `nextTo` is meant; the call throws and the next line swallows the error.
Found on 1 January 2027 by the worker of step 50, by reading, and seen in a browser on `main`'s build: two windows on one source, the store held busy for four seconds. The move did not cause it and carries it as it is.
Not tried: the first window saves instead of closing, so the source changes under the kept typing; a browser that clears its store in between. Not read back to the owner yet.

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

The worker of the first move of Keeping found it while it read the lines that keep unsaved typing, ran the faulty call, and then showed it in a browser.

### Options and advice

### Turned down, and why

(so that nobody proposes it again)

### Still open

(each question without an answer; "None." when all are answered)

## Reference

(files in docs/materials/, and other steps)

## Tried

(who tried it, who is not its builder; the date; what was done and seen)
