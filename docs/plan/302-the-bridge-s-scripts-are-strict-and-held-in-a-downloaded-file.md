# 302. The bridge's scripts are strict, and held in a downloaded file

- State: Done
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

29 December 2026, by a reviewer who did not build it. Pull request 101.

Strict or not before the move was read in the old files: 18 were strict; `exact`, `filters`, `filterways`, `homeplan`, `pivot` and `stamp` were not. In those six every moved line was read: no `this`, no `arguments`, no `eval` or `with`, and they write only to what they made themselves.
The old lines, `main` and the new scripts were asked the same, in three built pages, with odd and frozen values too: 434,658 questions, 128,376 of them to the six. No answer differs from the old lines: the same value, or the same kind of error.
Against `main` only `level` and `terms` differ: both stop with an error again, as the old lines did. All that the 29 made scripts hang is the same as on `main`.
"use strict" stands first inside each made script's own function, in all 29, in the built files and in the viewer's text; the next script in the same file stays as it was. Taken out, put before the function, or left out by the builder: a test is red each time.
A protected figure: with the ledger's own text, a planted write stops with "Cannot assign to read only property"; in the loose script it was lost without a word.
The check of downloaded files: 68 changes to the real list and page, one at a time: 48 red, each naming both scripts; the 19 that stayed green were looked at and are right or are the limit below. `datarules.js` and `filterways.js` are rightly left out of a download.
Two moves that met, the real case of pull request 95: `--write` and `--check` are red and name the lost names; with `--with` the result is today's list and page, letter for letter. `main`'s old tool had passed the same case with 13 names, silently.
Built fresh: 29 made scripts differ from `main`'s by one line each, 22 of 115 files in `site/js` by that line only, `index.html` and `sw.js`. A source kept under `main`'s build opens with the same figures and nothing said.
Beside `main` in a browser, in English, French and Spanish: home, a dashboard with all 107 living blocks, a filter, a dive, a slide with a table of figures, dates and formulas, presenting, a formula cell edited, both downloads, the formula help card: the same words, no error.
A browser without the newer functions opens the page.
All 176 old check programs: 6,722 right answers on both builds. Six blocks of the walk and 38 pressed points right. No older check changed. GitHub: 208 of 208 unit files, nothing new red; five known ones red beside others and right alone.
A limit, accepted by the coordinator: for names of the old Studio the check says "stands after" only where both scripts are carried the same way, because `exact.js` always stood after `blocks.js` in a downloaded dashboard.
So a handed script that asks an old moved name while it loads is not seen (tried: the check stayed green and a downloaded dashboard stopped with an error). No script does so today; whoever writes one opens a downloaded dashboard.
Not tried: the other blocks of the walk the moves named (the builder ran 58), dark and phone width, the full walk.
