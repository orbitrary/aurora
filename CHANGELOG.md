# Changelog

## [Unreleased]

### v0.2.0

Install this preview in a clean theme directory. If you linked to bundled images or extended a page blueprint by path, check the [upgrade guide](https://github.com/orbitrary/aurora/blob/preview/docs/Release.md) before switching. Existing page artwork IDs still work.

#### Added

- Insert Tabler icons with `[ti=home]` and theme SVGs with `[orb-icon=home]`. Both accept an accessible label. Editor Pro offers a Tabler name search and preview.

#### Changed

- Include Tabler Icons 3.62.0 on every page. The old font toggle is no longer needed.
- Use SavEmojis Color by default.
- Split Noto Color Emoji into local COLRv1 and OpenType SVG files so browsers download just the format they use.
- SVG animations are now active by default.
- Read form defaults from Grav configuration and maintain shared editor translations in `languages/editor/`. Changes to values or wording no longer require a blueprint export.
- Group generated forms under `blueprints/settings.yaml` and `blueprints/pages/`. The package manifest remains in `blueprints.yaml`.
- Use the Admin language catalogue for the artwork picker and the site language catalogue for course durations and status timestamps.
- Group translations by language under `languages/`. Move bundled panoramas to `images/hero/` and brand files to `images/`. Existing artwork IDs and site panorama paths stay the same.
- Render child theme poses and state mascots from one SVG per drawing. The inline renderer can show the same file with or without motion.
- Keep generators, tests and source catalogues under `dev/`. Ship the npm manifests for local CSS builds and keep the bilingual demo in a separate archive.
- Start with a sample page in the README and use the guides to check an existing site, try the demo or troubleshoot a change.

### v0.1.3

#### Added

- Select local fonts or a custom family for text styles and the logo. Add Atkinson Hyperlegible Next, Carlito, JetBrains Mono, Literata and Source Sans 3.
- Use Noto Color Emoji by default. Choose monochrome Noto Emoji, SavEmojis Color or pixel-style Mona12 Color Emoji independently of the text font.
- Add inline font, keyboard key, abbreviation and keep-together shortcodes to Editor Pro. Resolve theme roles in font and Shortcode Core colour tags.

#### Fixed

- Serve Noto Color Emoji with both COLRv1 and SVG glyphs to prevent blank characters in Chromium.

### v0.1.2

#### Added

- Publish projects, release histories with recommended downloads and linked architecture decisions.
- Add migration guides, single-page glossaries and text comparisons to versioned manuals.
- Show a service status page with optional incident history from Flex Objects.
- Render a linked table of contents with the initial article and keep it in sync after navigation.
- Browse local artwork in Admin 2 and check artwork references, release files and decision links before publishing.
- Compare a local CSS build with the shipped stylesheet using an optional read-only command.

#### Changed

- Redraw 299 panorama pairs and 56 illustrations while keeping existing artwork IDs and paths. Plumes of ice, Buried in stardust and Comet cup replace three scenes under their original IDs.
- Update the English and German panorama descriptions and document how to edit layered drawings and verify both brightness modes.

#### Fixed

- Open the correct tabs and disclosures for encoded fragment links.
- Let long Breadcrumbs plugin paths wrap without covering the page title.

### v0.1.1

#### Added

- Added 150 panoramas with day and night drawings and 200 illustrations, with English and German editor labels.

#### Fixed

- Kept the rock face in `places-bridge` and the contrail in `flight-slipstream` clear of longer introductory text.

### v0.1.0

#### Added

- Introduced Aurora as a standalone Grav 2.x theme with Tailwind CSS 4, local fonts and the CSP build of Alpine.js.
- Added layouts for standard pages, blogs, modular pages, versioned documentation, API references and full-page content.
- Added route-specific announcements, two navigation lists, a public menu event, an optional Login control and social profiles.
- Added configurable headers, footers, typography, logos, wordmarks and favicons.
- Added inherited page visibility settings and Twig blocks for child themes.
- Added optional Open Graph and card metadata and JSON-LD for pages and articles.
- Added a read-only site compatibility check, a separate bilingual demo and reproducible preview packages with build manifests.
- Added per-manual version discovery, optional redirects and edition filters for SimpleSearch and YetiSearch Pro.
- Added configurable contents lists, section tracking, article widths and optional local HTMX navigation.
- Added courses with grouped lessons, video captions and browser-local progress.
- Added journal sidebars, tag filters, feed links, section menus and video galleries with optional Lightbox Gallery support.
- Included 21 palettes. Readers can choose light or dark mode or follow their system preference. Pages can inherit a section palette or override it.
- Added 150 panoramas, 200 illustrations, 210 icons and 50 empty states. Optional SVG animations respect reduced-motion preferences and print settings.
- Added English and German interface text, editor forms and example pages.
- Added eleven Shortcode Core tags with optional Editor Pro controls for artwork, tabs, steps, accordions and file trees.
- Added inline API endpoints, linked overviews, example tabs and optional CodeSh highlighting.
- Integrated optional search providers, breadcrumbs, pagination, comments, downloads and helpdesk features.
- Added artwork generators, automated checks and guides for site owners and contributors.

#### Changed

- Replaced the single `announcement` setting with the ordered `announcements` list.
- Kept the local WOFF2 webfonts and removed unused TTF files.
- Centralised layouts, plugin integrations and artwork handling in Aurora for use by child themes.
- Switched artwork selectors to file discovery and Grav translations. Site owners can add trusted artwork and clear the cache without rebuilding the theme.
- Separated generated editor forms from package metadata. Rebuilding leaves release versions and unchanged files untouched.
- Standardised API references on the `api` front matter used by the importer. The editor supports required parameters, response codes and request and response examples.
- Removed the misspelled palette alias and the separate logo path. Use `sternatlas` and the upload slots under `brand_files`. Select YetiSearch Pro with `search: yeti`.
- Required Grav 2.2.43 or later in the 2.x series for deferred editor translations.
- Refined responsive layouts, navigation and panorama composition.

#### Fixed

- Preserved static SVG colours when disabling animations and resolved regional artwork locales.
- Kept the mobile page tree accessible without JavaScript and placed the menu toggle before the links in keyboard order.
- Used Grav’s deferred script loading for bundled and individual assets.
- Preserved language links under subdirectories and generated feed URLs with the requested extension.
- Made the child stylesheet build use Aurora's installed Tailwind dependencies.
- Restored translated editor labels when a child theme is active.
- Recognised complete palettes when Tailwind splits colour declarations across multiple rules.
- Displayed HTTP codes alongside response names and SVG covers in blog previews.
- Applied typography profiles to blog and modular introductions and aligned the column default with the two-column layout.
- Omitted action links when their destination fails validation.
- Returned keyboard focus to a visible menu control when Escape closes nested navigation.
- Preserved local SVG links, paint references and accessible labels when the same drawing appears more than once.
- Updated Git ignore rules to include the compiled stylesheet required for layout and palette discovery.
- Made `--check` read-only throughout the build.

### v0.0.0

#### Added

- Initial preview

## Releases
