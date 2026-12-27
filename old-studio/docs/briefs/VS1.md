# VS1: go back to an earlier version, for a data source, a dashboard and a presentation (the worker's brief)

Written 24 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Read first: `AGENTS.md` ("Everyone", "Worker"), `CLAUDE.md`, `docs/handoff-data.md` whole, `docs/briefs/dive/done.md` whole (it is what "finished" means here), `docs/briefs/DA.md` ("How a worker works with the coordinator"), the rule files of the paths you touch.

Branch `claude/da-vs1`. Decisions 9866 to 9875. Points: D78, D79, D87, B72, P96 (step 2 of the ten, "Nothing typed is ever lost").

**The owner (23 December 2026)**: "One press on Back loses an hour of typing, and yesterday's version is gone after Save" was what the deep dive found; he released the step: "Build the ten steps". And: "The stability is key for the success of [Madav] Studio" (24 December).

## What the person sees

The points' "what good looks like" says it. One list, one look, one way back for all three kinds of document: **Earlier versions**, in the document's three dots on the home and on its own page or editing screen: a day a line, its versions under it with their time and what changed in plain words; a press shows it to look at, untouched; **Bring back** makes it the document again, and the one left behind joins the list. It is taken back like any step.

## How

- **One engine**: `templates/versions.js` (`PORTAL.versions`), pure rules first (what is kept, what is thinned out, what changed in words), with a check of its own; the store it keeps in is the one that stands (`templates/ingest.js`' parts, `PORTAL.dbOpen`), never a second database or key scheme. Section 17 uses it for presentations: agree the two calls it needs with its coordinator (`session_01AxkzwaSWToqY4FMRFR3wYD`) before you write in `templates/present/**` or `templates/editor/**`.
- **When**: a source at each Save, at each newer file (by hand, a folder, a drive) and before a Bring back; a dashboard and a presentation at each Done where something changed.
- **How many**: every version of today and yesterday, then the last of each day for 30 days. **A large source is not kept twice**: its parts are shared, a version holds the parts that changed and names the others (count it: a save of one cell at 250,000 rows writes one part and a head). When the browser's room runs short the oldest go first, never the newest of a document, and the list says so once.
- **D79**: a source taken out goes to Recently deleted, as a dashboard does, with Undo in the message; brought back, all that drew on it draws again. Never a second bin.
- **D87**: two windows on one source: said at once in the other window (the browser's own channel between its windows), and a Save there never writes over unasked. SV1's worker has "two tabs lose words" (F54): agree with `session_01Axkzwa2GCQgxXHEq8NEFZ6` who writes what; the words typed are theirs, the saved source yours.
- What the example brings and a downloaded file keep no versions.

## In pull requests

VS1a: the engine, a source's versions, D78. VS1b: D79, D87. VS1c: dashboards and presentations, B72, P96.

Shared files: `shell/documents.js` (OE1, WB1 and GR1 write there too: `pgSave` and `pgRemove` get one line each), `views/home.js`, `workspace.js` (section 17).

## How it is finished

- **Your first message, before any code**: each point said back in your own words, what is unclear, the files you will write in and the lines of shared ones. What is not clear is asked, never assumed; the rest goes on.
- **Small pull requests**, each whole by itself; a draft from the first push. Each point has its press in `tests/points.json` (`press`, `left`), by the one hand of `tools/habits.js`, red before the build and green after; its state stays `work`. A walk block of your own; the pure rules in a check of their own.
- **HTML first**: the app, then the page downloaded, then print, then an office file. English, French, Spanish; light, dark, 390 px with a finger; the keys. The panel's one form, one tile size, even gaps, no word cut. Madav's own look and words, never another program's (`done.md`, point 8).
- **Volume**: held by counts, never by milliseconds; 250,000 rows. Start size: `beforeAppKB` stays under 6,430 (about 5,960 now): what is new is asked for late.
- **Other workers are in the repository at the same time.** New rules and new drawings go into files of their own; in a shared file only the lines that call them. Merge `main` before your first commit, before you say ready, and whenever the coordinator says something of yours moved. A conflict in `site/` is resolved by a fresh build, never by hand.
- Run the checks of the parts you touch, then the whole unit suite once with the budgets before "ready". Someone who did not build it then presses every point by hand; what they find comes back with a number (F..). It merges after that.
- Rules and Help in the same step (`.claude/rules/<area>.md` one line each, `docs/reference/<area>.md` in full, `templates/help/manual.json`, `tests/help_steps.json`, the register). No product name of another company in any file. No GitHub workflow is started. Never merge, never update the link, never write to the owner.
