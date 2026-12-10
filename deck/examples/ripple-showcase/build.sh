#!/usr/bin/env bash
# Build the example: pptxgenjs -> harden.py -> morph.py -> check_morph.py -> contact sheet (if LibreOffice is there).
# Run from this folder after `npm install`. Screens: `node shots.mjs` from the repo root (see README.md).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; SCRIPTS="$HERE/../../scripts"; TMP="$(mktemp -d)"
node "$HERE/build.js" "$TMP/raw.pptx"
python3 "$SCRIPTS/harden.py" "$TMP/raw.pptx" "$TMP/hard.pptx"
python3 "$SCRIPTS/morph.py" "$TMP/hard.pptx" "$HERE/ripple-showcase.pptx" "$HERE/spec.json"
python3 "$SCRIPTS/check_morph.py" "$HERE/ripple-showcase.pptx"
if command -v soffice >/dev/null && command -v pdftoppm >/dev/null; then
  python3 "$SCRIPTS/contact_sheet.py" "$HERE/ripple-showcase.pptx" "$HERE/contact-sheet.png"
fi
rm -rf "$TMP"
