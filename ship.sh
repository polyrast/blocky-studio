#!/usr/bin/env bash
# Stage, commit and push. A push to main starts the 4x parallel render workflow.
# Usage: ./ship.sh ["commit message"]
set -euo pipefail

cd "$(dirname "$0")"

BRANCH="main"
MESSAGE="${1:-Render R6 test clip}"

if [ ! -d .git ]; then
  git init -b "$BRANCH"
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "No 'origin' remote is set." >&2
  echo "Add one first: git remote add origin git@github.com:<owner>/<repo>.git" >&2
  exit 1
fi

git add -A

if git diff --cached --quiet; then
  echo "Nothing to commit."
else
  git commit -m "$MESSAGE"
fi

git branch -M "$BRANCH"

# GitHub rejects the plain username with some gh tokens; x-access-token works for HTTPS pushes.
if command -v gh >/dev/null 2>&1 && gh auth token >/dev/null 2>&1; then
  git -c credential.helper= \
      -c credential.helper='!f() { echo username=x-access-token; echo "password=$(gh auth token)"; }; f' \
      push -u origin "$BRANCH"
else
  git push -u origin "$BRANCH"
fi

echo "Pushed to origin/$BRANCH. The 4x render workflow starts on GitHub Actions."
