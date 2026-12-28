# 5577. A theme's tile, one order of its sections, and the way back

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 466: "Make these tiles small tiles, and in the center section, show the logo from basics for the respective theme ... It will just
have: logo; theme name; tile button to make it star, change, copy, and delete"; the size: "Madav card size". Observation 467: "Basics, Hero,
Dashboard, Slides, Data". Observation 475: "It should take them back to the Themes Manage page, always back to where the user came from."

## The decision

- 5577: a theme in Settings > Design themes is a tile of the design system's card with its logo, its name and four buttons always in sight;
  the band and the slide cover of step DT2, the line of words and the hidden tools go, and their code with them.
- 5578: the logo is the one the theme's band wears while it follows Basics, whatever the band itself sets. Its room is white in both faces;
  a logo that would not be read on white stands on the theme's own dark colour, by one measure (the mean of its visible part, under 2 to 1).
- 5579: what the line under the name said is said by the star, on hover and to a screen reader.
- 5580: a theme is renamed by a double click on its name, by the one rule of naming in place; a press of it by the keyboard and F2 do the same.
  A single click on a name opens nothing any more: the logo and the pencil do. The owner's answer, the same day: "Double click the name".
- 5581: Standard's delete is there and greyed, as the default's, so every tile has the same four buttons in the same places.
- 5582: the order of a theme's sections is the core engine's table's; Basics' samples and Preview read it there.
- 5583: Done and the arrow are one function and lead where the theme was opened from; a place that opens a theme says its way back, none said
  is the list of themes; the section Hero carries it.
- 5584: over a fresh page the way back is one value in this tab's own storage, read once and answered only in two fixed forms.

## What follows

A capability that declares a section of a theme stands by its place on the table's scale as it reads now. The walk's blocks that press Done on
a theme go on from the page under the list, which the walk shuts.

The rules stand in `docs/reference/themes.md` ("A theme's tile, one order, the way back"); the walk block "TH-C".
