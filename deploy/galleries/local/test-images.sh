#!/bin/sh
# Test the local candidate images against a fresh synthetic data set.
set -eu
cd "$(dirname "$0")"
run=$(mktemp -d)
export COMPOSE_PROJECT_NAME="gramlot-ci-$(basename "$run" | tr '[:upper:].' '[:lower:]-')"
export GALLERY_RESOURCE_PREFIX="$COMPOSE_PROJECT_NAME"
export GALLERY_EXTERNAL_RESOURCES=false GALLERY_PGHOST=fixture-pg
export GALLERY_PYTHON_PORT=0 GALLERY_NODE_PORT=0 GALLERY_RUST_PORT=0
export COMPOSE_PROFILES=fixture
unset GALLERY_PYTHON_EDIT_FLAG
editable_id=
cleanup() {
    if [ -n "$editable_id" ]; then docker rm -f "$editable_id" >/dev/null; fi
    docker compose down --volumes
    rmdir "$run"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
docker compose up -d --wait fixture-pg
docker compose up -d python node rust
for service in python node rust; do
    actual=$(docker inspect -f '{{.Image}}' "$(docker compose ps -q "$service")")
    test "$actual" = "$(docker image inspect -f '{{.Id}}' "gramlot-gallery-$service:local")"
    docker inspect --format '{{.Name}} {{.Image}}' "$(docker compose ps -q "$service")"
done
origin() {
    url=http://$1
    curl --fail --silent --show-error --retry 40 --retry-delay 1 --retry-all-errors \
        --max-time 5 "$url/advanced_gallery/" >/dev/null
    printf '%s\n' "$url"
}
python_url=$(origin "$(docker compose port python 8080)")
node_url=$(origin "$(docker compose port node 8080)")
rust_url=$(origin "$(docker compose port rust 8080)")
docker compose exec -T node node /app/verify-node-database.mjs
editable_id=$(docker compose run -d --no-deps -p 127.0.0.1::8080 python gramlot-gallery --host 0.0.0.0 --port 8080 --remote-edit)
editable_url=$(origin "$(docker port "$editable_id" 8080/tcp)")
node ../../../scripts/verify_python_remote_edit.mjs "$editable_url" "$python_url"
sh check-images.sh "$python_url" "$node_url" "$rust_url"
if [ "${GALLERY_CHECK_EDITORIAL:-}" = 1 ]; then
    docker compose run --rm --no-deps -T -v "$(command -v bun):/usr/local/bin/bun:ro" node bun /app/verify-node-database.mjs
    (cd ../../.. && bash scripts/check-localized-origins.sh "$python_url" "$node_url" "$rust_url")
    # The editorial replica test stops the three original services. Run it last.
    bash check-editorial.sh
fi
