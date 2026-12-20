#!/usr/bin/env bash
# Check, commit everything and push. Usage: scripts/push.sh "message"
set -e
cd "$(dirname "$0")/.."
git pull --rebase --autostash
python3 scripts/build_platforms.py --check
python3 -m unittest -q tests.test_stackbook
git add -A
git diff --cached --quiet && { echo "Nothing to push."; exit 0; }
git commit -m "${1:-Update}"
git push
