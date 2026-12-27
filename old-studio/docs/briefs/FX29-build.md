# FX29, the record: the walk's red blocks, a home tile that says something, the example's rows

Built from `docs/briefs/FX29.md` on `claude/s17-FX29`, on CL8's joined head. Decisions 5910 to 5914.

## 1. The walk's blocks that were red on 57b4ce7c

| Block | Who was behind | Proof | What was done |
|---|---|---|---|
| The front page's band | the check, mended on main before this step | AC1 (#1011) hushes the start's own message that stood where "Saved" is read; 11 of 13 on 57b4ce7c, 12 of 12 on 68aa9e72 | nothing left to do |
| The editing screen's frame | the check, mended on main before this step | the last chips fold into More where they do not fit (WF5, decision 4865); 33 of 35 on 57b4ce7c, 34 of 34 on 68aa9e72 | nothing left to do |
| Scatter and bubble (SB) | the check | CL6, decision 5719: a scorecard folds by its own tile's width, four columns at 480 and three on a phone; it asked for three at both | the check asks for four and three, and that the bar is gone at both |
| FX2 | the check | CL7, decision 5721: a figure and a gauge past a budget keep the tile's own colour; the months and the bars stay red | the check asks that neither turns red, in the app and in the file |
| DK1 | the app | two French patterns for the one sentence "1 of 23 columns"; the later one of the table's words came first and said "1 colonnes sur 23" | one pattern is left, "1 sur 23 colonnes", with thousands |
| The panel as cards | the check, and a word said two ways | ER1 (#966) gave the table's cards "À gauche", the same key as the panel's "Gauche": what one read hung on which script came last | the panel's own entry says "À gauche" beside "À droite" too; the check asks for the three |
| Tables on a slide | the check | XH1 (#996) put Paste only in the cells' menu; the three red checks counted its lines | the data build's, in #1034; nothing of it here |

## 2. A home tile
| | Its cause | What was done |
|---|---|---|
| The bars name order numbers | `PORTAL.sources.brief` took the first grouping of the file, whatever it holds | the first grouping whose values are few and repeat, else twelve months, else none (`PORTAL.inserts.first`; the rule `late` had three copies in `kpihost.js` and `documents.js`, one is left) |
| A large figure no tile shows | the first column that is added up | the first tile's own (`PORTAL.homeplan.lead`), from a summary that holds each figure |
| A summary kept before would have stayed for ever | the store writes a summary only where none is kept | it writes over one it no longer reads (`templates/ingest.js`, one line; found by the walk's block) |
| The loose dot | `figure()` wrote its dot before looking for what follows | only where something follows |

On the example, before and after: How to, Sales "Units" by SO-… to "Revenue (EUR)" by Germany, Netherlands, France; People by P1… to its sites; People roster "Yearly salary (EUR) 36.0M" by
person numbers to "1,473 rows" by site; Suppliers by DL-… to "18,153 rows" by supplier; Service by ticket numbers to "38,698 rows" by country; Finance "Budget (EUR)" to "Actual (EUR)".
The home's Download holds presentations alone, so no dashboard's tile stands in a downloaded file.

## 3. Left over from NW1
`templates/shell/documents.js`: `pgAsk`'s `tpl` and `title`, `brOpen`'s `tpl` and what hung on it (the lede, the heading, the proposals from a template, its mark on the dashboard), with
two sentences of `languages.js`. Proof: `pgAsk` has one caller (`templates/shell/templates.js`, two arguments), `brOpen` two (`pgAsk`, `bringSource`, which gave null). `kpiHost.fill` stays: a dashboard made
from a template before is laid by it. `tests/test_dashreads.py` asks the same of the second argument now.

## 4. "Upload a slide file" in French
The field grew with its words (a grid column with no lower bound): its rule for a phone (`minmax(0,1fr)`) holds everywhere now, and the words fit whole: "Importer le fichier", "Subir diapositivas". Every file's button of a
panel stays inside in any language.

## 5. The example's rows
Measured at 1440 on every tab: Executive overview, Marketing, Service, Sales, Targets for 2027 and Finance by department had open rows; Finance, Production, Suppliers, People and People roster had none. `sample/brenvo/build/rows.json`
names the rows, `tools/make-example.py` lays them. How to is step BU1's. An empty text tile left Marketing ("Write a text.").

## Seen, not touched
- Marketing's first sentence is cut in the example itself: "Each euro of the flagship's launch brought 23 euros of orders. The spring spent".
- In French "26,475 rows from people-2026.xlsx" after a figure's name stays English; without a name it is said in French. As before this step.
- `docs/reference/kpi.md` still says a figure, a gauge and a bullet past a budget wear the red (step FX2); step CL7 took that out (decision 5721). The budget leaves with BU1.
- `templates/tcards.js` says "Left" a second time, now in the same words.
