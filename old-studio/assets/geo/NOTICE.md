# Map outlines from outside

Both sets are Natural Earth's (naturalearthdata.com), in the public domain: "You may use the maps in any manner, including modifying the content and design, electronic dissemination, and offset printing." No permission or credit is asked for.

- `land-110m.json`: the land, 1:110m; read by `python3 -m engine ingest worldmap` into `data/worldmap.json`.
- The countries, 1:50m, version 5.1.2 (`ne_50m_admin_0_countries.geojson` of the repository `nvkelso/natural-earth-vector`, tag `v5.1.2`, folder `geojson`). The file is 3 MB and is not kept here; `python3 -m engine ingest borders <file>` reads it into `data/borders.json`. The borders are the set's own, as they are held in fact; none is added or moved here.
