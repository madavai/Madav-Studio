# Handover of section 15

Written by the coordinator of section 15 (`session_01R7sWULpdgWBaZPZHGLqpqF`) for the coordinators of sections 16, 17 and 19, at the end
of section 15 (13 December 2026).

## Where things stand
- **Section 15 is complete**: N1 to N16 (N15 in six parts, a to f) and S17, one worker session each, each brief in `docs/briefs/`,
  each merged into main and live: DTCKit/DTCKit#180, #181, #182, #183, #186, #190, #191, #192, #197, #198, #200, #201, #202, #203, #204,
  #205, #206, #207, #208, #209, #210, #211. Decisions 992 to 1262 (1200 to 1219 are the restructuring's, RS2's `docs/adr/`); **the
  next free decision is 1263**.
- **The full walk** (S17) ran to its end: the page and the served preview 1,654 checks each, the empty start 24 of 24; every older
  failure noted during the round fixed in the app or its check brought to what the round built (`docs/round-summary.md`, S17).
- **The preview** is version 55 (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, slug 192ecfe5-399b-4a0b-aa0a-4ea142773b83). **The
  main link** (https://claude.ai/artifact/99BSmM7c8T333prLU29rtF, slug 41ed7ef4-72a5-4b7f-aa8d-13a4abe209f0) is version 3 (id
  1797172025-fab6), published from main after #211 by the coordinator (the build's `.artifacts/dtc-portal.html` wrapped as the
  handoff says, published with the Artifact tool after reading it; the capabilities carried forward); "Madav by default" and N16's
  block passed on the served copy.
- **What the owner can now do, the complete list, what is left for the owner and the known limits of every step**: S17's entry of
  `docs/round-summary.md` ("The complete list of section 15", "Left for the owner", "Known limits, gathered from every step", "The
  mock compared": the differences left for the owner to judge). Every step's worker report is copied there whole.
- **Left for the owner** (not blocking): open one presentation file written by the app in a desktop presentation program; the
  assistant panel's logo and its "switched off" text (observation 67); the mock's section 6 duplicates; observation 63; R7b (decision
  788); the mock differences listed in S17's entry.

- **Section 16's coordinator**: `session_01R7sWULYrQoEvUPt67qT8QZ` ("Coordinator: section 16"), started 13 December 2026 at 14:30
  UTC; it writes U1's brief and starts no worker until the old coordinator says the gap is closed.

## How section 15 was run (keep it)
- One step at a time; before each worker, `docs/briefs/<step>.md` written and pushed (the row word for word, the owner's words, the
  mock, the standing rules, what earlier steps built, the first free decision, the checks, the preview, the report); the worker's
  starting message only names that file.
- The merge (the coordinator's): fetch; merge main into the branch when it moved (documents conflict at every squash: keep the branch's
  side inside the hunks only, rebuild `site/`, never `--ours` on whole code files); build clean; unit tests; `tools/tokens.py --check`;
  `git merge-tree --write-tree origin/main HEAD` one hash; the step's own block by `tools/check-block.js` (and any block the step
  touched); push; the pull request; squash merge; the Cloudflare Pages check on the merge; the worker's report copied into
  `docs/round-summary.md`; the handoff's line; archive the worker; the next brief; the next worker.
- Untrusted content a step brings in (an uploaded HTML file, a pasted table, a formula) was read in its code before the merge: N13's
  live object is a frame sandboxed to scripts alone under a Content-Security-Policy of nothing; N15c's formulas are read into a tree by
  fixed rules (no eval, no Function); N15f's pasted markup is read as text, never put into the page.
- A worker session sometimes leaves conflict markers in a document after a merge of main (N15e did, in `docs/handoff.md`): look for
  `^<<<<<<<` in `docs/*.md` before every merge.
- Check-ins every hour (send_later) catch a worker that stops without reporting; one did (S17, waiting on its walk): a message asking
  for its result was enough.

**Read first: how the restructuring changes a build** (the owner, 13 December 2026: "Have to be briefed if there is any impact on
them and on how to change their build"): the last block of `docs/plan-editor.md` (section 21, "How the restructuring changes a build",
seven points). It goes, or a pointer to it, into every worker's brief and into the brief for the coordinators of sections 16, 17 and
19. The two that change a worker's build today: rules are read from and written to `.claude/rules/<area>.md` and
`docs/reference/<area>.md`, never the root `CLAUDE.md`; and a worker merges main before its first commit.

## To carry to sections 16 and 17 (given while section 15 ran; nothing of it changes section 15)

- **Observation 97, living slides (animation without a model)**: its mock `docs/mocks/living-slides-mock.html`; plan section 17 now
  starts with steps L1 to L6 (Fable for L1, L3, L4; Opus for L2, L5, L6; confirmed by the owner). The owner's rule for them: keep it
  simple, no new screen or window.
- **Observation 98, a dashboard downloaded as HTML must look and act as the dashboard**: plan section 16, step U11, after D5, Opus
  (confirmed by the owner). It includes the front page's band on top of the file (the band's logos, colour and picture, with the
  dashboard's name as its text; no band when the band is off in Settings), on the interactive file, the information-only file and a
  dashboard's PDF report; not on a presentation file.
- Observations 90 to 96 and plan sections 16, 17 and 18 (the coordination rules) are on the branch; read them in
  `docs/observations.md` and `docs/plan-editor.md`.
- **Observation 99, the data sheet**: folded into `docs/plan-data.md` section 3c (not the editor plan; the data session was told);
  its mock `docs/mocks/data-sheet-mock.html`.
- **Observation 100, charts at the frontier**: plan section 19, steps C1 to C12 and S20, runs after section 17 with a coordinator of
  its own (Fable for C1, C2, C10; Opus otherwise; confirmed by the owner). The owner's two rules there: nothing built twice, and
  friendly to switch on (a click on a part of a chart; no new window). Its mock `docs/mocks/charts-missing-mock.html`. **Section 18's handover chain now ends 15 -> 16 -> 17 -> 19.**
- **Observation 101, a folder the app picks its files up from**: plan section 16, steps U12 and U13; its mock
  `docs/mocks/watched-folder-mock.html`.
  - **U12, a source watches a folder** (told and confirm, or Autopilot a source; Opus, confirmed by the owner). The owner's rule: on a
    computer a cloud drive is reached **as the computer's user, never as an app** (the page reads the folder the drive's own program
    keeps on the disk; no app registered, no sign-in window, no organization's approval; nothing is built to get round an
    organization's control). Where a browser refuses folder access: the Upload that exists. Two checks for the build: files kept
    online only; a drive's own document type is a shortcut, not a file.
  - **U13, "Choose from my drive" with the drive's sign-in** (after U12; Opus, confirmed by the owner): only where no folder of the
    drive is on the device (a phone); before building, verify from the makers' current documentation whether watching a folder needs a
    wider permission and review; the owner registers the app with each drive's maker first.
- **Observation 102, Madav Studio on iPhone and iPad**: plan section 20, steps M1 to M4, started by the owner ("start building the
  app") and run **in parallel** by a coordinator of its own (`session_01R7sWUJVp3hWFTWbhonkWBr`) on its own branch
  `claude/madav-studio-app`, touching only `mobile/`, an allowed-list file and its job, merging its own pull requests into main. So
  main gets commits that are not this round's: run the merge-tree check against `origin/main` before every merge. It does not push to
  `claude/charming-clarke-hi2dzl`. Section 20 stands outside the editor chain (15 -> 16 -> 17 -> 19).
- **Observation 103, the repository shaped for Madav.ai** (`docs/plan-restructure.md` and plan section 21; nothing of it is built until
  the owner says "start building"). The owner chose "A now, study B first" for the restructuring, "Keep building all rounds" (sections
  15, 16, 17 and 19 go on as planned) and, for section 20 (the phone app), "Pause it until the direction is clear". When the owner says
  "start building" for it: step RS1 moves CLAUDE.md's rules into `.claude/rules/<area>.md` **at a clean point between two steps of the
  running section** (its coordinator holds the next worker until RS1 is merged; from then a step writes its rules into its area's
  file, not CLAUDE.md); steps RS4 to RS7 are meant for between two sections.
  **RS1 merged** (DTCKit/DTCKit#194, squash 2d77ada, 13 December 2026; built by `session_01R7sWUJAMkxtydayCPPGJeH`): `CLAUDE.md`
  is a short root (its last table names each area). **From then on a step writes its rules into its area's two files**: the full text
  into `docs/reference/<area>.md` and the rule in one line into `.claude/rules/<area>.md` (only `paths:` as front matter, under 200
  lines), **never into CLAUDE.md**; a line of the old file reworded or removed on purpose goes into `tests/rules/retired.txt`;
  `tests/test_rules.py` checks all of it. Every brief from N10 on says so; N9 was told while it ran.
- **Observation 105, the restructuring delegated to the old coordinator** (`session_01R7sWUMBKPHWtSo2NBmR54s`, RS2 to RS8 of
  `docs/plan-restructure.md`). RS2 (skills and `docs/adr/`) runs beside a section and needs no hold; it asks the running coordinator
  for the next free decision number and takes a block of twenty from there. **RS3 to RS7 run only at a boundary between two
  sections**: when a section's last step is merged and before the next section's first worker starts, its coordinator messages the
  old coordinator and **waits for its answer** (which steps run at that boundary, and when they are merged). **Every coordinator after
  this one does the same at its own boundary.**
- **Decisions 1200 to 1219 belong to the restructuring** (given to RS2, `session_01R7sWUMFa861HdwbodzWLEt`, 13 December 2026, for
  `docs/adr/`). The editor rounds number from where the last step stopped and **skip 1200 to 1219** when they reach them (next: 1220).
- **Observation 106, the whole app realigned to the Madav house theme's principles**: the yardstick is
  `docs/reference/house-principles.md` (Madav's own eight rules: four text sizes 30/16/14/12.5, weights 400/500/600, corners 9 and 6
  with the switch the one pill, one control height 32 and row height 28, the title font names and the reading font reads, under the
  pointer the accent's tint and nothing lifts or glows, only floating things cast the floating shadow, gaps from 4, 8, 12, 16, 24, 32,
  a value in one shared place). It sharpens observation 72: **every worker's brief names that file**, and so does the brief for the
  coordinators of sections 16, 17 and 19. The audit HT1 runs beside the rounds and changes nothing; **the realigning (HT2 on) runs
  only at a boundary between two sections**, like RS3 to RS7 (the old coordinator says which at the boundary message).
  **HT1 merged** (DTCKit/DTCKit#199, `docs/house-audit.md`, documents only). The owner's exceptions are the table "Exceptions the
  owner granted" in `docs/reference/house-principles.md` (charts keep their lift, sheen and 3D; the rows of buttons with icons,
  less-and-more and the colour circle stay; Settings' font and weight stay; figures stay in the brand colour). **New work follows the
  book; workers do not realign what exists** (HT2 to HT9, at the boundary after S17, with RS3 to RS7). The touch height stays 36 in the
  checks until HT2.
- **The gap after section 15** (observation 106, the owner chose "All in this gap"): once S17 is merged, **RS3 to RS7 and HT2 to HT9 run
  before section 16's first worker starts**, two at a time, about half a day to a day, run by the old coordinator
  (`session_01R7sWUMBKPHWtSo2NBmR54s`). The coordinator of section 15 messages it at the boundary and writes this handover; **section
  16's coordinator writes U1's brief but starts no worker until the old coordinator says the gap is closed**, and then names in its
  briefs what moved, as it says (`docs/plan-restructure.md`, part 3).
