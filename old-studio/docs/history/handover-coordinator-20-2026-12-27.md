# The handover of the twentieth coordinator, 27 December 2026

Handed over by `session_01R7sWUNcfQnxQy7o6wDPWsC`, written at 14:32 UTC at 71% of its context (never compacted), on the owner's words (observations 584 and 592). Depth 6 of 8: the twenty-first stands at 7, its workers at 8; its successor could start no worker, so **the owner starts the twenty-second by hand** (the line to paste: section 8 of the page).

## What the next coordinator needs beside the page

- **The first parts of `handover-coordinator-19-2026-12-27.md` and `handover-coordinator-18-2026-12-27.md` still hold**: the way of a merge, the scripts, what a brief must say. What follows is new or differs.
- **What this one did, 09:23 to 14:32 UTC**: merged R-Filter-2 (#1437), R-Drawn-3 (#1447) and R-Total-2 (#1436), 728 to 733 points; briefs written for R-Total-3, R-Form-3 and the thirty rare faults (`docs/briefs/R-RARE.md`, eleven parts). No word of the owner came in that time.
- **Hand over earlier than this one did**: at 60%, not 71%. What fills a coordinator is not the merges but the answers of the tools: `list_sessions` with limit 12 about 10,000 tokens, every archive, wake and `get_session` about 2,000, a notification 1,500. So: one `get_session` before an archive, none for curiosity; never print `track.json` or a diff of it (lines of 10,000 characters).
- **New scripts** (`docs/briefs/dive/scripts/`): `state.py <step> "<ids>" <pass|check|back|build> "<tracker>" "<work row>" "<plan>"` when a step changes hands (tracker and plan in one); `wrap.py` wraps the page's long lines and counts them. Then `tracker.sh`, `plan.py $S/track`, commit, push; the two links by `publish_files`; `docs2.sh "<title>" points` in the background puts it on `main` (only at a merge, or where the page must be read by others).
- **Set the scripts to yours**: `grep -rln "717658061230\|coordinator-20\|01R7sWUNcfQnxQy7o6wDPWsC" docs/briefs/dive/scripts`; the scratch folder as the nineteenth describes it (`$S/main`, `$S/all`, `try3.js`, `try5.js`, `try9.js`, `$S/owner-book`, `$S/own-main.txt`). The four of these scripts that name all three were set in one `sed`.
- **`create_session` can time out after 60 seconds without having started anything**: look with `list_sessions` (limit 4) before a second try.
- **The way of a step now**: builder "ready" -> the owner's workbook compared (`wb.sh`, `own.mjs`; 13 differ, spaces alone) -> archive the builder -> reviewer (a fresh one, or the same woken while under half full) -> "holds, before the run" or "passes" -> the join by a woken builder under 60% or a fresh one -> the reviewer looks at the join and makes the one run. **A run takes 45 to 90 minutes**: say in the message which points and blocks are enough (those that touch what came since the last right run), else a reviewer runs all 180 again.
- **Two steps may make their run side by side on the same `main`**; the first that passes goes in, the other takes it in and runs again only what both touched (the whole suite where both changed one function).
- **Every send-back of today was a real fault one act beside the point.** What helped: the rule turned round (R-Read-1: nothing handed from one reading to another), a proof that counts every short order of acts, and speed measured at 250,000 rows (R-Filter-3 froze for 49 seconds with every figure right).

## What to do when each of the five answers

- **R-Behind passes** (reviewer `session_01R7sWUMW8DyzC62G55r7shL`): `older_checks.py 1429`, `land.sh 1429 55891748 "R-Behind: figures and titles that stay behind"`, the link, `landed.py 1429 "F535 F531 F721" ...` with the work row "Figures and titles that stay behind (R-Behind)|", three rows in `decided`: a chart whose Measure or By is changed by hand keeps its title (typed titles always stay); a second tab that presents waits until it is done; a reader who goes on while a source is being kept stays where they are. How he checks it: a chart on a slide named "Sales by name"; rename the column on the data source: the title follows, a title you typed stays; Upload a newer file, Replace, and go to the slide at once: the figures and the strip's small pictures follow without a reload. Take the step out of `plan.json`. Tell the four others that `main` moved and what meets them (the page).
- **R-Twice passes** (reviewer `session_01R7sWUM26WQN1qLA2PzA45k`): the same with #1454, 5a2e1a53, "F460 F497 F498". Rows for him: a sum laid into a row of data goes into the Total row, the row stays with that cell empty; a file whose sum row has no word is read as before; a source kept earlier with a row called Total says the right figure at once (110, no longer 220). How he checks it stands in the pull request. The one of the two that passes second needs its join (R-Twice: a fresh builder; R-Behind: its fourth, `session_01R7sWUNnAA6M61cFfky7hXB`, is 31% full) and a second run.
- **R-Form-2** came back at 14:29 UTC, after the page below was copied: its second builder is `session_01R7sWUJr5gzu77hnti9SpiC`; when it is ready, its reviewer `session_01R7sWULN1YNEcmYwmcBR8GU` (34% full) looks again; the run after R-Behind is in.
- **R-Filter-3** (second builder `session_01R7sWUL6MxAkm8tCac5UqSX`): when ready, its reviewer `session_01R7sWUKuKveomGFKWFhm3ZY` (42% full) looks at the speed and the join and makes the run at once, since it meets the others in the lists alone.
- **R-Read-1** (sixth builder `session_01R7sWUNotbSjsXSmWQDg6EF`): when ready, its third reviewer `session_01R7sWULZfXbGr3R1ndHKYz9`. If it comes back once more it is cut: the reading of a file (F295) goes in, the button "Count that table" (D88) waits.
- **A free place** goes to a reviewer first, else R-Total-3 (`docs/briefs/R-Total-3.md`, decisions 10262 to 10264), then R-Form-3 after R-Form-2, R-Read-2 after R-Read-1, then the parts of `R-RARE.md`.

## The page as it stood before this handover, word for word

# The status page of Madav Studio

One page for everything, for the one coordinator. At most 150 short lines (the owner, 25 December 2026).
What stood here before, word for word: `docs/history/status-page-2026-12-25.md` (called "the long page" below).
The order of what is left: `docs/plan-next.md`. The list: `tests/points.json`. The owner's page of it: `docs/points.md`.

## 0. The state on 27 December 2026, 14:28 UTC
**Coordinator: the twentieth**, `session_01R7sWUNcfQnxQy7o6wDPWsC`, branch `claude/coordinator-20`, since 09:23 UTC; the nineteenth has stopped. Depth 6 of 8: the twenty-first stands at 7, its
  workers at 8; its successor could start no worker: the owner starts that one by hand.
**The build of `docs/plan-next.md` is approved (the owner, observation 582)**: rounds 1 to 8 in their order, all 281 points, no step added; he is not asked again (587).
**At most five sessions of the build at a time (591)**, reviewers and joiners counted, the coordinator beside them; one that is not working is archived at once, so his list shows those at work alone.
**No point is added until all 281 are finished. What is out of the scope is not built and not looked at**: the 109 rare ones that wait, the 60 he rejected, the ideas for later (582).
**The owner looks in now and then (last on 27 December, 01:52 UTC)**, his words of observations 527 to 563 and 580 to 595 are in force. Until more is written:
1. Nothing waits for an answer: the recommended option is taken, marked "To review" in the tracker, and the work goes on.
2. Never without the owner's own yes: a change of `CLAUDE.md` or `AGENTS.md`, a size limit raised, something built taken away.
3. **A coordinator hands over at the next clean point from 60% of its context on, without asking (584, 592)**: the skill `handoff`. Look at `context_usage` (`get_session`) at every merge. After a
  compaction `.claude/after-compact.md` comes before anything else.
4. **When to merge is the coordinator's own decision (observations 534 and 539): "You have the ownership."** Never asked again. If auto mode refuses one all the same, say so in one line, never do it
  another way, and work on.
5. **He is written to only at a merge or when a session has completed its step (551, 593)**, short: what is done, how to check it, the links. Nothing in between, no question of a worker, no run.
**The score**: 733 points done, 260 left, 109 rare that wait, 60 left out by the owner.
**His standing order for this and every later coordinator (559, 561)**: what is not right first (rounds 1 to 3 of `docs/plan-next.md`), the same behaviour everywhere second (4), new features last (5
  to 7). 30 rare faults with a wrong result are taken in, at the end of round 1.
**Tracker and plan page say the same, in four sections (560, 563)**: Done, Work in progress, Next steps, Not part of the scope; what was decided for him stands in the tracker's workbook alone, so
  what is "To review" is told him in the chat. The list ends at F757 (545).
**The app on `main`** and on the Studio link: f7ce86a1 (R-Total-2, #1436, 27 December 13:34 UTC).
### What comes next
0. **What runs stands below.** When a session has finished, the next starts at once, never a sixth (588, 591): the reviewer of a step that is ready first, else the next step of the plan.
1. **Next, briefs written**: R-Total-3, free now; after R-Form-2: R-Form-3; after R-Read-1: R-Read-2, then R-Read-3 (one reader). Then the thirty rare ones, 11 parts: `docs/briefs/R-RARE.md`.
  data-source steps too, and he is not asked again about a step (587)**: what a row said to ask is decided by the recommended option, "To review".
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
Handed over by `session_01R7sWULhHevjxiXxCoVVmS3`. What this page held before: `docs/history/handover-coordinator-19-2026-12-27.md` (its first part, whole; and that of the eighteenth,
  `docs/history/handover-coordinator-18-2026-12-27.md`).
### The sessions that run
**Archive each the moment it is done (591)**; `unarchive_session`, then `send_message`, wakes one. The reviewers and builders named here are archived.
- **R-Read-1 (D88, F295)**, #1395, 51f32749, `claude/step-r-read-1`: the rule holds; back for three faults beside it (8122160842), closed by two rules: a table is a place on the sheet first, its
  names second; a reading counted for the first time is a new source. Sixth builder `session_01R7sWUNotbSjsXSmWQDg6EF` since 14:06 UTC, takes `main` in after; then its third reviewer
  `session_01R7sWULZfXbGr3R1ndHKYz9` (archived). His workbook: as `main` on 51f32749. **If it comes back once more**: cut it, F295 (reading) goes in, the button of D88 waits
- **Building, each by itself (`docs/briefs/ALONE.md`)**:
  - R-Behind (F535, F531, F721), #1429, 55891748, `claude/step-r-behind`, `main` f7ce86a1 in it: a second reviewer `session_01R7sWUMW8DyzC62G55r7shL` looks at the join since 14:27 UTC and makes the
    one run at once; fourth builder `session_01R7sWUNnAA6M61cFfky7hXB`, archived (31% full)
  - R-Twice (F460, F497, F498), #1454, 5a2e1a53, `claude/step-r-twice`, `main` f7ce86a1 in it, ready for the second time: its reviewer `session_01R7sWUM26WQN1qLA2PzA45k` looks since 14:24 UTC and
    makes the one run at once; whichever of R-Behind and R-Twice passes first goes in first. Builder `session_01R7sWUMDYaG5FGXnEh9CzDe`, archived (66% full). His workbook: as `main`
  - R-Filter-3 (F684), #1456, 77249c57, `claude/step-r-filter-3`: all figures hold; back once for speed (8121463043: a year to date by day freezes at 250,000 rows): second builder
    `session_01R7sWUL6MxAkm8tCac5UqSX` since 13:31 UTC; then its reviewer `session_01R7sWUKuKveomGFKWFhm3ZY` (archived); the run after R-Behind is in
  - R-Form-2 (F451, F452, F499), #1457, ac68d116, `claude/step-r-form-2`, `main` f7ce86a1 in it, ready for the first time: reviewer `session_01R7sWULN1YNEcmYwmcBR8GU` since 13:53 UTC, the run after
    R-Behind is in (`pgStood`, `cells.js`); builder `session_01R7sWULYsu6mphycqH2g6Zz`, archived (78% full). His workbook: as `main`
- **Architecture** `session_01R7sWUM12kbxW4A6BTXovUQ` is the owner's own (observations 535, 537), so are "Agent hallucination loop investigation" and "Trading Agents rebuild" (another project):
  **left alone**, not counted. What a point that works in part lacks: `docs/history/check-points-1-2026-12-26.md`, "The last word".
### Decided for the owner since the last handover
- In the tracker's workbook as "To review", with the reasons: eighteen rows of 27 December (R-Drawn-1 to R-Filter-2, R-Drawn-3's four, R-Total-2's three). His words read so: reviewers count among the
  five; the 30 rare faults he took in (559) are built, the five rare ones that lose work are not.
- For the merges to come, each a row there then: **R-Behind**: a chart whose Measure or By is changed by hand keeps its title; a second tab that presents waits until it is done. **R-Twice**: a sum
  laid into a row of data goes into the Total row, the row stays with that cell empty; a file whose sum row has no word is read as before. **R-Read-1**: what is chosen on one table, or on the whole
  sheet, is chosen for that alone. **R-Filter-3**: a table whose rows are the ranked members, and What changed by them, stay as on `main`; a year to date ranks January to that month as one period.
- **Where the steps meet in page code**: all but R-Filter-3 in `shell/documents.js` and `ingest.js`; R-Behind also in `sources.js`, R-Twice in `sheetface.js` and `sources.js`, R-Filter-3 in
  `viewer.js`; `tests/points.json` and `tests/help_steps.json` are changed by all.
- **What each join must hold (the reviewers' words)**: any way a source is read begins with `pgBare`, then `pgChose`, then `pgNoted` (8118615090, 8119665674); `pgThence` stands at the end of whatever
  keeps a source, its Undo too, and `pgWere` is taken before the names change in `pgLook1` (8113750690); R-Read-1: `look.per` goes aside with its reading; R-Twice: `map.adds`, `source.adds` in
  `pgRetype`, `all` handed on wherever a sheet is made (8121037626); R-Filter-3: a table's further columns keep both `m: k` and `now.main` (8121463043).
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
- By R-Read-1's builder, pressed on `main` (08:33 UTC): $20, €30, $5 with a remark under the list, any cell saved: the dashboard says 55; €7.00 typed over $10.50 is drawn $7.00 (counted as €). By the
  reader alone: a Save calls the year 2024 "2024-01".
- A chosen kind is lost when rows are added to a column that is wholly empty (8115186707 on #1437). "The whole sheet" over two tables one above the other names a group 0.25 for 25%; a rare sheet with
  two columns of days takes the other one for its month (8116368274 on #1395, seed 41). Plain Columns: a very small figure below nought stands above the line (#1447).
- A typed source with its Total row on: a column copied by its letter and pasted over another: the pasted total becomes a row and is counted, 5, 6, 7 say 36
  (8118615090 on #1436; told to R-Twice, if its rule covers it).
- A list with one heading twice, the first typed anew to a name that stands there too: after the next file the other column is averaged (R-Read-1's fifth builder, 13:31 UTC). A workbook with a title
  over its headings and a written sum without a word is counted twice (8121037626 on #1454).
## 1. What holds everything
- **The plan**: `docs/briefs/dive/plan.json`, made into `docs/plan-next.md` by `python3 docs/briefs/dive/plan.py <folder>`. It fails when an unfinished point has no place, or two.
- **The list**: `tests/points.json`, never a second one. A wish of the owner: `python3 tools/points-list.py --find` first, then `--new` or `--change`; the answer names the number, new or changed.
- **The tracker**: `docs/briefs/dive/track.json`, made by `docs/briefs/dive/track.py`. He looks at it (27 December): brought up to date and published, with the plan, **whenever a step passes or
  changes hands to a group**, not only at a merge (`where`: `pass`, `check`, `build`; `work`; `decided`). In the chat a "group" is said as "the steps that go onto your link together".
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
- **Studio, the one link**: https://claude.ai/artifact/Aax6Bst47hAqyW7jURwpvX (slug `4d9fbe0f-7bdb-4670-bc9c-b82cdabaf60c`). Live version `1798378496-9fac`, from f7ce86a1; `example/brenvo.v`
  be4bea5bb5f176f5.
- **The tracker**: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`), `1798381610-af3e`.
- **The plan**: https://claude.ai/artifact/KRGfZkA9eLbfyL6wkvBpHP (slug `9528000d-2f64-401f-b5e6-70cdf88d8a12`), `1798381611-85a1`.
- **The owner's design system**: https://claude.ai/artifact/4MQbcDxZQM8wsPBNPEFqpu (slug `1b24d556-5fc6-446a-8c03-e69e764ddb9a`).
- **The web address**: https://dtckit.pages.dev, behind its sign-in; it follows `main` by itself.
- `portal.config.json` still names an old link: a worker's step that builds brings it up to date.
- **The owner's test workbook**: `private/owner-workbook/` (its `README.md`). Where a reader or a figure changes: `wb.sh` (cells) and `own.mjs` (`node own.mjs <worktree> <the workbook>`, main beside
  the head: what the charts count, counts alone).
- Safe copies of older branches, mocks, histories: the long page, section 4.
## 5. Numbers
- No new fault is numbered (observation 545); the last is F757. The next observation: 596 (564 to 579 stay unused). `last` in the list knows the others.
- F254 stays open, its press out of date since OP1c: an opened file's slide with six pictures, the layout with three figures, cuts the first picture to a strip (on `main` before for other slides;
  `roomy` in layouts.js).
- Decisions: data 10200 to 10267 given out, the next free 10268 (the block to 10399: `docs/adr/index.md`). Before: 10196 to 10199 (FF1, FF2, FF3), 10195 (FL2 10171 to 10180, OUT 10181 to 10188, FM2
  10189 to 10194, RD1 10145 to 10154, VF2 10155 to 10162, FL3 10163 to 10170; CP1b 10135 to 10144; DY1 10130 to 10134; 10130: =C2="5 Jan 2026" over 2026-01-05 says TRUE, to review), slides 6157 (OP1d
  6153 to 6156, SW2 6137 to 6144, BK1 6145 to 6148, LN1 6149 to 6152, OP1c 5985 to 5989; PN2d 6127 to 6136; PC1a 5915 to 5921, PC1b 5922 to 5929; HF13 6123 to 6126). Given out before:
  `docs/history/status-moved-2026-12-26.md` and the long page, section 5.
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
On `main` f7ce86a1: the unit suite is green (205 files; test_members, test_notices, test_split and test_panel_pictures can fall under load, right alone). Of 493 presses the unfinished D10, D11 and
  F254; of the walk's blocks DA3p2c, FX21, "CS1: the tour deleted", "Charts on a slide stay live", "No reload after a save", "reading in parts", "One right-pane builder" (both 8118781104), "combined
  charts, trends, small charts" and "the further forms and choices of a KPI" (the check behind in both, by R-Typed's reviewer, 8115414307). Right alone, red now and then when the machine is busy:
  P19, F263, F333, F345, F346, F348, F631, V16, EN5 (it counts tiles), V8, the walk's TH-B, `check-twotabs` (F754), BU1. The walk's "reading in parts": one builder's own machine. The whole walk has
  not run since the last groups went in: one is due before the round closes. A number with F keeps the state "work" when it is finished: `track.json` says so.
## 8. For whoever takes over
Read this page, its history file (its first part), `docs/plan-next.md`, `AGENTS.md` and `docs/briefs/dive/done.md`; then the skill `handoff`. The line to paste: "Take over as the coordinator of Madav
  Studio (repository `DTCKit/DTCKit`). Everything stands in `docs/handoff.md`." Then: `python3 .claude/hooks/handover_lock.py --arrive`, a report to the session named under "Coordinator", and nothing
  started or merged until that one says that it has stopped.
## 9. For the owner alone
Backup and Restore between the two links, the store's one command at the host, two tries of the owner's own: the long page, section 9.
