# 5320. A design theme dresses dashboards and data

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 430: "Propose to me an idea where the design theme for slides, hero section, dashboard, data, or tomorrow, whatever capability
you bring in, I should be able to design at one place ... so that the user designs at one place and everything follows from there." Chosen:
"Slides, hero, dashboards, data" (what a theme holds; every later capability adds its own section by itself; the app's own frame keeps the
Madav house theme). The approved mock: "Dashboards (tiles, charts, figures) · Data (tables, lists, data views: header tint, figure colour,
row lines)", every section with "Follow Basics" / "Set its own"; "a dashboard whose menu says 'Theme: <another company>' changes its hero,
tiles, charts and tables together". The engines' review, row 12: "The dropdown everywhere". Step DT3 of `docs/briefs/DT.md`.

## The decision

- 5320: the rule "A design theme changes the slides only, never the app" is rewritten in the owner's words of choice 1: a design theme
  dresses slides, the hero, dashboards and data, and every later capability adds its own section; the app's frame (the bar, the menus,
  Settings, the buttons) keeps the Madav house theme. Settings' line under Brand colour says "A design theme's colours never change it."
- 5321: Dashboards and Data are sections of the theme's editing screen whose middle is the overview's room, as Basics'. A section's
  sample is a dashboard's own tiles (figures, a chart of columns, a ranked list, a table) in the dashboard's own stylesheet, on a holder
  that takes `PORTAL.dlook.vars`: the one rule of a dashboard's look, never a second, and never a drawing of the screen's own. Basics'
  overview gains a tile with bars and a table.
- 5322: following keeps nothing. "Set its own" keeps the section's values beside the theme's, `dash` and `data`, as `basics` is kept:
  cleaned by `PORTAL.dlook.dash` and `PORTAL.dlook.data`, with strict copies in `functions/api/store.js`, sent with the default theme.
- 5323: following, a dashboard wears Basics (the Brand colour with its shades and the two fonts; while the slides follow too, what the
  slides wear, to the letter, as plan step U8 gave it) and the slides' tiles (corner, line, shadow), as before. Its tables, lists and
  data views take a header tinted with Basics' Brand colour (14 parts in 100 over the tile's own ground), figures in the theme's colour
  and lines between rows.
- 5324: every existing dashboard looks as it did. Once per browser (`portal.dlooks`), on the first load after the step, a theme that a
  kept dashboard wears is marked: its Data "Set its own" with the table as the house has it; and where its slides set their own since
  step DT1, its Dashboards "Set its own" with what the slides wear. A theme no dashboard wears, and every new theme, follows. A backup
  made before the step holds no mark, so it is done again after a restore.
- 5325: a change made in a section while it follows makes it set its own, said on the top line, as the slides do (decision 5303). "Set
  its own" changes nothing by itself; Follow Basics lets the section's values go; each is one step of the theme's Undo.
- 5326: a dashboard's theme is chosen by the one dropdown of themes, `thDrop`, in the row Theme of the editing screen's card Dashboard,
  with its new option `house` ("House", the app's own look, first) and "Manage themes…" last (it leaves the dashboard's screen as Done
  does and opens Settings > Design themes). The cards of themes that stood under the row are gone from that card;
  `themeTiles` stays the maker of a slide's theme cards until the engines' step takes it. No fourth way of choosing a theme.
- 5327: a table's look reaches a dashboard as three values of its holder (`--dt-head`, `--dt-fig`, `--dt-line`). The stylesheet's rules
  for them are no heavier than the rules they follow (`:where(.wg-worn)`) and fall back to what stood before, so a table with a look of
  its own keeps it, and a holder with none of the three is drawn to the letter as before. A downloaded file carries them with the
  holder's other values, with no change to the file's viewer.
- 5328: a Data section that follows takes Basics' colours also while Dashboards sets its own: Basics' small-text shade on the light face,
  its brand on the dark one (`--dt-ink`), as a holder's own colour is read. Setting Dashboards apart changes nothing of a table.
- 5329: the band a dashboard carries is the one of the theme it wears (`PORTAL.shell.hero.worn(th)`; none, or a theme removed since:
  the default theme's). A dashboard's page shows no band, today as before (the owner, 22 December 2026: "No band on dashboards"), so
  nothing of it changes on screen in this step; the downloaded file takes that band in step DT4.
- 5330: a phone's row of five sections shows the name of the one in hand and the icons of the others (each named for a screen reader),
  each within a finger's reach; at more than 560 pixels every section says its name.
- 5331: the built-in look (Standard) and a theme a file carries hold no sections: a dashboard wears what their slides wear, and its
  tables are the house's.
- 5332: a section's sample stands side by side where the room is 700 pixels or wider, one under the other where it is narrower; another
  section's room starts at its top.

## What follows

- 5323 is changed by 5480 (step TH-A): following is Basics alone, never what the slides set by hand nor their tiles.
- `templates/views/lib/widgets/dlook.js` (`wear`, `dash`, `data`, a table's values in `of` and `vars`), `templates/shell/slides.js`
  (`slDash`, `PORTAL.shell.slides.dwear`), `templates/views/lib/widgets/kpi.js` (`wearOf`), `templates/styles/portal.css` (the rules at
  the sheet's end), `templates/editor/sections.js` (`onOv`, the two sections, their samples), `templates/shell/themes.js` (`dlooksFirst`,
  `hero.worn`, the default theme's sending), `templates/shell/templates.js` (`thDrop`'s `house`), `templates/editor/dashpanel.js`
  (`dWearDrop`), `functions/api/store.js` (`dash`, `data`).
- Checks: the walkthrough block "DT3: a design theme's Dashboards and Data" (in `tools/walk-app.json` too); `tools/check-dlook.mjs`,
  `tools/check-store.mjs`; the blocks DT1, DT2, U8 and AF-G brought to five sections and the dropdown.
- Numbers 5333 to 5339 are not used.
- Step DT4 hands the band of `PORTAL.shell.hero.worn(th)` to a dashboard's downloaded file; step DT5 lists a theme's sections from the
  core engine's table.
