# EN4: one way to rename, as built (section 17, 23 December 2026)

Brief: `docs/briefs/EN4.md`. Decisions 5620 to 5624 (`docs/adr/5620-one-way-to-rename.md`). The rule: `docs/reference/everywhere.md`,
"One way to rename". Row 5 of the audit has no mock of its own.

## What a person sees
- On the home, Rename… in a presentation's three dots turns the name on its tile into the field. A dashboard has Rename… too. A folder as before.
- Enter keeps, a press elsewhere keeps, Escape gives the old name back. "Renamed: …" shows with Undo beside it.
- The same keys and ends in every other place a name is typed. An empty name is refused, and the words say how a thing gets its own name back.
- In the show's list the pencil opens the first name; a press on another name types it; Tab goes on to the next.

## Every place, what it offered before and what it keeps
| Place | Before | Now |
|---|---|---|
| Home, a presentation's "Rename…" | a window with one field; Undo only after a press outside | on the tile; Undo always |
| Home, a dashboard of one's own | no Rename | "Rename…", on the tile; a name in use refused in words; Undo |
| Home, a slide that stands by itself (shown as a presentation) | no Rename | "Rename…", on the tile; Undo |
| Home, a folder's "Rename…" | on the card; an empty name ignored | on the card; an empty name said; Undo |
| Home, a tile's pencil while arranging | the heading made writable; empty gave the own name back | the field; empty refused and said; the own name typed gives it back; the front page's Undo |
| Home, a section of a company's build; a page's tile in a section | a window with three texts, with two | the same windows (more than a name) |
| Editing screen, the top line | a field with keys of its own; an empty section name gave the built-in one back | the same field, the one rule; empty refused; the built-in name typed gives it back |
| Editing screen, a page's tile in a section's strip | a field with keys of its own; empty gave the own name back | the same field, the one rule; empty refused and said |
| Editing screen, the strip's head, a slide, a section; a dashboard's title and tabs; a design theme | `PORTAL.inplace` already | unchanged |
| The list of everything (double click, F2) | a field of its own; empty took the given name off | the one rule; the field holds the name shown; the own name typed takes the given one off; Undo |
| A step's name over its chip | a field of its own; Tab to the next or a new step; seen as it is typed | the same through the one rule; an empty name refused, the panel's field takes a name off; one Undo a name |
| A look's name in its card | a field of its own, kept at every letter | the one rule, kept at the end; Escape works |
| An icon of one's own in the picker | a field of its own | the one rule; empty said |
| A saved view, on a dashboard and on a slide | a field of its own, twice; the panel opened again after a press outside | the one rule; a press outside keeps the name and the panel stays shut |
| The show's list, its pencil | every name a field at once; Escape did nothing; empty gave the built-in name back | names to press, the first open; Tab, Escape, Enter; the built-in name typed gives it back |
| Data Factory: Rename a column | a window: which column, and its name | the same (more than a name); no other name is renamed there |
| The right panel's Name rows (a slide, a step) | a property's field; may be emptied | the same |

## The calls made, for the owner to confirm
1. An empty name no longer takes a given name off in four places; the words say how its own name comes back.
2. The show's pencil opens one name at a time instead of all at once.
3. A slide standing by itself on the home has Rename… too.
4. Rename… on the home clears a name the front page alone had given the tile, else the new name would not show; Undo brings both back.

## Where the code is
`templates/inplace.js` (the rule: `edit`, `field`, `needs`); `views/home.js` (`homeName`, `docRen`, `frRename`, `fdRename`);
`shell/decks.js` (`docName`; `docRename` lost its presentation branch), `shell/shared.js` (`documents.name`); `editor/screen.js`, `gestures.js`
(`layName0`, `layOwn`), `steps.js` (`nameStart`, `nameEnd`, `nameDone`), `looks.js`; `icons.js`; `present/show.js` (`nameRow`);
`views/lib/slide.js`, `views/lib/widgets/heads.js`; the guard `namers` in `tests/test_core_engine.py`; `tools/check-inplace.mjs`,
`tests/test_inplace.py`; the walk's block "EN4: one way to rename".

**Lines changed in the data build's files: none.** `core.js` and `register.json`: none.

## Seen on the way, not mended
- On the home a document's own name is translated where it is a word of the app's list ("Practice" reads "Essai" in French): a name of
  one's own carries no `translate="no"` there. It was so before; marking it would also show the example's names in English.
- On a phone in French the home's message cuts its words beside "Annuler la dernière action" and lies over the tab bar (before this step
  too, for Delete). EN9 rebuilds that message.
- A slide's name typed in the show's list is kept as a label of its page, not as the slide's name (before this step too).

## The checks
- **The rule**: `node tools/check-inplace.mjs`, 21 checks; `tests.test_inplace` (4), `tests.test_core_engine` (37, a planted case for each way a name
  was typed before), `tests.test_rules`; `tools/tokens.py --check`; `check-help`, `-core`, `-canvas`, `-cards`, `-objects`, `-drawing`, `-looks`,
  `-dsteps`, `-steps4`, `-sviews`, `-register`, `-homeplan`, `-barplan`, `-away`: all pass. On main the guard finds ten fields of a place's own.
- **The walk's block "EN4: one way to rename"**: 15 checks, on `.test/index.html` and `site/index.html` (1440 light, 1024 by touch in dark, 390 by touch
  in French and dark); it fails on main's page.
- **Neighbour blocks on the test page** (their `ok` lines, the block's end with its other parts included): DT2 99, TH-C 89, Under the pointer with
  the show's list and a section's window 99 (cut off by a restart of the machine at the settings "your company", none failed), An Organization page 21, The slide create screen 22, A presentation's own cover and closing 12, One experience 13, The list of
  everything 10, The front page arranged 15, Folders 14, Steps on a slide 16, a downloaded HTML presentation 101, AF-E2 13, The same tools on
  both 10, A presentation's own sections 13, CS1's field 3, Looks 22, The looks' row 20, AF-A 8, Y-B 6, Rename a column 18, Observation 457 21;
  RN1 10 and its known failure RN1c. On the app's page: DT2 99, TH-C 88, cover and closing 12, the list 10, Steps 16, sections 13, CS1's field 3,
  Rename a column 18, 457 21.
- **Checks brought to the step**: the show's list (a press on a name; an empty name refused), the folder's field by its new id, 457's Rename (on the
  tile, no window). "the page's KPIs arranged by the reader" needs the full walk's head and cannot run alone; its rename of a saved view is
  held by the EN4 block.
- **The whole unit suite**: 673 tests, one failure, `tests.test_budgets` (known on main: `dash.addBlock`).
- **After main (DH1) was merged in**: the EN4 block on both pages (15 each), Rename a column (18), `tests.test_core_engine`, `_rules`, `_inplace`,
  `_fields`, `_help`, `_adr` (58), `check-help`, `check-sources`, `check-inplace` again; the whole unit suite ran before that merge.
