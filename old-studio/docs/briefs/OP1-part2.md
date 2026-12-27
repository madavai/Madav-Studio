# OP1, second part: for whoever goes on (24 December 2026)

Stopped at a clean point on the coordinator's word ("do not begin the live charts now"). The step: `OP1.md`; the first part: #1071, `OP1-build.md`; what a file can hold: `OP1-table.md`. Decisions 5980 to 5989
are free for this part and the third. It closes P5, P8 and P10.

## Built since: the charts (P8)

Decisions 5980 to 5984 (`docs/adr/5980-a-files-charts-are-live-charts.md`); how: `docs/reference/deckfile.md`, "A file's charts as live charts". Left of this part: a file's entrances (P10) and its diagrams (P5).

## Done

- **The reading of a chart**: `WP.chart` and `WP.newer` in `templates/deckread.js`. A chart on a slide (`item.as.k === "chart"`) carries `as.fig`: `{ kind, mode?, rows, title, sers: [{ name, as, axis?, c }], tints?, leg,
  lab?, grid?, near? }`; the comment above it says each. It is `null` where the file keeps no figures. Shares come in per cent, days as `2026-01-31`, a blank stays blank, two members of one name become "A" and "A (2)".
- **`Charts.pptx`**, sixteen slides, a kind each (`charts()` in `tests/opendecks.py`); three checks in `tools/check-opendeck.mjs` hold the kind, the figures, the colours, the side and the key against answers worked out from what was written.
- **Every chart is still named as left out** (`this.lose("chart")`), since none is drawn. The line goes only in the change that draws them, and stays for a chart with no figures in the file.

## Agreed with the coordinator

- **The figures are a data source of that presentation, kept with it, never in the list Data sources by themselves.** The source's entry is marked with the presentation's id; one small function in
  `sources.js` and one in `shell/documents.js` say it, and every list asks them; never a test of the mark in each place. VS1 (`session_01Axkzwb6Sz7Upd67h5AVYLU`) is told the function's name.
- **The order "As in the data"**: `sort: "data"` beside "value" and "name" (not a new key): `clean` and `order` in `widgets/lines.js`, the row Order in `widgets/options.js`, words in three languages. Two conditions, both in the check:
  it holds in the downloaded page too (#1083, one drawing for the page and the app, is merged), and a newer file with a new member puts it at its own place among the rows. Checked with a small file and one of 250,000 rows, and with an
  empty and a repeated member.
- **Bars side by side** come as columns side by side, and that is said, until the charts have them (C13).
- **Entrances** come as PS1's row Appears, after #1055 is merged. The data build's files are asked of its coordinator before a line of them.

## How it was meant to be built (a plan, nothing of it tried)

1. One source a presentation, a tab a chart, through `tbMake(file, items, title)` (`shell/documents.js`). Each tab's record is read by `PORTAL.ingest` from the chart's rows with its columns' kinds given, and keeps them as `typed`, so that "Edit
   the figures" works on it.
2. Places that list or count sources and must ask the one function: `pgRoom`, `pgSweep`, the far list (`farList`), the list Data sources, the offers to link (`S.linkable`), `PORTAL.farPages` (`widgets/model.js`). Look for others by name first.
3. The source goes when the presentation is deleted for good, and only when no other slide reads it.
4. The tile a chart becomes: several series of one kind, a long table (category, series, value) with `split` and `mode` as read; kinds in one chart, `form: "mix"` on a wide table; a pie or ring, `tints` as the members'
   colours; points and bubbles, `m`, `m2`, `mz`. The order is `sort: "data"`; bars are drawn from the foot up in a file, so their rows are turned round.
5. `near` ("stock", "surface", "pies", "lines", "areas", "rings"): the app draws another kind there; it is said by slide, in words still to be written in three languages.
6. Diagrams: a file may hold a drawing of one beside it; its shapes are read as a group. Where it holds none the diagram stays named.

## Then the third part (P6, Make it beautiful)

Nothing is built. Agreed: the file as it was can be opened beside the new one, so its bytes are kept with the presentation; they go when it is deleted for good, and never into a downloaded page or a backup without being said.
