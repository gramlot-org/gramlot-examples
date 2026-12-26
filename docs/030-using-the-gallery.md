# Using the gallery

Document ID: **GE-030**.

This manual is a guide to the gallery. The gallery shows each lesson with its
explanation and its source. This manual does not repeat them.

Open **Settings** from the top toolbar or below the navigation tree of an
individual gallery. **Gallery** contains application preferences. The home
page also offers **Tabs**. Drag the divider to resize the navigation tree.
Expand **Appearance**, the last branch, and choose **Theme**, **Style**
or **Widgets** directly in the tree.

In **Advanced → Workspace settings → OptionsPane**, compare the settings
provided by IndexPage with the independent panel under **Details**. The
framework supplies a SettingsPane to the page's settings method. Declare only
application sections there. The standalone OptionsPane in Details has its
own selection and shows only the sections declared by the example.

<a id="ge-030-005"></a>
The hosted Catalog shares its icon selection and per-theme presets across Gallery mounts. Set `GRAMLOT_SITE_ICON_DIRECTORY` to choose their private storage directory. The default is `$XDG_STATE_HOME/gramlot/newgallery/icons`, with `~/.local/state` as the default state directory. Saving requires the site’s `admin` permission.

## 005 · Overview

The gallery is a site. Each lesson of the gallery is one Gramlot page that runs in
your browser. Open Base in [Python](https://gallery-py.gramlot.dev/gallery/) or [JavaScript](https://gallery-js.gramlot.dev/gallery/).

For direct links, use the public mount followed by the lesson path. Leave out the package directory `pages`. Add `?wrapper=data,gallery` to load sample data and show the lesson tabs, as in [Grid editing](https://gallery-js.gramlot.dev/gallery/05-grid/13_editing?wrapper=data,gallery).

The local gallery bar offers these sections.

| Gallery | Contents |
| --- | --- |
| **Database** | Explore the common database contract on supported servers. |
| **Base** | The reference of the components: fields, bindings, logic, server calls, containers, grids, menus and editors. |
| **Charts** | Simple charts, 3D charts, maps, chart types, six reports and four uPlot lessons in Comparing series. |
| **Asqueel** | Nine [database lessons](015-database-galleries.md) on selectors, grids, customer records and invoice relations. This section appears when the server supports them. |
| **Advanced** | OptionsPane for workspace settings, real-time pages including Interactive signal laboratory and Signal remote control, PageStore and WebSocket, chat and AI assistants. |
| **Examples** | Full-page applications. For authoring tools, use Gramlot Studio. |

In **Examples**, choose an application in the tree. It fills the page without
the Example, Description and Code panels.

The header follows the selected variant. **Direct link** opens that variant
in a new tab. **Download HTML** saves an offline example when available.
The editable .grmlt source remains under **Code → Serverless**.

A lesson has these parts:

- **Example:** the page that runs.
- **Description:** what to try, what changes and why.
- **Code:** the available sources for the lesson. Comparing series and the signal lessons include Python and JavaScript.

For the components and their attributes, read the
[core manual](https://gramlot.readthedocs.io/en/latest/).

<a id="ge-030-010"></a>
## 010 · Use the gallery

Use the magnifying glass in the outer bar to **Search all galleries**.
Type part of a title or folder name. For example, type `OptionsPane` and
choose the result under **Advanced › Workspace settings**. The gallery opens that section,
expands the path and selects the application.

The search above each tree filters only that section. Global search always
uses every section, even ones you have never opened. Choosing a result clears
the destination filter and leaves the other filters in place.

1. Select a gallery from the top menu. Use **Navigation** to open or close its tree.
2. Expand a folder or type in **Search**. On phones the tree starts closed and closes when a lesson opens.
3. Select **Overview** in a folder to read the introduction of that folder.
4. Select a lesson. The lesson opens in a tab. An open lesson keeps its values while you look at another tab.
5. Use the example. The line above the example tells you what to try.
6. Select **Description** to read how the example works.
7. Select **Code** to read the source. Select **Python**, **JavaScript** or **Rust**. A lesson with a browser file or a style sheet also has **Logic** and **CSS**.

The button beside the lesson description opens the **Gramlot inspector**.
The inspector shows the **Data**, the **Source** and the **Styles** of the lesson.
Change a value in the example and look at **Data**: the same value changes there.

The gear button opens **Settings**:

| Setting | Effect |
| --- | --- |
| **Theme → Scheme** | Choose the light or dark scheme. |
| **Style → Base theme** | Choose a theme. **Reset style** restores the selected theme's defaults. |
| **Style → Color variant** | Choose a palette when the theme allows it. |
| **Style → Spacing** | Drag the dot left or right for horizontal spacing and up or down for vertical spacing. The center uses the theme defaults. |
| **Style → Rounding, Font size** | Adjust corner rounding and text size. |
| **Style → Toolbar labels** | Choose Automatic, Beside, Below or Icons only. Commands without icons keep their labels. |
| **Style → Animations** | Enable or disable motion. |
| **Tabs** | Show or hide the gallery tabs. They start hidden. Open lessons keep their own tabs. |
| **Widgets → Label position** | Set the default position of field labels in lessons. |
| **Widgets → Variant** | Preview a card or use the theme defaults. Customize text color, background, border, rounding and shadow. **Reset widgets** restores the widget defaults. |
| **Gallery → Touch mode** | The touch mode of the lessons: automatic, on or off. |

<a id="ge-030-015"></a>
## 015 · Install and run the gallery locally

### Python

Install Python 3.11 or newer. Then install the package with one server and start
the gallery:

```sh
python -m pip install "gramlot-examples[kajenn]"
gramlot-gallery
```

Open the address that the command prints: `http://127.0.0.1:8790/`.

| Option | Effect |
| --- | --- |
| `--server NAME` | The server: `kajenn` (default), `uvicorn`, `django`, `flask` or `fastapi`. |
| `--host HOST` | The address of the server. The default is `127.0.0.1`. |
| `--port PORT` | The port of the server. The default is `8790`. |
| `--remote-edit` | Lets **Code** save the file of a lesson. See [Remote Edit](#ge-030-020). |

Each server needs its extra of the package. For example, Flask needs
`python -m pip install "gramlot-examples[flask]"`.

For the full FastAPI gallery, install
`python -m pip install "gramlot-examples[fastapi,system-monitor,chat]"`.
FastAPI loads the system monitor page when building the catalogue, so
`psutil` must be available even when you open a different lesson.

The lessons of **PageStore and WebSocket** need a WebSocket channel. Only the
servers `kajenn` and `uvicorn` have it. On the other servers those lessons do not
start.

### JavaScript

Install Node.js 22 or newer. Then install the package and its server and start the
gallery:

```sh
npm install @gramlot/gramlot-examples @gramlot/gramlot-js-server
npx gramlot-gallery
```

With Bun, use `bunx --bun gramlot-gallery --server bun`. The options `--host`,
`--port` and `--remote-edit` are the same as in Python.

For **System monitor** on Node or Bun, install the optional package on the
server with `npm install systeminformation@latest` or `bun add systeminformation@latest`
and restart the server. Only the first measurement loads it. If it is absent,
the monitor displays installation instructions and stops sampling. The other
lessons remain available. Measurements describe the server, so enable them
only for audiences allowed to see its process and resource information.

### From the source

Use a clone of the repository to change the lessons and keep your changes:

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

On Windows, activate the environment with `.venv\Scripts\activate`.

<a id="ge-030-020"></a>
## 020 · Remote Edit

Remote Edit lets you change the source of a lesson in the browser and see the
result. Use it only on your own local server. The public gallery is read-only.

1. Start the gallery with `gramlot-gallery --remote-edit`.
2. Open a lesson and select **Code**.
3. Change the source in the **Python** tab. With the JavaScript gallery, change the **JavaScript** tab.
4. Select **Save**. The server writes the file and reloads the lesson in its tab. Unsaved example values reset.
5. Select **Revert** to discard your changes and go back to the last saved text.

The other files of the lesson are read-only. Without `--remote-edit`, all the
sources are read-only.

Remote Edit writes the files of the installed package. With a clone of the
repository and `pip install -e`, it writes the files of your clone.

<a id="ge-030-025"></a>
## 025 · For maintainers

`GalleryIndexPage` provides the catalogue and selects URLs. The browser opens
one iframe per distinct URL. Following a lesson link publishes `galleryOpen`
to the parent, which resolves the URL against its own navigation Bag.

The Examples index reads `examples_gallery/catalog.json`. The catalog generator
routes Base pages with `presentation: "tool"` to this index and records their
original URLs. The managed iframe uses the URL as `src` and omits `src_wrapper`.

The lesson index and links in Description use the framework's iframe query builder
to set `wrapper=data,gallery`. It replaces any existing wrapper, preserves
other query parameters and keeps the fragment last. The comma stays literal
because the index compares lesson URLs as strings. The lesson URL controls
how `GalleryPage` builds its Source.

Description uses the core Markdown renderer and HTML sanitizer. The gallery
handles links to other lessons after sanitization.

| Query | Result |
| --- | --- |
| None | The lesson's own `main` runs at the root. |
| `?wrapper=data` | Load the optional `_data.tytx` file, then build the lesson at the root. |
| `?wrapper=gallery` | Build the gallery presentation without loading the start data. |
| `?wrapper=data,gallery` | Load the start data, then build the lesson inside Example. |

`wrapper_data` and `wrapper_gallery` in Python correspond to `wrapperData` and
`wrapperGallery` in JavaScript. Each calls the next stage with its chosen
container. The frame keeps its state under `_gramlot.gallery`. The example
retains its own Data paths and Inspector opens in the lesson page.
An embedded page chooses its own URL. Copying the entire parent URL also
copies its wrapper selection.

The gallery frame fills the document's available height. Its sizing rules
apply only when the frame is a direct child of the page root. Example and
Description scroll in their panes. Code gives both the editor and its outer
Labelbox the height of the file pane, including in remote editing mode.
Plain and data-only URLs keep the lesson's own document layout.

Description displays sanitized Markdown when available. Code lists the files
that exist. With remote editing enabled, saving reloads the lesson page and
resets its local state. The server checks the file revision and the lesson path.
A folder with a Markdown-only overview opens the gallery welcome page with a
fragment selecting the text. Executable introductions keep their own URLs.

[The repository map](005-repository-map.md) tells how this manual is built.
[The feature coverage checklist](035-feature-coverage.md) maps the components to
the lessons. [Mobile modules](020-mobile-modules.md) describes the mobile examples.
[The engineering record](010-gallery.md) holds the notes of the earlier
implementations: they are not instructions for the current gallery.
