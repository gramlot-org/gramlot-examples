# gramlot-examples

The common example pages of [Gramlot](https://github.com/gramlot-org/gramlot), the
gallery page that presents them, and its catalogue. Published as a package that
depends only on the Gramlot core:

```sh
pip install gramlot-examples
npm install @gramlot/gramlot-examples
```

[![PyPI](https://img.shields.io/pypi/v/gramlot-examples)](https://pypi.org/project/gramlot-examples/)
[![npm](https://img.shields.io/npm/v/@gramlot/gramlot-examples)](https://www.npmjs.com/package/@gramlot/gramlot-examples)

## The gallery

Open the site root for the complete gallery, including the toolbar. The title
shows the Examples branch and commit recorded at build time. A working tree
with pending changes is marked `local changes`. On narrow screens the toolbar
keeps the branch visible. An unstamped archive displays `unversioned`.

Under **Code → Serverless**, copy or download the lesson's initial Source
(`.grmlt`) or download a standalone HTML file. The HTML includes the runtime
and client dependencies. Live data and edits from the current session are not
exported. Lessons requiring endpoints, another page or shared services do not
offer this download.

### Preparing a release candidate

Use `develop` of this repository with `develop` of Gramlot and its Python,
JavaScript and Rust servers. Record the five commit IDs for the release.
Build from a clean checkout and promote the tested images unchanged.
Run these commands after installing the matching runtime and browser tools.

```sh
npm run build
npm run build:serverless
npm run test:serverless
```

Generate files before starting the hosts or building images. The default
directory is `build/serverless`. Set `GALLERY_SERVERLESS_DIR` to use a shared
artifact directory. The offline files are separate from npm and wheel packages.
The reviewed fingerprints in `gallery/serverless.json` cover per-lesson source
and declared companions. When adding a variant, review its dependencies, then
update its fingerprint or document the external requirement in
`scripts/check-serverless.mjs`. Rebuild and test offline after runtime changes.

The complete offline gallery ZIP has its own build. Use the matching
`@gramlot/gramlot-serverless` CLI and the packed Examples tarball in a clean
installation. Run `gramlot-serverless gallery <output>`, then open the extracted
`index.html` without a network connection. Check navigation, settings, code
and worker-backed lessons before promoting the ZIP alongside the images.

Start with **Base**. The gallery also includes Charts, Advanced and Examples. Database and Asqueel appear on supported servers. Each
lesson shows an example that runs, its explanation and the available source code.

In Chart, open **Comparing series** for four uPlot lessons. In Advanced, open
**Real-time** to mix waves in **Interactive signal laboratory** or try
**Signal remote control**. These six lessons include Python and JavaScript.

- Public Base galleries: [Python](https://gallery-py.gramlot.dev/gallery/) and [JavaScript](https://gallery-js.gramlot.dev/gallery/).
- Link to a lesson using its public mount and lesson path, for example [Grid editing](https://gallery-py.gramlot.dev/gallery/05-grid/13_editing?wrapper=data,gallery). The wrappers load initial data and the lesson panels. Standalone applications use their own URLs without wrappers. Keep old links in `src/gramlot_examples/lesson-aliases.json`.
- Guide: [Using the gallery](docs/030-using-the-gallery.md) (GE-030).

## Run the gallery locally

Install the package with one server and start the gallery:

```sh
python -m pip install "gramlot-examples[kajenn]"
gramlot-gallery
```

With Node.js 22 or newer:

```sh
npm install @gramlot/gramlot-examples @gramlot/gramlot-js-server
npx gramlot-gallery
```

Only the JavaScript **System monitor** needs `systeminformation`. To enable it,
run `npm install systeminformation@latest` on the server and restart the Gallery.
The first measurement loads the package.

The [guide](docs/030-using-the-gallery.md#ge-030-015) lists the options and the servers.

Clone the examples to keep an editable copy. Install Python 3.11 or newer,
Git and Node.js 22 or newer with npm, then run (macOS/Linux):

```sh
git clone https://github.com/gramlot-org/gramlot-examples.git
cd gramlot-examples
python3 -m venv .venv
source .venv/bin/activate
npm install --package-lock=false
npm run build
python -m pip install -e ".[kajenn]"
gramlot-gallery --remote-edit
```

On Windows, use `python -m venv .venv` and activate the environment with
`.venv\Scripts\activate` in Command Prompt; the remaining commands are the same.

Open the local address printed by the command and select a gallery. In the
**Code** panel of a lesson, edit the Python source and select **Save**: the
command saves the file of the lesson. Use `--remote-edit` only on your own
local server. The public gallery is read-only. Without the option, the
sources of the lessons are read-only.

Database examples may require additional services and configuration.

[The manual](https://gramlot-examples.readthedocs.io/en/latest/) is the guide to the gallery.
For your own pages, read the manual of the [Python server](https://gramlot-py-server.readthedocs.io/en/latest/)
or of the [Node.js/Bun server](https://gramlot-js-server.readthedocs.io/en/latest/010-tutorial.html).

The repositories of the family are described in
[The Gramlot family](https://github.com/gramlot-org/gramlot/blob/main/docs/public/055-family.md)
(GC-055).

## Updating

Choose [packaged or source-checkout updates](docs/010-gallery.md#ge-010-050). A Python gallery installed from source also needs its JavaScript bundles rebuilt; updating Python files alone does not update the footer inspector.

## Lessons

Each gallery has its pages folder in the package:

| Gallery | Folder |
| --- | --- |
| Tutorial (legacy links) | `src/gramlot_examples/tutorial_gallery/pages/` |
| Base | `src/gramlot_examples/pages/` |
| Chart | `src/gramlot_examples/chart_gallery/pages/` |
| Advanced | `src/gramlot_examples/advanced_gallery/pages/` |
| Examples | `src/gramlot_examples/examples_gallery/pages/` |
| Database | `src/gramlot_examples/database_gallery/pages/` |
| Asqueel | `src/gramlot_examples/asqueel_gallery/pages/` |

A lesson `foo` has these files in its folder:

- `foo.py`, `foo.js` and `foo.rs`: the same page in Python, JavaScript and Rust;
- `foo.md`: the explanation;
- `foo.json`: the title, the description and the search tags;
- `foo_aux.js`: the browser file, when the page names browser methods;
- `foo.css`: the style sheet, when the lesson has one;
- `foo_data.tytx`: the start data, when the lesson has them.

## Develop

```sh
npm install --no-package-lock
npm run build
npm test
python -m pytest -q tests
```

[Repository map](https://github.com/gramlot-org/gramlot-examples/blob/main/docs/005-repository-map.md) (GE-005).
