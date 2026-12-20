# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- [Tolerance Identifier](https://borrelunde.github.io/tolerance-identifier/)
  is available on GitHub Pages. Each successful build of `master` updates the site.
- A browser calculator for symmetric tolerances and signed deviations, with
  examples, size limits, copyable results and light and dark themes.
- Reference tables for ISO 2768 deviations and ISO 286 tolerance widths.
- In-memory history for the last 20 submissions, with restore and clear controls.
- Measurements expose the minimum and maximum permitted sizes.
- A drawing title block in the footer shows the revision, layout and sheet number.
  The dimension line shows the content width in pixels. Screen readers
  can announce the same measurement.
  Each ISO reference links to its table on the Standards page. The MIT License
  and GitHub links open in new tabs so you can keep your measurements and history.
- Identified standards report their full reference, designation and classification.

### Changed

- The header and browser tab now show a solid T in a hatched slot.
- The Source code link in the header now opens GitHub in a new tab.
- The calculator follows your system theme until you choose light or dark
  mode. Your browser remembers that choice across visits.
- The calculator now recenters asymmetric measurements before checking
  both ISO tables. The result shows which nominal dimension it used.
  For example, 30 mm with deviations of +0.4 mm and 0 mm becomes
  30.2 ±0.2 mm and matches ISO 2768-f. The size limits stay the same.
- **Breaking change** for callers of `ToleranceCoverageChecker`. Replace
  `isToleranceCovered(outer, inner)` with `covers(outer, inner)`. Keep the
  argument order. The inner tolerance must fit within the outer tolerance.
- **Breaking change** for custom implementations of `ToleranceStandard`.
  Replace empty marker objects with a readonly `reference` string for the
  full standard reference and two methods, `getDesignation()` and `getClassification()`,
  that return strings. For example, ISO 2768-1:1989 class m returns
  `ISO 2768-m` and `Medium`, respectively.

### Fixed

- ISO 286 now recognises exact grade widths when conversion to millimetres
  introduces rounding. A 12 mm dimension with deviations of +0.018 mm and
  0 mm now matches IT7 instead of IT6.

## [0.1.0] - 2025-07-06

### Added

- Initial project setup
- Basic documentation
