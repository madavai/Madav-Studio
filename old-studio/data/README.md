# data

One normalized JSON file per section, written by the adapters in `engine/ingest/` or kept by hand. The shapes are described in
`docs/data-contract.md`.

**Since step NV1 (20 December 2026) these are the test company's files, never the app's.** The made-up company Orveno Group is
written by `python3 tools/make-sample.py` (its source files in `sample/made-up/`, its data files here, the same bytes every time).
The app people open lists no built-in page (`"pages": []` in `portal.config.json`), so `python3 -m engine build` carries nothing of
these files; the checks build the app with every page on them:

```bash
python3 -m engine build --test        # -> .test/index.html: every built-in page, on the files of this folder
```

The first company's real data left this repository in step NV1; it is in git history and in the private repository
`madavai/DTC-kit`. The example a user sees is the fictional company Brenvo (`sample/brenvo/`, `tools/make-example.py`).
