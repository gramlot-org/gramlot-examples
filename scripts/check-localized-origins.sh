#!/usr/bin/env bash
set -euo pipefail
status=0
for runtime in py js rs; do
    origin=$1
    shift
    curl -fsS --retry 12 --retry-connrefused --retry-delay 1 "$origin/" -o /dev/null || { status=1; continue; }
    node scripts/verify-all-localized.mjs "$runtime" "$origin/" "$RUNNER_TEMP/languages.jsonl" || status=1
done
python - "$RUNNER_TEMP/languages.jsonl" <<'PY'
import json,sys
rows=[json.loads(line) for line in open(sys.argv[1])]
print(len(rows), 'checks,', sum(bool(r['errors']) for r in rows), 'failed')
assert len(rows)==len({(r['runtime'],r['lang'],r['path']) for r in rows})==4986
PY
exit "$status"
