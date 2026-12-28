"""Data for the front page view: the emblem, the logo and the band's pictures (the company's settings name them).

Standard library only.
"""
import base64
import re

from .. import company
from ..paths import ASSETS

BLOCK = "fp-data"
NEEDS = ()
ROOT = ASSETS.parent


def mark():
    f = company.path("emblem")                                        # the emblem the company's settings name
    if f is None:
        return ""                                                     # no emblem supplied: the header shows the name only
    svg = f.read_text(encoding="utf-8")
    svg = re.sub(r"<style>.*?</style>", "", svg, flags=re.S)          # the page's own stylesheet animates it
    svg = re.sub(r"<!--.*?-->", "", svg, flags=re.S)
    svg = re.sub(r'<svg ([^>]*?)width="\d+" height="\d+"', r'<svg class="brand-mark" \1', svg, count=1)
    # a disc behind the words in the centre, filled only where the emblem stands on a light ground (--mark-core): the words
    # are white everywhere (the owner's choice) and need something dark behind them there
    svg, n = re.subn(r'(<g>\s*<text fill="var\(--mark-title)', r'<circle class="core" r="407" fill="var(--mark-core, transparent)"/>\1', svg, count=1)
    return re.sub(r">\s+<", "><", svg).strip()


def logo():
    """The logo file the company's settings name, for the front page's band and for every logo box of the slides that has no
    file of its own (templates/canvas.js reads it here: `fp-data.logo`)."""
    f = company.path("logo")
    if f is None:
        return None
    return "data:%s;base64,%s" % ("image/svg+xml" if f.suffix.lower() == ".svg" else "image/png", base64.b64encode(f.read_bytes()).decode("ascii"))


BAND = (("logo", "band-logo.webp", "image/webp"), ("art", "band-mark.png", "image/png"))


def band():
    """The front page's band as the app gives it before anyone changes it (step N10, observation 70): on the left the product's
    logo, on the right its mark, two files of the app's own folder (the company's settings, "icons"). A company whose folder
    holds neither keeps its logo and emblem there, as before. Values only: { logo, art }, each a picture's data address."""
    folder = company.settings()["icons"]
    out = {}
    for key, name, mime in BAND:
        f = (ROOT / folder / name) if folder else None
        if f is not None and f.is_file():
            out[key] = "data:%s;base64,%s" % (mime, base64.b64encode(f.read_bytes()).decode("ascii"))
    return out


def data(artifact=False):
    """What the front page is given by the build: the emblem, the logo and the band's two pictures. Its documents are the
    reader's own, kept in the browser; no figure stands here."""
    return {"source": {"kind": "none"}, "mark": mark(), "logo": logo(), "band": band()}
