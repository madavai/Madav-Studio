"""Icons and shapes of one's own, built in for everyone (round step R16; the owner's observation 55: "also built in from Git").

A drawing put in assets/icons/yours/ (SVG, or PNG as a fixed picture) is an icon of the one icon picker's "Yours" group; one put in
assets/shapes/ (SVG) is a shape of the Shape gallery's "Your shapes". The build hands the files to the page as they are, in the
block yo-data; the page reads each by the same rule as a file a reader adds (templates/canvas.js, `svgOf`), so nothing of a file
but its outlines is ever drawn. Names come from the file names, in their order, so the page is the same on every system.
Standard library only.
"""
import base64
import re

from ..paths import ASSETS

BLOCK = "yo-data"
NEEDS = ()
ICONS = ASSETS / "icons" / "yours"
SHAPES = ASSETS / "shapes"
LIMIT = 400000                     # a larger file is left out, as the app refuses one


def slug(stem):
    """A file's name as an icon's: small letters and figures joined by hyphens, "y-" before it (40 letters at most)."""
    s = re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-")[:40].strip("-")
    return "y-" + (s or "icon")


def words(stem):
    """A file's name as words: what the picker and the gallery say."""
    return re.sub(r"\s+", " ", re.sub(r"[-_]+", " ", stem)).strip()[:60] or "Icon"


def _files(folder, kinds):
    if not folder.is_dir():
        return []
    return sorted((f for f in folder.iterdir() if f.is_file() and f.suffix.lower() in kinds and f.stat().st_size <= LIMIT), key=lambda f: f.name)


def data(artifact=False):
    icons, shapes, seen = [], [], set()
    for f in _files(ICONS, (".svg", ".png")):
        n = slug(f.stem)
        if n in seen:
            continue
        seen.add(n)
        it = {"n": n, "t": words(f.stem)}
        if f.suffix.lower() == ".png":
            it["png"] = base64.b64encode(f.read_bytes()).decode("ascii")
        else:
            it["svg"] = f.read_text(encoding="utf-8", errors="replace")
        icons.append(it)
    seen = set()
    for f in _files(SHAPES, (".svg",)):
        n = slug(f.stem)
        if n in seen:
            continue
        seen.add(n)
        shapes.append({"id": n, "t": words(f.stem), "svg": f.read_text(encoding="utf-8", errors="replace")})
    out = {}
    if icons:
        out["icons"] = icons
    if shapes:
        out["shapes"] = shapes
    return out
