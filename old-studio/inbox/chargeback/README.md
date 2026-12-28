# Chargeback data: put the new file here

Put the month's chargeback export in this folder (on GitHub: **Add file > Upload files**, then **Commit changes** to `main`).

## The file's name

- Any name is fine, for example `2026.xlsx` or `Chargeback_Oct2026.csv`.
- Two kinds of file are ignored: one called `README`, and any file whose name starts with a dot.
- If the folder holds several files, the one committed last is used and the others are not read. Old files may stay or be deleted.

## Formats that work

- spreadsheet `.xlsx`
- Text separated by commas, semicolons, tabs or bars (`.csv`, `.txt`, `.tsv`)
- JSON
- An HTML page that contains a table
- The stand-alone "Chargeback data" HTML page, as exported

**Old spreadsheet `.xls` does not work.** It is refused with a message that says why, and the app stays as it was. Save it as `.xlsx`
or CSV first.

## What the file must contain

- **The month** (a Month column, or Month and Year)
- **The amount** ("CB IN EUR")

Without those two the file is refused.

Used when present (other names for these columns are understood):

- Total Hours (including correction), Chargeback (lines marked No are left out)
- SESAID, Resource Name, Coe_BP, E Type, Employee Type, Location, Country
- Managerial Scope 3, Project Name, **Work ID** (what projects and tickets are matched on), Work Type
- **FPC/CostCenter** (the cost centre that is charged; the "Cost Center" column is used only when this one is missing)
- Vendor, Resource Manager, Business Finance Controller

## What does not matter

- The order of the columns, extra columns, and title lines above the header.
- Figures written 1,234.50 or 1.234,50, with a currency sign or in brackets.
- Whether the text is saved as UTF-8, UTF-16 or Windows-1252.
- A line without a month (a total, a note under the table) is left out.
- Months written any way: JAN with a Year column, 2026-10, Oct 2026, a date.

## What happens

- A new file **replaces** all the chargeback data. It is never added to what was there.
- A job reads the file a few minutes after it arrives (it also runs once a night) and republishes the app.
- If the file cannot be read, the job fails with the reason (GitHub sends an email) and the app stays as it was.
- The same file can also be uploaded in the app, with the Upload icon on the Chargeback, Projects or People page. That changes it only for the person who
  uploads it, in their browser; a file put here changes it for everyone.
