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
status=0
for target in py:8091 js:8092 rs:8049; do
    origin="http://127.0.0.1:${target#*:}/"
    curl -fsS --retry 12 --retry-connrefused --retry-delay 1 "$origin" -o /dev/null || { status=1; continue; }
    node scripts/verify-all-localized.mjs "${target%:*}" "$origin" "$RUNNER_TEMP/languages.jsonl" || status=1
done
python - "$RUNNER_TEMP/languages.jsonl" <<'PY'
import json,sys
rows=[json.loads(line) for line in open(sys.argv[1])]
print(len(rows), 'checks,', sum(bool(r['errors']) for r in rows), 'failed')
assert len(rows)==len({(r['runtime'],r['lang'],r['path']) for r in rows})==4986
PY
exit "$status"
