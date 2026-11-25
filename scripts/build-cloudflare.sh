#!/usr/bin/env bash
# Static-export build for Cloudflare Pages (output in ./out).
# The Netlify build (npm run build) is unaffected.
# Optional: put NEXT_PUBLIC_WEB3FORMS_KEY=... in .env.cloudflare (gitignored).
set -euo pipefail
cd "$(dirname "$0")/.."

if [ -f .env.cloudflare ]; then
  set -a; . ./.env.cloudflare; set +a
fi
if [ -z "${NEXT_PUBLIC_WEB3FORMS_KEY:-}" ]; then
  echo "WARNING: NEXT_PUBLIC_WEB3FORMS_KEY is not set: the forms will not work on Cloudflare." >&2
fi

# A static export can't contain the dynamic API route: move it aside for
# the build (the Pages Function replaces it) and always put it back.
API_DIR=src/app/api
PARKED=.cloudflare-build-api
if [ -d "$PARKED" ]; then
  echo "Found $PARKED from an interrupted build: restore it to $API_DIR first." >&2
  exit 1
fi
mv "$API_DIR" "$PARKED"
trap 'mv "$PARKED" "$API_DIR"' EXIT

rm -rf out
CLOUDFLARE_EXPORT=1 npx next build
# /api/episodes is served by the Pages Function (functions/api/episodes.ts),
# not by a build-time snapshot; __forms.html is only for Netlify Forms.
rm -rf out/api out/__forms.html
