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

Current release: 0.3.46.

## Run the gallery locally

Clone the examples to keep an editable copy. Install Python 3.11 or newer,
Git and Node.js 22 or newer with npm, then run (macOS/Linux):

```sh
git clone https://github.com/gramlot-org/gramlot-examples.git
cd gramlot-examples
python3 -m venv .venv
source .venv/bin/activate
npm install --package-lock=false
npm run build
python -m pip install -e . "gramlot-py-server[uvicorn]"
gramlot uvicorn gallery --remote-edit
```

On Windows, use `python -m venv .venv` and activate the environment with
`.venv\Scripts\activate` in Command Prompt; the remaining commands are the same.

Open the local address printed by the command. In an example's **Code** tab,
edit the Python source and select **Save**; the local source file is updated
and the preview reloads. `--remote-edit` also permits saving in the IDE's
temporary sample workspace, which is reset when the gallery stops. Use this
option only on your own trusted local server; the public gallery is read-only.
Without the option, example sources remain read-only.

Database examples may require additional services and configuration.

[Documentation and learning sequence](https://gramlot-examples.readthedocs.io/en/latest/)
include every lesson, its Python and JavaScript source, and the gallery guide.
To run the examples, choose the [Python server](https://gramlot-py-server.readthedocs.io/en/latest/),
[Node.js/Bun server](https://gramlot-js-server.readthedocs.io/en/latest/010-tutorial.html)
or [serverless exporter](https://gramlot-js-server.readthedocs.io/en/latest/135-serverless-tutorial.html).

The repositories of the family are described in
[The Gramlot family](https://github.com/gramlot-org/gramlot/blob/main/docs/public/055-family.md)
(GC-055).

## Updating

Choose [packaged or source-checkout updates](docs/010-gallery.md#ge-010-050). A Python gallery installed from source also needs its JavaScript bundles rebuilt; updating Python files alone does not update the footer inspector.

## Pages

The [common catalog](src/gramlot_examples/catalog.json) contains 144 lessons in 15 families. Each lesson has a Python page, a JavaScript page and a same-name Markdown guide.

| Family | Lessons |
| --- | ---: |
| [Fundamentals](src/gramlot_examples/pages/00-html_svg/) | 5 |
| [Fields and input widgets](src/gramlot_examples/pages/01-inputs/) | 32 |
| [Uploader](src/gramlot_examples/pages/01-uploader/) | 3 |
| [Data and bindings](src/gramlot_examples/pages/02-binding/) | 12 |
| [Logic, actions and events](src/gramlot_examples/pages/03-controllers/) | 16 |
| [RPC and data exchange](src/gramlot_examples/pages/04-rpc/) | 7 |
| [Containers and layout](src/gramlot_examples/pages/05-containers/) | 15 |
| [Grid](src/gramlot_examples/pages/05-grid/) | 19 |
| [Charts](src/gramlot_examples/pages/05-charts/) | 3 |
| [Menus and toolbars](src/gramlot_examples/pages/05-menus/) | 14 |
| [Editors](src/gramlot_examples/pages/06-editors/) | 6 |
| [Tools](src/gramlot_examples/pages/07-tools/) | 2 |
| [Composition and reuse](src/gramlot_examples/pages/08-composition/) | 2 |
| [Grouplets](src/gramlot_examples/pages/09-grouplets/) | 6 |
| [Real-time](src/gramlot_examples/pages/10-realtime/) | 2 |

Each `NN_name.js` exports `Page`, and `Logic` when the page names client methods; the
Python page `NN_name.py` takes that `Logic` from the module beside it.

## Gallery

The gallery page lists the families and opens each example beside its README and
source. `build_gallery` (Python) and `buildGallery` (JavaScript) return its routes and
static assets; each environment (`gramlot-py-server`, `gramlot-js-server`) serves the
gallery with its own server and can add its own catalogue. Guide:
[GE-010](https://github.com/gramlot-org/gramlot-examples/blob/main/docs/010-gallery.md).

```sh
npm install --no-package-lock
npm run build
npm test
python -m pytest -q tests
```

[Repository map](https://github.com/gramlot-org/gramlot-examples/blob/main/docs/005-repository-map.md) (GE-005).
