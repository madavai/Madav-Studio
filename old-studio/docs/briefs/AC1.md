# AC1: one window to add a chart: an existing one, or a new one (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-ac1`, one worker, the standard model at high effort. Decisions 9776 to 9783. Read `AGENTS.md` (Worker), **`docs/observations.md`, "Observation 493" whole: the owner's words, his choices and the mock are the brief; where a sentence here and one there differ, his win**; the mock `docs/briefs/mocks/add-chart.dc.html`; `.claude/rules/everywhere.md`, `kpi.md`, `editor.md`, `ui.md`; `docs/briefs/DA.md` ("How a worker works with the coordinator"); `docs/briefs/CP1.md` and `PT1.md` (what comes to the same cards next).

## What the owner released

"This is good. This screen should be a single source engine for selecting or adding a tile, be it in a presentation or dashboard." He calls it very important, and: "**Do not change anything in this screen from how it is today, except by giving an option to choose a data source.** The right panel, the functionalities, the options, everything still remains."

- **Chart on the bar opens one window**, one code on slides and on dashboards, two large ways at its top. Nothing opens a second window.
- **Add an existing chart**: a row of every dashboard; under it the chosen one's tiles as they look today, one or several picked, then placed. Live or a copy as today's window asks it. Charts, figures and tables of figures alone; text, shapes, pictures, blocks and steps keep their own buttons.
- **Create a chart**: today's window "A new chart" with its look, its gallery of forms, its chart, its right panel and every option untouched. The Title stands first; under it "Data source", a list with **nothing chosen** ("Choose a data source"), with a field to find where there are more than eight and the dashboard's own source first, marked; the forms, the chart and the panel show once one is chosen. A source of several tabs names each tab (MS1a, #985: "Sales 2026 · Orders").
- **Out of the window**: the row "One of its columns", the card "A new chart" among the tiles, "+ Bring figures" and any way to make a data source there; their code goes where nothing else uses it (say what else does).
- Two things of the same name are told apart (the deep dive: "Orders" twice, the source and the dashboard).

## How

- First message: where today's two windows are made and opened (`dash().insert`, a slide's Chart, `templates/views/lib/widgets/**`, `PORTAL.chooser`), what each of today's ways gives that the new window must keep (a list: every option, every form, "Live from their source", "My own copy", a linked table), and which lines of whose files you need. Then build; do not wait.
- **The row of the two ways is NW1's** (`claude/s17-NW1`, #978, section 17): take its component once it is on main, never a second one; until then build the rest and say when you need it.
- The panel's cards stand in the window by the slot that is there (`.wg-cards`, `PORTAL.optRows`); PT1 (running) and CP1 (after PT1a) change those cards, never this window. You change no card.
- A window drawn over a large source stays quick: the budgets hold that nothing is counted before a source is chosen, and the tiles of an existing dashboard are drawn as they come into view.
- Works on a phone (both ways, one column), by the keys alone, in light, dark, English, French, Spanish; centred, even gaps, every row ending at the edge, no button cut.

## Checks

A list of what both windows do today, held by a check before anything is changed (`tests/`), each found after; `tests/test_core_engine.py` (the guard of one window), `check-optrows`, `check-inserts`, `check-register`, `check-help`, tokens; the walk's blocks EN7 and of adding a chart on a slide and a dashboard brought along, a block "AC1"; all unit tests with the budgets on your own machine.

## Done when

Rules and Help written in the owner's words; no product name of another company in any file; a draft pull request, ready when the checks pass; a report with pictures beside the mock and the counts. Never a workflow on GitHub. Do not merge.
