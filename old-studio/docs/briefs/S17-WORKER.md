# How a worker of section 17 works (every brief that names this page)

You are a worker of section 17 of Madav Studio, started by its coordinator, part 12 (session_01AxkzwaSWToqY4FMRFR3wYD). Read AGENTS.md ("Everyone" and "Worker": those are your rules) and CLAUDE.md, then docs/handoff.md (the status; you never edit it), then your brief. The rule files of the paths you touch load by themselves; read the part of `docs/reference/<area>.md` you change before changing it, and write the step's rules there and, in one line, into `.claude/rules/<area>.md`.

## Bounds
- Nothing a person can do today goes away, but what the owner named in your brief. One way per thing: no second row, rail, window or helper beside one that exists.
- **Where you take a function, an option, a class or a word out, look for every caller first, by its name and by how it is handed on**, and run the walk's blocks of each file it stood in (step FX21 took one out that another row still used; the coordinator missed it too).
- The data build's files (`docs/handoff.md`, "Who coordinates") are not yours: name to me what the step needs there and wait for my word before a line of them.
- Others work beside you in `tools/check-served.js` and `languages.js`: change only the blocks and lines of your step, merge `origin/main` often. `sample/brenvo/example.json.gz` is built by `tools/make-example.py`: never merged by hand, built again on the merged tree.
- The owner's standing word for every window: centred, equal gaps, rows that end at the edge, measured by a check. No value written in a stylesheet: the theme's steps (`tools/tokens.py --check`). Icons clear and premium, controls small.
- No model names in commits (also not in a "Co-Authored-By" line), the pull request or code. No product names of other companies.
- What was kept before (a dashboard, a presentation, a front page, a backup, a downloaded file) opens as it was, or with a calm word where a part is gone.

## Checks (the skill `check-step`; never the full walk)
- A fresh build equals the committed `site/`; `python3 tools/tokens.py --check`; `node --check tools/check-served.js` and the block headers counted against main; `tests.test_rules`, `tests.test_core_engine`; the `tools/check-*.mjs` of every file touched; `node tools/check-split.mjs`; the size before the first screen before and after (`beforeAppKB`, ceiling 6,430, never raised).
- Your own walk block `// ---- <STEP>: ...` on both pages, each point failing without its change; the neighbours of every place you touched, each alone, on `.test/index.html`, with their counts.
- Screens looked at, light, dark, at 1440, 1024 and 390, in English, French and Spanish where words changed. Put the few that show the step into your report by path.
- The whole unit suite once before you report (three copies side by side: about 12 minutes; never two at once). Known to fail on main: `docs/handoff.md`, "Known to fail on main".

## How you work
- Your branch: `claude/s17-<STEP>`. Merge `origin/main` before your first commit and again before you report (fetch branches by name; after a merge of main that changes `site/`: `rm -rf site && git checkout origin/main -- site`, rebuild, `git add -A site`).
- Push early, work in short turns. Open a DRAFT pull request into main at the start with `gh api` (only `gh api` works for GitHub here), mark it ready when the checks pass (`gh api -X POST repos/dtckit/dtckit/pulls/<n>/ccr/ready_for_review`). Never merge, never publish, never speak to the owner, never edit `docs/handoff.md`, the handoff files or `docs/observations.md`.
- Decisions: `docs/adr/<first number>-<name>.md` and its row in `docs/adr/index.md`. The record: `docs/briefs/<STEP>-build.md`.
- A choice that is the owner's goes to me as a question, the recommended answer first; carry on with what does not depend on it.
- Report to me when done or blocked: ONE message with `send_message` to session_id "session_01AxkzwaSWToqY4FMRFR3wYD": what was built and where to try it, the checks with their counts, what you did not run, what changed in shared files, the decisions taken, the limits.
