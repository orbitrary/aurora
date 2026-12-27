# Publish a journal or a landing page

Choose a [journal](#journal) when each article needs its own URL. Choose a [modular landing page](#section-navigation) when readers should scroll through several sections on one page. Both layouts work with Grav alone.

The examples use paths relative to `user/pages/`. Pick unused folder numbers and replace the example filenames with your own media. For a multilingual site, see the [journal](examples/pages/03.blog/) and [workshop](examples/pages/04.modules/) in English and German.

## Journal

Create `02.notes/blog.md`. This header lists the newest posts first.

~~~yaml
---
title: Notes
layout: rows
sidebar: true
neighbors: true
content:
  items: '@self.children'
  order:
    by: date
    dir: desc
  limit: 6
  pagination: true
---
~~~

Set `layout: grid` for a two-column collection on wider screens. Install Pagination for numbered pages. If the plugin is missing and pagination is requested, Aurora lists all articles.

Add a post in `02.notes/01.first-light/item.md`.

~~~markdown
---
title: First light
taxonomy:
  tag: [Sketches, Light]
cover: sunrise.jpg
cover_alt: A thin line of sunlight above the ridge.
teaser: How the ridge changes before sunrise.
---

I watched the sun rise from the same window for a week.
~~~

Put `sunrise.jpg` beside `item.md`. Open `/notes` to see the teaser and preview, then follow the title to `/notes/first-light` for the full article. Omit `teaser` to use the article summary.

Add `cover_caption` to caption the full image. A [hero](Hero.md) replaces the cover on the article page. The journal still shows the cover preview. An [illustration ID](Illustrations.md) can stand in for a missing cover.

Tag links use the journal URL, the current language and Grav's configured parameter separator. With the default separator, `/notes/tag:Sketches` selects the matching articles. **All posts** clears the filter. Tags appear as plain text when `tag` is absent from `site.taxonomies` or `system.pages.url_taxonomy_filters` is disabled. A collection can override the latter with `content.url_taxonomy_filters`.

Set `sidebar: true` to place widgets beside the collection on large screens. Without TaxonomyList, the sidebar lists the journal's own tags across all pages. The sidebar collapses below the articles on narrow screens. An empty sidebar takes no space.

The theme's `widgets` settings control the optional Archives, TaxonomyList, Related Pages and Feed integrations. With Feed enabled and `widgets.feeds: true`, the journal links to both RSS and Atom. [Plugin setup](PLUGINS.md) covers the other integrations.

## Section navigation

Create `04.workshop/modular.md`. This example gives the workshop a menu of its own.

~~~yaml
---
title: Drawing workshop
module_nav: true
module_nav_position: header
---
~~~

Add `04.workshop/_materials/text.md`. The leading underscore makes this a section of the workshop. Its menu link takes readers to `/workshop#orb-materials`.

~~~markdown
---
title: What to bring
menu: Materials
anchor: materials
---

Bring a soft pencil and a sheet of paper.
~~~

Add a [gallery](#gallery) as a second section. To choose the order yourself, see the [workshop’s custom order](examples/pages/04.modules/modular.en.md).

`header` replaces the main menu on this page. The default `inline` position keeps the main menu and adds a row of links above the sections. Both layouts mark the active section as the reader scrolls. Without JavaScript the links still target the section IDs.

Use `menu` on a module for a shorter link label and `anchor: details` for a stable `#orb-details` link. The default uses the folder slug without the leading underscore. Start an anchor with a lowercase ASCII letter and use only lowercase letters, digits, hyphens and underscores. Keep anchors unique. To show a module without a navigation link, set `in_nav: false`. With no visible section links the main menu remains available.

## Gallery

Create `_photos/gallery.md` inside the modular page, for example `04.workshop/_photos/gallery.md`. Put `bridge.jpg`, `preview.webp` and `crossing.mp4` beside `gallery.md`. Include `_photos` in the custom module order if the page uses one.

~~~yaml
---
title: A walk by the river
cols: 3
gallery_lightbox: true
gallery:
  - image: bridge.jpg
    alt: A stone bridge over still water.
    caption: Before sunrise
  - image: preview.webp
    video: crossing.mp4
    alt: Crossing the bridge
  - illustration: flight-shuttlecraft
    caption: Next destination
---
~~~

Omit the `gallery` list to show the module's page images automatically. Use an explicit list for ordering, SVGs, illustrations and videos. Choose two, three or four columns with `cols`.

- Grav creates 800 × 500 previews for JPEG, PNG, WebP and AVIF photos large enough to fill the frame when the corresponding GD codec is available. Smaller images keep their original URL. The same rule applies to post previews.
- Page SVGs stay in image elements. They are never inlined or opened as documents. Use a trusted illustration ID for inline artwork.
- Videos accept a local MP4, WebM or OGV filename, an HTTPS YouTube watch or short link with a video ID, or an HTTPS Vimeo link with a numeric ID. Use the plain video URL without tracking parameters. A poster is optional.
- With **Lightbox Gallery** enabled and active, photos and videos open as a group for each module. Keep its default selector and asset loading enabled. Aurora uses the plugin's full-size image URL for watermarks. Set `gallery_lightbox: false` on a module to use ordinary links instead. If the plugin is missing, the photos and videos remain accessible through links.

[Page settings](Setup.md#standard-pages-journals-and-modules) · [Navigation](Navigation.md) · [Back to Aurora](../README.md)
