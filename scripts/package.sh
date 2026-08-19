#!/usr/bin/env bash
# Build dist/extension.js and produce cangjie-markdown-<version>.vsix.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

VERSION="$(node -p "require('./package.json').version" 2>/dev/null || python3 -c "import json;print(json.load(open('package.json'))['version'])")"
VSIX="cangjie-markdown-${VERSION}.vsix"

if command -v npm >/dev/null 2>&1; then
  echo "==> Installing dependencies"
  npm install --no-audit --no-fund

  echo "==> Bundling extension"
  npm run build

  echo "==> Running tests"
  npm test

  echo "==> Packaging with vsce"
  ./node_modules/.bin/vsce package --allow-missing-repository --out "$VSIX"
  echo "Wrote $ROOT/$VSIX"
  exit 0
fi

echo "npm not found; falling back to the Python packager."
echo "Note: the fallback cannot build dist/extension.js. Markdown preview"
echo "highlighting requires that bundle; without it only the editor grammar works."
exec python3 "$ROOT/scripts/package.py"
