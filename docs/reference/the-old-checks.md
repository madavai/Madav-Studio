# The old Studio's checks

What checks the old Studio has, how they ran on the copy in `old-studio/`, and which of them do not pass, each with its reason.
The commands and when they are run: `docs/reference/how-the-move-goes.md`, "Which checks, and when".

All of it ran on 28 December 2026 on a machine with 4 cores. Nothing in `old-studio/` was changed, and nothing had to be added to this project's set-up.

## What there is

| Kind | How many | How it ran on the copy |
|---|---|---|
| **Unit checks**, `tests/test_*.py` | 214 files, 1,028 checks | All 214 files pass. One check is skipped, here and in the old Studio: `test_brand`, the emblem, because no emblem is plugged in. |
| **Check programs**, `tools/check-*` and `*-check.js` | 188 | The unit checks start all but two. Those two, `check-fictional.mjs` and `check-parts.mjs`, pass. |
| **The colours and sizes**, `tools/tokens.py --check` | 1 | Passes. |
| **The walk** through the app in a browser, `tools/check-served.js` | an opening, 558 blocks and an end | 541 blocks pass, and the opening with the end. 17 are red or can be: the list below. |
| **The app page's short walk**, `tools/walk-app.json` | 240 of those blocks | 231 pass. The 9 red ones are in the list below. |
| **The empty start**, `tools/check-start.js` | 10 checks | Passes. |
| **The pressed points**, `tests/points.json` | 523 | 520 work to their end. Three do not: below. |

The programs that measure speed and load (`tools/perf/`, `tools/load/`) belong to no suite of the old Studio and were not run.

## The blocks of the walk that do not pass

The old Studio lists 15 of them itself, from its full test of 27 December 2026 (`old-studio/docs/briefs/full-1-d.md` and `full-1-e.md`). Two it does not list: lines 827 and 37680.
"The check is behind" means that nothing is wrong in the app: the app was changed on purpose, and the check still expects what stood there before.
The reasons are the old Studio's own. `tools/old-walk-known.json` holds the same list for the program that runs the walk.

| Line | The block, by its first words | Red checks | Why |
|---|---|---|---|
| 827 | `the page's KPIs arranged by the reader` | stops | **Not on the old list.** The check's own: it waits one second and a half after a reload, too short here when the block runs alone. It is right in the one long run, and alone when it waits longer. |
| 1034 | `on each tile, without the pencil` | 1 | The check is behind: the row of tools has one more, Copy a link to this view, and the check does not know it. |
| 1070 | `the further forms and choices of a KPI` | 1 | The check is behind: it asks for Height on bars, and the app offers Height for other forms. |
| 1366 | `combined charts, trends, small charts` | 2 | The check is behind: an earlier part of the block leaves one month chosen. With none chosen the figures are right. |
| 3486 | `reading in parts: a large file` | 1 | The check is behind: the app's answer has one empty field more (face), and no figure differs. |
| 6104 | `A design theme's Look and Main` | 1 | The check is behind: Undo empties the box, and the file stays in the theme's record, where nothing shows it. No rule says that it must leave. |
| 8560 | `The slide create screen (plan step S11` | 1 | The check is behind: it also measures a newer button above the list, Put it. Every page stands whole on its line. |
| 13823 | `A table's formulas (plan step N15c` | 1 | The app's own fault, red by turns: a figure whose formula the app cannot work out is lost when its cell is opened within half a second of another change. |
| 14567 | `Charts on a slide stay live` | 1 | The check is behind: it wants the row Legend, which a chart of one series does not have. |
| 15212 | `The sweep (plan step D4` | 1 | The check is behind: a French sentence says montrez where it wants affichez. Both are right French. |
| 24749 | `One right-pane builder, every capability` | 1 | The check is behind: it asks for one card, A figure, which is four cards now. |
| 25562 | `CS1: the tour deleted` | 1 | The check is behind: the sentence it reads now says "on a slide" too. |
| 34389 | `FX21: a dashboard's title row holds the page's tools` | 6 | The check is behind: six lines want the title row without the newer tool Copy a link to this view. |
| 34655 | `No reload after a save (plan step DA3p2c` | 1 | The check is behind: it wants the sort gone after a reload, and it stays now. |
| 37466 | `NE1: a data source started empty` | 1 | The check is behind: the record has one entry more (alias, a heading's earlier name). Rows and figures are the same. |
| 37680 | `TE2f: ` | 1 | **Not on the old list, and not decided.** One word replaced in 250,000 rows may read 20,000 values, and the app reads 262,406. Since the old step R-Read-3 it reads one whole column again after a change (`addNames` in `templates/cells.js`), to find headings that stand again further down. The full test was before that step. |
| 43841 | `BU1: a step the example's notes name` | 1 | The app's own fault: notes of the example name cards by names they no longer have. |

Line 13823 is red by turns: it was right in both runs here.

## The pressed points that do not pass

The old Studio names all three as unfinished. A fourth on its list, F516, passes here.

| Point | What it is | What is missing |
|---|---|---|
| **D10** | A workbook's look | Colours, bold and widths of a workbook that is brought in are not taken over: never built. |
| **D11** | A workbook's rules, lists, notes and links | The sentence that says what came in and what was left out is not there. |
| **F254** | About ten things left over when a layout is changed | Two of its presses find a shape and a picture at another size than they want. |

## Red beside others, right alone

These fall when the machine is busy, and are right when they run again by themselves. A red one is never called green before that second run.

- **Seen here**: the unit check `test_notices`; the points B35, P71 and V1; the blocks at 33994 (Observation 460) and 38843 (EN5)@@LONG@@.
- **Named by the old Studio**: `test_members`, `test_says`, `test_split`, `test_twotabs`, `test_records`, `test_panel_pictures`; the points P19, F263, F333, F345, F346, F348, F631, V8, V16, V22, EN5 and FX23. Points run two or three at once, not four.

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
