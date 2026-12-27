"""The timed runs of measure.js as a table: python3 table.py <a folder of its printed lines>"""
import glob, json, os, sys
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.txt"))):
    for l in open(f):
        try: r = json.loads(l)
        except ValueError: continue
        if "case" in r and "ready" in r:
            sp = r["spans"]; rd = next((sp[k] for k in ("ingest.retyped~", "ingest.copied~", "ingest.any~") if k in sp), "-")
            print("%-16s %-42s %6.1f s  longest wait %5.2f s  reader %s ms, store %s ms" % (os.path.basename(f)[:-4], r["case"], r["ready"] / 1000, r["gap"] / 1000, rd, sp.get("ingest.keep~", "-")))
        elif "brought" in r: print("%-16s brought in %.1f s" % (os.path.basename(f)[:-4], r["s"]))
        elif "stopped" in r or "errors" in r: print(os.path.basename(f), l[:200])
