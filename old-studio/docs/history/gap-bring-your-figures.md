# Measuring the gap: three raw files against Chargeback (piece 4)

The plan for piece 4 ("Bring your figures") asked for two or three raw spreadsheet files the portal has never seen, put through
"Bring your figures" side by side with Chargeback. Wherever the result read plainer than Chargeback, a fixed rule was missing.
Each missing rule was written into the reader (`anyRead` in `templates/ingest.js`) or into the dashboard built at once
(`auto` in `templates/views/lib/kpihost.js`). No model is involved, and no file's name or company is named in a rule.

The files are written by `tools/make-raw.py <folder>` with figures from a fixed rule, never at random. The walkthrough uses
them too (block "Bring your figures").

| File | What it is like |
|---|---|
| `costs.xlsx` | A cost report: two title lines, the months written across the columns, a full-year column, a sub-total under each cost centre, an empty grand total, a note under the table, some figures written as text with thousands separators |
| `service-desk.xlsx` | A service desk's export: a line saying who exported it, a ticket ID on every row, two dates as a spreadsheet file day numbers (Created, Resolved), hours to resolve, an SLA rate as 0 or 100, a satisfaction score from 1 to 5 |
| `sales.xlsx` | A sales list: two title lines, dates written day first as text, prices and amounts with a euro sign, a discount in percent, a grand total row |

## What was plainer, and the rule that now closes it

| File | Plainer than Chargeback | The fixed rule added |
|---|---|---|
| costs | "Plant Lyon total" stood as a cost centre beside the plants, and every figure counted twice | A row whose name ends in "total" (or starts with "Grand total", "Sub-total") adds up the others and is left out, as "Total" alone already was |
| costs | A lone "Rows" figure led beside the cost (a row of a cost report is no thing) | The count of rows leads only when each row is a thing (see below) or nothing else can lead |
| service desk | "Resolved", a second date, was added up as a figure (10 million) and led the page | The first column of dates is the month; another column of dates is left out ("a second date: the first is the month"); its kind can be chosen in the window |
| service desk | The window showed dates as a spreadsheet file day numbers (46023) | A column read as dates shows its months in the window (2026-01) |
| service desk | Hours to resolve were added up (8,690 hours) | A figure that is a time per row (hours to, days to, duration, lead time, age) is averaged, as a share or a score already was |
| service desk | Nothing counted tickets; the table listed each ticket with a figure of 1 | A column named "… ID" (or number, code, ref) with a value of its own on nine rows in ten makes each row a thing: the count is named after it ("Tickets") and leads when no figure says money, more averaged figures fill the lead row, and the table shows the first two groupings together instead of one line per ID |
| sales | "Unit price" was added up and led, as its name says money | A price (unit price, price per, unit cost) is averaged; the amount then leads |
| all | The lead figures showed the trend but not the change on the month before (the owner's choice for this piece) | A trend figure can say the latest month on the one before (`chg` in the description; the dashboard built at once asks for it) |

## What still differs from Chargeback, on purpose

- Chargeback's own drawings (the summary slide, cost per hour, who started and stopped charging) are written for its data;
  a file of any shape gets the engine's forms, which every page has.
- A file's names stay as written (the reader never renames a column), and a name in English stays English in French or Spanish.
- A file of figures alone, with nothing to group by, is still refused in words.

The screenshots of each step are not kept in the repository; the walkthrough checks every rule above.
