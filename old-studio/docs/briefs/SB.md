# Brief: SB · Scatter and bubble on a dashboard: every point in its place

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

You are the worker for step SB of section 17 of `docs/plan-editor.md` (DTCKit / Madav Studio). Build SB only. This file is your
whole brief (plan section 18): read it, then read the files it names. Written by section 17's coordinator
(`session_01R7sWUNGLHdakHF49a5GkEt`), 15 December 2026. A small fix step: fix the fault named, nothing wider (the owner's rule "do not
mix things").

## How the restructuring changes your build (read this first)
`docs/plan-restructure.md` part 3 and the last block of `docs/plan-editor.md` ("How the restructuring changes a build"). In short:
1. **Read** the root `CLAUDE.md` and the rule files of the areas you touch, `.claude/rules/<area>.md`; the full wording is
   `docs/reference/<area>.md`. For SB: `kpi.md` (the engine's forms), `ui.md`, `viewer.md` (a downloaded file), `checks.md`, `everywhere.md`; read also `canvas.md` (the model: a thing's values, its cleaner, triggers `on` and steps `shows`),
   `editor.md` (the Properties panel, the insert bar), `present.md` (the show, Preview, reduced motion), `deckfile.md` (the
   presentation file), `themes.md` (a design theme acts on slides), `ui.md`, `languages.md`, `checks.md`, `everywhere.md`.
2. **Write** L1's rules into the areas' two files, **never into the root `CLAUDE.md`** (`tests/test_rules.py` must pass).
3. **Merge `origin/main` into your branch before your first commit.**
4. **The five largest scripts are folders of parts** (RS7): `templates/shell/`, `templates/editor/`, `templates/canvas/`,
   `templates/present/`, `templates/views/lib/widgets/`, each with `parts.txt`, joined by `engine/parts.py`. **Edit the part that holds
   the lines, never a joined file.** A new part goes into its folder's `parts.txt`.
5. **History moved** (RS3): mocks, the round summary and the audit are in `docs/history/` (`docs/history/mocks/…`,
   `docs/history/round-summary.md`). `docs/briefs/` stays.
6. **Old names** (RS4): `tests/test_oldnames.py` with `tests/oldnames_allowed.json` fails on a new use of the old short name or the
   first company's name outside the allowed places. No product name of another company (`tests/test_names.py`): write "a presentation
   program", never its name, also for the format's morph or triggers.
7. A procedure is a skill: use `check-step` for the checks.

## The house principles (observation 106; the gap's HT2 to HT9)
`docs/reference/house-principles.md` with "Exceptions the owner granted"; the rules in `.claude/rules/ui.md` and `docs/reference/ui.md`.
Text 30/16/14/12.5, weights 400/500/600, corners 9 and 6 (the switch the one pill), controls 32 with 14 px text, menu rows 28, touch 44,
gaps from the `--sp-*` tokens, under the pointer `--accent-tint` only (`tools/tokens.py --check` refuses a hover that moves or adds a
shadow), only floating things cast the floating shadow; one menu rule (`.mn` / `.mn-r`), one head and card rule (`.pg-t`, `.sc-t`,
`.cd-n`, `.hd`, `.cd`); insert-bar chips 64 or wider. The app's own controls (the Motion card, the insert bar's chips) wear the house
theme; **the controllers placed on a slide are slide content and wear the slide's design theme** (themes rule: a design theme acts on
slides only). Use these classes and tokens; never a rule of your own. Say in your report where SB follows them and anything it could not.

## Rules first (observation 108)
SB is a fault fix in a stylesheet. If the cause is only the shared class name, the fix is a rename of one form's class (the one with
fewer uses) in its code and styles, and a check that no class name is used by two forms' roots: a test in `tests/` that reads
`templates/styles/portal.css` and the engine's form code and fails when two forms draw with the same root class (say what rule you wrote
and where). If the cause turns out wider, say so and fix only the scatter and bubble.

## The step's row, word for word (plan section 17)
| SB | 148 | Scatter and bubble on a dashboard: every point in its place, the axis words apart (the scorecard's and the scatter's one class name `.wg-sc` in `templates/styles/portal.css` separated so neither form overrides the other); checked on a file with two measures (the Norvelo `sales-orders.xlsx`, revenue against gross profit by country) and in a downloaded file (added 15 December 2026 on the owner's request relayed by the restructuring coordinator; runs after H1) | — | Opus |

## The owner's words (copied from `docs/observations.md`)
**Observation 148** (15 December 2026, relayed by the restructuring coordinator): add the scatter and bubble fix to section 17's plan as a
step of its own. "The fault: on a dashboard, scatter and bubble draw every point on one upright line at the left and the axis words run
together ('0Gross profit (EUR) across 28,426,265'). Cause found by the fictional data session: the scorecard's `.wg-sc` grid
(`templates/styles/portal.css`) overrides the scatter's `.wg-sc`; one class name used by two forms." Picture:
https://claude.ai/artifact/Q8hYTmcT5r3pnpT15iQbJ3 (fault 4 / 18; open it with the Artifact tool's read action). Test case: revenue
against gross profit by country from the Norvelo `sales-orders.xlsx` on the branch `claude/fictional-data` (`git fetch origin
claude/fictional-data` and take only that file into your scratchpad; never commit it), or any file with two measures. **The other Norvelo
faults (`docs/handoff.md`, the list of 22) are not SB's**: they wait until after section 19 ("Who owns what"); do not fix them.

## What to check
- On a dashboard made from a file with two measures (Bring your figures / New dashboard), a scatter and a bubble chart: every point at its
  own place on both axes, the axis words apart and readable, the bubble's size following its measure; at 1440, at a third of the width, on
  a phone; light and dark.
- A scorecard (the form that also used `.wg-sc`) still looks exactly as before (compare a screenshot before and after).
- The same in a downloaded dashboard file (U11's viewer, `templates/viewer.js`, if it draws these forms) and on a slide's live chart.
- Search the code for every use of the old class and say each one you changed.

## Standing rules
Madav Studio's own; the house theme (observations 72, 106); tokens only (`tools/tokens.py --check`); never remove a capability; no model
names in commits, PRs or documents; never ask the owner for a password, token or secret; if a push or `gh api` call is refused, say so;
token economy. The restructuring coordinator's steps are on hold until section 19 is done; SB will touch `templates/styles/portal.css`
and likely `templates/views/lib/widgets/`: say exactly which files you change.
**The Help (observations 144, 146, 147)**: SB adds nothing a user does (it is a fix): no manual entry.

## Decisions
Number them from **1569** upward (H1 used 1546 to 1568). Add **SB's
entry after H1's entry in section 17, before "## 18."** (a heading `**SB. Scatter and bubble…**`, what was found and fixed, the
decisions, "Status: built", ending with "Next free decision: N"). Set observation 148's status to "built (SB)".

## Checks (light testing; the skill `check-step`)
`python3 -m engine build` (then commit `site/`); `python3 -m unittest discover -s tests`; `python3 tools/tokens.py --check`; the
engine's checks you touch. ONE new walkthrough block for SB in `tools/check-served.js`, placed right after H1's block (the last before
`check(errors.length === 0, "no script errors"`), run with
`node tools/check-block.js "// ---- <its first comment line>" 'check(errors.length === 0, "no script errors"'`: a dashboard from a small
file with two measures written in the check (no Norvelo file in the repository), a scatter and a bubble: points spread on both axes (their
places differ in x and y), the axis words do not overlap; a scorecard as before; a phone width; dark. Also run once the older blocks that
draw scatter, bubble or a scorecard. **Run your block on the published copy too.** Screenshots in your scratchpad, never in the
repository.

## Preview
Publish the preview artifact (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, slug 192ecfe5-399b-4a0b-aa0a-4ea142773b83) as
`docs/handoff.md` "How the preview is published in the new account" says (read it by its link first); run your block on the published
copy and read back the served size. Never publish to the main link.

## When done
Record SB's entry with "Status: built" in `docs/plan-editor.md` section 17; any rule into its area's two files (never `CLAUDE.md`); SB's
entry under "Section 17" at the end of `docs/history/round-summary.md`. Commit and push to `claude/charming-clarke-hi2dzl` (fetch and
merge before every push; never force; never commit conflict markers). End with `send_message` to "@parent": a plain-words report (what
the owner will see, before and after; the cause as found; what was changed, by file; decisions used; checks and results; preview version
and bytes sent and served; known limits; next free decision number). Ask no questions, open no pull request, merge nothing, start no next
step.
