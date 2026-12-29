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
# Resolve the registry versions before packaging, then verify the installed image against that snapshot.
asql=$(sed -n 's/^asqueel==//p' "$RUNNER_TEMP/stable.txt")
test "$asql" = "$(jq -er .version "$ASQUEEL_JS/package.json")"
compiler=$(npm view @asqueel/asqueel-compiler dist-tags.latest)
release=$(jq -er .version package.json)
for mod in "$GRAMLOT_JS" "$GRAMLOT_JS_SERVER/server" "$GRAMLOT_JS_SERVER/serverless" "$ASQUEEL_JS" "$PWD"; do
  name=$(jq -er .name "$mod/package.json")
  actual=$(jq -er .version "$mod/package.json")
  latest=$(npm view "$name" dist-tags.latest)
  echo "$name $actual stable $latest"
  if [[ "$name" == @gramlot/* ]]; then
    # Gramlot packages share MAJOR.MINOR. A separate patch must be the current stable release.
    [[ "$actual" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
    test "${actual%.*}" = "${release%.*}"
    [[ "$actual" == "$release" || "$actual" == "$latest" ]]
    test "$actual" = "$(printf '%s\n' "$latest" "$actual" | sort -V | tail -1)"
  else
    test "$actual" = "$latest"
  fi
done
capacity 9216
export GALLERY_SERVERLESS_DIR="$work/exports"
npm run build
mkdir "$OUT/distributions"
python -m pip install build
python -m build --outdir "$OUT/distributions"
npm pack --ignore-scripts --silent --pack-destination "$OUT/distributions"
python scripts/check_release_assets.py "$OUT/distributions"
bundle=src/gramlot_examples/gallery/dist/gallery.js
fresh=$(sha256sum "$bundle" | cut -d' ' -f1)
test "$fresh" = "$(unzip -p "$OUT"/distributions/*.whl gramlot_examples/gallery/dist/gallery.js | sha256sum | cut -d' ' -f1)"
test "$fresh" = "$(tar -xzOf "$OUT"/distributions/*.tgz "package/$bundle" | sha256sum | cut -d' ' -f1)"
(cd "$OUT/distributions" && sha256sum * | tee ../distributions.sha256)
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
mkdir "$work/shared" "$work/node" "$work/rust" "$work/node/packages"
cp -R deploy/galleries/{chart-data,public-module,tab_page} "$work/shared/"
cp "$OUT"/distributions/*.tgz "$work/node/packages/"
for package in "$GRAMLOT_JS" "$GRAMLOT_JS_SERVER/server" "$ASQUEEL_JS"; do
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
# System Analysis is opt-in. The standard image needs no monitor dependency.
docker run --rm gramlot-gallery-node:local node --input-type=module -e '
  import assert from "node:assert/strict";
  import {createRequire} from "node:module";
  import "@asqueel/asqueel-js";
  const require = createRequire(import.meta.url);
  const pkg = require("./node_modules/@asqueel/asqueel-js/package.json");
  const compiler = createRequire(import.meta.resolve("@asqueel/asqueel-js"));
  const native = compiler("@asqueel/asqueel-compiler");
  assert.equal(native.supportsOptimization, true);
  const version = createRequire(compiler.resolve("@asqueel/asqueel-compiler"))("./package.json").version;
  console.log("Asqueel JS", pkg.version, "compiler", version);
  assert.deepEqual([pkg.version, version], process.argv.slice(1));
' "$asql" "$compiler"
system_version=$(docker run --rm gramlot-gallery-node:local node -e "
  const path = '/app/node_modules/systeminformation/package.json';
  if (require('node:fs').existsSync(path)) console.log(require(path).version);
")
if [[ -n "$system_version" ]]; then
  echo "Optional systeminformation $system_version"
  test "$system_version" = "$(npm view systeminformation dist-tags.latest)"
fi
cp "$RUNNER_TEMP/stable.txt" "$stage/stable.txt"
sed -e '/^COPY --from=gramlot_examples/d' \
  -e 's@/build/examples @@' \
  -e '/^FROM python:3.12-slim AS packages/a COPY --from=gallery_packages /*.whl /wheels/' \
  -e '/^WORKDIR \/app/a COPY --from=stable_deps /stable.txt /tmp/stable.txt' -e 's/pip install --no-cache-dir/pip install --constraint \/tmp\/stable.txt --no-cache-dir/' "$local_dir/Dockerfile.python" > "$stage/Dockerfile.python"
build_image python "$stage/Dockerfile.python" --build-context "stable_deps=$stage" --build-context "$downloads" \
  --build-context "gramlot_core=$GRAMLOT_JS/.." --build-context "gallery_packages=$OUT/distributions" \
  --build-context "gramlot_adapter=$GRAMLOT_PY_SERVER" deploy/galleries
docker run --rm gramlot-gallery-python:local python -m pip freeze
docker run --rm gramlot-gallery-python:local python -c '
import asqueel, sys
from importlib.metadata import version
print(asqueel.__file__, version("asqueel"))
assert version("asqueel") == sys.argv[1]
' "$asql"
python - "$work/rust" <<'PY'
import os, runpy, sys
from pathlib import Path
prepare = runpy.run_path("deploy/galleries/local/rust-build.py")["prepare_context"]
prepare(Path(sys.argv[1]), Path.cwd(), Path(os.environ["GRAMLOT_JS"]),
        Path(os.environ["GRAMLOT_RUST_SERVER"]), None)
PY
build_image rust "$work/rust/Dockerfile" "$work/rust"
capacity 2048
apps=(node rust python)
docker run --rm gramlot-gallery-node:local npm ls --depth=0
for app in "${apps[@]}"; do
  image="gramlot-gallery-$app:local"
  docker image inspect -f '{{.Id}}' "$image" > "$OUT/$app.id"
  cid=$(docker create "$image")
  docker cp "$cid:/gallery-shared" "$work/$app-files"
  docker rm "$cid"
  diff -qr "$work/shared" "$work/$app-files"
  rm -rf "$work/$app-files"
done
test "$zip_status" = 0
