# 5350. A design theme's sections come from the core engine's table

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 430, choice 1: "Slides, hero, dashboards, data", and "every later capability adds its own section by itself". The approved
mock, screen 2, under the rail's sections: "A new capability adds its own section here by itself, the same way it appears in Admin
Control". The first cut of `docs/briefs/DT.md`: "DT5 sections from the core table: a row declares its theme section, so a later capability
appears by itself; Admin Control unchanged". Observation 252, on the table: "tomorrow, if a new capability is added dynamically, it
should be available in this Admin Control option, and the switch on/switch off should work."

## The decision

- 5350: the rail of a theme's editing screen is read from the core engine's one table (`PORTAL.core.sects()`; the list `core` of
  `templates/register.json`). The theme's own six sections (Basics, Slides, Hero, Dashboards, Data, Downloaded file) stand in a list of
  the table of their own, `sects`, beside `groups` and `rows`; a row of `rows` may declare one more (`sect`). The six are no rows: a
  section of the theme's own is no capability with a switch, and six rows would put six lines of dashes into Admin Control, which this
  step leaves unchanged.
- 5351: a row's section is values and needs no code in the editing screen: its place in the rail (`at`, 1 to 99; the theme's own stand
  at 10 to 60), its icon and its name and line in three languages (its row's where it names none), which of the theme's samples stands in
  its middle (`mid`: `slides`, `hero`, `dash`, `data`, `file`, or `all`, the overview) and its panel's rows: a choice of two to four
  options or a colour, each named in three languages. Its first card is "Follow Basics" / "Set its own", as every section's. Its own
  drawing reads what it keeps; no reader was built for a capability that does not exist yet.
- 5352: what a row's section keeps while it sets its own stands beside `basics` under ONE key of the theme's values, `sects`:
  `{ "<row id>": { "<key>": 0 to 99 | "#RRGGBB" } }`, cleaned by `PORTAL.core.sectsKeep` with its strict copy `sects` in
  `functions/api/store.js` (the store knows no table, so a section registered later is carried with no change there), sent with the
  default theme. Following keeps nothing: a choice shows its first option, a colour Basics' Brand colour. A change made while it follows
  makes it set its own, said on the top line. A section this table does not know (its row away, a row of a newer app) is kept as it
  is: a person's theme is never lost.
- 5353: a step of Undo names the theme's values by the table: `snap` and `restore` read `PORTAL.core.sectKeys()` (each of the theme's
  own sections' `keep`: `basics`, `dash`, `data`, `file`; and `sects`) and hold no list of their own. Step DT4 found that a section's
  value `snap` did not name was taken for no change: not kept, and no step of Undo. That cannot happen to a section of the table.
- 5354: a theme section is no switch and no row of Admin Control. A row's section stands in the rail while its capability is allowed on
  at least one surface (`PORTAL.core.allowed`); switched off everywhere, the section leaves the rail and what it kept stays with the
  theme and is still read (`PORTAL.core.sect`, `sectNow`): off removes the controls, never what was made (observation 333).
- 5355: a section of the theme's own is written in English and translated by the app's one list, as before; the table's French and
  Spanish for it are that list's words (`tools/check-core.mjs` holds them equal). A row's section speaks the table's own words in the
  language in use, marked `translate="no"`.
- 5356: under the rail stands the mock's line, "A new capability adds its own section here by itself."; on hover it ends ", the same
  way it appears in Admin Control." It stands where the rail stands (a window wider than 900 pixels); where the sections are a row
  under the top line there is no room for it and it gives way.
- 5357: a phone's row of six stays one row, as step DT4 left it. With more than six the row runs onto a second line where it must, so
  the name of the section in hand stays whole and each stays within a finger's reach; nothing runs sideways.
- 5358: on a phone (640 pixels or less) the editing screen's name gives way to the keys of its top line, as the top bar's name does
  (`topLeast` in `templates/rowfit.js`; 48 pixels on a wider window, as before). With the saved mark on the line (a change just made)
  Done stood at 401 of a window of 390, in every section of a theme and in every mode of the screen.
- 5359: Settings > Design themes says what a theme dresses today (slides, the band, the dashboards that wear it, their tables and
  their downloaded file; a dashboard keeps the app's look until a theme is chosen for it), where it said "dashboards keep the app's
  look". The manual's chapter Design themes and templates has its first two entries: "Design a theme in one place" and "Dress a
  dashboard in a design theme"; the lines `DT1T` to `DT5T` of `tests/help_steps.json` are true.

## What follows

- `templates/core.js` (`cleanSect`, `sects`, `sect`, `sectKeys`, `sectsKeep`, `sectNow`; `cleanRow` keeps `sect`, `cleanAll` the list
  `sects`), `templates/register.json` (the list `sects`: eight lines), `templates/editor/sections.js` (`sectList`, `sectOf`, `sectMade`,
  `sectMid`, `sectKind`, `sectW`, `sectName`, `sectGet`, `sectKeep`; the line `#ed-rnote`), `head.js` (`valKeys`, `snap`, `restore`, the
  section a theme opens on), `panel.js`, `templates/shell/themes.js` (`coSend`, `coTake`, the sentence), `functions/api/store.js`
  (`sects`), `templates/rowfit.js` (`topLeast`), `templates/shell.css` (`data-ov`, `.ed-rnote`, `.seg.many`),
  `templates/shell/languages.js`, `templates/help/manual.json`.
- Checks: the walkthrough block "DT5: a design theme's sections come from the core engine's table" (in `tools/walk-app.json` too);
  `tools/check-core.mjs` ("a design theme's sections"), `tools/check-store.mjs`, `tools/check-help.mjs`. The made-up row stands in the
  checks only.
- Open: the rail is made when the editing screen opens; a switch of Admin Control turned by another person while a theme's screen is
  open shows in the rail when the screen is next opened.
