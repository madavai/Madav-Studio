# People roster: put the new file here

Put the roster in this folder (on GitHub: **Add file > Upload files**, then **Commit changes** to `main`).

## The file's name

- Any name is fine, for example `People.xlsx` or `Roster_Dec2026.csv`.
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

- **The person's ID** (SESA)

Without it the file is refused. One row per person.

Used when present (other names for these columns are understood):

- Consultant (the name), CoE, Expertise, Type, Status, Country, Manager, Leader
- Joined, Left SE, Work Type

## What does not matter

- The order of the columns, extra columns, and title lines above the header.
- Figures written 1,234.50 or 1.234,50, with a currency sign or in brackets.
- Whether the text is saved as UTF-8, UTF-16 or Windows-1252.
- A row without an ID (an empty row, a total) is left out.
- An ID that comes twice is one person: the Active row is kept.
- The status decides whether someone is here, not the leave date.

## What happens

- A new file **replaces** all the Support team data. It is never added to what was there.
- A job reads the file a few minutes after it arrives (it also runs once a night) and republishes the app.
- If the file cannot be read, the job fails with the reason (GitHub sends an email) and the app stays as it was.
- The same file can also be uploaded in the app: open Ops KPIs (Americas), Support team, and use the Upload icon in the top bar. That changes it only for the person who
  uploads it, in their browser; a file put here changes it for everyone.
