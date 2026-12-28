# HO2, the build record: folders on every list of the home, each list its own (observation 496)

Section 17, part 12. Branch `claude/s17-HO2`, pull request #1051, 24 December 2026, decisions 5950 to 5954 (`docs/adr/5950-each-list-of-the-home-shows-its-own-folders.md`).
The rule in full: `docs/reference/workspace.md`, "Folders on every list of the home, each list its own"; in short `.claude/rules/workspace.md`.

## What a person sees
| Where | What |
|---|---|
| Data sources | The row of folders with New folder; a source is dragged onto a folder or put in by its three dots; open, rename, colour, delete with Undo, a folder inside. |
| Dashboards, Presentations | Their own folders alone, each counting what the list sees ("3 dashboards"). |
| All | The folders of presentations and dashboards, as before. |
| An open folder | Its path shows at once; on a tablet and a phone on a line above the search. |

## How it is built
- `templates/homeplan.js`: `folders`, the one rule. `templates/workspace.js`: `k`, `unfile`, the keys of data sources in `PLACED`. `templates/views/home.js`: `seeFolders`, `srcGroups`, `srcInto`, `intoRows`.
- `templates/shell/documents.js` (the data build's, two lines on the coordinator's word): `pgRemove` and `tbRemove` take a removed source out of its folder.
- `templates/styles/portal.css`: the path on one line. Words in three languages: 1 presentation, N presentations, two sentences. The Help: a new entry, "Keep your work in folders".

## Checks
- `tools/check-workspace.mjs`, part 4c; the walk's block "HO2", sixteen checks, on the test page and the app's own.
- DA3b1's and DA4i's blocks brought to the step: the folders' row stands under Data sources and a tile's three dots end with the folders.

## Left as it is
- A folder of before, or made under All, shows under Dashboards or Presentations only while it holds something of theirs; emptied, it stands under All.
- The heading Your figures says how many sources there are in all, also while a folder is open, as it does while searching.
