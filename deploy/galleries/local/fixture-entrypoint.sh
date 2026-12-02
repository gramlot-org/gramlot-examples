#!/bin/sh
set -eu
case "$RESOURCE_PREFIX:$EXTERNAL_RESOURCES" in
    gramlot-ci-*:false) ;;
    *) echo 'Run the fixture through test-images.sh with private test volumes.' >&2; exit 1 ;;
esac
umask 077
for service in python node rust; do
    directory=/credentials/$service
    role=gramlot_${service}_reader
    uid=1000
    if [ "$service" = python ]; then uid=10001; fi
    printf 'fixture-pg:5432:%s:%s:%s\n' "$POSTGRES_DB" "$role" "$POSTGRES_PASSWORD" > "$directory/postgres.pgpass"
    chown "$uid" "$directory/postgres.pgpass"
done
printf 'host=fixture-pg port=5432 dbname=%s user=gramlot_rust_reader password=%s\n' \
    "$POSTGRES_DB" "$POSTGRES_PASSWORD" > /credentials/rust/asqueel.dsn
chown 1000 /credentials/rust/asqueel.dsn
exec docker-entrypoint.sh "$@"
