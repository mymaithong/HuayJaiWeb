#!/usr/bin/env bash
set -euo pipefail
SOURCE="${HUAYJAI_APP_ROOT:-/Users/touch/Projects/HuayJai}"
TARGET="$(cd "$(dirname "$0")/.." && pwd)/Docs/Source"
test -f "$SOURCE/AGENTS.md" || { echo "HuayJai source not found: $SOURCE" >&2; exit 1; }
cp "$SOURCE/docs/reference/FIRESTORE_SCHEMA.md" "$TARGET/FIRESTORE_SCHEMA.snapshot.md"
cp "$SOURCE/docs/operations/FIREBASE_COST_GUIDE.md" "$TARGET/FIREBASE_COST_GUIDE.snapshot.md"
cp "$SOURCE/ProcessMapping.md" "$TARGET/ProcessMapping.snapshot.md"
cp "$SOURCE/firestore.rules" "$TARGET/firestore.rules.snapshot"
cp "$SOURCE/firestore.indexes.json" "$TARGET/firestore.indexes.snapshot.json"
(cd "$TARGET" && shasum -a 256 FIRESTORE_SCHEMA.snapshot.md FIREBASE_COST_GUIDE.snapshot.md ProcessMapping.snapshot.md firestore.rules.snapshot firestore.indexes.snapshot.json > source-manifest.sha256)
echo "Source snapshots synchronized from $SOURCE"

