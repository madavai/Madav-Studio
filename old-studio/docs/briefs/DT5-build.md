# DT5, the build record: a theme's sections from the core engine's table (observation 430)

Step 5 of 5 of `docs/briefs/DT.md`. Branch `claude/s17-DT5`, 22 December 2026, decisions 5350 to 5359
(`docs/adr/5350-a-themes-sections-come-from-the-core-table.md`).

## What a person sees
- **A theme's editing screen** looks as it did: Basics, Slides, Hero, Dashboards, Data, Downloaded file in its rail. Under them a line now
  stands: "A new capability adds its own section here by itself." (on hover: "…, the same way it appears in Admin Control."). On a phone
  and a narrow window, where the sections are a row under the top line, the line is not shown.
- **A capability added to the app later that declares a theme section** shows as one more section of the rail, where the table puts it,
  with "Follow Basics" / "Set its own" first and its own rows under it (a choice, a colour). Nothing in the app declares one today: the
  check proves it with a made-up row, "Made-up notes", that is never shipped.
- **Settings > Design themes** says: "A theme dresses your slides, the band of your front page and the dashboards that wear it, their
  tables and their downloaded file too. The star marks the default theme: the slides wear it and the front page shows its band; a
  dashboard keeps the app's look until a theme is chosen for it."
- **On a phone**, after a change on any editing screen, Done stays inside the window (it ran to 401 of 390): the screen's name gives way
  for the moment the saved mark shows.
- **The Help** has the chapter Design themes and templates, with two entries: "Design a theme in one place" and "Dress a dashboard in a
  design theme", in English, French and Spanish.
- **Admin Control** is unchanged: no row and no switch was added.

## How it is kept
- The table (`templates/register.json`, `core`) gained a list `sects` beside `groups` and `rows`: the theme's own six, each
  `{ id, at, icon, words, keep?, mid }`. A row of `rows` may carry `sect`: `{ at, icon?, words?, mid?, rows: [{ k, ctl: "seg", words, opts:
  [{ v, words }] } | { k, ctl: "colour", words }] }`. The form in full: the head of `templates/core.js`, "a design theme's sections".
- A row's section keeps its values, while it sets its own, under the theme's one key `sects`: `{ "<row id>": { "<key>": 0 to 99 |
  "#RRGGBB" } }` (`docs/canvas-contract.md`). Following keeps nothing. A section the table does not know is kept as it is.
- `snap` and `restore` name a theme's values by `PORTAL.core.sectKeys()`: today `basics`, `dash`, `data`, `file`, `sects`.

## The two shared files, line by line
- `templates/register.json`: eight lines added after the list `groups` (the line `"sects": [`, six lines, one a section, and `],`). No
  line that stood there was changed.
- `templates/core.js`: the head's comment (the table's shape, `sect?` on a row, one line of the list of functions); `cleanRow` one line
  (`var sc = cleanSect(r.sect, r.id, out); …`); `cleanAll` three lines (its `var`, the list `sects`, a row that takes a section's id, the
  value returned); a new part before `P.core = …` (`MIDS`, `words3`, `cleanSect`, `sects`, `sect`, `sectKeys`, `sectsKeep`, `sectNow`);
  the last line of `P.core = { … }` (the five new names). No rule that stood there was changed: `rows`, `row`, `state`, `built`, `allowed`,
  `rail`, `guard`, the switches and Admin Control's filters are as they were.

## Where the code is
- `templates/core.js`, `templates/register.json`: above.
- `templates/editor/sections.js`: `sectList`, `sectOf`, `sectMade`, `sectMid`, `sectKind`, `sectW`, `sectName`, `sectBuild` (the line
  `#ed-rnote`, the row's `many`), `onOv`, `sectGet`, `sectKeep`, `sectVal`, `sectNow`, `sectClean`, `sectOwn`, `sectApart`, `sectJoin`,
  `sectPut`, `sectSections`, `sectCtx`, `ovPieces`, `ovDash`, `ovData`. `head.js`: `valKeys`, `snap`, `restore`, the section a theme opens
  on. `panel.js`: the panel's kind, a section's panel, its head's name.
- `templates/shell/themes.js`: `coSend` and `coTake` carry `sects`; Settings' sentence. `functions/api/store.js`: `sects` (the strict copy).
- `templates/rowfit.js`: `topLeast`. `templates/shell.css`: `.ed[data-ov]` in the place of the sections' names, `.ed-rnote`, `.seg.many`.
- Words: `templates/shell/languages.js` (French and Spanish). The manual: `templates/help/manual.json` (`theme-one-place`,
  `dashboard-theme`), `tests/help_steps.json` (`DT1T` to `DT5T`), `docs/guide/how-to.md`.

## Checks
- The walk block "DT5: a design theme's sections come from the core engine's table" (`tools/check-served.js`, in `tools/walk-app.json`
  too), at 1440 by 900, 1024 by 1366 (touch) and 390 by 844, light and dark, on the test page and on the app's page.
- `tools/check-core.mjs` ("a design theme's sections": twelve checks), `tools/check-store.mjs` (the strict copy), `tools/check-help.mjs`
  (the chapter Design themes and templates is shown).

## Left by DT1 to DT4, finished here
- Settings' "dashboards keep the app's look": rewritten. The phone's row: six on one line as before, more than six onto a second line.
  Done at 401 of 390: mended. The manual's entries: written; `DT1T` to `DT4T` are true.

## Known, left as it is
- No capability of the app declares a theme section yet, and no reader hands a later capability's drawing its section of the theme a
  dashboard or a slide wears: the first capability that declares one adds that reader with its own drawing (`PORTAL.core.sectNow(id,
  values.sects && values.sects[id], brand)` says what the section shows).
- A row's panel holds a choice and a colour. A font, a figure or a picture as a row would be a new kind in `cleanSect` and
  `sectSections`.
- The rail is made as the editing screen opens: a switch of Admin Control turned while a theme's screen is open shows in the rail when
  the screen is next opened.
- The line under the rail is not shown at 900 pixels or less, where the sections are a row.
- On a phone a short name on the top line is cut for the moment the saved mark shows (at 390: to about 29 pixels).
- The manual's two demonstrations show Settings' button and a dashboard's pencil and Done, then wait: the Help's scenes draw no theme's
  editing screen.
- The block "The editing screen's frame" fails on main and here alike (DT4's record).
