---
name: check-step
description: Check one change or one step of a build: the unit tests, the token check and only the browser walkthrough blocks of the part touched, on the main company (tools/check-block.js), then screenshots. Use after every change, before a commit and before saying a build is ready; never run the full walk for one change (that is the full-walk skill, once, by role: a direct session before it closes, a coordinator when a section or round closes, a worker never).
---

# Check one step

The owner's rule (`AGENTS.md`, "Everyone", 8 December 2026): "I don't want to run the entire 600 checks for every
change." For each change: the unit tests and only the walkthrough blocks of the part touched, on the main company; then, by
role, step 8 and the last line. The full walk runs once, by role (the `full-walk` skill): a direct session before it
closes, a coordinator when a section or round closes, a worker never.

1. **Build**: `python3 -m engine build`. Edit `templates/` or `engine/`, never `site/`.
2. **Unit tests**: the test files of the part touched, with `tests.test_rules`, `tests.test_names`, `tests.test_onename`, `tests.test_split`: they fail when `site/index.html` is stale,
   so build first. The whole suite (`python3 -m unittest discover -s tests`) runs once for each group of steps, just before it merges, never for one fix or one step
   (the owner, 25 December 2026, observation 536; `docs/briefs/JOIN.md`).
   Among them **the core engine's guard** (`python3 -m unittest tests.test_core_engine`, with `node tools/check-core.mjs`): it fails
   when a second implementation appears. What it says is mended in the code (one table, one builder, one Undo, one Bring in
   window, one drawer); an entry of `tests/core_engine_allowed.json` is added only on the owner's word.
3. **The theme's steps**: `python3 tools/tokens.py --check` (no stylesheet writes a value of its own).
4. **The other node checks of the part touched**, when it is touched: `node tools/check-store.mjs`, `node tools/check-workspace.mjs`,
   `node tools/check-parts.mjs`, `node tools/check-assist.mjs`, `node tools/check-deckfile.mjs` (the commands in `CLAUDE.md`).
5. **The walkthrough blocks of the part touched**, one at a time:
   ```bash
   node tools/check-block.js "<the block's first comment line>" "<the first comment line after it>" [site/index.html]
   ```
   Give the block's full comment line, `"// ---- <Name>"`, else the cut fails with a SyntaxError. A block of the walk's middle
   without "----" (such as "The show") is cut the same way, between its first comment line and the next block's. A block that
   uses `page` or `ctx` of the whole walk cannot be cut so; the walk's head (the lines up to "the Organization pages always open
   as slides") runs only in the full walk. A new check reads what to expect from the page it walks, never the company's name, a
   brand colour or the emblem (`.claude/rules/checks.md`). Main company only.
   **An older check is red, and you think it is behind?** You built the work, so you do not decide it: leave it as it was, name it in the pull request (what it expects, what the app does now, why), and
   its reviewer decides (observation 552). `python3 .claude/hooks/older_checks.py` says which ones your branch changed; the merge is refused until each is decided (`docs/reference/checks.md`, "The lock on older checks").
6. **A step adds its own block** to `tools/check-served.js` (`// ---- <Name> (plan step <step>; ...)`) and runs it as above.
7. **Look at it**: screenshots in light and dark and at phone width (Playwright; `deviceScaleFactor: 2` for those the owner sees).
8. **Publish**, a direct session or a coordinator alone (a worker never: it names its branch's preview in its report): the preview or the
   artifact (the `publish` skill; a step of a round updates its preview), and check what was served:
   compare a line of the content (the service wraps a page in a small head, so its checksum never equals the local build's), then
   run the step's block on the served copy with `tools/check-block.js`.

Then, by role: a direct session tells the owner it is ready to test, and where; a worker reports to its coordinator (`AGENTS.md`, "Worker"); a
coordinator goes on to the merge. Merging is the `merge-and-report` skill.
