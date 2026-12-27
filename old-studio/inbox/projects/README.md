# Project plan: put the new file here

Put the project plan in this folder (on GitHub: **Add file > Upload files**, then **Commit changes** to `main`).

## The file's name

- Any name is fine, for example `Projects.xlsx` or `Plan_2026.csv`.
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

- **Project Name**
- **Eole ID** (the project's ID)

Without those two the file is refused. One row per project and person. In a workbook with several sheets, the sheet that
has both columns is the one read.

Used when present (other names for these columns are understood):

- Start Date, End Date (they decide whether a project is in progress, completed or not started)
- SESAID, Name, Expertise, Country, Region, CoE, Application
- Planned Cost (kept, but not shown for now)

## What does not matter

- The order of the columns, extra columns, and title lines above the header.
- Figures written 1,234.50 or 1.234,50, with a currency sign or in brackets.
- Whether the text is saved as UTF-8, UTF-16 or Windows-1252.
- A row without a project name is left out.
- An Eole ID that is empty or TBD is "no project ID yet"; a person named TBD is an open position.
- **Eole ID = the chargeback's Work ID** (a bare number such as 002847 matches every Work ID DTC_002847_...), and
  **SESAID = the chargeback's SESAID**: the project's cost is the chargeback lines where both match.

## What happens

- A new file **replaces** all the project plan. It is never added to what was there.
- A job reads the file a few minutes after it arrives (it also runs once a night) and republishes the app.
- If the file cannot be read, the job fails with the reason (GitHub sends an email) and the app stays as it was.
- The same file can also be uploaded in the app: open Ops KPIs (Americas), Projects, and use the Upload icon in the top bar. That changes it only for the person who
  uploads it, in their browser; a file put here changes it for everyone.
