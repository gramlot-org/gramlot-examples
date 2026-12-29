#!/usr/bin/env bash
set -euo pipefail
export PGHOST=127.0.0.1 PGPORT=5432 PGDATABASE=test_invoice_pg_xl
export PGPASSWORD=synthetic-local-test
export GRAMLOT_SITE_ICON_DIRECTORY="$RUNNER_TEMP/site-icons"
export GRAMLOT_EXAMPLES=$PWD
export GRAMLOT_GALLERY_SHARED="$PWD/deploy/galleries"
export GRAMLOT_CHART_DATA="$GRAMLOT_GALLERY_SHARED/chart-data"
test -s "$GRAMLOT_CHART_DATA/states.geojson"
archive=$(npm pack --silent --ignore-scripts --pack-destination "$RUNNER_TEMP")
sha256sum "$RUNNER_TEMP/$archive"
installed=node_modules/@gramlot/gramlot-examples
mkdir "$installed"
tar xzf "$RUNNER_TEMP/$archive" --strip-components=1 -C "$installed"
node --input-type=module -e "import '@gramlot/gramlot-js-server/gallery/base/asqueel'"
export PGPASSFILE="$RUNNER_TEMP/postgres.pgpass"
umask 077
printf '%s:%s:%s:*:%s\n' "$PGHOST" "$PGPORT" "$PGDATABASE" "$PGPASSWORD" > "$PGPASSFILE"
PGUSER=postgres psql -X -v ON_ERROR_STOP=1 -f deploy/galleries/local/fixture.sql -f deploy/galleries/local/fixture-readers.sql
PGUSER=gramlot_python_reader gramlot-gallery --port 8091 > "$RUNNER_TEMP/python.log" 2>&1 &
py=$!
PGUSER=gramlot_node_reader node "$installed/src/gramlot_examples/site.js" --port 8092 > "$RUNNER_TEMP/node.log" 2>&1 &
js=$!
ASQUEEL_PG_DSN="host=$PGHOST user=gramlot_rust_reader password=$PGPASSWORD dbname=$PGDATABASE" \
    "$RUNNER_TEMP/target/debug/gramlot-rust-gallery" "$RUNNER_TEMP/guide/runtime.json" > "$RUNNER_TEMP/rust.log" 2>&1 &
rs=$!
trap 'kill "$py" "$js" "$rs" 2>/dev/null || true' EXIT
bash scripts/check-localized-origins.sh http://127.0.0.1:8091 http://127.0.0.1:8092 http://127.0.0.1:8049
