# 300. A program does the routine part of a move

- State: Done
- When: Now
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 28

## What we agreed

Stage 3 moves 192 pieces out of the old folder into thirteen parts, in 35 moves. Every move repeats the same routine around the real work:
a piece is cut out of its old file, it is deleted from the old place, a note says which new piece answers the old name, the Studio is built again, and the list of where every file went is brought up to date.

A program does that routine, the same way every time. The worker does what needs judgement: it writes the piece as TypeScript, with its types, in its new part.

It is built once, in stage 3, and used in every later stage that moves pieces.

It is tried first on the smallest part, "Figures and dates" (steps 30 and 31, 12 pieces). Only if that goes well is it used for the other twelve parts. If it does not help, the moves are made by hand as planned, and the program is taken out again.

## Why you want it

The doors of stage 2 were slow by hand and fast once a program wrote them. The routine of a move is the same 192 times: by hand, one of them is forgotten some time, and a move breaks without a word.

## Good looks like

- One command does the routine of a move for the rows a step names, and says in plain words what it did and what it could not do.
- It changes nothing it was not asked to: a file it does not name is the same after it, byte for byte.
- It refuses, with a sentence that says why, where a piece cannot be cut out cleanly. It never guesses.
- A move made with it passes the same checks as a move made by hand: the old Studio's checks, the guard of the tiers, the bridge's check, a reviewer who did not build it.
- Tests hold it, and fail without it.
- `docs/reference/how-the-move-goes.md` says how a move is made with it.

## Ifs and buts

- It moves nothing of the Studio by itself: this step builds the program and its tests, and tries it on copies. The first real move is step 30.
- A piece it cannot handle is moved by hand, and the reason is written on that piece's step.
- Every later move relies on it: it is reviewed as hard as the check of the doors was.

## Not included

Writing a piece as TypeScript: that stays the worker's. Any change to what a person sees.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

29 December 2026: "do it", to a program for the routine part of a move as the first step of stage 3. The same day: "Do not propose anything that puts the entire stability at risk."

### Agent understood

A tool for the 35 moves of stage 3, tried small first, that can be dropped without harm.

### Options and advice

Advised: build it first and try it on the smallest part. Every move still passes the same checks and the same review, so it does not lower what protects the Studio.

### Turned down, and why

Moving all 192 pieces by hand from the start: the routine is the same each time, and a slip in it breaks the Studio.

### Still open

None.

## Reference

`docs/reference/how-the-move-goes.md`, "How one part moves" and "How a part is put on the bridge". The tools that exist: `tools/bridge.mjs`, `old-studio/engine/scripts.py`, `old-studio/engine/doors.py`, `tools/check-tiers.mjs`.

## Tried

29 December 2026, by a reviewer who did not build it, in four looks. Pull request 91.

About thirty tries on small copies to get a wrong cut past the program. What got through at first is refused now, or the page answers as before: a function compared, taken off or read as text across the cut; a name hung too late;
a value set or read while loading; a stretch that begins inside a note; a strict script; a name of the page's own. Fourteen gaps in all were found and mended in the same pull request, each with a test that fails without the mend.
A file two made scripts share: one that remembers something is refused, a plain helper goes on and is named. Twenty-five small files, each run with one copy and with two, are judged rightly.
Rows 2 and 9 of step 30 were cut, written as TypeScript and carried on a copy: home, two slides, the presentation, three dashboards and two downloaded files are `main`'s in every element, with no error.
It changes nothing it was not asked to: a dry run and a second run change no byte, and a page build that broke off was put back whole. Eight faults planted in the program: six turned a test red at once, the other two do since the mends.
The built Studio of the pull request is `main`'s, byte for byte; only the step's four files differ. GitHub ran the old Studio's unit checks: 208 of 208 files, none new red; four known ones were red beside others and right alone.
Known limits, said on the page "A move with the program": as the plan's lines stand it cuts 16 of stage 3's 164 stretches, 60 wait for the worker to give the lines, 88 are refused; of step 30's ten rows only 2 and 9 go the whole way.
Old checks that load one old script alone turn red when a piece leaves it; each such move needs its "Check behind" line. Two contrived forms of a shared file that remembers are not seen.
Not tried: the editing screen in a browser after a cut, and the carrying of a piece of the editing screen or the chart engine. The first step that carries one has its reviewer open that screen.
One red of 274 tools tests was seen once by the builder in twelve runs and its name was lost; the reviewer did not see it in seven runs. Who sees it again keeps the log.
