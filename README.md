<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/header-dark.svg">
  <img src="docs/images/header-light.svg" alt="Aurora. Publishing and documentation for Grav." width="1200">
</picture>

# Aurora

Aurora is a standalone Grav 2.x theme for publishing articles, documentation and full-page layouts. It includes a purple and blue illustration library, 21 colour palettes, local WOFF2 fonts, a compiled Tailwind stylesheet and a local Alpine.js CSP build. You can run Aurora without a parent theme, a Node.js server or a CDN.

For a first trial, use the [bilingual demo](examples/README.md) on an empty test site. For an existing site, follow the [developer preview guide](docs/Release.md) to verify the package, stage the change and prepare a rollback.

## Install the theme

Use **Grav 2.2.43 or later in the 2.x series**. Aurora uses Grav’s deferred language loader for editor labels.

1. Place the theme files in `user/themes/aurora/`. Check that `user/themes/aurora/aurora.php` exists directly inside that folder.
2. On an existing site, run `php user/themes/aurora/tools/preflight.php .` from the Grav root. Review the [compatibility report](docs/Preflight.md) before switching.
3. Select **Aurora** in Grav Admin or set `theme: aurora` in the existing `pages` section of `user/config/system.yaml`.
4. Run `php bin/grav clearcache` from the Grav root and open your site.

Keep site-specific settings in `user/config/themes/aurora.yaml`. Copy only the keys you want to change from the [theme defaults](aurora.yaml). For example, these settings use your site label, show the lagoon on the home page and let visitors choose their preferred brightness.

~~~yaml
brand: Field notes
home_hero: veil-lagoon
mode: system
allow_mode: true
~~~

## Publish a page

Create `user/pages/02.field-notes/default.md` in an unused directory, or use **Default** in the page editor. The heading and link stay editable independently of the drawing. Point the link at a route on your site.

~~~markdown
---
title: Field notes
hero:
  title: The first light over the lagoon
  art: veil-lagoon
  body: Follow the reflection across the water.
  action: Open the field guide
  url: /docs
---

At dusk, look for the star between the two banks of cloud.
~~~

The panorama stays still by default. To allow subtle loops across the site, enable **Identity → Enable SVG animations** in Aurora’s settings. Print and reduced-motion preferences take priority.

## Choose a layout

| Use case | Page files | Example |
| --- | --- | --- |
| Standard page or landing page | `default.md`, `modular.md` | [Home](examples/pages/01.home/default.en.md) and [modules](examples/pages/04.modules/) |
| Journal and articles | `blog.md`, `item.md` | [Journal](examples/pages/03.blog/) |
| Empty state or message | `empty.md` | [Saved items](examples/pages/05.empty/empty.en.md) |
| Versioned manual or API reference | `docs.md`, `chapter.md`, `doc.md`, `api-collection.md`, `api-endpoint.md` | [Field guide](examples/pages/02.docs/) |
| [Projects, releases and decisions](docs/Projects.md) | `projects.md`, `project.md`, `releases.md`, `release.md`, `decision.md` | [Fieldbook](examples/pages/10.projects/) |
| [Migration guides, glossary and line comparisons](docs/Reference.md) | `migration.md`, `glossary.md`, `diff.md` | [Upgrade](examples/pages/02.docs/04.migration/), [glossary](examples/pages/02.docs/06.glossary/) and [diff](examples/pages/02.docs/05.changes/) |
| [Service status and incident history](docs/Status.md) | `status.md` | [Status bulletin](examples/pages/11.status/) |
| Course and lessons | `course.md`, `lesson.md` | [Course](examples/pages/09.course/) |
| Full-page HTML, print or redirect | `static.md`, `static-print.md`, `static-redirect.md` | [Full page](examples/pages/06.static/), [print](examples/pages/07.print/), [redirect](examples/pages/08.redirect/) |

## Guides

- [Developer preview](docs/Release.md) · Installation, updates, rollback and tested versions.
- [Compatibility check](docs/Preflight.md) · Review layouts, media and selected plugins before switching.
- [Set up the site](docs/Setup.md) · Branding, navigation, social previews and shared footer.
- [Page visibility and extensions](docs/Extensions.md) · Inherit layout choices and extend Twig blocks in a child theme.
- [Navigation](docs/Navigation.md) · Announcements, menu extensions, accounts and optional HTMX navigation.
- [Manuals and editions](docs/Versions.md) · Discover versions, redirect missing unversioned paths and search a single edition.
- [Documentation components](docs/Components.md) · Tabs, steps, accordions, file trees and API references.
- [Publishing](docs/Publishing.md) · Journal filters, widgets, section navigation and media galleries.
- [Courses](docs/Courses.md) · Organise lessons, include video captions and track reading progress locally.
- [Colours and typography](docs/Design.md) · Pin palettes to sections, adjust spacing, apply custom CSS and compile Tailwind.
- [Add site artwork](docs/Artwork.md) · Install a project identity with three trusted SVGs and a cache clear.
- [Panoramas](docs/Hero.md) · Choose from 300 day and night pairs or use page media.
- [Illustrations and icons](docs/Illustrations.md) · Place one of 400 illustrations or 210 icons in your content.
- [Empty states](docs/States.md) · Choose a message, drawing and next step for 50 situations.
- [SVG motion](docs/Motion.md) · Control supported inline SVGs and provide a still image for external artwork.
- [Plugin integrations](docs/PLUGINS.md) · Configure search, forms, comments, downloads and other optional services.
- [Testing](docs/QA.md) · Check the [bilingual demo](examples/README.md) with separate assets and Grav’s native pipelines.

## Support and licensing

See the [security policy](SECURITY.md) for private reporting and public support. Aurora is available under the MIT licence. See [LICENSE](LICENSE) for the full terms and third-party notices.
