# The old Studio's checks

What checks the old Studio has, how they ran on the copy in `old-studio/`, and what a machine needs to run them. The red ones: `docs/reference/the-red-checks.md`.
The commands and when they are run: `docs/reference/how-the-move-goes.md`, "Which checks, and when".

All of it ran on 28 December 2026 on a machine with 4 cores. Nothing in `old-studio/` was changed, and nothing had to be added to this project's set-up.

## What there is

| Kind | How many | How it ran on the copy |
|---|---|---|
| **Unit checks**, `tests/test_*.py` | 214 files, 1,028 checks | All 214 files pass, but for one check in `test_brand`: it is skipped, here and in the old Studio, because no emblem is plugged in. 208 of the files are run from now on. |
| **Check programs**, `tools/check-*` and `*-check.js` | 188 | The unit checks start all but two. Those two, `check-fictional.mjs` and `check-parts.mjs`, pass. |
| **The colours and sizes**, `tools/tokens.py --check` | 1 | Passes. |
| **The walk** through the app in a browser, `tools/check-served.js` | an opening, 558 blocks and an end | 541 blocks pass, and the opening with the end. 17 were red, two of them by turns: step 245 has mended one since, the block at line 827. |
| **The app page's short walk**, `tools/walk-app.json` | 240 of those blocks | 231 pass. 9 are red, all among the 17. |
| **The empty start**, `tools/check-start.js` | 10 checks | Passes. |
| **The pressed points**, `tests/points.json` | 523 | 519 work to their end. Three never do, and one, F516, did by turns: step 265 has mended it since. |

The programs that measure speed and load (`tools/perf/`, `tools/load/`) belong to no suite of the old Studio and were not run.

What does not pass has an entry of its own, each with what it tries, what it shows instead and why: `docs/reference/the-red-checks.md`. That page also names the one command that gives the list again.

## The checks of the old rule pages, not of the app

Decided by the reviewer of step 3, a session that did not build it, on 28 December 2026.

**Six unit files stay behind.** They test only the old project's rules and ways of working, which are not this project's. `node tools/old-red.mjs` leaves them out by name; the names stand in `tools/old-red-known.json` alone. Nothing in `old-studio/` was changed or taken away for it.

| Unit check | What it tests |
|---|---|
| `test_rules` (5) | The old `CLAUDE.md`, `AGENTS.md` and `.claude/rules/`: their parts, lengths and paths. |
| `test_adr` (3) | The form of the old skills and decision pages. |
| `test_handover_lock` (39) | A hook of the old sessions, `.claude/hooks/handover_lock.py`. |
| `test_one_step` (18) | A hook of the old sessions, `.claude/hooks/one_step.py`. |
| `test_older_checks` (7) | A hook of the old sessions, `.claude/hooks/older_checks.py`. |
| `test_points_list` (34) | The old list of points and its scripts: `tools/points-list.py`, `tools/pointsrule.py`, `docs/points.md`. |

**Eight run whole**, because they test the app too. When an old page they read is taken away, the last column says what still counts:

| Unit check | The part that is not the app | What it is kept for |
|---|---|---|
| `test_points` | The form of the old list of points and its tracker. | The three checks that press the app in a browser. |
| `test_names`, `test_oldnames` | They look for names that may not be used in the old documents too. | The code. |
| `test_sec` | Three checks read the old `.github/workflows/`. | All but those three. |
| `test_inbox` | Three checks (the class `Job`) read the old `.github/workflows/refresh-data.yml`. | All but those three. |
| `test_workspace`, `test_panel_before` | None: they read an old document to test the app, `docs/workspace-contract.md` and `docs/briefs/PN1-list.json`. | The whole file. |
| `test_help` | `check-help.mjs`, part 6, reads the old plan `docs/plan-editor.md`. Its part 7 and `make-guide.mjs --check` read `docs/guide/how-to.md`. | All but part 6 and the guide. |

`test_sec` and `test_inbox` read `old-studio/.github/workflows/` as they load: without that folder the whole file is red, not only the three.

## What the machine needs

| What | Here | Without it |
|---|---|---|
| **Python 3**, its standard library | 3.13.18 | No page is built, and no unit check runs. |
| **Node** | 22.24.0 | No check program runs. |
| **Playwright** and a browser | 1.63.0, the version `old-studio/package.json` names, with Chrome 159.0.8154.112 | No walk, no points. 16 unit files are red, and others skip their part in the browser **without being red**. `node tools/old-red.mjs` names each skipped check and fails for it. |
| **LibreOffice** | 24.2.7 | `test_deckfile`, the empty start and eleven blocks of the walk do not open the downloaded file in it, and are **not red** for it. The two commands name them as skipped, and fail. |

A session's machine has all of it when it starts. GitHub's machine gets it from `.github/actions/old-studio-machine/`, each at one exact version:

| What | On GitHub | Where the version stands |
|---|---|---|
| **The machine itself** | Ubuntu 24.04, 4 processors | `runs-on` in each workflow |
| **Python** | 3.13.18 | `action.yml` |
| **Node** | 22.24.0 | `action.yml`, and the last job of the two workflows |
| **Playwright** | 1.63.0 | `action.yml` |
| **The browser** | Chrome for Testing 159.0.8154.112, from Google's own downloads | `action.yml`, with its sum |
| **LibreOffice** | 24.2.7, as Ubuntu 24.04 packs it (`4:24.2.7-0ubuntu0.24.04.7`) | `action.yml` |
| **The fonts** | Those of a session's machine, as Ubuntu 24.04 packs them | `install.sh` |

- **The browser is a session's, not the one that belongs to Playwright 1.63.0** (Chromium 153). The list of red checks was made on a session's machine, which has 159: in 153 the point F352 and the block at line 26560 are red, tried in a session too.
  When the browser of the sessions becomes a newer one, this version is brought up to it: `chromium.launch()` and `version()` say which it is.
- **How words are drawn is part of it.** The old checks hold the widths of words and marks of drawings. So `install.sh` starts the browser as a session does, with `--font-render-hinting=none`
  (words are measured as they are, not fitted to a screen's dots), `56-old-studio.conf` gives a page the same plain font (Inter), and the fonts only GitHub's machine has are taken away.
  Without the first a chart cuts "Harbour shop" to "Harbour s…", and good checks are red.
- It is downloaded once and kept: the first job of a run, "the machine", does it, and the others take it from there in under a minute. What `main` keeps is there for every pull request. Not used for a week, GitHub throws it away, and the next run downloads it again.
- When Ubuntu brings a newer LibreOffice, the same old one is taken from Ubuntu's archive as it stood on 28 December 2026. That can take a quarter of an hour, once.

## What this project's gate runs of them

Three that need no browser: the colours and sizes, `check-fictional.mjs`, and that the page kept in `old-studio/` is the one its files build. Together about 40 seconds.

The unit checks stay out: the gate gives each command 150 seconds. They have a job of their own beside it, on many machines: `docs/reference/how-the-move-goes.md`, "The old Studio's checks on GitHub's machines".
