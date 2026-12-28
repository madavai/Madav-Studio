# HD1: hand it on: every tab, print, PDF, pictures (step 7 of the ten, section 17's half)

First `docs/briefs/S17-WORKER.md`, then `docs/briefs/dive/done.md`: it binds this step word by word; its point 9, HTML first, decides the order here: the show, the downloaded page, print and PDF carry the step; the files for office programs stay small and right. Decisions 6000 to 6019. Points B81, B77, B76, B80, B78 (dashboards), P90, P91, P92 (presentations) of
`tests/points.json`; how each was met: `docs/briefs/dive/dashboards.md`, `presentations.md`.

1. **A tab is a page (B81), first**: Present on a dashboard shows it page after page: each tab, and a tab taller than the screen in as many pages as it needs, cut between rows of tiles, never through one. The arrows, the bar's count, the list and the presenter view count these pages; filters work on each and hold from one to the next; a tile's tools (Ideas, Σ, the filter, three dots)
   come only while the pointer is over it, by the keys or on a tap, as the show's own bar does. One rule cuts a tab into pages, for the show, the slides and the PDF.
2. **Slides from the dashboard (B77)**: a presentation in Madav Studio: a cover with the dashboard's name, a slide a page of the rule above, its charts live; then to a file as any presentation.
3. **PDF (B76, P90)**: looks like the screen: tiles side by side as they stand, whole; the presentation's own cover and closing in it, a slide a page at its own shape, no edge, no button, nothing of the app; words that can be searched. It goes by the browser's own print window (no outside library): one calm line says "Choose Save as PDF there".
4. **Ctrl+P (B80)** on a dashboard, a presentation, a slide gives that same print, never the app's tools.
5. **Handouts and notes pages (P91)**: in the presentation's Download window under PDF: 1, 2, 4 or 6 a sheet, with notes or lines. **Pictures (P92)**: a slide, or all in one zip, PNG at twice the size.
6. **The dashboard as a spreadsheet file (B78)**: the rows as filtered and, a sheet a tile, its figures as they show; no charts.

**One engine**: `present/export.js` and the renderer draw; `PORTAL.barplan` and the one Download window (`present/deck.js`) offer; `kpihost`'s own report is brought to it, not kept beside. A tile as a picture is one function: PC1 puts it on the clipboard. SF2's rule holds: columns no tile reads and notes not asked for are in no file; a hidden slide neither (PS1).
**Meets**: PS1 and FX30 in `present/`, the data build's FL1 (filters) and GF1 (tables' totals) in `kpihost.js` and `widgets/`: ask me for a line there by name first. It may go in as two pull requests, the first after point 4.
**Places**: light, dark, 1440, 1024, 390; three languages; A4 and Letter; a dashboard of 38 tiles in four tabs, one of a single tile, a presentation of 60 slides.
