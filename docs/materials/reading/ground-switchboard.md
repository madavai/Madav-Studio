# The switchboard: what the reading found

The part `packages/ground-switchboard`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/register.json` (577 lines): The one list of everything the app can do: each ability in three languages, what it needs and acts on, and the switch that turns it on or off per surface.
  - Holds pieces of other parts: Words and the look: sentence patterns, names of data, phrase words (lines 2-4); Content: about 470 abilities described (lines 5-475); Design theme and templates: the six sections of a theme (lines 484-491).
  - Written twice: Many abilities stand twice, for slides and dashboards (369-472)
  - Worth knowing: Values only. Two quick bar rows still say later. Line icons are written into it.
  - Why this place: It holds the switches and also the words of about 470 abilities.
- `templates/register.js` (319 lines): Cleans what every capability says of itself, and makes from it the galleries' cards, the library of combinations, a behaviour said as a sentence and suggestions for a file's data.
  - Holds pieces of other parts: Steps and motion: cards of the Steps and Controllers galleries (lines 91-103); Find, ideas and help: library of combinations, sentences both ways, suggestions, search (lines 134-314).
  - Uses of a higher tier: Steps and motion, Shape.
  - Worth knowing: It asks the motion and recipe engines whether a combination works, so as it stands the ground looks up. Loading the descriptions also loads the table of core.js.
  - Why this place: Descriptions, cleaner and guard are the switchboard; more than half is finding and suggesting.
- `templates/core.js` (245 lines): Holds the one table of what the app can do and answers, for every place, whether a capability stands there and is switched on. It also cleans the switches of Admin Control and the extra sections of a design theme.
  - Holds pieces of other parts: Design theme and templates: the sections of a design theme: cleaned, listed in order, what each keeps and shows (lines 179-238).
  - Written twice: By its own comments the switches' cleaner is also in engine/company.py and functions/api/store.js, the theme sections' cleaner in functions/api/store.js
  - Worth knowing: The table itself names kinds of page (slide, theme, end, dash, data) and the order of the editing screen's rail, so this ground part knows the layouts by name.
