# DA3f: on a phone Back keeps the home's kind; the bell on a data source's page (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A very short session: two small
things the owner chose, nothing else.** Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` (above all "A data
source's own page" and "The Data Factory on the home"), `ui.md`, `workspace.md`, `checks.md`, `languages.md`, and
`docs/handoff-data.md`, "Steps built" (DA3b1 and DA3c2). Decisions from the number the coordinator names in your opening message
(`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026, about 19:25 UTC: "All as recommended")

1. **On a phone, Back from a data source's page returns to the home under Data Factory**, and the same for every kind alike (a
   dashboard: Dashboards; a presentation: Slides). The owner knows this changes the earlier rule of observation 371 ("By default,
   always show All") for dashboards and slides too, and chose it.
2. **The bell (Needs attention) also stands on a data source's page**, since Folder and Drive live there now (a newer file found is
   counted where the reader is).
3. (Nothing to build: a chart's own "Edit the figures", the three dots of a tile on a dashboard, stays as it is.)

## What the owner sees after DA3f

- **On a phone and a tablet** (where the tab bar stands at the foot): a document or a data source opened from the home under a
  kind, then Back (the bar's Back, the browser's or the device's own), shows the home under that same kind, its place lit in the
  tab bar. **The home still shows All by default**: when the app is opened, and on a tap of Home. A tap of Dashboards, Slides or
  Data Factory shows that kind as today. On a computer nothing changes (Back already returns under the kind).
- **On a data source's page the top bar shows the bell** wherever a dashboard's bar would show it (something waits: a newer file
  to confirm, a folder to allow again), with the same count and the same list; a tap opens the same list. The bar's plan for the
  page is otherwise as it is (Theme and Settings; nothing to present or download).

## What to build

- **Back keeps the kind (`templates/shell/bar.js`, the tab bar's `homeAll`)**: today the home is set to All whenever it is
  reached on a phone unless a tab asked for a kind a moment ago. The new rule: All when the app opens (the first time the home is
  shown in a visit, not after a reload a change asks for: `pgAgain`) and on Home's tap; reached any other way, the home keeps the
  kind it showed (`PORTAL.docsKind`, the visit's `portal.docs-view`). Find the smallest right way; the comment that quotes
  observation 371 says what stands now and names this step and the owner's choice. Nothing of the home (`templates/views/home.js`)
  changes unless the rule cannot be kept without it.
- **The bell (`templates/barplan.js`, the kind `data`)**: the plan for a data source's page gains `attn` under the same rule a
  dashboard's has it (`tools/check-barplan.mjs` grown); the bell's own code (`paintBell`, the list) as it is. `wtHere` / a
  notice's "Open it" are not changed.
- **Rules**: the two in one line each in `.claude/rules/data.md` and in full in `docs/reference/data.md`; where a line of
  `.claude/rules/ui.md` or `workspace.md` (and its reference) states the phone's "always show All", it is brought to the new
  rule, the old sentence into `tests/rules/retired.txt` as `tests/test_rules.py` asks.
- **The Help** only where an entry states the old rule (search `manual.json` for it); then `node tools/make-guide.mjs`.

## Shared files you touch, and how

- `templates/shell/bar.js`, `templates/barplan.js` are also worked on by the slides round: change only what is named above;
  merge `origin/main` into your branch before your last checks (another worker of the data build, DA3b2, runs beside you and
  also adds a block before the walk's end of `tools/check-served.js` and lines to the data rules: whoever merges second merges
  main and keeps both).
- `tools/check-served.js`: the checks that hold the old rule (search "always show All", "observation 371", BX4, BX5, DA3b1's
  "Back … under All") are brought to the new rule with a note naming this step, never loosened; DA3a's and DA3c2's checks of the
  page's bar (Theme and Settings alone; the bell on the dashboard) likewise.
- Never `templates/editor/`.

## Checks

- A walkthrough block of your own, "On a phone Back keeps the home's kind; the bell on a data source's page (plan step DA3f", in
  `tools/check-served.js` before the walk's end: at a phone's width, each of the three kinds: its tab, a tile opened, Back: the
  home under that kind, its tab lit; the app opened afresh: All; Home's tap: All; after a change that reloads a data source's
  page, then Back: still the kind; at a computer's width Back as before. The bell on a data source's page with the walk's
  stand-in folder holding a newer file (as U12's block does): shown, its count, its list; not shown when nothing waits.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-barplan.mjs`, `check-sources.mjs`, `check-workspace.mjs`, `check-help.mjs`,
  `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words of the block's comment>" "// ---- <the next block's>"` your own block, every
  block you changed, the phone's blocks (BX4, BX5), DA3a's, DA3b1's and DA3c2's (name each with its result; one that failed on
  main before you is named as such, not fixed). Never the full walk.
- Screenshots at 390 wide (the home under each kind after Back; a data source's page with the bell) looked at before you
  report; none in the repository.

## Done when

The pull request from `claude/da-da3f` into `main` is open (not a draft), mergeable, with the rules and the decisions written,
the plan's step noted in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and
where, what you built, each check and its result, what you found that is not yours (left, named), and any question for the
owner. Do not merge.
