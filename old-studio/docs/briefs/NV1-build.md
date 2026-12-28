# NV1 build: the owner's fictional company into the app, as everyone's example and the testing baseline

Worker `session_01R7sWUKZHAzm1ZH6smpnXcK` of section 17, branch `claude/s17-NV1` from `origin/main`
(b99ecc74, after #451). Reports once, when done, to section 17's coordinator, part 8 (`session_01R7sWUNPsiKFvPAykJM5BUT`). Decisions:
a block the coordinator names (the newest page today is 4890). Never merged or published by this session.

## The owner's words
- 14 December 2026 (observation F1 on `claude/fictional-data`): "Like [the first company], company data is available on the screen.
  Make it available on the screen. As a user, I should be able to delete it if I don't like it."
- 19 December 2026: "Once you are finished with all the dashboards, I want you to tell the coordinator to merge it into repo use that as
  the baseline testing document for all developments ahead." And: "The dashboards prepared by you, How to, and the business dashboards
  in the presentation will be part of the repo and will be made available for all users for now. All of this will be merged and will be
  available for users."
- 19 December 2026: "I just realized Norvelo is an already existing company. We should choose a different brand name thats doesnt exist
  in market"; the name chosen **Brenvo**, its logos `sample/fictional/brand/brenvo-wordmark.png` and `brenvo-mark.png` (green #33C74F,
  blue #3285F4), "Rename to sample/brenvo/", "Green lead, blue accent". **The rename has not been done yet** on the branch: the
  backup still names Norvelo 20 times (5 How to notes, the design theme "Norvelo", the deck's words).
- 20 December 2026 (relayed by the coordinator): "Before S19": the example merged now, as everyone's example and the testing baseline.

## What is read (and never changed)
`claude/fictional-data` at a3118b11 (no merge base with main; never merged whole, never rewritten): `sample/fictional/HANDOFF.md`,
`README.md`, `requirement.md`, observation F1. Files are taken onto this branch with `git show <ref>:<path>`, one by one.

## What comes in (subject to the owner's answers below)
1. **The example itself**, `showcase/workspace-backup.json` (26.2 MB today, a workspace document `portal.workspace` v1): twelve
   dashboards (Sales, Service, Finance, Production, Marketing, Suppliers, People, People roster, Finance by department, Executive
   overview, Targets for 2027, How to with 12 tabs and 172 tiles), the deck "Annual performance review 2026" (14 slides and an appendix,
   speaker notes), the template "Budget review", the company's design theme, the budget file (150 m). Cleaned on the way in, by a script
   kept in the repository (so the next refresh of the example runs the same way, nobody deciding): the activity lines (one names the
   first company, fault 15), the arrangement left by the deleted "How to, part 2", and anything else the name checks refuse.
   It is put beside the app as a file of its own (`site/example/...`), fetched by the app, never packed into the page.
2. **The eight data files** (`files/*.xlsx`, 22.6 MB) and their generator `tools/make-fictional.py`, so a check can read them with the
   app's own reader and the example can be made again.
3. **The scripts that made the example by clicks** (`build/*.js`, `build/*.py` and their small workbooks) and the documents a later
   session needs (`HANDOFF.md`, `README.md`, `requirement.md`, `storyline.md`, `feature-matrix.md`, `not-offered.json`,
   `number-check.md`, `capabilities.md`), in `sample/brenvo/` if the owner keeps the rename.
4. **Not taken**: the screenshots, the PDF and presentation files of `showcase/` (several hundred pictures, most of the branch's
   117 MB); they stay on the branch. The repository stays clean (no scratch pictures).

## What goes (the first company's real data)
Its data files in `data/*.json` (replaced, see "The built-in pages"), `inbox/` files, `sources/chargeback_data_...html` (replaced by
the made-up export where a check needs one), `assets/people/` (33 photographs), `assets/template/` (its slide template and logo),
`assets/brand/dtc-mark.svg` and its certifications, `site/chargeback-detail.html`, `site/snapshots/`, `sample/sample.config.json`'s
company (made the example company's), and the nightly refresh's checkout of `DTCKit/OpsData` (so no night puts real data back). Every
file stays in git history and in the private copy `madavai/DTC-kit` (c573ff8, 13 December 2026); main's real data has not changed since
then except CL1's two deletions (#435), so nothing real is lost. The entries of `tests/oldnames_allowed.json` whose files are gone are
removed; `tests.test_names`, `tests.test_oldnames`, `tests.test_rules` pass.

## What a user sees on first open (the plan, the owner chooses below)
- A new browser (nothing kept yet) opens on the home with the example's twelve dashboards and the deck as its own documents, already
  there, with no Restore step and no question; one quiet line says it is the example and how to delete it.
- Each is deleted as any document is (its three dots, or the bin while arranging the home: Recently deleted for seven days, Undo); all
  of it at once from one place (below). Deleted stays deleted: the example is given once per browser, never again by itself.
- The design theme of the example company is given once, as the sample's theme is today.

## The built-in pages
Today the built-in sections (Organization, Chargeback, People, Projects, Ops KPIs...) show the first company's real data. Once it goes
they show what the owner chooses below. The made-up company "Orveno Group" (`tools/make-sample.py`, `sample/made-up/`) already holds
every file in the right shapes and is what the empty-start checks use.

## Checks (targeted, no whole walk: S19 runs after)
The unit tests (long timeout), `python3 tools/tokens.py --check`, the walk blocks the swap touches (`tools/check-block.js`: the
portal's pages on the new data, the workspace, "Your documents", the empty start), a new block "The example" (a fresh browser opens
with the twelve dashboards and the deck, each draws with no error, one deleted stays deleted, all deleted at once), a fresh build equal
to `site/`.

## The owner's answers (20 December 2026)
1. The name: **"Brenvo, renamed now"**. Corrected by section 17's coordinator (20 December 2026): the rename was already done and pushed
   by the fictional company's session (`claude/fictional-data` bc3ee3b1, made by clicks in the app: the design theme Brenvo, brand
   #33C74F, accent #3285F4, deep #155E2B; the backup names Norvelo 0 times). So NV1 writes no rename of its own: `sample/brenvo/` is that
   branch's folder as it stood at 477189f7, and `tools/make-example.py` changes no word and no look (it leaves out only what is not the
   example's, and makes each slide name its theme).
2. The built-in pages: **"Only Brenvo stays. No other company data stays."**, then **"Remove all the built-in sections. Only Brenvo
   stays."** How far: **"Off the app, kept for testing"**: the app users open is built with no built-in section (RS6's shape: the
   sections come with a company's settings; the app's own settings name none); their code, readers and checks stay, switched on by
   the test company Orveno's settings in the checks' scratch copy. The home shows only Brenvo's dashboards, How to and deck.
3. Deleting: **"This is only for testing temporarily. This won't be given to users, so there's no such switch needed. Make it default
   available on the app. User should be able to click on the three dots and delete dashboards or presentations."** No Settings row,
   no card: the example is there by default, each piece deleted by its three dots.
4. A browser that already holds work: **"Yes, added once beside it"**: added once on the next open, nothing replaced; a piece deleted
   stays deleted.
5. What comes in: **"What runs and checks"**, and the click scripts: **"Bring them in"** (`sample/brenvo/build/`, 39 files, 4.4 MB);
   the screenshots, PDF and presentation files stay on the branch.
6. The invented test company Orveno (`sample/made-up/`): **"Keep as test data only"**: read by the checks in a scratch copy, never in
   the app users open.
7. The live address: no real figures (answer 2); the nightly refresh stops reading `DTCKit/OpsData`.
8. The first company's slide template `assets/template/DTC_Template.pptx`, used by checks as a real presentation file: **"Delete it,
   checks use made-up files"** (the five made-up files of `tests/templates/`).

The owner asked (20 December 2026): "Explain to me why we need the scripts. Are you saying you developed a custom program to build
this dashboard?" Answered: no; the dashboards were made in the app itself; the scripts only drive the app's own windows in a browser
(a robot clicking as a user would), so the example can be made again on a newer app; the app never reads them.
