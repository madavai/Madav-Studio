# Brief: NF4 · A presentation's own sections

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

You are the worker for step NF4 of section 17 of `docs/plan-editor.md` (DTCKit / Madav Studio). Build NF4 only. This file is your
whole brief (plan section 18): read it, then read the files it names. Written by section 17's coordinator
(`session_01R7sWUNGLHdakHF49a5GkEt`), 15 December 2026.

## How the restructuring changes your build (read this first)
`docs/plan-restructure.md` part 3 and the last block of `docs/plan-editor.md` ("How the restructuring changes a build"). In short:
1. **Read** the root `CLAUDE.md` and the rule files of the areas you touch, `.claude/rules/<area>.md`; the full wording is
   `docs/reference/<area>.md`. For NF4: `editor.md` (the slide strip, the slide panel), `workspace.md` (folders of the home, which stay as they are), `deckfile.md` (sections in a presentation file), `present.md`, `languages.md`, `ui.md`, `checks.md`; read also `canvas.md` (the model: a thing's values, its cleaner, triggers `on` and steps `shows`),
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
slides only). Use these classes and tokens; never a rule of your own. Say in your report where NF4 follows them and anything it could not.

## Rules first (observation 108)
A presentation's sections as **values** on the presentation (e.g. `sections: [{id, name, folded}]` and each slide's section id, or
each section's first slide; decide and say), cleaned by one rule (names plain text, every slide in at most one section, a section
with no slide kept or dropped by rule, order kept), with pure functions for add (before a slide), rename, move (a whole section and its
slides), remove (its slides stay, joining the section before or none) and fold; tests in a `tools/check-*.mjs` run by a test in
`tests/`. Every change one Undo. Kept with the presentation through the workspace document and the shared store as the presentation's
other values are (find the rule that cleans a presentation and extend it, never a second).

## The step's row, word for word (plan section 17)
| NF4 | 150 | A presentation's own sections (12): sections inside a presentation (named, a slide put in one, the strip grouped by them, moved and folded as the best presentation programs do), and the slide panel's "Where it stands > Section" listing them, never the home's folders | the sections' look and where they are made | Opus |

## The owner's words (copied from `docs/observations.md`)
**Observation 150** (15 December 2026, the owner's choice relayed by the restructuring coordinator), fault **(12)**: "a presentation has no
sections of its own; the slide panel's 'Where it stands > Section' lists the home's folders." Picture: https://claude.ai/artifact/Q8hYTmcT5r3pnpT15iQbJ3
(fault 12; open it with the Artifact tool's read action).
**The design** (the row's open question, "the sections' look and where they are made"): the coordinator showed the owner this picture of
the recommended way and said it would be built so unless the owner said otherwise; the owner did not object:
```
▾ Intro              ← a section heading in the slide strip: click ▾ to fold its slides away
   [1] Title slide
   [2] Agenda
▾ Results            ← double-click the name to rename it
   [3] Revenue         drag the heading: all its slides move together
   [4] Costs
▸ Next steps (3)     ← folded: its 3 slides hidden
```
So: **sections are made in the slide strip**: a right click between two slides (and on a slide) offers **Add section** (the section
starts at that slide), also reachable from the strip's own menu and by keyboard; a section is a **named heading** in the strip with a
fold arrow and its count when folded; a double click renames it in place; dragging the heading moves all its slides; its own menu:
Rename, Move up, Move down, Remove section (its slides stay), Remove section and slides (asks first). The slide panel's **"Where it
stands > Section"** lists the presentation's own sections (and "None"), never the home's folders; choosing one moves the slide into it.
Measured against the best presentation programs (observation 24g): the same gestures their section feature has.
**Keep**: the home's folders and filing a presentation into one ("Where it stands" for the document) stay as they are, in their own place
(say where filing into a folder is reached after the change; never remove that capability).

## Where else sections show
- **Presenting**: sections do not interrupt the show; the presenter's overview (if there is one) may group by section (say what you did).
- **A presentation file**: write the sections as the format's own sections (the file's section list), checked by
  `tools/check-deckfile.mjs`; a file brought in with sections keeps them (`templates/deckin.js`, if it reads them; say).
- **A downloaded HTML presentation**: the slide list groups by section if it has one.

## The Help (observations 144, 146, 147, 151)
Sections are not obvious: add the manual's entry ("Group slides into sections", Slides chapter, in reading order) with every small click
spelled out, an example, a demonstration in the editing scene and a Try it, three languages; its line in `tests/help_steps.json`
(`true`); `node tools/make-guide.mjs`; `node tools/check-help.mjs` (H1's how-to in `.claude/rules/checks.md`).

## Standing rules
Madav Studio's own (no product name of another company); the house theme (observations 72, 106); one line per panel row (81); one menu
rule; never remove a capability; French and Spanish for every new word; no model names in commits, PRs or documents; never ask the owner
for a password, token or secret; if a push or `gh api` call is refused, say so; token economy. Say which of `templates/views/lib/widgets/`,
`explore.js`, `kpihost.js`, `templates/ingest.js` and `templates/present/` you change.

## Decisions
Number them from the next free decision the last entry of section 17 in `docs/plan-editor.md` names (read it). Add **NF4's entry after
the last step's entry in section 17, before "## 18."** (`**NF4. A presentation's own sections.**`, what the owner sees, the decisions,
"Status: built", ending with "Next free decision: N").

## Checks (light testing; the skill `check-step`)
`python3 -m engine build` (then commit `site/`); `python3 -m unittest discover -s tests`; `python3 tools/tokens.py --check`; your rule's
check, `check-canvas`, `check-deckfile`, `check-workspace`, `check-help`, `make-guide --check`. ONE new walkthrough block for NF4 placed
right after the last block (just before `check(errors.length === 0, "no script errors"`), run with
`node tools/check-block.js "// ---- <its first comment line>" 'check(errors.length === 0, "no script errors"'`: three sections made in
the strip (right click > Add section), renamed by double click, one folded (its count), one dragged (its slides move), one removed (its
slides stay); the slide panel's Section lists the three and "None", never a home folder; choosing moves the slide; Undo; kept after a
reload; a presentation file with its sections; filing the presentation into a home folder still works; a phone width; dark; French. Also
run once the older blocks of the slide strip and the slide panel you touch. **Run your block on the published copy too.** Screenshots in
your scratchpad.

## Preview
Publish the preview artifact (https://claude.ai/artifact/47MzE94sxURLDDhhkJiwaS, slug 192ecfe5-399b-4a0b-aa0a-4ea142773b83) as
`docs/handoff.md` "How the preview is published in the new account" says (read it by its link first); run your block on the published
copy and read back the served size. Never publish to the main link.

## When done
Record NF4's entry with "Status: built"; any rule into its area's two files (never `CLAUDE.md`); NF4's entry under "Section 17" at the end
of `docs/history/round-summary.md`. Commit and push to `claude/charming-clarke-hi2dzl` (fetch and merge before every push; never force;
never commit conflict markers). End with `send_message` to "@parent": a plain-words report (what the owner will see; the Help entry's
steps in English; the pure rules, where, which tests; where filing into a folder is reached now; decisions used; checks and results;
preview version and bytes sent and served; known limits; next free decision number). Ask no questions, open no pull request, merge
nothing, start no next step.
