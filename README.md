<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/header-dark.svg">
  <img src="images/header-light.svg" alt="Aurora. Publishing and documentation for Grav." width="1200">
</picture>

# Aurora

Use Aurora to publish a journal, project pages and versioned manuals on one Grav site. Each manual can have its own editions. Choose from 21 colour palettes, add a panorama to a page or use your own photos. You can edit pages in Grav Admin or in Markdown.

**0.2.0 developer preview** · Start on a test site. Settings and template paths can change between previews.

- **Exploring Aurora?** Install the theme, then try the [English and German demo](https://github.com/orbitrary/aurora/blob/preview/docs/examples/README.md) with an empty pages directory.
- **Switching an existing site?** Keep your current theme active while you [check your pages](https://github.com/orbitrary/aurora/blob/preview/docs/Preflight.md) on a staging copy.
- **Updating Aurora?** Read the [upgrade and rollback guide](https://github.com/orbitrary/aurora/blob/preview/docs/Release.md) before replacing the theme folder.

## Install the theme

Use **Grav 2.2.43 or later in the 2.x series**. Aurora runs on its own. The theme includes compiled CSS, Alpine.js and local WOFF2 fonts. You can skip Node.js and the build tools unless you want to customise the stylesheet.

1. Download the `verified-grav-*` artifact from a successful [Aurora preview run](https://github.com/orbitrary/aurora/actions/workflows/preview.yml). Unpack it and extract `aurora.zip` into `user/themes/`. The result should be `user/themes/aurora/aurora.php`.
2. If the site already has pages, run `php user/themes/aurora/tools/preflight.php .` from the Grav root, the folder containing `bin/grav`. Review any findings before switching.
3. Activate **Aurora** in Grav Admin or set `theme: aurora` under the existing `pages` key in `user/config/system.yaml`.
4. Run `php bin/grav clearcache` from the Grav root. Open your home page and check the header and navigation.

## Configuration

Open **Themes → Aurora** in Grav Admin or edit `user/config/themes/aurora.yaml`. Keep only the settings you want to change in this file. For example, to give the home page a panorama and let readers switch between light and dark, use these settings.

~~~yaml
brand: Field notes       # Site label next to the logo
home_hero: veil-lagoon   # Show this panorama on the home page
mode: system             # Start with the visitor's colour scheme
allow_mode: true         # Show the light and dark mode switch
~~~

A page’s `hero.art` takes precedence over `home_hero`. To keep the artwork still, set `svg_motion: false` or turn off **Identity → Enable SVG animations**. The theme also respects reduced motion and keeps panoramas still in print.

<details>
<summary>All aurora.yaml defaults with inline comments</summary>

Use the [bundled configuration](aurora.yaml) as a reference. When you override a nested value, keep its parent keys and indentation. For example, place `since` under `footer`. Leave uploaded file records to Grav Admin.

~~~yaml
# Appearance and artwork
enabled: true             # Enable the theme
palette: aurora           # Palette ID, e.g. sternatlas
mode: system              # Initial colour scheme: system, light or dark
allow_mode: true          # Let readers switch modes and save their choice
profile: standard         # Article typography: standard, compact or reading
emoji_font: sav           # sav, color (Noto Color), noto (monochrome) or mona
home_hero: ''             # Optional home panorama ID, e.g. veil-lagoon
default_art: veil-lagoon  # Fallback when a hero has no usable panorama ID
svg_motion: true          # Animate supported SVGs unless reduced motion applies
empty_style: illustration # Drawing used on empty pages
show_title: false         # Show the title on standard pages without a hero
sharing_metadata: false   # Add social previews and structured data

# Header and uploaded images
brand: Aurora             # Site label
brand_layout: auto        # auto, logo, wordmark, both, label (logo + text) or text
brand_wordmark: true      # Use the built-in wordmark as a fallback in wordmark mode
brand_text: ''            # Override the site label beside the logo
brand_font: ''            # Logo font ID (e.g. sora), heading or ':custom'
brand_font_custom: ''     # Family name when brand_font is ':custom'
brand_height: 34          # Image height in pixels, 16–64
brand_files:
  logo: {}                # Main logo
  logo_dark: {}           # Optional dark mode logo
  wordmark: {}            # Image containing the site name
  wordmark_dark: {}       # Optional dark mode wordmark
  favicon: {}             # Browser icon (SVG, PNG or ICO)
  apple_touch: {}         # Apple touch icon (PNG)

# Navigation
header_sticky: true       # Keep the header visible while scrolling
nav_depth: 3              # Number of menu levels, 1–5
hover_menu: true          # Open submenus on pointer hover
show_languages: true      # Offer available translations
search: auto              # auto, yeti, simplesearch, tntsearch, local (menu) or 'off'
breadcrumbs: true         # Show the trail from the Breadcrumbs plugin
account_menu: false       # Show account controls with the Login plugin
announcements: []         # Notices, e.g. [{text: New guide, route: /docs}]
menu_links: []            # Extra links, e.g. [{title: Help, url: /help}]
secondary_links: []       # Links above the main menu, also with title and url

# Footer
footer:
  enabled: true           # Display the footer
  since: null             # First copyright year, e.g. 2024
  content: ''             # Custom text in place of the default copyright
  format: markdown        # Interpret content as markdown or html
  route: ''               # Public page overriding content, e.g. /footer
  partial: ''             # Twig partial taking priority over route and content
footer_links: []          # Links with title and url
social_links: []          # Profiles with title, absolute url and optional icon ID

# Manuals and editions
docs_root: ''             # Manual root route, e.g. /guide
docs_toc: true            # Show the table of contents
docs_toc_depth: 3         # Deepest heading level to include, 2–6
docs_toc_position: right  # right, left or above the article
docs_width: standard      # Article width: compact, standard or wide
docs_auto_versions: false # Discover edition folders under the manual root
docs_versions: []         # Editions with title and url, current edition first
docs_redirect: false      # Redirect missing unversioned paths to a matching page
docs_scoped_search: true  # Limit SimpleSearch or YetiSearch Pro to this edition
docs_htmx: false          # Load documentation links with HTMX
edit_url: ''              # Base URL for edit links, followed by the page file path
copy_code: true           # Offer a copy button on code blocks

# Optional plugin integrations
comments: auto            # auto (plugin), manual (Comments Pro) or free (Comments)
widgets:
  archives: false         # Post archives
  taxonomy: false         # Taxonomy list
  related: true           # Related pages
  readingtime: true       # Estimated reading time
  feeds: true             # Feed links and discovery

# Site-wide style overrides
custom_css: ''            # Extra stylesheet, e.g. user://assets/custom.css
overrides:
  light: {}               # Light colours, e.g. {primary: '#6943CE'}
  dark: {}                # Dark colours, e.g. {primary: '#B89FFF'}
  fonts: {}               # Family names, e.g. {sans: Carlito, heading: Sora}
  custom_fonts: {}        # Family names for roles set to ':custom' in fonts
  radius: null            # Corner radius in pixels, 0–48
  width: null             # Content width in rem, 35–112
  scale: null             # Type scale in percent, 85–140

# Tailwind4 plugin settings for rebuilding CSS
tailwind4:
  input: css/site.css     # Source stylesheet
  output: build/css/site.css  # Compiled stylesheet served by the theme
  sources:                # Locations to scan for utility classes
    - templates
    - js
    - blueprints
    - 'user://pages'
    - 'user://config'
    - plugin-templates
  safelist_files: [available-classes.md]  # Extra classes to include
~~~

See [navigation](https://github.com/orbitrary/aurora/blob/preview/docs/Navigation.md), [manual editions](https://github.com/orbitrary/aurora/blob/preview/docs/Versions.md) and [colours and fonts](https://github.com/orbitrary/aurora/blob/preview/docs/Design.md) for examples of lists and nested settings.

</details>

## Publish a page

Create `user/pages/02.field-notes/default.md` in an unused directory. The lines between the two `---` markers are page settings. Write your article below them.

~~~markdown
---
title: Field notes
hero:
  title: The first light over the lagoon
  art: veil-lagoon
  body: Follow the reflection across the water.
---

At dusk, look for the star between the two banks of cloud.
~~~

Open `/field-notes` on your site. You should see the heading over the lagoon and the paragraph beneath it. To add a button, set both `action` and `url` under `hero`. See the [panorama examples](https://github.com/orbitrary/aurora/blob/preview/docs/Hero.md#choose-a-panorama).

Use [inline icons](https://github.com/orbitrary/aurora/blob/preview/docs/Components.md#insert-icons-in-text) in prose with Shortcode Core. Write `[ti=home]` for Tabler or `[orb-icon=home]` for an Aurora SVG. Both work with Twig disabled in page content.

## Choose a layout

| Use case | Page files | Example |
| --- | --- | --- |
| Standard page or landing page | `default.md`, `modular.md` | [Home](https://github.com/orbitrary/aurora/blob/preview/docs/examples/pages/01.home/default.en.md) and [modules](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/04.modules/) |
| Journal and articles | `blog.md`, `item.md` | [Journal](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/03.blog/) |
| Empty state or message | `empty.md` | [Saved items](https://github.com/orbitrary/aurora/blob/preview/docs/examples/pages/05.empty/empty.en.md) |
| Versioned manual or API reference | `docs.md`, `chapter.md`, `doc.md`, `api-collection.md`, `api-endpoint.md` | [Field guide](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/02.docs/) |
| [Projects, releases and decisions](https://github.com/orbitrary/aurora/blob/preview/docs/Projects.md) | `projects.md`, `project.md`, `releases.md`, `release.md`, `decision.md` | [Fieldbook](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/10.projects/) |
| [Migration guides, glossary and line comparisons](https://github.com/orbitrary/aurora/blob/preview/docs/Reference.md) | `migration.md`, `glossary.md`, `diff.md` | [Upgrade](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/02.docs/04.migration/), [glossary](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/02.docs/06.glossary/) and [diff](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/02.docs/05.changes/) |
| [Service status and incident history](https://github.com/orbitrary/aurora/blob/preview/docs/Status.md) | `status.md` | [Status bulletin](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/11.status/) |
| Course and lessons | `course.md`, `lesson.md` | [Course](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/09.course/) |
| Full-page HTML, print or redirect | `static.md`, `static-print.md`, `static-redirect.md` | [Full page](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/06.static/), [print](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/07.print/), [redirect](https://github.com/orbitrary/aurora/tree/preview/docs/examples/pages/08.redirect/) |

## Guides

The guides and sample pages live on GitHub. They are separate from the installable theme.

- [Developer preview](https://github.com/orbitrary/aurora/blob/preview/docs/Release.md) · Installation, updates, rollback and tested versions.
- [Compatibility check](https://github.com/orbitrary/aurora/blob/preview/docs/Preflight.md) · Review layouts, media and selected plugins before switching.
- [Set up the site](https://github.com/orbitrary/aurora/blob/preview/docs/Setup.md) · Branding, navigation, social previews and shared footer.
- [Page visibility and extensions](https://github.com/orbitrary/aurora/blob/preview/docs/Extensions.md) · Inherit layout choices and extend Twig blocks in a child theme.
- [Navigation](https://github.com/orbitrary/aurora/blob/preview/docs/Navigation.md) · Announcements, menu extensions, accounts and optional HTMX navigation.
- [Manuals and editions](https://github.com/orbitrary/aurora/blob/preview/docs/Versions.md) · Discover versions, redirect missing unversioned paths and search a single edition.
- [Documentation components](https://github.com/orbitrary/aurora/blob/preview/docs/Components.md) · Tabs, steps, accordions, file trees and API references.
- [Publishing](https://github.com/orbitrary/aurora/blob/preview/docs/Publishing.md) · Journal filters, widgets, section navigation and media galleries.
- [Courses](https://github.com/orbitrary/aurora/blob/preview/docs/Courses.md) · Organise lessons, include video captions and track reading progress locally.
- [Colours and typography](https://github.com/orbitrary/aurora/blob/preview/docs/Design.md) · Pin palettes to sections, adjust spacing, apply custom CSS and compile Tailwind.
- [Add site artwork](https://github.com/orbitrary/aurora/blob/preview/docs/Artwork.md) · Install a project identity with three trusted SVGs and a cache clear.
- [Panoramas](https://github.com/orbitrary/aurora/blob/preview/docs/Hero.md) · Choose from 300 day and night pairs or use page media.
- [Illustrations and icons](https://github.com/orbitrary/aurora/blob/preview/docs/Illustrations.md) · Place one of 400 illustrations or 210 icons in your content.
- [Empty states](https://github.com/orbitrary/aurora/blob/preview/docs/States.md) · Choose a message, drawing and next step for 50 situations.
- [SVG motion](https://github.com/orbitrary/aurora/blob/preview/docs/Motion.md) · Control supported inline SVGs and provide a still image for external artwork.
- [Plugin integrations](https://github.com/orbitrary/aurora/blob/preview/docs/PLUGINS.md) · Configure search, forms, comments, downloads and other optional services.
- [Testing](https://github.com/orbitrary/aurora/blob/preview/docs/QA.md) · Check the [bilingual demo](https://github.com/orbitrary/aurora/blob/preview/docs/examples/README.md) with separate assets and Grav’s native pipelines.

## Support and licensing

See the [security policy](SECURITY.md) for private reporting and public support. Aurora is available under the MIT licence. See [LICENSE](LICENSE) for the full terms and third-party notices.
