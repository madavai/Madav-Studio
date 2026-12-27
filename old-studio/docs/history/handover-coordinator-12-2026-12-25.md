# The handover of the twelfth coordinator, 25 December 2026

Handed over by `session_01R7sWULVF7hVF3YGAeXbYqH`, on the owner's word (observation 538, about 19:11 UTC).
It was due earlier: at about 80% of its context the app compacted this session (about 18:10 UTC), and the handover of 70% had not been made.

## What the next coordinator needs beside the page

- **The scripts** of `docs/briefs/dive/scripts/` hold this session's scratch folder (`S`), branch (`claude/coordinator-12`) and session link: set all three to your own first.
  `$S/main` is a worktree of `main` for `land.sh`; `$S/all` a light clone (`--filter=blob:none --no-checkout`) for `wb.sh`; the three tries (`try3.js`, `try5.js`, `try9.js`) are copied to `$S`;
  the owner's workbook is unpacked into `$S/owner-book` as `private/owner-workbook/README.md` says.
- **Never a plain `git fetch`** in the session's own copy: fetch branches by name.
- **The order after a merge**: `land.sh`; `get_artifact`, then `publish_files` with `index.html` alone from `$S/main/.artifacts/index.html`; the presses the builder left for the papers into `tests/points.json`;
  `landed.py`; `tracker.sh` **before** `plan.py $S/track` (the plan reads the tracker's folder), `plan.html` copied to `$S/plan/index.html`; both pages; the status page; the message; the builders and reviewers archived.
- **A new fault**: `faults.py <file.json>`, then its number into a step of `docs/briefs/dive/plan.json` by Python (never sed), or `plan.py` refuses. A session is started only for points that stand on `main`'s list:
  bring the papers to `main` first (`docs2.sh "<title>" points` in the background, about three minutes; it needs one change not committed yet).
- **Group 1 (#1312, 7cc68e35)**: `land.sh 1312 7cc68e35 "<title>" merge`. Its points: P104 F572 F573 F575 F576 (PN2b); F588 F584 F587 F580 F581 F582 F589 F603 (HF11);
  F190 F194 F430 F433 F119 F118 F117 F42 F40 F43 (SW1: its reviewer says all work to their end); F564 F594 F595 F606 F270 (CH1). `git merge-tree` with `main` b94067ef: no conflict.
  `landed.py` takes one pull request: run it once for each step with that step's own number (1294, 1300, 1304, 1307), since the lines "how to check it" stand in their texts.
  After it: tracker "To review" gets PN2b's choices 6080 to 6086 with the tiles' short words, SW1's 6100 and 6103. The red blocks of section 7 of the page (TE2f, FC1, FX30; F564, F595) turn green: take the lines out.
- **Group 2**: FN3 73cd1b1 has passed. KN1, TX1, VF1 as they pass. A new session joins them (`docs/briefs/JOIN.md`); only `site/` and `tests/points.json` met when FN3 was tried with HF10.
  FN3's four choices are in the tracker already; KN1's, VF1's, CD1's, DW1's too.
- **What was agreed with the builders** and stands in no other place:
  - KN1: the name that stands **or has stood** in the column is taken, at every door rows come in by (its three places: `pgAlign`, `shown0`, first names); the source keeps the column's look and the few gone names beside `face`,
    bounded; a source without this mark opens and saves as before; a renamed or recoded member follows its new name. One check is the table: door x list and workbook in turn x per cent, money, hours x left out, group, filter, check, order, colour.
    If it fails at a door once more: F503 is cut to what holds, and no further round.
  - DW1: F590, the added column takes the kind it has in the source, and the window says before Add what is kept as names, with counts; a source that has the second column of one name already is not touched, its card says so once.
    F579: worked out anew after it shows, never over a cell in hand. F550 last, a step of its own if it is large. KN1's new commit comes into its branch; the kind is DW1's to decide, the name KN1's.
  - CD1: its four choices are taken as it recommended (the tracker); a copy whose source is not found shows no figure; tiles sent before today that read a wrong column are said, never set right in silence. F196 first, a head that could merge by itself.
  - HF12: F630 and F631 go in alone, after their own full run (the unit suite and every finished point); F632 and F633 follow as a second pull request of the same session.
  - VF1: the rows a filter left out never go along with a downloaded page. The presses of F616 and F619 stand at the end of #1309's text and go into the list by hand, with the two files they need.
  - PN2c: its questions a) to c) were agreed; P105, B87 and C56 follow it one at a time in `panel.js`.
- **The rules that came today**: observations 533, 534, 536, 537; all stand in `AGENTS.md`, `docs/briefs/JOIN.md` and `REVIEW.md` on `main` since #1313.
- **To watch**: V8's press goes red by chance under load. Workers read messages between turns: `priority: "next"` reaches a long turn. Messages cross: name the head in each.
  Look at your own context at every merge (`get_session`, `context_usage`): at 700,000 of 1,000,000 used the handover begins, before the app compacts at about 780,000.
- **The chain**: this session stood at depth 6 of 8. The thirteenth is 7, its workers 8: it is the last that can start any.
  After it the owner starts the next coordinator by hand, and the count begins again. Tell the owner so in good time.

## The page as it stood before this handover, word for word

# The status page of Madav Studio

One page for everything, for the one coordinator. At most 150 short lines (the owner, 25 December 2026).
What stood here before, word for word: `docs/history/status-page-2026-12-25.md` (called "the long page" below).
The order of what is left: `docs/plan-next.md`. The list: `tests/points.json`. The owner's page of it: `docs/points.md`.

## 0. The state on 25 December 2026, 18:50 UTC

**Coordinator: the twelfth**, `session_01R7sWULVF7hVF3YGAeXbYqH`, branch `claude/coordinator-12`, on Opus 5.6, since 14:29 UTC.
The eleventh (`session_01R7sWUNDvgXoFuxyDpivLBa`) has stopped: `docs/history/handover-coordinator-11-2026-12-25.md`.
**The chain**: the twelfth stands at depth 6 of 8, its workers at 7. The thirteenth is the last that can start any; after it the owner starts one by hand.

**The owner is away since 07:04 UTC (observations 527 to 537)** and looks in now and then: at about 15:52 UTC "continue with the remaining steps". Until more is written:
1. Nothing waits for an answer: the recommended option is taken, marked "To review" in the tracker, and the work goes on.
2. Never without the owner's own yes: a change of `CLAUDE.md` or `AGENTS.md`, a size limit raised, something built taken away.
3. A handover runs as `AGENTS.md` says (at 70%, the skill `handoff`). Observation 529 held for the eleventh alone.
   After a compaction `.claude/after-compact.md` comes before anything else.
4. **Each step is merged once its review passes: the owner's standing yes (observation 534).** If auto mode refuses one all the same, say so, never do it another way.
5. One short message a merge; the list of what was decided comes once, together, when the owner is back.

**The score**: 522 points done, 55 left out by the owner.
**The app on `main`** and on the Studio link: 581e3d28 (HF10 #1292, 18:48 UTC).

### The sessions that run

- **HF12** `claude/step-hf12`, on group 1's head: F630 F631 first, lost work of a cover taken from a file, then F632 F633 (`docs/briefs/HF12.md`); alone.
  Builder `session_01R7sWUK48V76VhjVtSfRj5q`, reviewer `session_01R7sWUMWUoeZujptJivLQpX` (HF10's).
All on `claude-opus-5-6` at high effort. A builder stays until its step is merged, a reviewer until its last word. All report to the twelfth.

- **KN1** #1288 `claude/step-names`, 4a23774: F503 F539 (`docs/briefs/KN1.md`). What was kept stands letter for letter. Back a fifth time, at Replace (Add is right).
  The rule: whatever door rows come by, an amount takes the name standing in the source; none stands: the column's one look; mixed: plain. If it fails once more, F503 is cut to what holds.
  Older sources with the new names: F613, later. The owner's workbook on 4a23774: as on `main`.
  Builder `session_01R7sWULh6zxVHUqjWjS7rKM`, reviewer `session_01R7sWUKanxAB9Z3oXhwsayV`.
- **Group 1** `claude/step-group1` (`docs/briefs/JOIN.md`): on HF10's head: PN2b HF11 SW1 CH1. #1312, 7cc68e35. **Whole**: its one full run goes since 18:47 UTC.
  All five reviewers: it holds. Joined by `session_01R7sWUNhAmm5hEyxLbAkQCH`.
- **PN2b** #1294 `claude/step-pn2b`, 01fa2459: P104 F572 F573 F575 F576 (`docs/briefs/PN2b.md`). **Passed**, in group 1.
  Builder `session_01R7sWULa6ZdXxFNViYH3zHB`, reviewer `session_01R7sWULSFHZ8H8r2QFP5syx`.
  At its merge its choices 6080 to 6086 and the tiles' short words go into the tracker, "To review".
- **PN2c** `claude/step-pn2c`, begun on PN2b's head: P106 (`docs/briefs/PN2c.md`). The only worker in `panel.js`. Builder `session_01R7sWUNLrQGnyBGpPXcYENF`.
- **HF11** #1300 `claude/step-hf11`: F588 (a map missing from a downloaded presentation) F584 (mended by WK-C, seen green twice) F587 F580 F581 F582 F589 F603.
  **Passed** on 48b57367, in group 1. Builder `session_01R7sWUJk8ktE9exsdYaQdfy`, reviewer `session_01R7sWUJpDL7nQbrs9q6SybF` (since 15:46 UTC).
- **TX1** #1305 `claude/step-tx1`: F185 F186 (asked for first by the owner) F187 F189, the words on a slide (`docs/briefs/TX1.md`). Ready, b3c83c40, in review.
  Builder `session_01R7sWULMDuaZfXNnvG8RanT`, reviewer `session_01R7sWUJiqNgfhCHAvZaE9Wg` (since 18:16 UTC).
- **CH1** #1307 `claude/step-ch1`: F564 F594 F595 F606 F270, the unsteady tests (`docs/briefs/CH1.md`). **Passed** on 71e581cc, in group 1.
  Builder `session_01R7sWULz1zZf7pqQ6vqevPn`, reviewer `session_01R7sWUN4C37t8KidAjHbVv9`.
- **SW1** #1304 `claude/step-sw1`: F190 F194 F430 F433 F119 F118 F117, the show (`docs/briefs/SW1.md`). **Passed** on 2156111d, in group 1.
  Builder `session_01R7sWUMWSpqDBkSU6zqGfnm`, reviewer `session_01R7sWUKwn1imTg3iMV6Ggpd` (since 17:13 UTC). It joins again after HF11 (`pview.js`).
- **FN3** #1306 `claude/step-fn3`: the single functions still missing, the first half of D73 (`docs/briefs/FN3.md`). **Passed** on 73cd1b1, for group 2.
  Builder `session_01R7sWUMszcg8SzMzn7P73xJ`, reviewer `session_01R7sWULxC6uSRjUwMkzTnbw`; the owner's workbook on 0479d7e: as on `main`.
- **VF1** `claude/step-vf1`: F616 F324 F423 F619, a downloaded page counts as the app does (`docs/briefs/VF1.md`), #1309, 44e316e7, in review.
  Builder `session_01R7sWUJ3Zxzn5MQ14GHFfMF`, reviewer `session_01R7sWUJhieo51be967UJN38` (since 18:37 UTC). Its presses of F616 and F619: the end of #1309's text, for the papers.
- **CD1** `claude/step-cd1`, begun on HF10's head: F196 (asked for first by the owner) F197 B13 B17 (`docs/briefs/CD1.md`); takes KN1 in later. Builder `session_01R7sWUJfkaa8Ajviw9F32fQ`.
- **DW1** `claude/step-dw1`, begun on KN1's head with `main` in it: F590 F579 F626 F554 F550 F552, wrong figures and lost rows (`docs/briefs/DW1.md`).
  Builder `session_01R7sWUKau9jnDtmDgPkiWn8` (since 18:58 UTC).
- **Architecture**: `session_01R7sWUM12kbxW4A6BTXovUQ`, the owner's own (observations 535, 537): **left alone**; its document comes from the owner, and nothing is built from it.
  Its page: slug `39ed95f8-7227-4f4a-a22f-7f82dc108492`.

### What comes next

1. Group 1; group 2 is whoever has passed by then of KN1, TX1, FN3, VF1.
2. P105, B87, C56 one at a time in `panel.js`, after PN2c (its brief the model).
3. After FN3: FN2 (functions that fill several cells, `docs/briefs/FN2.md`).
4. The full run stands with each group (section 6); no checker after every third merge any more. The last one, on 4d9675da (17:20 UTC): 930, none red; no new fault.
5. Then the plan from its round 1; the rare faults are a round of their own near its end (observation 536).

### Waiting for the owner

- A yes to three sentences for `CLAUDE.md` and `AGENTS.md` from LS1, and to the line on `node tools/points.js all` (the long page, 0b).
- Does the Brenvo example show on the Studio link? Only the owner can see it.
- What the tracker marks "To review", and the approval once a round (`python3 tools/points-list.py --round`): never asked yet.
- Parked by the owner until every planned point is finished: the repository's name, its folders, TypeScript (observation 526).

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
  Live version `1798224548-5e97`, from 581e3d28; `example/brenvo.v` be4bea5bb5f176f5.
- **The tracker**: https://claude.ai/artifact/W24TYM8ZJDDQzybCZ6jntN (slug `eafee54e-6bb8-44f7-8c47-d2b0950fa297`), `1798224603-4638`.
- **The plan**: https://claude.ai/artifact/KRGfZkA9eLbfyL6wkvBpHP (slug `9528000d-2f64-401f-b5e6-70cdf88d8a12`), `1798224600-07c4`.
- **The owner's design system**: https://claude.ai/artifact/4MQbcDxZQM8wsPBNPEFqpu (slug `1b24d556-5fc6-446a-8c03-e69e764ddb9a`).
- **The web address**: https://dtckit.pages.dev, behind its sign-in; it follows `main` by itself.
- `portal.config.json` still names an old link: a worker's step that builds brings it up to date.
- **The owner's test workbook**: `private/owner-workbook/` (its `README.md`). How a step is compared with it: the long page, 0b.
- Safe copies of older branches, mocks, histories: the long page, section 4.

## 5. Numbers

- The next free fault: F637. The next observation: 538. `last` in the list knows the others.
- Decisions: data 10130, slides 6123. Given out: WK-C 10077 to 10079, SZ1 10080 to 10089, KN1 10090 to 10099, FM1 10100 to 10104,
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

The unit suite on `main`: none red but F564, now and then.
V13 now and then too (F595): the next checker presses it alone, several times. Not finished, so red in `points.js`: D10 D11 D46 D81 (F95 and F96 came with MN2).
V8 by chance under load (a hold over 300 ms at the panel's edge scrolls it): run it alone.
The walk's blocks: `docs/briefs/walk-1-found.md`: until group 1 is in, TE2f (F270); FC1 (F594); FX30 (F606).
Those red now and then: the long page, sections 0 and 7.

## 8. For whoever takes over

Read this page, `docs/plan-next.md`, `AGENTS.md` and `docs/briefs/dive/done.md`; then the skill `handoff`.
The line to paste: "Take over as the coordinator of Madav Studio (repository `DTCKit/DTCKit`). Everything stands in `docs/handoff.md`."

## 9. For the owner alone
Backup and Restore between the two links, the store's one command at the host, two tries of the owner's own: the long page, section 9.
