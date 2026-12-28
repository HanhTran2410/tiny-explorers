#!/bin/sh
# Builds the app and publishes dist/ to the gh-pages branch, which GitHub Pages serves.
# Usage: npm run deploy
set -e
cd "$(dirname "$0")/.."

REMOTE_URL=$(git remote get-url origin)
NAME=$(git config user.name)
EMAIL=$(git config user.email)
SOURCE=$(git rev-parse --short HEAD)

npm run build
touch dist/.nojekyll # serve files as they are, no Jekyll processing

TMP=$(mktemp -d)
cp -R dist/. "$TMP"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $SOURCE"
git push -q -f "$REMOTE_URL" gh-pages
cd - >/dev/null
rm -rf "$TMP"
echo "Published $SOURCE to gh-pages"
