# Changelog

## [Unreleased]

### Added

- Introduced Aurora as a standalone Grav 2.x theme with Tailwind CSS 4, local fonts and the CSP build of Alpine.js.
- Added layouts for standard pages, blogs, modular pages, versioned documentation, API references and full-page content.
- Added configurable navigation, announcements, headers, footers, typography, logos, wordmarks and favicons.
- Included 21 palettes. Readers can choose light or dark mode or follow their system preference. Pages can inherit a section palette or override it.
- Added 150 panoramas, 200 illustrations, 210 icons and 50 empty states. Optional SVG animations respect reduced-motion preferences and print settings.
- Added English and German interface text, editor forms, example pages and four templates for Shortcode Core.
- Integrated optional search providers, breadcrumbs, pagination, comments, downloads and helpdesk features.
- Added artwork generators, automated checks and guides for site owners and contributors.

### Changed

- Centralised layouts, plugin integrations and artwork handling in Aurora for use by child themes.
- Switched artwork selectors to file discovery and Grav translations. Site owners can add trusted artwork and clear the cache without rebuilding the theme.
- Separated generated editor forms from package metadata. Rebuilding leaves release versions and unchanged files untouched.
- Standardised API references on the `api` front matter used by the importer. The editor supports required parameters, response codes and request and response examples.
- Removed the misspelled palette alias and the separate logo path. Use `sternatlas` and the upload slots under `brand_files`. Select YetiSearch Pro with `search: yeti`.
- Required Grav 2.2.43 or later in the 2.x series for deferred editor translations.
- Refined responsive layouts, navigation and panorama composition.

### Fixed

- Restored translated editor labels when a child theme is active.
- Recognised complete palettes when Tailwind splits colour declarations across multiple rules.
- Displayed HTTP codes alongside response names and SVG covers in blog previews.
- Applied typography profiles to blog and modular introductions and aligned the column default with the two-column layout.
- Omitted action links when their destination fails validation.
- Returned keyboard focus to a visible menu control when Escape closes nested navigation.
- Preserved local SVG links, paint references and accessible labels when the same drawing appears more than once.
- Updated Git ignore rules to include the compiled stylesheet required for layout and palette discovery.
- Made `--check` read-only throughout the build.
