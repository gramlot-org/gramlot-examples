# Changelog

All notable changes to gramlot-examples are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/). All Gramlot packages share the
MAJOR.MINOR version of the core.

## [Unreleased]

## [0.7.1] — 2026-12-24

### Fixed

- Select the interface language in the Rust Gallery and keep the settings gear icon-only in all three Galleries.
- Translate guide navigation, overview cards, lesson headings and introductions from the shared catalogues.
- Include available localized Markdown in Rust and add the German description of the action confirmation lesson.

## [0.7.0] — 2026-12-24

### Added

- Explore invoice selections, grouping, column configuration and related fields.
- Select a Gallery language independently of the formatting locale.

## [0.6.5] — 2026-12-22

### Fixed

- Keep Settings visible beside Search when the Gallery header has room, including with larger icon padding.
- Use systeminformation 6.2.0 for the system monitor.

## [0.6.4] — 2026-12-21

### Changed

- Choose a gallery next to the runtime name and manage appearance from the shared settings panel.
- Switch lesson variants with oval tabs above the lesson. Keep the selected panel and source language when navigating between examples.
- Identify Python, JavaScript, Rust and Serverless sources by their logos.

## [0.6.3] — 2026-12-20

### Added

- Explore canvasSvg with draggable branches, snap, zoom and undo history.
- Try OptionsPane and SettingsPane in the Advanced gallery.
- Search across galleries from the main toolbar and download standalone HTML for eligible variants.

## [0.6.2] — 2026-12-15

### Added

- Explore synchronized charts, confidence bands, independent series and missing data in Chart.
- Mix signals and control the laboratory from a second page in Advanced.

### Changed

- Select the leaves of a closed remote branch in Hierarchical choices with eagerCheck.

- Compare a two-axis slider with a spring-return joystick in Sliders.
  Try the joystick in Synthesizer to control tremolo and vibrato. Both
  lessons use the standard slider2d input in Python and JavaScript.

## [0.6.1] — 2026-12-15

### Changed

- Organize the gallery by lesson folder. Find nine database lessons in
  Asqueel and six chart lessons in Chart (#62).
- Keep the optional Mobile application at /gallery/mobile-application/.
- Simplify example code across 46 lessons (#67). Try QR codes and
  barcodes with choices shared by the selector and the menu (#326).
- Load AI dependencies only for the lessons that need them.

## [0.6.0] — 2026-12-13

### Breaking changes

- The package requires Gramlot `>=0.6.0,<0.7.0` (npm `@gramlot/gramlot ^0.6.0`).
  Install the 0.6 core and its 0.6 servers together with this release.
- The new gallery replaces the old one. A lesson is a `GalleryPage` class
  (`gramlot_examples.gallery.GalleryPage`, `@gramlot/gramlot-examples/gallery`).
  The old JavaScript index class `GalleryPage` and its tests are removed.
- The browser logic of a JavaScript lesson is in its file `foo_aux.js`. A
  `Logic` class in the lesson file `foo.js` has no effect. Move it to `foo_aux.js`.
- The public Python image starts the command `gramlot-gallery` on port 8080,
  with the extras `kajenn`, `chat` and `system-monitor`.
- The gallery images do not contain `chart-data`, `public-module` and `tab_page`.
  Mount the shared-files bundle at `/gallery-shared`, or set
  `GRAMLOT_GALLERY_SHARED` to the folder that contains them.
- The chat lessons use the async `process_message` / `processMessage` hook of
  the core `ChatPageStore`. Data writes go through `run_sync` / `runSync`.
- The lessons read RPC answers as JSON Lines and collection grammars as
  `grammar.jsonl`. `order.grmt.xml` is removed.

### Added

- The command `gramlot-gallery` (Python and npm) starts the site of the galleries.
- The extra `kajenn`: `pip install gramlot-examples[kajenn]` installs the Kajenn
  server of the gallery.
- `GalleryIndexPage` and `catalog_navigation` / `catalogNavigation`: the index
  page of a gallery shows a lesson, its explanation and its code. A gallery adds
  its own storage mount (`gallery_application_class` / `galleryApplicationClass`).
- The index page shows the title and the description of a lesson, opens a lesson
  from a link of an explanation, and saves the Python file of a lesson when
  remote editing is on.
- The tutorial, chart, documentation and Examples galleries. The search of the
  start page finds lessons in all the hosted galleries.
- The Examples gallery opens the classic Visual Editor in the full page.
- Lessons: counter, component catalog with Phosphor icons and theme presets, and
  the theme CSS variable editor (Tools), in Python, JavaScript and Rust.
- One Kajenn application serves all the hosted Python galleries, and one Node
  application serves all the hosted Node galleries.

### Changed

- The galleries read the label position and the touch mode from the page settings.
- The entry Overview of a folder opens the introduction of that folder.
- The lessons and the trials get their start data from the gallery application.
- The PageStore, chat, AI and monitor lessons are in the Advanced gallery. The
  chart types lessons are in the chart gallery.
- The Read the Docs manual is a guide to the gallery.
- The PostgreSQL lessons use asqueel 0.10.2.
- The theme lessons use the settings of the core 0.6.0. The lessons
  `05-menus/11_theme_profiles`, `12_appearances` and `13_density` replace
  `11_joanna`, `12_compact` and `13_mimi`. They change the theme (Base, Mimi,
  Joanna), the appearance (Filled, Tonal, Outlined, Elevated) and the spacing
  (-4 to 4). The lesson `05-containers/03-desktop_and_touch` replaces `03-mela`.
- The gallery and the mobile module do not use the appearances Compact and
  Mela, which the core 0.6.0 removed. A native application starts with the
  Tonal appearance.

### Removed

- The uses of `Page.devices`.
- The Visual Editor lesson from the gallery catalogue. The Examples gallery opens
  the Visual Editor.

## [0.5.1] — 2026-12-03

### Fixed

- The npm package declares `@asqueel/asqueel-js` `>=0.10.0 <0.11.0` as an optional
  peer dependency. The PostgreSQL pages import `@asqueel/asqueel-js/adapters/postgres`,
  and this export starts in asqueel-js 0.10.0. Install it to run these pages on Node.js.

## [0.5.0] — 2026-12-02

### Changed

- The package requires Gramlot `>=0.5.0,<0.6.0` (npm `@gramlot/gramlot >=0.5.0 <0.6.0`).
  Install the 0.5 core and its servers together with this release.
- The galleries use the Gramlot 0.4 core and later. Python, JavaScript and Rust
  show the same examples in the same catalogue order.
- The workspace rail opens the Asqueel and Advanced galleries beside Base and Chart.
- The Code tab shows the shared Logic and CSS once, after the three languages.
  The shared tabs are at the end of the tab bar, with a green caption. CSS
  listings have syntax colours.
- In the chat lessons, Enter sends the message. Shift+Enter adds a new line.
  The send conditions of the page apply, so a refused send adds no new line.
- The documentation examples show the input labels on the left, with compact inputs.
  The triangle example has simpler area and colour controls.

### Added

- Docker Compose galleries for Node, Python and Rust, with a PostgreSQL fixture
  for the database lessons. The guide is `deploy/galleries/local/README.md`.
- Real-time → Synthesizer: a polyphonic Web Audio synthesizer with knobs, a sound
  library and live scopes, in JavaScript, Python and Rust with one shared Logic.
- The Asqueel guide includes the PostgreSQL and live report tasks.

### Removed

- The Python server filter of the gallery. No lesson requires the Python server now.

[Unreleased]: https://github.com/gramlot-org/gramlot-examples/compare/v0.6.3...HEAD
[0.6.3]: https://github.com/gramlot-org/gramlot-examples/compare/v0.6.2...v0.6.3
[0.6.2]: https://github.com/gramlot-org/gramlot-examples/compare/v0.6.1...v0.6.2
[0.6.1]: https://github.com/gramlot-org/gramlot-examples/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/gramlot-org/gramlot-examples/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/gramlot-org/gramlot-examples/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/gramlot-org/gramlot-examples/compare/v0.3.46...v0.5.0
