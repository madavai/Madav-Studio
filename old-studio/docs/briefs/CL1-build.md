# CL1 build: the repository cleaned (old documents, pictures and unused data deleted)

Worker `session_01R7sWUMRZdjjNiruVZoXrNE`, branch `claude/s17-CL1` from `origin/main` (d5fbc6c1), brief `docs/briefs/CL1.md` on the
coordinating branch. Decisions 4890 to 4909. Reports to section 17's coordinator, part 8 (`session_01R7sWUNPsiKFvPAykJM5BUT`).

## The owner's words (19 December 2026)
"Clean up the kit repository by removing unnecessary documents or old unused data. keep it clean. Anything that is not relevant needs
to be removed." Chosen: all seven groups A to G, "Delete completely" (removed from main, no archive branch; git history left as it is).

## Where things are
- The groups: A `docs/history/house-audit/`; B `docs/history/artifacts/`; C `docs/history/build-editor/`, `screens/`, `mock/`, `mocks/`;
  D `docs/briefs/ol5/`, `fd1/`, `ds1/`, `mocks/`; E the briefs and build documents of merged steps in `docs/briefs/`; F
  `site/snapshots/2026-10.html`; G `sources/` and `inbox/chargeback/2026.xlsx`.
- Everything deleted stays in git history: `git show d5fbc6c1:<path>` (main just before CL1).

## The rule for what stays
A file of the groups stays only if something still reads it: `CLAUDE.md`, `.claude/**`, `docs/reference/**`, the code, `tests/`,
`tools/`, `.github/`, a check, the build, or a step still running or open. A history document, a plan, an observation or a decision page
that only names a deleted file is updated (one note under its title) instead of keeping the file. A test of a capability keeps its file.

## Kept, and what reads each
- `docs/history/build-editor/` (32 files): `.claude/workflows/editor-build.js` (the editor steps' workflow) tells each step to read the
  code maps `map-*.md`, the approved mock's screens `mock/*.png` and `insert-bar-style.png`, and to put its screenshots beside them.
- `sources/chargeback_data_dtc_nam_chargeback.html`: a test of a capability. `tests/messy.py` writes every untidy variant from it; it feeds
  `tools/check-parts.mjs` (reading in parts), the walk's "uploading a chargeback export" block (`tools/check-served.js`, the page's reader
  against the Python reader) and `tests/test_portal.py`. `sources/README.md` stays with it: the folder's own description (CLAUDE.md and
  the skill `refresh-data` send raw exports there).
- Briefs kept by the brief's own list (steps open or the owner's steps until the host is set): `BX2-handoff.md` (BX4),
  `SEC-build.md` (also `engine/build/app.py`, `docs/reference/company.md`), `SC-store-build.md` (also `objects/rules.js`),
  `SC-sign-build.md`, `SC-co-build.md`, `SC-load-build.md`, `DM3-build.md`.
- Briefs read by a rule, a reference or a tool: `LB-I-build.md` (`.claude/rules/canvas.md`, `docs/reference/canvas.md`: the table of forms
  and their blocks); `FR-D-build.md` (`docs/reference/canvas.md`: what AL7 needs); `OL-2p-build.md` (`docs/reference/checks.md`: the
  timing rows); `PF2-build.md`, `PF2b-build.md` (`docs/reference/editor.md`: what is not built); `PF3b-build.md` (`docs/reference/workspace.md`,
  `tools/check-cvstore.js`, `tools/perf/save.js`); `PF4-build.md`, `PF9-build.md` (`docs/reference/kpi.md`: decisions 4220 to 4235 and
  4470 to 4499 stand there); `PF5-build.md` (`tools/perf/budgets.json`); `PF6-build.md`, `PF6b-build.md` (`docs/reference/build.md`: the
  measurements); `SEC2-build.md` (`docs/reference/company.md`).
- **Norvelo and the steps held until after section 19, kept by the owner's word ("Do not delete Norvelo data", relayed by the
  coordinator; decision 4896)**: restored after the first pass: `FD1.md`, `FD1-finish.md`, `FD2.md`, `FD3.md`, `NF1.md` to `NF4.md`,
  `NF5-build.md`, `SB.md` (Norvelo faults 4 and 18), `CT1-build.md`, `OL-0-build.md`, `OL-2-build.md` (each names Norvelo or the
  fictional data), and `docs/briefs/fd1/` (FD1's three pictures). `sample/` and the branch `claude/fictional-data` were never touched;
  no other deleted file names Norvelo or the fictional data (`git grep -il` on every deleted text file).
- `docs/briefs/README.md`: the folder's description (the folder stays for live briefs); it now says when a brief is deleted.
- `site/snapshots/index.json`: read by Settings' "Earlier months" (`templates/shell/settings.js`); now lists none.

## Readers updated instead of keeping a file
- `tools/check-start.js`: the empty start's upload takes the made-up sample's workbook `sample/made-up/inbox/chargeback/2026.xlsx`.
- `tests/test_names.py`: `docs/history/artifacts/` no longer skipped; `docs/reference/everywhere.md` says the same.
- `docs/reference/ui.md` (house audit pictures ht4 to ht9), `docs/reference/viewer.md` (the br1 proposal): the pointer says the pictures
  were deleted in CL1 and stand in git history.
- Comments in `tools/check-phrase.mjs` and `tools/check-served.js` that named a deleted mock.
- History documents, plans, observations and decision pages that named deleted files: one note under the title.

## Order of work and progress
- [x] This document.
- [x] Groups A, B, D, F deleted; G's raw files (the first company's presentation under `sources/`, `inbox/chargeback/2026.xlsx`) deleted.
- [x] Group C but `build-editor/`; group E but the kept briefs.
- [x] Readers updated; `.gitignore` checked (no leftovers found: `tools/_block_*.js`, `.hosts/`, `.artifacts/` already ignored, no
  `tools/_blk_*` anywhere); decision page 4890 and its index rows; the rule line (`.claude/rules/checks.md`, `docs/reference/checks.md`).
- [x] Checks: tokens clean; a fresh build equals `site/`; `engine inbox` on what remains ("No file for the chargeback data ... it stays as
  it is", exit 0, data unchanged); `engine ingest chargeback` on the kept export and `engine snapshot` (writes the month again) in a
  scratch copy; the walk blocks "Earlier months" and "uploading a chargeback export" pass; `check-phrase.mjs`, `check-parts.mjs` pass;
  `check-start.js` 23 ok, 1 fail ("a file loaded with Upload ... (no upload)"), the same on main d5fbc6c1 (the Upload tile is not found,
  before any file is chosen).
- [x] The owner's two additions (relayed by the coordinator): the standing rule "Always keep the Git repo clean" (decision 4895;
  `.claude/rules/checks.md`, `docs/reference/checks.md`, the skill `merge-and-report` step 2) and "Do not delete Norvelo data" (4896;
  sixteen files restored, above).
- [x] `origin/main` in (d5fbc6c1, nothing newer).

## Before and after (tracked files)
| | Files | Bytes |
|---|---|---|
| Before (main d5fbc6c1) | 1,739 | 187,117,473 (178.4 MiB) |
| After | 1,088 | 72,531,872 (69.2 MiB) |

| Group | Deleted files | Deleted bytes | Kept |
|---|---|---|---|
| A `docs/history/house-audit/` | 463 | 41,694,591 | none |
| B `docs/history/artifacts/` | 3 | 15,370,987 | none |
| C `build-editor/`, `screens/`, `mock/`, `mocks/` | 34 | 3,605,155 | `build-editor/` (32 files, 5,596,631 bytes) |
| D `docs/briefs/ol5/`, `fd1/`, `ds1/`, `mocks/` | 14 | 7,087,647 | `fd1/` (FD1, held) |
| E briefs of merged steps | 136 | 1,626,940 | 33 (above) and this document |
| F `site/snapshots/2026-10.html` | 1 | 13,523,256 | `index.json` (empty list) |
| G `sources/`, `inbox/chargeback/2026.xlsx` | 2 | 31,694,052 | the export and the folder's README |
| All | 653 | 114,602,628 | |
