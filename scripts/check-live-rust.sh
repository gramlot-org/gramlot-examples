#!/usr/bin/env bash
# Run only on a GitHub-hosted Linux runner with prepared develop checkouts.
set -euo pipefail
test "${RUNNER_ENVIRONMENT:-}" = github-hosted
: "${GRAMLOT_JS:?}" "${GRAMLOT_RUST_SERVER:?}" "${GRAMLOT_PY_SERVER:?}" "${GRAMLOT_JS_SERVER:?}"
export GRAMLOT_EXAMPLES="$PWD"
work="$PWD/build/live-rust"
mkdir -p "$work"
export GRAMLOT_GALLERY_CATALOG="$work/catalog.json" GRAMLOT_GALLERY_ROUTES="$work/routes.rs"
export GRAMLOT_LIVE_LESSONS=e01
export CARGO_PROFILE_DEV_DEBUG=0 CARGO_INCREMENTAL=0
started=$SECONDS
monitor= writer= server=
cleanup() {
    for pid in "$server" "$writer" "$monitor"; do
        if [[ -n "$pid" ]]; then kill "$pid" 2>/dev/null || true; fi
    done
    echo "Duration $((SECONDS-started)) s"
    awk 'NR==1 {start=$4; low=$4} $4<low {low=$4} END {print "Sampled peak delta MiB", start-low, "minimum free MiB", low}' "$work/space"
}
trap cleanup EXIT
(while true; do df -Pm . | tail -1 >> "$work/space"; sleep 3; done) &
monitor=$!
for repo in . "$GRAMLOT_JS" "$GRAMLOT_JS_SERVER" "$GRAMLOT_PY_SERVER" "$GRAMLOT_RUST_SERVER"; do
    echo "$repo $(git -C "$repo" rev-parse HEAD)"
done
node -v
rustc -V
python -V
install=(npm install --no-save --package-lock=false --no-audit --no-fund --install-links=false)
"${install[@]}" --prefix "$GRAMLOT_JS"
"${install[@]}" --prefix "$GRAMLOT_JS/../tools/gramlot-builder"
npm --prefix "$GRAMLOT_JS" run build
"${install[@]}" "$GRAMLOT_JS" "$GRAMLOT_JS_SERVER/server" "$GRAMLOT_JS_SERVER/serverless" playwright
"${install[@]}" --prefix "$GRAMLOT_RUST_SERVER" "$GRAMLOT_JS" "$GRAMLOT_JS_SERVER/serverless"
python -m pip install -q "$GRAMLOT_JS/.." "$GRAMLOT_PY_SERVER" psutil
python -m pip list | grep -E '^gramlot'
npm ls @gramlot/gramlot @gramlot/gramlot-js-server playwright --depth=0
node scripts/build-browser.mjs
node scripts/prepare-guide-rust.mjs "$work"
node "$GRAMLOT_RUST_SERVER/prepare.mjs" "$GRAMLOT_JS" "$work" "$PWD"
cargo build --manifest-path "$GRAMLOT_RUST_SERVER/gallery/Cargo.toml" --target-dir "$work/target" --jobs 2
binary="$work/target/debug/gramlot-rust-gallery"
sha256sum "$binary" | tee "$work/checksum"
npx --no-install playwright install --with-deps chromium > "$work/chromium.log" 2>&1 || { tail -30 "$work/chromium.log"; exit 1; }
cp -R src "$work/src"
export PYTHONPATH="$work/src"
python scripts/live_lesson.py e01 "$work/store" --expected 0 --rust-runtime "$work/runtime.json"
python scripts/live_lesson.py e01 "$work/store" --expected 1 --watch &
writer=$!
HOST=127.0.0.1 PORT=18095 "$binary" "$work/store/runtime-live.json" &
server=$!
origin=http://127.0.0.1:18095
curl -fsS --retry 10 --retry-connrefused --retry-delay 1 "$origin/gallery-live/e01.json" -o /dev/null
node scripts/verify_live_lesson.mjs "$work/src" "$origin"
node scripts/verify_live_index.mjs "$work/src" "$origin"
kill -0 "$writer" "$server"
sha256sum --check "$work/checksum"
