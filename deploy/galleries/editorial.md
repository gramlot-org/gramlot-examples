# Approved Gallery editions

A page loads one edition when it opens. Switching tabs, returning to the
window, opening another lesson in the same Gallery or restoring a page from
the back/forward cache keeps that edition. A new page or an explicit browser
reload reads the current manifest. No timer, focus listener or server push
refreshes approved content. Application WebSockets are independent.

## Install the reader once

1. Use the three tested image digests from the same successful Gallery image
   run. Keep the existing proxy, image references and content for recovery.
   Set `GRAMLOT_EDITORIAL_KEYS=*` (literal asterisk) on all three servers.
   Leave `GRAMLOT_LIVE_*`, developer mode and remote editing off.
2. Route the exact paths in [editorial.nginx](local/editorial.nginx) through
   the same read-only origin on each domain. Serve HTTPS in production.
   The browser uses Web Crypto to check objects. Limit access to GET and HEAD.
   Keep the legacy e01.json frozen for old clients until they are retired.
   Previously downloaded JavaScript can keep polling that legacy URL until
   the user reloads. New clients in single-key compatibility mode fetch once.
3. Start with the reviewed `editorial-all-COMMIT-ATTEMPT` artifact. Verify
   `sha256sum -c SHA256SUMS` inside it. The release reviewer approves the
   actual text, localized Markdown, labels and tags in the delivery repository.
   The status field alone grants no permission. Never connect draft storage
   or allow application pods to write to the origin.

## Publish content independently

From a clean, reviewed Examples checkout with dependencies installed, run
`PYTHONPATH=src python scripts/editorial_bundle.py OUT --source "$(git rev-parse HEAD)" --revision N`
using a new output directory and a strictly increasing positive integer.
This command reads the lesson cards, guide and translations. It does not
run a build or change the server. Review the diff against the last accepted
edition. Keep paths, keys, page membership and available runtimes unchanged.
Code, new routes and offline downloads follow their own release process.

The bundle covers all 185 guide variants plus eight existing catalog cards
for direct access where supported. It adds no routes or navigation items.
Teaching sections can differ from the physical source folder.

1. Serialize publications. Recheck the previous manifest and abort on a
   concurrent change. Verify the SHA256SUMS inventory before staging.
2. Place only missing objects under `/gallery-live/objects/SHA256.json`.
   Each lowercase digest names the exact uncompressed bytes. Serve successful
   responses as JSON, immutable for one year. Never cache missing objects
   as immutable. The index maps lesson keys to metadata and body digests.
   A body contains only key, summary, translations and explanatory text.
3. Verify availability from all proxies before atomically replacing
   `/gallery-live/manifest.json` on the single origin. Serve it with
   `Cache-Control: no-store`, no ETag or conditional date handling.
   Schema 3 carries the approved status, source SHA, revision and index hash.
   Do not expose staging files, checksums or a general file server.
4. Retain prior objects for pages still open, including lessons not yet visited.
   On rollback point a newly reviewed manifest with a higher revision at
   the previous index and original source SHA. Never overwrite an object.
   New pages see the restored edition. Open pages stay on their original
   revision until reloaded. If a reader fails validation it keeps built-in
   content for the affected data and does not retry in the background.
5. For application failure restore prior image digests, proxy and environment
   together. Keep the old objects available to existing clients.

## Verify

Use `node scripts/verify_editorial_bundle.mjs --read-only OUT URL` per public
domain with the matching checkout and artifact. The hosted runner first
tests the ordinary images and legacy e01, then two isolated replicas of each
runtime with a shared directory behind nginx. The preview changes e03 and
e01, checks the old tab after focus and a late iframe, a new tab, explicit
reload and rollback. It checks every catalog object against its digest and
all guide memberships. Only use `--preview` on disposable local fixtures on
the hosted runner. It changes their manifest and probes denied methods.
