#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

TARGET="src/core/world.ts"
BACKUP="tmp/mutation/world.ts.bak"
mkdir -p tmp/mutation
cp "$TARGET" "$BACKUP"
trap 'cp "$BACKUP" "$TARGET"' EXIT

sed -i 's/const SELL_PRICE = 7;/const SELL_PRICE = 8;/' "$TARGET"

set +e
bunx vitest run >/dev/null 2>&1
STATUS=$?
set -e

if [ "$STATUS" -eq 0 ]; then
  echo "MUTATION CHECK FAILED: tests still pass after mutation"
  exit 1
fi

echo "MUTATION CHECK PASSED: tests failed as expected"
exit 0