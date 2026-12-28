"""The small workbook the annual review brings in as a table (slide 6): revenue by product, 2025 and 2026, in thousands of euros,
summed from sample/brenvo/files/sales-orders.xlsx by fixed rules. python3 sample/brenvo/build/make-products-sheet.py
-> sample/brenvo/build/products-2025-2026.xlsx (the same bytes every time)."""
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent.parent


def _load(name, file):
    spec = importlib.util.spec_from_file_location(name, str(ROOT / "tools" / file))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    fic = _load("make_fictional", "make-fictional.py")
    rows = fic.read_xlsx(ROOT / "sample" / "brenvo" / "files" / "sales-orders.xlsx")
    tot, line = {}, {}
    for r in rows:
        p, y = r["Product"], str(r["Order date"])[:4]
        tot.setdefault(p, {"2025": 0.0, "2026": 0.0})[y] += r["Revenue (EUR)"] or 0
        line[p] = r["Product line"]
    order = sorted(tot)  # by name, as an export lists them: the slide sorts them
    out = [["Product", "Line", "2025", "2026"]] + [[p, line[p], round(tot[p]["2025"] / 1000), round(tot[p]["2026"] / 1000)] for p in order]
    (HERE / "products-2025-2026.xlsx").write_bytes(fic.workbook([("Revenue by product (k EUR)", out)]))
    for r in out:
        print(r)


if __name__ == "__main__":
    main()
