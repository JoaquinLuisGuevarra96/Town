#!/usr/bin/env bash
# Cheap check: fail if any commit message contains an AI attribution trailer.
# Usage: scripts/check-commits.sh [range]
# Default range: all commits reachable from HEAD not in origin/main.

set -euo pipefail

range="${1:-origin/main..HEAD}"
if ! git rev-parse --verify origin/main >/dev/null 2>&1; then
  range="HEAD"
fi

if git log --format='%B' $range | grep -iE 'co-authored-by:.*(codebuff|claude|gpt|copilot|openai)|generated with.*(codebuff|claude|gpt|copilot|openai)'; then
  echo "FAIL: AI attribution trailer found in a commit message." >&2
  exit 1
fi

echo "OK: no AI attribution trailers found."
