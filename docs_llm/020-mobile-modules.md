# Native mobile modules

Document ID: **GE-020**. Updated: **2026-12-14**.

<a id="ge-020-005"></a>
## 005 · Standalone Mobile application

The owner selected an independent application on 2026-12-14 (“autionomo”).
Open `/mobile-application/` directly. The gallery site links to it when the public
module is available under `GRAMLOT_GALLERY_SHARED/public-module/mobile_application`.
The site starts without the module as well. The original catalogue belongs to
`gramlot-capacitor/examples/mobile_application`. Its entries declare prerequisites.
The index and the page routes exclude entries whose prerequisites are missing.

The Python and JavaScript hosts serve the supplied pages directly. Each application
has its own assets, including `device-provider.js` and `catalog.json`. The Rust
shell packages the same index with links to native Rust lessons. Browser checks
cover navigation and page startup. Native plugin acceptance requires a device.

<a id="ge-020-010"></a>
## 010 · Broker and lifetime

**Historical record** — The embedded gallery and its appearance settings in sections 010 and 015 describe the former integration.

The trusted integration resource installs one `DeviceFrameHost` before its
entries become visible. The broker checks exact origin, the actual Source-owned
iframe and the supported operation allowlist. The provider imports `MobileEnvironment` from the same core runtime as the page;
core retains its disposal. Child Logic attaches through
`FrameDeviceProvider`; commands, results and events use the existing
`gramlot.device` Data contract. No generic native-method dispatcher is added.

Hiding an existing gallery tab retains its page. Closing or reloading its iframe
releases the connection and native resources; disposing the gallery root also
releases the broker and appearance subscription. A late script load cannot
install a broker after the root has been disposed. Turning off Show mobile
examples hides only the navigation branch. Already-open examples retain their
Data and broker connection until their normal disposal; enabling the preference
again reuses that broker.

<a id="ge-020-015"></a>
## 015 · Appearance and mobile layout

Native gallery sessions default to the Tonal appearance, as a phone screen does
in the core; an explicitly saved appearance wins.
The existing `index:theme-ready` / `index:theme-set` exchange propagates appearance,
palette and light/dark state to ordinary and mobile examples, including delayed
loads and reloads. Messages require both the owned frame and exact origin.
Changing presentation updates the Source stylesheet; it does not reload a lesson
or replace its Data.

Rebuild core runtime, component artifacts and canonical theme copies first; then
rebuild the gallery so its embedded theme payload uses those same resources.
Mobile wrappers load Base plus the injected appearance payload. They must not
also load another theme stylesheet.
Core MobileEnvironment owns outer viewport/safe-area handling; frames and the
gallery shell do not add another inset. Toolbar cells grow to the theme's field
and touch minimum while retaining compact desktop dimensions.

<a id="ge-020-020"></a>
## 020 · Public preparation and beta limits

Prepare the checked public module from `deploy/galleries/public-module/mobile_application`
with `deploy/galleries/prepare-mobile.py` and a fresh destination. The deployment mounts
its parent folder under `/gallery-shared/public-module`. The public bundle includes
Python pages, companions, the provider, scanner images and the native entry points
of the eligible pages. Keep device credentials, media and private project state outside it.
Use `gramlot-gallery` with remote editing disabled. No deployment is implied.

With no configured prerequisites, fifteen mobile entries are offered, including motion and SQLite.
**Server push is unavailable in this beta:** production APNs registration/delivery
is not configured. The local sandbox backend is not reused. Shortcut entry also
requires a top-level app integration and is omitted. The module index omits unavailable entries and their page routes return 404.

The ordinary Universal Link target remains
`https://gallery-py.gramlot.dev/gallery/01-inputs/04-colorpicker?wrapper=data,gallery` (Choose and bind a color).
The server route and local page can be checked independently from Apple's link
association and native delivery.

Before deployment, use the checked runtime/collections/gallery and a rebuilt
public provider, scan generated bundles for developer LAN destinations and verify
TLS, catalog, assets and page bootstrap on the staging host. After separately
authorized deployment, acceptance requires a physical iPhone away from the Mac's
network: ordinary/mobile examples, iframe plugin isolation and cleanup, media
previews, rotation, keyboard, larger text, light/dark, one safe area and the
Universal Link. Browser viewport emulation is not that acceptance. No TestFlight
upload is authorized by this preparation.


<a id="ge-020-025"></a>
## 025 · Live deployment and demonstration IDE

**Historical record**

The owner authorized the Python site deployment on 2026-10-25, explicitly keeping
Remote Edit off and excluding TestFlight uploads. The public service uses a
coherent image built from the qualified local wheels and public module artifact;
package metadata versions are unchanged, and no registry publication occurred.
The prior Python container remains available for rollback. The Node gallery and
existing downloadable archive are unchanged.

Open [Base](https://gallery-py.gramlot.dev/gallery/) or the [Live Source playground](https://gallery-py.gramlot.dev/gallery/07-tools/01-live_source?wrapper=data,gallery). The original demonstration IDE is described below for historical context.
The IDE's configured directory is a disposable copy of synthetic documents,
not a Mac path or the server's application directory. Browser drafts can change;
save/create are denied by the server while Remote Edit is disabled.
Public checks pass catalogue/assets, all thirteen eligible main responses,
color-picker/IDE routes, unchanged Apple association and explicit write denials.
Refresh an existing app page to load the new runtime. Off-LAN native plugin,
media and Universal Link delivery testing remains a physical-device check.


Public deployment profile (2026-10-27): owner approved installing the prepared
configuration to retain the existing Mobile application module during automatic
release updates. The Python host selects the existing mobile Dockerfile/entry
point and public artifact, with backups and update.lock. CI remains responsible
for candidate verification and promotion. Remote Edit remains false; the
serverless download link is retained. The generic Dockerfile remains available
for deployments without the mobile module. See deploy/galleries/README.md.

<a id="ge-020-030"></a>
## 030 · Common local base — 2026-10-29

Owner: integrate `mobile-application-gallery` into the common base, preserve its
original work and verify it; Grouplets follow separately and Invoice stays out.
The older worktree's LAN-based, Italian prototype is superseded by GE-020's
existing external catalogue and frame broker. It must not replace the current
integration. The owning Capacitor module supplies the English pages, motion,
SQLite and rebuilt provider; no page list is copied into this repository.

The Python server's `scripts/serve_release_gallery.py --modules <parent>` adds the
prepared `mobile_application` artifact to the common preview, retaining Base,
Asqueel, PageStore/WebSocket, chat and ordinary gallery examples. The parent
contains `mobile_application/`, prepared by `deploy/galleries/prepare-mobile.py`.
Remote Edit is false. See GP-025 §020 for the complete command and prerequisites.

The isolated Capacitor integration branch fixes SQLite resources stored on Logic:
connection/query references now belong to the example's Source card, while note
text, busy/error state and results remain in Data. DeviceHandler and the iframe
broker retain resource lifetime ownership. Original worktrees are preserved.

All fifteen eligible pages render in the local browser with English headings.
At that integration checkpoint, ordinary browsers hid the mobile branch; native mounting, origin/iframe checks,
disposal, motion, database resources and theme contracts are covered by automated
checks. A desktop browser does not verify native hardware or off-LAN operation.
The previous deployment records above remain historical evidence; this local
integration does not publish packages, deploy a site or upload TestFlight builds.
