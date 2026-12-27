# CL4: the ground for the cleanup: the walk's own small dashboard, the map's land and the flow lines out of the old pages

You are a worker of section 17 of Madav Studio, step CL4, started by section 17's coordinator, part 11 (session_01AxkzwXMnNBXCFzsqpGqsbz). Read AGENTS.md ("Everyone" and "Worker": those are your rules) and CLAUDE.md, then docs/handoff.md (the status; you never edit it), then observation 461 in docs/observations.md and `docs/briefs/CL2-list.md` WHOLE (the list of what goes, what stays, its order and risks; part 7: the owner's seven answers). Its lines are of an older main: find each place again. The rule files of the paths you touch load by themselves; read the part of `docs/reference/<area>.md` you change before changing it.

## The step: parts 2 and 3a of the list's order (part 2f), and only they
1. **The map's land its own block** (the fault named in part 2f): the land outlines no longer come through the old pages' data (`footprint.py`, `fp-data`), so a map on a slide or a dashboard draws its land when those pages are gone.
2. **`PORTAL.flow` into the engine**: the drawer of the flow lines stands in `views/lib/explore.js` (an old page's file) and is asked by the engine's `widgets/forms.js`: it moves into the engine as it is.
3. **The walk's own small dashboard**: one small dashboard made from a file, given to the walk's browser as the example is given today (a workspace document), with a month, five groupings and three measures, small enough to be read in a second, its figures made up and Brenvo-neutral (no company's name). One helper in the walk's own library that opens it, so a block changes its page's name and its measures' names and little else. The same for a slide where a block only needs "any page".
4. **The first batch of about 40 blocks moved onto it** (part 2e: "To be moved first"), the simplest first, those no running step touches (not menus, small cards, windows, lists to tick, the Templates screen, a chart's options, the show's list): each green on the new page. Write in your record, for the batches after you, how a block is moved, with what traps you met, and the list of the blocks left, by kind, with a guess of the effort of each group.

## Bounds
- **Nothing a person can do in the app today goes away in this step** unless the owner's answer names it. A capability is never removed because its check was hard to move.
- The data build's files and the table's files (`docs/handoff.md`, "Running") are not yours: name to me what a step needs there, and wait for my word before a line of `ingest.js`, `documents.js`, `sources.js`, `views/data.js`, `grid.js`, `cells.js`, `canvas/tables.js`.
- Others work beside you and ADD blocks to `tools/check-served.js`: change only the blocks you move, keep each block's name and its checks' words, merge `origin/main` often.
- No model names in commits (also not in a "Co-Authored-By" line), the pull request or code. No brand names.
- Decisions 5708 to 5712 are yours: `docs/adr/5708-<name>.md` and its row in `docs/adr/index.md`. The record: `docs/briefs/CL4-build.md`.

## Checks (the skill `check-step`; never the full walk)
- A fresh build equals the committed `site/`; `python3 tools/tokens.py --check`; `node --check tools/check-served.js` and the block headers counted against main; `tests.test_rules`, `tests.test_core_engine`; the `tools/check-*.mjs` of every file touched; `node tools/check-split.mjs`; `npm run check:start` where the start is touched.
- Every block you move or split, each alone, on the page it moves to: with the SAME NUMBER of checks as before, or each lost check named with why it went (it checked only what is deleted).
- The whole unit suite once before you report (about 16 minutes; never two at once). Known to fail on main: `tests.test_budgets` (`dash.addBlock`).

## How you work
- Your branch: `claude/s17-CL4`. Merge `origin/main` before your first commit and again before you report (after a merge of main that changes `site/`: `rm -rf site && git checkout origin/main -- site`, rebuild, `git add -A site`; `node --check tools/check-served.js`; count the walk's block headers against both sides).
- Open a DRAFT pull request into main with `gh api` (only `gh api` works for GitHub here), mark it ready when the checks pass (`gh api -X POST repos/dtckit/dtckit/pulls/<n>/ccr/ready_for_review`). Never merge, never publish, never speak to the owner, never edit `docs/handoff.md`, the handoff files or `docs/observations.md`.
- A choice that is the owner's goes to me as a question, the recommended answer first; carry on with what does not depend on it.
- Report to me when done or blocked: one message with `send_message` to session_id "@parent": what was built and where to try it, the tables, the checks with their counts, what changed in shared files, the decisions taken, the calls for the owner, the limits.