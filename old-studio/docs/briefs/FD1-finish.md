# Brief: FD1 finished · the map, the budget and the what-if on a dashboard made from a file, brought up to main and merged

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

You are the worker that finishes FD1 for section 17 of `docs/plan-editor.md` (DTCKit / Madav Studio). Written by section 17's
coordinator (`session_01R7sWUNGLHdakHF49a5GkEt`), 15 December 2026. FD1 was built beside section 16 under the restructuring
coordinator (`docs/briefs/FD1.md`, observation 114; pull request DTCKit/DTCKit#242, branch `claude/fd1-file-dashboard`, last merged main at
fa74735, before D6). **The owner, observation 149: "Hand FD1 to 17"**: it is now section 17's step to finish and merge. Report to
section 17's coordinator ("@parent" if it started you; else `session_01R7sWUNGLHdakHF49a5GkEt`), not to the restructuring coordinator.

## Read first
`CLAUDE.md`; `docs/briefs/FD1.md` (what FD1 is and its checks); observations 114 and 149 in `docs/observations.md`; the rule files
`.claude/rules/kpi.md`, `ingest.md`, `everywhere.md`, `checks.md`, `ui.md` with their reference files; `docs/history/round-summary.md`,
"Section 17" (D6, L1, L2, H1, SB: what moved since fa74735).

## What to do
1. On `claude/fd1-file-dashboard`: **merge `origin/main`** (D6 deleted `PORTAL.shell.bar.add()` and changed `widgets/` kpi.js,
   chead.js, hand.js, heads.js, window.js; L1 added `PORTAL.farWake` in `widgets/model.js` and the Controller chip in
   `widgets/inserts.js`; L2, H1 (the ? on the bar, `PORTAL.help`) and SB (scatter and bubble, `portal.css`) followed). Keep both sides'
   rules and walkthrough blocks; never drop a check of either side; rebuild `site/`. Never force-push.
2. **FD1's walkthrough block** must sit after the last block of the walk (H1's or SB's, just before
   `check(errors.length === 0, "no script errors"`); if it reached "A new chart" through the deleted shortcut, bring it to the pencil and
   the insert bar's Chart (D6's helpers NEWCHART/BUILD).
3. **The Help** (observations 144, 146, 147, 151: the Help is the user's bible; every capability that is not obvious gets an entry with
   every small click spelled out): FD1's three capabilities are not obvious: add entries in the manual's **Dashboards** chapter (a part
   such as "Get more from a dashboard made from your file": the map from a column of countries; set against an uploaded budget; the
   what-if with two sliders), each with where, numbered steps, an example, what plays where, demonstration beats and a Try it, in three
   languages. Follow `.claude/rules/checks.md` ("every step … adds its manual entry"), H1's how-to (`templates/help/manual.json`,
   `tests/help_steps.json` with a line for FD1, `node tools/make-guide.mjs`, `node tools/check-help.mjs`); the demonstration needs a
   **"dashboard" scene** in `templates/helpview.js` (H1: only "editor" and "manual" exist): draw it faithfully in the house theme, as
   H1 drew the editing screen.
4. Rerun the checks: build with no change to `site/` after committing it; all unit tests; `python3 tools/tokens.py --check`; every
   `tools/check-*.mjs`; `node tools/make-guide.mjs --check`; FD1's block, U10's and U11's blocks, and H1's block, each by
   `node tools/check-block.js "// ---- <first line>" "// <next block's first line>"` (the last block's second argument is
   `'check(errors.length === 0, "no script errors"'`).
5. Publish the preview (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, slug 192ecfe5-399b-4a0b-aa0a-4ea142773b83) as `docs/handoff.md`
   "How the preview is published in the new account" says; run FD1's block on the published copy; read back the served size.
6. Push `claude/fd1-file-dashboard`. Then, on `claude/charming-clarke-hi2dzl` (fetch and merge first; never force): add **FD1's entry
   in `docs/plan-editor.md` section 17** after the last step's entry, before "## 18." (`**FD1. The map, the budget and the what-if on a
   dashboard made from a file.**`, what the owner sees, what was merged in and changed, decisions, "Status: built", "Next free decision:
   N"), FD1's entry under "Section 17" in `docs/history/round-summary.md`, and set observations 114's and 149's status to "built (FD1)".
   Decisions from **1572** (SB used 1569 to 1571); decision 1400 stays FD1's first.

## Not part of FD1
FD2 (a budget file keeps its own columns as groupings) and FD3 (a file's dashboard downloaded as HTML carries the budget marks and the
sliders) are later steps of section 17: do not build them. The other Norvelo faults wait until after section 19.

## Standing rules
No product name of another company; a universal tool (a country column and a budget file recognised by rules that hold for any company);
the house theme; never remove a capability; French and Spanish for every word; no model names in commits, PRs or documents; never ask the
owner for a password, token or secret; if a push or `gh api` call is refused, say so and do not work around it; token economy.

## When done
`send_message` with a plain-words report: what the owner will see (the three capabilities and the Help entries, their steps in English);
what merging main changed or needed; the checks and results (each block); preview version and bytes sent and served; decisions; known
limits; next free decision number. Ask no questions, open no pull request (#242 exists), merge nothing, start no next step.
