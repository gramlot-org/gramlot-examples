#!/usr/bin/env bash
# Run after the ordinary image tests, using the same Compose project and image IDs.
set -euo pipefail
test "${RUNNER_ENVIRONMENT:-}" = github-hosted
scripts=$(realpath ../../../scripts)
work=$(mktemp -d "$RUNNER_TEMP/editorial.XXXXXXXX")
mkdir -p "$OUT/editorial" "$work/replica0" "$work/replica1"
docker run --rm --entrypoint python -v "$scripts:/probe:ro" gramlot-gallery-python:local \
    /probe/prepare_editorial.py e01 --source "$GITHUB_SHA" --revision 1 > "$work/e01.json"
cp "$work/e01.json" "$OUT/editorial/"
(cd "$OUT/editorial" && sha256sum e01.json | tee SHA256SUMS)
mkdir "$OUT/editorial-all"
docker run --rm --entrypoint python --user "$(id -u):$(id -g)" -v "$scripts:/probe:ro" \
    -v "$OUT/editorial-all:/bundle" gramlot-gallery-python:local \
    /probe/editorial_bundle.py /bundle --source "$GITHUB_SHA" --revision 1
(cd "$OUT/editorial-all" && sha256sum --quiet -c SHA256SUMS)
cp -R "$OUT/editorial-all" "$work/shared"
docker compose stop python node rust
docker pull nginx:stable-alpine
proxy=$(docker image inspect -f '{{index .RepoDigests 0}}' nginx:stable-alpine)
echo "Preview proxy $proxy"
ids=()
cleanup() {
    if (( ${#ids[@]} )); then docker rm -f "${ids[@]}" >/dev/null; fi
    ids=()
}
trap cleanup EXIT
for keys in e01 '*'; do
for service in python node rust; do
    echo "Editorial preview: $service $keys"
    origins=()
    image=$(docker image inspect -f '{{.Id}}' "gramlot-gallery-$service:local")
    for replica in 0 1; do
        cid=$(docker compose run -d --no-deps -p 127.0.0.1::8080 -e GRAMLOT_EDITORIAL_KEYS="$keys" "$service")
        ids+=("$cid")
        test "$(docker inspect -f '{{.Image}}' "$cid")" = "$image"
        upstream=$(docker port "$cid" 8080/tcp)
        curl -fsS --retry 40 --retry-all-errors --retry-delay 1 --max-time 5 "http://$upstream/gallery/" >/dev/null
        port=$((19410+replica))
        cat > "$work/$replica.conf" <<EOF
server {
    listen 127.0.0.1:$port;
    include /etc/nginx/editorial.inc;
    location / {
        proxy_set_header Host \$http_host;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_pass http://$upstream;
    }
}
EOF
        projection="$work/replica$replica"
        if [[ "$keys" == '*' ]]; then projection="$work/shared"; fi
        ids+=("$(docker run -d --network host --entrypoint nginx \
            -v "$work/$replica.conf:/etc/nginx/conf.d/default.conf:ro" \
            -v "$PWD/editorial.nginx:/etc/nginx/editorial.inc:ro" \
            -v "$projection:/gallery-editorial:ro" "$proxy" -g 'daemon off;')")
        origins+=("http://127.0.0.1:$port")
        curl -fsS --retry 8 --retry-all-errors --retry-delay 1 "http://127.0.0.1:$port/" >/dev/null
    done
    if [[ "$keys" == '*' ]]; then
        node "$scripts/verify_editorial_bundle.mjs" --preview "$work/shared" "${origins[@]}"
    else
        node "$scripts/verify_editorial.mjs" --preview "$work" "${origins[@]}"
    fi
    for cid in "${ids[@]}"; do test "$(docker inspect -f '{{.RestartCount}}' "$cid")" = 0; done
    cleanup
done
done
