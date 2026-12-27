"""The ten things of docs/briefs/dive/done.md, point 11, pressed for HF8 with the press tool's own words: python3 docs/briefs/hf8/ten.py > ten.json; node tools/points.js --list ten.json T
(also with --phone, --dark, --lang fr, --lang es). The answers were worked out beforehand on paper from the four lines each file repeats."""
import json
HEAD = "Order,Region,Product,Date,Units,Price,Sales,Channel"
# 30,000 rows of 8 columns (240,000 cells: past the 200,000 from which the reading worker reads); each line 7,500 times
# Units: 2 + nothing + "n/a" + 7 = 9 a turn = 67,500; Sales: 6 - 4 + 5 - 21 = -14 a turn = -105,000; North 11 a turn = 82,500, South -30,000, West -157,500
UNTIDY = {"head": HEAD, "again": ["A1,North,Pens,2026-01-05,2,3,6,Shop", "A2,South,,2026-02-06,,4,-4,Web", "A3,North,Pads,2026-03-07,n/a,1,5,", "A4,West,Pens,2026-04-08,7,3,-21,Web"], "rows": 30000}
NEWER = {"head": HEAD, "again": ["B1,North,Pens,2026-01-05,1,3,3,Shop", "B2,East,Ink,2026-05-06,1,4,4,Web"], "rows": 30000}      # Units 30,000; Sales 105,000
see = lambda ends, **k: "see " + ends + " " + json.dumps(k, ensure_ascii=False)
copy = ["click css #ds-copy", "click css #cp-go", "wait 9000"]
P = {
 # (a source a dashboard draws on takes looks alone, on main too, so its cell is changed before the dashboard is made; a source in use gets new figures by a newer file: T5)
 "T1": ["in 90000", "file untidy.csv", "edit", "click E2", "type 12", "key Enter", "save", see("a", cells={"E2": "12", "E3": "", "E4": "n/a", "G3": "-4", "D2": "5 Jan 2026"}, text={"page": "1 cell changed"}),
        "dashboard", see("c", text={"page": "67,510", "tile Sales": "105,000"}, none={"page": "67,500"}), "reload", see("b", text={"page": "67,510"}), "shot", "download HTML", "open the download", see("d", text={"page": "67,510"}, none={"page": "67,500"})],
 "T2": ["in 90000", "file untidy.csv"] + copy + [see("a", rows=30001, cells={"A2": "A1", "C3": "", "E3": "", "E4": "n/a", "G3": "-4", "G5": "-21", "H4": ""}, text={"page": "A copy of"}), "dashboard", see("c", text={"page": "67,500", "tile Sales": "105,000"}), "reload", see("b", text={"page": "67,500"}), "shot",
        "download HTML", "open the download", see("d", text={"page": "67,500"})],
 "T3": ["in 90000", "file untidy.csv", "edit", "click E2", "type 12", "key Enter", "click E5", "type 70", "key Enter", "key Control+z", see("e", cells={"E2": "12", "E5": "7"}), "key Control+y", see("e", cells={"E5": "70"}), "key Control+z", "key Control+z", see("e", cells={"E2": "2"}), "key Control+y", "save",
        see("a", cells={"E2": "12", "E5": "7"}, text={"page": "1 cell changed"}), "edit", "click E2", "type 2", "key Enter", "save", see("b", cells={"E2": "2"}), "reload", see("b", cells={"E2": "2", "E5": "7"})],
 "T4": ["in 90000", "file untidy.csv", "edit", "right col C", "menu Hide", "save", see("a", text={"page": "1 column hidden"}), "click css #ds-copy", "wait 9000", see("a", rows=30001, cells={"C2": "Pens", "C3": "", "C5": "Pens"}), "dashboard", see("c", text={"page": "67,500"})],
 "T5": ["in 90000", "file untidy.csv"] + copy + ["dashboard", see("a", text={"page": "67,500"}), "go source", "newer newer.csv", see("a", cells={"A2": "B1", "B3": "East"}), "go dashboard", see("c", text={"page": "30,000"}, none={"page": "67,500"}), "reload", see("b", text={"page": "30,000"})],
 # what leaves the app after a Save: the workbook opened again, and a filter pressed in the downloaded page (Region North: A1 and A3, 15,000 units and the 10 more = 15,010; Sales 11 a turn = 82,500)
 "T6": ["in 90000", "file untidy.csv", "edit", "click E2", "type 12", "key Enter", "save", "download With its values", "file the download", see("d", rows=30001, cells={"A2": "A1", "E2": "12", "E3": "", "E4": "n/a", "G5": "-21"}),
        "dashboard", see("c", text={"page": "67,510"}), "download HTML", "open the download", "click button Region", "click button North", "key Escape", see("d", text={"page": "(?=.*15,010)(?=.*82,500)"}, none={"page": "67,510"}), "shot"],
 "T8": ["in 90000", "file untidy.csv", "click css #ds-copy", "wait 300", "shot", "click css #cp-go", "wait 9000", see("a", rows=30001), "edit", "click E2", "type 12", "key Enter", "click css #ds-fig-save", "wait 9000", see("a", cells={"E2": "12"})],
}
print(json.dumps({"files": {"untidy.csv": UNTIDY, "newer.csv": NEWER}, "latest": [], "points": [{"id": k, "what": "", "state": "open", "press": v} for k, v in P.items()]}, ensure_ascii=False, indent=1))
