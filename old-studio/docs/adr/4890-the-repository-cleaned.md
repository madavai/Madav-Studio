# 4890. The repository cleaned: old documents, pictures and unused data deleted

## Date

19 December 2026

## Status

Accepted

## The owner's words

"Clean up the kit repository by removing unnecessary documents or old unused data. keep it clean. Anything that is not relevant needs
to be removed." Chosen (through section 17's coordinator, part 8): all seven groups, and "Delete completely" (removed from main, no
archive branch; git history left as it is).
Later the same day: "Always keep the Git repo clean. Every now and then, remove unused, irrelevant, old data. The Git needs to be as
clean as possible." and "Do not delete Norvelo data."

## The decision

Step CL1 deleted from main the house audit's pictures (`docs/history/house-audit/`), the old published copies
(`docs/history/artifacts/`), the screenshots and mock-ups of finished steps (`docs/history/screens/`, `mock/`, `mocks/`;
`docs/briefs/ol5/`, `fd1/`, `ds1/`, `mocks/`), the briefs and build documents of merged steps, October's snapshot
(`site/snapshots/2026-10.html`; the list of earlier months is empty until the next `engine snapshot`) and the first company's raw
presentation (under `sources/`) and chargeback workbook (`inbox/chargeback/2026.xlsx`) (4890). A file of those groups stays only
while something reads it: a rule, a reference, a skill or workflow, the code, a check, a tool, the build or a step still open (4891). A
history document, a plan, an observation or a decision page that only names a deleted file is given a note instead (4892). A test of a
capability keeps its file: the chargeback export `tests/messy.py` rewrites the untidy ways (4893). The empty start's upload check takes the
made-up sample's workbook (4894). The repository is kept clean as a standing rule: a step deletes its own scratch pictures and files
before its merge, a cleanup step by this keep-rule runs at the end of every section and whenever the repository grows, git history is
never rewritten without the owner's word (4895). Nothing of Norvelo, the fictional company, is deleted: `sample/`, its branch, every
document that names it or belongs to a step held until after section 19 (4896). `docs/briefs/CL1-build.md` lists each file kept and
what reads it; 4897 to 4909 stay free.

## What follows

Everything deleted stands in git history at d5fbc6c1 (`git show d5fbc6c1:<path>`). Kept for their readers:
`docs/history/build-editor/` (the editor steps' workflow), the export under `sources/`, and the briefs listed in
`docs/briefs/CL1-build.md`. From now on a step's brief, build document and pictures are deleted once it is merged and nothing reads them
(`docs/briefs/README.md`).
