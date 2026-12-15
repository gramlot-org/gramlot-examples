# Repository map

<!-- Document ID: GE-005 -->
<a id="ge-005-005"></a>

```text
gramlot-examples/
├── README.md                            Package entry point
├── LICENSE · NOTICE                     Apache 2.0
├── pyproject.toml                       PyPI gramlot-examples · hatchling · gramlot
├── package.json                         npm @gramlot/gramlot-examples · @gramlot/gramlot
├── src/gramlot_examples/
│   ├── __init__.py · py.typed           build_gallery
│   ├── index.js                         buildGallery
│   ├── site.py · site.js                Hosted gallery applications
│   ├── asqueel_gallery/                 Database lessons and catalogue
│   ├── chart_gallery/                   Chart lessons, reports and catalogue
│   ├── catalog.json                     Common families
│   ├── filters.json                     Gallery filters (declared data)
│   ├── pages/                           README · 00-html_svg (e) · 02-binding (b) · 03-controllers (c)
│   └── gallery/                         Gallery page
│       ├── page.py · page.js            Python and JavaScript pages
│       ├── gallery-page.js · gallery.css    Browser-safe UI · stylesheet
│       ├── browser/                     UI scripts, bundled into dist/ (not published)
│       └── dist/                        Built bundle (npm run build)
├── scripts/
│   ├── build-browser.mjs                Builds gallery/dist/
│   ├── serve_pages.py · serve_pages.mjs Serve one pages folder with the core GramlotFileServer
│   ├── verify_pages_browser.mjs         Every page in Chromium, Python and JavaScript
│   └── verify_e10_e13_browser.mjs       e10 and e13 in Chromium
├── tests/                               Pages, gallery, build_gallery · Python/JS parity · fixtures/environment
├── .github/
│   ├── workflows/tests.yml              Node, Bun, Python 3.11/3.12 · browser, every page · core main (informative)
│   ├── workflows/publish.yml            Tag → GitHub release, PyPI, npm
│   └── release-notes/                   One file per version
├── docs/                                GE-005 · GE-010 gallery package
└── docs_llm/                            Concise mirrors
```

<a id="ge-005-010"></a>

## 010 · Build and publish the manual

The [Read the Docs manual](https://gramlot-examples.readthedocs.io/en/latest/)
builds from `main` using `.readthedocs.yaml`. It uses the classic Read the Docs
theme and the project logo. `scripts/prepare_docs.py` stages the README and the GE
guides. The manual is a guide to the gallery: it has no page for a lesson and no
example that runs. The gallery shows each lesson with its explanation and its source.
A link to the text of a lesson goes to its file in the repository. Internal notes
and concise mirrors are not part of the site.

```sh
python -m pip install -r requirements-docs.txt
python scripts/prepare_docs.py
python -m sphinx -W --keep-going -b html build/docs-source build/docs-site
python scripts/check_docs.py
```

CI runs the same build and verifies the set of pages, local links, anchors and
paired guide anchors. To provision the hosted site, import the public
GitHub repository `gramlot-org/gramlot-examples` into Read the Docs under the slug
`gramlot-examples`, select `main` as the default branch and `latest` as the default
version, then enable the GitHub integration for rebuilds on pushes. The repository
configuration alone does not create the hosted project. Verify a successful build
and the public manual after importing it.
