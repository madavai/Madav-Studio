# SC-co: build notes (section 17.2)

Brief: `docs/briefs/SC-co.md` (on the shared branch). Branch `claude/s17-SC-co`. Decisions 4660 to 4679 (below).

## The owner's words
Observation 340, companies: "Project per company" (one host project per company, made by a script).

## Where things are
- `engine/host.py`: the script. `python3 -m engine host <settings.json> [--out <folder>] [--dry-run]`.
- `engine/build/portal.py` `elsewhere`: one company's whole served site (the page, its scripts, the manifest, the worker, the icons,
  `roles.json`, `assistant.json`) built from that company's own settings, data folder and roles, into a folder of its own.
- The settings file's `"host"` section (names at the host) and `"data"` / `"roles"` (the company's own files): `docs/company-settings.md`,
  "A new company".
- Checks: `tests/test_host.py` (two test companies `tests/companies/`, nothing of one in the other's folder).
- Rules: `.claude/rules/company.md` and `docs/reference/company.md`, "A new company".

## Built / not built
Built: the script (dry run and writing), the company's own data folder and roles in its build, the host names and their checks, the
Pages project's settings file with the store's bindings (`DTC_STORE`, `STORE_OBJECTS`, `STORE_FILES`), the objects' Worker settings, the
functions, the sign-in application's settings, the checklist in plain words, the check that two companies share nothing.
Not built: anything that calls the host (by design: the owner runs the steps); the sign-in policy's contents (SC-sign: only its place,
`signin/policy.json`, is reserved); an app shown in the page (the script is a command; nothing new shows, so no Help and no core row).

## Order of work and progress
- [x] build notes
- [x] `elsewhere` in the build, the company's own data and roles
- [x] `engine/host.py`, the command, the dry run
- [x] two test companies and `tests/test_host.py`
- [x] `docs/company-settings.md` "A new company", the project limit note; rules and reference
- [ ] light checks, merge main, report

## Decisions 4660 to 4679
- 4660 The script is `engine/host.py` (standard library only), run as `python3 -m engine host`; it never calls the host and holds no secret.
- 4661 A company's data is its own folder, named by `"data"` in its settings (a path from the repository's root, or absolute); with none
  named the company is built empty (its pages in their empty forms), never from this repository's `data/`.
- 4662 A company's roles are its own file (`"roles"`); with none named its `roles.json` is empty (everyone an editor until its list is set).
- 4663 The land's outlines (`worldmap.json`) are nobody's data: taken from this repository when the company's folder has none.
- 4664 The host's names come from `"host"` (`project`, `store`, `objects`, `files`, `signin`), else from the company's short name made
  plain (`a-z0-9-`); each is checked (lower case letters, digits, hyphens; 1 to 58 characters) and refused in words otherwise.
- 4665 The output: `site/` (what Pages serves), `functions/`, `objects/` (the Worker, its own name), `wrangler.toml` (the Pages project and
  its bindings), `signin/application.json`, `host.json` (every name in one place) and `HOST-STEPS.md` (the steps in plain words).
- 4666 Ids the host gives (the store's namespace id) are written as a placeholder the steps say to replace; never guessed.
- 4667 The sign-in policy's contents are SC-sign's: the script reserves `signin/policy.json` and writes nothing there.
- 4668 A secret-looking value anywhere in what is written stops the script before anything is written.
- 4669 A dry run lists every file and name it would make and writes nothing.
- 4670 The output folder is refused when it is inside `site/`, `data/` or another company's output that is not this company's
  (`host.json` naming another project); a folder of the same company is replaced whole.
- 4671 Made again into the same company's folder, the plain values the steps wrote into `wrangler.toml` (the store's id, the
  sign-in's two settings) are kept; nothing else of the old folder stays.
- 4672 The host's project limit (about 100 projects to an account) is a note in `docs/company-settings.md`, to confirm with the host.
