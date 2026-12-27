# FL1: filters the way people know them, on a dashboard (the worker's brief)

Written 24 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Read first: `AGENTS.md` ("Everyone", "Worker"), `CLAUDE.md`, `docs/handoff-data.md` whole, `docs/briefs/dive/done.md` whole (it is what "finished" means here), `docs/briefs/DA.md` ("How a worker works with the coordinator"), the rule files of the paths you touch.

Branch `claude/da-fl1`. Decisions 9846 to 9865. Points: B24, B26, B27, B29, B30, B31, B34, B35, B36, then B25 (step 5 of the ten). The data source's own sheet (D35, D36, D38, D39, D41) is FL2, after groups, sorting and one Edit are on `main`: your rules are written so that it only calls them.

**The mock the owner approved as it is** ("approved for mocks", 24 December 2026, 02:06 UTC): `docs/briefs/mocks/filters.html`. Open it, press everything in it, and lay your screen beside it at the end; a reviewer does too. **With it he approved**: a page's filter reaches a tile with a filter of its own, with a switch "Stands apart" (this replaces the rule OF1, observation about "a chart's own filter": bring the rule file up to date, with the old line into `tests/rules/retired.txt` if it goes).

## What the person sees

The points' "what good looks like" and the mock say it: ready choices for dates that move on by themselves; conditions under the ticks; figures as filters; one row of filters on every dashboard, also over several sources; a word on the tile that stands apart; which tiles are reached; the filters in sight while scrolling; tomorrow as left; a link to this view.

## How

- **One rule of what a filter is**: `templates/filters.js` (`PORTAL.filters`), values in, values out: a list ticked, all but these, begins with, contains, holds not, empty; at least, at most, between, top n, above average; a relative time (`{ last: 3, of: "month" }`) counted from the newest month in the data, never from today's clock where the data ends earlier. Cleaned by one cleaner wherever a filter is kept (a page, a tile, a saved view, a link, the shared store's own cleaner). The engine turns it into the rows; the grid's `clean` and the pivot's filters ask it when their turn comes, never a second list of conditions.
- **The list is the engine's one list** (`PORTAL.kpiHost.pop`, its chips `PORTAL.kpiHost.chips`), grown, never a second.
- **An old filter reads as before**, figure for figure: a dashboard kept before, the example, a saved view, a downloaded page.
- The downloaded page has the same filters where it has filters today; what it cannot do is said plainly in the point's `left`.
- B25's days need IN2 (days kept as days) on `main`: last.

## In pull requests

FL1a: the rule and the list (B24, B26, B27). FL1b: what a filter reaches (B29, B30, B31). FL1c: kept, linked, in sight (B34, B35, B36). FL1d: days (B25).

Shared files: `templates/views/lib/kpihost.js`, `widgets/reading.js`, `widgets/model.js`, `widgets/heads.js` (the charts' worker `session_01AxkzwZPg2x4f3kxfHRZk1U` and the pivot's `session_01AxkzwZj4MGESwpXZQZjDMx` write in `widgets/`: tell both your lines), `templates/viewer.js`.

## How it is finished

- **Your first message, before any code**: each point said back in your own words, what is unclear, the files you will write in and the lines of shared ones. What is not clear is asked, never assumed; the rest goes on.
- **Small pull requests**, each whole by itself; a draft from the first push. Each point has its press in `tests/points.json` (`press`, `left`), by the one hand of `tools/habits.js`, red before the build and green after; its state stays `work`. A walk block of your own; the pure rules in a check of their own.
- **HTML first**: the app, then the page downloaded, then print, then an office file. English, French, Spanish; light, dark, 390 px with a finger; the keys. The panel's one form, one tile size, even gaps, no word cut. Madav's own look and words, never another program's (`done.md`, point 8).
- **Volume**: held by counts, never by milliseconds; 250,000 rows. Start size: `beforeAppKB` stays under 6,430 (about 5,960 now): what is new is asked for late.
- **Other workers are in the repository at the same time.** New rules and new drawings go into files of their own; in a shared file only the lines that call them. Merge `main` before your first commit, before you say ready, and whenever the coordinator says something of yours moved. A conflict in `site/` is resolved by a fresh build, never by hand.
- Run the checks of the parts you touch, then the whole unit suite once with the budgets before "ready". Someone who did not build it then presses every point by hand; what they find comes back with a number (F..). It merges after that.
- Rules and Help in the same step (`.claude/rules/<area>.md` one line each, `docs/reference/<area>.md` in full, `templates/help/manual.json`, `tests/help_steps.json`, the register). No product name of another company in any file. No GitHub workflow is started. Never merge, never update the link, never write to the owner.
