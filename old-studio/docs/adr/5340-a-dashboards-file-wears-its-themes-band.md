# 5340. A dashboard's downloaded file wears its theme's band

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 430, choice 2 ("Which hero shows"): "The theme each one wears": the home shows the default theme's band; a dashboard's
downloaded HTML shows the band of the theme that dashboard wears. Choice 5: "No band on dashboards": the page of a dashboard shows none.
The approved mock, screen 2: "Downloaded file (the hero pinned on top, notices at the foot, the dashboard's name)", every section with
"Follow Basics" / "Set its own"; screen 3: the file "carries that theme's hero, pinned while the data scrolls, with no pencil". Step DT4 of
`docs/briefs/DT.md`.

## The decision

- 5340: a dashboard's downloaded HTML shows the band of the theme it wears (`PORTAL.shell.hero.worn(th)`), pinned as before, drawn by the
  file's own lines. One that wears none (the house look), the default theme, or a theme removed since shows the default theme's band,
  read from the front page's block exactly as before. The file is written once that band is read from the browser, so its writer
  answers with a promise. The key of the theme is for the page alone and is never written into the file.
- 5341: the PDF report of one dashboard wears what its HTML file wears: two files of the same dashboard never show two bands.
- 5342: the file "Every block in one file" (Ops KPIs) keeps one band over all its blocks, the default theme's.
- 5343: a band never arranged writes the dashboard's name in the Title font of the theme it follows, as the front page's row does since
  step DT2 (the file had kept the house's font).
- 5344: Downloaded file is the sixth section of a theme. It sets only what a file does today: the band (Shown or None), where the
  dashboard's name stands (In the band, or Below it, where the file's own title stands) and the foot (Shown or None). A row that
  cannot act is not shown: the name while there is no band, the foot while Admin Control switches it off for dashboards, the band and the
  name while Settings switches the front page's band off (said on the card).
  That switch takes the band off altogether, as it did: with it off no file shows a band, whatever theme the dashboard wears.
- 5345: following Basics keeps nothing and shows all three, as every file did; "Set its own" keeps `file` (`{ band, name, foot }`, each 1
  or 0) beside the theme's values, cleaned by `PORTAL.filelook.fileKeep` with its strict copy `file` in `functions/api/store.js`, sent
  with the default theme as `dash` and `data` are. A change made while it follows makes it set its own, said on the top line. The default
  theme's section acts on the files of the dashboards that wear none.
- 5346: the section's sample is written by the file's own writer (`PORTAL.shell.fileLook`: the bar, the band and the foot of a file) in
  the file's stylesheet, in a root of its own, round a dashboard's tiles in the theme; the data scrolls under the band there too. Basics'
  overview does not repeat it.
- 5347: the rail of sections is 84 pixels wide (76 before), so "Downloaded file" stands whole in two lines. On a phone the row of six
  stays one row: the one in hand says its name, "Downloaded file" without its icon.

## What follows

- `templates/shell/views.js` (`fileWear`, `bandHtml`, `footHtml`, `viewSpec`, `viewHtml`, `blocksHtml`, `plainWrite`, `fileLook`),
  `templates/shell/themes.js` (`bandOf` answers `file`; `coSend`, `coTake`), `templates/filelook.js` (`fileKeep`),
  `templates/views/lib/widgets/options.js` (`board.wear` says `th`), `templates/shell/settings.js` (the Download window waits for the
  file), `templates/editor/sections.js`, `head.js`, `panel.js`, `templates/shell.css`, `functions/api/store.js`.
- Checks: the walkthrough block "DT4: a dashboard's downloaded file wears its theme's band" (in `tools/walk-app.json` too);
  `tools/check-filelook.mjs`, `tools/check-store.mjs`; the blocks DT1, DT2 and DT3 brought to six sections.
- Numbers 5348 and 5349 are not used.
- Step DT5 lists a theme's sections from the core engine's table.
