---
name: full-walk
description: Run the one full browser walkthrough of a session, a section or a round, on the built page and on the published artifact, plus the empty start, and fix what it finds before the handoff. Use once, by role (a direct session before it closes, a coordinator when a section or round closes, a walkthrough session as its work, a worker never), or when the owner asks for the full walk; never for a single change (that is check-step).
---

# The full walk, once at a close

The owner's rule (`AGENTS.md`, "Direct session", "Coordinator" and "Walkthrough session", 8 December 2026; chosen
"once at the end of a session"): one full walk on the page and the published artifact runs on everything merged since the last one,
and what it finds is fixed before the handoff. Who runs it, and when, by role:

- **A direct session** runs it once, before the session closes.
- **A coordinator** has it run once, when a section or round closes, then gives the complete list of what was completed.
- **A walkthrough session** runs it and reports what it finds to the coordinator, who hands each fix to a worker. With no
  coordinator it fixes what it finds itself, and reports to the owner.
- **A worker** never runs it: only its step's targeted checks (the skill `check-step`).

1. **Build and test**: `python3 -m engine build`, `python3 -m unittest discover -s tests`, `python3 tools/tokens.py --check`.
2. **Publish** the artifact (the `publish` skill) and read the served copy back. A coordinator that does not hold the one link asks the one that
   does; a walkthrough session walks what is published and asks its coordinator to publish; a worker never publishes.
3. **Three walks at once** is the quickest full check, about 25 to 30 minutes each: the page, the served copy, and the empty start.
   Start each detached with **its own `TMPDIR` exported in that same command**:
   ```bash
   D=<scratch folder>; mkdir -p $D/t1 $D/t2 $D/t3
   export TMPDIR=$D/t1 && setsid nohup node tools/check-served.js site/index.html > $D/walk-main.log 2>&1 < /dev/null &
   export TMPDIR=$D/t2 && setsid nohup node tools/check-served.js <served copy> > $D/walk-served.log 2>&1 < /dev/null &
   export TMPDIR=$D/t3 && setsid nohup node tools/check-start.js > $D/walk-start.log 2>&1 < /dev/null &
   ```
   In a chain `A=x && cmd1 & cmd2 &` only the first job sees `A`, and a log path built from an unset variable lands at `/`.
   (`npm run check:browser` and `npm run check:start` run the first and the last alone.) Main company only.
4. **The served copy** is the head line the artifact service adds, then `.artifacts/<artifactFile>`, then `\n</body></html>`;
   compare its size or a line of its content with the local file before walking it.
5. **What it finds is fixed**, by role. A direct session fixes it. A walkthrough session with a coordinator reports it, and the
   coordinator hands each fix to a worker; with no coordinator it fixes it itself and reports to the owner. A coordinator that has
   the walk run hands each fix to a worker. Each fix is checked with `check-step`, and the failing blocks run again until they pass.
6. **Then the handoff**: `docs/handoff.md` brought up to date, merged (`merge-and-report`). What follows, by role: a direct
   session says it is time for a new session; a coordinator hands over by its context window (the skill `handoff`).
