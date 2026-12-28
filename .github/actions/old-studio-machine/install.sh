#!/usr/bin/env bash
# Installs what the old Studio's checks need, from ~/kept where an earlier run left it there. Ends with an error when anything is missing.
set -euo pipefail
kept="$HOME/kept"; mkdir -p "$kept/packages" "$kept/browsers"
export PLAYWRIGHT_BROWSERS_PATH="$kept/browsers"

# LibreOffice, and the fonts a session's machine has: the checks measure words on the page. The libraries the browser needs are on GitHub's machine already.
PACKAGES="libreoffice-calc libreoffice-impress libreoffice-writer
  fonts-crosextra-caladea fonts-crosextra-carlito fonts-dejavu-core fonts-dejavu-mono fonts-freefont-ttf fonts-inter fonts-ipafont-gothic fonts-jetbrains-mono
  fonts-liberation fonts-noto-color-emoji fonts-opensymbol fonts-tlwg-loma-otf fonts-unifont fonts-wqy-zenhei"

npm install --global --no-audit --no-fund "playwright@$PLAYWRIGHT"
export NODE_PATH="$(npm root --global)"
playwright install chromium

fetch() {
  # The archive as it stood on one day, so that every run gets the same packages.
  sudo rm -f /etc/apt/sources.list.d/*
  for part in noble noble-updates noble-security; do
    echo "deb [signed-by=/usr/share/keyrings/ubuntu-archive-keyring.gpg check-valid-until=no] https://snapshot.ubuntu.com/ubuntu/$UBUNTU $part main universe"
  done | sudo tee /etc/apt/sources.list >/dev/null
  # That archive drops a download now and then: what came is kept, and the rest is asked for again.
  for try in 1 2 3 4 5; do
    # shellcheck disable=SC2086
    sudo apt-get update -qq -o Acquire::Retries=5 &&
      sudo apt-get install -y -qq --no-install-recommends --allow-downgrades --download-only -o Acquire::Retries=5 -o Dir::Cache::Archives="$kept/packages" $PACKAGES && break
    [ "$try" -lt 5 ] || { echo '::error::The packages could not be downloaded in five tries'; exit 1; }
    sleep 10
  done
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
