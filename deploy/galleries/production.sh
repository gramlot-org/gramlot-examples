#!/usr/bin/env bash
# Run only on an ephemeral GitHub-hosted runner, from the Examples root.
set -euo pipefail
[[ "$RUNNER_OS" == Linux && "$RUNNER_ARCH" == X64 && "$OUT" == "$RUNNER_TEMP/candidate" ]]
local_dir=deploy/galleries/local
stage=$(mktemp -d "$PWD"/deploy/galleries/candidate.XXXXXXXX)
work=$(mktemp -d "$RUNNER_TEMP/gallery.XXXXXXXX")
trap 'rm -rf -- "$stage" "$work"' EXIT
capacity() {
  df -h . "$RUNNER_TEMP" /var/lib/docker
  docker system df
  for path in . "$RUNNER_TEMP" /var/lib/docker; do
    test "$(df -Pm "$path" | awk 'END {print $4}')" -ge "$1"
  done
}
capacity 9216
export GALLERY_SERVERLESS_DIR="$work/exports"
npm run build
node -e "import('./src/gramlot_examples/chart_gallery/pages/85-chart-reports/sales.js')"
(
node "$GRAMLOT_JS_SERVER/serverless/src/cli.js" gallery "$work/site"
(cd "$work/site" && zip -qr "$OUT/serverless.zip" .)
unzip -tq "$OUT/serverless.zip"
unzip -q "$OUT/serverless.zip" -d "$work/check"
diff -qr "$work/site" "$work/check"
node "$GRAMLOT_JS_SERVER/serverless/scripts/verify_gallery_browser.mjs" "$PWD/node_modules/playwright/index.mjs" chromium "$work/check"
(cd "$OUT" && sha256sum serverless.zip | tee serverless.sha256 && stat -c %s serverless.zip)
rm -rf "$work/check" "$work/site"
) &
zip_pid=$!
npm run build:serverless
npm run test:serverless -- "$GALLERY_SERVERLESS_DIR"
zip_status=0
wait "$zip_pid" || zip_status=$?
# Keep fixture scripts at the same relative depth. Only password volumes remain.
cp -R "$local_dir/." "$stage/"
sed -i '\|:/gallery-shared/|d' "$stage/compose.yaml"
if grep -Eq '^[[:space:]]+- .*:/gallery-shared' "$stage/compose.yaml"; then exit 1; fi
mkdir "$work/shared" "$work/node" "$work/rust" "$work/node/packages"
cp -R deploy/galleries/{chart-data,public-module,tab_page} "$work/shared/"
for package in "$GRAMLOT_JS" "$PWD" "$GRAMLOT_JS_SERVER/server" "$ASQUEEL_JS"; do
  (cd "$package" && npm pack --ignore-scripts --silent --pack-destination "$work/node/packages")
done
cp deploy/galleries/verify-node-database.mjs "$work/node/"
build_image() {
  local app=$1 file=$2
  shift 2
  capacity 3072
  cp "$file" "$work/$app.df"
  printf '\nCOPY --from=shared_assets / /gallery-shared/\nENV GRAMLOT_GALLERY_SHARED=/gallery-shared\n' >> "$work/$app.df"
  docker buildx build --platform linux/amd64 --load -t "gramlot-gallery-$app:local" \
    --label "org.opencontainers.image.revision=$GITHUB_SHA" \
    --label "org.opencontainers.image.source=$GITHUB_SERVER_URL/$GITHUB_REPOSITORY" \
    --build-context "shared_assets=$work/shared" --file "$work/$app.df" "$@"
}
downloads="gallery_downloads=$GALLERY_SERVERLESS_DIR"
build_image node "$local_dir/Dockerfile.node" --build-context "$downloads" "$work/node"
if [[ "$PY_READY" == success ]]; then
  cp "$RUNNER_TEMP/stable.txt" "$stage/stable.txt"
  sed -e '/^WORKDIR \/app/a COPY --from=stable_deps /stable.txt /tmp/stable.txt' -e 's/pip install --no-cache-dir/pip install --constraint \/tmp\/stable.txt --no-cache-dir/' "$local_dir/Dockerfile.python" > "$stage/Dockerfile.python"
  build_image python "$stage/Dockerfile.python" --build-context "stable_deps=$stage" --build-context "$downloads" \
  --build-context "gramlot_core=$GRAMLOT_JS/.." --build-context "gramlot_examples=$PWD" \
  --build-context "gramlot_adapter=$GRAMLOT_PY_SERVER" deploy/galleries
  docker run --rm gramlot-gallery-python:local python -m pip freeze
fi
python - "$work/rust" <<'PY'
import os, runpy, sys
from pathlib import Path
prepare = runpy.run_path("deploy/galleries/local/rust-build.py")["prepare_context"]
prepare(Path(sys.argv[1]), Path.cwd(), Path(os.environ["GRAMLOT_JS"]),
        Path(os.environ["GRAMLOT_RUST_SERVER"]), None)
PY
build_image rust "$work/rust/Dockerfile" "$work/rust"
capacity 2048
apps=(node rust)
if [[ "$PY_READY" == success ]]; then apps+=(python); fi
docker run --rm gramlot-gallery-node:local npm ls --depth=0
for mod in "$GRAMLOT_JS" "$GRAMLOT_JS_SERVER/server" "$GRAMLOT_JS_SERVER/serverless" "$ASQUEEL_JS" "$PWD"; do
  name=$(jq -er .name "$mod/package.json")
  actual=$(jq -er .version "$mod/package.json")
  latest=$(npm view "$name" dist-tags.latest)
  echo "$name $actual stable $latest"
  test "$actual" = "$latest"
done
declare -A ids
for app in "${apps[@]}"; do
  image="gramlot-gallery-$app:local"
  ids[$app]=$(docker image inspect -f '{{.Id}}' "$image")
  cid=$(docker create "$image")
  docker cp "$cid:/gallery-shared" "$work/$app-files"
  docker rm "$cid"
  diff -qr "$work/shared" "$work/$app-files"
  rm -rf "$work/$app-files"
done
# Check actual container identities before executing the existing browser suite.
python - "$stage/test-images.sh" <<'CHECK'
from pathlib import Path
import sys
path = Path(sys.argv[1])
source = path.read_text()
marker = '    docker inspect --format'
if source.count(marker) != 1:
    raise SystemExit("Unexpected fixture script")
check = '''    test "$(docker inspect -f "{{.Image}}" "$(docker compose ps -q "$service")")" = "$(docker image inspect -f "{{.Id}}" "gramlot-gallery-$service:local")"'''
path.write_text(source.replace(marker, check + "\n" + marker))
CHECK
if [[ "$PY_READY" == success ]]; then
  bash "$stage/test-images.sh"
else
  echo '::warning::Python unavailable. Partial Node and Rust tests only. No release.'
  sed -e 's/up -d python node rust/up -d node rust/' -e 's/in python node rust/in node rust/' -e '/^python_url=/d' -e '/^editable_id=$(docker/,$d' "$stage/test-images.sh" > "$stage/independent.sh"
  echo 'node ../../../scripts/verify_pagestore_gallery_parity.mjs "JavaScript=$node_url" "Rust=$rust_url"' >> "$stage/independent.sh"
  bash "$stage/independent.sh"
fi

mkdir "$OUT/images"
cd "$OUT/images"
cp ../sources .
if [[ "$zip_status" == 0 ]]; then cp ../serverless.sha256 .; fi
for app in "${apps[@]}"; do
  capacity 2048
  skopeo copy --dest-compress "docker-daemon:gramlot-gallery-$app:local" "dir:$app"
  test "$(jq -er .config.digest "$app/manifest.json")" = "${ids[$app]}"
  jq -r '.layers[],.config | .digest | split(":")[1] | .+"  "+.' "$app/manifest.json" | (cd "$app" && sha256sum -c --quiet)
  skopeo manifest-digest "$app/manifest.json" | tee "$app.digest"
  du -sb "$app"
done
find . -type f ! -name SHA256SUMS -print0 | sort -z | xargs -0 sha256sum > SHA256SUMS
echo "checksum=$(sha256sum SHA256SUMS | cut -d' ' -f1)" >> "$GITHUB_OUTPUT"
test "$zip_status" = 0
du -sh . ../serverless.zip
capacity 1024
