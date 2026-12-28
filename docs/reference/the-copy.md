# The copy, as it stands

The Studio that exists was copied into this project on 28 December 2026, from its newest state, after the owner had paused it there. Nothing has been moved out of the copy, and nothing of the app has been changed in it. What has been changed is a check, named here by the step that did it:

- Step 245: `old-studio/tools/check-served.js`, the block of the walk at line 827 (`the page's KPIs arranged by the reader`). It waits until the tiles it needs are drawn.

## The facts

|  | What |
|---|---|
| **Where** | The folder `old-studio/`. |
| **Which state** | The main branch of the Studio that exists at its state `0bb31357` (28 December 2026, 06:24 UTC, "Observation 612: everything is paused"). |
| **How many** | 2,183 files: every file the Studio that exists keeps, outside `private/`. |
| **Left out** | The owner's own files (the folder `private/`). They were not fetched and not opened. Also the five paused pull requests: they were not on its main branch. |
| **Checked: the same files** | Git's list of the copy and its list of the Studio that exists (mode, kind, mark of the content, path) are the same, line by line: 2,183 of 2,183. The files on the disk are the same too, byte for byte. |
| **Checked: the same page** | The old page builder ran inside the copy (`python3 -m engine build` in `old-studio/`). It wrote 116 of the 117 files of `site/` anew, and each equals the one that was copied. The one it does not write is the list of kept months, `site/snapshots/index.json`. |
| **Checked: its own checks** | The old Studio's unit checks, its check programs, its walk in a browser and its pressed points ran on the copy on 28 December 2026. What does not pass, each with its reason: `docs/reference/the-red-checks.md`. |
| **To know** | The folder carries the old Studio's own rule pages (its `CLAUDE.md`, `AGENTS.md` and `.claude/`). A session that works inside the folder may load them. They are not this project's rules. |

## Newer than the reading

The reading of every file was made at the state `1b653ab0` of 27 December 2026. The copy is newer. A file that changed is read again before it is moved.

- What differs between the two states, outside `private/`: `docs/materials/changed-since-the-reading.md`. 150 names: 85 changed, 49 new, 4 gone, 12 renamed.
- In `templates/` and `engine/`, 39 files changed and one is new: `templates/views/lib/widgets/apiece.js`. Each was read again, whole, in step 4, but the Help's words,
  of which only what changed was read. Nothing in `functions/` differs.
- New, so on none of the reading's pages: the folder `madav/` (5 files), `madav.product.json`, in `tools/` 11 check programs and 2 helpers, in `tests/` 7 unit checks and 7 test files,
  and 10 documents of the old project.
- Changed outside the app: 11 files in `tools/` and `tests/`, 6 rule pages in `.claude/rules/`, 26 documents in `docs/`. In `site/`, the built page of the newer state: 3 files changed, 5 new, 4 gone, 12 renamed.
- Every file of the copy has its row, with its place: `docs/reference/where-every-file-goes.md`. The rows of the 38 changed files of `templates/` and `engine/` that were read whole say "read again", and their lines are those of the copy; the row of the Help's words says that what changed was read.
  The other changed files (in `tools/`, `tests/`, `.claude/rules/`, `docs/`, `site/`) were read by their first words or titles, as in the reading, and their rows do not say it.
