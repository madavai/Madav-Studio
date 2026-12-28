# HO1, the build record: the home's row, one size of tile, and a list, small tiles or big tiles (observations 483, 484, 487)

Section 17, part 12. Branch `claude/s17-HO1`, pull request #982, 23 December 2026, decisions 5815 to 5824
(`docs/adr/5815-the-homes-row-one-height-and-a-view.md`). The rule in full: `docs/reference/workspace.md`, "The home's row, one height a kind, and View"; in
short `.claude/rules/workspace.md`. It goes in after CL8.

## What a person sees
| Where | What |
|---|---|
| The home's row | The kinds and the search at the left; at the right the page's icons, View, Recently deleted as an icon (its name on hover, no number), "+ New" last, at the tiles' edge. |
| Data sources | No "New data source" beside Your figures. New does it; the empty list keeps its button. |
| Big tiles | Every dashboard and presentation one height, every data source one lower height, at every width and size. A line too long ends in "…", whole on hover. |
| View, in the row and in the pencil's card Layout | List, Small tiles, Big tiles: one choice for All, Dashboards, Presentations, Data sources, the pinned row, Recently opened and the folders. |
| The order of the kinds (observation 520) | Data sources, Dashboards, Presentations: in the row, New's menu and a phone's and a tablet's tab bar. |
| A home with no document | The row with New, and one calm place that says how to start; "Data sources" where there are any (`docs/briefs/dive/dashboards.md`, fault 1). |

## How it is built
- `templates/views/home.js`: `slimTile` inside the one `docTile`; `FR_VW`, `frView`, `view` in `frClean` and `frPlain`; the row in `home()`; the panel's row; the browser's `storage` event reads the
  front page again when another tab changed it; `drawData`: the heading's button and an empty heading leave (two lines).
- `templates/styles/portal.css`: the heights (`.doc-cell>.doc`), one line for each line of a tile, `.fa-v-list`, `.fa-v-small`; the `order` rules of observation 407 and the number's style are gone.
- `templates/sources.js` (the data build's, on the coordinator's word): `keep.bring` of `PORTAL.sources.tiles` lost its last reader and is out, with its check in `tools/check-sources.mjs`.
- `templates/rowfit.js`: Recently deleted has no words to fold, so it left the home's row's list. Words in three languages: Small tiles, Big tiles.
- The Help: a new entry "See your documents as a list, small tiles or big tiles"; Getting started has nine entries now, so it has two parts (Find your way, Your documents), as every chapter past eight must.

## Checks
- The walk's block "HO1", sixteen checks, on the test page and the app's own (`tools/walk-app.json`). Without the heights its checks of 484 fail, without the row's order the check of 483.
- Older blocks brought to the step: "Deleting slides and presentations" (no number on Recently deleted), "CS1: the home's row and a folder", "CS1: the home's and a presentation's tools in the page", the Data
  Factory's DA3b1, DA3b2 and DA3d1 (no button beside Your figures), DA5b (a tile's health stands beside what it follows).
- DA3b2's block stood still on main: its line `const SHUT = …` was taken out with step FX21 while three lines still used it. It is back.

## Left as it is
- A document named with a word the app translates ("People") is shown translated on its tile, as before.
