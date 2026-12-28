# The old Studio's checks

What checks the old Studio has, how they ran on the copy in `old-studio/`, and what a machine needs to run them. The red ones: `docs/reference/the-red-checks.md`.
The commands and when they are run: `docs/reference/how-the-move-goes.md`, "Which checks, and when".

All of it ran on 28 December 2026 on a machine with 4 cores. Nothing in `old-studio/` was changed, and nothing had to be added to this project's set-up.

## What there is

| Kind | How many | How it ran on the copy |
|---|---|---|
| **Unit checks**, `tests/test_*.py` | 214 files, 1,028 checks | All 214 files pass. One check is skipped, here and in the old Studio: `test_brand`, the emblem, because no emblem is plugged in. |
| **Check programs**, `tools/check-*` and `*-check.js` | 188 | The unit checks start all but two. Those two, `check-fictional.mjs` and `check-parts.mjs`, pass. |
| **The colours and sizes**, `tools/tokens.py --check` | 1 | Passes. |
| **The walk** through the app in a browser, `tools/check-served.js` | an opening, 558 blocks and an end | 541 blocks pass, and the opening with the end. 17 are red, two of them by turns. |
| **The app page's short walk**, `tools/walk-app.json` | 240 of those blocks | 231 pass. 9 are red, all among the 17. |
| **The empty start**, `tools/check-start.js` | 10 checks | Passes. |
| **The pressed points**, `tests/points.json` | 523 | 519 work to their end. Three never do, and one, F516, by turns. |

The programs that measure speed and load (`tools/perf/`, `tools/load/`) belong to no suite of the old Studio and were not run.

What does not pass has an entry of its own, each with what it tries, what it shows instead and why: `docs/reference/the-red-checks.md`. That page also names the one command that gives the list again.

## The checks of the old rule pages, not of the app

They pass today. They hold the old project's rules and ways of working, which are not this project's. **Whether they stay behind is not decided here**: a session that did not build this decides, and its answer is written into this table.

| Unit check | What it tests | Decided |
|---|---|---|
| `test_rules` (5) | The old `CLAUDE.md`, `AGENTS.md` and `.claude/rules/`: their parts, lengths and paths. | open |
| `test_adr` (3) | The form of the old skills and decision pages. | open |
| `test_handover_lock` (39) | A hook of the old sessions, `.claude/hooks/handover_lock.py`. | open |
| `test_one_step` (18) | A hook of the old sessions, `.claude/hooks/one_step.py`. | open |
| `test_older_checks` (7) | A hook of the old sessions, `.claude/hooks/older_checks.py`. | open |
| `test_points_list` (34) | The old list of points and its scripts: `tools/points-list.py`, `tools/pointsrule.py`, `docs/points.md`. | open |

**In part.** These test the app too, so the file as a whole cannot stay behind:

| Unit check | The part that is not the app |
|---|---|
| `test_points` | The form of the old list of points and its tracker. The rest presses the app. |
| `test_names`, `test_oldnames` | They look for names that may not be used, in the old documents as well as in the code. |
| `test_sec` | Four of its checks read the old `.github/workflows/`. |
| `test_inbox` | One of its checks reads the old `.github/workflows/refresh-data.yml`. |
| `test_workspace`, `test_panel_before` | They test the app, and read an old document to do it: `docs/workspace-contract.md`, `docs/briefs/PN1-list.json`. |

## What the machine needs

| What | Here | Without it |
|---|---|---|
| **Python 3**, its standard library | 3.13.18 | No page is built, and no unit check runs. |
| **Node** | 22.24.0 | No check program runs. |
| **Playwright** and its Chromium | 1.63.0, the version `old-studio/package.json` names | No walk, no points. 16 unit files are red, and others skip their part in the browser **without being red**: a skip is not a pass. |
| **LibreOffice** | 24.2.7 | `tools/check-deckfile.mjs` does not open the downloaded file in another program, and is **not red** for it. |

This machine has all of it when a session starts. GitHub's machine has no browser.

## Why this project's gate does not run them

The gate gives each command 150 seconds. The unit checks take 50 minutes here, four at once. On a machine with no browser they still take 18 minutes, four at once: one file alone (`test_twotables`) takes 8, and 16 files are red.
No check was cut or left out to make them fit. They would need a job of their own on GitHub, with a browser.
