# Links between documents: what the reading found

The part `packages/ground-links`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/chapters.js` (84 lines): See the detail: from a chart far from its page, opens that page at exactly the view the chart shows; a Back button returns.
  - Holds pieces of other parts: The shell: going there, laying the view, the Back button (lines 41-82).
  - Uses of a higher tier: The shell, Presenting, Dashboard.
  - Written twice: Its filter cleaner (line 23) is a stand-in for the one in views/lib/widgets/sviews.js.
  - Worth knowing: It reaches into the store of open pages' filters and the show's own way of going to a page.
  - Why this place: A link between documents. The first half works out the view; the second half goes there and shows Back, which no ground may do.
- `templates/viewlink.js` (54 lines): Makes a link that opens a dashboard with the same filters, tab, saved view and controllers, and reads such a link when the page opens.
  - Holds pieces of other parts: The shell: the address caught before the shell reads it, and what is said (lines 39-53).
  - Uses of a higher tier: Filter, Chart: what every chart shares, Parts of the screen, The shell.
  - Worth knowing: The code of the link is packed by templates/anywhere.js (labelled chart). It must run before the shell reads the address: the order of loading matters.
  - Why this place: The making and reading of the link are ground; catching it in the browser's address belongs to the shell.

## Its pieces in other files

- Who reads what, joins, sheets read by address: in `templates/sources.js`, lines 287-383, 749-830, 1136-1351.
- Formulas across sources: in `templates/shell/documents.js`, lines 1409-1557.
- A term that names another source or tab: in `templates/formula.js`, lines 103-232.
- A description cleaned, written into an address and read back: in `templates/anywhere.js`, lines 28-79.
- Saved view: in `templates/shell/archive.js`, lines 313-344.
