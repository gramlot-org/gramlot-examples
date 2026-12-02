#!/bin/sh
set -eu
ASQUEEL_PG_DSN=$(cat /run/pgpass/asqueel.dsn)
export ASQUEEL_PG_DSN
exec /usr/local/bin/gramlot-gallery /opt/gallery/runtime.json
