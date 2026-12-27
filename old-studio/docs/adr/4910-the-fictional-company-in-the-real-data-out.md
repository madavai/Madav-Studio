# 4910. The fictional company Brenvo in, the first company's real data out

## Date

20 December 2026

## Status

Accepted

## The owner's words

19 December 2026: "The dashboards prepared by you, How to, and the business dashboards in the presentation will be part of the repo and
will be made available for all users for now. All of this will be merged and will be available for users." and "use that as the
baseline testing document for all developments ahead". 20 December 2026 (step NV1, "Before S19"): the name "Brenvo, renamed now"; the
built-in pages "Only Brenvo stays. No other company data stays.", then "Remove all the built-in sections. Only Brenvo stays." with
"Off the app, kept for testing"; deleting "This is only for testing temporarily. This won't be given to users, so there's no such
switch needed. Make it default available on the app. User should be able to click on the three dots and delete dashboards or
presentations."; a browser that holds work "Yes, added once beside it"; the files "What runs and checks" with the click scripts "Bring
them in"; the made-up test company "Keep as test data only"; the first company's slide template "Delete it, checks use made-up files".

## The decision

The fictional company's example (twelve dashboards with the How to, the presentation "Annual performance review 2026", its design
theme and its budget) is one workspace document, kept compressed (gzip, 6.5 MB for 26 MB of values, under the web host's 25 MB a file) as `sample/brenvo/example.json.gz`, made from the fictional company's backup by fixed rules
(`tools/make-example.py`; the rename to Brenvo and its design theme were made by clicks in the app by the fictional company's session,
`claude/fictional-data` bc3ee3b1; the script changes no word and no look: the browser's own activity and settings left out, a deleted
dashboard's leftovers left out, each slide naming its theme) (4910). The build puts it beside the page at
the web address (`site/example/brenvo.json.gz`), never inside the page; the shell's part `example.js` fetches it once per browser, unpacks it in the browser and adds it
beside what is kept (`PORTAL.workspace.add`: a list takes the things it lacks, an object the names it lacks, a value kept stays, a
record kept stays; its default theme becomes a theme of the list, never the default), then opens the page again; "portal.example" says
it was given; each piece is deleted with its three dots and stays deleted; no switch (4911). The app's own settings list no page
(`"pages": []`) and name no sample content, and a company that lists no page is built as an empty start (`render` asks `bare`), so the
app people open carries no company's data; the page order keeps only pages that exist (4912). `data/` holds the made-up test company
Orveno Group (`tools/make-sample.py`, its words in `sample/made-up/sample.config.json`), read only by the checks:
`python3 -m engine build --test` builds the app with every page on it into `.test/` (never served or published), `tools/testpage.js`
builds it again when anything it is made from is newer, and the walk, `check-block.js`, the figure and performance checks open it by
default; the Python tests that need the test company take `portal.test_settings()` (4913). The first company's real data leaves:
its data files, inbox files, raw export, leaders' photographs, slide template and logo, emblem, app icons, settings file, stand-alone
chargeback page and snapshots; the refresh job no longer fetches the first company's data repository (4914). The fictional company's
eight data files, their generator, the scripts that made the example by clicks and the hand-over documents are in `sample/brenvo/`;
the screenshots and presentation files stay on the branch `claude/fictional-data` (4915). 4916 to 4929 stay free.

## What follows

Everything that left stands in git history and in the private repository `madavai/DTC-kit`. The whole walk (S19) walks `.test/index.html`
for the built-in pages and the published app for the example. The example is made again by the fictional company's scripts and then
`python3 tools/make-example.py <backup>`; a new capability the example should show is a new part of those scripts, never an edit of
the file by hand.
