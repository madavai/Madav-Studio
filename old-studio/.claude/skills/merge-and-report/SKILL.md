---
name: merge-and-report
description: Deliver a checked build: commit with site/, push the branch, open the pull request into main, merge it and report, by role (a direct session merges on the owner's word, then gives the complete list and the next steps as a selectable prompt; a coordinator merges after its own review, then gives one short summary; a worker never merges). Use when a build has passed its checks (check-step) and when the owner says the build is good or says "push".
---

# Merge and report

The owner's rules (`AGENTS.md`, "Direct session", "Coordinator" and "Worker": who merges, who publishes and what is said after;
`docs/reference/checks.md`, "Push and merge every finished build").

1. **Ready**: built, the unit tests and the checks of what changed passing (`check-step`). A direct session has published it as the artifact; a coordinator has the
   link updated after the merge.
2. **Commit** with `site/` built (a fresh clone opens without running anything). No model name in a commit or a pull request.
   Before the merge, delete the step's own scratch pictures and files that nothing reads (the owner: "Always keep the Git repo clean";
   `docs/reference/checks.md`, CL1's cleanup); never anything of Norvelo, the fictional company.
3. **Push** the branch (`git push -u origin <branch>`), open a pull request into `main` (`gh api`), and say it is ready to test
   and where: the artifact's link and the branch's preview address. Do not start or wait for checks on GitHub: the workflow runs
   only when started by hand. Where the session cannot open or merge the pull request, say so and give the compare link; say
   what to connect, do not work round a refusal.
4. **Merge**, by role (`AGENTS.md`), on the targeted checks; never wait for a full walk. A direct session merges when the owner
   says the build is good (8 December 2026: "Once I confirm the build is good, go ahead and merge it"); a coordinator after its
   own review, without waiting for the owner; a worker never.
5. **The report**, by role. A direct session gives the complete list after every merge (the owner: "Every time you merge I want a
   complete list of what you've completed"), in plain words: every feature, fix and check, what is left for the owner to do, and the
   known limits, not only the headline. A coordinator, after each merge, updates the one link and the status file and reports one
   short summary (what to try and where, a picture of a new screen); it gives the complete list when a section or round closes. A
   worker never merges and does not use this step: it reports to the coordinator.
6. **Bring the records up to date**: `docs/handoff.md` (where things stand), the observation's status in `docs/observations.md`
   ("Done, pull request N"), and the step's status and decisions in its plan, where the session owns those files.
7. **The points it finished** (`tests/points.json`): somebody who did not build it pressed each to its end. A coordinator marks them with its script
   (`docs/briefs/dive/scripts/landed.py`), which makes the owner's page `docs/points.md` anew; without it: `python3 tools/points-list.py --write`.
8. **His approval, once a round** (the owner, 25 December 2026: "Ask for my approval once per round, with one list, not after every point"):
   as a round of the plan closes, never after a point or a merge, give him the one list that `python3 tools/points-list.py --round` prints: what is done
   since his last approval, each with its number and how to try it. Ask once, as a selectable prompt: all good, or the numbers that are not. Then
   `--approve all --says "<his words>"`, or with those that are not good `--approve all --but D1,F96 --says "<his words>"`: they are open again, with his words. (Some alone:
   `--approve <numbers>`; one later: `--back <number>`.) **Approved is his word alone.** No work waits for it: build on.
9. **What comes next**, by role. A direct session ends with next steps as a selectable prompt (the question tool, recommended option
   first), and says when it is time for a new session: when this one has grown long and the work is at a clean point (everything
   merged, nothing running), never in the middle of unmerged work; one session per step of a long build. A coordinator builds on, the
   next step at once, until the owner says "I want a review", and hands over by its context window: at 60% it brings the status file
   fully up to date and carries on; at 70% it stops at the next clean point, starts the new coordinator itself and passes the
   build on, telling the owner and never asking him (the skill `handoff`). A worker does not use this step.

After a pull request merges, the branch restarts from the latest `main` for further work, with a new pull request.
