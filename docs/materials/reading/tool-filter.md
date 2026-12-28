# Filter: what the reading found

The part `packages/tool-filter`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/filterways.js` (129 lines): What stands over and under the ticks of a filter's list: ready times, a calendar, conditions as tiles, ends of a figure.
  - Holds pieces of other parts: Words and the look: its words in French and Spanish (lines 117-127).
  - Uses of a higher tier: The shell.
  - Written twice: A day's number made a date (line 66) beside filters.js.
  - Worth knowing: Marked as left out of the lean build between two marks: they must go along. It lends rows of the panel into a page through a slot, which depends on who holds the page's styles.
- `templates/views/lib/widgets/sviews.js` (113 lines): The rules of saved views: their names, how many are kept, what a filter in a view is, and what a slide's or a dashboard's view holds.
  - Holds pieces of other parts: Values and their cleaners: names of views and a filter cleaned (lines 27-46); Values and their cleaners: a tile as it shows and where tiles stood, cleaned (lines 85-110).
  - Written twice: templates/sheetviews.js keeps the views of a data source's sheet beside this.
  - Worth knowing: It makes new names for views by chance numbers, the one thing in it that is not repeatable.
  - Why this place: Pure rules used by dashboards, slides and a data source's page alike, so no one process may own them; the nearest tool is the filter.
- `templates/chipf.js` (86 lines): A filter chip, slider or list on a slide that filters every live chart of one page at once.
  - Written twice: views/lib/widgets/dctl.js is the same for a dashboard.
  - Worth knowing: No drawing, but not pure: it wakes the chart engine of the page it filters. It covers controllers other than chips too, which its name does not say.
- `templates/views/lib/widgets/svpanel.js` (51 lines): The small panel Saved views under its button: the list, show, rename, star, remove, and Save what shows with its question.
  - Uses of a higher tier: The shell.
  - Worth knowing: It looks for the app's bar by its class name to find where to stand on a phone.
  - Why this place: The place hands it everything; a dashboard, a slide and a data source's sheet open the same panel.
- `templates/editor/pagefilt.js` (36 lines): Puts the dashboard’s filter bar above the slide being edited and keeps what is chosen with the slide.
  - Worth knowing: Borrows the one filter bar; draws none of its own.

## Its pieces in other files

- Filter row: in `templates/views/lib/kpihost.js`, lines 672-1107.
- Filters, chips: in `templates/viewer.js`, lines 204-431.
- Levels of sorting, a column's filter list and chips: in `templates/gridsheet.js`, lines 338-483.
- Filter menu: in `templates/canvas/tabletools.js`, lines 319-411.
- Filter state: in `templates/views/lib/kpihost.js`, lines 1319-1409.
- A page's saved filters, kept in the browser: in `templates/shell/bar.js`, lines 307-352.
- Saved views: in `templates/views/lib/slide.js`, lines 302-339.
- A table's filters handed to the page's filters: in `templates/views/lib/widgets/tables.js`, lines 75-83.
