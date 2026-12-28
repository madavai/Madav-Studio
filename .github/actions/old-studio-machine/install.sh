#!/usr/bin/env bash
# Installs what the old Studio's checks need, from ~/kept where an earlier run left it there. Ends with an error when anything is missing.
set -euo pipefail
kept="$HOME/kept"; mkdir -p "$kept/packages" "$kept/browsers"
export PLAYWRIGHT_BROWSERS_PATH="$kept/browsers"

# LibreOffice, and the fonts a session's machine has: the checks measure words on the page. The libraries the browser needs are on GitHub's machine already.
PACKAGES="libreoffice-calc=$OFFICE libreoffice-impress=$OFFICE libreoffice-writer=$OFFICE
  fonts-crosextra-caladea fonts-crosextra-carlito fonts-dejavu-core fonts-dejavu-mono fonts-freefont-ttf fonts-inter fonts-ipafont-gothic fonts-jetbrains-mono
  fonts-liberation fonts-noto-color-emoji fonts-opensymbol fonts-tlwg-loma-otf fonts-unifont fonts-wqy-zenhei"

npm install --global --no-audit --no-fund "playwright@$PLAYWRIGHT"
export NODE_PATH="$(npm root --global)"
playwright install chromium

# The browser is started as on a session's machine: it measures words as they are, not fitted to the dots of a screen. Without it the same words
# are wider or narrower, a chart cuts other names short, and good checks are red. The old Studio's checks start it themselves, so it is said here.
shell="$(ls -d "$kept"/browsers/chromium_headless_shell-*/chrome-headless-shell-linux64)/chrome-headless-shell"
if [ ! -e "$shell.own" ]; then
  mv "$shell" "$shell.own"
  printf '#!/bin/sh\nexec "%s" --font-render-hinting=none --disable-lcd-text "$@"\n' "$shell.own" >"$shell"
  chmod +x "$shell"
fi

load() {
  # shellcheck disable=SC2086
  sudo apt-get update -qq -o Acquire::Retries=5 &&
    sudo apt-get install -y -qq --no-install-recommends --allow-downgrades --download-only -o Acquire::Retries=5 -o Dir::Cache::Archives="$kept/packages" $PACKAGES
}
fetch() {
  # Ubuntu's archive of today is fast, and has this LibreOffice until Ubuntu brings a newer one. After that, and never before, its archive as it stood
  # on one day is asked: it always has it, and can take a quarter of an hour. It drops a download now and then: what came is kept, and the rest asked for again.
  if ! load; then
    sudo rm -f /etc/apt/sources.list.d/*
    for part in noble noble-updates noble-security; do
      echo "deb [signed-by=/usr/share/keyrings/ubuntu-archive-keyring.gpg check-valid-until=no] https://snapshot.ubuntu.com/ubuntu/$UBUNTU $part main universe"
    done | sudo tee /etc/apt/sources.list >/dev/null
    load || { sleep 10; load; } || { sleep 30; load; } || { echo '::error::LibreOffice and the fonts could not be downloaded'; exit 1; }
  fi
  sudo rm -rf "$kept/packages/partial" "$kept/packages/lock"
  sudo chown -R "$USER" "$kept/packages"
}
put() { ls "$kept"/packages/*.deb >/dev/null 2>&1 && sudo dpkg --install "$kept"/packages/*.deb >"$kept.log" 2>&1; }
# What was kept no longer fits GitHub's machine: it is downloaded again.
put || { fetch; put || { tail -40 "$kept.log"; exit 1; }; }

# Words are drawn as on a session's machine: its settings, and none of the fonts that only GitHub's machine has.
sudo dpkg --remove --force-depends fonts-dejavu fonts-dejavu-extra fonts-lato >/dev/null
sudo cp "$(dirname "$0")/56-old-studio.conf" /etc/fonts/conf.d/
sudo fc-cache --force

{ echo "NODE_PATH=$NODE_PATH"; echo "PLAYWRIGHT_BROWSERS_PATH=$PLAYWRIGHT_BROWSERS_PATH"; } >> "$GITHUB_ENV"

# What is here now. A machine that lacks one of them stops at this line, before any check is run.
python3 --version; node --version; soffice --version
node -e 'const p = require("playwright"); p.chromium.launch().then(async (b) => { console.log("Playwright", require("playwright/package.json").version, "Chromium", b.version()); await b.close(); })'
