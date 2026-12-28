# Status: section 17 (the slides round) of Madav Studio

**Since 24 December 2026 one coordinator holds both rounds, and one order holds what is left of this one: `docs/handoff-data.md`, "The one order"** (the owner: "Put it into the one plan in docs/handoff-data.md, so there is one order and not two"). The link he looks at is https://dtckit.pages.dev; it follows `main` by itself. This page keeps section 17's words in force, its known failures and how its steps are checked.

Its last state in this account, written on 24 December 2026 by section 17's coordinator, part 12. It holds only what is in force. What stood here before: this file's own history in git; the running log
`docs/history/handover-section-17-part12.md`; the older ones `docs/history/handover-section-17-2026-12-23.md`, `docs/history/handover-section-17-part11.md`, `docs/history/handover-section-17-2026-12-22.md`.
**What is merged**, a row a step, for the complete list at the end: `docs/history/section-17-merged.md` (add a row at each merge).
The working rules are `AGENTS.md`; this project's settings are in `CLAUDE.md`.

## Who coordinates: ONE coordinator from here on
- The owner (24 December, ~05:40 UTC): "Once you finish all your tasks, I want you to stop and let the Data Coordinator take over to avoid more conflicts." And: "Before you hand over to the data coordinator, take my approval". Then (07:20): he moves to a new Claude account.
  So the coordinator of the data build, in the new account the one new coordinator (`docs/briefs/account-move.md`, `docs/handoff-data.md`), takes over what is left of section 17. **He approved it on 24 December 2026, after 15:47 UTC ("Approve the handover")**: section 17 has no coordinator of its own any more.
- Section 17's part 12 (`session_01AxkzwaSWToqY4FMRFR3wYD`) has stopped: no worker of its own runs, nothing of it stands outside `main`. The capture session (`session_01AxkzwY27xUDqdTjLZMVeDG`, `claude/s17-capture-3`, #937) wrote its last observation (496) at 03:37 UTC; all of them are on main; its pull request can be closed.
- The draft #657 and the drafts named Boards are another round's.

## Main and the link
- **All six steps that ran are merged**: BU1 #1045, FX30 #1062 and #1087, PS1 #1055, and SL1, OP1's first part and HD1 together (#1074, which carried #1075 and #1071).
- **The one link**: https://claude.ai/artifact/6U1MCtC7kwLZYehUKNJ8RF (slug `2c42fd61-d9e9-4dd9-86c4-4ea19dc56572`). Version id 1798103994-6cb7 holds #1074; the data build's later ones: `docs/handoff-data.md`. Artifacts belong to the account that made them: in the new account a new link is made once (`docs/briefs/account-move.md`) and written here and in `portal.config.json`.
- **The page before the first screen**: about 6,020 KB; the ceiling `beforeAppKB` is 6,430, never raised. What stands after the shell is asked through `PORTAL.late` (`.claude/rules/build.md`).

## What is left of section 17 (its place in the one order: `docs/handoff-data.md`)
1. **OP1, part 2** (step 3; P5, P8, P10; decisions 5980 to 5989): a file's charts as live charts on their own figures, its entrances as Appears, its diagrams. The reading of a chart is built and on main (`templates/deckread.js`, `WP.chart`); the plan, chart kind by chart kind, and what was agreed with the data build
   (one source a presentation, a tab a chart, marked as that presentation's; the order "As in the data", `sort: "data"`) is `docs/briefs/OP1-part2.md`. Then **part 3** (P6, Make it beautiful): nothing built.
2. **PC1** (step 6: paste, choose several, right click; `docs/briefs/PC1.md`, 5915-5929), once the data build's RC1 is on main.
3. **Observation 522** (F222): data sources under All on the home too; the owner chose "Show them in All".
4. **The faults on `tests/points.json`** that the hand checks of these steps found and that were not theirs to mend: F135, F136, F164, F227, F228, F229's rest, F248 to F251, F254, F255, F261 to F266, and F316, the last row of a long list that ends a little below its box in a presentation file.
5. **CL9** (F315): the last readers, jobs and data of the old built-in pages (`docs/briefs/CL9.md`; 5745-5754), before the next step in `ingest.js`.
6. **Not chosen, so put to him before anything of them is built**: P3, P24, P26 and B3 of step 4 (ready designs, several masters, colour sets, ready dashboards).
7. **Everything recorded outside section 19 is on main** (observation 482), the data build's whole plan with it. The full walk had the owner's yes on 24 December 2026 ("The full walk: yes, once, on `main`") and runs first, as a session of its own (`docs/briefs/WALK1.md`); a later one is asked of him again ("before you start the full walk, stop and take my approval").
8. **The full walk once** (the skill `full-walk`), its fixes; then **the complete list of section 17** from `docs/history/section-17-merged.md`; then section 19 (`docs/plan-editor.md`) on the owner's word. Boards (462) is its own round later; section 20 stays stopped.

**For whoever builds next**: a step is pressed by hand by its builder (the ten things of `docs/briefs/dive/done.md`, point 11), then by someone who did not build it, before its merge; what it broke is mended first, what main had already goes on the list. With each merge the tracker gets one line "how to check it" a point.

## The owner's words in force
- **EVERY POINT COMPLETE (23 December, ~23:30 UTC, said to the data build, for every step of the ten)**: "In the past, I also requested agents to build something similar, and you have seen how many of them were partially built. How to
  ensure agents will complete all of these points without assumptions, without confusion, and done looks good? ... this is the fundamental need of this Madav Studio". The rule and the list: `docs/briefs/dive/done.md`, `points.json`, the guard `docs/briefs/DN1.md`.
  In short: "done when" is written for every point before its step is given out; an unclear point is asked, never assumed; every point has a press kept for good; someone who did not build it presses each before the merge; he sees the score; a round ends at no open point.
- **HTML FIRST (23 December, ~23:52 UTC, to both teams)**: "always keep in mind that Madav Studio is an HTML-driven ecosystem, so priority is given to HTML first. My objective is to keep the user locked into Madav Studio ... so we don't have to build an overly complicated solution".
  The way in (a file opened) stays whole; the way out to an office file stays simple and right; the show, the HTML page, print and PDF come first (`docs/briefs/dive/done.md`, point 9).
- **ONE TEAM, ONE ENGINE (23 December, ~23:35 UTC, to both coordinators)**: "Make sure your work and Coordinator 17's worker sessions are not clashing. You guys are not duplicating. Working as one team, one engine." Who builds each shared piece: the table
  of that name in `docs/briefs/dive/steps.md`, agreed. Before a step of the ten is given out, it is compared with every open branch of the other side, and its files are named to it.
- **OUR OWN FORM, NEVER THEIRS (23 December, ~23:31 UTC, said to the data build, for both rounds)**: "make sure when you're building, you're not replicating exactly 100% ... We are building Madav Studio, just adopting the capability or functionality." What a
  person can do is taken over; look, layout, icons, names, words, templates and sample content are Madav's own; whoever reviews a new screen asks whether it looks like the other program's. It bears most on slide layouts, the presenter view, ready dashboards.
- **ONE LINK (23 December, ~19:03 UTC)**: "Can't we use the same link?" Two old copies were deleted at his word; only the one link is ever given to him.
- **"Finish everything, and before you start the full walk, stop and take my approval."** (23 December, ~18:35 UTC; observation 482, with his four answers.)
- **Said again (23 December, ~20:55 UTC): "I clearly said I need updates only once a session is merged. Why are you wasting tokens?"** A turn woken by a session, a check or GitHub ends with a word at most.
- **WRITE TO THE OWNER ONLY AT A MERGE (23 December, ~15:38 UTC)**: "I clearly said the coordinator gives me details only when the session is merged.
  What is accomplished? Where to check? Don't waste tokens by repeating the same topic of your work sessions here." One short summary a merge:
  what is accomplished, where to check, as a small table. A turn woken by a worker, a check or GitHub ends with a word or two, never a report.
- **"I will go with your recommendations. Do not wait for me. Do not stop for me."** (23 December, ~04:55 UTC): a question that comes up is decided by
  the recommended answer, written into the list below and the running log; no prompt is raised. What he ruled out stays ruled out; what cannot be
  undone (data deleted, a ceiling raised beyond his words) is not done on it. He is back since ~14:15 UTC and answers when written to.
- **"I approve the merge every time you finish a build and pass."** (22 December): merge without asking once the coordinator's check has passed.
- **"Everything as ordered"** (22 December): no earlier closing point. **"Put workers to work and complete everything so that we can go to 19."**
- **Which model a worker gets (23 December, ~17:15 UTC, said to the data build)**: "Use Fable where it is necessary only, because Opus 5.6 is better than Fable in some
  cases, so let's use the best of both." The standard model is the usual worker; the stronger one only for a large, deep build, with the reason in one line.
- **"Fable credits are back. For high-complexity sessions, feel free to use Fable."** (23 December): CL7 and CL8; small steps on the standard model.
- **What leaves the code is final** (observations 461, 477, 478): Needs attention with everything about out of range, Review, Tell it as a story, Follow one
  thing, the old built-in pages, their data and jobs. Actions and decisions stays. "Except Brenvo, delete all other example pages."

- **The table's panel in a new form, the other panels later (23 December, ~16:10 UTC, said to the data build; in full: `docs/handoff-data.md`, "THE TABLE'S
  PANEL, AS THE OWNER CHOSE IT")**: heading on top, under it big tiles of an icon in colour over a short word, four in a row; one brand colour ("a colour a card" he took back, ~16:50 UTC). "Tables now,
  the rest next": section 17's panels (text, shapes, charts, dashboards) keep PN1 (observation 217) until he has seen the table's and says so; nothing to build.
  The data build's PV1 (`docs/briefs/PV1.md`) adds the form to `PORTAL.panel` as something a section asks for; its lines of `templates/panel.js` and the
  stylesheet come to this coordinator first, for a yes: no other panel may change by them.
- **Every window from now on (his standing word, same place)**: centred, equal gaps, rows that end at the edge, measured by a check. It goes into each new brief.

## The choices built as recommended: all confirmed
"If you have already developed, let's keep it. Whenever I find I want a change during testing, I will let you know." (23 December, ~19:02 UTC, observation 482.) The 150 of them, each in plain words:
`docs/history/review-of-choices-2026-12-23.json` and https://claude.ai/artifact/5Mzxr4YD9H3DtyRrs2p9DA. **Never put a list of choices before him again; a choice of today is decided by the
recommended answer and said at the merge, in one line, only where he sees it.**

**For his host, a step a person takes**: the page and `functions/api/store.js` follow `main` by themselves (the host builds each push). The store's objects do not: `objects/rules.js` changed on 23 December (#889), so where the objects are bound, someone signed in to the host runs `npx wrangler deploy` in the folder `objects/` once
(`docs/access.md`, "The store's objects"). Where they are not bound yet, nothing is to be done. Whether they are bound was not looked at from here.

## Waiting for the owner, blocking nothing
- Proposed, not chosen, so not built: a Preview button in the section Hero.
- His own two tests: Brenvo on the phone (435); the laptop-to-phone round trip (`docs/access.md`). Trying his own animated logo file once.

## Known to fail on main
The unit suite is green (781 tests and 119 component checks, 24 December, #1074). In the walk: "The right panel tidied" (2 checks, then it waits for a field that has moved: behind since the table's new panel), "DT1: a design theme's rail" (6 checks look for a line FX27 took out), "Design themes" (2), "Older sources" (2), U15d (1), TE2f's large sheet (1); "DA4g2" is red one time in six.
S14b, S6 and SP3's block can miss a check when several browsers run at once; `tests.test_points` can fail under load at "source: see B2" (WC1 mends it): run them alone before believing them.

## How a step is checked before its merge
- **The scripts**: `docs/briefs/coordinator-scripts.md` (`whole2.py`, `blocks.sh`, `status.sh`: put them into your scratchpad, change the paths, the branch and the
  session in them). Slow things run in the background, side by side, at most four processes.
- At the worker's head with main in it: a fresh build equals `site/`; `python3 tools/tokens.py --check`; `node --check tools/check-served.js` and the count of the walk's
  headers against main; `whole2.py`; the walk's block of each step and its neighbours on both pages; the diff read; the screens looked at in
  light, dark and at 390. **Read every log before the merge command is written**: two steps, never one.
- **Several finished steps are joined by their workers into one head** and checked once. The head's hash is copied from `git rev-parse`, never typed.
- Merge pinned: `gh api -X PUT repos/dtckit/dtckit/pulls/N/merge -f merge_method=squash -f sha=<head> -f commit_title=... -f commit_message=...`, the message written by the coordinator
  (no model names on main). Then: "merged" and "update the link" to the data build, the other pull requests closed, the workers told and archived,
  the row in `section-17-merged.md`, the log, the short summary to the owner.
- **A failure is never waved through**: it is the check that is behind, or the app; a worker proves which. A ceiling of `tools/perf/budgets.json` is the owner's.
- **Never interrupt a worker that holds unpushed work** (EN7's was held for a word of the owner after that): every brief says to push early, open a draft
  at the start and work in short turns.
- **After merging main by hand**: `rm -rf site && git checkout origin/main -- site`, rebuild, `git add -A site`; a text both sides added is kept on both.
- Rule files at their line limit (under 200): run `tests.test_rules` after every merge of main.

## Numbers
- **Next free decision number: 6020** (kept for what is left: PC1 5915-5929, OP1's parts 2 and 3 5980-5989, CL9 5745-5754; what a step was given and did not use stays free of use).
- **Next observation number: 523** (483 to 519 are the capture session's; it stands at 496).

## The Boards plan (a brainstorm; nothing built)
What comes after the Data Factory. **Its coordinator is `session_01AxkzwbZCKhpMLdj8mUPDFi`** (branch `claude/dreamy-hamilton-pri2j8`),
set up by the owner on 23 December 2026; it builds nothing. Seven sessions under it, one a topic, speak with the owner and write only
their own file in `docs/boards/` (`docs/boards/README.md` says how). The record so far: observation 462 (`docs/observations.md`), the
plan `docs/plan-boards.md` (what Madav.ai's code gives today: section 4b; projects cut into twenty-eight parts: section 7), the mock
`docs/briefs/mocks/boards-journey.html`. **The owner: Boards is not built until the data build is finished.** For the data build's
coordinator: the owner chose history and stages for the data layer before DA7.
