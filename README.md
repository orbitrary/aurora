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

## Make it yours

In **Themes → Aurora → Identity**, change **Site label** and **Home panorama**. Alternatively, create or edit `user/config/themes/aurora.yaml`. Copy only the keys you want to change from the [theme defaults](aurora.yaml). This example adds a lagoon to a standard home page and lets readers switch between light and dark.

~~~yaml
brand: Field notes
home_hero: veil-lagoon
mode: system
allow_mode: true
~~~

If the page already sets `hero.art`, its choice wins. You can disable animations under **Identity → Enable SVG animations**. The theme also respects reduced motion and keeps the panorama still in print.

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
