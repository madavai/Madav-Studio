# sample

What the app is shown and tested with; nothing here is the app's own settings (`portal.config.json`). Since step NV1 (20 December
2026; the owner: "Only Brenvo stays. No other company data stays.") no real company's data is in this repository.

- `brenvo/`: the fictional company Brenvo, an invented maker of premium electric bicycles: its eight data files (`files/`, written by
  `tools/make-fictional.py`), the scripts that made its dashboards and its presentation by clicks in the app (`build/`), its logos
  (`brand/`), the hand-over and its notes, and **`example.json.gz`**, the example every browser gets once (twelve dashboards with the How
  to, the annual review), made by `tools/make-example.py` and copied beside the page by the build (`site/example/`).
- `made-up/`: the made-up test company Orveno Group, written by `tools/make-sample.py` (its source files here, its data files in
  `data/`), its words and its design theme in `sample.config.json`. The app people open never shows it: the checks build the app with
  every built-in page on it (`python3 -m engine build --test` -> `.test/index.html`).
