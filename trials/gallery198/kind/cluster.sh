#!/usr/bin/env bash
set -euo pipefail
test "$RUNNER_ENVIRONMENT" = github-hosted
test "$KUBECONFIG" = "$RUNNER_TEMP/198.kubeconfig"
mkdir -p "$RUNNER_TEMP/bin"
cd "$RUNNER_TEMP/bin"
curl -fsSL --retry 3 https://github.com/kubernetes-sigs/kind/releases/download/v0.33.0/kind-linux-amd64 -o kind
echo 'aee6151561422756b764a4ae28e7f44cda5af5a9eead3cc9985112b1de8d8e0d  kind' | sha256sum -c
curl -fsSL --retry 3 https://dl.k8s.io/release/v1.38.0/bin/linux/amd64/kubectl -o kubectl
echo '1926169e7cc6b4db41157ea544fb523ef2bf610602d2685839e5628fea9c6cdd  kubectl' | sha256sum -c
chmod +x kind kubectl
export PATH="$PWD:$PATH"
echo "$PWD" >> "$GITHUB_PATH"
cd "$GITHUB_WORKSPACE"
kind version | tee results/runtime.txt
docker version --format '{{.Server.Version}}' >> results/runtime.txt
kind build node-image --type release v1.38.0 --image kindest/node:pilot198
kind create cluster --name g198 --image kindest/node:pilot198 --wait 120s --kubeconfig "$KUBECONFIG"
test "$(kubectl config current-context)" = kind-g198
kubectl version | tee -a results/runtime.txt
kubectl get nodes
