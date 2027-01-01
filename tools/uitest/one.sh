#!/bin/sh
# Walks one lesson with every lesson before it marked as done: sh one.sh <unit id> <shots folder> [url]
cd "$(dirname "$0")"
ID=$1; OUT=$2; URL=${3:-http://localhost:4173/}
PATHS=$(python3 -c "import json;m=json.load(open('../../public/content/manifest.json'));ids=[u['id'] for u in m['units']];i=ids.index('$ID');print(','.join(ids[:i]));print('../../public/'+m['units'][i]['path'])")
SEED=$(echo "$PATHS" | head -1) OUT=$OUT/ node run.mjs "$URL" "$(echo "$PATHS" | tail -1)" > "$OUT.log" 2>&1
echo "OK $(grep -c '^OK' "$OUT.log")"; grep -E 'FAIL|errors' "$OUT.log"
