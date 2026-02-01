#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
OUT_DIR="$PROJECT_DIR/out"
BUNDLE_DIR=$(mktemp -d)
ZIP_PATH="$PROJECT_DIR/public/downloads/ekphrasis-bundle.zip"

echo "==> Building full carousel (no freemium gate)..."
cd "$PROJECT_DIR"
NEXT_PUBLIC_ACCESS_LEVEL=full npx next build

echo "==> Copying static export..."
cp -R "$OUT_DIR/" "$BUNDLE_DIR/"

echo "==> Fixing asset paths to relative..."
# Fix HTML files: absolute paths → relative paths
find "$BUNDLE_DIR" -name "*.html" -exec sed -i '' \
  -e 's|href="/_next/|href="./_next/|g' \
  -e 's|src="/_next/|src="./_next/|g' \
  -e 's|href="/images/|href="./images/|g' \
  -e 's|src="/images/|src="./images/|g' \
  -e 's|"/_next/|"./_next/|g' \
  {} +

# Fix JS files: absolute asset references → relative
find "$BUNDLE_DIR" -name "*.js" -exec sed -i '' \
  -e 's|"/_next/|"./_next/|g' \
  -e 's|"/images/|"./images/|g' \
  {} +

echo "==> Creating ZIP bundle..."
mkdir -p "$(dirname "$ZIP_PATH")"
rm -f "$ZIP_PATH"
cd "$BUNDLE_DIR"
zip -r "$ZIP_PATH" . -x "*.DS_Store"

echo "==> Cleaning up..."
rm -rf "$BUNDLE_DIR"

echo "==> Rebuilding freemium version..."
cd "$PROJECT_DIR"
npx next build

echo "==> Done! Bundle: $ZIP_PATH"
