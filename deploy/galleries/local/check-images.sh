#!/bin/sh
# Validate already-running gallery images without changing the containers or database.
set -eu
if [ "$#" -ne 3 ]; then
    echo "Usage: $0 PYTHON_ORIGIN NODE_ORIGIN RUST_ORIGIN" >&2
    exit 2
fi
here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
scripts="$here/../../../scripts"
status=0
"${PYTHON:-python3}" "$scripts/verify_postgres_gallery_parity.py" \
    "${1%/}/asqueel_gallery" "${2%/}/asqueel_gallery" "${3%/}/asqueel_gallery" || status=$?
node "$scripts/verify_gallery_language.mjs" "$1" "$2" || status=$?
GALLERY_RUNTIME=rs node "$scripts/verify_gallery_language.mjs" "$3" || status=$?
node "$scripts/verify_gallery_workspace_navigation.mjs" "$@" || status=$?
node "$scripts/verify_base_gallery_parity.mjs" "$@" || status=$?
node "$scripts/verify_advanced_gallery_parity.mjs" "$@" || status=$?
node "$scripts/verify_customer_record_confirmation.mjs" "$@" || status=$?
node "$scripts/verify_asqueel_gallery.mjs" "$@" || status=$?
node "$scripts/verify_invoice_tree.mjs" "$@" || status=$?
node "$scripts/verify_asqueel_trees.mjs" "$@" || status=$?
node "$scripts/verify_chart_gallery_parity.mjs" "$@" || status=$?
node "$scripts/verify_pagestore_gallery_parity.mjs" "Python=$1" "JavaScript=$2" "Rust=$3" || status=$?
exit "$status"
