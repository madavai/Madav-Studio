# Brenvo: the fictional company's data, dashboards and deck

The owner's fictional showcase (Observation F1 in `docs/observations.md`), to replace the first company's real data once the
coordinator swaps it in. Kept on the branch `claude/fictional-data` only; nothing here is built into `site/` or read by the inbox.
Brenvo is an invented mid-size premium electric bicycle maker; the story is 2026 by quarter against 2025 (`storyline.md`).
Everything is invented: no real company, person, logo or product name.

## What is here
| Path | What it is |
|---|---|
| `storyline.md` | The story and its figures |
| `requirement.md` | The binding spec of the eight files: columns, figures, agreements between files |
| `files/*.xlsx` | The eight data files (sales orders, marketing, production, supplier deliveries, service tickets, people, people by month, finance), written by `tools/make-fictional.py`; `tools/check-fictional.mjs` reads them with the app's own reader |
| `number-check.md` | The number check of every tile against the files, and its nine fixes |
| `feature-matrix.md`, `not-offered.json` | Every chart type against its options: shown, taken but not drawn, refused by the window (tried by clicks on the How to) |
| `consolidated-list.md` | The one list of app observations sent to section 17's coordinator (17 December 2026) |
| `capabilities.md` | Every capability a user has today, with where the showcase shows it (192 of 288 shown) |
| `build/` | The scripts that make the dashboards and the deck through the app's own controls in a browser (`all-dashboards.js` runs them all), and the small workbooks they bring in |
| `example.json.gz` | The example every browser gets, kept by `tools/make-example.py`. The scripts and the tables above are the record of how it was made in December 2026: what has left the app since (the portal's own Budget and the charts set against it, step BU1; `docs/briefs/BU1-build.md`) stands in them and no longer in the example |
| `showcase/workspace-backup.json` | Everything made, in one file: restore it in the app with Settings > Restore |
| `showcase/<dashboard>/` | Screenshots of each dashboard (each tab; dark and phone width for the first) and its downloads |
| `showcase/premium-deck/` | The premium executive deck (a cover and 19 slides): the show slide by slide, the presentation file (also a slide per step), the PDF |
| `showcase/annual-review/` | The annual review deck (14 slides and an appendix): screenshots, the presentation file, a slide per step, the PDF |
| `templates/` | The first, older templates of the six built-in readers' files (kept; not used by the showcase) |

## Made with the app only
The dashboards: Sales, Production, Marketing, Suppliers, Service, People (and People roster), Finance (and Finance by
department), Executive overview, Targets for 2027. The decks: Annual performance review
2026, and Brenvo 2026: the year, and what we ask for 2027 (the premium executive deck). The app's example (`example.json.gz`)
holds the new deck only (the owner: "Replace the old presentation with the new presentation"); the annual review stays on the
branch `claude/fictional-data`. All are made with what a user of the studio can do; no hand-written page.

## Open
- `HANDOFF.md` holds the current open items; where this list differs, it wins.
- Not shown because of app faults (reported to the coordinator, 15 December): a dashboard as a presentation file, clicks on drawn shapes, sections in a presentation. (Scatter, bubble, the map, the budget comparison and the two-slider what-if are now shown on How to tiles.)
- The Executive overview's first tab has seven tiles shown live (Show on). A tile shown live keeps its settings from the day it
  was sent, and the panel offers no Order row for it: "Revenue against budget, by quarter" was sent again from Finance after its
  quarters were put in date order there.
- The backup holds one theme, Brenvo. Its activity keeps one line a new browser writes before Restore, naming the theme the app's
  built-in sample content gives it; no control clears the activity.
