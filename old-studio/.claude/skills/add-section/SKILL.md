---
name: add-section
description: Add a new section, sub-page or data source to the portal (for example Operational KPIs, project status, or a connector to a tool). Use when the user provides a new kind of data or asks for a page that does not exist yet.
---

# Add a section or a data source

Read `docs/presentation-guidelines.md`, `docs/architecture.md` and `docs/data-contract.md` first. The page you add must
follow the presentation guidelines (one common template; checklist at the end of that file). The order below matters: contract, adapter, page.

1. **Contract.** Look at a real sample of the source. Decide the data file (`data/<section>.json`):
   which columns are kept (down to the line: do not aggregate detail away), how values are normalized, and the `source` block. Write it into `docs/data-contract.md`
   (move the entry from Planned to Exists today). Never invent figures to fill a gap.
2. **Adapter.** Add `engine/ingest/<section>.py` with a `run(source)` that reads the source, checks the
   columns it needs (fail with a message naming the missing column), normalizes, and writes the data file.
   Register it in `engine/__main__.py`. For a connector, the adapter fetches instead of reading a file;
   the connection goes in `.mcp.json` with secrets as `${ENV_VAR}`. Everything after the fetch is the same.
3. **View.** The portal is one page; a section is a view inside it, never a separate HTML file and never a
   link that opens a new tab. Follow "One page, many views" in `docs/reference/pages.md`:
   add `templates/views/<name>.js` (copy the shape of `chargeback.js`), reuse `styles/portal.css` or add a
   stylesheet, list the parts and a `<script type="application/json" id="<name>-data" data-part>` block in
   `templates/shell.html`, add the route and trail to `ROUTES` and the view to `VIEWS` in `templates/shell/head.js`,
   and add `engine/build/<name>.py` with `BLOCK`, `NEEDS` and `data()`, listed in `SECTIONS` in `engine/build/portal.py`.
   **A page of KPIs is a description, not page code.** Its view is one call to the central engine,
   `PORTAL.kpiHost.page({ root, ctx, view, key, title, data, DIMS, month, measures, standard })` (`templates/views/lib/kpihost.js`; see
   "The KPI capabilities are one central engine" in `docs/reference/kpi.md`): filters, clicks that filter the page, saved filters, every chart form
   and everything a reader arranges come with it. Do not write filters, charts or arranging features in the view; what is missing goes
   into the engine.
4. **Front page.** In `data/sections.json`, give the page a tile in its section (`page`: its route; `trail` if the bar should
   name it otherwise), or a new section. A figure the front tile should show is one more `F(key, ...)` in `FIGS` in
   `templates/views/home.js`, named by its key in the section's `kpis`. `home.js` never types a section's or page's name.
5. **Check.** Go through the checklist in `docs/presentation-guidelines.md`. `python3 -m engine build`, then look at the new view and the front page in light and dark,
   at desktop and phone width, and click through with Back and Forward. Charts follow the same rules as the existing ones: thin bars, rounded data
   ends, values in text colour, a tooltip on every mark, a legend when there are two series.
6. Add tests for the new data file to `tests/test_portal.py` (copy `ChargebackContract`), run the suite.
7. Update the table in `README.md`.

Everything a refresh needs must end up in the adapter and builder. If a step still needs someone to decide
something each time (which rows to keep, how to name a group), write that decision as a rule in the script.
