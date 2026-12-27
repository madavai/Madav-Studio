# The handover of the seventeenth coordinator, 26 December 2026

Handed over by `session_01R7sWULHTwboRDQQDpgiFwv`, written at 23:05 UTC at some 70% of its context, on the owner's word (observation 582). Depth 3 of 8.

## What the next coordinator needs beside the page

- **What the owner asks of you (582, read it whole)**: build `docs/plan-next.md`, rounds 1 to 8, in its order; at most four sessions of the build at a time, a reviewer or a joiner in a builder's place, never a fifth; no point added until all 281 are done; nothing of what is out of the scope. It is his approval: go on without asking before each step. He looks at the list of sessions; its number and its names are what he sees first.
- **How to begin**: no brief of the plan's next steps is written yet. Write each before its session starts (`docs/briefs/FF1.md` to `FF3.md` are the form: what is wrong today with the steps to see it, done when, take care, how you work), one to three points a step (552), from `docs/history/check-points-1-2026-12-26.md`, "The last word", and the points' own words. A row of the plan with more points is cut first, and the cut written into `plan.json`.
- **The first four, a proposal; look at their files first**: `R-Read-1` (D88, F295: the reader, `templates/ingest.js`); a first cut of `R-Total` (F458, F481, F459: how a column adds up); a first cut of `R-Form` (formulas); a first cut of `R-Filter` or `R-Drawn` (charts and tiles). `R-Read-2` and `R-Read-3` hold the same file as `R-Read-1` and follow it. `R-Typed` holds F443, whose question the owner answers first: is 1.000 typed in English one, or one thousand?
- **Two of three send-backs came from a coordinator's rule, not from the builder's work.** Before a rule goes to a builder, hold it against what `main` does right today: FF1's first rule turned right files wrong, FF3's second named the wrong month. A rule that says "nothing" where `main` says something true takes something away.
- **What made it slow** (he asked, 580): a builder that ran the whole walk's blocks and every press by itself (tell it in the brief: the targeted checks alone, the full run is the group's); finished steps that waited for an unfinished one. A step whose mend takes longer than half an hour leaves the group at once (`docs/briefs/JOIN.md`, 6), takes the group's head into its own branch and has its full run beside the group's, on its own machine: so FF3 went in 47 minutes after group 7. A full run takes about an hour and a half.
- **The joiner joins on its own branch**: the lock `one_step.py` lets a worker push nowhere else, and rightly. The group's pull request is then the joiner's own.
- **Archive a session only when it has said that it is done and `get_session` shows it idle and COMPLETED.** I put FF3's reviewer to sleep in the middle of its checks once.
- **A look at a session is `get_session`**; `list_events` with kinds `assistant` costs much. Messages reach a busy session only after its turn.
- **At the merge**: `land.sh <pr> <sha8> "<title>" merge` (a step or a group: always `merge`, so that branches joined into each other count as merged). GitHub says "dirty" where a squash of documents met the branch: the builder takes `main` in, the code stays what was tested. Then the Studio link; `landed.py`, and **read what it wrote into `try`** (it took a wrong line for D102); `track.json` for F numbers and the choices "To review" by a small script; `plan.json` by hand; `tracker.sh`, only then `plan.py`; the page; `docs2.sh "<title>" points` (two and a half minutes); the two links; the message; the archive. `docs2.sh` wants the branch pushed once before its first run, and stops when `main` moves meanwhile: take `main` in, push, merge that pull request.
- **A new lock since 22:48 UTC (#1384)**: a merge is refused while a pull request changed an older check that no reviewer decided in a comment, a line each: `Check behind: <file or point>: <the reason>`. Say it in every reviewer's message. By hand: `python3 .claude/hooks/older_checks.py <pr>`.
- **A page that another session saved last is not overwritten** (publish says 409): `edit_version` with the few places that differ, or that session makes it from `main`.
- **The scripts** (`docs/briefs/dive/scripts/`) hold this session's scratch folder, branch and link: `grep -rln "035395655269\|coordinator-17\|01R7sWULHTwboRDQQDpgiFwv" docs/briefs/dive/scripts`, and set all three to your own. `$S/main` is a worktree of `main`, `$S/all` a light clone for `wb.sh`, `try3.js`, `try5.js`, `try9.js` are copied into `$S`, the owner's workbook is unpacked into `$S/owner-book` (`private/owner-workbook/README.md`). Clean is: 13 differ, `spaces` alone. A comparison takes some three minutes.
- **The sessions that sleep and know the ground**: builders FF1 `session_01R7sWULgs7cbwqkG5eRnyZS` (76% full), FF2 and group 7 `session_01R7sWUKbJTzwk3oBbuUfqRg`, FF3 `session_01R7sWUNDGVMXjoWrA3CS9jM`; reviewers FF1 `session_01R7sWUNHWUJrXYcyQ1Sg7mt`, FF2 `session_01R7sWUK2R3TUxqKJaeJghTB`, FF3 `session_01R7sWUKnj4Cx67gMH3enGe9` (71% full). The others: the history file of the sixteenth. For a new step a fresh session is better.
- **A look back at the numbers**: 709 done at 16:20 UTC, 712 now: F537 and D102 (#1368), F698 (#1372). F538 stays open in part.

## The page as it stood before this handover, word for word

# The status page of Madav Studio

One page for everything, for the one coordinator. At most 150 short lines (the owner, 25 December 2026).
What stood here before, word for word: `docs/history/status-page-2026-12-25.md` (called "the long page" below).
The order of what is left: `docs/plan-next.md`. The list: `tests/points.json`. The owner's page of it: `docs/points.md`.

## 0. The state on 26 December 2026, 22:45 UTC
**Coordinator: the seventeenth**, `session_01R7sWULHTwboRDQQDpgiFwv`, branch `claude/coordinator-17`, since 16:25 UTC, on the owner's word (557); depth 3 of 8. The sixteenth has stopped.
**No new session of any kind until the owner approves (558, 581)**, a reviewer or a checker too; none that sleeps is woken. FF1, FF2 and FF3 are finished; nothing runs.
**The owner looks in now and then (last on 26 December, about 22:35 UTC)**, his words of observations 527 to 563, 580 and 581 are in force. Until more is written:
1. Nothing waits for an answer: the recommended option is taken, marked "To review" in the tracker, and the work goes on.
2. Never without the owner's own yes: a change of `CLAUDE.md` or `AGENTS.md`, a size limit raised, something built taken away.
3. **A handover at 70% of the context, before the app compacts by itself**: look at `context_usage` (`get_session`) at every merge; the skill `handoff`. After a compaction
  `.claude/after-compact.md` comes before anything else. A next coordinator is a new session too: the owner is asked first (observation 550).
4. **When to merge is the coordinator's own decision (observations 534 and 539): "You have the ownership."** Never asked again. If auto mode refuses one all the same, say so in one line, never do
  it another way, and work on.
5. **No updates about other sessions (05:08 UTC); at each merge a summary of what that session accomplished (551)**; the list of what was decided comes once, together, when the owner is back.
**The score**: 712 points done, 281 left, 109 rare that wait, 60 left out by the owner.
**His standing order for this and every later coordinator (559, 561)**: what is not right first (rounds 1 to 3 of `docs/plan-next.md`), the same behaviour everywhere second (4), new features last
  (5 to 7). 30 rare faults with a wrong result are taken in, at the end of round 1. It is no start: he approves each next step first (581).
**No new points, and the other rare ones wait (545)**: the list ends at F757. Order: `docs/plan-next.md`, rounds 1 to 8. **Tracker and plan page say the same, in four sections (560, 563)**: Done,
  Work in progress, Next steps, Not part of the scope; what was decided for him stands in its workbook alone, so what is "To review" is told him in the chat. **The plan is in force (562)**:
  `docs/plan-next.md` is the plan the next coordinator starts from once the owner approves; the first step is R-Read-1 (D88, F295).
**The app on `main`** and on the Studio link: 070cf31a (FF3 #1372, 26 December 22:41 UTC; before it group 7: FF1 and FF2, #1368, 830fd933).
### What comes next
0. FF1, FF2 and FF3 are on `main` and on his link, each reviewed and through a full run; their sessions sleep.
1. **Everything waits for his approval**: R-Read-1 (its brief is not written yet), a next coordinator, and the full walk, due once now that the three are in (proposed to him with FF3).
2. The rules for a step started from now on (552): one to three points; from `main` alone; one sent back with over half its context used goes to a fresh session; rule 1: a worker never changes what
  an older check expects, its reviewer decides. A session's name says what it does now (555). At most 15 at once, reviewers counted (543).
3. Reviewers read `docs/history/audit-2026-12-26.md` first.
### Waiting for the owner
- A yes to three sentences for `CLAUDE.md` and `AGENTS.md` from LS1, and to the line on `node tools/points.js all` (the long page, 0b).
- Does the Brenvo example show on the Studio link? Only the owner can see it.
- F164: does "+ Sticker" stay in a show? Built on purpose, so nobody takes it out without his yes. What the tracker marks "To review", and the approval once a round (`python3 tools/points-list.py
  --round`): never asked yet.
- B35, a link to a view: on the Studio link its button stands greyed (a page there has no address of its own); it works at dtckit.pages.dev, or with `address` in the settings: his choice.
- Parked by the owner until every planned point is finished: the repository's name, its folders, TypeScript (observation 526).
## The short list of the handover
Handed over by `session_01R7sWUMg147bMuMW9Tt6Awj`. What this page held before, the scripts, and what was agreed with the three builders:
`docs/history/handover-coordinator-16-2026-12-26.md`: read its first part whole.
### The sessions that run
- None of the build. F538 stays open in part: a source already misread whose names are missing and no word comes again loses its row in silence, as before (R-Read-2 in the plan).
- Asleep: builders `session_01R7sWULgs7cbwqkG5eRnyZS` (FF1), `session_01R7sWUKbJTzwk3oBbuUfqRg` (FF2, group 7), `session_01R7sWUNDGVMXjoWrA3CS9jM` (FF3); reviewers
  `session_01R7sWUNHWUJrXYcyQ1Sg7mt` (FF1), `session_01R7sWUK2R3TUxqKJaeJghTB` (FF2), `session_01R7sWUKnj4Cx67gMH3enGe9` (FF3).
- **Capture** `session_01R7sWULTqY97mSVFmGPV9wQ`, `claude/capture-pending-steps`: the owner looks at the pending steps there himself (558). It builds nothing.
- **Architecture** `session_01R7sWUM12kbxW4A6BTXovUQ` is the owner's own (observations 535, 537), so are "Agent hallucination loop investigation" and "Trading Agents rebuild"
  (another project): **left alone** and not counted.
- All others are archived; `unarchive_session`, then `send_message`, wakes one with all it knows (ids: the history files of the fifteenth and the sixteenth).
- What each point that works in part lacks: `docs/history/check-points-1-2026-12-26.md`, "The last word".

### Decided for the owner since the last handover
In the tracker as "To review", with the reasons: the choices of HF13, group 5 (RD1, PC1a, SW2, FL3, FM2, OP1d, CP1b) and group 6 (FL2, VF2, PN2d, LN1, OUT). Beside them, by the coordinator:
- What a show turns to is only looked at: the next one begins on the page the reader had (B34 beside B81).
- FF1: the upper line is lit first only where the file proves that the lower one is a row; else the line `main` takes stays lit, and the window asks (the reviewer's rule, 17:33 UTC; it
  replaces "the upper line first where nothing proves it", which made right files wrong). FF2: a sort in Edit takes merged cells apart and sorts, one Undo;
  a source kept from before says nothing on its page. FF3: in an unfinished last period a record or a jump already
  true is said, a drop waits until it is over; no line where nothing stands out. All three in the tracker's workbook, "To review".
- F748 and F751 stay open (rare): their steps left them out.

### Faults found since the last handover
F698 to F757, each on the list. Named by reviewers, without a number (observation 545), the two wrong figures first; the owner was told of these two on 26 December, 21:58 UTC; nothing
  of them is built before his yes:
- **A downloaded page** filtered by Region and by a month where its own source has no such row names the month and leaves out the region: 1,133 reads as the whole (VF2, comment 8087849141).
- **"Then and now" in the app** goes on showing Sales when Units is chosen; the downloaded page is right (VF2, the same comment).
- A dashboard still kept in the old short form, its very first change made in two tabs at the same moment: a deleted tile comes back; deleting again works (HF13, 8087289520).
- A colour given to "No month" is the standard one again after a filter in the downloaded page (VF2, 8089029690). A second tab can open on the starred page with the first tab's filter while the
  first is still open (FL3, 8085755073). An untouched CSV of two currencies leaves in the workbook as words (OUT, 8092709101). A page whose first table holds only names and a total, beside
  tables of one row, is refused in words (RD1, 8085613122). On a phone in French the search's hint is cut (FL2, 8090266588). Still English: the funnel's months, "Hash code", "Name of the view
  to save" (LN1, 8093100278).
- FF3's builder: after Edit and Save the lines under a dashboard's charts stay away until the page is opened again; a dashboard saved by hand keeps its old chart titles once the names of its
  source come right (both on `main` before). One return below nought in a sum makes a jump that is true already wait for the month's end.
- From before: a page of two tables of one row each (RD1); a figure under 0.000001 from a workbook leaves as words the
  second time, and with a sort on a row hidden by hand is called "a title or a total between the rows" (OUT); a radar split by colour with a figure below zero in the downloaded page (CP1b); the
  funnel's months in English in the other languages, a day column named just "Month" read as the app's word (LN1); a downloaded presentation carries a chart's notes and colours whole (VF2, read
  in the code).

## 1. What holds everything
- **The plan**: `docs/briefs/dive/plan.json`, made into `docs/plan-next.md` by `python3 docs/briefs/dive/plan.py <folder>`. It fails when an unfinished point has no place, or two.
- **The list**: `tests/points.json`, never a second one. A wish of the owner: `python3 tools/points-list.py --find` first, then `--new` or `--change`; the answer names the number, new or changed.
- **The tracker**: `docs/briefs/dive/track.json`, made by `docs/briefs/dive/track.py`. Brought up to date at every merge.

## 2. Not in the plan
- **Documents**: the owner's plan is approved and on `main` (#1143, 08:21 UTC, `docs/documents-plan.md`). **Not started**: it waits for the data topic, the fixes and the owner's "start building".
  Not counted in this plan.
- Boards (#1012, #1014) and Pages (`docs/boards/9-pages.md`): kept, nothing decided, nothing built.
- #937: every line of it is on `main`; to be closed.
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
- **Studio, the one link**: https://claude.ai/artifact/Aax6Bst47hAqyW7jURwpvX (slug `4d9fbe0f-7bdb-4670-bc9c-b82cdabaf60c`). Live version `1798324916-40d3`, from 070cf31a; `example/brenvo.v`
  be4bea5bb5f176f5.
- **The tracker**: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`), `1798325122-5ee2`.
- **The plan**: https://claude.ai/artifact/KRGfZkA9eLbfyL6wkvBpHP (slug `9528000d-2f64-401f-b5e6-70cdf88d8a12`), `1798325121-1702`.
- **The owner's design system**: https://claude.ai/artifact/4MQbcDxZQM8wsPBNPEFqpu (slug `1b24d556-5fc6-446a-8c03-e69e764ddb9a`).
- **The web address**: https://dtckit.pages.dev, behind its sign-in; it follows `main` by itself.
- `portal.config.json` still names an old link: a worker's step that builds brings it up to date.
- **The owner's test workbook**: `private/owner-workbook/` (its `README.md`). How a step is compared with it: the long page, 0b.
- Safe copies of older branches, mocks, histories: the long page, section 4.

## 5. Numbers
- No new fault is numbered (observation 545); the last is F757. The next observation: 582 (564 to 579: the capture session). `last` in the list knows the others.
- F254 stays open, its press out of date since OP1c: an opened file's slide with six pictures, the layout with three figures, cuts the first picture to a strip (on `main` before for other slides;
  `roomy` in layouts.js).
- Decisions: data 10196 to 10199 used by FF1, FF2, FF3; then a new block from 10200, written into `docs/adr/index.md` first. Before: 10195 (FL2 10171 to 10180, OUT 10181 to 10188, FM2 10189 to
  10194, RD1 10145 to 10154, VF2 10155 to 10162, FL3 10163 to 10170; CP1b 10135 to 10144; DY1 10130 to 10134; 10130:
  =C2="5 Jan 2026" over 2026-01-05 says TRUE, to review), slides 6157 (OP1d 6153 to 6156, SW2 6137 to 6144, BK1 6145 to 6148, LN1 6149 to 6152, OP1c 5985 to 5989; PN2d 6127 to 6136; PC1a 5915 to
  5921, PC1b 5922 to 5929; HF13 6123 to 6126). Given out before: `docs/history/status-moved-2026-12-26.md` and the long page, section 5.
- The page before the first screen: 6,061 KB on `main`, ceiling 6,430; the owner alone raises it. `docs/briefs/dive/scripts/size.py <ref>` measures a head.

## 6. How a merge runs (the owner, 25 December 2026, observations 528, 534 and 536)
1. **Steps that have passed go in together, as a group**: a session of its own joins them, has one full run (the whole suite, every finished point) and gives each reviewer the head:
  `docs/briefs/JOIN.md`. Never a full run for one fix or one step. Lost work that is ready first goes in alone, after its own.
2. **A step goes back only for a wrong figure, lost work, or something that worked before and is broken now.** A smaller find outside the step is left alone (observation 545); a point that works
  in part stays open there. Back three times for one thing: a rule first, or cut.
3. **Each reviewer compares the step's change before and after, presses what met, and answers in three lines: does it hold; what differs; what to watch.** The coordinator reads that answer, never
  the full change and never a transcript. A session's state: `get_session`. A comment: by its number.
4. It holds: `docs/briefs/dive/scripts/land.sh`, pinned to that head (a group with `merge` as its fourth word). The owner's workbook before, where figures or names change.
5. Then the Studio link (`index.html` from `.artifacts/dtc-portal.html`; `get_artifact` before each publish), `landed.py`, `tracker.sh`, `plan.py`, this page, the one message to the owner. The
  builders and their reviewers are archived.
6. No documents are merged while a group is joined, unless git joins the two with no conflict (`git merge-tree`). A builder leaves `docs/points.md` as `main` has it.

## 7. Known to be red
On `main` 070cf31a: the unit suite is green (202 files; test_members, test_split and test_panel_pictures can fall under load, right alone). Of 488 presses the
  unfinished D10, D11 and F254; of the walk's blocks DA3p2c and "CS1: the tour deleted". Right
  alone, red now and then when the machine is busy: F263, F345, F346, V16, EN5 (it counts tiles), V8, the walk's TH-B, `check-twotabs` (F754). The walk's "reading in parts", said RD1's builder of
  its own machine; BU1. The whole walk has not run since the groups went in: one is due before the next round closes. A number with F keeps the state "work" when it is finished: `track.json` says
  so.

## 8. For whoever takes over
**The plan in force is `docs/plan-next.md`, its first step R-Read-1; nothing starts before the owner's approval (562, 581).** Read this page, its
  history file (its first part), `docs/plan-next.md`, `AGENTS.md` and `docs/briefs/dive/done.md`; then the skill `handoff`. The line to paste: "Take over as the coordinator of
  Madav Studio (repository `DTCKit/DTCKit`). Everything stands in `docs/handoff.md`." Then: `python3 .claude/hooks/handover_lock.py --arrive`, a report to the session named under "Coordinator",
  and nothing started or merged until that one says that it has stopped.

## 9. For the owner alone
Backup and Restore between the two links, the store's one command at the host, two tries of the owner's own: the long page, section 9.

## Moved from the page by the eighteenth coordinator, 27 December 2026, word for word

In the tracker's workbook as "To review", with the reasons: HF13, groups 5 and 6, and since then FF1 (10196, 10197), FF2 (10198), FF3 (10199). In short:
- FF1: the line `main` takes stays lit and the window asks; the upper line is lit first only where the file proves the lower one a row.
- FF2: a sort, Group by column and Remove duplicates in Edit take merged cells apart at the second press, one Undo; a source kept from before says so in the Help alone.
- FF3: in an unfinished last period a record or a jump already true is said, a drop waits until it is over; no line where nothing stands out.
- FF2's reviewer (8102249657 on #1368): after Save in a slide's "Edit the figures" the merge itself is gone from the sheet, each row with its word; Undo there gives the figures back, not the merge. No
  figure changes; not built.
