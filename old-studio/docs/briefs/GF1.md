# GF1: figures that say how you are doing (the worker's brief)

Written 24 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Read first: `AGENTS.md` ("Everyone", "Worker"), `CLAUDE.md`, `docs/handoff-data.md` whole, `docs/briefs/dive/done.md` whole (it is what "finished" means here), `docs/briefs/DA.md` ("How a worker works with the coordinator"), the rule files of the paths you touch.

Branch `claude/da-gf1`. Decisions 9836 to 9845. Points: B18, B46, B68, then B55, B56, then B53 (step 8 of the ten).

**The mock the owner approved as it is** ("approved for mocks", 24 December 2026, 02:06 UTC): `docs/briefs/mocks/goal-figure.html`. Open it, press everything in it, and lay your screen beside it at the end; a reviewer does too.

## What the person sees

The points' "what good looks like" and the mock say it: a small figure tile, four or six in a row; a goal typed or from a column, with green, amber or red, a sign and words; when the figures were brought in; a table with its Total row and its colours by value; one colour for one member on the whole page.

## How

- **The goal is one rule** (`templates/views/lib/widgets/goal.js`, pure): the figure, the goal, whether higher or lower is better, the two borders (what is amber) -> how near, the colour's name, the sign, the words. Gauge and Bullet have a target today: they ask the same rule, and what they show stays. Whether more is good is asked where the charts ask it (the rule of `widgets/plot.js`, #1049), never decided twice.
- **Colour never says it alone**: a sign and a word beside it, readable light and dark.
- **The table's cards are the source's own** (Total, Colour by value: `templates/tcards.js`, `templates/cells.js` `footed` and its rules by value), shown on a dashboard's table; never a second set. A dashboard only reads: these are the tile's look, never the data's.
- **B53**: the page's colours are values of the dashboard (member -> colour), given out in the theme's order as members come, kept; a chart asks them first. Section 17 keeps the design themes: the theme's own colours are asked through `PORTAL.colour`.
- **B68**: the time is the kept record's own `source.loaded`; never made up where a source has none.

## In pull requests

GF1a: B18, B46. GF1b: B68, B55, B56. GF1c: B53.

Shared files: `widgets/kpi.js`, `widgets/tables.js`, `widgets/options.js`, `styles/portal.css`, `viewer.js` (the charts' worker `session_01AxkzwZPg2x4f3kxfHRZk1U`, the pivot's `session_01AxkzwZj4MGESwpXZQZjDMx` and FL1's write in `widgets/` too: tell them your lines).

## How it is finished

- **Your first message, before any code**: each point said back in your own words, what is unclear, the files you will write in and the lines of shared ones. What is not clear is asked, never assumed; the rest goes on.
- **Small pull requests**, each whole by itself; a draft from the first push. Each point has its press in `tests/points.json` (`press`, `left`), by the one hand of `tools/habits.js`, red before the build and green after; its state stays `work`. A walk block of your own; the pure rules in a check of their own.
- **HTML first**: the app, then the page downloaded, then print, then an office file. English, French, Spanish; light, dark, 390 px with a finger; the keys. The panel's one form, one tile size, even gaps, no word cut. Madav's own look and words, never another program's (`done.md`, point 8).
- **Volume**: held by counts, never by milliseconds; 250,000 rows. Start size: `beforeAppKB` stays under 6,430 (about 5,960 now): what is new is asked for late.
- **Other workers are in the repository at the same time.** New rules and new drawings go into files of their own; in a shared file only the lines that call them. Merge `main` before your first commit, before you say ready, and whenever the coordinator says something of yours moved. A conflict in `site/` is resolved by a fresh build, never by hand.
- Run the checks of the parts you touch, then the whole unit suite once with the budgets before "ready". Someone who did not build it then presses every point by hand; what they find comes back with a number (F..). It merges after that.
- Rules and Help in the same step (`.claude/rules/<area>.md` one line each, `docs/reference/<area>.md` in full, `templates/help/manual.json`, `tests/help_steps.json`, the register). No product name of another company in any file. No GitHub workflow is started. Never merge, never update the link, never write to the owner.
