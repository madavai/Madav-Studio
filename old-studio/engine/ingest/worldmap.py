"""Source adapter: world land outlines -> data/worldmap.json, the land drawn as one path on a flat map.

    python3 -m engine ingest worldmap [assets/geo/land-110m.json]

The source is Natural Earth's 1:110m land (public domain), in the TopoJSON form published as world-atlas.
The output holds three SVG paths in the projection of engine/geo.py: the land, the grid of meridians and
parallels, and the outline of the map. The footprint view draws them as they are. Run it only when the source
or the projection changes; the build just reads the result. Standard library only.
"""
import json
from pathlib import Path

from ..geo import BOTTOM, HEIGHT, TOP, WIDTH, project
from ..pages import write
from ..paths import ASSETS, DATA

def rings(topo):
    """Every polygon ring of the land object, as lists of (lon, lat)."""
    sx, sy = topo["transform"]["scale"]
    tx, ty = topo["transform"]["translate"]
    arcs = []
    for arc in topo["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)
    out = []
    for geom in topo["objects"]["land"]["geometries"]:
        polys = geom["arcs"] if geom["type"] == "MultiPolygon" else [geom["arcs"]]
        for poly in polys:
            for ring in poly:
                pts = []
                for i in ring:
                    seg = arcs[i] if i >= 0 else arcs[~i][::-1]
                    pts.extend(seg if not pts else seg[1:])
                out.append(pts)
    return out


def cut(points):
    """A ring that crosses the date line, cut there into the parts on either side: drawn whole, it would run back across the whole map."""
    at = [i for i in range(1, len(points)) if abs(points[i][0] - points[i - 1][0]) > 180]
    if not at:
        return [points]
    ring = points[:-1] if points[0] == points[-1] else points
    out, part = [], []
    for i in range(at[0], at[0] + len(ring) + 1):
        a, b = ring[(i - 1) % len(ring)], ring[i % len(ring)]
        if abs(b[0] - a[0]) > 180:      # over the line: both parts meet it at the same height
            side = 180 if a[0] > 0 else -180
            far = (side - a[0]) + (b[0] + side)
            lat = a[1] + (b[1] - a[1]) * ((side - a[0]) / far if far else 0)
            if part:
                out.append(part + [(side, lat)])
            part = [(-side, lat)]
        part.append(b)
    return [p for p in out if len(p) > 2]


def line(points, close=False):
    out = []
    last = None
    for lon, lat in points:
        xy = project(lon, lat)
        if xy != last:
            out.append("%s,%s" % (("%.1f" % xy[0]).rstrip("0").rstrip("."), ("%.1f" % xy[1]).rstrip("0").rstrip(".")))
            last = xy
    return "M" + "L".join(out) + ("Z" if close else "")


def run(src=None):
    src = Path(src) if src else ASSETS / "geo" / "land-110m.json"
    all_rings = rings(json.loads(src.read_text(encoding="utf-8")))
    land = "".join(line(part, True) for r in all_rings if max(p[1] for p in r) > -60 for part in cut(r))      # no Antarctica
    lats = [TOP - i * (TOP - BOTTOM) / 40 for i in range(41)]
    grid = "".join(line([(lon, lat) for lat in lats]) for lon in range(-150, 180, 30))
    grid += "".join(line([(-180, lat), (180, lat)]) for lat in (60, 30, 0, -30))
    outline = line([(-180, lat) for lat in lats] + [(180, lat) for lat in reversed(lats)], True)
    out = {
        "source": {"kind": "file", "name": "Natural Earth 1:110m land (public domain)", "file": src.name},
        "width": WIDTH, "height": HEIGHT, "land": land, "grid": grid, "outline": outline,
    }
    write(DATA / "worldmap.json", json.dumps(out, separators=(",", ":")) + "\n")
    print("Wrote data/worldmap.json: land path of %d KB on a %d x %d canvas" % (len(land) // 1024, WIDTH, HEIGHT))
