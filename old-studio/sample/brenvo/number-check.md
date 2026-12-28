# The number check of the dashboards (16 December 2026)

The owner: "Make sure numbers are perfect, there is no mismatch." Chosen: "Every tile against files". The check is read only; the
fixes below were chosen by the owner ("Fix all as listed") and made by clicks (parts `numfix`, `numexec`, `numrate`, `numshots` of
`build/all-dashboards.js`, the code in `build/numfix.js`). **All nine are done**; the check run again on the new backup: 322 of
322 tiles agree, both finance pages hold a revenue budget of 150,000,000 for 2026.

## How it was checked
1. **The app's reading of the files**: every figure column of the eight files added up from the workbooks and from what the app
   holds (the backup's data sets): all 52 totals agree to the cent.
2. **Every tile against the files**: `build/audit-tiles.js` puts the backup back in the app and asks each tile of every saved view
   what it counts; the same figure is worked out again from the data, apart from the app (its filters, sum or average, a share of
   another measure). **322 of 364 tile settings worked out again: all 322 agree.** The other 42 (a calculation, a measure per
   another, a figure of the page's own) were read one by one; those with a figure in a title or note are in the list below.
3. **The pasted and typed figures** (Executive overview, Targets for 2027) against the files.
4. **Every figure written by hand** in a title, a note or a text tile, against the files.

## What does not agree, and its fix
| # | Dashboard | Where | What it says | What the files say | Fix |
|---|---|---|---|---|---|
| 1 | Finance, Finance by department | finance.xlsx's revenue budget for 2026 | 156.3 million | the plan is 150 million (Sales, the How to, the budget file, the deck) | The owner chose "150 m everywhere": the file's 2026 revenue budget scaled to 150,000,000 (each month's share kept), brought in again as a newer file |
| 2 | Finance | Note of "Revenue against budget, by quarter" | "Q2 reached 87% of its revenue budget: 36.8 million against 42.3. Q3 was 0.9 million above it." | with 150 million: Q2 36.8 against 40.6 (91%); Q3 3.1 million above | Note rewritten with the new figures |
| 3 | Finance | "Revenue 2026 as a share of its budget" | 96.7 | 100.7 with 150 million | Follows from 1 (no change to the tile) |
| 4 | Production | The page's own measure "Defect rate" | defects divided by **units planned**: Q2 2026 4.8%, Q4 1.7%, by line 3.0% | the note, the title "Defects per bicycle built", the Executive overview and the story count defects per **bicycle built**: Q2 5.7%, Q4 1.7%, the year 3.2% | The measure set to Defects divided by Units built; its tiles and the red alert follow (Q2: 5.7, over its limit of 3) |
| 5 | Marketing | "Orders for each euro spent, Q1 2026", "Q2 2026", "Q4 2026", "Orders for each euro spent, by channel, 2026" | 23.1, 10.5, 24.3, 16.3 "orders for a euro" | the tiles count **revenue from orders** for each euro spent (23.1 euros of revenue for a euro); orders per euro would be 0.005 | Titles and the measure's own name set to "Revenue for each euro spent" |
| 6 | People | Note of "Joined and left, month by month" | "85 people hired at Plant 2" in July and August | 94 joined Plant 2 Wrocław in July and August 2026 (all in Production) | Note: 94 |
| 7 | People | Title "Headcount, month by month: 1,077 to 1,185 in 2026" | 1,077 is December 2025 | January 2026: 1,085; December 2026: 1,185 | Title: "1,085 to 1,185 in 2026" |
| 8 | Targets for 2027 | "Online share of sales (%)": 2026 = 31 | the year 2026: 27.4%; 31% is the fourth quarter (30.7%) | Name: "Online share of sales, fourth quarter (%)" |
| 9 | Targets for 2027 | "Battery suppliers on contract": 2026 = 1, target 2 | two battery suppliers delivered in 2026 (the second from July) | The owner chose "Battery on time instead": Battery deliveries on time (%), 82.4 in 2026, target 98 |

## What agrees (checked, no change)
- Revenue 127.4 → 151.1 million (+17.7%); by quarter +12%, +3%, +24%, +30%; online 22% → 31% by the fourth quarter; gross
  profit share 35% → 34%; finance's revenue each month equals the sales orders of that month (all 24 months).
- The Executive overview's 48 pasted figures (revenue, bicycles built, defect rate, tickets, rating, headcount, eight quarters).
- Days to deliver 9 → 29.7 in May; tickets 3,397 in July (three times January's 1,118), 1,561 in October; rating 3.9 in July;
  May 2026 output 2,856 of 3,661 planned (78%); battery suppliers 9 to 20 days late, 6.3% rejected in May and June; joined 243 and
  left 133 in 2026, attrition 12% against 16%; parts per bicycle by plant (1,276 and 1,140 euros); the How to's notes.

## Also done with the fixes
- Production's saved measure "Defect rate" kept again (Named measure > Keep it) from a tile that divides by Units built, so a
  user who picks it gets the tiles' rate.
- The Executive overview's live tiles of Finance, People and Marketing removed and shown again (a live tile keeps its settings of
  the day it was sent), on the first tab, the quarters in date order.

## App faults seen in the new screenshots (for the consolidated list)
- Finance, "Revenue, second quarter 2026, of its budget": 90.7 is drawn green although it is under its target of 95 (the alert
  band and the tile's red edge say red).
- Finance, "Revenue 2026 month by month, set against the plan of 150 million": April to June, under the plan, drawn green
  (fault 14, waiting for NF6).

## Left in the backup, not a figure
- The arrangement of the deleted "How to, part 2" page (two saved views, 38 tiles) is still in the backup; no page shows it and
  no control removes it (sent to the coordinator with the consolidated list).
