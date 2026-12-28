# Handover of section 17, part 8 (from 19 December 2026, ~06:00 UTC)

Section 17's eighth coordinator (`session_01R7sWUNPsiKFvPAykJM5BUT`, "Coordinator: section 17 (part 8)"), taking
over from part 7 (`session_01R7sWUKHxBW1P1xPdN2qBz7`; its handover `docs/history/handover-section-17-part7.md`, "FINAL STATE" at its top), on
the owner's word: "If you have already hit your context limit, can you transition and hand off to a new coordinator session?". Running log,
oldest first, kept up to date at every action, so the handover (at 850K, observation 335) is written from this file, never from memory.
Next free: observation **341**, decision block **4720**.

## END OF PART 8 (20 December 2026, ~05:20 UTC): the state to start from
- **main** e9c0be15 or later (#480). Preview version 270 (old account). **No worker of part 8 is running**: BX6, BX7, CS1 finished and
  merged; the owner's drive/phone session `session_01R7sWUMFpkhkx89vH8bd7rJ` (old account) pushes to `claude/s17-DRV`: merge main into it and
  merge whatever newer documents it holds (`git log origin/main..origin/claude/s17-DRV`).
- **Merged since FINAL STATE was first written**: #467 (432 the dashboards follow a new version), #470 (393/395/396/398, 431), #472 (the
  Brenvo deck replaces the annual review), #475 (366), #479 (363, the Help's phone tab bar; `docs/briefs/BX6-handoff.md`), #480 (434, 435,
  436, `docs/briefs/DRV-build.md`). The table in FINAL STATE below is history: every row is merged.
- **Pending, in this order** (the owner's words: "I will continue the full walk and the next sessions in the new account"):
  1. **S19, the full walk** (`docs/briefs/S19.md`; the stronger model at effort xhigh): the test page, the app page and a newly published
     preview in the new account, and the empty start; fix what it finds. Known flaky: S6 Fit Crop; on main already failing: "phone: no page
     scrolls sideways as a whole (benchmark)" and "One control height (HT6)" in the block "a downloaded HTML presentation … HT8".
  2. **Observation 436, Brenvo part of the app for every user in every browser**: first ask the owner (selectable prompt) whether deleting a
     Brenvo piece hides it in that browser only (recommended) or is not possible; then build.
  3. **The drive (`docs/briefs/DRV-build.md`)**: part 1 a resumable upload for data sets over 5 MB ("Keep my work" saved nothing); part 2
     dashboards on every device (open questions); and the owner's question whether work comes back by itself after site data is cleared.
     Observation 435 (Brenvo not on the phone) is not solved: ask the owner for the phone's app, link and a screenshot.
  4. **Design themes as one place (observation 430, `docs/briefs/DT.md`)**: approved; the owner starts it in a new session.
  5. Then: the main link and the complete list, a cleanup step (CL1's keep-rule), section 19; the publish skill's example type
     (application/json, not gzip); the owner's load test (`docs/load-test.md`) and host settings (`docs/briefs/SEC-build.md` items 1-11).

- **Everything else known at the end (nothing is kept only in a session's memory)**:
  - **The data build is a separate stream run by the owner** (merged on main by the owner: #457, #460, #473, #477 and "Data build: DA0's
    record…"): `docs/handoff-data.md`, `docs/plan-data.md`, `docs/briefs/DA.md` (steps DA0 to DA10). It is not part 8's; check with the owner
    before changing its files.
  - **The Brenvo session** (`session_01R7sWUKJVBqsHQZomBmYjQ7`, old account, branch `claude/fictional-data`, never merged whole): its notes
    `sample/brenvo/HANDOFF.md` (item 2.2: what is left). The premium deck now in the example is **on hold** for a rebuild in the owner's
    "Board-room storyline" direction (the owner: "not really top-notch"). Two findings told to the owner, not built: the deck's cover green
    #33C74F (subtitle invisible, title about 2:1 contrast) and the closing's empty logo box. The annual review stays on that branch.
  - **The owner's own browser** still holds the annual review: the example is given once per browser, so #472's deck reaches only new
    browsers until observation 436 is built.
  - **The previews and mocks are the old account's**: the preview https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS (version 270), the main
    link https://claude.ai/artifact/99BSmM7c8T333prLU29rtF (version 7), the 430 mock https://claude.ai/artifact/Jw9DPMFb1ZpFfnBqUEM6L7 and the
    load-test guide https://claude.ai/artifact/5HSFepmvj6qFVdQ72MUruR. The new account publishes its own (`python3 -m engine artifact`, the
    example served unpacked as JSON, see FINAL STATE); the mock is described in words in `docs/briefs/DT.md`, the guide's steps are
    `docs/load-test.md`.
  - **The owner's own web address** for the app (used for the SEC2 check and the drive test) is https://dtckit.pages.dev (the host project; its settings are the owner's).
  - **Commit messages**: CS1's squash #461 carried a model name in its co-author lines; history is not rewritten (the owner's rule), and every
    later commit uses "Co-Authored-By: Claude <noreply@anthropic.com>".
  - **Observation numbers**: the newest are 433 (Brenvo deck), 434 and 435 (drive and phone), 436 (Brenvo for everyone); the next free is
    **437**. Decision blocks: the next free is in `docs/adr/index.md`.
  - **Where to read more**: this file's running log (every merge and choice of part 8), `docs/briefs/BX6-handoff.md`, `docs/briefs/BX5-handoff.md`,
    `docs/briefs/DRV-build.md`, `docs/briefs/DT.md`, `docs/briefs/S19.md`; parts 1 to 7 and older briefs on `claude/charming-clarke-hi2dzl`.

## FINAL STATE (20 December 2026, ~03:55 UTC): read this first; it replaces the summary below
The owner is moving to **a new Claude account** (this account's credit is nearly gone). The sessions named below belong to the old account:
a new account cannot see, message or archive them, and they may stop at any time. **Work from the branches**, which stay on GitHub.

**Where things are**
- **main** 575712bc (#462). Everything merged by part 8: #412 to #462 (the running log below lists each).
- **The coordinator's branch** `claude/charming-clarke-hi2dzl`: documents only, its own grafted history, **never merged with main**;
  it holds every brief, every handover (parts 1 to 8) and `docs/observations.md` with the newest observations (357, 430 to 432). The same
  handover, this file and `docs/briefs/S19.md` are also copied to main.
- **Open branches, unmerged** (each worker was told to push its work and write what is done and left in `docs/observations.md` on its branch):
  | Branch | Work | State at handover |
  |---|---|---|
  | `claude/s17-BX7` | 432: the example's dashboards vanished from the preview. Cause: records keyed by the page's address, and each artifact version has its own address | **Merged #467** (a8026b9f); preview version 266; the owner's dashboards come back on the first open of the new version |
  | `claude/s17-BX6` | 363 (chosen "Empty, cursor in it" and "Click anywhere types"): a new text starts empty with a grey hint "Your text"; a click in a text tile's empty room types at the end of its words | Built, walk checks being run |
  | `claude/s17-CS1-bringin` / `claude/s17-CS1` | 393/395/396/398: Upload, Folder and Drive act at once, one drop engine | **Merged #470** (04a11db1) with 431; S6 Fit Crop was intermittent on the branch: watch it |
  | `claude/s17-CS1` (df61c82d) | CS1's own branch (main #461 in): "CS1's state at the account change" at the end of its `docs/observations.md` (done, left, branches, working rules) | Read first for CS1's work |
  | `claude/s17-CS1-431` | 431: the logo and Back take you home; a back arrow on every page and window | **Merged #470**; preview version 267 |
  | `claude/s17-brenvo-deck` | The example's annual review replaced by the deck "Brenvo 2026: the year, and what we ask for 2027" (the owner: "Replace the old presentation with the new presentation"; the annual review kept on `claude/fictional-data`) | **Merged #472** (4a679c4f); preview version 268. A browser that already had the example keeps its old pieces (the example is given once) |
  | `claude/s17-CS1` | 366: "Also figures from" folded into one chip for three or more sources | **Merged #475** (f16c3e64); CS1 has built everything the owner gave it; preview version 269 |
- **The owner's test session** `session_01R7sWUMFpkhkx89vH8bd7rJ` (branch `claude/s17-DRV`): guides the owner through a drive round trip (open a file from the drive as a dashboard, change it, write it back) and finds why the phone shows no Brenvo dashboards or presentation; its findings in `docs/observations.md` on its branch.
- **Preview** https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS version 265 (main 575712bc) and the **main link**
  https://claude.ai/artifact/99BSmM7c8T333prLU29rtF (version 7) are the old account's artifacts: the new account publishes a new preview
  (the publish skill; serve `example/brenvo.json.gz` unpacked as JSON, contentType application/json, because artifacts refuse .gz:
  `gunzip -c .artifacts/example/brenvo.json.gz > <scratch>/brenvo-example.json`, then `files: {"example/brenvo.json.gz": {"from": that file,
  "contentType": "application/json"}}`; `templates/shell/example.js` reads gzip bytes or plain text). The skill still says application/gzip: fix it.

**What to do first in the new account**
1. Read `CLAUDE.md`, the top of `docs/handoff.md`, this section, the owner's rules below.
2. For each open branch: read what it says is done and left; merge main into it (site conflicts: `git rm -rq --cached site; rm -rf site;
   git checkout origin/main -- site && python3 -m engine build`; union-merge doc conflicts, then `git grep -n '^<<<<<<< '`); run the targeted
   checks (check-step: the unit tests that touch it, `python3 tools/tokens.py --check`, site equals a fresh build, the walk blocks of the
   part touched with `NODE_PATH=<node modules> node tools/check-block.js "<block's first line with //>" "<next block's first line with //>"`);
   finished work: a pull request (`gh api repos/DTCKit/DTCKit/pulls`) squash-merged pinned to its head (`-f sha=<head>`); unfinished work: a
   new worker session in the new account from that branch, **432 first**.
3. Publish the new preview and give the owner its link; report in tables; every choice a selectable prompt.
4. Then: S19 (`docs/briefs/S19.md`: the whole walk once on the test page, the app page and the preview copy, and the empty start; the
   stronger model at effort xhigh; its fixes; the owner's 4874 choice), the main link and the complete list, a cleanup step (CL1's keep-rule),
   section 19.

**Added at the end of part 8 (20 December 2026, ~05:10 UTC)**: BX6 merged #479 (363 and 6e; the bug list empty; its handoff `docs/briefs/BX6-handoff.md`). The owner's test session `session_01R7sWUMFpkhkx89vH8bd7rJ` wrote observations 434 (the drive round trip: Keep my work saved nothing; data sets over 5 MB need a resumable upload) and 435 (Brenvo not on the phone; cause not found) and `docs/briefs/DRV-build.md` (part 1 resumable upload; part 2 dashboards on every device), merged as documents. **Observation 436 (the owner): Brenvo part of the app for every user in every browser**, first ask the delete question in it, then build. All worker sessions of part 8 are finished.

**Waiting for the owner**
- **430** (design themes as one place: a theme holds slides, hero, dashboards and data, every later capability adds its section; the home
  shows the default theme's hero, a dashboard and its file the hero of the theme it wears; the band's pencil stays and saves into the theme;
  the name stays "Design theme"). Mock approved ("Looks right"): https://claude.ai/artifact/Jw9DPMFb1ZpFfnBqUEM6L7 (old account; the three
  screens are described in observation 430). Waits for "start building"; recommended after S19.
- The load test (guide https://claude.ai/artifact/5HSFepmvj6qFVdQ72MUruR, from `docs/load-test.md`): the owner runs it and sends the results.
- Host settings, `docs/briefs/SEC-build.md` items 1 to 11 (on main), not blocking.
- Told, not built: the Brenvo deck's cover is green #33C74F (subtitle invisible, title about 2:1 contrast) and the closing's logo box empty;
  for the fictional-company work (`claude/fictional-data`), a small step through `tools/make-example.py` when the owner asks.

**The owner's rules that every coordinator keeps** (with CLAUDE.md's): workers at least on the stronger model at medium effort, higher by
complexity (357); the coordinator manages the bug sessions and decides their small choices by the recommended option, only a new design
choice with no clear recommendation goes to the owner; capture first, build only on "start building"; merge on the owner's word and the
targeted checks; status reports as tables; never ask for a password, token or secret; no product names of other companies, in commit titles
too ("tablet", never a brand); no model names in commits, pull requests or documents; keep the repository clean (a cleanup at every
section's end; git history is never rewritten without the owner's word); never delete Brenvo's data; hand over before the context runs out
(the automatic summary starts near 784K of a 980K window: hand over by 700K).

**Learnings**: pin every merge with `sha=` (409 "Head branch was modified": fetch and use the new head); a squash merge leaves the worker's
branch diverged, so merge main into it before its next batch; a walk block ends at the next `// ----` header or the next comment after a
blank line; the full unit run takes about 10 minutes (timeout 1300); the data budget `beforeAppKB` (now 6530) was raised three times: watch
it; inside a folder the home looks like the whole home until 431 lands (the owner thought the dashboards were gone).

## Summary for the next coordinator (superseded by FINAL STATE above; written 20 December 2026, ~00:45 UTC, at 712K of context)

**Read first, in this order**: `CLAUDE.md`, `docs/handoff.md` (its top: the owner's standing rules added today), this summary, then the
running log below (procedures and every merge), `docs/briefs/S19.md`, `docs/briefs/BX5-handoff.md` (on main), `docs/briefs/CL1-build.md`.

**Merged in part 8**: #412 to #453 (42 pull requests). 17.2 done: FL1 #412, SC-store with DM1 #413, DM2 #414, PF3b #415, SC-co #416,
DM3 #417, WF3 #418, PF12 #420, SC-sign #421, T172 #422, SEC2 #430 and its switch #441 (the script rule enforced after the owner's console
check), SC-load #431 (scripts only), WF4 #433, WF5 #434, CL1 #435 (the repository cleaned, 178 -> ~69 MB of files). The phone and tablet:
PHN1-PHN8 #419, #423-#428; 358 #432; 359 #436; 360 #437 (Brenvo's live tiles drawn once); 365 (app feel) #439, #440, #442, #443; 367
(tablet) #444; 368 #445; 369 #446; 371 #452, #453. The owner's cosmetics (CS1): 391 #447, 397/399 #448, 394 #449, 400 #450, 404 #451.
Docs: #429 (BX2 handoff), #438 (BX4 handoff). Preview https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS **version 262** (main 932c7a06; #458 NV1: Brenvo the one example). **Publishing the preview**: serve the example unpacked as JSON at `example/brenvo.json.gz` (see the log, ~02:20 UTC 20 Dec).

**Running** (each reports here by send_message; merge each by its pinned head with `sha=`):
- **BX6** `session_01R7sWUJAG49w5HnjiQ4JYN9` (BX5 handed over at #456 and is archived; its handoff
  `docs/briefs/BX5-handoff.md`): left 370 (a wide table's row as a card, to ask), 366 (Also figures from as one count), 361, 362, 364;
  363 to ask. Next observation number 372.
- **CS1** `session_01R7sWUNfVKX4vTWLwR9gaAM` (the owner's cosmetics; branch `claude/s17-CS1`; observations from 390, next 405): left 392
  (one rail), 393/395/396/398 (Upload/Folder/Drive at once, one drop engine), 401/402 (page tools off the wide top bar, the ? off the bar).
  Fence: the wide bar is CS1's, the phone/tablet bar (`PORTAL.phoneNav`) BX5's.
- **NV1 merged #458** (Brenvo the app's one example; built-in pages only on the test page `.test/index.html`; real data out). The fictional-company session is `session_01R7sWUJa9VVa5T76rPizero`
  (branch `claude/fictional-data`, renamed files at bc3ee3b1+ in `sample/brenvo/`; never merge that branch whole). The owner: the example
  is every user's and "the baseline testing document for all developments ahead". Not NV1's: NF6, the premium executive deck.

**Next, in order**: merge BX5, CS1 and NV1 as they report -> **S19** (brief `docs/briefs/S19.md`, decisions 4910-4949: the whole walk once
on the page, the preview copy and the empty start, the stronger model at **effort "xhigh"** (the owner: "Perform a full walk with
[the stronger model] extra"), then its fixes; it also carries the owner's 4874 choice) -> update the **main link**
https://claude.ai/artifact/99BSmM7c8T333prLU29rtF (still version 7) and the complete list -> a cleanup step by CL1's keep-rule -> section 19.

**With the owner**: the **load test** is the owner's to run from a laptop, guided by https://claude.ai/artifact/5HSFepmvj6qFVdQ72MUruR
(from `docs/load-test.md`); the owner sends the printed results. Host settings (`docs/briefs/SEC-build.md` HOST items 1-11: item 10 the
store's objects, item 11 directory groups) do not block section 19.

**The owner's rules added in part 8 (binding)**: workers at least on the stronger model at medium effort, higher by complexity (357);
keep the repository clean always, a cleanup at every section's end (CL1's keep-rule, in the checks rules); never delete Brenvo's data;
embedding "Keep it refused"; DM3's default 90 days typed only; 4865 fold chips at 1440; 4866 icons for a block's choices; 4870 a chart's
double click spotlights; 4874 Speed's per-month time in its menu; no product names in commit titles either ("tablet", never a brand).

**Learnings**: a block ends at the next `// ----` header or the next comment after a blank line (`tools/check-block.js`, with
`NODE_PATH=/opt/node-tools/node_modules`, the block's lines passed with their `//`); after resolving doc conflicts run
`git grep -n '^<<<<<<< '` before pushing (#438 left one); pin every merge with `sha=` (a session may push while you check); a squash
merge leaves the worker's branch diverged, so merge main into it before the next batch; the full unit run takes ~10 minutes (timeout
1300); the preview's publish is refused once per conversation until the live version is "viewed" (a refused publish counts as viewed).

## The running log
- ~06:00 UTC: read CLAUDE.md, `docs/handoff.md`, part 7's handover (final state, summary, log), `docs/briefs/s17-groups.md`, `docs/briefs/s17-2.md`,
  `docs/history/scale-review.md` (on main, #410), observations 338-340. Running at the start: **WF3** (`session_01R7sWUKdHn8ti5VUSikSz6J`) and
  the owner's bug session **BX3** (`session_01R7sWULNw71NNTTdrczrNn9`); both report here. Preview version 230 (main e86d7eb, #411).
- ~06:10 UTC: briefs written on this branch: `SC-store.md` (with DM1; 4550-4569), `PF3b.md` (4570-4589), `FL1.md` (4590-4599), `DM2.md`
  (4600-4609); each with fences (SC-store owns store.js and shSend/shTake; PF3b the slides' storage; FL1 the file's slice; DM2 the foot and
  the address). Hourly check-in `trig_017zfeje6qYvtkTy1YfQg1gY` (06:57 UTC). Next block **4610** (PF12 4610-4629 reserved, then DM3
  4630, SC-sign 4640, SC-co 4660, SEC2 4680, SC-load 4700; free from 4720).
- ~06:12 UTC: workers started on the standard model, from main, each reading its brief from this branch and reporting here:
  **SC-store** `session_01R7sWUNctobW1jCprNiRMhs`, **PF3b** `session_01R7sWUJftWrND81sNqyYnCR`, **FL1** `session_01R7sWUJE8iZb817NZk5dVhQ`,
  **DM2** `session_01R7sWUNn5wiDn8D7omCpbRU`. Running: these four; WF3 and BX3 beside. Next in order when a slot frees: PF12 (4610-4629),
  DM3 and SC-sign (after SC-store), SC-co, SEC2 (after the owner tries the drive and the deck download), SC-load last.
- ~06:14 UTC: **DM2 reported** (head bb0d2125, main in): `address` company setting, `PORTAL.brand.web` (`portal.web`), the foot editable in
  Settings > "Web address" (window titled "Address and foot"), `web` in the shared store and the backup, Help `address-foot`; decisions
  4600-4606. Risks: a third copy of the foot rule in store.js; the names column 104 -> 112 px. Coordinator's checks running.
- ~06:20 UTC, **observation 357** (the owner): "The minimum model should be [the stronger model] Medium." SC-store, PF3b and FL1 interrupted and
  archived (the owner had switched them to the stronger model in their sessions meanwhile; SC-store's and PF3b's unpushed work in their
  containers is lost: SC-store had pushed abc2e485, FL1 dc2bb739, PF3b nothing) and restarted at that model, medium effort, from their
  branches: **SC-store** `session_01R7sWULqyo59W5ewxb4v5eu`, **PF3b** `session_01R7sWUJHFju4CQnGgbLyNqL`, **FL1**
  `session_01R7sWUN3V7rWAS6MuhnfReH`. DM2 (finished on the lighter model): its merge asked of the owner. **Every worker from now: that
  model, `effort: "medium"` at least.**
- ~06:40 UTC: the owner on effort: medium is the floor, up to the highest for complex work (written into 357 and the handoff). DM2's one
  unit failure: `test_doors.Emblem` "a block's mark is written in one place": `templates/brand.js` writes `out.mark = b.mark || ""` beside
  `shell/themes.js`. `check-web.mjs` reads its cases on stdin (run by `tests/test_web.py`; not a failure). DM2 not merged; asked the owner.
- ~06:45 UTC: the owner chose **"Rebuild DM2"**: the old worker archived, `claude/s17-DM2` left unread; brief points to `claude/s17-DM2r` with the known traps. Briefs' model lines: the stronger model, medium effort.
  **DM2r** `session_01R7sWUNC8Xnh1tzePYSbdAF` (the stronger model, medium). Running: SC-store, PF3b, FL1, DM2r (all the stronger model, medium); WF3 and BX3 beside.
- ~06:55 UTC, **FL1 merged #412** (81157066; main was in; coordinator's checks: a fresh build equals `site/`, tokens, check-filelook,
  check-help, walk blocks FR-B and "A downloaded dashboard plays like the app" pass (run with `NODE_PATH=/opt/node-tools/node_modules`, the
  block's comment lines passed with their `//`); the worker's unit run 563 OK, main unchanged since). Worker archived. **Preview version
  231** (the live copy first proved equal to the build of bda30e7 but its wrapper). Notes: the show's time bar now `templates/timebar.js`
  shared by the show and the file; the Help entry `dash-file-notices` is tagged step DF1 (retag FL1 when the plan marks FL1 built: a
  follow-up); a presentation file unchanged (4597); not built: the remote's Pause/Replay in a file, pieces/tanks/walk through the year
  with matter, notices from a ranking. Running: SC-store, PF3b, DM2r; WF3, BX3. Next when a slot frees: **PF12**.
- ~07:00 UTC: **PF12** started (brief `docs/briefs/PF12.md`, 4610-4629; the stronger model, high effort): `session_01R7sWUK6Dzkcj5cvW2X4Koc`. Running: SC-store, PF3b, DM2r, PF12; WF3, BX3. Next: DM3 and SC-sign after SC-store, SC-co, SEC2, SC-load last.
- ~07:00 UTC: **SC-store reported** (head 35cd8bd8): the objects' Worker in `objects/` (rules in `objects/rules.js`), `STORE_OBJECTS` and
  optional `STORE_FILES` bindings (the owner's host steps: `docs/access.md` "The store's objects", SEC-build HOST item 10); with no binding
  the one key exactly as before; the old key's lists carried once (`seedOnce`); changes only (`shPend`, `shJoin`, GET `?since=`); "Show
  older ones"; DM1: `templates/shell/mine.js` (boards, plans, review comments both ways; typed figures up only; stickers with dashboards
  later; pictures wait for PF3b's keys). Main (FL1) merged in by the coordinator (site only conflicted: main's site, rebuilt), 52856f1.
- ~07:15 UTC, **SC-store merged #413** (95c89170; main (FL1) merged in by the coordinator; unit tests 565 OK; a fresh build equals `site/`;
  tokens; check-store, check-workspace, check-help, check-register, check-core, check-filelook; walk blocks Teamwork (2427-2502), The
  platform tools (3195-3278), The company's settings shared (3278-3401) pass). Worker archived. Preview **not** republished (nothing on
  screen without the host binding). **For the owner (HOST item 10)**: deploy `objects/` and bind `STORE_OBJECTS` (optional `STORE_FILES`).
  Not built: typed figures down to another device, stickers (with dashboards), pictures (wait for PF3b's keys).
- ~07:18 UTC: **DM3** started (brief `docs/briefs/DM3.md`, 4630-4639, medium): `session_01R7sWUMg2Y1esPZ9PcZ6Eay`. Running: PF3b, DM2r,
  PF12, DM3; WF3, BX3. Next: SC-sign (4640-4659), SC-co, SEC2, SC-load last. Walk blocks: a block runs from its first comment line to the
  next block's first line (a comment after a blank line), passed with their `//`.
- 07:19 UTC check-in (renewed `trig_01QtGbdGvHajU8Bjdp76EGBG`, 08:20 UTC). **PF3b reported** (f5288308; database `portal-canvas`, stores
  `slides` and `pics` by content hash; the whole presentation kept in memory so every `cvRead` stays synchronous; `portal.canvas` the
  door, carried in and removed; journal `portal.canvas-new`; marker `portal.canvas-db`; `PORTAL.workspace.hold`; 2,416 KB -> 1 KB a save;
  `tools/check-cvstore.js` 12/12; risks: a >6 s database answer path and an evicted database not walked; S10a 4 and DS1 1 failures same on
  main). **DM2r reported** (82008ff2; `address`, `portal.site`, Settings > Web and foot after Admin Control, `footKeep` without `mark`,
  Help `site-foot`; OL0 fails 7 the same on main: the rail's "hand" tool). Main (#413) merged into DM2r by the coordinator: rules,
  reference and help_steps both sides; site rebuilt (a19af7f); checks running. PF3b next (shared.js both sides with SC-store).
- ~07:40 UTC, **DM2 merged #414** (ce80b158; main (#413) merged in by the coordinator: rules/reference/help_steps both sides, site
  rebuilt; unit tests 569 OK; a fresh build equals `site/`; tokens; check-store, workspace, livecode, anywhere, help, core, register; walk
  blocks N5 (11713-11793), BR1 (17032-17071), DM2 (17071-17124), company settings shared (3278-3401) pass; N7 in the next block fails, not
  DM2's). Worker archived. **PF3b merged #415** (9ea6898e; main (#414) merged in: `workspace.js` LOCAL names joined (`portal.mine` and
  `portal.canvas-db`/`-new`); unit tests 570 OK; a fresh build equals `site/`; check-store, workspace, help, core, test_objects; walk
  blocks OL-2p (24625-24768), PF2 (27231-27331), Teamwork, platform tools, company settings pass). Worker archived. **Preview version 232**
  (main 9ea6898). Note: a "// ----" header ends a block too (the next block starts at the next "// ----" or a comment after a blank line).
- ~07:49 UTC: briefs `SC-sign.md` (4640-4659, high effort) and `SC-co.md` (4660-4679, medium); started **SC-sign**
  `session_01R7sWUNFYu6xXUSAduX3oXd`, **SC-co** `session_01R7sWUKCoNNaf1qaLhLL1yD`. Running: PF12, DM3, SC-sign, SC-co; WF3, BX3.
  Left in 17.2: SEC2 (waits on the owner trying the drive and the deck download), SC-load last (once, on a copy), then S19.
- ~07:55 UTC: **numbering**: main's `docs/observations.md` has BX2's 340-356 (this branch's 340, the owner's 100,000-user choices, already
  collides with BX2's 340 on main: part 7's). Part 8's "minimum model" observation renumbered **357** (was 341); BX3 told its next is 358.
  Part 7 relayed BX3's observation 356 (on `claude/s17-BX2` a6081cac, docs only): the app on a phone is not a premium phone app (seven
  screenshots; at 393 px Organization's bar 12 buttons, 5 past the edge; mixed sizes; a filter's list past the left edge; column figures
  collide; a month's hover card stays; tabs over the title; "+ Add" over the bar); the owner wants the top bar's icons under one
  three-line button. A phone-width redesign: the coordinator's to plan once BX3 sends the owner's answers.
- ~08:00 UTC: part 7 relayed BX3's four answers on 356 (all recommended: sheet from below, one Filters sheet, card in the tile, every
  screen in steps). Planned **PH** (`docs/briefs/PH.md`): PH1 the bar, the sheet, one set of sizes, `tools/check-phone.js` (4720-4749),
  PH2 dashboards (4750-4779, after PF12), PH3 the other reading screens (4780-4809), PH4 the editing screens (4810-4839). Next block
  **4840**. Brief `PH1.md` written. BX2's branch holds only 356's text beyond main (batch 6 #405 merged).
- ~08:15 UTC (after a restart): reports read. **BX2/BX3 builds 356 itself** (the owner: "I want these changes and fixes to be developed
  here as a dedicated focus session"; "Start, all steps"; "Coordinator merges each"): steps PH1-PH8 on `claude/s17-PH` (from BX2 at
  9e314da0, main merged), each reported here to merge; a tile's head on a phone = its title and one ⋯ opening the same sheet; the home's
  band compact on a phone; the sheet is AS1's side-panel sheet; at 760 px and narrower the bar's row is replaced. My PH plan marked
  superseded; the question to the owner about PH1's slot dropped. BX2's batch 6 (f302946) is already in main (#405): BX2's branch adds
  only 356's text. **WF3 reported to part 7** (55d5e7be, main bda30e70; `docs/briefs/WF3-build.md`, 4040-4059; open: 4058 the Hand chip
  makes the rail tight at 1440 (six checks failing on purpose), 4059 French option rows cut words; 34 walk failures from main's merges
  for S19). **DM3 reported** (b4a85bf8, main #415 in; `PORTAL.workspace.keeps`; "Older sources" under Your data sources; core row
  `older` in a new group `keep`; company setting `keep` {days 90, which "typed"}: defaults for the owner to confirm). **SC-co reported**
  (b93b5ee7; `python3 -m engine host <settings.json> [--out] [--dry-run]` -> `.hosts/<project>/` with site, functions, objects,
  wrangler.toml, sign-in application, HOST-STEPS.md; never calls the host; refuses secrets; `tests/test_host.py` with two invented
  companies; 582 OK). Merging DM3, SC-co, WF3 in that order.
- ~08:25 UTC, **SC-co merged #416** (feeb446d; main in; light: fresh build equals `site/`, tokens, test_host/company/rules/names/
  oldnames/portal OK; worker 582 OK). Archived. Main had moved by a data refresh (e742b9b, "Refresh the data and this month's snapshot").
- ~08:40 UTC, **DM3 merged #417** (263aa7d9; main (#416) merged in by the coordinator: help_steps both sides, site rebuilt; unit tests
  582 OK; fresh build equals `site/`; tokens; check-workspace/core/register/help/store; walk block "Older sources" (18399-18442) passes).
  Archived. **Defaults for the owner to confirm**: `keep` {days 90, which "typed"}. WF3 being merged (main in twice, 16f09b3, unit tests
  running). Running: PF12, SC-sign; BX's phone focus session (PH1-PH8 on `claude/s17-PH`). No new 17.2 worker: what is left is SEC2
  (waits on the owner) and SC-load (last).
- ~09:00 UTC, **WF3 merged #418** (021ded3c; main (#417) merged in twice by the coordinator, site only; unit tests 582 OK; fresh build
  equals `site/`; tokens). Archived. **Preview version 233** (main 021ded3). Running: PF12, SC-sign; BX's phone session. Asked the owner:
  DM3's defaults and whether SEC2 can start.
- 09:22 UTC check-in (context 306K; renewed `trig_015BhScs3zTCzV8Wq61Sq8rd`, 10:23 UTC). Reports: SC-sign, PF12, BX's PHN1 (BX renamed its
  phone steps **PHN1-PHN8**: "PH1" is the Properties panel's plan step).
- ~09:30 UTC, **PHN1 merged #419** (fb383726; main in; light: fresh build equals `site/`, tokens, check-barplan; the session's 582 OK and
  U7/U9/U14/RN1 pass; H1, HT8 fail as on main). Also lands 356's text and BX2's branch documents. BX continues PHN2 on `claude/s17-PH`.
- ~09:55 UTC, **PF12 merged #420** (f4cfd8a9; main (#419) merged in, site only; unit tests 583 OK; check-ledger/ideas/register/split;
  walk blocks Ops KPIs blocks (1855-1896), living block on a slide (27252-27307), a slide's change (27307-27407) pass). Archived.
- ~10:15 UTC, **SC-sign merged #421** (80d72d01; main merged in twice: `engine/__main__.py` both commands, `engine/company.py`
  keep+address+signin, rules/reference/help_steps joined; unit tests 591 OK before PF12, test_split/rules/company/help/portal after;
  check-store/assist/help/workspace; Teamwork (2434-2524) passes). Archived. **Preview version 234** (main 80d72d0).
- ~10:20 UTC: **T172** brief (4840-4849): host.py writes `roles.served()` for a company with groups (SC-sign's risk 3); FL1's Help retag.
  Next block **4850**. 17.2 left: SEC2 (the owner tries the drive and the deck download), SC-load (needs the owner's copy project at the
  host; once at the end). Owner questions: DM3's defaults, SEC2, the copy project.
  **T172** started: `session_01R7sWUNZUfdHk3x6kJ78yPT` (medium). Running: T172; BX's phone session (PHN2...).
- ~10:10 UTC, **T172 merged #422** (7fe58135; main in; light: fresh build equals `site/`, tokens, test_host/help/rules, check-help; worker 595 OK). Archived. Preview not republished (nothing on screen). Running: only BX's phone session (PHN2...). Waiting on the owner: DM3's defaults, SEC2, the load test's copy project.
- ~10:20 UTC, **PHN2 merged #423** (f2458021; main in; light: fresh build equals `site/`, tokens, check-barplan/help/core, test_rules/split; the session's 582 OK and U7/U9/U14/OL-3c/H1 pass). One Filters button and its sheet on a phone; `PORTAL.phoneSheet` the one sheet; `.claude/rules/kpi.md` at 199 lines (the limit). **Preview version 235** (main f245802). BX goes on with PHN3 (a dashboard on a phone).
- 10:23 UTC check-in: nothing to merge; no plan worker running (17.2 waits on the owner: DM3's defaults, SEC2, the load test's copy); BX on PHN3. Renewed.
- ~10:58 UTC, **PHN3 merged #424** (52e744d1; head 048e75c = 792a3d41 + a docs-only records note; c3917b45 before it carried conflict marks: not merged; light: no markers, fresh build equals `site/`, tokens, check-headdraw/barplan/help/core, test_rules/split/portal; the session's 595 OK, U5/DS1/OL-3d/RN1/U7 pass). A dashboard on a phone: title whole, tabs under it; a tile's head = title + ⋯ opening the sheet; figures over columns on first/last/highest; a tap's card in the tile (`PORTAL.kpiHost.tapCard`). **Preview version 236**. BX on PHN4 (the home on a phone). Lesson: merge a PH step with `sha=` pinned to the reported head.
- 11:24 UTC check-in: nothing to merge; no plan worker; the owner's three answers awaited; BX on PHN4. Renewed.
- ~12:05 UTC, **PHN4 and PHN5 merged #425** (51e800c9; head cf9da40a pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-headdraw/barplan/help/core/workspace, test_rules/split/portal; the session's 595 OK and N10/U15c/Arrange Home/the band/AF-F/U7/U5/downloaded presentation pass). The home's compact band; the show's bar on a phone; `PORTAL.phoneSheet.key`. Note: PHN1 left phone walk checks pressing bar buttons now in the sheet (U1-U4, U3b, U15b, LD1, OL2 mended, not yet run: with PHN7; the rest in PHN8's full walk). **Preview version 237**. BX on PHN6 (windows as sheets).
- 12:25 UTC check-in: nothing to merge; no plan worker; the owner's three answers awaited; BX on PHN6. Renewed.
- ~12:35 UTC, **PHN6 merged #426** (3607bdef; head 5fa00088 pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/theme; the session's 595 OK and its blocks pass; OL0 2 fails as on main). Windows as sheets on a phone. **Preview version 238**. BX on PHN7 (the editing screen).
- ~13:05 UTC, **PHN7 merged #427** (9538e138; head 95fa6ce3 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-help/core/barplan, test_rules/split/portal/theme; the session's 595 OK and S4/PH1/U1-U4/U3b/U15b/LD1/OL2 pass; RL1 'Shapes switched off' as on main). The editing screen on a phone; Redo in the ⋯ sheet (BX's own choice, records 7j). **Preview version 239**. BX on PHN8 (every screen measured, the Help entry). The owner told what SEC2 needs (the console check at the web address).
- ~13:30 UTC, **PHN8 merged #428** (69d3ff5e; head 652a59f7 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-help/core/barplan, test_rules/split/portal/theme/help; the session's 595 OK, H1/HW2/Ops KPIs blocks pass). All 27 routes measured at 375/393/430 light and dark; Help 'Use the app on a phone'. **Observation 356's plan PHN1-PHN8 complete.** Open (BX asks the owner): wide tables and charts as cards on a phone. **Preview version 240**.
- 13:26 UTC check-in: nothing new to merge (PHN8 just merged); no worker building; the owner's answers awaited (SEC2 console check, DM3 defaults, load test). Renewed.
- ~14:25 UTC, **BX2's handoff merged #429** (c2ac2dfd; docs only: `docs/briefs/BX2-handoff.md` rewritten, `docs/records.md`'s plan table with #419-#428). The owner wants BX's next work in a new session started from that handoff. BX's open owner questions: wide tables as cards; Redo on the line; a swipe on windows; the slide small with Properties open. The owner is away from the laptop (SEC2's console check waits); asked what can run meanwhile: SEC2 minus the switch, the load-test scripts, the known walk failures.
- ~14:27 UTC, the owner chose all four (away from the laptop): briefs `SEC2.md` (4680-4699, high: all but `ENFORCE_SCRIPTS`),
  `SC-load.md` (4700-4719, medium: scripts with a dry mode, the copy's steps in `docs/load-test.md`, nothing run), `WF4.md` (4850-4869,
  high: the known walk failures block by block). Started: **SEC2** `session_01R7sWUMxPXgtZcPzugFbF4E`, **SC-load**
  `session_01R7sWUMvxThMxHJJ4uvnrdK`, **WF4** `session_01R7sWUMm1RzJ5GtFcnYHBPw`, and the owner's new bug session **BX4**
  `session_01R7sWUJZdUqbw4zjKkHWdTz` (from `docs/briefs/BX2-handoff.md`; next observation 358; first the four phone questions). The old
  BX session `session_01R7sWULNw71NNTTdrczrNn9` left as it is (the owner's own). Next block **4870**.
- 14:27 UTC check-in: four just started (SEC2, SC-load, WF4, BX4); nothing to merge. Renewed.
- ~15:05 UTC, **SEC2 merged #430** (436c8123; head b736e123 pinned; main in; unit tests 602 OK (coordinator's run); fresh build equals `site/`; tokens; check-workspace/store/assist/anywhere/help). Archived. Nothing on screen: preview not republished. **The switch**: `ENFORCE_SCRIPTS = False` -> `True` in `engine/build/app.py`, build, commit `site/`, publish, once the owner says the console showed no policy line. **For the owner (SEC2 risk 1)**: the app cannot show inside another site's frame today (SEC's `frame-ancestors 'self'`), so 'Put it on a website' needs a list of sites allowed to frame it (a company setting) and the sign-in cookie sent in a frame: the owner's decision. The store and assistant now refuse other origins (incl. another branch's preview).
- 15:28 UTC check-in (renewed `trig_01PxeJWeqJowuDAVGQvHNEcq`). **SC-load merged #431** (3f9fb275; main merged in clean; test_load/
  rules/names/oldnames/portal; fresh build equals `site/`; worker 604 OK). Archived. Findings for later (4710-4712): the assistant's meter
  passed by a burst (SC-ai's counter), `objects-seeded` tripped by a fresh copy's first burst, paging by time can skip a same-millisecond
  action. Not built: the copy's assistant stand-in; signing 100,000 test tokens (the owner's choice, `docs/load-test.md` section 4).
- **Observation 358 merged #432** (42ea51cc; the previous bug session `session_01R7sWULNw71NNTTdrczrNn9` built it on `claude/s17-PH`
  da6a49c6; main (#430, #431) merged in by the coordinator, site rebuilt and pushed to that branch; tokens; check-barplan/help/core/
  workspace; test_rules/split/portal/theme/sec; U7 (16413-16476) and Arrange Home Page (17656-17771) pass). The funnel key, the Template
  window's scroll, the home's icon row, Back only. BX4 told its next number is **359**. **Preview version 241** (main 42ea51c).
  Running: WF4, BX4. Asked the owner: embedding (SEC2's risk 1); the console check; DM3's defaults.
- ~15:50 UTC: **BX4** captured observation 359 (the owner's answers to BX2's four phone questions: Redo back on the top line; a grabber and swipe-down close on every window; the Properties sheet low, about a third; wide tables keep their scroll), waits on the owner's 'start building'; told no fence beyond merging main.
- ~15:55 UTC, **the owner chose**: embedding **"Keep it refused"** (no site may show the app inside it; SEC's `frame-ancestors 'self'` stays; "Put it on a website" stays off in practice); DM3's default **"90 days, typed only"** (as built, nothing to change). Not given observation numbers here (BX4 numbers from 359); written into the handoff.
- ~16:25 UTC, **WF4 merged #433** (d5fbc6c1; head 1427734b pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-canvas/help/core, test_rules/split/portal/names; worker 611 OK, 21 of 23 touched blocks pass). Archived. **Preview version 242**. Open: 4864 Y3 reduced motion (next: log spot/back in spotbox.js); the owner's 4865 (insert bar tight at 1440: accept / fold chips into More at 1440) and 4866 (French cut words in a living block's options: size by words / shorter French / icons); WF4 changed FR/ES 'Put it on a website' to 'La mettre en ligne' / 'Ponerlo en la web'. Running: BX4 only (waits on 'start building' for 359).
- ~16:30 UTC, **the owner chose** 4865 "Fold extra chips into More" and 4866 "Icons for the choices". Brief `WF5.md` (4870-4889, high) with 4864 Y3. Next block **4890**.
  **WF5** started: `session_01R7sWUK5P8zYTSojq3b5AVJ`. Running: WF5, BX4.
- ~16:45 UTC, the owner: "Clean up the kit repository by removing unnecessary documents or old unused data... Anything that is not relevant needs to be removed." Surveyed (178 MB, 1,738 files); asked: chose **all seven groups A-G** and **"Delete completely"** (git history untouched). Brief `CL1.md` (4890-4909, high): the keep-rule (anything read by rules, checks, code, running steps, the owner's host steps). Next block **4910**.
  **CL1** started: `session_01R7sWUMRZdjjNiruVZoXrNE`. Running: CL1, WF5, BX4.
- ~16:55 UTC, the owner: "Always keep the Git repo clean. Every now and then, remove unused, irrelevant, old data. The Git needs to be as clean as possible." Written at the top of `docs/handoff.md`; CL1 asked to write it into the rule files on main. Asked the size if moved to the owner's own home: ~53 MB of files after CL1 (~25 MB without the built `site/`; ~21 MB of code alone); 500 MB with history.
- 16:29 UTC check-in (context 464K; renewed `trig_01DKb3xAtYh7mxMmmShJUj1G`, 17:30 UTC): nothing to merge; running CL1, WF5, BX4. The owner asked what moves to the owner's own home as the core studio: answered (the studio ~17 MB: templates, assets but people/template, engine, themes, functions, objects, settings; with checks and rules ~27 MB; leave behind site/, data/, roles/access, assets/people, assets/template, history).
- ~16:40 UTC, the owner chose: **the full walk (S19) after BX4, CL1 and WF5 merge** (the script switch only writes `site/_headers`, read by the host alone, so it does not change what the walk sees; it can come before or after).
- ~16:50 UTC, the owner: "Perform a full walk with [the stronger model] extra" (the stronger model, extra effort), "After the merges". Brief `S19.md` (4910-4949) ready; S19 starts once BX4, CL1 and WF5 are merged. Next block **4950**.
- ~16:55 UTC, the owner: **"Do not delete Norvelo data"**. CL1 told: keep all of `sample/`, the branch `claude/fictional-data`, every document mentioning Norvelo or the fictional data, and the briefs of steps held until after 19 (FD1-FD3, NF1-NF6, RS5/RS6, the swap).
- ~17:00 UTC, the owner: "That session is still work in progress" (the Norvelo session, branch `claude/fictional-data`): nothing of it is touched; CL1 changes only main's files and never a branch.
- ~17:00 UTC, **the Norvelo session** (`session_01R7sWUKMS2s3o86vv6x5pbA`) sent six new findings (with the owner's yes; `sample/fictional/HANDOFF.md` 4c on `claude/fictional-data`): (1) a dashboard with live tiles draws its first tab once per live tile (Executive overview 8 times, 24,908 px; on every main #295-#433); (2) a text's Note line not shown; (3) the basket adds to a new 'Main' tab; (4) a new text starts as 'Your text', a text beside a tall chart grows to its height; (5) Add a chart opens on the last source used; (6) a correction of item 11. Sent to **BX4** to capture (360 on) and ask the owner; (1) first, before S19.
- ~17:10 UTC, **WF5 merged #434** (54bcea7e; head 2e750287 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-spotlight/dive/core/help/register/cards, test_rules/split/portal; worker 611 OK; its blocks pass but Living blocks' French Speed check, 4874). Archived. **Preview version 243**. Owner to confirm 4870 (a chart's double click = the spotlight where `spot` is on, else Dive in) and choose 4874 (Speed's row in French: wide row / per-month time in the menu / three icons). Running: CL1, BX4.
- ~17:15 UTC, **the owner chose**: 4870 confirmed as built ("Spotlight; Dive in on title"); 4874 "Per-month time in menu" (added to S19's brief).
- ~17:25 UTC, **CL1 merged #435** (13f6aac6; head c20187e7 pinned, WF5 merged in by the worker; Norvelo's 16 documents restored before it (FD1-FD3, NF1-NF5, CT1-build, OL-0-build...), `sample/` untouched (34 files); light: fresh build equals `site/`, tokens, check-parts/phrase/help, test_rules/names/oldnames/portal/split/help; worker 611 OK). Repository 1,739 -> ~1,088 files, 178 -> ~69 MB (history untouched). Kept against 'delete all' by the keep-rule: `docs/history/build-editor/` (the editor-build workflow reads it) and `sources/chargeback_data_dtc_nam_chargeback.html` (`tests/messy.py`'s untidy-file tests). Settings' 'Earlier months' hidden until the next snapshot. Its note added at the top of `docs/handoff.md`. Archived. Running: BX4 (waits on 'start building'). S19 next after BX4.
- 17:30 UTC check-in: nothing to merge; BX4 waits on the owner's 'start building'; S19 after it. Renewed.
- ~17:50 UTC, **observation 359 merged #436** (f1e554f1; BX4's head 0154e6f + aef344c (observations 360-364, the Norvelo findings, docs only); main in; light: fresh build equals `site/`, tokens, check-help/barplan/core, test_rules/split/portal/help; BX4's 611 OK and its blocks pass). Redo on the phone's top line, a swipe on every window, Properties low; `beforeAppKB` ceiling 6500 -> 6510 (2.45 KB of code, accepted). **Preview version 244**. Asked the owner: S19 now, or after BX4 builds 360-364 (the Norvelo findings, the tab drawn per live tile first).
- ~18:10 UTC, the owner chose: **S19 after BX4 builds 360-364** (the Norvelo findings). Waiting on BX4.
- ~18:35 UTC, **observation 360 merged #437** (eae97212; BX4 head 4d589350 pinned; main in; light: fresh build equals `site/`, tokens, test_rules/split/portal; the NF5 (360) check passes (block 22612-22667); BX4's 611 OK). A dashboard with live tiles drawn once. **Preview version 245**. BX4 notes: U17's phone check (control beside Upload, dark, French) fails on main too (likely from 358's title row) — for S19; observation 366 (Executive overview at 1440: the title row's 'Also figures from' runs over the tabs) asked of the owner; the owner chose for **365** (a phone app's feel: touch feel, sliding pages with swipe back, a bottom tab bar, large titles with glass bars), order '360 first, then phone feel', then 361-364. S19 waits on BX4's 361-364 (and now 365, by the owner's order).
- 18:31 UTC check-in (renewed `trig_01LF8s4Zire47BK3uG3FwmGs`). **BX4's handoff merged #438** (7633f064; docs: `docs/briefs/BX4-handoff.md`, 366's answer 'Fold into a count'). BX4 archived. **BX5** started (`session_01R7sWUK9PjQJZcfo44FKoUd`, high): 365 the phone's app feel first (pictures, then the owner's exceptions to HT8 and HT4/RL1b), then 361-364, 366's place asked; next observation 367. `beforeAppKB` at 6,501.41 of 6,510. S19 after BX5's 365 and 361-364.
- ~19:10 UTC, **365 step 1 (touch feel) merged #439** (85cf95c4; BX5 head 08c5517 pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/theme; BX5's 611 OK, BX4 block +2 pass). Keys sink 0.96 (the owner's HT8 exception), sheets follow the finger and spring (`motion.spring`). Also removed a stray conflict marker **I left** in `docs/records.md` at #438 (lesson: after resolving docs conflicts, `git grep -n '^<<<<<<< '` before pushing). **Preview version 246**. BX5 on step 2 (pages slide in, swipe back).
- ~19:40 UTC, **365 step 2 (pages slide) merged #440** (ffc57cae; BX5 head a753d301 pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/parts_names; BX5's 612 OK, BX4 (+4) and WIN1 pass). New `tests/test_parts_names.py` check: a shell name declared once. **Preview version 247**. BX5 on step 3 (the bottom tab bar). The owner is at the laptop for the SEC2 console check (guided).
- 19:33 UTC check-in (context 549K; renewed `trig_01RooGongEBtfw1m7bnpig27`, 20:35 UTC): nothing new to merge; BX5 on 365 step 3; the owner's SEC2 console answer awaited.
- ~19:55 UTC, **the owner's SEC2 check**: at dtckit.pages.dev with the console open, the drive and the presentation download both worked; a
  filter on "Security Policy" showed nothing (the other lines were the drive provider's own: COOP, 401 from its picker, unload). **The
  script rule enforced, merged #441** (489c3eed; built by the coordinator: `ENFORCE_SCRIPTS = True`, test_sec's switch test held on,
  the rule and reference files; fresh build equals `site/`, tokens, test_sec/portal/split/rules). Nothing on screen in the preview.
- ~19:53 UTC, the owner: "I have a few cosmetic changes. Can you create a session I can work with?" Started **CS1** (cosmetics,
  `session_01R7sWUNfVKX4vTWLwR9gaAM`, high; observation numbers from **390** so as not to collide with BX5 from 367; reports here).
- ~20:30 UTC, **365 step 3 (the tab bar) merged #442** (5ff1baf5; BX5 head 2752e913 pinned; main (#441) in; light: no markers, fresh build equals `site/`, tokens, check-help, test_rules/split/portal/sec; BX5's 612 and BX4/BX5 (+5) pass; HT8 'Both slides move' as on main). Ceiling `beforeAppKB` 6510 -> 6520 (covers step 4). **Preview version 248**. BX5 on step 4 (large titles, glass bars).
- 20:35 UTC check-in: nothing to merge; BX5 on 365 step 4; CS1 open. Renewed.
- ~20:55 UTC, **365 step 4 (large titles, glass bars) merged #443** (9955bc3e; BX5 head f6f07cb3 pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/theme; BX5's 612 and BX4/BX5 (+3) pass). **Observation 365 complete** (#439, #440, #442, #443). **Preview version 249**. New: **367** (the owner: "Remember, what you're building should align with tablet also"; an tablet 744-1366 gets none of 365; at 820 the computer's bar runs off), BX5 asking the owner. The owner asked where to review the top bar's and a dashboard's top-right icons: told CS1 for a computer, BX5 for phone/tablet. ~20:40 UTC the owner asked why data reappears after clearing the browser on the preview: explained (the artifact runs at its own sandboxed origin; clearing claude.ai's site data leaves it; the artifact db keeps section labels/flow and Organization edits); the owner chose 'just explain', nothing built.
- ~21:15 UTC, **367 (the phone's navigation on an tablet) merged #444** (267dcfec; BX5 head a31038f9 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-help, test_rules/split/portal/theme; BX5's 612 and BX4/BX5 (+3) pass). `PORTAL.phoneNav`: <=640 or coarse pointer without hover up to 1366. **Preview version 250**. BX5 next: **368** (six phone faults: Download window scroll; a show on a phone; the home's New in the top bar and bigger kind icons; a tap away cancels search; the band's pencil; the home's top bar), then 361-364.
- ~21:20 UTC, **CS1** reported its plan: 12 observations 390-402 ("complete"), building in batches: 391 Download window (small tiles; Whole portal, Information only and its Reset order deleted), 397 the tour deleted, 399 a delete icon on arranging tiles, 400 one house field, 392 one rail, 393/395/396/398 Upload/Folder/Drive act at once + one drop engine, 394 the owner's new logo everywhere, 401/402 page tools out of the top bar, the ? off the bar. **Overlaps settled** (both told): the Download window is CS1's (BX5 drops 368(a)); the home's bar: CS1 the wide bar, BX5 the phone/tablet bar (`PORTAL.phoneNav`).
- 21:36 UTC check-in (context 612K; renewed `trig_017v5jJZ64ceWX8iLv41KMos`, 22:37 UTC): nothing to merge; BX5 on 368, CS1 on 391 first.
- ~21:50 UTC, **368 (six phone faults) merged #445** (2b2e591b; BX5 head c9d22505 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-barplan/help, test_rules/split/portal/parts_names/core_engine; BX5's 612 and BX4/BX5 (+4), U14, downloaded presentation, AF-F pass). BX5 built 368(a) as a general window scroll before my message; CS1 told to keep it. **Preview version 251**. BX5 next: 366, then 361-364 (asking the owner whether a new session).
- ~22:10 UTC, **369 merged #446** (3208945e; BX5 head e3378259 pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/frame/names; BX5's 612 and BX4/BX5, bottom rail, RN1 pass). A dashboard's Add on the top bar on a phone and a tablet; the title right under the bar. **Preview version 252**. BX5 wrote `docs/briefs/BX5-handoff.md` (next observation 370; left: 366, 361, 362, 364; 363 to ask). **Lesson: no product name in a commit title** (my #444 title named a tablet brand; history is not rewritten; 'tablet' from now on; this log's mentions changed).
- 22:37 UTC check-in: nothing to merge; BX5 on 366/361-364 (or a new session, the owner's choice), CS1 on 391. Renewed.
- ~22:55 UTC, **CS1 batch 1: 391 merged #447** (893a3e42; CS1 head 9ee55634 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-barplan/help/filelook, test_rules/split/portal/names; CS1's 612 and its Download blocks pass; U11 and BR1's phone part fail as on main). The Download window as small tiles; deleted on the owner's word: Whole portal + Share, Information only, the window's Reset order. **Preview version 253**. CS1 next: 397 (tour deleted) + 399.
- ~23:35 UTC, **CS1 batch 2: 397 and 399 merged #448** (2d6c9c0b; CS1 head 799552a9 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-workspace/help/core, test_rules/split/portal/names/theme; CS1's 612 and its blocks pass; U15d, PT1, check-start upload fail as on main: for S19). The tour deleted on the owner's word; a Delete on every tile while arranging. **Preview version 254**.
- ~23:45 UTC, **CS1 batch 3: 394 (the owner's new logo) merged #449** (90694133; CS1 head faef3ff4 pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/names/brand; CS1's 612 and its blocks pass). `assets/app/logo-original.png` (658 KB) kept as the source. Page 33 KB lighter. **Preview version 255**.
- 23:38 UTC check-in (context 641K; renewed `trig_01WNAMryw8QR8YMGuqfqE1ps`, 00:39 UTC): nothing to merge; BX5 (689K context) fixing the page slide and the bar's repaint on a phone; CS1 on 400, 392, 393/395/396/398, 401/402.
- ~23:55 UTC, **CS1 batch 4: 400 (one field of the house) merged #450** (aa172c46; CS1 head 651349d3 pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/fields/theme; CS1's 615 and its blocks pass). **Preview version 256**.
- ~00:05 UTC 20 Dec, **404 (the arranging tile's Delete in red) merged #451** (b99ecc74; CS1 sent it after #450 was merged; main merged into its branch by the coordinator; light: fresh build equals `site/`, tokens, test_rules/portal). CS1 told to send a batch's head only when done adding.
- ~00:15 UTC 20 Dec, **404 merged #451**, preview **257**. The owner asked for a full report and about the Norvelo updates; answered with
  tables. **The owner chose**: Norvelo merged **before S19** (the swap-in-data skill; the Norvelo session `session_01R7sWUKMS2s3o86vv6x5pbA`
  asked to finish its step and send the hand-over; then one swap worker); the load test **now**, guided ("Guide me through load test steps
  now. Let's do it now."). S19 now waits on BX5, CS1 and the Norvelo swap.
- ~00:20 UTC: the Norvelo session is inactive (send_message refused); **NV1** started (`session_01R7sWUKZHAzm1ZH6smpnXcK`, high): the swap from `sample/fictional/HANDOFF.md` and the skill, asking the owner its open questions first, then building on `claude/s17-NV1` (never touching `claude/fictional-data`). Guiding the owner through the load test now (`docs/load-test.md`).
- ~00:30 UTC: the owner asked the load-test steps as a page: created https://claude.ai/artifact/5HSFepmvj6qFVdQ72MUruR (five steps with copy buttons and ticks, the warnings, what to send back; source in the scratchpad, from `docs/load-test.md`).
- ~00:35 UTC, **371 merged #452** (708565cb; BX5's new branch `claude/s17-BX5b` head c201f55f pinned; main in; light: no markers, fresh build equals `site/`, tokens, test_rules/split/portal/names/oldnames; BX5's 612 and its blocks pass). The home's phone/tablet bar (M + band logo), one search row, All by default, a back key on every sheet and window. Fixed test_names on main (CS1's 403 named file products; CS1 told). `beforeAppKB` 6520 -> 6530 (third raise today: watch it). **Preview version 258**. BX5: 370 captured, questions not yet asked.
- ~00:45 UTC, **371 follow-up merged #453** (778f19ec; BX5b head c5215711 pinned; light checks pass). The home's phone bar fits with Back (320-393); New's second tap closes. **Preview version 259**.
- ~00:50 UTC: **the fictional-company session is `session_01R7sWUJa9VVa5T76rPizero`** (the older `session_01R7sWUKMS2s3o86vv6x5pbA` inactive). It relayed the owner's words: merge the example (How to, business dashboards, presentation, backup) as every user's example and **the baseline for testing all development**. **Norvelo is renamed Brenvo** (`claude/fictional-data` bc3ee3b1+: `sample/brenvo/`, backup `sample/brenvo/showcase/workspace-backup.json`, logos in `sample/brenvo/brand/`; review link https://claude.ai/artifact/TGSSsq4edRSVfKuosrFckM). NV1 told to take the renamed files, not rename itself. Not NV1's: NF6, the premium executive deck.
- 00:39 UTC check-in (context 712K; renewed `trig_015rbR8pxaPGyxZRZPN5F1Px`, 01:40 UTC). The summary at the top written for the next coordinator.
- ~00:55 UTC, **CS1 batch 5: 401/402 merged #454** (a3c3869c; CS1 head 5715b11d pinned; main in; light checks pass; one phone check each in U7, U14, PT1 fails as on main: S19). The ? off the bar everywhere; the home's and a presentation's page tools in the page (`PORTAL.shell.barDown`). **Preview version 260**. CS1 left: 392, 393/395/396/398.
- ~01:30 UTC, **CS1 batch 6: 392/403 merged #455** (b719b619; CS1 head 763987e9 pinned; main in; light: no markers, fresh build equals `site/`, tokens, check-bringin/chooser/core/help, test_rules/split/portal/names/rails/fields; CS1's 619 and 77 blocks, eight failing as on main for S19: filters on the whole page; Connectors joined/redesigned; N7 Paste a description; U11 phone file; U17 phone control by Upload; Living blocks in French; panel words at 390/360). One rail for every row of choices. **Preview version 261**. CS1 left: 393/395/396/398.
- 01:40 UTC check-in (context 731K; renewed `trig_015d7qoNkEovVHKwiqVKeqGu`, 02:41 UTC): nothing to merge; running BX5, CS1 (393/395/396/398), NV1.
- ~01:55 UTC, **BX5's handoff merged #456** (ab611b94; docs only: `docs/briefs/BX5-handoff.md`, 370's choices 'B: card with months drawn', 'Phone and tablet'; next observation 372). BX5 hands over to **BX6** (id to come). **366 given to CS1** (the title row it reworked in 401/402); BX6 keeps 370 and 361-364 (363 to ask).
- ~02:00 UTC: **BX6** `session_01R7sWUJAG49w5HnjiQ4JYN9` (from `docs/briefs/BX5-handoff.md`): told 366 is CS1's (CS1 confirmed, after 393-398); BX6: 370, 361, 362, 364, 363 to ask. BX5 archived.
- ~02:05 UTC: **NV1 reported** (166fd007, main ab611b94 in): Brenvo the only example (`sample/brenvo/example.json.gz`, 6.5 MB, fetched once per browser by `templates/shell/example.js`), `portal.config.json` `pages: []` (no company data in the app), the built-in pages kept for testing (`python3 -m engine build --test` -> `.test/index.html`, the walk's default), the real data out, `DTC_Template.pptx` deleted, Orveno as test data; the owner's answers in `docs/briefs/NV1-build.md`; decisions 4910-4915 (S19 renumbered 4950-4989). **Publishing now needs files** {"example/brenvo.json.gz": {from: ".artifacts/example/brenvo.json.gz", contentType: "application/gzip"}}. Full unit run started by the coordinator.
- ~02:20 UTC, **NV1 merged #458** (932c7a06; NV1's later commit 6e909435 (the rename taken from the fictional-company session) and the
  owner's #457 (the data plan, docs only, merged by the owner) merged in by the coordinator; unit tests 620 OK on 166fd007, then on the
  final tree test_names/oldnames/rules/portal/split OK, a fresh build equals `site/`, tokens, the NV1 walk block (7090-7269) passes).
  Archived. **Preview version 262**. **Publishing the preview now**: the artifact refuses `.gz`/`application/gzip`, so the example is
  served **unpacked** at the same path: `gunzip -c .artifacts/example/brenvo.json.gz > <scratch>/brenvo-example.json`, then publish with
  `files: {"example/brenvo.json.gz": {"from": "<scratch>/brenvo-example.json", "contentType": "application/json"}}` (25.5 MB, under the
  32 MB limit; `templates/shell/example.js` unpacks only gzip bytes, else reads the text). The publish skill on main still says
  application/gzip: correct it in the next small step.
- ~02:25 UTC: NV1's two findings for the fictional-company session (deck cover green with an invisible subtitle and a 2:1 title; the closing's empty logo box) NOT delivered (that session is inactive too): told the owner; a later change to the example comes to main as a small step via tools/make-example.py. BX6's 366 question was answered at ~02:00 (CS1's).
- ~02:45 UTC, **370 merged #459** (86e037c8; BX6 head 53034fd3 pinned; main in; light checks pass). A wide table's one row as a card on a phone/tablet. **Preview version 263** (example served unpacked). **The owner's rule**: "Can you manage Bugs Session BX6 rather than that session asking me every time to fix the next bug?" BX6 told: build 361, 362, 364, then 363 (its recommended option, decided by the coordinator on the owner's delegation) without asking; questions to the coordinator, who decides; only a real new design choice with no clear recommendation goes to the owner.
- ~02:42 UTC check-in: context about 780K (last read before compaction); BX6 (361, 362, 364, 363) and CS1 (393/395/396/398, then 366) working; nothing reported. Check-in renewed for 03:42 (trig_01KkpQpLxP4aEGSPzcRL7xxD). S19 waits for BX6 and CS1.
- ~02:50 UTC: context compacted at about 784K (the automatic limit is below the planned 850K handover; the project's rule is 700K). The owner chose "Keep going through S19": part 8 stays on, starts S19 after BX6 and CS1 merge, and hands over after S19.
- ~03:10 UTC: owner's observation 430 (design at one place: a theme for slides, hero, dashboards, data and later capabilities) captured with the owner's four choices and a mock (https://claude.ai/artifact/Jw9DPMFb1ZpFfnBqUEM6L7); waits for "start building". Main had #460 (the owner's data build handoff, merged by the owner). **CS1 batch 7 merged #461** (9756fd0c; CS1 head fe076b91 pinned; main in; light checks and the new block pass): 405 (no second New in a folder, deleted), 406 (a folder's path starts at its name; Back steps up), 407 (the home's row on a computer and tablet; "Your documents" heading deleted). **Preview version 264.**
- ~03:25 UTC: **BX6 batch 2 merged #462** (575712bc; main #460/#461 merged into BX6 by the coordinator, site rebuilt; light checks, BX6's block and CS1's block pass): 361 (a text tile's Note kept, under its words, in the page's file), 362 (basket piece on the tab shown), 364 (not reproduced; a walk check holds it). **Preview version 265.** BX6 had said it would ask the owner 363's two questions: told to take its recommended options (the owner's delegation) and report.
- ~03:35 UTC: the owner: "what happenned to Brenvo dashboard" (gone from the home in the preview). Checked: version 265 in a fresh browser lists the example's dashboards; the example is given once per browser and pieces deleted with the three dots stay deleted (Recently deleted keeps them 7 days; the preview's storage is its own origin). Asked; the owner chose "No, Recently deleted is enough": no button to give the example again is built.
- ~03:50 UTC: the owner's dashboards "vanished": first inside the folder "Brenvo" (observation 431 captured: the logo and Back take you home, a back arrow on every page; waits for "start building", for CS1); then at the root no dashboards at all (observation 432): sent to BX6 as urgent, before 363.
- ~03:40 UTC: the owner asked "Is anyone fixing dashboards?". BX6 was still finishing 363 (long walk blocks), so 432 was moved to a new worker **BX7** (session_01R7sWUJydMxYi1CXy5JCxSd, branch claude/s17-BX7, the stronger model, effort high); BX6 told to finish 363 and leave 432. CS1 building 431 in its own worker after its 393 batch.
- ~03:45 UTC: **the owner moves to a new account** ("I have just 5% credit left"). Handover written at the top of docs/handoff.md; the workers told to push their work now. Part 8 ends here.
