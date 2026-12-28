"""Prepare the portal for publishing as a Claude artifact.

    python3 -m engine artifact

Writes .artifacts/<artifactFile> for the page in portal.config.json. The copy holds only the parts between the
<!--page--> markers (the Artifact tool adds its own document shell), and leaves out links to files that are not
part of the artifact. Beside it, .artifacts/example/brenvo.json.gz: the example every browser gets (step NV1), and its version brenvo.v (observation 436), published with the
page as one of its files (the skill `publish`).
"""
import json

from ..pages import artifact_body, write
from ..paths import CONFIG, OUT
from . import portal


def run():
    page = json.loads(CONFIG.read_text(encoding="utf-8"))["pages"]["index"]
    OUT.mkdir(exist_ok=True)
    target = OUT / page["artifactFile"]
    write(target, artifact_body(portal.render(artifact=True)))
    portal.example(OUT)                                            # the example beside it, published as a file of the artifact (step NV1)
    print("Wrote .artifacts/%s  ->  publish to %s" % (target.name, page.get("artifact") or "a new artifact"))
