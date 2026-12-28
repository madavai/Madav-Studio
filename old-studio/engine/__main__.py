"""Command line for the portal engine.

    python3 -m engine ingest chargeback <export>      a chargeback export (HTML page, JSON, spreadsheet or CSV) -> data/chargeback.json
    python3 -m engine ingest resources <roster>       the people roster (one row per person) -> data/resources.json
    python3 -m engine ingest projects <plan>          the project plan (one row per project and person) -> data/projectplan.json
    python3 -m engine ingest chr <list>               the change requests, CHRs (one row per CHR) -> data/chr.json
    python3 -m engine ingest incidents <file>         the tickets by month (year, type, CoE, cluster, Work ID) -> data/incidents.json
    python3 -m engine ingest leadership <page.html>   a leadership page edited in the browser      -> data/leadership.json
    python3 -m engine ingest borders <file>          the countries' borders (assets/geo/NOTICE.md) -> data/borders.json, a filled map
    python3 -m engine ingest worldmap                 world land outlines (assets/geo/) -> data/worldmap.json, the map's land
    python3 -m engine inbox                           the newest file of each inbox folder replaces that section's data; then build
    python3 -m engine pull                            fetches what connectors.json lists (a tool's web address instead of a file), then as `inbox`
    python3 -m engine build                           templates/ + data/ -> site/index.html (the whole portal, one page)
    python3 -m engine build --test [--out <folder>]   the app with every page on the made-up test company -> <folder>/index.html (.test/)
    python3 -m engine build --company <settings.json> [--out <folder>]   the same portal for another company -> <folder>/index.html
    python3 -m engine build --company <settings.json> --empty [--out <folder>]   that company with no data yet: every hand-kept page in its empty form
    python3 -m engine artifact                        -> .artifacts/ (the portal, prepared for publishing as a Claude artifact)
    python3 -m engine snapshot                        -> site/snapshots/<year>-<month>.html (the portal as it stands, under its latest month)
    python3 -m engine report [--send]                 the figures in short as an email (report.json); without --send it is only printed
    python3 -m engine status                          what each data file holds and where it came from
    python3 -m engine access [--apply]                who may sign in: access.json -> the sign-in service's list and roles.json (dry run without --apply)
                                                      with "signin" in the company's settings: its directory groups -> the policy (SC-sign)
    python3 -m engine host <settings.json> [--out <folder>] [--dry-run]   one company's own host project: the built site, the store's
                                                      bindings, the sign-in's settings, the functions and the host steps (engine/host.py)
"""
import json
import sys

from .paths import DATA


def status():
    for f in sorted(DATA.glob("*.json")):
        d = json.loads(f.read_text(encoding="utf-8"))
        src = d.get("source") or {}
        print("%-18s %-10s %s" % (f.name, src.get("kind", "manual"),
              " · ".join(str(x) for x in (src.get("name"), src.get("range"), src.get("generated") or d.get("updated")) if x)))


def main(argv):
    if argv[:1] == ["host"]:
        from . import host
        sys.exit(host.main(argv[1:]))
    if argv[:2] == ["ingest", "worldmap"] and len(argv) == 2:
        from .ingest import worldmap
        return worldmap.run()
    if len(argv) >= 3 and argv[0] == "ingest":
        if argv[1] == "chargeback":
            from .ingest import chargeback
            return chargeback.run(argv[2])
        if argv[1] == "resources":
            from .ingest import resources
            return resources.run(argv[2])
        if argv[1] == "incidents":
            from .ingest import incidents
            return incidents.run(argv[2])
        if argv[1] == "chr":
            from .ingest import chr as chrs
            return chrs.run(argv[2])
        if argv[1] == "projects":
            from .ingest import projectplan
            return projectplan.run(argv[2])
        if argv[1] == "borders":
            from .ingest import borders
            return borders.run(argv[2])
        if argv[1] == "worldmap":
            from .ingest import worldmap
            return worldmap.run(argv[2])
        if argv[1] == "leadership":
            from .ingest import leadership
            return leadership.run(argv[2])
    elif argv[:1] == ["pull"]:
        from . import pull
        return pull.run()
    elif argv[:1] == ["snapshot"]:
        from . import snapshot
        return snapshot.run()
    elif argv[:1] == ["report"]:
        from . import report
        return report.run(argv[1:])
    elif argv[:1] == ["access"]:
        from . import access
        return access.run(argv[1:])
    elif argv[:1] == ["inbox"]:
        from . import inbox
        return inbox.run()
    elif argv[:1] == ["build"]:
        from .build import portal
        if "--test" in argv:                                      # the test company: every page, the made-up company's data (step NV1)
            return portal.test_company(argv[argv.index("--out") + 1] if "--out" in argv else ".test")
        if "--company" in argv:                                   # another company's settings file, written to --out (default .company)
            cfg = argv[argv.index("--company") + 1]
            return portal.other(cfg, argv[argv.index("--out") + 1] if "--out" in argv else ".company", "--empty" in argv)
        return portal.run()
    elif argv[:1] == ["artifact"]:
        from .build import artifact
        return artifact.run()
    elif argv[:1] == ["status"]:
        return status()
    print(__doc__)
    sys.exit(2)


if __name__ == "__main__":
    main(sys.argv[1:])
