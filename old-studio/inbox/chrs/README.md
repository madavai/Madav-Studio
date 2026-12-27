# CHRs: put the new file here

Put the list of change requests (CHRs) in this folder (on GitHub: **Add file > Upload files**, then **Commit changes** to `main`).

## The file's name

- Any name is fine, for example `CHR.xlsx` or `CHRs_Nov2026.csv`.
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

- **No** (the CHR's number)
- **Deployed Date**

Without those two columns the file is refused. One row per CHR.

Used when present (other names for these columns are understood):

- Region, GSC ID, CHR Details, Domain, System, Consultant, Country
- Developer, Integration, FBP, HFM Code, CC
- Effort(Days), Effort(€)

## What does not matter

- The order of the columns, extra columns, and title lines above the header.
- Figures written 1,234.50 or 1.234,50, with a currency sign or in brackets.
- Whether the text is saved as UTF-8, UTF-16 or Windows-1252.
- A row without a number is left out; a number that comes twice is one CHR (the first row).
- A CHR counts in the month of its Deployed Date. A CHR with no date is kept and shown as not deployed yet.
- Dates written any way: a spreadsheet date, 15/01/2026, 2026-01-15.

## What happens

- A new file **replaces** all the CHR data. It is never added to what was there.
- A job reads the file a few minutes after it arrives (it also runs once a night) and republishes the app.
- If the file cannot be read, the job fails with the reason (GitHub sends an email) and the app stays as it was.
- The same file can also be uploaded in the app: open Ops KPIs (Americas), CHRs, and use the Upload icon in the top bar. That changes it only for the person who
  uploads it, in their browser; a file put here changes it for everyone.
