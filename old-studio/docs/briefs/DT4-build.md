# DT4, the build record: a dashboard's downloaded file (observation 430)

Step 4 of 5 of `docs/briefs/DT.md`. Branch `claude/s17-DT4`, 22 December 2026, decisions 5340 to 5347
(`docs/adr/5340-a-dashboards-file-wears-its-themes-band.md`; 5348 and 5349 are not used).

## What a person sees
- **A dashboard downloaded as HTML shows the band of the theme it wears**, with the dashboard's name in it, pinned on top while the data
  scrolls, with no pencil. A dashboard that wears none (House) shows the default theme's band, as before. The PDF report of a dashboard
  shows the same band on its first sheet. A dashboard's page still shows no band.
- **A theme's editing screen** has a sixth section in its rail, **Downloaded file**, after Data. In the middle: the file, small, with its
  bar, the theme's band, a dashboard's tiles that scroll under it, and the foot. In the right panel the card Basics ("Follow Basics" /
  "Set its own"), then **The band** (Shown / None), **Dashboard's name** (In the band / Below it), **Foot** (Shown / None).
- Following Basics, a file shows all three. A row changed while the section follows makes it set its own, and the top line says so.
- With the front page's band switched off in Settings no file shows a band, as before; the section says so and shows no row of the band.
- A file downloaded before keeps what it shows.

## How it is kept
- Following keeps nothing. "Set its own" keeps `file` (`{ band, name, foot }`, each 1 or 0) beside the theme's values, as `dash` and `data`
  are (`docs/canvas-contract.md`, "Downloaded file"); sent with the default theme, copied by Duplicate, carried by a backup.
- The default theme's section acts on the files of the dashboards that wear none.

## Where the code is
- `templates/shell/views.js`: `fileWear` (whose band and which section), `bandHtml` and `footHtml` (their last argument), `viewSpec`,
  `viewHtml` and `blocksHtml` (now a promise of the text), `plainWrite` (the PDF report), `PORTAL.shell.fileLook` (the sample's parts).
- `templates/shell/themes.js`: `bandOf` answers `file`; `PORTAL.shell.hero.off`; `coSend`, `coTake`. `templates/shell/settings.js`: the
  Download window and the menu of Ops KPIs wait for the file. `templates/filelook.js`: `fileKeep`.
- `templates/views/lib/widgets/options.js`: `board.wear` says `th`, taken out before the file is written.
- `templates/editor/sections.js`: `sectList`, `fileNow`, `sectVal`, `sectNow`, the section's rows, `ovFile`; `head.js` (`snap`,
  `restore`, the section opened), `panel.js`. `templates/shell.css`: the sample, the rail 84 wide, a phone's row of six.
- `functions/api/store.js`: `file` (the strict copy). Words: `templates/shell/languages.js` (French and Spanish).

## Checks
- The walk block "DT4: a dashboard's downloaded file wears its theme's band" (`tools/check-served.js`, in `tools/walk-app.json` too), at 1440
  by 900, 1024 by 1366 (touch) and 390 by 844, light and dark, on the test page and on the app's page.
- `tools/check-filelook.mjs` (`fileKeep`, a waiting theme's band in a file), `tools/check-store.mjs` (the strict copy).
- Brought to the step: the blocks DT1, DT2 and DT3 (six sections); "A dashboard downloaded as HTML" (its Chargeback wears a theme, so the
  band it reads is set for that theme too); `tests/test_filefoot.py` (the writers' new argument).

## What DT5 needs
- The six sections are still the list in `sectList()`; `sectVal(k, v)`, `sectNow(k)` and `sectOwn(k)` are the three places that know a
  section's values by its key, with `snap` and `restore` in `head.js`, `coSend` and `coTake`, and `functions/api/store.js`. **A value that
  `snap` does not name is taken for no change**: it is not kept and gives no step of Undo (found and mended while this step was built).
- The foot's row already asks the core engine's table (`ffoot`, on dashboards).

## Known, left as it is
- "Every block in one file" (Ops KPIs) has one band over all its blocks, the default theme's (decision 5342).
- An arranged band is scaled as a whole on a phone, in a file as before, so its words are small there.
- A band's colours that name a theme colour are said in the app's colours, as on the home (DT2).
- On a phone the editing screen's top line runs past the window (Done's right edge at 401 of 390) once a change has been made: so on
  main before this step, in every section of a theme.
- The block "The editing screen's frame" fails on main and here alike: at its window the Hand folds into More.
- Settings > Design themes still says "dashboards keep the app's look", which step DT3 made untrue.
- The manual has no entry on design themes yet (`tests/help_steps.json`, `DT4T`: with step DT5).
