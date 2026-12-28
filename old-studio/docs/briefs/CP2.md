# CP2: the chart forms that are missing: stock, pie of pie, filled map, surface (the worker's brief)

Written 24 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Read first: `AGENTS.md` ("Everyone", "Worker"), `CLAUDE.md`, `docs/handoff-data.md` whole, `docs/briefs/dive/done.md` whole (it is what "finished" means here), `docs/briefs/DA.md` ("How a worker works with the coordinator"), the rule files of the paths you touch.

Branch `claude/da-cp2`. Decisions 9876 to 9885. Points: C36, C39, C37 with C28, C38. Read also `docs/briefs/CP1.md` (the owner's words, and what stands stays), `docs/briefs/charts-list.md`.

**The owner (23 December 2026)**: "Fix all the chart types. Chart types: I need every capability [the best spreadsheet program] offers"; and "what I don't want to remove is the functionalities that we have: 3D, look and feel".

## What the person sees

Four new forms in the one gallery of charts, each with the house's own small picture, offered where the figures fit and greyed with the reason where they do not; each with the options its kind needs in the one panel.

- **Stock (C36)**: a mark a day from the highest to the lowest figure with the closing one, and the opening one where there is one; a rising day and a falling day told apart without colour alone; picks its columns by their names (High, Low, Close, Open, in three languages) and lets a person choose others.
- **Pie of pie (C39)**: the small slices (under a share one sets, or the smallest n) in a second pie or a bar beside it, joined by two lines, named Others in the first; both together say 100%.
- **Filled map (C37, C28)**: countries filled in five steps of one colour with a key; the world, a continent, or the part that has figures; names found in three languages and by their codes; a name it cannot place is said and counted, never dropped in silence; bubbles stay as today. The borders come from a public-domain set, simplified, as an asset asked for late (say its size and its licence in the pull request); no border is drawn that the set does not have.
- **Surface (C38)**: two fields and a figure as a surface, turned by a drag and by the arrow keys, with its key; one press makes it a heat map of the same figures.

## How

- Each form in a file of its own under `templates/views/lib/widgets/`, registered where the forms are (one line each in the shared lists); drawn by the same rule in the app, on a slide, in the show, in the downloaded page and in print; in a presentation file as a picture. `tools/charts-file.js` (from #1049) compares the app with the file: your forms join it.
- Figures below zero, one member, no figure, 400 members, 24 months, names of 60 letters, a tile of a quarter, 390 px: each has an answer that is right or says why not.
- The colours, 3D where the form has it, motion, themes and labels are the chart engine's own.
- The panel's new form comes with CP1a (`session_01AxkzwZPg2x4f3kxfHRZk1U`, the charts' worker): write your options as rows of `optsOf`, so they stand in either; ask that worker before a line in `widgets/forms.js`, `widgets/plot.js`, `widgets/options.js`.

## In pull requests

CP2a: stock and pie of pie. CP2b: the filled map. CP2c: the surface.

## How it is finished

- **Your first message, before any code**: each point said back in your own words, what is unclear, the files you will write in and the lines of shared ones. What is not clear is asked, never assumed; the rest goes on.
- **Small pull requests**, each whole by itself; a draft from the first push. Each point has its press in `tests/points.json` (`press`, `left`), by the one hand of `tools/habits.js`, red before the build and green after; its state stays `work`. A walk block of your own; the pure rules in a check of their own.
- **HTML first**: the app, then the page downloaded, then print, then an office file. English, French, Spanish; light, dark, 390 px with a finger; the keys. The panel's one form, one tile size, even gaps, no word cut. Madav's own look and words, never another program's (`done.md`, point 8).
- **Volume**: held by counts, never by milliseconds; 250,000 rows. Start size: `beforeAppKB` stays under 6,430 (about 5,960 now): what is new is asked for late.
- **Other workers are in the repository at the same time.** New rules and new drawings go into files of their own; in a shared file only the lines that call them. Merge `main` before your first commit, before you say ready, and whenever the coordinator says something of yours moved. A conflict in `site/` is resolved by a fresh build, never by hand.
- Run the checks of the parts you touch, then the whole unit suite once with the budgets before "ready". Someone who did not build it then presses every point by hand; what they find comes back with a number (F..). It merges after that.
- Rules and Help in the same step (`.claude/rules/<area>.md` one line each, `docs/reference/<area>.md` in full, `templates/help/manual.json`, `tests/help_steps.json`, the register). No product name of another company in any file. No GitHub workflow is started. Never merge, never update the link, never write to the owner.
