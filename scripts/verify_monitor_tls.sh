#!/usr/bin/env bash
# Run only on a disposable hosted runner. Keep the CA out of system trust.
set -euo pipefail
[[ ${RUNNER_ENVIRONMENT:-} == github-hosted ]]
runtime=$1
mode=$2
export MONITOR_TLS
MONITOR_TLS=$(mktemp -d)
d=$MONITOR_TLS
pids=()
cleanup() {
    for pid in "${pids[@]}"; do kill "$pid" 2>/dev/null || true; done
    wait || true
    rm -rf -- "$d"
}
trap cleanup EXIT
umask 077
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes -days 1 \
    -subj '/CN=Gallery Test CA' -addext 'basicConstraints=critical,CA:TRUE' \
    -keyout "$d/ca.key" -out "$d/ca.pem"
openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes \
    -subj '/CN=localhost' -keyout "$d/leaf.key" -out "$d/leaf.csr"
printf '%s\n' 'subjectAltName=IP:127.0.0.1,DNS:localhost' 'extendedKeyUsage=serverAuth' > "$d/extensions"
openssl x509 -req -in "$d/leaf.csr" -CA "$d/ca.pem" -CAkey "$d/ca.key" \
    -CAcreateserial -days 1 -extfile "$d/extensions" -out "$d/leaf.pem"
for db in "$d/home/.pki/nssdb" "$d/home/.local/share/pki/nssdb"; do
    mkdir -p "$db"
    certutil -N --empty-password -d "sql:$db"
    certutil -A -n GalleryFixture -t 'C,,' -i "$d/ca.pem" -d "sql:$db"
done
site=src/gramlot_examples/site.js
if [[ $runtime == node ]]; then
    cat > "$d/nginx.conf" <<'CONF'
pid nginx.pid;
error_log stderr crit;
events {}
http {
    access_log off;
    client_body_temp_path body;
    proxy_temp_path proxy;
    fastcgi_temp_path fastcgi;
    uwsgi_temp_path uwsgi;
    scgi_temp_path scgi;
    server {
        listen 127.0.0.1:18443 ssl;
        ssl_certificate leaf.pem;
        ssl_certificate_key leaf.key;
        location / {
            proxy_http_version 1.1;
            proxy_set_header Host $http_host;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_pass http://127.0.0.1:18382;
        }
    }
}
CONF
    nginx -p "$d/" -c "$d/nginx.conf" -g 'daemon off;' &
    pids+=("$!")
    GRAMLOT_TRUSTED_PROXY=127.0.0.1 node "$site" --host 127.0.0.1 --port 18382 &
elif [[ $runtime == bun ]]; then
    bun --preload ./scripts/monitor_tls_bun.mjs "$site" --server bun --host 127.0.0.1 --port 18443 &
else
    exit 2
fi
pids+=("$!")
curl --cacert "$d/ca.pem" --retry 20 --retry-delay 1 --retry-all-errors \
    --max-time 10 -fsS https://127.0.0.1:18443/ -o /dev/null
node scripts/verify_monitor_tls.mjs "$mode"
