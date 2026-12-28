# 5610. One menu for the whole app; the one dropdown of themes everywhere

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 459: "I don't want separate engines... I want one engine for similar objects that is used across." On the menus (row 1 of
`docs/briefs/EN1-audit.md`): "Make menus one". On the themes (row 12): "The dropdown everywhere". 23 December 2026: "Put workers to work and
complete everything."

## The decision

- **5610**: one builder, `PORTAL.menu` (`templates/menu.js`): the box, its lines, its placing and its keys, for every menu, dropdown and list
  that opens from a key, in the app and in a downloaded file. A place says what its lines are and what each does.
- **5611**: three habits, the same everywhere: the arrows walk the lines and go round; a menu stands under its key, over it where there is no
  room, and never on it; a press elsewhere or Escape shuts it, by the one rule `PORTAL.away`, and Escape gives its key the focus.
- **5612**: a menu stands in the browser's top layer where there is one, so nothing it stands in cuts it or draws it smaller; it stays in its
  own root, so its styles are that root's.
- **5613**: a small card of words, a field and buttons stands on the same box, placing and keys with `walk: false` (steps EN3 and EN5 use it).
- **5614**: the theme is the one dropdown `thDrop` in every place it is chosen; the cards of themes (`themeTiles`, `slThemeRow`) are deleted
  from the codebase. House first where a dashboard chooses alone; "No theme" only where a plain slide can be made.
- **5615**: the guard: a `.mn` box is made in one file only (`tests/test_core_engine.py`), with a planted case.
- **5616**: what is no menu stays its own: the rail of ways a file comes in, side panels, windows, a phone's sheets, the show's panels, the icon
  and colour windows.

## What follows

About twenty-five pieces of code each made, placed and shut a menu their own way: some stopped at the last line, some covered their key at the
window's foot, some were cut by a tile; a theme was chosen by cards in one place and by a list in another. Now a new menu is a call with its lines
and has all of it by itself. The rule in full: `docs/reference/ui.md`, "One menu for the whole app, and the one dropdown of themes"; what a
person sees and every place: `docs/briefs/EN2-build.md`.
