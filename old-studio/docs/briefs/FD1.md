# FD1: the map, the budget and the what-if on a dashboard made from a file

Observation 114 (read it in `docs/observations.md`). Coordinator: `session_01R7sWULVPJ11Cta4toawnNt` (report there). Built beside
section 16: branch `claude/fd1-file-dashboard` from the newest `main`; pull request into `main`; never push to
`claude/charming-clarke-hi2dzl` or section 16's branches. Section 16's workers touch the dashboard too: fetch `main` before you start
and again before the pull request, and rebase.

## What the owner will see
On a dashboard made from a file (New dashboard, Bring your figures):
1. **The map**: when the file has a column of countries (a header such as Country, or values that are country names or codes), a
   tile's forms offer the map and it draws the figures by country, as on the built-in pages. "A country column should be enough."
2. **Set against the budget**: after a budget file is uploaded (the owner's choice: only an uploaded budget file, as on the built-in
   pages; never a column of the same file), "Set against: The budget" is offered on the file's dashboard, matched by month and by the
   dashboard's groupings that the budget file also has; the mark and the gap as on the built-in pages. Without a budget file, the
   same reason the built-in pages give.
3. **The what-if with two sliders**: offered on a file's dashboard with any two of its measures, which the user picks (the owner's
   choice: "Any two, you pick"); the total follows their product, as the cost-per-hour-and-hours what-if does today. The built-in
   pages' what-if stays exactly as it is.

## Where the code is
`templates/views/lib/widgets/` (`fits`, `asForm`, `world`, `land`, `vsWhy`, `budget`, `VSF`, `leversOf`), `templates/views/lib/explore.js`
(`env.budget`, `budget: true`), `templates/views/lib/kpihost.js`, `templates/ingest.js` (a file's groupings are `d0`, `d1`...: the
country column must be recognised by a rule, not by a name kept for one company). The capability list on `claude/fictional-data`,
`sample/fictional/capabilities.md` rows 23, 69, 140 to 142, says what blocks each today.

## Rules
Read `CLAUDE.md`, `.claude/rules/kpi.md`, `.claude/rules/ingest.md`, `.claude/rules/everywhere.md` and their reference files first.
Pages by scripts, no model; one central component per thing (a KPI through the engine); no brand or company names; a universal tool
(recognising a country column and a budget file by rules that hold for any company); never remove a capability. Write the step's
rules into the areas' two files. Decisions: next free number in `docs/adr/index.md`.

## Checks (skill `check-step`)
Unit tests, `python3 tools/tokens.py --check`, a fresh build equal to the committed `site/index.html`, the walkthrough blocks of the KPI
engine and of uploads on the main company, and a new walkthrough block that uploads the Norvelo `sales-orders.xlsx` and `finance.xlsx`
(copied from `claude/fictional-data` into `tests/` fixtures, or made by a test script) and finds the map, the budget mark and the
two-slider what-if. Screenshots light, dark and phone width. Then publish the preview (skill `publish`, the preview link) and send
the coordinator: the pull request, the counts, the preview version, anything the owner must decide. Do not merge.
