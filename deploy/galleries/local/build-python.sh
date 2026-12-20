#!/bin/sh
# Build the candidate wheels and image from their source and generated browser assets.
set -eu
: "${GRAMLOT_JS:?Set GRAMLOT_JS to the Gramlot core js directory}"
: "${GRAMLOT_PY_SERVER:?Set GRAMLOT_PY_SERVER to the Python adapter checkout}"
here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
deploy=$(dirname "$here")
examples=$(CDPATH='' cd -- "$deploy/../.." && pwd)
core=$(CDPATH='' cd -- "$GRAMLOT_JS/.." && pwd)
npm --prefix "$GRAMLOT_JS" run build
npm --prefix "$examples" run build
if [ -n "${KAJENN_DB:-}" ]; then
    set -- --build-context "kajenn_db_source=$KAJENN_DB"
else
    set --
fi
if [ "${GALLERY_PUSH:-0}" = 1 ]; then output=--push; else output=--load; fi
downloads=${GALLERY_SERVERLESS_DIR:-"$examples/build/serverless"}
mkdir -p "$downloads"
docker buildx build "$@" "$output" --build-context "gallery_downloads=$downloads" --tag "${GALLERY_PYTHON_IMAGE:-gramlot-gallery-python:local}" \
    --build-context "gramlot_core=$core" --build-context "gramlot_examples=$examples" \
    --build-context "gramlot_adapter=$GRAMLOT_PY_SERVER" --file "$here/Dockerfile.python" "$deploy"
