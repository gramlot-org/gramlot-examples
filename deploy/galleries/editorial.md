# Approved Gallery text on the three hosted sites

The hosted mode accepts an explicit list of existing lesson keys. Initially
enable only e01. The Python, Node and Rust images keep the demo, routes and
downloads shipped in the tested release. Only the text, card labels, tags,
guide labels and search data change. The original source and the offline
archive remain available. No application write route is added.

## Enable and verify

1. Use the images from the same successful Gallery image workflow on the
   reviewed Examples commit. Verify the three manifest digests, the source
   list and the SHA-256 files. Keep the previous image references, proxy
   configuration and content bytes for recovery. Never rebuild a tested
   candidate for promotion.
2. Set `GRAMLOT_EDITORIAL_KEYS=e01` on all three hosts. Do not set any
   `GRAMLOT_LIVE_*` variables, developer mode or `--remote-edit`. Keep source
   volumes read-only. Python and Node reject mixed modes at startup.
3. Review the exact e01.json and SHA256SUMS in the editorial artifact.
   Promotion requires an approved change in the protected delivery repository.
   The JSON status alone is not authorization. Only the delivery controller
   may change the public projection. Do not connect a preview store, working
   copy or watcher to it. Do not give Gallery pods write access.
4. Configure the same-origin proxy with [editorial.nginx](local/editorial.nginx).
   Mount the reviewed directory read-only at `/gallery-editorial`, never
   using subPath for ConfigMap files. Only GET and HEAD of the exact e01
   path are served. Exclude the path from intermediary caching and fallback
   routes. Static bundle validators still belong to the image generation.
   Use an isolated preview before the cutover. A second hostname pointing
   to the public pods is not a preview.
5. Verify the checksum against each endpoint and its headers. Run
   `node scripts/verify_editorial.mjs --read-only DIRECTORY ORIGIN...`
   with DIRECTORY containing the expected e01.json. Check the existing
   application and selected variant, English and Italian text, global
   search and language selection on all three domains. Only run
   `--preview` on isolated ephemeral fixtures. It deliberately sends
   invalid data and write requests there.

## Update or recover without rebuilding

Prepare one candidate with `PYTHONPATH=src python scripts/prepare_editorial.py e01 --source COMMIT --revision N`
from a clean, trusted, reviewed checkout with the same dependencies as CI.
The source is the full Git SHA. Inspect the diff, languages and rendered
Markdown. Verify that only authorized editorial data changed, then record
the content checksum and obtain delivery approval before making it visible.
Never run untrusted source on the production server. The helper produces
candidate bytes on stdout and has no publishing capability.

Use a strictly increasing positive integer N and one serialized GitOps
writer per key. Switch the file atomically. Keep previously reviewed
versions. On rollback, copy the last good payload with its source SHA,
assign a **higher** revision, check the hash and repeat the same review and
delivery procedure. Restoring a lower number leaves existing clients on the
newer version. Invalid or missing snapshots leave the rendered lesson intact.
Active clients discard stale revisions. Reloading a new page during propagation
can still see an older replica. Measure the delivery controller and volume
projection delays separately from browser refresh. Independent ConfigMap
projections are eventually consistent, not a simultaneous switch.

For an application-level incident, restore the previous image digests, proxy
and environment together. Keep the last known good file available for open
older tabs until the rollback is verified. Record each pod's observed
revision and checksum, the rollback deadline and the final public checks.
There is no tag, package release, image push or cluster credential in the
test workflow.

## Isolated CI evidence

The image workflow checks the ordinary sites first, then starts two disposable
replicas per language using the exact same image IDs and separate read-only
proxy directories. It validates no-store, conditional GET, denied writes,
unlisted paths, missing data, staggered updates, a stale response, malformed
JSON, draft and code rejection, localized text, index, search, selection,
rollback and zero container restarts. The fixture models independent volume
projections. It does not measure Flux or kubelet latency. Only after these
checks does the workflow seal the image manifests and retain the candidate
artifacts for three days.
