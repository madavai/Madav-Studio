# FL2: the cases of sorting and filtering a data source's sheet, with their answers

Written 26 December 2026 by the step's worker, before any code, as `docs/briefs/FL2.md` asks. The answers are worked out by hand from the rows here, never by the app. Decisions 10171 to 10180.

## 1. Days (D39, B25)

Each amount is a power of two, so a sum says which rows were counted. The newest day is Thursday 2 January 2025.

| Row | Day | Amount | | Row | Day | Amount |
|---|---|---|---|---|---|---|
| 1 | 2024-01-31 | 1 | | 8 | 2024-12-30 (a Monday) | 128 |
| 2 | 2024-02-28 | 2 | | 9 | 2024-12-31 23:30 | 256 |
| 3 | 2024-02-29 | 4 | | 10 | 2025-01-01 | 512 |
| 4 | 2024-03-01 | 8 | | 11 | 2025-01-02 | 1,024 |
| 5 | 2024-11-30 | 16 | | 12 | n/a | 2,048 |
| 6 | 2024-12-01 | 32 | | 13 | (empty) | 4,096 |
| 7 | 2024-12-29 (a Sunday) | 64 | | 14 | TBC | 8,192 |

| Asked | From, to | Rows | Sum |
|---|---|---|---|
| the newest day ("Today" where it is today) | 2 Jan 2025 | 11 | 1,024 |
| the day before | 1 Jan 2025 | 10 | 512 |
| this week, from Monday, over the new year | 30 Dec to 2 Jan | 8 to 11 | 1,920 |
| last week | 23 to 29 Dec | 7 | 64 |
| last 7 days | 27 Dec to 2 Jan | 7 to 11 | 1,984 |
| this month | from 1 Jan | 10, 11 | 1,536 |
| last month | 1 to 31 Dec | 6 to 9 | 480 |
| last 3 months | from 1 Nov | 5 to 11 | 2,032 |
| this quarter | from 1 Jan | 10, 11 | 1,536 |
| last quarter | 1 Oct to 31 Dec | 5 to 9 | 496 |
| this year so far | from 1 Jan | 10, 11 | 1,536 |
| last year | 2024 | 1 to 9 | 511 |
| 29 Feb 2024 to 29 Feb 2024 | one day | 3 | 4 |
| 28 Feb to 1 Mar 2024 | | 2 to 4 | 14 |
| 31 Dec 2024 to 1 Jan 2025 | both ends, the hour too | 9, 10 | 768 |
| from 30 Dec 2024 | the other end open | 8 to 11 | 1,920 |
| to 29 Feb 2024 | the other end open | 1 to 3 | 7 |
| from 1 Jan 2025 to 31 Dec 2024 | the ends turned | 9, 10 | 768 |
| from 30 Feb 2024 | no such day | said, nothing changes | |

- Words and empty cells stand in no time and in no range; without a filter all 14 rows show, 16,383.
- A newer file adds 3 Feb 2025, 16,384: last month is January, 1,536, with nothing pressed; the range 31 Dec to 1 Jan stays 768.
- On a dashboard, a chart by month under 31 Dec to 1 Jan: December 256, January 512.
- Data that goes past today (a plan) is counted from today, as FL1's months are.
- A column of months alone: This month, Last month and so on, From and To by month; no day, no week, no calendar, and one line says it holds months.

## 2. Conditions (D38)

Names, each with an amount: Berlin 1, berlin-mitte 2, Bern 4, Köln 8, Koln 16, (empty) 32, Hamburg 64.

| Condition | Rows | Sum |
|---|---|---|
| begins with ber | Berlin, berlin-mitte, Bern | 7 |
| contains burg | Hamburg | 64 |
| ends with LN | Köln, Koln | 24 |
| ends with n | Berlin, Bern, Köln, Koln | 29 |
| does not contain ber | Köln, Koln, (empty), Hamburg | 120 |
| is empty | (empty) | 32 |

Figures: 100, -50, 0, (empty), n/a, 200, 200, 300. Their average is 750 / 6 = 125: the empty cell and the words are none of the six.

| Condition | Rows |
|---|---|
| at least 100 | 4 |
| at most 0 | 2 (-50, 0) |
| from 0 to 200 | 4 (100, 0, 200, 200) |
| from 200 to 0 | the same 4 |
| above average | 3 (200, 200, 300) |
| the 2 largest | 3: 300 and both 200, said as "3 with ties" |
| above average, with another filter that leaves 100, -50 and 0 | 1 (100; the average is 16.67) |

Per cents 12.5%, 25%, 50%, 100%: at least 25, typed as 25, leaves 3, in the view, in Edit and on a dashboard. Money $1,200.50, -$10, $0: at least 0 leaves 2. Top ten of 250,000 rows: ten rows, or those that tie with the tenth.

## 3. Several levels, and an order of one's own (D35, D36)

| Row | Priority | Region | Amount |
|---|---|---|---|
| 1 | Low | North | 5 |
| 2 | High | South | 7 |
| 3 | (empty) | North | 9 |
| 4 | Medium | North | (empty) |
| 5 | High | North | 7 |
| 6 | Low | North | 8 |
| 7 | High | North | 2 |

| Asked | The rows, top to bottom |
|---|---|
| Priority A to Z | 2 5 7 1 6 4 3 |
| Priority A to Z, then Amount largest first | 2 5 7 6 1 4 3 |
| Priority A to Z, then Region A to Z, then Amount smallest first | 7 5 2 1 6 4 3 |
| the last with Amount dragged to the first place, smallest first | 7 1 5 2 6 3 4 |
| Priority in my own order Low, Medium, High | 1 6 4 2 5 7 3 |
| the same turned round | 2 5 7 4 1 6 3 |
| Amount, smallest first | 7 1 2 5 6 3 4 |
| Amount, largest first | 3 6 2 5 1 7 4 |

- Rows that tie in every level stand in the file's order. An empty cell stands last in every level, up and down.
- A newer file brings Urgent: it stands after High and before the empty one, and one line says that it is new in this order.
- Mon, Tue, Wed ... and Jan, Feb ... are offered as they follow one another, to be dragged on from there.
- The list of a filter of Priority: Low, Medium, High, (empty).

## 4. Colour, one value, kept, named (D40, D41)

- The colours a column wears are asked of what its cells show: a colour set by hand and one by a rule alike. Two red rows, one green, four plain: only red 2; red to the top, the other five in the order they had.
- Only this value on a cell: that value ticked alone in its column, every other filter left; on a figure from it to it; on a day that day; on an empty cell the empty ones.
- After a reload: the same filters, the same levels, the same rows. A column gone from a newer file: its filter is let go and said. Two named views, the one opened shows its own rows; saving under a name that exists asks first.
- A dashboard on the source shows the same figures before and after all of it.

## 5. What holds for all of them

- An order or a filter to look at changes no figure, no formula and no address (F691). `=SUM(B2:C4)` says 52 under any of them.
- 250,000 rows: a filter passes over a column once, a sort alone over no filter again; held by counts.
- What was kept before opens as it was: a sheet's own filter (values, two ends, months), a dashboard's filters, figure for figure.
