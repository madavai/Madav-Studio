"""Source adapter: the countries' borders -> data/borders.json, what a filled map is drawn from (step CP2b, points C37 and C28).

    python3 -m engine ingest borders <ne_50m_admin_0_countries.geojson>

The source is Natural Earth's 1:50m countries, version 5.1.2, in the public domain (assets/geo/NOTICE.md says where it is taken from); the
file itself, 3 MB, is not kept here. The output holds a row a country: its two- and three-letter codes, its continent, its name in English,
French and Spanish as the set gives them, its outline as one path in the projection of engine/geo.py (in tenths of the map's units), the
box its main part stands in, and the other names the set gives it. The borders are the set's own: none is added, moved or left out for a claim; a border is only drawn with fewer
points. Two neighbours keep one line: every stretch between two meeting points is simplified once and used by both. Run it only when the
source or the projection changes; the build just reads the result. Standard library only.
"""
import json
from collections import defaultdict
from pathlib import Path

from ..geo import HEIGHT, WIDTH, project
from ..pages import write
from ..paths import DATA

LEAST = 30          # a point whose triangle with its neighbours is smaller than this goes (square tenths of a map unit)
ISLE = 60           # an island smaller than this goes, unless it is the country's largest part
CONTINENTS = ("Africa", "Asia", "Europe", "North America", "Oceania", "South America")


def tenths(point):
    x, y = project(point[0], point[1])
    return int(round(x * 10)), int(round(y * 10))


def ring(points):
    """A closed ring on the grid of tenths, each point once."""
    out = []
    for p in points[:-1]:
        q = tenths(p)
        if not out or out[-1] != q:
            out.append(q)
    if len(out) > 1 and out[0] == out[-1]:
        out.pop()
    return out


def twice(points):
    """Twice the area a ring holds."""
    return abs(sum(points[i - 1][0] * points[i][1] - points[i][0] * points[i - 1][1] for i in range(len(points))))


def fewer(line):
    """The same line with fewer points, its two ends kept: the least telling point goes first."""
    line = list(line)
    least = 4 if line[0] == line[-1] else 2
    while len(line) > least:
        size, at = min((twice(line[i - 1:i + 2]) / 2, i) for i in range(1, len(line) - 1))
        if size >= LEAST:
            break
        del line[at]
    return line


class Lines:
    """Every stretch of border between two meeting points, simplified once whichever country asks."""

    def __init__(self, rings):
        beside = defaultdict(set)
        for points in rings:
            for i, p in enumerate(points):
                beside[p].update((points[i - 1], points[(i + 1) % len(points)]))
        self.meet = {p for p, near in beside.items() if len(near) != 2}
        self.done = {}

    def one(self, line):
        closed = line[0] == line[-1]
        if closed:      # a ring that meets nobody at a point, or an island: begun at its lowest point, so both sides of an enclave agree
            start = min(range(len(line) - 1), key=lambda i: line[i])
            line = line[start:-1] + line[:start + 1]
        back = line[::-1]
        key = min(tuple(line), tuple(back))
        if key not in self.done:
            self.done[key] = fewer(key)
        got = self.done[key]
        return got if tuple(line) == key else got[::-1]

    def whole(self, points):
        n = len(points)
        at = [i for i, p in enumerate(points) if p in self.meet]
        if not at:
            return self.one(points + [points[0]])[:-1]
        out = []
        for k, i in enumerate(at):
            steps = (at[(k + 1) % len(at)] - i) % n or n
            out.extend(self.one([points[(i + t) % n] for t in range(steps + 1)])[:-1])
        return out


def path(points):
    out = "M%d %dl" % points[0]
    return out + " ".join("%d %d" % (b[0] - a[0], b[1] - a[1]) for a, b in zip(points, points[1:])) + "z"


def box(points):
    xs, ys = [p[0] for p in points], [p[1] for p in points]
    return [min(xs), min(ys), max(xs), max(ys)]


def main_part(rings):
    """The box round a country's largest part and what stands near it: far-off islands and overseas parts never widen a map."""
    big = box(max(rings, key=twice))
    reach = max(big[2] - big[0], big[3] - big[1]) * 0.6
    out = list(big)
    for points in rings:
        b = box(points)
        if b[0] >= big[0] - reach and b[2] <= big[2] + reach and b[1] >= big[1] - reach and b[3] <= big[3] + reach:
            out = [min(out[0], b[0]), min(out[1], b[1]), max(out[2], b[2]), max(out[3], b[3])]
    return out


def countries(features):
    own = []
    for f in features:
        p, g = f["properties"], f["geometry"]
        if p["CONTINENT"] == "Antarctica":
            continue
        polygons = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        own.append((p, polygons[0][0][0], [r for r in (ring(points) for polygon in polygons for points in polygon) if len(r) > 2]))
    lines = Lines([r for _, _, rings in own for r in rings])
    named = {p["ADM0_A3"] for p, _, _ in own}
    out = []
    for p, first, rings in own:
        if not rings:      # smaller than one step of the grid: a point where it lies, so its name is found and its figure shown
            x, y = tenths(first)
            rings = [[(x, y), (x + 1, y), (x + 1, y + 1)]]
        most = max(twice(r) for r in rings)
        kept = [r for r in rings if twice(r) >= 2 * ISLE or twice(r) == most]
        drawn = [r for r in (lines.whole(r) for r in kept) if len(r) > 2] or [max(rings, key=twice)]

        def code(k):
            return p[k] if p[k] and p[k] != "-99" else ""
        # a part of a country listed by itself has that country's code: only the country answers to it
        whole = p["ADM0_A3"] == p["ISO_A3_EH"] or p["ISO_A3_EH"] not in named
        also = [n for n in dict.fromkeys(p[k] for k in ("NAME", "NAME_LONG", "NAME_ALT", "FORMAL_EN", "NAME_CIAWF", "BRK_NAME")) if n and n not in (p["NAME_EN"], p["NAME_FR"], p["NAME_ES"])]
        out.append([code("ISO_A2_EH") if whole else "", code("ISO_A3_EH") if whole else "", CONTINENTS.index(p["CONTINENT"]) if p["CONTINENT"] in CONTINENTS else -1,
                    p["NAME_EN"], p["NAME_FR"], p["NAME_ES"], "".join(path(r) for r in drawn), main_part(drawn), also])
    return sorted(out, key=lambda c: c[3])


def run(src):
    src = Path(src)
    got = countries(json.loads(src.read_text(encoding="utf-8"))["features"])
    out = {"source": {"kind": "file", "name": "Natural Earth 1:50m countries, version 5.1.2 (public domain)", "file": src.name},
           "width": WIDTH, "height": HEIGHT, "continents": CONTINENTS, "countries": got}
    write(DATA / "borders.json", json.dumps(out, separators=(",", ":"), ensure_ascii=False) + "\n")
    print("Wrote data/borders.json: %d countries, %d KB" % (len(got), (DATA / "borders.json").stat().st_size // 1024))
