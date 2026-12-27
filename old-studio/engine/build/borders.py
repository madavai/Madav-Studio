"""The countries' borders a filled map is drawn from (step CP2b): block bo-data.

A public set's outlines, nobody's data and no page's (data/borders.json, engine/ingest/borders.py; assets/geo/NOTICE.md), in every build.
The block stands after the shell and after its other blocks, and nothing waits for it but a filled map: `PORTAL.borders`
(templates/views/lib/widgets/model.js) asks for it. A downloaded page carries it only when it draws one."""
import json

from ..paths import DATA

BLOCK = "bo-data"
NEEDS = ("borders.json",)


def data(artifact=False):
    d = json.loads((DATA / "borders.json").read_text(encoding="utf-8"))
    return {k: d[k] for k in ("width", "height", "continents", "countries")}
