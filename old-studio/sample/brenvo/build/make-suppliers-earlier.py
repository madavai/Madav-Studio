"""The supplier deliveries as they stood at the end of November 2026: the same file (sample/brenvo/files/supplier-deliveries.xlsx),
its rows of December 2026 left out, its columns and their order unchanged. The Suppliers dashboard is first made from this copy and
then given the full file with Newer file, as a user does when the month closes. python3 sample/brenvo/build/make-suppliers-earlier.py
-> sample/brenvo/build/supplier-deliveries-to-november-2026.xlsx (the same bytes every time)."""
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent.parent


def main():
    spec = importlib.util.spec_from_file_location("make_fictional", str(ROOT / "tools" / "make-fictional.py"))
    fic = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(fic)
    rows = fic.read_xlsx(ROOT / "sample" / "brenvo" / "files" / "supplier-deliveries.xlsx")
    cols = list(rows[0].keys())
    kept = [r for r in rows if str(r["Delivery date"]) < "2026-12-01"]
    out = [cols] + [[r[c] for c in cols] for r in kept]
    (HERE / "supplier-deliveries-to-november-2026.xlsx").write_bytes(fic.workbook([("Supplier deliveries", out)]))
    print(len(rows), "rows in the full file,", len(kept), "to the end of November 2026")


if __name__ == "__main__":
    main()
