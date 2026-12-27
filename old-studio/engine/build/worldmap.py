"""The map's land for every map the app draws (step FX6): block wm-data.

The land is the engine's own, nobody's data and no page's: every build carries it, whatever pages the company lists. The page reads it
in one place, `PORTAL.land` (templates/views/lib/widgets/model.js); the block stands after the shell (`PORTAL.late`). A downloaded
dashboard carries the land only when it draws a map (`landOf` in templates/shell/views.js)."""
import json

from ..paths import DATA

BLOCK = "wm-data"
NEEDS = ("worldmap.json",)


def data(artifact=False):
    d = json.loads((DATA / "worldmap.json").read_text(encoding="utf-8"))
    return {"width": d["width"], "height": d["height"], "land": d["land"]}
