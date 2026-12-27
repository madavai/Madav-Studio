# NW1, the record: Save as leaves the code; one New screen with its ways on top

Built from `docs/briefs/NW1.md` (observations 489 and 486) on `claude/s17-NW1`. Decisions from 5825:
`docs/adr/5825-save-as-out-and-one-new-screen.md`.

## 1. The list: what hangs on Save as, and where it goes
The line between the two: **what is saved from a presentation, a slide, a dashboard or a tab of one's own is Save as and leaves; what comes
from a file (Bring your own template, Upload) or from the company stays**, as the owner said of those two ("Don't change anything on this").

| What | Where it stands | Where it goes |
|---|---|---|
| The tool on a dashboard's title row | `views/sheet.js` `#sheet-tpl` | out |
| The tool on both editing screens | `editor/ends.js` `#ed-saveas` (`dashActs`, `slideActs`), `saveAsOn` | out |
| The line in a document's three dots on the home | `views/home.js`, row `template` | out |
| Its window and what it opens | `shell/templates.js`: `tpSaveAs`, `tpSaveDeck`, `tpSaveDash`, `tpSaveDoc`, `tpCanSave`, `tlSave`; `shell/languages.js`: `slAsLayout` | out |
| A presentation or a dashboard read as a template | `gallery.js` `fromSlides` (as an export), `fromTiles`, `tpLookBack`; `views/lib/kpihost.js` `abstract`; the engine's `shape` (`widgets/reading.js`) | out, where no other caller is left |
| A tab's layouts | `portal.tab-layouts` (`tlAll`, `tlRead`, `tlKeep`), "+ From a layout" on a dashboard's tabs (`widgets/kpi.js`), the engine's `tabShape`, `tabFrom`, `again` | out |
| A slide's layouts | `portal.slide-layouts` (`slLays`, `slLayAll`, `slLayKeep`), "Your layouts" where a slide is added, the workspace's part `layouts` | out |
| "Keep this layout as a template" under a dashboard's Saved views, a second way to the same (found while looking for callers) | `widgets/svpanel.js`, `widgets/heads.js` (`wg-vtpl`), `styles/portal.css` | out |
| Dashboard templates | the saved ones in `portal.templates`, their cards and their page (`tpMap`, `tpWords`, `use`, `askOf`) | out: a dashboard starts blank, from a data source or from dashboards |
| The core table's row `saveas` with its two switches, `dash:saveas`, `deck:saveas` | `register.json` | out; a switch kept there before decides nothing |
| Help | the entry `save-as`, the entries that name saved templates or layouts | out, or in today's words |
| Words | `shell/languages.js` | out where nothing says them any more |
| The example's template "Budget review" | `sample/brenvo/example.json.gz` (`templates`), `build/finance-dashboard.js` | out, by a rule of `tools/make-example.py` |
| The walk, the component checks | the blocks that save, start from a saved template or a layout | brought to what stands |

**What stays, and why**
| What | Why |
|---|---|
| A dashboard or a presentation made from a template | its own record keeps what it needs (`tpl` of a data record; a presentation's slides are its own): `gallery.js` `clean` and `kpiHost.fill` read it as before |
| Bring your own template: a slide file, a template file, a pasted description | not Save as; what it brings is kept in `portal.templates` as before, and stands under that way |
| Upload's "Keep its layouts as a template" | it makes a template from a FILE, not from a document of one's own |
| The company's presentation templates (its folder, the shared store) | not Save as |
| "Make my own from this" (Remix) | not Save as: it opens From an existing dashboard with every tile ticked |

## 2. What was kept before
- A slide's layouts: a calm word where a slide is added, once. A tab's layouts and a dashboard's templates: the same where a dashboard is started (`tpLeft`; that it was said: `portal.saveas-said`).
- **Nothing of it is deleted** (the coordinator's answer): `portal.slide-layouts`, `portal.tab-layouts` and the dashboards' entries of `portal.templates` stay in the browser and in a backup, and nothing reads them.
  The shared store takes no new dashboard's template and carries one it holds over at every save.
- A presentation's templates stay under Bring your own template: one saved and one brought from a file are the same record.
- A dashboard's template in a file, the company's folder or the shared store: left out, and said. A dashboard made from one keeps its `tpl`.
- A switch `saveas` kept in Admin Control decides nothing and is dropped by the table's own cleaner.

## 3. The New screen
`tpOpen` (`templates/shell/templates.js`), drawn from the table `UNDER` (a way's part under the ways, by `kind:way`). Where to try it: the home, New, then each of the
four lines but Create with Madav and New data source (that line keeps its own window, "the home's New keeps its menu of four lines"); a data source on the same screen by its key Data
sources, or by New data source where there is none yet; New slide on a presentation's page (Blank, Empty white, From a template where one is kept).

| | Ways (the one chosen as it opens in bold) |
|---|---|
| A dashboard | Blank dashboard · **From a data source** · From an existing dashboard |
| A presentation | Blank presentation · Upload · Bring your own template · **From an existing presentation** (Blank where there is none) |
| A data source | **Upload** · Blank data source · From an existing data source |

## 4. The data build's files: nothing changed, for its coordinator to clean when it is there
`templates/shell/documents.js`: `pgAsk(id, into, tpl, title)` and `brOpen`'s `tpl`, `tpUsed(tpl)` and its words "Laid out as the template" and "Proposed by the template": no caller
hands a template any more. `kpiHost.fill` stays, read for a dashboard made from one before.

## 5. Sizes
Before the first screen: 6,267.4 KB on main (346f66f), 6,257.1 KB here; the ceiling 6,430 is untouched.

## 6. The slides to pick, as they really look
A small slide is drawn everywhere in the app with a chart's sign in the place of a live chart (it is drawn once and kept). Here the owner asked for them "with its slides as they really look":
`PORTAL.canvas.mini` takes `chart`, the place's own drawing of a live chart, and the New screen gives the engine's (`farNode`), in the slide's colours, as it comes into view.

## 7. Screens of narrow windows
Under 1,240 px four ways keep their icon and name, their small line goes; under 1,000 px two to a row; on a phone one to a row, what the way offers under them, the card at the right last.

## 8. Checks (23 December 2026)
- The whole unit suite once, on 78fda21 (main taken in at #903): 732 tests, 106 component checks; three failed: `test_panel_rows` and `test_menu` (each named what left with Save as; mended and passed since),
  `test_names` (a word in main's `docs/briefs/FV2.md`; it passes with main as it is now). After the last merge of main: the modules and component checks of the files touched again.
- The walk's block "NW1": 17 points, on both pages. On both pages also "Save as left the app" 2, "templates: a presentation from one" 8, "Bring your own template" 6, a slide of one's own 9, your documents 7,
  Slide files as templates 8. On the test page: EN2 38, EN3 56, EN6 25, OL-SD 14, AF-A 8, DA3d2 12, DA3d3 13, DA3c3 13, FX21 14, PT1 7, N12 10, N13 14, R2 7, R4 9, S12b 13 and 16, S12d 12, DA4i 21, NE1 16,
  EN9 41, Every way a slide is made 8.
- Fails on main too: N3's "a figure of the Add a KPI window has less and more".
- Not run: the full walk (never a worker's).
- Seen at 1440, 1024 and 390, light and dark, in English, French and Spanish.
