# The handover of the eighteenth coordinator, 27 December 2026

Handed over by `session_01R7sWUK1PHjLKYqY82KaLGe`, written at 05:55 UTC at some 60% of its context (compacted once at 02:00 UTC), on the owner's words (observations 584 and 592). Depth 4 of 8.

## What the next coordinator needs beside the page

- **What the owner asks of you**: observations 582 to 595, read them whole. In short: build `docs/plan-next.md` in its order, no new step or point; five sessions at a time, a session that is not working is archived at once; no groups, each step goes in by itself (`docs/briefs/ALONE.md`); he is written to only at a merge or when a step is completed; the tracker and the plan page are brought up to date and published whenever a step passes, since he looks at them.
- **He finds it slow** (04:06 UTC). What costs the time: steps that go back. Eleven send-backs tonight, each for a real wrong figure, most of them beside the point the step was for. What helped: the rule turned round ("only what is known as safe is changed, everything else as on `main`"); a part no point asks for is cut out after the third time (R-Form-1); a step is cut as soon as its builder says that one point is larger than the others (R-Filter-2).
- **R-Read-1 (#1395) went back three times.** Its reading of a new file holds; every fault since lies behind the one button "Count that table" on a source's page (`pgTableAt`), which reads the kept sheet by a way of its own: names of amounts, forms of money, remarks. So the next session gets the rule on the page: one way of reading, the one a file brought in has. If that is not to be had in one session, say so to the owner's list ("To review") and let the button open the window New data source again instead.
- **Two older checks caught what builders and reviewers had missed** (`check-namesdoors`, `check-namesdoc`): every brief and every reviewer's message says now "every check in `tests/` and `tools/` that names a function you changed or counts its callers".
- **An answer to a worker sometimes does not reach it before its next report** (R-Typed at 02:19, R-Total-2 at 05:09): where a report says "open, my question", look whether it was answered, and say it again.
- **At a merge of a step**: `older_checks.py <pr>`; the owner's workbook where figures or names change (`wb.sh`, `own.mjs`: 13 differ, spaces alone, the counts as in `own-main.txt`); `land.sh <pr> <sha8> "<title>"` (squash); the Studio link (`$S/main/.artifacts/index.html` alone while `example/brenvo.v` is the same); `landed.py <pr> "<ids>" "<what>" "<try>" "<link version>"`, then read what it wrote into `try` and set it by hand from the pull request's lines; `track.json` (`where`: `pass`, `check`, `back`, `build`; `work`; `decided`) by a small script with `tools/pointsrule.py` (`p.leave(K, ids)` first, else a point stands twice); a D or C point needs a reason in `left` for each end it leaves out; `plan.json`: the finished step is taken out, `state` begins with "Running" for those in hand; `tracker.sh`, only then `plan.py $S/track`; the page; `docs2.sh "<title>" points` in the background (some two and a half minutes; change nothing in `docs/` meanwhile); the two links by `publish_files` with the live version as `base_version`; the message; the archive.
- **The scripts** (`docs/briefs/dive/scripts/`) hold this session's scratch folder, branch and link: `grep -rln "331722767088\|coordinator-18\|01R7sWUK1PHjLKYqY82KaLGe" docs/briefs/dive/scripts`, and set all three to your own. `$S/main` is a worktree of `main`, `$S/all` a light clone for `wb.sh`, `try3.js`, `try5.js`, `try9.js` are copied into `$S`, the owner's workbook is unpacked into `$S/owner-book` (`private/owner-workbook/README.md`).
- **A look at a session is `get_session`**, never `list_events` (very large). A builder over half full (500,000 tokens) is not woken again: a fresh session with `TAKEOVER.md`.
- **Briefs that wait**: R-Read-2, R-Read-3, R-Twice, R-Form-2, R-Drawn-3 (`docs/briefs/`); R-Filter-3 comes with R-Filter-2's branch. None yet: R-Total-3 (F421 F325, after R-Total-2; F421 meets R-Total-1's choice: a divided column's total is total by total, unless a person said otherwise), R-Form-3, the three R-Rare steps, then round 2.
- **At the end of round 1**: every finished point pressed once (`node tools/points.js all`, a session of its own), the full walk proposed to the owner, the complete list of what the round brought.

## The page as it stood before this handover, word for word

# The status page of Madav Studio

One page for everything, for the one coordinator. At most 150 short lines (the owner, 25 December 2026).
What stood here before, word for word: `docs/history/status-page-2026-12-25.md` (called "the long page" below).
The order of what is left: `docs/plan-next.md`. The list: `tests/points.json`. The owner's page of it: `docs/points.md`.

## 0. The state on 26 December 2026, 23:15 UTC
**Coordinator: the eighteenth**, `session_01R7sWUK1PHjLKYqY82KaLGe`, branch `claude/coordinator-18`, since 23:09 UTC, on the owner's word (582); depth 4 of 8. The seventeenth has stopped.
**The build of `docs/plan-next.md` is approved (the owner, observation 582)**: rounds 1 to 8 in their order, all 281 points, no step added; he is not asked again (587).
**At most five sessions of the build at a time (591)**, reviewers and joiners counted, the coordinator beside them; one that is not working is archived at once, so his list shows those at work alone.
**No point is added until all 281 are finished. What is out of the scope is not built and not looked at**: the 109 rare ones that wait, the 60 he rejected, the ideas for later (582).
**The owner looks in now and then (last on 27 December, 01:52 UTC)**, his words of observations 527 to 563 and 580 to 595 are in force. Until more is written:
1. Nothing waits for an answer: the recommended option is taken, marked "To review" in the tracker, and the work goes on.
2. Never without the owner's own yes: a change of `CLAUDE.md` or `AGENTS.md`, a size limit raised, something built taken away.
3. **The eighteenth compacts once; after that it hands over at the next clean point from 60% of its context on (584, 592)**, without asking again: the skill `handoff`. Look at `context_usage`
  (`get_session`) at every merge. After a compaction `.claude/after-compact.md` comes before anything else.
  **Compacted once: 27 December, 02:00 UTC**: from 60% on, the next clean point is the handover.
4. **When to merge is the coordinator's own decision (observations 534 and 539): "You have the ownership."** Never asked again. If auto mode refuses one all the same, say so in one line, never do
  it another way, and work on.
5. **He is written to only at a merge or when a session has completed its step (551, 593)**, short: what is done, how to check it, the links. Nothing in between, no question of a worker, no run.
**The score**: 720 points done, 273 left, 109 rare that wait, 60 left out by the owner.
**His standing order for this and every later coordinator (559, 561)**: what is not right first (rounds 1 to 3 of `docs/plan-next.md`), the same behaviour everywhere second (4), new features last
  (5 to 7). 30 rare faults with a wrong result are taken in, at the end of round 1.
**Tracker and plan page say the same, in four sections (560, 563)**: Done, Work in progress, Next steps, Not part of the scope; what was decided for him stands in the tracker's workbook alone, so
  what is "To review" is told him in the chat. The list ends at F757 (545).
**The app on `main`** and on the Studio link: cbcd0efd (R-Total-1 and R-Filter-1, #1414, 27 December 05:01 UTC). Since then #1398 (873ef889, R-Form-1): presses alone, no line of the app.
### What comes next
0. **What runs stands below.** When a session has finished, the next starts at once, never a sixth (588, 591): the reviewer of a step that is ready first, else the next step of the plan.
1. **Next, briefs written**: R-Read-1's fresh session; after R-Read-1: R-Read-2, then R-Read-3 (one reader). Free from now on too: R-Twice, R-Form-2; after R-Drawn-1: R-Drawn-3.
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
Handed over by `session_01R7sWULHTwboRDQQDpgiFwv`. What this page held before: `docs/history/handover-coordinator-17-2026-12-26.md` (scripts, what was learned): read its first part whole.
### The sessions that run
**Archive each the moment it is done (591)**; `unarchive_session`, then `send_message`, wakes one. The reviewers and builders named here are archived.
- **R-Drawn-1 (F469, F709, F502) and R-Drawn-2 (F407, F409, F718)**, the last group: joiner `session_01R7sWULvwSdhjkhP97u5AV6`, #1431 (`claude/step-group-9`). Both pass (8112436045, 8111183251);
  R-Read-1 was taken out of it at 05:05 UTC, its run is on the new head. **Merge by squash**, then close #1411 and #1420 by hand. Reviewers `session_01R7sWUJfTUGCzTSjAH9gXEn`,
  `session_01R7sWUMjGznuPmdKXHu241w`
- **R-Read-1 (D88, F295)**, #1395, d0cf56ed: back again (8112440723: a table pressed drops the forms, so € typed among $ is added up; a remark becomes a row). **When R-Drawn-1 is on `main`, a fresh
  session** (TAKEOVER.md) takes `main` in and builds by one rule: a table pressed reads the kept file anew by the very way a file brought in with that table chosen is read, never a second way
  (`pgTableAt`). The mend of $ and € and of OE1c: 6bb8214f on #1431, 8112440723. Reviewer `session_01R7sWUKpLoBPKcxjnVctmVj` (60% used: a fresh one)
- **Building, each by itself (`docs/briefs/ALONE.md`)**:
  - R-Typed (F443, F449), #1423, sent back once (8112416240), ready again at 2ef37ebe: its reviewer `session_01R7sWUNLdk2L88n7vLgvAJZ` looks and then makes the one run, since 05:35 UTC; builder
    `session_01R7sWULKpa5JRd18q8QySfY`
  - R-Behind (F535, F531, F721), `claude/step-r-behind`, since 03:50 UTC: `session_01R7sWUJHpDUhcsAkumpDHcT`
  - R-Total-2 (F459, F481), `claude/step-r-total-2`, since 05:05 UTC: `session_01R7sWUKVzyWAr1bTbWnTDQB`
  - R-Filter-2 (F492, F742; F684 cut off as R-Filter-3, its brief comes with this branch), `claude/step-r-filter-2`, since 05:13 UTC: `session_01R7sWULsgVdggJy1hbcTBoN`
- **Architecture** `session_01R7sWUM12kbxW4A6BTXovUQ` is the owner's own (observations 535, 537), so are "Agent hallucination loop investigation" and "Trading Agents rebuild"
  (another project): **left alone**, not counted. What a point that works in part lacks: `docs/history/check-points-1-2026-12-26.md`, "The last word".
### Decided for the owner since the last handover
- All in the tracker since 04:33 UTC (`decided`, nine rows "To review"), with the reasons.
- By the eighteenth (587): F164, "+ Sticker" stays in a show, since it was built on purpose (its row of the plan said to ask).
- R-Read-1: where nothing in a file proves two tables side by side, it is read as today, both readings are shown, and one press takes the second table out: an ordinary list with a short right part
  looks the same, and must lose nothing in silence. R-Form-1: a downloaded workbook keeps the figure of a formula between sheets (9956), and such a formula reads its place after a sort (9954).
In the tracker's workbook as "To review", with the reasons (HF13, groups 5 to 7: FF1 to FF3, 10196 to 10199); word for word: the history file, "Moved from the page".
- His words of 582 and 591 read so: reviewers count among the five; the 30 rare faults he took in (559) are built, the five rare ones that lose work are not.

### Faults found since the last handover
None with a number: the list ends at F757. What reviewers and builders named since stands word for word in the history file, under this heading. **None of it is built (582)**, nor the two older wrong
  figures the owner was told of on 26 December: a downloaded page that names the month and leaves out the region; "then and now" that keeps showing Sales when Units is chosen.
- F538 is in the plan (R-Read-2, its brief). Named, not built: **Add** over a source once misread keeps the old rows as they were read (8102266274 on #1368; Replace puts it right); most headings
  renamed in Edit falls back to the whole sheet (8109240785). In its brief: Row 2 pressed as the names adds $ and € up (8110553062).
- Not built, a wrong figure on `main`: a list with an empty row, sorted in Edit: the row in its place has no running total, and the empty row shows one
  (a mend with one case open: 827a72c, comment 8112331276 on #1398; he is told: To review).
- Not built, a wrong figure on `main`: an amount called 0.25 whose sheet shows 25% turns its name at the next Save, and a group that holds it says 0 (8111686137 on #1395).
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
- **Studio, the one link**: https://claude.ai/artifact/Aax6Bst47hAqyW7jURwpvX (slug `4d9fbe0f-7bdb-4670-bc9c-b82cdabaf60c`). Live version `1798347689-586f`, from cbcd0efd; `example/brenvo.v`
  be4bea5bb5f176f5.
- **The tracker**: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`), `1798348447-187d`.
- **The plan**: https://claude.ai/artifact/KRGfZkA9eLbfyL6wkvBpHP (slug `9528000d-2f64-401f-b5e6-70cdf88d8a12`), `1798348448-751a`.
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
- The page before the first screen: 6,067 KB on `main`, ceiling 6,430; the owner alone raises it. `docs/briefs/dive/scripts/size.py <ref>` measures a head.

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
On `main` cbcd0efd: the unit suite is green (203 files; test_members, test_notices, test_split and test_panel_pictures can fall under load, right alone). Of 493 presses the
  unfinished D10, D11 and F254; of the walk's blocks DA3p2c and "CS1: the tour deleted".
  Right alone, red now and then when the machine is busy: P19, F263, F333, F345, F346, F348, F631, V16, EN5 (it counts tiles), V8, the walk's TH-B, `check-twotabs` (F754), BU1. The walk's
  "reading in parts": one builder's own machine. The whole walk has not run since the last groups went in: one is due before the round closes. A number with F keeps the state "work" when it is
  finished: `track.json` says so.

## 8. For whoever takes over
Read this page, its history file (its first part), `docs/plan-next.md`, `AGENTS.md` and `docs/briefs/dive/done.md`; then the skill `handoff`. The line to paste: "Take over as the coordinator of
  Madav Studio (repository `DTCKit/DTCKit`). Everything stands in `docs/handoff.md`." Then: `python3 .claude/hooks/handover_lock.py --arrive`, a report to the session named under "Coordinator",
  and nothing started or merged until that one says that it has stopped.

## 9. For the owner alone
Backup and Restore between the two links, the store's one command at the host, two tries of the owner's own: the long page, section 9.
