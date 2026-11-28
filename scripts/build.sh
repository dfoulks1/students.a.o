#!/usr/bin/env bash
# Build the site into public/. Works by hand or as a git pre-commit hook:
#   ln -s ../../scripts/build.sh .git/hooks/pre-commit
# A failed build exits non-zero, which blocks the commit.
# Set HUGO=/path/to/hugo if it is not on PATH.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
HUGO="${HUGO:-hugo}"
command -v "$HUGO" >/dev/null || { echo "build.sh: hugo not found (set HUGO=/path/to/hugo)" >&2; exit 1; }
"$HUGO" --gc --cleanDestinationDir --destination public
echo "build.sh: built public/ with $("$HUGO" version | cut -d' ' -f1-2)"
