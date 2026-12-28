# Handover of section 16

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Written by the coordinator of section 16 (`session_01R7sWULYrQoEvUPt67qT8QZ`) for the coordinator of section 17 (and, after it, of
section 19), at the end of section 16 (14 December 2026).

## Where things stand
- **Section 16 is complete**: U1 to U10 with U3b and U3c, D5, U11 to U18 with U15b to U15f, and S18, one worker session each, each brief
  in `docs/briefs/`, each merged into main and live: DTCKit/DTCKit#227 to #241 and #243 to #254 (#242 is FD1's). Decisions 1263 to 1499
  (**1400 is FD1's**, a step of the restructuring coordinator's); **the next free decision is 1500**.
- **No full walk ran at the end of section 16**, on the owner's word (observation 116: "Skip full walk at end of this session. We will
  do full walk after 17, 18, and 19 are completed"; observation 117: "Finish 17 and 19, 19 completely, and then we will do a full walk").
  **The one full walk is S20, at the end of section 19.** S18 ran the light checks (all unit tests, `tokens.py --check`, every
  `tools/check-*.mjs`, every section 16 block alone) and compared the screens with the mock.
- **The failures to fix at S20** are listed in `docs/history/section-16-complete.md` (the end) and in `docs/handoff.md` ("For the full
  walk"): among them U3's "a slide's panel is as it was", "Page tools: no green bar…", "Projects and People", "Observations of 4
  December, piece 2" (the walk stops there on a null `.trim()`), "A page from a file…", "Chargeback downloaded by itself", the tile menu,
  a downloaded page's filters, Projects/People/Ops KPIs arranged, a chart of one's own figures, touch height, Add a KPI's pane. Each
  failed before the step that noticed it.
- **The preview** is version 87 (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, slug 192ecfe5-399b-4a0b-aa0a-4ea142773b83). **The
  main link** (https://claude.ai/artifact/99BSmM7c8T333prLU29rtF) was published from main after #254 by this coordinator (version
  1797286315-06b8, 9,726,957 bytes served; S18's and U18's blocks passed on the served copy).
- **The complete list for the owner**: `docs/history/section-16-complete.md` (every feature and fix, what was deleted on the owner's
  word, the known limits, the mock differences left for the owner, the S20 list). Every step's report: `docs/history/round-summary.md`,
  "Section 16".
- **Left for the owner**: D5's two leftovers (the hidden `PORTAL.shell.bar.add()` shortcut, `templates/ribbon.js`'s unused Size and
  Arrange sections), described in plain words in S18's entry of `docs/plan-editor.md`; asked at the end of section 16: see
  `docs/observations.md` for the answer, and build it only if the owner chose a removal. The mock differences in the complete list. U13's
  drives wait for the owner to register the app with each drive's maker (`docs/company-settings.md`; no secret is kept anywhere, never ask
  the owner for one).

## The owner's observations given during section 16 (108 to 139, all in `docs/observations.md`, all built)
- **108, rules first**: "Yes, rules first". Every step builds what a feature decides as rules and values in pure functions with their
  own tests (`tools/check-*.mjs` run by `tests/test_*.py`), naming no screen; a brief says which rules are pure and where they live.
  Section 16 built `PORTAL.tabs`, `inserts`, `cards`, `places`, `chead`, `dsteps`, `tables`, `barplan` (`plan`, `row`, `fit`), `dlook`,
  `sviews`, `filelook` (`band`, `place`, `kit`), `watch`, `drive`, `docicon`, `homeplan` (`turning`, `spin`, `anim`), `fullscale`,
  `stack`, `rowfit` (screen helper), `sources`, `sendto`.
- **109**: after every merge, tell the owner in plain words what the step covered and where it is written (round summary, plan entry,
  pull request, preview). Keep doing it.
- **110, 112**: a table on a dashboard is the slide's table, one engine, every capability (U3b, U3c).
- **113 to 139**: D5's choices; FD1 (114, parallel); "Finish all steps" (115); no full walk at section ends until S20 (116, 117);
  U14 (118 to 120, 123); U15 (121, 122, 128, 129); U15e (135); U15f (136 to 139); U15b (130); U15c (132); U15d (133); U16 (124, 131);
  U17 (125, 127); U18 (126, 134).

## How section 16 was run (keep it)
- One step at a time; before each worker, `docs/briefs/<step>.md` written and pushed (the restructuring's seven points, the house
  principles, rules first with the step's pure rules named, the row word for word, the owner's words copied from `docs/observations.md`,
  what earlier steps built, FD1's files when touched, the standing rules, the first free decision, the checks with ONE new walkthrough
  block placed after the last step's, the preview, the report). The worker's starting message only names that file; Opus unless the
  plan's row says Fable (both worked in section 16); a model changes only on the owner's word.
- The merge: fetch; fast-forward to the worker's head; `git merge-tree --write-tree origin/main HEAD`; no conflict markers; build with
  no change to `site/`; all unit tests; `tokens.py --check`; the step's `tools/check-*.mjs`; the step's block by
  `node tools/check-block.js "// ---- <its first line>" "// <the next block's first line>"` (both arguments start with `// `; for the
  last block of the walk the second is `check(errors.length === 0, "no script errors"`); the pull request by `gh api` and a squash
  merge (a 405 "Base branch was modified" is retried); the round summary's row and the handoff's step line; archive the worker; tell the
  restructuring coordinator (`session_01R7sWULVPJ11Cta4toawnNt`) what merged and which of FD1's files it touched
  (`templates/views/lib/widgets/`, `explore.js`, `kpihost.js`, `ingest.js`); tell the owner (109); the next brief; the next worker.
- A worker's change to an older check is read before the merge: a check brought to what the owner asked for is fine; a check loosened to
  hide a fault of the app is not (`.claude/rules/checks.md`).
- A check-in every hour (one scheduled task, `trig_01Qm2mAn6byQqkxMVEPpd1kz`, moved forward at each start) catches a worker that stops
  without reporting.

## The coordinator of section 17
- Plan section 17 of `docs/plan-editor.md`: L1 to L6 (living slides, observation 97, mock `docs/history/mocks/living-slides-mock.html`),
  then Y1 to Y16 (stories, observation 95, mock `docs/history/mocks/story-ideas-mock.html`), then S19 (no full walk: observation 117;
  S19 is the light checks, the mock compared, the main link, the complete list, as S18 was). Then section 19's coordinator (C1 to C12,
  S20 with **the one full walk** and the fixes of the S20 list).
- Run as section 16 was; keep going without stopping until the owner says "stop" or asks for a review (observations 22, 58, 115).
- The owner's standing rules: `CLAUDE.md` ("How the owner works with Claude") and the rule files; every choice a selectable prompt;
  "remove" asked each time how far; never remove a capability; no product name of another company; the house theme; slides measured
  against the best presentation programs (observation 24g).
