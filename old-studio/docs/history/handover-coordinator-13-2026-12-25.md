# The handover of the thirteenth coordinator, 25 December 2026

Handed over by `session_01R7sWUMiWrDuCZW1GGVXmuq`, written at 22:55 UTC at 65% of its context, at a clean point: groups 1 and 2 and HF12 are on `main`.
It stands at depth 7 of 8, so the next coordinator is started by the owner by hand. Until that one reports, the thirteenth stays and merges what is ready.

## What the next coordinator needs beside the page

- **The scripts** of `docs/briefs/dive/scripts/` hold this session's scratch folder (`S`), branch (`claude/coordinator-13`) and session link: set all three to your own first.
  `$S/main` is a worktree of `main` for `land.sh`; `$S/all` a light clone (`--filter=blob:none --no-checkout`) for `wb.sh` and `size.py`; `try3.js`, `try5.js`, `try9.js` are copied to `$S`;
  the owner's workbook is unpacked into `$S/owner-book` as `private/owner-workbook/README.md` says. Clean is: 13 differ, `spaces` alone (`wbsum.py`).
- **New here**: `addf.py <plan step> <by> <often> <held> <what> <today> <wanted>` puts one fault into the list, the tracker, the plan and the page's number in one go;
  `papers.sh "<title>"` makes tracker and plan anew, runs the two guards, commits and pushes the branch. `docs2.sh` then needs one change not committed yet to merge the papers.
- **Never a plain `git fetch`** in the session's own copy: fetch branches by name.
- **The order after a merge**: `land.sh` (a group with `merge` as fourth word); `get_artifact`, `publish_files` with `index.html` alone from `$S/main/.artifacts/index.html`;
  the lines "how to check it" into `track.json`, `try` (by Python, before `landed.py`, whose own search takes the first line it finds); `landed.py` once for each step's pull request;
  the choices "To review" into `decided`; `tracker.sh` before `plan.py $S/track`, `plan.html` copied to `$S/plan/index.html`; both pages; the status page; `docs2.sh`; the message; the sessions archived.
- **Auto mode** refused `land.sh` once (group 1, 20:12 UTC); after the owner's "Merge group 1" and "You have the ownership" (observation 539) three merges went through.
- **What was agreed with the builders** and stands in no other place:
  - FN2 (`docs/briefs/FN2-rules.md` on its branch holds the rules): #SPILL! and #CALC! as words; a source's sheet gets the rows a growing answer needs by itself, a table on a page up to its limit;
    a formula kept from before goes by the older rule until its cell is typed again, also when copied or brought in from a backup, never a mix in silence; refused as a column of one's own.
    Four heads: (a) engine and sheet, (b) the other functions, (c) LET and LAMBDA, (d) F634 F635 F636 F640.
  - HF13: the folders (F672) are a head of their own, reviewed and merged alone, with its own full run; F650 and F665 follow. Settings are joined only if it is as small as it looks. An old tab is the limit.
  - CD1: a list of every key a tile can hold, by kind, and what a copy does with each; a key the rule does not know is kept. A live tile changed where it was sent names the filters that go.
  - Group 3: DW1 and PN2c do not wait for CD1. Owed: DW1 pressed with FN3's functions and VF1's filters, CD1 with KN1's names. F626's ranking filters wait for `PORTAL.filters.own`, on `main` now.
  - DW1's guard (10126): a working out anew nobody asked for is kept only where the changed cells are a formula's; else the source keeps its figures and says so.
- **To look at after group 3**: P105, then B87 and C56 in `panel.js` (PN2c's brief the model); F638 (a left-out member the data does not have: the note alone; `xf` in `widgets/lines.js`, the note in `widgets/kpi.js`); F656.
- **The points in parts** (`part` in the tracker: P33, P34 and others) may be whole now that F185 to F189 are done: look at them with the next checker.
- **To watch**: messages cross, so name the head in each. V8, P19, `test_members` and `test_records` go red by load alone. A session's archive answer is long: do it sparingly.

## The page as it stood before this handover, word for word

# The status page of Madav Studio

One page for everything, for the one coordinator. At most 150 short lines (the owner, 25 December 2026).
What stood here before, word for word: `docs/history/status-page-2026-12-25.md` (called "the long page" below).
The order of what is left: `docs/plan-next.md`. The list: `tests/points.json`. The owner's page of it: `docs/points.md`.

## 0. The state on 25 December 2026, 22:12 UTC
**Coordinator: the thirteenth**, `session_01R7sWUMiWrDuCZW1GGVXmuq`, branch `claude/coordinator-13`, on Opus 5.6, since 19:19 UTC.
The twelfth (`session_01R7sWULVF7hVF3YGAeXbYqH`) has stopped, its reminder is deleted: `docs/history/handover-coordinator-12-2026-12-25.md`.
**The chain**: the thirteenth stands at depth 7 of 8 and is the last that can start workers. The next coordinator is started by the owner by hand
(the skill `handoff`, "When you cannot start it yourself"); he is told so in good time.
**The owner is away since 07:04 UTC (observations 527 to 538)** and looks in now and then: "continue with the remaining steps". Until more is written:
1. Nothing waits for an answer: the recommended option is taken, marked "To review" in the tracker, and the work goes on.
2. Never without the owner's own yes: a change of `CLAUDE.md` or `AGENTS.md`, a size limit raised, something built taken away.
3. **A handover at 70% of the context, before the app compacts by itself**: look at `context_usage` (`get_session`) at every merge; the skill `handoff`.
   After a compaction `.claude/after-compact.md` comes before anything else.
4. **When to merge is the coordinator's own decision (observations 534 and 539): "You have the ownership."** Never asked again. If auto mode refuses one
   all the same, say so in one line, never do it another way, and work on.
5. One short message a merge; the list of what was decided comes once, together, when the owner is back.
**The score**: 553 points done, 55 left out by the owner.
**The app on `main`** and on the Studio link: f62e28eb (HF12 #1314, 22:08 UTC).
### What comes next
1. Group 2 (FN3, VF1, KN1, TX1) as soon as its short run is clean. Then HF13's first head alone, if it has passed. Group 3: CD1, DW1, PN2c.
2. P105, B87, C56 one at a time in `panel.js`, after PN2c (its brief the model). F650 and F665 (lost work, two tabs) are HF13, started; then F656.
3. Then the plan from its round 1; the rare faults are a round of their own near its end (observation 536).

### Waiting for the owner
- A yes to three sentences for `CLAUDE.md` and `AGENTS.md` from LS1, and to the line on `node tools/points.js all` (the long page, 0b).
- Does the Brenvo example show on the Studio link? Only the owner can see it.
- **What he was told to mind until a step is in**, taken back in its merge's message: **the app open in one tab only** (HF13; told at 21:32 UTC); no tiles sent between
  dashboards of different files (CD1); the total checked after Add rows into a money column with words (DW1); figures checked in the app after a filter in a downloaded page (VF1).
- What the tracker marks "To review", and the approval once a round (`python3 tools/points-list.py --round`): never asked yet.
- Parked by the owner until every planned point is finished: the repository's name, its folders, TypeScript (observation 526).

## The short list of the handover
Handed over by `session_01R7sWULVF7hVF3YGAeXbYqH`. What this page held before, the order of a merge, and what was agreed with the builders:
`docs/history/handover-coordinator-12-2026-12-25.md`.
### The sessions that run
All on `claude-opus-5-6` at high effort. A builder stays until its step is merged, a reviewer until its last word.

- **Group 2** #1318 `claude/step-group2`, f5f6b581: FN3, VF1 (1a329e64), KN1, TX1. All reviewers: it holds; the owner's workbook is clean. Its full run is over, clean;
  a short run on VF1's two mends goes, then it takes HF12 in and runs what met. Then `land.sh 1318 <head> "<title>" merge`. Joined by `session_01R7sWUNn5wL9g8vaRuFx86C`.
  With it: F661 (the lone dot) and F645 are done; F616 and F619 have their presses in the list; D73 stays open until FN2.
- **FN3** #1306 `claude/step-fn3`, 73cd1b1: 146 functions, the first half of D73. **Passed**, for group 2; the owner's workbook as on `main`.
  Builder `session_01R7sWUMszcg8SzMzn7P73xJ`, reviewer `session_01R7sWULxC6uSRjUwMkzTnbw`.
- **TX1** #1305 `claude/step-tx1`, b3c83c40: F185 F186 (asked for first by the owner) F187 F189, the words on a slide. **Passed** (8074826044), for group 2;
  a2aaa202 has the Help, F645 mended and group 1 in it: it holds.
  Builder `session_01R7sWULMDuaZfXNnvG8RanT`, reviewer `session_01R7sWUJiqNgfhCHAvZaE9Wg`.
- **VF1** #1309 `claude/step-vf1`, bfad559b (`main` b94067e4 in it; the presses of F616 and F619 stand in its list): F616 F324 F423 F619, a downloaded page counts
  as the app does. **Passed** (comment 8074603436), for group 2.
  Builder `session_01R7sWUJ3Zxzn5MQ14GHFfMF`, reviewer `session_01R7sWUJhieo51be967UJN38`.
- **KN1** #1288 `claude/step-names`, 85fbc09c: F503 F539. **Passed** (comment 8075585511); the owner's workbook as on `main`. It is being taken into group 2.
  F638 (a left-out member the data does not have, passed over in silence, on `main` too): a step of its own after it.
  Older sources with the new names: F613, later. Builder `session_01R7sWULh6zxVHUqjWjS7rKM`, reviewer `session_01R7sWUKanxAB9Z3oXhwsayV`.
- **PN2c** #1310 `claude/step-pn2c`, f78860f9: P106 (`docs/briefs/PN2c.md`), the only worker in `panel.js`. **Passed** (8077881508), for group 3;
  two words of the Help follow.
  Builder `session_01R7sWUNLrQGnyBGpPXcYENF`, reviewer `session_01R7sWUJPq8BJyLGqzaUVirH`. At its merge: 6110 to 6119 into the tracker.
- **CD1** #1311 `claude/step-cd1`, 2bb57362: F196 (a wrong figure, asked for first by the owner) F197 B13 B17. **Back** a second time
  (8077344851): a Duel block's second side is lost in a copy; a list of every key a copy keeps is asked for. Owed: its press with KN1's names, by whoever joins second.
  Builder `session_01R7sWUJfkaa8Ajviw9F32fQ`, reviewer `session_01R7sWUMcBrE8XxQoKLrHBZg`.
- **DW1** #1315 `claude/step-dw1`, d4f0e18a, on KN1: F590 (lost rows) F579 F626 F554 F552 F550. **Passed** (8077748084), for group 3.
  The owner's workbook is clean. F626 stays open (ranking filters; it needs VF1's rule).
  Builder `session_01R7sWUKau9jnDtmDgPkiWn8`, reviewer `session_01R7sWUJB8tNUX9P8awGAV7f`.
- **FN2** #1320 `claude/step-fn2`, on group 2's head: the second half of D73, F634 F635 F636 F640 (`docs/briefs/FN2.md`).
  Builder `session_01R7sWUL5uBEHQnvEthgq44C`, since 20:36 UTC, at xhigh (a large rebuild).
- **HF13** `claude/step-hf13`, begun on HF12: F672 (folders, first), F650 F665, two tabs that take each other's work (`docs/briefs/HF13.md`); goes in alone.
  Builder `session_01R7sWUJyyT49LoJVQGBvQxU` (since 21:29 UTC); its reviewer is HF12's, `session_01R7sWUMWUoeZujptJivLQpX`.
- **Architecture** `session_01R7sWUM12kbxW4A6BTXovUQ`: the owner's own (observations 535, 537), **left alone**; its document comes from the owner, nothing is built from it.
### Decided for the owner since the last handover
Each stands in the tracker as "To review" with its why: a typed TRUE beside a word (FM1); what a downloaded page says to a screen reader (HF11); the app waits up to 15 s for the slides (HF10);
the new names on new data sources alone (KN1); rows filtered out never go along with a downloaded page (VF1); Send to opens on Copy, and three more (CD1);
a workbook's amounts added to a column of names stay names (DW1); RAND, INDIRECT, HYPERLINK and CELL (FN3);
the words on a slide (TX1, 6095 to 6098); one amount keeps the name that stands or has stood, by whatever door rows come (KN1). PN2b's 6080 to 6086, SW1's 6100 and 6103 (group 1).
At FN2's merge, "To review": #SPILL! and #CALC! as words; room for a growing answer comes by itself; a formula kept from before goes by the older rule until typed again; refused
as a column of one's own on a source in use. At DW1's: a sheet by v1 that becomes v2 says #REF! (10124); a doubled column is said on the source's page. At CD1's: 6105 to 6109.
### Faults found since the last handover
F590 to F681, each on the list. F637 to F641 were left out until the thirteenth compared the reviews; F638 is a wrong figure in silence.
Worst first: F630 F632 F633 (lost work, HF12), F590 (lost rows, DW1), F650 F665 F672 (lost work), F196 (a wrong figure, worse than the list said, CD1), F616 (downloaded pages, VF1),
F626 (a figure forgets its filter against the month before, DW1). Mended since: F597 to F600, F610, F611 (HF10).

## 1. What holds everything
- **The plan**: `docs/briefs/dive/plan.json`, made into `docs/plan-next.md` by `python3 docs/briefs/dive/plan.py <folder>`.
  It fails when an unfinished point has no place, or two.
- **The list**: `tests/points.json`, never a second one. A wish of the owner: `python3 tools/points-list.py --find` first,
  then `--new` or `--change`; the answer names the number, new or changed.
- **The tracker**: `docs/briefs/dive/track.json`, made by `docs/briefs/dive/track.py`. Brought up to date at every merge.

## 2. Not in the plan
- **Documents**: the owner's plan is approved and on `main` (#1143, 08:21 UTC, `docs/documents-plan.md`). **Not started**: it waits for
  the data topic, the fixes and the owner's "start building". Not counted in this plan.
- Boards (#1012, #1014) and Pages (`docs/boards/9-pages.md`): kept, nothing decided, nothing built.
- #937: every line of it is on `main`; to be closed.
- Left out for good, and answered before: the long page, sections 2 and 3.

## 3. How the owner wants the work done
The rules are `AGENTS.md` and `CLAUDE.md`. Beside them, in force (the owner's words in full: the long page, sections 0b and 3):
- `docs/briefs/dive/done.md`: what good looks like is written before the build, and somebody who did not build it presses every point.
- Stability first: nothing merges without its reviewer's "passes" (`docs/briefs/REVIEW.md`). One session does one step.
- Every piece of work is a session the owner can see. The coordinator runs no build, suite or walk itself.
- New sessions run on Opus 5.6 at high effort, until the owner's next notice.
- One message a merge: what was accomplished, how to check it in the app's own button names, the Studio link, the tracker, the plan.
- Help and the how-tos are brought up to date with every step.
- Everything the owner says is written down at once (`docs/observations.md`), before the work goes on.
- The form of every plan and list shown to the owner: `docs/briefs/dive/plan.html`.
- Real names of the test workbook and of screenshots: never in an artifact or a picture.

## 4. Where things are
- **Studio, the one link**: https://claude.ai/artifact/Aax6Bst47hAqyW7jURwpvX (slug `4d9fbe0f-7bdb-4670-bc9c-b82cdabaf60c`).
  Live version `1798236498-3a8d`, from f62e28eb; `example/brenvo.v` be4bea5bb5f176f5.
- **The tracker**: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`), `1798236682-6ef8`.
- **The plan**: https://claude.ai/artifact/KRGfZkA9eLbfyL6wkvBpHP (slug `9528000d-2f64-401f-b5e6-70cdf88d8a12`), `1798236681-50a1`.
- **The owner's design system**: https://claude.ai/artifact/4MQbcDxZQM8wsPBNPEFqpu (slug `1b24d556-5fc6-446a-8c03-e69e764ddb9a`).
- **The web address**: https://dtckit.pages.dev, behind its sign-in; it follows `main` by itself.
- `portal.config.json` still names an old link: a worker's step that builds brings it up to date.
- **The owner's test workbook**: `private/owner-workbook/` (its `README.md`). How a step is compared with it: the long page, 0b.
- Safe copies of older branches, mocks, histories: the long page, section 4.

## 5. Numbers
- The next free fault: F682. The next observation: 540. `last` in the list knows the others.
- Decisions: data 10130, slides 6127 (HF13 6123 to 6126). Given out: WK-C 10077 to 10079, SZ1 10080 to 10089, KN1 10090 to 10099, FM1 10100 to 10104,
  HF6 6060 to 6069, PN2a 6070 to 6079, PN2b 6080 to 6089, HF10 6090 to 6094, WO1 10105 to 10109, HF11 10110 to 10114,
  CH1 10115 to 10117, TX1 6095 to 6099, SW1 6100 to 6104, CD1 6105 to 6109, PN2c 6110 to 6119, VF1 10118 to 10120, DW1 10121 to 10129,
  HF12 6120 to 6122, FN3 9668 to 9679; the others in the long page, section 5.
- The page before the first screen: 5,684 KB on `main`, ceiling 6,430; the owner alone raises it. `docs/briefs/dive/scripts/size.py <ref>` measures a head.

## 6. How a merge runs (the owner, 25 December 2026, observations 528, 534 and 536)
1. **Steps that have passed go in together, as a group**: a session of its own joins them, has one full run (the whole suite, every finished point) and gives each
   reviewer the head: `docs/briefs/JOIN.md`. Never a full run for one fix or one step. Lost work that is ready first goes in alone, after its own.
2. **A step goes back only for a wrong figure, lost work, or something that worked before and is broken now.** A smaller find gets its number on the list;
   a point that works in part stays open there. Back three times for one thing: a rule first, or cut.
3. **Each reviewer compares the step's change before and after, presses what met, and answers in three lines: does it hold; what differs; what to watch.**
   The coordinator reads that answer, never the full change and never a transcript. A session's state: `get_session`. A comment: by its number.
4. It holds: `docs/briefs/dive/scripts/land.sh`, pinned to that head (a group with `merge` as its fourth word). The owner's workbook before, where figures or names change.
5. Then the Studio link (`index.html` from `.artifacts/dtc-portal.html`; `get_artifact` before each publish), `landed.py`,
   `tracker.sh`, `plan.py`, this page, the one message to the owner. The builders and their reviewers are archived.
6. No documents are merged while a group is joined, unless git joins the two with no conflict (`git merge-tree`). A builder leaves `docs/points.md` as `main` has it.

## 7. Known to be red
The unit suite on `main`: none. Not finished, so red in `points.js`: D10 D11 D46 D81 (F95 and F96 came with MN2).
V8 by chance under load (a hold over 300 ms at the panel's edge scrolls it, F623): run it alone. The walk's TH-B by chance (F649); BU1 on `main` (named by CD1's builder).
Those red now and then: the long page, sections 0 and 7.

## 8. For whoever takes over
Read this page, `docs/plan-next.md`, `AGENTS.md` and `docs/briefs/dive/done.md`; then the skill `handoff`.
The line to paste: "Take over as the coordinator of Madav Studio (repository `DTCKit/DTCKit`). Everything stands in `docs/handoff.md`."

## 9. For the owner alone
Backup and Restore between the two links, the store's one command at the host, two tries of the owner's own: the long page, section 9.
