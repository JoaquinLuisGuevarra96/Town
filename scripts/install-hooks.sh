#!/usr/bin/env bash
# Install the repository git hooks (pre-commit, commit-msg).
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
git -C "$root" config core.hooksPath .githooks
chmod +x "$root"/.githooks/pre-commit "$root"/.githooks/commit-msg "$root"/.githooks/pre-push
echo "Hooks installed. core.hooksPath = .githooks"
