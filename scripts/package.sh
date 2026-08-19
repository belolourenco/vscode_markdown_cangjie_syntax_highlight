#!/usr/bin/env bash
# Build cangjie-markdown-*.vsix in the project root.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if command -v npx >/dev/null 2>&1 && npx --yes @vscode/vsce --version >/dev/null 2>&1; then
  echo "Packaging with @vscode/vsce..."
  npx --yes @vscode/vsce package --allow-missing-repository --out "cangjie-markdown-0.0.1.vsix"
  echo "Wrote $ROOT/cangjie-markdown-0.0.1.vsix"
  exit 0
fi

echo "vsce/npx unavailable; using the Python fallback packager."
exec python3 "$ROOT/scripts/package.py"
