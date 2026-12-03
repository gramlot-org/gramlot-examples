# Changelog

All notable changes to gramlot-examples are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/). All Gramlot packages share the
MAJOR.MINOR version of the core.

## [Unreleased]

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

[Unreleased]: https://github.com/gramlot-org/gramlot-examples/compare/v0.5.1...HEAD
[0.5.1]: https://github.com/gramlot-org/gramlot-examples/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/gramlot-org/gramlot-examples/compare/v0.3.46...v0.5.0
