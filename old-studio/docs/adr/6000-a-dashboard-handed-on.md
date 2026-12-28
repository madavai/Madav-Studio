# 6000. A dashboard is handed on page after page: shown, printed, as slides, with its figures

## Date

24 December 2026

## Status

Proposed

## The owner's words

`docs/briefs/dive/done.md`, 9: "always keep in mind that Madav Studio is an HTML-driven ecosystem, so priority is given to HTML first." And: "it should work like what we want it to work, not just that the UI
looks like the feature". The points B76 to B78, B80, B81 and P90 to P92 of `tests/points.json`; the brief `docs/briefs/HD1.md` (step HD1 of the ten; an older step of the same letters, observation 355, stands beside it).

## The decision

- 6000: one rule cuts a tab into pages, `PORTAL.dashfit.tour` (its pure part `pages`): a row is what no line across the page can part, as many rows to a page as it holds, a heading goes with what it heads. The show, a downloaded file's Present, the slides made from a dashboard, its
  presentation file and its print ask it; so page 3 is the same page in each. This replaces DP1's "a longer one moves inside the box" for a dashboard with tiles.
- 6001: a page taller than its box by up to a third is still scaled whole (DP1's third), so few pages are nearly empty. An empty tab is no page. On a phone a page is a tab, as it reads there.
- 6002: the dashboard's tabs and its filters stay in the show. A tile stands calm: its head icons come over its corner with the pointer on that tile, by the keys and on a tap, and go with the show's own bar (the coordinator's answer: a presenter changes a chart's form, filter or figures live, and nothing built is taken away). They take no room, so a page is the same with and without them. Never in a file's pages, a print or a picture.
- 6003: a PDF is the browser's own print of pages drawn at the slide's shape, each in a root of its own with the styles it uses alone. No library. A page is a box the browser never breaks (`contain:strict`), so the paper chosen does not matter: A4 and Letter hold the same pages.
- 6004: a dashboard's PDF keeps its first sheet (its name or its theme's band, the date, what was filtered), which now names the tabs as links to their pages and holds the code to the live version; no code stands on a sheet with tiles (it replaces FX26's foot under every sheet). A
  presentation's PDF is its own cover, its slides and its closing, with nothing of the app: no list of pages before it, no code.
- 6005: Ctrl+P (Command+P) gives that print on a dashboard, a presentation, its cover or closing and a slide, read, edited or presented; a print in the show leaves the show where it was. A print asked for by the browser's own menu cannot be made first: the stylesheet keeps the app's tools
  off that paper. A data source keeps the print of its own.
- 6006: handouts and notes pages stand under PDF in the one Download window: 1, 2, 4 or 6 slides an upright sheet, with nothing, the notes or lines beside them. Notes go on paper only when chosen there: the switch "Speaker's notes" is of files that are sent. A note longer than its
  place goes on, whole, on a sheet of its own.
- 6007: a slide as a picture is PNG at twice the size; several stand in one zip, each named by its number and its name. One function draws a node as a picture (`raster`), and a tile as a picture is one function (`PORTAL.shell.tilePicture`), asked by the tile's own menu too.
- 6008: "Slides" in a dashboard's Download window makes a presentation in the app: named after the dashboard, a cover with its name, a slide a page, each tile the slide's own thing where it stood, its charts alive, in the theme the dashboard wears, its filters kept with each slide. Where the
  browser has no room for them it says so and makes nothing; a tile that cannot stand on a slide is counted.
- 6009: a dashboard's presentation file is a slide a page too, no longer one slide holding everything.
- 6010: a dashboard's spreadsheet file holds the rows as filtered on its first sheet and a sheet a tile with the figures it shows, tab after tab; names no sheet may carry are made fit, none twice. No charts: the way out stays simple.

- 6011: slides made from a dashboard are cut by the same rule at the slide's own height (`tall` 1, never a third taller), so a slide may hold fewer rows than a page of the show; every tile of a slide stands at one size, its head's empty room given up first (`PORTAL.slideKit.fit`, any slide whose tiles do not fit),
  a chart's title 9 points. It narrows 6000's "page 3 is the same page in each" to the show, the file, the print and the presentation file.

## What follows

Nothing kept is changed; no new thing is kept. 6012 to 6019 are free.
