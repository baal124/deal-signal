#!/usr/bin/env bash
# Deal Signal — bundle, check, submit. Jalankan dari mana saja:
#   ./submit.sh <github-owner> <github-repo> [kit-dir]
# Butuh: $HOME/bf/makefun-keypair.json dan sesi agent yang sudah menulis kodenya.
set -euo pipefail

OWNER="${1:?pakai: ./submit.sh <owner> <repo> [kit-dir]}"
REPO="${2:?pakai: ./submit.sh <owner> <repo> [kit-dir]}"
KIT="${3:-$HOME/bf/kit}"
KEY="${KEY:-$HOME/bf/makefun-keypair.json}"
SLUG="black-friday-deal-finder-01"
TITLE="Deal Signal"
BUNDLE="$HOME/bf/transcripts.tar.gz"

[ -f "$KIT/cli/makefun.mjs" ] || { echo "kit tidak ada di $KIT"; exit 1; }
[ -f "$KEY" ] || { echo "keypair tidak ada di $KEY"; exit 1; }
[ "$(git rev-parse --show-toplevel 2>/dev/null)" = "$PWD" ] || { echo "jalankan di root repo entry"; exit 1; }

if grep -rq '"sample": true' app/; then
  echo "STOP: app/deals.js masih memuat data sample"; exit 1
fi

echo "== bundle"
node "$KIT/cli/makefun.mjs" bundle --repo . --effort high --out "$BUNDLE"

echo "== check"
node "$KIT/cli/makefun.mjs" check --repo . --transcripts "$BUNDLE"

echo "== submit (tanda tangan berlaku 10 menit, jadi langsung)"
node "$KIT/cli/makefun.mjs" submit \
  --competition "$SLUG" \
  --repo-url "https://github.com/$OWNER/$REPO" \
  --commit "$(git rev-parse HEAD)" \
  --title "$TITLE" \
  --bundle "$BUNDLE" \
  --keypair "$KEY"

echo "== status"
node "$KIT/cli/makefun.mjs" status
