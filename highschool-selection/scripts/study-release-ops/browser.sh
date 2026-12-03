#!/usr/bin/env bash
set -euo pipefail
umask 077
ops="$PWD/highschool-selection/scripts/study-release-ops"
tools=$(mktemp -d "$RUNNER_TEMP/highselect-browser.XXXXXXXX")
trap 'rm -rf "$tools"' EXIT
source "$ops/load-runner-key.sh"
npm install --prefix "$tools" --no-fund --no-audit playwright@1.62.1
"$tools/node_modules/.bin/playwright" install --with-deps chromium
node "$ops/browser.mjs" "$tools/node_modules/playwright/index.mjs"
