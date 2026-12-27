# CL5d: the three largest blocks of the walk, cut and moved off the old pages

You are a worker of section 17 of Madav Studio, step CL5d, started by section 17's coordinator, part 11 (session_01AxkzwXMnNBXCFzsqpGqsbz). Read AGENTS.md ("Everyone" and "Worker": those are your rules) and CLAUDE.md, then docs/handoff.md (the status; you never edit it), then `docs/briefs/CL4-build.md`, `docs/briefs/CL5a-build.md` and `docs/briefs/CL5b-build.md` WHOLE (how a block is moved, the traps, part 4: what still stands on the old pages). The rule files of the paths you touch load by themselves.

**Why**: the owner (observation 461): "Move checks first, then delete." The old built-in pages leave the code in CL8; what checks something that stays is moved before that.

## The step
The three largest blocks of `tools/check-served.js` that still open an old page, about 3,700 lines together, and only they:
1. "filters apply to the whole page and to what is downloaded; the front page fits one screen" (about 705 lines);
2. "a downloaded HTML presentation: cover, the chosen pages, closing slide" (about 1,146);
3. "Under the pointer" (about 1,847).

For each: list what it checks; cut it into blocks by what they check, each runnable alone (`tools/check-block.js`; its own browser, no name shared with a neighbour, names in `tools/walk-app.json` where it runs on the app's page); move each part that checks something that stays onto the walk's own dashboard (`newContext({ dash: true })`, `WD`); a part that checks only what leaves with the old pages stands under `OLDPG(page, id)`, in a block of its own named so, for CL8 to delete. **The number of checks before and after, a table a block; a check that goes is named with its reason; no check is weakened to pass.** A fault of the app you find is told to me, not mended.

## Bounds
- No product code changes. No check of the unit suite changes, but one that counts the walk's blocks.
- CL5c (CL4's worker) moves other blocks of the same file beside you: change only these three; merge `origin/main` often.
- No model names in commits (also not in a "Co-Authored-By" line), the pull request or code. No brand names. No decision number is held for you; ask if you need one.
- The record: `docs/briefs/CL5d-build.md`.

## Checks (the skill `check-step`; never the full walk)
- Each new block alone on `.test/index.html` and on `site/index.html` (where only a guarded part may be empty); `node --check tools/check-served.js`; `tests.test_rules`, `tests.test_core_engine`, `tests.test_names`; `python3 tools/tokens.py --check`. The unit suite is not needed: no product code.

## How you work
- Your branch: `claude/s17-CL5d`. Merge `origin/main` before your first commit and again before you report (after a merge of main that changes `site/`: `rm -rf site && git checkout origin/main -- site`, rebuild, `git add -A site`; `node --check tools/check-served.js`; count the walk's block headers against both sides).
- Open a DRAFT pull request into main with `gh api` (only `gh api` works for GitHub here), mark it ready when the checks pass (`gh api -X POST repos/dtckit/dtckit/pulls/<n>/ccr/ready_for_review`). Never merge, never publish, never speak to the owner, never edit `docs/handoff.md`, the handoff files or `docs/observations.md`.
- A choice that is the owner's goes to me as a question, the recommended answer first; carry on with what does not depend on it.
- Report to me when done or blocked: one message with `send_message` to session_id "@parent": what was built and where to try it, the tables, the checks with their counts, what changed in shared files, the decisions taken, the calls for the owner, the limits.