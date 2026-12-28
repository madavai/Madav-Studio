"""One workbook holding Brenvo's two people files as two sheets, as an HR system hands them out: sample/brenvo/files/people.xlsx
(a person a row) and sample/brenvo/files/people-by-month.xlsx (a person a month), their rows and columns unchanged.
python3 sample/brenvo/build/make-people-workbook.py -> sample/brenvo/build/people-2026.xlsx (the same bytes every time)."""
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent.parent


def main():
    spec = importlib.util.spec_from_file_location("make_fictional", str(ROOT / "tools" / "make-fictional.py"))
    fic = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(fic)
    sheets = []
    for name, file in (("People by month", "people-by-month.xlsx"), ("People", "people.xlsx")):
        rows = fic.read_xlsx(ROOT / "sample" / "brenvo" / "files" / file)
        cols = list(rows[0].keys())
        sheets.append((name, [cols] + [[r[c] for c in cols] for r in rows]))
        print(name, len(rows), "rows")
    (HERE / "people-2026.xlsx").write_bytes(fic.workbook(sheets))


if __name__ == "__main__":
    main()
