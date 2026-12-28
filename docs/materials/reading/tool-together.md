# Working together: what the reading found

The part `packages/tool-together`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/linkcard.js` (27 lines): The small card of Copy a link to this view: copies the link, says what it opens with and which names go along in it.
  - Uses of a higher tier: Dashboard.
  - Written twice: Copying to the clipboard with its fallback is also in templates/anywhere.js.
  - Worth knowing: It looks up the open dashboard by name instead of being handed what shows; handed the values, nothing points upward.
  - Why this place: It hands a view to someone else, which is sharing; only asking what shows is the dashboard's.

## Its pieces in other files

- Two tabs: in `templates/editor/head.js`, lines 635-775.
- Actions, decisions: in `templates/shell/archive.js`, lines 239-312.
- The button Copy a link to this view: in `templates/views/lib/widgets/way.js`, lines 25-30.
- Two tabs: in `templates/editor/hero.js`, lines 42-46.
