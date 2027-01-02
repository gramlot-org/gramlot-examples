# Run the three gallery servers in local Docker

Python and Node run the installed `gramlot-gallery` command. Each gallery owns its pages folder.
With `PGDATABASE` configured, open database lessons in Asqueel and sales reports in Chart.
Only lessons supported by the host are offered. The optional Capacitor module uses
`GRAMLOT_GALLERY_SHARED/public-module/mobile_application` and has its own mount at
`/mobile-application/`. The public commands leave remote editing disabled.

Use the local Docker Desktop context. The servers listen on loopback and share a private PostgreSQL 17 copy of Invoice XL. Each server uses its own read-only login. Keep the password volumes private.

Run the following commands from this directory. Set GRAMLOT_JS to the core js directory with installed npm dependencies, GRAMLOT_JS_SERVER and GRAMLOT_PY_SERVER to the adapter checkouts, ASQUEEL_JS to the Asqueel checkout with the PostgreSQL adapter, and GRAMLOT_RUST_SERVER to the Rust server checkout. The Rust build expects the sibling Genro and Asqueel repositories used by its Cargo manifests. Pass `--asqueel /path/to/asqueel-rs` to build from a separate Asqueel checkout.

```sh
sh build-node.sh
KAJENN_DB=/path/to/kajenn-db sh build-python.sh
python3 rust-build.py --examples ../../.. --js "$GRAMLOT_JS" --server "$GRAMLOT_RUST_SERVER"
```

For the Python 0.4.0 candidate, use the local Kajenn DB 0.1.1 source tree. The build makes its wheel inside Docker and installs its declared Asqueel 0.10 dependency. Omitting `KAJENN_DB` selects registry packages and can produce a different dependency set.

## Qualify the images with synthetic data

With the images built, run `./test-images.sh` from this directory. The test starts an isolated Compose project on random loopback ports with PostgreSQL 17, eight states, 409 synthetic customers, 600 invoices and 1,200 invoice lines. Each backend runs under its own read-only database role. The script prints the image identifiers, exercises the four galleries on all three backends and removes the test containers and volumes when it exits. It can run while the normal galleries are open. It needs the examples checkout’s Playwright installation and a Python interpreter with genro-bag and genro-tytx. Set `PYTHON` and `CHROME` to select existing local installations.

## Run against the local Invoice XL copy

Run `python3 prepare-postgres.py` and then `docker compose up -d`. The first database setup needs PostgreSQL 17 client tools and a readable local database named test_invoice_pg_xl on the Mac socket in /tmp. Subsequent runs reuse the data volume. The Node build prepares the browser assets shared by the three images.

Open [Python](http://127.0.0.1:18093/), [JavaScript](http://127.0.0.1:18094/) or [Rust](http://127.0.0.1:18095/). The workspace opens Tutorial. Its four lessons build a customer directory. The sidebar also opens the Base and Chart references and Advanced. In **Asqueel · Invoice relations**, open **Explore the invoice model** to inspect the table relationships or **Browse customer invoices** to expand a customer, invoice, line and product. **Follow invoice relations** shows up to 25 related invoice lines together. These lessons only appear in Asqueel.

```sh
docker compose ps
docker compose exec -T node node /app/verify-node-database.mjs
python3 ../../../scripts/verify_postgres_gallery_parity.py \
  http://127.0.0.1:18093/asqueel_gallery http://127.0.0.1:18094/asqueel_gallery \
  http://127.0.0.1:18095/asqueel_gallery
```

The Python verifier needs genro-bag and genro-tytx. Use the examples checkout's Playwright installation to run `verify_base_gallery_parity.mjs`, `verify_advanced_gallery_parity.mjs` and `verify_chart_gallery_parity.mjs` with the three origins in Python, JavaScript, Rust order. Set CHROME to a local Chromium executable if needed. Use docker compose stop to stop the gallery servers.

### Editing a local lesson

In the Python gallery, enable the native editor at startup:

```sh
GALLERY_PYTHON_EDIT_FLAG=--remote-edit docker compose up -d python
```

Open **Base → HTML basics → Hello, Gramlot! → Code → Python**. Change the heading in the source, click **Save**, then return to **Example** to see the result. Saving reloads the preview and resets its page state. The JavaScript and Rust tabs on the Python server are comparisons. Edits live in a disposable container workspace for that server process. To return to read-only mode and discard that workspace, run `docker compose up -d python` with the flag unset. Use this mode only for trusted local development; saving a Python lesson runs its code in the server container.

On Node, the lesson's **Code → JavaScript** tab is read-only.

### Rebuilding a Rust lesson

The Rust Code tab displays the sources compiled into the gallery image. To try a change locally, edit the lesson in a working copy and run the Rust server's `run-gallery` launcher with `GRAMLOT_EXAMPLES` pointing to that copy and `GRAMLOT_JS` pointing to the matching core JavaScript directory. The launcher prepares the catalog, invokes Cargo and starts the new binary. Stop and rerun it after the next source change. For Docker, rerun `rust-build.py` and recreate the Rust service with `docker compose up -d rust`. The running Rust gallery has no source-save endpoint or live compiler.

### GitHub Actions and offline files

The workflow runs on pushes to `develop` and on manual dispatch. For a
`develop` build it selects `develop` of the core and all three servers,
logs each resolved commit and checks offline downloads before building the
images. To reproduce it locally, run `npm run build`, `npm run build:serverless`
and `npm run test:serverless` from the Examples root first. An empty download
directory produces images without the Serverless tabs.


The **Test gallery images** workflow builds all three images on one Linux runner and runs `test-images.sh` against disposable PostgreSQL data. It needs anonymously readable source repositories. The default Rust dependencies are `asqueel-org/asqueel-rs` and `genro-org/genro-bag-rs`. To override them, set the Actions repository variables `GALLERY_ASQUEEL_RS_REPO` and `GALLERY_BAG_RS_REPO` to public GitHub owner/repository names. Choose the examples revision when dispatching the workflow. Optional repository variables select candidate refs for the other checkouts: `GALLERY_CORE_REF`, `GALLERY_JS_REF`, `GALLERY_PY_REF`, `GALLERY_RUST_REF`, `GALLERY_ASQUEEL_JS_REF`, `GALLERY_ASQUEEL_RS_REF`, `GALLERY_BAG_RS_REF` and `GALLERY_TOOLBOX_REF`. Gramlot and the three servers default to develop. The runner resolves Asqueel once from PyPI, checks out the matching JavaScript and Rust release tags and records the commit IDs. Explicit Asqueel candidates must match the stable version. The build also checks npm, the native compiler and the Rust dependency selected by Cargo. The selected Asqueel JS revision must export `./adapters/postgres`, and the toolbox revision must contain its Rust crate. Changes confined to a local working tree need a readable candidate revision before the hosted runner can test them.

## Public gallery preview coverage

Asqueel now groups all 15 public database/report examples. Python also hosts the
real psutil monitor in Advanced and the 17 mobile examples in Base. Mobile
examples appear automatically on mobile browsers and native devices; on desktop,
use **Settings → Show mobile examples**. Native device capabilities still require
the app. JavaScript and Rust identify Python-only lessons explicitly.

See `docs/gallery-docker-review-2026-11-30.md` in the examples repository for the
inventory, checked behaviours and the separately configured development trials.
Run Python and Node builds sequentially: both regenerate the shared browser assets.
These local previews are not a publication.
