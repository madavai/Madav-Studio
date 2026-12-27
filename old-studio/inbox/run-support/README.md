# Run Support: put the new tickets file here

Put the tickets file in this folder (on GitHub: **Add file > Upload files**, then **Commit changes** to `main`).

## The file's name

- Any name is fine, for example `Incidents.xlsx` or `RunSupport_Dec2026.csv`.
- Two kinds of file are ignored: one called `README`, and any file whose name starts with a dot.
- If the folder holds several files, the one committed last is used and the others are not read. Old files may stay or be deleted.

## Formats that work

- spreadsheet `.xlsx`
- Text separated by commas, semicolons, tabs or bars (`.csv`, `.txt`, `.tsv`)
- JSON
- An HTML page that contains a table

**Old spreadsheet `.xls` does not work.** It is refused with a message that says why, and the app stays as it was. Save it as `.xlsx`
or CSV first.

## What the file must contain

- **Year**
- **Type** (Incident, Service Request, Bug Fix, FTCHR...)

Without those two the file is refused. One row per year, type, CoE and cluster, with the number of tickets in each month.

Used when present (other names for these columns are understood):

- CoE, Cluster
- **Work ID**: the chargeback's Work ID. The cost of a row comes from the chargeback lines that carry it; without it there is no cost.
- January to December (or Jan, Feb...). A missing or empty month counts as no tickets.

## What does not matter

- The order of the columns, extra columns, and title lines above the header.
- Figures written 1,234.50 or 1.234,50, with a currency sign or in brackets.
- Whether the text is saved as UTF-8, UTF-16 or Windows-1252.
- A row without a year (a total, a note) is left out.
- Two rows for the same year, type, CoE, cluster and Work ID are one: their months are added.

## What happens

- A new file **replaces** all the Run Support data. It is never added to what was there.
- A job reads the file a few minutes after it arrives (it also runs once a night) and republishes the app.
- If the file cannot be read, the job fails with the reason (GitHub sends an email) and the app stays as it was.
- The same file can also be uploaded in the app: open Ops KPIs (Americas), Run Support, and use the Upload icon in the top bar. That changes it only for the person who
  uploads it, in their browser; a file put here changes it for everyone.
