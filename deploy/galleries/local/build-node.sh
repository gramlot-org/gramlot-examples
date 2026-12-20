#!/bin/sh
# Build the local Node gallery from candidate packages, including their browser assets.
set -eu
: "${GRAMLOT_JS:?Set GRAMLOT_JS to the Gramlot core js directory}"
: "${GRAMLOT_JS_SERVER:?Set GRAMLOT_JS_SERVER to the JavaScript adapter checkout}"
: "${ASQUEEL_JS:?Set ASQUEEL_JS to the checkout exporting adapters/postgres}"
here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
deploy=$(dirname "$here")
examples=$(CDPATH='' cd -- "$deploy/../.." && pwd)
context=$(mktemp -d)
trap 'rm -rf "$context"' EXIT
mkdir "$context/packages"
npm --prefix "$GRAMLOT_JS" run build
npm --prefix "$examples" run build
for package in "$GRAMLOT_JS" "$examples" "$GRAMLOT_JS_SERVER/server" "$ASQUEEL_JS"; do
    (cd "$package" && npm pack --ignore-scripts --silent --pack-destination "$context/packages")
done
cp "$here/Dockerfile.node" "$context/Dockerfile"
cp "$deploy/verify-node-database.mjs" "$context/"
if [ "${GALLERY_PUSH:-0}" = 1 ]; then output=--push; else output=--load; fi
downloads=${GALLERY_SERVERLESS_DIR:-"$examples/build/serverless"}
mkdir -p "$downloads"
docker buildx build "$output" --build-context "gallery_downloads=$downloads" --tag "${GALLERY_NODE_IMAGE:-gramlot-gallery-node:local}" "$context"
