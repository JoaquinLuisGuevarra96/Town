#!/usr/bin/env bash
# Mutation check: apply small mutations to source and confirm the test suite fails.
# Each mutation must be "killed" (tests fail). Threshold: 100% of listed mutations.
set -euo pipefail

cd "$(dirname "$0")/.."

TMP_DIR="tmp/mutation"
mkdir -p "$TMP_DIR"

# Format: file|sed-expression|description
MUTATIONS=(
  "src/core/world.ts|s/const SELL_PRICE = 7;/const SELL_PRICE = 8;/|world: sell price"
  "src/core/rng.ts|s/x ^= x << 13;/x ^= x << 14;/|rng: shift amount"
)

total=0
killed=0
survived=0

for entry in "${MUTATIONS[@]}"; do
  IFS='|' read -r file expr desc <<< "$entry"
  total=$((total + 1))
  backup="$TMP_DIR/$(basename "$file").bak"
  cp "$file" "$backup"
  sed -i "$expr" "$file"
  set +e
  bunx vitest run >/dev/null 2>&1
  status=$?
  set -e
  cp "$backup" "$file"
  if [ "$status" -ne 0 ]; then
    killed=$((killed + 1))
    echo "KILLED:   $desc"
  else
    survived=$((survived + 1))
    echo "SURVIVED: $desc  (tests still pass after mutation)"
  fi
done

echo ""
echo "Mutation results: $killed/$total killed, $survived survived."

if [ "$survived" -gt 0 ]; then
  echo "MUTATION CHECK FAILED: $survived mutation(s) survived."
  exit 1
fi

echo "MUTATION CHECK PASSED: all mutations killed."
exit 0
