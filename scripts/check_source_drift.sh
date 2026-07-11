#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="${HUAYJAI_APP_ROOT:-/Users/touch/Projects/HuayJai}"
TARGET="$ROOT/Docs/Source"
declare -a PAIRS=(
  "docs/reference/FIRESTORE_SCHEMA.md:FIRESTORE_SCHEMA.snapshot.md"
  "docs/operations/FIREBASE_COST_GUIDE.md:FIREBASE_COST_GUIDE.snapshot.md"
  "ProcessMapping.md:ProcessMapping.snapshot.md"
  "firestore.rules:firestore.rules.snapshot"
  "firestore.indexes.json:firestore.indexes.snapshot.json"
)
drift=0
for pair in "${PAIRS[@]}"; do
  source_file="${pair%%:*}"; snapshot_file="${pair#*:}"
  if ! cmp -s "$SOURCE/$source_file" "$TARGET/$snapshot_file"; then
    echo "Drift: $source_file" >&2; drift=1
  fi
done
if (( drift != 0 )); then
  echo "Review App changes, then run: npm run sync:source" >&2; exit 1
fi
echo "Source contract snapshots are current."
