#!/usr/bin/env bash
set -euo pipefail
test "$RUNNER_ENVIRONMENT" = github-hosted
test "$(kubectl config current-context)" = kind-g198
test "$KUBECONFIG" = "$RUNNER_TEMP/198.kubeconfig"
trial=trials/gallery198/kind
context="$RUNNER_TEMP/images"
mkdir -p "$context"
cp -R src "$context/src"
cp "$trial/site198.py" "$context/"
cp results/python.txt "$RUNNER_TEMP/host-versions"
python -m pip freeze > "$context/requirements.txt"
python deploy/galleries/prepare-mobile.py build/mobile/examples/mobile_application "$context/shared/public-module/mobile_application"
sha256sum "$context/shared/public-module/mobile_application/assets/device-provider.js" | cut -d' ' -f1 > results/asset-a
docker build --load --provenance=false -t gallery198:a -f "$trial/Dockerfile" "$context"
mkdir "$RUNNER_TEMP/empty"
docker build --load --provenance=false -t gallery198:b -f "$trial/variant.Dockerfile" "$RUNNER_TEMP/empty"
for name in legacy stream; do
  ref=095d7858cbf144465ed8572273f794c09fa5aafa
  if [[ "$name" == stream ]]; then ref=788d2dac38464e9180a63f1636477b086894ff86; fi
  git show "$ref:src/gramlot_examples/kajenn_gallery.py" > "$RUNNER_TEMP/empty/kajenn_gallery.py"
  echo "$name $ref $(sha256sum "$RUNNER_TEMP/empty/kajenn_gallery.py" | cut -d' ' -f1)" >> results/references
  docker build --load --provenance=false -t "gallery198:$name" -f "$trial/reference.Dockerfile" "$RUNNER_TEMP/empty"
done
lscpu | grep -E 'Model name|^CPU\(s\):' > results/host.txt
docker image inspect --format '{{index .RepoTags 0}} {{.Id}} {{.Size}}' kindest/node:pilot198 gallery198:a gallery198:b gallery198:legacy gallery198:stream | tee results/images.txt
docker run --rm --network none gallery198:b sha256sum /app/shared/public-module/mobile_application/assets/device-provider.js | cut -d' ' -f1 > results/asset-b
docker run --rm --network none gallery198:a python -m pip freeze > results/image-versions
diff "$context/requirements.txt" results/image-versions
kind load docker-image --name g198 gallery198:a gallery198:b gallery198:legacy gallery198:stream
kubectl create namespace g198
kubectl config set-context --current --namespace=g198
keys=$(mktemp -d)
trap 'rm -rf "$keys"' EXIT
(
  cd "$keys"
  umask 077
  openssl req -x509 -newkey rsa:2048 -nodes -days 1 -keyout ca.key -out ca.pem -subj /CN=pilot-198-ca \
    -addext "basicConstraints=critical,CA:TRUE,pathlen:0" \
    -addext "keyUsage=critical,keyCertSign,cRLSign" \
    -addext "subjectKeyIdentifier=hash" 2>/dev/null
  openssl req -new -newkey rsa:2048 -nodes -keyout tls.key -out primary.csr -subj /CN=primary 2>/dev/null
  printf 'subjectAltName=DNS:primary\nbasicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature,keyEncipherment\nextendedKeyUsage=serverAuth\nsubjectKeyIdentifier=hash\nauthorityKeyIdentifier=keyid:always\n' > san
  openssl x509 -req -in primary.csr -CA ca.pem -CAkey ca.key -CAcreateserial -out tls.crt -days 1 -extfile san
  openssl verify -x509_strict -purpose sslserver -verify_hostname primary -CAfile ca.pem tls.crt
  openssl rand -hex 32 > galleries
  openssl rand -hex 32 > mobile_application
  kubectl create secret generic primary --from-file=tls.crt --from-file=tls.key --from-file=galleries --from-file=mobile_application
  kubectl create secret generic gallery --from-file=ca.pem --from-file=credential=galleries
  kubectl create secret generic mobile --from-file=ca.pem --from-file=credential=mobile_application
)
python "$trial/manifests.py" | kubectl create -f -
for role in primary gallery mobile; do kubectl rollout status deployment/"$role" --timeout=120s; done
kubectl get pods -o wide
