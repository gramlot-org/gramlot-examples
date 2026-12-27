#!/usr/bin/env bash
set -euo pipefail
test "$RUNNER_ENVIRONMENT" = github-hosted
test "$KUBECONFIG" = "$RUNNER_TEMP/198.kubeconfig"
test "$(kubectl config current-context)" = kind-g198
export PYTHONPATH="$PWD/src:$PWD/tests"
kubectl -n g198 port-forward --address 127.0.0.1 service/primary 8198:8198 >"$RUNNER_TEMP/forward" 2>&1 &
forward=$!
trap 'kill "$forward" 2>/dev/null || true' EXIT
for i in {1..60}; do
  if curl -sf http://127.0.0.1:8198/ >/dev/null && curl -sf http://127.0.0.1:8198/mobile-application/ >/dev/null; then break; fi
  sleep .5
done
curl -fsS http://127.0.0.1:8198/mobile-application/catalog.json >/dev/null
python trials/gallery198/kind/rollback.py prime
python trials/gallery198/kind/measure.py before
python trials/gallery198/kind/rollback.py
python trials/gallery198/kind/measure.py after
node trials/gallery198/mobile.mjs | tee results/mobile-kind.txt
kubectl -n g198 rollout history deployment/mobile | tee results/history.txt
python trials/gallery198/kind/rollback.py stress
python trials/gallery198/kind/compare.py
