---
name: publish
description: Publish the portal as its Claude artifact (the shareable link) and check what was served. Use when the user asks to publish, update the link, or share the latest version.
---

# Publish the portal

The portal is one Claude artifact. Its address and capabilities are in `portal.config.json` (`pages.index`).

1. `python3 -m engine build`, then `python3 -m unittest discover -s tests`. Do not publish on a failure.
2. `python3 -m engine artifact` writes `.artifacts/<artifactFile>` (named in `portal.config.json`; the test case's is `dtc-portal.html`): the page cut between its `<!--page-->`
   markers, without the link to `site/chargeback-detail.html` (that file is not part of the artifact).
3. Publish that file with the Artifact tool, passing `url` = `pages.index.artifact` so the link stays the
   same, and `capabilities` = `pages.index.capabilities`, with the example beside it **unpacked**: artifacts refuse `.gz` bytes, so
   `gunzip -c .artifacts/example/brenvo.json.gz > <scratch>/brenvo-example.json` and serve that file under the name
   `example/brenvo.json.gz` (contentType `application/json` where the tool takes one; `templates/shell/example.js` reads gzip bytes or
   plain text). With the file-publishing tool (`publish_files`: `index.html` from `.artifacts/<artifactFile>`, `example/brenvo.json.gz`
   from the unpacked file; it is served as text) the capabilities are set after it with `declare_capabilities`
   (`pages.index.capabilities`, `downloads: true` written as `{}`). Step NV1: the example every browser gets, about 26 MB unpacked,
   fetched by the page beside it; without it the link opens empty. Beside it `example/brenvo.v` from `.artifacts/example/brenvo.v`
   (its version, observation 436: every browser asks it as the app opens; without it the example is given once a browser).
4. Read the published `index.html` back (Artifact `read` with `path: "index.html"`) and run
   `node tools/check-served.js <that file>`. It opens the page with `window.claude` stubbed and walks the
   views. Testing `site/index.html` is not enough: a bad cut once published blank pages for a whole session.
   Since step NV1 the published app lists no built-in page: walk the served copy with the blocks of the app itself (the shell, the
   home, the example's block "NV1: the example every browser gets"), and the built-in pages on the test company's page
   (`node tools/check-served.js`, which opens `.test/index.html`).
5. Report the link and what the check showed.

Edits made with the leadership chart's Edit button are stored in the artifact's own database
(`leadership/current`, `photos/<id>`) and override the embedded data when newer. After changing
`data/leadership.json`, set a newer `updated` value in it, or the link keeps showing the stored edits.

`retiredArtifacts` in `portal.config.json` lists two earlier separate pages (leadership, chargeback).
They are no longer updated; do not publish to them.
