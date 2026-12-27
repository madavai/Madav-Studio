"""The page at the web address with its scripts as files of their own (plan step PF6; the deep review's D5, the owner's choice Q4
"Separate at web address").

The build makes the portal as one file (`portal.render`), as before. For the web address only, `split` takes each script of the
page that runs (no `type`, an `id`, not `boot`) out into `site/js/<id>.<hash>.js`, named after its own text, and leaves in its
place `<script id="<id>" src="js/<id>.<hash>.js"></script>`, in the same place and order: the page runs exactly as before, and a
repeat visit reads the scripts (and their compiled form) from the browser's store instead of the 12 MB page. The data blocks,
styles and text blocks stay in the page.

`whole` puts the files back: whole(split(page)) is the one file byte for byte (tests/test_split.py). The artifact
(`python3 -m engine artifact`), a snapshot, another company's page (`--company`) and every download stay one file; a script's
own text is read by the page through `PORTAL.code(id)` (templates/shell.html, `boot`), wherever it stands.
"""
import hashlib
import re

from ..pages import write

FOLDER = "js"
# a script that runs: an id, no type; `boot` stays in the page (it defines what every other script calls first)
RUNS = re.compile(r'<script id="([\w-]+)"((?: data-part)?)>(.*?)</script>', re.S)
FILED = re.compile(r'<script id="([\w-]+)"((?: data-part)?) src="' + FOLDER + r'/([\w-]+\.[0-9a-f]{10}\.js)"(?: defer)?></script>')


def name(sid, text):
    return "%s.%s.js" % (sid, hashlib.sha256(text.encode("utf-8")).hexdigest()[:10])


# the scripts after the one that draws the first screen (`shell-app`) ran after it already: as files they wait ("defer") until the
# page is read, in the same order, so they no longer share the line with what the home needs (the one file is unchanged)
FIRST = "shell-app"
# but for these (step SZ1): read where they stand, as soon as the shell's blocks have come, since a first screen in French or Spanish waits for them
SOON = ("shell-words",)


def split(html):
    """-> (the page, {file name: text}), the page's scripts that run taken out into files of their own."""
    files, seen = {}, []

    def out(m):
        sid, part, text = m.group(1), m.group(2), m.group(3)
        if sid == "boot":
            return m.group(0)
        n = name(sid, text)
        files[n] = text
        later = " defer" if FIRST in seen and sid not in SOON else ""
        seen.append(sid)
        return '<script id="%s"%s src="%s/%s"%s></script>' % (sid, part, FOLDER, n, later)
    return RUNS.sub(out, html), files


def whole(html, folder):
    """The page with its script files put back: the one file. `folder` holds `js/` (site/)."""
    from pathlib import Path
    folder = Path(folder)
    return FILED.sub(lambda m: '<script id="%s"%s>%s</script>' % (m.group(1), m.group(2), (folder / FOLDER / m.group(3)).read_text(encoding="utf-8")), html)


def run(html, site):
    """Write the page and its script files into `site`; a script file of an earlier build is removed. -> the file names."""
    page, files = split(html)
    folder = site / FOLDER
    folder.mkdir(exist_ok=True)
    for n, text in files.items():
        write(folder / n, text)
    for p in folder.iterdir():
        if p.name not in files:
            p.unlink()
    write(site / "index.html", page)
    return sorted(files)


def built():
    """The built page at the web address (site/index.html) as the one file: what a check reads it as."""
    from ..paths import SITE
    return whole((SITE / "index.html").read_text(encoding="utf-8"), SITE)
