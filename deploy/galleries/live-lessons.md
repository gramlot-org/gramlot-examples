# Live lesson preview

> Local developer experiments only. For approved hosted content use [document editions](editorial.md). Never enable preview polling or code reload on a hosted site.

This experimental mode is off by default. It targets existing lesson keys. One
trusted writer prepares a small JSON file for each enabled lesson. Each visible
lesson checks its own file every 250 ms and writes changes through Gramlot Data.
There is no new HTTP write endpoint. No service needs access to the private
history. No release script, container image, ZIP or offline fingerprint is changed.

## Prepare a disposable preview

Use a prepared Gallery checkout with browser resources, the Gramlot Python and
Node servers, and Playwright installed. Run from the repository root. Create
a **fresh** copy under build for each run. Never point the measurement at a
release checkout. The command below uses the English and Italian e01 files and
the code for both hosted examples.

```sh
mkdir -p build/live-test
cp package.json build/live-test/
cp -R src build/live-test/
export PYTHONPATH="$PWD/build/live-test/src"
export GRAMLOT_LIVE_LESSONS=e01
export GRAMLOT_LIVE_DIR="$PWD/build/live-store/public"
export GRAMLOT_LIVE_CODE=1
python scripts/live_lesson.py e01 build/live-store --expected 0 --watch --code
```

Use the same environment in the server shells. Start the regular Python site
with `python -m gramlot_examples.site --server uvicorn` and the Node site with
`node build/live-test/src/gramlot_examples/site.js` on separate ports through
hostdev. Keep remote editing disabled. For local HTTPS with the Node adapter
set GRAMLOT_TRUSTED_PROXY to the verified loopback address of the proxy.
A comma-separated list of keys enables more lessons. Run a writer per key.

For text-only previews omit both GRAMLOT_LIVE_CODE and --code. The writer
requires a trusted local POSIX directory and permission to replace files there.
Keep the state directory outside the site root and allow the servers read access
only to public. Only trusted developers should have write access to application
sources. The optional code mode checks syntax and publishes source hashes.
It does not sandbox Python or JavaScript or gate execution of files already
saved in the server source tree. Use an isolated development environment.
The reload setting applies to the host, while browser notifications are limited
to the selected lesson keys. Dependencies imported by an example can remain
cached. Native Rust code still requires compilation.

## Rust

Prepare the Gallery binary and browser resources with this change once on a
GitHub-hosted runner. Register the JSON asset alongside the prepared runtime
by adding `--rust-runtime /path/to/runtime.json` to the writer on its first
start. Launch the Rust host with GRAMLOT_LIVE_LESSONS=e01 and the generated
build/live-store/runtime-live.json. Keep the public directory at the same
absolute path inside the host. The original runtime is preserved. The CLI
prepares this runtime for a single key. Rust renders its compiled fallback
before the browser receives live text. The Rust Code panel remains a view
of compiled sources.

## Index and global search

The same revision carries the current card title and tags and the page heading
and hint from gallery/guide.json. Change those source files in the disposable
copy. The index and global search read the same JSON as the lesson, including
the translations for the active language, without rebuilding catalogues.
The URL and variant key remain stable. The index updates its existing
navigation Bag, so selection, open frames and unsaved state survive. Search
matches the updated heading, title, route and tags on the next query. Activate
only the lessons being edited. Each live key adds a polling request per
subscribed document. This is a preview mode, not a bulk synchronizer.

Run `node scripts/verify_live_index.mjs build/live-test/src PYTHON_ORIGIN NODE_ORIGIN`
with the same disposable setup as the lesson check. Run the probes sequentially.
The index probe changes e01, waits for both locales to observe the new labels,
checks the global search and tree filter, opens the result and restores the
files. For a GitHub-hosted Rust check, use scripts/check-live-rust.sh with
the prepared develop repositories. It records source revisions, the binary's
SHA-256, elapsed time and sampled free space, and runs both probes on the
same binary without uploading it.

## Save, recover and measure

Edit the lesson Markdown, a localized Markdown file or the card description
in the disposable copy. The writer waits for two consistent reads. Public JSON
contains only a lesson key, revision, schema, texts, summaries and optional
digests. The servers must serve /gallery-live/ directly without a proxy cache.
Each lesson has its own lock and monotonically increasing revision. The writer
checks the expected revision under the lock and atomically replaces the file.
A stale writer stops. Existing pages retain the last good revision on fetch
errors. Visibility across browsers is eventually consistent.

Stop the watcher before rollback. For example, to restore revision 2 when 5
is current, run `python scripts/live_lesson.py e01 build/live-store --expected 5 --rollback 2`.
This creates revision 6. Restore the corresponding source files in the author
checkout before restarting the watcher at revision 6. The command only reverts
the editorial overlay. It refuses to roll across different code hashes. Retain
the private history until the preview ends. Do not reset the revision counter
while clients are connected.

With the watcher running in code mode and CHROME pointing to a browser, run
`node scripts/verify_live_lesson.mjs build/live-test/src PYTHON_ORIGIN NODE_ORIGIN`
with the actual HTTPS origins. Add a prepared Rust origin for the native check.
The probe makes 30 single-line changes with unique markers, verifies English
visibility and Italian isolation, changes the card summary, then checks one
native edit per supported interpreter. It restores the disposable files in a
finally block. The timer starts before the local file write and ends when the
last English page displays the marker. It includes file observation, browser
polling and rendering. It does not measure a remote editor RPC.

New routes, changes to group membership, executable Rust changes and the offline
release pipeline remain outside this path. Live lessons suppress
the offline tab to avoid offering an older example. Existing offline releases
are unchanged. Run the normal eligibility check before packaging any code or
card change. The watcher writes neither Git history nor release artifacts.

## Isolated check on 2026-12-25

[GitHub Actions run 51764548386](https://github.com/gramlot-org/gramlot-examples/actions/runs/51764548386)
tested Examples 979829d on Linux x86-64. The temporary dispatch commit
1a1589f0e4149e59b8c018ad351f5de1919a927d differed only in the workflow file.
The runner had read-only repository access. No packages, images or binaries
were published. The temporary remote branch was removed after the check.

| Source | Version | Revision |
| --- | --- | --- |
| Examples | 0.7.1 candidate with live changes | 979829d |
| Gramlot | 0.7.0 | df10b9d4271ccb1ca19ecac8f92a62445a42572a |
| JS server | 0.7.0 | 1087cdf6ee568d25170b1c7fd7f8914d51e5ac47 |
| Python server | 0.7.0 | e1ae9c45a5324b7d5574622fb9a802b15346221b |
| Rust server | 0.7.1 | 1f6d383dcf499320981df097077457e73adbd004 |

The runner used rustc 1.101.0, Node 26.15.1, Python 3.14.10 and Playwright
1.66.1. Total job time was 212 seconds. The check took 181 seconds including
92 seconds for Cargo. Peak additional disk use sampled every three seconds
was 3,107 MiB. The Rust executable SHA-256 before and after the probes was
`7b43f9b29f048e7027f20ea2b9adf127e4c7de28a4e14ad312c0e072ad3c32c2`.

Thirty single-line e01 changes in Chromium on Rust yielded 244 ms median,
261 ms p95 and 262 ms maximum. The English text changed and Italian stayed
localized. A separate index and global search edit appeared in 386 ms in
two sessions. The probe checked search by tag, selection and restoration.
On macOS, four Python and Node sessions observed the index update in 392 ms
with an additional tree-filter and lesson-header check. These single index
measurements are not percentile estimates. The native Rust lesson code and
its compiled route table did not change.
