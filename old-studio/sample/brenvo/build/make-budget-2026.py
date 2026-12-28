"""The revenue plan of 2026 as a budget file the app's Upload data takes: a month on each row, its line (Revenue) and its Budget. The year's plan is the
150 million euros the annual review and the Sales dashboard name; it is spread over the twelve months as finance.xlsx spreads its own
revenue budget for 2026 (the Budget (EUR) of the account group Revenue, month by month), each month's share kept, the total scaled to
150,000,000 and rounded to whole euros (the last month takes the rounding). python3 sample/brenvo/build/make-budget-2026.py
-> sample/brenvo/build/revenue-plan-2026.xlsx (the same bytes every time)."""
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent.parent
PLAN = 150_000_000


def main():
    spec = importlib.util.spec_from_file_location("make_fictional", str(ROOT / "tools" / "make-fictional.py"))
    fic = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(fic)
    rows = fic.read_xlsx(ROOT / "sample" / "brenvo" / "files" / "finance.xlsx")
    by = {}
    for r in rows:
        m = str(r["Month"])
        if m.startswith("2026") and r["Account group"] == "Revenue":
            by[m] = by.get(m, 0.0) + float(r["Budget (EUR)"] or 0)
    months = sorted(by)
    tot = sum(by.values())
    out, run = [["Month", "Line", "Budget (EUR)"]], 0
    for i, m in enumerate(months):
        v = PLAN - run if i == len(months) - 1 else round(by[m] / tot * PLAN)
        run += v
        out.append([m, "Revenue", v])
    (HERE / "revenue-plan-2026.xlsx").write_bytes(fic.workbook([("Revenue plan 2026", out)]))
    print("months", len(months), "finance's own revenue budget", round(tot), "plan", run)


if __name__ == "__main__":
    main()
