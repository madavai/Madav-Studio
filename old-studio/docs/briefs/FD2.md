# Brief: FD2 · A budget file keeps its own columns as groupings

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

You are the worker for step FD2 of section 17 of `docs/plan-editor.md` (DTCKit / Madav Studio). Build FD2 only. This file is your
whole brief (plan section 18): read it, then read the files it names. Written by section 17's coordinator
(`session_01R7sWUNGLHdakHF49a5GkEt`), 15 December 2026.

## How the restructuring changes your build (read this first)
`docs/plan-restructure.md` part 3 and the last block of `docs/plan-editor.md` ("How the restructuring changes a build"). In short:
1. **Read** the root `CLAUDE.md` and the rule files of the areas you touch, `.claude/rules/<area>.md`; the full wording is
   `docs/reference/<area>.md`. For FD2: `ingest.md` (the budget reader, `templates/ingest.js` and `engine/ingest/` budget), `kpi.md` ("Set against"); and `ui.md`, `checks.md`, `everywhere.md`; read also `canvas.md` (the model: a thing's values, its cleaner, triggers `on` and steps `shows`),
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
slides only). Use these classes and tokens; never a rule of your own. Say in your report where FD2 follows them and anything it could not.

## Rules first (observation 108)
What FD2 decides as pure rules with their own checks (a `tools/check-*.mjs` run by a test in `tests/`; for a Python twin, a unit test
feeding both the same input). Say which rules are pure, where they live and which tests check them.

## The step's row, word for word (plan section 17)
| FD2 | 114, 150 | A budget file keeps its own columns as groupings (the budget reader and its Python twin), so revenue is set against the revenue budget, not the whole budget (after FD1) | — | Opus |

## The owner's words (copied from `docs/observations.md`)
**Observation 114, FD1's follow-ups** (the owner's choices, 14 December 2026): "a budget file keeps its own columns as groupings, **'Yes, as
a follow-up'** (step FD2: the budget reader and its Python twin keep any column, so revenue meets the revenue budget, not the whole
budget); a file's dashboard downloaded as a web page carries the budget marks and the chosen sliders, **'Yes, as a follow-up'** (step
FD3). Both start after FD1 is merged." **Observation 150** (15 December 2026): "FD2: a budget file keeps its own columns as groupings
(today the budget reader, and its Python twin, keep only seven known ones, so Norvelo's revenue is set against the whole budget, costs
included: 602M against 279M); FD3: a file's dashboard downloaded as HTML carries the budget marks and the chosen sliders." Test data:
the Norvelo `finance.xlsx` and `sales-orders.xlsx` on `claude/fictional-data` (`sample/fictional/files/`; copy only into your scratchpad;
never commit them). **FD1** (DTCKit/DTCKit#242; `docs/plan-editor.md` section 17, FD1's entry; `docs/history/round-summary.md`, FD1 with
its report): the map, "Set against: The budget", the two-slider what-if on a file's dashboard, and the Help's Dashboards chapter.

## What to build
the budget reader in the browser and its Python twin (`engine/ingest/` budget) keep **any** column of a budget file as a grouping (not
only the seven known ones), by one rule both share (a column that is not the month and not a figure is a grouping; say the rule and keep
the two twins equal, with a test that feeds both the same files); "Set against: The budget" on a file's dashboard matches the budget by
month and by **every grouping the dashboard and the budget file share** (e.g. a budget line "Revenue" or a Department), so revenue meets
the revenue budget, not the whole budget; where nothing matches, the tile says which grouping it could not match (no silent total).
The built-in pages' budget figures do not move (compare).

## The Help (observations 144, 146, 147, 151)
Not obvious: extend FD1's Help entry "Set your figures against a budget" with how a budget file's own columns are matched (a small
step and an example), three languages; its line in `tests/help_steps.json`.

## Standing rules
Madav Studio's own (no product name of another company); a universal tool (rules that hold for any company's files, never a name kept
for one company); the house theme; never remove a capability; French and Spanish for any new word; no model names in commits, PRs or
documents; never ask the owner for a password, token or secret; if a push or `gh api` call is refused, say so; token economy. Say which
of `templates/views/lib/widgets/`, `explore.js`, `kpihost.js`, `templates/ingest.js` and `templates/present/` you change.

## Decisions
Number them from the next free decision the last entry of section 17 in `docs/plan-editor.md` names (read it). Add **FD2's entry after
the last step's entry in section 17, before "## 18."** (`**FD2. A budget file keeps its own columns as groupings.**`, what the owner sees, the decisions, "Status: built",
ending with "Next free decision: N").

## Checks (light testing; the skill `check-step`)
`python3 -m engine build` (then commit `site/`); `python3 -m unittest discover -s tests`; `python3 tools/tokens.py --check`; every
`tools/check-*.mjs` you touch, `check-help`, `make-guide --check`. ONE new walkthrough block for FD2 placed right after the last block
(just before `check(errors.length === 0, "no script errors"`), run with
`node tools/check-block.js "// ---- <its first comment line>" 'check(errors.length === 0, "no script errors"'`: on a small budget file written in the check with a column "Line" (Revenue, Costs) and one "Department": a file's dashboard with a
revenue measure set against the budget shows the revenue budget only (not revenue plus costs); a grouping shared by both is matched; one
not shared is said; the built-in pages' budget marks as before. Also FD1's block
once. **Run your block on the published copy too.** No Norvelo file in the repository (write small files in the checks).

## Preview
Publish the preview artifact (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, slug 192ecfe5-399b-4a0b-aa0a-4ea142773b83) as
`docs/handoff.md` "How the preview is published in the new account" says (read it by its link first); run your block on the published
copy and read back the served size. Never publish to the main link.

## When done
Record FD2's entry with "Status: built"; any rule into its area's two files (never `CLAUDE.md`); FD2's entry under "Section 17" at the end
of `docs/history/round-summary.md`. Commit and push to `claude/charming-clarke-hi2dzl` (fetch and merge before every push; never force;
never commit conflict markers). End with `send_message` to "@parent": a plain-words report (what the owner will see, before and after;
the pure rules, where, which tests; decisions used; checks and results; preview version and bytes sent and served; known limits; next
free decision number). Ask no questions, open no pull request, merge nothing, start no next step.
