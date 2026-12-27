# Configure Aurora

After [installing Aurora](../README.md#install-the-theme), open **Themes → Aurora** in Grav Admin. The controls are available in English and German. You can also edit the same settings in YAML.

| What do you want to change? | Where to edit |
| --- | --- |
| Site name in the header, [colours and fonts](Design.md), navigation or footer | `user/config/themes/aurora.yaml`. Include only the settings you want to override. |
| The [panorama](Hero.md), title or content of a page | The page editor or the Markdown file in `user/pages/`. Page settings go between the two `---` lines at the top. |
| Which pages show the header, footer or table of contents | [Section and page settings](Extensions.md) under `orb` in the page header. |

Keep changes outside `user/themes/aurora/` so they survive a theme update. After editing YAML, run `php bin/grav clearcache` from the Grav root and reload the page. If a setting already exists, change its value in place. Keep related keys together under a single heading such as `footer`.

## Add a logo and site name

Enter your site name in **Identity → Site label**. In **Logos and icons**, choose **Logo and text**, upload your mark and select a **Logo font**. These settings also work with the built-in mark.

~~~yaml
brand: Field notes
brand_layout: label
brand_font: space
brand_height: 34
~~~

If the header still shows the previous name, check **Logo text**. Aurora uses that text for the home link when present, then the site label, then the Grav site title. A wordmark drawn as an image keeps its own lettering.

Use a [font catalogue](../assets/fonts/families.json) key such as `space` for a fixed face, or `heading` to follow the site heading font. See [Choose local fonts](Design.md#choose-local-fonts) for text roles, emoji and custom families.

The image height accepts 16–64 px. The available layout values are `auto`, `label`, `logo`, `text`, `wordmark` and `both`. Automatic mode displays the logo to the left of live text unless you upload a wordmark. An uploaded wordmark appears alone or next to your uploaded logo. Choose `label` to keep live text even with a wordmark on file.

| Upload | Accepted formats | Use |
| --- | --- | --- |
| Logo and optional dark logo | SVG, PNG, WebP, JPEG | Compact mark |
| Wordmark and optional dark wordmark | SVG, PNG, WebP, JPEG | Name drawn as an image |
| Favicon | SVG, PNG, ICO | Browser tab |
| Apple Touch Icon | PNG | Home screen |

Each slot accepts one trusted file up to 2 MB. Aurora stores it under `user/images/aurora/brand/<slot>/`. A single light or dark version serves both modes. Once you add a custom upload, the built-in manifest and app icons drop out. Supply both icon files to complete the change. A custom logo can serve as the favicon if that slot is empty.

## Social previews and structured data

Enable **Identity → Social previews and structured data** or set `sharing_metadata: true` in the active theme's configuration. Leave it off when a plugin already supplies these tags.

Aurora fills missing Open Graph and card properties and adds a JSON-LD `BlogPosting` for posts or `WebPage` for other supported pages. The feature covers routable standard, journal, modular, course and documentation layouts. It skips error, search, empty and static pages and pages marked with `sheet.noindex`.

Add the description and an **absolute, publicly accessible image URL** in the page's front matter. Replace the sample URL with one on your site.

~~~yaml
metadata:
  description: A field guide to the night sky.
  'og:image': 'https://example.org/images/night-sky.jpg'
~~~

The theme leaves the image choice to you. It uses a large-image card when `og:image` is present and a summary card otherwise, unless you supplied `twitter:card`. Check the rendered canonical URL and language on each host and translation.

## Navigation and language

To show translated pages in the menu, first enable the languages in Grav and publish a translation of the page. These theme settings keep the header in view and show up to three menu levels.

~~~yaml
header_sticky: true
nav_depth: 3
hover_menu: true
show_languages: true
search: auto
breadcrumbs: true
~~~

Choose a menu depth from 1 to 5. On narrow screens the page tree stays visible until Alpine initialises the menu toggle. On wide screens, a mouse can open a submenu on hover. The adjacent arrow also opens it by keyboard or touch. The language menu uses LangSwitcher when available, otherwise the page’s translated routes. The [plugin guide](PLUGINS.md) explains search providers and breadcrumbs.

See [Navigation](Navigation.md) for additional menu links, the account control, social profiles and route-specific notices. Use [page visibility settings and Twig blocks](Extensions.md) to customise a section or a child theme.

## Share a footer across layouts

With the default settings the footer shows ©, the current year and the Grav site title. Set `since` to an earlier year to display a range. Links appear beside the footer content.

~~~yaml
footer:
  enabled: true
  since: 2026
  format: markdown
  content: '&copy;{{ years }} **{{ site.title }}**'
footer_links:
  - { title: Contact, url: /contact }
~~~

Aurora uses the first available source in this order.

1. `footer.partial` names a Twig file under `partials/`, such as [partials/credits.html.twig](../templates/partials/credits.html.twig).
2. `footer.route` points to a public, published page such as `/footer`. Use non-sensitive content. The current page cannot supply its own footer.
3. Set `footer.format` to `markdown` or `html` for `footer.content`. The available Twig values are `year`, `years`, `site.title`, `page.title` and `lang`. Only trusted administrators should edit this content.
4. The built-in copyright line supplies the fallback.

Use `footer.enabled: false` in theme settings to turn the footer off everywhere. To hide it on a page and its descendants, use `orb.footer: false`. A descendant can [override the inherited setting](Extensions.md#set-visibility-for-a-section). The print stylesheet hides site navigation and the site footer.

## Standard pages, journals and modules

A [panorama](Hero.md) supplies its own heading. To show a plain heading instead, add the following settings to a `default.md` page. This also overrides a home panorama set in the theme.

~~~yaml
---
title: Field notes
hero:
  art: '-off'
orb:
  show_title: true
---
~~~

You can add an [illustration](Illustrations.md) above the text and a [state](States.md) below it.

Use `blog.md` for an article collection and `item.md` for its children. Set `layout: grid` or `layout: rows` on the collection. By default, the journal lists children in descending date order. The [journal example](examples/pages/03.blog/blog.en.md) limits each page to two articles when Pagination is available. An article can use a hero, a `cover` from page media with `cover_alt` and `cover_caption`, or an `illustration` ID. The hero takes precedence, followed by the cover.

For a landing page, create `modular.md` and place the modules in child folders beginning with `_`. Available modules are `hero`, `text`, `features`, `columns`, `gallery`, `notice` and `contact`. See the [module order and page files](examples/pages/04.modules/). The contact module requires the Form plugin.

Set `cols` to 2, 3 or 4 to choose the number of columns on wide screens. The `columns` module defaults to two, while `features` and `gallery` default to three.

See [Publishing](Publishing.md) for tag filters, sidebars, section menus and video galleries. Use [Courses](Courses.md) for lessons with a shared reading order.

## Version a manual

Use `docs.md` for each edition root. Add `chapter.md` or `doc.md` pages beneath it. A separate manual can define its own version list. The [field guide](examples/pages/02.docs/) includes two editions and an API reference.

~~~yaml
---
title: Field guide
orb:
  docs_root: /docs
  versions:
    - { title: 'Field guide', url: /docs }
    - { title: 'Pocket edition', url: /docs/v1 }
  description: Choose an observation point and record the evening sky.
---
~~~

On the second root, repeat the list in the same order and set `orb.docs_root` to `/docs/v1`. The first valid entry is current. An edition root can stay out of the site menu with `visible: false`. Keep its chapters visible, published and routable. The sidebar and page links traverse those chapters in Grav order.

- **Choose a chapter.** Use the same relative routes across editions. Switching from `/docs/sketch` opens `/docs/v1/sketch` when available. A missing chapter sends readers to the target edition’s root. External HTTP or HTTPS entries open their given URL.
- **Separate projects.** The closest `orb.versions` list wins. Use `orb.docs_root` to mark a nested manual. Theme settings `docs_versions` and `docs_root` supply site-wide defaults.
- **Control the contents list.** Aurora uses H2 and H3 headings by default. [Configure the reader](Navigation.md#set-up-the-documentation-reader) to adjust heading depth, placement, article width and optional HTMX navigation.
- **Add an edit link.** Set `orb.edit` to a page-specific URL or `edit_url` in theme settings for a base URL followed by the page’s file path. The page content comes from Grav.

See [Manuals and editions](Versions.md) to discover numbered version folders, redirect missing unversioned paths and search one project or edition.

## Publish an API reference

Group `api-endpoint.md` pages beneath `api-collection.md` or `chapter.md`. In each [endpoint page](examples/pages/02.docs/03.api/01.observations/api-endpoint.en.md), keep all endpoint fields under `api`. The chapter cards and the endpoint use the same `api.description` and `api.method`. The method defaults to `GET`.

~~~yaml
api:
  method: POST
  path: /observations
  description: Submit a new observation.
  parameters:
    - { name: lights, type: integer, required: true, description: Visible lights }
  response_codes:
    - { code: 202, name: Accepted, description: Saved for review }
  request_example: |-
    {"lights": 3}
  response_example: |-
    {"queued": true}
~~~

Each response can include an optional `name` and `type` alongside its HTTP `code`. Use literal text for examples. Add notes in the Markdown body. If the body repeats the API description exactly, Aurora displays it once.

For an endpoint overview with anchored sections and switchable examples, [publish an API on one page](Components.md#publish-an-api-on-one-page). The collection and endpoint templates work without an importer, Shortcode Core or CodeSh.

## Use the full page

A `static.md` page places your content directly in the HTML body. It keeps the document head, CSS, JavaScript, plugin assets and optional footer. Supply a body fragment without outer `html`, `head` or `body` tags.

~~~html
---
title: Observing sheet
process:
  markdown: false
  twig: false
orb:
  footer: false
---
<main><h1>Observing sheet</h1><p>Time and direction</p></main>
~~~

For a typeset article use `static-print.md`. Set `sheet.show_title: false` if the content already includes a heading. For a redirect use `static-redirect.md` with `sheet.target` and `sheet.label`. Choose a site route beginning with `/` or an absolute HTTP or HTTPS URL. The page displays a link by default. Set `sheet.automatic: true` to add a browser refresh. For an HTTP redirect status, configure the redirect in your server or routing layer.

[Back to Aurora](../README.md)
