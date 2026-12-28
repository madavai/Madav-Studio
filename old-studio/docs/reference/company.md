# Company settings, sample content, the shared store, roles and access: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/company.md`.

## A universal tool (continued)

**The app is Madav Studio, and the test case is sample content** (round step R1, 12 December 2026; the owner's observations 44 and
45: "Why is the [the first company] logo coming when I click on the logo? This is supposed to be a universal application. Remove [the first company]
tagging from default objects"; "[The first company] is just an example Scenario. This is a Madav application"; "Changing band color in theme is
changing the Entire application band color. band colour in Theme is only for slides. Lets add Band Color in Setting which is
applicable across application. If user choose band colour in theme and if that theme is used in presentation or slide, then that
get priority in slides"). It wins over every older sentence of this file that says otherwise.
- **The portal's own settings are Madav's** (`"company"` in `portal.config.json`): product "Madav Studio", short form "Madav", no
  company name, no logo, no emblem, no colour of its own (so the house theme's accent), the app's icons (`assets/app/`: the owner's
  logo on its black disc) and **`"mark"`** (`assets/app/mark.png`, the owner's logo, transparent): the app's own mark, handed to the
  page as `PORTAL.mark` beside `PORTAL.company` (`mark`, `js` in `engine/company.py`). **The bar starts with the mark alone, the
  product's name as the build gives it its label** (observation 394; `#portal-brand`, `.bar-brand` in `shell/` and `shell.css`: the
  way to the front page; never a design theme's Title),
  and the trail's first step, which says the same, is put away (`li.crumb-home`). The mark shows **in the top bar only**: not on
  slides, the front page's band or logo boxes. With no mark given the bar is as it always was.
- **The test case is the sample content's settings file**, `sample/sample.config.json` (a settings file of the same form: `python3
  -m engine build --company sample/sample.config.json` builds the portal as that company), named by `"sample"` in
  `portal.config.json`. **One rule says what of it reaches a portal built with the sample content** (`sample`, `SAMPLE_BRINGS`,
  `sample_theme` in `engine/company.py`; it names no company): where the company's own settings give none, **the words of the
  trade, the currency, the list of Ops blocks and the short name a sentence of the data uses** are the sample's (its data files are
  written in them, so the dashboards are unchanged); its **name, brand colours and logo are a design theme** the build hands to the
  page (block `sm-data`, `engine/build/sample.py`) and the shell adds **once per browser** to the design themes under the sample's
  name (`thSample` in `shell/`: the house's Cover, Main and Closing with its logo in their logo boxes, its colours; never the
  default; no Title of its own, so the app keeps its name when it is made the default; renamed, changed or removed like any theme;
  removed, it stays removed: `portal.sample`). A portal built with no data (`--empty`) takes nothing of the sample
  (`company.SAMPLE`). Nothing of the test case shows unless that theme is worn or the sample content is read.
- **No company's logo stands in a logo box by itself.** A logo box with no file of its own (`lg` -1) draws nothing when a slide is
  read, presented, drawn small or written to any file, and is the dashed "Drop a logo" place on the editing screen (`draw` in
  `canvas/`, `objects` in `deckfile.js`); the fallback to the logo the company's settings name ("Your company's logo", `.given()`,
  `thGiven`, `settingsLogo`) is deleted from the codebase. The settings' `logo`, where a company gives one, is the front page's
  band's alone (`fp-data.logo`, which the default theme's main logo replaces).
- **The app's colour and the slides' colours are two things.** `PORTAL.company.colours`, the tokens at the head of every stylesheet
  (`/*@brand*/`) and the browser's theme colour are **the app's**: the build's colour, or the one the reader chose in **Settings >
  Brand colour** (named App colour until step N5; `accentRow`, `accentUse` in `shell/`: since step N5 the default, named after the
  product's short form ("Madav", `#set-accent-back`: it gives the build's colour back), and "Pick…" (`#set-colour-c`), which opens the
  app's one Colours window; its shades by the contrast rules; kept with the reader's
  settings, `accent` in `portal-prefs`; `accent`, `app`, `tokens` on `PORTAL.brand`; it shows at once on the shell and on every
  page that is open, with no fresh page). **A design theme's Brand colour and its shades act on slides only**: the default theme's
  are written beside the app's as `PORTAL.company.slides` (`split` in `brand.js`; in the boot script too, so a file carries both;
  left out while they are the same). **One rule says what slides wear with no theme said, `PORTAL.canvas.worn()`, and one writes a
  set of colours as the stylesheets' tokens, `PORTAL.canvas.tokens(colours)`**: whoever draws a slide asks them, never
  `PORTAL.company.colours` (the canvas's palette, the frame of a presentation `F.colours`, the presenter window, the show's dark
  ground and first pen, the theme list's drawings, the editing screen, the Colours window's shades for a place of a slide). **A page
  shown as a slide wears the tokens of the theme its slide wears** (`plBrand` in `present/`: a style of the page's own root under
  `:host([data-present])`, written wherever `plTiles` is, so a presentation, a page's small drawing, a file's slide and the .pptx
  file follow), the presentation's frame carries them (`brandOn(stage)`), and whatever the canvas draws carries them on its root
  (`draw`), so a live chart on a slide is in the slide's colours. **Dashboards, the home, every window and the PDF report wear the
  app's colour.** A new reader of a colour is one or the other: say which.
- **Known and left for the owner**: a default theme's **Title** still names the app where a script reads `PORTAL.company.product`
  (the trail in a file, a deck's title, the names of downloaded files); the default theme's main logo still shows on the front
  page's band; the theme's editing screen still opens the page afresh after its Brand colour changed.
Walkthrough block "Madav by default"; every browser of the walk starts without the sample content's theme (`browser.newContext`
is wrapped at the head of `tools/check-served.js`; that block asks for it with `sample: true`).

**The company's settings are one section of one file** (`"company"` in `portal.config.json`, read by `engine/company.py`; the
owner: "so another company is a change of that file and its template, not of the code"; since plan step D2 no slide template: see
"The slides' own package"): the company's name and its short form,
the product's name and its short form, the logo file, the emblem file, the folder of the app's icons, the currency and the brand colours
(never a theme or a font: the app's look is the house theme, with the three values a chosen design theme gives it; see "The theme"). Only the
brand colour has to be given: the others (`strong`, `ink`, `deep`, `title`, `titleOnDark`) follow from it **by contrast** (4 to 1
and 4.5 to 1 on white, four fifths black, three fifths white) unless the file gives them, as it does for the test case so that
its look stays exactly as the owner approved it. The build hands the settings to the page twice:
- **as tokens at the head of every stylesheet** (`/*@brand*/` in `shell.css`, `styles/portal.css`:
  `--brand`, `--brand-rgb`, `--brand-strong`, `--brand-strong-rgb`, `--brand-ink`, `--brand-deep`, `--brand-deep-rgb`,
  `--brand-title`, `--brand-title-dark`). **No stylesheet names a brand colour**: write `var(--brand)` or
  `rgba(var(--brand-rgb),.2)`, never the hex; `tests/test_company.py` fails on one.
- **as `PORTAL.company` for the scripts** (`/*@company*/` in the boot script: `name`, `short`, `product`, `productShort`,
  `title`, `colours`, `currency`). **A script never types the company's or the product's name or a brand colour**: the trail's first step,
  a page's and a file's title, the names of downloaded files, the logo's alt text, a deck's title, the colours of a window
  written by a script (the presenter window, the PDF's cover), the first swatches and the spreadsheet chart's colours all read it.
The page's `<title>`, the app's names and the browser's theme colour are filled by the build (`@@title@@`, `@@app@@`,
`@@deep@@` in `shell.html`), the manifest and the email report read the same settings, and with no app name given the app is
named after the product. With no section at all the build still gives a portal: a plain name, no logo, no emblem, the
theme's accent, and a plain app icon drawn by the build (`drawn`, `png` in `engine/build/app.py`: the dark ground, a ring in the brand colour, the short name). The tests build the page for another company and check its names and colours. **The same settings can be changed in the app** (piece 5; the owner chose "a screen in the app", kept in "this browser only",
"also the slide template", which plan step D2 deleted): since 8 December 2026 they are the default design theme's, set on its editing
screen (Settings > Design themes: see "Design themes"; `templates/editor/`; `coUse`, `coPic`, `applyTheme` in `shell/`;
`templates/brand.js`, `PORTAL.brand`, in its own script `#shell-brand` before the readers; the old window, `coOpen`, was deleted by plan
step D1). The Title (the name), the brand colour (the shades by the same contrast rules, or set by hand), logos, a cover and a closing
slide; the colour shows on the slide at once; Done keeps it (`portal.company` in `localStorage`, the files as an upload of kind
`company`; with the shared store on it is sent there first and is everyone's: see "The shared store") and opens the page afresh for
the Title, the colours and the main logo, and `brand.js` then rewrites the boot script's `company`, every stylesheet's tokens and the
theme colour before anything is drawn; `coUse` puts an emblem kept before into every block's `mark`, and `applyTheme` the theme's
slides, its own files of a cover and a closing slide (`up`) into `sl-data` and its main logo into `fp-data`. **A file's slide
is read in the page alone** (`templates/brand.js`: `one`, `special`; the build's reader, `engine/build/slides.py` and `draw.py`, was
deleted by plan step D2 after its drawings of the test files were frozen as `tests/templates/golden/*.json`, which `tests/test_brand.py`
holds the page's reader to, with renamed shapes and a file of nobody's; the colours and the emblem's mark are still compared with
`engine/company.py`). The build's settings stay the default the screen overrides; not for a viewer, not in a file. Walkthrough block "Your company, in
Settings".
**Money** (the owner chose "company settings" for the currency, 7 December 2026): `"currency"` in the company's settings, a
three-letter code (the euro when left out; `engine/company.py`). **One rule writes every amount** (`PORTAL.currency(src)`,
`PORTAL.sign(src)`, `PORTAL.moneyWord(src, many)` in the boot script; `company.money_of`, `company.sign` for the email
report): the currency a data file names wins (its `source.currency`), else the company's. **A reader names a currency only
when the file says it**, in its own data or in the name of its money column ("CB in EUR", "Amount (USD)", "Effort(€)":
`currency_of` in `engine/ingest/table.py`, `currencyOf` in `templates/ingest.js`, **change the two together**); a page from a
file takes it from its first money column. **No script types a currency's sign or name**: a page, a block of the engine
(`money` on `PORTAL.kpiHost.block`: the source its money comes from), a downloaded file (`cur`), a slide and the email all read
the rule; the signs are one table (`PORTAL.SIGNS`, `company.SIGNS`: `tests/test_company.py` compares them). Settings > Your
company has the currency (the common ones as a row of buttons, any other by its three letters); the walkthrough reads the
sign from the page it walks (`CUR`, `SIGN`).

**Words of the trade** (audit 4.3; the owner chose six words, "file and the app", "optional per language", "both readers",
7 December 2026): `"terms"` in the company's settings names the organization unit (`coe`), a change (`chr`), the charge code
(`workId`), a person's ID (`personId`), a project's ID (`projectId`) and the ticket grouping (`cluster`), each one and many,
in English and optionally French and Spanish (`engine/company.py`: `TERMS`, `terms`, `plural`; neutral words when left out).
**No script types a word of the trade**: it writes `PORTAL.words("By {coe}")` (`{coe}` one, `{coe+}` many, `{_coe}` inside a
sentence; a capital at the start of a text or a sentence, a word written as a name takes a small letter inside one, an
abbreviation stays), the boot script's rule, the same as `company.words` (`tests/test_brand.py` compares them; the email
report uses it). `WORDS` and `PATS` write the same placeholders (`TW` in `shell/`), so French and Spanish carry the
company's word. **The readers know the company's words as column names** (`termed` in `engine/ingest/table.py` and in
`templates/ingest.js`: a field's `{coe}` stands for every form given; change the two together). The settings file gives them
(the screen's "Words of your trade" was taken off by the owner, and its code deleted with the old theme screen by plan step D1); a
theme that held them keeps them in `portal.company` and, with the shared store on, shares them (`terms` in
`functions/api/store.js`: words only). A walkthrough check writes `W("{coe}")` or `RX("{coe}:")`, never "CoE"
(block "Words of your trade").

**Ops KPIs from any sources** (audit 4.1; the owner chose "app upload only for now" ("uploading it from the server, we will add
it later"), "file and the app", "keep, listable", "on an ID column", 7 December 2026): `"ops"` in the company's settings lists
the blocks of Ops KPIs in their order: the portal's own by their keys (`team`, `projects`, `chrs`, `run`; one left out has no
tab, no Summary tile, no source) and **blocks of the company's own** (`{ "name", "join": "workId" | "personId", "column" }`, up
to eight; `ops` in `engine/company.py` and `templates/brand.js`, the same rule: `tests/test_brand.py` compares them). With no list,
the portal's four. **A block of the company's own is a description, never code**: its file is uploaded on its tab (`#ob-upload`,
the bar's Upload icon; an upload kind `ob-<id>` registered from the list in `ingest.js`, kept in this browser like every upload; Replace or
Add; Remove the file), read by the rules of a page from a file (`anyRead`), described by the engine's one rule
(`PORTAL.kpiHost.described`, shared with `views/sheet.js`) and drawn by `PORTAL.kpiHost.page` (key `ops-ob-<id>`: every tool of
the engine). **A join is on an ID column, never on names** (`PORTAL.kpiHost.joinOn`): the column the block names, else the one
named with the company's word for that ID; matched to the chargeback lines' charge code or person's ID, each ID counted once a
month (Chargeback cost, Hours charged). **One rule gives its figures in short** (`PORTAL.kpiHost.ownSummary`, `opsSums`): its tile
on the Summary, on Americas operations KPIs and on the Executive summary follow the company's list. The settings file gives
the list (the screen's "Blocks of Ops KPIs" was taken off by the owner, and its code deleted with the old theme screen by plan step
D1); a theme that held one keeps it in `portal.company` and, with the shared store on, shares it (`ops` in `functions/api/store.js`:
names and keys only). No Python reader: nothing is built from such a file until the owner adds uploading from the server. Walkthrough
block "Ops KPIs from any sources".

**No font comes from a slide template** (the owner, 9 December 2026, item o: "Remove template font"; chosen: deleted from the
codebase). The template's own fonts, their files given in the settings and the fonts a template embeds were carried once (audit
2.4); all of it is gone: a slide is written in the house theme's fonts (see "The slides' own package"). Since plan step D2 there is
no slide template at all; a cover's or a closing slide's file of a theme's own is drawn as its file draws it, its fonts included.

**What the browser keeps** is named `portal.<name>` (`portal.widgets`, `portal.company`, `portal.lang`...; the store of files
is the IndexedDB `portal.data`); the earlier `portal-<name>` keys stay as they are. What an earlier version kept under
`dtc-<name>` is carried over once, before anything reads it (`PORTAL.renamed` in the boot script; the old store's records are
copied by `carry` in `ingest.js`), and a backup or a workspace document made under the old names is read by the same rule
(`apart` in `workspace.js`). A downloaded file is named after the product's short name (`PORTAL.stem()`: `<stem>-<what>.html`).

**What the settings do not reach yet**
(the owner's texts on the front page,
the words of the test case's trade) is listed in `docs/company-audit.md`.

## Rules (continued)

- **Roles: editor and viewer** (the owner chose "roles and audit trail"; `roles.json`, `engine/build/roles.py` -> block `ro-data`,
  `who`, `viewer`, `whoSet` in `shell/`). `roles.json` lists the addresses people sign in with as `editors` and `viewers`, and what
  everyone else is (`others`). **The page never holds an address, only its SHA-256**, which it compares with that of the address
  Cloudflare Access says is signed in (`/cdn-cgi/access/get-identity`, asked once before the first page is drawn, 1.2 seconds at most; a
  sign-in that cannot be read is `others`). An editor has every tool; a viewer reads, filters, saves filters, searches, presents and
  downloads, and has no upload, no pencil, no plus, no arranging, no My dashboard, no slides of their own (`data-viewer` on `<html>`;
  `can` in `lib/widgets/` checks it; **a new tool that changes something checks `PORTAL.shell.viewer()`**). Settings says which one
  the reader is. With both lists empty (as now) everyone is an editor. Only at the web address: not in a file, not in the artifact.
  **Be honest about it: this is a convenience of the page, not a lock.** A viewer still receives the page with its data; who may open
  the app at all is Cloudflare Access's list, and a real lock on a tool needs a server.
- **Activity in this browser** (the audit trail; `wrote`, `PORTAL.shell.trail(what, page)` in `shell/`; the name `trail` inside the
  shell is the bar's history, do not reuse it). Every change made with the app's tools is written down with its time and page: a file
  loaded, added or restored, filters saved, KPIs arranged, a page's text edited, a slide or a page removed, actions changed; the same
  thing within a minute is one line; the last 200 are kept (`portal.trail`), shown in Settings and downloaded as a spreadsheet file. **It is this
  browser's own record.** What everyone shares is recorded elsewhere: the repository's history (data and code) and Cloudflare Access's
  sign-in log. A trail shared between readers needs a store, which the portal does not have: say so, do not pretend. A new tool that
  changes something calls `PORTAL.shell.trail`.
- **The shared store, behind the sign-in** (the owner ticked "shared store behind sign-in"; `functions/api/store.js`, a Cloudflare
  Pages Function at `/api/store`; "the shared store" in `shell/`: `shProbe`, `shSend`, `shTake`, `acStamp`; **change the two
  together**). With a KV namespace bound to the Pages project as `DTC_STORE`, the actions and decisions and the activity trail are
  shared by everyone who signs in, **and so are the company's settings** (the owner: "company settings shared with everyone through
  the shared store behind the sign-in: only names, colours, logo and template, never figures"; `company`, `editor`, `companyAsk`
  in the function; `coSend`, `coTake`, `coStamp` in `shell/`): Done on the default theme's editing screen sends the names, the
  colours, the logos, the emblem, the theme's canvases and pictures and the files of a cover and a closing slide (in parts of 20 MB;
  no slide template since plan step D2: the store keeps no `tpl` and removes an old one's parts at its next save; no slide plan since
  plan step D1: one an older page sends is dropped, and one kept before is carried into canvases by each browser as it takes it) and
  every browser that signs in takes them at its next look at the store, reads a cover's or a closing slide's file by
  `PORTAL.brand.one` and opens afresh once (never under a theme's editing screen or a presentation: `coBusy`; what came while one was
  open is taken at the next look);
  what was saved last is everyone's, and "Back to the build's settings" is shared too. The function keeps those fields and drops
  anything else that is sent; with roles set only an editor's Save is taken (it reads `site/roles.json`, written by the build:
  the same hashes as `ro-data`). **Nothing else goes there** (no figures, no uploaded file, no arrangement: the owner's rule that
  data is not kept on a hosting service stands). One fixed rule joins what a browser sends with what is kept: of two forms of an
  action the later change stays, what was removed stays removed, a line of the trail is kept once; who wrote something is the
  address Cloudflare Access gives the function, never what the browser says. Without the binding, in a file or in the artifact,
  the app asks once, hears that there is no store and keeps everything in the browser as before. A viewer reads and sends nothing.
  **The binding is made by the owner in Cloudflare's dashboard; no key or secret is involved, and none is ever asked for in the
  chat.** `tools/check-store.mjs` (run by `tests/test_store.py`) checks the rule against a stand-in store, and the walkthrough
  checks two browsers against it (the company's settings against the function itself: block "Shared company settings"). Sharing something further means a new key in that function and the same care.
- **An empty start for a new company, and which pages exist** (piece 6 of the universal tool, audit 1.4; the contract is
  `docs/company-settings.md`, "An empty start"). **A page kept by hand whose data file is missing is built from its empty
  form** (`engine/start/<file>.json`; `_started`, `FOR`, `bare` in `engine/build/portal.py`): the page's own format with every
  text a placeholder. **A form holds no sentence, no figure and no name: nothing is invented** (`tests/test_start.py` fails on
  one); it carries `"start": true`. (A page edited in place and its placeholders, `E.field` in `lib/edit.js`, left with step CL8.) A view must draw from its empty form without a broken value (no hub, no chart point, no year): a new
  Organization page gets a form in `engine/start/` and a line in `FOR`.
  **`"pages"` in the company's settings lists the pages that exist** (`pages` in `engine/company.py`; none listed: every page):
  a page not listed has no route (`GONE`, `PORTAL.shell.has` in `shell/`), no tile (`engine/build/sections.py`), no data
  block, no line in the list of slides, and a link to it is put away by the shell (`prune`); a view needs nothing. `python3 -m
  engine build --company <settings.json> --empty` builds a company's first day; `npm run check:start`
  (`tools/check-start.js`, with no arguments) builds the main company's own settings so, and with a list of pages from a small
  settings file it writes (`.few/few.config.json`), and walks both. Known: the leadership chart keeps its own rows and
  groups (its editor fills them); how many items a list starts with is the form's.
- **Who may sign in (section 20, step M1)**: `access.json` at the repository's root is the one list of the emails allowed to sign in,
  each an editor or a viewer (`{ "people": [{ "email", "role" }] }`; it starts empty: the owner writes the first list). `python3 -m engine
  access` (`engine/access.py`; the job `.github/workflows/access.yml`, started by hand, "apply" off by default) reads it by fixed rules (a
  wrong address, one twice, an unknown role, no editor, no JSON: refused with its line, nothing changes), reads Cloudflare Access's policy
  and says who would be added, removed and kept; with `--apply` it replaces only the policy's single-email include rules (every other rule
  kept; never a policy with no editor's email or no include rule), then writes `roles.json` from the list (`"others": "viewer"`) and builds.
  The secret `CF_ACCESS_TOKEN` and the variables `CF_ACCOUNT_ID`, `CF_ACCESS_APP_ID`, `CF_ACCESS_POLICY_ID` are named, never written; with one
  missing it does nothing. `docs/access.md`; `tests/test_access.py` against a stand-in server.

## The real data apart, a made-up company in its place (restructuring step RS5)
- **The first company's real data lives in the private repository `madavai/DTC-kit`** (the owner's choice, 13 December 2026:
  "Move out, made-up sample in"): the uploaded files in the refresh job's folders, `data/`, `sources/`, the photographs, the
  stand-alone chargeback page and the monthly snapshots. **`tools/make-sample.py` writes a made-up company** into `sample/made-up/`
  (`--out` for another folder): every name invented, no real person, no product name; the same columns and shapes as the real
  files; its data files made by the engine's own readers and its hand-kept pages from `tools/sample_pages.py`; a fixed seed and
  fixed zip dates, so **the same script always writes the same bytes**. A change of a reader or of a page's shape is made in the
  script too, so that the made-up company keeps drawing every page. Where the live app is built from, and the owner's steps
  that switch it over, are `docs/data-home.md`; until they are done, `data/` and `site/` here still hold the real data.

## The fictional company in, the real data out (step NV1, decisions 4910 to 4915)
- **The owner (20 December 2026)**: "Only Brenvo stays. No other company data stays."; "Remove all the built-in sections. Only Brenvo
  stays." (chosen: "Off the app, kept for testing"); "This is only for testing temporarily. This won't be given to users, so there's no
  such switch needed. Make it default available on the app. User should be able to click on the three dots and delete dashboards or
  presentations."; a browser that holds work: "Yes, added once beside it"; the made-up company: "Keep as test data only"; the first
  company's slide template: "Delete it, checks use made-up files". This replaces RS5's "until they are done, `data/` and `site/` here
  still hold the real data" and `docs/data-home.md`'s ways of keeping the live app on real data: the live app shows no real data.
- **The app's own settings list no page and name no sample content** (`"pages": []`, no `"sample"` in `portal.config.json`); a company
  whose settings list no page is built as an empty start (`portal.render` asks `bare`), so the app people open carries nothing of
  `data/`; the shell's page order keeps only the pages that exist (`ORDER` in `shell/head.js`).
- **`data/` is the made-up test company's** (Orveno Group, `tools/make-sample.py`, which writes `data/` and `sample/made-up/`; its
  words and its design theme in `sample/made-up/sample.config.json`, `portal.TEST_SAMPLE`), read only by the checks:
  `python3 -m engine build --test` is the app with every page on it (`.test/index.html`, one file, never served or published);
  `portal.test_settings()` holds the test company's settings for a Python check.
- **The example every browser gets**: `sample/brenvo/example.json.gz`, a workspace document made from the fictional company's backup by
  `tools/make-example.py` (fixed rules, no word or look changed: the rename to Brenvo was made by clicks on `claude/fictional-data`; nothing of the browser that made it, nothing of
  a deleted dashboard); the build copies it to `site/example/brenvo.json.gz`; the shell's part `example.js` adds it once per browser
  (`PORTAL.workspace.add`), `portal.example` says it was given; each piece is the user's to delete with its three dots; no switch.
- **The first company's files are gone** from main (its data, inbox files, raw export, photographs, slide template, logo, emblem, app
  icons, settings, stand-alone chargeback page, snapshots); they stand in git history and in `madavai/DTC-kit`; the refresh job reads
  no other repository.

## The drives of "Choose from my drive" (plan step U13)
The owner's row: "an id of the app registered by the owner with each drive's maker (in the company's settings; no secret, nothing asked
in a chat)"; observation 115: "built ready to switch on, its app ids left as empty values in the company's settings ... 'Choose from my
drive' saying it is not set up until they are filled; the owner registers when ready".
- `drives` in the company's section: a list of at most four, each a name, a way (`picker` or `graph`) and public app ids alone (`client`,
  `key`, `project`, `tenant`, `site`), each kept by its shape. **No secret is ever kept**: any other field is dropped and a value of a
  secret's shape refused, by one rule written twice and held alike by `tests/test_drive.py`: `engine/company.py` `drives` (the build,
  `PORTAL.company.drives`) and `PORTAL.drive.settings` (`templates/drive.js`, the page). Ids empty: "not set up" and how an
  administrator sets it up. Where to register and what to copy: `docs/company-settings.md`, "Choose from my drive: setting up a drive".

## Admin Control's switches (plan step OL0, 16 December 2026)
- The owner (observation 250): "Switch in Settings": a company can turn a capability on or off per surface. Observation 253: "On
  everywhere": every capability on for slides and dashboards from the start. So the company's settings hold one key, `admin`: for each
  row of the core engine's one table (`templates/register.json`, `core`) that is switched off somewhere, the surfaces it is off on
  (`"slides"`, `"dashboards"`); nothing is kept for what is on. It is cleaned by one rule written where it is needed and held equal by
  `tests/test_core.py`: `engine/company.py` `admin` (the build's `portal.config.json`), `PORTAL.core.clean` (the page; asked by
  `templates/brand.js` `merged`) and the store's `company` (`functions/api/store.js`). Change them together.
- In the browser the switches are kept under a name of their own, `portal.admin`, not inside `portal.company`: that record is the default
  design theme's values and moves from theme to theme when another theme becomes the default, and the switches must not go with it. What
  this browser set stands over the build's (an empty one is everything on again). `PORTAL.brand.admin.set` keeps them and writes
  `PORTAL.company.admin` and the page's own texts again, so a file downloaded from the page carries them. They are a part of the
  workspace document (`admin`, the backup) and, with the shared store on, are sent with the company's settings and taken by every
  browser that signs in.

## The store's doors (plan step PF0, 18 December 2026; the deep review's S2, S3 and S8)
The deep review (`docs/history/performance-deep-review.md`, part 3) proved that one signed-in person could keep a drawing in the shared
settings that acted in every other reader's page, and that a stamp of a far year could remove what others keep. The owner's rules that
bind: "Values, never code"; the roles are "a convenience of the page, not a lock"; no key or secret is ever asked for in the chat.
- **The emblem's rule.** An emblem is a drawing someone gave. It is never searched for bad words: it is read tag by tag and written
  again from the drawing elements and attributes the rule lists, and from nothing else (no script, no handler, no style sheet, no link,
  no picture from elsewhere, no foreign content, no animation element, nothing after the drawing's end). An address inside it may only
  name a part of the drawing itself (`#id`), and every id is marked `emb-` so that it can never stand for a part of the app. A value
  may hold only the listed functions (colours, `var`, the transforms, `url(#id)`). The rule reads once from left to right; what cannot
  be read to its end is left out from there; its answer read again gives itself.
- **One text, two places**: between the lines "the emblem's rule: begin" and "end" in `templates/brand.js` (`emClean`, given out as
  `PORTAL.brand.clean`) and in `functions/api/store.js` (`emClean`, exported as `emblem`). Change the two together:
  `tests/test_doors.py` holds the two texts equal and `tools/check-store.mjs` runs both on one corpus (the kinds of input that passed
  before, made for the check; the review's own proof inputs are written nowhere).
- **Where it acts**: the store keeps an emblem as the rule writes it and serves one kept before by the rule; the page puts whatever it
  is given (what this browser keeps, what the store sends, a backup restored, a copy continued from a drive) through
  `PORTAL.brand.clean` in `coUse` (`templates/shell/themes.js`), the one place that writes a data block's `mark`; every place that sets
  the emblem as markup reads that block. A new place that shows an emblem reads the block; a new source of one goes through `coUse`.
- **Who is asking** is one rule, `who(request, env)`, one text in `functions/api/store.js` and `functions/api/assist.js`. The sign-in in
  front of the address hands each request a signed token (the header `cf-access-jwt-assertion`). Once the owner has set two plain
  settings of the Pages project, named `ACCESS_TEAM_DOMAIN` (the sign-in's own address) and `ACCESS_AUD` (the application's audience
  tag; neither is a secret, neither is ever written in the code, a document or a chat), the token is verified (its signature against
  the sign-in's public keys, kept an hour; its audience; who issued it; its time) and the address is taken from it alone: without a
  sound token the store reads and writes nothing and the assistant answers nothing (401, in words). One setting without the other
  refuses. Until both are set, the address is taken from the header `cf-access-authenticated-user-email`, as before.
- **One act of the owner switches on every refusing part together** (the coordinator's decision, 18 December 2026: "nothing may refuse
  the owner on a host we cannot see"). While the two settings are not set, nothing refuses anyone who was let through before: roles
  that cannot be read are taken as before roles existed, and with both lists empty everyone is an editor. Once they are set: no sound
  token, nothing read or written (401); roles that cannot be read refuse every save with 503 and say why (`maySave`), reads are still
  answered; the assistant then answers nobody. Taking the two settings away again undoes all of it.
- **When and who are the store's to say.** A stamp (an action's `ch`, a removal, a trail line's `at`) may be earlier than now, never
  later: a browser's clock may lead by two minutes, a stamp further ahead is brought to now (an action, a removal) or not taken (a line
  of the trail), and one kept before this rule is brought to now at the next save. Who changed something is the address that signed in.
  The main save (actions, trail) is an editor's, as the page already sends nothing for a viewer.
- **Known and left**: two saves at the same moment can still lose one (the store has no version to compare), an editor can still fill
  the lists with lines stamped now, and a cover's or a closing slide's kept drawing is not read by a rule of this kind (the review's S5,
  second half).

## The app's mark, and the foot every theme starts with (steps BR1 and TH-F)
- **The owner (18 December 2026)**: "Change the application logo to the attached logo" (the animated logo page "M Studio", the M and the
  word "Studio"). The wish of the same day for a logo and the app's name at the bottom of a downloaded page is replaced by observation 473
  (22 December 2026: "Every download, delete"; `docs/reference/viewer.md`).
- **The mark**: since observation 394 (19 December 2026) the owner's new logo (the folded M with "Studio" across it, kept as given in
  `assets/app/logo-original.png`) made small, the same picture wherever the app's mark shows (`assets/app/mark.png`: the bar alone, the
  assistant, Ask Madav; the icons on their black disc); no downloaded file shows it (step TH-F: its bar and its foot, and the larger picture
  only the foot used, deleted); the front page's band keeps its own picture (`assets/app/band-mark.png`). No animation in the app (the house
  theme moves in 120 or 200 ms; a nine-second drawing needs the owner's word).
- **`foot` in the company's settings** is the foot of a downloaded page as every design theme starts with it: `rights` (the copyright's holder:
  "Madav PLLC"; "Copyright <the file's year>" stands before it), `about` (240 letters), `web` (https), `links` (at most six: `name`, `url`
  https or mailto, `shape` one of `FOOT_SHAPES`); each empty when left out, and what is empty shows nothing. One rule in `engine/company.py`
  (`foot`) and `templates/filelook.js` (`footKeep`), `tests/test_filefoot.py`; the page carries `PORTAL.foot` (`company.js_foot`). A theme sets
  its own over them (`docs/reference/themes.md`), never Settings.

## The security leftovers (step SEC, 19 December 2026; the deep review's S5, S10, S12)
The coordinator's brief for 17.1 ("PF2 to PF10, Security leftovers - Lets do this as 17.1 before 19"), decisions 4270 to 4299,
`docs/briefs/SEC-build.md`.
- **A cover's or a closing slide's kept drawing is values, never code** (S5, second half): what the page's reader drew from a theme's
  own file (`screen.items[].svg`) is kept with the theme, in a backup and in a drive's copy, so it is read again by the emblem's own
  rule before it reaches a page: `PORTAL.brand.drawing(inner)` (the emblem's lists with the few elements and attributes a file's drawing
  is made of: `image` by its part's name alone, `pattern`, `textPath`, `data-part`, `data-fr`, the pattern's units, `xml:space`); the
  slides' data carry it so read (`coDrawn` in `templates/shell/themes.js`) and the show draws it only through the rule (`drawn` in
  `templates/present/mode.js`; a downloaded file, which carries no settings' rules, draws the data the app wrote). The emblem's rule
  takes another pair of lists (`emClean(svg, rule)`), one text still in the page and the store. `tools/check-drawing.mjs`: every drawing
  of the test files comes back as it was, and fourteen hostile kinds come back with nothing that runs or reaches out.
- **The store says when it refuses a save** (decision 2938 of PF0, closed): the main save refused is said on the bar once a visit for
  each reason, in three fixed sentences of the word list (a sign-in run out, a viewer's change, any other refusal); an address where no
  store ever answered says nothing. The change stays in this browser.
- **A part of a file the store keeps is bytes to fetch, never a page** (S10): served with `nosniff`, as an attachment, under a policy that
  allows nothing; every answer of the store and the assistant says `nosniff`.
- **A link kept with a page's texts leads to a page of the app or to a web address** (S12.1): `safe` in `templates/views/lib/edit.js` took
  out any other `href` wherever the texts were read; the pages edited in place, and it with them, left with step CL8.

## The last security items (step SEC2, 19 December 2026; the deep review's S5 first half, S12)
The coordinator's brief for 17.2 (the owner, away from the laptop: "SEC2 minus the switch"), decisions 4680 to 4699,
`docs/briefs/SEC2-build.md`.
- **A document from someone else is cleaned before anything in it is kept** (S5, first half): Restore and Continue from my drive write
  through one door, `PORTAL.workspace.write`, which asks `PORTAL.workspace.clean` first: every name and record values only (no key that
  reaches an object's make, nothing nested past 64, no function), a text that is no JSON kept only when no markup can begin in it, and
  each kind by its own reader's rule. A reader publishes its rule beside it, on its own component, as `keptRules` (`{ "<name>": fn,
  "@files": fn, "@data": fn }`; a rule that answers nothing leaves the name out); the workspace gathers them when it writes and names no
  kind: the canvas (`PORTAL.shell`), one's own icons (`PORTAL.icons`), Admin Control, the web and foot, and a design theme's files (the
  emblem by the emblem's rule, every drawing a cover or a closing keeps by the drawing rule: `PORTAL.brand`). A new kind with a reader's
  rule publishes it there in the same step. `tools/check-workspace.mjs` 12, the walkthrough block "SEC2".
- **Nothing of the store or the assistant answers a page of another address, a read neither**: one rule, `foreign(request)`, one text in
  both functions (inside "who is asking"): an `Origin` that is not the function's own (a locked frame's "null" too), or a request the
  browser marks `cross-site` or `same-site` (another branch's preview); asked first, 403 in words. The page's own requests, an address
  typed and a tile on a website (its page is the app's own address) are answered as before. `tools/check-store.mjs`, `tools/check-assist.mjs`.
- **A tile on a website stays behind the sign-in**: its address is the app's own with a query alone (`?tile=`), no path of its own a host
  could let through, and the tile alone asks nothing of any address (`tools/check-anywhere.mjs`, `tests/test_sec.py` `Embedded`).
- **The PDF report's print frame runs nothing** (S12.3): sandboxed `allow-same-origin allow-modals`, no `allow-scripts` (the report's copy
  holds no script; the print is the page's call). **The drive picker's message** is taken from its window, its channel and an https
  address alone (S12.12, the provider's redirects keep the exact address out).
- **The script rule's switch is one line**: `ENFORCE_SCRIPTS = True` in `engine/build/app.py`, then build and publish; it moves the script
  rule from the reported policy into the enforced one (`tests/test_sec.py` `Switch`); off until the owner has tried the drive and the
  deck download at the web address with the console open.
- **Not closed, and why**: S12.4 (a live object's frame is already locked), S12.7 (a picture from an outside address is a capability),
  S12.9 (a salt in the same page does not stop a guessed address being confirmed; the page holds no list with directory groups), S12.10
  (the actions' author is a capability), the rest of S12.12 (the provider's redirects).

## The app's own web address, set in Settings (step DM2, 19 December 2026; the foot left it in step TH-F)
- **Where it comes from**: the plan row of section 17.2, "A company setting for the app's own web address (the live code, embedding)";
  FR-G's "Not built: a company setting for the app's own address (the address the app is served from is used; a copy inside another page's
  frame has none)".
- **`address` in the company's settings**: the app's own web address, https only, a host, a port if given and a path, no question and no
  fragment, 300 letters at most; anything else is none. One rule three times, `address` in `engine/company.py`, `PORTAL.brand.site.address`
  in `templates/brand.js`, `siteClean` in `functions/api/store.js` (`tests/test_site.py`); handed as `PORTAL.company.address` only when set.
- **Settings > Web address** (the owner, observation 473: "Move this footer section from settings into theme download file right panel"; so
  the row and its window are named for what is left): one row after Admin Control (the first nine rows keep step N5's order), for editors,
  not in a file; Open opens one window of the house whose one row is the panel's builder's (`PORTAL.panel.build`: name left, control
  right). What the one rule would refuse is said and nothing is kept; Cancel and Escape keep nothing; "As the build has it" fills the
  build's value in; Save keeps it only when it differs from the build's.
- **Kept under a name of its own, `portal.site`** (`{ address? }`, present is set, also when empty), as Admin Control's switches are, never
  inside `portal.company`; a part of the backup (`site`); sent with the company's settings to the shared store (`site`) and taken by its
  stamp.
- **The foot's words typed there before step TH-F are carried once** (`foot` beside the address: `{ about?, web?, rights?, links? }`; decision
  5554): `siteCarry` (`templates/shell/themes.js`), as the page opens and before any theme is read, puts them into the default theme's
  section Downloaded file and takes them out of `portal.site`, so nothing is carried twice; a word that section says itself stays; the words
  equal to the build's are not carried. The same for a backup made before (its rule in `keptRules` hands the words on) and for settings the
  shared store still holds in the old form (`coTake`). While the built-in look is the default, which holds no sections, they make a theme
  of the user's, "My theme", the default, as any setting in force does (`thRead`), its band marked "Set its own" so the front page looks as
  it did. A write the browser refuses leaves them where they are for the next opening. A line of the activity says where they went.

## The store's objects (step SC-store with DM1, 19 December 2026; the owner's observation 340)
The owner, after asking "Explain to me the first and second options in detail, with a little bit of technical details", chose
**"Objects"**: one object per company for the shared lists and one per person for their own work, changes only, pushed at once; with
DM1 ("Boards, plans, stickers, review comments and pasted sources into the shared store (per SC1's store design)").
- **Where the objects are**: a Worker of its own (`objects/store-object.js`, `objects/wrangler.toml`) holds them; the Pages project
  binds its class as `STORE_OBJECTS` (`docs/access.md`, "The store's objects"). Its rules are one text, `objects/rules.js`, run by the
  Worker and by `tools/check-store.mjs`; `functions/api/store.js` imports the same `text`, `stamp`, `ahead`, `upTo` and `action`, so
  the key's rule and the objects' never differ.
- **The company's object**: each action a row (`a:<id>`) indexed by the time of its change (`i:<ch>|<id>`), what was removed a row
  (`g:<id>`, `j:<time>|<id>`), the company's trail of shared changes (`t:<at>|<key>`; a line is shared when it says Actions and
  decisions, Company settings, Settings saved, Design theme or Template). The host runs an object's calls one after the other, so two
  saves at once are both kept and the read-then-merge of the key is gone. The caps of 300 actions and 500 trail lines became pages:
  the latest 300 actions and 200 lines shown, every row kept, `before` pages back, `more` says older ones exist (decision 4537); the
  Actions window shows "Show older ones" then. **The place to go on from is the action itself** (step FX16, decision 5780): its stamp with its
  id, `before=<ch>|<id>`, the oldest shown; by the stamp alone, of several actions of the very same millisecond the ones past a page's edge were never listed
  (nothing was lost in the store). One rule, `place` of `objects/rules.js`, handed to the object as `before` and `beforeId`; a plain stamp, which an older
  page still sends, means what it meant. The page's `shOlder` and the load test's `readAll` hand it on; `tools/check-store.mjs`, `tools/check-objects.mjs`.
- **A person's object** (named by a hash of the signed-in address, never the address): the person's own trail lines (decision 4536:
  the trail split into each person's own and the company's) and their own work in documents by kind, kept in parts of 100,000
  characters up to 1.5 MB a kind, each with its stamp; a save from a device that had not seen the last one is joined with it (lists of
  things with an id by id, entries with an `at` the later one, nothing a device made dropped). Pictures by key in the host's file store
  (`STORE_FILES`, `?pic=<key>`, a raster picture alone, under the person; decision 4538); without it they stay in the browser.
- **Changes only** (decision 4535): the page keeps the store's last stamp and what changed here since it was sent; a send carries
  only those, with `since`, and takes back only what changed since; a return to the tab with nothing changed is a read
  (`GET ?since=`), never a write. With the one key everything is sent and taken as before.
- **Each person's own work follows them** (`templates/shell/mine.js`): `MINE` is one line a kind (boards `portal.boards`, plans
  `portal.plans`, figures typed or pasted: the pages from no file, carried up); the browser's copy
  stays the offline copy (decision 4539), read and written as before; the first time it is carried into the person's object once and
  joined with what another device carried; after that a change is sent three seconds later (the storage's one seam,
  `PORTAL.shell.stored`) and a newer copy is taken when the tab is shown again; `portal.mine` (this browser's own, never in a backup)
  remembers what was last carried. Stickers ride on a chart's description, so they follow with dashboards (a later step); a kind
  added later (decks) is one word of `KINDS` and one line of `MINE`; dashboards are one since step DRV2 (their description and figures the
  person's files, `?file=`: `docs/reference/workspace.md`, decision 5210). Not for a viewer, in a file or in the artifact.
- **Nothing breaks before the owner binds it**: with no `STORE_OBJECTS` every call is answered from the one key exactly as before and a
  person's work stays in the browser; once bound, what the key held is carried into the objects once (`seedOnce`, `objects-seeded`),
  the key itself left as it was. Company settings and templates stay on the key (their few writes).
  The calls of a fresh store's first moment each carry it and say so; the host takes one write a second to a key, and a second mark it refuses is
  no fault of the call (step FX18: until then those calls answered 500; carried again, nothing changes).
- **Fences**: slides and decks are PF3b's (`portal.canvas`); what is kept of old pasted sources is DM3's; roles are SC-sign's (`you`
  and today's roles as they are).
- **Checks**: `tools/check-store.mjs` (two saves at once both kept, paging, changes only, a person's object apart from another's,
  the carry once, the fallback to the key); `tools/check-objects.mjs` (the built page against the store's objects in a browser,
  `tests/test_objects.py`).

## Roles by the company's directory groups (step SC-sign, 19 December 2026; the owner's observation 340)
The owner chose **sign-in** "Directory groups" (today's sign-in driven by the company's directory groups, a seat contract from the
host); the scale review's section 2.7 and decision 4543: roles come from the company's directory groups in the signed token;
`roles.json` and `access.json` stay for small companies.
- **One setting, `signin` in the company's settings** (`engine/company.py` `signin`): one to three groups, each a name as the
  directory has it and `editor` or `viewer`, at least one editor, no name twice; `claim` (the token's claim that lists a person's
  groups, `groups` when left out) and `kind` (`oidc` or `saml`, how the policy names a group). Left out: the lists, exactly as before.
  Written wrongly: `{ refused }`, and the build (`engine/build/roles.py` `groups`) and the job (`engine/access.py`) stop in words;
  never a silent fall back to empty lists, which make everyone an editor.
- **The policy names groups, never addresses** (`engine/access.py` `plan_groups`): one include rule a group of the provider's claim
  (oidc: `claim_name`/`claim_value`) or attribute (saml: `attribute_name`/`attribute_value`) and the provider `CF_ACCESS_IDP_ID` (a
  repository variable, asked only with groups); the rules of one email and of that claim and provider replaced, every other rule kept
  and said; a policy with no editors' group never written; `access.json` and `roles.json` not read, nothing written here.
- **What the store reads beside the page** (`roles.served()`, `site/roles.json`): `{ by: "groups", claim, groups: { <SHA-256 of the
  group's name, lower case>: role } }`; never a group's name or an address in clear. Without groups the page's block, as before.
- **The role from the verified token alone** (`roleOf` in `functions/api/store.js`): the claim at the token's top or under `custom`,
  each entry a text or an object's `name` or `id`, compared lower case; an editors' group makes an editor; any other group, no known
  group or no groups, a viewer. With groups and the host's two settings of PF0 not set, every save is refused (503, in words) and the
  page is told "viewer": nobody is taken for an editor by a header. `maySave` and the page's question ask the same `roleOf`.
- **The page gets its own role only**: its block `ro-data` with groups is `{ by: "groups", on: true }`, no list; it asks
  `GET /api/store?who=1` (`whoAsk`, answered before the store's binding is looked at, reading nothing of the store) and takes
  `{ ok, you, role, by }`; it shows a viewer's tools until the answer comes and redraws when an answer comes after the 1.2 seconds'
  wait (`templates/shell/shared.js`). Without groups the page asks the sign-in's identity and reads its lists, as before.
- **No row of the core table**: roles are the store's lock, not a capability of a surface; Admin Control never switches a lock off.
- **The checks**: `tests/test_access.py` (`Groups`), `tests/test_roles.py`, `tools/check-store.mjs` (a viewer's save refused and an
  editor's kept by group, a token with no known group, the fallback to the lists, `?who=1`), the walk's Teamwork block (the page asks
  its role and holds no list); the load test's scenario 6 prepared in `tools/load/roles.md`, not run (observation 340: "Once at the end").

## A new company (step SC-co, 19 December 2026; the owner's observation 340, companies: "Project per company")
- **One host project per company, made by a script**: `engine/host.py`, run as `python3 -m engine host <settings.json> [--out <folder>]
  [--dry-run]` (standard library only). From one company's settings file it writes, into a folder of its own (by default
  `.hosts/<project>/`, not kept in the repository): `site/` (the page and its script files, the manifest, the worker, the icons,
  `roles.json`, `assistant.json`, `_headers`: `engine/build/portal.py` `elsewhere`), `functions/` and `objects/` as this repository
  has them (the Worker under the company's own name), `wrangler.toml` (the project's name, `site/` served, the bindings `DTC_STORE`,
  `STORE_OBJECTS`, `STORE_FILES`, the sign-in's two plain settings empty), `signin/application.json`, `host.json` (every name at the
  host) and `HOST-STEPS.md` (the host steps in plain words). A dry run lists what it would make and writes nothing.
- **It never calls the host and never holds a secret**: a value that looks like one, in the settings or in what would be written,
  stops it before anything is written; the ids the host gives are placeholders the steps say to replace; the assistant's key is typed
  at the host's prompt only.
- **Each company's data apart**: `"data"` names the company's own data folder and `"roles"` its own roles file (paths from the
  repository's root, or absolute); with no data named the company is built empty, never from this repository's `data/` (refused for
  another company); the land's outlines are nobody's data. `"host"` gives the names at the host (`project`, `store`, `objects`,
  `files`, `signin`), else they are made from the company's short name; each is lower case letters, digits and hyphens.
- **Fences**: the sign-in policy's contents are SC-sign's (`signin/policy.json`, reserved, never written by the script).
- **Checks**: `tests/test_host.py` builds two test companies (`tests/companies/`, invented) and proves that no name, figure, name at
  the host or reader of one is in the other's folder, nor anything of this repository's own data or roles; the refusals; the dry run.
- **A company with directory groups (step T172, 19 December 2026; SC-sign's decision 4655)**: with `signin` in the company's settings
  its host folder's `site/roles.json` is `roles.served()`, as the main build writes it: each group's name as its SHA-256 with its role
  and the token's claim, never a name and never the company's lists (without it the store refused every save, 503); `HOST-STEPS.md`
  then says the groups step (7b: the directory connected to the sign-in, the groups in the token's claim, step 7's two settings
  needed before anyone can save); a `signin` the rule refuses stops the script in words. Without groups everything as before
  (`tests/test_host.py`).

## The store reads a logo by the logo's one rule (step TH-E, 22 December 2026; observation 468; decision 5543)
- **One text in the page and the store** ("the logo's rule", `templates/filelook.js` and `functions/api/store.js`, held equal by
  `tests/test_doors.py`): a theme's logos are kept as the rule writes them again (`logoKept`), and those kept before are served by it; a GIF
  is kept too. Change the two together.

## The example's rows are full (step FX29, 24 December 2026; decision 5913)
- **Every row of every tab of the example's dashboards adds up to the twelve columns** and reads in order: the figures of the year, the comparison, the detail. The rows are values,
  `sample/brenvo/build/rows.json` (a dashboard's title, its tabs, each row's tiles with their widths), laid in every saved view by `tools/make-example.py`; a place set by hand on
  such a tab is let go; a text tile nobody wrote in leaves. No chart, sentence or figure is changed. `tests/test_example_rows.py` holds it (every dashboard, How to too since step BU1).
- **What a note of the example says to press is in the app under that name (step BU1, 24 December 2026)**: How to's notes named the window and the option rows as they
  stood before steps AC1 and EN7 ("A new chart", "Deeper", "In words"). `tools/make-example.py` brings them to today by rule: `WORDS` for a sentence, `NAMES` for a row of a
  chart's card (by the chart's form where the forms differ). Two checks hold them: `tests/test_example_rows.py` (each piece of a way is a text of the page's code; a form is chosen
  in Create a chart alone) and the walk's block "BU1: a step the example's notes name is the app's" (each chart of How to chosen, its note read against its own panel). Whoever
  renames an option adds the old and the new name to `NAMES`.
- **A row that moves to another card is brought to the notes in the step that moves it (step WK-A, the full walk's fault A5, point F355; decision
  10043)**: steps GF1 and PT1 moved rows and left the notes behind, so four charts of How to sent the reader to nine names their cards no longer had: a
  Big figure's "Target or limit" (it is the card Goal, "The goal"), and three pivot tables' "By", "Split into columns by", "Largest only" and "Show
  figures as" (a pivot's fields are laid in its cards Fields and Where they stand; the part in hand says "Keep" and "Show it as"). `NAMES` renames a row
  within its card; a row that changes its card is an exact piece of `WORDS`, the whole run of the note's steps and what stands in its place, so the
  example made again from itself gives the same bytes. A step that moves a row of a chart's card runs the walk's block "BU1: a step the example's
  notes name is the app's" and adds the piece; the example is then made again (`python3 tools/make-example.py sample/brenvo/example.json.gz`) and the
  build copies it.
