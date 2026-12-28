"""Three raw spreadsheet files the portal has never seen, as people send them, to measure "Bring your figures" (piece 4) and for
the browser check: a cost report with the months written across the columns, a service desk's export and a sales list.
Each has what a real export has: title lines, totals, dates as spreadsheet date numbers, figures written as text, notes under the
table. The figures are made by a fixed rule, never at random, so the files are the same every time.
Standard library only.    python3 tools/make-raw.py <folder>"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from importlib import import_module

wb = import_module("make-workbook")
MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


def costs():
    # months across the columns, a full-year column, sub-totals and a grand total, a blank line and a note
    rows = [["Operating expenses 2026"], ["In euros, as booked"], [],
            ["Cost centre", "Account"] + MON[:10] + ["FY total"]]
    for i, cc in enumerate(["Plant Lyon", "Plant Pune", "Head office"]):
        sub = [0] * 10
        for j, acc in enumerate(["Salaries", "Travel", "Software", "Facilities"]):
            vals = [round(1000 * (4 - j) + 137 * ((i + 1) * (m + 2) % 9) + 50 * i, 2) for m in range(10)]
            sub = [a + b for a, b in zip(sub, vals)]
            rows.append([cc, acc] + ["{:,.2f}".format(v) if (m + j) % 4 == 0 else v for m, v in enumerate(vals)] + [round(sum(vals), 2)])
        rows.append([cc + " total", ""] + [round(v, 2) for v in sub] + [round(sum(sub), 2)])
    rows += [[], ["Grand total", ""] + [""] * 10 + [""], ["Source: the ledger, closed to October."]]
    return rows


def desk():
    # a line of who exported it, dates as spreadsheet date numbers, an ID per ticket, a rate in percent and a score
    rows = [["Exported 30/11/2026 14:02 from the service desk"],
            ["Ticket ID", "Created", "Resolved", "Priority", "Category", "Assignment group", "State", "Hours to resolve", "SLA met %", "Satisfaction (1-5)"]]
    start = 46023                                                  # 1 January 2026 as spreadsheet date counts days
    for n in range(240):
        made = start + (n * 37) % 330
        hours = 2 + (n * 13) % 70
        rows.append(["INC%07d" % (10400 + n), made, made + hours // 24 + 1 if n % 11 else "",
                     "P%d" % (1 + n % 4), ["Access", "Hardware", "Network", "Software", "Email", "Printing", "Telephony"][n % 7],
                     ["Service desk", "Field support", "Network team", "Applications"][(n // 3) % 4],
                     "Resolved" if n % 11 else "Open", hours, 100 if hours < 24 + 6 * (n % 4) else 0, 3 + (n % 3) - (1 if n % 17 == 0 else 0)])
    return rows


def sales():
    # two title lines, dates written as text day first, money with a currency sign, a discount in percent, a grand total
    rows = [["Sales by representative"], ["Third quarter, all regions"], [],
            ["Order date", "Representative", "Region", "Product line", "Units", "Unit price", "Amount (€)", "Discount"]]
    reps = [("Ana Ruiz", "South"), ("Ben Okafor", "North"), ("Chloé Martin", "West"), ("Dev Patel", "East"), ("Eva Novak", "North")]
    total = 0
    for n in range(90):
        rep, reg = reps[n % 5]
        units = 1 + (n * 7) % 23
        price = [120.0, 349.5, 89.9, 1250.0][n % 4]
        amt = round(units * price * (1 - 0.05 * (n % 3)), 2)
        total += amt
        rows.append(["%02d/%02d/2026" % (1 + n % 28, 7 + n % 3), rep, reg, ["Pumps", "Valves", "Sensors", "Drives"][n % 4], units,
                     "€ {:,.2f}".format(price), "€ {:,.2f}".format(amt), "%d%%" % (5 * (n % 3))])
    rows += [["Grand total", "", "", "", "", "", "€ {:,.2f}".format(total), ""]]
    return rows


def main(folder):
    os.makedirs(folder, exist_ok=True)
    for name, sheet, rows in (("costs.xlsx", "Opex", costs()), ("service-desk.xlsx", "Tickets", desk()), ("sales.xlsx", "Q3", sales())):
        wb.main(os.path.join(folder, name), [(sheet, "", rows)])


if __name__ == "__main__":
    main(sys.argv[1])
