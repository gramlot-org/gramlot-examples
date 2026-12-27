#!/usr/bin/env bash
set -euo pipefail
test "$RUNNER_ENVIRONMENT" = github-hosted
export PYTHONPATH="$PWD/src:$PWD/tests"
export GRAMLOT_GALLERY_SHARED="$RUNNER_TEMP/shared" GRAMLOT_EDITORIAL_KEYS='*'
export GRAMLOT_SITE_ICON_DIRECTORY="$RUNNER_TEMP/icons" BUNDLE="$RUNNER_TEMP/edition"
mkdir -p "$GRAMLOT_SITE_ICON_DIRECTORY" results
python deploy/galleries/prepare-mobile.py build/mobile/examples/mobile_application "$GRAMLOT_GALLERY_SHARED/public-module/mobile_application"
python scripts/editorial_bundle.py "$BUNDLE" --source "$GITHUB_SHA" --revision 1
(cd "$BUNDLE" && sha256sum --quiet -c SHA256SUMS)
sha256sum "$BUNDLE/manifest.json" "$GRAMLOT_GALLERY_SHARED/public-module/mobile_application/assets/device-provider.js" src/gramlot_examples/gallery/dist/gallery.js > results/inputs.sha256
python -m pytest -q --disable-warnings tests/test_gallery_workers.py tests/test_mobile_artifact.py tests/test_gallery_modules.py tests/test_gallery_localized.py
stop_app() {
    if [[ -n ${pid:-} ]]; then
        kill -TERM "$pid" 2>/dev/null || true
        wait "$pid" || true
        pid=
    fi
}
trap stop_app EXIT
for mode in local subprocess prepared; do
    python trials/gallery198/serve.py "$mode" > "$RUNNER_TEMP/$mode.log" 2>&1 &
    pid=$!
    python trials/gallery198/load.py "$mode" "$pid" results || { tail -45 "$RUNNER_TEMP/$mode.log"; exit 1; }
    stop_app
done
for mode in subprocess prepared; do
    python trials/gallery198/serve.py "$mode" > "$RUNNER_TEMP/browser-$mode.log" 2>&1 &
    pid=$!
    origin=http://127.0.0.1:8198
    for attempt in {1..80}; do
        if curl -sf "$origin/" >/dev/null && curl -sf "$origin/mobile-application/" >/dev/null; then break; fi
        sleep .5
    done
    echo "Browser $mode"
    node trials/gallery198/mobile.mjs | tee "results/mobile-$mode.txt"
    node scripts/verify_editorial_bundle.mjs --preview "$BUNDLE" "$origin" "$origin" | tee "results/editorial-$mode.txt"
    (cd "$BUNDLE" && sha256sum --quiet -c SHA256SUMS)
    stop_app
done
