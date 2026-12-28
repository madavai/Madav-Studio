# The handover of the nineteenth coordinator, 27 December 2026

Handed over by `session_01R7sWULhHevjxiXxCoVVmS3`, written at 09:25 UTC at 58% of its context (never compacted), on the owner's words (observations 584 and 592). Depth 5 of 8.

## What the next coordinator needs beside the page

- **The first part of `docs/history/handover-coordinator-18-2026-12-27.md` still holds**, whole: the way of a merge, the scripts, the briefs that wait. What follows is new or differs.
- **What this one did, 05:53 to 09:25 UTC**: merged the last group (R-Drawn-1, R-Drawn-2, #1431) and R-Typed (#1423, the first step alone): 720 to 728 points. Four steps went back two or three times each; each time for a real wrong figure, found by a reviewer who went through **all the ways** where the builder had tried a few.
- **What helped most**: the next builder gets one rule and not the single fault, and a proof made for good that **counts every short order of acts through** (R-Filter-2: 23 acts, up to three; R-Total-2: 815,000 orders), beside the plain answer and beside `main`. Say it in every brief and every takeover from now on, before the first build.
- **Never read a session's transcript** (`list_events`): one look cost 20,000 tokens. `get_session` for one, `list_sessions` with `children` for all; archiving and waking answer long too.
- **A builder over half full is not woken**: a fresh session with `docs/briefs/TAKEOVER.md`, started on the step's branch (`source_revision` and `outcome_branch` the branch). A reviewer is woken for a second look; past half, a fresh one.
- **When `main` moves in code**: tell every running builder which files meet it. A reviewer looks first and answers "holds, before the run"; a builder takes `main` in; then the one run, once. Which steps meet where stands on the page.
- **An older check left red but not changed is not named by the lock** (`older_checks.py`, which stands in `.claude/hooks/`): ask its reviewer for the line in the first message.
- **The tracker's file keeps one form**: after a change by hand `tools/pointsrule.py`'s `keep(D, K, root)` writes it, and `python3 -m unittest tests.test_points.Points.test_the_files_keep_their_form` says so at once (else `docs2.sh` fails after two minutes). `landed.py` finds no lines in a pull request that writes them in bold: set `try` by hand. `leave(K, ids)` before a point gets a new place.
- **`docs2.sh` needs the branch on the server**: push the new branch once by hand before its first run. The first run of a new coordinator: set the scratch folder, the branch and the link in the scripts (`grep -rln "957217927035\|coordinator-19\|01R7sWULhHevjxiXxCoVVmS3" docs/briefs/dive/scripts`), `git worktree add --detach $S/main origin/main`, the light clone `$S/all`, `try3.js`, `try5.js`, `try9.js` into `$S`, the owner's workbook into `$S/owner-book`, `$S/own-main.txt` made by `own.mjs` on `main`.
- **The owner's workbook is compared** (`wb.sh`, `own.mjs`: 13 differ, spaces alone; the counts as `main`): R-Behind a4c987b3, R-Total-2 6cf6bf28, R-Filter-2 b8a5f909 (not its new head), R-Read-1 746becbf (not its next head).
- **He was told, 08:00 UTC, that per cents on every figure of a column count as the whole column, and at 09:15 that they do not** (the builder had left it out; the simpler rule was kept).
- **The Stop hook asks for a clean, pushed branch at every turn's end**: commit and push the page at once; it goes to `main` with the next `docs2.sh`.

## The page as it stood before this handover, word for word

# The status page of Madav Studio

One page for everything, for the one coordinator. At most 150 short lines (the owner, 25 December 2026).
What stood here before, word for word: `docs/history/status-page-2026-12-25.md` (called "the long page" below).
The order of what is left: `docs/plan-next.md`. The list: `tests/points.json`. The owner's page of it: `docs/points.md`.

## 0. The state on 27 December 2026, 08:06 UTC
**Coordinator: the nineteenth**, `session_01R7sWULhHevjxiXxCoVVmS3`, branch `claude/coordinator-19`, since 05:53 UTC; the eighteenth has stopped. Depth 5 of 8: the twentieth stands at 6,
  the twenty-first at 7, whose successor could start no worker: the owner starts that one by hand.
**The build of `docs/plan-next.md` is approved (the owner, observation 582)**: rounds 1 to 8 in their order, all 281 points, no step added; he is not asked again (587).
**At most five sessions of the build at a time (591)**, reviewers and joiners counted, the coordinator beside them; one that is not working is archived at once, so his list shows those at work alone.
**No point is added until all 281 are finished. What is out of the scope is not built and not looked at**: the 109 rare ones that wait, the 60 he rejected, the ideas for later (582).
**The owner looks in now and then (last on 27 December, 01:52 UTC)**, his words of observations 527 to 563 and 580 to 595 are in force. Until more is written:
1. Nothing waits for an answer: the recommended option is taken, marked "To review" in the tracker, and the work goes on.
2. Never without the owner's own yes: a change of `CLAUDE.md` or `AGENTS.md`, a size limit raised, something built taken away.
3. **A coordinator hands over at the next clean point from 60% of its context on, without asking (584, 592)**: the skill `handoff`. Look at `context_usage` (`get_session`) at every merge. After a
  compaction `.claude/after-compact.md` comes before anything else.
4. **When to merge is the coordinator's own decision (observations 534 and 539): "You have the ownership."** Never asked again. If auto mode refuses one all the same, say so in one line, never do
  it another way, and work on.
5. **He is written to only at a merge or when a session has completed its step (551, 593)**, short: what is done, how to check it, the links. Nothing in between, no question of a worker, no run.
**The score**: 728 points done, 265 left, 109 rare that wait, 60 left out by the owner.
**His standing order for this and every later coordinator (559, 561)**: what is not right first (rounds 1 to 3 of `docs/plan-next.md`), the same behaviour everywhere second (4), new features last
  (5 to 7). 30 rare faults with a wrong result are taken in, at the end of round 1.
**Tracker and plan page say the same, in four sections (560, 563)**: Done, Work in progress, Next steps, Not part of the scope; what was decided for him stands in the tracker's workbook alone, so
  what is "To review" is told him in the chat. The list ends at F757 (545).
**The app on `main`** and on the Studio link: 4fc8e729 (R-Typed, #1423, 27 December 08:02 UTC), the first step that went in by itself.
### What comes next
0. **What runs stands below.** When a session has finished, the next starts at once, never a sixth (588, 591): the reviewer of a step that is ready first, else the next step of the plan.
1. **Next, briefs written**: free from now on: R-Twice, R-Form-2; after R-Read-1: R-Read-2, then R-Read-3 (one reader); after R-Filter-2: R-Filter-3.
   **Everything on the list is built, the twelve new data-source steps too, and he is not asked again about a step (587)**: what a row said to ask is decided by the recommended option, "To review".
2. The rules for a step (552): one to three points; from `main` alone; one sent back with over half its context used goes to a fresh session; a worker never changes what an older check expects, its
  reviewer decides in a comment (`Check behind: ...`), or the merge is refused (#1384). A session's name says what it does now (555). Reviewers read `docs/history/audit-2026-12-26.md` first.
### Waiting for the owner
- The full walk, one session through the whole app: due once since the last groups went in; proposed on 26 December, 22:50 UTC, not answered. Propose it again when round 1 closes.
- A yes to three sentences for `CLAUDE.md` and `AGENTS.md` from LS1, and to the line on `node tools/points.js all` (the long page, 0b).
- Does the Brenvo example show on the Studio link? Only he can see it. What the tracker marks "To review", and the approval once a round (`python3 tools/points-list.py --round`): never asked yet.
- **Asked on 27 December**: eight sessions for five (recommended). Until he answers: five.
- B35, a link to a view: greyed on the Studio link (no address of its own there); works at dtckit.pages.dev, or with `address` in the settings.
- Parked by the owner until all is finished: the repository's name, its folders, TypeScript (526).
## The short list of the handover
Handed over by `session_01R7sWUK1PHjLKYqY82KaLGe`. What this page held before: `docs/history/handover-coordinator-18-2026-12-27.md` (its first part, whole: scripts, what was learned).
### The sessions that run
**Archive each the moment it is done (591)**; `unarchive_session`, then `send_message`, wakes one. The reviewers and builders named here are archived.
- **R-Read-1 (D88, F295)**, #1395, 746becbf, `claude/step-r-read-1`: the button holds; sent back for one shape (8116368274: lines of facts above a list with an empty column): fourth builder
  `session_01R7sWUKHZ8DkDBRwKpNtY38` since 08:57 UTC; then its second reviewer `session_01R7sWUKjRsMW8hJko1eu4pj` looks and makes the one run. The owner's workbook: as `main` on 746becbf
- **Building, each by itself (`docs/briefs/ALONE.md`)**:
  - R-Drawn-3 (C20), `claude/step-r-drawn-3`, since 08:04 UTC: `session_01R7sWUJ7bKDzxoh7srNoUAE`
  - R-Behind (F535, F531, F721), #1429, a4c987b3, `claude/step-r-behind`, ready for the third time, `main` 4fc8e729 in it: reviewer `session_01R7sWUL19RunMr4goazWmkQ` since 08:34 UTC looks and makes
    the one run; third builder `session_01R7sWUKnTBLDngmKH9byXkE`, archived
  - R-Total-2 (F459, F481), #1436, 6cf6bf28, `claude/step-r-total-2`, ready for the second time (the act on the whole column alone), `main` 4fc8e729 in it: its reviewer
    `session_01R7sWULzdh3T4yUgVQiGgBt` since 09:15 UTC looks, then the one run, or "holds, before the run" when `main` moved; second builder `session_01R7sWULaqDecCRhKchTMS9Q`, archived
  - R-Filter-2 (F492, F742), #1437, 260c9e4c, `claude/step-r-filter-2`, ready for the third time, `main` 4fc8e729 in it: a fresh reviewer `session_01R7sWUKdH3DwKrNio1BsaQ2` since 09:18 UTC looks, then
    the one run, or "holds, before the run" when `main` moved. If it comes back once more, F742 goes in alone and F492 waits. R-Filter-3's brief comes with this branch
- **Architecture** `session_01R7sWUM12kbxW4A6BTXovUQ` is the owner's own (observations 535, 537), so are "Agent hallucination loop investigation" and "Trading Agents rebuild"
  (another project): **left alone**, not counted. What a point that works in part lacks: `docs/history/check-points-1-2026-12-26.md`, "The last word".
### Decided for the owner since the last handover
- In the tracker's workbook as "To review", with the reasons: eleven rows of 27 December (R-Drawn-1 twice, R-Drawn-2, R-Read-1, R-Filter-1, R-Form-1, R-Typed, R-Total-2, F164, D95 with an empty row).
- Not in it yet, for the merge of their steps: R-Total-2: a column made a per cent before the step stays added up and says "sum", the act alone turns it; R-Filter-3: a table whose rows are the
  ranked members stays as on `main`. R-Behind: a chart whose Measure or By is changed by hand keeps its title; a second tab that presents waits until it is done.
- F684 was cut off R-Filter-2 as R-Filter-3 (no new point). His words read so: reviewers count among the five; the 30 rare faults he took in (559) are built, the five rare ones that lose work are not.
- At R-Total-2's merge: only the whole column chosen turns its total; per cents put on cells, all of them too, leave it added up and it says "sum" (09:15 UTC).
- At R-Filter-2's merge: two headings swapped by hand and a file that still means the old way: the kind goes with the column, not with the name. A press on a slide under a view that ranks counts the largest again at once (159,364 where `main` says 146,069), as a dashboard does (the eighteenth, 05:24 UTC).
- **Where the steps meet in page code**: R-Behind with R-Total-2 and R-Filter-2 (`shell/documents.js`), R-Read-1 with R-Filter-2 (`ingest.js`:
  a kind chosen by hand, a table counted, there and back); the second one takes `main` in, its reviewer looks once;
  R-Total-2 with R-Filter-2: a per cent made by the act, its heading typed anew, a Save, a newer file, one Undo (`kinds`, `look.tot`, `look.per`).
### Faults found since the last handover
None with a number: the list ends at F757 (545). Named by reviewers, on `main`, **not built (582)**; word for word in the comments:
- A list with an empty row, sorted in Edit: a row has no running total (8112331276 on #1398, the mend with one case open at 827a72c). An amount called 0.25 whose sheet shows 25% turns its name at the
  next Save, and a group that holds it says 0 (8111686137 on #1395). A goal typed as -0.5 at a person's pace is kept as 0.5 (8113202511 on #1423).
- The form EUR put by hand on a column of $ and €, then Save: added up (8110553062 on #1411, find 2). Row 2 pressed as the names adds $ and € up: in R-Read-2's brief (find 1). A chart steers only
  after its dashboard is left and opened again (8109543930 on #1414).
- **Add** over a source once misread keeps the old rows (8102266274 on #1368); most headings renamed in Edit falls back to the whole sheet (8109240785). Two older ones he knows: a downloaded page
  that names the month and leaves out the region; "then and now" that keeps showing Sales when Units is chosen.
- Groups that each start a running total of their own, sorted with an empty row between them: wrong totals (8107241324, 2). A smaller table at the left with a Total: Qty 11 for 15 until a table is
  pressed, and after a text file nothing asks any more (8108737092; for R-Read-1's session to look at). The Number of a step's rule on a slide does not use R-Typed's reader (its limit, #1423).
- By R-Read-1's builder, pressed on `main` (08:33 UTC): $20, €30, $5 with a remark under the list, any cell saved: the dashboard says 55; €7.00 typed over $10.50 is drawn $7.00 (counted as €).
  By the reader alone: a Save calls the year 2024 "2024-01".
## 1. What holds everything
- **The plan**: `docs/briefs/dive/plan.json`, made into `docs/plan-next.md` by `python3 docs/briefs/dive/plan.py <folder>`. It fails when an unfinished point has no place, or two.
- **The list**: `tests/points.json`, never a second one. A wish of the owner: `python3 tools/points-list.py --find` first, then `--new` or `--change`; the answer names the number, new or changed.
- **The tracker**: `docs/briefs/dive/track.json`, made by `docs/briefs/dive/track.py`. He looks at it (27 December): brought up to date and published, with the plan, **whenever a step
  passes or changes hands to a group**, not only at a merge (`where`: `pass`, `check`, `build`; `work`; `decided`). In the chat a "group" is said as "the steps that go onto your link together".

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
- **Studio, the one link**: https://claude.ai/artifact/Aax6Bst47hAqyW7jURwpvX (slug `4d9fbe0f-7bdb-4670-bc9c-b82cdabaf60c`). Live version `1798358609-98b9`, from 4fc8e729; `example/brenvo.v`
  be4bea5bb5f176f5.
- **The tracker**: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`), `1798358643-20d6`.
- **The plan**: https://claude.ai/artifact/KRGfZkA9eLbfyL6wkvBpHP (slug `9528000d-2f64-401f-b5e6-70cdf88d8a12`), `1798358644-c503`.
- **The owner's design system**: https://claude.ai/artifact/4MQbcDxZQM8wsPBNPEFqpu (slug `1b24d556-5fc6-446a-8c03-e69e764ddb9a`).
- **The web address**: https://dtckit.pages.dev, behind its sign-in; it follows `main` by itself.
- `portal.config.json` still names an old link: a worker's step that builds brings it up to date.
- **The owner's test workbook**: `private/owner-workbook/` (its `README.md`). Where a reader or a figure changes: `wb.sh` (cells) and `own.mjs`
  (`node own.mjs <worktree> <the workbook>`, main beside the head: what the charts count, counts alone).
- Safe copies of older branches, mocks, histories: the long page, section 4.
## 5. Numbers
- No new fault is numbered (observation 545); the last is F757. The next observation: 596 (564 to 579 stay unused). `last` in the list knows the others.
- F254 stays open, its press out of date since OP1c: an opened file's slide with six pictures, the layout with three figures, cuts the first picture to a strip (on `main` before for other slides;
  `roomy` in layouts.js).
- Decisions: data 10200 to 10258 given out, the next free 10259 (the block to 10399: `docs/adr/index.md`). Before: 10196 to 10199 (FF1, FF2, FF3),
  10195 (FL2 10171 to 10180, OUT 10181 to 10188, FM2 10189 to
  10194, RD1 10145 to 10154, VF2 10155 to 10162, FL3 10163 to 10170; CP1b 10135 to 10144; DY1 10130 to 10134; 10130:
  =C2="5 Jan 2026" over 2026-01-05 says TRUE, to review), slides 6157 (OP1d 6153 to 6156, SW2 6137 to 6144, BK1 6145 to 6148, LN1 6149 to 6152, OP1c 5985 to 5989; PN2d 6127 to 6136; PC1a 5915 to
  5921, PC1b 5922 to 5929; HF13 6123 to 6126). Given out before: `docs/history/status-moved-2026-12-26.md` and the long page, section 5.
- The page before the first screen: 6,070 KB on `main`, ceiling 6,430; the owner alone raises it. `docs/briefs/dive/scripts/size.py <ref>` measures a head.

## 6. How a merge runs (the owner, 25 December 2026, observations 528, 534 and 536)
1. **Each step goes in by itself (595), until the owner says "testing group": `docs/briefs/ALONE.md`.** Its reviewer's session makes its one run after the review: the whole suite and the points of the
  parts touched; every finished point once at a round's end (594). One merge at a time. Lost work that is ready goes first.
2. **A step goes back only for a wrong figure, lost work, or something that worked before and is broken now.** A smaller find outside the step is left alone (observation 545); a point that works
  in part stays open there. Back three times for one thing: a rule first, or cut.
3. **Each reviewer compares the step's change before and after, presses what met, and answers in three lines: does it hold; what differs; what to watch.** The coordinator reads that answer, never
  the full change and never a transcript. A session's state: `get_session`. A comment: by its number.
4. It holds: `docs/briefs/dive/scripts/land.sh`, pinned to that head (by squash). The owner's workbook before, where figures or names change.
5. Then the Studio link (`index.html` from `.artifacts/dtc-portal.html`; `get_artifact` before each publish), `landed.py`, `tracker.sh`, `plan.py`, this page, the one message to the owner. The
  builders and their reviewers are archived.
6. No documents are merged while a group is joined, unless git joins the two with no conflict (`git merge-tree`). A builder leaves `docs/points.md` as `main` has it.

## 7. Known to be red
On `main` 4fc8e729: the unit suite is green (203 files; test_members, test_notices, test_split and test_panel_pictures can fall under load, right alone). Of 493 presses the
  unfinished D10, D11 and F254; of the walk's blocks DA3p2c, FX21, "CS1: the tour deleted", "Charts on a slide stay live", "No reload after a save",
  "combined charts, trends, small charts" and "the further forms and choices of a KPI" (the check behind in both, by R-Typed's reviewer, 8115414307).
  Right alone, red now and then when the machine is busy: P19, F263, F333, F345, F346, F348, F631, V16, EN5 (it counts tiles), V8, the walk's TH-B, `check-twotabs` (F754), BU1. The walk's
  "reading in parts": one builder's own machine. The whole walk has not run since the last groups went in: one is due before the round closes. A number with F keeps the state "work" when it is
  finished: `track.json` says so.

## 8. For whoever takes over
Read this page, its history file (its first part), `docs/plan-next.md`, `AGENTS.md` and `docs/briefs/dive/done.md`; then the skill `handoff`. The line to paste: "Take over as the coordinator of
  Madav Studio (repository `DTCKit/DTCKit`). Everything stands in `docs/handoff.md`." Then: `python3 .claude/hooks/handover_lock.py --arrive`, a report to the session named under "Coordinator",
  and nothing started or merged until that one says that it has stopped.

## 9. For the owner alone
Backup and Restore between the two links, the store's one command at the host, two tries of the owner's own: the long page, section 9.
