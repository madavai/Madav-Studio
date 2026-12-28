# Brief: NF3 · Charts on slides

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

You are the worker for step NF3 of section 17 of `docs/plan-editor.md` (DTCKit / Madav Studio). Build NF3 only. This file is your
whole brief (plan section 18): read it, then read the files it names. Written by section 17's coordinator
(`session_01R7sWUNGLHdakHF49a5GkEt`), 15 December 2026. A fix step: fix the faults named, nothing wider (the owner's rule "do not mix
things"); find each cause in the code before changing anything, and say it.

## How the restructuring changes your build (read this first)
`docs/plan-restructure.md` part 3 and the last block of `docs/plan-editor.md` ("How the restructuring changes a build"). In short:
1. **Read** the root `CLAUDE.md` and the rule files of the areas you touch, `.claude/rules/<area>.md`; the full wording is
   `docs/reference/<area>.md`. For NF3: `canvas.md`, `editor.md`, `present.md`, `kpi.md`; and `ui.md`, `checks.md`, `everywhere.md`; read also `canvas.md` (the model: a thing's values, its cleaner, triggers `on` and steps `shows`),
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
slides only). Use these classes and tokens; never a rule of your own. Say in your report where NF3 follows them and anything it could not.

## Rules first (observation 108)
which parts of a tile a slide shows (a live chart on a slide reads as a chart, its head never; the chart's own title only where the
slide's chart had one) as values; the bridge's figures written by the engine's one number rule (the one the other forms use; find it,
never a second).
Tests in a `tools/check-*.mjs` run by a test in `tests/` (an existing one of the area if it fits). Say which rules are pure, where they
live and which tests check them.

## The step's row, word for word (plan section 17)
| NF3 | 150 | Charts on slides: (13) a live chart on a slide and in the show without its tile head (form button, pickers, arrow, three dots), as a picture of a chart reads; (14) the "What changed" bridge keeps the millions setting (+29.3M) on a dashboard and a slide | — | Opus |

## The owner's words (copied from `docs/observations.md`)
**Observation 150** (15 December 2026, the owner's choice relayed by the restructuring coordinator): these Norvelo faults go into
section 17's plan as its steps ("wrong figures first"). Pictures of all with what to look at: https://claude.ai/artifact/Q8hYTmcT5r3pnpT15iQbJ3
(open it with the Artifact tool's read action). Found on the Norvelo dashboards (`claude/fictional-data`, `sample/fictional/files/` as
test data: `git fetch origin claude/fictional-data` and copy only the files you need into your scratchpad; never commit them), each
reproduced on main at b1d719a. **The other Norvelo faults (`docs/handoff.md`, the list of 22) are not yours**: they wait until after
section 19; fix only those named here.

The faults of this step, word for word:
- **(13)** a live chart's tile head (form button, Measure and By pickers, arrow, "...") shows on a slide and in the show.
- **(14)** the "What changed" bridge ignores the millions setting everywhere (+29,299,013 instead of +29.3M), on the dashboard and the
  slide; other forms keep it.

## Standing rules
Madav Studio's own (no product name of another company); the house theme (observations 72, 106); tokens only; never remove a capability;
French and Spanish for any new word; no model names in commits, PRs or documents; never ask the owner for a password, token or secret; if
a push or `gh api` call is refused, say so and do not work around it; token economy. The restructuring coordinator's steps are on hold
until section 19 is done; say exactly which of `templates/views/lib/widgets/`, `explore.js`, `kpihost.js`, `templates/ingest.js` and
`templates/present/` you change. **The Help** (observations 144, 146, 147, 151): a fix adds nothing a user does, so no manual entry; add
NF3's line to `tests/help_steps.json` as `false` if the guard asks for it (`.claude/rules/checks.md`).

## Decisions
Number them from the next free decision the last entry of section 17 in `docs/plan-editor.md` names (read it). Add **NF3's entry after
the last step's entry in section 17, before "## 18."** (a heading `**NF3. Charts on slides.**`, each fault's cause as found and what was changed,
the decisions, "Status: built", ending with "Next free decision: N").

## Checks (light testing; the skill `check-step`)
`python3 -m engine build` (then commit `site/`); `python3 -m unittest discover -s tests`; `python3 tools/tokens.py --check`; every
`tools/check-*.mjs` you touch and `node tools/check-help.mjs`. ONE new walkthrough block for NF3 in `tools/check-served.js`, placed
right after the last block of the walk (just before `check(errors.length === 0, "no script errors"`), run with
`node tools/check-block.js "// ---- <its first comment line>" 'check(errors.length === 0, "no script errors"'`: a live chart on a slide in the editing screen, read and presented: no form button, pickers, arrow or three dots; the "What changed"
bridge with the millions setting on reads +29.3M on a dashboard and on a slide, other forms unchanged; and that a dashboard still shows
its tile heads. Light, dark,
a phone width, French. Also run once the older blocks that cover what you changed (say which, and each result before and after). **Run
your block on the published copy too.** Screenshots in your scratchpad, never in the repository; no Norvelo file in the repository
(write small files in the checks).

## Preview
Publish the preview artifact (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, slug 192ecfe5-399b-4a0b-aa0a-4ea142773b83) as
`docs/handoff.md` "How the preview is published in the new account" says (read it by its link first); run your block on the published
copy and read back the served size. Never publish to the main link.

## When done
Record NF3's entry with "Status: built" in `docs/plan-editor.md` section 17; any rule into its area's two files (never `CLAUDE.md`);
NF3's entry under "Section 17" at the end of `docs/history/round-summary.md`. Commit and push to `claude/charming-clarke-hi2dzl` (fetch and
merge before every push; never force; never commit conflict markers). End with `send_message` to "@parent": a plain-words report (what
the owner will see, before and after, with the example's numbers; each cause as found; what was changed, by file; decisions used; checks
and results; preview version and bytes sent and served; known limits; next free decision number). Ask no questions, open no pull request,
merge nothing, start no next step.
