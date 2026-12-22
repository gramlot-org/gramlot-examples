#!/usr/bin/env bash
# Run only on an ephemeral GitHub-hosted runner, from the Examples root.
set -euo pipefail
[[ "$RUNNER_OS" == Linux && "$RUNNER_ARCH" == X64 && "$OUT" == "$RUNNER_TEMP/candidate" ]]
capacity() {
  df -h . "$RUNNER_TEMP" /var/lib/docker
  docker system df
  for path in . "$RUNNER_TEMP" /var/lib/docker; do
    test "$(df -Pm "$path" | awk 'END {print $4}')" -ge "$1"
  done
}
apps=(node rust python)
mkdir "$OUT/images"
cd "$OUT/images"
cp ../sources ../distributions.sha256 .
cp ../serverless.sha256 .
for app in "${apps[@]}"; do
  capacity 2048
  skopeo copy --dest-compress "docker-daemon:gramlot-gallery-$app:local" "dir:$app"
  test "$(jq -er .config.digest "$app/manifest.json")" = "$(cat "$OUT/$app.id")"
  jq -r '.layers[],.config | .digest | split(":")[1] | .+"  "+.' "$app/manifest.json" | (cd "$app" && sha256sum -c --quiet)
  skopeo manifest-digest "$app/manifest.json" | tee "$app.digest"
  du -sb "$app"
done
find . -type f ! -name SHA256SUMS -print0 | sort -z | xargs -0 sha256sum > SHA256SUMS
echo "checksum=$(sha256sum SHA256SUMS | cut -d' ' -f1)" >> "$GITHUB_OUTPUT"
du -sh . ../serverless.zip
capacity 1024
