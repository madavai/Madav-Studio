"""Keep the portal as it stands, under the latest month it holds.

    python3 -m engine snapshot

Writes site/snapshots/<year>-<month>.html: the built portal as one file that can be looked at later, named after the
latest month charged in data/chargeback.json (not after today's date, so the same data always gives the same file).
While that month is the latest, its snapshot is written again on every run, so it ends as the portal stood when the
month closed; the snapshot of an earlier month is never touched again. site/snapshots/index.json lists them all, for
the list "Earlier months" in the app's Settings. A snapshot is a file like a downloaded one: nothing can be uploaded
or arranged in it, it cannot be installed, and its bar says which month it is and leads back to the portal of today.
The refresh job (.github/workflows/refresh-data.yml) runs this after every build (started by hand since 23 December 2026).
"""
import json
import re

from .build import portal
from .pages import write
from .paths import DATA, SITE

MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]


def label(month):
    return "%s %s" % (MONTHS[int(month[5:7]) - 1], month[:4])


def render(month):
    html = portal.render(artifact=True)                              # without the links to files a single file cannot carry
    html = html.replace('<html lang="en">', '<html lang="en" data-file="1" data-snapshot="%s">' % label(month), 1)
    html = re.sub(r"<!-- installable as an app.*?(?=</head>)", "", html, count=1, flags=re.S)      # a snapshot is not installed
    html = re.sub(r'<script>if \("serviceWorker" in navigator.*?</script>\n?', "", html, count=1, flags=re.S)
    return html


def run():
    source = DATA / "chargeback.json"
    if not source.exists():
        raise SystemExit("No snapshot: data/chargeback.json is missing, so there is no month to name it after.")
    months = json.loads(source.read_text(encoding="utf-8")).get("months") or []
    if not months:
        raise SystemExit("No snapshot: the chargeback data holds no month.")
    month = months[-1]
    folder = SITE / "snapshots"
    folder.mkdir(parents=True, exist_ok=True)
    write(folder / (month + ".html"), render(month))
    names = sorted(p.stem for p in folder.glob("*.html") if re.match(r"^\d{4}-\d{2}$", p.stem))
    write(folder / "index.json", json.dumps({"snapshots": [{"month": m, "label": label(m), "file": m + ".html"} for m in names]}, indent=1) + "\n")
    print("Kept site/snapshots/%s.html (%s); %d in all" % (month, label(month), len(names)))
