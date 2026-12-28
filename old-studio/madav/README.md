# Madav Studio as a product of Madav

This folder and `madav.product.json` beside it are all that makes this project a product. The project itself stays as it is.

- `madav.product.json`: the card. It says what the product is, what it needs and which folder Madav shows (`space.folder`).
- `screenshots/`: its pictures in the Store. The icon is `icon.png`: the logo the owner gave for the Store, on black. A screenshot is a PNG of exactly 1600 x 1000.
- `madav-connector.js`: the one file by which the page speaks with Madav, from the kit (`vendor/madav`). Copy a newer one over it, never change it. The build writes it into `site/`.
- `plugin/`: what it brings to the engine. Empty but for its name is right.

For a session that works here:

- Build the project first when it has a build: Madav shows the built files, never the source.
- Then run the kit's check: `node <the kit's folder>/kit/bring/index.mjs check` in this project's folder.
- The page reaches the internet only at the addresses in `space.reach`. Scripts, styles and fonts come with the project.
- No key, password or token in the card, the pictures or the built files: everybody who installs it can read them.
- The whole way, and the card's lines: `docs/bring-your-project.md` in the kit.
