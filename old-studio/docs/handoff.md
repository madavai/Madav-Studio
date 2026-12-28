# The status page of Madav Studio

One page for everything, for the one coordinator. At most 150 short lines (the owner, 25 December 2026).
What stood here before, word for word: `docs/history/status-page-2026-12-25.md` (called "the long page" below).
The order of what is left: `docs/plan-next.md`. The list: `tests/points.json`. The owner's page of it: `docs/points.md`.

## 0. The state on 28 December 2026, 06:24 UTC
**Coordinator: the twenty-second**, `session_01R7sWUMReqX6dfR2455aK6p`, branch `madavai/confident-cerf-f5vsh8`, started by the owner by hand, depth 0 of 8: it can start its workers and its successor
  itself. The twenty-first has stopped (05:43 UTC); nothing of it is left open. After a compaction a handover is due at once (604).
**The build of `docs/plan-next.md` is approved (the owner, observation 582)**: rounds 1 to 8 in their order, all 281 points, no step added; he is not asked again (587).
**At most five sessions of the build at a time (591)**, reviewers and joiners counted, the coordinator beside them; one that is not working is archived at once, so his list shows those at work alone.
**No point is added until all 281 are finished. What is out of the scope is not built and not looked at**: the 109 rare ones that wait, the 60 he rejected, the ideas for later (582).
**The owner looks in now and then (last on 27 December, 15:20 UTC)**, his words of observations 527 to 563 and 580 to 612 are in force. Until more is written:
1. Nothing waits for an answer: the recommended option is taken, marked "To review" in the tracker, and the work goes on.
2. Never without the owner's own yes: a change of `CLAUDE.md` or `AGENTS.md`, a size limit raised, something built taken away.
3. **A coordinator hands over at the next clean point from 60% of its context on, without asking (584, 592)**: the skill `handoff`. Look at `context_usage` (`get_session`) at every merge. After a
  compaction `.claude/after-compact.md` comes before anything else.
4. **When to merge is the coordinator's own decision (observations 534 and 539): "You have the ownership."** Never asked again. If auto mode refuses one all the same, say so in one line, never do it
  another way, and work on.
5. **He is written to only at a merge or when a session has completed its step (551, 593)**, short: what is done, how to check it, the links. Nothing in between, no question of a worker, no run.
**The score**: 750 points done, 243 left, 109 rare that wait, 60 left out by the owner.
**His standing order for this and every later coordinator (559, 561)**: what is not right first (rounds 1 to 3 of `docs/plan-next.md`), the same behaviour everywhere second (4), new features last (5
  to 7). 30 rare faults with a wrong result are taken in, at the end of round 1.
**Tracker and plan page say the same, in four sections (560, 563)**: Done, Work in progress, Next steps, Not part of the scope; what was decided for him stands in the tracker's workbook alone, so
  what is "To review" is told him in the chat. The list ends at F757 (545).
**The app on `main`** and on the Studio link: fc390e96 (R-Total-3, #1481, 28 December 05:37 UTC).
### What comes next
0. **"Follow the sequence of the plan. Until we fix all sessions of wrong results, no going to steps 2 and 3" (609).** Over everything older that let steps of rounds 2 and 3 run beside round 1. At
  most five sessions, reviewers counted (607): a builder that is ready is archived and its reviewer takes its place.
0. **"Pause everything" (612, 06:20 UTC): nothing runs, nothing starts, no reminder is armed, until his word.** Not the evening's unit suite either (due since R-Read-2, R-Read-3 and R-Total-3).
0. **When he says so**: first R-Form-3, then the four paused steps, each woken (`unarchive_session`, `send_message`); then the rest of round 1 in its order, at most two at a time on the data source's
  code (597): R-Rare-F2, F3 (after R-Form-3), F4, D1, D2, D3, D4, by `docs/briefs/R-RARE.md`. When round 1 is in: every finished point and the full test, then round 2.
0. **The mends of the full test (`docs/briefs/FULL1-MENDS.md`) stand in no plan and wait for his word**: proposed at the next merge.
0. **Since 27 December, 15:40 UTC (597, 598), over all else: the first part of `docs/briefs/ALONE.md`.** Rare faults hold no step; at most two looks; one run, made once; the whole suite once a day on
  `main` (evening); at most two steps on the data source's code. Never a sixth session (588, 591).
1. **Every step of the list is built, the new data-source steps too, and he is not asked again about a step (587)**: what a row said to ask is decided by the recommended option, "To review". The
  thirty rare ones, 11 parts: `docs/briefs/R-RARE.md`.
2. The rules for a step (552): one to three points; from `main` alone; one sent back with over half its context used goes to a fresh session; a worker never changes what an older check expects, its
  reviewer decides in a comment (`Check behind: ...`), or the merge is refused (#1384). A session's name says what it does now (555). Reviewers read `docs/history/audit-2026-12-26.md` first.
### Waiting for the owner
- His word on the mends of the full test. It runs again when round 1 closes. `AGENTS.md`, "Reviewer", still says that any wrong figure sends a step back: a sentence for his yes, with the three below.
- A yes to three sentences for `CLAUDE.md` and `AGENTS.md` from LS1, and to the line on `node tools/points.js all` (the long page, 0b).
- Does the Brenvo example show on the Studio link? Only he can see it. What the tracker marks "To review", and the approval once a round (`python3 tools/points-list.py --round`): never asked yet.
- B35, a link to a view, is greyed on the Studio link; it works at dtckit.pages.dev. Parked by the owner until all is finished: the repository's name, its
  folders, TypeScript (526).
## The short list of the handover
Handed over by `session_01R7sWUJf2gAAVC956cffUj7`. What this page held before: `docs/history/handover-coordinator-21-2026-12-27.md` (its first part, whole; then the first parts of those of the
  twentieth, the nineteenth and the eighteenth, `docs/history/handover-coordinator-20-2026-12-27.md`, `-19-` and `-18-`).
### The sessions that run
**Archive each the moment it is done (591)**; `unarchive_session`, then `send_message`, wakes one. **`interrupt_session` counts there as the owner's own stop**: the session goes on only at his word,
  so look 15 minutes after each start (`get_session`: REQUIRES_ACTION is a prompt nobody answers).
- **R-Form-3** (F462, F625, F688), #1504, 892750ab, `claude/step-r-form-3`, its brief `R-Form-3.md`, 10265 to 10267: `session_01R7sWUNUSYrECbcEcgY58aC`, **paused at 06:20 UTC (612)**. F462 and F625
  built and pressed, F688 half built (`site/` not built for it, no press). My answers had not reached it: (a) to (d) as it recommends; crumbs of a sum (=0.1+0.2-0.3) stay 0 as on `main`; the CSV with
  sixteen digits it found (F282) is to be pressed, since such a column must come back as figures or say so; `FNS.SUM` over days is R-Rare-F1's.
- **Paused at 06:02 UTC on his word (611), pushed and archived**, by `docs/briefs/R-RARE.md`; "Paused by the owner" in each pull request says what is built, what is not and what is asked:
  - **R-Rare-F1** (F274 F276 F307), #1501, 6fcfb642, `claude/step-r-rare-f1`, 10276 to 10278: `session_01R7sWUKRDk1JfibfMvESX83`. Rules built, not pressed; my answers stand in the pull request.
  - **R-Rare-C1** (F271 F303 F304), #1500, 9898dae7, `claude/step-r-rare-c1`, 10279 to 10281: `session_01R7sWULC2Gh58DnzFtCbGQH`. Nothing built; F303 is right already, F304 stands, F271 did not fall
    in 4 runs of 20.
  - **R-Rare-C2** (F285 F305 F644), #1499, a5a1074a, `claude/step-r-rare-c2`, 10282 to 10284: `session_01R7sWUMo3Dj6dU4aX5i1RDt`. F644 written, not tried; F305 is right already. My answers (06:02
    UTC): a, b and c yes; what is KEPT stays the value, only what is said changes; a grouping that only looks like months stays as on `main`.
  - **R-Rare-C3** (F208 F415), #1502, c857797c, `claude/step-r-rare-c3`, 10285 and 10286: `session_01R7sWUJKf6w3YapYdyoedyJ`. Nothing built; four questions in its `docs/briefs/R-Rare-C3-paused.md` on
    that branch, to answer first.
- **Stopped at 05:53 UTC on his word (609), archived**: the workers of L-Words, L-Table, W-Daily-P and W-Daily-B1, five minutes old, nothing pushed. They begin afresh when round 1 is in; their
  decisions' numbers stay theirs.
- Each then has a reviewer of its own (one look, the run at once, a last look at the mend). Every other worker and reviewer is archived.
- **He watches the list of sessions**: one beyond what he named is told him with its reason. He wants to hear at once when a step he waits for is in (the twenty-first, 28 December).
- **#1492** (28 December, "Create with Madav asks the person's own model in Madav") came to `main` from another session of the owner's, on his yes: not a step of this plan; it is on the link with
  R-Total-3.
- **Architecture** `session_01R7sWUM12kbxW4A6BTXovUQ` is the owner's own (observations 535, 537), so is "Trading Agents rebuild" (another project): **left alone**, not counted. What a point that
  works in part lacks: `docs/history/check-points-1-2026-12-26.md`, "The last word".
### Decided for the owner since the last handover
- In the tracker's workbook as "To review", with the reasons: thirty-three rows of 27 and 28 December; new since the last handover the fourteen of R-Behind, R-Form-2, R-Read-1, R-Filter-3 and
  R-Twice, the one of R-Read-2, the three of R-Read-3 and the four of R-Total-3 (told him at each merge).
- **What every later join must hold**: any way a source is read begins with `pgBare`, then `pgChose`, then `pgNoted` (8118615090); `pgThence` stands at the end of whatever keeps a source, its Undo
  too; `pgTurn` before `pgBare`, `look.per` aside with its reading (R-Read-1); `source.adds` belongs to the rows it was asked of (`pgAddsAt`, R-Twice); after Add a formula lives on by `stoodFm` alone
  (R-Form-2); a list of single rows asks `PORTAL.figures.each` whether it shows a column (R-Total-3); lines that repeat the names go before `twoHeads` and `asRow` are asked (R-Read-3).
### Faults found since the last handover
None with a number: the list ends at F757 (545). **The full test of 27 December found three in the app, all older than the day: `docs/briefs/FULL1-MENDS.md`, the first step to propose to him.** Named
  by reviewers, on `main`, **not built (582)**; word for word in the history files (20: up to 14:30 UTC; 21: after it) and in the comments. New from R-Twice (#1454): a sum without a word under the
  lower table of a workbook is counted; two tables side by side: the line says 5 rows for the table that is not counted. From R-Read-1's second part (8128656708): three tables on a sheet, two
  pressed, then files with one table each in the order B, C, B, A and one with all three: the whole sheet is counted until a table is pressed again. From R-Total-3 (8135256430), a wrong figure on
  `main`: a table tile with "Largest only" and a second measure leaves "All others" empty for it and its Total too small; the downloaded page is right. From R-Read-3 (8137949048): a list of words
  without names whose first row stands twice leaves the second out (said, Count them brings it back); a text file with page titles kept before and saved again keeps its later titles as rows until its
  next file. From R-Total-3's mend: a filter "the largest by Paid each" ranks by the rows' figures added up, as before. From R-Read-2 (8134104555): a heading of one letter over single letters, beside
  a heading that is a figure and under a bare title, is asked about although it was read right (the lit answer is right).
## 1. What holds everything
- **The plan**: `docs/briefs/dive/plan.json`, made into `docs/plan-next.md` by `python3 docs/briefs/dive/plan.py <folder>`. It fails when an unfinished point has no place, or two.
- **The list**: `tests/points.json`, never a second one. A wish of the owner: `python3 tools/points-list.py --find` first, then `--new` or `--change`; the answer names the number, new or changed.
- **The tracker**: `docs/briefs/dive/track.json`, made by `docs/briefs/dive/track.py`. He looks at it (27 December): brought up to date and published, with the plan, **whenever a step starts, passes
  or changes hands to a group**, not only at a merge (`where`: `pass`, `check`, `build`; `work`; `decided`). In the chat a "group" is said as "the steps that go onto your link together". **Both links
  go out in the same minute as the start, before anything else (608).**
## 2. Not in the plan
- **Documents**: the owner's plan is approved and on `main` (#1143, 08:21 UTC, `docs/documents-plan.md`). **Not started**: it waits for the data topic, the fixes and the owner's "start building".
- Boards (#1012, #1014) and Pages (`docs/boards/9-pages.md`): kept, nothing decided, nothing built. #937: every line is on `main`; to be closed.
- Left out for good, and answered before: the long page, sections 2 and 3.
## 3. How the owner wants the work done
The rules are `AGENTS.md` and `CLAUDE.md`. Beside them, in force (the owner's words in full: the long page, sections 0b and 3):
- `docs/briefs/dive/done.md`: what good looks like is written before the build, and somebody who did not build it presses every point.
- Stability first: nothing merges without its reviewer's "passes" (`docs/briefs/REVIEW.md`). One session does one step.
- Every piece of work is a session the owner can see. The coordinator runs no build, suite or walk itself.
- New sessions run on Opus 5.6 at high effort, until the owner's next notice.
- **For steps started from now on (552)**: one to three points a step; never begun from a branch not on `main`; one sent back with over half its context used goes to a fresh session.
- One message a merge: what was accomplished, how to check it in the app's own button names, the Studio link, the tracker, the plan.
- Help and the how-tos follow every step. Everything the owner says is written down at once (`docs/observations.md`), before the work goes on.
- The form of every plan and list shown to the owner: `docs/briefs/dive/plan.html`.
- Real names of the test workbook and of screenshots: never in an artifact or a picture.
## 4. Where things are
- **Studio, the one link**: https://claude.ai/artifact/Aax6Bst47hAqyW7jURwpvX (slug `4d9fbe0f-7bdb-4670-bc9c-b82cdabaf60c`). Live version `1798436274-8adf`, from fc390e96; `example/brenvo.v`
  be4bea5bb5f176f5.
- **The tracker**: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`), `1798438858-c12b`.
- **The plan**: https://claude.ai/artifact/KRGfZkA9eLbfyL6wkvBpHP (slug `9528000d-2f64-401f-b5e6-70cdf88d8a12`), `1798438860-35b9`.
- **The owner's design system**: https://claude.ai/artifact/4MQbcDxZQM8wsPBNPEFqpu (slug `1b24d556-5fc6-446a-8c03-e69e764ddb9a`).
- **The web address**: https://dtckit.pages.dev, behind its sign-in; it follows `main` by itself.
- `portal.config.json` still names an old link: a worker's step that builds brings it up to date.
- **The owner's test workbook**: `private/owner-workbook/` (its `README.md`). Where a reader or a figure changes: `wb.sh` (cells) and `own.mjs` (`node own.mjs <worktree> <the workbook>`, main beside
  the head: what the charts count, counts alone).
- Safe copies of older branches, mocks, histories: the long page, section 4.
## 5. Numbers
- No new fault is numbered (observation 545); the last is F757. The next observation: 613 (564 to 579 stay unused). `last` in the list knows the others.
- F254 stays open, its press out of date since OP1c: an opened file's slide with six pictures, the layout with three figures, cuts the first picture to a strip (on `main` before for other slides;
  `roomy` in layouts.js).
- Decisions: data 10200 to 10286 given out, the next free 10287 (the block to 10399: `docs/adr/index.md`). Before: 10196 to 10199 (FF1, FF2, FF3), 10195 (FL2 10171 to 10180, OUT 10181 to 10188, FM2
  10189 to 10194, RD1 10145 to 10154, VF2 10155 to 10162, FL3 10163 to 10170; CP1b 10135 to 10144; DY1 10130 to 10134; 10130: =C2="5 Jan 2026" over 2026-01-05 says TRUE, to review), slides 6157 to
  6162 given out, the next free 6163 (OP1d 6153 to 6156, SW2 6137 to 6144, BK1 6145 to 6148, LN1 6149 to 6152, OP1c 5985 to 5989; PN2d 6127 to 6136; PC1a 5915 to 5921, PC1b 5922 to 5929; HF13 6123 to
  6126). Given out before: `docs/history/status-moved-2026-12-26.md` and the long page, section 5.
- The page before the first screen: 6,070 KB on `main`, ceiling 6,430; the owner alone raises it. `docs/briefs/dive/scripts/size.py <ref>` measures a head.
## 6. How a merge runs (the owner, 25 December 2026, observations 528, 534 and 536)
1. **Each step goes in by itself (595), until the owner says "testing group": `docs/briefs/ALONE.md`.** Its reviewer's session makes its one run after the review: the whole suite and the points of
  the parts touched; every finished point once at a round's end (594). One merge at a time. Lost work that is ready goes first.
2. **A step goes back only for a wrong figure, lost work, or something that worked before and is broken now.** A smaller find outside the step is left alone (observation 545); a point that works in
  part stays open there. Back three times for one thing: a rule first, or cut.
3. **Each reviewer compares the step's change before and after, presses what met, and answers in three lines: does it hold; what differs; what to watch.** The coordinator reads that answer, never the
  full change and never a transcript. A session's state: `get_session`. A comment: by its number.
4. It holds: `docs/briefs/dive/scripts/land.sh`, pinned to that head (by squash). The owner's workbook before, where figures or names change.
5. Then the Studio link (`index.html` from `.artifacts/dtc-portal.html`; `get_artifact` before each publish), `landed.py`, `tracker.sh`, `plan.py`, this page, the one message to the owner. The
  builders and their reviewers are archived.
6. No documents are merged while a group is joined, unless git joins the two with no conflict (`git merge-tree`). A builder leaves `docs/points.md` as `main` has it.
## 7. Known to be red
**The full test of 27 December, on `main` 010c35e0** (`docs/briefs/full-1-a.md` to `-e.md`): the unit suite, 211 files, green (test_members, test_says, test_notices, test_split, test_twotabs,
  test_records and test_panel_pictures can fall under load, right alone). Of 519 presses the unfinished D10, D11 and F254, and F516 (the check). Of the walk's 556 blocks 15 are red, alone too: 13 the
  check's (header lines 1034, 1070, 1366, 3486, 6070, 8526, 14533, 15178, 24715, 25528, 34355, 34621, 37432), two the app's (13789, by turns; 43807, BU1). All stand in `docs/briefs/FULL1-MENDS.md`.
  FX23 goes red by turns (#1429). Right alone, red now and then when the machine is busy: P19, F263, F333, F345, F346, F348, F631, V16, V22, EN5, V8, the walk's TH-B, `check-twotabs` (F754). A run of
  the points: two or three at once, not four. A number with F keeps the state "work" when it is finished: `track.json` says so.
## 8. For whoever takes over
Read this page, its history file (its first part), `docs/plan-next.md`, `AGENTS.md` and `docs/briefs/dive/done.md`; then the skill `handoff`. The line to paste: "Take over as the coordinator of Madav
  Studio (repository `DTCKit/DTCKit`). Everything stands in `docs/handoff.md`." Then: `python3 .claude/hooks/handover_lock.py --arrive`, a report to the session named under "Coordinator", and nothing
  started or merged until that one says that it has stopped.
## 9. For the owner alone
Backup and Restore between the two links, the store's one command at the host, two tries of the owner's own: the long page, section 9.
